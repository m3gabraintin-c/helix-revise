// Offline browser test: first visit online, then the connection drops, the page reloads and a practice set still starts.
// tests/sw-offline.test.mjs covers sw.js's caching rules without a browser; this checks the real worker in Chromium.
//
// Run (needs Playwright and its Chromium; CI installs both in the smoke job):
//   npm install --no-save playwright && npx playwright install chromium
//   node --test tests/e2e/*.test.mjs
//
// Every request to another host (fonts, KaTeX) is blocked, which also checks that the worker installs without the CDN.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const { chromium } = createRequire(import.meta.url)("playwright"); // require() so a global install found via NODE_PATH works too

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

test("a subject opened on the first visit still practises offline, with the Offline badge showing", async () => {
  const ctx = await browser.newContext(); // service workers allowed (the default)
  // Seeded, because the first card must be a single question: a multi-part one has no confidence buttons to look for.
  await ctx.addInitScript(() => { let a = 7; Math.random = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; });
  await ctx.route(url => !url.href.startsWith(base), r => r.abort());
  const page = await ctx.newPage(), errors = [];
  page.on("pageerror", e => errors.push(e.message));
  const slug = "methods-1-1";
  const firstId = JSON.parse(await readFile(join(ROOT, "data/methods.json"), "utf8")).Q[slug].find(Array.isArray)[0];

  // First visit: the subject loads before sw.js controls the page, then js/app.js refetches it through the worker.
  await page.goto(base + "#" + slug);
  await page.waitForSelector(".qcard");
  await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 15000 });
  assert.ok(await page.locator("#offbadge").isHidden(), "no Offline badge while online");
  await page.waitForFunction(async () => {
    for (const k of await caches.keys()) if (await (await caches.open(k)).match("data/vce-methods.json")) return true;
  }, null, { timeout: 15000 });

  await ctx.setOffline(true);
  await page.waitForSelector("#offbadge:not([hidden])");
  await page.reload();
  await page.waitForSelector(".qcard");
  assert.ok(await page.locator("#offbadge").isVisible(), "Offline badge shows after an offline reload");
  await page.check('input[name="sp-len"][value="5"]');
  await page.waitForSelector(".qcard");
  assert.ok(await page.locator('.qcard input[name^="conf-"]').count(), "a question from the cached subject is on screen");

  // Pages that load on demand (js/router.js, LAZY) were never opened online, so these come from the worker's own copy.
  for (const [hash, title] of [["stats-methods", /./], ["errors", /Error log/], ["mistakes", /Mistake/], ["mastery", /[Mm]astery/], ["dashboard", /dashboard/],
    ["settings", /Settings/], ["search", /Search/], ["custom", /quiz/i], ["exam", /Exam-style/], ["exam-mode", /Exam mode/], ["about", /About/], ["privacy", /Privacy/],
    ["nothing-here", /Page not found/], [`print=${firstId}`, /worksheet/], [`share=${firstId}`, /./]]) {
    await page.evaluate(h => { location.hash = h; }, hash);
    await page.waitForFunction(() => document.querySelector("#app h1"), null, { timeout: 10000 });
    const h1 = await page.locator("#app h1").first().innerText();
    assert.match(h1, title, `#${hash} offline`); assert.doesNotMatch(h1, /Could not load/, `#${hash} offline`);
  }

  // A subject never opened isn't cached, so it shows the load error rather than a broken page.
  await page.goto(base + "#s-vce-bio34");
  await page.waitForFunction(() => /Could not load these questions/.test(document.getElementById("app").innerText), null, { timeout: 10000 });

  await ctx.setOffline(false);
  await page.waitForSelector("#offbadge[hidden]", { state: "attached" });
  assert.deepEqual(errors, [], "uncaught errors");
  await ctx.close();
});
