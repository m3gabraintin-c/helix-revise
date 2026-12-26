// When the home page asks for a backup (the block between /* <backup-note> */ markers in js/backup-note.js).
// Run: node --test tests/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../js/backup-note.js", import.meta.url), "utf8");
const a = source.indexOf("/* <backup-note> */"), b = source.indexOf("/* </backup-note> */");
assert.ok(a > 0 && b > a, "backup-note markers not found in js/backup-note.js");
const { backupDue } = new Function(source.slice(a, b) + "\nreturn { backupDue };")();
const NOW = 1_800_000_000, DAY = 86400, ago = d => NOW - d * DAY;

test("needs at least 100 answered questions", () => {
  assert.equal(backupDue({}, 99, NOW), false);
  assert.equal(backupDue({}, 100, NOW), true, "never backed up");
});

test("a backup keeps the note away for 30 days", () => {
  assert.equal(backupDue({ last: NOW }, 500, NOW), false);
  assert.equal(backupDue({ last: ago(30) + 1 }, 500, NOW), false);
  assert.equal(backupDue({ last: ago(30) }, 500, NOW), true);
});

test("dismissing hides it for 30 days, then it returns if there is still no backup", () => {
  assert.equal(backupDue({ hid: ago(29) }, 500, NOW), false);
  assert.equal(backupDue({ last: ago(90), hid: ago(29) }, 500, NOW), false);
  assert.equal(backupDue({ last: ago(90), hid: ago(30) }, 500, NOW), true);
  assert.equal(backupDue({ last: ago(5), hid: ago(40) }, 500, NOW), false);
});

test("damaged dates, and dates in the future from a wrong clock, don't hide it for good", () => {
  assert.equal(backupDue({ last: "yesterday", hid: null }, 500, NOW), true);
  assert.equal(backupDue({ last: NOW + 400 * DAY }, 500, NOW), true);
  assert.equal(backupDue({ last: NOW + 60 }, 500, NOW), false, "a clock a minute out is fine");
});
