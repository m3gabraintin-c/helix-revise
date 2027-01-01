// Practice-set links (?subject=&subtopic=&n=).
import { DATA } from "./catalogue.js";
import { subjById, bank, need, subBySlug, subjSlugs } from "./data.js";
import { esc, shuffle, app } from "./helpers.js";
import { home } from "./home.js";
import { runQuiz } from "./quiz.js";
import { isSyllabus, subjShort } from "./format.js";
import { route } from "./router.js";

/* <launch-params> */
// Links that open a practice set straight away: ?subject=<id>&subtopic=<slug>&n=<count>, e.g. from a study planner.
// subtopic is optional (without it the set mixes the whole subject) and may leave off the "<subject>-" prefix;
// n defaults to 10 and is capped at 50. Returns null when the URL has no such parameters, { bad: reason } when they
// don't match the site (the page then shows Home), or { sid, slug, n }.
// look: { subject(id) -> bool, subtopic(id, s) -> the full slug or "" }.
const LAUNCH_N = 10, LAUNCH_MAX = 50;
function parseLaunch(search, look) {
  const p = new URLSearchParams(search || "");
  if (!p.has("subject") && !p.has("subtopic") && !p.has("n")) return null;
  const sid = (p.get("subject") || "").trim(), sub = (p.get("subtopic") || "").trim(), nRaw = p.get("n");
  if (!sid || !look.subject(sid)) return { bad: "subject" };
  const slug = sub ? look.subtopic(sid, sub) : "";
  if (sub && !slug) return { bad: "subtopic" };
  const n = nRaw === null || nRaw === "" ? LAUNCH_N : /^\d+$/.test(nRaw.trim()) ? +nRaw : NaN;
  if (!(n >= 1)) return { bad: "n" };
  return { sid, slug, n: Math.min(n, LAUNCH_MAX) };
}
/* </launch-params> */
// Runs once on load. True when it took over the first page (a practice set, or Home with a note for a bad link).
function launch() {
  const L = parseLaunch(location.search, {
    subject: id => !!subjById[id],
    subtopic: (id, x) => { const ok = sl => subBySlug[sl] && subBySlug[sl].subject === id && isSyllabus(sl) && sl in DATA.N ? sl : ""; return ok(x) || ok(id + "-" + x); } });
  if (!L) return false;
  const clean = hash => history.replaceState(null, "", location.pathname + hash); // so reload and Back don't relaunch
  if (L.bad) {
    clean(location.hash); home();
    const note = document.createElement("p"); note.className = "small muted"; note.setAttribute("role", "status");
    note.textContent = `That link's ${L.bad === "n" ? "question count" : L.bad} isn't one this site has, so here is the home page instead.`;
    const v = app.querySelector(".view"); if (v) v.prepend(note);
    return true;
  }
  clean(L.slug ? "#" + L.slug : "#s-" + L.sid);
  const go = () => {
    const sj = subjById[L.sid], pool = L.slug ? bank[L.slug] || [] : subjSlugs(sj).filter(isSyllabus).flatMap(sl => bank[sl] || []);
    const title = L.slug ? subBySlug[L.slug].name : `${sj.name}: mixed practice`, back = () => route(true); // the address is already the subtopic's or subject's, so setting it again would do nothing
    app.innerHTML = `<div class="wrap w2 view stack-lg" style="gap:24px"><div class="stack" style="gap:4px"><button class="link" id="lback" style="align-self:flex-start">← ${esc(L.slug ? subBySlug[L.slug].name : sj.name)}</button><p class="call">${esc(subjShort(L.sid))}</p><h1 class="page-h1">${esc(title)}</h1></div><div id="quiz"></div></div>`;
    app.querySelector("#lback").onclick = back;
    runQuiz(app.querySelector("#quiz"), shuffle(pool).slice(0, L.n), { onBack: back, backLabel: L.slug ? "Back to the subtopic" : "Back to the subject", kind: L.slug ? "sub" : "mix", ref: L.slug || L.sid });
    const h = app.querySelector(".qprompt"); if (h) { h.tabIndex = -1; h.focus(); }
  };
  if (need([L.sid], go)) go();
  return true;
}

export { launch };
