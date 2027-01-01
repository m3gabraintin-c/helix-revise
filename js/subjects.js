// Subjects list, subject pages and the subtopic quiz page.
import {
  subjects, subjById, hasMine, mySubjects, myIds, bank, subBySlug, examStubs, count, slugMarks, subjSlugs, subjBankQs, subjQs,
  subjMarks, OFF_COURSE, OFF_LABEL
} from "./data.js";
import { noteBody, getNote, GLOSSARY_SIDS } from "./content.js";
import { esc, app, ratio, bar } from "./helpers.js";
import { typeset } from "./maths.js";
import { progress, elog, elFilter } from "./progress.js";
import { runQuiz } from "./quiz.js";
import { masteryNow, masteryLevel, solidPlus, levelPill } from "./mastery.js";
import { examSection } from "./exam-list.js";

// Long lists of subjects are split by learning area (DATA.F[id].area), in the order the areas first appear.
const AREA_SPLIT = 8;
const byArea = list => { const m = new Map(); list.forEach(s => { if (!m.has(s.area)) m.set(s.area, []); m.get(s.area).push(s); }); return [...m]; };
const areaSplit = list => list.length > AREA_SPLIT && byArea(list).length > 1;
function subjGrid(group, list = subjects) {
  const card = sj => {
    const n = subjQs(sj), m = subjMarks(sj), done = subjSlugs(sj).reduce((a, s) => a + ratio(s) * slugMarks(s), 0);
    return `<a class="card subj" href="#s-${sj.id}"><span class="call">${esc(sj.label)}</span><b>${esc(sj.name)}</b><span class="xs muted">${sj.topics.length} topics · ${n} questions${done ? ` · best scores ${Math.round(done / m * 100)}%` : ""}</span></a>`;
  };
  const these = list.filter(s => !group || s.group === group);
  if (!areaSplit(these)) return `<div class="subj-grid">${these.map(card).join("")}</div>`;
  return byArea(these).map(([a, ss]) => `<div class="stack" style="gap:4px"><h3 class="area-h">${esc(a)}</h3><div class="subj-grid">${ss.map(card).join("")}</div></div>`).join("");
}
const groups = (list = subjects) => [...new Set(list.map(s => s.group))];
const groupedGrids = (list, h = "h2") => groups(list).map(g => `<section class="stack" style="gap:12px"><${h} class="section-h">${esc(g)}</${h}>${subjGrid(g, list)}</section>`).join("");
function subjectsView() {
  app.innerHTML = `<div class="wrap w5 view stack-lg"><div class="stack" style="gap:12px"><h1 class="page-h1">Subjects</h1>
      <p class="muted" style="max-width:42rem">Pick a subject, then any subtopic, and test yourself with quick self-marking questions. Your best score for each subtopic is saved on this device.</p><a class="link" href="#custom">Build your own mixed quiz →</a></div>
      ${hasMine() ? `<h2 class="section-h">My subjects</h2>${groupedGrids(mySubjects(), "h3")}<details class="stack" style="gap:12px"><summary>Other subjects</summary>${groupedGrids(subjects.filter(s => !myIds().has(s.id)), "h3")}</details>` : groupedGrids(subjects)}</div>`;
}

const openTopics = {};
const faqsFor = sj => [
  ["How do the quizzes work?", "Multiple-choice questions are marked instantly. For written questions you see a model answer and tick each marking point yours made, just like checking against a marking guide. Multi-part questions show a worked solution for each part, with the marks each step earns, and you give yourself the marks you earned."],
  ["Is it free?", "Yes. Every quiz is free and there is no account to create."],
  ["Where is my progress saved?", "In your browser's local storage on this device. Clearing site data resets it."],
  ["Do these match the VCE exam?", "Questions follow the VCAA study design areas of study for each unit. They are original practice questions, not past exam questions, so use them alongside VCAA past papers."],
];
function subjectView(id) {
  const sj = subjById[id]; const topics = sj.topics;
  const open = openTopics[id] || (openTopics[id] = new Set([topics[0].number]));
  // Mastery is weighted by marks, so a 7-mark multi-part question counts for more than a 1-mark question.
  const slugs = subjSlugs(sj), tot = subjBankQs(sj), totM = subjMarks(sj), xs = examStubs[id] || [];
  const nLog = Object.values(elog.items).filter(e => !e.done && subBySlug[e.slug] && subBySlug[e.slug].subject === id).length;
  const done = slugs.reduce((s, slug) => s + ratio(slug) * slugMarks(slug), 0);
  const mm = masteryNow(); // one pass for every row on the page
  const allOpen = open.size === topics.length;
  const topicHtml = topics.map(t => {
    const isOpen = open.has(t.number);
    const avail = t.subtopics.filter(s => count(s.slug));
    const tTot = avail.reduce((a, s) => a + slugMarks(s.slug), 0);
    const tDone = avail.reduce((a, s) => a + ratio(s.slug) * slugMarks(s.slug), 0);
    // Same subtopics as the header count (t.subtopics): "Coming soon" ones have no level, so they count as not Secure.
    const nSolid = t.subtopics.filter(s => solidPlus(masteryLevel(mm.subs[s.slug]))).length;
    const subs = isOpen ? `<ul class="subs">${t.subtopics.map(s => {
      const n = count(s.slug); const sc = progress[s.slug];
      const pct = sc && sc.total ? Math.round(sc.best / sc.total * 100) : null;
      const badge = pct === null ? `<span class="score s-none">—</span>` : `<span class="score ${pct >= 80 ? "s-good" : pct >= 50 ? "s-mid" : "s-bad"}">${pct}%</span>`;
      const label = `<span class="name">${esc(s.name)}${OFF_COURSE.has(s.slug) ? `<span class="xs muted" style="display:block">${OFF_LABEL}</span>` : ""}${n ? levelPill(mm.subs[s.slug]) : ""}</span>`;
      return n ? `<li><a href="#${s.slug}">${label}<span class="xs muted">${n} Qs</span>${badge}</a></li>` : `<li><a class="muted" aria-disabled="true">${label}<span class="xs">Coming soon</span></a></li>`;
    }).join("")}</ul>` : "";
    return `<div class="card topic ${isOpen ? "open" : ""}"><button class="topic-head" data-topic="${t.number}" aria-expanded="${isOpen}">
        <span class="num">${t.number}</span>
        <span class="topic-title"><b>${esc(t.name)}</b><span class="xs muted">${t.subtopics.length} ${t.subtopics.length === 1 ? "subtopic" : "subtopics"}${tDone ? ` · best scores ${Math.round(tDone / tTot * 100)}%` : ""}${t.subtopics.length ? ` · ${nSolid} of ${t.subtopics.length} ${t.subtopics.length === 1 ? "subtopic" : "subtopics"} Secure or better` : ""}</span></span>
        <span class="chev" aria-hidden="true">▾</span></button>${subs}</div>`;
  }).join("");
  app.innerHTML = `<div class="wrap w5 view stack-lg">
      <div class="stack" style="gap:12px">
        <a class="link" href="#topics">← All subjects</a>
        <div class="row" style="gap:8px"><span class="tag tag-accent">${esc(sj.name)}</span>${sj.label.split(" · ").map(l => `<span class="tag tag-line">${esc(l)}</span>`).join("")}</div>
        <h1 class="page-h1">${esc(sj.name)} quizzes</h1>
        <p class="muted" style="max-width:42rem">${tot.toLocaleString("en-AU")} self-marking questions across ${topics.length} topics. Your best score for each subtopic is saved on this device.</p>
        <a class="link" href="#custom">Build your own mixed quiz →</a>
        <a class="link" href="#stats-${sj.id}">Your stats for the last 7 and 30 days →</a>
        ${GLOSSARY_SIDS.has(sj.id) ? `<a class="link" href="#cards-${sj.id}">Flashcards for the key terms →</a>` : ""}
        ${xs.length ? `<button class="link" id="toXs" style="align-self:flex-start">Exam-style questions and test (${xs.length} long questions) ↓</button>` : ""}
        ${nLog ? `<a class="link" href="#errors" id="toLog">${nLog} ${nLog === 1 ? "item" : "items"} to review in your error log →</a>` : ""}
      </div>
      <hr class="rule">
      <section class="stack">
        <div class="card pad"><div class="row" style="justify-content:space-between;margin-bottom:8px"><span class="small" style="font-weight:500">Overall progress</span><button class="link" id="toggleAll">${allOpen ? "Collapse all" : "Expand all"}</button></div>${bar(totM ? done / totM : 0, "Overall progress")}</div>
        <div class="stack" style="gap:12px">${topicHtml}</div>
      </section>
      ${examSection(sj)}
      <section class="stack" style="gap:12px"><h2 class="section-h">Frequently asked questions</h2>
        <div class="card">${faqsFor(sj).map(([q, a]) => `<details class="faq"><summary>${esc(q)}<span>+</span></summary><p>${esc(a)}</p></details>`).join("")}</div></section>
    </div>`;
  // Re-rendering replaces the buttons, so put focus back on the one that was pressed.
  app.querySelectorAll("[data-topic]").forEach(b => b.onclick = () => { const n = +b.dataset.topic; open.has(n) ? open.delete(n) : open.add(n); subjectView(id); app.querySelector(`[data-topic="${n}"]`).focus(); });
  app.querySelector("#toggleAll").onclick = () => { if (allOpen) open.clear(); else topics.forEach(t => open.add(t.number)); subjectView(id); app.querySelector("#toggleAll").focus(); };
  // Hash routing owns the URL fragment, so the jump link moves focus (and the view) to the section itself.
  const toXs = app.querySelector("#toXs");
  if (toXs) toXs.onclick = () => { const h = app.querySelector("#xs-h"); h.tabIndex = -1; h.focus(); h.scrollIntoView({ block: "start" }); };
  const toLog = app.querySelector("#toLog");
  if (toLog) toLog.onclick = () => { elFilter.subject = id; elFilter.slug = ""; elFilter.show = "open"; };
}

function quizView(slug) {
  const s = subBySlug[slug], sj = subjById[s.subject], back = `#s-${sj.id}`;
  app.innerHTML = `<div class="wrap w2 view stack-lg" style="gap:24px"><div class="stack" style="gap:4px"><a class="link" href="${back}">← ${esc(sj.name)}: ${esc(s.topicName)}</a><span class="call" style="margin-top:8px">${esc(sj.name)} · Topic ${s.topic}</span><h1 class="page-h1">${esc(s.name)}</h1>${OFF_COURSE.has(slug) ? `<p class="muted"><b>${OFF_LABEL}.</b> The VCAA study design for ${esc(sj.name)} doesn't include this content.</p>` : ""}</div><div id="quiz"></div></div>`;
  runQuiz(app.querySelector("#quiz"), bank[slug], { slug, backHref: back, backLabel: `Back to ${sj.name}`, kind: "sub", ref: slug, sprint: true });
  getNote(slug).then(n => { const quiz = app.querySelector("#quiz"); if (!n || !quiz || !quiz.isConnected || app.querySelector("details.note")) return;
    quiz.insertAdjacentHTML("beforebegin", `<details class="note"><summary>60-second refresher</summary><div>${noteBody(n, slug)}</div></details>`); typeset(quiz.previousElementSibling); });
}

export { groups, byArea, areaSplit, groupedGrids, subjectsView, openTopics, subjectView, quizView };
