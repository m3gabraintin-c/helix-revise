// Multi-part questions: drawing the parts and self-marking them.
import { clip, editMistake } from "./mistakes.js";
import { loadContent, sidOf, aiNote, hintMap } from "./content.js";
import { esc, txt, listenBtn, marksTxt } from "./helpers.js";
import { typeset } from "./maths.js";
import { checkAnswer, autoOf, autoHtml, autoWire, badMsg } from "./marking.js";
import { mpartHtml } from "./mistake-panel.js";

// ---- multi-part questions ----
// st = { parts: [{ open, got, draft }] } belongs to the caller, so re-rendering a question restores the student's place.
const multiState = q => ({ parts: q.parts.map(() => ({ open: false, shown: 0, got: null, chk: null, draft: "", mis: { cats: [], note: "", stuck: "", k: "" } })) });
const tally = st => ({ got: st.parts.reduce((a, s) => a + (s.got || 0), 0), marked: st.parts.filter(s => s.got !== null).length });
const tableHtml = t => `<div class="tscroll"><table class="dtab"><tbody>${t.rows.map(r => `<tr>${r.map((c, k) => k ? `<td>${txt(c)}</td>` : `<th scope="row">${txt(c)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
// Diagram SVGs come from DATA (checked by scripts/verify.py) and carry aria-hidden; the wrapper gives the text alternative.
const infoBody = p => `${p.text ? `<p>${txt(p.text)}</p>` : ""}${p.table ? tableHtml(p.table) : ""}${p.diagram ? `<div class="dia" role="img" aria-label="${esc(p.diagram.alt)}">${p.diagram.svg}</div>` : ""}`;
const infoHtml = p => `<div class="info">${infoBody(p)}</div>${listenBtn()}`;
const stepLi = (x, marks) => `<li>${txt(x.working)}${marks && x.marks ? ` <span class="mk">${marksTxt(x.marks)}</span>` : ""}</li>`;
const solBody = (p, label) => `<b>Answer</b><p>${txt(p.answer)}</p>
      ${p.sample ? `<b class="sub">Sample response</b><div class="sample">${p.sample.map(x => `<p>${txt(x)}</p>`).join("")}</div>` : ""}
      <b class="sub">${p.sample ? "Marking guide" : label}</b><ol class="steps">${p.steps.map(x => stepLi(x, true)).join("")}</ol>
      ${p.mistake ? `<div class="mistake"><b>Common mistake</b><p>${txt(p.mistake)}</p></div>` : ""}`;
const solHtml = (q, p, s) => `${s.chk ? `<p class="verdict ${s.chk.ok ? "ok" : "no"}">${s.chk.ok ? "Correct" : "Not quite"}${s.chk.note ? ` <span class="small muted" style="font-weight:400">${esc(s.chk.note)}</span>` : ""}</p>` : ""}<div class="model sol" data-focus="sol-${p.n}">${solBody(p, q.stepsLabel)}</div>${listenBtn()}
    <fieldset class="marks"><legend>Your mark for part ${esc(p.label)}, out of ${p.marks}</legend><div class="mopts">${Array.from({ length: p.marks + 1 }, (_, k) =>
    `<label><input type="radio" name="m-${esc(q.id)}-${p.n}" value="${k}" data-mark="${p.n}" ${s.got === k ? "checked" : ""}><span>${k}</span></label>`).join("")}</div></fieldset>
    <div class="mslot" data-mslot="${p.n}"${s.got !== null && s.got < p.marks ? "" : " hidden"}>${mpartHtml(q, p, s)}</div>`;
// An unrevealed part offers its steps one at a time (s.shown of them so far) or the full solution. Sample responses and one-step parts keep the single button.
// The answer comes after the last step, since it is the result of the working. Marks per step appear with the full solution.
const slotHtml = (q, p, s) => {
  if (s.open) return solHtml(q, p, s);
  const h = hintMap[q.id + "#" + p.n], hb = h && !s.hint && !s.shown ? `<button class="btn btn-ghost" data-hint="${p.n}">Show a hint<span class="sr-only"> for part ${esc(p.label)}</span></button>` : "",
    hh = h && s.hint ? `<div class="model hint" data-hintbox tabindex="-1"><b class="sub">Hint</b><p>${txt(h)}</p><p class="xs muted">${aiNote("hint for " + q.id + " part " + p.label)}</p></div>` : "";
  const e = autoOf(q.id + "#" + p.n), pre = e ? autoHtml(esc(q.id) + "-" + p.n, e, `Your answer for part ${esc(p.label)}`) : "";
  const full = `<button class="btn btn-ghost" data-open="${p.n}">${p.sample ? "Show sample response" : p.steps.length > 1 ? "Show full solution" : "Show solution"}<span class="sr-only"> for part ${esc(p.label)}</span></button>`;
  if (p.sample || p.steps.length < 2) return pre + (hb || hh ? `${hh}<div class="row" style="gap:8px">${hb}${full}</div>` : full);
  return `${pre}${hh}${s.shown ? `<div class="model sol"><b class="sub">${q.stepsLabel}</b><ol class="steps">${p.steps.slice(0, s.shown).map(x => stepLi(x, false)).join("")}</ol></div>${listenBtn()}` : ""}
      <div class="row" style="gap:8px">${hb}<button class="btn btn-ghost" data-step="${p.n}">${s.shown ? "Show next step" : "Show first step"}<span class="sr-only"> for part ${esc(p.label)}</span></button>${full}</div>`;
};
const partHtml = (q, p, s, hl) => { const id = `${esc(q.id)}-${p.n}`; return `<section class="part" role="group" data-part="${p.n}" aria-labelledby="ph-${id}">
      <h${hl} class="phead" id="ph-${id}"><span aria-hidden="true">${esc(p.label)}.</span><span class="sr-only">Part ${esc(p.label)}</span></h${hl}>
      <div class="pbody"><p class="pq">${txt(p.question)} <span class="pmarks">${marksTxt(p.marks)}</span></p>${listenBtn()}
        <label class="sr" for="w-${id}">Your working for part ${esc(p.label)}</label>
        <textarea class="ans" id="w-${id}" data-w="${p.n}" placeholder="Your working (optional)">${esc(s.draft)}</textarea>
        <div class="slot" data-slot="${p.n}">${slotHtml(q, p, s)}</div></div></section>`; };
// Render q's pieces into host and wire them up. hl is the heading level for parts. onChange runs after every reveal or mark.
function mountMulti(host, q, st, hl, onChange) {
  host.innerHTML = q.pieces.map(p => p.kind === "part" ? partHtml(q, p, st.parts[p.n], hl) : infoHtml(p)).join("") + `<div class="sr-only" aria-live="polite"></div>`;
  // Correct: full marks preselected. Not quite: 0 preselected for the student to award method marks. Both stay editable.
  const check = box => {
    const slot = box.closest("[data-slot]"), n = +slot.dataset.slot, p = q.parts[n], s = st.parts[n];
    const r = checkAnswer(box.querySelector("[data-ain]").value, autoOf(q.id + "#" + n));
    if (!r) { box.querySelector("[data-amsg]").textContent = badMsg(autoOf(q.id + "#" + n)); return; }
    s.chk = r; s.open = true; s.got = r.ok ? p.marks : 0;
    slot.innerHTML = slotHtml(q, p, s); typeset(slot);
    const f = slot.querySelector("[data-focus]"); f.tabIndex = -1; f.focus();
    host.lastElementChild.textContent = `${r.ok ? "Correct" : "Not quite"}, part ${p.label}. Solution shown. ${s.got} of ${p.marks} marks selected.`;
    onChange();
  };
  autoWire(host, check);
  host.onclick = e => {
    const hb = e.target.closest("[data-hint]");
    if (hb) { const n = +hb.dataset.hint, slot = host.querySelector(`[data-slot="${n}"]`); st.parts[n].hint = true;
      slot.innerHTML = slotHtml(q, q.parts[n], st.parts[n]); typeset(slot); slot.querySelector("[data-hintbox]").focus(); return; }
    const b = e.target.closest("[data-open], [data-step]"); if (!b) return;
    const step = "step" in b.dataset, n = +(step ? b.dataset.step : b.dataset.open), p = q.parts[n], s = st.parts[n], slot = host.querySelector(`[data-slot="${n}"]`);
    if (step) s.shown++;
    s.open = !step || s.shown >= p.steps.length; // the last step shows the full solution
    slot.innerHTML = slotHtml(q, p, s); typeset(slot);
    // the pressed button is gone, so focus the new step or the solution
    const f = slot.querySelector(step ? ".steps li:last-child" : "[data-focus]"); f.tabIndex = -1; f.focus();
    host.lastElementChild.textContent = step ? `Step ${s.shown} of ${p.steps.length}, part ${p.label}` : `Full solution shown, part ${p.label}`;
    onChange();
  };
  host.onchange = e => {
    const t = e.target, r = t.closest("[data-mark]");
    if (r) { const n = +r.dataset.mark, s = st.parts[n]; s.got = +r.value;
      const ms = host.querySelector(`[data-mslot="${n}"]`); if (ms) ms.hidden = !(s.got < q.parts[n].marks); onChange(); return; }
    // The part's mistake panel: kept with the part until it is saved, then edits go to the saved record too.
    const mp = t.closest("[data-mp]"); if (!mp) return;
    const m = st.parts[+mp.dataset.mp].mis;
    if (t.matches("[data-mc]")) m.cats = [...mp.querySelectorAll("[data-mc]:checked")].map(x => x.dataset.mc);
    else if (t.matches("[data-mf]")) m[t.dataset.mf] = t.dataset.mf === "stuck" ? t.value : clip(t.value);
    else return;
    if (m.k) { editMistake(m.k, { cats: m.cats, note: m.note, stuck: m.stuck }); const stx = mp.querySelector("[data-mstatus]"); if (stx) stx.textContent = "Saved."; }
  };
  host.oninput = e => {
    const t = e.target.closest("[data-w]"); if (t) { st.parts[+t.dataset.w].draft = t.value; return; }
    const f = e.target.closest("textarea[data-mf]"), mp = f && f.closest("[data-mp]");
    if (mp) { const m = st.parts[+mp.dataset.mp].mis; m.note = clip(f.value); if (m.k) editMistake(m.k, { note: m.note }); }
  };
  typeset(host);
  // Hints arrive after the first render: add the button to each part that has one and is still untouched.
  const sid = sidOf(q);
  if (sid) loadContent("hints", sid).then(h => { if (!h) return;
    q.parts.forEach(p => { if (h[q.id + "#" + p.n]) hintMap[q.id + "#" + p.n] = h[q.id + "#" + p.n]; });
    q.parts.forEach(p => { const s = st.parts[p.n], slot = host.querySelector(`[data-slot="${p.n}"]`);
      if (slot && hintMap[q.id + "#" + p.n] && !s.open && !s.shown && !slot.contains(document.activeElement)) { slot.innerHTML = slotHtml(q, p, s); typeset(slot); } }); });
}

export { multiState, tally, infoBody, infoHtml, solBody, mountMulti };
