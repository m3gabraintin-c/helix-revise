// Marking a written answer point by point: ticks, the saved mark, the points missed in the error log and mistake analysis, and the
// fallback to Got it / Missed it when a subject's points can't be loaded.
// Run: see tests/e2e/flows.test.mjs.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const { chromium } = createRequire(import.meta.url)("playwright");
const ID = "chem34a2-lc-8", POINTS = JSON.parse(readFileSync(join(ROOT, "content/points/chem.json"), "utf8"))[ID]; // 3 marks

const TYPES = { ".html": "text/html", ".json": "application/json", ".js": "text/javascript" };
let server, base, browser;
before(async () => {
  server = createServer(async (req, res) => {
    const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
    const file = path.endsWith("/") ? path + "index.html" : path;
    try { const body = await readFile(join(ROOT, file)); res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" }); res.end(body); }
    catch { res.writeHead(404); res.end(); }
  });
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); server?.close(); });

async function open(block) {
  const ctx = await browser.newContext({ serviceWorkers: "block" }), errors = [];
  await ctx.route("**/*", r => { const u = new URL(r.request().url()); return u.hostname === "127.0.0.1" && !(block && u.pathname.includes(block)) ? r.continue() : r.abort(); });
  const page = await ctx.newPage();
  page.on("pageerror", e => errors.push(e.message));
  await page.goto(base + "#share=" + ID);
  await page.waitForSelector("#reveal, [data-share-start], .qcard");
  return { ctx, page, errors };
}
// The history is written a moment after each answer.
const rows = async page => { await page.waitForFunction(() => localStorage.getItem("helix-activity-v1")); return page.evaluate(() => JSON.parse(localStorage.getItem("helix-activity-v1")).a); };

test("two of three points: 2 marks of 3, and the missed point is kept", async () => {
  const { ctx, page, errors } = await open();
  await page.fill("textarea.ans", "The concentrations change gradually and K falls.");
  await page.click("#reveal");
  await page.waitForSelector("#savept");
  assert.equal(await page.locator("[data-pt]").count(), POINTS.length);
  assert.equal(await page.textContent("#savept"), "Save mark: 0 of 3");
  await page.keyboard.press("2"); await page.keyboard.press("3");
  assert.equal(await page.textContent("#savept"), "Save mark: 2 of 3");
  await page.keyboard.press("Enter");
  assert.match(await page.innerText(".verdict"), /2 of 3 marks/);
  assert.deepEqual(await page.locator(".ptr li b").allInnerTexts(), ["Missed", "Made", "Made"]);
  const a = await rows(page);
  assert.deepEqual(a.map(r => [r[1], r[2], r[4], r[5]]), [[ID, -1, 2, 3]], "activity history: 2 of 3");
  for (const key of ["errors", "mistakes"]) {
    await page.evaluate(h => { location.hash = h; }, key);
    await page.waitForFunction(() => [...document.querySelectorAll("#app .ptm li")].length > 0);
    assert.match(await page.locator("#app .ptm").first().innerText(), /No sudden jump/, `${key} shows the missed point`);
    assert.equal(await page.locator("#app .ptm").first().locator("li").count(), 1);
  }
  // A question that lost a mark doesn't raise the subtopic's progress; getting every point does, by one question.
  const best = () => page.evaluate(() => JSON.parse(localStorage.getItem("helix-progress-v2") || "{}"));
  assert.deepEqual(Object.values(await best()), []);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("G makes every point and M none", async () => {
  for (const [key, got] of [["g", 3], ["m", 0]]) {
    const { ctx, page, errors } = await open();
    await page.keyboard.press("r");
    await page.waitForSelector("#savept");
    await page.keyboard.press(key);
    assert.match(await page.innerText(".verdict"), new RegExp(`${got} of 3 marks`));
    assert.deepEqual((await rows(page)).map(r => [r[4], r[5]]), [[got, 3]]);
    assert.deepEqual(errors, []);
    await ctx.close();
  }
});

test("without the points file, a written question is still Got it or Missed it", async () => {
  const { ctx, page, errors } = await open("content/points/");
  await page.click("#reveal");
  await page.click("#got");
  assert.match(await page.innerText(".verdict"), /got it/);
  assert.deepEqual((await rows(page)).map(r => [r[4], r[5]]), [[1, 1]]);
  assert.deepEqual(errors, []);
  await ctx.close();
});
