# Pending review

Questions that were drafted but **not yet reviewed**. None of them are on the site.

After you add, review or remove drafts, or add questions to a subject with drafts here, refresh the tables:

```bash
python3 scripts/pending_report.py --write
```

## What's here

<!-- pending-report:start (python3 scripts/pending_report.py --write) -->
| File | Subject | To review | Rejected | Subtopics covered |
|---|---|---|---|---|
| `vce-bio12-drafts-2.json` | Biology (Units 1 & 2) | 40 | 0 | 31 of 33 |
| `vce-bio34-drafts-2.json` | Biology (Units 3 & 4) | 300 | 0 | 33 of 33 |
| `vce-bio34-drafts.json` | Biology (Units 3 & 4) | 300 | 0 | 33 of 33 |
| `vce-chinese-sl34-drafts.json` | Chinese Second Language (Units 3 & 4) | 150 | 0 | 6 of 7 |
| `vce-english12-drafts.json` | English and EAL (Units 1 & 2) | 100 | 0 | 3 of 8 |
| `vce-physics12-drafts-2.json` | Physics (Units 1 & 2) | 200 | 0 | 27 of 27 |
| `vce-physics12-drafts.json` | Physics (Units 1 & 2) | 300 | 0 | 27 of 27 |
| `vce-psych12-drafts-2.json` | Psychology (Units 1 & 2) | 40 | 0 | 27 of 27 |
| `vce-psych34-drafts-2.json` | Psychology (Units 3 & 4) | 300 | 0 | 34 of 34 |
| `vce-psych34-drafts.json` | Psychology (Units 3 & 4) | 300 | 0 | 34 of 34 |
| `vce-spec12-drafts-2.json` | Specialist Mathematics (Units 1 & 2) | 110 | 0 | 31 of 33 |
| `vce-spec12-partial-fractions-drafts.json` | Specialist Mathematics (Units 1 & 2) | 5 | 0 | 1 of 33 |
| `vce12-unreviewed.json` | Biology (Units 1 & 2) | 77 | 0 | 27 of 33 |
| `vce12-unreviewed.json` | Psychology (Units 1 & 2) | 79 | 0 | 15 of 27 |

Room left under 1,000 questions a subject (exam-style questions aren't counted):

| Subject | On the site | Room left | Drafts to review | Drafts with no room |
|---|---|---|---|---|
| Biology (Units 3 & 4) | 298 | 702 | 600 | 0 |
| Psychology (Units 3 & 4) | 307 | 693 | 600 | 0 |
| Chinese Second Language (Units 3 & 4) | 46 | 954 | 150 | 0 |
| Biology (Units 1 & 2) | 964 | 36 | 117 | 81 |
| Psychology (Units 1 & 2) | 955 | 45 | 119 | 74 |
| Specialist Mathematics (Units 1 & 2) | 1000 | 0 | 115 | 115 |
| Physics (Units 1 & 2) | 1036 | 0 | 500 | 500 |
| English and EAL (Units 1 & 2) | 67 | 933 | 100 | 0 |

No draft uses an id that is already on the site.

Drafts that repeat a live question (same prompt and answer):

- `vce-spec12-drafts-2.json`: vce-spec12-d3 (`vce-spec12-propositional-logic-and-truth-tables`), live question `vce-spec12-pl-4`

Drafts with the same prompt as a live question but a different answer:

- `vce-psych34-drafts.json`: vce-psych34-d69 (`vce-psych34-coping-strategies-and-flexibility`), live question `psych34a1-cop-6`
<!-- pending-report:end -->

## Draft formats

Each file is a JSON list. A draft has one of two shapes:

- `{slug, id, type, prompt, options, answer_index, explanation}`, with `type` `"mcq"`, or `"written"` with a `model_answer` in place of the options.
- `{slug, q, t}`, where `q` is the question exactly as it would go in `data/<subjectId>.json` and `t` is its `T` entry.

A reviewed draft that was turned down stays in its file with a `reason` field saying why.

## Reviewing and adding drafts

1. Check each draft: accuracy, answer key, distractors, marks, subtopic, and repeats of live questions. Work out every numeric answer again.
2. Read the data with `read_data()` from `scripts/helix_data.py`. Put each pass in `Q` under its `slug`, before the subtopic's `-cN` challenge item, with a live id (the subtopic's existing prefix and the next free number). Add its `T` entry: `[type, marks, minutes]`. Save with `write_data()`. Don't take a subject over 1,000 questions.
3. Remove the drafts you added from `pending/`, and add a `reason` to the ones you turned down.
4. Run these from the repo root, and commit `db/data.sql` and `questions/` with the data:

   ```bash
   python3 scripts/db.py sync
   python3 scripts/extract_answers.py        # only if a written answer is a single number
   python3 scripts/build_questions.py
   python3 scripts/verify.py
   python3 scripts/validate_data.py
   python3 scripts/pending_report.py --write
   ```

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
part, and that the writing tasks suit Units 3 & 4.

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

## Biology, Physics, Psychology and Specialist drafts

- `vce-bio34-drafts.json`, `vce-psych34-drafts.json` and `vce-physics12-drafts.json` came from FreeCode's round 1 (18 Dec 2026).
- The `-drafts-2.json` files came from its round 2. `vce-spec12-drafts-2.json` holds what was left after 150 of its drafts went on the site.
- `vce12-unreviewed.json` holds the Biology and Psychology 1&2 drafts left from the first big batch. They have no ids.

Ids in the other files end `-dN` and don't follow the live id scheme, so give each question a live id when it goes on the site. Some drafts still have a `batch` field: leave it out of `data/`.
