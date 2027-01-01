// Keyboard shortcuts for quizzes.
import { app } from "./helpers.js";

// Quiz keyboard shortcuts. They act on the quiz's own buttons, so every quiz (subtopic, custom, dashboard, error log) gets them.
document.addEventListener("keydown", e => {
  if (e.altKey || e.defaultPrevented) return;
  const t = e.target, typing = t.matches && t.matches("textarea, select, [contenteditable], input:not([type=radio]):not([type=checkbox])");
  const btn = id => app.querySelector("#quiz #" + id);
  const press = b => { if (!b) return false; e.preventDefault(); b.click(); return true; };
  if (typing) { if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && t.matches("textarea.ans")) press(btn("reveal")); return; }
  if (e.ctrlKey || e.metaKey) return;
  const k = e.key.toLowerCase();
  if (k === "enter") { if (t.matches("[data-pt]")) return press(btn("savept")); if (!t.matches("button, a, summary, input")) press(btn("next")); return; }
  if (k === "r" || k === "n") { // multi-part questions: R shows the full solution, N the next step, of the focused part or else the first one still hidden
    const sel = k === "r" ? "[data-open]" : "[data-step]", own = t.closest && t.closest("[data-part]");
    if (press((own && own.querySelector(sel)) || app.querySelector(".multi " + sel))) return;
  }
  if (press({ r: btn("reveal"), g: btn("got"), m: btn("miss") }[k])) return;
  const pts = app.querySelectorAll("#quiz [data-pt]"); // a written answer's marking points: 1–9 tick them
  if (pts.length) { if (/^[1-9]$/.test(k) && press(pts[+k - 1])) pts[+k - 1].focus(); return; }
  const opts = app.querySelectorAll("#quiz .opt:not(:disabled)");
  const n = /^[1-9]$/.test(k) ? +k - 1 : /^[a-i]$/.test(k) ? k.charCodeAt(0) - 97 : -1;
  if (n >= 0 && n < opts.length) press(opts[n]);
});
