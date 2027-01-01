// Accessibility check: runs axe-core in Chromium on the home, subject, practice (before and after answering), results,
// exam-style test, record and settings pages, in light and dark mode, plus the local admin page. Fails on any serious or
// critical violation (WCAG 2.1 A/AA and axe best practice); moderate and minor ones are printed but don't fail.
//
// Run (CI's smoke job installs both):
//   npm install --no-save playwright@1.63.0 axe-core@4.14.1 && npx playwright install chromium
//   node --test tests/e2e/*.test.mjs
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { createServer as netServer } from "node:net";
import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const require = createRequire(import.meta.url); // require() so a global install found via NODE_PATH works too
const { chromium } = require("playwright");
const AXE = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"];
const SLUG = "vce-spec12-mathematical-induction";

const TYPES = { ".html": "text/html", ".json": "application/json", ".js": "text/javascript", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml" };
let server, base, browser;
before(async () => {
  server = createServer(async (req, res) => {
    const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
    const file = path.endsWith("/") ? path + "index.html" : path;
    try {
      const body = await readFile(join(ROOT, file));
      res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" }); res.end(body);
    } catch { res.writeHead(404); res.end(); }
  });
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); server?.close(); });

// Runs axe on the page as it is now. Returns "page: rule (n nodes): help — first selectors" for each serious/critical issue.
async function audit(page, name, notes) {
  if (!(await page.evaluate(() => !!window.axe))) await page.addScriptTag({ content: AXE });
  const r = await page.evaluate(tags => window.axe.run(document, { runOnly: { type: "tag", values: tags } }), TAGS);
  const bad = [];
  for (const v of r.violations) {
    const line = `${name}: ${v.id} (${v.nodes.length}): ${v.help} — ${v.nodes.slice(0, 3).map(n => n.target.join(" ")).join(", ")}`;
    (["serious", "critical"].includes(v.impact) ? bad : notes).push(line);
  }
  return bad;
}

async function context(colorScheme) {
  const ctx = await browser.newContext({ serviceWorkers: "block", colorScheme });
  await ctx.route("**/*", r => new URL(r.request().url()).hostname === "127.0.0.1" ? r.continue() : r.abort());
  return ctx;
}

for (const scheme of ["light", "dark"]) {
  test(`site pages have no serious or critical axe violations (${scheme})`, async () => {
    const ctx = await context(scheme), page = await ctx.newPage(), bad = [], notes = [];
    const at = async (hash, name, ready = "#app h1") => { await page.goto(base + "#" + hash); await page.waitForSelector(ready); await page.waitForTimeout(150); bad.push(...await audit(page, name, notes)); };
    await at("", "home");
    await at("s-vce-spec12", "subject page");
    await at(SLUG, "practice", ".qcard");
    // Answer the first question, audit the feedback, then finish a 5-question set and audit the results.
    await page.check('input[name="sp-len"][value="5"]');
    for (let n = 0; n < 5; n++) {
      await page.waitForSelector(".qcard");
      const opt = page.locator(".qcard .opts .opt").first();
      if (await opt.count()) await opt.click(); else { await page.keyboard.press("r"); await page.keyboard.press("m"); }
      if (n === 0) bad.push(...await audit(page, "answered question", notes));
      await page.keyboard.press("Enter");
    }
    await page.waitForSelector(".result");
    bad.push(...await audit(page, "results", notes));
    await at("share=chem34a2-lc-8", "written question", "#reveal"); await page.click("#reveal"); await page.waitForSelector("#savept");
    await page.locator("[data-pt]").first().check(); bad.push(...await audit(page, "marking points", notes));
    await page.click("#savept"); await page.waitForSelector(".ptr"); bad.push(...await audit(page, "marking points, marked", notes));
    for (const h of ["test-specialist", "topics", "dashboard", "mastery", "errors", "mistakes", "custom", "settings", "about"]) await at(h, "#" + h);
    await at("cards-chem", "flashcard"); await page.click(".fcard #reveal"); await page.waitForTimeout(300); // the definition fades in
    bad.push(...await audit(page, "flashcard turned over", notes));
    if (notes.length) console.log(`axe, not failing (moderate/minor, ${scheme}):\n  ` + notes.join("\n  "));
    assert.deepEqual(bad, [], "serious or critical accessibility violations");
    await ctx.close();
  });
}

test("admin page has no serious or critical axe violations", async () => {
  const port = await new Promise(r => { const s = netServer().listen(0, "127.0.0.1", () => { const p = s.address().port; s.close(() => r(p)); }); });
  const proc = spawn("python3", ["-u", join(ROOT, "admin/server.py")], { env: { ...process.env, HELIX_ADMIN_PORT: String(port) }, stdio: ["ignore", "pipe", "inherit"] });
  try {
    const url = await new Promise((resolve, reject) => {
      let out = "";
      proc.stdout.on("data", d => { out += d; const m = /http:\/\/127\.0\.0\.1:\d+\/\?t=\S+/.exec(out); if (m) resolve(m[0]); });
      proc.on("exit", c => reject(new Error(`admin/server.py exited (${c}) before printing its address`)));
    });
    const ctx = await context("light"), page = await ctx.newPage(), notes = [];
    await page.goto(url);
    await page.waitForSelector("h1");
    await page.waitForLoadState("networkidle");
    const bad = await audit(page, "admin", notes);
    if (notes.length) console.log("axe, not failing (moderate/minor):\n  " + notes.join("\n  "));
    assert.deepEqual(bad, [], "serious or critical accessibility violations");
    await ctx.close();
  } finally { proc.kill(); }
});
