// Glossary matching. The helpers live in js/content.js between /* <content-helpers> */ and /* </content-helpers> */.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../js/content.js", import.meta.url), "utf8");
const start = source.indexOf("/* <content-helpers> */"), end = source.indexOf("/* </content-helpers> */");
assert.ok(start > 0 && end > start, "content helper markers not found in js/content.js");
const { glossBuild, glossFind } = new Function(source.slice(start, end) + "\nreturn { glossBuild, glossFind };")();

const terms = [
  { term: "acid", aliases: ["acids"], def: "A" },
  { term: "strong acid", aliases: [], def: "SA" },
  { term: "pH", aliases: [], def: "P" },
];
const find = (text, max = 6) => glossFind(text, glossBuild(terms), new Set(), max).map(h => [text.slice(h.start, h.end), h.def]);

test("longest term wins, whole words only, case-insensitive", () => {
  assert.deepEqual(find("A Strong Acid is not a base"), [["Strong Acid", "SA"]]);
  assert.deepEqual(find("a pharmacy of acidic things"), []);
});

test("only the first occurrence of each term (aliases count as the same term)", () => {
  assert.deepEqual(find("acid, acids and acid again"), [["acid", "A"]]);
});

test("capped at max terms", () => {
  assert.equal(find("acid pH", 1).length, 1);
});

test("terms inside a formula's TeX are left alone", () => {
  const text = String.raw`\[\text{acid} & 1\] and \(\text{pH}\), then acid`, [hit, ...rest] = glossFind(text, glossBuild(terms), new Set(), 6);
  assert.equal(hit.start, text.lastIndexOf("acid"));
  assert.deepEqual(rest, []);
});

// The physics and biology glossaries were built from terms the questions use, so every term should be tappable somewhere.
const readJson = p => JSON.parse(readFileSync(new URL("../" + p, import.meta.url), "utf8"));
const subjectText = d => [...Object.values(d.Q).flat(), ...(d.X || [])].flatMap(q =>
  Array.isArray(q) ? [q[2]] : q.pieces.map(p => [p.text, p.question].filter(Boolean).join(" "))).join("\n");
for (const sid of ["vce-physics12", "vce-bio34"]) {
  test(`glossary/${sid}.json: well formed, no duplicate names, every term appears in a question`, () => {
    const { terms } = readJson(`content/glossary/${sid}.json`), text = subjectText(readJson(`data/${sid}.json`));
    const names = terms.flatMap(t => [t.term, ...(t.aliases || [])].map(n => n.toLowerCase()));
    assert.equal(new Set(names).size, names.length, "a term or alias is listed twice");
    for (const t of terms) {
      assert.ok(t.term && t.def && t.def.trim().length > 10, `${t.term}: needs a term and a definition`);
      const hits = glossFind(text, glossBuild([t]), new Set(), 1);
      assert.ok(hits.length, `${t.term} never appears in ${sid} questions`);
    }
  });
}
