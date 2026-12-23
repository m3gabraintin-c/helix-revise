// Unit tests for the spaced-review scheduler. The functions live in js/mastery-engine.js between /* <review-schedule> */ and
// /* </review-schedule> */. Run: node --test tests/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../js/mastery-engine.js", import.meta.url), "utf8");
const start = source.indexOf("/* <review-schedule> */"), end = source.indexOf("/* </review-schedule> */");
assert.ok(start > 0 && end > start, "review-schedule markers not found in js/mastery-engine.js");
const { reviewSchedule, dueBySubject, REVIEW_DAYS } = new Function(source.slice(start, end) + "\nreturn { reviewSchedule, dueBySubject, REVIEW_DAYS };")();

const DAY = 86400, dayOf = t => Math.floor(t / DAY);
// An attempt on day d (plus an hour or so), like the activity history's rows.
const at = (d, id, got, of = 1, part = -1, h = 10) => [d * DAY + h * 3600, id, part, "slug", got, of, 30, "s"];
const due = (rows, id = "q") => reviewSchedule(rows, dayOf).get(id);

test("the ladder is 1, 3, 7, 14, 30 days", () => assert.deepEqual(REVIEW_DAYS, [1, 3, 7, 14, 30]));
test("a new question comes back the next day, right or wrong", () => {
  assert.deepEqual(due([at(100, "q", 1)]), { due: 101, step: 0 });
  assert.deepEqual(due([at(100, "q", 0)]), { due: 101, step: 0 });
});
test("right when due climbs the ladder: 1, 3, 7, 14, 30, then stays at 30", () => {
  const rows = [at(100, "q", 1)]; let d = 100;
  for (const gap of [3, 7, 14, 30, 30, 30]) { const prev = due(rows); d = prev.due; rows.push(at(d, "q", 1)); assert.equal(due(rows).due, d + gap); }
});
test("right before it is due leaves the date alone", () => {
  assert.deepEqual(due([at(100, "q", 1), at(100, "q", 1, 1, -1, 15)]), { due: 101, step: 0 });
  const rows = [at(100, "q", 1), at(101, "q", 1)]; // now due on 104
  rows.push(at(102, "q", 1)); assert.deepEqual(due(rows), { due: 104, step: 1 });
});
test("right after it was due still counts as one step", () => {
  assert.deepEqual(due([at(100, "q", 1), at(120, "q", 1)]), { due: 123, step: 1 });
});
test("a miss resets to 1 day, from any rung", () => {
  const rows = [at(100, "q", 1), at(101, "q", 1), at(104, "q", 1), at(111, "q", 1)];
  assert.equal(due(rows).step, 3);
  rows.push(at(112, "q", 0)); assert.deepEqual(due(rows), { due: 113, step: 0 });
  rows.push(at(113, "q", 1)); assert.deepEqual(due(rows), { due: 116, step: 1 });
});
test("part marks count as a miss", () => assert.deepEqual(due([at(100, "q", 1), at(101, "q", 2, 3)]), { due: 102, step: 0 }));
test("a multi-part question is due when its earliest part is", () => {
  const rows = [at(100, "m", 2, 2, 0), at(100, "m", 0, 3, 1), at(101, "m", 2, 2, 0), at(101, "m", 3, 3, 1)];
  // part 0: right on 100 and 101 -> due 104; part 1: missed on 100, right on 101 -> due 104 (step 1 from step 0 at 101)
  assert.deepEqual(due(rows, "m"), { due: 104, step: 1 });
  rows.push(at(104, "m", 2, 2, 0), at(104, "m", 1, 3, 1));
  assert.deepEqual(due(rows, "m"), { due: 105, step: 0 });
});
test("questions are scheduled independently", () => {
  const s = reviewSchedule([at(100, "a", 1), at(100, "b", 0), at(101, "a", 1)], dayOf);
  assert.equal(s.get("a").due, 104); assert.equal(s.get("b").due, 101);
});
test("an empty history schedules nothing", () => assert.equal(reviewSchedule([], dayOf).size, 0));
test("due questions are grouped by subject, earliest first, skipping unknown ones", () => {
  const s = new Map([["m1", { due: 103, step: 1 }], ["m2", { due: 101, step: 0 }], ["c1", { due: 102, step: 0 }], ["later", { due: 110, step: 2 }], ["gone", { due: 100, step: 0 }]]);
  const subj = { m1: "methods", m2: "methods", c1: "chem", later: "chem" };
  assert.deepEqual(dueBySubject(s, 103, id => subj[id] || ""), { methods: ["m2", "m1"], chem: ["c1"] });
  assert.deepEqual(dueBySubject(s, 100, id => subj[id] || ""), {});
});
