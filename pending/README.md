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
| `vce-bio12-drafts-2.json` | Biology (Units 1 & 2) | 40 | 0 | 31 of 36 |
| `vce-bio34-drafts-2.json` | Biology (Units 3 & 4) | 300 | 0 | 33 of 37 |
| `vce-bio34-drafts.json` | Biology (Units 3 & 4) | 0 | 182 | 33 of 37 |
| `vce-chinese-sl34-drafts.json` | Chinese Second Language (Units 3 & 4) | 0 | 13 | 4 of 13 |
| `vce-english12-drafts.json` | English and EAL (Units 1 & 2) | 0 | 6 | 2 of 13 |
| `vce-psych12-drafts-2.json` | Psychology (Units 1 & 2) | 40 | 0 | 27 of 32 |
| `vce-psych34-drafts-2.json` | Psychology (Units 3 & 4) | 300 | 0 | 34 of 37 |
| `vce-psych34-drafts.json` | Psychology (Units 3 & 4) | 0 | 205 | 34 of 37 |
| `vce12-unreviewed.json` | Biology (Units 1 & 2) | 77 | 0 | 27 of 36 |
| `vce12-unreviewed.json` | Psychology (Units 1 & 2) | 79 | 0 | 15 of 32 |

Room left under 1,000 questions a subject (exam-style questions aren't counted):

| Subject | On the site | Room left | Drafts to review | Drafts with no room |
|---|---|---|---|---|
| Biology (Units 3 & 4) | 502 | 498 | 300 | 0 |
| Psychology (Units 3 & 4) | 482 | 518 | 300 | 0 |
| Chinese Second Language (Units 3 & 4) | 319 | 681 | 0 | 0 |
| Biology (Units 1 & 2) | 1014 | 0 | 117 | 117 |
| Psychology (Units 1 & 2) | 1021 | 0 | 119 | 119 |
| English and EAL (Units 1 & 2) | 223 | 777 | 0 | 0 |

No draft uses an id that is already on the site.

No draft repeats a live question word for word.

Drafts with the same prompt as a live question but a different answer (check whether they repeat it):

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

File: `vce-chinese-sl34-drafts.json`. All 150 drafts were reviewed in December 2026: 137 are on the site under their draft ids, and 13 stay here. Each one left has a `reason` naming the question it repeats. To use one, change what it asks so that it no longer repeats that question, then import it like any other draft.

## English Units 1 & 2 drafts

File: `vce-english12-drafts.json`. All 100 drafts were reviewed in December 2026: 94 are on the site under their draft ids, and 6 stay here. Each one left has a `reason` naming the question it repeats.

## Biology and Psychology drafts

- `vce-bio34-drafts.json` and `vce-psych34-drafts.json` came from FreeCode's round 1 (18 Dec 2026).
- The `-drafts-2.json` files came from its round 2.
- `vce12-unreviewed.json` holds the Biology and Psychology 1&2 drafts left from the first big batch. They have no ids.

Ids in the other files end `-dN` and don't follow the live id scheme, so give each question a live id when it goes on the site. Some drafts still have a `batch` field: leave it out of `data/`.

## Removed drafts

The last 500 Physics and 115 Specialist Mathematics Units 1 & 2 drafts were deleted unreviewed in December 2026, because both subjects already have more than 1,000 questions. To get one of the files back, run `git checkout 7fc8e70 -- pending/<file>` with `vce-physics12-drafts.json`, `vce-physics12-drafts-2.json`, `vce-spec12-drafts-2.json` or `vce-spec12-partial-fractions-drafts.json`.
