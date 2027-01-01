# answers.json review sample (40 of 693)

## vce-chem12-rm-c1
- Question: Boron is 19.9% ¹⁰B (isotopic mass 10.0) and 80.1% ¹¹B (isotopic mass 11.0). Calculate the relative atomic mass of boron.
- Model answer: 10.8
- Extracted: `{"v": 10.8, "tol": 0.05}`

## physics-cx1#1
- Question: Calculate the speed of the electrons.
- Model answer: 2.7 × 10⁷ m/s
- Extracted: `{"v": 27000000.0, "tol": 500000.0, "unit": "m s^-1", "units": ["m s^-1", "m s⁻¹", "m/s"]}`

## vce-chem12-challenge-4
- Question: 0.010 mol of AgNO₃ is mixed with 0.015 mol of NaCl in solution. What mass of AgCl (M = 143.4 g/mol) forms?
- Model answer: 1.43 g
- Extracted: `{"v": 1.43, "tol": 0.005, "unit": "g", "units": ["g"]}`

## specialist-8-1-24
- Question: A random variable X has E(X) = 4 and E(X²) = 20. Find Var(3X + 1).
- Model answer: Var(X) = E(X²) − [E(X)]² = 20 − 16 = 4, so Var(3X + 1) = 9 × 4 = 36.
- Extracted: `{"v": 36.0, "tol": 1e-09}`

## specialist-4-3-4
- Question: Evaluate ∫₀^(√3) 1/(3 + x²) dx exactly.
- Model answer: π/(4√3) = √3π/12
- Extracted: `{"expr": "√3π/12", "vars": [], "exact": true}`

## found34-lon-6
- Question: Calculate the simple interest earned when $8000 is invested at 3.5% per annum for 4 years. (2 marks)
- Model answer: I = 8000 × 0.035 × 4 = $1120
- Extracted: `{"v": 1120.0, "tol": 1e-09, "unit": "$", "units": ["$"]}`

## vce-physics12-x2#1
- Question: Calculate the distance travelled in the 5.0 s.
- Model answer: 25 m
- Extracted: `{"v": 25.0, "tol": 0.5, "unit": "m", "units": ["m"]}`

## methods-6-1-21
- Question: Given f′(x) = e^(2x) and f(0) = 3, find f(x).
- Model answer: f(x) = (1/2)e^(2x) + 5/2
- Extracted: `{"expr": "(1/2)e^(2x) + 5/2"}`

## vce-foundation34-challenge-1
- Question: $12 000 is invested at 4.8% per annum, compounding monthly. Calculate its value after 3 years, to the nearest cent. (3 marks)
- Model answer: A = 12 000 × (1 + 0.048 ÷ 12)³⁶ = 12 000 × 1.004³⁶ = $13 854.63
- Extracted: `{"v": 13854.63, "tol": 0.005, "unit": "$", "units": ["$"]}`

## methods-2-3-m1#3
- Question: For how many seconds in each cycle is the mass more than 14 cm above the bench?
- Model answer: 2 seconds
- Extracted: `{"v": 2.0, "tol": 0.0, "unit": "seconds", "units": ["seconds"]}`

## general-5-2-20
- Question: A $300 000 loan at 5.4% p.a. compounding monthly has repayments of $1,824.39 over 25 years. After 2 years the rate rises to 6.0% p.a. Find the new monthly repayment needed to finish the loan on time.
- Model answer: Balance after 24 months ≈ $288,005.54. Over the remaining 276 months at 0.5% per month, the new repayment ≈ $1,926.32.
- Extracted: `{"v": 1926.32, "tol": 0.005, "unit": "$", "units": ["$"]}`

## methods12a3-an-30
- Question: Find ∫ (x² − 4)/(x + 2) dx, for x ≠ −2. (3 marks)
- Model answer: Factorise the numerator: x² − 4 = (x − 2)(x + 2) [1]; cancel to get x − 2 [1]; integrate to get x²/2 − 2x + c [1].
- Extracted: `{"expr": "x²/2 − 2x", "anti": true}`

## found34-shp-22
- Question: A ladder leans against a wall. Its foot is 1.5 m from the wall, and it reaches 3.6 m up the wall. Calculate the length of the ladder. (2 marks)
- Model answer: The wall and the ground meet at a right angle, so length² = 1.5² + 3.6² = 2.25 + 12.96 = 15.21. Length = √15.21 = 3.9 m.
- Extracted: `{"v": 3.9, "tol": 0.039, "unit": "m", "units": ["m"]}`

## methods-8-2-21
- Question: X ~ N(30, 5²). Find k such that P(X > k) = 0.15, correct to two decimal places.
- Model answer: P(Z > 1.0364) = 0.15, so k = 30 + 1.0364 × 5 ≈ 35.18.
- Extracted: `{"v": 35.18, "tol": 0.005}`

## chem-4-5-11
- Question: An electrolyser operates at 2.00 × 10³ A. Calculate the time, in hours, needed to produce 1.00 kg of hydrogen. (3 marks)
- Model answer: n(H₂) = 1000 ÷ 2.0 = 500 mol, so n(e⁻) = 2 × 500 = 1.00 × 10³ mol; Q = 1.00 × 10³ × 96 500 = 9.65 × 10⁷ C; t = Q ÷ I = 9.65 × 10⁷ ÷ 2.00 × 10³ = 4.83 × 10⁴ s = 13.4 h.
- Extracted: `{"v": 13.4, "tol": 0.1, "unit": "h", "units": ["h"]}`

## vce-spec12-sc-15
- Question: A ship sails 15 km from P to Q on a bearing of 030°, then 8 km from Q to R on a bearing of 150°. Find the distance PR. (3 marks)
- Model answer: The bearing of P from Q is 210°, so angle PQR = 210° − 150° = 60° [1]. PR² = 15² + 8² − 2(15)(8)cos 60° = 225 + 64 − 120 [1] = 169, so PR = 13 km [1].
- Extracted: `{"v": 13.0, "tol": 1e-09, "unit": "km", "units": ["km"]}`

## vce-methods12-x2#3
- Question: The rule can also be written as \(N(t) = 500e^{kt}\). Find the exact value of \(k\).
- Model answer: \(k = \dfrac{\log_e 2}{3}\)
- Extracted: `{"expr": "(log_e 2)/3", "vars": [], "exact": true}`

## vce-spec12-pf-13
- Question: Find |−5 + 12i|. (1 mark)
- Model answer: |z| = √(25 + 144) = 13 [1]
- Extracted: `{"v": 13.0, "tol": 1e-09}`

## physics-x1#5
- Question: Calculate the wavelength of these radio waves. Use c = 3.00 × 10⁸ m s⁻¹.
- Model answer: 0.200 m
- Extracted: `{"v": 0.2, "tol": 0.0005, "unit": "m", "units": ["m"]}`

## vce-physics12-challenge-9
- Question: A motor that is 75% efficient lifts a 50 kg load through 10 m. How much electrical energy does it use?
- Model answer: About 6.5 × 10³ J
- Extracted: `{"v": 6500.0, "tol": 50.0, "unit": "J", "units": ["J"]}`

## specialist-4-4-4
- Question: Find the exact volume of the solid formed when the region under y = sin(x), 0 ≤ x ≤ π, is rotated about the x-axis.
- Model answer: π²/2
- Extracted: `{"expr": "π²/2", "vars": [], "exact": true}`

## chem-challenge-4
- Question: Two electrolytic cells containing Ag⁺(aq) and Cu²⁺(aq) are connected in series. 1.08 g of silver is deposited. What mass of copper is deposited?
- Model answer: 0.318 g
- Extracted: `{"v": 0.318, "tol": 0.0005, "unit": "g", "units": ["g"]}`

## methods-x2#5
- Question: Find the probability that at least 8 seeds in a tray germinate, correct to four decimal places.
- Model answer: \(0.9298\)
- Extracted: `{"v": 0.9298, "tol": 5e-05}`

## specialist-cx1#2
- Question: Find the horizontal distance travelled before the ball lands, correct to two decimal places.
- Model answer: 81.63 m
- Extracted: `{"v": 81.63, "tol": 0.005, "unit": "m", "units": ["m"]}`

## vce-chem12-cx1#4
- Question: Downstream, the river water is diluted tenfold by a clean creek. Predict the new pH, assuming the acid is strong.
- Model answer: pH = 3.30
- Extracted: `{"v": 3.3, "tol": 0.005}`

## general-x3#2
- Question: Using the 68–95–99.7% rule, find the percentage of runners with times between 22 and 31 minutes.
- Model answer: 81.5%
- Extracted: `{"v": 81.5, "tol": 0.05, "unit": "%", "units": ["%", "percent"]}`

## general-5-1-19
- Question: Find the effective annual interest rate, correct to two decimal places, for 5.4% per annum compounding monthly.
- Model answer: r_{eff} = (1 + 0.054/12)^12 − 1 = 1.0045^12 − 1 ≈ 5.54%
- Extracted: `{"v": 5.54, "tol": 0.005, "unit": "%", "units": ["%", "percent"]}`

## chem12a3-gl-26
- Question: Magnesium reacts with hydrochloric acid: Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g). Calculate the mass of magnesium needed to produce 2.48 L of hydrogen gas at SLC. (3 marks)
- Model answer: n(H₂) = 2.48 ÷ 24.8 = 0.100 mol [1]; n(Mg) = n(H₂) = 0.100 mol, from the 1 : 1 ratio [1]; m(Mg) = 0.100 × 24.3 = 2.43 g [1].
- Extracted: `{"v": 2.43, "tol": 0.01, "unit": "g", "units": ["g"]}`

## methods-2-2-11
- Question: Solve e^x − 6e^(−x) = 1 for x.
- Model answer: x = log_{e}(3)
- Extracted: `{"expr": "log_e(3)", "vars": [], "tol": 0.005}`

## general-5-2-21
- Question: A $200 000 loan at 6% p.a. compounding monthly has repayments of $1,432.86. Find the interest paid in the first year (nearest cent).
- Model answer: Balance after 12 months ≈ $194,660.43. Principal repaid = $5,339.57. Interest = 12 × $1,432.86 − $5,339.57 = $11,854.75.
- Extracted: `{"v": 11854.75, "tol": 0.005, "unit": "$", "units": ["$"]}`

## chem-8-2-20
- Question: Ethene can be made by dehydrating ethanol or by cracking ethane (C₂H₆ → C₂H₄ + H₂). Calculate the atom economy for ethene in the cracking reaction. M(C₂H₆) = 30.0, M(C₂H₄) = 28.0 g/mol.
- Model answer: AE = 28.0 ÷ 30.0 × 100 = 93.3%
- Extracted: `{"v": 93.3, "tol": 0.05, "unit": "%", "units": ["%", "percent"]}`

## physics-5-4-m1#2
- Question: What percentage of the power from the supply reaches the shed?
- Model answer: 92%
- Extracted: `{"v": 92.0, "tol": 0.5, "unit": "%", "units": ["%", "percent"]}`

## general-2-4-20
- Question: A transformed model is y = 15 + 4x². Predict y when x = 3.
- Model answer: y = 15 + 4 × 9 = 15 + 36 = 51.
- Extracted: `{"v": 51.0, "tol": 1e-09}`

## methods-6-4-23
- Question: Water flows from a rainwater tank at r(t) = 6 − t litres per minute for 0 ≤ t ≤ 4. Find the average flow rate over this time.
- Model answer: 4 L/min
- Extracted: `{"v": 4.0, "tol": 1e-09, "unit": "L min^-1", "units": ["L min^-1", "L min⁻¹", "L/min"]}`

## general-x3#3
- Question: Find the seasonal index for spring.
- Model answer: 1.00
- Extracted: `{"v": 1.0, "tol": 0.005}`

## vce-spec12-cg-m3#0
- Question: Find \(PD\).
- Model answer: \(6\)
- Extracted: `{"v": 6.0, "tol": 1e-09}`

## methods-x3#4
- Question: Find \(\Pr\left(X < \frac{\pi}{6}\right)\).
- Model answer: \(\frac{1}{4}\)
- Extracted: `{"v": 0.25, "tol": 1e-09}`

## specialist-4-5-13
- Question: Use integration by parts to evaluate \(\displaystyle\int_0^1 \tan^{-1}(x)\,dx\).
- Model answer: \(\dfrac{\pi}{4} - \dfrac{1}{2}\log_e(2)\)
- Extracted: `{"expr": "(π)/4 - 1/2log_e(2)", "vars": [], "tol": 0.0005}`

## methods-6-2-21
- Question: Evaluate ∫₀^(π/6) cos(3x) dx.
- Model answer: 1/3
- Extracted: `{"v": 0.333333333333, "tol": 0.0005}`

## specialist-4-3-8
- Question: Find ∫ (2x + 3)/(x² + 1) dx.
- Model answer: log_{e}(x² + 1) + 3tan⁻¹(x) + c
- Extracted: `{"expr": "log_e(x² + 1) + 3arctan(x)", "anti": true}`
