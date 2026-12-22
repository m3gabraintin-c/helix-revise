# Recompute maths answers with SymPy and report mismatches. Never edits data.
#   python3 scripts/check_maths.py              -> writes reports/maths_check.md, prints counts
#   python3 scripts/check_maths.py --selftest   -> checks the parser and handlers on known cases
# Covers methods (Units 3&4), vce-methods12 and vce-spec12. For each single question (multiple choice or written)
# it recognises five kinds from the question text: derivatives, antiderivatives and definite integrals, equations to
# solve, remainders and quotients of polynomial division, and partial fractions. It works out the answer from the
# question, then compares it with the stored answer (the correct option, or expressions found in a written answer).
# Outcomes: match, mismatch (the stored answer parses and disagrees), or unchecked (not a supported kind, or the
# question or answer couldn't be parsed). Multi-part questions are LaTeX and are not checked yet.
# Needs: pip install sympy
import json, os, random, re, sys

import sympy as sp
from sympy.parsing.sympy_parser import (parse_expr, standard_transformations, implicit_multiplication_application,
                                        convert_xor)

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from helix_data import DIR, ROOT  # noqa: E402

SUBJECTS = ["methods", "vce-methods12", "vce-spec12"]
REPORT = os.path.join(ROOT, "reports", "maths_check.md")
x = sp.Symbol("x")
T = standard_transformations + (implicit_multiplication_application, convert_xor)
SUP = str.maketrans("⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺", "0123456789-+")
SUB = str.maketrans("₀₁₂₃₄₅₆₇₈₉₋", "0123456789-")
LOCALS = {"e": sp.E, "pi": sp.pi, "x": x, "ln": sp.log, "log": sp.log, "sqrt": sp.sqrt, "exp": sp.exp,
          "sin": sp.sin, "cos": sp.cos, "tan": sp.tan, "c": sp.Integer(0), "C": sp.Integer(0)}


class Skip(Exception):
    pass


def _balanced(s, i):
    """s[i] == '('; return index just past the matching ')'."""
    depth = 0
    for j in range(i, len(s)):
        depth += {"(": 1, ")": -1}.get(s[j], 0)
        if depth == 0:
            return j + 1
    raise Skip("unbalanced brackets")


def normalise(s):
    s = s.strip().rstrip(".").strip()
    s = (s.replace("−", "-").replace("–", "-").replace("×", "*").replace("·", "*").replace("÷", "/")
         .replace("π", "pi").replace("′", "").replace("’", "").replace("[", "(").replace("]", ")")
         .replace("{", "(").replace("}", ")").replace("\u2009", " ").replace("½", "(1/2)").replace("⅓", "(1/3)").replace("¼", "(1/4)")
         .replace("⅔", "(2/3)").replace("¾", "(3/4)"))
    s = re.sub(r"log_\(e\)|log_e|logₑ|\bln\b", "ln", s)
    s = re.sub(r"log_\((\d+)\)\s*\(", r"logb\1(", s)
    s = re.sub(r"log([₀-₉]+)\s*\(", lambda m: "logb%s(" % m.group(1).translate(SUB), s)
    # superscripts: x² -> x^(2), x⁻¹ -> x^(-1)
    s = re.sub(r"[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+", lambda m: "^(%s)" % m.group(0).translate(SUP), s)
    # √(...) and √x / √2
    out, i = "", 0
    while i < len(s):
        if s[i] == "√":
            j = i + 1
            if j < len(s) and s[j] == "(":
                k = _balanced(s, j)
                out += ("*" if out[-1:].isalnum() or out[-1:] == ")" else "") + "sqrt" + s[j:k]
                i = k
                continue
            m = re.match(r"\d+(\.\d+)?|[a-z]", s[j:])
            if not m:
                raise Skip("bad root")
            out += ("*" if out[-1:].isalnum() or out[-1:] == ")" else "") + "sqrt(%s)" % m.group(0)
            i = j + m.end()
            continue
        out += s[i]
        i += 1
    s = out
    s = re.sub(r"\b(sin|cos|tan)\s+([a-z0-9]+)", r"\1(\2)", s)  # cos x -> cos(x)
    while True:  # sin^(2)(x) -> (sin(x))^(2)
        m = re.search(r"\b(sin|cos|tan)\^\((\d+)\)\s*\(", s)
        if not m:
            break
        k = _balanced(s, m.end() - 1)
        s = s[:m.start()] + "(%s%s)^(%s)" % (m.group(1), s[m.end() - 1:k], m.group(2)) + s[k:]
    if re.search(r"[a-wyzA-Z]{2,}", re.sub(r"(?<![a-z])(sqrt|ln|log|logb\d+|exp|sin|cos|tan|pi)(?![a-z])", "", s)):
        raise Skip("words in expression")
    return s


def parse(s):
    s = normalise(s)
    s = re.sub(r"\+\s*[cC]\s*$", "", s)
    s = re.sub(r"logb(\d+)\(", r"logb_\1(", s)
    loc = dict(LOCALS)
    for b in set(re.findall(r"logb_(\d+)", s)):
        loc["logb_" + b] = (lambda base: (lambda v: sp.log(v, base)))(int(b))
    if not s or re.search(r"[<>≤≥∈∞∫|]", s):
        raise Skip("not an expression")
    try:
        e = parse_expr(s, local_dict=loc, transformations=T, evaluate=True)
    except Exception as err:  # noqa: BLE001 - any parse failure means unchecked
        raise Skip("parse: %s" % type(err).__name__)
    if not isinstance(e, sp.Expr) or (e.free_symbols - {x}):
        raise Skip("unknowns in expression")
    return e


def same(a, b, pts=None):
    """Numerically equal at several points where both are real and defined."""
    d = sp.lambdify(x, a - b, "mpmath") if (a.free_symbols or b.free_symbols) else None
    if d is None:
        try:
            return abs(complex(sp.N(a - b))) < 1e-6
        except TypeError:
            return False
    rnd = random.Random(0)
    ok = 0
    for _ in range(40):
        v = pts.pop() if pts else rnd.uniform(0.15, 2.9)
        try:
            r = complex(d(v))
        except Exception:  # noqa: BLE001 - outside the domain at this point
            continue
        if r != r:
            continue
        if abs(r) > 1e-6 * max(1, abs(complex(sp.N(a.subs(x, v))))):
            return False
        ok += 1
        if ok >= 6:
            return True
    return ok >= 3


EXPR_END = r"(?=\s*(?:,|;|:|\.\s|\.$|$|\?| with respect| and | then| for | where| hence| giving| simplif| in the form| over | is\b| equals| as\b))"


def strip_lhs(s):
    return re.sub(r"^\s*(?:dy/dx|d/dx\s*\(.*?\)|f\s*\(x\)|f\(x\)|y|g\(x\)|g\s*\(x\)|∫.*?dx|Remainder|remainder|quotient|Quotient)\s*=\s*", "", s.strip())


def candidates(ans, mcq):
    """Expressions to compare against: the option for MCQ, every '=' piece for written answers."""
    if mcq:
        return [strip_lhs(ans)]
    ans = re.sub(r"\[\d\]|\(\d marks?\)|\(1 mark\)", " ", ans)
    parts = re.split(r";|, so |, giving |\. |\bso\b|\bgives\b|\bhence\b|\bor\b", ans)
    out = []
    for p in parts:
        for seg in p.split("="):
            seg = seg.strip(" .,")
            if seg:
                out.append(seg)
    return out


def compare(expected, ans, mcq, check=same):
    parsed = []
    for c in candidates(ans, mcq):
        try:
            parsed.append(parse(c))
        except Skip:
            continue
    if not parsed:
        raise Skip("answer not parseable")
    if any(check(expected, p) for p in parsed):
        return True, parsed[0]
    if not mcq:
        raise Skip("written answer: no piece matches")  # too loose to call a mismatch
    return False, parsed[0]


# ---- kinds -------------------------------------------------------------------------------------------------------

def k_derivative(q):
    if re.search(r"first principles|stationary|gradient of the tangent|at x =|when x =|f′\((?!x)|tangent|normal", q):
        raise Skip("derivative at a point or applied")
    m = (re.search(r"(?:[Dd]ifferentiate|derivative of)\s+(?:y\s*=\s*|f\(x\)\s*=\s*)?(.+?)" + EXPR_END, q)
         or re.search(r"(?:If|Let|For)\s+(?:y|f\(x\))\s*=\s*(.+?),\s*(?:then\s*)?(?:dy/dx|f′\(x\)|the derivative)", q))
    if not m:
        raise Skip("derivative: no expression")
    f = parse(re.split(r",|\s+for\s+", m.group(1))[0])
    return sp.diff(f, x), "d/dx " + str(f)


INT = r"∫\s*(?:_?\(?([^\s()]+?)\)?\s*\^\s*\(?([^\s()]+?)\)?|([₀-₉₋]+)([⁰-⁹⁻]*|\^\(.+?\)))?\s*(.+?)\s*d([xt])"


def k_integral(q):
    if re.search(r"area|trapezium|∫.*∫|f\(x\) dx|g\(x\) dx|average", q):
        raise Skip("integral: applied or abstract")
    m = re.search(INT, q)
    if not m:
        m2 = re.search(r"antiderivative of\s+(.+?)" + EXPR_END, q)
        if not m2 or "Show that" in q:
            raise Skip("integral: no expression")
        f = parse(m2.group(1))
        return ("anti", f), "∫ " + str(f)
    lo, hi, slo, shi, body, var = m.groups()
    body = body.strip()
    if body.startswith("(") and body.endswith(")") and _balanced(body, 0) == len(body):
        body = body[1:-1]
    f = parse(body.replace(var, "x") if var == "t" else body)
    if slo:
        lo, hi = slo.translate(SUB), (shi[2:-1] if shi.startswith("^(") else shi.translate(SUP))
    if lo is not None:
        if not hi:
            raise Skip("integral: bounds")
        a, b = parse(lo), parse(hi)
        return ("def", sp.integrate(f, (x, a, b))), "∫[%s,%s] %s" % (a, b, f)
    return ("anti", f), "∫ " + str(f)


def k_solve(q):
    if re.search(r"[<>≤≥]", re.sub(r"(for|where|over)\s.*$", "", q)) or re.search(r"\bk\b|\bm\b|\ba\b and|z", q):
        raise Skip("solve: inequality, parameter or complex")
    m = re.search(r"Solve\s+(?:the equation\s+)?(.+?)\s*=\s*(.+?)(?:\s+(?:for|over|where)\s+(.+?))?" + r"(?=\s*(?:\.\s|\.$|$|\(\d|,\s*giving| exactly| giving| and| hence))", q)
    if not m:
        raise Skip("solve: no equation")
    lhs, rhs, dom = m.groups()
    eq = parse(lhs) - parse(rhs)
    lo = hi = None
    if dom:
        d = normalise(dom)
        mi = re.search(r"x\s*∈\s*\(?\s*(.+?)\s*,\s*(.+?)\s*\)?\s*$", d)
        mr = re.search(r"(.+?)\s*≤\s*x\s*≤\s*(.+)", d)
        mm = mi or mr
        if mm:
            lo, hi = parse(mm.group(1)), parse(mm.group(2))
        elif not re.fullmatch(r"x\s*(∈\s*R)?\s*", d):
            raise Skip("solve: domain")
    trig = eq.has(sp.sin, sp.cos, sp.tan)
    if trig and lo is None:
        raise Skip("solve: trig without interval")
    dom_set = sp.Interval(lo, hi) if lo is not None else sp.S.Reals
    try:
        sol = sp.solveset(eq, x, dom_set)
    except Exception:  # noqa: BLE001
        raise Skip("solve: sympy failed")
    if not isinstance(sol, sp.FiniteSet) or not sol:
        raise Skip("solve: not a finite set")
    return ("set", sorted(sol, key=lambda v: float(sp.N(v)))), "solve %s = 0" % eq


def k_remainder(q):
    m = re.search(r"(remainder|quotient)\b.*?(?:when|if)\s+(?:P\(x\)\s*=\s*|p\(x\)\s*=\s*)?(.+?)\s+is divided by\s+\(?(.+?)\)?" + EXPR_END, q)
    if not m:
        m = re.search(r"[Dd]ivide\s+(.+?)\s+by\s+\(?(.+?)\)?" + EXPR_END, q)
        if not m or "remainder" not in q and "quotient" not in q:
            raise Skip("division: no expression")
        kind = "remainder" if "remainder" in q else "quotient"
        num, den = m.groups()
    else:
        kind, num, den = m.groups()
    n, d = parse(num), parse(den)
    if n.is_Integer and d.is_Integer:  # number theory: 3^50 divided by 8
        return (n // d if kind == "quotient" else n % d), "%s of %s / %s" % (kind, n, d)
    if not (n.is_polynomial(x) and d.is_polynomial(x)):
        raise Skip("division: not polynomials")
    qq, rr = sp.div(sp.Poly(n, x), sp.Poly(d, x))
    return (qq if kind == "quotient" else rr).as_expr(), "%s of (%s)/(%s)" % (kind, n, d)


def k_partial(q):
    m = re.search(r"(?:Express|Write|Decompose)\s+(.+?)\s+(?:in|as|into)\s+(?:the sum of\s+)?partial fractions", q)
    if not m:
        raise Skip("partial fractions: no expression")
    f = parse(m.group(1))
    return ("pf", sp.apart(f, x), f), "apart " + str(f)


KINDS = [
    ("partial fractions", r"partial fraction", k_partial),
    ("division", r"remainder|quotient|[Dd]ivide .+ by", k_remainder),
    ("integral", r"∫|antiderivative", k_integral),
    ("derivative", r"[Dd]ifferentiate|derivative of|dy/dx (?:is|equals)|f′\(x\) (?:is|equals)|then (?:dy/dx|f′\(x\))", k_derivative),
    ("solve", r"\bSolve\b", k_solve),
]


def values_in(ans):
    """Numbers stated as x = ... in an answer (MCQ option or written text)."""
    a = re.sub(r"\[\d\]", " ", ans)
    vals = []
    for m in re.finditer(r"x\s*=\s*([^;=]+?)(?=$|;|\.\s|\.$|\bor\b\s*x\s*=|,\s*x\s*=|\[|\(\d marks?\)|, so|, which| since| because| only)", a):
        for piece in re.split(r",|\bor\b|\band\b", m.group(1)):
            piece = piece.strip(" .")
            if not piece:
                continue
            try:
                vals.append(parse(piece))
            except Skip:
                pass
    if not vals and re.fullmatch(r"[\d\s.,/−\-+√π()a-z²³]+", ans.strip()) and "x" not in ans:
        for piece in re.split(r",|\bor\b|\band\b", ans):
            try:
                vals.append(parse(piece))
            except Skip:
                pass
    return vals


def check(qtext, ans, mcq):
    for kind, trig, fn in KINDS:
        if re.search(trig, qtext):
            break
    else:
        return None
    expected, desc = fn(qtext)
    if isinstance(expected, tuple) and expected[0] == "anti":
        f = expected[1]
        ok, got = compare(f, ans, mcq, check=lambda a, b: same(a, sp.diff(b, x)))
        return kind, ok, "an antiderivative of %s" % sp.simplify(f), got
    if isinstance(expected, tuple) and expected[0] == "def":
        ok, got = compare(expected[1], ans, mcq)
        return kind, ok, sp.nsimplify(expected[1]), got
    if isinstance(expected, tuple) and expected[0] == "pf":
        ok, got = compare(expected[2], ans, mcq)
        return kind, ok, expected[1], got
    if isinstance(expected, tuple) and expected[0] == "set":
        sol = expected[1]
        vals = values_in(ans)
        if not vals:
            raise Skip("answer: no x values")
        found = [any(same(s, v) for v in vals) for s in sol]
        extra = [v for v in vals if not any(same(s, v) for s in sol)]
        if all(found) and (not extra or not mcq):
            return kind, True, sol, vals
        if not mcq:  # working mentions other values (u = 5, x ≈ 2.21), so only a full match counts for written answers
            raise Skip("written answer: not every solution found")
        return kind, False, ", ".join(map(str, sol)), ", ".join(map(str, vals))
    ok, got = compare(expected, ans, mcq)
    return kind, ok, expected, got


def questions():
    for sid in SUBJECTS:
        d = json.load(open(os.path.join(DIR, sid + ".json"), encoding="utf-8"))
        for slug, qs in d["Q"].items():
            for q in qs:
                if isinstance(q, dict):
                    yield sid, q["id"], None, None, None
                elif q[1] == 0:
                    yield sid, q[0], q[2], q[3][q[4]], True
                else:
                    yield sid, q[0], q[2], q[3], False


def run():
    res = {"match": [], "mismatch": [], "unchecked": [], "other": [], "multi": []}
    reasons = {}
    for sid, qid, text, ans, mcq in questions():
        if text is None:
            res["multi"].append(qid)
            continue
        try:
            out = check(text, ans, mcq)
        except Skip as s:
            res["unchecked"].append((sid, qid, str(s)))
            reasons[str(s).split(":")[0]] = reasons.get(str(s).split(":")[0], 0) + 1
            continue
        except Exception as err:  # noqa: BLE001 - a sympy edge case should not stop the run
            res["unchecked"].append((sid, qid, "error: %s" % type(err).__name__))
            reasons["error"] = reasons.get("error", 0) + 1
            continue
        if out is None:
            res["other"].append(qid)
            continue
        kind, ok, exp, got = out
        (res["match"] if ok else res["mismatch"]).append((sid, qid, kind, text, ans, exp, got))
    return res, reasons


def write_report(res, reasons):
    m, mm, u = res["match"], res["mismatch"], res["unchecked"]
    total = sum(len(v) for v in res.values())
    L = ["# Maths answer check (SymPy)", "",
         "Generated by `python3 scripts/check_maths.py`. Nothing in data/ was changed. Subjects: %s." % ", ".join(SUBJECTS), "",
         "| | Questions |", "|---|---|",
         "| Checked, answer matches | %d |" % len(m),
         "| Checked, **possible mismatch** | %d |" % len(mm),
         "| Recognised kind, but couldn't check (parse or scope) | %d |" % len(u),
         "| Not a kind this script checks | %d |" % len(res["other"]),
         "| Multi-part (LaTeX, not checked yet) | %d |" % len(res["multi"]),
         "| Total | %d |" % total, "",
         "A mismatch means the stored answer parsed and disagreed with SymPy. Read each one before changing anything: "
         "the parser can misread a question.", "", "## Possible mismatches", ""]
    if mm:
        L += ["| id | kind | stored answer | computed |", "|---|---|---|---|"]
        for sid, qid, kind, text, ans, exp, got in sorted(mm, key=lambda r: r[1]):
            cell = lambda s: str(s).replace("|", "\\|").replace("\n", " ")[:160]
            L.append("| `%s` | %s | %s | %s |" % (qid, kind, cell(ans), cell(exp)))
    else:
        L.append("None.")
    by_kind = {}
    for r in m:
        by_kind[r[2]] = by_kind.get(r[2], 0) + 1
    L += ["", "## Matches by kind", ""] + ["- %s: %d" % kv for kv in sorted(by_kind.items())]
    L += ["", "## Why recognised questions weren't checked", ""] + ["- %s: %d" % kv for kv in sorted(reasons.items(), key=lambda kv: -kv[1])]
    L += ["", "<details><summary>Unchecked ids</summary>", ""] + ["- `%s`: %s" % (qid, why) for sid, qid, why in u] + ["", "</details>", ""]
    os.makedirs(os.path.dirname(REPORT), exist_ok=True)
    open(REPORT, "w", encoding="utf-8").write("\n".join(L))


def selftest():
    cases = [
        ("If f(x) = 4x³ − 5x² + 7, then f′(x) is", "12x² − 10x", True, True),
        ("If f(x) = 4x³ − 5x² + 7, then f′(x) is", "12x² − 5x", True, False),
        ("If y = e^(x²), then dy/dx equals:", "2xe^(x²)", True, True),
        ("Find ∫ sin(2x) dx.", "−(1/2)cos(2x) + c", True, True),
        ("For x < 1/2, ∫ 4/(1 − 2x) dx is", "−2log_{e}(1 − 2x) + c", True, True),
        ("Evaluate ∫₀⁴ √x dx.", "16/3", True, True),
        ("Evaluate ∫₀⁴ √x dx.", "8", True, False),
        ("Find the remainder when 3x⁴ − 2x³ + x − 7 is divided by x + 2.", "55", True, True),
        ("What is the remainder when P(x) = x³ − 2x² + x − 5 is divided by (x − 2)?", "−3", True, True),
        ("Solve log_{2}(x + 3) = 4.", "x = 13", True, True),
        ("Solve 4^x − 3 × 2^x − 4 = 0.", "x = 2", True, True),
        ("Solve 2cos(x) + √2 = 0 for x ∈ [0, 2π].", "x = 3π/4, 5π/4", True, True),
        ("Solve 2cos(x) + √2 = 0 for x ∈ [0, 2π].", "x = π/4, 7π/4", True, False),
        ("Express 5/((x − 1)(x + 4)) in partial fractions.", "1/(x − 1) − 1/(x + 4)", True, True),
        ("Express 5/((x − 1)(x + 4)) in partial fractions.", "1/(x − 1) + 1/(x + 4)", True, False),
    ]
    bad = 0
    for q, a, mcq, want in cases:
        try:
            got = check(q, a, mcq)[1]
        except Skip as s:
            got = "skip: %s" % s
        if got is not want:
            bad += 1
            print("FAIL", q, "|", a, "->", got)
    print("selftest: %d/%d ok" % (len(cases) - bad, len(cases)))
    return bad == 0


if __name__ == "__main__":
    if "--selftest" in sys.argv:
        sys.exit(0 if selftest() else 1)
    res, reasons = run()
    write_report(res, reasons)
    print("matches %d, possible mismatches %d, recognised but unchecked %d, other kinds %d, multi-part %d"
          % (len(res["match"]), len(res["mismatch"]), len(res["unchecked"]), len(res["other"]), len(res["multi"])))
    print("report:", os.path.relpath(REPORT, ROOT))
