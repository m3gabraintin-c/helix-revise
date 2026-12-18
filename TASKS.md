# Tasks reserved for freecode (round 2)

**Claude: don't work on anything in this file.** These tasks are set aside for another AI (freecode). Don't pick them up in nightly runs, tracker prompts or any other work, and don't edit this file unless Tian asks. When freecode's work comes back, Claude reviews it and adds it to the projects as pull requests on Tian's word.

Round 1 (HX-01 to HX-12, PL-01 to PL-03, ST-01 to ST-04) is finished: its work was reviewed on 18 Dec 2026 and added to the projects. Don't redo any of it. Round 2 task IDs carry on from where round 1 stopped.

The full list for all three projects is `TASKS.md` in `m3gabraintin-c/main`.

**Handing work back.** Put each task's files in `m3gabraintin-c/main` under `work/<task ID>/`, mirroring the target repo's paths (for example `work/HX-13/content/glossary/methods.json`). A branch of `main` or a zip uploaded to `main` both work. Add `work/<task ID>/NOTE.md` with: what you did, the commands you ran with their last lines of output, and anything you skipped or weren't sure of, with the reason.

**Ground rules for every task**

- Write everything yourself. Don't copy text from textbooks, past exams or websites, and never claim a question is an official VCAA or exam-board question.
- Australian English (except GCSE Biology, which uses UK English). Plain words.
- Work from the latest default branch of the target repo. Clone it read-only: `git clone https://github.com/m3gabraintin-c/<repo>`. If a repo is private and you can't clone it, say so and stop that task.
- Keep each change to the files the task names. Don't reformat other files.
- Run the commands listed for the task and put their last lines of output in your NOTE.md.
- If something in a task doesn't match what you find in the repo, stop that task and describe what you found rather than guessing.
- Partial work is fine. Hand back what you finished and list what's left; don't pad to hit a number.

---

## Helix Revise (repo `m3gabraintin-c/helix-revise`)

A static revision site: one `index.html` with inline JavaScript, question banks in `data/<sid>.json` (keys `Q` by subtopic slug, `X`, `T`, `DIFF`), and optional content in `content/<kind>/<sid>.json` that the site loads by itself. None of these tasks touch `index.html`.

**Commands (all must pass with your files in place):**

```
python3 -m pip install jsonschema
python3 scripts/validate_data.py --selftest && python3 scripts/validate_data.py
python3 scripts/helix_data.py
node --test tests/*.test.mjs
python3 scripts/verify.py
python3 scripts/build_questions.py && git status --porcelain -- questions/   # must print nothing
```

**Conventions:** maths goes in `\( \)` with every backslash doubled inside JSON (`"\\(x^2\\)"`); a bare `$` means money. Read `CLAUDE.md` in the repo before starting; it wins over this file.

**Don't touch** (other work is already under way on these): English and Chinese subjects (`vce-english12`, `vce-english34`, `vce-chinese-sl34`), `content/answers.json`, hints and notes for `vce-spec12`, `vce-physics12`, `vce-bio34` and `vce-psych34`, glossaries for `vce-bio34` and `vce-physics12`, and partial-fractions questions for `vce-spec12`. Before starting a task, check the target file doesn't already exist on the latest default branch; if it does, skip that part and say so.

### HX-13 and HX-14: Maths glossaries

- **Files:** `content/glossary/<sid>.json`, one per subject below.
- **Shape:** copy `content/glossary/chem.json`: `{"terms": [{"term": ..., "aliases": [...], "def": ...}]}`. Terms in lower case unless they're proper nouns or symbols, sorted, no duplicates. `aliases` holds plurals and other spellings that appear in the questions.
- **What to include:** 80 to 150 terms per subject, taken from words that actually appear in that subject's questions in `data/<sid>.json`. Definitions are one or two plain sentences, 25 words at most, at the subject's level. A definition doesn't use its own term.
- **Done when:** every term or one of its aliases appears as a whole word in at least one question of that subject (include the output of the script you used to check), and the commands pass.

| ID | `<sid>` values | Subjects |
|---|---|---|
| HX-13 | `methods`, `specialist`, `general` | VCE Maths Methods, Specialist Maths and General Maths, Units 3 and 4 |
| HX-14 | `vce-methods12`, `vce-spec12` | VCE Maths Methods and Specialist Maths, Units 1 and 2 |

### HX-15 and HX-16: Hints for multi-part questions

Each part of a multi-part question can have a one-line hint that shows before the student looks at the answer. `content/hints/chem.json` and `content/hints/methods.json` are finished examples; read `content/CHECK-hints-glossary.md` for how they were made.

- **Files:** `content/hints/<sid>.json`, one per subject below.
- **Keys:** `"<question id>#<n>"`. The multi-part questions are the dict items inside `data/<sid>.json` → `Q` plus every item in `X`. `n` counts only the pieces whose `kind` is `"part"`, from 0, in order. Every real key must be present and no extra keys.
- **Each hint:** 35 words or fewer. It names the method, formula or idea to use and never states the result. Write it after reading the part, its answer and worked steps, and the info pieces before it.
- **Done when:** a script confirms the keys match exactly (include its output), no hint has a `$`, and the commands pass.

| ID | Subject and hints needed |
|---|---|
| HX-15 | `general` 43, `specialist` 32, `vce-methods12` 34 (109 in all) |
| HX-16 | `physics` 39, `vce-bio12` 34, `vce-chem12` 35, `vce-psych12` 32 (140 in all) |

### HX-17 to HX-31: Marking notes for written questions

Many written questions have an empty explanation (index 4 of a written item `[id, 1, prompt, answer, explanation, higherOnly]`). The site shows the explanation under the model answer while the student marks their own work, so it should help them mark fairly. Look at the filled ones in `data/chem.json` and `data/general.json` for the style.

- **Don't edit `data/`.** Question data has to be synced into the repo's database, which Claude does on review. Instead hand back `work/<ID>/explanations/<sid>.json`, a JSON object mapping each question id to its new explanation.
- **Which questions:** written items in `data/<sid>.json` → `Q` whose explanation is `""`, in the subtopics the table gives (subtopics in the order they appear in `Q`).
- **Each explanation:** 20 to 60 words. Say what earns each mark (the model answer's `[1]` markers show the split), the working for a calculation, and the most common way students lose a mark. Don't repeat the model answer word for word. Don't change the prompt or answer. If a model answer looks wrong, leave that question out and list it in NOTE.md with the reason.
- **Done when:** every id in your file is a written question in that subject with an empty explanation today, every such question in your range is covered (or listed in NOTE.md), and a script confirms both (include its output).

| ID | `<sid>` | Range | Questions |
|---|---|---|---|
| HX-17 | `vce-bio12` | first 17 subtopics (up to, not including, `vce-bio12-malfunctions-of-homeostasis`) | 178 |
| HX-18 | `vce-bio12` | from `vce-bio12-malfunctions-of-homeostasis` to the end | 166 |
| HX-19 | `vce-chem12` | first 17 subtopics (up to, not including, `vce-chem12-thermoplastics-thermosets-and-the-circular-economy`) | 168 |
| HX-20 | `vce-chem12` | from `vce-chem12-thermoplastics-thermosets-and-the-circular-economy` to the end | 156 |
| HX-21 | `vce-methods12` | first 13 subtopics (up to, not including, `vce-methods12-unit-circle-and-exact-values`) | 189 |
| HX-22 | `vce-methods12` | from `vce-methods12-unit-circle-and-exact-values` to the end | 189 |
| HX-23 | `vce-psych12` | first 12 subtopics (up to, not including, `vce-psych12-stereotypes-prejudice-and-discrimination`) | 176 |
| HX-24 | `vce-psych12` | from `vce-psych12-stereotypes-prejudice-and-discrimination` to the end | 164 |
| HX-25 | `gcse-bio` (UK English) | first 49 subtopics (up to, not including, `treating-cardiovascular-disease`) | 196 |
| HX-26 | `gcse-bio` (UK English) | from `treating-cardiovascular-disease` to the end | 192 |
| HX-27 | `vce-physics12` | all | 161 |
| HX-28 | `vce-spec12` | all (skip multi-part dict items) | 217 |
| HX-29 | `chem` | all | 94 |
| HX-30 | `vce-bio34` | all | 96 |
| HX-31 | `vce-psych34` | all | 99 |

Counts are from 18 Dec 2026. If the repo has moved on, cover what's empty when you start and say so.

### HX-32 to HX-36: Draft practice questions (go to `pending/`, never `data/`)

Drafts are reviewed before they reach the live bank, so they go in `pending/` only. Read `pending/README.md` first. Round 1's drafts are in `m3gabraintin-c/main` under `for-projects/helix-revise/freecode-round-1/pending/`; don't repeat any of their prompts either.

- **File:** `pending/<sid>-drafts-2.json`, a JSON list of objects.
- **Multiple choice:** `{"slug", "id", "type": "mcq", "prompt", "options" (4 strings), "answer_index", "explanation"}`. Spread the correct answer evenly over A to D.
- **Written:** `{"slug", "id", "type": "written", "prompt", "model_answer", "explanation"}`, with the marks in the prompt (for example "(2 marks)") and `[1]` markers in the model answer. No `options` or `answer_index` on written items, and no keys set to `null`.
- **Ids:** `<sid>-d<n>`, numbered on from the table's starting number, so they can't clash with round 1 or live ids.
- **Spread:** roughly even across the subject's subtopic slugs, about two thirds multiple choice. Every explanation says why the right answer is right and, for multiple choice, why the most tempting wrong option is wrong.
- **Done when:** the file holds the number in the table, every slug is real, no prompt repeats a live question or a round 1 draft, and the commands still pass.

| ID | `<sid>` | Subject | Drafts wanted | First id |
|---|---|---|---|---|
| HX-32 | `vce-spec12` | VCE Specialist Maths Units 1 and 2 (no partial fractions) | 260 | `vce-spec12-d1` |
| HX-33 | `vce-physics12` | VCE Physics Units 1 and 2 | 200 | `vce-physics12-d301` |
| HX-34 | `vce-bio12` and `vce-psych12` | VCE Biology and Psychology Units 1 and 2 | 40 each | `<sid>-d1` |
| HX-35 | `vce-bio34` | VCE Biology Units 3 and 4 | 300 | `vce-bio34-d301` |
| HX-36 | `vce-psych34` | VCE Psychology Units 3 and 4 | 300 | `vce-psych34-d301` |

For HX-34, put each subject in its own file (`pending/vce-bio12-drafts-2.json` and `pending/vce-psych12-drafts-2.json`) and check `pending/vce12-unreviewed.json` for repeats as well.
