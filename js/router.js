// Hash routes, the phone tab bar and the skip link.
import { DATA } from "./catalogue.js";
import { subjById, exams, examById, sidOfId, need, loadNotice, subBySlug, examStubs, examSid } from "./data.js";
import { recordSids } from "./mistakes.js";
import { GLOSSARY_SIDS } from "./content.js";
import { stopSpeech, app } from "./helpers.js";
import { home } from "./home.js";
import { subjectsView, subjectView, quizView } from "./subjects.js";
import { focusMode } from "./quiz.js";

// Home, subject pages and quizzes load with the site. These pages load the first time they're opened, then stay in memory.
// sw.js stores every one of them on the first visit, so they still open offline.
const LAZY = {
  about: () => import("./about.js"), cards: () => import("./flashcards.js"), custom: () => import("./custom.js"),
  dashboard: () => import("./dashboard.js"),
  errors: () => import("./error-log.js"), exams: () => import("./exams.js"), mastery: () => import("./mastery-page.js"),
  mistakes: () => import("./mistakes-page.js"), print: () => import("./print.js"), search: () => import("./search.js"),
  settings: () => import("./settings.js"), share: () => import("./share.js"), stats: () => import("./stats.js"),
};
const loaded = {}; // page name -> its module
const hasTest = h => h.startsWith("test-") && (examStubs[h.slice(5)] || []).length > 0;
const isX = h => h.startsWith("x-") && !!examSid[h.slice(2)];
const statsSid = h => h.startsWith("stats-") ? h.slice(6).split("?")[0] : "";
const cardsSid = h => h.startsWith("cards-") && GLOSSARY_SIDS.has(h.slice(6)) ? h.slice(6) : "";
// Which of them a route needs: "" for the pages that are already here.
function lazyPage(h) {
  if (!h || h === "topics" || (h.startsWith("s-") && subjById[h.slice(2)]) || (subBySlug[h] && h in DATA.N)) return "";
  if (h.startsWith("share=")) return "share";
  if (h.startsWith("print=")) return "print";
  if (h === "search" || h.startsWith("search?")) return "search";
  if (h === "custom" || h.startsWith("custom?band=")) return "custom";
  if (h === "exam" || h === "exam-mode" || isX(h) || hasTest(h)) return "exams";
  if (cardsSid(h)) return "cards";
  if (subjById[statsSid(h)]) return "stats";
  return ["errors", "dashboard", "settings", "mistakes", "mastery"].includes(h) ? h : "about"; // about.js also has "Page not found"
}

// N4 phone tab bar: current tab, hidden on timed-exam pages, and the More disclosure.
const tabbar = document.getElementById("tabbar"), moreBtn = document.getElementById("tabmorebtn"), moreMenu = document.getElementById("tabmore");
const closeMore = refocus => { moreMenu.hidden = true; moreBtn.setAttribute("aria-expanded", "false"); if (refocus) moreBtn.focus(); };
moreBtn.onclick = () => { const open = moreMenu.hidden; moreMenu.hidden = !open; moreBtn.setAttribute("aria-expanded", String(open)); if (open) moreMenu.querySelector("a").focus(); };
document.addEventListener("keydown", e => { if (e.key === "Escape" && !moreMenu.hidden) { e.preventDefault(); closeMore(true); } });
document.addEventListener("click", e => { if (!moreMenu.hidden && !moreMenu.contains(e.target) && !moreBtn.contains(e.target)) closeMore(false); });
const tabsUpdate = h => {
  const tab = h === "" ? "today" : h === "topics" || h === "exam" || h.startsWith("s-") || (subBySlug[h] && h in DATA.N) ? "topics" : h === "dashboard" || h === "mastery" ? "dashboard" : "";
  tabbar.querySelectorAll("a").forEach(a => a.dataset.tab === tab ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  const base = h.replace(/\?.*/, ""), inMore = !!moreMenu.querySelector(`a[href="#${base}"]`) || base === "mistakes";
  inMore ? moreBtn.setAttribute("aria-current", "page") : moreBtn.removeAttribute("aria-current");
  moreMenu.querySelectorAll("a").forEach(a => a.getAttribute("href") === "#" + base ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  document.documentElement.classList.toggle("noTabs", /^(x|test)-/.test(h));
};
function route(moveFocus) {
  if (loaded.exams) loaded.exams.leaveExam(); // leaving a page ends its exam timers and pauses its clock
  stopSpeech(); // and stops any read-aloud
  focusMode(null); // any route change leaves focus mode; a quiz view turns it back on
  let h = location.hash.slice(1);
  if (!/^(share=|print=|search\?)/.test(h)) try { h = decodeURIComponent(h); } catch {} // those three decode their own values, so "&", "+" and "%" survive; a stray % is "Page not found"
  const page = lazyPage(h), M = loaded[page];
  if (page && !M) {
    const hash = location.hash;
    loadNotice();
    LAZY[page]().then(m => { loaded[page] = m; if (location.hash === hash) route(moveFocus); },
      () => { if (location.hash === hash) loadNotice("Could not load this page", () => location.reload()); }); // a failed import is remembered, so only a reload can retry it
    return;
  }
  // Pages that show questions load the subjects they need first ("Loading…"), then route() runs again. The catalogue draws everything else.
  const recs = ["errors", "dashboard", "mistakes", "mastery"].includes(h);
  const sh = h.startsWith("share=") ? M.shareDecode(h) : null;
  const slugPage = subBySlug[h] && h in DATA.N;
  const needs = sh ? sh.ids.map(sidOfId) : h.startsWith("print=") ? (/^print=([^&]*)/.exec(h) || ["", ""])[1].split(".").map(sidOfId).filter(Boolean) : recs ? recordSids() : h.startsWith("s-") ? [h.slice(2)] : h.startsWith("x-") ? [examSid[h.slice(2)]] : h.startsWith("test-") ? [h.slice(5)] : slugPage ? [subBySlug[h].subject] : [];
  if (!need(needs, () => route(moveFocus))) return;
  if (!h) home();
  else if (h === "topics") subjectsView();
  else if (!page) h.startsWith("s-") ? subjectView(h.slice(2)) : quizView(h);
  else if (page === "share") M.sharedView(sh);
  else if (page === "print") M.printView(h);
  else if (page === "search") M.searchView(new URLSearchParams(h.slice(7)));
  else if (page === "custom") { const n = h.slice(12); M.customView(/^[0-2]$/.test(n) ? +n : null); }
  else if (h === "exam") M.examListView();
  else if (h === "exam-mode") M.examModeView();
  else if (isX(h)) M.examPage("x:" + h.slice(2), [examById[h.slice(2)]], examById[h.slice(2)].title);
  else if (hasTest(h)) M.examPage("t:" + h.slice(5), exams[h.slice(5)], `${subjById[h.slice(5)].name}: exam-style test`);
  else if (page === "cards") M.cardsView(cardsSid(h));
  else if (page === "stats") M.statsView(statsSid(h), +(/[?&]days=(\d+)/.exec(h) || [])[1]);
  else if (page === "errors") M.errorsView();
  else if (page === "dashboard") M.dashboardView();
  else if (page === "settings") M.settingsView();
  else if (page === "mistakes") M.mistakesView();
  else if (page === "mastery") M.masteryView();
  else if (h === "privacy") M.privacyView();
  else if (h === "about") M.aboutView();
  else M.notFound();
  window.scrollTo(0, 0);
  closeMore(false); tabsUpdate(h);
  const h1 = app.querySelector("h1");
  document.title = h && h1 ? `${h1.textContent} · Helix Revise` : "Helix Revise: free VCE revision quizzes";
  // The old page's link is gone, so move focus to the new heading (screen readers announce it).
  if (moveFocus && h1) { h1.tabIndex = -1; h1.focus(); }
}
// Hash routing would treat "#app" as a page, so the skip link focuses <main> directly.
document.querySelector(".skip").onclick = e => { e.preventDefault(); app.focus(); };
window.addEventListener("hashchange", () => route(true));
// A link to the address already showing changes no hash, but the page may have turned into a quiz since (Today, the error log,
// mistake practice), so draw it again. A subtopic quiz or an exam in progress is left alone: redrawing would lose the student's place.
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest('a[href^="#"]');
  if (!a || a.matches(".skip") || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.hash !== location.hash) return;
  e.preventDefault();
  const h = location.hash.slice(1);
  if ((subBySlug[h] && document.documentElement.classList.contains("quizzing")) || app.querySelector("#xfin, #xlock")) return;
  route(true);
});

export { route };
