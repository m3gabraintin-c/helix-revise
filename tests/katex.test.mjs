// Every piece of LaTeX the site shows must typeset. Run: npm ci && node --test tests/*.test.mjs
// The page renders \( \) and \[ \] with KaTeX's auto-render and throwOnError: false, so a mistake shows up as red
// raw TeX in front of a student instead of an error. This test renders each one with the same KaTeX version and
// fails on any parse error, and on a \( or \[ that never closes (the page would show it as raw text).
// Segments are split exactly as the page does, with MATH_SPLIT from the <maths-text> block in js/helpers.js.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const katex = require("katex");
const root = new URL("../", import.meta.url);
const maths = readFileSync(new URL("js/maths.js", root), "utf8"), helpers = readFileSync(new URL("js/helpers.js", root), "utf8");

test("the installed KaTeX matches the version the page loads", () => {
  const page = /const KATEX = "[^"]*\/katex@(\d+\.\d+\.\d+)\/dist\/"/.exec(maths)?.[1];
  assert.ok(page, "the KATEX address was not found in js/maths.js");
  assert.equal(katex.version, page, "update package.json's katex version to match js/maths.js");
});

const start = helpers.indexOf("/* <maths-text> */"), end = helpers.indexOf("/* </maths-text> */");
assert.ok(start > 0 && end > start, "maths-text markers not found in js/helpers.js");
const MATH_SPLIT = new Function(helpers.slice(start, end) + "\nreturn MATH_SPLIT;")();

// Every string in a file, with a path to it for the error message.
function* strings(v, path) {
  if (typeof v === "string") yield [path, v];
  else if (Array.isArray(v)) for (let i = 0; i < v.length; i++) yield* strings(v[i], `${path}[${i}]`);
  else if (v && typeof v === "object") for (const k of Object.keys(v)) yield* strings(v[k], `${path}.${k}`);
}

// Problems in one string: TeX that fails to parse, and delimiters left over outside any formula.
function problems(s) {
  const out = [];
  s.split(MATH_SPLIT).forEach((part, k) => {
    if (k % 2 === 0) {
      const stray = /\\[()[\]]/.exec(part);
      if (stray) out.push(`unmatched ${stray[0]} near "${part.slice(Math.max(0, stray.index - 30), stray.index + 30)}"`);
      return;
    }
    const display = part.startsWith("\\[");
    try { katex.renderToString(part.slice(2, -2), { displayMode: display, throwOnError: true }); }
    catch (e) { out.push(`${part}\n      ${e.message}`); }
  });
  return out;
}

const files = [
  ...readdirSync(new URL("data/", root)).filter(f => f.endsWith(".json") && f !== "index.json").map(f => `data/${f}`),
  ...readdirSync(new URL("content/", root), { withFileTypes: true }).filter(d => d.isDirectory())
    .flatMap(d => readdirSync(new URL(`content/${d.name}/`, root)).filter(f => f.endsWith(".json")).map(f => `content/${d.name}/${f}`)),
];

for (const file of files) {
  test(`all LaTeX in ${file} renders with KaTeX`, () => {
    const data = JSON.parse(readFileSync(new URL(file, root), "utf8"));
    const errors = [];
    for (const [path, s] of strings(data, "")) {
      if (path.startsWith(".DIFF")) continue; // difficulty ratings, never shown as text
      if (!s.includes("\\")) continue;
      for (const p of problems(s)) errors.push(`${path}: ${p}`);
    }
    assert.equal(errors.length, 0, `${errors.length} LaTeX problem(s) in ${file}:\n  ${errors.join("\n  ")}`);
  });
}

test("the checker catches broken LaTeX", () => {
  assert.equal(problems("Solve \\(x^2 = 4\\) and \\[\\frac{1}{2}\\]").length, 0);
  assert.equal(problems("bad \\(\\frac{1}{\\)").length, 1);
  assert.equal(problems("bad \\(\\notacommand x\\)").length, 1);
  assert.equal(problems("never closed \\(x + 1").length, 1);
});
