// Glossary flashcards (#cards-<subjectId>) in Chromium: a round done with the keyboard only, a missed card coming back in the
// same round, answers kept across a reload, and the page working offline. The order rules are in tests/flashcards.test.mjs.
// Run: node --test tests/e2e/flashcards.test.mjs (needs Playwright and its Chromium, like the other browser tests)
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
const SID = "vce-bio34"; // plain-text terms, so a card's text is the same with or without KaTeX
const TERMS = JSON.parse(readFileSync(join(ROOT, `content/glossary/${SID}.json`), "utf8")).terms;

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

test("a round by keyboard: a missed card returns, answers survive a reload, and the page works offline", async () => {
  const ctx = await browser.newContext(); // service workers allowed (the default)
  await ctx.route(url => !url.href.startsWith(base), r => r.abort());
  const page = await ctx.newPage(), errors = [], shown = [];
  page.on("pageerror", e => errors.push(e.message));
  const focused = () => page.evaluate(() => document.activeElement.className || document.activeElement.tagName);
  // Turn the card over with one key and mark it with another, checking that the focus follows.
  const card = async (open, mark) => {
    const term = await page.locator(".fterm").innerText();
    shown.push(term);
    assert.equal(await page.locator(".fdef").count(), 0, `${term}: the definition starts hidden`);
    await page.keyboard.press(open);
    assert.equal(await page.locator(".fdef").innerText(), TERMS.find(t => t.term === term).def);
    assert.equal(await focused(), "fdef", "focus moves to the definition, so a screen reader reads it");
    await page.keyboard.press(mark);
  };

  await page.goto(base + "#s-" + SID);
  await page.click(`#app a[href="#cards-${SID}"]`);
  await page.waitForSelector(".fterm");
  await card("Space", "m");
  assert.equal(await focused(), "fterm", "focus moves to the next term");
  for (const key of ["Enter", "r", "Space"]) await card(key, "g");
  assert.deepEqual(shown, TERMS.slice(0, 4).map(t => t.term), "new terms come in glossary order");
  assert.equal(await page.locator(".fterm").innerText(), TERMS[0].term, "the missed card is back after three others");

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("helix-cards-v1")));
  assert.deepEqual(TERMS.slice(0, 5).map(t => (saved[SID][t.term] || []).map(h => h[1])), [[0], [1], [1], [1], []]);

  // A reload starts a new round from what is stored: the missed card first, and the three known ones resting.
  await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 15000 });
  await page.reload();
  await page.waitForSelector(".fterm");
  assert.equal(await page.locator(".fterm").innerText(), TERMS[0].term);
  assert.match(await page.locator("#fcount").innerText(), new RegExp(`^${TERMS.length} cards: 1 to review, ${TERMS.length - 4} new, 3 resting`));

  await ctx.setOffline(true);
  await page.reload();
  await page.waitForSelector(".fterm");
  for (let n = 0; n < 11; n++) await card("Space", "g");
  assert.match(await page.locator(".result").innerText(), /Round complete[\s\S]*11\/11/i);
  assert.equal(new Set(shown.slice(4)).size, 11, "one missed card and ten new ones, each once");
  assert.deepEqual(errors, [], "uncaught errors");
  await ctx.close();
});
