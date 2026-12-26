# Verification of worked examples (general.json)
Python (math, statistics) checks run in a compute job; probabilities from the normal CDF via erf.
- general-1-1: 12 + 8 + 15 + 5 = 40 students.
- general-1-2: median 10; Q1 = 6, Q3 = 15.5; IQR = 9.5; fences −8.25 and 29.75, so no outliers.
- general-1-3: mean 5; squared deviations 9, 1, 1, 0, 25 sum to 36; variance 7.2; sd 2.68328.
- general-1-4: z = 1.5; Φ(1.5) − Φ(−1) = 0.77454 (77.5%).
- general-2-1: r² = (−0.9)² = 0.81.
- general-2-2: b = 0.8 × 4/3 = 1.06667; a = 20 − 10.6667 = 9.33333; at x = 10 gives 20; at x = 13 gives 23.2.
- general-2-3: residual 15 − 14 = 1; r² = 0.7225 = 72.25%.
- general-2-4: log10 3 = 0.477121, log10 2 = 0.301030; log10 18 = 1.255273 = 0.301030 + 2 × 0.477121.
- general-3-1: second-half minus first-half sales are 6 in every matching month.
- general-3-2: 3-point means are 6, 7.3333, 8.3333, 9, 9.6667 (5 values from 7 points).
- general-3-3: 1200 ÷ 0.80 = 1500.
- general-3-4: (200 + 5 × 11) × 1.10 = 255 × 1.10 = 280.5.
- general-4-1: V1 = 16, V2 = 24.8; fixed point 12/(1 − 0.8) = 60; 60 − 55(0.64) = 24.8.
- general-4-2: simple 4000 + 600 = 4600; compound 4000 × 1.05³ = 4630.50.
- general-4-3: 12% × 30,000 = 3600 a year, value 15,600 after 4 years; vehicle rate $0.10/km, value 9000 after 150,000 km.
- general-4-4: 20,000 × 0.85³ = 12,282.50.
- general-5-1: 0.12/12 = 0.01; 1.01¹² − 1 = 0.126825 (12.68%).
- general-5-2: month 1 interest 100, balance 19,500; month 2 interest 97.50, balance 18,997.50; 1.005 × 20,000 − 600 = 19,500.
- general-5-3: 1500(1.06³ − 1)/0.06 = 4775.40, matching 1685.40 + 1590 + 1500; 80/0.05 = 1600.
- general-5-4: 2000 × 1.005 + 300 = 2310; 2310 × 1.005 + 300 = 2621.55.
- general-6-1: AB = [[13, 4], [11, 9]] by row-times-column multiplication.
- general-6-2: det 14; A × A⁻¹ = I to 1e-10.
- general-6-3: A⁻¹B = (3, 2); 2(3) + 3(2) = 12 and 3 − 2 = 1.
- general-6-4: T² = [[5, 5], [5, 10]].
- general-7-1: S1 = (180, 20), S2 = (166, 34), total stays 200.
- general-7-2: TS = (133.33, 66.67) = S and x + y = 200 (133⅓ and 66⅔).
- general-7-3: N1 = (120, 26); N2 = (78, 70.4); totals 60, 146, 148.4.
- general-7-4: S1 = 55, S2 = 59.5, S3 = 63.55; steady state 10/(1 − 0.9) = 100.
- general-8-1: degree sum 14 gives 7 edges; all degrees even, connected, so an Eulerian circuit exists.
- general-8-2: route totals 9, 8, 10, 15; shortest is 8.
- general-8-3: flow 4 + 3 + 1 = 8 equals the cut 5 + 3 = 8, so maximum flow is 8.
- general-8-4: ESTs 0, 3, 3, 8; finish 10; longest path A–C–D = 10; float of B = 8 − 7 = 1.
- general-challenge: 1.005²⁴ = 1.1271598; 500 × (1.005²⁴ − 1)/0.005 = 12,715.98.

## Added 26 December 2026

Five more refreshers, written against the dot points and live questions of their subtopics. The worked examples were checked with Python and SymPy: general-2-5 (35% and 60%), general-2-6 (upper fence 21.5), general-5-5 (balance $19 158.32), general-7-5 (70 and 30 bikes), general-8-5 (shortest path 9, minimum spanning tree 10, by listing every path and tree). No teacher has read them.

21 more hints cover every written question worth 3 or more marks, and each part of the multi-part question, in the subtopics that got the newest refreshers. Each was written after reading the question and its model answer. It points to a way in and doesn't give the answer. No teacher has read them.
