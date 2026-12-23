// Subject stats maths (the block between /* <subject-stats> */ markers in js/stats.js). Run: node --test tests/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../js/stats.js", import.meta.url), "utf8");
const a = source.indexOf("/* <subject-stats> */"), b = source.indexOf("/* </subject-stats> */");
assert.ok(a > 0 && b > a, "subject-stats markers not found in js/stats.js");
const { subtopicStats, weakestSubtopics, STATS_DAY } = new Function(source.slice(a, b) + "\nreturn { subtopicStats, weakestSubtopics, STATS_DAY };")();

const NOW = 1_800_000_000, D = STATS_DAY;
// [time, id, part, slug, got, of, secs, session]
const r = (daysAgo, slug, got, of = 1) => [NOW - daysAgo * D, "q", -1, slug, got, of, 30, "s"];

test("counts attempts and marks per subtopic inside the window only", () => {
  const rows = [r(0, "a", 1), r(1, "a", 0), r(6.9, "a", 2, 3), r(7.1, "a", 1), r(3, "b", 0, 2), r(2, "other", 1)];
  const st = subtopicStats(rows, ["a", "b", "c"], NOW, 7);
  assert.deepEqual(st.a, { attempts: 3, got: 3, of: 5, acc: 0.6 });
  assert.deepEqual(st.b, { attempts: 1, got: 0, of: 2, acc: 0 });
  assert.deepEqual(st.c, { attempts: 0, got: 0, of: 0, acc: null }, "no attempts: accuracy is unknown, not 0%");
  assert.equal(subtopicStats(rows, ["a"], NOW, 30).a.attempts, 4, "the 30-day window includes the 7.1-day-old answer");
});

test("ignores rows from other subjects and from the future (clock changes)", () => {
  const st = subtopicStats([r(1, "x", 1), [NOW + 3600, "q", -1, "a", 1, 1, 30, "s"]], ["a"], NOW, 30);
  assert.equal(st.a.attempts, 0);
});

test("accuracy is marks gained over marks available, so multi-mark parts weigh more", () => {
  const st = subtopicStats([r(1, "a", 0, 4), r(1, "a", 1, 1)], ["a"], NOW, 7);
  assert.equal(st.a.acc, 0.2);
});

test("weakest: lowest accuracy first, at least 3 attempts, ties by more attempts then syllabus order", () => {
  const slugs = ["s1", "s2", "s3", "s4", "s5", "s6"];
  const rows = [
    ...Array(3).fill(r(1, "s1", 1)),                          // 100%
    r(1, "s2", 0), r(1, "s2", 0), r(1, "s2", 1),             // 33%, 3 attempts
    r(1, "s3", 0), r(1, "s3", 0),                             // 0% but only 2 attempts: left out
    ...Array(6).fill(0).map((_, i) => r(1, "s4", i < 2 ? 1 : 0)), // 33%, 6 attempts: beats s2 on the tie
    r(1, "s5", 1), r(1, "s5", 0), r(1, "s5", 0), r(1, "s5", 1), // 50%
    r(1, "s6", 0), r(1, "s6", 0), r(1, "s6", 1),             // 33%, 3 attempts, later in the syllabus than s2
  ];
  const st = subtopicStats(rows, slugs, NOW, 30);
  assert.deepEqual(weakestSubtopics(st, slugs), ["s4", "s2", "s6"]);
  assert.deepEqual(weakestSubtopics(st, slugs, 5), ["s4", "s2", "s6", "s5", "s1"]);
  assert.deepEqual(weakestSubtopics(st, slugs, 3, 10), [], "nothing has enough attempts");
});
