// Printable worksheets (#print=).
import { qById, QT } from "./data.js";
import { esc, txt, app } from "./helpers.js";
import { typeset } from "./maths.js";
import { htmlEl } from "./quiz.js";
import { SHARE_ID } from "./share.js";

/* <worksheet> */
// Builds a printable worksheet: numbered questions with space to write, then an answers section that starts on a new page.
// txt renders question text (maths included), esc escapes plain text, marksOf(q) gives a question's marks.
const wsLines = n => Array.from({ length: n }, () => '<div class="wsline"></div>').join("");
const wsMarks = m => `<span class="wsmarks">${m} ${m === 1 ? "mark" : "marks"}</span>`;
const worksheetHtml = (qs, { txt, esc, marksOf }) => {
  const L = k => String.fromCharCode(65 + k);
  const qHtml = qs.map(q => {
    if (q.type === "mcq") return `<li>${wsMarks(1)}<div>${txt(q.prompt)}</div><ol class="wsopts">${q.options.map((o, k) => `<li><b>${L(k)}.</b> ${txt(o)}</li>`).join("")}</ol></li>`;
    if (q.type === "multi") return `<li>${wsMarks(q.marks)}<div><b>${txt(q.title)}</b></div>${q.pieces.map(p => p.kind === "part"
      ? `<div class="wspart">${wsMarks(p.marks)}<b>${esc(p.label)}.</b> ${txt(p.question)}${p.sample ? wsLines(10) : wsLines(Math.max(2, p.marks * 2))}</div>`
      : `<div class="wsinfo">${txt(p.text || "")}</div>`).join("")}</li>`;
    const m = marksOf(q); return `<li>${wsMarks(m)}<div>${txt(q.prompt)}</div>${wsLines(Math.max(3, m * 3))}</li>`;
  }).join("");
  const aHtml = qs.map(q => {
    if (q.type === "mcq") return `<li><b>${L(q.answer)}.</b> ${txt(q.options[q.answer])}${q.explanation ? `<div class="small">${txt(q.explanation)}</div>` : ""}</li>`;
    if (q.type === "multi") return `<li>${q.parts.map(p => `<div><b>${esc(p.label)}.</b> ${txt(p.answer)}</div>`).join("")}</li>`;
    return `<li>${txt(q.answer)}</li>`;
  }).join("");
  return `<ol class="wsq">${qHtml}</ol><section class="wsans"><h2>Answers</h2><ol>${aHtml}</ol></section>`;
};
/* </worksheet> */
// Printable worksheet: #print=<id>.<id>…&n=<title>, the share-link format with its own, larger limit.
const PRINT_MAX = 50;
const printHash = (ids, name) => "print=" + [...new Set(ids)].filter(id => SHARE_ID.test(id)).slice(0, PRINT_MAX).join(".") + (name ? "&n=" + encodeURIComponent(String(name).slice(0, 60)) : "");
function printView(h) {
  const m = /^print=([^&]*)(?:&n=(.*))?$/.exec(h); let name = "";
  try { name = m && m[2] ? decodeURIComponent(m[2]).slice(0, 60) : ""; } catch {}
  const ids = m ? m[1].split(".").filter(id => SHARE_ID.test(id)).slice(0, PRINT_MAX) : [];
  const show = () => {
    const qs = ids.map(id => qById[id]).filter(Boolean);
    if (!qs.length) { app.innerHTML = `<div class="wrap w2 view stack"><h1 class="page-h1">Nothing to print</h1><p class="muted">This worksheet link has no questions that still exist.</p><a class="link" href="#topics">Back to all subjects</a></div>`; return; }
    htmlEl.classList.add("printing");
    const marks = qs.reduce((a, q) => a + (q.type === "multi" ? q.marks : q.type === "mcq" ? 1 : ((QT[q.id] || [])[1] || 2)), 0);
    app.innerHTML = `<div class="ws"><div class="wsbar row" style="gap:12px;margin-bottom:16px"><button class="btn btn-primary" id="wsprint" type="button">Print</button><button class="link" id="wsback" type="button">Back</button><span class="small muted">Prints on A4: questions first, answers on a separate page.</span></div>
        <h1>${esc(name || "Practice worksheet")}</h1><p class="small muted">${qs.length} ${qs.length === 1 ? "question" : "questions"} · ${marks} marks · Helix Revise</p>
        <p class="small" style="margin:8px 0 20px">Name: ________________________ &nbsp; Date: ____________</p>
        ${worksheetHtml(qs, { txt, esc, marksOf: q => (QT[q.id] || [])[1] || 2 })}</div>`;
    typeset(app);
    app.querySelector("#wsprint").onclick = () => window.print();
    app.querySelector("#wsback").onclick = () => history.back();
  };
  show(); // route() has already loaded every subject these ids belong to
}
window.addEventListener("hashchange", () => { if (!location.hash.startsWith("#print=")) htmlEl.classList.remove("printing"); });

export { printHash, printView };
