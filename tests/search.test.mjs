// Question search. The helpers live in js/search.js between /* <qsearch> */ and /* </qsearch> */.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const source = readFileSync(new URL("../js/search.js", import.meta.url), "utf8");
const start = source.indexOf("/* <qsearch> */"), end = source.indexOf("/* </qsearch> */");
assert.ok(start > 0 && end > start, "qsearch markers not found in js/search.js");
const { qsNorm, qsEntry, qsFind } = new Function(source.slice(start, end) + "\nreturn { qsNorm, qsEntry, qsFind };")();

const E = [
  qsEntry({ id: "phys-1", prompt: "Light travels from air into glass. Find the angle of refraction.", options: ["25°", "40°"] }, "refr"),
  qsEntry({ id: "phys-2", prompt: "Explain refraction using the speed of light." }, "refr"),
  qsEntry({ id: "phys-12", prompt: "A kettle is rated at 2000 W." }, "power"),
  qsEntry({ id: "m-3", title: "Partial fractions", pieces: [{ kind: "info", text: "Let \\(f(x)=\\frac{2}{x^2-1}\\)." }, { kind: "part", question: "Write f(x) in partial fractions." }] }, "pf"),
];
const ids = (q, max = 10) => qsFind(E, q, max).map(e => e.id);

test("every word must appear; case and punctuation are ignored", () => {
  assert.deepEqual(ids("REFRACTION light").sort(), ["phys-1", "phys-2"]);
  assert.deepEqual(ids("kettle refraction"), []);
  assert.deepEqual(ids("glass."), ["phys-1"]);
});

test("whole-word matches rank above partial ones", () => {
  assert.deepEqual(ids("speed"), ["phys-2"]);
  assert.deepEqual(ids("refract"), ["phys-1", "phys-2"]);
  assert.equal(ids("refraction")[0], "phys-1"); // both whole-word: original order breaks the tie
});

test("an exact id comes first; an id prefix finds every question it starts", () => {
  assert.deepEqual(ids("phys-1"), ["phys-1", "phys-12"]);
  assert.deepEqual(ids("PHYS-12"), ["phys-12"]);
});

test("multi-part text and maths are searchable", () => {
  assert.deepEqual(ids("partial fractions"), ["m-3"]);
  assert.equal(ids("frac")[0], "m-3"); // whole word in m-3 beats the substring in "refraction"
  assert.ok(!qsNorm("\\(x\\)").includes("\\"));
});

test("blank queries find nothing and the result cap holds", () => {
  assert.deepEqual(ids("   "), []);
  assert.equal(qsFind(E, "phys-", 2).length, 2);
});

test("searching every question on the site stays fast", () => {
  const all = [];
  for (const f of readdirSync(new URL("../data/", import.meta.url)).filter(f => f.endsWith(".json") && f !== "index.json")) {
    const d = JSON.parse(readFileSync(new URL("../data/" + f, import.meta.url), "utf8"));
    for (const [slug, list] of Object.entries(d.Q)) for (const r of list)
      all.push(qsEntry(Array.isArray(r) ? { id: r[0], prompt: r[2], options: r[1] === 0 ? r[3] : [] } : r, slug));
  }
  assert.ok(all.length > 10000, `expected over 10,000 questions, got ${all.length}`);
  const t0 = performance.now();
  for (const q of ["energy", "partial fractions", "the", "vce-spec12-", "zzzz"]) qsFind(all, q, 100);
  const ms = (performance.now() - t0) / 5;
  assert.ok(ms < 100, `a search over ${all.length} questions took ${ms.toFixed(1)} ms`);
});
