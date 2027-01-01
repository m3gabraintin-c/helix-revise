// Unit tests for how marks on a written question count towards a subtopic's progress. Run: node --test tests/*.test.mjs
// The function lives in js/activity.js between /* <cover-marks> */ and /* </cover-marks> */; these tests load that block on its own.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../js/activity.js", import.meta.url), "utf8");
const start = source.indexOf("/* <cover-marks> */"), end = source.indexOf("/* </cover-marks> */");
assert.ok(start > 0 && end > start, "cover-marks markers not found in js/activity.js");
const coverMarks = new Function(source.slice(start, end) + "\nreturn coverMarks;")();

const row = (id, part, got, of) => [0, id, part, "s", got, of]; // time, question id, part (-1 for a whole question), slug, got, of

test("a whole question counts as 1, however many marking points it has", () => {
  assert.equal(coverMarks([row("a", -1, 4, 4), row("b", -1, 1, 1)]), 2);
});

test("a question that missed a point doesn't count until every point is made", () => {
  assert.equal(coverMarks([row("a", -1, 3, 4)]), 0);
  assert.equal(coverMarks([row("a", -1, 3, 4), row("a", -1, 4, 4)]), 1);
});

test("answers from before marking points (out of 1) count once with newer ones", () => {
  assert.equal(coverMarks([row("a", -1, 1, 1), row("a", -1, 4, 4), row("a", -1, 0, 4)]), 1);
});

test("parts of a multi-part question count as their marks", () => {
  assert.equal(coverMarks([row("x", 0, 2, 2), row("x", 1, 3, 3), row("x", 2, 1, 2)]), 5);
});
