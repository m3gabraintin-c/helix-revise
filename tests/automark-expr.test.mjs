// Unit tests for marking algebraic answers (content/answers.json entries with "expr"). Run: node --test tests/*.test.mjs
// The functions live in js/marking.js between /* <automark> */ and /* </automark> */.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../js/marking.js", import.meta.url), "utf8");
const start = source.indexOf("/* <automark> */"), end = source.indexOf("/* </automark> */");
const { parseExpr, checkAnswer } = new Function(source.slice(start, end) + "\nreturn { parseExpr, checkAnswer };")();
const mark = (typed, expr, more = {}) => checkAnswer(typed, { expr, ...more });

// [typed, model answer]: each pair must be marked correct.
const EQUIVALENT = [
  ["2(x+1)", "2x + 2"],
  ["1/(x-1) - 1/(x+1)", "2/(x^2 - 1)"],
  ["2x+2", "2(x+1)"],
  ["(x+1)^2", "x² + 2x + 1"],
  ["x^2 - 9", "(x - 3)(x + 3)"],
  ["12x² − 10x", "12x^2 - 10x"],
  ["2x(6x - 5)", "12x^2-10x"],
  ["2xe^(x^2)", "2x e^(x²)"],
  ["2*x*exp(x^2)", "2xe^(x²)"],
  ["(3x + 2)/(2√(x + 1))", "√(x+1) + x/(2√(x+1))"],
  ["sin(2x)", "2sin(x)cos(x)"],
  ["2 sin x cos x", "sin(2x)"],
  ["sin²x + cos²x", "1"],
  ["sin 2x", "sin(2x)"], // without brackets, the number and letters after a function belong to it
  ["3cos 2x e^x", "3e^x cos(2x)"],
  ["cos 2πx", "cos(2πx)"],
  ["sin² 3x", "1 - cos(3x)^2"],
  ["ln 2x", "ln(2) + ln(x)"],
  ["1/cos²(x)", "1 + tan^2(x)"],
  ["sec^2(x)", "1/cos(x)^2"],
  ["ln(x^2)", "2ln(x)"],
  ["log_e(3x)", "ln(3) + ln(x)"],
  ["log_2(8x)", "3 + log_2(x)"],
  ["e^(2x)", "(e^x)^2"],
  ["x^(1/2)", "√x"],
  ["x^(-1)", "1/x"],
  ["x⁻²", "1/x^2"],
  ["½x", "x/2"],
  ["0.5x^2", "(1/2)x²"],
  ["−x^2 + 4", "4 - x²"],
  ["(x - 2)(x + 5)", "x^2 + 3x - 10"],
  ["3π x", "3*pi*x"],
  ["−(1/2)cos(2x)", "sin(x)^2 - 1/2"],
  ["(2x + 3)²(x − 1)·10x", "10x(2x+3)^2(x-1)"],
  ["−2ln(1 − 2x)", "-2log_e(1 - 2x)"],
  ["x/(x+1)", "1 - 1/(x+1)"],
  ["(x³ − 4x)/(2x)", "x^2/2 - 2"],
];
// [typed, model answer]: each pair must be marked wrong.
const DIFFERENT = [
  ["2x+1", "2x + 2"],
  ["1/(x-1) + 1/(x+1)", "2/(x^2 - 1)"],
  ["x^2 + 1", "(x+1)^2"],
  ["(x+3)^2", "x^2 + 9"],
  ["12x² − 5x", "12x^2 - 10x"],
  ["2e^(x^2)", "2xe^(x^2)"],
  ["xe^(x^2)", "2xe^(x^2)"],
  ["sin(2x)", "2sin(x)"],
  ["cos(2x)", "2cos(x)"],
  ["sin x", "cos x"],
  ["sin 2x", "2sin(x)"],
  ["sin 2x", "x sin(2)"],
  ["tan x", "1/cos²x"],
  ["ln(x)^2", "2ln(x)"],
  ["log_2(x)", "ln(x)"],
  ["e^(2x)", "2e^x"],
  ["e^x^2", "e^(2x)"],
  ["√x", "x/2"],
  ["1/x", "-1/x^2"],
  ["x^3/3", "x^2/2"],
  ["-x^2 + 4", "x^2 - 4"],
  ["(x-2)(x+5)", "(x+2)(x-5)"],
  ["2/x - 1", "2/(x-1)"],
  ["1/2x", "1/(2x)"],
  ["3x", "3x + 0.001"],
  ["(1/2)cos(2x)", "-(1/2)cos(2x)"],
  ["x^2 + x + 1", "x^2 + x"],
  ["2ln(1 - 2x)", "-2ln(1-2x)"],
  ["sin(x)/x", "cos(x)"],
  ["abs(x)", "x"],
  ["√(x^2)", "x"],
  ["x^4", "x^2"],
  ["1 - 1/(x-1)", "x/(x+1)"],
];

test("at least 30 equivalent and 30 non-equivalent pairs", () => {
  assert.ok(EQUIVALENT.length >= 30 && DIFFERENT.length >= 30);
});
test("algebraically equivalent answers are accepted", () => {
  for (const [a, b] of EQUIVALENT) assert.equal(mark(a, b)?.ok, true, `${a}  vs  ${b}`);
});
test("non-equivalent answers are rejected", () => {
  for (const [a, b] of DIFFERENT) assert.equal(mark(a, b)?.ok, false, `${a}  vs  ${b}`);
});
test("antiderivatives: any constant is fine, + c is noted when missing", () => {
  assert.equal(mark("-(1/2)cos(2x) + c", "sin(x)^2", { anti: true }).ok, true);
  assert.equal(mark("x^3/3 + 7", "x³/3", { anti: true }).ok, true);
  assert.equal(mark("x^3/3", "x³/3", { anti: true }).note, "Remember the + c");
  assert.equal(mark("x^3", "x³/3", { anti: true }).ok, false);
});
test("text that isn't an expression in the allowed variables gives null", () => {
  for (const s of ["", "y + 1", "2x +", "(x+1", "x)", "two x", "log(x)", "3x = 2", "x,y"]) assert.equal(mark(s, "x"), null, s);
  assert.equal(mark("t^2", "t*t", { vars: ["t"] }).ok, true);
  assert.equal(parseExpr("x + y", ["x", "y"])({ x: 2, y: 3 }), 5);
});
test("numeric answers still go through the number marker", () => {
  assert.equal(checkAnswer("2.4", { v: 2.4, tol: 0.05 }).ok, true);
});
test("every algebraic answer in content/answers.json parses and marks itself correct", () => {
  const ans = JSON.parse(readFileSync(new URL("../content/answers.json", import.meta.url), "utf8"));
  const exprs = Object.entries(ans).filter(([, e]) => e.expr);
  assert.ok(exprs.length > 0);
  for (const [id, e] of exprs) {
    assert.ok(parseExpr(e.expr, e.vars), `${id}: ${e.expr} doesn't parse`);
    assert.equal(checkAnswer(e.expr + (e.anti ? " + c" : ""), e)?.ok, true, `${id}: ${e.expr}`);
  }
});
