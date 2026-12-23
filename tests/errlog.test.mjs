// Unit tests for the error log's list rules: logging, clearing after two right in a row, filtering and order.
// The functions live in js/progress.js between /* <errlog-rules> */ and /* </errlog-rules> */. Run: node --test tests/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../js/progress.js", import.meta.url), "utf8");
const start = source.indexOf("/* <errlog-rules> */"), end = source.indexOf("/* </errlog-rules> */");
assert.ok(start > 0 && end > start, "errlog-rules markers not found in js/progress.js");
const { logStep, elSelect, CLEAR_AFTER } = new Function(source.slice(start, end) + "\nreturn { logStep, elSelect, CLEAR_AFTER };")();

const base = { id: "q1", part: null, first: "2026-12-01", times: 0, reason: "", note: "" };
const miss = (e, day, auto = true) => logStep(e, base, { slug: "s1", got: 0, of: 1 }, 0, 1, day, auto, false);
const hit = (e, day) => logStep(e, base, { slug: "s1", got: 1, of: 1 }, 1, 1, day, true, false);

test("a miss adds the question when auto-logging is on, and not when it is off", () => {
  const e = miss(undefined, "2026-12-01");
  assert.equal(e.times, 1); assert.equal(e.done, false); assert.equal(e.streak, 0); assert.equal(e.last, "2026-12-01"); assert.equal(e.slug, "s1");
  assert.equal(miss(undefined, "2026-12-01", false), null);
});
test("full marks on a question that isn't logged records nothing", () => {
  assert.equal(hit(undefined, "2026-12-01"), null);
});
test("it clears after two right in a row", () => {
  assert.equal(CLEAR_AFTER, 2);
  let e = miss(undefined, "2026-12-01");
  e = hit(e, "2026-12-02"); assert.equal(e.done, false); assert.equal(e.streak, 1); assert.equal(e.right, "2026-12-02");
  e = hit(e, "2026-12-05"); assert.equal(e.done, true); assert.equal(e.cleared, "2026-12-05");
});
test("a miss between two right answers resets the count", () => {
  let e = miss(undefined, "2026-12-01");
  e = hit(e, "2026-12-02"); e = miss(e, "2026-12-03");
  assert.equal(e.streak, 0); assert.equal(e.times, 2);
  e = hit(e, "2026-12-04"); assert.equal(e.done, false);
  e = hit(e, "2026-12-05"); assert.equal(e.done, true);
});
test("missing a cleared question brings it back, without the cleared date", () => {
  let e = hit(hit(miss(undefined, "2026-12-01"), "2026-12-02"), "2026-12-03");
  e = miss(e, "2026-12-09");
  assert.equal(e.done, false); assert.equal(e.cleared, undefined); assert.equal(e.times, 2); assert.equal(e.first, "2026-12-01");
});
test("a question ticked Resolved by hand stays resolved and gets no cleared date", () => {
  let e = { ...miss(undefined, "2026-12-01"), done: true };
  e = hit(hit(e, "2026-12-02"), "2026-12-03");
  assert.equal(e.done, true); assert.equal(e.cleared, undefined);
});
test("keeps notes and reasons across updates", () => {
  let e = { ...miss(undefined, "2026-12-01"), note: "check the sign", reason: "algebra" };
  e = miss(hit(e, "2026-12-02"), "2026-12-03");
  assert.equal(e.note, "check the sign"); assert.equal(e.reason, "algebra");
});
test("force logs a question even with full marks", () => {
  const e = logStep(undefined, base, { slug: "s1", got: 1, of: 1 }, 1, 1, "2026-12-01", false, true);
  assert.equal(e.times, 1); assert.equal(e.done, false);
});

const rows = [
  { subject: "methods", e: { slug: "m-a", last: "2026-12-03", times: 1, done: false } },
  { subject: "methods", e: { slug: "m-b", last: "2026-12-05", times: 1, done: false } },
  { subject: "methods", e: { slug: "m-a", last: "2026-12-05", times: 3, done: false } },
  { subject: "chem", e: { slug: "c-a", last: "2026-12-04", times: 1, done: false } },
  { subject: "chem", e: { slug: "c-a", last: "2026-12-06", times: 1, done: true } },
];
const lasts = list => list.map(r => r.e.last + "/" + r.e.times);
test("newest first, then most often missed", () => {
  assert.deepEqual(lasts(elSelect(rows, { show: "all" })), ["2026-12-06/1", "2026-12-05/3", "2026-12-05/1", "2026-12-04/1", "2026-12-03/1"]);
});
test("filters by subject, subtopic and status", () => {
  assert.equal(elSelect(rows, { show: "open" }).length, 4);
  assert.equal(elSelect(rows, { show: "done" }).length, 1);
  assert.deepEqual(lasts(elSelect(rows, { subject: "methods", show: "open" })), ["2026-12-05/3", "2026-12-05/1", "2026-12-03/1"]);
  assert.deepEqual(lasts(elSelect(rows, { subject: "methods", slug: "m-a", show: "open" })), ["2026-12-05/3", "2026-12-03/1"]);
  assert.equal(elSelect(rows, { subject: "chem", slug: "c-a", show: "open" }).length, 1);
});
