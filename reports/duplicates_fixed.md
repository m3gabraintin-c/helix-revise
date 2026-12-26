# Repeated questions replaced

`reports/duplicates.md` listed 247 pairs once its text matching was fixed: 11 exact and 236 near. The finder now keeps symbols such as ∨, ∧ and ↔, treats a LaTeX command and its symbol as the same thing, and matches `\frac{1}{2}` with 1/2. That removed the false matches and turned up some repeats it had missed.

| Verdict | Pairs | What happened |
|---|---|---|
| Real repeat | 18 | 17 questions replaced, listed below |
| Close call | 35 | Left alone, listed below |
| Fair variation | 194 | Left alone |

Fair variations share a style but use different numbers, ask for something else about the same set-up (such as the mean and then the variance), or test a different rule.

Each replacement has a new id and sits in the same subtopic, with the same marks as the question it replaced. New questions have no difficulty rating yet. Answers with a calculation were checked with SymPy.

## Replaced

### 1. `methods-2-1-4` → `methods-2-1-26`

Mathematical Methods Units 3 & 4, `methods-2-1`. Kept `methods-3-2-8`. Word for word the same. The inverse question belongs with inverse functions, so that copy stays.

- Old: Find the rule and domain of the inverse of f: R → R, f(x) = 3e^(x/2) − 1.
  - Answer: f⁻¹(x) = 2log_{e}((x + 1)/3), with domain (−1, ∞).
- New: The graphs of y = 2e^x and y = 6 − 4e^(−x) meet at two points. Find the exact coordinates of both points.
  - Answer: (0, 2) and (log_{e}(2), 4).

### 2. `methods-6-4-7` → `methods-6-4-26`

Mathematical Methods Units 3 & 4, `methods-6-4`. Kept `methods-6-4-c1`. The same question as the subtopic's challenge item.

- Old: The average value of f(x) = sin(x) over [0, π] is
  - **2/π** (answer)
  - 0
  - 2
  - π/2
- New: The average value of f over [0, 2] is 3, and its average value over [2, 6] is 9. The average value of f over [0, 6] is
  - 6
  - 42
  - **7** (answer)
  - 12

### 3. `methods-2-3-17` → `methods-2-3-26`

Mathematical Methods Units 3 & 4, `methods-2-3`. Kept `methods-challenge-10`. The same equation and interval as the challenge item. Counting solutions also fits that question's topic better than graphs and transformations.

- Old: How many solutions does sin(2x) = 0.5 have for x ∈ [0, 2π]?
  - **4** (answer)
  - 2
  - 8
  - 3
- New: The graph of y = sin(x) is dilated by a factor of ½ from the y-axis, then translated π/6 units in the positive x-direction. The rule of the image is
  - y = sin(2x − π/6)
  - y = sin(2x + π/3)
  - y = sin(x/2 − π/12)
  - **y = sin(2x − π/3)** (answer)

### 4. `specialist-3-3-7` → `specialist-3-3-26`

Specialist Mathematics Units 3 & 4, `specialist-3-3`. Kept `specialist-3-3-c1`. The same function as the subtopic's challenge item.

- Old: The maximal domain of y = sin⁻¹(2x − 1) is
  - **[0, 1]** (answer)
  - [−1, 1]
  - [−1/2, 1/2]
  - [0, 2]
- New: The graph of y = a sin⁻¹(x/b), where a > 0 and b > 0, has endpoints (−4, −3π/2) and (4, 3π/2). The values of a and b are
  - **a = 3, b = 4** (answer)
  - a = 4, b = 3
  - a = 3/2, b = 4
  - a = 3, b = 1/4

### 5. `specialist-4-2-2` → `specialist-4-2-26`

Specialist Mathematics Units 3 & 4, `specialist-4-2`. Kept `specialist-4-2-c1`. The same integral and the same four options as the subtopic's challenge item.

- Old: ∫ 1/(x² − 1) dx equals
  - ½log_{e}|(x + 1)/(x − 1)| + c
  - **½log_{e}|(x − 1)/(x + 1)| + c** (answer)
  - log_{e}|x² − 1| + c
  - tan⁻¹(x) + c
- New: For a > 3, ∫₃ᵃ 2/(x² − 1) dx = log_{e}(3/2). The value of a is
  - 5
  - **7** (answer)
  - 9
  - 15

### 6. `chem34a1-mbc-3` → `chem34a1-mbc-9`

Chemistry Units 3 & 4, `chem-3-2`. Kept `chem-3-2-6`. Word for word the same prompt and answer.

- Old: A catalyst increases the rate of a reaction by
  - increasing the average kinetic energy of the reactant particles.
  - increasing the enthalpy change of the reaction.
  - shifting the Maxwell–Boltzmann curve to higher energies.
  - **providing an alternative reaction pathway with a lower activation energy.** (answer)
- New: Identical samples of a reaction mixture at the same temperature are given different catalysts. The activation energy is 60 kJ mol⁻¹ with catalyst X and 45 kJ mol⁻¹ with catalyst Y. Compared with the sample using X, the Maxwell–Boltzmann diagram for the sample using Y has
  - a curve with its peak at a higher energy, but the same activation energy.
  - a flatter and broader curve, but the same activation energy.
  - **the same curve, but a larger area to the right of the activation energy.** (answer)
  - the same curve, but a smaller area to the right of the activation energy.

### 7. `chem34a2-nom-1` → `chem34a2-nom-9`

Chemistry Units 3 & 4, `chem-5-1`. Kept `chem-5-1-7`. The same compound and the same four options.

- Old: What is the IUPAC name of CH₃CH(CH₃)CH₂CH₃?
  - Pentane
  - **2-methylbutane** (answer)
  - 3-methylbutane
  - 2-ethylpropane
- New: Which semi-structural formula represents 2,3-dimethylpentane?
  - CH₃CH(CH₃)CH₂CH(CH₃)CH₃
  - CH₃CH(CH₃)CH(CH₃)CH₃
  - CH₃C(CH₃)₂CH₂CH₂CH₃
  - **CH₃CH(CH₃)CH(CH₃)CH₂CH₃** (answer)

### 8. `chem34a2-nom-3` → `chem34a2-nom-10`

Chemistry Units 3 & 4, `chem-5-1`. Kept `chem-5-1-11`. The same compound to name.

- Old: What is the IUPAC name of CH₃COOCH₂CH₃?
  - **Ethyl ethanoate** (answer)
  - Methyl propanoate
  - Propyl methanoate
  - Ethyl methanoate
- New: Which compound belongs to the same homologous series as CH₃COOCH₂CH₃?
  - **HCOOCH₂CH₂CH₃** (answer)
  - CH₃CH₂CH₂COOH
  - CH₃COCH₂CH₃
  - HOCH₂CH₂CH₂CHO

### 9. `chem34a2-iso-1` → `chem34a2-iso-9`

Chemistry Units 3 & 4, `chem-5-2`. Kept `chem-5-2-1`. Word for word the same.

- Old: How many structural isomers have the molecular formula C₄H₁₀?
  - 1
  - 3
  - 4
  - **2** (answer)
- New: One hydrogen atom in 2-methylbutane, CH₃CH(CH₃)CH₂CH₃, is replaced by a chlorine atom. Ignoring stereoisomers, how many different products are possible?
  - 3
  - **4** (answer)
  - 5
  - 2

### 10. `chem34a2-iso-5` → `chem34a2-iso-10`

Chemistry Units 3 & 4, `chem-5-2`. Kept `chem-5-2-7`. Word for word the same.

- Old: How many structural isomers have the formula C₃H₇Cl?
  - 1
  - **2** (answer)
  - 3
  - 4
- New: Which formula represents the same compound as CH₃CHClCH₂CH₃, rather than an isomer of it?
  - CH₃CH₂CH₂CH₂Cl
  - (CH₃)₂CHCH₂Cl
  - **CH₃CH₂CHClCH₃** (answer)
  - (CH₃)₃CCl

### 11. `chem34a3-nmr-2` → `chem34a3-nmr-9`

Chemistry Units 3 & 4, `chem-6-3`. Kept `chem-6-3-12`. Word for word the same.

- Old: How many peaks would appear in the ¹³C NMR spectrum of pentan-3-one, CH₃CH₂COCH₂CH₃?
  - 2
  - **3** (answer)
  - 4
  - 5
- New: Which isomer of C₆H₁₄ gives exactly four peaks in its ¹³C NMR spectrum?
  - Hexane
  - **3-methylpentane** (answer)
  - 2-methylpentane
  - 2,3-dimethylbutane

### 12. `chem34a3-prot-4` → `chem34a3-prot-9`

Chemistry Units 3 & 4, `chem-7-1`. Kept `chem-7-3-1` and `chem-3-2-6`. The same prompt and answer as the question in Enzymes and vitamins, where it belongs.

- Old: An enzyme increases the rate of a reaction in the body by
  - increasing the temperature of the reactants
  - **providing an alternative reaction pathway with a lower activation energy** (answer)
  - making the reaction more exothermic
  - shifting the equilibrium position towards products
- New: Two cysteine side chains, –CH₂SH, join to form a disulfide bridge, –CH₂S–SCH₂–. This reaction is best described as
  - a condensation, because water is released.
  - a hydrolysis, because water is used up.
  - a reduction, because hydrogen atoms are lost.
  - **an oxidation, because hydrogen atoms are lost.** (answer)

### 13. `chem34a3-ir-2` → `chem34a3-ir-9`

Chemistry Units 3 & 4, `chem-6-2`. Kept `chem-6-2-c1`. The same spectrum as the subtopic's challenge item, with the same reasoning.

- Old: An IR spectrum shows a very broad absorption from about 2500 to 3300 cm⁻¹ and a strong, sharp absorption near 1710 cm⁻¹. The compound is most likely
  - butan-1-ol
  - butanal
  - **butanoic acid** (answer)
  - butan-1-amine
- New: A compound has the molecular formula C₃H₆O₂. Its IR spectrum shows a strong absorption near 1740 cm⁻¹ but no O–H absorption. The compound could be
  - propanoic acid
  - **methyl ethanoate** (answer)
  - 3-hydroxypropanal
  - 1-hydroxypropan-2-one

### 14. `physics-7-4-1` → `physics-7-4-26`

Physics Units 3 & 4, `physics-7-4`. Kept `physics-6-2-13`. Word for word the same prompt and answer.

- Old: Young's double-slit experiment provided strong evidence that light:
  - is made of photons
  - has mass
  - **behaves as a wave** (answer)
  - travels instantly
- New: Photons are sent through a double slit one at a time. The wave model gives a high intensity at point P on the screen and a low intensity at point Q. For a single photon, this means that it
  - will arrive at P and never at Q
  - **is more likely to be detected at P than at Q** (answer)
  - has more energy if it arrives at P than at Q
  - splits, with most of it arriving at P and a little at Q

### 15. `physics-7-4-10` → `physics-7-4-27`

Physics Units 3 & 4, `physics-7-4`. Kept `physics-6-3-1`. Word for word the same prompt and answer.

- Old: Diffraction of a wave through a gap is most noticeable when:
  - the gap is much larger than the wavelength
  - **the wavelength is similar to or larger than the gap width** (answer)
  - the wave has a very high frequency
  - the wave has a very large amplitude
- New: Light passes through a single slit. Which combination of wavelength and slit width makes the light spread out the most?
  - 400 nm and 20 μm
  - 600 nm and 40 μm
  - **600 nm and 20 μm** (answer)
  - 400 nm and 40 μm

### 16. `methods12a2-tan-16` → `methods12a2-tan-39`

Mathematical Methods Units 1 & 2, `vce-methods12-the-tangent-function`. Kept `methods12a2-uc-4`. The same values and quadrant, with θ changed to x.

- Old: If sin x = 3/5 and π/2 < x < π, then tan x equals
  - 3/4
  - −4/3
  - 4/3
  - **−3/4** (answer)
- New: If k > 0, the number of solutions of tan x = k for 0 ≤ x ≤ 3π is
  - 2
  - 4
  - 6
  - **3** (answer)

### 17. `physics12a1-ref-38` → `physics12a1-ref-40`

Physics Units 1 & 2, `vce-physics12-refraction-and-snells-law`. Kept `physics12a1-wave-12`. Word for word the same.

- Old: The refractive index of diamond is 2.42. The speed of light in diamond is closest to (c = 3.00 × 10⁸ m s⁻¹)
  - 7.26 × 10⁸ m s⁻¹
  - 2.42 × 10⁸ m s⁻¹
  - 1.50 × 10⁸ m s⁻¹
  - **1.24 × 10⁸ m s⁻¹** (answer)
- New: Light takes 2.0 ns to travel through 0.40 m of a clear liquid. The refractive index of the liquid is closest to (c = 3.00 × 10⁸ m s⁻¹)
  - 1.20
  - 1.33
  - **1.50** (answer)
  - 2.00

## Close calls

These were left as they are. Replace one of a set if the subtopic feels repetitive.

| Questions | Why it's close |
|---|---|
| `methods-2-1-3`, `methods-3-1-2` | Both ask for the domain of a logarithm and both answers are (3, ∞), but one rule needs 2x − 6 > 0 solved. |
| `methods-1-3-18`, `methods-2-1-5` | Vertical asymptote of a translated log graph, with different numbers, in two subtopics that both teach it. |
| `methods-5-4-2`, `methods-5-4-3`, `methods-5-4-6`, `methods-5-4-8`, `methods-5-4-10`, `methods-5-4-11`, `methods-5-4-17`, `methods-5-4-18` | One step of Newton's method. Each uses a different function, but eight in one subtopic is a lot. |
| `methods-7-4-3`, `methods-7-4-24` | Independent events: one asks for the intersection, the other for the union. |
| `general-8-2-2`, `general-8-2-19`, `general-8-2-c1` | Edges to remove to leave a spanning tree, three times with different numbers. |
| `general-2-2-1`, `general-2-2-12` | Slope from r and the standard deviations. The second has a negative r. |
| `general-8-3-3`, `general-8-3-4`, `general-8-3-19` | Maximum flow in the same shape of network. The capacities differ, and so does the minimum cut. |
| `specialist-8-3-2`, `specialist-8-3-10` | The z-value for a 99% and for a 90% interval. |
| `chem-1-2-14`, `chem-1-2-15`, `chem-3-1-11` | Activation energy of the reverse reaction. Two are exothermic with different numbers and one is endothermic. |
| `chem-1-4-5`, `chem34a1-cal-1` | Electrical calibration of a calorimeter with the same current and voltage, but a different time and temperature rise. |
| `physics-6-2-12`, `physics-7-4-22` | Wavelength from fringe spacing. Different numbers, though both answers are 600 nm. |
| `bio12a1-cc-2`, `bio12a2-mei-12` | Sister chromatids separating, once in mitosis and once in meiosis, where students must pick anaphase II over anaphase I. |
| `methods12a2-uc-12`, `methods12a2-tan-22` | tan(π/2) and tan(3π/2), both undefined. |
| `methods12a2-uc-14`, `methods12a2-uc-36` | cos(4π/3) and cos(−2π/3) are the same angle, but the second also tests negative angles. |
| `methods12a2-uc-13`, `methods12a2-uc-35` | sin(−π/4) and sin(5π/4) have the same value, but the angles are in different quadrants. |
| `vce-spec12-ba-2`, `vce-spec12-ba-22` | Two dual forms of the same Boolean law. |
| `physics12a2-spc-2`, `physics12a2-spc-9`, `physics12a2-spc-25`, `physics12a3-epe-4` | Two resistors in parallel, four times with different values. |
| `physics12a1-ref-22`, `physics12a2-tir-12` | Refraction from glass into air at 30.0° and at 38°. |

## What the finder can't see

It compares wording, so it misses the same idea asked in different words. While reading the Chemistry subtopics, these looked like repeats too. They weren't in the list, so they're unchanged:

- `chem34a1-mbc-1` and `chem-3-2-3`: the area to the right of the activation energy
- `chem34a1-mbc-5` and `chem-3-2-10`: catalytic converter metals as heterogeneous catalysts
- `chem34a3-prot-5` and `chem-7-1-15`: tripeptides from three different amino acids
- `chem34a3-nmr-3` and `chem-6-3-13`: splitting of the middle CH₂ in 1-chloropropane
- `chem34a3-nmr-4` and `chem-6-3-17`: identifying ethanoic acid from two singlets

It also compares questions within one subject only, so a Units 1 & 2 question can match one in Units 3 & 4.
