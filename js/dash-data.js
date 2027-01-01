// The figures behind the dashboard and the Today card, and the pieces of layout the record pages share.
import { DATA } from "./catalogue.js";
import { subjects, subjById, myIds, bank, qById, slugOfQ, exams, subBySlug, count, slugMarks } from "./data.js";
import { diffOf, txt, shuffle, app, marksTxt, ratio } from "./helpers.js";
import { progress, elog } from "./progress.js";
import { nowS, act } from "./activity.js";
import { reviewSchedule, dueBySubject } from "./mastery-engine.js";
import { home } from "./home.js";
import { runQuiz } from "./quiz.js";
import { DAY, dayStart, weekStart, dateNum, isSyllabus, MIN_SUB_MARKS, MIN_SUB_QS, subjOfKey, subjShort } from "./format.js";
import { masteryNow } from "./mastery.js";

function dashData() {
  const A = act.a, now = nowS(), d = { got: 0, of: 0, secs: 0, n: 0, ids: new Set(), days: new Set(), subj: {}, subs: {}, latest: new Map() };
  // The last eight weeks, Monday to Sunday, oldest first.
  const wk = weekStart(now); d.weeks = [];
  for (let k = 7; k >= 0; k--) { const x = new Date(wk * 1000); x.setDate(x.getDate() - 7 * k); d.weeks.push({ start: Math.floor(x.getTime() / 1000), got: 0, of: 0, n: 0 }); }
  const wIdx = new Map(d.weeks.map((w, k) => [w.start, k]));
  for (const r of A) {
    const [t, id, part, slug, got, of, secs] = r, q = qById[id], whole = part <= 0;
    d.days.add(dayStart(t));
    const home = slugOfQ[id] && subBySlug[slugOfQ[id]];
    const sid = (subBySlug[slug] && subBySlug[slug].subject) || (q && q.subject) || (home && home.subject);
    d.got += got; d.of += of; d.secs += secs;
    if (whole) { d.n++; d.ids.add(id); }
    if (sid) {
      const s = d.subj[sid] || (d.subj[sid] = { got: 0, of: 0, n: 0, last: 0, week: 0 });
      s.got += got; s.of += of; if (t > s.last) s.last = t;
      if (whole) { s.n++; if (t > now - 7 * DAY) s.week++; }
    }
    const w = wIdx.get(weekStart(t));
    if (w !== undefined) { d.weeks[w].got += got; d.weeks[w].of += of; if (whole) d.weeks[w].n++; }
    d.latest.set(id + "#" + part, r); // later rows replace earlier ones, so this ends as the latest answer to each question or part
  }
  // Subtopic performance uses the latest answer to each question, so it moves as you fix what you got wrong.
  for (const r of d.latest.values()) {
    const [t, id, , slug, got, of] = r; if (!isSyllabus(slug)) continue;
    const s = d.subs[slug] || (d.subs[slug] = { slug, got: 0, of: 0, qs: new Set(), last: 0 });
    s.got += got; s.of += of; s.qs.add(id); if (t > s.last) s.last = t;
  }
  // Mastery of a subtopic: the share of its marks you have shown you can get, from your best full-quiz score or your
  // latest answers to its questions, whichever is higher. (Subject pages count full quizzes only.)
  const right = {};
  for (const r of d.latest.values()) { const home = slugOfQ[r[1]]; if (home) right[home] = (right[home] || 0) + (r[2] < 0 ? r[4] / r[5] : r[4]); // a whole question is 1 of the subtopic's marks, whatever it was marked out of
    }
  d.mastery = slug => { const m = slugMarks(slug); return m ? Math.max(ratio(slug), Math.min(1, (right[slug] || 0) / m)) : 0; };
  for (const s of Object.values(d.subs)) {
    s.pct = s.got / s.of;
    s.status = s.of < MIN_SUB_MARKS || s.qs.size < MIN_SUB_QS ? "few" : s.pct >= .8 ? "strong" : s.pct >= .5 ? "dev" : "weak";
  }
  // Subjects with any activity, most recent first; subjects known only from best scores come after, in site order.
  const known = new Set(Object.keys(d.subj));
  Object.keys(progress).forEach(k => { const s = subjOfKey(k); if (s) known.add(s); });
  const order = Object.fromEntries(subjects.map((s, k) => [s.id, k]));
  d.nSubjects = [...known].filter(s => subjById[s]).length; // totals count every subject; the cards below show only my subjects
  const mine = myIds();
  d.subjects = [...known].filter(s => subjById[s] && mine.has(s)).sort((a, b) => ((d.subj[b] || {}).last || 0) - ((d.subj[a] || {}).last || 0) || order[a] - order[b]);
  // Difficulty bands from the friend's ratings (DIFF), when the site has them.
  d.hasDiff = DATA.D > 0;
  d.bands = [["Easy", "1 or 2 stars"], ["Medium", "3 stars"], ["Difficult", "4 or 5 stars"]].map(([name, stars]) => ({ name, stars, got: 0, of: 0, est: 0, qs: new Set() }));
  if (d.hasDiff) for (const r of d.latest.values()) {
    const df = diffOf(r[1]); if (!df) continue;
    const b = d.bands[df[0] <= 2 ? 0 : df[0] === 3 ? 1 : 2]; b.got += r[4]; b.of += r[5]; b.est += df[1] * r[5]; b.qs.add(r[1]);
  }
  // Recent questions, newest first. The parts of a multi-part question are saved together, so they join back into one entry.
  const groups = [];
  for (let k = A.length - 1; k >= 0 && groups.length < 400; k--) {
    const r = A[k], g = groups[groups.length - 1];
    if (g && r[2] >= 0 && g.id === r[1] && g.sess === r[7] && g.t - r[0] <= 2 && !g.parts.includes(r[2])) { g.got += r[4]; g.of += r[5]; g.parts.push(r[2]); }
    else groups.push({ t: r[0], id: r[1], sess: r[7], got: r[4], of: r[5], parts: [r[2]] });
  }
  d.recent = groups.filter(g => qById[g.id]).slice(0, 8);
  d.wrong = groups.filter(g => qById[g.id] && g.got < g.of).slice(0, 6);
  d.sessions = act.s.slice(-6).reverse();
  // Due for revision: the spaced-review ladder (reviewSchedule). Times are day numbers, turned back into Unix seconds for display.
  const dayNo = t => Math.round(dayStart(t) / DAY), todayNo = dayNo(now);
  const sched = reviewSchedule(A, dayNo);
  // Error log entries from before the activity history started have no attempts to schedule from: they come back a day after their last miss.
  for (const e of Object.values(elog.items)) if (!e.done && e.last && qById[e.id] && !sched.has(e.id)) sched.set(e.id, { due: dayNo(dateNum(e.last)) + 1, step: 0 });
  const dueMap = dueBySubject(sched, todayNo, id => { const q = qById[id]; if (!q) return ""; const h = slugOfQ[id] && subBySlug[slugOfQ[id]]; return (h && h.subject) || q.subject || "?"; });
  d.dueBy = dueMap;
  d.due = Object.values(dueMap).flat().map(id => qById[id]).sort((a, b) => sched.get(a.id).due - sched.get(b.id).due);
  const later = [...sched].filter(([id, v]) => v.due > todayNo && qById[id]).sort((a, b) => a[1].due - b[1].due);
  d.nextDue = later.length ? dayStart(now) + (later[0][1].due - todayNo) * DAY : 0; d.later = later.length;
  // Recommendations. Developing and weak subtopics, weakest first.
  d.m = masteryNow();
  const weak = Object.entries(d.m.subs).filter(([sl]) => subBySlug[sl] && mine.has(subBySlug[sl].subject)).filter(([, r]) => r.level === "Beginning" || r.level === "Developing")
    .map(([slug, r]) => ({ slug, r })).sort((a, b) => a.r.M - b.r.M || b.r.evidence - a.r.evidence);
  const weakSet = new Set(weak.map(s => s.slug));
  d.weakest = weak.slice(0, 3);
  d.lastSubj = d.subjects.find(s => d.subj[s]) || d.subjects[0] || "";
  d.rec = [];
  // The latest answer rows for a question: one per part of a multi-part question.
  const qRows = d.qRows = q => (q.type === "multi" ? q.parts.map(p => d.latest.get(q.id + "#" + p.n)) : [d.latest.get(q.id + "#-1")]).filter(Boolean);
  if (weak.length) {
    const sid = subBySlug[weak[0].slug].subject, slugs = weak.filter(s => subBySlug[s.slug].subject === sid).slice(0, 3).map(s => s.slug);
    // Questions missed last time first, then ones not tried yet, then the rest.
    const tiers = [[], [], []];
    slugs.flatMap(sl => bank[sl] || []).forEach(q => { const rows = qRows(q); tiers[!rows.length ? 1 : rows.some(r => r[4] < r[5]) ? 0 : 2].push(q); });
    const pool = tiers.flatMap(shuffle).slice(0, 10);
    if (pool.length) d.rec.push({ act: "focus", sid, pool, title: `Focus quiz: ${subjShort(sid)}`,
      text: `${pool.length} questions from ${slugs.map(sl => subBySlug[sl].name).join(", ")}, starting with ones you missed last time.`, cta: "Start focus quiz" });
  }
  const esid = weak.length ? subBySlug[weak[0].slug].subject : d.lastSubj;
  const untried = (exams[esid] || []).filter(q => !progress["x:" + q.id] && !qRows(q).length);
  const xq = untried.find(q => q.parts.some(p => weakSet.has(p.topic))) || untried[0];
  if (xq) { const hit = xq.parts.map(p => p.topic).find(t => weakSet.has(t));
    d.rec.push({ href: `#x-${xq.id}`, title: `Exam-style question: ${xq.title}`, cta: "Open question",
      text: `${xq.parts.length} parts, ${marksTxt(xq.marks)}, not tried yet.${hit ? ` Includes ${subBySlug[hit].name}, one of your weaker subtopics.` : ""}` }); }
  const ns = d.lastSubj && subjById[d.lastSubj].topics.flatMap(t => t.subtopics).find(s => count(s.slug) && isSyllabus(s.slug) && !d.subs[s.slug] && !progress[s.slug]);
  if (ns) d.rec.push({ href: `#${ns.slug}`, title: `New subtopic: ${ns.name}`, text: `The next ${subjShort(d.lastSubj)} subtopic you have not tried, in topic ${ns.topic}: ${subBySlug[ns.slug].topicName}.`, cta: "Start quiz" });
  return d;
}

const dsec = (id, title, intro, inner) => `<section class="stack dsec" aria-labelledby="${id}"><div class="stack" style="gap:4px"><h2 class="section-h" id="${id}">${title}</h2>${intro ? `<p class="small muted dintro">${intro}</p>` : ""}</div>${inner}</section>`;
const tile = (label, value, sub) => `<div class="card pad dtile"><p class="dt-l">${label}</p><p class="dt-v">${value}</p><p class="xs muted">${sub}</p></div>`;
// A quiz started from the dashboard (or the Today card, with toHome), with a way back.
function dashQuiz(title, qs, kind, ref, toHome) {
  app.innerHTML = `<div class="wrap w2 view stack-lg" style="gap:24px"><div class="stack" style="gap:4px"><button class="link" id="dback" style="align-self:flex-start">← Back to ${toHome ? "Today" : "dashboard"}</button><h1 class="page-h1">${txt(title)}</h1></div><div id="quiz"></div></div>`;
  const back = () => { if (toHome) home(); else import("./dashboard.js").then(m => m.dashboardView("h1")); window.scrollTo(0, 0); };
  app.querySelector("#dback").onclick = back;
  runQuiz(app.querySelector("#quiz"), qs, { onBack: back, backLabel: toHome ? "Back to Today" : "Back to dashboard", kind, ref });
  window.scrollTo(0, 0);
  const h = app.querySelector(".qprompt"); if (h) { h.tabIndex = -1; h.focus(); }
}

export { dashData, dsec, tile, dashQuiz };
