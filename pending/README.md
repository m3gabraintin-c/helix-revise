# Pending review

New VCE Units 1 & 2 questions that were drafted but **not yet reviewed**. They are NOT on the site.

File: `vce12-unreviewed.json` (one object per question, with its subtopic `slug`).

| Subject | Unreviewed drafts | Site total now | Still needed for 1000 |
|---|---|---|---|
| Chemistry | 0 | 961 | 39 |
| Biology | 77 | 922 | 78 |
| Psychology | 79 | 919 | 81 |
| Mathematical Methods | 0 | 988 | 12 |
| Specialist Mathematics | 0 | 730 | 270 |
| Physics | 533 | 467 | 533 |

Next step: have Opus review each draft (accuracy, answer key, format, subtopic fit, no duplicates against index.html),
merge the passes into `DATA.Q` in `index.html` without exceeding 1000 per subject, then run
`python3 scripts/build_questions.py && python3 scripts/verify.py` and delete this folder.

## Specialist Mathematics 1&2 partial fractions drafts

File: `vce-spec12-partial-fractions-drafts.json`, 5 drafts for `vce-spec12-polynomials-and-partial-fractions` (ids `vce-spec12-pp-55` to `-59`), written with the `vce-questions` skill (`.claude/skills/vce-questions/`) as its test run. Each entry is `{slug, q, t, verify}`: `q` is the row as it would go in `data/vce-spec12.json`, `t` its `T` entry, and `verify` the SymPy checks of the answer and the distractors. `python3 .claude/skills/vce-questions/check_drafts.py pending/vce-spec12-partial-fractions-drafts.json` re-runs every check. A scratch merge into a copy of `data/` passes `validate_data.py`.

- pp-55 (MCQ): two linear factors. Distractors: constants swapped, x-coefficients only (rebuilds to 5x + 6), sign slip at x = −2.
- pp-56 (MCQ): repeated linear factor. Distractors: A and B swapped, B copied from the numerator, A(x − 1) expanded as Ax + A.
- pp-57 (MCQ): find C with an irreducible quadratic factor. Distractors: B's value or a sign slip on the constant terms (−2), A (3), the numerator's constant (1).
- pp-58 (written, 3 marks): improper fraction, divide first, then decompose.
- pp-59 (written, 2 marks): reverse direction, recombine to find the numerator. A first idea (a telescoping sum of 2/(n(n + 2))) was dropped as a repeat of pp-48.

## FreeCode round 1 drafts (added 18 Dec 2026)

Also unreviewed and not on the site, one object per question in the same format: `vce-bio34-drafts.json`, `vce-psych34-drafts.json` and `vce-physics12-drafts.json` (300 each). Their ids end `-dN` and don't follow the live id scheme, so give each one a live id with the subject's existing prefix when it moves into `data/`.
