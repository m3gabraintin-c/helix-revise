# Verification of worked examples (vce-methods12.json)

Every numerical result in the worked examples was recomputed (arithmetic, roots, function values and trigonometry checked numerically; algebraic claims checked by expanding/substituting).

- vce-methods12-linear-functions-and-coordinate-geometry: gradient (7 − (−1))/(5 − 2) = 8/3; equation y = 8x/3 − 19/3 passes through (2, −1) and (5, 7); perpendicular gradient −3/8.
- vce-methods12-functions-relations-domain-and-range: 2x − 6 ≥ 0 gives x ≥ 3; sqrt(22 − 6) = 4; range from sqrt ≥ 0.
- vce-methods12-quadratic-functions: (x − 2)² − 3 expands to x² − 4x + 1; roots 2 ± √3 ≈ 0.27 and 3.73; y-intercept 1; turning point (2, −3).
- vce-methods12-cubic-and-quartic-graphs: x⁴ = 16 has real solutions x = ±2 only; y(0) = −16; minimum (0, −16).
- vce-methods12-factor-and-remainder-theorems: P(2) = 8 + 8 − 10 − 6 = 0; remainder P(3) = 27 + 18 − 15 − 6 = 24; (x − 2)(x + 1)(x + 3) expands to x³ + 2x² − 5x − 6.
- vce-methods12-solving-polynomial-equations: grouping gives (2x − 1)(x − 2)(x + 2); each of x = 1/2, 2, −2 gives 0 in 2x³ − x² − 8x + 4.
- vce-methods12-power-functions-and-hyperbolas: asymptotes x = 1 and y = 3; y(0) = 1; y(1/3) = 2/(−2/3) + 3 = 0.
- vce-methods12-transformations-of-graphs: y = −2(x − 3)² + 4 has maximum 4 at x = 3 and opens downwards.
- vce-methods12-inverse-functions: f(7) = 16 and f⁻¹(16) = 4 + 3 = 7; domain [0, ∞), range [3, ∞).
- vce-methods12-index-laws: (2x³)²x⁻¹/(4x⁴) simplifies to x; checked at x = 2: (2·8)²·2⁻¹/(4·16) = 256·0.5/64 = 2, and at x = 3 the same expression gives 3; 3^(2·2 − 1) = 27 at x = 2.
- vce-methods12-exponential-graphs: 2·3⁻¹ − 4 = −10/3; 2·3^(3 − 1) − 4 = 14; asymptote y = −4; increasing.
- vce-methods12-logarithms-and-log-laws: log₂8 + log₂6 − log₂3 = 3 + log₂2 = 4; log₃(x − 1) = 2 gives x = 3² + 1 = 10.
- vce-methods12-exponential-equations-and-modelling: N(6) = 500·2² = 2000; 500·2^(t/3) = 8000 gives t/3 = 4, t = 12 and N(12) = 8000.
- vce-methods12-unit-circle-and-exact-values: sin(5π/6) = 0.5, cos(4π/3) = −0.5, tan(7π/4) = −1.
- vce-methods12-graphs-of-sine-and-cosine: amplitude 3, period π, centre y = 1, range [−2, 4]; y(7π/12) = 4.
- vce-methods12-the-tangent-function: period π/3; asymptotes x = π/6 + nπ/3; y(π/12) = 2·tan(π/4) + 1 = 3.
- vce-methods12-solving-trigonometric-equations: 2 sin(2x) = 1 checked at x = π/12, 5π/12, 13π/12, 17π/12; four solutions in [0, 2π).
- vce-methods12-probability-rules-and-venn-diagrams: total 24 + 18 − 10 = 32; P(F) = 24/32 = 3/4, P(F ∩ J) = 10/32 = 5/16, union = 32/32 = 1, French only 14/32 = 7/16.
- vce-methods12-conditional-probability-and-independence: 12/30 = 2/5, 12/45 = 4/15; 0.45 × 0.30 = 0.135 ≠ 0.12 so dependent.
- vce-methods12-permutations-and-combinations: C(10,4) = 210; C(6,2)·C(4,2) = 15·6 = 90; 210 − C(6,4) = 210 − 15 = 195; case sum 80 + 90 + 24 + 1 = 195.
- vce-methods12-rates-of-change: (15 − 3)/(3 − 1) = 6; difference quotients 6.1, 6.01 and 5.99; s'(2) = 2·2 + 2 = 6.
- vce-methods12-differentiation-from-first-principles: difference quotient simplifies to 2x + h − 3 → 2x − 3; f'(2) = 1.
- vce-methods12-derivatives-of-polynomials: derivative 12x³ − x^(−1/2) − 10x^(−3); at x = 1 this is 12 − 1 − 10 = 1.
- vce-methods12-tangents-and-stationary-points: y' = 3x(x − 2), stationary values y(0) = 1 and y(2) = −3; y'' = 6x − 6 gives signs −6 and 6; tangent at x = 3 is y = 9x − 26 (9·3 − 26 = 1).
- vce-methods12-applications-of-differentiation: A = 20x − 2x², A'(5) = 0, A(5) = 50, A'' = −4 < 0; y = 10 when x = 5.
- vce-methods12-antidifferentiation: f(1) = 4 gives c = 3; f(2) = 9; definite integral = 9 − 4 = 5 (direct check gives 6 − 1 = 5).
- vce-methods12-challenge: f(−1) = 4, f(1) = 0, f(−2) = 0, f(2) = 4; (x − 1)²(x + 2) expands to x³ − 3x + 2; solutions x = −2 and x = 1 in [−2, 2].

## Added 26 December 2026

Four more refreshers, written against the dot points and live questions of their subtopics. Checked with Python and SymPy: the common point and member of the family of lines, the bus probability (0.6), the distribution of red balls, and one step of Newton’s method (1.75). No teacher has read them.

18 more hints cover every written question worth 3 or more marks in the subtopics that got the newest refreshers. Each was written after reading the question and its model answer. It points to a way in and doesn't give the answer. No teacher has read them.
