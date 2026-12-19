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

## English Units 1 & 2 drafts

File: `vce-english12-drafts.json`, 100 drafts in the same `{slug, q, t}` shape as the Chinese drafts. None are on the site yet.

| Subtopic | Drafts | Ids |
|---|---|---|
| argument (language analysis and persuasive techniques) | 35 MCQ, 10 written | vce-english12-argument-a11–a55 |
| crafting | 15 MCQ, 10 written | vce-english12-crafting-w7–w31 |
| burial-rites-essays (text response skills) | 15 MCQ, 15 written | vce-english12-burial-rites-e4–e33 |

Every passage and excerpt is original and short. The Burial Rites items test essay skills (contentions, topic sentences, unpacking prompts) and refer to the novel without quoting it. MCQ options are shuffled with `random.Random(id)`. No prompt is more than 75% similar to an existing one. Still to review: accuracy of the Burial Rites details, and mark values (written items are 2 or 3 marks).

## FreeCode round 1 drafts (added 18 Dec 2026)

Also unreviewed and not on the site, one object per question in the same format: `vce-bio34-drafts.json`, `vce-psych34-drafts.json` and `vce-physics12-drafts.json` (300 each). Their ids end `-dN` and don't follow the live id scheme, so give each one a live id with the subject's existing prefix when it moves into `data/`.
