// Unit tests for marking exact values (content/answers.json entries with "expr" and "vars": []) and typed labels.
// Run: node --test tests/*.test.mjs. The functions live in js/marking.js between /* <automark> */ and /* </automark> */.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../js/marking.js", import.meta.url), "utf8");
const start = source.indexOf("/* <automark> */"), end = source.indexOf("/* </automark> */");
assert.ok(start > 0 && end > start, "automark markers not found in js/marking.js");
const { parseAnswer, checkAnswer } = new Function(source.slice(start, end) + "\nreturn { parseAnswer, checkAnswer };")();
const exact = (typed, expr, more = {}) => checkAnswer(typed, { expr, vars: [], exact: true, ...more });

test("exact fractions, surds, multiples of π and logs are accepted in any equal form", () => {
  for (const [typed, expr] of [["7/9", "7/9"], ["14/18", "7/9"], ["1.25", "5/4"], ["5", "5"], ["-120/169", "-120/169"],
    ["3√19", "3√19"], ["3sqrt(19)", "3√19"], ["√171", "3√19"], ["√(171)", "3√19"], ["(2+√3)/4", "(2 + √3)/4"], ["1/2 + √3/4", "(2 + √3)/4"],
    ["10√3 + 10", "10(√3 + 1)"], ["20/(√3 − 1)", "10(√3 + 1)"], ["13π/3", "13π/3"], ["13pi/3", "13π/3"], ["π^2/2", "π²/2"], ["√65/2", "√65/2"],
    ["ln(7)/3", "(1/3)log_e(7)"], ["log_e(7)/3", "(1/3)log_e(7)"], ["(ln 7)/3", "(1/3)log_e(7)"], ["e − 1", "e - 1"], ["2 ln(3/2)", "2log_e(3/2)"],
    ["ln(9/4)", "2log_e(3/2)"], ["π(e^2+1)/4", "(π(e^2 + 1))/4"], ["√3π/12", "√3π/12"], ["π/(4√3)", "√3π/12"]])
    assert.equal(exact(typed, expr)?.ok, true, `${typed}  vs  ${expr}`);
});
test("a decimal isn't an exact value, and says so", () => {
  for (const [typed, expr] of [["13.08", "3√19"], ["0.778", "7/9"], ["4.93", "π²/2"], ["0.649", "(1/3)log_e(7)"]]) {
    const r = exact(typed, expr); assert.equal(r.ok, false, typed); assert.match(r.note, /exact value/, typed);
  }
  assert.deepEqual(exact("19√3", "3√19"), { ok: false, note: "" });
});
test("a decimal is fine when the question doesn't ask for an exact value", () => {
  const e = { expr: "π/4", vars: [], tol: 0.0005 };
  for (const s of ["π/4", "0.785", "0.7854"]) assert.equal(checkAnswer(s, e).ok, true, s);
  for (const s of ["0.78", "0.79", "π/2", "45"]) assert.equal(checkAnswer(s, e).ok, false, s);
});
test("units may be typed or left out", () => {
  const cm = { unit: "cm", units: ["cm"] }, sq = { unit: "square units", units: ["square units", "units²", "units^2", "sq units"] };
  for (const s of ["3√19", "3√19 cm", "3√19cm", "BC = 3√19 cm"]) assert.equal(exact(s, "3√19", cm)?.ok, true, s);
  for (const s of ["2√2", "2√2 square units", "2√2 units²", "2√2 units", "2√(2) units^2"]) assert.equal(exact(s, "2√2", sq)?.ok, true, s);
});
test("retyping the question isn't an answer", () => {
  for (const [typed, expr] of [["sin(π/3)", "√3/2"], ["cos(arcsin(3/5))", "4/5"], ["27^(2/3) - 1/4", "35/4"], ["log_e(e^5)", "5"], ["abs(-5)", "5"]])
    assert.equal(exact(typed, expr), null, typed);
});
test("text that isn't one value gives null", () => {
  for (const s of ["", "cm", "3√", "2√x", "3√19 kg", "1, 2", "5/0", "x = "]) assert.equal(exact(s, "3√19", { unit: "cm", units: ["cm"] }), null, s);
});
test("a label such as x = or f(x) = is ignored", () => {
  assert.equal(parseAnswer("x = 4").x, 4); assert.equal(parseAnswer("k=-3/2").x, -1.5); assert.equal(parseAnswer("u₃ = 82").x, 82);
  for (const s of ["y = 2x + 1", "f(x) = 2x + 1", "f'(x) = 2x+1", "f⁻¹(x) = 2x+1", "dy/dx = 2x + 1"]) assert.equal(checkAnswer(s, { expr: "2x + 1" })?.ok, true, s);
  for (const s of ["2 = 4", "x = y = 4", "x > 4", "="]) assert.equal(parseAnswer(s), null, s);
});
test("sin⁻¹ and tan^-1 mean the inverse function", () => {
  const e = { expr: "½arctan((x - 3)/2)", anti: true };
  for (const s of ["½tan⁻¹((x − 3)/2) + c", "(1/2)tan^-1((x-3)/2) + c", "1/2 arctan((x-3)/2) + c", "½tan^(-1)((x-3)/2)+c"]) assert.equal(checkAnswer(s, e)?.ok, true, s);
  assert.equal(checkAnswer("1/(2tan((x-3)/2)) + c", e).ok, false);
  assert.equal(checkAnswer("2sin⁻¹(x) − √(1 − x²) + c", { expr: "-√(1 - x²) + 2arcsin(x)", anti: true }).ok, true);
});
test("an exact whole number doesn't accept a near miss", () => {
  const e = { v: 4, tol: 1e-9 };
  assert.equal(checkAnswer("x = 4", e).ok, true); assert.equal(checkAnswer("4.0", e).ok, true); assert.equal(checkAnswer("3.6", e).ok, false);
});
test("every exact value in content/answers.json marks itself correct, with and without its unit", () => {
  const ans = JSON.parse(readFileSync(new URL("../content/answers.json", import.meta.url), "utf8"));
  const list = Object.entries(ans).filter(([, e]) => e.vars && !e.vars.length);
  assert.ok(list.length >= 30);
  for (const [id, e] of list) {
    assert.ok(e.exact || e.tol, `${id} needs exact or tol`);
    for (const s of [e.expr, ...(e.units || []).map(u => `${e.expr} ${u}`)]) assert.equal(checkAnswer(s, e)?.ok, true, `${id}: ${s}`);
  }
});
