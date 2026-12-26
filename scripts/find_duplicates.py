# Find exact and near-duplicate questions within each subject. Writes reports/duplicates.md and prints counts per subject.
# Never changes data. Run: python3 scripts/find_duplicates.py [--threshold 0.9]
# Each question is reduced to one normalised string: its prompt (a multi-part question's title, context and part
# questions) plus its correct answer, lower-cased, with punctuation, layout LaTeX and spacing removed.
# Symbols and meaningful LaTeX command names stay, so p ∨ q and p ∧ q don't match. Including the
# answer keeps "same wording, different numbers" variants apart only when their answers differ too.
#   exact: identical normalised strings.
#   near:  difflib similarity ratio over the threshold (default 0.9). Candidate pairs come from an index of word
#          3-grams, so only questions that share wording are compared.
import argparse, difflib, json, os, re, sys, unicodedata
from collections import defaultdict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from helix_data import CATALOGUE, DIR, ROOT  # noqa: E402

REPORT = os.path.join(ROOT, "reports", "duplicates.md")


# LaTeX that only changes how something looks. Every other command name carries meaning, so it stays as a word.
LAYOUT = set("left right big Big bigg Bigg text mathrm mathbf mathit mathbb mathcal operatorname displaystyle "
             "quad qquad begin end hline cdots ldots dots".split())
# The same symbol written as LaTeX and as a character has to match, so commands become the character.
SAME = {"land": "∧", "wedge": "∧", "lor": "∨", "vee": "∨", "neg": "¬", "lnot": "¬", "Rightarrow": "⇒", "implies": "⇒",
        "Leftrightarrow": "⇔", "iff": "⇔", "leftrightarrow": "↔", "to": "→", "rightarrow": "→", "le": "≤", "leq": "≤",
        "ge": "≥", "geq": "≥", "ne": "≠", "neq": "≠", "times": "×", "div": "÷", "pm": "±", "cup": "∪", "cap": "∩",
        "in": "∈", "notin": "∉", "subset": "⊂", "subseteq": "⊆", "forall": "∀", "exists": "∃", "infty": "∞", "int": "∫",
        "sum": "∑", "sqrt": "√", "degree": "°", "circ": "°", "cdot": "·", "pi": "π", "theta": "θ", "lambda": "λ",
        "mu": "μ", "sigma": "σ", "alpha": "α", "beta": "β", "gamma": "γ", "omega": "ω", "Delta": "Δ", "dfrac": "frac",
        "tfrac": "frac"}


def command(m):
    name = m.group(1)
    return " " if name in LAYOUT else " " + SAME.get(name, name) + " "


def norm(s):
    s = re.sub(r"\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}", r" \1/\2 ", s or "")   # \frac{1}{2} matches 1/2
    s = re.sub(r"\\([a-zA-Z]+)", command, s)            # LaTeX commands
    s = unicodedata.normalize("NFKC", re.sub("[²³¹⁰⁴-⁹₀-₉]+", lambda m: " ^" + m.group(0) + " ", s))
    s = s.replace("−", "-").lower()
    s = re.sub(r"\(\d+ marks?\)|\[\d\]", " ", s)       # mark labels
    # Punctuation goes. Letters, digits and symbols (∨ ∧ ↔ ¬ ≤ √ and so on) stay, each symbol as its own word.
    out = []
    for c in s:
        if "\u4e00" <= c <= "\u9fff":       # Chinese has no spaces, so each character counts as a word
            out.append(" " + c + " ")
        elif c.isalnum() or c in "_.":
            out.append(c)
        elif c in "+-*/=^<>·!" or unicodedata.category(c)[0] == "S":
            out.append(" " + c + " ")
        else:
            out.append(" ")
    s = re.sub(r"(?<!\d)\.|\.(?!\d)", " ", "".join(out))
    return re.sub(r"\s+", " ", s).strip()


def text_of(q):
    if isinstance(q, dict):
        bits = [q.get("title", "")]
        for p in q.get("pieces", []):
            bits.append(p.get("text", "") if p.get("kind") == "info" else p.get("question", "") + " " + p.get("answer", ""))
        return q["id"], norm(" ".join(bits)), (q.get("title") or "")[:120]
    if q[1] == 0:
        return q[0], norm(q[2] + " | " + q[3][q[4]]), q[2][:120]
    return q[0], norm(q[2] + " | " + q[3]), q[2][:120]


def shingles(s, k=3):
    w = s.split()
    return {" ".join(w[i:i + k]) for i in range(max(1, len(w) - k + 1))}


def find(items, threshold):
    exact, seen = [], {}
    for qid, t, _ in items:
        if t in seen:
            exact.append((seen[t], qid, 1.0))
        else:
            seen[t] = qid
    uniq = [(qid, t) for t, qid in seen.items()]
    sh = [shingles(t) for _, t in uniq]
    index = defaultdict(list)
    for i, s in enumerate(sh):
        for g in s:
            index[g].append(i)
    near = []
    for i, (qa, ta) in enumerate(uniq):
        shared = defaultdict(int)
        for g in sh[i]:
            post = index[g]
            if len(post) > 300:          # boilerplate shared by many questions
                continue
            for j in post:
                if j > i:
                    shared[j] += 1
        for j, c in shared.items():
            # Two strings at ratio >= 0.9 share most of their 3-grams; a loose cut keeps difflib off unrelated pairs.
            if c < 0.5 * min(len(sh[i]), len(sh[j])):
                continue
            tb = uniq[j][1]
            if min(len(ta), len(tb)) < threshold * max(len(ta), len(tb)):
                continue
            m = difflib.SequenceMatcher(None, ta, tb, autojunk=False)
            if m.quick_ratio() >= threshold and m.ratio() >= threshold:
                near.append((qa, uniq[j][0], round(m.ratio(), 3)))
    return exact, near


def selftest():
    differ = [(r"Is \\(p \\lor q\\) true?", r"Is \\(p \\land q\\) true?"), ("p ∨ q", "p ∧ q"), ("p → q", "p ↔ q"),
              (r"\\(\\sin x\\)", r"\\(\\cos x\\)"), ("x² + 1", "x³ + 1"), ("他去过", "他去了")]
    same = [(r"\\(p \\lor q\\)", "p ∨ q"), (r"\\(\\left( x \\le 2 \\right)\\)", "(x ≤ 2)"), (r"\\dfrac{1}{2}", r"\\frac{1}{2}"),
            ("Find x. (2 marks)", "find x"), ("5 − 2", "5-2")]
    for a, b in differ:
        assert norm(a) != norm(b), (a, b)
    for a, b in same:
        assert norm(a) == norm(b), (a, b, norm(a), norm(b))
    print("find_duplicates selftest passed (%d cases)" % (len(differ) + len(same)))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--selftest", action="store_true")
    ap.add_argument("--threshold", type=float, default=0.9)
    a = ap.parse_args()
    if a.selftest:
        return selftest()
    cat = json.load(open(CATALOGUE, encoding="utf-8"))
    results, prompts = [], {}
    for s in cat["S"]:
        sid = s[0]
        d = json.load(open(os.path.join(DIR, sid + ".json"), encoding="utf-8"))
        qs = [q for v in d["Q"].values() for q in v] + list(d.get("X", []))
        items = [text_of(q) for q in qs]
        prompts.update({qid: p for qid, _, p in items})
        exact, near = find(items, a.threshold)
        results.append((sid, s[1], s[2], len(items), exact, near))
    L = ["# Duplicate questions", "",
         "Generated by `python3 scripts/find_duplicates.py` (similarity threshold %.2f). Nothing was deleted: decide pair by pair. "
         "Each question is compared as its prompt plus its correct answer, normalised (case, punctuation, layout LaTeX and "
         "mark labels removed; symbols kept), within its own subject." % a.threshold, "",
         "| Subject | Questions | Exact pairs | Near pairs |", "|---|---|---|---|"]
    for sid, name, label, n, exact, near in results:
        L.append("| %s (%s) | %d | %d | %d |" % (name, label.replace("VCE · ", ""), n, len(exact), len(near)))
    for sid, name, label, n, exact, near in results:
        if not exact and not near:
            continue
        L += ["", "## %s (%s)" % (name, label.replace("VCE · ", "")), "", "| Kind | Similarity | Question A | Question B | Prompt A |", "|---|---|---|---|---|"]
        for kind, rows in (("exact", exact), ("near", sorted(near, key=lambda r: -r[2]))):
            for x, y, r in rows:
                L.append("| %s | %.3f | `%s` | `%s` | %s |" % (kind, r, x, y, prompts[x].replace("|", "\\|")))
    os.makedirs(os.path.dirname(REPORT), exist_ok=True)
    open(REPORT, "w", encoding="utf-8").write("\n".join(L) + "\n")
    for sid, name, label, n, exact, near in results:
        print("%-18s %5d questions  exact %3d  near %3d" % (sid, n, len(exact), len(near)))
    print("report:", os.path.relpath(REPORT, ROOT))


if __name__ == "__main__":
    main()
