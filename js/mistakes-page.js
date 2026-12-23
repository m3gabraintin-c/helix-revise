// Mistake analysis page (#mistakes), the "what went wrong" panel and the one-time import of old records.
import { subjects, subjById, qById, slugOfQ, QT, subBySlug } from "./data.js";
import {
  MCATS, MCAT, NO_CALC, OLD_REASON, TXT_MAX, DRAFT_MAX, clip, mis, misErr, misWarn, misIdx, setMis, restartMis, misDirty,
  flushMis, editMistake
} from "./mistakes.js";
import { esc, txt, app, marksTxt } from "./helpers.js";
import { typeset } from "./maths.js";
import { elog, ekey } from "./progress.js";
import { nowS, act } from "./activity.js";
import { runQuiz } from "./quiz.js";
import { DAY, dayStart, dateNum, subjShort, whenTxt, qHref } from "./format.js";
import { dsec, tile } from "./dashboard.js";
import { REPO } from "./about.js";

// ---- mistake analysis (#mistakes) ----
// First run: bring in the mistakes already on this device. Incorrect answers from the activity history come first, with
// their exact times. Then error log entries (with their reason, chosen option and working) are added where the history
// does not already have that question's latest mistake. Nothing is classified for the student beyond the reason they
// already gave in the error log.
function importMistakes() {
  if (mis.imported || misErr) return;
  const recs = [], latest = new Map(), key = (id, part) => id + "#" + part;
  for (const r of act.a) if (r[4] < r[5] && qById[r[1]]) {
    const x = { k: "h" + r[0].toString(36) + "-" + recs.length.toString(36), t: r[0], id: r[1], part: r[2], slug: r[3], got: r[4], of: r[5],
      pick: null, cats: [], note: "", why: "", stuck: "", src: "history", ed: r[0] };
    recs.push(x); latest.set(key(x.id, x.part), x);
  }
  for (const e of Object.values(elog.items)) {
    const q = qById[e.id]; if (!q || !e.last || !(e.got < e.of)) continue;
    const part = Number.isInteger(e.part) ? e.part : -1, k = key(e.id, part);
    let x = latest.get(k);
    if (!x || dayStart(x.t) < dateNum(e.last)) { // the history does not have it: date it at midday on the day it was last logged
      x = { k: "l" + recs.length.toString(36) + "-" + nowS().toString(36), t: dateNum(e.last) + 12 * 3600, id: e.id, part, slug: e.slug || "",
        got: e.got, of: e.of, pick: null, cats: [], note: "", why: "", stuck: "", src: "log", ed: nowS() };
      recs.push(x); latest.set(k, x);
    }
    if (OLD_REASON[e.reason] && !x.cats.length) x.cats = [OLD_REASON[e.reason]];
    if (Number.isInteger(e.pick) && x.pick === null) x.pick = e.pick;
    if (e.draft && !x.draft) x.draft = clip(e.draft, DRAFT_MAX);
  }
  recs.sort((a, b) => a.t - b.t);
  setMis({ imported: true, m: recs });
  recs.forEach(r => misDirty.add(r.k)); misDirty.add(""); // "" makes sure the imported flag is written even with nothing to import
  flushMis();
}

// The answer points of a written question's model answer: its sentences, split where one ends and the next begins.
const answerPoints = s => String(s || "").replace(/([.;!?])\s+(?=[A-Z0-9(\\])/g, "$1\u0001").split("\u0001").map(x => x.trim()).filter(Boolean).slice(0, 10);
const misSub = r => subBySlug[r.slug] || (slugOfQ[r.id] && subBySlug[slugOfQ[r.id]]) || null;
const misSubj = r => { const s = misSub(r); return s ? s.subject : (qById[r.id] && qById[r.id].subject) || ""; };
const L = n => String.fromCharCode(65 + n);
const catChips = (sid, cats) => `<div class="mchips">${MCATS.filter(c => !(c[0] === "calc" && NO_CALC.has(sid))).map(([v, t, d]) =>
  `<label class="mchip" title="${esc(d)}"><input type="checkbox" data-mc="${v}" ${cats.includes(v) ? "checked" : ""}><span>${esc(t)}</span></label>`).join("")}</div>`;
const stuckHtml = (name, steps, cur, label) => {
  const opt = (v, html) => `<label><input type="radio" name="${esc(name)}" value="${v}" data-mf="stuck" ${cur === v ? "checked" : ""}><span>${html}</span></label>`;
  return `<fieldset class="mfs"><legend>Where did you get stuck? <span class="muted">(optional)</span></legend><div class="mstuck">
      ${opt("", "Not saying")}${opt("start", "I could not get started")}${steps.map((s, i) => opt(String(i), `<b>${label} ${i + 1}:</b> ${txt(s)}`)).join("")}${opt("none", "I did not get stuck: it was a slip, or I left something out")}</div></fieldset>`;
};
const compareHtml = (q, r) => { const pts = answerPoints(q.answer), mk = QT[q.id] && QT[q.id][1];
  return `<details class="mcmp"><summary>Compare your answer with the model answer</summary><div class="mcmpg">
      <div><b class="small">Your answer</b>${r.draft ? `<p class="small eldraft">${txt(r.draft)}</p>` : `<p class="small muted">You did not write an answer.</p>`}</div>
      <div><b class="small">Points a full answer makes</b><ol class="small">${pts.map(x => `<li>${txt(x)}</li>`).join("")}</ol>
        <p class="xs muted">${mk ? `Worth about ${marksTxt(mk)} in an exam. ` : ""}These points come from the model answer. They are a guide, not an official marking scheme.</p></div></div></details>`; };
// The panel for one mistake: categories (any number, or none), then optional detail. With opts.part the panel belongs
// to a part of a multi-part question that is not saved yet (it is saved when the student moves on).
function mpanelHtml(r, opts) {
  const o = opts || {}, q = qById[r.id], p = q.type === "multi" && r.part >= 0 ? q.parts[r.part] : null;
  const steps = p ? p.steps.map(x => x.working) : q.type === "short" ? answerPoints(q.answer) : [];
  const lead = p ? `What went wrong in part ${esc(p.label)}?` : "What went wrong?";
  const has = r.note || r.why || r.stuck;
  return `<div class="mpanel" ${o.part ? `data-mp="${r.part}"` : `data-mk="${esc(r.k)}"`}>
      <fieldset class="mfs"><legend>${lead} <span class="muted">Pick any that apply, or skip this.</span></legend>${catChips(misSubj(r), r.cats)}</fieldset>
      <details class="mmore"${o.open ? " open" : ""}><summary>${has ? "More detail" : "Add more detail"}</summary><div class="stack" style="gap:14px">
        ${q.type === "mcq" && Number.isInteger(r.pick) ? `<label class="mfield"><span>Why did you choose ${L(r.pick)}? <span class="muted">(optional)</span></span><textarea class="ans" data-mf="why" maxlength="${TXT_MAX}">${esc(r.why || "")}</textarea></label>` : ""}
        ${steps.length ? stuckHtml(`ms-${r.id}-${r.part}-${r.k}`, steps, r.stuck || "", p ? (p.sample ? "Marking point" : "Step") : "Point") : ""}
        ${q.type === "short" && o.compare !== false ? compareHtml(q, r) : ""}
        <label class="mfield"><span>What confused you? <span class="muted">(optional)</span></span><textarea class="ans" data-mf="note" maxlength="${TXT_MAX}">${esc(r.note || "")}</textarea></label>
      </div></details>
      ${o.status === false ? "" : `<p class="xs muted" data-mstatus role="status">${o.status || `Saved to your <a class="link" href="#mistakes">mistake analysis</a>.`}</p>`}</div>`;
}
// A multi-part question's part, before it is saved: the panel edits the part's state, and the record once it exists.
const mpartHtml = (q, p, s) => mpanelHtml({ k: s.mis.k, id: q.id, part: p.n, slug: p.topic, cats: s.mis.cats, note: s.mis.note, why: "", stuck: s.mis.stuck },
  { part: true, status: s.mis.k ? "" : "Saved to your mistake analysis when you continue." });
// Saved mistake panels anywhere on the page save as they change.
function onPanel(e) {
  const t = e.target, pnl = t.closest && t.closest("[data-mk]"); if (!pnl || !pnl.dataset.mk) return;
  if (t.matches("[data-mc]")) editMistake(pnl.dataset.mk, { cats: [...pnl.querySelectorAll("[data-mc]:checked")].map(x => x.dataset.mc) });
  else if (t.matches("[data-mf]")) editMistake(pnl.dataset.mk, { [t.dataset.mf]: t.dataset.mf === "stuck" ? t.value : clip(t.value) });
  else return;
  const st = pnl.querySelector("[data-mstatus]"); if (st && e.type === "change") st.textContent = "Saved.";
}
app.addEventListener("change", onPanel);
app.addEventListener("input", e => { if (e.target.matches && e.target.matches("textarea[data-mf]")) onPanel(e); });

// The page. Filters apply to every section.
let mfil = { range: "all", from: "", to: "", subject: "", topic: "", only: false, limit: 20 };
const ltabs = cur => `<nav class="ltabs" aria-label="Mistakes"><a href="#errors"${cur === "errors" ? ' aria-current="page"' : ""}>Error log</a><a href="#mistakes"${cur === "mistakes" ? ' aria-current="page"' : ""}>Mistake analysis</a></nav>`;
const qLabel = (q, part) => q.type === "multi" ? (part >= 0 && q.parts[part] ? `${q.title}, part ${q.parts[part].label}` : q.title) : q.prompt;
const RANGES = [["all", "All time"], ["7", "Last 7 days"], ["30", "Last 30 days"], ["90", "Last 90 days"], ["custom", "Choose dates"]];
function misFiltered() {
  const f = mfil; let lo = -Infinity, hi = Infinity;
  if (f.range === "custom") { if (f.from) lo = dateNum(f.from); if (f.to) hi = dateNum(f.to) + DAY - 1; }
  else if (f.range !== "all") lo = dayStart(nowS()) - (+f.range - 1) * DAY;
  return mis.m.filter(r => qById[r.id] && r.t >= lo && r.t <= hi && (!f.subject || misSubj(r) === f.subject)
    && (!f.topic || (misSub(r) && misSub(r).subject === f.subject && String(misSub(r).topic) === f.topic)));
}
// When each question or part was next answered with full marks: from the activity history, or the error log's "right" date.
function fixedAfter() {
  const full = new Map();
  for (const r of act.a) if (r[4] >= r[5]) { const k = r[1] + "#" + r[2]; if (!full.has(k)) full.set(k, []); full.get(k).push(r[0]); }
  return (id, part, after) => {
    for (const t of full.get(id + "#" + part) || []) if (t > after) return t;
    const q = qById[id], e = q && elog.items[ekey(q, q.type === "multi" && part >= 0 ? q.parts[part] : null)];
    if (e && e.right) { const t = dateNum(e.right) + 13 * 3600; if (t > after) return t; }
    return 0;
  };
}
function misPageHtml() {
  const notes = [];
  if (misErr === "blocked") notes.push("Your browser is not letting this site save anything (for example, in a private window), so mistakes are only kept until you close the tab.");
  if (misErr === "corrupt") notes.push(`Your saved mistake history could not be read, so it is not shown, and new mistakes are only kept until you close the tab. <button class="link" data-ma="reset">Start a new mistake history</button>`);
  if (misWarn === "full") notes.push("This browser's storage for the site is full, so your newest mistakes may not be saved.");
  const notesHtml = notes.length ? `<div class="card pad dnote stack" style="gap:8px" role="note">${notes.map(n => `<p class="small">${n}</p>`).join("")}</div>` : "";
  const all = mis.m.filter(r => qById[r.id]);
  if (!all.length) return notesHtml + `<div class="card pad stack" style="gap:12px;align-items:flex-start"><h2 class="h2s">No mistakes recorded yet</h2>
      <p class="muted">When you lose marks on a question, it is recorded here automatically, with its subject and topic. You can then say what went wrong, in as many categories as fit, or skip it.</p>
      <a class="btn btn-primary" href="#topics">Choose a subject</a></div>`;

  // Filters
  const sids = [...new Set(all.map(misSubj))].filter(s => subjById[s]).sort((a, b) => subjects.indexOf(subjById[a]) - subjects.indexOf(subjById[b]));
  if (mfil.subject && !sids.includes(mfil.subject)) mfil.subject = "";
  const sj = subjById[mfil.subject];
  const filters = `<div class="card pad mfilters" role="group" aria-label="Filters">
      <label>Dates<select class="subj-sel" id="mrange">${RANGES.map(([v, t]) => `<option value="${v}" ${mfil.range === v ? "selected" : ""}>${t}</option>`).join("")}</select></label>
      ${mfil.range === "custom" ? `<label>From<input type="date" class="subj-sel" id="mfrom" value="${esc(mfil.from)}"></label><label>To<input type="date" class="subj-sel" id="mto" value="${esc(mfil.to)}"></label>` : ""}
      <label>Subject<select class="subj-sel" id="msubj"><option value="">All subjects</option>${sids.map(s => `<option value="${esc(s)}" ${mfil.subject === s ? "selected" : ""}>${esc(subjShort(s))}</option>`).join("")}</select></label>
      <label>Topic<select class="subj-sel" id="mtopic" ${sj ? "" : "disabled"}><option value="">${sj ? "All topics" : "Choose a subject first"}</option>${sj ? sj.topics.map(t => `<option value="${t.number}" ${mfil.topic === String(t.number) ? "selected" : ""}>${t.number}. ${esc(t.name)}</option>`).join("") : ""}</select></label>
      ${mfil.range !== "all" || mfil.subject ? `<button class="link" data-ma="clear">Clear filters</button>` : ""}</div>`;
  const R = misFiltered();
  if (!R.length) return notesHtml + filters + `<p class="small muted dempty">No mistakes match these filters.</p>`;

  // Summary
  const classified = R.filter(r => r.cats.length), fixedAt = fixedAfter();
  const byKey = new Map(); R.forEach(r => { const k = r.id + "#" + r.part; if (!byKey.has(k)) byKey.set(k, []); byKey.get(k).push(r); });
  const lastWrong = new Map(); mis.m.forEach(r => lastWrong.set(r.id + "#" + r.part, r.t)); // across all dates, so "corrected" is current
  const status = [...byKey].map(([k, l]) => { const r0 = l[l.length - 1]; const fixed = fixedAt(r0.id, r0.part, lastWrong.get(k)); return { k, l, r: r0, fixed }; });
  const nFixed = status.filter(s => s.fixed).length;
  const s0 = `<div class="dtiles">${tile("Mistakes", R.length, `On ${byKey.size} ${byKey.size === 1 ? "question or part" : "questions and parts"}`)}
      ${tile("Classified", `${Math.round(classified.length / R.length * 100)}%`, `${classified.length} of ${R.length} have a category`)}
      ${tile("Corrected since", nFixed, `${byKey.size - nFixed} still to get right`)}</div>`;

  // Most frequent categories. A mistake can have several, so the counts can add up to more than the number of mistakes.
  const cc = {}; classified.forEach(r => r.cats.forEach(c => { cc[c] = (cc[c] || 0) + 1; }));
  const cats = Object.entries(cc).sort((a, b) => b[1] - a[1]);
  const maxC = Math.max(1, ...cats.map(c => c[1]));
  const bars = (rows, max) => `<ul class="mbars">${rows.map(([label, n, sub]) => `<li><span class="mb-l">${label}${sub ? `<span class="xs muted">${sub}</span>` : ""}</span><span class="mb-t" aria-hidden="true"><span style="width:${Math.max(3, n / max * 100)}%"></span></span><span class="mb-n">${n}</span></li>`).join("")}</ul>`;
  const nUn = R.length - classified.length;
  const s1 = dsec("m-cats", "Most frequent mistake types", classified.length ? `Of the ${classified.length} classified ${classified.length === 1 ? "mistake" : "mistakes"}. A mistake can have more than one cause, so these can add up to more.` : "",
    `<div class="card pad stack" style="gap:12px">${cats.length ? bars(cats.map(([c, n]) => [esc(MCAT[c][1]), n, `${Math.round(n / classified.length * 100)}% of classified`]), maxC) : `<p class="small muted">None of these mistakes has a category yet.</p>`}
        ${nUn ? `<p class="small">${nUn} ${nUn === 1 ? "mistake is" : "mistakes are"} not classified. <button class="link" data-ma="unclass">Classify them</button></p>` : ""}</div>`);

  // By subject and by topic
  const cnt = (list, f) => { const m = new Map(); list.forEach(r => { const k = f(r); if (k) { const o = m.get(k) || { n: 0, cats: {} }; o.n++; r.cats.forEach(c => { o.cats[c] = (o.cats[c] || 0) + 1; }); m.set(k, o); } }); return [...m].sort((a, b) => b[1].n - a[1].n); };
  const topCats = o => { const t = Object.entries(o.cats).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([c]) => MCAT[c][1]); return t.length ? `Mostly ${t.join(", ").toLowerCase()}` : "Not classified"; };
  const bySubj = cnt(R, misSubj), byTopic = cnt(R, r => { const s = misSub(r); return s ? `${s.subject}|${s.topic}` : ""; });
  const topicName = k => { const [sid, n] = k.split("|"), t = subjById[sid] && subjById[sid].topics.find(x => String(x.number) === n); return `${esc(subjShort(sid))} · ${t ? `${t.number}. ${esc(t.name)}` : "Other"}`; };
  const s2 = `<div class="dnext">
      ${dsec("m-subj", "Mistakes by subject", "", `<div class="card pad">${bars(bySubj.map(([s, o]) => [esc(subjShort(s)), o.n, esc(topCats(o))]), bySubj[0][1].n)}</div>`)}
      ${dsec("m-topic", "Mistakes by topic", byTopic.length > 10 ? "The ten topics with the most mistakes." : "", `<div class="card pad">${bars(byTopic.slice(0, 10).map(([k, o]) => [topicName(k), o.n, esc(topCats(o))]), byTopic[0][1].n)}</div>`)}</div>`;

  // Recurring: the same question or part wrong more than once, and the same type of mistake in the same subtopic.
  const again = status.filter(s => s.l.length >= 2).sort((a, b) => b.l.length - a.l.length).slice(0, 8);
  const pairs = {}; R.forEach(r => { const s = misSub(r); if (s) r.cats.forEach(c => { const k = c + "|" + s.slug; pairs[k] = (pairs[k] || 0) + 1; }); });
  const pairList = Object.entries(pairs).filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const qLink = (r, text) => `<a class="dq" href="${qHref(r.id)}">${txt(text)}</a>`;
  const s3 = dsec("m-recur", "Recurring mistakes", "", `<div class="dnext">
      <div class="card pad"><h3 class="h2s">Wrong more than once</h3>${again.length ? `<ul class="dlist dql">${again.map(s => `<li><div class="stack" style="gap:2px;min-width:0">${qLink(s.r, qLabel(qById[s.r.id], s.r.part))}<span class="xs muted">${s.l.length} times · last ${whenTxt(s.l[s.l.length - 1].t).toLowerCase()}${s.fixed ? " · since corrected" : ""}</span></div></li>`).join("")}</ul>` : `<p class="small muted">No question has been wrong more than once.</p>`}</div>
      <div class="card pad"><h3 class="h2s">The same mistake in the same subtopic</h3>${pairList.length ? `<ul class="dlist">${pairList.map(([k, n]) => { const [c, sl] = k.split("|"), s = subBySlug[sl]; return `<li><span class="small"><b>${esc(MCAT[c][1])}</b> in <a class="link" href="#${esc(sl)}">${esc(s.name)}</a></span><span class="xs muted">${esc(subjShort(s.subject))} · ${n} times</span></li>`; }).join("")}</ul>` : `<p class="small muted">No mistake type has come up twice in the same subtopic${classified.length ? "" : " (classify some mistakes to see this)"}.</p>`}</div></div>`);

  // Previously incorrect, and corrected on a later attempt
  const open = status.filter(s => !s.fixed).sort((a, b) => b.r.t - a.r.t), fixed = status.filter(s => s.fixed).sort((a, b) => b.fixed - a.fixed);
  const practise = [...new Map(open.map(s => [s.r.id, qById[s.r.id]])).values()];
  const s4 = dsec("m-fix", "Previously incorrect and corrected", "A question or part counts as corrected once you get full marks on it after your last mistake.", `<div class="dnext">
      <div class="card pad stack" style="gap:10px;align-items:flex-start"><h3 class="h2s">Still to get right <span class="dcount">${open.length}</span></h3>${open.length ? `<ul class="dlist dql" style="align-self:stretch">${open.slice(0, 8).map(s => `<li><div class="stack" style="gap:2px;min-width:0">${qLink(s.r, qLabel(qById[s.r.id], s.r.part))}<span class="xs muted">${esc(subjShort(misSubj(s.r)))} · wrong ${s.l.length === 1 ? "once" : `${s.l.length} times`} · last ${whenTxt(s.r.t).toLowerCase()}</span></div></li>`).join("")}</ul>
        ${open.length > 8 ? `<p class="xs muted">And ${open.length - 8} more.</p>` : ""}<button class="btn btn-primary btn-sm" data-ma="practise">Practise ${practise.length > 20 ? "20 of them" : practise.length === 1 ? "it" : `these ${practise.length} questions`}</button>` : `<p class="small muted">Everything here has been corrected.</p>`}</div>
      <div class="card pad"><h3 class="h2s">Corrected on a later attempt <span class="dcount dc-ok">${fixed.length}</span></h3>${fixed.length ? `<ul class="dlist dql">${fixed.slice(0, 8).map(s => `<li><div class="stack" style="gap:2px;min-width:0">${qLink(s.r, qLabel(qById[s.r.id], s.r.part))}<span class="xs muted">Wrong ${s.l.length === 1 ? "once" : `${s.l.length} times`} · right ${whenTxt(s.fixed).toLowerCase()}</span></div></li>`).join("")}</ul>${fixed.length > 8 ? `<p class="xs muted">And ${fixed.length - 8} more.</p>` : ""}` : `<p class="small muted">None yet. Practise the ones still to get right.</p>`}</div></div>`);

  // Distractors: the wrong options chosen in multiple-choice questions.
  const dq = new Map();
  R.forEach(r => { const q = qById[r.id]; if (q.type !== "mcq" || !Number.isInteger(r.pick) || !q.options[r.pick]) return;
    const o = dq.get(r.id) || { r, q, picks: {}, n: 0, last: 0, why: [] }; o.picks[r.pick] = (o.picks[r.pick] || 0) + 1; o.n++; if (r.t >= o.last) { o.last = r.t; o.r = r; } if (r.why) o.why.push(r.why); dq.set(r.id, o); });
  const dl = [...dq.values()].sort((a, b) => b.n - a.n || b.last - a.last);
  const repeat = dl.filter(o => Object.values(o.picks).some(n => n >= 2)).length;
  const s5 = dsec("m-dist", "Wrong options you chose", dl.length ? `Multiple-choice questions where you picked a wrong option${repeat ? `. ${repeat} ${repeat === 1 ? "time" : "times"} you chose the same wrong option more than once` : ""}.` : "",
    dl.length ? `<div class="card pad"><ul class="dlist">${dl.slice(0, 8).map(o => `<li><div class="stack" style="gap:4px;min-width:0">${qLink(o.r, o.q.prompt)}
        ${Object.entries(o.picks).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<span class="small">You chose <b>${L(+k)}</b>: ${txt(o.q.options[+k])}${n > 1 ? ` <span class="mrep">${n} times</span>` : ""}</span>`).join("")}
        <span class="xs muted">Correct: ${L(o.q.answer)}. ${txt(o.q.options[o.q.answer])}</span>${o.why.length ? `<span class="xs">Your reason: “${txt(o.why[o.why.length - 1])}”</span>` : ""}</div></li>`).join("")}</ul>${dl.length > 8 ? `<p class="xs muted">And ${dl.length - 8} more.</p>` : ""}</div>`
    : `<p class="small muted dempty">No multiple-choice mistakes with these filters.</p>`);

  // History: every mistake, newest first, each editable.
  const hist = R.slice().reverse().filter(r => !mfil.only || !r.cats.length), shown = hist.slice(0, mfil.limit);
  const hItem = r => { const q = qById[r.id], s = misSub(r);
    return `<li class="card pad mh"><div class="stack" style="gap:2px;min-width:0">${qLink(r, qLabel(q, r.part))}
        <span class="xs muted">${esc(subjShort(misSubj(r)))}${s ? ` · Topic ${s.topic} · ${esc(s.name)}` : ""} · ${whenTxt(r.t)} · ${r.got}/${r.of}${r.src === "log" || r.src === "history" ? " · recorded before mistake analysis" : ""}</span>
        ${q.type === "mcq" && Number.isInteger(r.pick) ? `<span class="small">You chose ${L(r.pick)}: ${txt(q.options[r.pick] || "")}</span>` : ""}</div>${mpanelHtml(r, { status: false })}</li>`; };
  const s6 = dsec("m-hist", "Mistake history", "Every mistake is kept. Add or change categories and notes at any time.", `
      <label class="row small" style="gap:8px"><input type="checkbox" id="monly" ${mfil.only ? "checked" : ""}>Only show mistakes without a category</label>
      ${shown.length ? `<ul class="mhist">${shown.map(hItem).join("")}</ul>` : `<p class="small muted dempty">Every mistake here has a category.</p>`}
      ${hist.length > shown.length ? `<button class="btn btn-ghost btn-sm" data-ma="more">Show ${Math.min(20, hist.length - shown.length)} more of ${hist.length - shown.length}</button>` : ""}`);
  misPractise = practise.slice(0, 20);
  return notesHtml + filters + s0 + s1 + s2 + s3 + s4 + s5 + s6;
}
let misPractise = [];
function mistakesView(focusSel) {
  let body;
  try { body = misPageHtml(); }
  catch (err) {
    console.error(err);
    body = `<div class="card pad stack" role="alert" style="gap:12px;align-items:flex-start"><h2 class="h2s">The mistake analysis could not be worked out</h2>
        <p class="muted">Something in your saved mistakes did not make sense to this page. Nothing has been deleted. Try again, and if it keeps happening, please report it.</p>
        <div class="row"><button class="btn btn-primary" data-ma="retry">Try again</button><a class="link" href="${REPO}/issues/new">Report a problem</a></div></div>`;
  }
  app.innerHTML = `<div class="wrap w5 view stack-lg mis">${ltabs("mistakes")}<div class="stack" style="gap:12px"><h1 class="page-h1">Mistake analysis</h1>
      <p class="muted" style="max-width:44rem">Why you lose marks, not just which answers were wrong. Every mistake is recorded automatically with its subject and topic. Say what went wrong in as many categories as fit, or none.</p></div>
      <div id="mbody" class="stack-lg">${body}</div><p class="small muted">Your mistakes and notes are saved only in this browser. See <a class="link" href="#privacy">Privacy</a>.</p></div>`;
  typeset(app);
  const $ = s => app.querySelector(s), redo = sel => mistakesView(sel);
  const on = (sel, f) => { const el = $(sel); if (el) el.onchange = f; };
  on("#mrange", e => { mfil.range = e.target.value; mfil.limit = 20; redo("#mrange"); });
  on("#mfrom", e => { mfil.from = e.target.value; redo("#mfrom"); });
  on("#mto", e => { mfil.to = e.target.value; redo("#mto"); });
  on("#msubj", e => { mfil.subject = e.target.value; mfil.topic = ""; mfil.limit = 20; redo("#msubj"); });
  on("#mtopic", e => { mfil.topic = e.target.value; mfil.limit = 20; redo("#mtopic"); });
  on("#monly", e => { mfil.only = e.target.checked; mfil.limit = 20; redo("#monly"); });
  $("#mbody").onclick = e => {
    const b = e.target.closest("[data-ma]"); if (!b) return;
    const a = b.dataset.ma;
    if (a === "clear") { mfil = { ...mfil, range: "all", from: "", to: "", subject: "", topic: "", limit: 20 }; redo("#mrange"); }
    else if (a === "unclass") { mfil.only = true; mfil.limit = 20; redo("#monly"); const h = $("#m-hist"); if (h) h.scrollIntoView({ block: "start" }); }
    else if (a === "more") { const n = app.querySelectorAll(".mhist > li").length; mfil.limit += 20; redo(); const li = app.querySelectorAll(".mhist > li")[n]; if (li) { const l = li.querySelector("a"); if (l) l.focus(); } }
    else if (a === "retry") redo("h1");
    else if (a === "reset") { // replace the unreadable copy: import what is on the device, keeping this visit's mistakes
      const live = mis.m; restartMis(); importMistakes();
      live.forEach(r => { if (!misIdx.has(r.k)) { mis.m.push(r); misIdx.set(r.k, r); } misDirty.add(r.k); });
      mis.m.sort((x, y) => x.t - y.t); misDirty.add(""); flushMis(); redo("h1"); }
    else if (a === "practise" && misPractise.length) {
      app.innerHTML = `<div class="wrap w2 view stack-lg" style="gap:24px"><div class="stack" style="gap:4px"><button class="link" id="mback" style="align-self:flex-start">← Back to mistake analysis</button><h1 class="page-h1">Practise previous mistakes</h1></div><div id="quiz"></div></div>`;
      const back = () => { mistakesView("h1"); window.scrollTo(0, 0); };
      app.querySelector("#mback").onclick = back;
      runQuiz(app.querySelector("#quiz"), misPractise, { onBack: back, backLabel: "Back to mistake analysis", kind: "mis" });
      window.scrollTo(0, 0); const h = app.querySelector(".qprompt"); if (h) { h.tabIndex = -1; h.focus(); }
    }
  };
  if (focusSel) { const f = app.querySelector(focusSel); if (f) { if (f.matches("h1")) f.tabIndex = -1; f.focus(); } }
}

export { importMistakes, L, mpanelHtml, mpartHtml, ltabs, mistakesView };
