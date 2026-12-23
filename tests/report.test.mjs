// The "Report a problem" link. The helper lives in js/content.js between /* <report-link> */ and /* </report-link> */.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../js/content.js", import.meta.url), "utf8");
const start = source.indexOf("/* <report-link> */"), end = source.indexOf("/* </report-link> */");
assert.ok(start > 0 && end > start, "report-link markers not found in js/content.js");
const { reportUrl } = new Function(source.slice(start, end) + "\nreturn { reportUrl };")();
const REPO = "https://github.com/m3gabraintin-c/helix-revise";
const tpl = readFileSync(new URL("../.github/ISSUE_TEMPLATE/wrong-answer.yml", import.meta.url), "utf8");

test("link opens the wrong-answer form with the question's details", () => {
  const u = new URL(reportUrl(REPO, { id: "vce-spec12-poly-12", subject: "Specialist Mathematics (VCE · Units 1 & 2)", subtopic: "Polynomials & partial fractions" }));
  assert.equal(u.origin + u.pathname, REPO + "/issues/new");
  assert.equal(u.searchParams.get("template"), "wrong-answer.yml");
  assert.equal(u.searchParams.get("question-id"), "vce-spec12-poly-12");
  assert.equal(u.searchParams.get("subject"), "Specialist Mathematics (VCE · Units 1 & 2)");
  assert.equal(u.searchParams.get("subtopic"), "Polynomials & partial fractions");
  assert.equal(u.searchParams.get("title"), "Problem with vce-spec12-poly-12");
});

test("missing subject or subtopic gives empty fields, not 'undefined'", () => {
  const u = new URL(reportUrl(REPO, { id: "x1" }));
  assert.equal(u.searchParams.get("subject"), "");
  assert.equal(u.searchParams.get("subtopic"), "");
  assert.ok(!u.href.includes("undefined"));
});

test("every query field the link fills is a field id in the issue template", () => {
  const ids = [...tpl.matchAll(/^\s+id:\s*(\S+)/gm)].map(m => m[1]);
  const u = new URL(reportUrl(REPO, { id: "x1", subject: "s", subtopic: "t" }));
  for (const k of u.searchParams.keys()) if (!["template", "title", "labels"].includes(k)) assert.ok(ids.includes(k), `${k} is not a field id in wrong-answer.yml`);
  assert.ok(ids.includes("problem"), "template needs a 'What's wrong' field");
});
