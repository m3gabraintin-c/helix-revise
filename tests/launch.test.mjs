// Unit tests for practice-set links (?subject=&subtopic=&n=). parseLaunch lives in js/launch.js between
// /* <launch-params> */ and /* </launch-params> */. Run: node --test tests/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../js/launch.js", import.meta.url), "utf8");
const start = source.indexOf("/* <launch-params> */"), end = source.indexOf("/* </launch-params> */");
assert.ok(start > 0 && end > start, "launch-params markers not found in js/launch.js");
const { parseLaunch } = new Function(source.slice(start, end) + "\nreturn { parseLaunch };")();

const SUBS = { "vce-spec12": ["vce-spec12-polynomials-and-partial-fractions", "vce-spec12-complex-arithmetic"], methods: ["methods-6-1"] };
const look = {
  subject: id => id in SUBS,
  subtopic: (id, x) => (SUBS[id] || []).find(sl => sl === x || sl === id + "-" + x) || "",
};
const p = s => parseLaunch(s, look);

test("no parameters: the normal page", () => {
  assert.equal(p(""), null); assert.equal(p("?"), null); assert.equal(p("?utm_source=planner"), null);
});
test("subject, subtopic and count", () => {
  assert.deepEqual(p("?subject=vce-spec12&subtopic=vce-spec12-polynomials-and-partial-fractions&n=10"), { sid: "vce-spec12", slug: "vce-spec12-polynomials-and-partial-fractions", n: 10 });
});
test("the subtopic may leave off the subject prefix", () => {
  assert.deepEqual(p("?subject=vce-spec12&subtopic=polynomials-and-partial-fractions&n=5"), { sid: "vce-spec12", slug: "vce-spec12-polynomials-and-partial-fractions", n: 5 });
});
test("subject alone gives a mixed set; n defaults to 10 and is capped at 50", () => {
  assert.deepEqual(p("?subject=methods"), { sid: "methods", slug: "", n: 10 });
  assert.deepEqual(p("?subject=methods&n="), { sid: "methods", slug: "", n: 10 });
  assert.deepEqual(p("?subject=methods&n=500"), { sid: "methods", slug: "", n: 50 });
  assert.deepEqual(p("?n=7&subject=methods&subtopic=methods-6-1"), { sid: "methods", slug: "methods-6-1", n: 7 });
});
test("bad parameters fall back to Home, with the reason", () => {
  assert.deepEqual(p("?subject=nope"), { bad: "subject" });
  assert.deepEqual(p("?subtopic=methods-6-1"), { bad: "subject" });
  assert.deepEqual(p("?subject="), { bad: "subject" });
  assert.deepEqual(p("?n=10"), { bad: "subject" });
  assert.deepEqual(p("?subject=vce-spec12&subtopic=methods-6-1"), { bad: "subtopic" }); // a subtopic from another subject
  assert.deepEqual(p("?subject=vce-spec12&subtopic=made-up"), { bad: "subtopic" });
  for (const n of ["0", "-3", "abc", "2.5", "1e3"]) assert.deepEqual(p(`?subject=methods&n=${n}`), { bad: "n" }, n);
});
test("values are URL-decoded and trimmed", () => {
  assert.deepEqual(p("?subject=%20methods%20&subtopic=methods%2D6%2D1&n=%203"), { sid: "methods", slug: "methods-6-1", n: 3 });
});
