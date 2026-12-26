// Small helpers every view uses: escaping, question text, read-aloud, difficulty chips and progress bars.
import { DIFF } from "./data.js";
import { progress } from "./progress.js";

// ---- helpers ----
// DIFF (from scripts/build_difficulty.py): id -> [stars 1-5, est. % correct, confidence h|m|l]
const diffOf = id => DIFF[id] || null;
const diffChip = d => {
  if (!d) return "";
  const est = d[2] === "l", conf = { h: "high", m: "medium", l: "low" }[d[2]];
  const label = `Difficulty ${d[0]} of 5 (1 star = easiest, 5 stars = hardest). About ${d[1]}% of students get this right${est ? " (estimate: no close VCAA data)" : ""}.`;
  return `<span class="chip chip-diff" role="img" aria-label="${label}" title="${label} Confidence: ${conf}."><span aria-hidden="true">Difficulty </span>${"★".repeat(d[0])}${"☆".repeat(5 - d[0])}<span aria-hidden="true"> · ~${d[1]}%<span class="dc-word"> correct</span>${est ? " est." : ""}</span></span>`;
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// Visible question text goes through txt(): escaped, with runs of Chinese characters (and CJK punctuation)
// wrapped in lang="zh-Hans" so screen readers read them in Chinese. Attributes and textarea values keep esc().
const CJK = /[　-〿㐀-䶿一-鿿豈-﫿＀-￯]+(?:[ 0-9]*[　-〿㐀-䶿一-鿿豈-﫿＀-￯]+)*/g;
/* <maths-text> */
// Plain-text maths: powers and subscripts typed as text become real superscripts and subscripts.
//   x^2, e^x, 10^-19, e^π  -> one number or symbol (a leading - becomes a minus sign)
//   e^(3x), 2^(n+1)        -> the bracketed group (brackets dropped, since the raised text shows the grouping)
//   x^{...}, V_{RMS}, log_{e} -> explicit groups. A bare _ is left alone, because it also means "any allele" in genetics
//   (A_bb) and a missing letter in word fragments (ch_ir); maths, physics and chemistry questions use _{...}.
// Text inside \( \) or \[ \] is KaTeX and is left untouched. Screen readers hear "to the power of" and "base".
const MATH_SPLIT = /(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/;
function supsub(s) {
  let out = "", i = 0;
  while (i < s.length) {
    const c = s[i];
    if ((c === "^" || c === "_") && i > 0) {
      const n = s[i + 1];
      let body = null, j = i + 1;
      if (n === "{" || (c === "^" && n === "(")) { // a balanced group
        const close = n === "{" ? "}" : ")";
        for (let k = i + 1, depth = 0; k < s.length; k++) {
          if (s[k] === n) depth++;
          else if (s[k] === close && --depth === 0) { body = s.slice(i + 2, k); j = k + 1; break; }
        }
      } else if (c === "^") {
        const m = /^([-−]?\d+(?:\.\d+)?|[-−]?[A-Za-zπθ∞])/.exec(s.slice(i + 1));
        if (m) { body = m[1].replace("-", "−"); j = i + 1 + m[1].length; }
      }
      if (body !== null && body !== "") {
        const inner = supsub(body);
        out += c === "^" ? `<span class="sr-only"> to the power of </span><sup>${inner}</sup>`
          : `${/log$/.test(out) ? `<span class="sr-only"> base </span>` : ""}<sub>${inner}</sub>`;
        i = j; continue;
      }
    }
    out += c; i++;
  }
  return out;
}
// Keep expressions together, as typeset maths does: a line never breaks before an operator or relation
// (+ − × ÷ ± · = ≠ ≈ < > ≤ ≥ → ⇌), so no line starts with one. After + − × ÷ ± · the next term is kept on the same
// line while the group stays short (NOBREAK_MAX characters); a longer calculation may break after an operator, and an
// equation after its relation sign, so nothing runs off a phone screen. Works on escaped text, before supsub adds
// tags, so < and > are &lt; and &gt; here. Prose hyphens (-) and dashes (– —) are left alone.
const NBSP = " ", NOBREAK_MAX = 24, ENDS_BINOP = /[+−×÷±·]$/;
const nobreak = s => {
  const words = s.replace(/ (?=(?:[+−×÷±·=≠≈≤≥→⇌]|&lt;|&gt;) )/g, NBSP).split(" ");
  let out = words[0], run = words[0].length;
  for (let k = 1; k < words.length; k++) {
    const w = words[k], glue = ENDS_BINOP.test(words[k - 1]) && run + 1 + w.length <= NOBREAK_MAX;
    out += (glue ? NBSP : " ") + w; run = glue ? run + 1 + w.length : w.length;
  }
  return out;
};
/* </maths-text> */
// A web address in question text (for example the real article an argument task is based on) becomes a link that opens
// in a new tab. Trailing punctuation stays outside the link.
const URL_SPLIT = /(https:\/\/[^\s<>"]*[^\s<>".,;:!?)])/;
const txt = s => String(s).split(URL_SPLIT).map((seg, j) => j % 2
  ? `<a class="link url" href="${esc(seg)}" target="_blank" rel="noopener noreferrer">${esc(seg)}</a>`
  : seg.split(MATH_SPLIT).map((part, k) => k % 2 ? esc(part) : supsub(nobreak(esc(part))).replace(CJK, m => `<span lang="zh-Hans">${m}</span>`)).join("")).join("");
/* <read-aloud> */
// Spoken maths for the Listen buttons: a formula's TeX (its KaTeX annotation) becomes words. Unlisted commands lose their backslashes and braces.
function texToSpeech(tex) {
  let s = String(tex).replace(/\\(left|right)(?![a-zA-Z])/g, "").replace(/\\[,;!:]/g, " ").replace(/\\(text|mathrm|operatorname)\{([^{}]*)\}/g, " $2 ");
  for (let prev = null; prev !== s;) { // innermost groups first, so nested fractions and roots read from the inside out
    prev = s;
    s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, " $1 over $2 ").replace(/\\sqrt\{([^{}]*)\}/g, " square root of $1 ");
  }
  return s.replace(/\\int_(\{[^{}]*\}|\w)\^(\{[^{}]*\}|\w)/g, (m, a, b) => ` the integral from ${a.replace(/[{}]/g, "")} to ${b.replace(/[{}]/g, "")} of `)
    .replace(/\\int(?![a-zA-Z])/g, " the integral of ")
    .replace(/\^(\{2\}|2(?!\d))/g, " squared ").replace(/\^(\{3\}|3(?!\d))/g, " cubed ")
    .replace(/\^\{([^{}]*)\}|\^(\w)/g, (m, a, b) => ` to the power ${a ?? b} `)
    .replace(/_\{([^{}]*)\}|_(\w)/g, (m, a, b) => ` sub ${a ?? b} `)
    .replace(/\\(le|leq)(?![a-zA-Z])/g, " less than or equal to ").replace(/\\(ge|geq)(?![a-zA-Z])/g, " greater than or equal to ")
    .replace(/\\neq?(?![a-zA-Z])/g, " not equal to ").replace(/\\(times|cdot)(?![a-zA-Z])/g, " times ")
    .replace(/\\div(?![a-zA-Z])/g, " divided by ").replace(/\\pi(?![a-zA-Z])/g, " pi ").replace(/\\Pr(?![a-zA-Z])/g, " probability ")
    .replace(/\\sin(?![a-zA-Z])/g, " sine ").replace(/\\cos(?![a-zA-Z])/g, " cosine ").replace(/\\tan(?![a-zA-Z])/g, " tangent ")
    .replace(/[\\{}]/g, "").replace(/\s+/g, " ").trim();
}
/* </read-aloud> */
// Read aloud: each Listen button sits right after the element it reads. Only one thing is spoken at a time; route changes stop it.
const canSpeak = "speechSynthesis" in window;
let speakBtn = null, speakUtt = null;
const listenBtn = () => canSpeak ? `<button class="btn btn-ghost listen" type="button" data-listen aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg><span>Listen</span></button>` : "";
function stopSpeech() {
  if (speakBtn) { speakBtn.setAttribute("aria-pressed", "false"); speakBtn.lastElementChild.textContent = "Listen"; }
  speakBtn = speakUtt = null; // the cancelled utterance's end event then does nothing
  if (canSpeak) speechSynthesis.cancel();
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-listen]"); if (!b) return;
  const again = b === speakBtn; stopSpeech(); if (again || !b.previousElementSibling) return;
  const c = b.previousElementSibling.cloneNode(true); // the element this button reads, without its own buttons or diagrams
  c.querySelectorAll(".gl-tip").forEach(x => x.remove()); c.querySelectorAll(".gl").forEach(x => x.replaceWith(x.textContent)); // glossary terms are buttons: keep their words
  c.querySelectorAll("button, svg").forEach(x => x.remove());
  c.querySelectorAll(".katex").forEach(k => k.replaceWith(` ${texToSpeech(k.querySelector("annotation")?.textContent || "")} `));
  const text = c.textContent.replace(/\s+/g, " ").trim(); if (!text) return;
  const u = speakUtt = new SpeechSynthesisUtterance(text), voices = speechSynthesis.getVoices();
  const v = voices.find(x => /^en-AU/i.test(x.lang)) || voices.find(x => /^en-GB/i.test(x.lang)) || voices.find(x => /^en\b/i.test(x.lang));
  if (v) u.voice = v;
  u.lang = v ? v.lang : "en-AU";
  u.onend = u.onerror = () => { if (speakUtt === u) stopSpeech(); };
  speakBtn = b; b.setAttribute("aria-pressed", "true"); b.lastElementChild.textContent = "Stop";
  speechSynthesis.speak(u);
});
const shuffle = items => { const a = [...items]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const app = document.getElementById("app");
const marksTxt = n => `${n} mark${n === 1 ? "" : "s"}`;
const TECH = { free: "Technology-free", active: "Technology-active (CAS)" };
const ratio = slug => { const s = progress[slug]; return s && s.total ? s.best / s.total : 0; };
const bar = (v, label, unit = "%") => { const p = Math.round(Math.min(1, Math.max(0, v)) * 100); return `<div class="bar-row"><div class="bar" role="progressbar" aria-label="${esc(label)}" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><div style="width:${p}%"></div></div><span class="bar-pct">${p}${unit}</span></div>`; };
// Printable worksheet links: #print=<id>.<id>…&n=<title>, the share-link format with its own, larger limit.
const PRINT_ID = /^[A-Za-z0-9_-]{1,60}$/;
const PRINT_MAX = 50;
const printHash = (ids, name) => "print=" + [...new Set(ids)].filter(id => PRINT_ID.test(id)).slice(0, PRINT_MAX).join(".") + (name ? "&n=" + encodeURIComponent(String(name).slice(0, 60)) : "");

export { diffOf, diffChip, esc, txt, listenBtn, stopSpeech, shuffle, app, marksTxt, TECH, ratio, bar, PRINT_ID, PRINT_MAX, printHash };
