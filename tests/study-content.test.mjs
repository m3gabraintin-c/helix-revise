// Shape checks for the AI-written study content in content/notes/ and content/hints/.
// Every key must point at something real in data/<subjectId>.json, so a typo or a renamed
// subtopic or question can't leave a refresher or hint that the site silently never shows.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = p => JSON.parse(readFileSync(new URL(p, root), "utf8"));
const files = dir => readdirSync(new URL(dir, root)).filter(f => f.endsWith(".json")).map(f => f.slice(0, -5));

// "<question id>#<n>" for every part of every multi-part question; n counts only kind:"part" pieces.
const partKeys = d => {
  const multis = [...Object.values(d.Q).flat().filter(q => q && !Array.isArray(q) && q.type === "multi"), ...(d.X || [])];
  const keys = new Set();
  for (const m of multis) { let n = 0; for (const p of m.pieces) if (p.kind === "part") keys.add(`${m.id}#${n++}`); }
  return keys;
};
const isText = s => typeof s === "string" && s.trim().length > 0;
// $ as a maths delimiter is not allowed; money is fine as \$ (inside maths) or $ before a digit.
const mathDollar = s => /(?<!\\)\$(?!\d)/.test(s);

for (const sid of files("content/notes")) {
  test(`notes/${sid}.json: keys are real subtopics and every note is well formed`, () => {
    const d = read(`data/${sid}.json`), notes = read(`content/notes/${sid}.json`);
    for (const [slug, n] of Object.entries(notes)) {
      assert.ok(slug in d.Q, `${slug} is not a subtopic of ${sid}`);
      assert.ok(Array.isArray(n.points) && n.points.length > 0 && n.points.every(isText), `${slug}: points`);
      if (n.example) {
        assert.ok(isText(n.example.question) && isText(n.example.answer), `${slug}: example question/answer`);
        assert.ok(Array.isArray(n.example.steps) && n.example.steps.length > 0 && n.example.steps.every(isText), `${slug}: example steps`);
      }
      if ("watch" in n) assert.ok(isText(n.watch), `${slug}: watch`);
      assert.ok(!mathDollar(JSON.stringify(n)), `${slug}: use \\( \\) for maths, not $`);
    }
  });
}

for (const sid of files("content/hints")) {
  test(`hints/${sid}.json: keys are real questions or question parts and hints are short`, () => {
    const d = read(`data/${sid}.json`), keys = partKeys(d), hints = read(`content/hints/${sid}.json`);
    // A key without "#" is a single (MCQ or written) question, shown before the answer is revealed.
    const singles = new Set(Object.values(d.Q).flat().filter(Array.isArray).map(q => q[0]));
    for (const [k, h] of Object.entries(hints)) {
      if (k.includes("#")) assert.ok(keys.has(k), `${k} is not a part of a multi-part question in ${sid}`);
      else assert.ok(singles.has(k), `${k} is not a single question in ${sid}`);
      assert.ok(isText(h), `${k}: empty hint`);
      assert.ok(h.split(/\s+/).length <= 35, `${k}: hint is over 35 words`);
      assert.ok(!mathDollar(h), `${k}: use \\( \\) for maths, not $`);
    }
  });
}

