# Checks a drafts file before anyone reviews it. Part of the vce-questions skill (see SKILL.md next to this file).
#
#   python3 .claude/skills/vce-questions/check_drafts.py pending/<file>.json
#
# A drafts file is a JSON list of {"slug", "q", "t", "verify"?}: q is the question row exactly as it would go in
# data/<subject>.json Q[slug], t is its T entry [type(s), marks, minutes], and verify lists SymPy checks of the maths,
# [{"expr": "<sympy>", "equals": "<sympy>"}, ...]. Exit 1 on any problem. Standard library + jsonschema + sympy; the
# KaTeX render check also needs node and katex@0.19.1 (npm i --no-save katex@0.19.1), and is skipped with a warning without.
import json, os, re, shutil, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))
import helix_data  # noqa: E402

QTYPES = {"recall", "concept", "calc", "apply", "data", "eval", "proof", "design", "text", "write", "read", "lang", "speak"}
MATH = re.compile(r"\\\((.+?)\\\)|\\\[(.+?)\\\]", re.S)


def qid(q):
    return q["id"] if isinstance(q, dict) else q[0]


def strings(o):
    if isinstance(o, str): yield o
    elif isinstance(o, list):
        for v in o: yield from strings(v)
    elif isinstance(o, dict):
        for v in o.values(): yield from strings(v)


def schema_errors(row):
    try:
        import jsonschema
    except ImportError:
        return ["jsonschema is not installed (python3 -m pip install jsonschema), so the row format wasn't checked"]
    schema = json.load(open(os.path.join(ROOT, "schema", "subject.schema.json"), encoding="utf-8"))
    v = jsonschema.Draft202012Validator({"$defs": schema["$defs"], "$ref": "#/$defs/question"})  # one row, not a whole file
    return [(e.message if len(e.message) <= 200 else "…" + e.message[-160:]) for e in v.iter_errors(row)][:3]


def sympy_errors(checks):
    import sympy
    out = []
    for c in checks:
        try:
            a, b = sympy.sympify(c["expr"]), sympy.sympify(c["equals"])
            if sympy.simplify(a - b) != 0:
                out.append(f"SymPy: {c['expr']} gives {a}, not {c['equals']}")
        except Exception as e:  # a check that can't be parsed is a failed check
            out.append(f"SymPy could not evaluate {c!r}: {e}")
    return out


def katex_errors(formulas):
    """Render every formula with the site's KaTeX version. Returns (errors, skipped_reason)."""
    if not formulas: return [], None
    if not shutil.which("node"): return [], "node not found"
    js = ("const k=require('katex');const out=[];for(const [w,f,d] of JSON.parse(require('fs').readFileSync(0,'utf8'))){"
          "try{k.renderToString(f,{displayMode:d,throwOnError:true,strict:'error'})}catch(e){out.push(w+': '+e.message.slice(0,160))}}"
          "console.log(JSON.stringify(out))")
    env = {**os.environ, "NODE_PATH": os.pathsep.join(filter(None, [os.path.join(ROOT, "node_modules"), os.environ.get("NODE_PATH", "")]))}
    r = subprocess.run(["node", "-e", js], input=json.dumps(formulas), capture_output=True, text=True, env=env, cwd=ROOT)
    if r.returncode:
        return [], "katex not installed (npm i --no-save katex@0.19.1)" if "Cannot find module" in r.stderr else r.stderr.strip()[-200:]
    return json.loads(r.stdout), None


def main(path):
    drafts = json.load(open(path, encoding="utf-8"))
    data, cat = helix_data.read_data(), helix_data.read_catalogue()
    sub2sid = {sub[0]: s[0] for s in cat["S"] for t in s[4] for sub in t[2]}
    live = {qid(q) for lst in data["Q"].values() for q in lst} | {q["id"] for lst in data["X"].values() for q in lst}
    texts = {re.sub(r"\W+", " ", " ".join(strings(q[2] if isinstance(q, list) else q.get("title", "")))).lower().strip()
             for lst in data["Q"].values() for q in lst}
    stems = {k: cat["S"][v][0] for k, v in cat["P"].items()}
    problems, seen, formulas, checked = [], set(), [], 0
    for k, d in enumerate(drafts):
        where = f"draft {k} ({d.get('q') and qid(d['q'])})"
        p = lambda m: problems.append(f"{where}: {m}")
        if set(d) - {"slug", "q", "t", "verify"} or not {"slug", "q", "t"} <= set(d):
            p("needs exactly slug, q, t and optionally verify"); continue
        slug, q, t = d["slug"], d["q"], d["t"]
        if slug not in sub2sid:
            p(f"unknown subtopic {slug}"); continue
        sid = sub2sid[slug]
        for e in schema_errors(q): p(f"format: {e}")
        if not isinstance(q, (list, dict)): continue
        i = qid(q)
        if i in live: p(f"id {i} is already on the site")
        if i in seen: p(f"id {i} is used twice in this file")
        seen.add(i)
        stem = re.sub(r"\d+$", "", i)
        if stems.get(stem) != sid and not (isinstance(q, dict) and stem == slug + "-m"):  # write_data adds a new -mN stem
            p(f"id stem {stem!r} isn't one of {sid}'s (data/index.json P); reuse an existing stem such as the subtopic's own")
        if re.search(r"-c\d+$", i): p("-cN ids are challenge items; draft ordinary questions")
        types = t[0] if isinstance(t[0], list) else [t[0]]
        if not (isinstance(t, list) and len(t) == 3 and set(types) <= QTYPES and isinstance(t[1], int) and t[1] >= 0 and isinstance(t[2], (int, float))):
            p(f"t must be [type or [types], marks, minutes] with types from {sorted(QTYPES)}")
        elif isinstance(q, list):
            if q[1] == 0 and t[1] != 1: p("a multiple-choice question is worth 1 mark")
            m = re.search(r"\((\d+) marks?\)\s*$", q[2])
            if q[1] == 1 and (not m or int(m.group(1)) != t[1]): p(f"a written prompt ends with ({t[1]} marks), matching t")
            if q[1] == 0:
                if len(set(q[3])) != len(q[3]): p("two options are the same")
                if not 0 <= q[4] < len(q[3]): p("answer index out of range")
        norm = re.sub(r"\W+", " ", q[2] if isinstance(q, list) else q.get("title", "")).lower().strip()
        if norm in texts: p("same wording as a question already on the site")
        for s in strings(q):
            if re.search(r"(?<!\\)\$[^$\s][^$]*\$", s): p("$...$ maths: use \\( \\) or \\[ \\]; $ is only for money")
            if s.count("\\(") != s.count("\\)") or s.count("\\[") != s.count("\\]"): p("unbalanced \\( \\) or \\[ \\]")
            for m in MATH.finditer(s): formulas.append([where, m.group(1) or m.group(2), bool(m.group(2))])
        if d.get("verify"):
            checked += 1
            for e in sympy_errors(d["verify"]): p(e)
    kerr, skipped = katex_errors(formulas)
    problems += kerr
    print(f"{len(drafts)} drafts, {checked} with SymPy checks, {len(formulas)} LaTeX formulas"
          + (f" (KaTeX NOT checked: {skipped})" if skipped and formulas else " rendered with KaTeX" if formulas else ""))
    if problems:
        print("\n".join(problems)); sys.exit(1)
    print("all drafts pass")


if __name__ == "__main__":
    if len(sys.argv) != 2: raise SystemExit(__doc__ or "usage: check_drafts.py pending/<file>.json")
    main(sys.argv[1])
