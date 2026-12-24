// Per-subject stats page (#stats-<subjectId>).
import { hiddenSlug, subjById, subBySlug } from "./data.js";
import { esc, app } from "./helpers.js";
import { nowS, act } from "./activity.js";
import { subjShort } from "./format.js";

/* <subject-stats> */
// Per-subtopic accuracy and attempts over a window of days, from helix-activity-v1 rows [time, id, part, slug, got, of, ...].
// An attempt is one marked question or part; accuracy is marks gained over marks available (null with no attempts).
const STATS_DAY = 86400;
function subtopicStats(rows, slugs, now, days) {
  const from = now - days * STATS_DAY, want = new Set(slugs), out = {};
  for (const sl of slugs) out[sl] = { attempts: 0, got: 0, of: 0, acc: null };
  for (const r of rows) {
    if (r[0] < from || r[0] > now || !want.has(r[3])) continue;
    const o = out[r[3]]; o.attempts++; o.got += r[4]; o.of += r[5];
  }
  for (const sl of slugs) { const o = out[sl]; o.acc = o.of ? o.got / o.of : null; }
  return out;
}
// The n weakest practised subtopics: lowest accuracy first, needing minAttempts in the window. Ties go to the subtopic with
// more attempts (better evidence), then syllabus order.
function weakestSubtopics(stats, slugs, n = 3, minAttempts = 3) {
  return slugs.map((sl, i) => ({ slug: sl, i, ...stats[sl] })).filter(x => x.attempts >= minAttempts)
    .sort((a, b) => a.acc - b.acc || b.attempts - a.attempts || a.i - b.i).slice(0, n).map(x => x.slug);
}
/* </subject-stats> */
const STATS_WINDOWS = [7, 30];
function statsView(sid, days) {
  const sj = subjById[sid];
  days = STATS_WINDOWS.includes(days) ? days : 7;
  const topics = sj.topics.map(t => ({ ...t, subs: t.subtopics.filter(s => !hiddenSlug(s.slug)) })).filter(t => t.subs.length);
  const slugs = topics.flatMap(t => t.subs.map(s => s.slug)), now = nowS();
  const st = subtopicStats(act.a, slugs, now, days), month = days === 30 ? st : subtopicStats(act.a, slugs, now, 30);
  const weak = weakestSubtopics(month, slugs);
  const pct = v => `${Math.round(v * 100)}%`;
  const tot = slugs.reduce((a, sl) => ({ attempts: a.attempts + st[sl].attempts, got: a.got + st[sl].got, of: a.of + st[sl].of }), { attempts: 0, got: 0, of: 0 });
  const row = s => { const o = st[s.slug]; return `<li class="srow"><a href="#${s.slug}" class="sname">${esc(s.name)}</a>
        <span class="snum">${o.attempts ? `${pct(o.acc)} · ${o.attempts} ${o.attempts === 1 ? "attempt" : "attempts"}` : "No attempts"}</span>
        <div class="mbar" aria-hidden="true"><span style="width:${o.attempts ? Math.round(o.acc * 100) : 0}%"></span></div></li>`; };
  const groups = topics.map(t => { const done = t.subs.filter(s => st[s.slug].attempts); if (!done.length) return "";
    return `<section class="stack" style="gap:8px"><h3 class="h2s">${t.number}. ${esc(t.name)}</h3><ul class="slist">${done.map(row).join("")}</ul></section>`; }).join("");
  const idle = slugs.filter(sl => !st[sl].attempts).length;
  app.innerHTML = `<div class="wrap w3 view stack-lg">
      <div class="stack" style="gap:12px"><a class="link" href="#s-${sid}">← ${esc(sj.name)}</a>
        <h1 class="page-h1">${esc(subjShort(sid))} stats</h1>
        <p class="muted">Accuracy is the marks you got out of the marks available. An attempt is one marked question or part. From the questions you answer on this device.</p>
        <div class="seg" role="group" aria-label="Period">${STATS_WINDOWS.map(d => `<a class="pill-btn${d === days ? " on" : ""}" href="#stats-${sid}${d === 7 ? "" : "?days=" + d}"${d === days ? ' aria-current="true"' : ""}>Last ${d} days</a>`).join("")}</div></div>
      <section class="stack" style="gap:8px" aria-labelledby="weak-h"><h2 id="weak-h" class="section-h">Weakest subtopics, last 30 days</h2>
        ${weak.length ? `<ol class="slist">${weak.map(sl => `<li class="srow"><span class="sname">${esc(subBySlug[sl].name)}</span><span class="snum">${pct(month[sl].acc)} · ${month[sl].attempts} attempts</span>
          <a class="btn btn-primary" href="#${sl}">Practise<span class="sr-only"> ${esc(subBySlug[sl].name)}</span></a></li>`).join("")}</ol>`
        : `<p class="muted">Answer at least 3 questions in a subtopic to see it here.</p>`}</section>
      <section class="stack" style="gap:16px" aria-labelledby="all-h"><h2 id="all-h" class="section-h">By subtopic, last ${days} days</h2>
        ${tot.attempts ? `<p class="small">${pct(tot.got / tot.of)} overall · ${tot.attempts} ${tot.attempts === 1 ? "attempt" : "attempts"}</p>${groups}` : `<p class="muted">No questions answered in ${esc(sj.name)} in the last ${days} days.</p>`}
        ${tot.attempts && idle ? `<p class="small muted">${idle} ${idle === 1 ? "subtopic" : "subtopics"} not practised in this period.</p>` : ""}</section></div>`;
}

export { statsView };
