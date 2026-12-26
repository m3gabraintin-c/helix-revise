# More kinds of question for check_maths.py: exact trig values, complex numbers, vectors, matrices, probability and
# distributions, loans and other finance, recurrence relations, and the statistics in General Mathematics.
# Each handler reads the question text, works out the answer from it, and returns what a correct answer must contain:
#   ("nums", [v, ...])    every value must appear in the stored answer, to the precision the answer is written in
#   ("matrix", M)         the stored answer must contain this matrix
#   ("vector", V)         ... this vector, given as a sympy expression in i, j and k
#   ("complex", [z, ...]) ... these complex numbers
#   ("any", [v, ...]), ("angle", r), ("vector±", V)   any one of the values; an angle in radians or degrees; either direction
# A handler raises Skip when the question isn't worded in a way it understands. It must never guess.
# Imported by check_maths.py; run `python3 scripts/check_maths.py --selftest` to test it.
import math, re
from functools import reduce
from statistics import NormalDist

import sympy as sp
from sympy.parsing.sympy_parser import (parse_expr, standard_transformations, implicit_multiplication_application,
                                        convert_xor)

T = standard_transformations + (implicit_multiplication_application, convert_xor)
SUP, SUB = "⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺", "₀₁₂₃₄₅₆₇₈₉₋₊"
PLAIN = "0123456789-+"
Z = NormalDist()
I_, J_, K_ = sp.symbols("vi vj vk")


class Skip(Exception):
    pass


# ---- reading text ------------------------------------------------------------------------------------------------

def _group(s, i, a="{", b="}"):
    depth = 0
    for j in range(i, len(s)):
        depth += {a: 1, b: -1}.get(s[j], 0)
        if depth == 0:
            return j + 1
    raise Skip("unbalanced brackets")


def delatex(s):
    r"""Turn the LaTeX in \( \) and \[ \] into the plain Unicode style the older questions use."""
    if "\\" not in s:
        return s
    s = re.sub(r"\\\(|\\\)|\\\[|\\\]", "", s)
    s = re.sub(r"\\begin\{[bp]matrix\}(.*?)\\end\{[bp]matrix\}",
               lambda m: "[" + "; ".join(" ".join(c.strip().replace(" ", "") for c in r.split("&")) for r in m.group(1).split("\\\\") if r.strip()) + "]", s, flags=re.S)
    s = re.sub(r"\\(?:left|right|displaystyle|quad|qquad)(?![a-zA-Z])|\\[,;!]", " ", s)
    s = re.sub(r"\\(?:text|mathrm|mathbf|operatorname|underset)\{([^{}]*)\}", r"\1", s)
    s = s.replace("\\bar{z}", "z̄").replace("\\bar{X}", "X̄").replace("\\hat{P}", "P̂").replace("\\hat{p}", "p̂")
    while True:
        m = re.search(r"\\[dt]?frac\s*(?=[{\d])", s)
        if not m:
            break
        a, args = m.end(), []
        for _ in range(2):
            if s[a] == "{":
                b = _group(s, a); args.append(s[a + 1:b - 1]); a = b
            else:
                args.append(s[a]); a += 1
        s = s[:m.start()] + "((%s)/(%s))" % tuple(args) + s[a:]
    s = re.sub(r"\\sqrt\[(\d)\]\{([^{}]*)\}", r"(\2)^(1/\1)", s)
    while True:
        m = re.search(r"\\sqrt\s*\{", s)
        if not m:
            break
        b = _group(s, m.end() - 1); s = s[:m.start()] + "√(%s)" % s[m.end():b - 1] + s[b:]
    s = re.sub(r"\\int_\{?([^{}^]+?)\}?\^(\{[^{}]*\}|\\?\w+)", lambda m: "∫(%s)^(%s) " % (m.group(1), m.group(2).strip("{}")), s)
    for a, b in ((r"\\int", "∫"), (r"\\pi", "π"), (r"\\times|\\cdot", "×"), (r"\\leq?(?![a-z])", "≤"), (r"\\geq?(?![a-z])", "≥"), (r"\\in(?![a-z])", "∈"),
                 (r"\\cup", "∪"), (r"\\cap", "∩"), (r"\\mid", "|"), (r"\\sim", "~"), (r"\\mu", "μ"), (r"\\sigma", "σ"), (r"\\theta", "θ"),
                 (r"\\pm", "±"), (r"\\infty", "∞"), (r"\\circ", "°"), (r"\\ne(?![a-z])", "≠"), (r"\\Pr", "Pr"), (r"\\log_\{?e\}?", "log_{e}"),
                 (r"\\ln", "log_{e}"), (r"\\(sin|cos|tan|sec|cosec|cot|log|cis|Arg)", r"\1"), (r"\\mathbb\{(\w)\}", r"\1"), (r"\\\$", "$"), (r"\\%", "%")):
        s = re.sub(a, b, s)
    s = re.sub(r"\^\{([^{}]*)\}", r"^(\1)", s)
    return re.sub(r"\s+", " ", s.replace("^°", "°"))


def clean(s):
    s = delatex(s)
    s = (s.replace("−", "-").replace("–", "-").replace("×", "*").replace("·", "*").replace("÷", "/").replace("π", "pi")
         .replace("\u2009", " ").replace("\u00a0", " ").replace("½", "(1/2)").replace("⅓", "(1/3)").replace("¼", "(1/4)")
         .replace("⅔", "(2/3)").replace("¾", "(3/4)").replace("log_{e}", "ln").replace("logₑ", "ln").replace("log_e", "ln"))
    s = re.sub(r"(?<=\d),(?=\d{3}(?!\d))", "", s)
    return re.sub(r"(?<![\d.])(\d{1,3})((?: \d{3})+)(?![\d])", lambda m: m.group(1) + m.group(2).replace(" ", ""), s)


NAMES = {"pi": sp.pi, "e": sp.E, "sqrt": sp.sqrt, "ln": sp.log, "log": sp.log, "sin": sp.sin, "cos": sp.cos, "tan": sp.tan, "sec": sp.sec,
         "cosec": sp.csc, "csc": sp.csc, "cot": sp.cot, "asin": sp.asin, "acos": sp.acos, "atan": sp.atan, "exp": sp.exp,
         "cis": lambda t: sp.cos(t) + sp.I * sp.sin(t)}


def expr(s, **names):
    """Parse a value or expression. Only the given extra names are allowed as symbols."""
    s = clean(s).strip().rstrip(".,").strip()
    s = re.sub(r"[%s]+" % SUP, lambda m: "^(%s)" % m.group(0).translate(str.maketrans(SUP, PLAIN)), s)
    s = re.sub(r"\b(sin|cos|tan)\^\(-1\)\s*", r"a\1", s)
    s = re.sub(r"√\s*(\d+(?:\.\d+)?|[a-z])", r" sqrt(\1)", s).replace("√", " sqrt")
    s = re.sub(r"(?<=[\w)])\s+sqrt", "*sqrt", s)
    s = re.sub(r"(-?\d+(?:\.\d+)?)\s*°", r"(\1*pi/180)", s)
    s = re.sub(r"\b(a?sin|a?cos|a?tan|sec|cosec|cot|cis|ln)\s+\(?([a-z\d./]+(?:\*pi/180)?)\)?", r"\1(\2)", s)
    while True:  # sin^(2)(a) -> (sin(a))^(2)
        m = re.search(r"\b(sin|cos|tan|sec)\^\((\d+)\)\s*\(", s)
        if not m:
            break
        k = _group(s, m.end() - 1, "(", ")")
        s = s[:m.start()] + "(%s%s)^(%s)" % (m.group(1), s[m.end() - 1:k], m.group(2)) + s[k:]
    s = s.replace("[", "(").replace("]", ")").replace("{", "(").replace("}", ")")
    if not s or re.search(r"[^\w\s.()+\-*/^!]", s):
        raise Skip("can't read %r" % s[:40])
    words = set(re.findall(r"[A-Za-z]+", s))
    if words - set(NAMES) - set(names):
        for w in words - set(NAMES) - set(names):  # 2ti -> 2*t*i
            if not all(c in names for c in w):
                raise Skip("unknown name %r" % w)
            s = re.sub(r"(?<![A-Za-z])%s(?![A-Za-z])" % w, "*".join(w), s)
    s = re.sub(r"(?<=[\d)])\s*(?=[A-Za-z(])", "*", s)
    s = re.sub(r"(?<![A-Za-z])(%s)\s*\(" % "|".join(names or ["#"]), r"\1*(", s) if names else s
    try:
        e = parse_expr(s, local_dict={**NAMES, **names}, transformations=T)
    except Exception as err:  # noqa: BLE001 - any parse failure means unchecked
        raise Skip("parse: %s" % type(err).__name__)
    if not isinstance(e, sp.Expr):
        raise Skip("not an expression")
    return e


def num(s):
    e = expr(s)
    if e.free_symbols:
        raise Skip("not a number")
    return e


def f(v):
    c = complex(sp.N(v))
    if abs(c.imag) > 1e-9:
        raise Skip("not real")
    return c.real


NUM = r"-?(?:\d+(?:\.\d+)?|\.\d+)"


def numbers(ans):
    """[(value, half a unit in the last place, is a whole number)] for every number or exact value stated in the answer.

    A piece of the answer that reads as one expression (1/√2, 3π/4) counts only as its value, never as the numbers inside it."""
    a, out = clean(re.sub(r"(?<!sqrt)\[\d\]|\(\d+ marks?\)", " ; ", ans)).replace("°", " ; "), []
    a = re.sub(r"(-?)\$", r" \1", a)
    for m in re.finditer(r"(?<![\w.])(\d+(?:\.\d+)?) million", a):
        out.append((float(m.group(1)) * 1e6, 1, False))
    for seg in re.split(r"[=≈;:,?]|\.\s|\bor\b|\band\b|\bso\b|\bis\b|\bgives?\b|\bto\b|\(≈|\((?=[a-z]{3,})", a):
        seg = re.sub(r"^\s*(?:about|approximately|k|m|n|x)\s+", "", seg).strip(" .")
        seg = re.sub(r"(?<=[\d)])\s*(?:m/s²?|m/s\^2|cm|km|m|kg|g|N|units?|square units|hours?|years?|months?|seconds?|minutes?|s|W|J)\s*$", "", seg)
        if re.search(r"[√/^()*+]|pi|sqrt|\s-\s", seg):
            tries, done = [seg.replace("±", "")] + (["-(%s)" % seg.replace("±", "")] if seg.startswith("±") else []), False
            for t in tries:
                try:
                    out.append((f(num(t)), 1e-6, False)); done = True
                except Skip:
                    pass
            if done:
                continue
        for m in re.finditer(r"(?<![\w.√/^*])(?<![√/^*(] )(%s)(\s?%%)?(?!\s*[/^*]|\d|\.\d|√|pi)" % NUM, seg.replace("±", "")):
            v = m.group(1); d = len(v.split(".")[1]) if "." in v else 0
            if seg[:m.start()].rstrip().endswith("-") and v[0] != "-":
                v = "-" + v
            out.append((float(v), 0.5 * 10 ** -d, d == 0))
            if m.group(2):
                out.append((float(v) / 100, 0.5 * 10 ** -d / 100, False))
    return out


def has(v, vals):
    """Is v among the stated values, allowing for rounding? A small exact value never rounds to a whole number."""
    v = f(v); exact = abs(v) < 10
    return any(abs(v - a) <= (0 if whole and exact else h * 1.02) + 1e-9 * max(1, abs(v)) for a, h, whole in vals)


def matrix(s):
    """A matrix written [[1, 2], [3, 4]] or [1 2; 3 4]."""
    s = clean(s).strip()
    if s.startswith("[["):
        rows = [r.split(",") for r in re.findall(r"\[([^\[\]]*)\]", s)]
    elif s.startswith("["):
        rows = [re.split(r"\s*,\s*|\s+", r.strip()) for r in re.sub(r"\s*([*/])\s*", r"\1", s[1:-1]).split(";")]
    else:
        raise Skip("no matrix")
    if len({len(r) for r in rows}) != 1:
        raise Skip("uneven matrix")
    k = sp.Symbol("k"); x = sp.Symbol("x"); a = sp.Symbol("a"); b = sp.Symbol("b")
    return sp.Matrix([[sp.nsimplify(expr(c, k=k, x=x, a=a, b=b), rational=True) for c in r] for r in rows])


MAT = r"(\[\[.*?\]\]|\[[^\[\]]+\])"


def matrices(s):
    out = []
    for m in re.finditer(r"(?:(?<![\w])([A-Z](?:_?\d|[₀-₉])?)\s*(?:=|is)\s*)?" + MAT, clean(s)):
        try:
            out.append(((m.group(1) or "").translate(str.maketrans(SUB, PLAIN)).replace("_", ""), matrix(m.group(2))))
        except Skip:
            pass
    return out


def vec(s, **names):
    e = sp.expand(expr(re.sub(r"(?<![a-z])([ijk])(?![a-z])", r"(v\1)", re.sub(r"(?<=[\dt)])([ijk])(?![a-z])", r" \1", clean(s))), vi=I_, vj=J_, vk=K_, **names))
    v = sp.Matrix([e.coeff(u) for u in (I_, J_, K_)])
    if sp.expand(e - v.dot([I_, J_, K_])) != 0:
        raise Skip("not a vector")
    return v


VEC = r"((?:-\s*)?(?:\(?[\w./()√²³^*+\- ]*?\)?\s*)?[ijk](?![a-zA-Z])(?:\s*[+-]\s*(?:\([^()]*(?:\([^()]*\)[^()]*)*\)|[\w./√²³^*]*?(?:\([^()]*\))?)\s*[ijk](?![a-zA-Z]))*)"


# ---- exact trig --------------------------------------------------------------------------------------------------

def k_trig(q):
    m = re.search(r"(?:exact value of|[Ee]valuate|[Ss]implify)\s+((?:sin|cos|tan|sec|cosec|cot)[^,;?]*?)(?=\s*(?:is$|is:?$|\.$|\?$|\.\s|\?\s|$|,| and explain| without| in the form| using|\(\d+ mark))", clean(q).strip())
    if m:
        body = re.split(r" and (?=sin|cos|tan)|, (?=sin|cos|tan)", m.group(1))
        return "nums", [num(b) for b in body]
    m = re.search(r"exact values of\s+(.+?)(?:\.\s|\.$|\s\(\d+ mark|$)", clean(q))
    if m and re.match(r"(sin|cos|tan)\(?-?\d", m.group(1)):
        return "nums", [num(b) for b in re.split(r",| and ", m.group(1)) if b.strip()]
    raise Skip("trig: wording")


# ---- complex numbers ---------------------------------------------------------------------------------------------

def cx(s, **names):
    return expr(re.sub(r"(?<![a-zA-Z])i(?![a-zA-Z])", "(ii)", re.sub(r"(?<=[\d)])i(?![a-zA-Z])", " i", s)), ii=sp.I, **names)


def parg(z):
    return sp.nsimplify(sp.arg(sp.nsimplify(sp.expand_complex(z))), [sp.pi]) if True else None


def k_complex(q):
    t = clean(q)
    if re.search(r"[Ff]ind real|real numbers|minimum|maximum|plane|¬|z-score|[Tt]est statistic|[Ww]hich|describe|satisfying|smallest", t):
        raise Skip("complex: wording")
    z = sp.Symbol("z")
    names = {}
    for m in re.finditer(r"(?<![\w|])(z(?:[₁₂_]\d?)?|w|u|v)\s*=\s*([^,=;?]+?)(?=\s*(?:,|;|\?|\.\s|\.$|$| and | then| is | where| satisf| in ))", t):
        try:
            v = cx(m.group(2), **{k: s for k, (s, _) in {}.items()})
            names[m.group(1).translate(str.maketrans(SUB, PLAIN)).replace("_", "")] = v
        except Skip:
            continue
    t2 = re.sub(r"z([₁₂])", lambda m: "z" + m.group(1).translate(str.maketrans(SUB, PLAIN)), t)

    def val(s):
        s = s.strip(" .:")
        s = re.sub(r"(z\d?|w)̄", r"conj(\1)", s)
        loc = {k: sp.Symbol(k) for k in names}
        s = re.sub(r"conj\((\w+)\)", r"\1c", s)
        loc.update({k + "c": sp.Symbol(k + "c") for k in names})
        e = cx(s, **loc)
        return sp.expand_complex(e.subs({**{sp.Symbol(k): v for k, v in names.items()}, **{sp.Symbol(k + "c"): sp.conjugate(v) for k, v in names.items()}}))
    m = re.search(r"(?:[Ss]olve|roots of|solutions of|solutions to)\s+(?:the equation\s+)?(?:P\(z\)\s*=\s*)?([^=]*?\bz[^=]*?)\s*=\s*([^,.;?=]+?)(?=\s*(?:over|for|where|,|\.|\(\d+ mark|$|\?|giving| in | are))", t2)
    if m and "|" not in m.group(0) and "̄" not in m.group(0) and "Arg" not in m.group(0):
        p = sp.Poly(sp.expand(cx(m.group(1), z=z) - cx(m.group(2), z=z)), z)
        r = [complex(v) for v in p.nroots(n=20, maxsteps=200)]
        return "complex", r
    m = re.search(r"P\(z\)\s*=\s*(z[^,.;?=]*)", t2)
    if m and re.search(r"solve P\(z\) = 0|Solve P\(z\) = 0|all the roots|the other roots|other two roots|remaining roots", t2):
        p = sp.Poly(cx(m.group(1), z=z), z)
        return "complex", [complex(v) for v in p.nroots(n=20, maxsteps=200)]
    m = re.search(r"\bArg\(([^()]*(?:\([^()]*\)[^()]*)*)\)(?=\s*(?:\?|\.|is\b|equals|$))", t2)
    if m and re.search(r"What is|[Ff]ind|equals|\bis\b", t2) and "=" not in t2[m.end():m.end() + 3]:
        return "nums", [sp.arg(complex(sp.N(val(m.group(1)))))]
    m = re.search(r"(?:modulus of|value of \||Find \||[Tt]hen \|)\s*([^|?]+?)\|?(?=\s*(?:\?|\.$|\.\s|is\b|equals|$|\(\d+ mark))", t2)
    if m:
        return "nums", [sp.Abs(val(m.group(1)))]
    m = re.search(r"\b(Re|Im)\(([^()]*(?:\([^()]*\)[^()]*)*)\)\s*(?:is|equals|\?|\.)", t2)
    if m:
        v = val(m.group(2)); return "nums", [sp.re(v) if m.group(1) == "Re" else sp.im(v)]
    m = (re.search(r"[Ee]xpress\s+(.+?)\s+in (?:the form|Cartesian|polar|modulus)", t2) or re.search(r"([^.,;]+?cis[^.,;]*?) in Cartesian form", t2)
         or re.search(r"(?:[Ss]implify|[Ff]ind|[Ee]valuate|[Cc]alculate|[Ww]hat is|formula,?|theorem,?|then|The value of|product|quotient)\s+([^,.?;]*?(?:\bi\b|\di\b|cis|z\d|w)[^,.?;]*?)(?=\s*(?:in polar|in Cartesian|in the form|equals|is\b|\.$|\.\s|\?|$|\(\d+ mark|,))", t2)
         or re.match(r"\s*(\(?[^=,;?]*\di?\b[^=,;?]*?)\s+(?:equals|is|in polar form is)\s*:?\s*$", t2))
    if m and re.search(r"(?<![a-zA-Z])i(?![a-z])|cis|z\d|w|z", m.group(1)):
        v = val(re.sub(r"^.*?=\s*", "", m.group(1)))
        if v.free_symbols:
            raise Skip("complex: unknowns")
        return "complex", [complex(sp.N(v))]
    raise Skip("complex: wording")


def complexes(ans):
    out = []
    a = clean(re.sub(r"(?<!sqrt)\[\d\]|\(\d+ marks?\)", " ; ", ans))
    a = re.sub(r"-?\d*z\w?\^?\d*|\bz[₁₂]?\s*=", lambda m: m.group(0) if "=" in m.group(0) else " ; ", a)
    for seg in re.split(r"[=≈;:,]|\.\s|\bor\b|\band\b|\bso\b|\bis\b|\bare\b|\bgives?\b|\broots?\b|\bgiving\b", a):
        seg = seg.strip(" .")
        if not seg:
            continue
        for t in ([seg.replace("±", "+"), seg.replace("±", "-")] if "±" in seg else [seg]):
            try:
                v = cx(t)
                if not v.free_symbols:
                    out.append(complex(sp.N(v)))
            except (Skip, TypeError):
                pass
    return out


# ---- vectors -----------------------------------------------------------------------------------------------------

def k_vector(q):
    t = clean(q)
    if re.search(r"a × b =", q):
        raise Skip("vector: cross product given")
    if re.search(r"\\overrightarrow", t):
        raise Skip("vector: geometry")
    par = {}
    unknown = re.search(r"(?:value of|values? of|when|[Ff]ind)\s+([a-hl-z])\b(?=\s*(?:equals|is\b|\.|\?|for|such|if|so|\(|$))", t)
    if unknown:
        par[unknown.group(1)] = sp.Symbol(unknown.group(1))
        t = re.sub(r"(?<![A-Za-z])%s(?=[ijk](?![a-z]))" % unknown.group(1), unknown.group(1) + " * ", t)
    if re.search(r"λ|(?<![a-z])[rts](?![a-z])|collide|projected|launched|plane|[Ll]ine |which|matrix|system|root|components? of the", t):
        raise Skip("vector: wording")
    V, spare = {}, iter("abcd")
    parts = re.split(r"(=|,|;|\?|:|\.(?!\d)|\b(?:and|is|are|to|from|of|in|with|by|onto|find|both|vectors?|act|the|between|has|forces?|where|when|m/s|N)\b)", t)
    for n, part in enumerate(parts):
        if not re.search(r"(?<![a-zA-Z])[ijk](?![a-zA-Z])", re.sub(r"(?<=\d)(?=[ijk])", " ", part)):
            continue
        try:
            v = vec(part, **par)
        except Skip:
            continue
        nm = re.search(r"(?<![A-Za-z])(O[A-Z]|[A-Z]{2}|[a-z])\s*$", parts[n - 2]) if n > 1 and parts[n - 1] == "=" else None
        V[nm.group(1) if nm else next(k for k in spare if k not in V)] = v
    L = list(V.values())
    if re.search(r"unit vectors? .*perpendicular to both|component of a perpendicular to b|area of the (?:parallelogram|triangle)", t) and len(L) == 2:
        c = L[0].cross(L[1]); size = sp.sqrt(c.dot(c))
        if "area" in t:
            return "nums", [size / (2 if "triangle" in t else 1)]
        if "unit" in t:
            return "vector±", c / size
        return "vector", L[0] - L[1] * (L[0].dot(L[1]) / L[1].dot(L[1]))
    if not L:
        raise Skip("vector: none read")
    a = V.get("a", L[0]); b = V.get("b", L[1] if len(L) > 1 else None)
    if par:
        k = list(par.values())[0]
        if b is None:
            m = re.search(r"\|\w\|\s*=\s*([\w√.]+)|magnitude (?:of )?(?:is )?([\w√.]+)", t)
            if not m:
                raise Skip("vector: one vector")
            eq = a.dot(a) - num(m.group(1) or m.group(2)) ** 2
        elif re.search(r"perpendicular|orthogonal|right angle", t):
            eq = L[0].dot(L[1])
        elif re.search(r"parallel", t):
            c = [e for e in L[0].cross(L[1]) if sp.expand(e) != 0]
            eq = c[0] if c else None
        elif re.search(r"linearly dependent", t) and len(L) == 3:
            eq = sp.Matrix.hstack(*L).det()
        else:
            m = re.search(r"\w\s*\*\s*\w\s*=\s*(%s)" % NUM, t)
            if not m:
                raise Skip("vector: condition")
            eq = L[0].dot(L[1]) - num(m.group(1))
        sol = [s for s in sp.solve(eq, k) if s.is_real]
        if "> 0" in t or "positive" in t:
            sol = [s for s in sol if s > 0]
        if not sol:
            raise Skip("vector: no solution")
        return "nums", sol
    if re.search(r"distance (?:between A and B|AB)|vector AB|\|AB\|", t) and {"OA", "OB"} <= set(V):
        d = V["OB"] - V["OA"]
        return ("vector", d) if "vector AB" in t else ("nums", [sp.sqrt(d.dot(d))])
    if any(len(n) > 1 for n in V):
        raise Skip("vector: geometry")
    if re.search(r"velocity of A relative to B", t) and len(L) == 2:
        return "vector", L[0] - L[1]
    m = re.search(r"\ba \* ([ab])\b(?=\s*(?:equals|is\b|\.|\?|if\b|\())", t)
    if m and "×" not in q and m.group(1) in V and "a" in V:
        return "nums", [V["a"].dot(V[m.group(1)])]
    names = {n: sp.Symbol(n) for n in V}

    def comb(s):
        e = expr(s, **names)
        if e.free_symbols - set(names.values()):
            raise Skip("vector: combination")
        return reduce(lambda p, r: p + r, [V[n] * sp.expand(e).coeff(names[n]) for n in V])
    if re.search(r"vector resolute|projection", t) and not re.search(r"scalar", t):
        m = re.search(r"in the direction of\s+(\w)\s*(?:=|is|\.|\?|$)|onto\s+(\w)\b", t)
        if len(L) < 2:
            raise Skip("vector: resolute")
        u = V.get((m.group(1) or m.group(2)) if m else "", L[1]); w = [v for v in L if v is not u][0]
        if "perpendicular" in t:
            return "vector", w - u * (w.dot(u) / u.dot(u))
        return "vector", u * (w.dot(u) / u.dot(u))
    if re.search(r"scalar resolute", t):
        m = re.search(r"in the direction of\s+(\w)\s*(?:=|is|\.|\?|$)", t)
        u = V.get(m.group(1) if m else "", L[1]); w = [v for v in L if v is not u][0]
        return "nums", [w.dot(u) / sp.sqrt(u.dot(u))]
    if re.search(r"angle", t) and len(L) == 2 and re.search(r"[Aa]ngle between|find the angle|cos", t):
        c = L[0].dot(L[1]) / sp.sqrt(L[0].dot(L[0]) * L[1].dot(L[1]))
        if re.search(r"cosine", t):
            return "nums", [c]
        return "angle", sp.acos(c)
    if re.search(r"a\s*[*×]\s*b|cross product|vector product|\)\s*\*\s*\(|scalar product|dot product", t) and len(L) >= 2:
        cross = "×" in q.replace("\\times", "×") or "cross" in q
        if cross and re.search(r"area|\|", t):
            raise Skip("vector: product size")
        if cross:
            return "vector", L[0].cross(L[1])
        if re.search(r"(?:[Ff]ind|equals|is|[Cc]alculate|product)", t) and not re.search(r"\w\s*\*\s*\(|show", t):
            return "nums", [L[0].dot(L[1])]
    if re.search(r"unit vector", t):
        s = -1 if "opposite" in t else 1
        return "vector", a / sp.sqrt(a.dot(a)) * s
    m = re.search(r"\|([^|]+)\||magnitude of\s+(?:the vector\s+)?(.+?)(?=\s*(?:\.|\?|is\b|$))", t)
    if m and not re.search(r"magnitude of (?:the )?(?:acc|res|force|\d)", t):
        body = m.group(1) or m.group(2)
        v = comb(body) if re.fullmatch(r"[\s\d()+\-*/abcuvpq]+", body) else vec(re.sub(r"^\w\s*=\s*", "", body))
        return "nums", [sp.sqrt(v.dot(v))]
    m = re.search(r"(?:[Ff]ind|then|[Ee]valuate)\s+((?:\d*\(?[abuvpq]\)?\s*[+-]\s*)+\d*\(?[abuvpq]\)?[\d+\-abuv() ]*)", t)
    if m:
        return "vector", comb(m.group(1).strip())
    raise Skip("vector: wording")


def vectors_in(ans):
    a, out = clean(re.sub(r"(?<!sqrt)\[\d\]|\(\d+ marks?\)", " ; ", ans)).replace("±", ""), []
    for seg in re.split(r"[=≈;:]|, |\.\s|\bor\b|\band\b|\bso\b|\bis\b|\bare\b|\bgives?\b|\bgiving\b", a):
        try:
            out.append(vec(seg.strip(" .")))
        except (Skip, AttributeError):
            pass
    return out


# ---- matrices ----------------------------------------------------------------------------------------------------

def k_matrix(q):
    t = clean(q); M = matrices(q); N = dict((n, m) for n, m in M if n)
    if not M:
        raise Skip("matrix: none read")
    A = M[0][1]; k = sp.Symbol("k")
    if re.search(r"which (?:one )?of the following|word|message|coded|[Dd]ominance|communication|adjacen|direct|mapping|transformation|show that|error|declin|claim|pair of equations", t, re.I):
        raise Skip("matrix: wording")
    if A.free_symbols:
        s = list(A.free_symbols)[0]
        if re.search(r"no inverse|not have an inverse|singular|does not have", t) and len(A.free_symbols) == 1:
            return "nums", sp.solve(A.det(), s)
        m = re.search(r"determinant (?:of .*?)?(?:is|equals|=)\s*(%s)" % NUM, re.sub(MAT, "", t))
        if m and len(M) == 1:
            return "nums", sp.solve(A.det() - num(m.group(1)), s)
        raise Skip("matrix: unknowns")
    if len(M) == 1 and re.search(r"^(?:Find |Calculate |What is )?\s*[Tt]he determinant of|det\(?\s*(?:A|\[|M)|[Ff]ind the determinant|determinant of [A-Z\[]", t) and not re.search(r"inverse|area", t):
        return "nums", [A.det()]
    if len(M) == 1 and re.search(r"[Ii]nverse of|find [A-Z](?:\^\(-1\)|⁻¹)|[A-Z]⁻¹ (?:is|equals)", t) and A.det() != 0 and not re.search(r"solve|point|equation", t, re.I):
        return "matrix", A.inv()
    T_, S0, S1, B = N.get("T") or N.get("G"), N.get("S0"), N.get("S1"), N.get("B")
    if T_ is not None and re.search(r"TS\(n\)|S\(n ?\+ ?1\)", t) and B is not None:
        st = lambda s, n: reduce(lambda v, _: T_ * v + B, range(n), s)
        pick = lambda v: ("nums", [v[0]]) if "first element" in t else ("nums", [v[1]]) if "second element" in t else ("nums", [sum(v)]) if "total" in t.split("S0")[-1] else ("matrix", v)
        m = re.search(r"(?:[Ff]ind|[Ww]hat is|element of|matrix)\s+(?:the (?:first|second) element of )?S(\d)|S(\d) (?:is|equals)", t)
        if m and re.search(r"student|[Vv]erify|error", t) is None:
            n = int(m.group(1) or m.group(2))
            if S0 is not None:
                return pick(st(S0, n))
            if S1 is not None and n > 1:
                return pick(st(S1, n - 1))
            if S1 is not None and n == 0:
                return pick(T_.inv() * (S1 - B))
        raise Skip("matrix: recurrence wording")
    if T_ is not None and S0 is not None and B is None:
        m = re.search(r"(?:[Ff]ind|[Ww]hat is|state matrix)\s+S([1-9])\b|S([1-9]) (?:is|equals)", t)
        if m and "how many" not in t:
            return "matrix", T_ ** int(m.group(1) or m.group(2)) * S0
    if T_ is not None and S1 is not None and re.search(r"find S0", t):
        return "matrix", T_.inv() * S1
    if T_ is not None and re.search(r"[Ff]ind T(²|\^\(?2\)?)", t):
        return "matrix", T_ ** 2
    if N.get("A") is not None and B is not None and re.search(r"AX = B", t) and A.det() != 0:
        return "matrix", N["A"].inv() * B
    m = re.search(MAT + r"\s*\[x[;,] y\] = " + MAT, t)
    if m and "olution" in t:
        return "matrix", matrix(m.group(1)).inv() * matrix(m.group(2))
    if T_ is not None and S0 is None and S1 is None and B is None and T_.shape == (2, 2) and re.search(r"long[- ]term|steady[- ]state|in the long run", t) and re.search(r"state 1|proportion", t) and not re.search(r"\d{3}|b\b", re.sub(MAT, "", t)):
        x1 = T_[0, 1] / (T_[0, 1] + T_[1, 0])
        return "nums", [x1]
    # combinations such as AB, A + 2B, A², BA
    m = re.search(r"(?:[Ff]ind|[Cc]alculate|[Tt]he (?:product|matrix)|[Tt]hen|[Ee]valuate|[Ww]hat is)\s+((?:\d*[A-Z]²?\s*[+-]\s*)*\d*[A-Z]{1,2}²?)(?=\s*(?:\.|\?|is\b|equals|$|\(\d+ mark))", t)
    if m and N:
        e = m.group(1); total = None
        for sg, c, body in re.findall(r"([+-]?)\s*(\d*)([A-Z]{1,2}²?)", e):
            sq = body.endswith("²"); L = [N.get(ch, sp.eye(A.rows) if ch == "I" else None) for ch in body.rstrip("²")]
            if any(v is None for v in L):
                raise Skip("matrix: unknown name")
            try:
                P = reduce(lambda u, v: u * v, L); P = P * P if sq else P
            except sp.matrices.exceptions.ShapeError:
                raise Skip("matrix: shapes")
            P = P * (int(c or 1) * (-1 if sg == "-" else 1)); total = P if total is None else total + P
        return "matrix", total
    m = re.search(MAT + r"\s*(\*|\+|-|)\s*" + MAT, t)
    if m and not N and len(M) == 2 and not re.search(r"X|x[;,] y", t):
        a, b = M[0][1], M[1][1]
        try:
            return "matrix", {"+": a + b, "-": a - b}[m.group(2)] if m.group(2) in "+-" and m.group(2) else a * b
        except Exception:  # noqa: BLE001
            raise Skip("matrix: shapes")
    if len(M) == 2 and "X" in t and not N:
        if re.search(r"\]\s*X\s*=", t):
            return "matrix", M[0][1].inv() * M[1][1]
        if re.search(r"X\s*\[", t):
            return "matrix", M[1][1] * M[0][1].inv()
    if len(M) == 2 and re.search(r"multiplied by", t):
        return "matrix", M[0][1] * M[1][1]
    raise Skip("matrix: wording")


# ---- probability -------------------------------------------------------------------------------------------------

def _range(body):
    """'X ≤ 3', '2 < X ≤ 5' -> (lo, lo_incl, hi, hi_incl), using plain names."""
    b = body.replace(" ", "")
    m = re.fullmatch(r"(?:(%s)([<≤]))?[A-Z]\w?̄?̂?(?:([<≤>≥=])(%s))?" % (NUM, NUM), b)
    if not m:
        raise Skip("probability: event")
    lo, li, hi, hi_i = -math.inf, True, math.inf, True
    if m.group(1):
        lo, li = float(m.group(1)), m.group(2) == "≤"
    if m.group(3):
        o, v = m.group(3), float(m.group(4))
        if o == "=":
            return v, True, v, True
        if o in "<≤":
            hi, hi_i = v, o == "≤"
        elif m.group(1):
            raise Skip("probability: event")
        else:
            lo, li = v, o == "≥"
    return lo, li, hi, hi_i


def _in(v, r):
    lo, li, hi, h = r
    return (v > lo or li and v == lo) and (v < hi or h and v == hi)


def _asks(t):
    """The Pr(...) the question asks for, after 'Find', 'then' or 'is' at the end."""
    m = (re.search(r"(?:[Ff]ind|[Cc]alculate|[Ww]hat is|then|the value of|gives)\s+(?:P|Pr)\(((?:[^()]|\([^()]*\))+)\)\s*(?:,|\.|\?|$|is|equals|correct|\(\d+ mark)", t)
         or re.search(r"(?:^|[.,]\s*|then )(?:P|Pr)\(((?:[^()]|\([^()]*\))+)\)\s*(?:is|equals)(?: closest to| approximately)?:?\s*$", t))
    if not m or re.search(r"[Ff]ind (?:P|Pr)\([^()]+\)(?:,| and) (?:P|Pr)\(", t):
        raise Skip("probability: question")
    return m.group(1)


def _dist_ask(t, pmf=None, cdf=None):
    ev = _asks(t)
    if "|" in ev:
        a, b = [_range(p) for p in ev.split("|")]
        both = (max(a[0], b[0]), a[1] and b[1] if a[0] == b[0] else (a[1] if a[0] > b[0] else b[1]), min(a[2], b[2]), a[3] and b[3] if a[2] == b[2] else (a[3] if a[2] < b[2] else b[3]))
        P = (lambda r: sum(p for v, p in pmf.items() if _in(v, r))) if pmf else (lambda r: cdf(r[2]) - cdf(r[0]))
        return P(both) / P(b)
    r = _range(ev)
    return sum(p for v, p in pmf.items() if _in(v, r)) if pmf else cdf(r[2]) - cdf(r[0])


def k_binomial(q):
    t = clean(q); m = re.search(r"Bi\(\s*([\d.]+)\s*,\s*([\d./]+)\s*\)", t)
    if not m or re.search(r"[Ww]hich|expression|expansion", t):
        raise Skip("binomial: parameters")
    n, p = int(num(m.group(1))), sp.nsimplify(num(m.group(2)))
    if "P̂" in t:
        raise Skip("binomial: sample proportion")
    out = []
    ask = t[m.end():]
    if re.search(r"E\(X\)|mean", ask): out.append(n * p)
    if re.search(r"Var\(X\)|variance", ask): out.append(n * p * (1 - p))
    if re.search(r"sd\(X\)|SD\(X\)|standard deviation", ask): out.append(sp.sqrt(n * p * (1 - p)))
    if out:
        return "nums", out
    return "nums", [_dist_ask(t, pmf={i: sp.binomial(n, i) * p ** i * (1 - p) ** (n - i) for i in range(n + 1)})]


RULE = {0: 0.5, 1: 0.84, 2: 0.975, 3: 0.9985}


def _normal_inverse(t):
    """Mean or standard deviation from one or two tail probabilities."""
    tail = [(float(v), float(p) if o == "<" else 1 - float(p)) for o, v, p in re.findall(r"Pr?\(X\s*([<>])\s*(%s)\)\s*=\s*(0?\.\d+)" % NUM, t)]
    if not tail or "normal" not in t or re.search(r"Pr?\(X [<>] [a-z]", t):
        raise Skip("normal: parameters")
    mu, sd = re.search(r"mean (?:of )?(%s)" % NUM, t), re.search(r"standard deviation (?:of )?([\d.]+)", t)
    v, z = tail[0][0], Z.inv_cdf(tail[0][1])
    if len(tail) == 2:
        s = (tail[1][0] - v) / (Z.inv_cdf(tail[1][1]) - z); mean = v - z * s
        return "nums", ([mean] if re.search(r"μ|mean", t.split("Pr(")[-1].split("P(")[-1]) else []) + ([s] if re.search(r"σ|standard deviation", t) else [])
    if mu and not sd:
        return "nums", [(v - float(mu.group(1))) / z]
    if sd and not mu:
        return "nums", [v - z * float(sd.group(1).rstrip("."))]
    raise Skip("normal: parameters")


def k_combination(q):
    """Sums and differences of independent normal variables."""
    t = clean(q)
    D = re.findall(r"\b([A-Z])\s*~\s*N\(\s*([\d.]+)\s*,\s*([\d.]+)(²|\^\(?2\)?)?\s*\)", t)
    if len(D) != 2 or "independent" not in t:
        raise Skip("combination: variables")
    v = {n: (float(m), float(s) ** 2 if sq else float(s)) for n, m, s, sq in D}
    m = re.match(r"^(.*?)\s*([<>])\s*(.*)$", _asks(t))
    if not m:
        raise Skip("combination: question")
    N_ = {n: sp.Symbol(n) for n in v}
    e = sp.expand(expr(m.group(1), **N_) - expr(m.group(3), **N_))
    mu = float(e.subs({N_[n]: v[n][0] for n in v})); sd = math.sqrt(sum(float(e.coeff(N_[n])) ** 2 * v[n][1] for n in v))
    p = Z.cdf(-mu / sd)
    return "nums", [p if m.group(2) == "<" else 1 - p]


def k_normal(q):
    t = clean(q)
    m = re.search(r"~\s*N\(\s*([\d.]+)\s*,\s*([\d.]+)(²|\^\(?2\)?)?\s*\)", t)
    if m:
        mu, sd = float(m.group(1)), float(m.group(2)) if m.group(3) else math.sqrt(float(m.group(2)))
    else:
        m = re.search(r"normal(?:ly)?\b.*?mean\s+(?:mass\s+|height\s+|of\s+|μ = )?(%s)[^\d]*?(?:and|,)\s*(?:a\s+)?standard deviation\s+(?:of\s+|σ = )?([\d.]+)" % NUM, t)
        if not m:
            m = re.search(r"normal(?:ly)?\b.*?mean\s+(?:of )?(%s)[^\d]*? and variance\s+(?:of )?([\d.]+)" % NUM, t)
            if not m:
                return _normal_inverse(t)
            mu, sd = float(m.group(1)), math.sqrt(float(m.group(2)))
        else:
            mu, sd = float(m.group(1)), float(m.group(2))
    if re.search(r"sample|independent|total|each contain|X̄|middle|top \d|at least \d+%|of them|given that|[Gg]iven that|IQR|quartile|percentile|exceeded by|shortest|heaviest|lightest|tallest|fastest|slowest|[Tt]he value of [a-z]|=\s*0\.\d", t[m.end():]):
        raise Skip("normal: applied")
    rest = t[m.end():]
    cdf = lambda v: 0.0 if v == -math.inf else 1.0 if v == math.inf else Z.cdf((v - mu) / sd)
    if re.search(r"Pr?\(", rest):
        return "nums", [_dist_ask(rest, cdf=cdf)]
    b = re.search(r"between (%s)[^\d]*? and (%s)" % (NUM, NUM), rest)
    lo = re.search(r"(?:less than|below|under|shorter than|lighter than|at most|fewer than|no more than|up to)\s+\$?(%s)" % NUM, rest)
    hi = re.search(r"(?:more than|above|over|longer than|greater than|at least|exceeds?|taller than|heavier than)\s+\$?(%s)" % NUM, rest)
    r = (float(b.group(1)), float(b.group(2))) if b else (-math.inf, float(lo.group(1))) if lo else (float(hi.group(1)), math.inf) if hi else None
    if not r or "z-score" in rest or "standardised" in rest:
        raise Skip("normal: question")
    p = cdf(r[1]) - cdf(r[0]); alt = [p]
    zs = [None if abs(e) == math.inf else round((e - mu) / sd, 9) for e in r]
    if all(e is None or e == int(e) and abs(e) <= 3 for e in zs):  # the 68-95-99.7% rule gives slightly different values
        c = lambda e: RULE[int(e)] if e >= 0 else 1 - RULE[int(-e)]
        alt.append((1.0 if zs[1] is None else c(zs[1])) - (0.0 if zs[0] is None else c(zs[0])))
    m = re.search(r"(?:[Oo]f|sample of|group of|A total of)?\s*(\d+)\s+(?:students|runners|people|cartons|batteries|apples|women|men|adults|girls|boys|bags|babies|light|globes|packets|bottles|fish|eggs|members|items|bolts|loaves|jars|candidates|employees|applicants|patients)", t)
    if re.search(r"[Hh]ow many|[Tt]he (?:expected )?number", rest):
        if not m:
            raise Skip("normal: group size")
        alt = [a * float(m.group(1)) for a in alt]
        return "any", [a for a in alt]
    return "any", alt


def k_events(q):
    t = clean(q).replace("′", "'").replace("’", "'")
    sym = {"A∩B": sp.Symbol("p"), "A∩B'": sp.Symbol("q"), "A'∩B": sp.Symbol("r")}
    p, a, b = sym["A∩B"], sym["A∩B'"], sym["A'∩B"]
    ev = {"A": p + a, "B": p + b, "A∩B": p, "B∩A": p, "A∪B": p + a + b, "A'": 1 - p - a, "B'": 1 - p - b, "A∩B'": a, "A'∩B": b,
          "A'∩B'": 1 - p - a - b, "A|B": p / (p + b), "B|A": p / (p + a), "A|B'": a / (1 - p - b), "B|A'": b / (1 - p - a), "A'|B": b / (p + b), "B'|A": a / (p + a), "A'∪B'": 1 - p}
    given, asked, tail = [], [], t
    for m in re.finditer(r"Pr?\(([AB][^()]*)\)(?:\s*=\s*([\d./]+\d|\d))?", t):
        e = ev.get(m.group(1).replace(" ", "").replace("(", "").replace(")", ""))
        if e is None:
            raise Skip("events: event")
        if m.group(2):
            given.append((e, sp.nsimplify(num(m.group(2)))))
        else:
            asked.append((m.start(), e))
    if re.search(r"Pr?\([^)]*\)\s*=\s*Pr?\(|[a-z]\b\s*=|= \d*[a-z]\b|[Ss]how|[Ee]xplain|[Ww]hich|formula", t) or not asked or not given:
        raise Skip("events: wording")
    eqs = [sp.numer(sp.together(e - v)) for e, v in given]
    if re.search(r"(?<!not )independent", t): eqs.append((p + a) * (p + b) - p)
    if re.search(r"mutually exclusive", t): eqs.append(p)
    out = {tuple(sp.simplify(e.subs(s)) for _, e in asked) for s in sp.solve(eqs, [p, a, b], dict=True)}
    out = [o for o in out if all(not v.free_symbols and 0 <= v <= 1 for v in o)]
    if len(out) != 1:
        raise Skip("events: not determined")
    return "nums", list(out[0])


def k_density(q):
    t = clean(q); xs, k = sp.Symbol("x", real=True), sp.Symbol("k", positive=True)
    m = re.search(r"f\(x\)\s*=\s*(.+?)\s+(?:for|where|when|,)\s*(.+?)\s*(≤|<)\s*x\s*(?:≤|<)\s*(.+?)(?=,|\.\s| and | is\b)", t)
    if m:
        lo, hi = num(m.group(2)), num(m.group(4))
    else:
        m = re.search(r"f\(x\)\s*=\s*(.+?)\s+for\s+x\s*[≥>]\s*([\d.]+)", t)
        if not m:
            raise Skip("density: rule")
        lo, hi = num(m.group(2)), sp.oo
    g = expr(m.group(1), x=xs, k=k)
    rest = t[m.end():]
    if g.has(k):
        s = sp.solve(sp.integrate(g, (xs, lo, hi)) - 1, k)
        if len(s) != 1:
            raise Skip("density: constant")
        if re.search(r"value of k|[Ff]ind k", t) and not re.search(r"[Hh]ence|E\(X\)|Pr?\(X", rest):
            return "nums", s
        g = g.subs(k, s[0]); out = s if re.search(r"[Ff]ind (?:the value of )?k", t) else []
    else:
        out = []
    I = lambda h, a=lo, b=hi: sp.integrate(sp.expand(h) if h.is_polynomial(xs) else h, (xs, a, b))
    if abs(f(I(g)) - 1) > 1e-9:
        raise Skip("density: total isn't 1")
    if re.search(r"median", rest):
        md = sp.Symbol("md", real=True); s = [v for v in sp.solve(I(g, lo, md) - sp.Rational(1, 2), md) if v.is_real is not False and abs(sp.im(sp.N(v))) < 1e-12 and f(sp.re(lo)) <= f(sp.re(v)) and (hi == sp.oo or f(sp.re(v)) <= f(hi))]
        return "nums", out + s[:1]
    if re.search(r"Var\(X\)|variance", rest):
        return "nums", out + [I(xs ** 2 * g) - I(xs * g) ** 2]
    if re.search(r"standard deviation|sd\(X\)", rest):
        return "nums", out + [sp.sqrt(I(xs ** 2 * g) - I(xs * g) ** 2)]
    if re.search(r"E\(X\)|mean|expected", rest):
        return "nums", out + [I(xs * g)]
    clip = lambda v: lo if v == -math.inf or v < f(lo) else hi if v == math.inf or hi != sp.oo and v > f(hi) else sp.nsimplify(v)
    return "nums", out + [_dist_ask(rest, cdf=lambda v: I(g, lo, clip(v)))]


def k_discrete(q):
    t = clean(q)
    m = re.search(r"takes the values\s+([-\d., and]+?)\s+with (?:probabilities|probability)\s+([\d./, and]+?)(?:\s+respectively)?\.\s", t)
    if m:
        sp_ = lambda s: [num(v) for v in re.split(r",|\band\b", s) if v.strip()]
        X, P = sp_(m.group(1)), [sp.nsimplify(v) for v in sp_(m.group(2))]
    else:
        pr = re.findall(r"Pr?\(X = (%s)\) = ([\d./]+\d)" % NUM, t)
        if len(pr) < 2:
            raise Skip("discrete: table")
        X, P = [num(a) for a, _ in pr], [sp.nsimplify(num(b)) for _, b in pr]
    if len(X) != len(P) or abs(f(sum(P)) - 1) > 1e-9:
        raise Skip("discrete: total isn't 1")
    ex = sum(a * b for a, b in zip(X, P)); var = sum(a * a * b for a, b in zip(X, P)) - ex ** 2
    rest = t[m.end():] if m else t[t.rfind("="):]
    m = re.search(r"(E|Var|sd|SD)\((-?\d*)X\s*([+-]\s*\d+)?\)|(E)\(X²\)", rest)
    if m:
        if m.group(4):
            return "nums", [var + ex ** 2]
        c = int({"": 1, "-": -1}.get(m.group(2), m.group(2))); d = int((m.group(3) or "0").replace(" ", ""))
        return "nums", [c * ex + d if m.group(1) == "E" else c * c * var if m.group(1) == "Var" else abs(c) * sp.sqrt(var)]
    if re.search(r"standard deviation", rest): return "nums", [sp.sqrt(var)]
    if re.search(r"variance", rest): return "nums", [var]
    if re.search(r"mean|expected value", rest): return "nums", [ex]
    return "nums", [_dist_ask(rest, pmf={f(a): b for a, b in zip(X, P)})]


def k_interval(q):
    """Confidence intervals and the spread of sample means and proportions."""
    t = clean(q)
    lvl = re.search(r"(90|95|98|99)%", t); z = {90: 1.6449, 95: 1.96, 98: 2.3263, 99: 2.5758}[int(lvl.group(1))] if lvl else None
    g = lambda pat: (lambda m: float(m.group(1)) if m else None)(re.search(pat, t))
    n = g(r"\bn = (\d+)\b") or g(r"(?:sample of(?: size)?|sample size(?: of)?|samples of size)\s+(\d+)")
    t = t.replace("x̄ is", "x̄ =")
    n = n or g(r"sample of (\d+)")
    ph = g(r"p̂ = ([\d.]+\d)"); p = g(r"(?<![\ŵ])p = ([\d.]+\d)"); sd = g(r"(?:σ|\bs) = ([\d.]+\d|\d+)") or g(r"standard deviation (?:is |of )?([\d.]+\d|\d+)"); xb = g(r"x̄ = ([\d.]+\d|\d+)") or g(r"(?:sample mean|has mean|had mean|has a mean of|mean)[a-z ]*? (?:is |of )?([\d.]+\d|\d+)")
    if ph is None and n:
        c = g(r"(\d+) (?:of (?:them|the)|say|said|are|were|prefer|own|support)")
        c = c or g(r"sample of \d+ [^,.]*, (\d+) (?!%)"); pc = g(r"(\d+)% (?:of|say|said|are|were|prefer|own|support|study)")
        ph = pc / 100 if pc and pc != (lvl and float(lvl.group(1))) else c / n if c and c < n and not sd else None
    if z and re.search(r"(?:minimum|smallest|least) (?:sample size|n\b|number)|sample size (?:needed|required)", t):
        m = re.search(r"margin of error (?:is |of |to be |be |that is )?(?:at most |no more than |less than )?([\d.]+\d|\d+)", t)
        if not m or not (ph or sd or p):
            raise Skip("interval: sample size")
        s = math.sqrt((ph or p) * (1 - (ph or p))) if (ph or p) else sd
        return "nums", [math.ceil((z * s / float(m.group(1))) ** 2 - 1e-9)]
    if z and re.search(r"confidence interval", t) and n and not re.search(r"\(\s*[\d.]+\s*,\s*[\d.]+\s*\)|[Ee]xplain|[Ii]nterpret|how many of|doubled|instead", t):
        if ph is not None:
            c, s = ph, math.sqrt(ph * (1 - ph) / n)
        elif "width" in t and sd is not None:
            c, s = 0, sd / math.sqrt(n)
        elif xb is not None and sd is not None:
            c, s = xb, sd / math.sqrt(n)
        else:
            raise Skip("interval: centre")
        if "width" in t:
            return "nums", [2 * z * s]
        if "margin of error" in t:
            return "nums", [z * s]
        return "nums", [c - z * s, c + z * s]
    if re.search(r"(?:sd|SD)\(P̂\)|standard deviation of (?:P̂|the sample proportion)", t) and n and p and not re.search(r"doubled|multiplied|smallest", t):
        return "nums", [math.sqrt(p * (1 - p) / n)]
    if re.search(r"sd\(x̄\)|(?:sd|SD)\(X̄\)|standard deviation of (?:X̄|the sample mean)", t) and n and sd and not re.search(r"doubled|multiplied|smallest|less than", t):
        return "nums", [sd / math.sqrt(n)]
    raise Skip("interval: wording")


def k_sample_mean(q):
    t = clean(q)
    m = re.search(r"mean (?:of )?(%s)[^\d]*? and (?:a )?standard deviation (?:of )?([\d.]+)" % NUM, t) or re.search(r"N\(\s*([\d.]+)\s*,\s*([\d.]+)²\)", t)
    t = t.replace("x̄", "X̄")
    n = re.search(r"(?:sample|samples) of (?:size )?(\d+)", t)
    if not m or not n:
        raise Skip("sample mean: parameters")
    mu, sd = float(m.group(1)), float(m.group(2)) / math.sqrt(float(n.group(1)))
    def tail(cdf):
        return _dist_ask(t.replace("X̄", "X"), cdf=lambda v: 0.0 if v == -math.inf else 1.0 if v == math.inf else cdf((v - mu) / sd))
    # Units 1&2 use the 68-95-99.7% rule, so a whole number of standard deviations may be answered with it
    rule = {-3: 0.0015, -2: 0.025, -1: 0.16, 0: 0.5, 1: 0.84, 2: 0.975, 3: 0.9985}
    return "any", [tail(Z.cdf), tail(lambda z: rule.get(round(z, 9), Z.cdf(z)))]


# ---- money -------------------------------------------------------------------------------------------------------

PER = {"monthly": 12, "month": 12, "months": 12, "quarterly": 4, "quarter": 4, "quarters": 4, "weekly": 52, "week": 52, "weeks": 52, "fortnightly": 26, "fortnight": 26, "fortnights": 26,
       "annually": 1, "yearly": 1, "year": 1, "years": 1, "half-yearly": 2, "six-monthly": 2, "daily": 365, "days": 365, "day": 365}
WORDS = {"one": 1, "two": 2, "three": 3, "four": 4, "five": 5, "six": 6, "eight": 8, "ten": 10, "first": 1, "second": 2, "third": 3, "fourth": 4, "fifth": 5}


def money(t):
    return [float(v) for v in re.findall(r"\$\s?(\d+(?:\.\d+)?)", t)]


def _count(t, m, after=None):
    if after is None:
        for a in ("after", "(?:for|over|in|at the end of|exactly)"):
            try:
                return _count(t, m, a)
            except Skip as s:
                why = s
        raise why
    w = re.search(after + r"\s+(?:the\s+|a period of\s+)?(\d+|%s)[- ](?:payments of|full )?\s*(years?|months?|quarters?|weeks?|fortnights?|payments?|repayments?)" % "|".join(WORDS), t)
    if not w:
        raise Skip("finance: time")
    n = float(w.group(1)) if w.group(1).isdigit() else WORDS[w.group(1)]
    u = w.group(2)
    if "payment" in u:
        return n
    u = u.rstrip("s"); k = n * m / PER[u]
    if abs(k - round(k)) > 1e-9:
        raise Skip("finance: part period")
    return round(k)


def grow(P, i, d, n):
    for _ in range(int(n)):
        P = P * (1 + i) + d
    return P


def periods(P, i, d, F):
    """Whole periods until the balance first reaches (or passes) F."""
    up = P < F; n = 0
    while (P < F if up else P > F) and n < 5000:
        P2 = P * (1 + i) + d
        if (P2 <= P) == up:
            raise Skip("finance: never gets there")
        P, n = P2, n + 1
    return n


def k_finance(q):
    t = clean(q)
    if re.search(r"[Ww]hich (?:recurrence|graph|one|of|expression)|recurrence relation (?:models|for)|[Ee]xplain|[Cc]ompare|rate (?:rises|changes|falls|increases)|increased to|is increased|table|step|inflation|interest-only|fewer|purchase price was|13th|[Hh]ow much more|deposit and|deposit, |doubled|instead|lump sum|student|(?:the|a) further|balloon|which (?:gives|of|option|account|method)|[Ww]rite", t):
        raise Skip("finance: wording")
    r = re.search(r"([\d.]+)% ?(?:per annum|p\.a\.|per year|simple|annual|a year)", t)
    comp = re.search(r"compound(?:ing|s|ed)?\s+(%s)\b" % "|".join(sorted(PER, key=len, reverse=True)), t)
    M = money(t)
    # depreciation
    if re.search(r"depreciat|reducing[- ]balance|flat[- ]rate", t):
        rd = re.search(r"([\d.]+)%", t); per_use = re.search(r"\$([\d.]+)\s+(?:per|for every|for each)|([\d.]+) cents (?:per|for)", t)
        if len(re.findall(r"\d%", t)) > 1 or re.search(r" or |rate of depreciation is|what (?:annual|flat) rate|percentage", t, re.I) and not rd:
            raise Skip("depreciation: wording")
        if not M:
            raise Skip("depreciation: price")
        P = M[0]
        if re.search(r"depreciation in the (\w+) year", t) and rd and not re.search(r"flat|purchase price", t):
            n = WORDS.get(re.search(r"depreciation in the (\w+) year", t).group(1), 0); i = float(rd.group(1)) / 100
            return "nums", [P * (1 - i) ** (n - 1) * i]
        if re.search(r"[Hh]ow many (?:whole )?years|After how many", t) and rd and len(M) > 1:
            i = float(rd.group(1)) / 100
            return "nums", [periods(P, -i, 0, M[1])] if not re.search(r"flat|purchase price", t) else [(P - M[1]) / (P * i)]
        if len(M) == 2 and re.search(r"annual (?:depreciation )?rate", t) and "reducing" in t:
            return "nums", [1 - (M[1] / M[0]) ** (1 / _count(t, 1))]
        if len(M) == 2 and re.search(r"annual depreciation is", t) and "flat" in t:
            return "nums", [(M[0] - M[1]) / _count(t, 1)]
        if len(M) == 2 and per_use is None and re.search(r"unit-cost depreciation rate", t):
            u = re.search(r"(\d+) km", t); return "nums", [100 * (M[0] - M[1]) / float(u.group(1))]
        c = float(per_use.group(1)) if per_use and per_use.group(1) else float(per_use.group(2)) / 100 if per_use else None
        if c and len(M) - bool(per_use.group(1)) == 2 and re.search(r"[Hh]ow many", t):
            return "nums", [(M[0] - max(v for v in M[1:] if v != c)) / c]
        u = re.search(r"(?:travelling|after|used for) (\d+) (?:km|hours|copies)", t)
        if c and u and not re.search(r"year", t):
            return "nums", [P - c * float(u.group(1))]
        if re.search(r"total depreciation", t, re.I) and rd and "reducing" in t:
            return "nums", [P * (1 - (1 - float(rd.group(1)) / 100) ** _count(t, 1))]
        if re.search(r"annual depreciation|depreciation each year|[Tt]otal depreciation|scrap|How many|by how much|rate", t.replace("flat rate", "").replace("flat-rate", "")):
            raise Skip("depreciation: question")
        n = _count(t, 1)
        if per_use and not rd:
            u = re.search(r"(\d+)\s*(?:hours|km|kilometres|pages|copies|units|items|cycles|kilometers)[^.]*?(?:per|a|each|every) year", t)
            if not u:
                raise Skip("depreciation: use")
            return "nums", [P - c * float(u.group(1)) * n]
        if not rd:
            raise Skip("depreciation: rate")
        i = float(rd.group(1)) / 100
        return "nums", [P * (1 - i * n) if re.search(r"flat|purchase price|original", t) else P * (1 - i) ** n]
    if not r:
        raise Skip("finance: rate")
    R = float(r.group(1)) / 100
    if re.search(r"simple interest", t) and not comp:
        n = _count(t, 1) if re.search(r"years?", t) else None
        if n is None or not M:
            raise Skip("finance: simple interest")
        I = M[0] * R * n
        return "nums", [I if re.search(r"interest (?:is )?(?:earned|charged|paid)|total interest|how much interest", t, re.I) else M[0] + I]
    if not comp:
        raise Skip("finance: compounding")
    m = PER[comp.group(1)]; i = R / m
    if re.search(r"effective", t) and not M:
        return "nums", [(1 + i) ** m - 1]
    if re.search(r"double", t):
        return "nums", [periods(1, i, 0, 2)]
    if re.search(r"perpetuity|forever|indefinitely", t) and M:
        if re.search(r"(?:minimum amount|must be invested|amount invested|how much (?:must|needs|should))", t, re.I):
            if re.search(r"per year|annual|each year", t) and m != 1 or re.search(r"per month|monthly payment|each month", t) and m != 12:
                raise Skip("perpetuity: periods")
            return "nums", [M[0] / i]
        if re.search(r"(?:payment|scholarship|prize|withdraw|receive|pay)", t) and len(M) == 1:
            return "nums", [M[0] * i]
        raise Skip("perpetuity: wording")
    pay = re.search(r"(?:re)?payments? of \$([\d.]+)|repaid (?:at|with|by)[^$]*\$([\d.]+)|(?:adds|adding|deposits|depositing|withdraws|withdrawing|pays|repays|receives|saves|withdraw|contributes|invests a further)\s+(?:another |an extra |out |back )?\$([\d.]+)\s*(?:per|each|every|monthly|at the end|a month|a quarter|a week)|\$([\d.]+)\s+(?:is |are )?(?:added|withdrawn|deposited|saved|paid)\s+(?:monthly|each|every|per|at the end|weekly|quarterly)|with \$([\d.]+) (?:added|withdrawn|deposited)|\$([\d.]+) (?:per|each) (?:month|quarter|week|fortnight|year)", t)
    out_ = bool(re.search(r"loan|borrow|annuity|withdraw|repaid|repay|mortgage|retire", t)) and not re.search(r"added|adds|adding|deposit", t)
    zero = bool(re.search(r"[Ss]tarting (?:from|with) (?:zero|nothing)|from zero", t))
    if pay:
        A = float([g for g in pay.groups() if g][0].rstrip(".")); d = -A if out_ else A
        P = 0.0 if zero else next((v for v in M if v != A or M.count(A) > 1), None)
        if P is None:
            raise Skip("finance: principal")
        others = [v for v in M if v not in (A, P)]
        if re.search(r"value of the (?:final|last)|final (?:re)?payment", t) and "including" not in t:
            n = periods(P, i, d, 0) - 1; left = grow(P, i, d, n)
            return "nums", [n, left * (1 + i)] if out_ else None
        if re.search(r"[Hh]ow many (?:whole )?(?:years|months|quarters|weeks|payments|repayments)|[Hh]ow long|[Nn]umber of (?:months|payments|repayments|years|deposits)", t):
            F = others[0] if others else 0
            if not others and not out_:
                raise Skip("finance: target")
            n = periods(P, i, d, F)
            N = math.log((d / i + F) / (d / i + P)) / math.log(1 + i)
            return ("any", [n / m, N / m, round(N / m)]) if re.search(r"how many years|How long|how long", t) else ("nums", [n + (1 if out_ and not others and grow(P, i, d, n) > 1e-6 else 0)])
        n = _count(t, m)
        if re.search(r"invested initially", t):
            return "nums", [M[1] / (1 + i) ** n - A * ((1 - (1 + i) ** -n) / i)] if len(M) == 2 else None
        if others:
            raise Skip("finance: extra amount")
        F = grow(P, i, d, n)
        if re.search(r"principal (?:has been|repaid|reduced)", t):
            return "nums", [P - F]
        if re.search(r"interest", re.sub(r"interest (?:rate|at|compound|of)|earning|at .{0,12}interest", "", t.split("%")[-1])):
            return "any", [abs(F - P - d * n)] + ([-d * n - P] if out_ and abs(F) < abs(d) / 10 else [])
        if re.search(r"balance|value|owed|how much|worth|amount|total|have", t, re.I):
            return "nums", [abs(F)]
        raise Skip("finance: question")
    if re.search(r"(?:monthly|quarterly|weekly|fortnightly|annual|yearly|regular|equal|the) (?:re)?payment|repay(?:ment)? (?:needed|required)|(?:monthly|quarterly) (?:deposit|withdrawal|addition)", t) and M:
        n = _count(t, m)
        P = M[0]
        if len(M) == 1 and re.search(r"[Ss]tarting (?:with|from) (?:nothing|zero)|to save", t):
            return "nums", [P * i / ((1 + i) ** n - 1)]
        if len(M) == 2 and re.search(r"wants|to reach|deposit", t):
            return "nums", [abs((M[1] - M[0] * (1 + i) ** n) * i / ((1 + i) ** n - 1))]
        if len(M) > 1:
            raise Skip("finance: two amounts")
        return "nums", [P * i / (1 - (1 + i) ** -n)]
    if re.search(r"interest (?:is )?(?:earned|charged|paid)?.*(?:first month|first quarter|one month|first year)", t) and len(M) == 1:
        n = 1 if re.search(r"first month|one month|first quarter", t) else m
        return "nums", [M[0] * ((1 + i) ** n - 1)]
    if len(M) == 2 and re.search(r"[Hh]ow many|[Hh]ow long", t):
        return "nums", [periods(M[0], i, 0, M[1])]
    if len(M) == 1:
        n = _count(t, m)
        if re.search(r"must be invested|needs to (?:be )?invest|invested now|should .* invest", t):
            return "nums", [M[0] / (1 + i) ** n]
        F = M[0] * (1 + i) ** n
        if re.search(r"interest (?:is )?(?:earned|charged)|total interest|how much interest|amount of interest", t, re.I):
            return "nums", [F - M[0]]
        if re.search(r"value|balance|worth|amount|how much|owed", t, re.I):
            return "nums", [F]
    raise Skip("finance: question")


# ---- recurrence relations ----------------------------------------------------------------------------------------

def k_recur(q):
    t = clean(q); t = re.sub(r"[%s]+" % SUB, lambda m: "_" + m.group(0).translate(str.maketrans(SUB, PLAIN)), t.replace("ₙ₊₁", "_{n+1}").replace("ₙ", "_{n}"))
    t = re.sub(r"_\{n ?\+ ?1\}|_\(n ?\+ ?1\)", "_NEXT", t); t = re.sub(r"_\{n\}|_n\b", "_NOW", t); t = re.sub(r"_\{?(\d+)\}?", r"_\1", t)
    m = re.search(r"\b([A-Zuta])_([01]) = (%s)\s*(?:,|and|with)\s*(?:and )?\1_NEXT = (.+?)(?=\.\s|\.$|,|\?|$| gives| where| for )" % NUM, t)
    if not m or re.search(r"[Ww]hich|[Ww]rite|graph|describes|[Ee]xplain|rule|annual (?:interest )?rate|percentage|rate of", t):
        raise Skip("recurrence: rule")
    L, s0, a = m.group(1), int(m.group(2)), num(m.group(3))
    body = m.group(4).replace(L + "_NOW", "(U)")
    U = sp.Symbol("U"); g = expr(body, U=U); rest = t[m.end():]
    if g.free_symbols - {U}:
        raise Skip("recurrence: unknowns")
    seq = {s0: a}
    for n in range(s0 + 1, s0 + 400):
        seq[n] = sp.N(g.subs(U, seq[n - 1]), 30) if n > 12 else g.subs(U, seq[n - 1])
        if n > 60 and not re.search(r"smallest|first|how many", rest):
            break
    m = re.search(r"smallest value of n (?:for which|such that) %s_NOW (?:is |first )?(exceeds|negative|less than|greater than|below)\s*(%s)?" % (L, NUM), rest)
    if m:
        v = float(m.group(2) or 0); up = m.group(1) in ("exceeds", "greater than")
        return "nums", [next(n for n, s in seq.items() if (s > v if up else s < v))]
    ask = [int(n) for n in re.findall(r"\b%s_(\d+)\b" % L, rest)]
    if ask and not re.search(r"=|sum", rest):
        return "nums", [seq[n] for n in ask if n in seq]
    m = re.search(r"after (\d+|%s) (?:years?|months?|quarters?|weeks?|periods?|payments?|days?)" % "|".join(WORDS), rest)
    if m and s0 == 0 and re.search(r"value|number|balance|population|how many", rest, re.I) and "interest" not in rest:
        n = int(m.group(1)) if m.group(1).isdigit() else WORDS[m.group(1)]
        u = re.search(r"n (?:is|years|months|quarters|weeks|is in|is the number of)\s*(?:in |the number of )?(years|months|quarters|weeks)?", t)
        if u and u.group(1) and not re.search(u.group(1).rstrip("s"), m.group(0)):
            raise Skip("recurrence: units")
        return "nums", [seq[n]]
    if re.search(r"approach|long (?:term|run)", rest) and abs(f(g.coeff(U))) < 1 if g.is_polynomial(U) else False:
        return "nums", sp.solve(g - U, U)
    m = re.search(r"value of n is %s_NOW = (%s)" % (L, NUM), rest)
    if m:
        return "nums", [next(n for n, s in seq.items() if s == num(m.group(1)))]
    m = re.search(r"after (two|three|four|\d+) (?:re)?payments", rest)
    if m:
        return "nums", [seq[WORDS.get(m.group(1)) or int(m.group(1))]]
    raise Skip("recurrence: question")


# ---- General Mathematics statistics ------------------------------------------------------------------------------

def _data(t):
    m = re.search(r"((?:%s(?:, | and |,)){3,}%s)" % (NUM, NUM), t)
    if not m:
        raise Skip("statistics: no data")
    return [float(v) for v in re.split(r", and |, | and |,", m.group(1))]


def k_stats(q):
    t = clean(q)
    if "takes the values" in t or "following probabilities" in t:
        raise Skip("statistics: a random variable, not data")
    m = re.search(r"mean (?:of )?(%s)\D*? and (?:a )?standard deviation (?:of )?([\d.]+)" % NUM, t)
    z = re.search(r"z-score|standardised score", t)
    if m and z:
        v = re.search(r"(?:score of|scored|value of|who scored|of a)\s+(%s)" % NUM, t[m.end():]); mu, sd = float(m.group(1)), float(m.group(2).rstrip("."))
        w = re.search(r"z-score (?:of|is|was)\s+(%s)" % NUM, t)
        if w:
            return "nums", [mu + float(w.group(1)) * sd]
        if v:
            return "nums", [(float(v.group(1)) - mu) / sd]
    m = re.search(r"x̄ = (%s), ȳ = (%s), r = (%s), s_\{?x\}? = ([\d.]+) and s_\{?y\}? = ([\d.]+\d|\d)" % (NUM, NUM, NUM), t)
    if m:
        a, b, r, sx, sy = [float(v) for v in m.groups()]; k = r * sy / sx
        return "nums", [k, b - k * a] if re.search(r"equation|intercept and", t) else [k] if "slope" in t else [b - k * a]
    if re.search(r"[Ff]ind the mean of|[Tt]he mean of(?: the data| these)?|[Cc]alculate the mean of", t) and "moving" not in t:
        d = _data(t); return "nums", [sum(d) / len(d)]
    if re.search(r"(?:the |[Ff]ind the )median of", t) and "moving" not in t:
        d = sorted(_data(t)); n = len(d); return "nums", [(d[(n - 1) // 2] + d[n // 2]) / 2]
    if re.search(r"[Ss]tandard deviation of", t) and re.search(r"\d, \d", t):
        d = _data(t); mu = sum(d) / len(d); return "nums", [math.sqrt(sum((v - mu) ** 2 for v in d) / (len(d) - 1))]
    if re.search(r"\bIQR\b|interquartile range", t) and re.search(r"\d, ?\d", t) and not re.search(r"Q₁|fence|outlier|boxplot|five-number", t):
        d = sorted(_data(t)); n = len(d); md = lambda s: (s[(len(s) - 1) // 2] + s[len(s) // 2]) / 2
        return "nums", [md(d[(n + 1) // 2:]) - md(d[:n // 2])]
    m = re.search(r"(\d)-point moving (mean|median) (?:smoothed value )?(?:for|at) (?:t = |week |day |month |year |quarter )(\d+)", t)
    if m:
        d = _data(t); w, k = int(m.group(1)), int(m.group(3))
        if w % 2 == 0 or not re.search(r"t = 1|consecutive|first|weeks 1|days 1|months 1|years 1", t):
            raise Skip("smoothing: wording")
        s = sorted(d[k - 1 - w // 2:k + w // 2]);
        if len(s) != w:
            raise Skip("smoothing: end point")
        return "nums", [sum(s) / w if m.group(2) == "mean" else s[w // 2]]
    m = re.search(r"(?:sales|visitors|y|value|temperature|attendance|demand|profit|usage|numbers?|\w+)\s*=\s*(%s) ([+-]) ([\d.]+) ?(?:\*\s*)?t\b" % NUM, t)
    if re.search(r"in thousands|in \$.?000|probabilit", t):
        raise Skip("statistics: wording")
    s = re.search(r"seasonal index (?:for|of)?[^.\d]*?(?:quarter \d|Q\d)?[^.\d]*?(?:is|of|=) ([\d.]+\d)", t); tt = re.search(r"\bt = (\d+)", t[m.end():]) if m else None
    if m and s and tt and tt.group(1) != "1" and re.search(r"actual", t):
        return "nums", [(float(m.group(1)) + (1 if m.group(2) == "+" else -1) * float(m.group(3)) * float(tt.group(1))) * float(s.group(1))]
    if re.search(r"in thousands|in \$.?000", t) or "modelled by deseasonalised" in t:
        raise Skip("statistics: wording")
    m = re.search(r"(\d)-(?:median|mean|point moving mean|point moving median) smoothed value (?:for|at) (?:the middle|t = (\d+))", t)
    if m:
        d = _data(t); w = int(m.group(1)); k = int(m.group(2)) if m.group(2) else (len(d) + 1) // 2
        s = sorted(d[k - 1 - w // 2:k + w // 2])
        if len(s) != w or w % 2 == 0 or m.group(2) and not re.search(r"t = 1 to", t):
            raise Skip("smoothing: wording")
        return "nums", [s[w // 2] if "median" in m.group(0) else sum(s) / w]
    ix = re.search(r"seasonal index[^.]*? is ([\d.]+\d)", t)
    if ix and len(re.findall(r"seasonal ind", t)) == 1:
        v = re.search(r"[Dd]eseasonalised [^.]*? is \$?(\d+(?:\.\d+)?)", t); w = re.search(r"[Aa]ctual [^.]*?(?:were|was|is|of) \$?(\d+(?:\.\d+)?)", t)
        if v and re.search(r"[Aa]ctual", t):
            return "nums", [float(v.group(1)) * float(ix.group(1))]
        if w and re.search(r"[Dd]eseasonalised", t):
            return "nums", [float(w.group(1)) / float(ix.group(1))]
    m = re.search(r"y = (%s) ([+-]) ([\d.]+) \* log\(x\)" % NUM, t); v = re.search(r"x = (\d+)", t)
    if m and v and "base 10" in t:
        return "nums", [float(m.group(1)) + (1 if m.group(2) == "+" else -1) * float(m.group(3)) * math.log10(float(v.group(1)))]
    m = re.search(r"\br = (%s)" % NUM, t)
    if m and re.search(r"coefficient of determination", t) and len(re.findall(r"=", t)) == 1:
        return "nums", [float(m.group(1)) ** 2]
    m = re.search(r"log\(?(\w+)\)? = (%s) ([+-]) ([\d.]+) ?(?:\*\s*)?\(?x\)?" % NUM, t); v = re.search(r"x = (%s)" % NUM, t)
    if m and v and re.search(r"[Pp]redict", t):
        return "nums", [10 ** (float(m.group(2)) + (1 if m.group(3) == "+" else -1) * float(m.group(4)) * float(v.group(1)))]
    raise Skip("statistics: wording")


KINDS = [
    ("matrices", r"\[\[|\[[^\]]*;|bmatrix", k_matrix),
    ("recurrence relations", r"[ₙ]₊₁|_\{n ?\+ ?1\}|_\(n ?\+ ?1\)", k_recur),
    ("loans, annuities and investments", r"%.*(?:per annum|p\.a\.|per year|each year|a year|annual)|depreciat", k_finance),
    ("binomial distribution", r"Bi\(", k_binomial),
    ("confidence intervals and sampling", r"confidence interval|P̂|sd\(X̄\)|deviation of (?:X̄|the sample)|margin of error|\\hat", k_interval),
    ("sample means", r"[Xx]̄.*sample|sample.*[Xx]̄", k_sample_mean),
    ("probability density", r"density", k_density),
    ("normal distribution", r"~\s*N\(.*~\s*N\(", k_combination),
    ("normal distribution", r"normal(?:ly)?\b|~\s*N\(|\\sim (?:\\text\{)?N", k_normal),
    ("discrete distributions", r"takes the values|Pr?\(X = \S+\) = [\d.]+", k_discrete),
    ("probability of events", r"Pr?\(A|\\Pr\(A", k_events),
    ("vectors", r"(?<![a-z])[ijk](?![a-z]).*(?:vector|resolute|\ba\b)|vector.*(?<![a-z])[ijk](?![a-z])|\d[ij]\b.*\d?[jk]\b", k_vector),
    ("complex numbers", r"\bz\b|\bz[₁₂]|cis|\bArg\b|complex|\di\b", k_complex),
    ("exact trig values", r"(?:exact values?|[Ee]valuate|[Ss]implify).*(?:sin|cos|tan|sec|cot)", k_trig),
    ("statistics", r"mean|median|z-score|IQR|interquartile|seasonal|determination|log\(|standardised|deviation|x̄", k_stats),
]


def judge(want, ans, mcq):
    """(ok, what the answer says) or Skip when nothing in the answer could be read."""
    kind, exp = want
    if kind in ("nums", "any", "angle"):
        vals = numbers(ans)
        if not vals:
            raise Skip("answer not parseable")
        if kind == "angle":
            d = f(exp); return has(d, vals) or has(math.degrees(d), vals), [v[0] for v in vals][:6]
        ok = (any if kind == "any" else all)(has(v, vals) or 0 < abs(f(v)) < 1 and has(100 * f(v), vals) and "%" in ans for v in exp)
        return ok, [v[0] for v in vals][:6]
    if kind == "matrix":
        got = [m for _, m in matrices(ans)]
        if not got:
            if exp.shape[1] == 1 or exp.shape[0] == 1:
                vals = numbers(ans)
                if vals:
                    return len(vals) == len(exp) and all(has(v, [w]) for v, w in zip(exp, vals)) if mcq else all(has(v, vals) for v in exp), [v[0] for v in vals][:6]
            raise Skip("answer not parseable")
        return any(g.shape == exp.shape and all(abs(f(d)) < 0.051 if any("." in str(sp.N(e, 4)) for e in g) and max(abs(f(e)) for e in exp) > 50 else abs(f(d)) < 5e-4 for d in g - exp) for g in got if not g.free_symbols), got[-1]
    if kind == "vector±":  # either direction will do
        return max((judge(("vector", v), ans, mcq) for v in (exp, -exp)), key=lambda r: r[0])
    if kind == "vector":
        got = vectors_in(ans)
        if not got:
            raise Skip("answer not parseable")
        return any(all(abs(complex(sp.N(d))) < 1e-6 for d in g - exp) for g in got if not (g - exp).free_symbols), got[-1]
    if kind == "complex":
        got = complexes(ans)
        if not got:
            raise Skip("answer not parseable")
        return all(any(abs(w - g) < 1e-6 for g in got) for w in exp), got[:6]
    raise Skip("unknown result")


def check(q, ans, mcq):
    """None if no kind fits, otherwise (kind, ok, expected, got). Tries each kind that fits until one can read the question."""
    why = None
    for name, trig, fn in KINDS:
        if re.search(trig, q):
            try:
                want = fn(q)
                if want[1] is None:
                    raise Skip(name + ": wording")
                ok, got = judge(want, ans, mcq)
                exp = want[1]
                show = [sp.nsimplify(v) if isinstance(v, sp.Expr) else round(v, 6) if isinstance(v, float) else v for v in exp] if isinstance(exp, list) else exp
                return name, ok, show, got
            except Skip as s:
                if name != "statistics":  # its trigger words (mean, median) turn up in plenty of questions with nothing to work out
                    why = why or s
            except (TypeError, ValueError, KeyError, IndexError, ZeroDivisionError, OverflowError, StopIteration, NotImplementedError, AttributeError) as err:
                why = why or Skip("error: %s" % type(err).__name__)
    if why:
        raise why
    return None
