// End-to-end student journey, driven through the UI the way a student would click it (tests/e2e/smoke.test.mjs mostly jumps
// straight to a hash). Open the site, pick Specialist Mathematics 1&2, answer five questions (three right, two wrong), see the
// subtopic score and mastery level change, reload and see them kept, then redo the two misses from the error log.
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

const SID = "vce-spec12", SLUG = "vce-spec12-mathematical-induction"; // single questions only, each one mark of the subtopic's progress
const DATA = JSON.parse(readFileSync(join(ROOT, `data/${SID}.json`), "utf8"));
const BANK = new Map(DATA.Q[SLUG].map(q => [q[0], q]));
const POINTS = JSON.parse(readFileSync(join(ROOT, `content/points/${SID}.json`), "utf8")); // written questions marked point by point
const worth = id => POINTS[id] ? POINTS[id].length : 1;
const [COUNT, MARKS] = JSON.parse(readFileSync(join(ROOT, "data/index.json"), "utf8")).N[SLUG];

const TYPES = { ".html": "text/html", ".json": "application/json", ".js": "text/javascript", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml" };
let server, base, browser;
before(async () => {
  assert.ok(BANK.size && [...BANK.values()].every(q => Array.isArray(q)), `${SLUG} should hold only single questions`);
  assert.equal(MARKS, COUNT, `${SLUG} should be one mark per question`);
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

// The subtopic's row on the subject page: its score badge and mastery level pill.
const row = async page => {
  const a = page.locator(`#app a[href="#${SLUG}"]`);
  await a.waitFor();
  return { score: (await a.locator(".score").innerText()).trim(), level: (await a.locator(".lv").innerText()).trim() };
};
const store = (page, key) => page.evaluate(k => JSON.parse(localStorage.getItem(k) || "null"), key);

test("pick a subject, answer five, keep progress across a reload, redo the misses", async () => {
  const ctx = await browser.newContext({ serviceWorkers: "block" });
  await ctx.addInitScript(() => { let a = 7; Math.random = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; });
  await ctx.route("**/*", r => new URL(r.request().url()).hostname === "127.0.0.1" ? r.continue() : r.abort());
  const page = await ctx.newPage(), errors = [];
  page.on("pageerror", e => errors.push(e.message));

  // Home → Subjects → Specialist Mathematics Units 1 & 2 → the subtopic.
  await page.goto(base);
  await page.waitForSelector("#app h1");
  await page.click('nav.top a[href="#topics"]');
  await page.click(`#app a[href="#s-${SID}"]`);
  assert.deepEqual(await row(page), { score: "—", level: "Not started" }, "a new student has no score or level");
  await page.click(`#app a[href="#${SLUG}"]`);

  // Five questions: the first three right, the last two wrong.
  await page.waitForSelector(".qcard");
  await page.check('input[name="sp-len"][value="5"]');
  const right = [], wrong = [];
  for (let n = 0; n < 5; n++) {
    await page.waitForSelector(".qcard");
    const id = (await page.locator('.qcard input[name^="conf-"]').first().getAttribute("name")).slice(5);
    const q = BANK.get(id);
    assert.ok(q, `the sprint showed ${id}, which is not in ${SLUG}`);
    const ok = n < 3;
    (ok ? right : wrong).push(id);
    if (q[1] === 0) await page.locator(`.qcard .opts .opt[data-k="${ok ? q[4] : (q[4] + 1) % q[3].length}"]`).click();
    else { await page.keyboard.press("r"); if (POINTS[id]) await page.waitForSelector("#savept"); await page.keyboard.press(ok ? "g" : "m"); } // written: reveal, then every point (or Got it), or none (Missed it)
    await page.keyboard.press("Enter");
  }
  await page.waitForSelector(".result");
  const sum = l => l.reduce((a, id) => a + worth(id), 0);
  assert.match(await page.locator(".result").innerText(), new RegExp(`\\b${sum(right)}\\b[^\\n]*\\b${sum(right) + sum(wrong)}\\b`), "results card should show the marks of the three right out of all five");

  // Progress: best 3 (one for each question) of the subtopic's marks, shown as a percentage and a mastery level on the subject page.
  const pct = `${Math.round(3 / MARKS * 100)}%`;
  assert.equal((await store(page, "helix-progress-v2"))?.[SLUG]?.best, 3);
  await page.evaluate(sid => { location.hash = "s-" + sid; }, SID);
  const after1 = await row(page);
  assert.equal(after1.score, pct, "subtopic score badge");
  assert.notEqual(after1.level, "Not started", "mastery level should move once the subtopic is practised");

  // Everything is kept on the device: a reload shows the same score and level.
  await page.reload();
  assert.deepEqual(await row(page), after1, "score and level after a reload");

  // The two misses are in the error log (auto-logging is on by default); Practise starts a set of exactly those.
  const elog = await store(page, "helix-errors-v1");
  assert.deepEqual(Object.keys(elog?.items || {}).sort(), [...wrong].sort(), "error log holds the missed questions only");
  await page.evaluate(() => { location.hash = "errors"; });
  await page.click("#elpractise");
  const seen = [];
  for (let n = 0; n < wrong.length; n++) {
    await page.waitForSelector(".qcard");
    const id = (await page.locator('.qcard input[name^="conf-"]').first().getAttribute("name")).slice(5);
    seen.push(id);
    const q = BANK.get(id);
    if (q[1] === 0) await page.locator(`.qcard .opts .opt[data-k="${q[4]}"]`).click();
    else { await page.keyboard.press("r"); if (POINTS[id]) await page.waitForSelector("#savept"); await page.keyboard.press("g"); }
    await page.keyboard.press("Enter");
  }
  assert.deepEqual(seen.sort(), [...wrong].sort(), "the error-log set is the two missed questions");
  await page.waitForSelector(".result");
  assert.match(await page.locator(".result").innerText(), new RegExp(`\\b${sum(wrong)}\\b[^\\n]*\\b${sum(wrong)}\\b`), "redo results should show full marks");

  assert.deepEqual(errors, [], "uncaught errors");
  await ctx.close();
});

test("the backup reminder: shows on the home page only, downloads a file, and stays away once dismissed", async () => {
  const ctx = await browser.newContext({ serviceWorkers: "block", acceptDownloads: true });
  await ctx.route("**/*", r => new URL(r.request().url()).hostname === "127.0.0.1" ? r.continue() : r.abort());
  const page = await ctx.newPage(), errors = [];
  page.on("pageerror", e => errors.push(e.message));
  const home = async () => { await page.goto(base + "#about"); await page.goto(base + "#"); await page.reload(); await page.waitForSelector('[data-act="today"]'); };
  await page.goto(base);
  await page.evaluate(([ids, slug]) => {
    const t = Math.floor(Date.now() / 1000);
    localStorage.setItem("helix-activity-v1", JSON.stringify({ since: t - 9000, legacy: false, trimmed: false, s: [], a: Array.from({ length: 120 }, (_, k) => [t - 9000 + k * 60, ids[k % ids.length], -1, slug, 1, 1, 30, "s1"]) }));
  }, [[...BANK.keys()], SLUG]);
  await home();
  assert.match(await page.locator(".bnote").innerText(), /answered 120 questions[\s\S]*haven't made a backup yet/);

  await page.click('[data-act="today"]');
  await page.waitForSelector(".qcard");
  assert.equal(await page.locator(".bnote").count(), 0, "never during a quiz");

  await home();
  await page.click("#bnHide");
  assert.equal(await page.locator(".bnote").count(), 0);
  await home();
  assert.equal(await page.locator(".bnote").count(), 0, "a dismissal lasts across visits");

  await page.evaluate(() => localStorage.removeItem("helix-backup-v1"));
  await home();
  const [file] = await Promise.all([page.waitForEvent("download"), page.click("#bnDown")]);
  const saved = JSON.parse(readFileSync(await file.path(), "utf8"));
  assert.equal(JSON.parse(saved.data["helix-activity-v1"]).a.length, 120, "the file holds the history");
  assert.ok(JSON.parse(saved.data["helix-backup-v1"]).last, "and its own date");
  await page.waitForFunction(() => /Backup downloaded/.test(document.getElementById("bnMsg").textContent));
  await home();
  assert.equal(await page.locator(".bnote").count(), 0, "no reminder after a backup");
  await page.goto(base + "#settings");
  assert.match(await page.locator("#bkLast").innerText(), /Last backup on this device: \d/);
  assert.deepEqual(errors, [], "uncaught errors");
  await ctx.close();
});
