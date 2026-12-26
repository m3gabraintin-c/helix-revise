# Verification of worked examples (vce-spec12.json)
SymPy and Python checks, exact unless stated. Proof examples (contrapositive and contradiction, vector geometry and proof) were checked by hand line by line.
- propositional-logic-and-truth-tables: all 4 rows of not(p and q) vs (not p) or (not q) compared.
- boolean-algebra-and-logic-circuits: x·y + x·¬y = x over all 4 inputs.
- direct-proof-and-counterexamples: (2m+1)(2n+1) - (2(2mn+m+n)+1) expands to 0.
- mathematical-induction: 3(2m+1) - 1 = 2(3m+1) symbolically; 3^n - 1 even for n = 1..29.
- number-systems-and-divisibility: 27/99 = 3/11.
- algorithms-and-pseudocode: loop run in Python, prints 30.
- sequences-and-series: a = 24, r = 1/2 gives t2 = 12, t5 = 3/2, S∞ = 48.
- counting-principles-and-permutations: 5! × 2 = 240.
- combinations-and-the-binomial-theorem: x^3 coefficient of expanded (2x-1)^5 is 80.
- pigeonhole-and-inclusion-exclusion: brute-force count of 1..100 divisible by 2 or 5 is 60.
- matrix-arithmetic-and-inverses: SymPy inverse matches.
- linear-transformations-of-the-plane: product of rotation and reflection matrices matches.
- sine-and-cosine-rules: sqrt(89 - 80cos60°) = 7.
- circular-functions-and-identities: sin(2(π - asin 3/5)) = -24/25.
- trigonometric-equations: both solutions satisfy the equation; solveset on [0, 2π] finds exactly 2.
- vector-operations: |3i - 4j| = 5.
- scalar-product-and-projections: (a·b / |b|²) b = b.
- complex-arithmetic: (3+i)/(1-2i) - (1/5 + 7i/5) simplifies to 0.
- argand-diagram-and-polar-form: (1+i)^6 expands to -8i.
- solving-equations-over-c: SymPy roots {1, 2i, -2i}.
- polynomials-and-partial-fractions: decomposition minus original simplifies to 0.
- inequalities-and-absolute-value: SymPy solves the inequality as (2, 5]; test values 0, 3 and 6 give -5, 4 and -1/2.
- reciprocal-and-rational-functions: 2 + 3/(x+1) equals the original.
- circles-ellipses-and-hyperbolas: expanded completed-square form matches the original.
- parametric-equations: cos²t + sin²t = 1 substitution checked by hand.
- polar-coordinates-and-curves: atan2(√3, -1) = 2π/3.
- simulation-and-random-sampling: no calculation.
- distribution-of-sample-means: Pr(Z > 1) = 0.1587 via erf.
- challenge: roots of k² - 4 are ±2.

Hints (content/hints/vce-spec12.json): 58 hints covering every part of the 14 multi-part questions (8 in subtopics, 6 exam-style). Each was written against the part's worked solution and names a method without giving a result. Longest is 29 words. All LaTeX in both files renders with KaTeX 0.19.1 in strict mode (680 expressions).

Inequalities and absolute value was added later: 1 refresher and 13 hints for its 4 multi-part questions, checked the same way. Longest hint is 28 words.

## Added 26 December 2026

Seven more refreshers, written against the dot points and live questions of their subtopics. Checked with Python and SymPy: the Boolean function on all eight inputs, the recurrence rule for six terms, the pyramid angle (67.4°), sin 75° + sin 15°, the boat’s speed (6.5 km/h) and the sum-to-product rule for cosines. The parabola and the sum of nine variables were worked through by hand. No teacher has read them.

32 more hints cover every written question worth 3 or more marks in the subtopics that got the newest refreshers. Each was written after reading the question and its model answer. It points to a way in and doesn't give the answer. No teacher has read them.
