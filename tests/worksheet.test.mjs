// Printable worksheets. The builder lives in js/print.js between /* <worksheet> */ and /* </worksheet> */.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../js/print.js", import.meta.url), "utf8");
const start = source.indexOf("/* <worksheet> */"), end = source.indexOf("/* </worksheet> */");
assert.ok(start > 0 && end > start, "worksheet markers not found in js/print.js");
const { worksheetHtml } = new Function(source.slice(start, end) + "\nreturn { worksheetHtml };")();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const deps = { txt: esc, esc, marksOf: q => q.marks || 2, info: p => esc(p.text) + (p.table ? "[table]" : "") };

const mcq = { id: "a1", type: "mcq", prompt: "Pick one", options: ["red", "green", "blue"], answer: 2, explanation: "Because blue." };
const short = { id: "a2", type: "short", prompt: "Explain <why>", answer: "Model answer", marks: 3 };
const multi = { id: "a3", type: "multi", title: "A kettle", marks: 3, pieces: [{ kind: "info", text: "A 2000 W kettle.", table: { rows: [["V", "230"]] } },
  { kind: "part", label: "a", question: "Find I.", marks: 1, answer: "8.7 A", n: 0 }, { kind: "part", label: "b", question: "Find R.", marks: 2, answer: "26 Ω", n: 1 }] };
multi.parts = multi.pieces.filter(p => p.kind === "part");
const out = worksheetHtml([mcq, short, multi], deps);
const [qs, ans] = out.split('<section class="wsans">');

test("questions are numbered in order, with options lettered", () => {
  assert.equal((qs.match(/<li>/g) || []).length >= 3, true);
  assert.ok(qs.indexOf("Pick one") < qs.indexOf("Explain") && qs.indexOf("Explain") < qs.indexOf("A kettle"));
  assert.match(qs, /<b>A\.<\/b> red.*<b>B\.<\/b> green.*<b>C\.<\/b> blue/);
  assert.match(qs, /A 2000 W kettle\.\[table\]/, "a table is part of the question");
  assert.ok(qs.startsWith('<ol class="wsq">'), "questions are an ordered list, so the browser numbers them");
});

test("answers are kept out of the question pages and appear on a new page", () => {
  assert.ok(!qs.includes("Model answer") && !qs.includes("8.7 A") && !qs.includes("Because blue."));
  assert.match(ans, /<h2>Answers<\/h2>/);
  assert.match(ans, /<b>C\.<\/b> blue/);
  assert.match(ans, /Model answer/);
  assert.match(ans, /<b>a\.<\/b> 8\.7 A.*<b>b\.<\/b> 26 Ω/);
});

test("written questions get lines in proportion to their marks, and marks are shown", () => {
  const lines = s => (s.match(/wsline/g) || []).length;
  const shortPart = qs.slice(qs.indexOf("Explain"), qs.indexOf("A kettle"));
  assert.equal(lines(shortPart), 9);
  assert.match(shortPart, /3 marks/);
  assert.match(qs, /1 mark</);
});

test("question text is escaped", () => {
  assert.ok(qs.includes("Explain &lt;why&gt;"));
});
