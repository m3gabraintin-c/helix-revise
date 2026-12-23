// The mastery model and the spaced-review schedule. Pure functions: no DOM and no storage.

/* <mastery-engine> */
// ---- topic mastery engine ----
// A transparent weighted model, not machine learning. It is pure (no page, storage or DOM), so tests/mastery.test.mjs
// loads this block on its own. Input: the attempts on one subtopic, each
//   { t (Unix seconds), day (whole local day number), q (question id), part (-1 or index), got, of,
//     secs (time on screen, 0 if unknown), est (expected seconds), p (typical share of students right, 0-1, or null),
//     type (question type, or ""), conf (0 guessed, 1 unsure, 2 sure, or null) }
// Output: four components on 0-100, their weighted mastery M, a range and a reliability, or "not enough data".
//   P  performance: recency-weighted accuracy, Bayesian-smoothed
//   R  delayed retention: accuracy on attempts made after a gap from the subtopic's previous attempt, smoothed
//   D  difficulty-adjusted: P moved up or down by how much harder or easier the questions were than a reference question
//   K  consistency: the share of practice days in the subtopic that went well, smoothed
//   M = wP·P + wR·R + wD·D + wK·K, over the components that have data (their weights rescaled to add up to 1).
const MasteryEngine = (() => {
  const DEFAULTS = {
    weights: { P: 0.45, R: 0.25, D: 0.15, K: 0.15 }, // the suggested formula; rescaled if they do not add up to 1
    priorMean: 0.5,       // Bayesian prior: every estimate starts as if from priorStrength marks at 50%
    priorStrength: 5,
    halfLifeDays: 30,     // an attempt's weight halves every 30 days, so recent work counts more
    recentDays: 21,       // "recent accuracy" covers the last 21 days
    maxMarksWeight: 3,    // a question counts for at most 3 marks of evidence, so long questions cannot swamp a subtopic
    repeatBonus: 0.25,    // each repeat of the same question adds a quarter of a question's evidence...
    maxRepeatBonus: 2,    // ...for at most two repeats, so drilling one question cannot inflate mastery
    guessCredit: 0.5,     // a correct answer the student says they guessed counts as half right
    refSuccess: 0.6,      // the reference question for D: one that 60% of students get right
    retentionGapDays: 3,  // an attempt tests retention when the subtopic was last practised at least 3 days before
    goodDay: 0.6,         // a practice day "went well" at 60% or more...
    minDayMarks: 2,       // ...counting days with at least 2 marks in the subtopic
    dayPrior: 2,          // consistency is smoothed as if from 2 extra days, half of them good
    minQuestions: 3, minMarks: 6, // below these the subtopic is "not enough data" and gets no score
    paceSlack: 1.5,       // an answer is "on pace" within 1.5 times its estimated time
    band: 1.28,           // the range shown is about an 80% interval
    levels: [[80, "Mastered"], [60, "Secure"], [40, "Developing"], [0, "Beginning"]],
    masteredNeedsRetention: 70, // "Mastered" also needs R of at least 70 and at least moderate reliability
  };
  // Merge overrides with the defaults. Weights are rescaled so they add up to 1.
  function config(over) {
    const c = { ...DEFAULTS, ...(over || {}), weights: { ...DEFAULTS.weights, ...((over && over.weights) || {}) } };
    const sum = Object.values(c.weights).reduce((a, w) => a + Math.max(0, w), 0) || 1;
    c.weights = Object.fromEntries(Object.entries(c.weights).map(([k, w]) => [k, Math.max(0, w) / sum]));
    return c;
  }
  const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
  const credit = (a, c) => { const x = a.of > 0 ? clamp(a.got / a.of) : 0; return a.conf === 0 && x > 0 ? x * c.guessCredit : x; };
  // Beta-binomial smoothing: (evidence + prior) / (weight + prior strength).
  const smooth = (sum, weight, c) => (sum + c.priorMean * c.priorStrength) / (weight + c.priorStrength);
  // One evidence unit per question: its attempts are averaged (recent ones weighted more), and repeats add only a little weight.
  function perQuestion(atts, now, c, decay) {
    const by = new Map();
    for (const a of atts) { const k = a.q + "#" + a.part; if (!by.has(k)) by.set(k, []); by.get(k).push(a); }
    const out = [];
    for (const list of by.values()) {
      list.sort((x, y) => x.t - y.t);
      let num = 0, den = 0, rec = 0;
      for (const a of list) { const d = decay ? Math.pow(0.5, Math.max(0, now - a.t) / 86400 / c.halfLifeDays) : 1; num += d * credit(a, c); den += d; rec = Math.max(rec, d); }
      const last = list[list.length - 1];
      const w = Math.min(last.of, c.maxMarksWeight) * rec * (1 + c.repeatBonus * Math.min(list.length - 1, c.maxRepeatBonus));
      out.push({ key: last.q + "#" + last.part, x: den ? num / den : 0, w, p: last.p, n: list.length });
    }
    return out;
  }
  const wmean = qs => { const W = qs.reduce((a, q) => a + q.w, 0); return W ? qs.reduce((a, q) => a + q.w * q.x, 0) / W : null; };
  function subtopic(atts, now, over) {
    const c = over && over.__cfg ? over : config(over);
    const A = atts.filter(a => a && a.of > 0).slice().sort((x, y) => x.t - y.t);
    const qs = perQuestion(A, now, c, true);
    // Marks of evidence count each different question once, so repeats cannot make a subtopic look well tested.
    const marks = [...new Map(A.map(a => [a.q + "#" + a.part, a.of])).values()].reduce((x, y) => x + y, 0), nQ = qs.length;
    const r = { nAttempts: A.length, nQuestions: nQ, marks, sufficient: nQ >= c.minQuestions && marks >= c.minMarks };
    // Raw accuracies for display: historical (every question, no decay) and recent (questions attempted in the window).
    const hist = perQuestion(A, now, c, false), recentA = A.filter(a => now - a.t <= c.recentDays * 86400), recent = perQuestion(recentA, now, c, false);
    r.historical = wmean(hist); r.recent = recent.length ? wmean(recent) : null; r.recentQuestions = recent.length;
    // P: smoothed, recency-weighted accuracy, and how sure we can be of it.
    const W = qs.reduce((a, q) => a + q.w, 0), S = qs.reduce((a, q) => a + q.w * q.x, 0);
    const pm = smooth(S, W, c);
    r.P = 100 * pm; r.evidence = W;
    r.sd = 100 * Math.sqrt(pm * (1 - pm) / (W + c.priorStrength + 1));
    // D: P adjusted by how much harder (or easier) the rated questions were than the reference, scaled by the share rated.
    const rated = qs.filter(q => q.p != null && isFinite(q.p));
    if (rated.length) {
      const RW = rated.reduce((a, q) => a + q.w, 0), meanP = rated.reduce((a, q) => a + q.w * q.p, 0) / (RW || 1);
      r.typical = 100 * meanP; r.D = 100 * clamp(pm + (c.refSuccess - meanP) * (RW / (W || 1)));
    } else { r.D = null; r.typical = null; }
    // R: attempts made at least retentionGapDays after the subtopic's previous attempt.
    const delayed = [];
    for (let i = 1; i < A.length; i++) if (A[i].t - A[i - 1].t >= c.retentionGapDays * 86400) delayed.push(A[i]);
    const dq = perQuestion(delayed, now, c, false);
    r.nDelayed = dq.length;
    r.R = dq.length ? 100 * smooth(dq.reduce((a, q) => a + q.w * q.x, 0), dq.reduce((a, q) => a + q.w, 0), c) : null;
    r.immediate = wmean(perQuestion(A.filter(a => !delayed.includes(a)), now, c, false));
    // K: practice days in this subtopic that went well.
    const days = new Map();
    for (const a of A) { const d = days.get(a.day) || { got: 0, of: 0 }; d.got += credit(a, c) * a.of; d.of += a.of; days.set(a.day, d); }
    const counted = [...days.values()].filter(d => d.of >= c.minDayMarks), good = counted.filter(d => d.got / d.of >= c.goodDay).length;
    r.days = counted.length; r.goodDays = good;
    r.K = counted.length >= 2 ? 100 * (good + 0.5 * c.dayPrior) / (counted.length + c.dayPrior) : null;
    // M: the weighted sum over components with data. D falls back to P when no question has a difficulty rating.
    const comp = { P: r.P, R: r.R, D: r.D == null ? r.P : r.D, K: r.K };
    let num = 0, den = 0;
    for (const [k, w] of Object.entries(c.weights)) if (comp[k] != null) { num += w * comp[k]; den += w; }
    r.M = den ? num / den : null; r.used = Object.keys(c.weights).filter(k => comp[k] != null && (k !== "D" || r.D != null));
    r.lo = r.M == null ? null : clamp(r.M - c.band * r.sd, 0, 100); r.hi = r.M == null ? null : clamp(r.M + c.band * r.sd, 0, 100);
    // Reliability, and the level a student sees. No level without enough data; Mastered needs retention shown.
    r.reliability = !r.sufficient ? "insufficient" : nQ >= 12 && r.nDelayed >= 3 && r.days >= 3 ? "good" : nQ >= 6 && r.nDelayed >= 1 ? "moderate" : "low";
    if (!r.sufficient) r.level = null;
    else {
      let lvl = c.levels.find(([min]) => r.M >= min)[1];
      if (lvl === c.levels[0][1] && (r.R == null || r.R < c.masteredNeedsRetention || r.reliability === "low")) { lvl = c.levels[1][1]; r.capped = true; }
      r.level = lvl;
    }
    // By question type, and pace (answers within paceSlack times their estimate), for display and exam readiness.
    r.types = {};
    for (const a of A) if (a.type) { const t = r.types[a.type] || (r.types[a.type] = { got: 0, of: 0, n: 0 }); t.got += credit(a, c) * a.of; t.of += a.of; t.n++; }
    const timed = A.filter(a => a.secs > 0 && a.est > 0);
    r.pace = timed.length ? timed.filter(a => a.secs <= c.paceSlack * a.est).length / timed.length : null; r.timed = timed.length;
    return r;
  }
  // Every subtopic at once. byRef groups attempts (already normalised) by subtopic slug.
  function all(bySlug, now, over) { const c = config(over); c.__cfg = true; const out = {}; for (const [slug, atts] of Object.entries(bySlug)) out[slug] = subtopic(atts, now, c); return out; }
  // Mastery of a group (a topic or a subject): rated subtopics only, weighted by their evidence.
  function group(results) {
    const rated = results.filter(r => r && r.sufficient);
    const W = rated.reduce((a, r) => a + r.evidence, 0);
    return { rated: rated.length, total: results.length, M: W ? rated.reduce((a, r) => a + r.evidence * r.M, 0) / W : null };
  }
  // Exam readiness, kept apart from mastery: every examinable subtopic counts by its exam weight, and a subtopic without a
  // rating counts as 0 (you cannot be ready on what you have not shown). Then a pace factor: 85% to 100% by the share on pace.
  function readiness(subs, over) {
    const c = config(over);
    let num = 0, den = 0, onPace = 0, timed = 0;
    for (const { weight, result } of subs) {
      den += weight; if (result && result.sufficient) num += weight * result.M;
      if (result && result.pace != null) { onPace += result.pace * result.timed; timed += result.timed; }
    }
    if (!den) return null;
    const pace = timed ? onPace / timed : null;
    return { score: num / den * (pace == null ? 1 : 0.85 + 0.15 * pace), base: num / den, pace, coveredWeight: subs.filter(s => s.result && s.result.sufficient).reduce((a, s) => a + s.weight, 0) / den };
  }
  // Snapshots: one per day (the same day is replaced), oldest dropped past max.
  function snapshot(snaps, dayKey, data, max) {
    const out = snaps.filter(s => s[0] !== dayKey).concat([[dayKey, data]]).sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
    return out.slice(-(max || 120));
  }
  // A rounded, honest display: down to a multiple of 5 (so a shown score never crosses into a higher level), and a range
  // widened outwards to multiples of 5.
  const show = r => r && r.sufficient ? { value: Math.floor(r.M / 5) * 5, lo: Math.floor(r.lo / 5) * 5, hi: Math.ceil(r.hi / 5) * 5 } : null;
  return { DEFAULTS, config, subtopic, all, group, readiness, snapshot, show };
})();
/* </mastery-engine> */

// ---- activity history (per-browser), for the dashboard ----
// { since, legacy, trimmed, a: [attempt], s: [session] }, times in Unix seconds.
//   attempt: one per marked question, or per part of a multi-part question:
//     [time, questionId, part (index, or -1 for a whole question), subtopicSlug tested, got, of, seconds, sessionId, confidence?]
//     where confidence, when the student gave one before answering, is 0 (guessing), 1 (unsure) or 2 (sure)
//   session: one per finished quiz or exam page: [id, kind, ref, start, end, questions, got, of, seconds], where kind is
//     sub (a subtopic quiz, ref = slug), mix (a built quiz, ref = subject), err (error log practice), due (questions due for
//     revision), focus (a recommended focus quiz, ref = subject), exam (one exam-style question, ref = id) or test (ref = subject).
// Seconds count only while a question is on screen and the tab is visible, capped at three times its estimated time
// (at least 3 minutes), so a tab left open does not inflate study time. legacy is true when best scores or error log entries
// already existed when the history started, so the dashboard can say that older quizzes are not in it.
/* <review-schedule> */
// Spaced review, worked out from the activity history (so nothing new is stored). Each question, or each part of a
// multi-part question, climbs a ladder of review gaps. Full marks when it is due moves it one rung up; full marks before
// it is due (practising again the same day) leaves the date alone; any lost mark puts it back to the first rung.
// A new question starts on the first rung either way, so it comes back the next day.
const REVIEW_DAYS = [1, 3, 7, 14, 30];
// rows: attempts [time, questionId, part, slug, got, of, ...] oldest first; dayOf(time) -> whole local day number.
// Returns Map questionId -> { due (day number), step (rung, 0-based) }. A multi-part question is due when its first part is.
function reviewSchedule(rows, dayOf) {
  const parts = new Map();
  for (const r of rows) {
    const [t, id, part, , got, of] = r, k = id + "#" + part, day = dayOf(t), st = parts.get(k);
    if (got < of || !st) parts.set(k, { id, step: 0, due: day + REVIEW_DAYS[0] });
    else if (day >= st.due) { const step = Math.min(st.step + 1, REVIEW_DAYS.length - 1); parts.set(k, { id, step, due: day + REVIEW_DAYS[step] }); }
  }
  const out = new Map();
  for (const p of parts.values()) { const o = out.get(p.id); if (!o || p.due < o.due) out.set(p.id, { due: p.due, step: p.step }); }
  return out;
}
// The questions due on or before today, earliest first, grouped by subject (subjOf(id) -> subject id, or "" to skip).
function dueBySubject(sched, today, subjOf) {
  const out = {};
  [...sched].filter(([, v]) => v.due <= today).sort((a, b) => a[1].due - b[1].due || (a[0] < b[0] ? -1 : 1))
    .forEach(([id]) => { const s = subjOf(id); if (s) (out[s] || (out[s] = [])).push(id); });
  return out;
}
/* </review-schedule> */

export { MasteryEngine, reviewSchedule, dueBySubject };
