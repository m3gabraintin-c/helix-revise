// Subjects, questions and counts. Builds the lookup tables from the catalogue and fetches each subject file when a page needs it.
import { DATA, fetchJson } from "./catalogue.js";

// Hidden for now: texts not being studied at the moment. Their questions stay in data/ and the database, and links and past
// results still work, but subject pages, search, quizzes, counts and progress leave them out. Remove an entry to show it again.
// A topic is hidden when every one of its subtopics starts with a prefix here. HIDDEN_Q lists, per subtopic, Challenge-set
// questions that test a hidden text (their count is taken off the catalogue's N).
const HIDDEN_PREFIXES = ["vce-english34-jane-eyre-", "vce-english34-twelfth-night-", "vce-english34-my-brilliant-career-",
  "vce-english34-memory-police-", "vce-english34-educated-"];
const HIDDEN_Q = { "vce-english34-challenge": ["vce-english34-challenge-3", "vce-english34-challenge-7", "vce-english34-challenge-8", "vce-english34-challenge-9"] };
// Subtopics whose content isn't in the current VCAA study design. They stay on the site with a "Not in the current course" label.
const OFF_COURSE = new Set(["specialist-6-2", "specialist-6-3", "specialist-6-4", "general-6-3", "physics-6-4"]);
const OFF_LABEL = "Not in the current course";
const hiddenQ = new Set(Object.values(HIDDEN_Q).flat());
const hiddenSlug = slug => HIDDEN_PREFIXES.some(p => slug.startsWith(p));
// DATA.S: [[subjectId, name, label, group, [[number, topicName, [[slug, name]]]]]]
// Visible topics are numbered 1, 2, 3...; hidden ones get 100 + their number, so they never share a number with a visible one.
const subjects = DATA.S.map(([id, name, label, group, T]) => { let k = 0; const all = T.map(([number, tname, subs]) => {
  const hidden = subs.every(([slug]) => hiddenSlug(slug)), n = hidden ? 100 + number : ++k;
  return { number: n, name: tname, hidden, subtopics: subs.map(([slug, sname]) => ({ slug, name: sname, topic: n, subject: id })) }; });
  const f = (DATA.F || {})[id] || {}; // per-subject settings; see README, "Adding a subject"
  return { id, name, label, group, area: f.area || "Other", exam: f.exam ?? /Units 3/.test(label), calc: f.calc !== false, allTopics: all, topics: all.filter(t => !t.hidden) }; });
const subjById = {}; subjects.forEach(s => { subjById[s.id] = s; });
// "My subjects": the ids the student chose (helix-subjects-v1). None chosen, or only unknown ids, means every subject.
let mineIds = []; try { const a = JSON.parse(localStorage.getItem("helix-subjects-v1")); if (Array.isArray(a)) mineIds = a; } catch {}
const hasMine = () => subjects.some(s => mineIds.includes(s.id));
const mySubjects = () => hasMine() ? subjects.filter(s => mineIds.includes(s.id)) : subjects;
const myIds = () => new Set(mySubjects().map(s => s.id));
const saveMine = ids => { mineIds = ids; try { ids.length ? localStorage.setItem("helix-subjects-v1", JSON.stringify(ids)) : localStorage.removeItem("helix-subjects-v1"); } catch {} };
// DATA.Q: { slug: [question] }. MCQ and written questions are positional arrays:
//   MCQ [id, 0, prompt, options, answerIndex, explanation]; written [id, 1, prompt, answer, explanation].
// Multi-part questions are objects with named fields (also used for DATA.X, the exam-style questions):
//   { id, type: "multi", title, source, tech: "free" | "active", pieces: [
//     { kind: "info", text, table?: { rows: [[cell]] }, diagram?: { svg, alt } },
//     { kind: "part", label, question, marks, answer, steps: [{ working, marks }], mistake, topic: subtopicSlug } ] }
// A question's total marks is the sum of its parts' marks. Maths uses \( \) and \[ \] (KaTeX); "$" is left alone for money.
const multi = r => {
  let n = 0;
  const pieces = r.pieces.map(p => p.kind === "part" ? { ...p, n: n++ } : p);
  const parts = pieces.filter(p => p.kind === "part");
  return { id: r.id, type: "multi", title: r.title || "Multi-part question", source: r.source || "", tech: r.tech || "", stepsLabel: r.steps_label || "Worked solution", pieces, parts, marks: parts.reduce((a, p) => a + p.marks, 0) };
};
// Filled by ensureSubjects as subject files arrive: bank {slug: [question]}, exams {subjectId: [multi-part question]} (data/<id>.json's X),
// QT {id: meta} (its T) and DIFF {id: [..]} (its DIFF). Until a subject has loaded, its slugs are missing from bank.
const bank = {}, qById = {}, slugOfQ = {}, exams = {}, examById = {}, QT = {}, DIFF = {};
const ready = {}, pending = {}; // subjectId -> loaded / the fetch in flight
const ingest = (sid, f) => {
  for (const [slug, list] of Object.entries(f.Q)) {
    bank[slug] = list.map(r => {
      const q = !Array.isArray(r) ? multi(r) : r[1] === 0
        ? { id: r[0], type: "mcq", prompt: r[2], options: r[3], answer: r[4], explanation: r[5] }
        : { id: r[0], type: "short", prompt: r[2], answer: r[3], explanation: r[4] };
      qById[q.id] = q; slugOfQ[q.id] = slug;
      return q;
    }).filter(q => !hiddenQ.has(q.id)); // hidden questions stay findable by id (history, shared links) but leave the quizzes
  }
  if (f.X) exams[sid] = f.X.map(r => (examById[r.id] = qById[r.id] = { ...multi(r), subject: sid }));
  Object.assign(QT, f.T); Object.assign(DIFF, f.DIFF);
  ready[sid] = true;
};
const loadSubject = sid => ready[sid] ? Promise.resolve() : pending[sid] || (pending[sid] = fetchJson(`data/${sid}.json`).then(f => { ingest(sid, f); delete pending[sid]; }, e => { delete pending[sid]; throw e; }));
// ensureSubjects(ids) -> Promise: fetches (once; cached) the subject files not loaded yet. Rejects if any fetch fails; a later call retries.
const ensureSubjects = ids => Promise.all([...new Set(ids)].filter(id => subjById[id]).map(loadSubject)).then(() => {});
// Which subject holds a question id: ids are unique per stem, and the catalogue maps stems to subjects.
const sidOfId = id => { const i = DATA.P[String(id).replace(/\d+$/, "")]; return i === undefined ? "" : subjects[i].id; };
// Fills the page while something loads ("Loading…"), or says that it couldn't (title) with a Try again button.
function loadNotice(title, again) {
  const host = document.getElementById("app"), box = 'class="wrap w2 view stack" style="text-align:center;align-items:center;padding-block:4rem"';
  if (!title) { host.innerHTML = `<div ${box}><p class="muted" role="status">Loading…</p></div>`; return; }
  host.innerHTML = `<div ${box} role="alert"><h1 class="page-h1">${title}</h1><p class="muted">${location.protocol === "file:" ? "Open the site through a web server (python3 -m http.server), not as a file." : "Check your connection and try again."}</p><button class="btn btn-primary" type="button" id="retry">Try again</button></div>`;
  host.querySelector("#retry").onclick = () => again();
}
// Cross-subject pages call need(ids, again): true when those subjects are loaded; otherwise it shows "Loading…", loads them
// and runs again(), or shows the error with a Try again button (which reloads just the missing files).
function need(ids, again) {
  const miss = [...new Set(ids)].filter(id => subjById[id] && !ready[id]);
  if (!miss.length) return true;
  const hash = location.hash;
  loadNotice();
  ensureSubjects(miss).then(() => { if (location.hash === hash) again(); }, () => { if (location.hash === hash) loadNotice("Could not load these questions", again); });
  return false;
}
const challenge = new Set(DATA.C || []); // ids of harder questions, shown with a Challenge tag
const subBySlug = {};
subjects.forEach(sj => sj.allTopics.forEach(t => t.subtopics.forEach(s => { subBySlug[s.slug] = { ...s, topicName: t.name }; }))); // hidden ones too, for past results
// Counts and marks come from the catalogue, so lists, progress bars and totals need no question files.
const examStubs = DATA.X || {}, examSid = {};
Object.entries(examStubs).forEach(([sid, l]) => l.forEach(x => { examSid[x[0]] = sid; }));
const count = slug => (DATA.N[slug] || [0, 0])[0] - (HIDDEN_Q[slug] || []).length;
const slugMarks = slug => (DATA.N[slug] || [0, 0])[1] - (HIDDEN_Q[slug] || []).length; // hidden ones are single-mark questions
const subjSlugs = sj => sj.topics.flatMap(t => t.subtopics.map(s => s.slug));
const subjBankQs = sj => subjSlugs(sj).reduce((a, s) => a + count(s), 0);
const subjQs = sj => subjBankQs(sj) + (examStubs[sj.id] || []).length;
const subjMarks = sj => subjSlugs(sj).reduce((a, s) => a + slugMarks(s), 0);
const totalQs = subjects.reduce((a, sj) => a + subjQs(sj), 0);
const examCount = Object.values(examStubs).reduce((a, l) => a + l.length, 0);
const subCount = Object.keys(subBySlug).length;

export {
  OFF_COURSE, OFF_LABEL, hiddenSlug, subjects, subjById, mineIds, hasMine, mySubjects, myIds, saveMine, bank, qById, slugOfQ, exams, examById, QT,
  DIFF, ready, ensureSubjects, sidOfId, loadNotice, need, challenge, subBySlug, examStubs, examSid, count, slugMarks, subjSlugs,
  subjBankQs, subjQs, subjMarks, totalQs, examCount, subCount
};
