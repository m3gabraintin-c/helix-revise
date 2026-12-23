# Pending review

New VCE Units 1 & 2 questions that were drafted but **not yet reviewed**. They are NOT on the site.

File: `vce12-unreviewed.json` (one object per question, with its subtopic `slug`).

| Subject | Unreviewed drafts | Site total now | Still needed for 1000 |
|---|---|---|---|
| Chemistry | 0 | 961 | 39 |
| Biology | 77 | 922 | 78 |
| Psychology | 79 | 919 | 81 |
| Mathematical Methods | 0 | 988 | 12 |
| Specialist Mathematics | 0 | 850 | 150 |
| Physics | 0 | 1000 | 0 |

Next step: have Opus review each draft (accuracy, answer key, format, subtopic fit, no duplicates against index.html),
merge the passes into `DATA.Q` in `index.html` without exceeding 1000 per subject, then run
`python3 scripts/build_questions.py && python3 scripts/verify.py` and delete this folder.

## Chinese Second Language (Units 3 & 4) drafts

File: `vce-chinese-sl34-drafts.json`, 150 drafts in simplified characters, each `{slug, q, t}` where `q` is in the
same format as `data/vce-chinese-sl34.json` and `t` is its `T` entry. None are on the site yet.

| Subtopic | Drafts | Ids |
|---|---|---|
| gc-personal (conversation) | 55 | gc21–gc75 |
| gc-school-future (conversation) | 55 | gc76–gc130 |
| reading-english | 10 passages, 41 parts | ra4–ra13 |
| reading-chinese | 10 passages, 40 parts | rb4–rb13 |
| writing-personal-imaginative | 10 tasks | w5–w14 |
| writing-persuasive-informative | 10 tasks | w15–w24 |

Checked before drafting: no id clashes, no prompt more than 80% similar to an existing one, and no traditional
characters (OpenCC t2s leaves every character unchanged). Still to review: Chinese accuracy and register, marks per
part, and that the writing tasks suit Units 3 & 4. To publish, insert each `q` before its subtopic's `-cN` challenge
item, add `t` to `T`, then run `python3 scripts/db.py sync`, `python3 scripts/build_questions.py`, `python3 scripts/verify.py`
and `python3 scripts/validate_data.py`.

## English Units 1 & 2 drafts

File: `vce-english12-drafts.json`, 100 drafts in the same `{slug, q, t}` shape as the Chinese drafts. None are on the site yet.

| Subtopic | Drafts | Ids |
|---|---|---|
| argument (language analysis and persuasive techniques) | 35 MCQ, 10 written | vce-english12-argument-a11–a55 |
| crafting | 15 MCQ, 10 written | vce-english12-crafting-w7–w31 |
| burial-rites-essays (text response skills) | 15 MCQ, 15 written | vce-english12-burial-rites-e4–e33 |

Every passage and excerpt is original and short. The Burial Rites items test essay skills (contentions, topic sentences, unpacking prompts) and refer to the novel without quoting it. MCQ options are shuffled with `random.Random(id)`. No prompt is more than 75% similar to an existing one. Still to review: accuracy of the Burial Rites details, and mark values (written items are 2 or 3 marks).

## Specialist Mathematics 1&2 partial fractions drafts

File: `vce-spec12-partial-fractions-drafts.json`, 5 drafts for `vce-spec12-polynomials-and-partial-fractions` (ids `vce-spec12-pp-55` to `-59`), written with the `vce-questions` skill (`.claude/skills/vce-questions/`) as its test run. Each entry is `{slug, q, t, verify}`: `q` is the row as it would go in `data/vce-spec12.json`, `t` its `T` entry, and `verify` the SymPy checks of the answer and the distractors. `python3 .claude/skills/vce-questions/check_drafts.py pending/vce-spec12-partial-fractions-drafts.json` re-runs every check. A scratch merge into a copy of `data/` passes `validate_data.py`.

- pp-55 (MCQ): two linear factors. Distractors: constants swapped, x-coefficients only (rebuilds to 5x + 6), sign slip at x = −2.
- pp-56 (MCQ): repeated linear factor. Distractors: A and B swapped, B copied from the numerator, A(x − 1) expanded as Ax + A.
- pp-57 (MCQ): find C with an irreducible quadratic factor. Distractors: B's value or a sign slip on the constant terms (−2), A (3), the numerator's constant (1).
- pp-58 (written, 3 marks): improper fraction, divide first, then decompose.
- pp-59 (written, 2 marks): reverse direction, recombine to find the numerator. A first idea (a telescoping sum of 2/(n(n + 2))) was dropped as a repeat of pp-48.

## FreeCode round 1 drafts (added 18 Dec 2026)

Also unreviewed and not on the site, one object per question in the same format: `vce-bio34-drafts.json`, `vce-psych34-drafts.json` and `vce-physics12-drafts.json` (300 each). Their ids end `-dN` and don't follow the live id scheme, so give each one a live id with the subject's existing prefix when it moves into `data/`.
