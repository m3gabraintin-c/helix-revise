// Starts the app once the catalogue has loaded: draws the first page, then does the work that can wait.
import { ready, ensureSubjects } from "./data.js";
import { recordSids, mis, misErr } from "./mistakes.js";
import { contentCache } from "./content.js";
import { ANS } from "./marking.js";
import { route } from "./router.js";
import "./header-search.js";
import "./shortcuts.js";
import { launch } from "./launch.js";

// On a first visit the subject and content files load before sw.js controls the page, so they never reach its cache. When it
// takes over, fetch them again through it, so every subject opened so far works offline without a reload.
if ("serviceWorker" in navigator && !navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener("controllerchange", () => {
  for (const u of [...Object.keys(ready).map(sid => `data/${sid}.json`), ...Object.keys(contentCache).map(k => `content/${k}.json`), ...(ANS ? ["content/answers.json"] : [])]) fetch(u).then(r => r.arrayBuffer()).catch(() => {});
}, { once: true });
// The one-time mistake import needs the questions behind the student's history; if they cannot load it waits for the next visit.
if (!launch()) route(false);
// Runs after the first page is drawn so a returning student never waits for every practised subject before seeing anything.
if (!mis.imported && !misErr) ensureSubjects(recordSids()).then(() => import("./mistakes-import.js")).then(m => { m.importMistakes(); if (location.hash === "#mistakes") route(false); }, () => {});
