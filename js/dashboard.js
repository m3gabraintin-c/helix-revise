// Dashboard page (#dashboard).
import { subjects, subjById, myIds, qById, slugOfQ, subBySlug, count, slugMarks, subjSlugs, subjMarks } from "./data.js";
import { esc, txt, app, marksTxt, bar } from "./helpers.js";
import { typeset } from "./maths.js";
import { progress, elog } from "./progress.js";
import { act, actErr, actWarn, clearActErr, resetAct, flushAct } from "./activity.js";
import { weakSpots, weakBlock, startSprint } from "./home.js";
import {
  isSyllabus, MIN_ACC, MIN_WEEK, MIN_BAND, subjShort, fmtDur, fmtDay, whenTxt, pct, scoreBadge, qText, qHref, sessName
} from "./format.js";
import { MCFG, saveSnapshot, snapBefore, changeTxt, RELY, masteryTxt, masteryLevel, solidPlus, levelPill } from "./mastery.js";
import { examPlan, buildIcs, examPlanHtml } from "./plan.js";
import { REPO } from "./content.js";
import { dashData, dsec, tile, dashQuiz } from "./dash-data.js";

const dempty = msg => `<p class="small muted dempty">${msg}</p>`;
function dashHtml() {
  const d = dashData(), acts = {};
  const hasAny = act.a.length || Object.keys(progress).length || Object.keys(elog.items).length;
  const notes = [];
  if (actErr === "blocked") notes.push("Your browser is not letting this site save anything (for example, in a private window), so this page only counts what you answer before you close the tab.");
  if (actErr === "corrupt") notes.push(`Your saved activity history on this device could not be read, so it is not shown, and new answers are only kept until you close the tab. Your best scores and error log are not affected. <button class="link" data-act="reset">Start a new history</button>`);
  if (actWarn === "full") notes.push("This browser's storage for the site is full, so your newest answers may not be saved.");
  if (act.trimmed) notes.push("Your oldest answers were removed to make room, so totals cover only your more recent practice.");
  if (act.legacy) notes.push(`Detailed history started on ${fmtDay(act.since)}. Quizzes before then still count towards mastery, but not towards accuracy, study time or trends.`);
  acts.ics = () => {
    const url = URL.createObjectURL(new Blob([buildIcs(examPlan().map(x => ({ id: x.sj.id, name: subjShort(x.sj.id), date: x.v })), new Date())], { type: "text/calendar" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "helix-exams.ics" });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  acts.reset = () => { clearActErr(); flushAct(true); dashboardView("h1", "Started a new activity history."); };
  acts.del = () => {
    if (!confirm("Delete your activity history on this device? Your best scores and error log stay. This cannot be undone.")) return;
    resetAct(); flushAct(true); dashboardView("h1", "Activity history deleted.");
  };
  const notesHtml = notes.length ? `<div class="card pad dnote stack" style="gap:8px" role="note">${notes.map(n => `<p class="small">${n}</p>`).join("")}</div>` : "";
  if (!hasAny) return { acts, html: `${notesHtml}<div class="card pad dnone stack" style="gap:12px;align-items:flex-start"><h2 class="h2s">No practice yet</h2>
      <p class="muted">Answer a few questions and this page will show your accuracy, study time, the topics you are strong and weak in, and what to practise next.</p>
      <a class="btn btn-primary" href="#topics">Choose a subject</a></div>${footer()}` };

  // 1. Overall performance
  const accOk = d.of >= MIN_ACC, nSubs = Object.keys(d.subs).length;
  const tiles = [
    tile("Questions completed", d.n.toLocaleString("en-AU"), d.n ? `${d.ids.size.toLocaleString("en-AU")} different ${d.ids.size === 1 ? "question" : "questions"}` : "None in your history yet"),
    tile("Overall accuracy", accOk ? `${pct(d.got, d.of)}%` : "—", accOk ? `${d.got.toLocaleString("en-AU")} of ${marksTxt(d.of)}, including self-marked answers` : `Shown after ${MIN_ACC} marks of questions (${d.of} so far)`),
    tile("Total study time", d.n ? fmtDur(d.secs) : "—", "Time with a question on screen"),
    tile("Subjects practised", String(d.nSubjects), d.nSubjects ? `${nSubs} ${nSubs === 1 ? "subtopic" : "subtopics"} answered` : "None yet"),
  ].join("");
  const okW = d.weeks.map((w, k) => ({ ...w, k })).filter(w => w.of >= MIN_WEEK);
  let trendTxt;
  if (okW.length >= 2) {
    const a = okW[okW.length - 1], b = okW[okW.length - 2], pa = pct(a.got, a.of), pb = pct(b.got, b.of), diff = pa - pb;
    trendTxt = `Week of ${fmtDay(a.start)}: ${pa}% from ${marksTxt(a.of)}, ${Math.abs(diff) < 5 ? "about the same as" : diff > 0 ? `up ${diff} points on` : `down ${-diff} points on`} the week of ${fmtDay(b.start)} (${pb}%).`;
  } else trendTxt = okW.length ? `Only one recent week has enough answers (${MIN_WEEK} marks), so there is no trend yet.` : `Not enough recent answers for a trend. A week shows once it has at least ${MIN_WEEK} marks of questions.`;
  const trend = `<div class="trend" role="img" aria-label="Weekly accuracy for the last eight weeks. ${esc(trendTxt)}">${d.weeks.map((w, k) => {
    const ok = w.of >= MIN_WEEK, p = ok ? pct(w.got, w.of) : 0;
    return `<div class="tw${ok ? "" : w.of ? " tw-few" : " tw-none"}" aria-hidden="true"><span class="tw-v">${ok ? p + "%" : w.of ? "Few" : ""}</span><div class="tw-bar"><div style="height:${ok ? Math.max(p, 2) : w.of ? 8 : 0}%"></div></div><span class="tw-l">${k === 7 ? "This<br>week" : `${new Date(w.start * 1000).getDate()}<br>${new Date(w.start * 1000).toLocaleDateString("en-AU", { month: "short" })}`}</span></div>`;
  }).join("")}</div>
      <div class="sr-only"><table><caption>Weekly accuracy</caption><thead><tr><th scope="col">Week starting</th><th scope="col">Questions</th><th scope="col">Marks</th><th scope="col">Accuracy</th></tr></thead><tbody>${d.weeks.map(w => `<tr><th scope="row">${fmtDay(w.start)}</th><td>${w.n}</td><td>${w.got} of ${w.of}</td><td>${w.of >= MIN_WEEK ? pct(w.got, w.of) + "%" : "not enough data"}</td></tr>`).join("")}</tbody></table></div>`;
  const s1 = dsec("d-overall", "Overall performance", "", `<div class="dtiles">${tiles}</div>
      <div class="card pad stack" style="gap:12px"><div class="row" style="justify-content:space-between;gap:4px 12px"><h3 class="h2s">Recent trend</h3><span class="xs muted">Accuracy each week, Monday to Sunday. "Few" means under ${MIN_WEEK} marks.</span></div>
        ${d.n ? trend : ""}<p class="small">${esc(trendTxt)}</p></div>`);

  // 2. Subject overview
  const subjCard = (sid, k) => {
    const sj = subjById[sid], s = d.subj[sid] || { got: 0, of: 0, n: 0, last: 0, week: 0 };
    const totM = subjMarks(sj), done = subjSlugs(sj).reduce((a, sl) => a + d.mastery(sl) * slugMarks(sl), 0);
    const g = d.m.subject(sid), rdy = d.m.readiness(sid), old = snapBefore(7), then = old && old[1].j && old[1].j[sid];
    const topics = sj.topics.map(t => {
      const subs = t.subtopics.filter(x => count(x.slug) && isSyllabus(x.slug)); if (!subs.length) return "";
      const tTot = subs.reduce((a, x) => a + slugMarks(x.slug), 0), tDone = subs.reduce((a, x) => a + d.mastery(x.slug) * slugMarks(x.slug), 0);
      const tm = d.m.topic(sid, t.number);
      return `<li><span class="small dtn">${t.number}. ${esc(t.name)}</span>${tm.M != null ? bar(Math.floor(tm.M / 5) * 5 / 100, `Mastery of topic ${t.number}, ${t.name}`, "") : ""}<span class="xs muted">${tm.M != null ? `Mastery about ${Math.floor(tm.M / 5) * 5}, from ${tm.rated} of ${tm.total} practised ${tm.total === 1 ? "subtopic" : "subtopics"}` : tm.total ? "Mastery: not enough data yet" : "Not practised yet"} · Coverage ${Math.round(tTot ? tDone / tTot * 100 : 0)}%</span></li>`;
    }).join("");
    return `<div class="card pad dsubj stack" style="gap:12px">
        <div class="row" style="justify-content:space-between;align-items:flex-start;gap:4px 12px"><div class="stack" style="gap:2px"><span class="call">${esc(sj.label)}</span><h3 class="dsn"><a href="#s-${esc(sid)}">${esc(sj.name)}</a></h3></div><span class="xs muted">${s.last ? `Last practised ${whenTxt(s.last).toLowerCase()}` : "Best scores only"}</span></div>
        <dl class="dstats"><div><dt>Accuracy</dt><dd>${s.of >= MIN_ACC ? `${pct(s.got, s.of)}%` : "—"}</dd><dd class="xs muted">${s.of >= MIN_ACC ? `${s.got} of ${marksTxt(s.of)}` : `${s.of} of ${MIN_ACC} marks needed`}</dd></div>
          <div><dt>Mastery</dt><dd>${g.M != null ? Math.floor(g.M / 5) * 5 : "—"}</dd><dd class="xs muted">${g.M != null ? `${g.rated} ${g.rated === 1 ? "subtopic" : "subtopics"} rated${then && then[0] != null ? `, ${esc(changeTxt(g.M, then[0], old[0]))}` : ""}` : "Not enough data yet"}</dd></div>
          <div><dt>Exam readiness</dt><dd>${rdy && rdy.coveredWeight ? Math.floor(rdy.score / 5) * 5 : "—"}</dd><dd class="xs muted">${!rdy ? "No external exam" : rdy.coveredWeight ? `${Math.round(rdy.coveredWeight * 100)}% of the course shown` : "Not enough data yet"}</dd></div>
          <div><dt>Coverage</dt><dd>${totM ? Math.round(done / totM * 100) : 0}%</dd><dd class="xs muted">of the subject's marks</dd></div>
          <div><dt>Last 7 days</dt><dd>${s.week}</dd><dd class="xs muted">${s.week === 1 ? "question" : "questions"}</dd></div></dl>
        <details class="dtopics"${k === 0 ? " open" : ""}><summary>Topic mastery</summary><ul>${topics}</ul></details></div>`;
  };
  const s2 = dsec("d-subjects", "Subject overview", `Mastery estimates how well you understand the subtopics you have practised. Exam readiness covers the whole course, weighted by how often each subtopic comes up, so unpractised subtopics hold it down. Coverage is the share of the subject's marks you have shown you can get. Accuracy is the marks you got out of every mark you answered. <a class="link" href="#mastery">How mastery is calculated</a>`,
    d.subjects.length ? `<div class="dsubjs">${d.subjects.map(subjCard).join("")}</div>` : dempty("No subjects practised yet."));

  // 3. Topic mastery, from the mastery engine, by level
  const oldSnap = snapBefore(7);
  const LV = { Mastered: ["Mastered", "80 or more, with a delayed check", "strong"], Secure: ["Secure", "60 to 79", "dev"], Developing: ["Developing", "40 to 59", "dev"], Beginning: ["Beginning", "under 40", "weak"], few: ["Not enough data yet", `fewer than ${MCFG.minQuestions} questions or ${MCFG.minMarks} marks`, "few"] };
  const bucket = key => {
    const mine = myIds(), list = Object.entries(d.m.subs).filter(([sl, r]) => subBySlug[sl] && mine.has(subBySlug[sl].subject) && (key === "few" ? !r.sufficient : r.level === key)).map(([slug, r]) => ({ slug, r }))
      .sort(key === "few" ? (a, b) => b.r.nQuestions - a.r.nQuestions : (a, b) => b.r.M - a.r.M);
    const li = ({ slug, r }) => { const sb = subBySlug[slug], then = oldSnap && oldSnap[1].s[slug];
      return `<li><a class="link" href="#${esc(slug)}">${esc(sb.name)}</a>${levelPill(r)}<span class="xs muted">${esc(subjShort(sb.subject))} · ${key === "few" ? `${r.nQuestions} ${r.nQuestions === 1 ? "question" : "questions"} so far` : `${masteryTxt(r)}, ${RELY[r.reliability]}${r.capped ? ", needs a delayed check" : ""}${then ? `, ${esc(changeTxt(r.M, then[0], oldSnap[0]))}` : ""}`}</span></li>`; };
    return `<div class="card pad dbucket db-${LV[key][2]}"><h3 class="h2s">${LV[key][0]} <span class="dcount">${list.length}</span></h3><p class="xs muted">${LV[key][1]}</p>
        ${list.length ? `<ul class="dlist">${list.slice(0, 6).map(li).join("")}</ul>${list.length > 6 ? `<details class="dmore"><summary>Show ${list.length - 6} more</summary><ul class="dlist">${list.slice(6).map(li).join("")}</ul></details>` : ""}` : `<p class="small muted">None yet.</p>`}</div>`;
  };
  const s3 = dsec("d-topics", "Topic mastery", `An estimate for each subtopic you have practised, from your accuracy, how well you remember it after a break, how hard the questions were, and how consistent you are. Scores are rounded, with a likely range. <a class="link" href="#mastery">How mastery is calculated, and every subtopic's figures</a>`,
    Object.keys(d.m.subs).length ? `<div class="dbuckets">${["Beginning", "Developing", "Secure", "Mastered", "few"].map(bucket).join("")}</div>` : dempty("Subtopics appear here once you answer questions."));

  // 3b. Milestones: badges worked out from the history and mastery levels above, so nothing extra is stored.
  const lvAll = Object.values(d.m.subs).map(masteryLevel);
  const topicsReady = subjects.reduce((n, sj) => n + sj.topics.filter(t => { const subs = t.subtopics.filter(x => count(x.slug) && isSyllabus(x.slug));
    return subs.length && subs.every(x => masteryLevel(d.m.subs[x.slug]) === "Mastered"); }).length, 0);
  const miles = [
    ["First quiz finished", "Finish a quiz or exam page to its results.", Math.min(act.s.length, 1), 1],
    ["100 questions answered", "Answer 100 questions.", Math.min(d.n, 100), 100],
    ["First subtopic Secure", "Reach Secure in any subtopic.", Math.min(lvAll.filter(solidPlus).length, 1), 1],
    ["First subtopic Mastered", "Reach Mastered in any subtopic.", Math.min(lvAll.filter(l => l === "Mastered").length, 1), 1],
    ["A whole topic Mastered", "Reach Mastered in every subtopic of one topic.", Math.min(topicsReady, 1), 1],
    ["Studied on 7 different days", "Answer questions on 7 different days.", Math.min(d.days.size, 7), 7],
  ];
  const milesHtml = miles.map(([name, how, got, need]) => { const ok = got >= need;
    return `<li class="card pad stack dmile${ok ? "" : " dmile-no"}" style="gap:4px"><b class="small">${name}</b><span class="xs"><b>${ok ? "Earned" : "Not yet"}</b>${need > 1 ? ` · ${got.toLocaleString("en-AU")} of ${need.toLocaleString("en-AU")}` : ""}</span><span class="xs muted">${how}</span></li>`; }).join("");
  const s3b = dsec("d-miles", "Milestones", "Badges for what you have done. They are worked out from your history, and nothing extra is saved.", `<ul class="dmiles">${milesHtml}</ul>`);

  // 4. Difficulty analysis
  const band = b => {
    const ok = b.of >= MIN_BAND, mine = ok ? pct(b.got, b.of) : 0, typ = b.of ? Math.round(b.est / b.of) : 0;
    return `<div class="card pad dband stack" style="gap:8px"><div class="row" style="justify-content:space-between;gap:4px 12px"><h3 class="h2s">${b.name}</h3><span class="xs muted">${b.stars}</span></div>
        ${ok ? `<div class="dmeter" role="img" aria-label="Your accuracy ${mine}%. Students typically get about ${typ}%."><div class="dm-fill" style="width:${mine}%"></div><div class="dm-mark" style="left:${typ}%"></div></div>
          <p class="small"><b>${mine}%</b> from ${marksTxt(b.of)} on ${b.qs.size} ${b.qs.size === 1 ? "question" : "questions"}</p><p class="xs muted">Students typically get about ${typ}% (the tick).</p>`
      : `<p class="small muted">Not enough data yet: ${marksTxt(b.of)} so far, ${MIN_BAND} needed.</p>`}<a class="link" href="#custom?band=${d.bands.indexOf(b)}">Practise these →</a></div>`;
  };
  const s4 = dsec("d-diff", "Difficulty analysis", d.hasDiff ? "Your latest answers, grouped by each question's difficulty rating." : "",
    !d.hasDiff ? dempty("Difficulty ratings are not on the site yet. This section fills in once they are.")
    : d.bands.some(b => b.of) ? `<div class="dbands">${d.bands.map(band).join("")}</div>` : dempty("None of the questions you have answered has a difficulty rating yet."));

  // 5. Recent activity
  const qItem = g => { const q = qById[g.id], home = slugOfQ[g.id] && subBySlug[slugOfQ[g.id]];
    const where = home ? `${subjShort(home.subject)} · ${home.name}` : q.subject ? `${subjShort(q.subject)} · exam-style` : "";
    const partTxt = q.type === "multi" && g.parts.length < q.parts.length ? ` · ${g.parts.length} of ${q.parts.length} parts` : "";
    return `<li><div class="stack" style="gap:2px;min-width:0"><a class="dq" href="${qHref(g.id)}">${txt(qText(q))}</a><span class="xs muted">${esc(where)}${partTxt} · ${whenTxt(g.t)}</span></div>${scoreBadge(g.got, g.of)}</li>`; };
  const sItem = r => { const [, kind, ref, , end, n, got, of, secs] = r;
    return `<li><div class="stack" style="gap:2px;min-width:0"><span class="small dsname">${txt(sessName(kind, ref))}</span><span class="xs muted">${whenTxt(end)} · ${n} ${n === 1 ? "question" : "questions"} · ${fmtDur(secs).toLowerCase()}</span></div>${of ? scoreBadge(got, of) : ""}</li>`; };
  const s5 = dsec("d-recent", "Recent activity", "", `<div class="drecent">
      <div class="card pad"><h3 class="h2s">Recently attempted</h3>${d.recent.length ? `<ul class="dlist dql">${d.recent.map(qItem).join("")}</ul>` : `<p class="small muted">No questions answered yet.</p>`}</div>
      <div class="card pad"><h3 class="h2s">Incorrect</h3>${d.wrong.length ? `<ul class="dlist dql">${d.wrong.map(qItem).join("")}</ul><span class="row" style="gap:4px 16px;margin-top:8px"><a class="link" href="#errors">Error log →</a><a class="link" href="#mistakes">Mistake analysis →</a></span>` : `<p class="small muted">${d.recent.length ? "Nothing lost recently." : "Nothing yet."}</p>`}</div>
      <div class="card pad"><h3 class="h2s">Completed sessions</h3>${d.sessions.length ? `<ul class="dlist dql">${d.sessions.map(sItem).join("")}</ul>` : `<p class="small muted">A quiz counts once you reach its results.</p>`}</div></div>`);

  // 6. Recommended next steps
  const wq = weakSpots(d, 10);
  acts.weak = () => dashQuiz("Weak spots", wq, "weak", "");
  acts.sprint = () => startSprint();
  acts.due = () => dashQuiz("Questions due for revision", d.due.slice(0, 20), "due", "");
  d.rec.forEach((r, k) => { if (r.act) acts["rec" + k] = () => dashQuiz(r.title, r.pool, r.act, r.sid); });
  const weakHtml = d.weakest.length ? `<ul class="dlist">${d.weakest.map(s => { const sb = subBySlug[s.slug]; return `<li><div class="stack" style="gap:2px;min-width:0"><a class="link" href="#${esc(s.slug)}">${esc(sb.name)}</a>${levelPill(s.r)}<span class="xs muted">${esc(subjShort(sb.subject))} · ${s.r.level}, mastery ${masteryTxt(s.r)}</span></div></li>`; }).join("")}</ul>`
    : `<p class="small muted">${nSubs ? "No subtopic is rated Beginning or Developing. Keep going." : "Answer some questions first."}</p>`;
  const dueHtml = d.due.length ? `<p><b class="dt-v" style="font-size:1.6rem">${d.due.length}</b> ${d.due.length === 1 ? "question is" : "questions are"} due now.</p><button class="btn btn-primary" data-act="due">Practise ${d.due.length > 20 ? "the first 20" : d.due.length === 1 ? "it" : `these ${d.due.length}`}</button>`
    : `<p class="small muted">Nothing due right now.${d.later ? ` ${d.later} ${d.later === 1 ? "question comes" : "questions come"} back from ${whenTxt(d.nextDue).toLowerCase()}.` : ""}</p>`;
  const recHtml = d.rec.length ? `<ul class="dlist drec">${d.rec.map((r, k) => `<li><div class="stack" style="gap:4px;min-width:0"><b class="small">${txt(r.title)}</b><span class="xs muted">${txt(r.text)}</span>
        ${r.act ? `<button class="btn btn-ghost btn-sm" data-act="rec${k}">${r.cta}</button>` : `<a class="btn btn-ghost btn-sm" href="${esc(r.href)}">${r.cta}</a>`}</div></li>`).join("")}</ul>` : `<p class="small muted">Nothing to suggest yet.</p>`;
  const s6 = dsec("d-next", "Recommended next steps", "", `<div class="dnext">
      <div class="card pad stack" style="gap:10px"><h3 class="h2s">Weakest subtopics</h3>${weakHtml}${weakBlock(d, wq)}</div>
      <div class="card pad stack" style="gap:10px;align-items:flex-start"><h3 class="h2s">Due for revision</h3>${dueHtml}<p class="xs muted">Every question you answer comes back for review: after 1 day, then 3, 7, 14 and 30 days each time you get it right when it is due. Losing marks starts it again at 1 day.</p></div>
      <div class="card pad stack" style="gap:10px"><h3 class="h2s">Recommended practice</h3>${recHtml}</div></div>`);

  return { acts, html: notesHtml + examPlanHtml() + s1 + s2 + s3 + s3b + s4 + s5 + s6 + footer() };
}
const footer = () => `<div class="stack dfoot" style="gap:8px"><p class="small muted">Your answers, scores and study time are saved only in this browser and never leave your device. See <a class="link" href="#privacy">Privacy</a>.</p>
    <div class="row" style="gap:16px">${act.a.length || act.s.length ? `<button class="link" data-act="del">Delete activity history</button>` : ""}<span class="small" id="dstatus" role="status"></span></div></div>`;

// Keyboard shortcuts, listed under the dashboard. Keep in step with the keydown handlers near route().
const SHORTCUTS = [
  ["Search", [
    [["/"], "Jump to the search box (when you are not typing; not during a quiz question)"],
    [["Ctrl", "K"], "Jump to the search box from anywhere (⌘ K on a Mac); not during a quiz question"],
    [["↑", "↓"], "Move through the search results"],
    [["Enter"], "Open the highlighted result"],
    [["Esc"], "Clear the search; press again to leave the box"]]],
  ["Multiple choice", [
    [["1–9"], "Choose an option by number: 1 is A, 2 is B, and so on"],
    [["A–I"], "Choose an option by its letter"]]],
  ["Written questions", [
    [["R"], "Show the model answer"],
    [["Ctrl", "Enter"], "Show the model answer while typing in the answer box (⌘ Enter on a Mac)"],
    [["1–9"], "Tick a marking point (Enter saves your mark)"],
    [["G"], "Mark it as got it, or every point as made"],
    [["M"], "Mark it as missed it, or no points as made"]]],
  ["Multi-part questions", [
    [["N"], "Show the next step of a worked solution"],
    [["R"], "Show the full worked solution"]]],
  ["Flashcards", [
    [["Space"], "Show the definition (Enter and R work too)"],
    [["G"], "Mark it as known"],
    [["M"], "Mark it as not known"]]],
  ["Any quiz", [
    [["Enter"], "Go to the next question, or see your results after the last one"]]],
];
const shortcutsHtml = () => `<section class="stack dsec" aria-labelledby="d-keys"><h2 class="section-h" id="d-keys">Keyboard shortcuts</h2>
    <p class="muted" style="max-width:42rem">Shortcuts work on a computer keyboard. Quiz keys work in every quiz, and are ignored while you are typing in a box.</p>
    <div class="dkeys">${SHORTCUTS.map(([h, rows]) => `<div class="card pad stack" style="gap:8px"><h3 class="h2s">${h}</h3><dl class="keys-list">${rows.map(([ks, what]) =>
    `<div><dt>${ks.map(k => `<kbd>${esc(k)}</kbd>`).join(" ")}</dt><dd>${esc(what)}</dd></div>`).join("")}</dl></div>`).join("")}</div></section>`;
// The page shell (with its heading) renders at once and the figures a moment later, so a long history never blocks the page.
let dashTimer = 0;
function dashboardView(focusSel, msg) {
  app.innerHTML = `<div class="wrap w5 view stack-lg dash"><div class="stack" style="gap:12px"><h1 class="page-h1">Your dashboard</h1>
      <p class="muted" style="max-width:42rem">How your practice is going and what to work on next, from the questions you answer on this device.</p></div>
      <div id="dbody" class="stack-lg" aria-busy="true"><div class="dskel" role="status"><span class="sr-only">Loading your dashboard</span><div class="sk sk-row"></div><div class="sk sk-tall"></div><div class="sk sk-tall"></div></div></div>${shortcutsHtml()}</div>`;
  clearTimeout(dashTimer);
  dashTimer = setTimeout(() => {
    const body = document.getElementById("dbody"); if (!body) return; // the student has moved to another page
    body.removeAttribute("aria-busy");
    try {
      const { html, acts } = dashHtml(); saveSnapshot();
      body.innerHTML = html;
      body.onclick = e => { const b = e.target.closest("[data-act]"); if (b && acts[b.dataset.act]) acts[b.dataset.act](); };
      typeset(body);
    } catch (err) {
      console.error(err);
      body.innerHTML = `<div class="card pad stack" role="alert" style="gap:12px;align-items:flex-start"><h2 class="h2s">The dashboard could not be worked out</h2>
          <p class="muted">Something in your saved history did not make sense to this page. Your best scores and error log are safe. Try again, and if it keeps happening, please report it.</p>
          <div class="row"><button class="btn btn-primary" id="dretry">Try again</button><a class="link" href="${REPO}/issues/new">Report a problem</a></div></div>`;
      body.querySelector("#dretry").onclick = () => dashboardView("h1");
    }
    if (msg) { const s = body.querySelector("#dstatus"); if (s) s.textContent = msg; }
    if (focusSel) { const f = app.querySelector(focusSel); if (f) { f.tabIndex = -1; f.focus(); } }
  }, 0);
}

export { dashData, dsec, tile, dashQuiz, dashboardView };
