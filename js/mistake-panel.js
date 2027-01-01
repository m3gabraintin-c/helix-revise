// The "what went wrong" panel shown under a missed question, and the tabs the two mistake pages share.
import { qById, slugOfQ, QT, subBySlug } from "./data.js";
import { MCATS, NO_CALC, TXT_MAX, clip, editMistake } from "./mistakes.js";
import { esc, txt, app, marksTxt } from "./helpers.js";

// The answer points of a written question's model answer: its sentences, split where one ends and the next begins.
const answerPoints = s => String(s || "").replace(/([.;!?])\s+(?=[A-Z0-9(\\])/g, "$1\u0001").split("\u0001").map(x => x.trim()).filter(Boolean).slice(0, 10);
const misSub = r => subBySlug[r.slug] || (slugOfQ[r.id] && subBySlug[slugOfQ[r.id]]) || null;
const misSubj = r => { const s = misSub(r); return s ? s.subject : (qById[r.id] && qById[r.id].subject) || ""; };
const L = n => String.fromCharCode(65 + n);
const catChips = (sid, cats) => `<div class="mchips">${MCATS.filter(c => !(c[0] === "calc" && NO_CALC.has(sid))).map(([v, t, d]) =>
  `<label class="mchip" title="${esc(d)}"><input type="checkbox" data-mc="${v}" ${cats.includes(v) ? "checked" : ""}><span>${esc(t)}</span></label>`).join("")}</div>`;
const stuckHtml = (name, steps, cur, label) => {
  const opt = (v, html) => `<label><input type="radio" name="${esc(name)}" value="${v}" data-mf="stuck" ${cur === v ? "checked" : ""}><span>${html}</span></label>`;
  return `<fieldset class="mfs"><legend>Where did you get stuck? <span class="muted">(optional)</span></legend><div class="mstuck">
      ${opt("", "Not saying")}${opt("start", "I could not get started")}${steps.map((s, i) => opt(String(i), `<b>${label} ${i + 1}:</b> ${txt(s)}`)).join("")}${opt("none", "I did not get stuck: it was a slip, or I left something out")}</div></fieldset>`;
};
const missHtml = l => `<div><b class="small">Points you missed</b><ul class="small ptm">${l.map(x => `<li>${txt(x)}</li>`).join("")}</ul></div>`;
const compareHtml = (q, r) => { const pts = answerPoints(q.answer), mk = QT[q.id] && QT[q.id][1];
  return `<details class="mcmp"><summary>Compare your answer with the model answer</summary><div class="mcmpg">
      <div><b class="small">Your answer</b>${r.draft ? `<p class="small eldraft">${txt(r.draft)}</p>` : `<p class="small muted">You did not write an answer.</p>`}</div>
      <div><b class="small">Points a full answer makes</b><ol class="small">${pts.map(x => `<li>${txt(x)}</li>`).join("")}</ol>
        <p class="xs muted">${mk ? `Worth about ${marksTxt(mk)} in an exam. ` : ""}These points come from the model answer. They are a guide, not an official marking scheme.</p></div></div></details>`; };
// The panel for one mistake: categories (any number, or none), then optional detail. With opts.part the panel belongs
// to a part of a multi-part question that is not saved yet (it is saved when the student moves on).
function mpanelHtml(r, opts) {
  const o = opts || {}, q = qById[r.id], p = q.type === "multi" && r.part >= 0 ? q.parts[r.part] : null;
  const steps = p ? p.steps.map(x => x.working) : q.type === "short" ? answerPoints(q.answer) : [];
  const lead = p ? `What went wrong in part ${esc(p.label)}?` : "What went wrong?";
  const has = r.note || r.why || r.stuck;
  return `<div class="mpanel" ${o.part ? `data-mp="${r.part}"` : `data-mk="${esc(r.k)}"`}>
      <fieldset class="mfs"><legend>${lead} <span class="muted">Pick any that apply, or skip this.</span></legend>${catChips(misSubj(r), r.cats)}</fieldset>
      <details class="mmore"${o.open ? " open" : ""}><summary>${has ? "More detail" : "Add more detail"}</summary><div class="stack" style="gap:14px">
        ${q.type === "mcq" && Number.isInteger(r.pick) ? `<label class="mfield"><span>Why did you choose ${L(r.pick)}? <span class="muted">(optional)</span></span><textarea class="ans" data-mf="why" maxlength="${TXT_MAX}">${esc(r.why || "")}</textarea></label>` : ""}
        ${steps.length && !(r.miss && !r.stuck) ? stuckHtml(`ms-${r.id}-${r.part}-${r.k}`, steps, r.stuck || "", p ? (p.sample ? "Marking point" : "Step") : "Point") : ""}
        ${q.type === "short" && o.compare !== false ? compareHtml(q, r) : ""}
        <label class="mfield"><span>What confused you? <span class="muted">(optional)</span></span><textarea class="ans" data-mf="note" maxlength="${TXT_MAX}">${esc(r.note || "")}</textarea></label>
      </div></details>
      ${o.status === false ? "" : `<p class="xs muted" data-mstatus role="status">${o.status || `Saved to your <a class="link" href="#mistakes">mistake analysis</a>.`}</p>`}</div>`;
}
// A multi-part question's part, before it is saved: the panel edits the part's state, and the record once it exists.
const mpartHtml = (q, p, s) => mpanelHtml({ k: s.mis.k, id: q.id, part: p.n, slug: p.topic, cats: s.mis.cats, note: s.mis.note, why: "", stuck: s.mis.stuck },
  { part: true, status: s.mis.k ? "" : "Saved to your mistake analysis when you continue." });
// Saved mistake panels anywhere on the page save as they change.
function onPanel(e) {
  const t = e.target, pnl = t.closest && t.closest("[data-mk]"); if (!pnl || !pnl.dataset.mk) return;
  if (t.matches("[data-mc]")) editMistake(pnl.dataset.mk, { cats: [...pnl.querySelectorAll("[data-mc]:checked")].map(x => x.dataset.mc) });
  else if (t.matches("[data-mf]")) editMistake(pnl.dataset.mk, { [t.dataset.mf]: t.dataset.mf === "stuck" ? t.value : clip(t.value) });
  else return;
  const st = pnl.querySelector("[data-mstatus]"); if (st && e.type === "change") st.textContent = "Saved.";
}
app.addEventListener("change", onPanel);
app.addEventListener("input", e => { if (e.target.matches && e.target.matches("textarea[data-mf]")) onPanel(e); });

const ltabs = cur => `<nav class="ltabs" aria-label="Mistakes"><a href="#errors"${cur === "errors" ? ' aria-current="page"' : ""}>Error log</a><a href="#mistakes"${cur === "mistakes" ? ' aria-current="page"' : ""}>Mistake analysis</a></nav>`;

export { misSub, misSubj, L, missHtml, mpanelHtml, mpartHtml, ltabs };
