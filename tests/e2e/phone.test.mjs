// Phone-size browser tests: the site in Safari's engine (WebKit) at iPhone size, and in Chromium at 360 px wide.
// On each page a student uses (home, quiz, multi-part question, search, print view, settings and the rest) this fails on:
//   - an uncaught error,
//   - sideways scrolling,
//   - a tap target smaller than 24 × 24 px. Links inside a sentence are exempt, as in WCAG 2.2 (2.5.8). A control inside
//     a <label> is as big as its label, because tapping the label works too.
//
// Run (CI's phone job installs both browsers):
//   npm ci && npm install --no-save playwright@1.63.0 && npx playwright install chromium webkit
//   node --test tests/e2e/phone.test.mjs
// Without WebKit on this computer its test is skipped. In CI a missing browser is a failure.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { readFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const playwright = createRequire(import.meta.url)("playwright"); // require() so a global install found via NODE_PATH works too
const CAT = JSON.parse(readFileSync(join(ROOT, "data/index.json"), "utf8"));
const METHODS = JSON.parse(readFileSync(join(ROOT, "data/methods.json"), "utf8"));
const SLUG = "methods-1-1", MULTI = METHODS.X[0].id, IDS = METHODS.Q[SLUG].filter(Array.isArray).slice(0, 12).map(q => q[0]);

const TYPES = { ".html": "text/html", ".json": "application/json", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml" };
let server, base;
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
});
after(() => server?.close());

// Everything wrong with the page as it is now, one line each.
const problems = () => {
  const out = [], vw = document.documentElement.clientWidth, name = el => {
    const text = (el.getAttribute("aria-label") || el.innerText || el.value || "").trim().replace(/\s+/g, " ").slice(0, 40);
    return `<${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""}${typeof el.className === "string" && el.className ? "." + el.className.trim().split(/\s+/).join(".") : ""}> "${text}"`;
  };
  const wide = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
  if (wide > Math.min(vw, screen.width) + 1) {
    const inScroller = el => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) if (/auto|scroll|hidden|clip/.test(getComputedStyle(p).overflowX)) return true; return false; };
    const who = [...document.body.querySelectorAll("*")].filter(el => el.getBoundingClientRect().right > screen.width + 1 && !inScroller(el));
    out.push(`scrolls sideways: ${wide} px wide on a ${screen.width} px screen, because of ${who.slice(-1).map(name).join("") || "an unknown element"}`);
  }
  const seen = new Set();
  for (const el of document.querySelectorAll('a[href], button, input, select, textarea, summary, [role="button"], [role="radio"], [role="option"]')) {
    if (el.disabled || el.type === "hidden" || !el.checkVisibility({ checkVisibilityCSS: true, checkOpacity: false })) continue;
    const box = el.closest("label") || (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`)) || el;
    let r = box.getBoundingClientRect();
    if (box !== el) { const e = el.getBoundingClientRect(); if (e.width >= 24 && e.height >= 24) r = e; }
    if (!r.width || !r.height || (r.width <= 1 && r.height <= 1) || r.bottom < 0 && el.classList.contains("skip")) continue; // hidden until focused
    if (r.width >= 23.5 && r.height >= 23.5) continue;
    // A link that is part of a sentence: its own block holds other words too.
    if (el.tagName === "A" || el.classList.contains("link")) {
      let block = el.parentElement; while (block && /^inline$/.test(getComputedStyle(block).display)) block = block.parentElement;
      if (getComputedStyle(el).display.startsWith("inline") && block && getComputedStyle(block).display !== "flex" && [...block.childNodes].some(n => n !== el && !n.contains?.(el) && (n.nodeType === 3 || n.nodeType === 1 && getComputedStyle(n).display === "inline" && !n.matches("a,button")) && /[\p{L}\p{N}]{2}/u.test(n.textContent))) continue;
    }
    const line = `tap target ${Math.round(r.width)} × ${Math.round(r.height)} px: ${name(el)}`;
    if (!seen.has(line)) { seen.add(line); out.push(line); }
  }
  return out;
};

const PHONES = [
  ["WebKit at iPhone size", "webkit", { ...playwright.devices["iPhone 13"], defaultBrowserType: undefined }],
  ["Chromium at 360 px", "chromium", { viewport: { width: 360, height: 740 }, screen: { width: 360, height: 740 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }],
];
for (const [label, engine, device] of PHONES) {
  const missing = !process.env.CI && !existsSync(playwright[engine].executablePath()) && engine === "webkit" ? "WebKit isn't installed here; CI runs this" : false;
  test(label, { skip: missing }, async () => {
    const browser = await playwright[engine].launch();
    const ctx = await browser.newContext({ ...device, serviceWorkers: "block" });
    // Only this site loads. KaTeX comes from node_modules (npm ci), so maths has its real width.
    await ctx.route("**/*", async r => {
      const u = new URL(r.request().url()), k = /^\/npm\/katex@[\d.]+\/dist\/(.+)$/.exec(u.pathname);
      if (u.hostname === "127.0.0.1") return r.continue();
      if (u.hostname === "cdn.jsdelivr.net" && k) {
        const body = await readFile(join(ROOT, "node_modules/katex/dist", normalize(k[1]))).catch(() => null);
        if (body) return r.fulfill({ body, contentType: TYPES[extname(k[1])] || "application/octet-stream", headers: { "access-control-allow-origin": "*" } });
      }
      return r.abort();
    });
    // The same questions every run. SEED=n tries another set.
    await ctx.addInitScript(seed => { let a = seed; Math.random = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }, +(process.env.SEED || 7));
    const page = await ctx.newPage(), found = new Map(); // problem -> the first page it was on
    const bad = { push: line => { const [where, ...rest] = line.split(": "), what = rest.join(": "); if (!found.has(what)) found.set(what, where); } };
    page.setDefaultTimeout(15000);
    let at = "home";
    page.on("pageerror", e => bad.push(`${at}: uncaught ${e.message}`));
    const check = async where => { at = where; await page.waitForTimeout(120); for (const p of await page.evaluate(problems)) bad.push(`${where}: ${p}`); };
    const go = async (hash, where, ready = "#app h1") => {
      at = where; await page.evaluate(h => { document.getElementById("app").innerHTML = ""; location.hash === "#" + h ? dispatchEvent(new Event("hashchange")) : location.hash = h; }, hash);
      await page.waitForSelector(ready); await check(where);
      if (/Page not found|Could not load/.test(await page.locator("#app h1").first().innerText())) bad.push(`${where}: the page is missing`);
    };
    try {
      await page.goto(base); await page.waitForSelector("#app h1"); await check("home");

      // A five-question quiz, by tapping.
      await go(SLUG, "quiz", ".qcard");
      await page.check('input[name="sp-len"][value="5"]');
      for (let n = 0; n < 5; n++) {
        await page.waitForSelector(".qcard"); await check(`quiz question ${n + 1}`);
        const options = page.locator(".qcard .opts .opt");
        if (await options.count()) await options.first().tap();
        else {
          if (await page.locator("#selfmark").count()) await page.locator("#selfmark").tap();
          await page.locator("#reveal").tap(); await check(`quiz model answer ${n + 1}`); await page.locator("#miss").tap();
        }
        await check(`quiz answer ${n + 1}`);
        await page.locator("#next").tap();
      }
      await page.waitForSelector(".result"); await check("quiz results");

      // A multi-part question: write an answer, show the worked solution.
      await go("x-" + MULTI, "multi-part question", "#app textarea");
      await page.locator("#app textarea").first().fill("x = 2");
      for (const d of await page.locator("#app details:not([open]) > summary").all()) if (await d.isVisible()) await d.tap();
      await check("multi-part question, opened");

      await go("search?q=probability", "search"); 
      await go(`print=${IDS.join(".")}`, "print view"); await go("settings", "settings");
      await page.locator("#tabmorebtn").tap(); await check("More menu"); await page.keyboard.press("Escape");
      for (const h of ["topics", "custom", "exam", "exam-mode", "dashboard", "errors", "mistakes", "mastery", "stats-methods", "cards-chem", "about", "privacy", "test-methods", `share=${IDS.slice(0, 5).join(".")}`]) await go(h, "#" + h);
      for (const [sid] of CAT.S) await go("s-" + sid, "#s-" + sid);
    } catch (e) { bad.push(`${at}: ${e.message.split("\n").slice(0, 3).join(" ")}`); }
    await browser.close();
    assert.ok(!found.size, `${label}:\n${[...found].map(([what, where]) => `  ${where}: ${what}`).join("\n")}`);
  });
}
