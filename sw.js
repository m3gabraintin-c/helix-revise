/* Helix Revise service worker. Plain script, no build step; every path is relative to this file so it works at /helix-revise/.
   Update behaviour: skipWaiting() + clients.claim() mean a new worker takes over open tabs as soon as it activates. Pages
   already open keep running the old code in memory until they reload, but their later data/ and content/ requests go to the new worker.
   Navigations are network-first, so an online reload always gets the newest page, and so are its js/ modules. When the shell assets change, bump CACHE
   (old caches are deleted on activate). data/ and content/ refresh themselves in the background without a bump (stale-while-revalidate). */
const CACHE = "helix-v2";
const KATEX = "https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/";
// Every file in js/ (tests/modules.test.mjs checks this list): the page loads most of them straight away and the rest when a student opens that page, so all are stored up front.
const MODULES = [
  "js/main.js", "js/offline.js", "js/catalogue.js", "js/data.js", "js/mistakes.js", "js/content.js", "js/helpers.js",
  "js/question-info.js", "js/maths.js", "js/print.js", "js/search.js", "js/progress.js", "js/activity.js",
  "js/mastery-engine.js", "js/attempts.js", "js/home.js", "js/subjects.js", "js/marking.js", "js/multi-part.js", "js/quiz.js",
  "js/exams.js", "js/error-log.js", "js/format.js", "js/mastery.js", "js/plan.js", "js/dashboard.js", "js/stats.js",
  "js/mistakes-page.js", "js/mastery-page.js", "js/share.js", "js/custom.js", "js/about.js", "js/settings.js", "js/router.js",
  "js/header-search.js", "js/shortcuts.js", "js/launch.js", "js/app.js",
  "js/dash-data.js", "js/backup-note.js", "js/flashcards.js", "js/exam-list.js", "js/mistake-panel.js", "js/mistakes-import.js",
];
const PRECACHE = ["./", "index.html", "data/index.json", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png", ...MODULES];
const PRECACHE_CORS = [KATEX + "katex.min.css", KATEX + "katex.min.js", KATEX + "contrib/auto-render.min.js"];

/* <sw-routing> */
// Which strategy a request gets: "network-first" (the page), "module" (js/: network-first too, but each file is kept under its
// own address and always checked with the server, so the page never mixes modules from two versions), "swr" (stale-while-revalidate: own data/ and content/),
// "cache-first" (icons, manifest, fonts, KaTeX files) or null (leave to the network, never cached).
function strategyFor(url, method, mode, origin) {
  const u = new URL(url);
  if (method !== "GET") return null;
  if (u.origin === origin) {
    if (mode === "navigate" || /(^|\/)index\.html$/.test(u.pathname)) return "network-first";
    if (/\/js\/[\w-]+\.js$/.test(u.pathname)) return "module";
    if (/\/(data|content)\/[^?#]+\.json$/.test(u.pathname)) return "swr";
    if (/\/(icons\/[^/]+\.png|manifest\.webmanifest)$/.test(u.pathname)) return "cache-first";
    return null;
  }
  if (u.origin === "https://fonts.googleapis.com" || u.origin === "https://fonts.gstatic.com" || (u.origin === "https://cdn.jsdelivr.net" && u.pathname.startsWith("/npm/katex@0.19.1/"))) return "cache-first";
  return null;
}
/* </sw-routing> */

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all([
    c.addAll(PRECACHE),
    // KaTeX is best-effort: if the CDN is down or blocked the worker still installs, so the page and data work offline
    // (maths then shows as plain LaTeX until the files are fetched and cached on a later online visit).
    ...PRECACHE_CORS.map(u => c.add(new Request(u, { mode: "cors" })).catch(() => {})),
  ])).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Only successful responses are stored (so a 404 stays a 404). Opaque responses (Google Fonts CSS is a no-cors stylesheet) are
// kept only for the font hosts, since we cannot see their status.
const storable = (req, r) => r && (r.ok || (r.type === "opaque" && /^https:\/\/fonts\.g/.test(req.url)));
const put = (req, r) => { if (storable(req, r)) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; };

self.addEventListener("fetch", e => {
  const req = e.request, s = strategyFor(req.url, req.method, req.mode, self.location.origin);
  if (!s) return;
  if (s === "network-first") {
    // Key every navigation to the one cached page, whatever the hash or query.
    // Another file opened in a tab (a README, say) is also a navigation, so only the site's own page is stored. The copy is made before
    // the page starts reading the response, as a response can't be copied after that.
    const key = new Request("index.html"), own = [new URL("./", self.location.href).pathname, new URL("index.html", self.location.href).pathname].includes(new URL(req.url).pathname);
    const keep = r => { if (r.ok && own) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(key, copy)); } return r; };
    e.respondWith(fetch(req).then(keep).catch(() => caches.match(key).then(r => r || caches.match("./"))));
  } else if (s === "module") {
    e.respondWith(fetch(req, { cache: "no-cache" }).then(r => put(req, r)).catch(() => caches.match(req).then(r => r || Response.error())));
  } else if (s === "swr") {
    e.respondWith(caches.match(req).then(hit => {
      const net = fetch(req).then(r => put(req, r));
      if (hit) { net.catch(() => {}); return hit; }
      return net;
    }));
  } else {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => put(req, r))));
  }
});
