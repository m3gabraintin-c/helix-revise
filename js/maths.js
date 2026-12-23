// Typesets maths with KaTeX, loaded on demand.

// ---- maths (KaTeX) ----
// Every view replaces innerHTML, so call typeset on whatever was just rendered. KaTeX (about 300 KB) loads the first time
// something to typeset contains \( or \[; until it arrives those elements wait in katexWaiting, then are typeset if still shown.
// If the CDN can't be reached the maths stays as plain LaTeX, which is readable.
const MATH = [{ left: "\\[", right: "\\]", display: true }, { left: "\\(", right: "\\)", display: false }];
const KATEX = "https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/";
const KATEX_FILES = [ // [file, integrity]; the CSS is a <link>, the scripts run in order
  ["katex.min.css", "sha384-WwGtaC6ywCHxA5cstpj/3+xIZvTez8dq2IcBQaXRkenHZ7FVVq1ZROtURwfbtTlG"],
  ["katex.min.js", "sha384-a1WQdjRj162i159OYq041X6I4K8NenkrI09LlPmiHg0YOb7CR+wJOraXwK9abpnE"],
  ["contrib/auto-render.min.js", "sha384-bjyGPfbij8/NDKJhSGZNP/khQVgtHUE5exjm4Ydllo42FwIgYsdLO2lXGmRBf5Mz"]];
const katexWaiting = new Set(); let katexLoading = false;
const loadKatex = () => {
  if (katexLoading) return; katexLoading = true;
  const add = (tag, attrs) => new Promise((ok, fail) => document.head.appendChild(Object.assign(document.createElement(tag), { crossOrigin: "anonymous", onload: ok, onerror: fail }, attrs)));
  const [[css, cssHash], [js, jsHash], [ar, arHash]] = KATEX_FILES;
  add("link", { rel: "stylesheet", href: KATEX + css, integrity: cssHash }).catch(() => {});
  add("script", { src: KATEX + js, integrity: jsHash, async: false })
    .then(() => add("script", { src: KATEX + ar, integrity: arHash, async: false }))
    .then(() => { for (const el of katexWaiting) if (el.isConnected) typeset(el); katexWaiting.clear(); }, () => katexWaiting.clear());
};
const typeset = el => {
  if (!el) return;
  if (window.renderMathInElement) { try { window.renderMathInElement(el, { delimiters: MATH, throwOnError: false }); } catch {} return; }
  if (!/\\[(\[]/.test(el.textContent)) return;
  katexWaiting.add(el); loadKatex();
};

export { typeset };
