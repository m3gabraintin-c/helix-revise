// Browser smoke tests: load the real site in Chromium and check that the core flows still work end to end.
// The unit tests in tests/*.test.mjs cover the pure blocks in js/; these catch what they can't: a page that
// throws while rendering, a quiz that marks against the wrong option, progress that is never saved, a broken route.
//
// Run (needs Playwright and its Chromium; CI installs both):
//   npm install --no-save playwright && npx playwright install chromium
//   node --test tests/e2e/*.test.mjs
//
// Every request to another host (fonts, KaTeX) is blocked, so the tests are deterministic and work offline.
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

const json = p => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
const CAT = json("data/index.json");
// Question bank, read straight from the files the site fetches (see the Data layout section of README.md).
const subjects = CAT.S.map(s => ({ id: s[0], name: s[1] }));
const bank = new Map(); // id -> { q, slug, sid }
for (const s of subjects) {
  const d = json(`data/${s.id}.json`);
  for (const [slug, qs] of Object.entries(d.Q)) for (const q of qs) bank.set(Array.isArray(q) ? q[0] : q.id, { q, slug, sid: s.id });
}
const source = f => readFileSync(join(ROOT, "js", f), "utf8");
const share = (() => { // the share codec, loaded from js/share.js as tests/share.test.mjs does
  const s = source("share.js"), a = s.indexOf("/* <share-codec> */"), b = s.indexOf("/* </share-codec> */");
  return new Function(s.slice(a, b) + "\nreturn shareEncode;")();
})();
// English texts no longer studied are hidden from the site: HIDDEN_PREFIXES (whole subtopics) and HIDDEN_Q (single questions).
const [HIDDEN_PREFIXES, HIDDEN_Q] = ["HIDDEN_PREFIXES", "HIDDEN_Q"].map(n => {
  const m = source("data.js").match(new RegExp(`const ${n} = ([\\[{][\\s\\S]*?[\\]}]);`));
  assert.ok(m, `${n} not found in js/data.js`);
  return new Function("return " + m[1])();
});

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

// A fresh page (empty localStorage) that records uncaught errors. Service workers are blocked so each test starts clean,
// and Math.random is seeded so quiz order is the same on every run (set SMOKE_SEED to try another order).
const SEED = Number(process.env.SMOKE_SEED) || 1;
async function open(hash = "") {
  const ctx = await browser.newContext({ serviceWorkers: "block" });
  await ctx.addInitScript(seed => { let a = seed >>> 0; Math.random = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }, SEED);
  const page = await ctx.newPage(), errors = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.route("**/*", r => new URL(r.request().url()).hostname === "127.0.0.1" ? r.continue() : r.abort());
  await page.goto(base + hash);
  await page.waitForSelector("#app h1");
  return { page, errors, close: () => ctx.close() };
}
const store = (page, key) => page.evaluate(k => JSON.parse(localStorage.getItem(k) || "null"), key);
const go = async (page, hash) => { await page.evaluate(h => { location.hash = h; }, hash); await page.waitForFunction(h => location.hash === "#" + h && document.querySelector("#app h1") && !/Loading/.test(document.querySelector("#app").textContent.slice(0, 200)), hash); };

test("home page loads the catalogue and shows the right question count", async () => {
  const { page, errors, close } = await open();
  // What the home page counts: questions in every topic that is not wholly hidden, less hidden questions, plus exam-style questions.
  const hidden = slug => HIDDEN_PREFIXES.some(p => slug.startsWith(p));
  const total = CAT.S.flatMap(s => s[4]).filter(t => !t[2].every(([sl]) => hidden(sl))).flatMap(t => t[2])
    .reduce((a, [sl]) => a + CAT.N[sl][0] - (HIDDEN_Q[sl] || []).length, 0) + Object.values(CAT.X).flat().length;
  const text = await page.locator("#app").innerText();
  assert.ok(text.includes(total.toLocaleString("en-AU") + " questions"),
    `home page should say "${total.toLocaleString("en-AU")} questions" (N and X in data/index.json, less hidden questions); the catalogue or the home view is broken`);
  assert.deepEqual(errors, [], "uncaught errors on the home page");
  await close();
});

test("a shared quiz marks multiple choice against the data and saves the history", async () => {
  // Four multiple-choice questions from one subtopic: answer two right and two wrong.
  const slug = "methods-1-1";
  const ids = [...bank].filter(([, v]) => v.slug === slug && Array.isArray(v.q) && v.q[1] === 0).slice(0, 4).map(([id]) => id);
  assert.equal(ids.length, 4, `need 4 multiple-choice questions in ${slug}`);
  const { page, errors, close } = await open("#" + share(ids, "Smoke test"));
  await page.waitForSelector(".qcard .opts");
  const want = {};
  for (let n = 0; n < 4; n++) {
    const id = (await page.locator('.qcard input[name^="conf-"]').first().getAttribute("name")).slice(5);
    assert.ok(ids.includes(id), `question ${n + 1} (${id}) is not one of the shared ids`);
    const q = bank.get(id).q, right = n % 2 === 0;
    const choice = right ? q[4] : (q[4] + 1) % q[3].length;
    await page.locator(`.qcard .opts .opt[data-k="${choice}"]`).click();
    const verdict = await page.locator("#quiz").innerText();
    assert.equal(/Not quite/.test(verdict), !right, `${id}: chose option ${choice}, answer index is ${q[4]}, but the page said ${right ? "wrong" : "right"}`);
    want[id] = right ? 1 : 0;
    await page.keyboard.press("Enter");
  }
  await page.waitForSelector(".result");
  assert.match(await page.locator(".result").innerText(), /\b2\b[^\n]*\b4\b/, "results card should show 2 out of 4 marks");

  const act = await page.waitForFunction(() => { const o = JSON.parse(localStorage.getItem("helix-activity-v1") || "null"); return o && o.a.length >= 4 && o; }, null, { timeout: 5000 }).then(h => h.jsonValue());
  // helix-activity-v1 rows: [time, question id, part, slug, got, of, ...]
  for (const id of ids) {
    const row = act.a.find(r => r[1] === id);
    assert.ok(row, `no activity row for ${id}`);
    assert.equal(row[3], slug, `${id} logged under the wrong subtopic`);
    assert.equal(row[4], want[id], `${id} logged as ${row[4]} marks, expected ${want[id]}`);
  }
  const wrong = ids.filter(id => !want[id]).sort();
  const errs = await store(page, "helix-errors-v1");
  assert.deepEqual(Object.keys(errs?.items || {}).sort(), wrong, "the error log should hold exactly the wrong answers");
  await page.waitForFunction(() => (JSON.parse(localStorage.getItem("helix-mistakes-v1") || "null")?.m.length || 0) >= 2, null, { timeout: 5000 });
  const mis = await store(page, "helix-mistakes-v1");
  assert.deepEqual([...new Set(mis.m.map(r => r.id))].sort(), wrong, "mistake analysis should record exactly the wrong answers");
  assert.deepEqual(errors, [], "uncaught errors during the quiz");

  // With that history, the record pages must still render.
  for (const h of ["dashboard", "errors", "mistakes", "mastery"]) await go(page, h);
  assert.deepEqual(errors, [], "uncaught errors on the dashboard, error log, mistake analysis or mastery page");
  await close();
});

test("content outside the current course is labelled, and other content isn't", async () => {
  const label = /Not in the current course/i, { page, errors, close } = await open("#specialist-6-2");
  await page.waitForSelector(".qcard");
  assert.match(await page.locator("#app h1 + p").innerText(), label, "quiz page header");
  assert.match(await page.locator(".qchips").innerText(), label, "question chips should show the label");
  assert.doesNotMatch(await page.locator(".qchips").innerText(), /relevance/i, "the label replaces exam relevance");
  await go(page, "s-specialist");
  await page.click("#toggleAll");
  const labelled = await page.locator(".subs li", { hasText: label }).locator("a").evaluateAll(l => l.map(a => a.getAttribute("href")));
  assert.deepEqual(labelled, ["#specialist-6-2", "#specialist-6-3", "#specialist-6-4"]);
  await go(page, "specialist-6-1");
  await page.waitForSelector(".qchips");
  assert.doesNotMatch(await page.locator("#app").innerText(), label);
  assert.deepEqual(errors, []);
  await close();
});

test("exam readiness leaves out content outside the current course", async () => {
  // Twelve right answers in a labelled subtopic rate it, but add nothing to readiness; the same in a normal one do.
  for (const [slug, counts] of [["specialist-6-2", false], ["specialist-6-1", true]]) {
    const { page, close } = await open();
    await page.evaluate(sl => { const t = Math.floor(Date.now() / 1000);
      localStorage.setItem("helix-activity-v1", JSON.stringify({ since: t, legacy: false, trimmed: false, s: [], a: Array.from({ length: 12 }, (_, k) => [t - 60 * k, `${sl}-${k + 1}`, -1, sl, 1, 1, 30, 0]) })); }, slug);
    await page.reload();
    await page.waitForSelector("#app h1");
    const r = await page.evaluate(async sl => { const m = (await import("/js/mastery.js")).masteryNow(); return { rated: m.subs[sl]?.sufficient, covered: m.readiness("specialist").coveredWeight }; }, slug);
    assert.equal(r.rated, true, `${slug} should have a mastery rating`);
    assert.equal(r.covered > 0, counts, `${slug} in exam readiness`);
    await close();
  }
});

test("a subtopic sprint draws only from that subtopic and raises its progress", async () => {
  const slug = "methods-1-1";
  const { page, errors, close } = await open("#" + slug);
  await page.waitForSelector(".qcard");
  await page.check('input[name="sp-len"][value="5"]');
  const points = json("content/points/methods.json"); // written questions marked point by point
  let marks = 0;
  for (let n = 0; n < 5; n++) {
    await page.waitForSelector(".qcard");
    const conf = page.locator('.qcard input[name^="conf-"]'); // methods-1-1 has no multi-part questions (26 questions, 26 marks)
    assert.ok(await conf.count(), "expected a multiple-choice or written question");
    const id = (await conf.first().getAttribute("name")).slice(5);
    assert.equal(bank.get(id)?.slug, slug, `sprint on ${slug} showed ${id}, from ${bank.get(id)?.slug}`);
    const q = bank.get(id).q;
    if (q[1] === 0) await page.locator(`.qcard .opts .opt[data-k="${q[4]}"]`).click();
    else { await page.keyboard.press("r"); if (points[id]) await page.waitForSelector("#savept"); await page.keyboard.press("g"); } // written: show the model answer (R), mark it right (G)
    marks += points[id] ? points[id].length : 1;
    await page.keyboard.press("Enter");
  }
  await page.waitForSelector(".result");
  assert.match(await page.locator(".result").innerText(), new RegExp(`\\b${marks}\\b[^\\n]*\\b${marks}\\b`), "results card should show full marks");
  // Answered all 5 right, so the subtopic bar rises to 5 of its 26 marks (raiseCover in js/activity.js).
  const prog = await store(page, "helix-progress-v2");
  assert.deepEqual({ best: prog?.[slug]?.best, total: prog?.[slug]?.total }, { best: 5, total: CAT.N[slug][1] },
    `helix-progress-v2 for ${slug} after a 5/5 sprint`);
  assert.deepEqual(errors, [], "uncaught errors during the sprint");
  await close();
});

test("every page and every subtopic quiz renders without errors", async () => {
  const { page, errors, close } = await open();
  const pages = ["topics", "exam", "custom", "errors", "dashboard", "settings", "mistakes", "mastery", "privacy", "about", "cards-chem"];
  for (const s of subjects) pages.push("s-" + s.id);
  for (const [sid, stubs] of Object.entries(CAT.X)) if (stubs.length) pages.push("test-" + sid, "x-" + stubs[0][0]);
  for (const sl of Object.keys(CAT.N)) pages.push(sl);
  const bad = [];
  for (const h of pages) {
    const before = errors.length;
    await go(page, h);
    const h1 = await page.locator("#app h1").innerText();
    if (/not found|does not work/i.test(h1)) bad.push(`#${h}: "${h1}"`);
    if (errors.length > before) bad.push(`#${h}: ${errors.slice(before).join("; ")}`);
  }
  assert.deepEqual(bad, [], `${bad.length} of ${pages.length} pages failed`);
  await close();
});
