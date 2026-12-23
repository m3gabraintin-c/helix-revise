// Unit tests for exam mode's set selection. The functions live in js/exams.js between /* <exam-select> */ and
// /* </exam-select> */. Run: node --test tests/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../js/exams.js", import.meta.url), "utf8");
const start = source.indexOf("/* <exam-select> */"), end = source.indexOf("/* </exam-select> */");
assert.ok(start > 0 && end > start, "exam-select markers not found in js/exams.js");
const { examSelect, examWeight } = new Function(source.slice(start, end) + "\nreturn { examSelect, examWeight };")();

// A small seeded generator, so every run picks the same set.
const seeded = (s = 1) => () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);
const ids = (p, n) => Array.from({ length: n }, (_, k) => `${p}${k}`);
const countBy = (set, bySlug) => Object.fromEntries(Object.entries(bySlug).map(([s, l]) => [s, set.filter(id => l.includes(id)).length]));

test("weights run from 1 (mastered) to 3 (nothing right), unrated in the middle", () => {
  assert.equal(examWeight(100), 1); assert.equal(examWeight(0), 3); assert.equal(examWeight(null), 2); assert.equal(examWeight(50), 2);
  assert.equal(examWeight(150), 1); assert.equal(examWeight(-5), 3);
});
test("returns exactly n distinct questions when there are enough", () => {
  const by = { a: ids("a", 20), b: ids("b", 20), c: ids("c", 20) };
  const set = examSelect(by, { a: 1, b: 2, c: 3 }, 30, seeded());
  assert.equal(set.length, 30); assert.equal(new Set(set).size, 30);
});
test("weaker subtopics get more questions, in proportion to weight", () => {
  const by = { strong: ids("s", 40), mid: ids("m", 40), weak: ids("w", 40) };
  const c = countBy(examSelect(by, { strong: examWeight(90), mid: examWeight(50), weak: examWeight(10) }, 30, seeded(7)), by);
  assert.deepEqual(c, { strong: 6, mid: 10, weak: 14 }); // weights 1.2, 2, 2.8 of 6
});
test("a subtopic with too few questions gives its share to the others", () => {
  const by = { weak: ids("w", 3), a: ids("a", 30), b: ids("b", 30) };
  const c = countBy(examSelect(by, { weak: 3, a: 1, b: 1 }, 20, seeded(3)), by);
  assert.equal(c.weak, 3); assert.equal(c.a + c.b, 17); assert.ok(Math.abs(c.a - c.b) <= 1);
});
test("asking for more than the pool returns the whole pool", () => {
  const by = { a: ids("a", 4), b: ids("b", 2) };
  assert.deepEqual(examSelect(by, { a: 1, b: 3 }, 50, seeded()).sort(), [...by.a, ...by.b].sort());
});
test("every subtopic with weight gets a fair chance when n is small", () => {
  const by = { a: ids("a", 10), b: ids("b", 10), c: ids("c", 10), d: ids("d", 10) };
  const c = countBy(examSelect(by, { a: 1, b: 1, c: 1, d: 1 }, 4, seeded(5)), by);
  assert.deepEqual(Object.values(c), [1, 1, 1, 1]);
});
test("empty subtopics and zero weights are skipped", () => {
  const by = { a: [], b: ids("b", 5), c: ids("c", 5) };
  const set = examSelect(by, { a: 3, b: 0, c: 1 }, 5, seeded());
  assert.deepEqual(set.sort(), by.c.sort());
  assert.deepEqual(examSelect({}, {}, 10, seeded()), []);
});
test("the order is shuffled, not grouped by subtopic", () => {
  const by = { a: ids("a", 20), b: ids("b", 20) };
  const set = examSelect(by, { a: 1, b: 1 }, 20, seeded(11));
  const runs = set.reduce((r, id, k) => r + (k && id[0] !== set[k - 1][0] ? 1 : 0), 0);
  assert.ok(runs > 3, `expected the subtopics mixed, got ${set.join(",")}`);
});
