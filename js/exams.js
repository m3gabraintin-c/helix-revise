// Exam-style questions, full tests, timed mode and exam mode.
import {
  subjects, subjById, mySubjects, bank, qById, slugOfQ, need, challenge, subBySlug, examStubs, count, subjSlugs
} from "./data.js";
import { recordSids, addMistake } from "./mistakes.js";
import { glossify } from "./content.js";
import { esc, txt, app, marksTxt, TECH } from "./helpers.js";
import { qinfoHtml } from "./question-info.js";
import { typeset } from "./maths.js";
import { progress, saveScore, elog, inLog, logResult } from "./progress.js";
import { clock, estSecs, capSecs } from "./activity.js";
import { newSession, addAttempt, addMulti, endSession } from "./attempts.js";
import { fmtUnit, checkAnswer, ANS, loadAnswers, autoOf } from "./marking.js";
import { multiState, tally, mountMulti } from "./multi-part.js";
import { isSyllabus, subjShort, fmtDur } from "./format.js";
import { masteryNow } from "./mastery.js";
import { L } from "./mistakes-page.js";

// ---- exam-style questions (DATA.X): listed under each subject, one per page or all together as a test ----
const topicsOf = x => [...new Set(x[5].map(sl => subBySlug[sl].topicName))];
const examStates = {}; // page key -> unfinished states, so leaving a page and coming back keeps your place this session
let timedTick = null; // the timed-mode interval; only ever one, cleared on every route change
// Timed-mode rules. These are an assumption the owner can change. Writing time is the sum of estSecs rounded up to the minute.
// Reading time is 15 minutes on a full test, as in VCE exams; a single question gets min(15, max(2, ceil(writing minutes / 6))).
const timedMins = (secs, test) => { const w = Math.ceil(secs / 60); return [test ? 15 : Math.min(15, Math.max(2, Math.ceil(w / 6))), w]; };
const examClocks = {}; // page key -> { acc, run }: time spent on the page, paused while you are on another page (see route)
// The lists use the catalogue's stubs [id, title, tech, marks, parts, topic slugs], so they need no subject file.
const examCard = x => { const [id, title, tech, marks, nparts] = x, q = { id, title, tech, marks, parts: { length: nparts } }, b = progress["x:" + id];
  return `<li><a class="card subj" href="#x-${esc(q.id)}"><span class="call">${challenge.has(q.id) ? "Challenge · " : ""}${esc(TECH[q.tech] || "Extended response")}</span><b>${txt(q.title)}</b>
      <span class="xs muted">${q.parts.length} parts · ${marksTxt(q.marks)} · ${esc(topicsOf(x).join(", "))}</span>
      <span class="xs muted">${b ? `Best: ${b.best} of ${marksTxt(b.total)}` : "Not attempted yet"}</span></a></li>`; };
// The section at the bottom of every subject page.
function examSection(sj) {
  const xs = examStubs[sj.id] || [], marks = xs.reduce((a, x) => a + x[3], 0), tb = progress["t:" + sj.id];
  if (!xs.length) return ""; // a subject with no exam-style questions gets no section
  return `<section class="stack" style="gap:12px" aria-labelledby="xs-h"><h2 class="section-h" id="xs-h">Exam-style questions</h2>
      <p class="small muted" style="max-width:42rem">Long questions where one context runs through several topics, like the extended-response section of the exam. Every part has a worked solution showing the marks each step earns. When you finish, you see which subtopics cost you marks.</p>
      <div class="card pad xtest"><div class="stack" style="gap:2px"><b>Full exam-style test</b><span class="xs muted">All ${xs.length} questions on one page · ${marksTxt(marks)}${tb ? ` · Best: ${tb.best} of ${tb.total}` : ""}</span></div><a class="btn btn-primary" href="#test-${esc(sj.id)}">Start the test</a></div>
      <ul class="xlist">${xs.map(examCard).join("")}</ul></section>`;
}
function examListView() {
  const list = subjects.filter(sj => (examStubs[sj.id] || []).length);
  app.innerHTML = `<div class="wrap w3 view stack-lg">
      <div class="stack" style="gap:12px"><h1 class="page-h1">Exam-style questions</h1>
        <p class="muted">Every subject's exam-style questions are also listed at the bottom of its subject page, with a full test.</p>
        <p><a class="btn btn-ghost" href="#exam-mode">Exam mode: a timed mixed set, marked at the end →</a></p></div>
      ${list.length ? list.map(sj => `<section class="stack" style="gap:12px"><h2 class="section-h"><a class="link" style="font-size:inherit" href="#s-${esc(sj.id)}">${esc(sj.name)}</a> <span class="small muted" style="font-weight:400">${esc(sj.label)}</span></h2>
        <ul class="xlist">${examStubs[sj.id].map(examCard).join("")}</ul></section>`).join("") : `<p class="muted">No exam-style questions yet.</p>`}
    </div>`;
}
/* <exam-select> */
// Exam mode set selection. Pure, so tests/exam-mode.test.mjs loads this block on its own.
// A subtopic's weight comes from its mastery M (0-100): weaker subtopics get more questions. Unrated subtopics sit in
// the middle, so new topics still turn up. weight = 1 + 2 × (1 − M/100), from 1 (mastered) to 3 (nothing right).
const EXAM_UNRATED = 50;
const examWeight = M => 1 + 2 * (1 - Math.min(100, Math.max(0, M == null ? EXAM_UNRATED : M)) / 100);
// bySlug: { slug: [questionId] }; weights: { slug: weight }; n: set size; rand: () => [0, 1).
// Shares n out by weight (largest remainder), never more than a subtopic has, handing any shortfall to the others,
// then picks at random within each subtopic and shuffles the set. Returns question ids, no repeats.
function examSelect(bySlug, weights, n, rand) {
  const slugs = Object.keys(bySlug).filter(s => bySlug[s].length && (weights[s] || 0) > 0);
  const total = slugs.reduce((a, s) => a + bySlug[s].length, 0); n = Math.min(n, total);
  const want = Object.fromEntries(slugs.map(s => [s, 0]));
  let left = n;
  while (left > 0) {
    const open = slugs.filter(s => want[s] < bySlug[s].length), W = open.reduce((a, s) => a + weights[s], 0);
    const share = open.map(s => ({ s, x: left * weights[s] / W })), give = share.map(o => ({ ...o, k: Math.min(Math.floor(o.x), bySlug[o.s].length - want[o.s]) }));
    let given = 0; give.forEach(o => { want[o.s] += o.k; given += o.k; });
    // the remainder goes one at a time to the largest fractional shares that still have room
    give.filter(o => want[o.s] < bySlug[o.s].length).sort((a, b) => (b.x - Math.floor(b.x)) - (a.x - Math.floor(a.x)) || weights[b.s] - weights[a.s])
      .slice(0, left - given).forEach(o => { want[o.s]++; given++; });
    left -= given; if (!given) break;
  }
  const pick = (list, k) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, k); };
  return pick(slugs.flatMap(s => pick(bySlug[s], want[s])), n);
}
/* </exam-select> */
// ---- exam mode: a timed mixed set with no feedback until the end ----
let examCfg = { sid: "", n: 20, mins: 30 };
try { const v = JSON.parse(localStorage.getItem("helix-exammode-v1") || "null"); if (v && typeof v === "object") examCfg = { ...examCfg, ...v }; } catch {}
let examTick = null;
function examModeView(focusSel) {
  clearInterval(examTick);
  const subs = mySubjects().filter(sj => subjSlugs(sj).some(sl => count(sl)));
  if (!subjById[examCfg.sid] || !subs.includes(subjById[examCfg.sid])) examCfg.sid = subs[0] ? subs[0].id : "";
  const opt = (v, cur, t) => `<option value="${v}" ${String(cur) === String(v) ? "selected" : ""}>${t}</option>`;
  app.innerHTML = `<div class="wrap w2 view stack-lg"><div class="stack" style="gap:12px"><h1 class="page-h1">Exam mode</h1>
      <p class="muted">A timed set of multiple-choice and auto-marked questions from one subject, weighted towards your weaker subtopics. You see no marks or answers until you finish. Then you get your score, the time you spent on each question and every solution.</p></div>
      <form class="card pad stack" id="xmform" style="gap:16px;align-items:flex-start">
        <label class="stack" style="gap:4px">Subject <select class="subj-sel" id="xmsubj">${subs.map(sj => opt(sj.id, examCfg.sid, `${esc(sj.name)} (${esc(sj.group.replace("VCE · ", ""))})`)).join("")}</select></label>
        <label class="stack" style="gap:4px">Number of questions <select class="subj-sel" id="xmn">${[10, 20, 30, 40].map(v => opt(v, examCfg.n, v)).join("")}</select></label>
        <label class="stack" style="gap:4px">Time limit <select class="subj-sel" id="xmmins">${[[10, "10 minutes"], [20, "20 minutes"], [30, "30 minutes"], [45, "45 minutes"], [60, "1 hour"], [90, "1 hour 30 minutes"], [0, "No time limit"]].map(([v, t]) => opt(v, examCfg.mins, t)).join("")}</select></label>
        <button class="btn btn-primary btn-lg" type="submit">Start the exam</button><p class="small" role="status" id="xmmsg"></p></form></div>`;
  const $ = s => app.querySelector(s);
  $("#xmform").onsubmit = e => {
    e.preventDefault();
    examCfg = { sid: $("#xmsubj").value, n: +$("#xmn").value, mins: +$("#xmmins").value };
    try { localStorage.setItem("helix-exammode-v1", JSON.stringify(examCfg)); } catch {}
    $("#xmmsg").textContent = "Building your exam…";
    const go = () => Promise.resolve(loadAnswers()).then(() => {
      const sj = subjById[examCfg.sid], m = masteryNow(), bySlug = {}, weights = {};
      for (const sl of subjSlugs(sj).filter(isSyllabus)) {
        const qs = (bank[sl] || []).filter(q => q.type === "mcq" || (q.type === "short" && autoOf(q.id)));
        if (!qs.length) continue;
        bySlug[sl] = qs.map(q => q.id); const r = m.subs[sl]; weights[sl] = examWeight(r && r.sufficient ? r.M : null);
      }
      const ids = examSelect(bySlug, weights, examCfg.n, Math.random);
      if (!ids.length) { $("#xmmsg").textContent = "This subject has no multiple-choice or auto-marked questions yet."; return; }
      examRun(ids.map(id => qById[id]), sj, examCfg.mins);
    });
    if (need([...recordSids(), examCfg.sid], () => { examModeView(); go(); })) go();
  };
  if (focusSel) { const f = app.querySelector(focusSel); if (f) { f.tabIndex = -1; f.focus(); } }
}
function examRun(qs, sj, mins) {
  const ans = qs.map(() => null), secs = qs.map(() => 0), t0 = Date.now(), limit = mins * 60;
  let i = 0, shownAt = performance.now(), done = false;
  const stamp = () => { const now = performance.now(); if (!document.hidden) secs[i] += (now - shownAt) / 1000; shownAt = now; };
  document.addEventListener("visibilitychange", () => { if (!done) { if (document.hidden) stamp(); else shownAt = performance.now(); } });
  const left = () => limit - (Date.now() - t0) / 1000;
  const clockTxt = () => { const s = Math.max(0, Math.ceil(left())); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  const save = () => { const q = qs[i], box = app.querySelector("[data-xin]"); if (box) ans[i] = box.value.trim() || null; };
  function draw(focus) {
    const q = qs[i], a = ans[i], answered = ans.filter(x => x !== null).length;
    app.innerHTML = `<div class="wrap w2 view stack-lg" style="gap:20px"><div class="row" style="justify-content:space-between;gap:8px">
          <p class="small" style="font-weight:600">Question ${i + 1} of ${qs.length} · ${answered} answered</p>${limit ? `<p class="small" role="timer" aria-live="off" id="xmclock">Time left ${clockTxt()}</p>` : ""}</div>
        <div class="qcard"><h2 class="qprompt" data-focus="prompt" tabindex="-1">${txt(q.prompt)}</h2>${qinfoHtml(q)}
          ${q.type === "mcq" ? `<div class="opts" role="radiogroup" aria-label="Options">${q.options.map((o, k) => `<button class="opt ${a === k ? "picked" : ""}" role="radio" aria-checked="${a === k}" data-k="${k}"><span class="letter">${L(k)}</span><span>${txt(o)}</span></button>`).join("")}</div>`
          : `<label class="sr" for="xin">Your answer</label><input class="aval" id="xin" data-xin type="text" autocomplete="off" value="${esc(a || "")}" placeholder="Your answer">${autoOf(q.id).unit ? ` <span>${esc(fmtUnit(autoOf(q.id).unit))}</span>` : ""}`}</div>
        <div class="row" style="gap:8px"><button class="btn btn-ghost" id="xprev" ${i ? "" : "disabled"}>Previous</button><button class="btn btn-primary" id="xnext">${i + 1 < qs.length ? "Next" : "Review and finish"}</button>
          <button class="link" id="xfin" style="margin-left:auto">Finish exam</button></div>
        <nav class="dots" aria-label="Jump to a question">${qs.map((_, k) => `<button class="xmdot ${k === i ? "d-cur" : ans[k] !== null ? "d-part" : ""}" data-go="${k}" aria-label="Question ${k + 1}${ans[k] !== null ? ", answered" : ""}"${k === i ? ' aria-current="step"' : ""}>${k + 1}</button>`).join("")}</nav></div>`;
    typeset(app);
    const $ = s => app.querySelector(s), go = k => { save(); stamp(); i = k; draw("prompt"); };
    app.querySelectorAll(".opt").forEach(b => b.onclick = () => { ans[i] = +b.dataset.k; app.querySelectorAll(".opt").forEach(x => { const on = x === b; x.classList.toggle("picked", on); x.setAttribute("aria-checked", on); }); });
    app.querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(+b.dataset.go));
    $("#xprev").onclick = () => go(i - 1);
    $("#xnext").onclick = () => i + 1 < qs.length ? go(i + 1) : confirmFinish();
    $("#xfin").onclick = confirmFinish;
    const box = $("[data-xin]"); if (box) box.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); $("#xnext").click(); } };
    if (focus) { const f = $(focus === "prompt" ? ".qprompt" : focus); if (f) f.focus(); }
  }
  function confirmFinish() {
    save(); const blank = ans.filter(x => x === null).length;
    if (blank && left() > 0) {
      const msg = app.querySelector("#xmconf") || app.querySelector(".view").appendChild(Object.assign(document.createElement("div"), { id: "xmconf", className: "card pad stack" }));
      msg.innerHTML = `<p>${blank} ${blank === 1 ? "question is" : "questions are"} unanswered. Finish anyway?</p><div class="row" style="gap:8px"><button class="btn btn-primary" id="xyes">Finish and mark</button><button class="btn btn-ghost" id="xno">Keep going</button></div>`;
      msg.querySelector("#xyes").onclick = finish; msg.querySelector("#xno").onclick = () => { msg.remove(); app.querySelector(".qprompt").focus(); };
      msg.querySelector("#xyes").focus(); return;
    }
    finish();
  }
  function finish() {
    if (done) return; save(); stamp(); done = true; clearInterval(examTick);
    const sess = newSession("xm", sj.id), marks = qs.map((q, k) => {
      if (ans[k] === null) return 0;
      if (q.type === "mcq") return +(ans[k] === q.answer);
      const r = checkAnswer(ans[k], autoOf(q.id)); return r && r.ok ? 1 : 0; });
    qs.forEach((q, k) => { if (ans[k] === null) return; // unanswered questions are left out of mastery and the logs
      const row = addAttempt(sess, q, null, marks[k], 1, capSecs(secs[k], estSecs(q)));
      logResult(q, null, marks[k], 1, q.type === "mcq" ? { pick: ans[k], draft: "" } : { draft: ans[k] });
      if (!marks[k]) addMistake(row, q, null, q.type === "mcq" ? { pick: ans[k] } : { draft: ans[k] }); });
    const got = marks.reduce((a, b) => a + b, 0), took = Math.min(limit || Infinity, (Date.now() - t0) / 1000);
    endSession(sess, qs.length, got, qs.length);
    const yours = (q, k) => ans[k] === null ? "<i>Not answered</i>" : q.type === "mcq" ? `${L(ans[k])}. ${txt(q.options[ans[k]])}` : esc(ans[k]);
    const right = q => q.type === "mcq" ? `${L(q.answer)}. ${txt(q.options[q.answer])}` : txt(q.answer);
    app.innerHTML = `<div class="wrap w2 view stack-lg"><div class="card result" data-focus="result" tabindex="-1"><p class="eyebrow">Exam mode · ${esc(subjShort(sj.id))}</p><p class="big">${got}/${qs.length}</p>
          <p class="muted">${Math.round(got / qs.length * 100)}% in ${fmtDur(took)}${limit && left() <= 0 ? " (time ran out)" : ""}. ${qs.length - ans.filter(x => x !== null).length} unanswered.</p>
          <div class="row" style="justify-content:center"><button class="btn btn-primary" id="xagain">New exam</button><a class="btn btn-ghost" href="#dashboard">Dashboard</a></div></div>
        <section class="stack" style="gap:12px"><h2 class="section-h">Question by question</h2><ol class="stack xmres" style="gap:10px;padding:0;list-style:none">${qs.map((q, k) => { const sb = subBySlug[slugOfQ[q.id]];
        return `<li class="card pad stack" style="gap:6px"><p class="small"><b>${k + 1}.</b> ${marks[k] ? '<span class="verdict ok">Correct</span>' : ans[k] === null ? '<span class="verdict no">Not answered</span>' : '<span class="verdict no">Incorrect</span>'} · ${fmtDur(secs[k])}${sb ? ` · <a class="link" href="#${esc(sb.slug)}">${esc(sb.name)}</a>` : ""}</p>
            <p>${txt(q.prompt)}</p><p class="small"><b>Your answer:</b> ${yours(q, k)}</p>
            <details${marks[k] ? "" : " open"}><summary>Solution</summary><div class="model"><b>Answer</b><p>${right(q)}</p>${q.explanation ? `<b class="sub">Explanation</b><p>${txt(q.explanation)}</p>` : ""}</div></details></li>`; }).join("")}</ol></section></div>`;
    typeset(app); app.querySelector("#xagain").onclick = () => examModeView("h1"); app.querySelector("[data-focus=result]").focus(); window.scrollTo(0, 0);
  }
  draw("prompt");
  if (limit) examTick = setInterval(() => { const c = app.querySelector("#xmclock"); if (!c || done) { if (!c) clearInterval(examTick); return; } c.textContent = `Time left ${clockTxt()}`; if (left() <= 0) finish(); }, 1000);
}
// One exam-style question (key "x:" + id) or a subject's whole test (key "t:" + subject id) on one page.
function examPage(key, qs, title) {
  const sj = subjById[qs[0].subject], test = key.startsWith("t:"), back = `#s-${sj.id}`;
  clearInterval(timedTick);
  const sts = examStates[key] || (examStates[key] = qs.map(multiState));
  const ck = examClocks[key] || (examClocks[key] = { acc: 0, run: null }); ck.run = clock();
  const total = qs.reduce((a, q) => a + q.marks, 0), nparts = qs.reduce((a, q) => a + q.parts.length, 0);
  const sumAll = () => sts.reduce((a, st) => { const t = tally(st); return { got: a.got + t.got, marked: a.marked + t.marked }; }, { got: 0, marked: 0 });
  const statusText = () => { const t = sumAll(); return `${t.marked} of ${nparts} parts marked · ${t.got} of ${marksTxt(total)} so far`; };
  const q0 = qs[0];
  app.innerHTML = `<div class="wrap w3 view stack-lg" style="gap:24px">
      <div class="stack" style="gap:8px"><a class="link" href="${back}">← ${esc(sj.name)}</a>
        <span class="call" style="margin-top:8px">${esc(sj.name)} · ${esc(sj.label)}</span>
        <h1 class="page-h1">${txt(title)}</h1>
        <div class="row" style="gap:8px"><span class="tag tag-accent">${marksTxt(total)}</span>${test ? `<span class="tag tag-line">${qs.length} questions</span>` : ""}<span class="tag tag-line">${nparts} parts</span>${!test && challenge.has(q0.id) ? `<span class="tag tag-accent">Challenge</span>` : ""}${!test && q0.tech ? `<span class="tag tag-line">${esc(TECH[q0.tech] || q0.tech)}</span>` : ""}</div>
        <p class="small muted">${test ? "Every exam-style question for this subject, one after another." : esc(q0.source) + "."} Write your working for each part, show its solution, then give yourself the marks you earned.</p>${test ? "" : qinfoHtml(q0, "qinfo-h")}</div>
      <div id="tm" class="card pad stack"></div><p class="sr-only" id="tlive" role="status" aria-live="polite"></p>
      <fieldset id="xlock" style="border:0;padding:0;margin:0;min-width:0"><div class="stack-lg" style="gap:24px">
      ${qs.map((q, j) => `<div class="qcard">${test ? `<h2 class="qprompt">Question ${j + 1}: ${txt(q.title)} <span class="pmarks">${marksTxt(q.marks)}</span>${challenge.has(q.id) ? ` <span class="pmarks">Challenge</span>` : ""}</h2><p class="small muted qsrc">${txt(q.source)}${q.tech ? ` · ${esc(TECH[q.tech] || q.tech)}` : ""}</p>${qinfoHtml(q)}` : ""}<div class="multi" data-q="${j}"></div></div>`).join("")}
      <div id="xend"><div class="dock"><p class="small" id="xstatus" role="status">${esc(statusText())}</p><button class="btn btn-primary go" id="finish">See my marks</button><p class="small" id="xwarn" role="alert" style="width:100%"></p></div></div>
      </div></fieldset>
    </div>`;
  const end = app.querySelector("#xend"), status = app.querySelector("#xstatus"), warn = app.querySelector("#xwarn");
  const box = j => app.querySelector(`[data-q="${j}"]`);
  const mountAll = () => { qs.forEach((q, j) => mountMulti(box(j), q, sts[j], test ? 3 : 2, () => { status.textContent = statusText(); if (sumAll().marked === nparts) warn.textContent = ""; })); glossify(app, sj.id); };
  if (ANS === undefined) loadAnswers().then(() => { if (end.isConnected) mountAll(); }); else mountAll();
  // Timed mode: optional. A disabled fieldset around the questions locks every answer, reveal and marking control in reading time.
  const [readMin, writeMin] = timedMins(qs.reduce((a, q) => a + estSecs(q), 0), test);
  const tmBox = app.querySelector("#tm"), lockBox = app.querySelector("#xlock"), live = m => { app.querySelector("#tlive").textContent = m; };
  const clockText = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  const showStart = () => {
    clearInterval(timedTick); lockBox.disabled = false;
    tmBox.className = "card pad stack"; tmBox.style.cssText = ""; tmBox.parentNode.style.paddingBottom = "";
    tmBox.innerHTML = `<h2 class="h2s">Timed mode (optional)</h2><p class="small">Practise under exam conditions: ${readMin} minutes of reading time, then ${writeMin} minutes of writing time. Answer boxes, solutions and marking are locked while you read. Your work is kept when time is up. Leave this alone to practise without a timer.</p><div><button class="btn btn-ghost" id="tgo">Start timed mode</button></div>`;
    tmBox.querySelector("#tgo").onclick = startTimed;
  };
  const startTimed = () => {
    // pinned to the bottom of the viewport, clear of the sticky header at any width; the page gets bottom padding so it never covers the last question or the marks dock
    tmBox.className = "dock"; tmBox.style.cssText = "position:fixed;left:0;right:0;bottom:0;border-radius:0;padding-bottom:calc(12px + env(safe-area-inset-bottom, 0px))";
    tmBox.innerHTML = `<p class="small" style="margin:0"><b id="tph"></b> <span id="tclk" role="timer" style="font-family:var(--font-display);font-size:1.25rem;font-weight:700"></span></p><button class="btn btn-ghost" id="tstop">Stop timer</button><p class="small" id="tnote" style="width:100%;margin:0"></p>`;
    const ph = tmBox.querySelector("#tph"), clk = tmBox.querySelector("#tclk"), note = tmBox.querySelector("#tnote");
    let phase = "read", end = 0, warned = true;
    const set = (next, msg) => { phase = next; ph.textContent = msg[0]; note.textContent = msg[1]; live(msg[2]); lockBox.disabled = next === "read"; };
    const begin = next => {
      const mins = next === "read" ? readMin : writeMin; end = Date.now() + mins * 60000; warned = mins <= 5;
      set(next, next === "read"
        ? ["Reading time", "You can read and scroll. Answer boxes, solutions and marking are locked until writing time starts.", `Reading time started. ${readMin} minutes.`]
        : ["Writing time", "Everything is unlocked. You will hear when 5 minutes are left.", `Writing time started. ${writeMin} minutes.`]);
    };
    const paint = () => {
      tmBox.parentNode.style.paddingBottom = tmBox.offsetHeight + 16 + "px";
      const left = end - Date.now(); clk.textContent = clockText(left);
      if (left > 0) { if (!warned && left <= 300000) { warned = true; live("5 minutes left"); } return; }
      if (phase === "read") { begin("write"); paint(); return; }
      clearInterval(timedTick); phase = "done";
      set("done", ["Time's up", "Stop writing. Your work is kept. Show each solution, mark your answers, then press See my marks.", "Time's up. Stop writing and mark your answers."]);
    };
    tmBox.querySelector("#tstop").onclick = () => { showStart(); live("Timer stopped."); tmBox.querySelector("#tgo").focus(); };
    begin("read"); paint(); timedTick = setInterval(paint, 1000);
    tmBox.tabIndex = -1; tmBox.focus();
  };
  showStart();
  app.querySelector("#finish").onclick = () => {
    const left = qs.flatMap((q, j) => q.parts.filter(p => sts[j].parts[p.n].got === null).map(p => ({ j, p })));
    if (left.length) {
      const name = ({ j, p }) => test ? `question ${j + 1} part ${p.label}` : `part ${p.label}`;
      warn.textContent = `Mark every part first. ${left.length === 1 ? `Still to mark: ${name(left[0])}.` : left.length <= 4 ? `Still to mark: ${left.map(name).join(", ")}.` : `${left.length} parts still to mark, starting with ${name(left[0])}.`}`;
      const f = box(left[0].j).querySelector(`[data-part="${left[0].p.n}"] [data-open], [data-part="${left[0].p.n}"] input[type=radio]`); if (f) f.focus();
      return;
    }
    delete examStates[key]; clearInterval(timedTick); tmBox.style.display = "none"; tmBox.parentNode.style.paddingBottom = "";
    const got = sumAll().got;
    saveScore(key, got, total);
    // Activity history: the page's time is shared between its questions by their estimated times.
    const est = qs.reduce((a, q) => a + estSecs(q), 0), secs = capSecs(ck.acc + (ck.run ? ck.run() : 0), est), sess = newSession(test ? "test" : "exam", test ? sj.id : q0.id);
    delete examClocks[key];
    qs.forEach((q, j) => { const rows = addMulti(sess, q, sts[j].parts.map(x => x.got), secs * estSecs(q) / est);
      q.parts.forEach(p => { const s = sts[j].parts[p.n]; if (s.got < p.marks) s.mis.k = addMistake(rows[p.n], q, p, { ...s.mis, draft: s.draft.trim(), src: "exam" }).k; }); });
    app.querySelectorAll(".multi [data-mp] [data-mstatus]").forEach(x => { x.textContent = "Saved to your mistake analysis."; });
    endSession(sess, qs.length, got, total);
    if (test) qs.forEach((q, j) => saveScore("x:" + q.id, tally(sts[j]).got, q.marks));
    let logged = 0;
    qs.forEach((q, j) => q.parts.forEach(p => { const g = sts[j].parts[p.n].got; if (g < p.marks && (elog.auto || inLog(q, p))) logged++; logResult(q, p, g, p.marks, { draft: sts[j].parts[p.n].draft.trim() }); }));
    app.querySelectorAll(".multi fieldset.marks").forEach(f => { f.disabled = true; });
    // Marks per subtopic tag, most marks lost first, so the results say what to revise.
    const by = {};
    qs.forEach((q, j) => q.parts.forEach(p => { const r = by[p.topic] || (by[p.topic] = { slug: p.topic, got: 0, of: 0, parts: [] }); const g = sts[j].parts[p.n].got; r.got += g; r.of += p.marks; if (g < p.marks) r.parts.push(test ? `Q${j + 1} ${p.label}` : p.label); }));
    const rows = Object.values(by).sort((a, b) => (b.of - b.got) - (a.of - a.got));
    const lost = rows.filter(r => r.got < r.of).length;
    end.innerHTML = `<div class="card result xres" data-focus="xres"><div class="stack" style="gap:6px;align-items:center"><p class="eyebrow">${test ? "Test complete" : "Question complete"}</p><p class="big">${got}/${total}</p><p class="small muted">marks (${Math.round(got / total * 100)}%)</p></div>
        ${test ? `<h2 class="h2s">Marks by question</h2><div class="tscroll"><table class="rtab"><thead><tr><th scope="col">Question</th><th scope="col">Marks</th></tr></thead><tbody>${qs.map((q, j) => `<tr><th scope="row">${j + 1}. ${txt(q.title)}</th><td>${tally(sts[j]).got}/${q.marks}</td></tr>`).join("")}</tbody></table></div>` : ""}
        <h2 class="h2s">${lost ? "Marks by subtopic, most lost first" : "Full marks in every subtopic"}</h2>
        <div class="tscroll"><table class="rtab"><thead><tr><th scope="col">Subtopic</th><th scope="col">Marks</th><th scope="col">Parts that lost marks</th></tr></thead><tbody>
        ${rows.map(r => { const s = subBySlug[r.slug]; return `<tr><th scope="row"><a class="link" href="#${esc(s.slug)}">${esc(s.name)}</a><span class="xs muted">Topic ${s.topic}: ${esc(s.topicName)}</span></th><td>${r.got}/${r.of}${r.got < r.of ? `<span class="xs"> (lost ${r.of - r.got})</span>` : ""}</td><td>${r.parts.length ? esc(r.parts.join(", ")) : "None"}</td></tr>`; }).join("")}
        </tbody></table></div>
        <p class="small muted">Each subtopic link opens a quiz on that subtopic.${logged ? ` ${logged} ${logged === 1 ? "part that lost marks was" : "parts that lost marks were"} saved to your <a class="link" href="#errors">error log</a>.` : ""}</p>
        <div class="row" style="justify-content:center"><button class="btn btn-primary" id="again">Try again</button><a class="btn btn-ghost" href="${back}">Back to ${esc(sj.name)}</a></div></div>`;
    end.querySelector("#again").onclick = () => { examPage(key, qs, title); window.scrollTo(0, 0); const h1 = app.querySelector("h1"); h1.tabIndex = -1; h1.focus(); };
    const r = end.querySelector("[data-focus]"); r.tabIndex = -1; r.focus();
  };
}

export { timedTick, examClocks, examSection, examListView, examTick, examModeView, examPage };
