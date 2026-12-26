// Glossary flashcards (#cards-<subjectId>).
import { subjById } from "./data.js";
import { esc, txt, app } from "./helpers.js";
import { typeset } from "./maths.js";
import { restoring } from "./progress.js";
import { nowS } from "./activity.js";
import { reviewSchedule } from "./mastery-engine.js";
import { DAY, dayStart, subjShort } from "./format.js";
import { aiNote, contentCache, loadContent } from "./content.js";

/* <flashcards> */
// Which card comes next. A card's history is its answers, oldest first: [[unix seconds, 1 knew it or 0 didn't], …], cut back to
// the latest miss, because a miss starts the card again. Dates come from the review ladder the questions use (reviewSchedule).
const CARD_ROUND = 20, CARD_NEW = 10, CARD_GAP = 3; // cards in a round, new ones among them, cards before a missed one returns
const cardTrim = hist => { const miss = hist.map(h => h[1]).lastIndexOf(0); return miss > 0 ? hist.slice(miss) : hist; };
const cardRecord = (hist, t, knew) => cardTrim([...(hist || []), [t, knew ? 1 : 0]]);
// { due: day number, missed } for one card, or null when it has never been answered. schedule is reviewSchedule.
function cardState(hist, schedule, dayOf) {
  if (!hist || !hist.length) return null;
  const last = hist[hist.length - 1];
  if (!last[1]) return { due: dayOf(last[0]), missed: true }; // not known yet, so it's still due
  const rows = hist.map(([t, knew]) => [dayOf(t), "card", -1, "", knew, 1]);
  if (hist[0][1]) rows.unshift([rows[0][0] - 1, "card", -1, "", 1, 1]); // known at first sight: starts one rung up, so it waits longer than a missed card
  return { due: schedule(rows, d => d).get("card").due, missed: false };
}
// The cards for a round: missed ones first, then the most overdue, then new ones in glossary order.
// all: also cards that aren't due yet, soonest first, for a student who wants to keep going.
function cardQueue(terms, hists, schedule, dayOf, today, all) {
  const seen = [], fresh = [];
  terms.forEach((term, n) => { const s = cardState(hists[term], schedule, dayOf); s ? seen.push({ term, n, ...s }) : fresh.push(term); });
  seen.sort((a, b) => b.missed - a.missed || a.due - b.due || a.n - b.n);
  return [...seen.filter(c => all || c.due <= today).map(c => c.term), ...fresh.slice(0, CARD_NEW)].slice(0, CARD_ROUND);
}
// The queue after its first card is answered: a missed card comes back a few cards later in the same round.
function cardNext(queue, knew) {
  const [term, ...rest] = queue;
  if (!knew) rest.splice(Math.min(CARD_GAP, rest.length), 0, term);
  return rest;
}
/* </flashcards> */

// Saved as { subjectId: { term: history } }. Each answer is added to what is stored now, so two open tabs don't undo each other.
const CKEY = "helix-cards-v1";
let kept = {}; // this visit's copy, for when the browser won't save
const readCards = () => { try { const o = JSON.parse(localStorage.getItem(CKEY) || "null"); if (o && typeof o === "object" && !Array.isArray(o)) kept = o; } catch {} return kept; };
function saveCard(sid, term, knew) {
  const o = readCards(), mine = o[sid] || (o[sid] = {});
  mine[term] = cardRecord(Array.isArray(mine[term]) ? mine[term] : [], nowS(), knew);
  try { if (!restoring) localStorage.setItem(CKEY, JSON.stringify(o)); } catch {}
}
const dayNo = t => Math.round(dayStart(t) / DAY);
const cardsTxt = n => `${n} ${n === 1 ? "card" : "cards"}`;

function cardsView(sid) {
  const sj = subjById[sid];
  app.innerHTML = `<div class="wrap w2 view stack-lg" style="gap:24px"><div class="stack" style="gap:12px"><a class="link" href="#s-${esc(sid)}">← ${esc(sj.name)}</a>
      <h1 class="page-h1">${esc(subjShort(sid))} flashcards</h1>
      <p class="muted">Say what the term means, turn the card over, then mark yourself. Missed cards come back sooner.</p>
      <p class="small muted" id="fcount"></p></div>
      <div id="quiz"><p class="muted" role="status">Loading…</p></div></div>`;
  const host = app.querySelector("#quiz"), hash = location.hash;
  loadContent("glossary", sid).then(d => {
    if (location.hash !== hash || !host.isConnected) return;
    if (d && d.terms && d.terms.length) return cardRound(host, sid, d.terms, false);
    host.innerHTML = `<div class="card pad stack" role="alert" style="gap:12px;align-items:flex-start"><h2 class="h2s">Could not load the flashcards</h2><p class="muted">Check your connection and try again.</p><button class="btn btn-primary" id="fretry" type="button">Try again</button></div>`;
    host.querySelector("#fretry").onclick = () => { delete contentCache["glossary/" + sid]; cardsView(sid); };
  });
}
function cardRound(host, sid, terms, all) {
  const byTerm = new Map(terms.map(t => [t.term, t])), names = [...byTerm.keys()], first = new Map(); // term -> known at the first try this round
  const hists = () => readCards()[sid] || {}, today = () => dayNo(nowS());
  let queue = cardQueue(names, hists(), reviewSchedule, dayNo, today(), all), open = false;
  const size = queue.length;
  const count = () => {
    const h = hists(), st = names.map(n => cardState(h[n], reviewSchedule, dayNo)), fresh = st.filter(s => !s).length, due = st.filter(s => s && s.due <= today()).length;
    app.querySelector("#fcount").textContent = `${cardsTxt(names.length)}: ${due} to review, ${fresh} new, ${names.length - due - fresh} resting.`;
    return { fresh, due, next: Math.min(...st.filter(s => s && s.due > today()).map(s => s.due)) };
  };
  const focus = sel => { const el = host.querySelector(sel); if (el) { if (!el.matches("button")) el.tabIndex = -1; el.focus(); } };
  const answer = knew => {
    const term = queue[0];
    if (!first.has(term)) first.set(term, knew);
    saveCard(sid, term, knew); queue = cardNext(queue, knew); open = false;
    draw(); focus(queue.length ? ".fterm" : "h2");
  };
  function draw() {
    const c = count();
    if (!queue.length) return finish(c);
    const card = byTerm.get(queue[0]), left = new Set(queue).size, again = first.has(card.term);
    host.innerHTML = `<div class="stack" style="gap:16px">
      <div class="qbar"><span class="small" style="font-weight:600">${size - left} of ${size} known</span><div class="qtrack" role="progressbar" aria-label="Cards known this round" aria-valuemin="0" aria-valuemax="${size}" aria-valuenow="${size - left}"><span style="width:${(size - left) / size * 100}%"></span></div></div>
      <div class="qcard fcard${open ? " open" : ""}">
        <p class="eyebrow">${again ? "Try again" : hists()[card.term] ? "Review" : "New term"}</p>
        <h2 class="fterm">${txt(card.term)}</h2>
        ${open ? `<p class="fdef" id="fdef">${txt(card.def)}</p>
        <div class="row fbtns"><button class="btn btn-good" id="got" type="button">Knew it</button><button class="btn btn-bad" id="miss" type="button">Didn't know it</button></div>`
        : `<div class="row fbtns"><button class="btn btn-primary" id="reveal" type="button">Show definition</button></div>`}</div>
      <p class="xs muted keys">Keys: ${open ? "G knew it · M didn't know it" : "Space, Enter or R shows the definition"}</p>
      <p class="xs muted">${aiNote(`the ${subjShort(sid)} glossary: ${card.term}`)}</p></div>`;
    typeset(host);
    if (open) { host.querySelector("#got").onclick = () => answer(true); host.querySelector("#miss").onclick = () => answer(false); }
    else host.querySelector("#reveal").onclick = () => { open = true; draw(); focus(".fdef"); host.querySelector(".fbtns").scrollIntoView({ block: "nearest" }); };
  }
  function finish(c) {
    const knew = [...first.values()].filter(Boolean).length, more = c.due + c.fresh, days = c.next - today();
    const when = Number.isFinite(days) ? ` The next one is due ${days === 1 ? "tomorrow" : `in ${days} days`}.` : "";
    host.innerHTML = `<div class="card result">${size ? `<h2 class="eyebrow">Round complete</h2><p class="big">${knew}/${size}</p><p class="muted">${knew === size ? "You knew every card at the first try." : `Known at the first try. The ${size - knew === 1 ? "other one comes" : `other ${size - knew} come`} back tomorrow.`}</p>`
      : `<h2 class="h2s">Nothing to review right now</h2>`}
      ${more ? "" : `<p class="small muted">You're up to date with these cards.${when}</p>`}
      <div class="row" style="justify-content:center">${more ? `<button class="btn btn-primary" id="fmore" type="button">Another round</button>` : `<button class="btn btn-ghost" id="fall" type="button">Practise anyway</button>`}<a class="btn btn-ghost" href="#s-${esc(sid)}">Back to the subject</a></div></div>`;
    const go = (sel, a) => { const b = host.querySelector(sel); if (b) b.onclick = () => { cardRound(host, sid, terms, a); focus(".fterm"); }; };
    go("#fmore", false); go("#fall", true);
  }
  draw();
}
// Space or Enter turns the card over. R, G and M work through the quiz shortcuts (js/shortcuts.js), which press the same buttons.
document.addEventListener("keydown", e => {
  if ((e.key !== " " && e.key !== "Enter") || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented || !location.hash.startsWith("#cards-")) return;
  if (e.target.matches && e.target.matches("button, a, summary, input, textarea, select")) return;
  const b = app.querySelector(".fcard #reveal"); if (b) { e.preventDefault(); b.click(); }
});

export { cardsView };
