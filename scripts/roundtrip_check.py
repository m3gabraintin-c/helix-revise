# Round-trip check for the question database: data/*.json -> fresh database -> data files -> db/data.sql -> another
# fresh database -> data files again. Every generated file must be byte-identical to data/, so nothing is lost or
# reordered on the way (ids, question order, LaTeX backslashes, Chinese characters, difficulty ratings).
#
#   python3 scripts/roundtrip_check.py              run the check (CI does this); exit 1 on any difference
#   python3 scripts/roundtrip_check.py --selftest   also prove the check catches planted losses
#
# Works in a temporary folder: data/, db/data.sql and db/helix.sqlite are never touched. Unlike `db.py check`, it doesn't
# start from db/data.sql, so it tests the code paths (sync, export, dump, build) rather than whether data.sql is current.
import copy, json, os, sqlite3, sys, tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import db, helix_data  # noqa: E402

DATA_DIR = helix_data.DIR


def fresh_db(path, sql=None):
    con = sqlite3.connect(path)
    con.execute("PRAGMA foreign_keys = ON")
    con.executescript(open(db.SCHEMA, encoding="utf-8").read())
    if sql: con.executescript(open(sql, encoding="utf-8").read())
    con.commit()
    return con


def write_to(folder, data, diff):
    """helix_data.write_data into another folder (it writes to its module-level DIR and CATALOGUE)."""
    os.makedirs(folder, exist_ok=True)
    data = {"F": helix_data.read_settings(), **data}  # the per-subject settings aren't in the database, so carry them over
    saved = helix_data.DIR, helix_data.CATALOGUE
    helix_data.DIR, helix_data.CATALOGUE = folder, os.path.join(folder, "index.json")
    try: helix_data.write_data(data, diff)
    finally: helix_data.DIR, helix_data.CATALOGUE = saved


def first_diff(a, b, path="$"):
    """Where two JSON values first differ, as a path like $.Q["slug"][3][2], with both values (shortened)."""
    if type(a) is not type(b): return f"{path}: {short(a)} != {short(b)}"
    if isinstance(a, dict):
        if list(a) != list(b):
            extra, missing = [k for k in a if k not in b], [k for k in b if k not in a]
            if extra or missing: return f"{path}: keys only in data/: {missing[:5]}, only in the copy: {extra[:5]}"
            return f"{path}: same keys in a different order, first {next(x for x, y in zip(a, b) if x != y)!r}"
        for k in a:
            if a[k] != b[k]: return first_diff(a[k], b[k], f"{path}[{json.dumps(k, ensure_ascii=False)}]")
    elif isinstance(a, list):
        if len(a) != len(b): return f"{path}: {len(b)} items in data/, {len(a)} in the copy"
        for i, (x, y) in enumerate(zip(a, b)):
            if x != y: return first_diff(x, y, f"{path}[{i}]")
    elif a != b: return f"{path}: {short(b)} in data/, {short(a)} in the copy"
    return None


def short(v):
    s = json.dumps(v, ensure_ascii=False)
    return s if len(s) <= 120 else s[:117] + "..."


# Collections the site only uses as lookups, so their order carries no meaning and the database doesn't keep it: the
# subtopic keys of a subject file's Q and of the catalogue's M and N (S sets the order shown), T's keys, E's subject keys,
# and C (a Set in js/data.js).
def canonical(name, obj, slug_order, subject_order):
    obj = dict(obj)
    if name == "index.json":
        obj["C"] = sorted(obj.get("C", []))
        for k in ("M", "N"): obj[k] = {s: obj[k][s] for s in sorted(obj[k], key=lambda s: slug_order.get(s, 1 << 30))}
        obj["E"] = {s: obj["E"][s] for s in sorted(obj["E"], key=lambda s: subject_order.get(s, 1 << 30))}
    else:
        obj["Q"] = {k: obj["Q"][k] for k in sorted(obj["Q"], key=lambda k: slug_order.get(k, 1 << 30))}
        obj["T"] = dict(sorted(obj["T"].items()))
    return obj


def serialise(obj):
    return (json.dumps(obj, separators=(",", ":"), ensure_ascii=False) + "\n").encode("utf-8")  # as helix_data._dump


def compare(folder, label, notes):
    """Compare every data file in folder with data/: byte-exact, apart from the order of the lookups above (noted, not failed)."""
    problems = []
    S = helix_data.read_catalogue()["S"]
    slug_order = {sub[0]: i for i, sub in enumerate(sub for s in S for t in s[4] for sub in t[2])}
    subject_order = {s[0]: i for i, s in enumerate(S)}
    for name in sorted(set(os.listdir(DATA_DIR)) | set(os.listdir(folder))):
        if not name.endswith(".json"): continue
        a, b = os.path.join(folder, name), os.path.join(DATA_DIR, name)
        if not os.path.exists(a) or not os.path.exists(b):
            problems.append(f"{label}: {name} {'missing from the copy' if os.path.exists(b) else 'not in data/'}"); continue
        ba, bb = open(a, "rb").read(), open(b, "rb").read()
        if ba == bb: continue
        ja, jb = json.loads(ba), json.loads(bb)
        if serialise(jb) != bb:
            problems.append(f"{label}: data/{name} is not in the writer's exact format (escaping or whitespace); rewrite it with helix_data.write_data")
        ca, cb = canonical(name, ja, slug_order, subject_order), canonical(name, jb, slug_order, subject_order)
        if serialise(ca) == serialise(cb):
            notes.add(f"data/{name}: same content; only the order of {'C, M, N or E' if name == 'index.json' else 'Q subtopic keys or T keys'} differs (unordered lookups)")
            continue
        where = first_diff(ca, cb) or "same JSON, different bytes"
        problems.append(f"{label}: data/{name} differs at {where}")
    return problems


def run(mutate=None):
    """The whole round trip. mutate(data) may change the exported DATA first (self-test only)."""
    original, diff, notes = helix_data.read_data(), helix_data.read_diff(), set()
    with tempfile.TemporaryDirectory() as tmp:
        con1 = fresh_db(os.path.join(tmp, "one.sqlite"))
        db.sync(con1, copy.deepcopy(original))
        d1 = db.export_data(con1)
        if mutate: mutate(d1)
        write_to(os.path.join(tmp, "one"), d1, diff)
        problems = compare(os.path.join(tmp, "one"), "JSON -> database -> JSON", notes)

        sql1 = os.path.join(tmp, "one.sql")
        db.dump(con1, sql1)
        con2 = fresh_db(os.path.join(tmp, "two.sqlite"), sql1)
        d2 = db.export_data(con2)
        if mutate: mutate(d2)
        write_to(os.path.join(tmp, "two"), d2, diff)
        problems += compare(os.path.join(tmp, "two"), "data.sql -> fresh database -> JSON", notes)

        sql2 = os.path.join(tmp, "two.sql")
        db.dump(con2, sql2)
        if open(sql1, "rb").read() != open(sql2, "rb").read():
            l1, l2 = open(sql1, encoding="utf-8").read().splitlines(), open(sql2, encoding="utf-8").read().splitlines()
            k = next((i for i, (x, y) in enumerate(zip(l1, l2)) if x != y), min(len(l1), len(l2)))
            problems.append(f"dump -> build -> dump: data.sql line {k + 1} changed: {(l1[k:k+1] or ['(end)'])[0][:150]!r} -> {(l2[k:k+1] or ['(end)'])[0][:150]!r}")
        con1.close(); con2.close()
    return problems, original, notes


def rename_first(d):
    q = next(q for lst in d["Q"].values() for q in lst if isinstance(q, list))
    d["T"][q[0] + "x"] = d["T"].pop(q[0]); q[0] += "x"


def selftest():
    """Each planted loss must be reported."""
    def first_written(d):
        return next(q for lst in d["Q"].values() for q in lst if isinstance(q, list) and q[1] == 1 and "\\" in q[3])
    def first_chinese(d):
        return next(q for lst in d["Q"].values() for q in lst if isinstance(q, list) and any("\u4e00" <= c <= "\u9fff" for c in q[2]))
    plants = {
        "a LaTeX backslash dropped": lambda d: first_written(d).__setitem__(3, first_written(d)[3].replace("\\", "", 1)),
        "Chinese text mangled": lambda d: first_chinese(d).__setitem__(2, first_chinese(d)[2].encode("utf-8").decode("latin-1")),
        "two questions swapped": lambda d: (lambda l: l.__setitem__(slice(0, 2), l[1::-1]))(next(iter(d["Q"].values()))),
        "a question id changed": rename_first,
    }
    ok = True
    for name, plant in plants.items():
        problems, _, _ = run(plant)
        caught = bool(problems)
        print(f"selftest: {name}: {'caught' if caught else 'NOT CAUGHT'}" + (f" ({problems[0][:110]})" if caught else ""))
        ok &= caught
    return ok


def main():
    problems, data, notes = run()
    for n in sorted(notes): print("note:", n)
    n = sum(len(v) for v in data["Q"].values()) + sum(len(v) for v in data["X"].values())
    if problems:
        print(f"round trip FAILED for {n} questions:"); print("\n".join("  " + p for p in problems)); sys.exit(1)
    print(f"round trip OK: {n} questions, {len(data['S'])} subjects; JSON -> database -> JSON and data.sql -> database -> data.sql are exact")
    if "--selftest" in sys.argv and not selftest(): sys.exit(1)


if __name__ == "__main__":
    main()
