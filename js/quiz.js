// The quiz runner used by every practice set, and focus mode.
import { slugOfQ, challenge, subBySlug } from "./data.js";
import { misIdx, addMistake } from "./mistakes.js";
import { reportInfo, loadContent, sidOf, aiNote, hintMap, pointMap, reportUrl, glossify, noteBody, getNote, REPO } from "./content.js";
import { diffOf, diffChip, esc, txt, listenBtn, shuffle, app, marksTxt, TECH, printHash } from "./helpers.js";
import { qinfoHtml } from "./question-info.js";
import { typeset } from "./maths.js";
import { saveScore, elog, inLog, logResult } from "./progress.js";
import { raiseCover, clock, estSecs, capSecs } from "./activity.js";
import { MasteryEngine } from "./mastery-engine.js";
import { testedSlug, newSession, addAttempt, addMulti, endSession } from "./attempts.js";
import { checkAnswer, ANS, loadAnswers, autoOf, autoHtml, autoWire, badMsg, ansShown } from "./marking.js";
import { multiState, tally, mountMulti } from "./multi-part.js";
import { fmtDur } from "./format.js";
import { masteryNow } from "./mastery.js";
import { mpanelHtml } from "./mistake-panel.js";

// Focus mode: html.quizzing hides the site header and footer while a question is on screen. route() and the results screen
// turn it off, and the observer does too if the quiz's host leaves the page without a route change (for example a back button that redraws the view).
const htmlEl = document.documentElement; let fmHost = null;
const focusMode = h => { fmHost = h; htmlEl.classList.toggle("quizzing", !!h); };
new MutationObserver(() => { if (fmHost && !fmHost.isConnected) focusMode(null); }).observe(app, { childList: true, subtree: true });

// Quiz runner. Renders into `host`. opts: { slug, backHref } or { onBack, backLabel } for a button instead of a link.
// Each result is { got, of } in marks: MCQ and written questions are worth 1 mark, multi-part questions the sum of their parts.
// A written question with marking points (content/points) is worth one mark a point.
// Lost marks go to the error log (logResult) as each question is marked.
function runQuiz(host, initial, opts) {
  // Sprints (opts.sprint): the quiz is a slice of the pool of 5, 10, 20 or all (0) questions, remembered in localStorage.
  // Only a run that covers the whole pool can set a subtopic's best score, so a best-of-10 never stands in for the subtopic.
  const mix = l => opts.ordered ? [...l] : shuffle(l); // opts.ordered keeps the given order (Build a quiz, easy first)
  let pool = initial, queue = mix(pool), cap = 0, i = 0, results = [], picked = null, revealed = false, mst = null, sdraft = "", chk = null, selfMark = false, qhint = false, ticks = new Set(); // ticks: the marking points ticked so far; qhint: the hint for a single question is open; chk: result of Check on an auto-marked question; selfMark: "Mark it myself instead"
  const sprintOn = !!opts.sprint && initial.length > 5, seen = new Map(), SPK = "helix-sprint-v1";
  if (sprintOn) { try { const v = localStorage.getItem(SPK); cap = v === "all" ? 0 : [5, 10, 20].includes(+v) ? +v : 10; } catch { cap = 10; } }
  let told = false; // opts.onDone has been called for this run
  const take = () => cap ? queue.slice(0, cap) : queue;
  let order = take(), m0 = opts.sprint ? masteryNow() : null; // mastery before this sprint: read once here, compared once at the end
  let focusTo = null; // which part to focus after the next render, so keyboard users keep their place
  // Activity history: each run of the quiz is a session, and each question is timed from when it first shows.
  let sess = newSession(opts.kind || "mix", opts.ref), shown = -1, qClock = clock();
  const sum = (k) => results.reduce((a, r) => a + r[k], 0);
  const commit = r => { results.push(r); seen.set(order[i].id, r.got >= r.of);
    if (results.length !== order.length) return;
    if (opts.slug && pool === initial && order.length === initial.length) saveScore(opts.slug, sum("got"), sum("of"));
    if (opts.slug) raiseCover(opts.slug);
    endSession(sess, order.length, sum("got"), sum("of")); };
  let mk = ""; // the mistake record for the current question, when it lost its mark
  let conf = null; // how sure the student said they were, before answering (optional)
  const record = (got, extra, of = 1) => { const q = order[i], row = addAttempt(sess, q, null, got, of, capSecs(qClock(), estSecs(q)), conf);
    mk = got < of ? addMistake(row, q, null, extra).k : ""; commit({ got, of, pts: !!(extra && extra.miss), by: [[testedSlug(q, null), got, of]] }); focusTo = "after"; render(); };
  let early = false; // finished before the end: results cover the questions answered, and the best score is not saved
  const restart = (p, c, q2) => { ticks = new Set(); pool = p; queue = q2 || mix(pool); cap = c; told = false; order = take(); m0 = opts.sprint ? masteryNow() : null; i = 0; results = []; picked = null; revealed = false; mst = null; chk = null; selfMark = false; qhint = false; mk = ""; conf = null; early = false; sess = newSession(opts.kind || "mix", opts.ref); shown = -1; focusTo = "prompt"; render(); };
  const finishEarly = () => { if (opts.slug) raiseCover(opts.slug); order = order.slice(0, results.length); i = order.length; early = true; mst = null; mk = ""; conf = null;
    endSession(sess, order.length, sum("got"), sum("of")); focusTo = "result"; render(); host.scrollIntoView({ block: "nearest" }); };
  const next = () => { ticks = new Set(); picked = null; revealed = false; mst = null; chk = null; selfMark = false; qhint = false; mk = ""; conf = null; i++; focusTo = i >= order.length ? "result" : "prompt"; render(); host.scrollIntoView({ block: "nearest" }); };
  const nextLabel = () => i + 1 === order.length ? "See results" : "Next question";
  const multiStatus = q => { const t = tally(mst); return t.marked === q.parts.length ? `All parts marked: ${t.got} of ${marksTxt(q.marks)}.${t.got < q.marks ? ` Parts that lost marks are saved to your mistake analysis${elog.auto ? " and error log" : ""} when you continue.` : ""}` : `${t.marked} of ${q.parts.length} parts marked. Show each solution and give yourself a mark to continue.`; };
  const logLine = q => inLog(q, null) ? `<p class="small muted" data-logline tabindex="-1">Saved to your <a class="link" href="#errors">error log</a>.</p>` : `<button class="link" id="addlog" style="align-self:flex-start">Add to error log</button>`;
  // Time, weakest subtopic and mastery change for this sprint. Mastery is read once now and compared with m0 from the start.
  function sprintSummary() {
    const by = {};
    results.forEach(r => (r.by || []).forEach(([sl, g, o]) => { const b = by[sl] || (by[sl] = { got: 0, of: 0 }); b.got += g; b.of += o; }));
    const slugs = Object.keys(by).filter(sl => subBySlug[sl]), weak = slugs.filter(sl => by[sl].of > by[sl].got).sort((a, b) => (by[b].of - by[b].got) - (by[a].of - by[a].got))[0];
    const m1 = slugs.length ? masteryNow() : null, MS = MasteryEngine.show;
    const row = sl => { const a = MS(m0.subs[sl]), b = MS(m1.subs[sl]);
      return `<li><span>${esc(subBySlug[sl].name)}</span> <span class="small muted">${b ? `${a ? `about ${a.value}` : "not rated before"} → about ${b.value}` : "Not enough answers yet"}</span>${b ? `<div class="mbar" aria-hidden="true"><span data-to="${b.value}" style="width:${a ? a.value : 0}%"></span></div>` : ""}</li>`; };
    return `<p class="small">Time taken: ${fmtDur(sess.secs)}</p>
        <p class="small">${weak ? `Weakest this sprint: ${esc(subBySlug[weak].name)} (${by[weak].of - by[weak].got} ${by[weak].of - by[weak].got === 1 ? "mark" : "marks"} lost).` : "You lost no marks this sprint."}</p>
        ${slugs.length ? `<div class="stack" style="width:100%;text-align:left;gap:8px"><h2 class="h2s">Mastery change</h2><ul class="mlist">${slugs.map(row).join("")}</ul></div>` : ""}`;
  }
  // Marking points for a written question: one tick, one mark. Without them (not loaded, or none written) it is Got it / Missed it.
  const pointsOf = q => q.type === "short" && pointMap[q.id] || null;
  const pointsHtml = (q, pts, done) => done ? `<div><b class="small">Marking points</b><ul class="ptr">${pts.map((p, k) => `<li class="${ticks.has(k) ? "hit" : ""}"><b class="small">${ticks.has(k) ? "Made" : "Missed"}</b><span>${txt(p)}</span></li>`).join("")}</ul></div>`
    : `<fieldset class="pts"><legend>Tick each point your answer made</legend>${pts.map((p, k) => `<label><input type="checkbox" data-pt="${k}" ${ticks.has(k) ? "checked" : ""}><span>${txt(p)}</span></label>`).join("")}</fieldset>
        <div class="row" style="gap:8px"><button class="btn btn-primary" id="savept">${saveTxt(pts)}</button><button class="btn btn-ghost" id="got">Made all</button><button class="btn btn-ghost" id="miss">Made none</button></div>
        <p class="xs muted">One mark a point. Accept the same idea in other words, or another point that answers the question as well. ${aiNote("marking points for " + q.id)}</p>`;
  const saveTxt = pts => `Save mark: ${ticks.size} of ${pts.length}`;
  const savePoints = (q, pts) => { const miss = pts.filter((_, k) => !ticks.has(k)), got = ticks.size, x = { draft: sdraft, miss };
    logResult(q, null, got, pts.length, x); record(got, x, pts.length); };
  const loadPoints = q => { const sid = sidOf(q); if (!sid || q.type !== "short" || q.id in pointMap) return;
    loadContent("points", sid).then(p => { if (!p) return; Object.assign(pointMap, p);
      // Swap the two buttons for the tick list if they are already showing and nothing has been marked.
      if (p[q.id] && order[i] === q && revealed && results.length === i && host.isConnected) { focusTo = "model"; render(); } }); };
  // A hint for a single (not multi-part) question, keyed by its id in content/hints/<subject>.json. Offered until the answer is seen.
  const qhintHtml = (q, done) => {
    const h = hintMap[q.id];
    if (!h || done) return "";
    return qhint ? `<div class="model hint" data-hintbox tabindex="-1"><b class="sub">Hint</b><p>${txt(h)}</p><p class="xs muted">${aiNote("hint for " + q.id)}</p></div>`
      : `<button class="btn btn-ghost" id="qhintb">Show a hint</button>`;
  };
  const wireHint = (q, done) => {
    const box = host.querySelector("#qhint"); if (!box) return;
    const paint = () => { box.innerHTML = qhintHtml(q, done); typeset(box);
      const b = box.querySelector("#qhintb"); if (b) b.onclick = () => { qhint = true; paint(); box.querySelector("[data-hintbox]").focus(); }; };
    paint();
    const sid = sidOf(q);
    if (sid && !(q.id in hintMap)) loadContent("hints", sid).then(h => {
      if (!h || !h[q.id]) return; hintMap[q.id] = h[q.id];
      if (order[i] === q && box.isConnected && !box.contains(document.activeElement)) paint(); });
  };
  function render() {
    if (!order.length) { host.innerHTML = `<p class="muted">No questions yet for this subtopic.</p>`; return; }
    if (i >= order.length) {
      focusMode(null);
      const got = sum("got"), of = sum("of"), pct = Math.round(got / of * 100);
      const more = sprintOn && cap && cap < pool.length && pool === initial; // another sprint is left in the pool
      const missed = order.filter((_, k) => results[k].got < results[k].of);
      host.innerHTML = `<div class="card result" data-focus="result"><p class="eyebrow">${early ? "Quiz ended early" : "Quiz complete"}</p><div><p class="big">${got}/${of}</p><p class="small muted" style="margin-top:6px">${of === order.length ? (of === 1 ? "mark" : "marks") : `marks from ${order.length} questions`}</p></div>
          <p class="muted">${pct >= 80 ? "Excellent work." : pct >= 50 ? "Good effort. Review the ones you missed." : "Keep going. Try the missed questions again."}</p>
          ${early && opts.slug ? `<p class="small muted">Your answers count towards your dashboard and mastery. The best score for this subtopic is only saved when you finish the whole quiz.</p>` : ""}
          ${!early && opts.slug && order.length < initial.length ? `<p class="small muted">Your answers count towards your dashboard, mastery and this subtopic's progress bar, which shows how much of this subtopic you have got right so far.</p>` : ""}
          ${opts.sprint ? sprintSummary() : ""}
          <div class="row" style="justify-content:center">${more ? `<button class="btn btn-primary" id="rMore">One more sprint</button>` : ""}${missed.length ? `<button class="btn ${more ? "btn-ghost" : "btn-primary"}" id="rMissed">Retry ${missed.length} missed</button>` : ""}<button class="btn btn-ghost" id="rAll">Restart quiz</button>${opts.onBack ? `<button class="btn btn-ghost" id="rBack">${esc(opts.backLabel)}</button>` : `<a class="btn btn-ghost" href="${opts.backHref}">${esc(opts.backLabel || "All topics")}</a>`}</div></div>`;
      if (opts.onDone && !told) { told = true; opts.onDone({ got, of, n: order.length }); }
      host.querySelectorAll(".mbar span[data-to]").forEach(b => { void b.offsetWidth; b.style.width = b.dataset.to + "%"; }); // animate from the old mastery to the new
      if (more) host.querySelector("#rMore").onclick = () => { // the questions not answered yet this session, then the ones answered wrongly, then the rest
        const pr = x => seen.has(x.id) ? (seen.get(x.id) ? 2 : 1) : 0;
        restart(initial, cap, [0, 1, 2].flatMap(k => mix(initial.filter(x => pr(x) === k)))); };
      if (missed.length) host.querySelector("#rMissed").onclick = () => restart(missed, 0);
      host.querySelector("#rAll").onclick = () => restart(initial, cap);
      if (opts.onBack) host.querySelector("#rBack").onclick = opts.onBack;
      applyFocus();
      return;
    }
    const q = order[i], answered = results.length > i, res = results[i];
    if (shown !== i) { shown = i; qClock = clock(); }
    const dots = order.map((_, k) => { const r = results[k]; return `<span class="${r ? (r.got === r.of ? "d-good" : r.got ? "d-part" : "d-bad") : k === i ? "d-cur" : ""}"></span>`; }).join("");
    let body;
    if (q.type === "multi") {
      if (!mst) mst = multiState(q);
      body = `<p class="small muted qsrc">${txt(q.source)}</p>${qinfoHtml(q)}<div class="multi" id="multi"></div>
          <div class="stack" data-focus="after" style="margin-top:20px;align-items:flex-start"><p class="small muted" id="mstatus" role="status">${esc(multiStatus(q))}</p><div id="mnext"></div></div>`;
    } else if (q.type === "mcq") {
      body = `<div class="opts">${q.options.map((o, k) => {
        let cls = ""; if (answered && k === q.answer) cls = k === picked ? "right hit" : "right"; else if (answered && k === picked) cls = "wrong";
        const note = answered ? (k === q.answer ? " (correct answer)" : k === picked ? " (your answer)" : "") : "";
        return `<button class="opt ${cls}" data-k="${k}" ${answered ? "disabled" : ""}><span class="letter">${String.fromCharCode(65 + k)}</span><span>${txt(o)}${note ? `<span class="sr-only">${note}</span>` : ""}</span></button>`;
      }).join("")}</div>`;
    } else if (!revealed && autoOf(q.id) && !selfMark) {
      body = `${autoHtml(esc(q.id), autoOf(q.id), "Your answer")}<button class="link" id="selfmark" style="align-self:flex-start;margin-top:8px">Mark it myself instead</button>`;
    } else if (!revealed) {
      body = `<div class="stack" style="gap:12px;align-items:flex-start"><label class="sr" for="ans-${esc(q.id)}">Your answer</label><textarea class="ans" id="ans-${esc(q.id)}" placeholder="Write your answer (optional), then reveal the model answer."></textarea><button class="btn btn-primary" id="reveal">Show answer</button></div>`;
    } else {
      // The explanation sits with the model answer, so it is there while you mark yourself.
      body = `<div class="stack"><div class="model" data-focus="model"><b>Model answer</b><p>${txt(q.answer)}</p>${q.explanation ? `<b class="sub">Explanation</b><p>${txt(q.explanation)}</p>` : ""}</div>${listenBtn()}${pointsOf(q) && (!answered || res.pts) ? pointsHtml(q, pointsOf(q), answered) : answered ? "" : `<div class="row" style="gap:8px"><span class="small muted" style="width:100%">Did you get it?</span><button class="btn btn-good" id="got">Got it</button><button class="btn btn-bad" id="miss">Missed it</button></div>`}</div>`;
    }
    const after = answered ? `<div class="stack" data-focus="after" style="margin-top:20px;align-items:flex-start">${q.type === "mcq" ? `<p class="verdict ${res.got ? "ok" : "no"}">${res.got ? "Correct!" : `Not quite. The answer is ${String.fromCharCode(65 + q.answer)}.`}</p>${q.explanation ? `<p class="small muted">${txt(q.explanation)}</p>` : ""}` : `<p class="verdict ${res.got === res.of ? "ok" : "no"}">${chk ? (res.got ? "Correct" : `Not quite: the answer is ${esc(ansShown(autoOf(q.id)))}`) : res.pts ? `You gave yourself ${res.got} of ${marksTxt(res.of)}.` : res.got ? "Marked as got it." : "Marked as missed."}</p>${chk && chk.note ? `<p class="small muted">${esc(chk.note)}</p>` : ""}`}${res.got < res.of && mk && misIdx.get(mk) ? mpanelHtml(misIdx.get(mk)) : ""}${logLine(q)}<button class="btn btn-primary" id="next">${nextLabel()}</button></div>` : "";
    const kind = q.type === "mcq" ? "Multiple choice" : q.type === "multi" ? `Multi-part · ${marksTxt(q.marks)}` : (q.type === "short" && autoOf(q.id) && !selfMark ? "Written · auto-marked" : "Written · self-mark");
    // Asked before the answer is seen, so it reflects how sure the student really was. It feeds topic mastery.
    const confHtml = q.type !== "multi" && !answered && !(q.type === "short" && revealed) ? `<fieldset class="conf"><legend>How sure are you? <span class="muted">(optional)</span></legend>${[[0, "Guessing"], [1, "Unsure"], [2, "Sure"]].map(([v, t]) =>
      `<label><input type="radio" name="conf-${esc(q.id)}" value="${v}" data-conf ${conf === v ? "checked" : ""}><span>${t}</span></label>`).join("")}</fieldset>` : "";
    focusMode(host);
    const printLink = !results.length && i === 0 ? `<p class="xs" style="margin:0"><a class="link" href="#${printHash(order.map(x => x.id), opts.printName || "")}">Print this set as a worksheet</a></p>` : "";
    const lenHtml = sprintOn && !results.length ? `<fieldset class="conf" style="margin:0"><legend>Quiz length</legend>${[[5, "5"], [10, "10"], [20, "20"], [0, "All"]].map(([v, t]) =>
      `<label><input type="radio" name="sp-len" value="${v}" ${cap === v ? "checked" : ""}><span>${t}</span></label>`).join("")}</fieldset>` : "";
    const bar = `<div class="qbar">${opts.onBack ? `<button class="link qleave" id="qleave">Leave quiz</button>` : `<a class="link qleave" href="${opts.backHref}">Leave quiz</a>`}<span class="small" style="font-weight:600">Question ${i + 1} of ${order.length}</span>
        <div class="qtrack" role="progressbar" aria-label="Quiz progress" aria-valuemin="0" aria-valuemax="${order.length}" aria-valuenow="${i + 1}" aria-valuetext="Question ${i + 1} of ${order.length}"><span style="width:${(i + 1) / order.length * 100}%"></span></div></div>`;
    host.innerHTML = `${bar}<div class="stack" style="gap:20px">${lenHtml}${printLink}<div class="dots" aria-hidden="true">${dots}</div>
        <div class="qcard"><div class="qmeta">${challenge.has(q.id) ? '<span class="chip chip-c">Challenge</span>' : ""}<span class="chip">${kind}</span>${q.tech ? `<span class="chip">${esc(TECH[q.tech] || q.tech)}</span>` : ""}${diffChip(diffOf(q.id))}</div>
        <h2 class="qprompt" data-focus="prompt">${txt(q.type === "multi" ? q.title : q.prompt)}</h2>${q.type === "multi" ? "" : listenBtn()}${q.type === "multi" ? "" : qinfoHtml(q)}${q.type === "multi" ? "" : `<div id="qhint">${qhintHtml(q, answered || revealed)}</div>`}${confHtml}${body}${after}</div>
        ${results.length && results.length < order.length && order.length > 5 ? `<button class="link qend" id="endq">Finish now and see results for the ${results.length} ${results.length === 1 ? "question" : "questions"} answered</button>` : ""}
        <p class="xs"><a class="link" href="${esc(reportUrl(REPO, reportInfo(q)))}" target="_blank" rel="noopener">Report a problem with this question</a></p>
        <p class="xs muted keys">Keys: ${q.type === "mcq" ? "1–9 or A–I choose · " : q.type === "short" ? (autoOf(q.id) && !selfMark && !revealed ? "Enter checks your answer · " : `R show answer (Ctrl/⌘+Enter while typing) · ${pointsOf(q) ? "1–9 tick a point, then Enter saves · G all · M none" : "G got it · M missed it"} · `) : ""}Enter next</p></div>`;
    host.querySelectorAll(".opt").forEach(b => b.onclick = () => { const k = +b.dataset.k, g = k === q.answer ? 1 : 0; picked = k; logResult(q, null, g, 1, { pick: k, draft: "" }); record(g, { pick: k }); });
    const $ = id => host.querySelector("#" + id);
    host.querySelectorAll("[data-conf]").forEach(x => x.onchange = () => { conf = +x.value; });
    if ($("qleave")) $("qleave").onclick = () => { focusMode(null); opts.onBack(); };
    host.querySelectorAll("[name=sp-len]").forEach(x => x.onchange = () => { cap = +x.value; order = take();
      try { localStorage.setItem(SPK, cap ? String(cap) : "all"); } catch {}
      render(); host.querySelector("[name=sp-len]:checked").focus(); });
    if ($("reveal")) $("reveal").onclick = () => { sdraft = host.querySelector("textarea.ans").value.trim(); revealed = true; focusTo = "model"; render(); };
    if ($("selfmark")) $("selfmark").onclick = () => { selfMark = true; focusTo = "prompt"; render(); };
    const pts = pointsOf(q);
    host.querySelectorAll("[data-pt]").forEach(x => x.onchange = () => { ticks[x.checked ? "add" : "delete"](+x.dataset.pt); $("savept").textContent = saveTxt(pts); });
    if ($("savept")) { $("savept").onclick = () => savePoints(q, pts);
      $("got").onclick = () => { ticks = new Set(pts.keys()); savePoints(q, pts); };
      $("miss").onclick = () => { ticks = new Set(); savePoints(q, pts); }; }
    else if ($("got")) $("got").onclick = () => { logResult(q, null, 1, 1, { draft: sdraft }); record(1); };
    if ($("miss") && !$("savept")) $("miss").onclick = () => { logResult(q, null, 0, 1, { draft: sdraft }); record(0, { draft: sdraft }); };
    if ($("next")) $("next").onclick = next;
    if ($("endq")) $("endq").onclick = finishEarly;
    if (q.type !== "multi") wireHint(q, answered || revealed);
    loadPoints(q);
    if ($("addlog")) $("addlog").onclick = () => {
      logResult(q, null, res.got, res.of, q.type === "mcq" ? { pick: picked, draft: "" } : { draft: sdraft, ...(res.pts && { miss: pts.filter((_, k) => !ticks.has(k)) }) }, true);
      $("addlog").outerHTML = logLine(q);
      host.querySelector("[data-logline]").focus(); // the button is gone, so keep focus on its replacement
    };
    typeset(host);
    const ab = host.querySelector(".autoin");
    if (ab) { const e = autoOf(q.id);
      autoWire(ab.parentNode, box => { const v = box.querySelector("[data-ain]").value, r = checkAnswer(v, e);
        if (!r) { box.querySelector("[data-amsg]").textContent = badMsg(e); return; }
        chk = r; sdraft = v.trim(); revealed = true; logResult(q, null, +r.ok, 1, { draft: sdraft }); record(+r.ok, { draft: sdraft }); }); }
    if (q.type === "multi") {
      // The result is committed on Next, so marks can be changed until then.
      const status = $("mstatus"), nx = $("mnext");
      mountMulti($("multi"), q, mst, 3, () => {
        const s = multiStatus(q); if (status.textContent !== s) status.textContent = s;
        status.classList.toggle("pulse", tally(mst).marked === q.parts.length && tally(mst).got === q.marks);
        if (tally(mst).marked === q.parts.length && !nx.firstChild) {
          nx.innerHTML = `<button class="btn btn-primary" id="next">${nextLabel()}</button>`;
          nx.firstChild.onclick = () => {
            q.parts.forEach(p => logResult(q, p, mst.parts[p.n].got, p.marks, { draft: mst.parts[p.n].draft.trim() }));
            const rows = addMulti(sess, q, mst.parts.map(x => x.got), capSecs(qClock(), estSecs(q)));
            q.parts.forEach(p => { const s = mst.parts[p.n]; if (s.got < p.marks) addMistake(rows[p.n], q, p, { ...s.mis, draft: s.draft.trim() }); });
            commit({ got: tally(mst).got, of: q.marks, by: q.parts.map(p => [p.topic, mst.parts[p.n].got, p.marks]) }); next();
          };
        }
      });
    }
    applyFocus();
    glossify(host, sidOf(q));
    // After a wrong answer, offer the subtopic's refresher inline.
    const slug = slugOfQ[q.id];
    if (answered && q.type !== "multi" && res.got < res.of && slug) getNote(slug).then(n => { const a = host.querySelector('[data-focus="after"]');
      if (!n || order[i] !== q || !a || a.querySelector("[data-rev]")) return;
      a.insertAdjacentHTML("afterbegin", `<button type="button" class="link" data-rev aria-expanded="false">Review the key idea (60 s)</button><div class="note-in" hidden>${noteBody(n, slug)}</div>`);
      const b = a.querySelector("[data-rev]"), box = a.querySelector(".note-in"); typeset(box);
      b.onclick = () => { box.hidden = !box.hidden; b.setAttribute("aria-expanded", String(!box.hidden)); }; });
  }
  function applyFocus() {
    const t = focusTo && host.querySelector(`[data-focus="${focusTo}"]`);
    focusTo = null;
    if (t) { t.tabIndex = -1; t.focus({ preventScroll: false }); }
  }
  // The answers file loads on the first quiz; until then (or if it cannot load) written questions are self-marked.
  if (ANS === undefined) loadAnswers().then(() => { if (host.isConnected) render(); }); else render();
}

export { htmlEl, focusMode, runQuiz };
