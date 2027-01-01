#!/usr/bin/env python3
"""Extract machine-checkable single-number answers from the question data in data/.

Writes content/answers.json and content/answers.review.md. Stdlib only, rerunnable.
  python3 scripts/extract_answers.py            # extract
  python3 scripts/extract_answers.py --selftest # unit checks

Principle: when in doubt, exclude. Only an answer whose WHOLE text is a single
sentence ending in exactly one number (+ optional unit) is kept, and only when
the question asks for one value.

Tolerance (tol), by how the model answer is written:
  * d decimal places           -> tol = 0.5 * 10^-d
  * sci notation m x 10^k      -> tol = 0.5 * 10^(k-d), d = decimals of m
  * integer                    -> tol = 0.5, or 0 if an exact count is asked (how many / number of)
  * question says "n significant figures" -> tol = 0.5 * 10^(floor(log10|v|)-n+1),
    i.e. anything that rounds to the same n s.f. (answer must itself have n s.f.,
    else excluded); same check for "n decimal places"
  * fraction a/b               -> tol 1e-9 if it terminates as a decimal, else 5e-4
  * percentages are stored as the number (93.3) with unit "%".
Integers hedged with about/approximately are excluded (rounding unknown).

Algebraic answers (subjects in EXPR_SUBJECTS only): a written question that asks for exactly one expression
(differentiate, find an antiderivative or indefinite integral, find f(x) from f'(x), find the equation of a line or
tangent, find the rule for an inverse) and whose model answer ends in one expression in x gets
{"expr": "<that expression>"}, plus "anti": true for an antiderivative (any constant accepted). The site marks it by
evaluating both expressions at sample points. Questions that ask for a particular form (factorised, simplified,
exact...) or for more than one thing are excluded, since an equivalent but unfactorised answer would be accepted.

Second pass (WORKED subjects), for questions the rules above leave out:
  * worked answers: the final number of the last statement, when the question asks for one thing and gives no marks for
    an explanation, a proof, a sketch or a list. In maths an exact whole number gets tol 1e-9. In science a rounded value
    may be one unit out in the last place, because rounding part-way through moves it.
  * exact values (fractions, surds, multiples of pi, logarithms): {"expr": "3√2", "vars": []} plus "exact": true when the
    question says exact (a decimal is then marked wrong), or "tol" when it doesn't (a decimal to 3 s.f. is fine).
  * one expression in one variable at the end of a worked answer, in any letter ("vars").
"""
import json, math, os, random, re, sys
from collections import Counter, defaultdict
from fractions import Fraction

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SUP = dict(zip("⁰¹²³⁴⁵⁶⁷⁸⁹⁻", "0123456789-"))
SUPR = {v: k for k, v in SUP.items()}


def norm(t):
    t = re.sub(r'\\[()\[\]]', '', t)
    t = re.sub(r'\\(?:times|cdot)', '×', t)
    t = t.replace('\\div', '÷').replace('\\approx', '≈').replace('\\%', '%').replace('\\$', '$')
    t = t.replace('\\circ', '°').replace('\\mu', 'µ').replace('\\Omega', 'Ω').replace('{,}', ',')
    t = re.sub(r'\\[dt]?frac\{(\d+)\}\{(\d+)\}', r'\1/\2', t)
    t = re.sub(r'\\(?:text|textrm|mathrm)\{([^{}]*)\}', r'\1', t)
    t = re.sub(r'\\[,;! ]|\\quad|\\qquad', ' ', t)
    t = re.sub(r'\^\{([^{}]*)\}', r'^\1', t)
    t = re.sub('[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+', lambda m: '^' + ''.join(SUP[c] for c in m.group()), t)
    t = t.replace('−', '-').replace('·', ' ').replace('×', ' × ')
    t = re.sub(r'\[\d+\]|\(\d+ marks?\)', '', t)
    t = re.sub(r'(?<=\d),(?=\d{3}(?!\d))', '', t)  # thousands separators
    return re.sub(r'\s+', ' ', t).strip()


TOK = r'[A-Za-zµΩ°]{1,12}(?:\^-?\d)?'
STOP = {'to', 'or', 'and', 'is', 'are', 'of', 'the', 'at', 'in', 'for', 'so', 'if', 'but', 'when', 'with', 'by', 'from', 'then'}
NUM = r'(?P<sci>\d+(?:\.\d+)? ?× ?10\^-?\d+)|(?P<frac>\d+/\d+)|(?P<dec>\d+(?:\.\d+)?)'
FINAL = re.compile(r'^(?P<cur>[$£€]?)(?P<sign>[+-]?)(?:' + NUM + r')(?P<pct> ?%)?(?: ?(?P<unit>°?' + TOK + r'(?:[ /]' + TOK + r'){0,2}))?$')
HEDGE = re.compile(r'^(?:about|approximately|approx\.?|around|roughly|≈|~) ?', re.I)


def unit_variants(u):
    if not u:
        return None, []
    groups, neg = [], False
    for part in u.split('/'):
        for tk in part.split():
            m = re.match(r'(.+?)(?:\^(-?\d))?$', tk)
            e = int(m.group(2) or 1)
            groups.append((m.group(1), -e if neg else e))
        neg = True
    fmt = lambda b, e, uni: b + ('' if e == 1 else (''.join(SUPR[c] for c in str(e)) if uni else '^%d' % e))
    A = ' '.join(fmt(b, e, 0) for b, e in groups)
    B = ' '.join(fmt(b, e, 1) for b, e in groups)
    pos = [fmt(b, e, 0) for b, e in groups if e > 0]
    ng = [fmt(b, -e, 0) for b, e in groups if e < 0]
    out = [A, B] + (['/'.join([' '.join(pos), ' '.join(ng)])] if pos and ng else [])
    return A, list(dict.fromkeys(out))


ASK = re.compile(r'\b(calculate|find|determine|evaluate|how many|how much|what is|what was|what mass|what volume|how far|how long|how fast|predict|estimate|compute|work out|what percentage|what fraction|what proportion|what number)\b', re.I)
BAD_Q = re.compile(r'\b(show that|sketch|graph|explain|describe|state|write|name|solve|differentiate|integrate|exact|express|simplify|factorise|expand|compare|justify|prove|identify|list|both|hence|respectively|coordinates|interval|range|domain|which)\b|nearest (?:ten|hundred|thousand|\d)|(?:^|\s)\([a-z]\)', re.I)
MULTI_Q = re.compile(r'\band (?:the|its|find|calculate|determine|state|then|also)\b|\bhow many\b.*\bhow many\b', re.I)
EXACT_COUNT = re.compile(r'\bhow many\b|\bnumber of\b|\bcount\b', re.I)
SF = re.compile(r'(\d+|one|two|three|four|five) (?:significant figures?|sig\.? ?figs?\.?|s\.f\.?)', re.I)
DP = re.compile(r'(\d+|one|two|three|four|five) decimal places?', re.I)
WORDN = {'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5}
cnt = lambda s: int(s) if s.isdigit() else WORDN[s.lower()]


def final_number(ans):
    """Return (clause, reason): normalised text of the single final value, or (None, reason)."""
    s = norm(ans)
    s = re.sub(r'\s*\.$', '', s)
    # trailing numeric working in brackets, e.g. "1350 (1000 + 5 x 70)"
    s = re.sub(r'\s*\((?![^()]*\b[A-Za-z]{4,})[^()]*\)$', '', s)
    if re.search(r';|\band\b|\bor\b|\bto\b|\bboth\b|[<>≤≥±]|\.\s', s):
        return None, 'multiple_values_or_sentences'
    if re.search(r',(?!\s*(?:so|hence|therefore|giving|thus|which gives)\b)', s):
        return None, 'multiple_values_or_sentences'
    s = re.split(r'\b(?:so|hence|therefore|giving|thus|gives|which gives)\b', s)[-1]
    s = re.split(r'[=≈]', s)[-1].strip(' ,')
    h = HEDGE.match(s)
    return (s, None) if not h else (s[h.end():] + '\x00', None)  # \x00 marks a hedge


def extract(prompt, answer):
    """Return (item_dict, None) or (None, reason)."""
    q = norm(prompt)
    if not ASK.search(q):
        return None, 'question_not_single_value'
    if BAD_Q.search(q) or MULTI_Q.search(q) or len(ASK.findall(q)) > 1:
        return None, 'question_multi_or_symbolic'
    s, why = final_number(answer)
    if why:
        return None, why
    hedged = s.endswith('\x00')
    s = s.rstrip('\x00')
    m = FINAL.match(s)
    if not m:
        return None, 'not_a_single_number'
    unit = m.group('unit')
    if unit and (any(w in STOP for w in re.split(r'[ /]', unit)) or re.search(r'[A-Za-z]{3,}.*[A-Za-z]{3,}.*[A-Za-z]{3,}', unit)
                 or (re.search(r'[ /]', unit) and re.search(r'[A-Za-z]{5,}', unit))):  # e.g. "m/s upward"; words only as a lone unit
        return None, 'not_a_single_number'
    sign = -1 if m.group('sign') == '-' else 1
    if m.group('sci'):
        mant, ex = re.split(r' ?× ?10\^', m.group('sci'))
        v = sign * float(mant) * 10 ** int(ex)
        dp = len(mant.split('.')[1]) if '.' in mant else 0
        tol = 0.5 * 10 ** (int(ex) - dp)
        digits = mant.replace('.', '').lstrip('0')
    elif m.group('frac'):
        a, b = map(int, m.group('frac').split('/'))
        if b == 0 or hedged:
            return None, 'not_a_single_number'
        v = sign * a / b
        k = Fraction(a, b).denominator
        while k % 2 == 0:
            k //= 2
        while k % 5 == 0:
            k //= 5
        tol = 1e-9 if k == 1 else 5e-4
        digits, dp = None, None
    else:
        t = m.group('dec')
        v = sign * float(t)
        dp = len(t.split('.')[1]) if '.' in t else 0
        digits = t.replace('.', '').lstrip('0')
        if dp == 0 and hedged:
            return None, 'hedged_integer'
        tol = 0.5 * 10 ** -dp
        if dp == 0 and EXACT_COUNT.search(q):
            tol = 0
    sf = SF.search(q)
    if sf:
        n = cnt(sf.group(1))
        trailing0 = not m.group('sci') and dp == 0 and digits.endswith('0') and len(digits) > 1
        if digits is None or v == 0 or len(digits) != n or trailing0:
            return None, 'sig_fig_mismatch'
        tol = 0.5 * 10 ** (math.floor(math.log10(abs(v))) - n + 1)
    dpq = DP.search(q)
    if dpq and (dp is None or dp != cnt(dpq.group(1))):
        return None, 'dp_mismatch'
    if m.group('pct'):
        unit = '%'
    elif m.group('cur'):
        unit = m.group('cur')
    if unit in ('%', '$', '£', '€'):
        u, variants = unit, [unit] + (['percent'] if unit == '%' else [])
    else:
        u, variants = unit_variants(unit)
    item = {'v': float('%.12g' % v), 'tol': float('%.10g' % tol)}
    if u:
        item.update(unit=u, units=variants)
    return item, None


EXPR_SUBJECTS = {'methods', 'vce-methods12', 'vce-spec12'}
EXPR_ASK = re.compile(r'^(?:Differentiate\b|Find (?:an antiderivative of|∫)|For [^.]*?, find ∫|Given f′\(x\) = [^.]*?, find f\(x\)'
                      r'|Find the equation of the (?:tangent|normal|straight line|line)\b|Find the rule for f⁻¹|Find f⁻¹\(x\))')
EXPR_BAD_Q = re.compile(r',\s*and\b|\band (?:find|state|hence|its|the x|fully|show|give|evaluate|determine)\b|hence|state|factoris|form\b|first principles|show|explain|\(a\)|simplif|exact|\\\(|values?\b|at x = .*find dy/dx|evaluate', re.I)
EXPR_LHS = r'(?:dy/dx|d/dx\s*\([^)]*\)|f′\(x\)|f\(x\)|g\(x\)|y|f⁻¹\(x\)|∫[^=]*?d[x])'
EXPR_CHARS = re.compile(r'^(?:[0-9x+\-−×·/^()\[\]√π ²³⁴⁵⁶⁷⁸⁹⁰¹⁻.½e]|sin|cos|tan|log_\{e\}|log_e|ln)+$')


def extract_expr(prompt, answer):
    """Return ({'expr': ..., 'anti'?: True}, None) or (None, reason)."""
    q = prompt.strip()
    if not EXPR_ASK.search(q):
        return None, 'question_not_single_expression'
    if EXPR_BAD_Q.search(q) or (q.count('∫') > 1):
        return None, 'question_multi_or_form'
    if re.search(r'∫\S*[₀-₉ᵃ-ᶻ^]', q) or re.search(r'∫_', q):
        return None, 'definite_integral'
    a = re.sub(r'\s*\[\d\]|\s*\(\d marks?\)', '', answer).strip().rstrip('.').strip()
    a = re.sub(r'\s*\(any constant may be added\)$', ' + c', a)
    if '\\' in a:
        return None, 'latex'
    last = re.split(r';|\. |, so |\bso\b|\bgiving\b|\bhence\b|\bis\b|\bget\b', a)[-1].strip()
    last = re.sub(r'^Tangent:\s*', '', last)
    pieces = [x.strip() for x in last.split('=')]
    if len(pieces) > 1 and not re.fullmatch(EXPR_LHS, pieces[0]) and not re.fullmatch(EXPR_LHS, pieces[-2]):
        return None, 'answer_not_single_expression'
    e = pieces[-1]
    anti = bool(re.search(r'antiderivative|∫', q))
    if anti:
        if not re.search(r'\+\s*c$', e):
            return None, 'answer_not_single_expression'
        e = re.sub(r'\s*\+\s*c$', '', e)
    if not e or not EXPR_CHARS.match(e) or 'x' not in e and not anti:
        return None, 'answer_not_single_expression'
    if e.count('(') != e.count(')'):
        return None, 'answer_not_single_expression'
    item = {'expr': e}
    if anti:
        item['anti'] = True
    return item, None


# ---- worked answers, exact values and more expressions (the second pass) ----
# Only the last statement of a worked answer is read, and only when the question asks for one thing.
VERB = r'(?:calculate|find|determine|evaluate|solve|state|write down|work out|compute|estimate|predict|how (?:many|much|far|long|fast|high|tall|deep)|what (?:is|was|will|mass|volume|percentage|fraction|proportion|number|angle|speed|force|size|value))'
ASK2 = re.compile(r'\b' + VERB + r'\b', re.I)
REASON_Q = re.compile(r'\b(?:explain|describe|sketch|show (?:that|how|why)|prove|justify|verify|compare|identify|list|name|discuss|interpret|comment|draw|plot|define|why|whether|suggest|outline|give (?:a|one|two|the)|complete the|label|construct|set up|simplify|factoris\w*|expand|express|convert|rationalise|first principles|induction|equations? for the|which|does|is it|are they|balanced|formula|confirm|check|system|summary|formulas|both|smallest and|conditions|quadratic equation|charge on|recurrence relation and)\b|\([a-d]\)|\([iv]+\)', re.I)
# "and" after the verb usually means two answers; these are the uses that don't.
ONE_AND = re.compile(r'\bbetween\b|\bbounded\b|\benclosed\b|\bregion\b|\bfrom\b[^,.]* and\b|\band (?:the|its) (?:x-axis|y-axis|line|lines|curve|horizontal|vertical|ground|plane)\b|\bgiven\b|\bif\b|\bwhen\b|\bwith\b|\bvertices\b|\bin (?:hours|minutes) and\b|\bthrough\b|\busing\b|\bassuming\b', re.I)
MANY_Q = re.compile(r'\b(?:values of|coordinates|solutions|roots|equations|dimensions|times|angles|points|intercepts|interval|range|domain|lengths|currents|all|each|both|respectively|integers|ratio|vectors?|matrix|general solution|complex|period and|steps|bearing|amplitude and|answers)\b', re.I)
AND_Q = re.compile(r'\band (?:find|state|hence|its|his|her|calculate|determine|then|also|write|give|how|what|use|solve|evaluate|the (?!x-axis|y-axis|line|curve|horizontal|vertical|ground|plane|axis|axes))|\b(?:find|determine|calculate|state|of) (?:the values? of )?\(?\\?\(?[A-Za-z][₀-₉]*(?:\([A-Za-z0-9<>≤≥ =]+\))?,? and ', re.I)
STEP = re.compile(r'\[\d\]|\(\d marks?\)')
LINK = re.compile(r'\b(?:so|hence|therefore|giving|thus|gives|which gives|is|are|was|means|get|equals|takes|about)\b:?')


def plain(t):
    """LaTeX to the plain text the page's parser reads: \\frac{1}{2} -> 1/2, \\sqrt{3} -> √3, e^{2x} -> e^(2x)."""
    t = re.sub(r'\\[()\[\]]', '', t)
    t = re.sub(r'\\(?:left|right|displaystyle)\b', '', t)
    t = re.sub(r'\\(?:text|textrm|mathrm)\{([^{}]*)\}', r'\1', t)
    t = re.sub(r'\^\\circ|\^\{\\circ\}', '°', t)
    wrap = lambda s: s.strip() if re.fullmatch(r'\s*(?:\d+(?:\.\d+)?|[A-Za-zπ]|√\d+)\s*', s) else '(' + s.strip() + ')'
    for _ in range(6):
        n = re.sub(r'\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}', lambda m: wrap(m[1]) + '/' + wrap(m[2]), t)
        n = re.sub(r'\\[dt]?frac(\d)(\d)', r'\1/\2', n)
        n = re.sub(r'\\sqrt\{([^{}]*)\}', lambda m: '√' + wrap(m[1]), n)
        n = re.sub(r'\^\{([^{}]*)\}', lambda m: '^' + (m[1] if re.fullmatch(r'-?\d+|[a-z]', m[1]) else '(' + m[1] + ')'), n)
        n = re.sub(r'log_\{e\}|\\log_e|\\log_\{e\}|\\ln\b', 'log_e', n)
        if n == t:
            break
        t = n
    t = re.sub(r'\\(sin|cos|tan|pi|theta|times|cdot|approx)\b', lambda m: {'pi': 'π', 'theta': 'θ', 'times': '×', 'cdot': '×', 'approx': '≈'}.get(m[1], m[1]), t)
    return re.sub(r'\\[,;! ]', ' ', t)


def one_ask(q):
    """The question asks for exactly one thing and gives no marks for reasoning."""
    if REASON_Q.search(q) or AND_Q.search(q):
        return False
    if re.search(r'\bin \w+ and in \w+\b', q):  # the same answer in two units
        return False
    asks = [s for s in re.split(r'(?<=[.?;])\s+', q) if ASK2.search(s)]
    if len(asks) != 1:
        return False
    ask = asks[0][ASK2.search(asks[0]).start():]
    if len(ASK2.findall(ask)) != 1 or MANY_Q.search(ask):
        return False
    before = re.split(ONE_AND, ask)[0]  # the part that names what to find
    return not re.search(r'\band\b', before)


def two_roots(prompt, answer):
    """A "solve" question whose working finds two values and rejects neither."""
    if not re.search(r'\bsolve\b', prompt, re.I) or re.search(r'[Rr]eject|valid|positive|satisf|undefined|not a solution|impossible|> 0', answer):
        return False
    return len(set(re.findall(r'\bx = (-?[\dπ][^\s,;\[.]*)', re.sub('−', '-', answer)))) > 1


def last_value(ans):
    """Return the text of the final value of a worked answer, or None."""
    if re.search(r'\([a-e]\) |\([iv]+\) ', ans):
        return None
    s = STEP.sub(' ¶ ', ans)
    s = re.sub(r'(?<=\d),(?=\d{3}(?!\d))|(?<=\d) (?=\d{3}(?!\d))', '', s)
    parts = [p.strip(' .') for p in re.split(r'¶|;|\.(?=\s|$)|(?<=\?)\s', s)]
    parts = [p for p in parts if re.search(r'\w', p)]
    if not parts:
        return None
    s = re.sub(r'\s*\([^()]*(?:nearest|decimal|significant|to \d|d\.p|s\.f|exact|or|since|as|≈|=|\d) ?[^()]*\)$', '', parts[-1]) if re.search(r'\s\([^()]*[a-z=≈][^()]*\)$', parts[-1]) else parts[-1]
    if re.search(r'\bor\b|\band\b|±|\bnot\b|[<>≤≥≠∈≡]|\b(?:at|when) [a-z] =', s.split(', so ')[-1]):
        return None
    s = re.split(r'[=≈]', s)[-1]
    bits = LINK.split(s)
    s = next((b for b in reversed(bits) if re.search(r'[\dπ]', b)), '').strip(' ,:')
    s = re.sub(r'^(?:a|an|the|only|exactly|approximately|x)\s+(?=[\d$√-])', '', s)
    s = re.sub(r'\s+(?:needed|required|in total|altogether|correct to .*|to the nearest .*)$', '', s)
    return s if ',' not in s else None


# Read by hand and left out: the rules can't see that these ask for more than one thing, or for a rough value.
SKIP = {'methods12a2-sol-29': 'two solutions', 'methods-8-1-23': 'two conditions', 'vce-spec12-gt-43': 'two numbers',
        'chem34a2-far-7': 'a charge, usually written 2+', 'general-challenge-4': 'about how many years', 'general-4-1-22': 'a rule as well as a value'}
MATHS = {'methods', 'general', 'specialist', 'vce-methods12', 'vce-spec12', 'vce-foundation34'}
WORKED = MATHS | {'chem', 'physics', 'vce-chem12', 'vce-physics12'}
CONST = re.compile(r'^(?=.*[\d])(?:\d+(?:\.\d+)?|[+\-×/()√π² ]|\be\b|e(?=\^)|\^|log_e)+$')
AREA = {'square units': ['square units', 'units²', 'units^2', 'sq units'], 'cubic units': ['cubic units', 'units³', 'units^3'], 'units': ['units']}


def extract_const(prompt, answer):
    """An exact value: a fraction, surd, multiple of π or logarithm -> {'expr', 'vars': []} plus 'exact' or 'tol'."""
    q = plain(prompt)
    if not one_ask(q) or re.search(r'in the form|general solution|equation of', q) or two_roots(q, answer):
        return None
    s = last_value(re.sub('−', '-', plain(answer)))
    if not s:
        return None
    m = re.match(r'^(.*?[\dπ)²])\s*((?:cubic |square )?(?:units?|°|(?:cm|km|mm|m)(?:[²³]|\b)[A-Za-z⁻¹²³/ ]*|seconds|minutes|hours|metres|radians|N|J|s))$', s)
    unit = m.group(2) if m and not re.search(r'(?:cm|m)$', m.group(1)) else None
    e = (m.group(1) if m else s).strip()
    if not CONST.match(e) or e.count('(') != e.count(')'):
        return None
    exact = bool(re.search(r'\bexact', q, re.I))
    if not exact and not re.search(r'[√π]|log|e', e):
        return None  # a plain number: the number marker handles it
    if re.search(r'\d\.\d', e) or ' ×' in e and '^' in e:
        return None
    try:
        v = const_value(e)
    except Exception:
        return None
    item = {'expr': e, 'vars': []}
    if exact:
        item['exact'] = True
    else:
        item['tol'] = float('%.6g' % (0.5 * 10 ** (math.floor(math.log10(abs(v))) - 2))) if v else 0.005
    if unit:
        u = 'units' if unit == 'unit' else unit
        item.update(unit=u, units=AREA.get(u) or unit_variants(norm(u))[1])
    return item


def const_value(e):
    """Value of a constant such as (2√3 + π)/4 or 2log_e(3)."""
    s = e.replace('²', '^2').replace('×', '*').replace('^', '**').replace('log_e', ' L').replace('π', ' P ')
    s = re.sub(r'\be\b|e(?=\*\*)', ' E ', s)
    s = re.sub(r'√\s*(\d+(?:\.\d+)?)', r' R(\1)', s)
    s = re.sub(r'√\s*\(', ' R(', s)
    s = re.sub(r'L\s*(\d+)', r'L(\1)', s)
    s = re.sub(r'(?<=[\d)PE])\s*(?=[(LRPE])', '*', s)
    s = re.sub(r'(?<=[PE)])\s+(?=\d)', '*', s)
    return float(eval(s, {'__builtins__': {}}, {'R': math.sqrt, 'L': math.log, 'P': math.pi, 'E': math.e}))


def extract_worked(prompt, answer, maths=True):
    """The final number of a worked answer, passed through extract() so the tolerance rules stay the same."""
    q = norm(plain(prompt))
    if two_roots(q, answer) or not one_ask(q) or re.search(r'equation of|\bexact|nearest (?:ten|hundred|thousand|\d)|in the form', q, re.I):
        return None
    s = last_value(re.sub('−', '-', plain(answer)))
    if not s:
        return None
    more = ' '.join(m.group(0) for m in [SF.search(q), DP.search(q)] if m)
    ask = 'Find the number of these' if EXACT_COUNT.search(q) else 'Find it'
    near = re.search(r'≈|\babout\b|approx|closest', answer)
    item, _ = extract('%s %s.' % (ask, more), ('≈ ' if near and re.fullmatch(r'-?\d+(?: ?[^\d]*)?', s) and not re.search(r'nearest', q) else '') + s)
    if not item and near and re.search(r'nearest', q):
        item, _ = extract('%s %s.' % (ask, more), s)
    if not item or item.get('unit') in ('i', 'j', 'k', 'a', 'x', 't'):  # a vector, or a multiple of a letter
        return None
    v, tol = item['v'], item['tol']
    if maths:
        if v == int(v) and tol == 0.5 and not near and not re.search(r'nearest|estimate', q):
            item['tol'] = 1e-9  # an exact whole number, so 3.6 must not pass for 4
        elif tol > 1e-9 and v != int(v):
            item['tol'] = float('%.10g' % min(tol, 0.01 * abs(v)))  # 0.5 must not accept 0.46
    elif not more and item.get('unit') != '$' and v != int(v) and 2 * tol <= 0.01 * abs(v):
        item['tol'] = float('%.10g' % (2 * tol))  # rounding part-way through can move the last digit by one
    return item


EXPR2_ASK = re.compile(r'\b(?:differentiate|derivative of|find (?:f′|g′|h′|dy/dx|f\(x\)|y in terms of|v in terms of|x in terms of|v\(t\)|x\(t\)|the velocity at time)|antiderivative|indefinite integral|find ∫|equation of (?:the|its|this) (?:tangent|normal|line|straight line|perpendicular|parabola|image|graph|curve)|the rule (?:for|of)|in terms of [a-z]\b|an expression for|solve (?:the differential equation|dy/dx))', re.I)
EXPR2_LHS = re.compile(r'^(?:(?:an? )?[a-z ]*?)?(?:dy/dx|d[a-zA-Z]/d[a-z]|[a-zA-Z][′\']{0,2}(?:⁻¹|^-1)?(?:_\w)?(?:\([a-z]\))?|∫.*d[a-z]|d/d[a-z].*|[a-zA-Z][₀-₉])$')


def extract_expr2(prompt, answer):
    """One expression in one variable at the end of a worked answer."""
    q = plain(prompt)
    if not EXPR2_ASK.search(q) or re.search(r'\bform\b|exact values?|\bat x = |\bvalue of\b|vector|implicit|for [a-z] and [a-z]|state the domain', q, re.I):
        return None
    if REASON_Q.search(re.sub(r'\bname\b', '', q)) or AND_Q.search(q) or q.count('∫') > 1 or re.search(r'∫\S*[₀-₉ᵃ-ᶻ^_]', q):
        return None
    a = plain(answer).replace('log_{e}', 'log_e')
    if re.search(r'\([a-e]\) |\([iv]+\) ', a):
        return None
    parts = [p.strip(' .') for p in re.split(r'¶|;|\.(?=\s|$)', STEP.sub(' ¶ ', a))]
    parts = [p for p in parts if re.search(r'\w', p)]
    if not parts:
        return None
    s = re.sub(r'^.*(?:\bso|\bgiving|\bgives|\bhence|\bis|\bthus|\btherefore|\bget),?:? ', '', parts[-1])
    s = re.sub(r',? where c is .*$| \(any constant.*\)$|,? for [a-z] [><≥≤≠] .*$', '', s).strip(' ,')
    ps = [p.strip() for p in s.split('=')]
    if len(ps) > 1 and not (EXPR2_LHS.match(ps[0]) or EXPR2_LHS.match(ps[-2])):
        return None
    if re.fullmatch(r'x|t', ps[0]) and re.search('equation of', q):
        return None
    e = ps[-1].replace('−', '-')
    anti = bool(re.search(r'antiderivative|∫|integral', q)) and bool(re.search(r'\+ ?c$', e))
    e = re.sub(r'\s*\+ ?c$', '', e) if anti else e
    bare = re.sub(r'log_e|ln|sin|cos|tan|sec|cosec|π', '', e)
    vs = sorted(set(re.findall(r'[a-zA-Zθ]', bare)) - {'e'})
    if len(vs) != 1 or not re.fullmatch('[a-z]', vs[0]) or e.count('(') != e.count(')') or re.search(r'[^0-9a-zπ+\-×/^()\[\]√ ²³⁴⁵⁶⁷⁸⁹⁰¹⁻.½_]', e):
        return None
    e = re.sub(r'(sin|cos|tan)(?:⁻¹|\^-1|\^\(-1\))', r'arc\1', e)
    item = {'expr': e}
    if vs != ['x']:
        item['vars'] = vs
    if anti:
        item['anti'] = True
    return item


def second_pass(subj, key, prompt, answer):
    if subj not in WORKED or key in SKIP:
        return None
    return extract_expr2(prompt, answer) or extract_const(prompt, answer) or extract_worked(prompt, answer, subj in MATHS)


def load():
    import helix_data
    return helix_data.read_data()


def candidates(d):
    """Yield (subject, key, prompt, answer)."""
    ids = sorted((s[0] for s in d['S']), key=len, reverse=True)
    owner = {st[0]: s[0] for s in d['S'] for ch in s[4] for st in ch[2]}

    def multi(subj, row):
        n = 0
        for p in row['pieces']:
            if p.get('kind') == 'part':
                yield subj, '%s#%d' % (row['id'], n), p['question'], p.get('answer') or ''
                n += 1

    for slug, rows in d['Q'].items():
        subj = owner.get(slug) or next((i for i in ids if slug.startswith(i)), '?')
        for r in rows:
            if isinstance(r, dict):
                yield from multi(subj, r)
            elif r[1] == 1:
                yield subj, r[0], r[2], r[3]
    for subj, rows in d['X'].items():
        for r in rows:
            yield from multi(subj, r)


def main():
    d = load()
    out, why, info, meta = {}, defaultdict(Counter), defaultdict(Counter), {}
    for subj, key, prompt, ans in candidates(d):
        info[subj]['candidates'] += 1
        item, reason = extract(prompt, ans)
        if not item and subj in EXPR_SUBJECTS and '#' not in key:
            item, r2 = extract_expr(prompt, ans)
            reason = reason if not item and r2 == 'question_not_single_expression' else r2
        if item and subj in MATHS and item.get('tol') == 0.5 and item['v'] == int(item['v']) and not re.search(r'≈|\babout\b|approx|nearest|estimate|correct to', prompt + ans, re.I):
            item['tol'] = 1e-9  # an exact whole number, so 3.6 must not pass for 4 (as in extract_worked)
        item = item or second_pass(subj, key, prompt, ans)
        if item:
            out[key] = item
            meta[key] = (prompt, ans)
            info[subj]['included'] += 1
        else:
            why[subj][reason] += 1
    os.makedirs(os.path.join(ROOT, 'content'), exist_ok=True)
    with open(os.path.join(ROOT, 'content', 'answers.json'), 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=1, sort_keys=True)
    for subj in sorted(info):
        print('%-14s candidates=%-5d included=%-4d excluded: %s' % (subj, info[subj]['candidates'], info[subj]['included'], dict(why[subj])))
    print('TOTAL included', len(out), 'of', sum(i['candidates'] for i in info.values()))
    random.seed(20240607)
    keys = sorted(out)
    lines = ['# answers.json review sample (%d of %d)\n' % (min(40, len(keys)), len(keys))]
    for k in random.sample(keys, min(40, len(keys))):
        lines += ['## %s' % k, '- Question: %s' % meta[k][0], '- Model answer: %s' % meta[k][1],
                  '- Extracted: `%s`\n' % json.dumps(out[k], ensure_ascii=False)]
    with open(os.path.join(ROOT, 'content', 'answers.review.md'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines))


def selftest():
    def ok(p, a, **kw):
        it, r = extract(p, a)
        assert it, (p, a, r)
        for k, v in kw.items():
            assert (abs(it[k] - v) < 1e-12) if isinstance(v, float) else it[k] == v, (a, it)
        return it

    def no(p, a):
        it, r = extract(p, a)
        assert not it, (p, a, it)

    it = ok('Calculate the acceleration.', 'a = 5.0 / 2.0 = 2.5 m s^{-2}.', v=2.5, tol=0.05, unit='m s^-2')
    assert 'm/s^2' in it['units'] and 'm s⁻²' in it['units'], it
    ok('Calculate the speed.', 'About 6.5 × 10³ m/s', v=6500.0, tol=50.0)
    ok('Find the value.', '\\(3.2 \\times 10^{-4}\\) mol', v=3.2e-4, tol=0.5e-5)
    ok('Find the probability.', '\\(\\dfrac{3}{8}\\)', v=0.375, tol=1e-9)
    ok('Find the probability.', '1/3', tol=5e-4)
    ok('Calculate the percentage yield.', 'Yield = 28.0 ÷ 30.0 × 100 = 93.3%', v=93.3, unit='%')
    ok('Find the remainder when P(x) is divided by x + 2.', '-55', v=-55.0, tol=0.5)
    ok('Find the temperature change.', '\\(-4.5\\) °C', v=-4.5)
    ok('How many runners finish?', '125 runners', tol=0)
    ok('Calculate the mass to 3 significant figures.', '12.3 g', tol=0.05)
    ok('Find the cost.', '$1,235.50', v=1235.5)
    ok('Find y.', '1350 (1000 + 5 × 70).', v=1350.0)
    no('Solve for x.', 'x = 2')
    no('Find x.', 'x = 2 or x = -3')
    no('Find x and y.', 'x = 5 and y = -4')
    no('Find x.', 'x = 3, y = 5')
    no('Find the exact value.', '\\(\\frac{\\pi}{3}\\)')
    no('Find the angle.', '\\(\\frac{\\pi}{3} + k\\pi\\)')
    no('Find the length.', '\\(3\\sqrt{2}\\)')
    no('Find x.', 'x = 2x + 1')
    no('Find the range of k.', '-2 < k < 2')
    no('Find the stationary point.', '(1, 2)')
    no('Find the mean and the standard deviation.', '12')
    no('Calculate the speed.', 'About 125')
    no('Explain why the sky is blue.', 'Scattering')
    no('Show that the area is 12.', '12')
    no('Find the value to 3 significant figures.', '12.34')
    no('Find x.', 'Mean = 12; standard deviation ≈ 3.81')
    def two(p, a, want, subj='methods'):
        got = second_pass(subj, 'test', p, a)
        assert (got is None) if want is None else (got and all(got.get(k) == v for k, v in want.items())), (p, a, got)

    two('Calculate the mass of copper deposited. (3 marks)', 'n(Cu) = 0.00500 mol [1]; m = 0.00500 × 63.5 = 0.318 g [1].', {'v': 0.318, 'tol': 0.001, 'unit': 'g'}, 'chem')
    two('Find the value of k. (2 marks)', '10 − k = 9 [1], so k = 1 [1].', {'v': 1.0, 'tol': 1e-9})
    two('Solve log₂(x) + log₂(x − 2) = 3.', 'x = 4 or x = −2. Reject x = −2, so x = 4.', {'v': 4.0})
    two('Solve 4^x − 5 × 2^x + 4 = 0.', '2^x = 1 gives x = 0 [1]; 2^x = 4 gives x = 2 [1].', None)
    two('Find the exact length of BC.', 'BC = √171 = 3√19 cm [1].', {'expr': '3√19', 'exact': True, 'unit': 'cm'})
    two('Find the exact value of k.', '\\(k = \\dfrac{\\log_e 2}{3}\\)', {'expr': '(log_e 2)/3', 'vars': [], 'exact': True})
    two('Find the exact value of cos(2θ).', '7/9', {'expr': '7/9', 'exact': True})
    two('Evaluate ∫₀¹ 1/√(2 − x²) dx.', 'π/4', {'expr': 'π/4', 'tol': 0.0005})
    two('Find ∫ 1/(x² + 4) dx.', '½tan⁻¹(x/2) + c', {'expr': '½arctan(x/2)', 'anti': True})
    two('Find f(x) given that f′(x) = 2x and f(1) = 4. (2 marks)', 'f(x) = x² + c [1]; c = 3, so f(x) = x² + 3 [1].', {'expr': 'x² + 3'})
    two('Find sin θ and tan θ.', 'sin θ = 3/5; tan θ = 3/4', None)
    two('Find the mean and standard deviation of X.', 'Mean 12; sd = 3.8', None)
    two('Show that k = 2.', 'k = 2', None)
    two('Explain why the value is 3.', 'It is 3', None)
    two('Find the maximum volume.', '128 cm³, when x = 2', None)
    two('(a) Find a. (b) Find b.', '(a) a = 1; (b) b = 2', None)
    print('selftest OK')


if __name__ == '__main__':
    selftest() if '--selftest' in sys.argv else main()
