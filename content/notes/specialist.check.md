# Verification of worked examples (specialist.json)
Python (math, cmath, fractions) checks run in a compute job; Simpson's rule with 200,000 strips for the definite integrals.
- specialist-1-1: (-4)^2 = 16 > 9 and -4 < 3, so the counterexample works; converse x > 3 => x^2 > 9 is true for all real x.
- specialist-1-2: form 2(2ab+a+b)+1 checked at a=3, b=4: 7 × 9 = 63 = 2 × 31 + 1.
- specialist-1-3: odd n = 3 gives n^2 = 9 = 2 × 4 + 1 (odd).
- specialist-1-4: n(n+1)/2 equals 1+...+n for n = 1 to 29 (exact integers).
- specialist-2-1: |−1 + √3 i| = 2; atan2 gives 2.0944 = 2π/3; 2cos(2π/3) = −1 and 2sin(2π/3) = 1.7321 = √3.
- specialist-2-2: the three cube roots all have |z|^3 = 1 and z^3 = 1 to 1e-12; real parts 1, −0.5, −0.5 and imaginary parts ±0.8660 = ±√3/2.
- specialist-2-3: P(1) = 0 and P(2i) = 0; 1 × 2i × (−2i) = 4 = a_0/a_n with sign (−1)^3; sum of roots 1 = −(−1)/1.
- specialist-2-4: |(3+i) − (1+i)| = 2 and |(1−i) − (1+i)| = 2.
- specialist-3-1: at x = 11, (x^2+1)/(x−1) = 12.2 = x+1+2/(x−1); y-intercept f(0) = −1; values near x = 1 go to ±∞.
- specialist-3-2: sec 0 = 1, sec π = −1, sec 2π = 1; cos is zero at π/2 and 3π/2.
- specialist-3-3: asin(sin(3π/4)) = 0.78540 = π/4.
- specialist-3-4: (√6+√2)/4 = 0.965926 = cos 15°.
- specialist-4-1: exact 15/8 = 1.875; Simpson's rule gives 1.875000.
- specialist-4-2: integrand at x = 2 is (3×2+5)/((2−1)(2+3)) = 11/5 = 2.2; derivative of 2ln(x−1)+ln(x+3) at x = 2 is 2/1 + 1/5 = 2.2.
- specialist-4-3: π/6 = 0.523599; Simpson's rule gives 0.523599.
- specialist-4-4: (2/3)(2√2 − 1) = 1.218951; Simpson's rule gives 1.218951.
- specialist-5-1: y = 2e^(x^2/2) at x = 1 is 3.29744; numerical derivative there is 3.29744 = x·y.
- specialist-5-2: 0.08 × 1000 × 0.5 = 40 and kM/4 = 0.08 × 2000 / 4 = 40.
- specialist-5-3: Euler steps give y1 = 1.20, y2 = 1.48; exact y(0.4) = 2e^0.4 − 1.4 = 1.58365.
- specialist-5-4: Q(20) = 20 − 10e^(−1) = 16.3212 kg; Q'(20) = 0.18394 = 1 − Q(20)/20.
- specialist-6-1: v = √(2×9+16) = √34 = 5.83095.
- specialist-6-2: a = 2×9.8/5 = 3.92 m/s²; T = 3 × 3.92 = 11.76 N; 2g − T = 7.84 = 2a.
- specialist-6-3: mg sin30 = 24.5 N; N = 42.435 N; friction 8.487 N; a = 3.2026 m/s² both ways.
- specialist-6-4: Δp = 0.2(−6 − 8) = −2.8 kg m/s; F = −2.8/0.02 = −140 N.
- specialist-7-1: a·b = 4; |a| = √14, |b| = √21; cos θ = 4/√294 = 0.23328, θ = 76.51°.
- specialist-7-2: a × b = (2, 5, −1), dot products with a and b are 0; triangle area √30/2 = 2.73861.
- specialist-7-3: t = 1 gives (3, 0, 1) and 3 + 0 + 1 = 4.
- specialist-7-4: v(1) = (2, 3, 2), |v| = √17 = 4.12311; a(1) = (2, 6, 0), |a| = √40 = 6.32456.
- specialist-8-1: E(W) = 50 g; Var = 4×9 + 16 = 52; sd = 7.21110 g.
- specialist-8-2: sd = 12/6 = 2; z = 1.5; P(Z > 1.5) = 0.066807 via erf.
- specialist-8-3: margin 1.96 × 1.2 = 2.352; interval (45.848, 50.552).
- specialist-8-4: z = 6/2.5 = 2.4; two-tailed p = 0.016395 via erf.
- specialist-challenge: 7^(2n) − 1 is 0 mod 48 for n = 1 to 7 (and equals 48 × (1, 50, 2451, 120100) for n = 1 to 4), matching 48(49m+1).

## Added 26 December 2026

Five more refreshers, written against the dot points and live questions of their subtopics. The worked examples were checked with Python and SymPy: specialist-4-5 (answer differentiated), specialist-7-5 (determinant is 0 when m = 7), specialist-9-1, specialist-9-2 and specialist-9-3 (derivatives). No teacher has read them.

25 more hints cover every written question worth 3 or more marks in the subtopics that got the newest refreshers. Each was written after reading the question and its model answer. It points to a way in and doesn't give the answer. No teacher has read them.
