// Browser regression tests: one per bug that only shows in the real page (links back to the page you're on, two open tabs,
// odd addresses, printing). Each test names the behaviour that used to be broken.
//
// Run (needs Playwright and its Chromium; CI installs both in the smoke job):
//   npm install --no-save playwright && npx playwright install chromium
//   node --test tests/e2e/*.test.mjs
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const { chromium } = createRequire(import.meta.url)("playwright"); // require() so a global install found via NODE_PATH works too
const SID = "vce-spec12", SLUG = "vce-spec12-mathematical-induction";
const DATA = JSON.parse(readFileSync(join(ROOT, `data/${SID}.json`), "utf8"));
const MCQ = DATA.Q[SLUG].filter(q => Array.isArray(q) && q[1] === 0);

const TYPES = { ".html": "text/html", ".json": "application/json", ".js": "text/javascript", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml", ".md": "text/plain" };
let server, base, browser, stamp = ""; // stamp: text added to index.html, to stand in for a new version of the page
before(async () => {
  server = createServer(async (req, res) => {
    const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
    const file = path.endsWith("/") ? path + "index.html" : path;
    try {
      const body = await readFile(join(ROOT, file));
      res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" }); res.end(file.endsWith("index.html") ? body + stamp : body);
    } catch { res.writeHead(404); res.end(); }
  });
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); server?.close(); });

const open = async (hash = "", opts = {}) => {
  const ctx = await browser.newContext({ serviceWorkers: "block", ...opts });
  await ctx.route("**/*", r => new URL(r.request().url()).hostname === "127.0.0.1" ? r.continue() : r.abort());
  const page = await ctx.newPage(), errors = [];
  page.setDefaultTimeout(8000);
  page.on("pageerror", e => errors.push(e.message));
  await page.goto(base + hash);
  await page.waitForSelector("#app h1");
  return { ctx, page, errors };
};
const store = (page, key) => page.evaluate(k => JSON.parse(localStorage.getItem(k) || "null"), key);
const h1 = page => page.locator("#app h1").innerText();
// Answers the one multiple-choice question of a shared link, right or wrong.
const answer = async (page, q, ok) => { await page.evaluate(id => { location.hash = "share=" + id; }, q[0]);
  await page.waitForFunction(t => document.querySelector(".qcard .opt:not(:disabled)") && location.hash.endsWith(t), q[0]);
  await page.click(`.opt[data-k="${ok ? q[4] : (q[4] + 1) % q[3].length}"]`); };

test("a link to the page you're on works after that page has turned into a quiz", async () => {
  const { ctx, page, errors } = await open("#about");
  await page.click("a.brand");
  await page.click('[data-act="sprint"]');
  await page.waitForSelector(".qcard");
  await page.evaluate(() => { document.documentElement.classList.remove("quizzing"); });
  await page.click("a.brand");
  await page.waitForSelector(".hero h1");

  // A question's own subtopic link must not restart the subtopic quiz it is part of.
  await page.evaluate(h => { location.hash = h; }, SLUG);
  await page.waitForSelector(".qcard");
  const first = await page.locator(".qprompt").innerText();
  await page.evaluate(h => { const a = Object.assign(document.createElement("a"), { href: "#" + h, id: "self" }); document.querySelector(".qcard").append(a); a.click(); }, SLUG);
  assert.equal(await page.locator("#self").count(), 1, "the quiz on screen was not redrawn");
  assert.equal(await page.locator(".qprompt").innerText(), first);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("Leave quiz works in a practice set opened from a ?subject= link", async () => {
  const { ctx, page } = await open(`?subject=${SID}&subtopic=mathematical-induction&n=3`);
  await page.click("#qleave");
  await page.waitForSelector('[name="sp-len"]'); // the subtopic page offers sprint lengths; the practice set does not
  await ctx.close();
});

test("exam mode without a time limit still asks before finishing with blanks", async () => {
  const { ctx, page } = await open("#exam-mode");
  await page.selectOption("#xmsubj", SID);
  await page.selectOption("#xmmins", "0");
  await page.click('#xmform button[type="submit"]');
  await page.click("#xfin");
  await page.waitForSelector("#xmconf");
  assert.match(await page.locator("#xmconf").innerText(), /unanswered/);
  await ctx.close();
});

test("two open tabs keep each other's scores and error log entries", async () => {
  const { ctx, page: a } = await open("#about");
  const b = await ctx.newPage(); await b.goto(base + "#about"); await b.waitForSelector("#app h1");
  await answer(a, MCQ[0], false); await answer(b, MCQ[1], false); await answer(a, MCQ[2], false);
  assert.deepEqual(Object.keys((await store(a, "helix-errors-v1")).items).sort(), [MCQ[0][0], MCQ[1][0], MCQ[2][0]].sort());

  // Best scores: each tab finishes one exam-style question's page.
  const ids = DATA.X.slice(0, 2).map(x => x.id);
  for (const [p, id] of [[a, ids[0]], [b, ids[1]]]) {
    await p.evaluate(h => { location.hash = "x-" + h; }, id);
    await p.waitForSelector(".multi [data-open]");
    while (await p.locator(".multi [data-open]").count()) await p.locator(".multi [data-open]").first().click();
    for (const f of await p.locator("fieldset.marks").all()) await f.locator("input").last().check();
    await p.click("#finish"); await p.waitForSelector(".xres");
  }
  assert.deepEqual(Object.keys(await store(a, "helix-progress-v2")).sort(), ids.map(i => "x:" + i).sort());

  // A removal in one tab is not undone by an answer in the other.
  await a.evaluate(() => { location.hash = "errors"; });
  await a.locator(`li[data-k="${MCQ[1][0]}"] [data-remove]`).click();
  await answer(b, MCQ[3], false);
  const keys = Object.keys((await store(a, "helix-errors-v1")).items);
  assert.ok(!keys.includes(MCQ[1][0]) && keys.includes(MCQ[3][0]), keys.join());
  await ctx.close();
});

test("the error log opens when a logged part no longer exists, and a subject's link clears an old subtopic filter", async () => {
  const { ctx, page, errors } = await open("#about");
  const multi = DATA.X[0].id, entry = { got: 0, of: 1, times: 1, first: "2026-12-01", last: "2026-12-01", reason: "", note: "", done: false };
  const other = JSON.parse(readFileSync(join(ROOT, "data/methods.json"), "utf8")).Q["methods-1-1"].find(Array.isArray)[0];
  await page.evaluate(x => localStorage.setItem("helix-errors-v1", JSON.stringify({ auto: true, items: x })), {
    [multi + "#z"]: { ...entry, id: multi, part: 99, slug: SLUG }, [MCQ[0][0]]: { ...entry, id: MCQ[0][0], part: null, slug: SLUG }, [other]: { ...entry, id: other, part: null, slug: "methods-1-1" } });
  await page.goto(base + "#errors"); await page.reload();
  await page.waitForSelector(".ellist");
  assert.equal(await page.locator(".ellist > li").count(), 3);
  await page.selectOption("#elsubj", "methods"); await page.selectOption("#elslug", "methods-1-1");
  await page.evaluate(s => { location.hash = "s-" + s; }, SID);
  await page.click("#toLog");
  await page.waitForSelector(".ellist");
  assert.equal(await page.locator("#elsubj").inputValue(), SID);

  // Removing the last entry of the chosen subject leaves the filter showing, so it can be changed.
  while (await page.locator(".ellist [data-remove]").count()) await page.locator(".ellist [data-remove]").first().click();
  assert.equal(await page.locator("#elsubj").inputValue(), SID);
  await page.selectOption("#elsubj", "");
  assert.equal(await page.locator(".ellist > li").count(), 1);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("odd addresses: a stray % shows a page, and a search keeps + and &", async () => {
  const { ctx, page, errors } = await open("#about");
  await page.evaluate(() => { location.hash = "%"; });
  await page.waitForFunction(() => /not found/.test(document.querySelector("#app h1").textContent));
  for (const q of ["x+1", "a & b", "50%"]) {
    await page.evaluate(s => { location.hash = "search?" + new URLSearchParams({ q: s }); }, q);
    await page.waitForFunction(s => document.querySelector("#qsq")?.value === s, q);
    await page.evaluate(() => { location.hash = "about"; });
    await page.waitForFunction(() => !document.querySelector("#qsq"));
  }
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("a printed worksheet includes a question's tables and diagrams", async () => {
  const all = JSON.parse(readFileSync(join(ROOT, "data/methods.json"), "utf8"));
  const q = Object.values(all.Q).flat().find(x => !Array.isArray(x) && x.pieces.some(p => p.diagram));
  const { ctx, page } = await open("#print=" + q.id);
  assert.ok(await page.locator(".ws .dia svg").first().isVisible());
  await ctx.close();
});

test("Build a quiz keeps keyboard focus on the difficulty boxes", async () => {
  const { ctx, page } = await open("#custom");
  await page.locator('[data-band="0"]').focus();
  await page.keyboard.press("Space");
  assert.equal(await page.evaluate(() => document.activeElement.dataset.band), "0");
  await ctx.close();
});

test("the service worker keeps the newest page for offline use, and only the site's own page", async () => {
  const ctx = await browser.newContext(), page = await ctx.newPage();
  await ctx.route(url => !url.href.startsWith(base), r => r.abort());
  await page.goto(base); await page.waitForFunction(() => navigator.serviceWorker.controller);
  stamp = "<!-- newer page -->";
  const cached = () => page.evaluate(async () => (await (await caches.match("index.html")).text()));
  try {
    await page.reload(); await page.waitForSelector("#app h1");
    await page.waitForFunction(async () => (await (await caches.match("index.html")).text()).includes("newer page"));
    await page.goto(base + "README.md"); await page.goto(base + "#about"); await page.waitForSelector("#app h1");
    assert.match(await cached(), /newer page/);
    await page.goto(base + "README.md"); await page.waitForTimeout(300);
    assert.match(await cached(), /newer page/, "opening another file must not replace the page");
  } finally { stamp = ""; }
  await ctx.close();
});
