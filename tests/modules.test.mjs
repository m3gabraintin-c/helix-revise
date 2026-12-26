// The page's modules in js/. There is no bundler, so nothing else checks that every import matches an export, or that the two
// lists of files (the preloads in index.html and the offline list in sw.js) are right. Run: node --test tests/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const root = new URL("../", import.meta.url), read = p => readFileSync(new URL(p, root), "utf8");
const files = readdirSync(new URL("js/", root)).filter(f => f.endsWith(".js")).sort();
const list = s => s.split(",").map(x => x.trim()).filter(Boolean);
const mods = Object.fromEntries(files.map(f => {
  const src = read(`js/${f}`);
  return [f, {
    exports: list([...src.matchAll(/^export \{([^}]*)\};$/gm)].map(m => m[1]).join(",")),
    imports: [...src.matchAll(/^import (?:\{([^}]*)\} from )?"\.\/([^"]+)";$/gm)].map(m => ({ names: list(m[1] || ""), from: m[2] })),
    dynamic: [...src.matchAll(/\bimport\("\.\/([^"]+)"\)/g)].map(m => m[1]),
    statements: (src.match(/^(?:import|export)\b/gm) || []).length,
    exportLines: (src.match(/^export\b/gm) || []).length,
  }];
}));

test("imports and exports use the one form these tests read", () => {
  for (const [f, m] of Object.entries(mods)) assert.equal(m.imports.length + m.exportLines, m.statements,
    `${f}: write imports as import { a } from "./b.js"; and exports as one export { a }; at the end`);
});

test("every imported name is exported by the module it comes from", () => {
  for (const [f, m] of Object.entries(mods)) for (const { names, from } of m.imports) {
    assert.ok(mods[from], `${f} imports from ${from}, which is not in js/`);
    for (const n of names) assert.ok(mods[from].exports.includes(n), `${f} imports ${n}, which ${from} does not export`);
  }
});

test("every module is reached from main.js", () => {
  const seen = new Set(), visit = f => { if (seen.has(f)) return; seen.add(f); mods[f].imports.forEach(i => visit(i.from)); mods[f].dynamic.forEach(visit); };
  visit("main.js");
  assert.deepEqual([...seen].sort(), files);
});

// main.js imports app.js once the catalogue has loaded; every other import() is a page that loads when it is opened.
test("index.html preloads exactly the modules of the first load, and sw.js keeps every module for offline use", () => {
  const first = new Set(), visit = f => { if (first.has(f)) return; first.add(f); mods[f].imports.forEach(i => visit(i.from)); };
  visit("main.js"); visit("app.js");
  const preloads = [...read("index.html").matchAll(/<link rel="modulepreload" href="js\/([^"]+)">/g)].map(m => m[1]).sort();
  assert.deepEqual(preloads, [...first].sort(), "the modulepreload links in index.html");
  for (const f of ["stats.js", "mistakes-page.js", "print.js", "share.js", "settings.js", "exams.js", "dashboard.js"]) assert.ok(!first.has(f), `${f} should load only when its page is opened`);
  const block = /const MODULES = \[([^\]]*)\]/.exec(read("sw.js"))[1];
  assert.deepEqual([...block.matchAll(/"js\/([^"]+)"/g)].map(m => m[1]).sort(), files, "MODULES in sw.js");
});
