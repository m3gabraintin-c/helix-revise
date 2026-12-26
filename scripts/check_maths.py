# Recompute maths answers with SymPy and report mismatches. Never edits data.
#   python3 scripts/check_maths.py              -> writes reports/maths_check.md, prints counts
#   python3 scripts/check_maths.py --selftest   -> checks the parser and handlers on known cases
# Covers methods, specialist and general (Units 3&4), vce-methods12 and vce-spec12. For each single question (multiple
# choice or written) it tries the algebra and calculus kinds in this file, then the probability, statistics, trig,
# complex, vector, matrix, sequence and finance kinds in check_maths_kinds.py. It works out the answer from the question
# text, then compares it with the stored answer (the correct option, or the values stated in a written answer).
# Outcomes: match, mismatch (the stored answer was read and disagrees), or unchecked (not a supported kind, or the
# question or answer couldn't be read with confidence). For multiple choice it also tries the wrong options, and lists
# any that fit the question too. Multi-part questions are not checked yet.
# Needs: pip install sympy
import json, os, random, re, sys

import sympy as sp
from sympy.parsing.sympy_parser import (parse_expr, standard_transformations, implicit_multiplication_application,
                                        convert_xor)

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from helix_data import DIR, ROOT  # noqa: E402
import check_maths_kinds as more  # noqa: E402

SUBJECTS = ["methods", "vce-methods12", "vce-spec12", "specialist", "general"]
REPORT = os.path.join(ROOT, "reports", "maths_check.md")
x = sp.Symbol("x")
T = standard_transformations + (implicit_multiplication_application, convert_xor)
SUP = str.maketrans("⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺", "0123456789-+")
SUB = str.maketrans("₀₁₂₃₄₅₆₇₈₉₋", "0123456789-")
LOCALS = {"e": sp.E, "pi": sp.pi, "x": x, "ln": sp.log, "log": sp.log, "sqrt": sp.sqrt, "exp": sp.exp,
          "sin": sp.sin, "cos": sp.cos, "tan": sp.tan, "sec": sp.sec,
          "cosec": sp.csc, "cot": sp.cot, "asin": sp.asin, "acos": sp.acos, "atan": sp.atan, "c": sp.Integer(0), "C": sp.Integer(0)}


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
    s = re.sub(r"log(?:_(\d+)|([₀-₉]+))\s*(\(|x\b|\d+)", lambda m: "logb%s%s" % (m.group(1) or m.group(2).translate(SUB), "(" if m.group(3) == "(" else "(%s)" % m.group(3)), s)
    s = re.sub(r"log([₀-₉]+)\s*\(", lambda m: "logb%s(" % m.group(1).translate(SUB), s)
    s = re.sub(r"ˣ", "^(x)", s)
    s = re.sub(r"\bln\s+(\d+|x)(?![\w(])", r"ln(\1)", s)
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
    s = re.sub(r"\bln\s*\|([^|]+)\|", r"(1/2)*ln((\1)^2)", s)  # log|u| for either sign of u
    s = re.sub(r"(?<![a-z])(sin|cos|tan)\^\(-1\)", r"a\1", s)
    s = re.sub(r"(?<![a-z])(cosec|sec|cot|sin|cos|tan)(\^\(\d+\))?\s*([0-9]*[a-z])(?![\w(])", r"\1\2(\3)", s)  # cos x -> cos(x)
    while True:  # sin^(2)(x) -> (sin(x))^(2)
        m = re.search(r"(?<![a-z])(cosec|sec|cot|sin|cos|tan)\^\((\d+)\)\s*\(", s)
        if not m:
            break
        k = _balanced(s, m.end() - 1)
        s = s[:m.start()] + "(%s%s)^(%s)" % (m.group(1), s[m.end() - 1:k], m.group(2)) + s[k:]
    if re.search(r"[a-wyzA-Z]{2,}", re.sub(r"(?<![a-z])(sqrt|ln|log|logb\d+|exp|a?sin|a?cos|a?tan|cosec|sec|cot|pi)(?![a-z])", "", s)):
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
    if re.search(r"NOT|stationary|coordinates|gradient |[Ss]how|gradient of the tangent|at x =|when x =|f′\((?!x)|tangent|normal", q):
        raise Skip("derivative at a point or applied")
    m = (re.search(r"(?:[Dd]ifferentiate|derivative of)\s+(?:y\s*=\s*|f\(x\)\s*=\s*)?(.+?)" + EXPR_END, q)
         or re.search(r"(?:If|Let|For)\s+(?:y|f\(x\))\s*=\s*(.+?),\s*(?:then\s*)?(?:dy/dx|f′\(x\)|the derivative)", q))
    if not m:
        raise Skip("derivative: no expression")
    s = re.sub(r"^(?:[yf]|f\(x\))\s*=\s*", "", re.split(r",|\s+for\s+", m.group(1))[0])
    f = parse(s)
    return sp.diff(f, x), "d/dx " + str(f)


INT = r"∫\s*(?:«(.+?)»«(.+?)»)?\s*(.+?)\s*d([xt])(?![a-z])"


def _bounds(q):
    """Write every way of giving the bounds (∫₀^π, ∫₁^(e²), ∫_{0}^{1}, ∫₀⁴) as ∫₍lo₎^(hi) with plain characters."""
    out, i = "", 0
    while True:
        j = q.find("∫", i)
        if j < 0:
            return out + q[i:]
        out += q[i:j + 1]
        i = j + 1
        parts = []
        if re.match(r"\([^()]*\)\^", q[i:]):  # delatex writes ∫(a)^(b)
            q = q[:i] + "_" + q[i:]
        for mark, script in (("_", "₀₁₂₃₄₅₆₇₈₉₋"), ("^", "⁰¹²³⁴⁵⁶⁷⁸⁹⁻")):
            k = i
            if q[k:k + 1] == mark and q[k + 1:k + 2] in ("(", "{"):
                e = _balanced(q.replace("{", "(").replace("}", ")"), k + 1)
                parts.append(q[k + 2:e - 1])
            elif q[k:k + 1] == mark:
                m = re.match(r"[−-]?(?:\d+|π|e)", q[k + 1:])
                if not m:
                    break
                e = k + 1 + m.end()
                parts.append(m.group(0))
            else:
                e = k
                while e < len(q) and q[e] in script:
                    e += 1
                if e == k:
                    break
                parts.append(q[k:e].translate(SUB).translate(SUP))
            i = e
        if len(parts) == 2:
            out += "«%s»«%s»" % tuple(parts)
        elif parts:
            raise Skip("integral: bounds")


def k_integral(q):
    if re.search(r"area|trapezium|∫.*∫|f\(x\) dx|g\(x\) dx|average|rectangle|[Hh]ow many|expressed as|can be written|equivalent|substitution .*(?:is|gives)$", q):
        raise Skip("integral: applied or abstract")
    if "NOT" in q:
        raise Skip("integral: which is not")
    q = _bounds(q)
    m = re.search(INT, q)
    if not m:
        m2 = re.search(r"antiderivative of\s+(.+?)" + EXPR_END, q)
        if not m2 or "Show that" in q:
            raise Skip("integral: no expression")
        f = parse(m2.group(1))
        return ("anti", f), "∫ " + str(f)
    lo, hi, body, var = m.groups()
    body = body.strip()
    if body.startswith("(") and body.endswith(")") and _balanced(body, 0) == len(body):
        body = body[1:-1]
    f = parse(body.replace(var, "x") if var == "t" else body)
    if lo is not None:
        a, b = parse(lo), parse(hi)
        return ("def", sp.integrate(f, (x, a, b))), "∫[%s,%s] %s" % (a, b, f)
    return ("anti", f), "∫ " + str(f)


def k_solve(q):
    q = q.replace("θ", "x")
    if re.search(r"dy/dx|dP/dt|[xyz]\s*[+−-]\s*\w*[yz]|[yz] =", q):
        raise Skip("solve: more than one unknown")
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
    if not isinstance(sol, sp.FiniteSet) and not trig:
        try:  # sums of logarithms: solve() finds the roots, and each one is put back in to drop the false ones
            sol = sp.FiniteSet(*[r for r in sp.solve(eq, x) if r.is_real and r in dom_set and abs(complex(sp.N(eq.subs(x, r)))) < 1e-9
                                 and all(sp.N(a.args[0].subs(x, r)) > 0 for a in eq.atoms(sp.log))])
        except Exception:  # noqa: BLE001
            raise Skip("solve: sympy failed")
    if not isinstance(sol, sp.FiniteSet) or not sol:
        raise Skip("solve: not a finite set")
    return ("set", sorted(sol, key=lambda v: float(sp.N(v)))), "solve %s = 0" % eq


def k_remainder(q):
    m = re.search(r"(remainder|quotient)\b.*?(?:when|if)\s+(?:P\(x\)\s*=\s*|p\(x\)\s*=\s*)?(.+?)\s+is divided by\s+\(?(.+?)\)?" + EXPR_END, q)
    if not m:
        m = re.search(r"()[Ww]hen\s+(?:P\(x\)\s*=\s*)?(.+?)\s+is divided by\s+\(?(.+?)\)?,?\s+(?:what is )?the (?=quotient|remainder)", q)
        if m and re.search(r"the (?:quotient|remainder)(?: is)?\??$", q.strip()):
            kind, num, den = re.search(r"(quotient|remainder)(?: is)?\??$", q.strip()).group(1), m.group(2), m.group(3)
            m = None
        else:
            kind = None
            m = re.search(r"[Dd]ivide\s+(.+?)\s+by\s+\(?(.+?)\)?" + EXPR_END, q)
        if kind is None:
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
    m = (re.search(r"(?:Express|Write|Decompose)\s+(.+?)\s+(?:in|as|into)\s+(?:the sum of\s+|a polynomial plus\s+)?partial fractions", q)
         or re.search(r"In partial fractions,\s+(.+?)\s+equals", q))
    if not m:
        raise Skip("partial fractions: no expression")
    f = parse(m.group(1))
    return ("pf", sp.apart(f, x), f), "apart " + str(f)


def _letters(s, names):
    """Parse an expression that uses the given letters as unknowns."""
    e = more.expr(s, **{n: sp.Symbol(n) for n in names})
    if e.free_symbols - {sp.Symbol(n) for n in names}:
        raise Skip("unknowns in expression")
    return e


def k_coefficients(q):
    """Unknown coefficients of P(x) from its factors and remainders."""
    q = more.clean(q)
    m = re.search(r"(?:P\(x\) = |[Ww]hen |value of [akm] does |of )(-?\d*x\^?[^=,.]*?[abkm][^=,.]*?)(?=\.|,| is | has | leaves?| and | when|\?|$)", q)
    if not m or re.search(r"[Ss]how|x\^2 [+-] \d+ (?:is|as)", q):
        raise Skip("coefficients: no polynomial")
    names = sorted(set(re.findall(r"(?<![a-z])[abkm](?![a-z])|(?<=\d)[abkm]|[abkm](?=x)", m.group(1))))
    P = _letters(m.group(1), names + ["x"])
    LIN = r"\(?(\d*x [+-] \d+)\)?"
    eqs = []
    root = lambda s: sp.solve(_letters(s, ["x"]), x)[0]
    for d, r in re.findall(r"divided by " + LIN + r",? (?:the )?remainder is (-?\d+)", q):
        eqs.append(P.subs(x, root(d)) - int(r))
    for r, d in re.findall(r"remainder of (-?\d+) when (?:it is )?divided by " + LIN, q):
        eqs.append(P.subs(x, root(d)) - int(r))
    for d, r in re.findall(r"remainder when P\(x\) is divided by " + LIN + r" is (-?\d+)", q):
        eqs.append(P.subs(x, root(d)) - int(r))
    for d in re.findall(LIN + r" (?:is|as) a factor", q) + re.findall(r"divisible by " + LIN, q):
        eqs.append(P.subs(x, root(d)))
    un = [sp.Symbol(n) for n in names]
    sol = sp.solve(eqs, un, dict=True) if len(eqs) == len(un) else []
    if len(sol) != 1:
        raise Skip("coefficients: conditions")
    return ("named", {str(k): v for k, v in sol[0].items()}), "coefficients"


def k_system(q):
    """Simultaneous linear equations in x, y and z."""
    q = re.sub(r"\b(?:using|by|for|and state|and interpret|and describe|,? stating)\b.*$", "", more.clean(q))
    m = re.search(r"(?:[Ss]olve|system)[^=]*?(?=-?\d*[xyz]\b)(.*?)(?:\.\s|\.$|$|\(\d+ mark)", q)
    if not m:
        raise Skip("system: no equations")
    parts = [p for p in re.split(r",|;|\band\b", m.group(1)) if p.strip()]
    if len(parts) < 2 or any(p.count("=") != 1 for p in parts):
        raise Skip("system: no equations")
    eqs = [_letters(a, "xyz") - _letters(b, "xyz") for a, b in (p.split("=") for p in parts)]
    un = sorted(set().union(*(e.free_symbols for e in eqs)), key=str)
    if any(sp.total_degree(e) != 1 for e in eqs):
        raise Skip("system: not linear")
    sol = sp.solve(eqs, un, dict=True)
    if len(sol) != 1 or any(v.free_symbols for v in sol[0].values()):
        raise Skip("system: not unique")
    return ("named", {str(k): v for k, v in sol[0].items()}), "system"


def k_complex_roots(q):
    """Polynomial equations in z, over the complex numbers."""
    m = re.search(r"[Ss]olve\s+([^=]*z[^=]*?)\s*=\s*(.+?)(?=\s+(?:over|for|exactly)|,|\.\s|\.$|$|\s\(\d+ mark)", q)
    if not m:
        raise Skip("complex equation: wording")
    z = sp.Symbol("z")
    e = sp.expand(more.cx(m.group(1), z=z) - more.cx(m.group(2), z=z))
    if e.free_symbols != {z} or not e.is_polynomial(z):
        raise Skip("complex equation: not a polynomial")
    return ("roots", [complex(r) for r in sp.Poly(e, z).nroots()]), "roots"


def k_de(q):
    """dy/dx = f(x, y) with a starting value: substitute the stored y back in instead of solving."""
    t = more.clean(q)
    m = re.search(r"dy/dx = (.+?)(?=,| given| with| for |\. | where)", t)
    c = re.search(r"y\((-?[\d.]+|pi)\) = (-?[\d.]+)", t) or re.search(r"()y = (-?[\d.]+) when x = (-?[\d.]+)", t)
    if not m or not c:
        raise Skip("differential equation: wording")
    x0, y0 = (c.group(1), c.group(2)) if c.group(1) else (c.group(3), c.group(2))
    return ("de", _letters(m.group(1), "xy"), sp.sympify(x0), sp.sympify(y0)), "differential equation"


def check_de(f, x0, y0, ans, mcq):
    Y, seen = sp.Symbol("y"), []
    for m in re.finditer(r"(?<![\w^(])y\s*=\s*(.+?)(?=,|;|\.\s|\.$|$| for | valid| \[|\[)", ans):
        try:
            g = parse(m.group(1).split("=")[-1])
        except Skip:
            continue
        seen.append(g)
        if abs(float(g.subs(x, x0) - y0)) < 1e-9 and same(sp.diff(g, x), f.subs(Y, g), pts=[float(x0) + d for d in (.05, .1, .15, .2, .25, .3)]):
            return True, g
    if not seen:
        raise Skip("answer not parseable")
    if not mcq:
        raise Skip("written answer: no piece matches")
    return False, seen[0]


KINDS = [
    ("unknown coefficients", r"(?:divi|factor|remainder).*(?:[Ff]ind (?:k|a|the values? of)\b|value of [akm]\b|[Ww]hat is [akm]\?)|value of [akm] does", k_coefficients),
    ("differential equations", r"dy/dx = .*(?:y\(|when x)", k_de),
    ("simultaneous equations", r"\b[Ss]olve\b.*[xy].*=.*(?:,|and).*=", k_system),
    ("complex equations", r"\b[Ss]olve z|\b[Ss]olve .*z.*=.*over C", k_complex_roots),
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
    for m in re.finditer(r"x\s*=\s*([^;=]+?)(?=$|;|\.\s|\.$|\bor\b\s*x\s*=|,\s*x\s*=|\[|\(\d marks?\)| \(|, so|, which| since| because| only)", a):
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
    """The algebra and calculus kinds first, then the kinds in check_maths_kinds.py. None if no kind fits."""
    why = None
    for fn in (check_algebra, more.check):
        try:
            out = fn(qtext, ans, mcq)
        except (Skip, more.Skip) as s:
            why = why or Skip(str(s))
            continue
        except Exception as err:  # noqa: BLE001 - a sympy edge case should not stop the run
            why = why or Skip("error: %s" % type(err).__name__)
            continue
        if out:
            return out
    if why:
        raise why
    return None


def check_algebra(qtext, ans, mcq):
    qtext, ans = more.delatex(qtext), more.delatex(ans)
    why = None
    for kind, trig, fn in KINDS:
        if re.search(trig, qtext):
            try:
                expected, desc = fn(qtext)
                break
            except (Skip, more.Skip) as s:
                why = Skip(str(s))
            except (TypeError, ValueError, IndexError, NotImplementedError, sp.PolynomialError) as err:
                why = Skip("error: %s" % type(err).__name__)
    else:
        if why:
            raise why
        return None
    if isinstance(expected, tuple) and expected[0] == "named":
        want, got = expected[1], {}
        for n, v in re.findall(r"(?<![\w])([a-z])\s*=\s*([−-]?[\d./√]+)(?=\s*(?:,|;|\.|\[|$|and\b|for\b|\())", ans):
            got.setdefault(n, []).append(more.num(v.rstrip(".")))
        if mcq and not got and len(want) == 1:
            got = {n: [more.num(ans)] for n in want}
        if not set(want) <= set(got):
            raise Skip("answer not parseable")
        return kind, all(any(abs(more.f(g) - more.f(want[n])) < 1e-6 for g in got[n]) for n in want), want, got
    if isinstance(expected, tuple) and expected[0] == "roots":
        ok, got = more.judge(("complex", expected[1]), ans, mcq)
        if not ok and not mcq:
            raise Skip("written answer: not every solution found")
        return kind, ok, expected[1], got
    if isinstance(expected, tuple) and expected[0] == "de":
        ok, got = check_de(*expected[1:], ans, mcq)
        return kind, ok, "dy/dx = %s" % expected[1], got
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


def questions(rows=False):
    for sid in SUBJECTS:
        d = json.load(open(os.path.join(DIR, sid + ".json"), encoding="utf-8"))
        for slug, qs in d["Q"].items():
            for q in qs:
                if isinstance(q, dict):
                    yield sid, q["id"], None, None, None
                elif rows:
                    yield sid, q
                elif q[1] == 0:
                    yield sid, q[0], q[2], q[3][q[4]], True
                else:
                    yield sid, q[0], q[2], q[3], False


# What a person decided after reading a listed question. Add to this when you rule one out or raise one.
NOTES = {
    "general-1-4-18": "**Needs a fix.** The 68–95–99.7% rule gives 83.85%, but the exact probability is 83.9995%, so a student with a calculator picks 84% and is "
                      "marked wrong. Proposed fix: start the question \"Using the 68–95–99.7% rule,\" and change the 84% option to 68%.",
    "methods-7-4-16": "Fine: 0.6 is Pr(B | A), and 9/16 = 0.5625 only rounds to it.",
    "methods12a3-an-1": "Fine: the option leaves out + c on purpose.",
}


def also_fits(q):
    """Wrong options that the checker would accept as well."""
    for i, option in enumerate(q[3]):
        if i != q[4]:
            try:
                out = check(q[2], option, True)
            except Skip:
                continue
            if out and out[1]:
                yield option


def run():
    res = {"match": [], "mismatch": [], "unchecked": [], "other": [], "multi": [], "also": []}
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
    good = {r[1] for r in res["match"]}
    res["also"] = [(q[0], q[3][q[4]], o) for sid, q in (r for r in questions(rows=True) if len(r) == 2) if q[1] == 0 and q[0] in good for o in also_fits(q)]
    return res, reasons


def write_report(res, reasons):
    m, mm, u = res["match"], res["mismatch"], res["unchecked"]
    total = sum(len(v) for k, v in res.items() if k != "also")
    L = ["# Maths answer check (SymPy)", "",
         "Generated by `python3 scripts/check_maths.py`. Nothing in data/ was changed. Subjects: %s." % ", ".join(SUBJECTS), "",
         "| | Questions |", "|---|---|",
         "| Checked, answer matches | %d |" % len(m),
         "| Checked, **possible mismatch** | %d |" % len(mm),
         "| Recognised kind, but couldn't check (parse or scope) | %d |" % len(u),
         "| Not a kind this script checks | %d |" % len(res["other"]),
         "| Multi-part (not checked yet) | %d |" % len(res["multi"]),
         "| Total | %d |" % total, "",
         "A mismatch means the stored answer parsed and disagreed with SymPy. Read each one before changing anything: "
         "the parser can misread a question.", "", "## Possible mismatches", ""]
    cell = lambda s: str(s).replace("|", "\\|").replace("\n", " ")[:160]
    if mm:
        L += ["| id | kind | stored answer | computed |", "|---|---|---|---|"]
        for sid, qid, kind, text, ans, exp, got in sorted(mm, key=lambda r: r[1]):
            L.append("| `%s` | %s | %s | %s |" % (qid, kind, cell(ans), cell(exp)))
    else:
        L.append("None.")
    L += ["", "## Wrong options that also fit", "",
          "Every wrong option of a matched multiple-choice question is checked too. These fit the question as well, so each was read by hand.", ""]
    L += ["| id | correct option | also fits | verdict |", "|---|---|---|---|"] if res["also"] else ["None."]
    L += ["| `%s` | %s | %s | %s |" % (qid, cell(a), cell(o), NOTES.get(qid, "Not read yet.").replace("|", "\\|")) for qid, a, o in res["also"]]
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
        ("Differentiate sin⁻¹(3x).", "3/√(1 − 9x²)", True, True),
        ("Use first principles to find the derivative of f(x) = x² + 4x.", "f′(x) = 2x + 4", False, True),
        ("∫ 3x²/(x³ + 4) dx equals", "log_{e}|x³ + 4| + c", True, True),
        ("\\(\\displaystyle\\int_0^2 \\frac{1}{4 + x^2}\\,dx\\) equals:", "\\(\\frac{\\pi}{8}\\)", True, True),
        ("\\(\\displaystyle\\int_0^2 \\frac{1}{4 + x^2}\\,dx\\) equals:", "\\(\\frac{\\pi}{4}\\)", True, False),
        ("Solve log₃(x) + log₃(x − 8) = 2.", "x = 9", True, True),
        ("Solve log₃(x) + log₃(x − 8) = 2.", "x = 9 or x = −1", True, False),
        ("In partial fractions, 3x/((x − 2)(x + 1)) equals", "2/(x − 2) + 1/(x + 1)", True, True),
        ("When P(x) = x³ + ax − 2 is divided by (x − 3) the remainder is 7. What is a?", "−6", True, True),
        ("When P(x) = x³ + ax − 2 is divided by (x − 3) the remainder is 7. What is a?", "6", True, False),
        ("Solve the system x + y + z = 6, 2x − y + z = 3, x + 2y − z = 2.", "x = 1, y = 2, z = 3", False, True),
        ("Solve the system x + y + z = 6, 2x − y + z = 3, x + 2y − z = 2.", "x = 1, y = 3, z = 2", False, False),
        ("Solve z² + 2z + 5 = 0 over C.", "z = −1 ± 2i", False, True),
        ("Solve z² + 2z + 5 = 0 over C.", "z = 1 ± 2i", True, False),
        ("Solve dy/dx = 2x(y − 1) given y(0) = 4.", "y = 1 + 3e^(x²)", True, True),
        ("Solve dy/dx = 2x(y − 1) given y(0) = 4.", "y = 4e^(x²)", True, False),
        ("The exact value of sin(7π/6) is", "−1/2", True, True),
        ("The exact value of sin(7π/6) is", "1/2", True, False),
        ("If z = 3 + 4i, then |z| equals", "5", True, True),
        ("If z = 3 + 4i, then |z| equals", "7", True, False),
        ("If a = i + 2j − k and b = 3i − j + 2k, then a·b equals", "−1", True, True),
        ("If a = i + 2j − k and b = 3i − j + 2k, then a·b equals", "7", True, False),
        ("A unit vector perpendicular to both i + j and j + k is", "(1/√3)(i − j + k)", True, True),
        ("The determinant of [[4, 3], [2, 5]] is", "14", True, True),
        ("The determinant of [[4, 3], [2, 5]] is", "26", True, False),
        ("X ~ Bi(5, 0.4). Find Pr(X = 2), correct to four decimal places.", "0.3456", True, True),
        ("X ~ Bi(5, 0.4). Find Pr(X = 2), correct to four decimal places.", "0.2304", True, False),
        ("X ~ N(50, 4²). Find Pr(X < 54), correct to four decimal places.", "0.8413", True, True),
        ("X ~ N(50, 4²). Find Pr(X < 54), correct to four decimal places.", "0.1587", True, False),
        ("X takes the values 0, 1, 2, 3 with probabilities 0.1, 0.3, 0.4 and 0.2 respectively. Find E(X).", "1.7", True, True),
        ("X takes the values 0, 1, 2, 3 with probabilities 0.1, 0.3, 0.4 and 0.2 respectively. Find E(X).", "1.5", True, False),
        ("Pr(A) = 0.5, Pr(B) = 0.4 and Pr(A ∩ B) = 0.2. Pr(A ∪ B) equals", "0.7", True, True),
        ("Pr(A) = 0.5, Pr(B) = 0.4 and Pr(A ∩ B) = 0.2. Pr(A ∪ B) equals", "0.9", True, False),
        ("$8000 is invested at 6% per annum compounding monthly. Find the value after 3 years.", "$9573.44", True, True),
        ("$8000 is invested at 6% per annum compounding monthly. Find the value after 3 years.", "$9528.13", True, False),
        ("A loan of $20 000 at 6% per annum compounding monthly is repaid over 5 years. Find the monthly repayment.", "$386.66", True, True),
        ("A loan of $20 000 at 6% per annum compounding monthly is repaid over 5 years. Find the monthly repayment.", "$433.33", True, False),
        ("A sequence is defined by u₀ = 2, uₙ₊₁ = 0.5uₙ + 6. In the long term, the values of uₙ approach", "12", True, True),
        ("A sequence is defined by u₀ = 2, uₙ₊₁ = 0.5uₙ + 6. In the long term, the values of uₙ approach", "6", True, False),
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
    print("wrong options that also fit: %d" % len(res["also"]))
    print("report:", os.path.relpath(REPORT, ROOT))
