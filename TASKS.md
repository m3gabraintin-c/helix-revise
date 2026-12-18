# Tasks reserved for freecode

**Claude: don't work on anything in this file.** These tasks are set aside for another AI (freecode). Don't pick them up in nightly runs, tracker prompts or any other work, and don't edit this file unless Tian asks. When freecode's work comes back, Claude adds it here as pull requests on Tian's word.

The full list for all three projects is `TASKS.md` in `m3gabraintin-c/main`. freecode hands work back on its own branch in that repo, one folder per task ID (for example `work/HX-01/...`), mirroring this repo's paths.

**Ground rules for every task**

- Write everything yourself. Don't copy text from textbooks, past exams or websites, and never claim a question is an official VCAA or exam-board question.
- Australian English (except GCSE Biology, which uses UK English). Plain words.
- Work from the latest default branch of the target repo. Clone it read-only: `git clone https://github.com/m3gabraintin-c/<repo>`. If a repo is private and you can't clone it, say so and stop that task.
- Keep each change to the files the task names. Don't reformat other files.
- Run the commands listed for the task and include their last lines of output in your hand-back note.
- If something in a task doesn't match what you find in the repo, stop and describe what you found rather than guessing.

---

## Helix Revise (repo `m3gabraintin-c/helix-revise`)

A static revision site: one `index.html` with inline JavaScript, question banks in `data/<subjectId>.json` (keys `Q` by subtopic slug, `X`, `T`, `DIFF`), and optional content in `content/<kind>/<subjectId>.json` that the site loads by itself. A new content file needs **no** code change, so none of these tasks touch `index.html`.

**Commands (all must pass):**

```
python3 -m pip install jsonschema
python3 scripts/validate_data.py --selftest && python3 scripts/validate_data.py
python3 scripts/helix_data.py
node --test tests/*.test.mjs
python3 scripts/verify.py
python3 scripts/build_questions.py && git status --porcelain -- questions/   # must print nothing
```

**Conventions:** maths goes in `\( \)` with every backslash doubled inside JSON (`"\\(x^2\\)"`); a bare `$` means money. Content files need no `db.py sync`. Read `CLAUDE.md` in the repo before starting; it wins over this file.

### HX-01 to HX-08: Topic notes, one subject each

Write a notes file for a subject that has none. Copy the shape of `content/notes/methods.json` and `content/notes/chem.json` exactly.

- **Files:** `content/notes/<sid>.json` and `content/notes/<sid>.check.md`.
- **Shape:** one entry per subtopic slug in `data/<sid>.json` → `Q`, every slug covered, no extra slugs. Each entry is `{"points": [...], "example": {"question": ..., "steps": [...], "answer": ...}, "watch": [...]}`. `points` are the 3 to 6 key ideas, `example` is one fully worked example, `watch` lists common mistakes.
- **Level:** match the questions already in that subtopic. Read 10 or so of them first.
- **Check file:** for every worked example with a number or algebra in it, check the answer with a short Python calculation and record one line per slug in `<sid>.check.md`, like `content/notes/methods.check.md` does. Non-numeric examples get "checked by reading".
- **Done when:** every slug has an entry, the commands above pass, and the check file has a line per slug.

| ID | Subject id (`<sid>`) | Subject |
|---|---|---|
| HX-01 | `specialist` | VCE Specialist Maths Units 3 and 4 |
| HX-02 | `general` | VCE General Maths Units 3 and 4 |
| HX-03 | `physics` | VCE Physics Units 3 and 4 |
| HX-04 | `vce-chem12` | VCE Chemistry Units 1 and 2 |
| HX-05 | `vce-bio12` | VCE Biology Units 1 and 2 |
| HX-06 | `vce-psych12` | VCE Psychology Units 1 and 2 |
| HX-07 | `vce-methods12` | VCE Maths Methods Units 1 and 2 |
| HX-08 | `gcse-bio` | GCSE Biology (UK English, GCSE level) |

Before starting one, check `content/notes/` on the latest default branch: if the file already exists, skip that ID and say so.

### HX-09: Glossaries for five subjects

- **Files:** `content/glossary/vce-chem12.json`, `content/glossary/vce-bio12.json`, `content/glossary/vce-psych12.json`, `content/glossary/physics.json`, `content/glossary/gcse-bio.json`.
- **Shape:** copy `content/glossary/chem.json`: `{"terms": [{"term": ..., "aliases": [...], "def": ...}]}`. Terms in lower case unless they are proper nouns or symbols. `aliases` holds plurals and other spellings that appear in that subject's questions.
- **What to include:** 80 to 150 terms per subject, taken from words that actually appear in that subject's questions in `data/<sid>.json`. One or two plain sentences per definition, at the subject's level.
- **Done when:** five files exist, no term or alias is duplicated within a file, every term appears at least once in that subject's question text (write a quick script to confirm and include its output), and the commands above pass.

### HX-10 to HX-12: Draft practice questions (go to `pending/`, never `data/`)

Drafts are reviewed by Tian before they reach the live bank, so they go in `pending/` only. Read `pending/README.md` first and copy the shape it describes.

- **File:** `pending/<sid>-drafts.json`.
- **Formats** (same as `data/`): multiple choice `[id, 0, prompt, options, answerIndex, explanation, higherOnly]`, written `[id, 1, prompt, answer, explanation, higherOnly]`.
- **Ids:** `<sid>-d<n>`, numbered from 1, so they can't clash with live ids.
- **Spread:** roughly even across that subject's subtopic slugs; about two thirds multiple choice, one third written. Every explanation says why the right answer is right and, for multiple choice, why the most tempting wrong option is wrong.
- **Done when:** the file holds the number of questions in the table, each is tagged with a real subtopic slug, no prompt repeats an existing question in `data/<sid>.json`, and the commands above still pass.

| ID | `<sid>` | Subject | Drafts wanted |
|---|---|---|---|
| HX-10 | `vce-bio34` | VCE Biology Units 3 and 4 | 300 |
| HX-11 | `vce-psych34` | VCE Psychology Units 3 and 4 | 300 |
| HX-12 | `vce-physics12` | VCE Physics Units 1 and 2 | 300 |
