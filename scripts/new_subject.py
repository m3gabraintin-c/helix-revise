#!/usr/bin/env python3
"""Add a new subject to the site from a spec file. See README, "Adding a subject".

    python3 scripts/new_subject.py subjects/vce-legal34.json      # writes data/index.json and data/<id>.json
    python3 scripts/new_subject.py subjects/vce-legal34.json --dry-run
    python3 scripts/new_subject.py --selftest                     # scaffolds the example spec in a temp copy

The spec is JSON:

    {
      "id": "vce-legal34",                       # subject id, also the prefix of every subtopic slug
      "name": "Legal Studies",
      "label": "VCE · Units 3 & 4",              # shown on the subject card
      "group": "VCE · Units 3 & 4",              # heading the subject is listed under
      "settings": {                              # data/index.json F; anything left out takes the default below
        "area": "Humanities", "discipline": "legal", "exam": true, "calc": false,
        "types": ["recall", "concept", "apply", "eval"], "pack": null, "cap": "medium"
      },
      "exam_wording": {"w": [low, medium, high], "mcq": "...", "short": "...", "multi": "..."},   # data/index.json E
      "topics": [
        {"name": "Rights and justice", "subtopics": [
          {"name": "The Victorian court hierarchy", "weight": 2, "prereqs": [], "prior": "", "dot_points": ["U3A1-K3"]}
        ]}
      ]
    }

Subtopic slugs are <id>-<name in kebab case> unless a subtopic gives "slug". A "Challenge questions" topic holding
<id>-challenge is added at the end, as every subject has one. The subject has no questions yet, so
scripts/validate_data.py fails until its questions are added: a subject goes live in the same pull request as its questions.
"dot_points" is optional here; it is kept in the spec for the study design coverage report.
"""
import json, os, re, shutil, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EXAMPLE = os.path.join(ROOT, "subjects", "_example.json")
TYPES = ["recall", "concept", "calc", "apply", "data", "eval", "proof", "design", "text", "write", "read", "lang", "speak"]
SLUG = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")


def kebab(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower().replace("&", "and")).strip("-")


def default_settings(spec):
    units34 = "Units 3" in spec["label"]
    return {"area": "Other", "discipline": re.sub(r"(12|34)$", "", spec["id"].removeprefix("vce-")), "exam": units34 or spec["group"].startswith("GCSE"),
            "calc": False, "types": ["recall", "concept", "apply", "data", "eval"], "pack": None, "cap": "high" if units34 else "medium"}


def default_wording(spec):
    if "Units 3" in spec["label"]:
        return {"w": ["Comes up less often in exams", "Comes up regularly in exams", "Comes up in most exams"],
                "mcq": "Multiple choice, as in the exam", "short": "Short answer, as in the exam", "multi": "Extended response, as in the exam"}
    return {"w": ["Less central; assessed less often", "Core content for school assessments", "Core content that Units 3 & 4 build on"],
            "mcq": "Multiple choice, as in school exams", "short": "Short answer, as in school exams and SACs", "multi": "Extended response, as in school exams and SACs"}


def build(spec, cat):
    """Return (catalogue entries to add, problems). Does not write anything."""
    probs = []
    sid = spec.get("id", "")
    for k in ("id", "name", "label", "group", "topics"):
        if not spec.get(k): probs.append(f"spec needs {k!r}")
    if probs: return None, probs
    if not SLUG.match(sid): probs.append(f"id {sid!r} must be lower-case kebab case")
    if any(s[0] == sid for s in cat["S"]): probs.append(f"subject {sid} already exists")
    settings = {**default_settings(spec), **spec.get("settings", {})}
    bad = [t for t in settings["types"] if t not in TYPES]
    if bad: probs.append(f"unknown question types {bad}; allowed: {TYPES}")
    if settings["cap"] not in ("low", "medium", "high"): probs.append("settings.cap must be low, medium or high")
    known = {sl[0] for s in cat["S"] for t in s[4] for sl in t[2]}
    topics, M, seen = [], {}, set()
    for n, t in enumerate(spec["topics"], 1):
        if not t.get("name") or not t.get("subtopics"): probs.append(f"topic {n} needs a name and at least one subtopic"); continue
        subs = []
        for st in t["subtopics"]:
            slug = st.get("slug") or f"{sid}-{kebab(st['name'])}"
            if not slug.startswith(sid + "-") or not SLUG.match(slug): probs.append(f"subtopic slug {slug!r} must be kebab case and start with {sid}-")
            if slug in seen or slug in known: probs.append(f"subtopic slug {slug} is used twice")
            seen.add(slug)
            w = st.get("weight", 2)
            if w not in (1, 2, 3): probs.append(f"{slug}: weight must be 1, 2 or 3")
            subs.append([slug, st["name"], 1 if st.get("flag") else 0])
            M[slug] = [w, list(st.get("prereqs", [])), st.get("prior", "")]
        topics.append([n, t["name"], subs])
    for slug, m in M.items():
        for p in m[1]:
            if p not in known and p not in seen: probs.append(f"{slug}: unknown prerequisite {p}")
    topics.append([len(topics) + 1, "Challenge questions", [[f"{sid}-challenge", "Challenge set", 0]]])
    entry = [sid, spec["name"], spec["label"], spec["group"], topics]
    return {"S": entry, "E": spec.get("exam_wording") or default_wording(spec), "F": settings, "M": M}, probs


def apply(add, cat):
    sid = add["S"][0]
    # Place it after the last subject in the same group, so groups stay together.
    pos = max((i + 1 for i, s in enumerate(cat["S"]) if s[3] == add["S"][3]), default=len(cat["S"]))
    S = cat["S"][:pos] + [add["S"]] + cat["S"][pos:]
    # P maps id stems to subject positions, so it shifts with the insert.
    P = {k: (v + 1 if v >= pos else v) for k, v in cat["P"].items()}
    out = {}
    for k, v in cat.items():  # keep the key order of the file
        out[k] = {"S": S, "P": P}.get(k, v)
    out["E"] = {**cat["E"], sid: add["E"]}
    out["F"] = {**cat["F"], sid: add["F"]}
    out["M"] = {**cat["M"], **add["M"]}
    return out


def run(spec_path, root=ROOT, dry=False):
    data = os.path.join(root, "data")
    with open(os.path.join(data, "index.json"), encoding="utf-8") as f: cat = json.load(f)
    with open(spec_path, encoding="utf-8") as f: spec = json.load(f)
    add, probs = build(spec, cat)
    if probs:
        print("\n".join("  " + p for p in probs)); raise SystemExit(f"{len(probs)} problem(s) in {spec_path}; nothing written")
    subs = sum(len(t[2]) for t in add["S"][4])
    print(f"{add['S'][0]}: {len(add['S'][4])} topics, {subs} subtopics (including the challenge set), area {add['F']['area']}")
    if dry: return add
    new = apply(add, cat)
    with open(os.path.join(data, "index.json"), "w", encoding="utf-8") as f:
        f.write(json.dumps(new, separators=(",", ":"), ensure_ascii=False) + "\n")
    with open(os.path.join(data, add["S"][0] + ".json"), "w", encoding="utf-8") as f:
        f.write(json.dumps({"Q": {}, "T": {}, "DIFF": {}}, separators=(",", ":")) + "\n")
    print("wrote data/index.json and", f"data/{add['S'][0]}.json. Next: add questions, then run the checks in README, Adding a subject.")
    return add


def selftest():
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import helix_data, validate_data
    with tempfile.TemporaryDirectory() as tmp:
        shutil.copytree(os.path.join(ROOT, "data"), os.path.join(tmp, "data"))
        shutil.copytree(os.path.join(ROOT, "content"), os.path.join(tmp, "content"))
        add = run(EXAMPLE, tmp)
        sid = add["S"][0]
        # Round trip through helix_data, pointed at the copy.
        helix_data.DIR, helix_data.CATALOGUE = os.path.join(tmp, "data"), os.path.join(tmp, "data", "index.json")
        d = helix_data.read_data()
        assert any(s[0] == sid for s in d["S"]) and helix_data.read_settings()[sid] == add["F"]
        # Give the first subtopic one question, so the only problems left are the expected empty subtopics.
        slug = add["S"][4][0][2][0][0]
        donor = next(r for rows in d["Q"].values() for r in rows if isinstance(r, list) and r[1] == 0)  # any multiple-choice row
        d["Q"][slug] = [[f"{sid}-st-1"] + donor[1:]]
        d["T"][f"{sid}-st-1"] = ["recall", 1, 1.0]
        helix_data.write_data(d)
        assert helix_data.read_data()["Q"][slug][0][0] == f"{sid}-st-1"
        cat = json.load(open(os.path.join(tmp, "data", "index.json"), encoding="utf-8"))
        assert all(cat["S"][i][0] != sid or k.startswith(sid) for k, i in cat["P"].items()), "P points at the wrong subject"
        validate_data.errs.clear(); validate_data.main(tmp)
        bad = [e for e in validate_data.errs if "no questions" not in e]
        assert not bad, bad
        # A second run with the same spec is refused, and nothing is written.
        try: run(EXAMPLE, tmp); raise AssertionError("duplicate subject was accepted")
        except SystemExit: pass
    print("selftest ok: example subject scaffolded, round-tripped and validated")


if __name__ == "__main__":
    a = [x for x in sys.argv[1:] if not x.startswith("--")]
    if "--selftest" in sys.argv: selftest()
    elif len(a) == 1: run(a[0], dry="--dry-run" in sys.argv)
    else: raise SystemExit(__doc__)
