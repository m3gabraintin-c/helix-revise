// Mastery for this student: feeds the engine, caches the result and keeps snapshots.
import { subjects, subjById, qById, QT, ready, ensureSubjects, count, subjSlugs, OFF_COURSE } from "./data.js";
import { recordSids } from "./mistakes.js";
import { diffOf } from "./helpers.js";
import { QMETA } from "./question-info.js";
import { restoring, ymdLocal, today } from "./progress.js";
import { nowS, act, estSecs } from "./activity.js";
import { MasteryEngine } from "./mastery-engine.js";
import { DAY, dayStart, isSyllabus } from "./format.js";

// ---- topic mastery on the site: inputs, recalculation and snapshots ----
// The engine (MasteryEngine, above) is fed from the activity history. Question difficulty comes from the difficulty
// ratings (DIFF) when the site has them, question types and time estimates from DATA.T, exam weights from DATA.M.
// Change the model here: anything in MasteryEngine.DEFAULTS can be overridden, for example
//   const MASTERY_CONFIG = { weights: { P: 0.5, R: 0.2, D: 0.15, K: 0.15 }, halfLifeDays: 45 };
const MASTERY_CONFIG = {};
const MCFG = MasteryEngine.config(MASTERY_CONFIG);
const typeOf = id => { const t = QT[id]; return t ? [].concat(t[0])[0] || "" : ""; };
const hasExam = sj => sj.exam; // has an external exam (DATA.F[id].exam)
// Every attempt in the history, normalised for the engine and grouped by the subtopic it tested.
function masteryInputs() {
  const by = {};
  for (const r of act.a) {
    const [t, id, part, slug, got, of, secs] = r, q = qById[id];
    if (!q || !isSyllabus(slug)) continue;
    const p = q.type === "multi" && part >= 0 ? q.parts[part] : null, df = diffOf(id);
    (by[slug] || (by[slug] = [])).push({ t, day: Math.round(dayStart(t) / DAY), q: id, part, got, of, secs,
      est: estSecs(q) * (p && q.marks ? p.marks / q.marks : 1), p: df ? df[1] / 100 : null, type: typeOf(id), conf: Number.isInteger(r[8]) ? r[8] : null });
  }
  return by;
}
// Worked out once per change to the history (and once a day, as recency moves on), then reused.
let mCache = null;
function masteryNow() {
  const last = act.a.length ? act.a[act.a.length - 1] : null, key = `${act.a.length}:${last ? last[0] : 0}:${today()}:${Object.keys(ready).length}`; // loading a subject adds rows
  if (mCache && mCache.key === key) return mCache;
  const subs = MasteryEngine.all(masteryInputs(), nowS(), MASTERY_CONFIG);
  const topic = (sid, num) => { const t = subjById[sid].topics.find(x => x.number === num);
    return MasteryEngine.group(t.subtopics.filter(s => count(s.slug) && isSyllabus(s.slug)).map(s => subs[s.slug]).filter(Boolean)); };
  const subject = sid => MasteryEngine.group(subjSlugs(subjById[sid]).filter(isSyllabus).map(sl => subs[sl]).filter(Boolean));
  const readiness = sid => { const sj = subjById[sid]; if (!hasExam(sj)) return null;
    return MasteryEngine.readiness(subjSlugs(sj).filter(sl => isSyllabus(sl) && count(sl) && !OFF_COURSE.has(sl)).map(sl => ({ weight: (QMETA[sl] && QMETA[sl][0]) || 2, result: subs[sl] || null })), MASTERY_CONFIG); };
  mCache = { key, subs, topic, subject, readiness };
  return mCache;
}
// Snapshots, one a day, so improvement can be shown: { snaps: [[YYYY-MM-DD, { s: { slug: [M, reliability] }, j: { subject: [mastery, readiness] } }]] }.
const SNAP_KEY = "helix-mastery-v1", SNAP_MAX = 180;
let snaps = [];
try { const o = JSON.parse(localStorage.getItem(SNAP_KEY) || "null"); if (o && Array.isArray(o.snaps)) snaps = o.snaps.filter(x => Array.isArray(x) && typeof x[0] === "string" && x[1] && typeof x[1] === "object"); } catch {}
function saveSnapshot() {
  if (restoring || !act.a.length) return;
  const ids = recordSids(); // the snapshot covers every subject practised, so they all have to be loaded first
  if (!ids.every(id => ready[id])) { ensureSubjects(ids).then(saveSnapshot, () => {}); return; }
  const m = masteryNow(), s = {}, j = {};
  for (const [slug, r] of Object.entries(m.subs)) if (r.sufficient) s[slug] = [Math.round(r.M * 10) / 10, r.reliability[0]];
  for (const sj of subjects) { const g = m.subject(sj.id), rd = m.readiness(sj.id);
    if (g.rated) j[sj.id] = [Math.round(g.M * 10) / 10, rd && rd.coveredWeight ? Math.round(rd.score * 10) / 10 : null]; }
  if (!Object.keys(s).length) return;
  try { const o = JSON.parse(localStorage.getItem(SNAP_KEY) || "null"); if (o && Array.isArray(o.snaps)) snaps = o.snaps; } catch {} // another tab may have saved
  snaps = MasteryEngine.snapshot(snaps, today(), { s, j }, SNAP_MAX);
  try { localStorage.setItem(SNAP_KEY, JSON.stringify({ snaps })); } catch {}
}
// Recalculated a moment after each new attempt (answers often come in quick succession).
let snapTimer = 0;
function scheduleMastery() { clearTimeout(snapTimer); snapTimer = setTimeout(saveSnapshot, 1500); }
// The latest snapshot at least `days` old, for "since" comparisons.
const snapBefore = days => { const cut = new Date(); cut.setDate(cut.getDate() - days); const k = ymdLocal(cut);
  for (let i = snaps.length - 1; i >= 0; i--) if (snaps[i][0] <= k) return snaps[i]; return null; };
const snapDay = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString("en-AU", { day: "numeric", month: "short" }); };
const changeTxt = (now, then, day) => { if (then == null || now == null) return ""; const d = Math.round((now - then) / 5) * 5;
  return d >= 5 ? `up about ${d} since ${snapDay(day)}` : d <= -5 ? `down about ${-d} since ${snapDay(day)}` : `about the same since ${snapDay(day)}`; };
const LEVEL_CLASS = { Mastered: "lv-m", Secure: "lv-s", Developing: "lv-d", Beginning: "lv-b" };
const RELY = { low: "low reliability", moderate: "moderate reliability", good: "good reliability" };
const masteryTxt = r => { const s = MasteryEngine.show(r); return s ? `about ${s.value} (likely ${s.lo} to ${s.hi})` : ""; };
// The engine's own levels (MasteryEngine.DEFAULTS.levels), shown as text with a subtle accent. Without enough data the
// engine gives no level, so the label says so.
const LEVEL_PILL = { "Not started": "lv-n", "Not enough data yet": "lv-n", Beginning: "lv-b", Developing: "lv-d", Secure: "lv-s", Mastered: "lv-m" };
const masteryLevel = r => !r || !r.nAttempts ? "Not started" : r.sufficient && r.level ? r.level : "Not enough data yet";
const solidPlus = lvl => lvl === "Secure" || lvl === "Mastered";
const levelPill = r => { const n = masteryLevel(r); return `<span class="lv ${LEVEL_PILL[n]}">${n}</span>`; };

export {
  MCFG, hasExam, masteryNow, snaps, saveSnapshot, scheduleMastery, snapBefore, changeTxt, LEVEL_CLASS, RELY, masteryTxt,
  masteryLevel, solidPlus, levelPill
};
