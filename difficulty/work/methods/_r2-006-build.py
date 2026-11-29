import json, sys
ITEMS = [
 ("methods-5-1-7", 62, "high", ["methods-2021-mc-q4"], "Product-rule derivative then factorising x e^x(x+2); two stationary points, distractors plausible."),
 ("methods-5-1-8", 72, "medium", ["methods-2023-mc-q5"], "Second-derivative test recall with a single-step sign conclusion; common confusion with inflection."),
 ("methods-5-1-9", 65, "medium", ["methods-2023-e2-3d"], "Recognising a stationary point of inflection for x cubed; local min is a common wrong pick."),
 ("methods-5-1-10", 58, "medium", ["methods-2022-mc-q16"], "Differentiate a cubic, solve a quadratic and substitute back for the y-value; several steps."),
 ("methods-5-1-11", 50, "medium", ["methods-2023-mc-q18"], "Trig derivative set to zero with tan x = 1 on a domain; by-hand solving over a closed interval."),
 ("methods-5-1-12", 42, "medium", ["methods-2023-mc-q18"], "Maximum of sin plus cos needs amplitude or R-form reasoning; weak area in pack."),
 ("methods-5-1-13", 45, "medium", ["methods-2018-mc-q5"], "Parameter condition for two stationary points of a cubic; k less than 0 needs discriminant-style thinking."),
 ("methods-5-1-14", 50, "medium", ["methods-2024-mc-q13"], "Expand, differentiate and identify the local maximum; the minimum at x=2 is a tempting distractor."),
 ("methods-5-1-15", 48, "medium", ["methods-2022-mc-q3"], "Exponential derivative set to zero and solved with a logarithm, then a factor of one half to recognise."),
 ("methods-5-1-16", 55, "medium", ["methods-2019-mc-q6"], "Derivative of x plus 4 over x, solve for x positive, then find the y-value; moderate steps."),
 ("methods-5-1-17", 35, "medium", ["methods-2022-mc-q17"], "Double root of f prime means no sign change, a stationary inflection; conceptual and easy to misjudge."),
 ("methods-5-1-18", 42, "medium", ["methods-2022-mc-q17"], "Sign change of f prime at x=-3 gives a local minimum; requires reading the factored derivative carefully."),
 ("methods-5-1-c1", 38, "medium", ["methods-2017-mc-q7"], "Two distinct stationary points means a positive discriminant of f prime; parametric condition is often mishandled."),
 ("methods-5-1-19", 65, "high", ["methods-2023-e2-1b"], "Factor f prime, find both x-values, evaluate y and classify; the same skill is 80 percent in the pack."),
 ("methods-5-1-20", 55, "medium", ["methods-2022-mc-q16"], "Two simultaneous conditions from f prime and the point give a and b; standard but two equations."),
 ("methods-5-1-21", 62, "medium", ["methods-2023-e2-3g"], "Show f prime is always positive; short but needs a clear argument on the sign of 3x squared plus 3."),
 ("methods-5-1-22", 30, "medium", ["methods-2023-e2-3g"], "Counterexample to a stationary-point-equals-inflection claim is conceptual and weakly answered in the pack."),
 ("methods-5-1-23", 55, "medium", ["methods-2022-mc-q7"], "Chain-rule trig derivative solved on a bounded interval, then nature found; several steps."),
 ("methods-5-1-24", 65, "medium", ["methods-2022-mc-q3"], "Reciprocal derivative of ln x minus x gives x = 1 and a maximum; short standard calculation."),
 ("methods-5-1-25", 50, "medium", ["methods-2022-mc-q16"], "Solve for p from the minimum condition, then evaluate f at 2; two linked steps."),
 ("methods-5-2-1", 85, "medium", ["methods-2019-mc-q6"], "Two numbers with fixed sum maximise product at equal values; quick and often done without calculus."),
 ("methods-5-2-2", 85, "medium", ["methods-2019-mc-q6"], "Rectangle with fixed perimeter maximised at a square; one-line reasoning with an easy distractor set."),
 ("methods-5-2-3", 60, "medium", ["methods-2019-mc-q6"], "Fencing constraint with one side unfenced needs setup of area in one variable before maximising."),
 ("methods-5-2-4", 55, "high", ["methods-2019-mc-q6", "methods-2022-mc-q19"], "Open-box volume cubic maximised with a derivative; same skill in pack at 63 and 34 percent."),
 ("methods-5-2-5", 48, "high", ["methods-2019-mc-q6", "methods-2022-mc-q19"], "Same open-box setup, then substitute x=2 into the volume; an extra evaluation step lowers success."),
 ("methods-5-2-6", 68, "medium", ["methods-2019-mc-q6"], "Maximum of a downward quadratic profit model: complete the vertex and evaluate; routine."),
 ("methods-5-2-7", 72, "medium", ["methods-2019-mc-q6"], "Vertex x-coordinate of a quadratic profit model; single step with near-miss distractors."),
 ("methods-5-2-8", 55, "medium", ["methods-2019-mc-q6"], "Constraint substitution then maximise a product; requires setup from a linear constraint."),
 ("methods-5-2-9", 62, "high", ["methods-2021-mc-q4"], "Absolute maximum on a closed interval requires checking endpoints as well as the stationary point."),
 ("methods-5-2-10", 50, "medium", ["methods-2021-mc-q4"], "Absolute minimum on a closed interval; endpoint and stationary values must be compared and the -8 distractor is tempting."),
 ("methods-5-2-11", 40, "medium", ["methods-2019-mc-q6", "methods-2022-mc-q19"], "Surface area of a cylinder with a volume constraint needs substitution, then differentiation and a cube-root step."),
 ("methods-5-2-12", 30, "medium", ["methods-2022-mc-q9"], "Distance from a point to a parabola needs squared-distance setup then minimisation; multi-step and abstract."),
 ("methods-5-2-13", 72, "medium", ["methods-2019-mc-q6"], "Maximum height of a projectile from the vertex of a quadratic; routine but needs a quick derivative or completion."),
 ("methods-5-2-14", 52, "medium", ["methods-2019-mc-q6"], "Cost function with 1/v term minimised; derivative must be solved for a positive speed."),
 ("methods-5-2-15", 45, "high", ["methods-2017-mc-q15"], "Rectangle under a parabola from a symmetric base needs area setup and maximisation; same skill at 58 percent."),
 ("methods-5-2-16", 80, "medium", ["methods-2023-e2-3e"], "Recall that absolute extrema on closed intervals need stationary points and endpoints; conceptual recall."),
 ("methods-5-2-17", 50, "medium", ["methods-2019-mc-q6"], "Revenue quadratic maximised; the common error of ignoring the squared term leads to a wrong distractor."),
 ("methods-5-2-18", 58, "medium", ["methods-2019-mc-q6"], "Minimise a sum of squares with fixed sum; equal-values reasoning or derivative needed."),
 ("methods-5-2-19", 40, "medium", ["methods-2022-e2-2g"], "Fencing minimisation with a wall constraint; written setup of length in one variable then minimise."),
 ("methods-5-2-20", 30, "medium", ["methods-2022-mc-q19"], "Open-top square box minimising surface area needs setup in two variables and a cube-root solution."),
 ("methods-5-2-21", 50, "medium", ["methods-2021-mc-q4"], "Absolute max and min of a cubic on [0,3] needs stationary points and endpoint values; written working."),
 ("methods-5-2-22", 35, "medium", ["methods-2022-e2-2g", "methods-2022-e2-2e"], "Product-rule derivative of an exponential population model and evaluation to the nearest whole number; multi-step."),
 ("methods-5-2-23", 28, "medium", ["methods-2022-mc-q19"], "Area of a rectangle in a semicircle with a square-root expression to maximise; algebra-heavy."),
 ("methods-5-2-24", 32, "medium", ["methods-2022-e2-2g"], "Cubic depth model needs stationary points and endpoints checked over 0 to 8; both maxima must be reported."),
 ("methods-5-2-25", 40, "medium", ["methods-2023-e2-3g"], "Written explanation of why endpoints must be checked; conceptual and weakly answered in similar items."),
 ("methods-5-2-c1", 42, "medium", ["methods-2017-mc-q15"], "Same rectangle under a parabola as the MCQ version, but written and needs full working for the maximum area."),
 ("methods-5-3-1", 65, "medium", ["methods-2023-e2-3e"], "Strictly decreasing interval of a quadratic; closed-bracket convention is a common slip."),
 ("methods-5-3-2", 55, "medium", ["methods-2023-e2-3e"], "Increasing intervals of a cubic found from f prime; distractor with 2 root3 requires checking."),
 ("methods-5-3-3", 50, "medium", ["methods-2020-mc-q6"], "Sign of the derivative of a Gaussian-type exponential; requires a sign check on a chain rule derivative."),
 ("methods-5-3-4", 52, "medium", ["methods-2020-mc-q6"], "Increasing interval of a log minus linear function from its derivative sign; standard but two steps."),
 ("methods-5-3-5", 82, "medium", ["methods-2020-mc-q6"], "Recall that positive derivative on an interval means strictly increasing; standard definition."),
 ("methods-5-3-6", 58, "high", ["methods-2019-mc-q16"], "Identify the derivative graph from a cubic with two turning points; same skill and format in pack at 63 percent."),
 ("methods-5-3-7", 55, "medium", ["methods-2021-mc-q8"], "Relate the sign change of f prime at a local maximum to the x-axis crossing; conceptual link."),
 ("methods-5-3-8", 45, "medium", ["methods-2023-e2-3d"], "Derivative at a stationary inflection touches the axis without crossing; conceptual and easy to confuse."),
 ("methods-5-3-9", 62, "medium", ["methods-2022-mc-q7"], "Derivative of 1/x is negative everywhere with asymptotes; requires the sign and asymptote reading."),
 ("methods-5-3-10", 60, "medium", ["methods-2019-mc-q16"], "Derivative of a quadratic with a maximum turning point is a negatively sloped line; graph reasoning needed."),
 ("methods-5-3-11", 72, "medium", ["methods-2022-mc-q7"], "Zeros of cos x on a closed interval from the sine derivative; standard trig recall."),
 ("methods-5-3-12", 52, "medium", ["methods-2019-mc-q16"], "Derivative of square root is positive and decreasing; the distractor set is close and needs careful reading."),
 ("methods-5-3-13", 50, "medium", ["methods-2023-e2-3d"], "Recognise a stationary inflection in a cubic so f is increasing on R; the local minimum distractor misleads."),
 ("methods-5-3-14", 60, "medium", ["methods-2020-mc-q6"], "Derivative is a line through two points; reading the sign change gives a local minimum at x=2."),
]
assert len(ITEMS) == 60, len(ITEMS)
ev = json.load(open("/Users/TianYu/Documents/GitHub/jq website maxing/helix-revise/difficulty/evidence/methods.json"))
ok = {e["eid"] for e in ev["entries"] if e.get("verified") is True}
out = []
for qid, p, conf, eids, basis in ITEMS:
    for e in eids:
        assert e in ok, (qid, e)
    if conf == "low": assert not eids
    out.append({"id": qid, "p": p, "confidence": conf, "evidence": eids, "basis": basis})
with open("/Users/TianYu/Documents/GitHub/jq website maxing/helix-revise/difficulty/work/methods/r2-006.a.json", "w") as f:
    json.dump({"items": out}, f, indent=1, ensure_ascii=False)
print("written", len(out))
