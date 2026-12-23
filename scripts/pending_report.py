# Report on the unreviewed drafts in pending/: what each file holds, which drafts are already on the site, and how much
# room each subject has left under 1,000 questions. Reads only; never changes a draft or data/.
#   python3 scripts/pending_report.py             print the report
#   python3 scripts/pending_report.py --write     also put it in pending/README.md, between the pending-report markers
#   python3 scripts/pending_report.py --selftest  check the matching on made-up drafts
# "Already on the site" means the same id, or the same prompt and correct answer once case, spacing, punctuation and mark
# labels are removed. Symbols and LaTeX commands count, so ¬(p ∨ q) and ¬(p ∧ q) stay different (norm() in find_duplicates.py
# drops them). The same prompt with another answer is listed separately.
import glob, json, os, re, sys, unicodedata
from collections import Counter, defaultdict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import helix_data  # noqa: E402

PENDING = os.path.join(helix_data.ROOT, "pending")
README = os.path.join(PENDING, "README.md")
START, END = "<!-- pending-report:start (python3 scripts/pending_report.py --write) -->", "<!-- pending-report:end -->"
LIMIT = 1000


def norm(s):
    s = unicodedata.normalize("NFKC", s or "").replace("−", "-").lower()
    s = re.sub(r"\(\d+ marks?\)|\\[()\[\]]", " ", s)      # mark labels, LaTeX delimiters
    s = re.sub(r"[?!;:,'\"‘’“”]|\.(?!\d)", " ", s)
    return re.sub(r"\s+", " ", s).strip()


def parts(q):
    """(id or None, prompt, answer) of a data/ question or of a draft in either shape, normalised."""
    if isinstance(q, dict) and "q" in q:            # {slug, q, t}: q is already a data/ row
        q = q["q"]
    if isinstance(q, list):                         # data/ row: [id, 0, prompt, options, index, ...] or [id, 1, prompt, answer, ...]
        return q[0], norm(q[2]), norm(q[3][q[4]] if q[1] == 0 else q[3])
    if "pieces" in q:                               # multi-part
        ps = [p for p in q["pieces"] if p.get("kind") == "part"]
        info = [p.get("text", "") for p in q["pieces"] if p.get("kind") == "info"]
        return q["id"], norm(" ".join(info + [p["question"] for p in ps])), norm(" ".join(p["answer"] for p in ps))
    answer = q["options"][q["answer_index"]] if q.get("options") else q.get("model_answer", "")   # {slug, type, prompt, ...}
    return q.get("id"), norm(q["prompt"]), norm(answer)


def compare(drafts, live):
    """Sort drafts against a subject's live questions: {"id": [...], "same": [...], "prompt": [...]} of (draft no., draft id, live id)."""
    ids, same, prompts = set(), {}, {}
    for q in live:
        i, p, a = parts(q)
        ids.add(i); same.setdefault((p, a), i); prompts.setdefault(p, i)
    out = {"id": [], "same": [], "prompt": []}
    for n, d in enumerate(drafts, 1):
        i, p, a = parts(d)
        if i in ids: out["id"].append((n, i, i))
        elif (p, a) in same: out["same"].append((n, i, same[p, a]))
        elif p in prompts: out["prompt"].append((n, i, prompts[p]))
    return out


def report():
    d = helix_data.read_data()
    names = {s[0]: "%s (%s)" % (s[1], s[2].replace("VCE · ", "")) for s in d["S"]}
    sid_of = {sub[0]: s[0] for s in d["S"] for t in s[4] for sub in t[2]}
    live = defaultdict(list)
    for slug, qs in d["Q"].items(): live[sid_of[slug]] += qs
    files, waiting, rejected, hits, unknown = [], Counter(), Counter(), {"id": [], "same": [], "prompt": []}, []
    for path in sorted(glob.glob(os.path.join(PENDING, "*.json"))):
        name = os.path.basename(path)
        with open(path, encoding="utf-8") as f: drafts = json.load(f)
        by = defaultdict(list)
        for x in drafts: by[sid_of.get(x.get("slug"))].append(x)
        unknown += [(name, x.get("slug")) for x in by.pop(None, [])]
        for sid, xs in by.items():
            no = sum(1 for x in xs if x.get("reason"))   # reviewed and turned down
            files.append((name, sid, len(xs) - no, no, len({x["slug"] for x in xs}), sum(1 for t in d["S"] if t[0] == sid for u in t[4] for _ in u[2])))
            waiting[sid] += len(xs) - no; rejected[sid] += no
            for kind, rows in compare(xs, live[sid]).items():
                hits[kind] += [(name, xs[n - 1]["slug"], i or "no id, draft %d for this subject" % n, l) for n, i, l in rows]
    L = ["| File | Subject | To review | Rejected | Subtopics covered |", "|---|---|---|---|---|"]
    L += ["| `%s` | %s | %d | %d | %d of %d |" % (n, names[s], a, r, k, total) for n, s, a, r, k, total in files]
    L += ["", "Room left under %s questions a subject (exam-style questions aren't counted):" % format(LIMIT, ","), "",
          "| Subject | On the site | Room left | Drafts to review | Drafts with no room |", "|---|---|---|---|---|"]
    for s in d["S"]:
        sid = s[0]
        if sid not in waiting: continue
        room = max(0, LIMIT - len(live[sid]))
        L.append("| %s | %d | %d | %d | %d |" % (names[sid], len(live[sid]), room, waiting[sid], max(0, waiting[sid] - room)))
    for kind, title, none in (("id", "Drafts whose id is already on the site", "No draft uses an id that is already on the site."),
                              ("same", "Drafts that repeat a live question (same prompt and answer)", "No draft repeats a live question word for word."),
                              ("prompt", "Drafts with the same prompt as a live question but a different answer (check whether they repeat it)", "No draft shares its prompt with a live question.")):
        L += [""] + (["%s:" % title, ""] + ["- `%s`: %s (`%s`), live question `%s`" % (f, i, slug, l) for f, slug, i, l in hits[kind]] if hits[kind] else [none])
    if unknown: L += ["", "Drafts whose subtopic isn't in the catalogue:", ""] + ["- `%s`: `%s`" % u for u in unknown]
    return "\n".join(L)


def write(text):
    with open(README, encoding="utf-8") as f: s = f.read()
    if s.count(START) != 1 or s.count(END) != 1: raise SystemExit("pending/README.md needs one pair of pending-report markers")
    a, b = s.index(START) + len(START), s.index(END)
    with open(README, "w", encoding="utf-8") as f: f.write(s[:a] + "\n" + text + "\n" + s[b:])


def selftest():
    live = [["a-1", 0, "Find \\(x\\).", ["1", "2"], 1, ""], ["a-2", 1, "Define osmosis. (2 marks)", "Water moves.", ""], ["a-3", 1, "Negate p ∨ q", "¬p ∧ ¬q", ""]]
    drafts = [{"slug": "s", "q": ["a-1", 1, "New", "New", ""]},                                                        # id taken
              {"slug": "s", "type": "written", "prompt": "Define osmosis.  (3 marks)", "model_answer": "water moves"},       # repeat
              {"slug": "s", "id": "d1", "type": "mcq", "prompt": "Find x", "options": ["3", "2"], "answer_index": 0},  # prompt only
              {"slug": "s", "id": "d2", "type": "mcq", "prompt": "Find y", "options": ["3", "2"], "answer_index": 0},  # new
              {"slug": "s", "prompt": "Negate p ∧ q", "model_answer": "¬p ∨ ¬q"}]                                     # new: other symbols
    got = compare(drafts, live)
    want = {"id": [(1, "a-1", "a-1")], "same": [(2, None, "a-2")], "prompt": [(3, "d1", "a-1")]}
    if got != want: raise SystemExit("selftest failed: %r" % got)
    print("selftest ok")


if __name__ == "__main__":
    if sys.argv[1:] == ["--selftest"]: selftest()
    elif sys.argv[1:] in ([], ["--write"]):
        text = report(); print(text)
        if sys.argv[1:]: write(text)
    else: raise SystemExit("usage: pending_report.py [--write | --selftest]")
