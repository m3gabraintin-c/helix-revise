# Helix Revise

[![CI](https://github.com/m3gabraintin-c/helix-revise/actions/workflows/ci.yml/badge.svg)](https://github.com/m3gabraintin-c/helix-revise/actions/workflows/ci.yml)

A free, independent revision site, built as one static page with no build step.

**Live site: https://m3gabraintin-c.github.io/helix-revise/** · Found a wrong answer? [Report it](https://github.com/m3gabraintin-c/helix-revise/issues/new).

## What's inside

Topic-by-topic practice quizzes for:

- **VCE Units 3 & 4:** Mathematical Methods, General Mathematics, Specialist Mathematics, Chemistry, Physics, Biology, Psychology, English and EAL, Chinese Second Language, Legal Studies, Business Management, Economics, Health and Human Development, Foundation Mathematics, Literature
- **VCE Units 1 & 2:** Chemistry, Biology, Psychology, Mathematical Methods, Specialist Mathematics, Physics, English and EAL

Each subject is split into topics and subtopics. Each subtopic shows its mastery level (Not started, Not enough data yet, Beginning, Developing, Secure or Mastered), and each topic shows how many of its subtopics are Secure or better, out of all the subtopics in the topic header. You can quiz one subtopic at a time or use **Build a quiz** to mix several. Progress is stored only in your browser (`localStorage`). Nothing is sent to a server.

**Searching questions**: `#search?q=<words or id>&s=<subject id or all>` searches question text (prompts, options, multi-part info and parts) and ids, with results grouped by subtopic and a link to practise each one. The header search box offers it as its last suggestion. Only the chosen subject is searched; "All subjects" fetches every subject file first. The matching is `qsFind` in `js/search.js` between `/* <qsearch> */` and `/* </qsearch> */`, tested in `tests/search.test.mjs` (including a speed check over every question).

**Flashcards** (`#cards-<subjectId>`, linked from the page of each subject that has a glossary): a round shows up to 20 terms, one at a time. Turn the card over to see the definition, then mark it **Knew it** or **Didn't know it**. A missed card comes back after three others in the same round. After that the dates come from the same review ladder as the questions (`reviewSchedule`): a card missed and then known is due the next day, a card known at first sight is due in three days, and each time a due card is known it waits longer. A round has missed cards first, then the most overdue, then up to 10 new ones in glossary order. Answers are stored in `helix-cards-v1` as `{ subject: { term: [[time, knew], …] } }`, kept back to the latest miss, and are part of the backup. The order rules are in `js/flashcards.js` between `/* <flashcards> */` markers, tested in `tests/flashcards.test.mjs`; `tests/e2e/flashcards.test.mjs` does a round by keyboard and offline. A new glossary needs its subject id in `GLOSSARY_SIDS` in `js/content.js`.

**Backing up progress**: because progress lives only in one browser, clearing the browser's data or switching phones loses it. **Settings** (`#settings`) has a **Download backup** button that saves every `helix-` key from `localStorage` to a `helix-revise-backup-YYYY-MM-DD.json` file. **Restore from a backup** checks the file (a Helix Revise backup under 20 MB, with only `helix-` keys and string values), refuses files written by a newer backup format (`version` above `BK_VERSION`), asks for confirmation, then merges the backup into the progress on the device and reloads the page. Merging loses nothing on the device: activity history and mistake records are combined without duplicates, the better score wins, the error log, exam dates, subject list, flashcard answers and mastery snapshots are combined (an error log entry or mistake record held in both keeps the more recent copy, and a note is never dropped), and single settings (theme, goal, reading options) keep the device's value. The check and the merge are `backupCheck` and `backupMerge` in `js/settings.js`, between `/* <backup-check> */` and `/* </backup-check> */`, and `tests/backup.test.mjs` covers them.

**Backup reminder**: when someone has answered at least 100 questions and hasn't downloaded a backup in the last 30 days (or ever), the home page shows a note under the Today card with a **Download backup** button. **Dismiss for 30 days** hides it for that long. It's only on the home page, so it never shows during a quiz. The dates of the last backup and the last dismissal are in `helix-backup-v1`, and Settings shows the last backup's date. The rule is `backupDue` in `js/backup-note.js`, between `/* <backup-note> */` markers, tested in `tests/backup-note.test.mjs`.

**Shared quizzes:** after building a quiz, choose **Share this quiz** to get a link (up to 30 questions). The question ids are stored in the link itself (`#share=…`), so anyone can open the same quiz with no account and nothing sent to a server. Exam-style questions are not included, and questions that have since been removed are skipped with a note. When a shared quiz ends, **Share your score** lets a friend try to beat it.

**Printable worksheets:** on the first question of any quiz, **Print this set as a worksheet** opens `#print=…` (up to 50 question ids in the link). It shows the questions numbered with their marks, tables and diagrams, answer lines for written parts and a Name/Date line, then the answers and explanations on a separate A4 page. The site header, footer and buttons are hidden when printing. The layout is `worksheetHtml` in `js/print.js`, between `/* <worksheet> */` and `/* </worksheet> */`, and `tests/worksheet.test.mjs` covers it.

Question types:

- **Multiple choice**, marked instantly, with an explanation.
- **Written**, where you compare your answer with a model answer and its explanation, then mark yourself.
- **Auto-marked answers.** Written questions and multi-part parts whose answer is a single number, exact value or expression (listed in `content/answers.json`, made by `scripts/extract_answers.py`) show a number box and a Check button instead of a free-text box. Checking accepts decimals, fractions, `3.2×10^-4`, `%` and `$`, and counts an answer correct if it is within the tolerance in that file (set from the decimal places or significant figures of the model answer; an exact whole number in a maths subject has to match exactly). A wrong unit only adds a gentle note and never changes the mark. The mark goes through the same path as self-marking, and a small "Mark it myself instead" link on written questions falls back to self-marking in case the answer was misread. For a part, Check shows the solution and fills in the marks (full marks if correct, 0 if not) and you can still change them. Questions with no entry stay self-marked, and so does everything when the page is opened from a file, because the answers file cannot be loaded. On phones and tablets (coarse pointer) a row of keys above the box inserts `−`, `.`, `/`, `×10^`, `^`, `%` (and `$` for money) at the cursor. Some maths questions (derivatives, antiderivatives, finding f(x), tangent and line equations) take an algebraic answer instead: the entry is `{"expr": ...}` (plus `"anti": true` for an antiderivative, where any constant is accepted), and Check accepts anything equivalent, such as `2(x+1)` for `2x + 2`, by evaluating both at 16 sample points. The parser is a few dozen lines inside the `<automark>` block, with no library. `extract_answers.py` only picks questions that don't ask for a particular form, since an unfactorised answer would also be accepted. Exact values (fractions, surds, multiples of π, logarithms) are stored as `{"expr": "3√2", "vars": []}`. With `"exact": true`, because the question asks for an exact value, any equal form counts and a decimal is marked wrong with a note. Otherwise the entry has a `tol` and a decimal to three significant figures is fine too. Typing the question back in, such as `sin(π/3)`, isn't accepted. A label (`x =`, `f(x) =`) may be typed in front of any answer, and `sin⁻¹` means the inverse function. For a worked answer the script reads the last statement, and only when the question asks for one thing and gives no marks for explaining, proving or sketching. Questions it can't judge are in its `SKIP` list with the reason.
- **Multi-part** (SAC-style, inside a subtopic quiz): a short context followed by parts a, b, c… Each part has a model answer, a worked solution whose steps show the marks they earn, and a common mistake. You give yourself the marks you earned for each part.
- **Exam-style** (listed at the bottom of each subject page): long multi-part questions where one context runs through several topics, like the extended-response section of a VCE exam. Each opens on its own page (`#x-<id>`), and **Full exam-style test** (`#test-<subject>`) puts all of a subject's exam-style questions on one page. Each page has an optional **Timed mode**: reading time (15 minutes on a full test; on a single question min(15, max(2, ceil(writing minutes ÷ 6)))) with answers and solutions locked, then writing time (the questions' estimated minutes added up, rounded up to the minute), with a sticky countdown that announces 5 minutes left and time's up. Plain practice stays the default, and a part's worked solution can be shown one step at a time. The results show marks by question and which subtopics lost marks. Every VCE maths and science subject, plus Biology and Psychology (Units 1 & 2 and Units 3 & 4), has six, two of them Challenge questions; Units 3 & 4 Mathematical Methods has seven. English and EAL and Chinese Second Language keep their long tasks (essays, argument analysis, reading passages, writing tasks) inside their subtopics instead.
- **Challenge** questions are harder than the rest and carry a Challenge tag wherever they appear. Every subtopic ends with one, every subject ends with a **Challenge questions** topic holding a 10-question Challenge set, and every subject with an exam-style section has two Challenge exam-style questions (880 challenge questions in all).

**Marking points.** After the model answer, a written question worth 2 or more marks shows one marking point for each mark. The student ticks the points their answer made and saves the mark (**Made all** and **Made none** do it in one click). The points missed are kept in the error log and mistake analysis. The points live in `content/points/<subjectId>.json` as `{ "<question id>": ["point", …] }`, and `scripts/validate_data.py` checks there is one for each mark in `T`. They were taken from the marks shown in each model answer or explanation, or written from it, so they are labelled as AI-written. If a question has no points, or the file can't be loaded, it falls back to **Got it** / **Missed it** for 1 mark. Auto-marked questions don't use them.

Scores are counted in marks: a multiple-choice or auto-marked question is worth 1 mark, a written question one mark for each marking point, and a multi-part question the sum of its parts. In a subtopic's progress bar every multiple-choice or written question still counts as 1, and only once all its marks have been earned (`coverMarks` in `js/activity.js`, tested in `tests/points.test.mjs`).

**Sprints**: subtopic quizzes and Build a quiz run as short sprints. The default is 10 questions; before the first answer you can choose 5, 10, 20 or All (remembered in `localStorage` under `helix-sprint-v1`). A multi-part question counts as one question. Quizzes started from the dashboard, error log or mistake analysis keep the length of the list they were given. The summary screen shows marks, time taken, the weakest subtopic and, for each subtopic practised, mastery before and after (shown as "about 55 → about 60", or "Not enough answers yet"). **One more sprint** draws the next questions from the same pool, preferring ones not yet answered this session, then ones answered wrongly. A subtopic's best score is not set from a partial sprint. Instead, after any subtopic quiz its progress bar is raised to the marks of the distinct questions in that subtopic you have ever answered fully right, out of the subtopic's full marks, so the bar reads "how much of this subtopic you have got right" and only rises. A full run (All) still records its own best score. Sprints also count towards the dashboard, error log, mistake analysis and mastery. Developers: `runQuiz` takes `opts.onDone({ got, of, n })`, called once on the results screen, and `opts.ordered` to keep the given question order.

**Focus mode**: while a quiz question is on screen the site header and footer are hidden, leaving a slim bar with a **Leave quiz** link and a progress bar ("Question 4 of 10"). The header returns on the summary screen and on any page change. The search shortcuts (`/`, Ctrl/⌘+K) do nothing during a quiz question. A correct answer gets a brief pulse (off when your device asks for reduced motion).

**Keyboard shortcuts**: in any quiz, 1–9 or A–I choose an option, R shows the model answer (Ctrl/⌘+Enter while typing in the answer box), on a multi-part question R shows the full worked solution and N the next step, 1–9 tick a written answer's marking points and Enter then saves the mark, G and M mark it as got it or missed it (every point, or none), and Enter goes to the next question. On a flashcard, Space, Enter or R shows the definition, and G and M mark it. A hint under each question lists the keys for its type; it is hidden on touch screens. Anywhere on the site, `/` or Ctrl/⌘+K jumps to the search box in the header, which finds subjects, topics, subtopics and exam-style questions by name; ↑/↓ move through the results, Enter opens one and Esc clears it. The full list is under the dashboard (`#dashboard`).

**Pick up where you left off**: once you have answered a question, the home page links to the subtopic of the last question you answered and, when questions are due for revision, offers to practise them.

**Question info**: under every question a row of summary chips shows its marks, estimated time, exam relevance and main question type, and a collapsible "More about this question" panel below gives six things:

- **Topic**: the subtopic the question tests, linked to its quiz, and its topic. Exam-style questions list every subtopic their parts test.
- **Marks**: the marks it would be worth in an exam. This is 1 for multiple choice and the sum of the parts for multi-part questions. For written questions it is an estimate, taken from the "(n marks)" in the prompt where there is one. Chinese conversation questions are marked as a whole.
- **Estimated time**: roughly the exam's pace per mark, plus reading time for long stimulus material.
- **Exam relevance**: how often the subtopic comes up (High, Medium or Low) and how close the question is to the exam's format, for example "Multiple choice, as in Exam 2 Section A". For Units 1 & 2, which have no external exam, it says how central the subtopic is and how much Units 3 & 4 build on it.
- **Prerequisites**: earlier subtopics, linked, sometimes from the Units 1 & 2 subject, plus any outside knowledge needed.
- **Question type**: one or more of recall, conceptual, calculation, application, data analysis, evaluation, proof, investigation design, text analysis, extended writing, reading comprehension, language use and speaking.

**Not in the current course**: five subtopics cover content the current study design leaves out (Newton's laws, friction and momentum in Specialist Mathematics; simultaneous equations using matrices in General Mathematics; polarisation in Physics). They're listed in `OFF_COURSE` in `js/data.js`. The label shows on the subject page, on the subtopic's quiz page, and in place of exam relevance under each question. Their questions still count towards progress and mastery, but not exam readiness.

Marks, times and relevance are estimates, not predictions. Question types were tagged by rules and checked by sampling, so a few may be debatable; corrections are welcome.

**Error log** (`#errors`): every question, or part of a multi-part question, where you lose marks is saved automatically (this can be switched off). For each entry you can pick what went wrong and write a note to yourself, practise the open entries again as a quiz, and tick them off as resolved. Questions you got right can be added by hand. The log and the best scores are saved one entry at a time on top of what is stored, so two open tabs never undo each other. The log lives in `localStorage` under `helix-errors-v1`.

**Mistake analysis** (`#mistakes`, a tab beside the error log): every attempt that loses marks is recorded automatically with its subject, topic and subtopic, whether or not the error log is on.

Straight after a wrong answer, a panel asks what went wrong. The student can pick any number of these seven categories, or none, and add to them at any time:

- conceptual misunderstanding
- knowledge or formula recall
- application error
- calculation or algebra error (not offered in English or Chinese)
- question interpretation
- time management
- incomplete answer

They can also add optional details:

- **Any question:** what confused them.
- **Multiple choice:** why they chose that option. The option chosen is recorded automatically.
- **Written questions:** their answer side by side with the model answer's points. The marking points they missed are listed; a question without marking points asks where they got stuck instead.
- **Multi-part questions:** which step of the worked solution they got stuck on. Each part that lost marks has its own panel.

The page shows:

- the most frequent categories (a mistake can count towards several);
- mistakes by subject and by topic;
- recurring mistakes (the same question wrong more than once, and the same category in the same subtopic);
- questions still to get right, with a practice button;
- questions corrected on a later attempt;
- the wrong options chosen, with repeats flagged;
- the full mistake history, which can be filtered to unclassified mistakes and classified there.

Everything can be filtered by date, subject and topic.

Records live in `localStorage` under `helix-mistakes-v1` and are never deleted by the site, so the history is kept. Only the oldest are dropped, past 3,000 records, and only the newest 300 keep the student's own working. The first time the page loads, it imports what is already on the device:

- incorrect answers from the activity history;
- error log entries, with their old single reason mapped to a category (for example "Wrong method or formula" becomes "Application error"), plus their chosen option and working.

Writes merge with what is stored (the later edit wins), so two open tabs never undo each other.

**Dashboard** (`#dashboard`): a personal overview built from what is saved on the device:

- **Overall performance**: questions completed, overall accuracy (marks got out of marks answered, including self-marked answers), study time, subjects practised, and accuracy for each of the last eight weeks.
- **Subject overview**: for each subject practised:
  - accuracy;
  - mastery and exam readiness, both from the topic mastery engine below;
  - coverage: the share of the subject's marks you have shown you can get;
  - questions in the last seven days;
  - mastery for each topic.
- **Topic mastery**: practised subtopics grouped as Beginning, Developing, Secure, Mastered or Not enough data yet. Each shows a rounded score with a likely range, its reliability, and its change since last week. Each also carries a text level: the engine's own level, or Not started (no attempts) or Not enough data yet.
- **Milestones**: six badges (first quiz finished, 100 questions answered, first subtopic Secure, first subtopic Mastered, a whole topic Mastered, studied on 7 different days). They are worked out from the history on each visit, with nothing new stored; unearned badges say "Not yet".
- **Difficulty analysis**: accuracy on easy, medium and difficult questions against the typical success rate, once the difficulty ratings (`DIFF` in the data files) are on the site.
- **Recent activity**: recent questions, recent questions that lost marks, and completed quizzes and exam pages.
- **Recommended next steps**: the weakest subtopics, questions due for revision, and suggested practice. Every question comes back for review a day later, then after 3, 7, 14 and 30 days each time it is right when due; losing marks starts it again at a day.

A figure only shows once it has enough data behind it; otherwise the page says how much more is needed:

| Figure | Minimum |
|---|---|
| Accuracy | 10 marks |
| A week in the trend | 10 marks |
| A subtopic rating | 6 marks from 3 different questions |
| A difficulty band | 10 marks |

The history behind it is in `localStorage` under `helix-activity-v1`. It holds one row per marked question or part (question, subtopic, marks, seconds and session) and one row per finished quiz or exam page. Study time counts only while a question is on screen and the tab is visible, capped at three times the question's estimated time. Writes are batched, and each write adds to what is already stored, so two open tabs do not undo each other. Nothing is sent anywhere, and the history can be deleted from the bottom of the dashboard. History starts when this version is first opened, so earlier quizzes count towards mastery but not towards accuracy, time or trends.

**Subject stats** (`#stats-<subjectId>`, linked from each subject page): accuracy and attempts for every practised subtopic over the last 7 days (or 30, with `?days=30`), as a bar list with the numbers beside each bar, grouped by topic. Accuracy is marks gained over marks available; an attempt is one marked question or part. Above the list, the three weakest subtopics of the last 30 days (lowest accuracy among those with at least 3 attempts; ties go to the one with more attempts) each have a **Practise** button. It reads the same `helix-activity-v1` history, so answers from before that history began don't count. The maths is `subtopicStats` and `weakestSubtopics` in `js/stats.js`, between `/* <subject-stats> */` and `/* </subject-stats> */`, tested in `tests/stats.test.mjs`.

## Exam dates and the weekly plan

Settings has an **Exam dates** section with a date box for each of your subjects that has an external exam (Units 1 and 2 subjects have none). Dates are saved on the device under `helix-exams-v1` as `{subjectId: "YYYY-MM-DD"}`, and you can clear any of them. The dashboard's **Your exam plan** section then shows each exam's countdown, this week's target and progress, and the next two or three subtopics to work on. Nothing else is stored: the plan is worked out each time. Weeks left is the days to the exam divided by 7, rounded up (at least 1). The target this week is the number of subtopics not yet Secure divided by the weeks left, rounded up and capped at 6, shown as sprints (one sprint per subtopic). In the final 7 days the plan switches to review: mixed sprints, focusing on weak spots. Progress counts the quizzes finished in that subject since Monday. **Add to calendar (.ics)** under the plan downloads `helix-exams.ics`, built on the device, with an all-day event for each future exam and a weekly all-day revision reminder until the day before it. Past dates are shown as finished and left out of the plan. `planSummaryHtml()` returns a one-line summary for the Today card, or an empty string when no dates are set.

## My subjects

Students usually take four to six subjects, so Settings has a **My subjects** section where you tick yours. Once you have, the home page, subjects list, header search, dashboard subject cards and mastery lists, and the quiz builder's subject picker show only those subjects (each has a "Show all subjects" way out, and search falls back to every subject when nothing in yours matches). The choice is saved on the device under `helix-subjects-v1`; choosing nothing shows every subject, and links to any subject still work.

## Topic mastery

`#mastery` explains the model to students and lists every practised subtopic's figures. The engine is a block in `js/mastery-engine.js`, between `/* <mastery-engine> */` and `/* </mastery-engine> */`. It is pure: it has no page, storage or DOM, so the unit tests load it on its own. It is a transparent weighted statistical model, not machine learning:

```
M = 0.45 P + 0.25 R + 0.15 D + 0.15 K        (each 0-100)
```

- **P, performance:** recency-weighted accuracy on the subtopic.
  - An attempt's weight halves every 30 days.
  - Each different question counts once. A repeat adds only 25% of a question's weight, for at most two repeats, so drilling one question cannot inflate mastery.
  - A question counts for at most 3 marks.
  - A right answer the student says they guessed counts as half right.
- **R, delayed retention:** accuracy on attempts made at least 3 days after the subtopic was last practised. It is kept apart from immediate accuracy.
- **D, difficulty-adjusted:** P, moved up or down by how much harder or easier the questions were than one that 60% of students get right. This uses the difficulty ratings (`DIFF`).
- **K, consistency:** the share of practice days in the subtopic (days with at least 2 marks) at 60% or more.

**Smoothing and missing data:**
- Every component is Bayesian-smoothed: a Beta prior worth 5 marks at 50%, so three right answers give about 69, not 100.
- A component with no data (no delayed attempts, no ratings, or one practice day) is left out, and the other weights are rescaled. It is never counted as zero.

**When a score is shown:**
- **Not enough data:** no score until 3 different questions worth 6 marks. Repeats of a question do not count towards this.
- **Display:** scores are rounded down to a multiple of 5, with an 80% range widened to multiples of 5. They are never shown as precise numbers.
- **Levels:**

  | Level | M |
  |---|---|
  | Beginning | under 40 |
  | Developing | 40 to 59 |
  | Secure | 60 to 79 |
  | Mastered | 80 or more |

  Mastered also needs R of at least 70 and at least moderate reliability; otherwise the subtopic is capped at Secure.
- **Reliability:**
  - low: under 6 questions, or no delayed attempt;
  - moderate: from 6 questions and 1 delayed attempt;
  - good: from 12 questions, 3 delayed attempts and 3 practice days.

**Exam readiness** is separate from mastery. It covers every examinable subtopic in the course (not those labelled "Not in the current course"), weighted by its exam relevance (`DATA.M`). A subtopic without a rating counts as 0. The result is scaled from 85% to 100% by the share of answers within 1.5 times their estimated time. Units 1 & 2 have no external exam, so they show mastery only.

The engine also tracks:
- recent (21-day) and all-time accuracy;
- accuracy by question type (`DATA.T`);
- pace.

**Inputs and storage.** Every input is in the browser:

- **`helix-activity-v1`:** each attempt's marks, time and confidence, plus the number of attempts. Before a multiple-choice or written question, students can optionally say how sure they are: guessing, unsure or sure.
- **`DATA.T` and `DATA.M`:** question types, time estimates and exam weights, exported from the question database.
- **`DIFF`:** question difficulty.

Mastery is worked out again shortly after every answer, and cached until the history changes. A snapshot is saved once a day in `helix-mastery-v1` (up to 180 days), so the dashboard can show change since last week.

**Configuration.** Every weight and threshold is in `MasteryEngine.DEFAULTS`. Override them in one place, `MASTERY_CONFIG`; weights are rescaled to add up to 1.

**Tests:**

```bash
npm ci            # once: installs KaTeX for the LaTeX test
node --test tests/*.test.mjs
```

This runs the 21 mastery tests below, the maths-formatting tests, and `tests/katex.test.mjs`, which renders every `\( \)` and `\[ \]` in `data/` and `content/` with the same KaTeX version the page loads and fails on any parse error or unclosed delimiter. (The page renders with `throwOnError: false`, so without this a typo only shows up as red raw TeX in front of a student.) The mastery tests cover these properties:

- **Small samples:** smoothing, and one right answer not counting as mastery.
- **Repeats:** they do not inflate mastery or count towards enough data.
- **Accuracy:** recent and all-time are reported separately, and difficulty adjustment works.
- **Retention:** it is tracked separately, with a configurable gap.
- **Consistency and confidence:** good practice days and guessed answers count as described.
- **Weights:** configurable, and missing components are rescaled rather than counted as zero.
- **Levels and display:** Mastered needs retention, and scores are rounded with a range.
- **Recalculation:** a new attempt changes the result.
- **Long questions:** they are capped at 3 marks.
- **Tracking:** question types and pace are recorded.
- **Groups and readiness:** group mastery and exam readiness are calculated correctly.
- **Snapshots:** saved and replaced as described.

Browser smoke tests in `tests/e2e/` load the real site in Chromium (a shared quiz, a subtopic sprint and every page). They need Playwright: `npm install --no-save playwright && npx playwright install chromium`, then `node --test tests/e2e/*.test.mjs`. CI runs them as a separate job.

## Writing maths in questions

- **Unicode:** most maths is plain Unicode (x², √, ×, −, ≤), which needs nothing special.
- **Powers:** may also be typed with a caret, and the site shows them as real superscripts:
  - a bracketed group: `e^(3x)`, `(x + 1)^(−1/2)`, `∫₀^(π/2)`;
  - a single number or symbol: `x^2`, `e^x`, `10^-19`, `e^π`;
  - an explicit group: `x^{...}`.
- **Subscripts:** need the explicit form `_{...}`, for example `log_{e}(x)`, `V_{RMS}` or `x_{n+1}`. A bare underscore is shown as it is, because Biology uses it for "any allele" (`A_bb`), Psychology for a missing letter (`ch_ir`) and Chinese for blanks (`___`).
- **KaTeX:** anything inside `\( \)` or `\[ \]` is typeset by KaTeX as before; CI fails if any of it doesn't parse.
- **Code and tests:** the formatter is the `supsub` block between `/* <maths-text> */` markers in `js/helpers.js`, tested in `tests/maths-text.test.mjs`.

## Refreshers, hints and glossary

Besides the marking points described under **Question types**, three kinds of AI-written study content live in `content/` and are fetched only when a page needs them: a "60-second refresher" on subtopic pages (and after a wrong answer), a "Show a hint" button on multi-part questions and on some single questions (in Methods, Specialist and General 3&4, the 60 with the lowest predicted scores in each, spread across subtopics; in Legal Studies, Economics, Business Management, Health and Human Development, Foundation Mathematics and Literature, most of the longer written questions; in maths, science and psychology, every written question worth 3 or more marks in the 60 newest subtopics), and glossary pop-ups on key terms in questions. `content/notes/`, `content/hints/` and `content/glossary/` hold one file per subject that has them; every subtopic of every subject has a refresher, apart from the challenge sets of some subjects. Subjects without a file simply show nothing. Each is labelled as AI-written with a link to report a mistake. The matching helpers sit between `/* <content-helpers> */` markers in `js/content.js` and are tested in `tests/content.test.mjs`.

## Question files

`questions/` holds every question as Markdown, one folder per subject (`questions.md` + `answers.md`). It is generated from the question data in `data/` (see below), so after editing questions there, regenerate and check it:

```bash
python3 scripts/build_questions.py && python3 scripts/verify.py
```

The data files also have JSON Schemas in `schema/`: `catalogue.schema.json` (`data/index.json`), `subject.schema.json` (`data/<subjectId>.json`) and `answers.schema.json` (`content/answers.json`). `scripts/validate_data.py` checks every file against its schema, then checks the references between them: unique subject ids, subtopic slugs and question ids; every subtopic named in `Q`, `M`, `T` or a multi-part part exists and belongs to the right subject; `C`, `T` and `DIFF` only name real questions; the catalogue's `N`, `X`, `P` and `D` match the subject files; and every `content/answers.json` key points at a written question or at an existing part (`<id>#<n>`, counted from 0) of a multi-part question; and each list in `content/points/` has one marking point for each of its question's marks (it also prints how many questions still have none). CI runs it on every push and pull request. It needs `jsonschema`:

```bash
python3 -m pip install jsonschema
python3 scripts/validate_data.py            # validate
python3 scripts/validate_data.py --selftest # check that deliberately broken copies are caught
```

`scripts/check_maths.py` recomputes Methods, Specialist (both Units 1&2 and 3&4) and General 3&4 answers with SymPy where it can read the question. It covers derivatives, integrals, equations (including simultaneous, complex and differential ones), polynomial division, partial fractions and unknown coefficients. `scripts/check_maths_kinds.py` adds exact trig values, complex numbers, vectors, matrices, probability distributions, events, confidence intervals, statistics, recurrence relations, loans, annuities and depreciation. A question it can't read with confidence is left unchecked, never guessed. It also tries every wrong option of a multiple-choice question and lists any that fits as well. It writes `reports/maths_check.md` (possible mismatches, options that also fit, and counts of what it could and couldn't check) and never changes data. When you've read a listed question, record the verdict in `NOTES` in the script. It isn't in CI. It needs `sympy`:

```bash
python3 -m pip install sympy
python3 scripts/check_maths.py              # write reports/maths_check.md
python3 scripts/check_maths.py --selftest   # parser and handler checks on known right and wrong answers
```

## Question database and admin page

Questions and their metadata are also kept in a SQLite database. It covers:

- question types, prerequisites and exam relevance;
- study design versions and areas of study;
- source and provenance, and a marking rubric for every question;
- questions tagged to several subtopics, and a history of edits.

`db/data.sql` is the tracked copy. A local admin page (`python admin/server.py`) filters questions by every attribute and edits their metadata, refusing any change that breaks a consistency rule. **Publish to files** writes the result back into `data/` and `questions/`. See [db/README.md](db/README.md).

```bash
python scripts/db.py build && python admin/server.py
```

## Running it

No build step, but **opening `index.html` straight from the file system (`file://`) no longer works**: the page is made of JavaScript modules and loads its questions with `fetch()`, and browsers only allow both over http. Serve the folder instead:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000. (Opened as a file, the page says so and shows how to fix it.) Web fonts load from Google Fonts. Without a connection the page falls back to system fonts.

The one third-party script is [KaTeX](https://katex.org/) 0.19.1 (MIT licence), which typesets maths. It loads from the jsDelivr CDN at a pinned version with subresource integrity hashes (`KATEX` and `KATEX_FILES` in `js/maths.js`, and `KATEX` in `sw.js`); to upgrade, change the version and the three `integrity` values together. It loads on demand: `typeset` adds the stylesheet and both scripts the first time a page shows `\(` or `\[`, so pages without maths never download it (about 80 KB compressed). Without a connection the quizzes still work, but maths shows as raw LaTeX.

**First load.** A first visit to the home page downloads `index.html` and 29 of the modules in `js/` (about 95 KB compressed in all) and `data/index.json` (about 35 KB), plus web fonts. The catalogue is preloaded from the `<head>` and every module of the first load has a `modulepreload` link, so they all download alongside the page, and the font stylesheet doesn't block the first paint. Lighthouse mobile, local server with compression, median of 3: first contentful paint 1.8 s → 1.2 s, largest contentful paint 2.2 s → 2.1 s (Dec 2026, PR for tracker prompt H29). Splitting the script into modules (H30) added about 27 KB and, on the same kind of test over HTTP/1.1, moved first contentful paint from 1.3 s to 1.6 s and left largest contentful paint about the same (1.5 s to 1.6 s). Loading the other pages on demand (H44) took about 50 KB off again. With real slow-4G and CPU throttling (median of 7 runs each), first contentful paint, which is the "Loading" shell, stayed at 0.73 s, Speed Index went from 2.4 s to 2.0 s and time to interactive from 5.0 s to 4.0 s. Lighthouse's simulated first paint varied from 1.1 s to 2.4 s for the same page, so compare with `--throttling-method=devtools`.

**Pages that load on demand.** Home, subject pages and quizzes are in the first load. The dashboard, stats, flashcards, mistakes, mastery, error log, exam, search, custom quiz, print, share, settings and about pages are fetched the first time a student opens one (`LAZY` in `js/router.js`). `sw.js` stores all of them on the first visit, so they work offline without ever having been opened. If one can't load, the page says so with a **Try again** button that reloads the site.

## Links that open a practice set

Add `?subject=…&subtopic=…&n=…` to the site's address to open a practice set straight away, for example from a study planner:

| Parameter | Meaning |
|---|---|
| `subject` | Subject id, e.g. `vce-spec12`, `methods`, `vce-methods12` (required) |
| `subtopic` | Subtopic slug, with or without the subject prefix. Leave it out for a mixed set from the whole subject. |
| `n` | Number of questions, 1–50 (default 10) |

Chapter 4 of Specialist 1&2, partial fractions (10 questions):

```
https://m3gabraintin-c.github.io/helix-revise/?subject=vce-spec12&subtopic=polynomials-and-partial-fractions&n=10
```

The same, with the full slug, and a 5-question version:

```
https://m3gabraintin-c.github.io/helix-revise/?subject=vce-spec12&subtopic=vce-spec12-polynomials-and-partial-fractions&n=10
https://m3gabraintin-c.github.io/helix-revise/?subject=vce-spec12&subtopic=polynomials-and-partial-fractions&n=5
```

A 10-question Methods 3&4 mix: `?subject=methods`. The parameters are removed from the address once the set opens, so reloading or going back shows the subtopic page, not a new set. A subject, subtopic or count the site doesn't have opens Home with a short note. Subtopic slugs are the part after `#` on a subtopic's page.

## Offline use

A service worker (`sw.js`, registered from `js/offline.js` only over http(s)) makes the site work without internet after the first visit. Request by request:

- The page (`index.html`, navigations): network first, cached copy if offline, so updates arrive as soon as you are online.
- The modules in `js/`: network first too, always checked with the server, so the page never mixes modules from two versions. Offline they come from the cache.
- `data/` and `content/` JSON: stale-while-revalidate. The cached copy is served at once and refreshed in the background. A 404 (most `content/` files are optional) is never cached.
- Fonts (Google Fonts, KaTeX) and the icons and manifest: cache first.
- Precached on install: the page, its modules, `data/index.json`, the manifest and the icons. The KaTeX files are precached too when the CDN answers; if it doesn't, the worker still installs and they are cached on a later visit. Subject files are cached when first opened, or all at once with **Settings > Offline use > Download all subjects**, which also saves the glossaries for the flashcards. On a first visit the subject opened before the worker took control is fetched again through it, so it works offline without a reload.
- Nothing else is cached: no non-GET requests and no other hosts.

While the browser reports no connection, a small **Offline** tab shows at the top of the screen (also during a quiz, when the header is hidden). `tests/sw-offline.test.mjs` runs `sw.js` against a fake cache and network, and `tests/e2e/offline.test.mjs` checks the real worker in Chromium: open a subject, go offline, reload and start a set.

**Bump `CACHE` in `sw.js` (`helix-v1`, `helix-v2`, ...) whenever the precached shell assets change** (icons, manifest, KaTeX version). The page, its modules and the data refresh on their own without a bump. A new worker activates immediately and deletes older caches. `file://` still does not work, and service workers do not run there. The PNG icons come from `python3 scripts/make-icons.py`.

## Code layout

`index.html` holds the page shell and the CSS. The code is in `js/`, as plain ES modules that the browser loads directly. `js/main.js` fetches the catalogue, then imports `js/app.js`, which draws the first page. Each file starts with a line saying what it does:

- Data: `catalogue`, `data`, `content`.
- Saved progress: `progress` (scores and error log), `activity`, `attempts`, `mistakes`, `mistakes-import`.
- Marking and mastery: `marking`, `mastery-engine`, `mastery`, `plan`.
- Questions: `quiz`, `multi-part`, `mistake-panel`, `exams`, `exam-list`, `question-info`, `maths`, `shortcuts`.
- Pages: `home`, `subjects`, `custom`, `dashboard`, `dash-data`, `backup-note`, `stats`, `flashcards`, `mistakes-page`, `mastery-page`, `error-log`, `search`, `share`, `print`, `settings`, `about`.
- Everything around them: `router`, `launch`, `header-search`, `offline`, `helpers`, `format`.

A module can read a value it imports but can't assign to it. To change one, call a function from the module that owns it (for example `setProgress` in `js/progress.js`). When you add a module, add it to `MODULES` in `sw.js`, and to the `modulepreload` links in `index.html` if the first load uses it; `tests/modules.test.mjs` fails until both lists are right. Don't import a page listed in `LAZY` from a module of the first load, or it joins the first load again: put the shared part in a small module of its own, as `exam-list` and `mistake-panel` do.

## Data layout

The questions live in `data/`, per subject, and are fetched on demand:

- `data/index.json` (about 150 KB, 30 KB compressed) is the catalogue, the only data file fetched at startup. It holds `S` (subjects, topics, subtopics), `E` (how each subject words exam relevance), `F` (per-subject settings, see [Adding a subject](#adding-a-subject)), `C` (challenge-question ids), `M` (each subtopic's exam weight and prerequisites), and what the home page, subject lists, topic pages, search and progress bars need without any question: `N` (per subtopic `[question count, marks]`), `X` (per subject, a stub for each exam-style question: `[id, title, tech, marks, parts, topic slugs]`), `P` (the question-id stem, meaning the id without its trailing digits, mapped to an index into `S`, so the site can tell which subject file holds a question id from a share link or the student's history) and `D` (how many difficulty ratings exist).
- `data/<subjectId>.json` (65 KB to 580 KB each, 22 files) holds that subject's `Q` (`{slug: [question]}`), `X` (its exam-style questions, left out when it has none), `T` (`{id: [type, exam marks, minutes, topic?]}`) and `DIFF` (`{id: [stars, % correct, confidence]}`). Every `T` and `DIFF` id belongs to a question in the same file, and `tests/data-split.test.mjs` checks that.

The page loads the subject files a view needs with `ensureSubjects(ids)` (cached; a failed fetch shows a message with **Try again**). A subject, subtopic or exam page loads that one subject. The quiz builder loads the subject being built. Shared links (`#share=`) load the subjects their question ids belong to. The dashboard, error log, mistake analysis, mastery page and the Today card load the subjects the student's history, error log, mistake records and best scores refer to, plus (for the Today card) their chosen My subjects. Home, Subjects, the exam-style list and search use the catalogue alone.

The previous `DATA` and `DIFF` objects are rebuilt exactly by `scripts/helix_data.py` (`read_data()`, `read_diff()`), which is the one place that knows the file layout. `write_data(d)` and `write_diff(diff)` split them back into the files, and every script that used to read the `DATA` line of `index.html` goes through it: `build_questions.py`, `build_difficulty.py` (writes the `DIFF` parts), `difficulty_batches.py`, `extract_answers.py`, `verify.py` and `db.py`. To regenerate: edit via the admin page (`python3 admin/server.py`, then **Publish to files**) or `python3 scripts/db.py export`, then `python3 scripts/build_questions.py && python3 scripts/verify.py`. Run `python3 scripts/helix_data.py` for a round-trip self-check.

The difficulty pipeline's large scratch folders, `difficulty/reports/` and `difficulty/work/`, live on the `difficulty-archive` branch, not `main` (see `difficulty/README.md`).

## Adding a subject

Nothing in `index.html` or `scripts/` names a subject. Everything that differs between subjects is in `data/index.json`, under `F`:

| Setting | Meaning |
|---|---|
| `area` | Learning area (Mathematics, Science, English, Languages, Humanities, Business, ...). When a group such as "VCE · Units 3 & 4" lists more than 8 subjects, the home page, subjects list and My subjects picker split it by area. |
| `discipline` | Links a course's Units 1 & 2 and Units 3 & 4 (`subject.discipline` in the database). |
| `exam` | Has an external exam, so it gets exam dates, the weekly plan and exam readiness. |
| `calc` | Questions can involve calculations, so "calculation or algebra error" is offered after a wrong answer. |
| `types` | The question types allowed (`subject_question_type` in the database). |
| `pack` | The evidence pack the difficulty raters use, or `null`. |
| `cap` | The highest confidence a difficulty rating can have: `low`, `medium` or `high`. |

To add one, write a spec in `subjects/<id>.json` (see `subjects/_example.json` and the top of `scripts/new_subject.py`) with its topics and subtopics taken from the study design, then:

```bash
python3 scripts/new_subject.py subjects/<id>.json --dry-run   # check it
python3 scripts/new_subject.py subjects/<id>.json             # adds S, E, F and M entries and an empty data/<id>.json
```

The subject is not ready until every subtopic has questions: `scripts/validate_data.py` fails on an empty subtopic, so a subject goes live in the same pull request as its questions. Add them (through the admin page or `helix_data.write_data`), then run the usual checks: `python3 scripts/validate_data.py`, `python3 scripts/build_questions.py`, `python3 scripts/extract_answers.py`, `python3 scripts/verify.py`, `node --test tests/*.test.mjs`, and `python3 scripts/db.py sync` (commit `db/data.sql`). Update the subject lists in this README and the page's `<meta>` description by hand. `python3 scripts/new_subject.py --selftest` (run in CI) scaffolds the example in a temporary copy and checks it round-trips and validates.

### Study designs and coverage

New questions are written from the VCAA study design. `study-designs/<subjectId>.json` holds a subject's key knowledge as dot points with stable ids (`U3A1-K4` is Unit 3, Area of Study 1, point 4; Foundation Mathematics uses `U34A…` because its areas span both units). The text is a short paraphrase; the `source` link is the official document. Each subtopic in `subjects/<subjectId>.json` lists the dot points it teaches under `dot_points`, and its questions are written for those points. Append new points rather than renumbering, so existing tags stay valid.

`python3 scripts/study_designs.py` checks the files and writes `study-designs/COVERAGE.md`: every dot point, the subtopics that cover it and how many questions they hold. CI runs `python3 scripts/study_designs.py check`, which fails if a spec names a dot point that doesn't exist, if a subject on the site leaves a dot point uncovered, or if `COVERAGE.md` is out of date.

Study designs so far (from vcaa.vic.edu.au, checked December 2026): Biology Units 1–4 (from 2022), Chemistry, Physics and Psychology Units 1–4 (from 2023), English and EAL Units 1–4 (from 2024), Chinese Second Language Units 3 & 4 (from 2020), General Mathematics Units 3 & 4 (from 2023), Mathematical Methods and Specialist Mathematics Units 1–4 (from 2023), Legal Studies (from 2024), Business Management, Economics, Literature and Foundation Mathematics (from 2023), Health and Human Development (from 2025). The VCAA site is blocked from the cloud build environment, so they were fetched through a browser.

## Hosting

`index.html`, `js/` and `data/` sit at the repo root, so GitHub Pages works as is: **Settings → Pages → Deploy from a branch → `main` / root**.

## Accessibility

The site targets WCAG 2.1 AA: semantic headings, a skip link, full keyboard use with visible focus, focus moved to the new heading on every page change, AA colour contrast in light and dark themes, text (not just colour) for right and wrong answers, labelled form controls, and no animation when the system asks for reduced motion. Please report any barrier as an issue.

Questions, parts, model answers and solutions have a **Listen** button that reads them aloud with the browser's own speech (an Australian English voice when there is one), with maths read as words. It shows only in browsers that support speech.

The Settings page has a **Reading** section for text size, line spacing, an easy-to-read font (Atkinson Hyperlegible, loaded from Google Fonts only when chosen) and a narrower line length. Choices are saved in your browser (`helix-reading-v1`) and applied before the page is drawn.

## Contributing

Corrections and new questions are welcome as [issues](https://github.com/m3gabraintin-c/helix-revise/issues) or pull requests. Edit questions through the admin page, or directly in the subject's file in `data/` (see Data layout), then regenerate `questions/` with the command above.

`Q` in a subject file maps each of its subtopic slugs to its questions (`DATA.Q`). Multiple-choice and written questions are positional arrays (see the comment above the data loading code in `js/data.js`). Multi-part questions are objects with named fields, and they also make up `X`, the subject's exam-style questions (`DATA.X`, keyed by subject id):

```json
{"id": "methods-6-3-m1", "type": "multi", "title": "Area between a parabola and a line",
 "source": "Original SAC-style question", "tech": "free",
 "pieces": [
  {"kind": "info", "text": "The graphs of \\(f(x) = 4x - x^2\\) and \\(g(x) = x\\) intersect at two points."},
  {"kind": "part", "label": "a", "question": "Find the coordinates of the two points of intersection.", "marks": 1,
   "answer": "\\((0, 0)\\) and \\((3, 3)\\)",
   "steps": [{"working": "Solve \\(4x - x^2 = x\\) ...", "marks": 0}, {"working": "The points are ...", "marks": 1}],
   "mistake": "Dividing both sides by \\(x\\), which loses the solution \\(x = 0\\).", "topic": "methods-6-3"}]}
```

- `tech` is `"free"` (technology-free) or `"active"` (CAS allowed). Leave it out for subjects without that split, such as Chemistry and Physics. Info pieces can also carry a `table` (`{"rows": [[...], ...]}`, first cell of each row is its heading) or a `diagram` (`{"svg": "<svg aria-hidden=\"true\" ...>", "alt": "text alternative"}`), and can sit between parts. A diagram is the only way to show a picture: `validate_data.py` rejects `<svg>`, `<img>` or Markdown images anywhere else in a question, an SVG without `aria-hidden="true"`, and alt text under 5 words or as bare as "Graph". Write the alt for a student who can't see the picture: what it shows that the question relies on (shape, axes, labelled points), without giving away what a part asks them to find. Colour a diagram only with the `.dia` classes in `index.html`, so it works in dark mode: `ax` and `ah` (axis and arrowhead), `gr` (grid), `cv` and `c2` (main and dashed second curve), `ln` and `ds` (solid and dashed lines), `sh` (shaded region), `br` (column), `nd` (network vertex or box), `pt` (point), and for text `v` (italic) and `hl` (clears the lines behind it). A `viewBox` 300 wide keeps labels readable on a 360 px screen.
- A part's step marks must add up to its `marks`; the question's total is the sum of its parts. `topic` is the subtopic slug that the part tests, which is how results show where marks were lost.
- Write maths in LaTeX between `\( \)` (inline) or `\[ \]` (display). `$` is not a maths delimiter, because many questions use it for money. In the JSON every LaTeX backslash must be doubled (`\\frac`, not `\frac`, which JSON reads as a form feed); `scripts/verify.py` reports any string holding a control character.
- A part can also have `sample`, a list of paragraphs shown as a "Sample response" (used for essays and writing tasks); its steps are then headed "Marking guide". A question can set `steps_label` (for example `"Marking points"`) to replace the default "Worked solution" heading, as English and Chinese do.
- `C` (in `data/index.json`) lists the ids of the challenge questions. The quiz, exam-style and full-test pages tag those questions "Challenge", and `questions.md` marks them with *Challenge question*. `scripts/verify.py` checks that every listed id exists and that the marks in `questions.md` match the list.
- Question info lives in three maps (`M` and `E` in the catalogue, `T` in each subject file; written below as `DATA.M`, `DATA.T` and `DATA.E`):
  - `DATA.M` maps each subtopic slug to `[weight, [prerequisite slugs], "prior knowledge", "format note"?]`. The weight is 3 (high), 2 (medium) or 1 (low). The optional format note replaces the subject's wording for the question format, as the English essay subtopics do.
  - `DATA.T` maps each question id to `[type or [types], exam marks, minutes]`. The types are the codes in `QTYPES` in `js/question-info.js`. Challenge-set questions add a fourth element: the subtopic slug they test, or the name of a syllabus area that has no subtopic.
  - `DATA.E` maps each subject id to `{"w": [low, medium, high], "mcq", "short", "multi", "free"?}`, how that subject words exam relevance.

  A new question needs an entry in `DATA.T`, and a new subtopic an entry in `DATA.M`; the counts, stubs and id stems in the catalogue are filled in by `write_data`. `scripts/verify.py` checks all three maps and the *Info* line that `questions.md` prints under each question.
- Vary the position of the correct option in multiple-choice questions, and keep distractors about as long and detailed as the answer, so the answer is not given away by its position or length.
- Chinese text needs no markup: the page wraps runs of Chinese characters in `lang="zh-Hans"` so screen readers pronounce them correctly.
- Source labels must not claim a question is a VCAA question. Write original questions; past papers and textbooks may only guide the style.
- English quotations must be exact. Quotes from *Jane Eyre*, *Twelfth Night* and *My Brilliant Career* were checked word for word against the Project Gutenberg texts; quotes from in-copyright texts are kept short and few, were checked against published quote collections, and their cards ask students to confirm the page in their own edition. *Regeneration*, *The Three Theban Plays* (Fagles translation) and *Burial Rites* (English Units 1 & 2) are in copyright, so their questions use no quotations at all: they refer to events, characters and ideas instead, and those questions are marked as AI-assisted in the database.

## Licence

- Code: [MIT](LICENSE)
- Questions and answers: [CC BY-NC 4.0](LICENSE-QUESTIONS.md)

## Disclaimer

Not affiliated with or endorsed by the VCAA or any other exam board or revision provider. Questions are original and were written for this site; some were drafted with AI help and then reviewed.
