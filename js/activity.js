// Activity history (per-browser): every answer and study session, and how it is saved.
import { slugOfQ, QT, slugMarks } from "./data.js";
import { restoring, progress, setProgress, elog } from "./progress.js";

// Short sprints rarely cover a whole subtopic, so the subtopic bar would never move. After any subtopic quiz, raise best to the marks
// of the distinct questions (or parts) in the subtopic that have ever been answered fully right, out of the subtopic's full marks.
// The history (act.a rows: time, question id, part, slug, got, of) already holds this session's answers. It only ever rises.
/* <cover-marks> */
// A subtopic's full marks (DATA.N) count a whole question as 1, however many marking points it was marked on, and a part as its marks.
const coverMarks = rows => { const ok = new Map(); for (const r of rows) if (r[4] >= r[5]) ok.set(r[1] + "#" + r[2], r[2] < 0 ? 1 : r[5]);
  return [...ok.values()].reduce((a, v) => a + v, 0); };
/* </cover-marks> */
function raiseCover(slug) {
  const tot = slugMarks(slug), got = Math.min(coverMarks(act.a.filter(r => slugOfQ[r[1]] === slug)), tot);
  const prev = progress[slug];
  if (!tot || !got || (prev && got * prev.total <= prev.best * tot)) return;
  setProgress(slug, { best: got, total: tot, attempts: (prev && prev.attempts) || 1 });
}
const AKEY = "helix-activity-v1", A_MAX = 20000, S_MAX = 2000;
const nowS = () => Math.floor(Date.now() / 1000);
const okA = r => Array.isArray(r) && r.length >= 8 && Number.isFinite(r[0]) && typeof r[1] === "string" && Number.isInteger(r[2]) && typeof r[3] === "string"
  && Number.isFinite(r[4]) && Number.isFinite(r[5]) && r[5] > 0 && r[4] >= 0 && r[4] <= r[5] && Number.isFinite(r[6]) && r[6] >= 0;
const okS = r => Array.isArray(r) && r.length >= 9 && typeof r[1] === "string" && Number.isFinite(r[3]) && Number.isFinite(r[4]) && Number.isFinite(r[6]) && Number.isFinite(r[7]);
const freshAct = () => ({ since: nowS(), legacy: Object.keys(progress).length > 0 || Object.keys(elog.items).length > 0, trimmed: false, a: [], s: [] });
// actErr: "blocked" (the browser refuses storage: answers are counted for this visit only) or "corrupt" (the saved history
// could not be read: it is left untouched, and this visit is kept in memory, until the student chooses to start again).
const readAct = raw => { try { const o = JSON.parse(raw); if (o && Array.isArray(o.a) && Array.isArray(o.s))
  return { since: Number.isFinite(o.since) ? o.since : nowS(), legacy: !!o.legacy, trimmed: !!o.trimmed, a: o.a.filter(okA), s: o.s.filter(okS) }; } catch {} return null; };
let act = null, actErr = "", actWarn = "";
try { const raw = localStorage.getItem(AKEY); if (raw) { act = readAct(raw); if (!act) actErr = "corrupt"; } } catch { actErr = "blocked"; }
if (!act) act = freshAct();
// Rows added in this tab since the last write. Each write starts from what is stored, so two open tabs never undo each
// other's answers; replace (after deleting or restarting the history) writes this tab's copy as it is.
let pend = { a: [], s: [] }, actTimer = 0;
// Used by the dashboard: clear a read error, or start again with an empty history. Both are followed by flushAct(true).
const clearActErr = () => { actErr = ""; };
const resetAct = () => { act = freshAct(); pend = { a: [], s: [] }; };
const withPending = base => ({ ...base, a: base.a.concat(pend.a), s: base.s.concat(pend.s) });
function flushAct(replace) {
  clearTimeout(actTimer); actTimer = 0;
  if (restoring || actErr || (replace !== true && !pend.a.length && !pend.s.length)) return;
  if (replace !== true) { let stored = null; try { stored = readAct(localStorage.getItem(AKEY)); } catch {} if (stored) act = withPending(stored); }
  pend = { a: [], s: [] };
  if (act.a.length > A_MAX) { act.a.splice(0, act.a.length - A_MAX); act.trimmed = true; }
  if (act.s.length > S_MAX) act.s.splice(0, act.s.length - S_MAX);
  for (;;) {
    try { localStorage.setItem(AKEY, JSON.stringify(act)); actWarn = ""; return; }
    catch { // storage full: drop the oldest quarter of the answers and try again
      if (act.a.length <= 500) { actWarn = "full"; return; }
      act.a.splice(0, Math.ceil(act.a.length / 4)); act.trimmed = true;
    }
  }
}
// Writes are batched (one write per half second at most) and flushed when the page is hidden or closed.
const saveAct = () => { if (!actTimer) actTimer = setTimeout(flushAct, 500); };
window.addEventListener("pagehide", () => flushAct());
// Another tab saved (or deleted) the history: take its copy, keeping this tab's unsaved rows.
window.addEventListener("storage", e => {
  if (actErr || (e.key !== AKEY && e.key !== null)) return;
  const o = e.key && e.newValue ? readAct(e.newValue) : null;
  act = withPending(o || { ...freshAct(), a: [], s: [] });
});
// Time on screen: a clock that leaves out time while the tab is hidden.
let hidMs = 0, hidAt = document.hidden ? performance.now() : null;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { hidAt = performance.now(); flushAct(); }
  else if (hidAt !== null) { hidMs += performance.now() - hidAt; hidAt = null; }
});
const hidNow = () => hidMs + (hidAt === null ? 0 : performance.now() - hidAt);
const clock = () => { const t0 = performance.now(), h0 = hidNow(); return () => Math.max(0, (performance.now() - t0 - (hidNow() - h0)) / 1000); };
const estSecs = q => 60 * ((QT[q.id] && QT[q.id][2]) || (q.type === "multi" ? q.marks * 1.5 : 1.5));
const capSecs = (secs, est) => Math.min(secs, Math.max(180, 3 * est));

export { raiseCover, nowS, act, actErr, actWarn, pend, clearActErr, resetAct, flushAct, saveAct, clock, estSecs, capSecs };
