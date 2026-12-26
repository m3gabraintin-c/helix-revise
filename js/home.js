// Home page: the Today card, streak, goal, weak spots and sprints.
import {
  subjects, subjById, hasMine, mySubjects, myIds, bank, qById, slugOfQ, ready, ensureSubjects, need, subBySlug, count, totalQs,
  subCount
} from "./data.js";
import { recordSids, mis } from "./mistakes.js";
import { esc, shuffle, app, bar } from "./helpers.js";
import { progress } from "./progress.js";
import { nowS, act } from "./activity.js";
import { groupedGrids } from "./subjects.js";
import { DAY, dayStart, isSyllabus, subjShort } from "./format.js";
import { planSummaryHtml } from "./plan.js";
import { dashData, dashQuiz } from "./dash-data.js";
import { backupNote } from "./backup-note.js";

// ---- views ----
// Dune grass on a misty shoreline. Stems: [baseX, tipX, tipY, bend, headLength, opacity]
function shoreSvg() {
  const stems = [
    [250, 268, 92, -10, 28, .55], [300, 318, 120, 8, 24, .5], [340, 352, 104, -6, 26, .55],
    [120, 96, 150, 12, 26, .6], [205, 190, 138, -8, 24, .6],
    [70, 52, 196, 10, 30, .95], [150, 168, 170, -14, 32, 1], [230, 246, 182, 6, 30, .95],
    [330, 316, 150, 12, 34, 1], [380, 372, 186, -6, 28, .9],
  ];
  const r = n => Math.round(n * 10) / 10;
  const g = stems.map(([bx, tx, ty, bend, len, op]) => {
    const cx = (bx + tx) / 2 + bend, cy = (300 + ty) / 2;
    const ang = Math.atan2(tx - cx, cy - ty);
    const hx = tx + Math.sin(ang) * len * .55, hy = ty - Math.cos(ang) * len * .55;
    const deg = r(ang * 180 / Math.PI);
    return `<g class="stem" style="transform-origin:${bx}px 300px" opacity="${op}">
        <path d="M${bx} 300 Q${r(cx)} ${r(cy)} ${tx} ${ty}" fill="none" stroke="var(--ink)" stroke-opacity=".9" stroke-width="1.4" stroke-linecap="round"/>
        <ellipse cx="${r(hx)}" cy="${r(hy)}" rx="${r(len * .2)}" ry="${r(len * .62)}" transform="rotate(${deg} ${r(hx)} ${r(hy)})" fill="var(--grass)" stroke="var(--ink)" stroke-width="1"/>
        <ellipse cx="${r(hx)}" cy="${r(hy)}" rx="${r(len * .08)}" ry="${r(len * .5)}" transform="rotate(${deg} ${r(hx)} ${r(hy)})" fill="var(--surface)" opacity=".35"/></g>`;
  }).join("");
  const blades = [40, 90, 110, 180, 260, 290, 360].map((x, k) => `<path d="M${x} 300 Q${x + (k % 2 ? 14 : -12)} 250 ${x + (k % 2 ? 26 : -22)} ${232 + (k * 7) % 30}" />`).join("");
  return `<svg viewBox="0 0 400 300" role="img" aria-label="Dune grass swaying above a misty beach">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--bg)"/><stop offset="1" stop-color="var(--bg)"/></linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--grass)" stop-opacity=".55"/><stop offset="1" stop-color="var(--bg)"/></linearGradient>
        <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--surface-2)"/><stop offset="1" stop-color="var(--bg)"/></linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#sky)"/>
      <path d="M0 128 Q120 118 240 124 T400 120 V190 H0 Z" fill="url(#sea)"/>
      <g fill="none" stroke="var(--ink)" stroke-linecap="round" opacity=".85">
        <path d="M10 150 Q90 144 170 150 T330 148" stroke-width="2"/>
        <path d="M60 166 Q150 160 240 167 T400 164" stroke-width="2.5"/>
        <path d="M0 180 Q100 175 200 181 T400 178" stroke-width="3"/>
      </g>
      <path d="M0 186 Q140 180 260 188 T400 184 V300 H0 Z" fill="url(#sand)"/>
      <g fill="none" stroke="var(--ink)" stroke-width="1.2" opacity=".7">${blades}</g>
      ${g}
    </svg>`;
}
function home() {
  app.innerHTML = `<div class="wrap w5 view stack-lg"><div id="cont"></div><div id="bnote"></div><div class="hero-wrap"><div class="hero">
      <span class="call">VCE Units 1–4</span>
      <h1>Revise one quiz at a time.</h1>
      <p class="lead">Self-marking quizzes for ${subjects.length} subjects across VCE Units 1–4, organised by topic, with your progress saved on your device.</p>
      <div class="row"><a class="btn btn-primary btn-lg" href="#topics">Choose a subject</a><a class="btn btn-ghost btn-lg" href="#custom">Build a quiz</a></div>
      <p class="small muted">Free · No sign-up · ${subCount} subtopics · ${totalQs.toLocaleString("en-AU")} questions</p>
    </div><div class="shore">${shoreSvg()}</div></div>
    ${hasMine() ? "" : `<section class="card pad row" id="mypr" aria-labelledby="mypr-h" style="justify-content:space-between"><h2 class="h2s" id="mypr-h">Choose your subjects to see only what you study</h2><span class="row"><a class="btn btn-primary" href="#settings">Choose subjects</a><button class="btn btn-ghost" id="mypx">Dismiss</button></span></section>`}
    ${groupedGrids(mySubjects())}${hasMine() ? `<a class="link" href="#topics">Show all subjects →</a>` : ""}</div>`;
  let hid = false; try { hid = !!localStorage.getItem("helix-subjects-prompt-v1"); } catch {}
  const pr = app.querySelector("#mypr"); if (pr && hid) pr.remove();
  else if (pr) pr.querySelector("#mypx").onclick = () => { try { localStorage.setItem("helix-subjects-prompt-v1", "1"); } catch {} pr.remove(); app.querySelector(".hero a").focus(); };
  todayCard(app.querySelector("#cont"));
  backupNote(app.querySelector("#bnote"));
}
/* <streak> */
// counts: { day number: questions answered that day }. Days run from the first one with answers up to yesterday, then today
// if it is met. A missed day is forgiven (the "free day") when no other day was missed in the 7 days before it; otherwise the streak ends.
// Today never breaks a streak: until it is met, the streak shows up to yesterday.
const streakOf = (counts, goal, today) => {
  let streak = 0, free = -Infinity;
  for (let d = Math.min(today, ...Object.keys(counts).map(Number)); d < today; d++) {
    if ((counts[d] || 0) >= goal) streak++;
    else if (streak) { if (d - free >= 7) free = d; else { streak = 0; free = -Infinity; } }
  }
  const met = (counts[today] || 0) >= goal;
  if (met) streak++;
  return { streak, met, today: counts[today] || 0, free: streak > 0 && today - free < 7 };
};
/* </streak> */
const GOAL_KEY = "helix-goal-v1";
const getGoal = () => { try { const v = +localStorage.getItem(GOAL_KEY); if ([5, 10, 20].includes(v)) return v; } catch {} return 10; };
// Whole questions answered per local day (a multi-part question counts once).
const dayCounts = () => { const c = {}; for (const r of act.a) if (r[2] <= 0) { const k = Math.round(dayStart(r[0]) / DAY); c[k] = (c[k] || 0) + 1; } return c; };
const MIN_WEAK_N = 10;
const mySlugs = () => mySubjects().flatMap(sj => sj.topics.flatMap(t => t.subtopics)).filter(s => count(s.slug) && isSyllabus(s.slug)).map(s => s.slug);
// Up to n questions from the weakest subtopics in My subjects: Beginning or Developing ones, ones with too little data but low accuracy,
// and ones with 2 or more recorded mistakes. Weakest first, one question from each in turn; within a subtopic, questions last answered
// wrongly come first, then untried ones, then ones last answered right more than 3 days ago (newer right answers are left out).
function weakSpots(d, n, skip = new Set()) {
  if (d.n < MIN_WEAK_N) return [];
  const mine = myIds(), now = nowS(), weak = new Map(), nMis = {};
  for (const [sl, r] of Object.entries(d.m.subs)) if (isSyllabus(sl) && mine.has(subBySlug[sl].subject)) {
    if (r.level === "Beginning" || r.level === "Developing") weak.set(sl, r.M);
    else if (!r.sufficient && r.nAttempts && d.subs[sl] && d.subs[sl].pct < .5) weak.set(sl, d.subs[sl].pct * 100);
  }
  for (const r of mis.m) if (isSyllabus(r.slug) && mine.has(subBySlug[r.slug].subject)) nMis[r.slug] = (nMis[r.slug] || 0) + 1;
  for (const sl in nMis) if (nMis[sl] >= 2 && !weak.has(sl)) weak.set(sl, 45);
  const rows = d.qRows;
  const lists = [...weak].sort((a, b) => a[1] - b[1]).map(([sl]) => {
    const t = [[], [], []];
    for (const q of bank[sl] || []) { if (skip.has(q.id)) continue; const rs = rows(q);
      if (rs.some(r => r[4] < r[5])) t[0].push(q); else if (!rs.length) t[1].push(q); else if (Math.max(...rs.map(r => r[0])) < now - 3 * DAY) t[2].push(q); }
    return t.flatMap(shuffle);
  });
  const out = [], seen = new Set(skip);
  for (let i = 0; out.length < n && lists.some(l => i < l.length); i++) for (const l of lists) if (i < l.length && out.length < n && !seen.has(l[i].id)) { out.push(l[i]); seen.add(l[i].id); }
  return out;
}
// The Weak spots button, or why it is not there and a 5-question sprint instead. data-act="weak" / "sprint" are wired by the page.
const weakBlock = (d, qs) => qs.length ? `<button class="btn btn-ghost" data-act="weak">Weak spots quiz (${qs.length} questions)</button>`
  : `<p class="small muted">${d.n >= MIN_WEAK_N ? "No weak spots to practise right now. Nice work." : `Weak spots needs about ${MIN_WEAK_N} answers to work from, and you have ${d.n} so far. A short sprint is a good start.`}</p><button class="btn btn-ghost" data-act="sprint">Start a 5-question sprint</button>`;
// A 5-question sprint in the subtopic last practised (or the first one in My subjects).
function startSprint(toHome) {
  const all = mySlugs(), last = act.a.length ? act.a[act.a.length - 1][3] : "", sl = all.includes(last) ? last : all[0];
  if (sl && need([subBySlug[sl].subject], () => startSprint(toHome))) dashQuiz(`Sprint: ${subBySlug[sl].name}`, shuffle(bank[sl]).slice(0, 5), "sub", sl, toHome);
}
// Today's mix: up to 5 due for revision, 4 weak spots, and 3 from the next untried subtopic after the last one practised.
function todayPlan(d) {
  const mine = myIds(), inMine = q => { const h = slugOfQ[q.id] && subBySlug[slugOfQ[q.id]], sid = h ? h.subject : q.subject; return !sid || mine.has(sid); };
  const due = d.due.filter(inMine).slice(0, 5), seen = new Set(due.map(q => q.id));
  const weak = weakSpots(d, 4, seen); weak.forEach(q => seen.add(q.id));
  const all = mySlugs().filter(sl => bank[sl]), at = all.indexOf(act.a[act.a.length - 1][3]) + 1;
  const next = [...all.slice(at), ...all.slice(0, at)].find(sl => !d.subs[sl] && !progress[sl]);
  const fresh = next ? shuffle(bank[next]).filter(q => !seen.has(q.id)).slice(0, 3) : [];
  const why = [due.length && `${due.length} due for revision`, weak.length && `${weak.length} ${weak.length === 1 ? "weak spot" : "weak spots"}`, fresh.length && `new: ${subBySlug[next].name}`].filter(Boolean).join(" · ");
  return { qs: [...due, ...weak, ...fresh], why };
}
// The Today card at the top of the home page: one session, the daily goal and streak, and a way back to the last subtopic.
// dashData also works out mastery, so with a history it runs after the page has drawn, as the dashboard does.
function todayCard(host) {
  const g = getGoal(), wire = acts => { host.onclick = e => { const b = e.target.closest("[data-act]"); if (b && acts[b.dataset.act]) acts[b.dataset.act](); }; };
  const goalLink = `<a class="link small" href="#settings">Change goal</a>`;
  if (!act || !act.a.length) {
    const sj = mySubjects()[0];
    host.innerHTML = `<section class="card pad stack" style="gap:12px" aria-labelledby="today-h"><h2 class="section-h" id="today-h">Today</h2>
        <p>Welcome! Start with a short sprint, and this card will plan your revision from there.</p>
        <div class="row"><button class="btn btn-primary btn-lg" data-act="sprint">Start with a 5-question sprint</button>${hasMine() ? "" : `<a class="btn btn-ghost" href="#settings">Choose your subjects</a>`}</div>
        <p class="small muted">${sj ? `In ${esc(sj.name)}. ` : ""}Daily goal: answer ${g} questions a day. ${goalLink}</p>${planSummaryHtml()}</section>`;
    return wire({ sprint: () => startSprint(true) });
  }
  const draw = () => {
    if (!host.isConnected) return;
    if (!act.a.length) return todayCard(host); // another tab deleted the history while the plan was loading
    const d = dashData(), { qs, why } = todayPlan(d), st = streakOf(dayCounts(), g, Math.round(dayStart(nowS()) / DAY)), wq = weakSpots(d, 10);
    const last = act.a[act.a.length - 1], slug = slugOfQ[last[1]], s = slug && bank[slug] && subBySlug[slug];
    // Due for review, per subject: My subjects first, in site order.
    const mine = myIds(), dueSubs = subjects.map(x => x.id).filter(sid => d.dueBy[sid] && (!hasMine() || mine.has(sid)));
    const dueHtml = dueSubs.length ? `<div class="stack" style="gap:6px"><h3 class="h2s">Due for review</h3><ul class="dlist">${dueSubs.map(sid => { const n = d.dueBy[sid].length;
      return `<li><span class="small">${esc(subjShort(sid))}: <b>${n}</b> ${n === 1 ? "question" : "questions"}</span><button class="btn btn-ghost btn-sm" data-act="rev-${esc(sid)}">Review ${n > 20 ? "20" : n === 1 ? "it" : n}<span class="sr-only"> in ${esc(subjById[sid].name)}</span></button></li>`; }).join("")}</ul></div>` : "";
    host.innerHTML = `<section class="card pad stack" style="gap:12px" aria-labelledby="today-h"><div class="row" style="justify-content:space-between;gap:4px 12px"><h2 class="section-h" id="today-h">Today</h2>
        <span class="small">${st.streak ? `${st.streak}-day streak${st.free ? " (free day used)" : ""}` : "No streak yet. Meet today's goal to start one."}</span></div>
        ${qs.length ? `<p class="small muted">${esc(why)}</p><div class="row"><button class="btn btn-primary btn-lg" data-act="today">Start today's session</button>${s ? `<a class="link" href="#${slug}">Continue: ${esc(s.name)}</a>` : ""}</div>`
        : `<p class="small muted">Nothing is due and there is nothing new in My subjects to start.</p>${s ? `<div class="row"><a class="btn btn-primary" href="#${slug}">Continue: ${esc(s.name)}</a></div>` : ""}`}
        <div class="stack" style="gap:4px">${bar(Math.min(1, st.today / g), "Today's goal")}<p class="small">${Math.min(st.today, g)} of ${g} questions${st.met ? ". Today's goal is met. Nicely done." : ""} ${goalLink}</p></div>
        ${planSummaryHtml()}${dueHtml}<div class="row">${weakBlock(d, wq)}</div></section>`;
    const review = Object.fromEntries(dueSubs.map(sid => [`rev-${sid}`, () => dashQuiz(`Review: ${subjById[sid].name}`, d.dueBy[sid].slice(0, 20).map(id => qById[id]), "due", sid, true)]));
    wire({ today: () => dashQuiz("Today's session", qs, "today", "", true), weak: () => dashQuiz("Weak spots", wq, "weak", "", true), sprint: () => startSprint(true), ...review });
  };
  // Today's plan reads the student's history and, when they chose subjects, those subjects' questions.
  const start = () => {
    if (!host.isConnected) return;
    const ids = [...recordSids(), ...(hasMine() ? mySubjects().map(x => x.id) : [])];
    if (ids.every(id => ready[id])) return draw();
    host.innerHTML = `<section class="card pad" aria-busy="true"><p class="small muted" role="status">Loading your plan…</p></section>`;
    ensureSubjects(ids).then(draw, () => {
      if (!host.isConnected) return;
      host.innerHTML = `<section class="card pad stack" style="gap:8px" role="alert"><p class="small">Your plan could not load.</p><div class="row"><button class="btn btn-ghost" type="button" id="tretry">Try again</button></div></section>`;
      host.querySelector("#tretry").onclick = start;
    });
  };
  setTimeout(start, 0);
}

export { home, GOAL_KEY, getGoal, weakSpots, weakBlock, startSprint };
