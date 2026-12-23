// Hash routes, the phone tab bar and the skip link.
import { DATA } from "./catalogue.js";
import { subjById, exams, examById, sidOfId, need, subBySlug, examStubs, examSid } from "./data.js";
import { recordSids } from "./mistakes.js";
import { stopSpeech, app } from "./helpers.js";
import { printView } from "./print.js";
import { searchView } from "./search.js";
import { home } from "./home.js";
import { subjectsView, subjectView, quizView } from "./subjects.js";
import { focusMode } from "./quiz.js";
import { timedTick, examClocks, examListView, examTick, examModeView, examPage } from "./exams.js";
import { errorsView } from "./error-log.js";
import { dashboardView } from "./dashboard.js";
import { statsView } from "./stats.js";
import { mistakesView } from "./mistakes-page.js";
import { masteryView } from "./mastery-page.js";
import { shareDecode, sharedView } from "./share.js";
import { customView } from "./custom.js";
import { aboutView, privacyView, notFound } from "./about.js";
import { settingsView } from "./settings.js";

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
  clearInterval(timedTick); // leaving a page ends its timed-mode timer
  clearInterval(examTick); // and exam mode's
  stopSpeech(); // and stops any read-aloud
  focusMode(null); // any route change leaves focus mode; a quiz view turns it back on
  Object.values(examClocks).forEach(c => { if (c.run) { c.acc += c.run(); c.run = null; } }); // leaving an exam page pauses its clock
  const h = location.hash.startsWith("#share=") ? location.hash.slice(1) : decodeURIComponent(location.hash.slice(1)); // a share link keeps its encoding so the name survives "&"
  // Pages that show questions load the subjects they need first ("Loading…"), then route() runs again. The catalogue draws everything else.
  const recs = ["errors", "dashboard", "mistakes", "mastery"].includes(h);
  const sh = h.startsWith("share=") ? shareDecode(h) : null;
  const slugPage = subBySlug[h] && h in DATA.N;
  const needs = sh ? sh.ids.map(sidOfId) : h.startsWith("print=") ? (/^print=([^&]*)/.exec(h) || ["", ""])[1].split(".").map(sidOfId).filter(Boolean) : recs ? recordSids() : h.startsWith("s-") ? [h.slice(2)] : h.startsWith("x-") ? [examSid[h.slice(2)]] : h.startsWith("test-") ? [h.slice(5)] : slugPage ? [subBySlug[h].subject] : [];
  if (!need(needs, () => route(moveFocus))) return;
  if (!h) home();
  else if (h.startsWith("share=")) sharedView(sh);
  else if (h.startsWith("print=")) printView(h);
  else if (h === "topics") subjectsView();
  else if (h === "search" || h.startsWith("search?")) searchView(new URLSearchParams(h.slice(7)));
  else if (h.startsWith("s-") && subjById[h.slice(2)]) subjectView(h.slice(2));
  else if (h === "custom" || h.startsWith("custom?band=")) { const n = h.slice(12); customView(/^[0-2]$/.test(n) ? +n : null); }
  else if (h === "exam") examListView();
  else if (h === "exam-mode") examModeView();
  else if (h.startsWith("x-") && examSid[h.slice(2)]) examPage("x:" + h.slice(2), [examById[h.slice(2)]], examById[h.slice(2)].title);
  else if (h.startsWith("test-") && (examStubs[h.slice(5)] || []).length) examPage("t:" + h.slice(5), exams[h.slice(5)], `${subjById[h.slice(5)].name}: exam-style test`);
  else if (h === "errors") errorsView();
  else if (h === "dashboard") dashboardView();
  else if (h.startsWith("stats-") && subjById[h.slice(6).split("?")[0]]) statsView(h.slice(6).split("?")[0], +(/[?&]days=(\d+)/.exec(h) || [])[1]);
  else if (h === "settings") settingsView();
  else if (h === "mistakes") mistakesView();
  else if (h === "mastery") masteryView();
  else if (h === "privacy") privacyView();
  else if (h === "about") aboutView();
  else if (slugPage) quizView(h);
  else notFound();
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

export { route };
