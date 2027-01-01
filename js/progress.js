// Best scores and the error log (per-browser): storage and the rules for clearing an entry.
import { slugOfQ } from "./data.js";

// Set while a backup is being restored: no page write may run until the page reloads, or it would merge stale data back in.
let restoring = false;
const setRestoring = v => { restoring = v; };
// ---- progress (per-browser) ----
// v2: { key: { best, total, attempts } } where best/total is the best attempt as marks earned out of marks available.
// Keys are subtopic slugs, or "x:" + id for exam-style questions. v1 stored questions right out of questions asked;
// every v1 question was worth one mark, so those pairs carry over unchanged. v1 is left in place, not deleted.
const KEY = "helix-progress-v2", OLD_KEY = "helix-progress-v1";
const cleanProgress = o => Object.fromEntries(Object.entries(o && typeof o === "object" ? o : {})
  .filter(([, v]) => v && Number.isFinite(v.best) && Number.isFinite(v.total) && v.total > 0 && v.best >= 0 && v.best <= v.total));
let progress = {};
try {
  const saved = localStorage.getItem(KEY);
  if (saved) progress = cleanProgress(JSON.parse(saved));
  else {
    progress = cleanProgress(JSON.parse(localStorage.getItem(OLD_KEY) || "{}"));
    if (Object.keys(progress).length) localStorage.setItem(KEY, JSON.stringify(progress));
  }
} catch { progress = {}; }
// Another tab may have saved since this one loaded, so each write starts from what is stored and changes only its own key.
const readJSON = k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; } };
// Best scores only rise, so for a key held in both places the better one is right.
const syncProgress = () => {
  const out = { ...progress };
  for (const [k, v] of Object.entries(cleanProgress(readJSON(KEY)))) { const p = out[k]; if (!p || v.best * p.total >= p.best * v.total) out[k] = v; }
  progress = out;
};
function setProgress(key, v) {
  syncProgress();
  progress = { ...progress, [key]: v };
  try { if (!restoring) localStorage.setItem(KEY, JSON.stringify(progress)); } catch {}
}
function saveScore(key, got, of) {
  syncProgress();
  const prev = progress[key];
  const better = !prev || got * prev.total > prev.best * of; // compare got/of with best/total without dividing
  setProgress(key, { best: better ? got : prev.best, total: better ? of : prev.total, attempts: (prev && prev.attempts || 0) + 1 });
}

// ---- error log (per-browser) ----
// { auto, items: { key: entry } }. The key is the question id, or id + "#" + part label for one part of a multi-part question.
// entry: { id, part (part index or null), slug (subtopic tested), got, of, times, first, last, right, pick, draft, reason, note, done }
const EKEY = "helix-errors-v1";
let elog = { auto: true, items: {} };
const readLog = () => { const s = readJSON(EKEY); return s && s.items && typeof s.items === "object" ? { auto: s.auto !== false, items: s.items } : null; };
elog = readLog() || elog;
// Saves the entry under k (or its removal), or the auto setting when k is left out, on top of what is stored now.
let logFull = false; // the last save failed (storage full or blocked), so this tab's copy is ahead of the stored one
const saveLog = k => {
  const s = logFull ? null : readLog();
  if (s && k === undefined) elog = { auto: elog.auto, items: s.items };
  else if (s) { const e = elog.items[k]; if (e) s.items[k] = e; else delete s.items[k]; elog = s; }
  try { if (!restoring) localStorage.setItem(EKEY, JSON.stringify(elog)); logFull = false; } catch { logFull = true; }
};
// Another tab saved or cleared one of these: take its copy.
window.addEventListener("storage", e => {
  if (e.key === KEY || e.key === null) progress = cleanProgress(readJSON(KEY));
  if (e.key === EKEY || e.key === null) elog = readLog() || { auto: true, items: {} };
});
const ymdLocal = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const today = () => ymdLocal(new Date());
const ekey = (q, p) => p ? `${q.id}#${p.label}` : q.id;
const inLog = (q, p) => { const e = elog.items[ekey(q, p)]; return !!e && !e.done; };
/* <errlog-rules> */
// Pure rules for the error log, so tests/errlog.test.mjs can load this block on its own.
// A logged question leaves the list (done) after CLEAR_AFTER full-mark answers in a row; any lost mark starts the count again.
const CLEAR_AFTER = 2;
// e: the current entry or undefined; base: the fields a new entry starts with; fresh: fields set on every lost mark.
// Returns the new entry, or null when nothing is recorded (full marks on an unlogged question, or auto-logging off).
function logStep(e, base, fresh, got, of, day, auto, force) {
  if (got >= of && !force) {
    if (!e) return null;
    const streak = (e.streak || 0) + 1, clears = !e.done && streak >= CLEAR_AFTER;
    return { ...e, right: day, streak, done: e.done || clears, ...(clears ? { cleared: day } : {}) };
  }
  if (!e && !auto && !force) return null;
  const { cleared, ...rest } = e || base; // a new miss brings a cleared question back
  return { ...rest, ...fresh, last: day, times: (e ? e.times : 0) + 1, streak: 0, done: false };
}
// rows: [{ e, subject }]; f: { subject, slug, show: "open" | "done" | "all" }. Newest miss first, then most often missed.
function elSelect(rows, f) {
  return rows.filter(r => (!f.subject || r.subject === f.subject) && (!f.slug || r.e.slug === f.slug) && (f.show === "all" || (f.show === "done") === !!r.e.done))
    .sort((a, b) => (b.e.last || "").localeCompare(a.e.last || "") || (b.e.times || 0) - (a.e.times || 0));
}
/* </errlog-rules> */
// Called with every marked result. Lost marks add the question (or part) when auto-logging is on, or update its entry;
// full marks on something already logged count towards clearing it (logStep). force adds it whatever the score.
function logResult(q, p, got, of, extra, force) {
  const k = ekey(q, p), e = elog.items[k];
  const n = logStep(e, { id: q.id, part: p ? p.n : null, first: today(), times: 0, reason: "", note: "" },
    { slug: p ? p.topic : slugOfQ[q.id], got, of }, got, of, today(), elog.auto, force);
  if (!n) return;
  elog.items[k] = got >= of && !force ? n : Object.assign(n, extra || {});
  saveLog(k);
}
// What the error log page shows. A subject page sets it before linking there.
const elFilter = { subject: "", slug: "", show: "open" };

export {
  restoring, setRestoring, progress, setProgress, saveScore, elog, saveLog, ymdLocal, today, ekey, inLog, CLEAR_AFTER,
  elSelect, logResult, elFilter
};
