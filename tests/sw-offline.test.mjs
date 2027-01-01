// Offline behaviour of sw.js: runs the real worker script against a fake Cache Storage and a fetch that can be switched off.
// Run: node --test tests/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const SRC = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
const CACHE = /const CACHE = "([^"]+)"/.exec(SRC)[1];
const ORIGIN = "https://x.github.io", BASE = ORIGIN + "/helix-revise/";

// A worker with its own caches and network. net.online = false makes every fetch reject, like a phone in flight mode.
function makeWorker({ cdnUp = true } = {}) {
  const stores = new Map(), net = { online: true, calls: [] };
  const key = r => new URL(typeof r === "string" ? r : r.url, BASE).href;
  const caches = {
    async open(name) {
      if (!stores.has(name)) stores.set(name, new Map());
      const m = stores.get(name);
      return {
        async put(r, res) { m.set(key(r), res); },
        async add(r) { const res = await fetch(r); if (!res.ok) throw new TypeError("bad status"); m.set(key(r), res); },
        async addAll(rs) { for (const r of rs) await this.add(r); },
      };
    },
    async match(r) { for (const m of stores.values()) { const hit = m.get(key(r)); if (hit) return hit.clone(); } },
    async keys() { return [...stores.keys()]; },
    async delete(n) { return stores.delete(n); },
  };
  async function fetch(r) {
    const url = key(r); net.calls.push(url);
    if (!net.online) throw new TypeError("Failed to fetch");
    if (!url.startsWith(ORIGIN) && !cdnUp) throw new TypeError("CDN unreachable");
    if (url.endsWith("/missing.json")) return new Response("", { status: 404 });
    return new Response(`body of ${url}`, { status: 200 });
  }
  const handlers = {};
  const self = { location: { origin: ORIGIN, href: BASE + "sw.js" }, addEventListener: (t, f) => { handlers[t] = f; }, skipWaiting: async () => {}, clients: { claim: async () => {} } };
  // Relative URLs in the worker resolve against its own location, as in a browser.
  class Req extends Request { constructor(u, o) { super(new URL(u, BASE), o); } }
  new Function("self", "caches", "fetch", "Request", "addEventListener", SRC)(self, caches, fetch, Req, self.addEventListener);
  const life = async type => { let p; handlers[type]({ waitUntil: x => { p = x; } }); await p; };
  // Dispatches a fetch event; returns the Response the worker answered with, or undefined if it left it to the network.
  const request = async (path, mode = "cors") => {
    let res;
    handlers.fetch({ request: new Req(path.startsWith("http") ? path : BASE + path, { mode: mode === "navigate" ? "same-origin" : mode }), respondWith: p => { res = p; } });
    return res && await res;
  };
  return { stores, net, life, request };
}

// Request objects can't be built with mode "navigate", so a navigation is sent as index.html (same strategy, see sw-routing).
const page = w => w.request("index.html");
const flush = () => new Promise(r => setTimeout(r, 0));

test("installs and caches the app shell even when the KaTeX CDN is unreachable", async () => {
  const w = makeWorker({ cdnUp: false });
  await w.life("install");
  await w.life("activate");
  const shell = w.stores.get(CACHE);
  for (const p of ["index.html", "data/index.json", "js/main.js", "js/app.js", "manifest.webmanifest", "icons/icon-192.png"]) assert.ok(shell.has(BASE + p), `${p} precached`);
  assert.ok(![...shell.keys()].some(k => k.includes("jsdelivr")), "failed CDN files are not stored");
});

test("offline, the page and every subject opened while online still load", async () => {
  const w = makeWorker();
  await w.life("install"); await w.life("activate");
  assert.equal(await (await w.request("data/vce-physics12.json")).text(), `body of ${BASE}data/vce-physics12.json`);
  assert.ok(await w.request("content/notes/vce-physics12.json"));
  await flush(); // the stale-while-revalidate copy is stored asynchronously
  w.net.online = false;
  assert.equal(await (await page(w)).text(), `body of ${BASE}index.html`);
  assert.equal(await (await w.request("data/vce-physics12.json")).text(), `body of ${BASE}data/vce-physics12.json`);
  assert.ok(await w.request("content/notes/vce-physics12.json"));
  assert.ok(await w.request("https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/katex.min.js", "cors"), "KaTeX served from cache");
});

test("offline, a subject never opened fails cleanly so the page can show its Try again message", async () => {
  const w = makeWorker();
  await w.life("install"); await w.life("activate");
  w.net.online = false;
  await assert.rejects(() => w.request("data/vce-bio34.json"));
});

test("errors are never cached: a 404 online is still a miss later", async () => {
  const w = makeWorker();
  await w.life("install"); await w.life("activate");
  assert.equal((await w.request("data/missing.json")).status, 404);
  await flush();
  assert.ok(!w.stores.get(CACHE).has(BASE + "data/missing.json"));
});

test("online, a new deploy of the page wins over the cached one", async () => {
  const w = makeWorker();
  await w.life("install"); await w.life("activate");
  const before = w.net.calls.length;
  await page(w);
  assert.ok(w.net.calls.length > before, "network-first: the page is fetched again");
});

test("activating a worker keeps the current cache and removes old ones", async () => {
  const w = makeWorker();
  await w.life("install");
  w.stores.set("helix-old", new Map());
  await w.life("activate");
  assert.deepEqual([...w.stores.keys()], [CACHE]);
});

test("a module is fetched fresh online, and comes from the cache offline", async () => {
  const w = makeWorker();
  await w.life("install"); await w.life("activate");
  const before = w.net.calls.length;
  await w.request("js/quiz.js"); await flush();
  assert.deepEqual(w.net.calls.slice(before), [BASE + "js/quiz.js"], "asks the server even though it is cached");
  w.net.online = false;
  assert.equal(await (await w.request("js/quiz.js")).text(), `body of ${BASE}js/quiz.js`);
});
