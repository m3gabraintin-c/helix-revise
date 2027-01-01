// Error log page (#errors).
import { subjects, subjById, qById, subBySlug } from "./data.js";
import { MCAT, misLatest } from "./mistakes.js";
import { esc, txt, app, marksTxt } from "./helpers.js";
import { typeset } from "./maths.js";
import { elog, saveLog, CLEAR_AFTER, elSelect, elFilter } from "./progress.js";
import { infoHtml, solBody } from "./multi-part.js";
import { runQuiz } from "./quiz.js";
import { mpanelHtml, missHtml, ltabs } from "./mistake-panel.js";

// ---- error log page ----
let elRemoved = null; // the last removed entry, for Undo
const elRows = () => Object.entries(elog.items).map(([k, e]) => {
  let q = qById[e.id]; const p = q && q.type === "multi" ? q.parts[e.part] : null, sub = subBySlug[e.slug];
  if (q && q.type === "multi" && !p) q = undefined; // the question is still here, but not this part of it
  return { k, e, q, p, sub, subject: sub ? sub.subject : q && q.subject };
});
function elItem({ k, e, q, p, sub }, n, lm) {
  const mr = q && lm && lm.get(e.id + "#" + (Number.isInteger(e.part) ? e.part : -1));
  const where = sub ? `${esc(subjById[sub.subject].name)} · Topic ${sub.topic}: ${esc(sub.name)}` : "";
  if (!q) return `<li class="card pad elitem" data-k="${esc(k)}"><h2 class="h2s" id="eh-${n}" tabindex="-1">A question that is no longer on the site</h2><div class="row"><button class="btn btn-ghost" data-remove>Remove from log</button></div></li>`;
  const title = p ? `${q.title}, part ${p.label}` : q.prompt;
  const ctx = p ? q.pieces.slice(0, q.pieces.indexOf(p)).filter(x => x.kind === "info") : [];
  const yours = q.type === "mcq" && Number.isInteger(e.pick) ? `<p class="small"><b>Your answer:</b> ${String.fromCharCode(65 + e.pick)}. ${txt(q.options[e.pick] || "")}</p>`
    : e.draft ? `<p class="small eldraft"><b>Your working:</b> ${txt(e.draft)}</p>` : "";
  const sol = q.type === "mcq" ? `<b>Correct answer</b><p>${String.fromCharCode(65 + q.answer)}. ${txt(q.options[q.answer])}</p>${q.explanation ? `<b class="sub">Explanation</b><p>${txt(q.explanation)}</p>` : ""}`
    : q.type === "short" ? `<b>Model answer</b><p>${txt(q.answer)}</p>${q.explanation ? `<b class="sub">Explanation</b><p>${txt(q.explanation)}</p>` : ""}` : solBody(p, q.stepsLabel);
  return `<li class="card pad elitem" data-k="${esc(k)}">
      <p class="call">${where}</p>
      <h2 class="h2s" id="eh-${n}" tabindex="-1">${txt(title)}</h2>
      ${p ? `${ctx.length ? `<details class="elmore"><summary>Show the question's context</summary><div class="info">${ctx.map(infoHtml).join("")}</div></details>` : ""}<p class="pq">${txt(p.question)} <span class="pmarks">${marksTxt(p.marks)}</span></p>` : ""}
      ${q.type === "mcq" ? `<ul class="elopts">${q.options.map((o, j) => `<li><b>${String.fromCharCode(65 + j)}.</b> ${txt(o)}</li>`).join("")}</ul>` : ""}
      <p class="xs muted">Logged ${e.times} ${e.times === 1 ? "time" : "times"} · last on ${esc(e.last)} · scored ${e.got} of ${marksTxt(e.of)}${e.right && e.right >= e.last ? ` · <b>Right on ${esc(e.right)}</b>` : ""}${e.done ? (e.cleared ? ` · <b>Cleared on ${esc(e.cleared)}</b> after ${CLEAR_AFTER} right in a row` : " · <b>Resolved</b>") : e.streak ? ` · right ${e.streak} of ${CLEAR_AFTER} in a row` : ""}</p>
      ${yours}${q.type === "short" && e.miss && e.miss.length && e.got < e.of ? missHtml(e.miss) : ""}
      <details class="elmore"><summary>Show the ${q.type === "multi" ? "solution" : "answer"}</summary><div class="model">${sol}</div></details>
      ${mr ? mpanelHtml(mr, { compare: false, status: false }) : ""}
      <div class="elfields">
        <label>Note to self<textarea class="ans" data-note placeholder="What will you do differently next time?">${esc(e.note || "")}</textarea></label>
      </div>
      <div class="row" style="gap:16px"><label class="row small" style="gap:8px;font-weight:600"><input type="checkbox" data-done ${e.done ? "checked" : ""}>Resolved: I can do this now</label><button class="link" data-remove>Remove from log</button></div>
    </li>`;
}
function errorsView(focusSel) {
  const all = elSelect(elRows(), { show: "all" });
  const shown = elSelect(all, elFilter);
  // Subtopics with entries in the chosen subject, in the subject's own order.
  const slugOpts = elFilter.subject ? (subjById[elFilter.subject] || { allTopics: [] }).allTopics.flatMap(t => t.subtopics).filter(sb => sb.slug === elFilter.slug || all.some(r => r.e.slug === sb.slug)) : [];
  const open = shown.filter(r => !r.e.done && r.q);
  const subjOpts = subjects.filter(sj => sj.id === elFilter.subject || all.some(r => r.subject === sj.id));
  const count = (list, f) => list.reduce((m, r) => { const k = f(r); if (k) m[k] = (m[k] || 0) + 1; return m; }, {});
  // Why marks were lost, from the categories on each open entry's latest mistake (an entry can have several).
  const lm = misLatest(), rc = {}; let unc = 0;
  open.forEach(r => { const m = lm.get(r.e.id + "#" + (Number.isInteger(r.e.part) ? r.e.part : -1)), cs = m ? m.cats : [];
    if (!cs.length) unc++; cs.forEach(c => { rc[c] = (rc[c] || 0) + 1; }); });
  const reasons = [...Object.entries(rc).sort((a, b) => b[1] - a[1]).map(([c, n]) => [MCAT[c][1], n]), ...(unc ? [["Not classified yet", unc]] : [])];
  const hot = Object.entries(count(open, r => r.e.slug)).filter(([s]) => subBySlug[s]).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const practise = [...new Map(open.map(r => [r.q.id, r.q])).values()];
  app.innerHTML = `<div class="wrap w3 view stack-lg" style="gap:24px">
      ${ltabs("errors")}<div class="stack" style="gap:12px"><h1 class="page-h1">Error log</h1>
        <p class="muted">Questions and parts where you lost marks are saved here, on this device only. For each one, pick what went wrong (as many as fit, or none) and note what you will do differently, then practise it again. A question leaves the list by itself once you get it right ${CLEAR_AFTER === 2 ? "twice" : CLEAR_AFTER + " times"} in a row, or tick "Resolved" yourself.</p>
        <label class="row small" style="gap:8px"><input type="checkbox" id="elauto" ${elog.auto ? "checked" : ""}>Add questions I lose marks on automatically</label></div>
      ${all.length ? `<div class="row elfilters">
          <label class="row small" style="gap:8px">Subject <select class="subj-sel" id="elsubj"><option value="">All subjects</option>${subjOpts.map(sj => `<option value="${esc(sj.id)}" ${elFilter.subject === sj.id ? "selected" : ""}>${esc(sj.name)} (${esc(sj.group.replace("VCE · ", ""))})</option>`).join("")}</select></label>
          ${slugOpts.length ? `<label class="row small" style="gap:8px">Subtopic <select class="subj-sel" id="elslug"><option value="">All subtopics</option>${slugOpts.map(sb => `<option value="${esc(sb.slug)}" ${elFilter.slug === sb.slug ? "selected" : ""}>${sb.topic}. ${esc(sb.name)}</option>`).join("")}</select></label>` : ""}
          <label class="row small" style="gap:8px">Show <select class="subj-sel" id="elshow">${[["open", "To review"], ["done", "Resolved"], ["all", "All"]].map(([v, t]) => `<option value="${v}" ${elFilter.show === v ? "selected" : ""}>${t}</option>`).join("")}</select></label></div>
        ${open.length ? `<div class="card pad stack" style="gap:12px">
          <div class="row" style="justify-content:space-between"><p><b>${open.length}</b> to review</p><button class="btn btn-primary" id="elpractise">Practise ${practise.length === 1 ? "this question" : `these ${practise.length} questions`}</button></div>
          <div class="elsum"><div><p class="xs muted">Why you lost marks (<a class="link" href="#mistakes">full analysis</a>)</p><ul>${reasons.map(([t, c]) => `<li>${esc(t)}: ${c}</li>`).join("")}</ul></div>
            <div><p class="xs muted">Subtopics with the most entries</p><ul>${hot.map(([s, c]) => `<li><a class="link" href="#${esc(s)}">${esc(subBySlug[s].name)}</a>: ${c}</li>`).join("")}</ul></div></div></div>` : ""}
        <p class="small" id="elstatus" role="status"></p>
        ${shown.length ? `<ul class="ellist">${shown.map((r, n) => elItem(r, n, lm)).join("")}</ul>` : `<p class="muted">Nothing here with these filters.</p>`}`
    : `<p class="muted">Your error log is empty. When you lose marks on a question, it will appear here.</p><p class="small" id="elstatus" role="status"></p>`}
    </div>`;
  typeset(app);
  const $ = s => app.querySelector(s), status = $("#elstatus");
  $("#elauto").onchange = e => { elog.auto = e.target.checked; saveLog(); status.textContent = elog.auto ? "Questions you lose marks on will be added automatically." : "Automatic adding is off. You can still add questions with the Add to error log button."; };
  if ($("#elsubj")) $("#elsubj").onchange = e => { elFilter.subject = e.target.value; elFilter.slug = ""; errorsView("#elsubj"); };
  if ($("#elslug")) $("#elslug").onchange = e => { elFilter.slug = e.target.value; errorsView("#elslug"); };
  if ($("#elshow")) $("#elshow").onchange = e => { elFilter.show = e.target.value; errorsView("#elshow"); };
  if ($("#elpractise")) $("#elpractise").onclick = () => {
    app.innerHTML = `<div class="wrap w2 view stack-lg" style="gap:24px"><div class="stack" style="gap:4px"><button class="link" id="elback" style="align-self:flex-start">← Back to error log</button><h1 class="page-h1">Practise your error log</h1></div><div id="quiz"></div></div>`;
    $("#elback").onclick = () => errorsView("h1");
    runQuiz($("#quiz"), practise, { onBack: () => errorsView("h1"), backLabel: "Back to error log", kind: "err" });
    const h = $(".qprompt"); if (h) { h.tabIndex = -1; h.focus(); }
  };
  const list = $(".ellist");
  if (list) {
    const entry = el => { const li = el.closest("[data-k]"); return li && { li, k: li.dataset.k, e: elog.items[li.dataset.k] }; };
    // After a re-render, focus the heading of the item that took this one's place (or the page heading).
    const after = (li, msg) => { const n = [...list.children].indexOf(li); errorsView(); const items = app.querySelectorAll(".ellist > li"); const h = items[Math.min(n, items.length - 1)];
      (h ? h.querySelector("h2") : app.querySelector("h1")).focus(); app.querySelector("#elstatus").innerHTML = msg; wireUndo(); };
    list.onchange = ev => { const x = entry(ev.target); if (!x || !x.e) return;
      if (ev.target.matches("[data-done]")) { x.e.done = ev.target.checked; saveLog(x.k);
        if (elFilter.show !== "all") after(x.li, x.e.done ? "Marked as resolved. It is now under Show: Resolved." : "Moved back to To review."); }
    };
    list.oninput = ev => { const x = entry(ev.target); if (x && x.e && ev.target.matches("[data-note]")) { x.e.note = ev.target.value; saveLog(x.k); } };
    list.onclick = ev => { const b = ev.target.closest("[data-remove]"); if (!b) return; const x = entry(b);
      elRemoved = { k: x.k, e: x.e }; delete elog.items[x.k]; saveLog(x.k);
      after(x.li, `Removed from your error log. <button class="link" id="elundo">Undo</button>`); };
  }
  function wireUndo() { const u = app.querySelector("#elundo"); if (u) u.onclick = () => { if (elRemoved) { elog.items[elRemoved.k] = elRemoved.e; saveLog(elRemoved.k); elRemoved = null; errorsView("h1"); app.querySelector("#elstatus").textContent = "Restored."; } }; }
  if (focusSel) { const f = app.querySelector(focusSel); if (f) { if (f.matches("h1")) f.tabIndex = -1; f.focus(); } }
}

export { errorsView };
