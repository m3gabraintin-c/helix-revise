#!/usr/bin/env python3
"""Validate the question data against schema/*.schema.json, then check references between files.

  python3 scripts/validate_data.py             # validate
  python3 scripts/validate_data.py --selftest  # check that broken copies of the data are caught

Checks, in order:
  1. Every file matches its JSON Schema: data/index.json (catalogue), data/<subjectId>.json (subject),
     content/answers.json (auto-marked answers).
  2. Every subject in the catalogue has a data file, and there are no stray data files.
  3. Subject ids, subtopic slugs and question ids are unique.
  4. Subtopic references resolve: Q keys belong to the file's subject; M keys and prerequisites; N keys;
     multi-part part topics belong to the question's subject; Challenge-set T topics; exam-style stubs.
  5. C, T and DIFF only name real questions, and each question has a T entry. MCQ answer index is in range.
  6. Derived catalogue fields (N, X, P, D) agree with the subject files.
  7. Every key in content/answers.json points at a real written question, or at a real part of a multi-part question.
  9. Every key in content/points/<subjectId>.json is one of that subject's written questions, with one marking point for each of
     its marks (T), all different. Prints how many questions marked by students still have none.

Needs the jsonschema package (pip install jsonschema). Exits 1 on any error.
"""
import hashlib, json, os, re, sys

try:
    from jsonschema import Draft202012Validator
except ImportError:
    sys.exit("validate_data.py needs jsonschema: pip install jsonschema")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCHEMA = os.path.join(ROOT, "schema")
MAX_PER_FILE = 20  # schema errors shown per file

errs = []
unpointed = []  # self-marked written questions worth 2 or more marks without marking points
err = errs.append


def load(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def rel(path):
    return os.path.relpath(path, BASE)


_validators = {}


def validator(name):
    if name in _validators:
        return _validators[name]
    s = load(os.path.join(SCHEMA, name + ".schema.json"))
    Draft202012Validator.check_schema(s)
    _validators[name] = Draft202012Validator(s)
    return _validators[name]


_seen = {}  # (schema, content hash) -> errors; lets the selftest skip files it did not change


def schema_check(v, obj, path):
    key = (id(v.schema), hashlib.sha1(json.dumps(obj, sort_keys=True).encode()).hexdigest())
    if key not in _seen:
        _seen[key] = sorted(v.iter_errors(obj), key=lambda e: list(map(str, e.absolute_path)))
    found = _seen[key]
    for e in found[:MAX_PER_FILE]:
        loc = "".join(f"[{p!r}]" if isinstance(p, str) else f"[{p}]" for p in e.absolute_path) or "(root)"
        msg = e.message if len(e.message) < 200 else e.message[:200] + "…"
        err(f"{rel(path)}{loc}: {msg}")
    if len(found) > MAX_PER_FILE:
        err(f"{rel(path)}: … and {len(found) - MAX_PER_FILE} more schema errors")
    return not found


def qid(q):
    return q["id"] if isinstance(q, dict) else q[0]


def parts(q):
    return [p for p in q["pieces"] if p.get("kind") == "part"]


def marks(q):
    return sum(p["marks"] for p in parts(q)) if isinstance(q, dict) else 1



def strings(o, path=""):
    """Every string inside a question, with a readable path such as .pieces[0].text."""
    if isinstance(o, str):
        yield path, o
    elif isinstance(o, list):
        for k, v in enumerate(o):
            yield from strings(v, f"{path}[{k}]")
    elif isinstance(o, dict):
        for k, v in o.items():
            yield from strings(v, f"{path}.{k}")


IMG_MARKUP = re.compile(r"<\s*(svg|img|image|picture|object|embed|canvas|iframe)\b|!\[[^\]]*\]\([^)]+\)", re.I)
GENERIC_ALT = re.compile(r"^(an? |the )?(image|picture|diagram|graph|figure|chart|photo|drawing|sketch|plot)( of .{0,20})?\.?$", re.I)
ALT_MIN_WORDS = 5

def main(base=ROOT):
    global BASE
    BASE, DATA, ANSWERS = base, os.path.join(base, "data"), os.path.join(base, "content", "answers.json")
    errs.clear()
    vcat, vsub, vans = validator("catalogue"), validator("subject"), validator("answers")

    # ---- 1. schema ----
    cat_path = os.path.join(DATA, "index.json")
    cat = load(cat_path)
    if not schema_check(vcat, cat, cat_path):
        return  # the reference checks below assume a well-formed catalogue

    S = cat["S"]
    sids = [s[0] for s in S]
    files = {}
    on_disk = {f[:-5] for f in os.listdir(DATA) if f.endswith(".json") and f != "index.json"}
    for sid in sids:
        path = os.path.join(DATA, sid + ".json")
        if not os.path.exists(path):
            err(f"data/index.json: subject {sid} has no data/{sid}.json")
            continue
        f = load(path)
        if schema_check(vsub, f, path):
            files[sid] = f
    for extra in sorted(on_disk - set(sids)):
        err(f"data/{extra}.json: not a subject in data/index.json S")
    answers = load(ANSWERS) if os.path.exists(ANSWERS) else None
    ans_ok = answers is not None and schema_check(vans, answers, ANSWERS)
    if len(files) != len(sids):
        return

    # ---- 3. uniqueness ----
    dupes = lambda xs: sorted({x for x in xs if xs.count(x) > 1})
    if dupes(sids):
        err(f"data/index.json S: repeated subject ids {dupes(sids)}")
    slugs = [sub[0] for s in S for t in s[4] for sub in t[2]]
    if dupes(slugs):
        err(f"data/index.json S: repeated subtopic slugs {dupes(slugs)[:10]}")
    for s in S:
        nums = [t[0] for t in s[4]]
        if dupes(nums):
            err(f"data/index.json S[{s[0]}]: repeated topic numbers {dupes(nums)}")
    subj_of = {sub[0]: s[0] for s in S for t in s[4] for sub in t[2]}

    where = {}  # question id -> list of places
    qs = {}     # question id -> (subject, slug or None, question)
    for sid, f in files.items():
        for slug, rows in f["Q"].items():
            for q in rows:
                where.setdefault(qid(q), []).append(f"data/{sid}.json Q[{slug}]")
                qs[qid(q)] = (sid, slug, q)
        for q in f.get("X", []):
            where.setdefault(q["id"], []).append(f"data/{sid}.json X")
            qs[q["id"]] = (sid, None, q)
    for i, w in where.items():
        if len(w) > 1:
            err(f"question id {i} used {len(w)} times: {', '.join(w)}")

    # ---- 4. subtopic references ----
    def check_topic(slug, sid, what):
        if slug not in subj_of:
            err(f"{what}: unknown subtopic {slug}")
        elif subj_of[slug] != sid:
            err(f"{what}: subtopic {slug} belongs to {subj_of[slug]}, not {sid}")

    for sid, f in files.items():
        for slug in f["Q"]:
            check_topic(slug, sid, f"data/{sid}.json Q")
    # A subject goes live with its questions (scripts/new_subject.py makes empty subtopics), so none may be empty.
    for s in S:
        empty = [sub[0] for t in s[4] for sub in t[2] if not files[s[0]]["Q"].get(sub[0])]
        if empty:
            err(f"data/{s[0]}.json: {len(empty)} subtopic(s) have no questions: {', '.join(empty[:5])}{' …' if len(empty) > 5 else ''}")
    for i, (sid, slug, q) in qs.items():
        if isinstance(q, dict):
            for k, p in enumerate(parts(q)):
                check_topic(p["topic"], sid, f"data/{sid}.json {i} part {p['label']}")
                if sum(x["marks"] for x in p["steps"]) != p["marks"]:
                    err(f"data/{sid}.json {i} part {p['label']}: step marks add to {sum(x['marks'] for x in p['steps'])}, part is worth {p['marks']}")
            labels = [p["label"] for p in parts(q)]
            if dupes(labels):
                err(f"data/{sid}.json {i}: repeated part labels {dupes(labels)}")
        elif q[1] == 0 and q[4] >= len(q[3]):
            err(f"data/{sid}.json {i}: answer index {q[4]} but only {len(q[3])} options")
    for slug, m in cat["M"].items():
        if slug not in subj_of:
            err(f"data/index.json M: unknown subtopic {slug}")
            continue
        for p in m[1]:
            if p not in subj_of:
                err(f"data/index.json M[{slug}]: unknown prerequisite {p}")
            elif p == slug:
                err(f"data/index.json M[{slug}]: lists itself as a prerequisite")
    for key in ("E", "F"):
        for sid in cat[key]:
            if sid not in files:
                err(f"data/index.json {key}: unknown subject {sid}")
        for sid in sids:
            if sid not in cat[key]:
                err(f"data/index.json {key}: no entry for subject {sid}")

    # ---- 5. C, T, DIFF name real questions ----
    for i in cat["C"]:
        if i not in qs:
            err(f"data/index.json C: unknown question {i}")
    for sid, f in files.items():
        for i, t in f["T"].items():
            if i not in qs:
                err(f"data/{sid}.json T: unknown question {i}")
                continue
            if qs[i][0] != sid:
                err(f"data/{sid}.json T: {i} belongs to {qs[i][0]}")
            if len(t) == 4 and t[3] in subj_of:
                check_topic(t[3], qs[i][0], f"data/{sid}.json T[{i}] topic")
        for i in f["DIFF"]:
            if i not in qs:
                err(f"data/{sid}.json DIFF: unknown question {i}")
            elif qs[i][0] != sid:
                err(f"data/{sid}.json DIFF: {i} belongs to {qs[i][0]}")
    for i, (sid, _, _) in qs.items():
        if i not in files[sid]["T"]:
            err(f"data/{sid}.json T: no entry for {i}")

    # ---- 6. derived catalogue fields ----
    for slug in subj_of:
        rows = files[subj_of[slug]]["Q"].get(slug, [])
        want = [len(rows), sum(marks(q) for q in rows)]
        if rows and cat["N"].get(slug) != want:
            err(f"data/index.json N[{slug}]: is {cat['N'].get(slug)}, subject file gives {want}")
    for slug in cat["N"]:
        if slug not in subj_of:
            err(f"data/index.json N: unknown subtopic {slug}")
    for sid in set(cat["X"]) | {s for s, f in files.items() if f.get("X")}:
        if sid not in files:
            err(f"data/index.json X: unknown subject {sid}")
            continue
        want = [[q["id"], q["title"], q.get("tech", ""), marks(q), len(parts(q)), list(dict.fromkeys(p["topic"] for p in parts(q)))]
                for q in files[sid].get("X", [])]
        if cat["X"].get(sid, []) != want:
            err(f"data/index.json X[{sid}]: stubs do not match data/{sid}.json X (run python3 scripts/helix_data.py)")
    stems = {}
    for i, (sid, _, _) in qs.items():
        st = re.sub(r"\d+$", "", i)
        if stems.setdefault(st, sid) != sid:
            err(f"id stem {st!r} is used by two subjects ({stems[st]}, {sid})")
    want_p = {st: sids.index(sid) for st, sid in stems.items()}
    if cat["P"] != want_p:
        diff = sorted(set(cat["P"].items()) ^ set(want_p.items()))[:10]
        err(f"data/index.json P: does not match the question ids, e.g. {diff}")
    n_diff = sum(len(f["DIFF"]) for f in files.values())
    if cat["D"] != n_diff:
        err(f"data/index.json D: is {cat['D']}, subject files have {n_diff} DIFF entries")

    # ---- 7. auto-marked answers point at real questions ----
    if ans_ok:
        for key in answers:
            i, _, n = key.partition("#")
            if i not in qs:
                err(f"content/answers.json[{key!r}]: no question with id {i}")
                continue
            q = qs[i][2]
            if n:
                if not isinstance(q, dict):
                    err(f"content/answers.json[{key!r}]: {i} is not a multi-part question, so it has no part #{n}")
                elif int(n) >= len(parts(q)):
                    err(f"content/answers.json[{key!r}]: {i} has only {len(parts(q))} parts (numbered from 0)")
            elif isinstance(q, dict):
                err(f"content/answers.json[{key!r}]: {i} is multi-part; use {i}#<part> for one of its parts")
            elif q[1] != 1:
                err(f"content/answers.json[{key!r}]: {i} is multiple choice, not a written question")

    # ---- 8. images and diagrams have useful alt text ----
    # The only way to show a picture is an info piece's diagram: {svg, alt}. js/multi-part.js draws it as role="img" with the alt as
    # its accessible name, so the SVG itself must be aria-hidden, and the alt must say what a student needs from the picture.
    for i, (sid, _, q) in qs.items():
        for path, text in strings(q):
            if IMG_MARKUP.search(text) and not path.endswith(".diagram.svg"):
                err(f"data/{sid}.json {i}{path}: image markup in question text; use an info piece's diagram with alt text instead")
        for k, p in enumerate(q.get("pieces", []) if isinstance(q, dict) else []):
            dg = p.get("diagram")
            if not dg:
                continue
            where, alt = f"data/{sid}.json {i} pieces[{k}].diagram", dg.get("alt", "")
            if not re.search(r'<svg\b[^>]*\baria-hidden="true"', dg.get("svg", "")):
                err(f'{where}: the <svg> needs aria-hidden="true" (its alt is read from the wrapper, so screen readers would read it twice)')
            if len(alt.split()) < ALT_MIN_WORDS or GENERIC_ALT.match(alt.strip()):
                err(f"{where}: alt text {alt!r} is too short to describe it; say what the student needs from the picture (at least {ALT_MIN_WORDS} words)")
            elif alt.strip().lower() == str(q.get("title", "")).strip().lower():
                err(f"{where}: alt text only repeats the question title; describe the picture")

    # ---- 9. marking points: one for each mark of a written question ----
    pdir = os.path.join(base, "content", "points")
    have = set()
    for name in sorted(os.listdir(pdir)) if os.path.isdir(pdir) else []:
        where, sid = f"content/points/{name}", name[:-5]
        if sid not in files:
            err(f"{where}: not a subject in data/index.json S")
            continue
        pts = load(os.path.join(pdir, name))
        for i, l in pts.items():
            have.add(i)
            if i not in qs or qs[i][0] != sid:
                err(f"{where}[{i!r}]: {sid} has no question with this id")
            elif isinstance(qs[i][2], dict) or qs[i][2][1] != 1:
                err(f"{where}[{i!r}]: not a written question")
            elif not isinstance(l, list) or not all(isinstance(x, str) and x.strip() for x in l):
                err(f"{where}[{i!r}]: must be a list of non-empty strings")
            elif len(l) != files[sid]["T"][i][1] or len(l) < 2:
                err(f"{where}[{i!r}]: {len(l)} marking points for {files[sid]['T'][i][1]} marks; write one a mark (2 or more)")
            elif len({x.strip().lower() for x in l}) < len(l):
                err(f"{where}[{i!r}]: the same marking point twice")
    global unpointed
    unpointed = [i for i, (sid, _, q) in qs.items() if not isinstance(q, dict) and q[1] == 1 and i not in have
                 and i not in (answers or {}) and (files[sid]["T"].get(i) or [0, 0])[1] > 1]


def selftest():
    """Break a copy of the data in known ways and check each break is reported."""
    import shutil, tempfile
    cases = [
        ("extra MCQ item", lambda c, f, a: f["chem"]["Q"]["chem-1-1"][0].append(0), "chem-1-1"),
        ("missing field", lambda c, f, a: f["chem"]["Q"]["chem-1-1"][0].pop(), "chem-1-1"),
        ("duplicate id", lambda c, f, a: f["chem"]["Q"]["chem-1-2"].append(list(f["chem"]["Q"]["chem-1-1"][0])), "used 2 times"),
        ("unknown subtopic", lambda c, f, a: f["chem"]["Q"].__setitem__("chem-9-9", f["chem"]["Q"].pop("chem-1-1")), "unknown subtopic chem-9-9"),
        ("subtopic of other subject", lambda c, f, a: f["chem"]["Q"].__setitem__("methods-1-1", f["chem"]["Q"].pop("chem-1-1")), "belongs to methods"),
        ("bad part topic", lambda c, f, a: f["chem"]["X"][0]["pieces"][-1].__setitem__("topic", "methods-1-1"), "belongs to methods"),
        ("bad prerequisite", lambda c, f, a: c["M"]["chem-1-1"][1].append("nope-1"), "unknown prerequisite nope-1"),
        ("answer index", lambda c, f, a: f["chem"]["Q"]["chem-1-1"][0].__setitem__(4, 9), "answer index 9"),
        ("answer for missing id", lambda c, f, a: a.__setitem__("nope-1", {"v": 1, "tol": 0}), "no question with id nope-1"),
        ("answer for MCQ", lambda c, f, a: a.__setitem__("chem-1-1-1", {"v": 1, "tol": 0}), "is multiple choice"),
        ("answer part out of range", lambda c, f, a: a.__setitem__(f["chem"]["X"][0]["id"] + "#99", {"v": 1, "tol": 0}), "parts (numbered from 0)"),
        ("answer schema", lambda c, f, a: a.__setitem__(next(iter(a)), {"v": "1", "tol": 0}), "is not of type 'number'"),
        ("missing subject settings", lambda c, f, a: c["F"].pop("chem"), "F: no entry for subject chem"),
        ("bad subject setting", lambda c, f, a: c["F"]["chem"].__setitem__("cap", "huge"), "is not one of"),
        ("empty subtopic", lambda c, f, a: f["chem"]["Q"].__setitem__("chem-1-1", []), "have no questions: chem-1-1"),
        ("stale catalogue count", lambda c, f, a: c["N"].__setitem__("chem-1-1", [0, 0]), "N[chem-1-1]"),
        ("T for missing question", lambda c, f, a: f["chem"]["T"].__setitem__("nope-1", ["recall", 1, 1.0]), "T: unknown question nope-1"),
        ("diagram without alt", lambda c, f, a: f["methods"]["X"][0]["pieces"][0]["diagram"].pop("alt"), "methods.json['X'][0]['pieces'][0]"),
        ("one-word alt", lambda c, f, a: f["methods"]["X"][0]["pieces"][0]["diagram"].__setitem__("alt", "Graph."), "too short to describe it"),
        ("svg read twice", lambda c, f, a: f["methods"]["X"][0]["pieces"][0]["diagram"].__setitem__("svg", f["methods"]["X"][0]["pieces"][0]["diagram"]["svg"].replace(' aria-hidden="true"', "")), "needs aria-hidden"),
        ("svg in an MCQ prompt", lambda c, f, a: f["chem"]["Q"]["chem-1-1"][0].__setitem__(2, f["chem"]["Q"]["chem-1-1"][0][2] + ' <svg viewBox="0 0 1 1"></svg>'), "image markup in question text"),
        ("markdown image in an answer", lambda c, f, a: f["chem"]["Q"]["chem-1-1"][0].__setitem__(5, "See ![graph](g.png)."), "image markup in question text"),
        ("points for missing id", lambda c, f, a: None, "chem has no question with this id"),
        ("points for MCQ", lambda c, f, a: None, "not a written question"),
        ("too few points", lambda c, f, a: None, "write one a mark"),
        ("repeated point", lambda c, f, a: None, "the same marking point twice"),
        ("blank point", lambda c, f, a: None, "must be a list of non-empty strings"),
    ]
    first = lambda p: p[next(iter(p))]
    POINT_CASES = {
        "points for missing id": lambda p: p.__setitem__("methods-1-1-2", ["a", "b"]),
        "points for MCQ": lambda p: p.__setitem__("chem-1-1-1", ["a", "b"]),
        "too few points": lambda p: first(p).pop(),
        "repeated point": lambda p: first(p).__setitem__(1, first(p)[0]),
        "blank point": lambda p: first(p).__setitem__(1, " "),
    }
    failed = 0
    for name, mutate, expect in cases:
        with tempfile.TemporaryDirectory() as tmp:
            shutil.copytree(os.path.join(ROOT, "data"), os.path.join(tmp, "data"))
            os.makedirs(os.path.join(tmp, "content"))
            cat = load(os.path.join(tmp, "data", "index.json"))
            subj = {s[0]: load(os.path.join(tmp, "data", s[0] + ".json")) for s in cat["S"]}
            ans = load(os.path.join(ROOT, "content", "answers.json"))
            os.makedirs(os.path.join(tmp, "content", "points"))
            good = load(os.path.join(ROOT, "content", "points", "chem.json"))
            mutate(cat, subj, ans)
            if name in POINT_CASES:
                POINT_CASES[name](good)
            with open(os.path.join(tmp, "content", "points", "chem.json"), "w", encoding="utf-8") as fh:
                json.dump(good, fh, ensure_ascii=False)
            for path, obj in [("data/index.json", cat), ("content/answers.json", ans)] + [(f"data/{k}.json", v) for k, v in subj.items()]:
                with open(os.path.join(tmp, path), "w", encoding="utf-8") as fh:
                    json.dump(obj, fh, ensure_ascii=False)
            main(tmp)
            if not any(expect in e for e in errs):
                failed += 1
                print(f"FAIL {name}: expected an error containing {expect!r}, got {errs[:3]}")
    errs.clear()
    if failed:
        sys.exit(1)
    print(f"selftest ok: {len(cases)} broken copies all caught")


if __name__ == "__main__":
    if "--selftest" in sys.argv:
        selftest()
        sys.exit(0)
    main()
    if errs:
        print(f"{len(errs)} error(s):")
        print("\n".join("  " + e for e in errs))
        sys.exit(1)
    print("data ok: schema, ids, subtopic references, auto-marked answers and marking points")
    if unpointed:
        print(f"note: {len(unpointed)} self-marked written questions worth 2 or more marks have no marking points, e.g. {', '.join(unpointed[:5])}")
