// Mistake records (per-browser): storage and edits. The page that shows them is mistakes-page.js.
import { subjects, sidOfId, subBySlug, examSid } from "./data.js";
import { restoring, progress, elog } from "./progress.js";
import { nowS, act } from "./activity.js";

// The subjects a student's own records point at (answers, error log, mistake records, best scores on exams), as a list of ids.
const recordSids = () => {
  const s = new Set(); const add = id => { const x = sidOfId(id); if (x) s.add(x); };
  for (const r of act.a) add(r[1]);
  for (const e of Object.values(elog.items)) add(e.id);
  for (const r of mis.m) add(r.id);
  for (const k of Object.keys(progress)) { const x = k.startsWith("x:") ? examSid[k.slice(2)] : k.startsWith("t:") ? k.slice(2) : subBySlug[k] && subBySlug[k].subject; if (x) s.add(x); }
  return [...s];
};
// ---- mistake records (per-browser), for mistake analysis ----
// { imported, m: [record] }. A record is made automatically for every attempt that loses marks: a whole multiple-choice or
// written question, or one part of a multi-part question. The student can add to it then or later, or leave it alone:
//   { k (unique key), t (Unix seconds), id, part (index, or -1), slug (subtopic tested), got, of,
//     pick (the option chosen in a multiple-choice question, or null), cats (category keys, any number; empty = not classified),
//     note (what confused them), why (why they chose that option), stuck ("" not said, "start" could not start,
//     "none" did not get stuck, or the index of the step or answer point where they got stuck),
//     miss (the marking points a written answer left out, as text; absent when it was not marked by points),
//     draft (their answer or working; kept on the newest records only), src (quiz | exam | log | history), ed (last edit) }
// The site never deletes records (except the oldest, past the storage limit), so the history is kept.
const MCATS = [["concept", "Conceptual misunderstanding", "I misunderstood the idea behind it"],
  ["recall", "Knowledge or formula recall", "I could not remember a fact, definition or formula"],
  ["apply", "Application error", "I knew the idea but used it wrongly or chose the wrong method"],
  ["calc", "Calculation or algebra error", "An arithmetic, algebra, unit or rounding slip"],
  ["interp", "Question interpretation", "I misread or misunderstood what the question asked"],
  ["time", "Time management", "I rushed, ran out of time or guessed"],
  ["incomplete", "Incomplete answer", "I left out a step, a detail or part of the answer"]];
const MCAT = Object.fromEntries(MCATS.map(c => [c[0], c]));
const NO_CALC = new Set(subjects.filter(sj => !sj.calc).map(sj => sj.id)); // no calculations in these subjects (DATA.F[id].calc)
// The error log's earlier single reasons, carried over as categories when existing entries are imported.
const OLD_REASON = { concept: "concept", method: "apply", calc: "calc", misread: "interp", working: "incomplete", time: "time" };
const MKEY = "helix-mistakes-v1", M_MAX = 3000, M_DRAFTS = 300, TXT_MAX = 500, DRAFT_MAX = 1500;
const clip = (s, n) => String(s == null ? "" : s).slice(0, n || TXT_MAX);
const okM = r => !!r && typeof r === "object" && typeof r.k === "string" && Number.isFinite(r.t) && typeof r.id === "string"
  && Number.isInteger(r.part) && Number.isFinite(r.got) && Number.isFinite(r.of) && Array.isArray(r.cats);
const readMis = raw => { try { const o = JSON.parse(raw); if (o && Array.isArray(o.m)) return { imported: !!o.imported, m: o.m.filter(okM) }; } catch {} return null; };
let mis = null, misErr = "", misWarn = "";
try { const raw = localStorage.getItem(MKEY); if (raw) { mis = readMis(raw); if (!mis) misErr = "corrupt"; } } catch { misErr = "blocked"; }
if (!mis) mis = { imported: false, m: [] };
let misIdx = new Map(mis.m.map(r => [r.k, r]));
const setMis = o => { mis = o; misIdx = new Map(mis.m.map(r => [r.k, r])); };
// Replaces an unreadable stored copy with this visit's records (the import that follows rebuilds misIdx and saves).
const restartMis = m => { misErr = ""; mis = { imported: false, m }; };
// Records added or edited in this tab since the last write. A write starts from what is stored and lays these on top
// (the later edit wins), so two open tabs never undo each other.
let misDirty = new Set(), misTimer = 0;
const mergeMis = base => {
  const by = new Map(base.m.map(r => [r.k, r]));
  for (const k of misDirty) { const r = misIdx.get(k), o = by.get(k); if (r && (!o || (o.ed || 0) <= (r.ed || 0))) by.set(k, r); }
  return { imported: base.imported || mis.imported, m: [...by.values()].sort((a, b) => a.t - b.t) };
};
function flushMis() {
  clearTimeout(misTimer); misTimer = 0;
  if (restoring || misErr || !misDirty.size) return;
  let stored = null; try { stored = readMis(localStorage.getItem(MKEY)); } catch {}
  if (stored) setMis(mergeMis(stored));
  misDirty = new Set();
  if (mis.m.length > M_MAX) setMis({ ...mis, m: mis.m.slice(-M_MAX) });
  mis.m.forEach((r, k) => { if (r.draft && k < mis.m.length - M_DRAFTS) delete r.draft; });
  for (;;) {
    try { localStorage.setItem(MKEY, JSON.stringify(mis)); misWarn = ""; return; }
    catch { // storage full: drop working from all but the newest records, then the oldest fifth of the records
      const before = JSON.stringify(mis).length;
      mis.m.forEach((r, k) => { if (r.draft && k < mis.m.length - 30) delete r.draft; });
      if (JSON.stringify(mis).length < before) continue;
      if (mis.m.length <= 200) { misWarn = "full"; return; }
      setMis({ ...mis, m: mis.m.slice(Math.ceil(mis.m.length / 5)) });
    }
  }
}
const saveMis = k => { misDirty.add(k); if (!misTimer) misTimer = setTimeout(flushMis, 500); };
window.addEventListener("pagehide", () => flushMis());
document.addEventListener("visibilitychange", () => { if (document.hidden) flushMis(); });
window.addEventListener("storage", e => {
  if (misErr || (e.key !== MKEY && e.key !== null)) return;
  const o = e.key && e.newValue ? readMis(e.newValue) : null;
  if (o) setMis(mergeMis(o));
});
let misN = 0;
function addMistake(row, q, p, extra) {
  const x = extra || {};
  const r = { k: row[0].toString(36) + "-" + (misN++).toString(36) + Math.random().toString(36).slice(2, 6), t: row[0], id: q.id, part: p ? p.n : -1,
    slug: row[3], got: row[4], of: row[5], pick: Number.isInteger(x.pick) ? x.pick : null, cats: (x.cats || []).filter(c => MCAT[c]),
    note: clip(x.note), why: clip(x.why), stuck: x.stuck == null ? "" : String(x.stuck), src: x.src || "quiz", ed: nowS() };
  if (x.miss && x.miss.length) r.miss = x.miss.map(s => clip(s)); // the marking points the answer left out
  if (x.draft) r.draft = clip(x.draft, DRAFT_MAX);
  mis.m.push(r); misIdx.set(r.k, r); saveMis(r.k);
  return r;
}
// Edits look the record up by key, in case another tab's write has replaced the objects since the panel was drawn.
function editMistake(k, change) { const r = misIdx.get(k); if (!r) return; Object.assign(r, change, { ed: nowS() }); saveMis(k); }
// The newest record for each question or part, keyed id + "#" + part.
const misLatest = () => { const m = new Map(); mis.m.forEach(r => m.set(r.id + "#" + r.part, r)); return m; };

export {
  recordSids, MCATS, MCAT, NO_CALC, OLD_REASON, TXT_MAX, DRAFT_MAX, clip, mis, misErr, misWarn, misIdx, setMis, restartMis,
  misDirty, flushMis, addMistake, editMistake, misLatest
};
