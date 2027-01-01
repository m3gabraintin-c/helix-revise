// Marks typed answers: numbers with tolerance and units, and equivalent algebra.
import { esc } from "./helpers.js";

// ---- auto-marking of single-number answers (content/answers.json) ----
/* <automark> */
const SUPD = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
const fmtUnit = u => String(u).replace(/\^(-?\d+)/g, (_, n) => [...n].map(c => SUPD[c]).join(""));
const unitKey = u => String(u).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, m => "^" + [...m].map(c => "0123456789-"["⁰¹²³⁴⁵⁶⁷⁸⁹⁻".indexOf(c)]).join("")).replace(/[\s·.]/g, "");
// Drops a leading "x =", "f(x) =", "f⁻¹(x) =", "dy/dx =" or "BC =", so an answer may be typed with its label.
const noLabel = s => String(s).replace(/^\s*(?:d[a-zA-Z]\/d[a-z]|[a-zA-Z]{1,2}(?:[′'₀-₉]|⁻¹|\^-1)*(?:\([a-z]\))?)\s*=\s*(?=\S)/, "");
// Reads one number: 2.4, -3, 2/3, 3.2e-4, 3.2×10^-4 (also x or *), $9,751.89, 93.3%. Text after it is returned as `unit`. Null if it is not one number.
function parseAnswer(str) {
  const t = noLabel(str).replace(/[−–﹣]/g, "-").replace(/\\times/g, "×").replace(/(?<=\d),(?=\d{3}(?!\d))/g, "").trim().replace(/\.$/, "");
  const m = t.match(/^([+-]?)\s*\$?\s*(?:(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)|(\d+\.?\d*|\.\d+)(?:\s*(?:[eE]\s*([+-]?\d+)|[×xX*]\s*10\s*\^?\s*\(?\s*([+-]?\d+)\s*\)?))?)\s*%?\s*(.*)$/);
  if (!m) return null;
  const unit = m[7].trim();
  if (unit && !/^[A-Za-zµΩ°]/.test(unit)) return null;
  let x = m[2] ? +m[2] / +m[3] : +m[4] * Math.pow(10, +(m[5] || m[6] || 0));
  if (m[1] === "-") x = -x;
  return isFinite(x) ? { x, unit } : null;
}
// ---- algebraic answers: e = { expr, vars?, anti? } ----
// Reads a typed expression such as 2(x+1), 3x² − 2x, (1/2)e^(2x), √(x+1), sin²x, ln(1 − 2x), log_2(x) into a
// function of the variables, or null. No library: a small recursive-descent parser over the tokens below.
const EFN = { sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, exp: Math.exp, abs: Math.abs,
  sec: v => 1 / Math.cos(v), csc: v => 1 / Math.sin(v), cot: v => 1 / Math.tan(v), arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan };
const ENAMES = ["arcsin", "arccos", "arctan", "sqrt", "sin", "cos", "tan", "sec", "csc", "cot", "exp", "abs", "log", "ln", "pi"];
function parseExpr(str, vars = ["x"]) {
  let s = noLabel(str).replace(/[−–﹣]/g, "-").replace(/[×·∙]/g, "*").replace(/÷/g, "/").replace(/π/g, "pi").replace(/[\[{]/g, "(").replace(/[\]}]/g, ")")
    .replace(/log_?\(?e\)?(?=\s*\(|\s*[a-z0-9])|logₑ/g, "ln").replace(/\s*\+\s*[cC]\s*$/, "").trim();
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, m => "^(" + [...m].map(c => "0123456789-"["⁰¹²³⁴⁵⁶⁷⁸⁹⁻".indexOf(c)]).join("") + ")");
  s = s.replace(/[½⅓¼⅔¾]/g, c => "(" + { "½": "1/2", "⅓": "1/3", "¼": "1/4", "⅔": "2/3", "¾": "3/4" }[c] + ")");
  s = s.replace(/(sin|cos|tan)\s*\^\s*(?:-1(?!\d)|\(\s*-1\s*\))/g, "arc$1"); // sin⁻¹x is the inverse, not 1/sin x
  const T = [];
  for (let i = 0; i < s.length;) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    let m = s.slice(i).match(/^(\d+\.?\d*|\.\d+)/);
    if (m) { T.push({ t: "n", v: +m[1] }); i += m[1].length; continue; }
    m = s.slice(i).match(/^log_?\(?(\d+(?:\.\d+)?)\)?(?=\s*\()/);
    if (m) { T.push({ t: "f", v: "log", b: +m[1] }); i += m[0].length; continue; }
    if (/[a-zA-Z]/.test(c)) {
      const name = ENAMES.find(n => s.startsWith(n, i));
      if (name === "pi") { T.push({ t: "n", v: Math.PI }); i += 2; continue; }
      if (name === "log") return null; // log without a base is ambiguous
      if (name) { T.push({ t: "f", v: name }); i += name.length; continue; }
      if (vars.includes(c)) T.push({ t: "v", v: c }); else if (c === "e") T.push({ t: "n", v: Math.E }); else return null;
      i++; continue;
    }
    if ("+-*/^()√".includes(c)) { T.push({ t: c }); i++; continue; }
    return null;
  }
  let k = 0;
  const peek = () => T[k], eat = t => (T[k] && T[k].t === t ? T[k++] : null);
  const starts = tok => tok && (tok.t === "n" || tok.t === "v" || tok.t === "f" || tok.t === "(" || tok.t === "√");
  function expr() { let a = term(); if (!a) return null; for (;;) { if (eat("+")) { const b = term(); if (!b) return null; const l = a; a = e => l(e) + b(e); }
    else if (eat("-")) { const b = term(); if (!b) return null; const l = a; a = e => l(e) - b(e); } else return a; } }
  function term() { let a = unary(); if (!a) return null; for (;;) { if (eat("*")) { const b = unary(); if (!b) return null; const l = a; a = e => l(e) * b(e); }
    else if (eat("/")) { const b = unary(); if (!b) return null; const l = a; a = e => l(e) / b(e); }
    else if (starts(peek())) { const b = power(); if (!b) return null; const l = a; a = e => l(e) * b(e); } else return a; } }
  function unary() { if (eat("-")) { const a = unary(); return a && (e => -a(e)); } if (eat("+")) return unary(); return power(); }
  function power() { const a = atom(); if (!a) return null; if (eat("^")) { const b = unary(); return b && (e => Math.pow(a(e), b(e))); } return a; }
  // Without brackets a function takes the number and letters straight after it: sin 2x is sin(2x), cos 2πx is cos(2πx), but sin x cos x
  // and sin 2x e^x are products. pi: also take a π (after ln it is more likely a separate factor).
  function bareArg(pi) { let a = power(); while (a && peek() && (peek().t === "v" || (pi && peek().t === "n" && peek().v === Math.PI))) { const b = power(); if (!b) return null; const l = a; a = e => l(e) * b(e); } return a; }
  function atom() {
    const tok = T[k++]; if (!tok) return null;
    if (tok.t === "n") { const v = tok.v; return () => v; }
    if (tok.t === "v") { const n = tok.v; return e => e[n]; }
    if (tok.t === "(") { const a = expr(); return a && eat(")") ? a : null; }
    if (tok.t === "√") { const a = atom(); return a && (e => Math.sqrt(a(e))); }
    if (tok.t === "f") {
      let p = null; if (eat("^")) { p = atom(); if (!p) return null; } // sin^2(x) or sin²x = (sin x)^2
      const arg = peek() && peek().t === "(" ? atom() : bareArg(tok.v !== "ln" && tok.v !== "log"); if (!arg) return null;
      const f = tok.v === "log" ? (b => v => Math.log(v) / Math.log(b))(tok.b) : EFN[tok.v];
      return p ? e => Math.pow(f(arg(e)), p(e)) : e => f(arg(e));
    }
    return null;
  }
  const f = expr();
  return f && k === T.length ? f : null;
}
// Points spread over negatives, fractions and larger values, so a wrong answer rarely agrees by chance.
const EPTS = [0.37, 1.23, 2.71, -0.83, 3.4, 0.61, -1.9, 5.3, 1.77, -2.6, 0.13, 4.1, -0.29, 7.9, -4.4, 0.88];
// Equivalent if the two agree (to 1e-7 relative) at every sample point where the model answer is a real number, with at least
// 4 such points. anti: an antiderivative, so any constant difference is accepted. Null if the typed text doesn't parse.
function checkExpr(str, e) {
  const vars = e.vars || ["x"], want = parseExpr(e.expr, vars), got = parseExpr(str, vars);
  if (!want || !got) return null;
  let n = 0, d0 = null;
  for (let i = 0; i < EPTS.length; i++) {
    const env = Object.fromEntries(vars.map((v, j) => [v, EPTS[(i + 5 * j) % EPTS.length]]));
    const a = want(env); if (!isFinite(a)) continue;
    const b = got(env); if (!isFinite(b)) return { ok: false, note: "" };
    const d = a - b, scale = 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
    if (e.anti) { if (d0 === null) d0 = d; else if (Math.abs(d - d0) > scale) return { ok: false, note: "" }; }
    else if (Math.abs(d) > scale) return { ok: false, note: "" };
    n++;
  }
  return n >= 4 ? { ok: true, note: e.anti && !/\+\s*[cC]\s*$/.test(String(str).trim()) ? "Remember the + c" : "" } : null;
}
// An exact value: e = { expr, vars: [], exact? | tol?, unit?, units? }, such as 3√2, 5π/6 or (1/3)log_e(7).
// exact: only the exact value counts, and a decimal gets a note. Otherwise a decimal within tol is fine too.
// The typed text can't use a function, or a root written as a power, that the model answer doesn't: retyping
// the question, such as sin(π/3) or 8^(2/3), isn't an answer. √ is always allowed.
function checkConst(str, e) {
  let s = noLabel(str).replace(/[.\s]+$/, "");
  for (const u of [...(e.units || []), "units", "unit"].sort((a, b) => b.length - a.length)) {
    if (s.length > u.length && s.endsWith(u) && /[\d)π²³\s]$/.test(s.slice(0, -u.length))) { s = s.slice(0, -u.length).trim(); break; }
  }
  const want = parseExpr(e.expr, []), got = parseExpr(s, []), logs = /log|ln/;
  if (!want || !got || /sin|cos|tan|sec|csc|cot|abs/.test(s) || logs.test(s) && !logs.test(e.expr) || /\^\s*\(\s*[-−]?\d+\s*\//.test(s)) return null;
  const a = want({}), b = got({}), d = Math.abs(a - b);
  if (!isFinite(b)) return null;
  if (d <= 1e-7 * Math.max(1, Math.abs(a)) || !e.exact && d <= (e.tol || 0) * (1 + 1e-9)) return { ok: true, note: "" };
  return { ok: false, note: e.exact && d <= 0.005 * Math.abs(a) ? "That's close, but the question asks for the exact value" : "" };
}
// e = { v, tol, unit?, units? } or an algebraic e (above). Returns null (can't read it) or { ok, note }; the note never changes ok.
function checkAnswer(str, e) {
  if (e.expr) return e.vars && !e.vars.length ? checkConst(str, e) : checkExpr(str, e);
  const r = parseAnswer(str); if (!r) return null;
  const ok = Math.abs(r.x - e.v) <= e.tol * (1 + 1e-9) + 1e-12 * Math.abs(e.v);
  const known = [e.unit, ...(e.units || [])].map(unitKey);
  const note = r.unit && e.unit && e.unit !== "$" && !known.includes(unitKey(r.unit)) ? `Check your units: expected ${fmtUnit(e.unit)}` : "";
  return { ok, note };
}
/* </automark> */
// Loaded once, on the first quiz or exam page. undefined = not loaded yet; {} = unavailable (e.g. opened from file://), so everything stays self-marked.
let ANS, ansP;
const loadAnswers = () => ansP || (ansP = fetch("content/answers.json").then(r => r.ok ? r.json() : {}).catch(() => ({})).then(j => (ANS = j)));
const autoOf = (id) => ANS && ANS[id];
const isTouch = () => !!(window.matchMedia && matchMedia("(pointer: coarse)").matches);
// A plain number needs no √ or π. Algebraic answers and exact values (vars: []) get their own keys.
const AKEYS = [["−", "minus"], [".", "decimal point"], ["/", "fraction bar"], ["×10^", "times ten to the power"], ["^", "power"], ["%", "percent"]];
const XKEYS = [["x", "x"], ["^", "power"], ["(", "open bracket"], [")", "close bracket"], ["/", "fraction bar"], ["√(", "square root"], ["π", "pi"], ["e^(", "e to the power"]];
const isConst = e => !!e.expr && !!e.vars && !e.vars.length;
const CKEYS = [["√(", "square root"], ["π", "pi"], ["/", "fraction bar"], ["(", "open bracket"], [")", "close bracket"], ["−", "minus"], ["^", "power"], ["log_e(", "log base e"]];
// The first key is x; an answer in another letter gets that letter instead.
const xkeys = e => [[(e.vars || ["x"])[0], (e.vars || ["x"])[0]], ...XKEYS.slice(1)];
// Single-line answer box with Check. id is unique on the page; what names the box for screen readers.
const autoHtml = (id, e, what) => `<div class="autoin"><label class="sr" for="ai-${id}">${what}</label>
    ${isTouch() ? `<div class="akeys">${(isConst(e) ? CKEYS : e.expr ? xkeys(e) : e.unit === "$" ? [...AKEYS, ["$", "dollar sign"]] : AKEYS).map(([c, n]) => `<button type="button" data-ins="${c}" aria-label="${n}">${c}</button>`).join("")}</div>` : ""}
    <div class="arow"><input class="aval" id="ai-${id}" data-ain type="text" inputmode="${e.expr ? "text" : "decimal"}" autocomplete="off" autocapitalize="off" spellcheck="false">${e.unit ? `<span aria-hidden="true">${esc(fmtUnit(e.unit))}</span>` : ""}<button type="button" class="btn btn-primary" data-chk>Check</button></div>
    <p class="small" role="status" data-amsg></p></div>`;
// Shared by the quiz and the multi-part view: Check button, Enter, and the phone keys (which must not take focus from the box).
const autoWire = (root, check) => {
  root.addEventListener("mousedown", e => { if (e.target.closest("[data-ins]")) e.preventDefault(); });
  root.addEventListener("click", e => {
    const k = e.target.closest("[data-ins]"), c = e.target.closest("[data-chk]"), box = (k || c) && (k || c).closest(".autoin");
    if (k) { const i = box.querySelector("[data-ain]"), a = i.selectionStart ?? i.value.length, b = i.selectionEnd ?? a;
      i.setRangeText(k.dataset.ins, a, b, "end"); i.focus(); }
    else if (c) check(box);
  });
  root.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches("[data-ain]")) { e.preventDefault(); check(e.target.closest(".autoin")); } });
};
const BADNUM = "Enter a single number, e.g. 2.4 or 3/4";
const badMsg = e => isConst(e) ? `Enter ${e.exact ? "an exact value" : "a single value"}, e.g. 3√2, 5π/6${/log/.test(e.expr) ? ", 2log_e(3)" : ""} or 7/4` : e.expr ? `Enter an expression in ${(e.vars || ["x"]).join(" and ")}, e.g. ${(v => `3${v}^2 - 2${v} or (1/2)e^(2${v})`)((e.vars || ["x"])[0])}` : BADNUM;
// The answer as shown after a wrong attempt.
const ansShown = e => e.expr ? (e.show || e.expr) + (e.anti ? " + c" : "") + (e.unit ? " " + fmtUnit(e.unit) : "") : `${e.unit === "$" ? "$" : ""}${e.v}${e.unit && e.unit !== "$" ? " " + fmtUnit(e.unit) : ""}`;

export { fmtUnit, checkAnswer, ANS, loadAnswers, autoOf, autoHtml, autoWire, badMsg, ansShown };
