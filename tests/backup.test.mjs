// Unit tests for the backup file check. Run: node --test tests/*.test.mjs
// The check lives in js/settings.js between /* <backup-check> */ and /* </backup-check> */, a self-contained block;
// these tests load that block on its own.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../js/settings.js", import.meta.url), "utf8");
const start = source.indexOf("/* <backup-check> */"), end = source.indexOf("/* </backup-check> */");
assert.ok(start > 0 && end > start, "backup-check markers not found in js/settings.js");
const backupCheck = new Function(source.slice(start, end) + "\nreturn backupCheck;")();

const good = { app: "helix-revise", version: 1, exported: "2026-11-20T01:02:03.000Z", data: { "helix-progress-v2": "{}", "helix-theme": "dark" } };
const text = o => typeof o === "string" ? o : JSON.stringify(o);

test("a backup written by the download button is accepted, with its data unchanged", () => {
  const r = backupCheck(100, text(good));
  assert.equal(r.error, undefined);
  assert.deepEqual(r.data, good.data);
  assert.equal(r.exported, good.exported);
});

test("an empty data object is accepted", () => {
  assert.equal(backupCheck(10, text({ ...good, data: {} })).error, undefined);
});

test("files that are not JSON are rejected", () => {
  assert.match(backupCheck(10, "not json {").error, /not a Helix Revise backup/);
  assert.match(backupCheck(0, "").error, /not a Helix Revise backup/);
});

test("JSON of the wrong shape is rejected", () => {
  for (const o of [null, 5, "x", [], { ...good, app: "other" }, { app: "helix-revise" }, { ...good, data: null }, { ...good, data: [] }, { ...good, data: "x" }]) {
    assert.match(backupCheck(10, text(o)).error, /not a Helix Revise backup/, text(o));
  }
});

test("keys without the helix- prefix are rejected", () => {
  assert.match(backupCheck(10, text({ ...good, data: { "other-key": "1" } })).error, /does not recognise/);
  assert.match(backupCheck(10, text({ ...good, data: { "helix-ok": "1", "x": "2" } })).error, /does not recognise/);
});

test("non-string values are rejected", () => {
  for (const v of [1, null, {}, [], true]) assert.match(backupCheck(10, text({ ...good, data: { "helix-a": v } })).error, /does not recognise/, String(v));
});

test("files of 5 MB or more are rejected before the content is looked at", () => {
  assert.match(backupCheck(20 * 1024 * 1024, text(good)).error, /too big/);
  assert.equal(backupCheck(5 * 1024 * 1024 - 1, text(good)).error, undefined);
});

test("a missing exported date gives an empty string, not a failure", () => {
  assert.equal(backupCheck(10, text({ ...good, exported: undefined })).exported, "");
});

// Version check and merging (restore adds a backup to what the device holds instead of replacing it).
const { backupMerge, BK_VERSION } = new Function(source.slice(start, end) + "\nreturn { backupMerge, BK_VERSION };")();
const J = JSON.stringify, P = (m, k) => JSON.parse(m[k]);

test("a backup from a newer version is refused; the current and older versions are accepted", () => {
  assert.match(backupCheck(10, text({ ...good, version: BK_VERSION + 1 })).error, /newer version/);
  assert.equal(backupCheck(10, text({ ...good, version: BK_VERSION })).error, undefined);
  assert.equal(backupCheck(10, text({ ...good, version: 0 })).error, undefined);
  const { version, ...noVersion } = good; assert.equal(backupCheck(10, text(noVersion)).error, undefined);
});

test("keys only in the backup are added, and keys only on the device are kept", () => {
  const m = backupMerge({ "helix-theme": "dark" }, { "helix-goal-v1": "10" });
  assert.deepEqual(m, { "helix-theme": "dark", "helix-goal-v1": "10" });
});

test("single settings keep the device's value", () => {
  assert.equal(backupMerge({ "helix-theme": "dark" }, { "helix-theme": "light" })["helix-theme"], "dark");
});

test("activity histories are combined without duplicates, in time order", () => {
  const r1 = [100, "q1", 0, "s", 1, 1, 30, 1], r2 = [200, "q2", 0, "s", 0, 1, 40, 2], r3 = [150, "q3", 0, "s", 1, 1, 20, 3];
  const cur = { "helix-activity-v1": J({ since: 90, legacy: false, trimmed: false, a: [r1, r2], s: [] }) };
  const inc = { "helix-activity-v1": J({ since: 50, legacy: true, trimmed: false, a: [r1, r3], s: [] }) };
  const a = P(backupMerge(cur, inc), "helix-activity-v1");
  assert.deepEqual(a.a.map(r => r[1]), ["q1", "q3", "q2"]);
  assert.equal(a.since, 50);
  assert.equal(a.legacy, true);
});

test("for scores, the better result wins and attempts take the larger count", () => {
  const cur = { "helix-progress-v2": J({ t1: { best: 3, total: 10, attempts: 2 }, t2: { best: 9, total: 10, attempts: 5 } }) };
  const inc = { "helix-progress-v2": J({ t1: { best: 8, total: 10, attempts: 1 }, t2: { best: 4, total: 10, attempts: 7 }, t3: { best: 1, total: 2, attempts: 1 } }) };
  const p = P(backupMerge(cur, inc), "helix-progress-v2");
  assert.deepEqual(p.t1, { best: 8, total: 10, attempts: 2 });
  assert.deepEqual(p.t2, { best: 9, total: 10, attempts: 7 });
  assert.deepEqual(p.t3, { best: 1, total: 2, attempts: 1 });
});

test("mistake records merge by key, with the later edit winning", () => {
  const rec = (k, t, note) => ({ k, t, id: "q", part: 0, got: 0, of: 1, cats: [], note });
  const cur = { "helix-mistakes-v1": J({ imported: false, m: [rec("a", 10, "device"), rec("b", 5, "b")] }) };
  const inc = { "helix-mistakes-v1": J({ imported: false, m: [rec("a", 20, "backup"), rec("c", 1, "c")] }) };
  const m = P(backupMerge(cur, inc), "helix-mistakes-v1").m;
  assert.deepEqual(m.map(r => [r.k, r.note]), [["c", "c"], ["b", "b"], ["a", "backup"]]);
});

test("a mistake edited later in the backup replaces this device's older copy of the same record", () => {
  const rec = (ed, note) => ({ k: "a", t: 10, ed, id: "q", part: 0, got: 0, of: 1, cats: [], note });
  const merge = (c, i) => P(backupMerge({ "helix-mistakes-v1": J({ m: [c] }) }, { "helix-mistakes-v1": J({ m: [i] }) }), "helix-mistakes-v1").m[0].note;
  assert.equal(merge(rec(10, ""), rec(50, "backup")), "backup");
  assert.equal(merge(rec(60, "device"), rec(50, "backup")), "device");
  assert.equal(merge(rec(50, "device"), rec(50, "backup")), "device");
});

test("an error log entry in both copies: the latest answer wins and a note is kept", () => {
  const e = (last, done, note) => ({ last, done, note });
  const cur = { "helix-errors-v1": J({ auto: true, items: { x: e("2026-10-01", false, "mine"), y: e("2026-10-05", true, ""), z: e("2026-10-01", false, "") } }) };
  const inc = { "helix-errors-v1": J({ auto: true, items: { x: e("2026-10-03", true, ""), y: e("2026-10-02", false, "backup"), z: e("2026-10-01", true, "") } }) };
  assert.deepEqual(P(backupMerge(cur, inc), "helix-errors-v1").items, { x: e("2026-10-03", true, "mine"), y: e("2026-10-05", true, "backup"), z: e("2026-10-01", false, "") });
});

test("finished sessions from both copies are kept in time order", () => {
  const s = end => ["id" + end, "sub", "", end - 5, end, 1, 1, 1, 5], act = l => ({ "helix-activity-v1": J({ since: 1, a: [], s: l.map(s) }) });
  assert.deepEqual(P(backupMerge(act([20, 40]), act([10, 30])), "helix-activity-v1").s.map(r => r[4]), [10, 20, 30, 40]);
});

test("error log, exam dates, subjects and mastery snapshots are combined", () => {
  const cur = { "helix-errors-v1": J({ auto: true, items: { x: { n: 1 } } }), "helix-exams-v1": J({ chem: "2026-11-01" }),
    "helix-subjects-v1": J(["chem"]), "helix-mastery-v1": J({ snaps: [["2026-10-02", { a: 1 }]] }) };
  const inc = { "helix-errors-v1": J({ auto: false, items: { x: { n: 9 }, y: { n: 2 } } }), "helix-exams-v1": J({ chem: "2026-12-01", methods: "2026-11-05" }),
    "helix-subjects-v1": J(["methods", "chem"]), "helix-mastery-v1": J({ snaps: [["2026-10-01", { a: 0 }], ["2026-10-02", { a: 5 }]] }) };
  const m = backupMerge(cur, inc);
  assert.deepEqual(P(m, "helix-errors-v1"), { auto: true, items: { x: { n: 1 }, y: { n: 2 } } });
  assert.deepEqual(P(m, "helix-exams-v1"), { chem: "2026-11-01", methods: "2026-11-05" });
  assert.deepEqual(P(m, "helix-subjects-v1"), ["chem", "methods"]);
  assert.deepEqual(P(m, "helix-mastery-v1").snaps, [["2026-10-01", { a: 0 }], ["2026-10-02", { a: 1 }]]);
});

test("an unreadable copy on the device is replaced by a readable backup; an unreadable backup changes nothing", () => {
  assert.equal(backupMerge({ "helix-errors-v1": "{bad" }, { "helix-errors-v1": J({ auto: true, items: {} }) })["helix-errors-v1"], J({ auto: true, items: {} }));
  assert.equal(backupMerge({ "helix-errors-v1": J({ auto: true, items: {} }) }, { "helix-errors-v1": "{bad" })["helix-errors-v1"], J({ auto: true, items: {} }));
});

test("merging joins each flashcard's answers and keeps them from its latest miss", () => {
  const cur = { "helix-cards-v1": J({ chem: { acid: [[10, 1], [30, 1]], base: [[5, 1]] } }) };
  const inc = { "helix-cards-v1": J({ chem: { acid: [[10, 1], [20, 0]], ion: [[7, 0]] }, physics: { mass: [[1, 1]] } }) };
  assert.deepEqual(P(backupMerge(cur, inc), "helix-cards-v1"), { chem: { acid: [[20, 0], [30, 1]], base: [[5, 1]], ion: [[7, 0]] }, physics: { mass: [[1, 1]] } });
});
