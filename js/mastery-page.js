// Mastery page (#mastery).
import { subjects, subjById, subBySlug } from "./data.js";
import { esc, app } from "./helpers.js";
import { QTYPES } from "./question-info.js";
import { MasteryEngine } from "./mastery-engine.js";
import { subjShort, pct } from "./format.js";
import { MCFG, masteryNow, snaps, snapBefore, changeTxt, LEVEL_CLASS } from "./mastery.js";
import { dsec } from "./dashboard.js";

// ---- topic mastery page (#mastery): how it is worked out, and every subtopic's figures ----
let mpSubj = "";
function masteryView() {
  const m = masteryNow(), c = MCFG, w = c.weights, pc = x => Math.round(x * 100);
  const practised = Object.entries(m.subs).filter(([sl]) => subBySlug[sl]);
  const sids = [...new Set(practised.map(([sl]) => subBySlug[sl].subject))].sort((a, b) => subjects.indexOf(subjById[a]) - subjects.indexOf(subjById[b]));
  if (mpSubj && !sids.includes(mpSubj)) mpSubj = "";
  const sid = mpSubj || sids[0] || "";
  const old = snapBefore(7);
  const n0 = x => x == null ? "—" : String(Math.round(x));
  const rows = practised.filter(([sl]) => subBySlug[sl].subject === sid).sort((a, b) => subBySlug[a[0]].topic - subBySlug[b[0]].topic || (b[1].M || 0) - (a[1].M || 0));
  const row = ([sl, r]) => { const s = subBySlug[sl], sh = MasteryEngine.show(r), then = old && old[1].s[sl];
    const types = Object.entries(r.types).map(([t, v]) => `${QTYPES[t] ? QTYPES[t][0] : t} ${pct(v.got, v.of)}% (${v.n})`).join(", ");
    return `<tr><th scope="row"><a class="link" href="#${esc(sl)}">${esc(s.name)}</a><span class="xs muted">Topic ${s.topic} · ${r.nQuestions} ${r.nQuestions === 1 ? "question" : "questions"}${types ? ` · ${esc(types)}` : ""}</span></th>
        <td>${sh ? `<b>${sh.value}</b><span class="xs muted">${sh.lo}–${sh.hi}</span>` : `<span class="xs muted">Not enough data</span>`}</td>
        <td>${r.level ? `<span class="lv ${LEVEL_CLASS[r.level]}">${r.level}</span>${r.capped ? `<span class="xs muted">needs a delayed check</span>` : ""}` : "—"}</td>
        <td>${n0(r.P)}</td><td>${n0(r.R)}</td><td>${r.D == null ? `<span class="muted" title="No difficulty ratings yet">—</span>` : n0(r.D)}</td><td>${n0(r.K)}</td>
        <td>${r.recent == null ? "—" : pc(r.recent) + "%"} / ${pc(r.historical || 0)}%</td><td>${r.sufficient ? r.reliability : "—"}</td>
        <td class="xs">${r.sufficient && then ? esc(changeTxt(r.M, then[0], old[0])) : "—"}</td></tr>`; };
  const subjTrend = sj => { const pts = snaps.filter(x => x[1].j && x[1].j[sj]).slice(-12); if (pts.length < 2) return "";
    const vals = pts.map(x => x[1].j[sj][0]), W = 160, H = 36, xs = i => 4 + i * (W - 8) / (pts.length - 1), ys = v => H - 4 - v / 100 * (H - 8);
    return `<svg class="spark" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Mastery over the last ${pts.length} snapshots, from about ${Math.round(vals[0] / 5) * 5} to about ${Math.round(vals[vals.length - 1] / 5) * 5}"><polyline points="${vals.map((v, i) => `${xs(i).toFixed(1)},${ys(v).toFixed(1)}`).join(" ")}" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/><circle cx="${xs(vals.length - 1).toFixed(1)}" cy="${ys(vals[vals.length - 1]).toFixed(1)}" r="2.5" fill="var(--ink)"/></svg>`; };
  const g = sid ? m.subject(sid) : null, rd = sid ? m.readiness(sid) : null;
  app.innerHTML = `<div class="wrap w5 view stack-lg prose-wide">
      <div class="stack" style="gap:12px"><a class="link" href="#dashboard">← Dashboard</a><h1 class="page-h1">Topic mastery</h1>
        <p class="muted" style="max-width:44rem">An estimate of how well you understand each subtopic, from your answers on this device. It is an estimate with a range, not an exact measurement, and it only appears once there is enough evidence.</p></div>
      ${dsec("mp-yours", "Your subtopics", "", sids.length ? `
        <div class="row" style="gap:12px 24px;align-items:flex-end"><label class="stack small" style="gap:4px;font-weight:600">Subject<select class="subj-sel" id="mpsubj">${sids.map(s => `<option value="${esc(s)}" ${s === sid ? "selected" : ""}>${esc(subjShort(s))}</option>`).join("")}</select></label>
          <div class="stack" style="gap:2px"><span class="small"><b>Mastery</b> ${g && g.M != null ? `about ${Math.floor(g.M / 5) * 5}, from ${g.rated} rated ${g.rated === 1 ? "subtopic" : "subtopics"}` : "not rated yet"}</span>
            <span class="small"><b>Exam readiness</b> ${rd ? (rd.coveredWeight ? `about ${Math.floor(rd.score / 5) * 5}${rd.pace != null ? `, ${Math.round(rd.pace * 100)}% of answers on pace` : ""}` : "not rated yet") : "no external exam"}</span></div>${subjTrend(sid)}</div>
        <div class="tscroll"><table class="rtab mtab"><thead><tr><th scope="col">Subtopic</th><th scope="col">Mastery</th><th scope="col">Level</th><th scope="col" title="Performance">P</th><th scope="col" title="Delayed retention">R</th><th scope="col" title="Difficulty-adjusted">D</th><th scope="col" title="Consistency">K</th><th scope="col">Recent / all-time accuracy</th><th scope="col">Reliability</th><th scope="col">Change</th></tr></thead>
          <tbody>${rows.map(row).join("")}</tbody></table></div>
        <p class="xs muted">P, R, D and K are on a 0 to 100 scale; "—" means no data for that part yet. Recent accuracy covers the last ${c.recentDays} days. Change compares with your snapshot from at least a week ago.</p>`
      : `<p class="small muted dempty">Answer some questions and your subtopics appear here.</p>`)}
      ${dsec("mp-how", "How mastery is calculated", "", `<div class="card pad stack mhow" style="gap:14px">
        <p>Mastery combines four parts, each on a 0 to 100 scale:</p>
        <p class="mformula">Mastery = ${pc(w.P)}% × P + ${pc(w.R)}% × R + ${pc(w.D)}% × D + ${pc(w.K)}% × K</p>
        <dl class="mdefs">
          <dt>P: performance</dt><dd>Your accuracy on the subtopic's questions. Recent answers count more: an answer's weight halves every ${c.halfLifeDays} days. Each different question counts once. Repeating a question adds only a little extra weight (${pc(c.repeatBonus)}% per repeat, for at most ${c.maxRepeatBonus} repeats), so drilling one question cannot inflate your score. A question counts for at most ${c.maxMarksWeight} marks, so one long question cannot outweigh the rest.</dd>
          <dt>R: delayed retention</dt><dd>Your accuracy when you come back to the subtopic after at least ${c.retentionGapDays} days away. This shows what you remember, not just what you can do straight after practising. It is kept apart from your immediate accuracy.</dd>
          <dt>D: difficulty-adjusted performance</dt><dd>P, moved up when your questions were harder than a typical question (one that ${pc(c.refSuccess)}% of students get right) and down when they were easier. It uses the questions' difficulty ratings. Until the site has them, D is left out.</dd>
          <dt>K: consistency</dt><dd>The share of your practice days in the subtopic that went well (${pc(c.goodDay)}% or more, counting days with at least ${c.minDayMarks} marks). It needs at least two practice days.</dd>
        </dl>
        <p><b>Small samples.</b> Every part is smoothed with a Bayesian prior: it starts as if you had already answered ${c.priorStrength} marks at ${pc(c.priorMean)}%, and your own answers take over as they add up. So three right answers in a row give about ${Math.round((3 + c.priorMean * c.priorStrength) / (3 + c.priorStrength) * 100)}, not 100.</p>
        <p><b>Missing parts.</b> If a part has no data yet (no delayed attempts, no ratings, or only one practice day), it is left out and the other weights are scaled up, rather than counting it as zero.</p>
        <p><b>Confidence.</b> Before answering a multiple-choice or written question, you can say how sure you are. A right answer you say you guessed counts as ${pc(c.guessCredit)}% right.</p>
        <p><b>Not enough data.</b> A subtopic gets no score until you have answered at least ${c.minQuestions} different questions worth ${c.minMarks} marks. One right answer is never treated as mastery.</p>
        <p><b>Ranges and levels.</b> Scores are shown to the nearest 5 with a likely range, which narrows as evidence grows. The levels are Beginning (under 40), Developing (40 to 59), Secure (60 to 79) and Mastered (80 or more). Mastered also needs a delayed check (R of ${c.masteredNeedsRetention} or more) and at least moderate reliability; otherwise the subtopic stays at Secure. Reliability is low until you have answered 6 different questions and come back after a gap. It is good from 12 questions, 3 delayed attempts and 3 practice days.</p>
        <p><b>Mastery is not exam readiness.</b> Mastery is about the subtopics you have practised. Exam readiness covers the whole course: every examinable subtopic counts by how often it comes up in the exam, a subtopic you have not shown counts as 0, and answering within ${c.paceSlack} times the estimated time moves readiness by up to 15%. Units 1 and 2 have no external exam, so they show mastery only.</p>
        <p><b>Updates and history.</b> Mastery is worked out again after every answer. A snapshot is saved once a day, so the dashboard can show how you have improved.</p>
        <p class="small muted">Everything is worked out in your browser from your own answers, and nothing is sent anywhere. This is a simple, open statistical model, not machine learning. The weights and thresholds are set in one place in the site's code (<code>MASTERY_CONFIG</code>).</p></div>`)}
    </div>`;
  const sel = app.querySelector("#mpsubj"); if (sel) sel.onchange = e => { mpSubj = e.target.value; masteryView(); app.querySelector("#mpsubj").focus(); };
}

export { masteryView };
