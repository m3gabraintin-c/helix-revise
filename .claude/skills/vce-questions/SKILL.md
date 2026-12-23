---
name: vce-questions
description: Draft new Helix Revise questions in the exact data/ format, maths checked with SymPy and LaTeX render-checked, into pending/ for review. Use when asked to write, draft or add questions for a subject or subtopic.
---

# Writing questions for Helix Revise

New questions go to `pending/` as drafts. **Never edit `data/`, `db/` or `questions/` while drafting**: a person reviews drafts before they go live, and merging is a separate step.

## 1. Read before writing

1. Find the subtopic: `data/index.json` → `S` (subject → topics → subtopics, `[slug, name, tripleOnly]`). Write only for subtopics that exist.
2. Open `data/<subjectId>.json` and read **at least two questions from the target subtopic** (`Q[slug]`), one multiple choice and one written if both exist, plus their `T` entries. Match them: the "Technology-free." / "CAS active." prefix the maths subjects use, Unicode maths (`x²`, `−`, `√`) or `\( \)` LaTeX (whichever that subtopic uses), sentence length, Australian spelling.
3. Read every question in the subtopic before writing, so nothing you draft repeats one (same numbers with new wording counts as a repeat).
4. If the subject has `DIFF` entries, look at a few ratings (`[level 1–3, predicted % correct, …]`) to pitch the difficulty. Don't write `DIFF` for drafts; ratings come from the difficulty pipeline after merge.
5. If `study-designs/<id>.json` exists, find the dot point the subtopic covers and write to it.

## 2. The format

Each draft is `{"slug": …, "q": …, "t": …, "verify": […]}`:

- `q` is the row exactly as it would sit in `Q[slug]`:
  - multiple choice: `[id, 0, prompt, [options], answerIndex, explanation]`
  - written: `[id, 1, prompt ending "(n marks)", model answer with "[1]" after each mark, common-mistake note]`
  - multi-part: an object; copy the shape of an existing one in the same subject.
- `t` is its `T` entry: `[type, marks, minutes]`, type from `recall concept calc apply data eval proof design text write read lang speak` (or a list for multi-part). MCQ is 1 mark, 1.5 min; written is about 1.5 min a mark.
- Ids reuse the subtopic's stem and continue its numbering (for example `vce-spec12-pp-55` after `-pp-54`). A new stem fails validation. `-cN` ids are challenge items; don't use them.
- `verify` (maths, required whenever an answer is computed): SymPy checks the reviewer can re-run, `[{"expr": "apart((5*x + 7)/((x + 1)*(x + 2)), x)", "equals": "2/(x + 1) + 3/(x + 2)"}]`. Check the final answer and every distractor you claim comes from a specific mistake.

Rules from `CLAUDE.md` that apply to every question:
- Original questions only. Never label one as a VCAA question.
- Vary the correct option's position and keep distractors about as long as the answer. Each distractor comes from a real mistake, named in the explanation.
- LaTeX goes in `\( \)` or `\[ \]` with every backslash doubled in JSON. `$` is money, never maths.
- English quotations must be exact; in-copyright texts get short, few quotes or none. Literature uses public-domain passages only.
- Pictures only as a multi-part `info` piece's `diagram` with alt text (see README "Contributing").

## 3. Check

1. Run the SymPy check for every computed answer as you write (`python3 -c "import sympy as s; x=s.symbols('x'); print(s.apart(...))"`). If SymPy disagrees, fix the question, not the check.
2. Write the drafts to `pending/<subjectId>-<short-topic>-drafts.json` (a JSON list) and run:

   ```bash
   python3 .claude/skills/vce-questions/check_drafts.py pending/<file>.json
   ```

   It checks the row format against `schema/subject.schema.json`, the subtopic, id stem and uniqueness, `T`, "(n marks)" against `t`, distinct options, `$` maths and balanced delimiters, re-runs every `verify`, and renders all LaTeX with the site's KaTeX (0.19.1, strict). For the KaTeX step install it first if it isn't there: `npm i --no-save katex@0.19.1`. Fix everything it reports and run it again until it says `all drafts pass`.
3. Add a short section to `pending/README.md`: file, count, subtopic, how the answers were checked. Then run `python3 scripts/pending_report.py --write` to refresh its tables.

## 4. Hand over

Commit the drafts file and the README section on a branch and open a PR. In the PR, list each draft's id with one line on what it tests and which distractor comes from which mistake. Don't merge drafts into `data/` yourself unless asked; when asked, follow CLAUDE.md "Changing questions" (insert before the subtopic's `-cN` items, drop `verify`, add `t` to `T`, then `db.py sync`, `build_questions.py`, `verify.py`, `validate_data.py`).
