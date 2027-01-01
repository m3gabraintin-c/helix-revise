// Build a quiz (#custom).
import { subjects, subjById, hasMine, mySubjects, myIds, bank, examById, need, count } from "./data.js";
import { diffOf, esc, shuffle, app } from "./helpers.js";
import { groups } from "./subjects.js";
import { runQuiz } from "./quiz.js";
import { SHARE_MAX, shareUrl, shareBox } from "./share.js";

const selected = new Set(); let customSubj = null, cAll = false, cBands = new Set([0, 1, 2]), cEasyFirst = false;
const BANDS = [["Easy", "★1–2"], ["Medium", "★3"], ["Difficult", "★4–5"]];
const bandOf = id => { const df = diffOf(id); return df ? (df[0] <= 2 ? 0 : df[0] === 3 ? 1 : 2) : -1; };
// unrated questions only pass when every band is ticked
const inBands = q => cBands.size === 3 || cBands.has(bandOf(q.id));
function customView(bandArg) {
  if (bandArg != null) { cBands = new Set([bandArg]); cEasyFirst = false; }
  const myList = () => cAll ? subjects : mySubjects();
  if (!customSubj || !myList().some(s => s.id === customSubj)) { if (customSubj) selected.clear(); customSubj = myList()[0].id; }
  if (!need([customSubj], () => customView(bandArg))) return; // the pool sizes and the quiz need this subject's questions
  const sj = subjById[customSubj];
  const avail = sj.topics.map(t => ({ ...t, subtopics: t.subtopics.filter(s => count(s.slug)) })).filter(t => t.subtopics.length);
  const poolSize = () => [...selected].reduce((a, s) => a + bank[s].filter(inBands).length, 0);
  app.innerHTML = `<div class="wrap w3 view stack" style="gap:24px"><div class="stack" style="gap:4px"><h1 class="page-h1">Build your own quiz</h1><p class="muted">Choose a subject and the subtopics to mix together. Questions are shuffled each time.</p></div><div id="cbody" class="stack" style="gap:24px"></div></div>`;
  const body = app.querySelector("#cbody");
  function pick() {
    const keep = document.activeElement && body.contains(document.activeElement) ? document.activeElement.id : null;
    body.innerHTML = `<label class="stack small" style="gap:6px;font-weight:500" for="csubj">Subject<select class="subj-sel" id="csubj">${groups(myList()).map(g => `<optgroup label="${esc(g)}">${myList().filter(s => s.group === g).map(s => `<option value="${s.id}" ${s.id === customSubj ? "selected" : ""}>${esc(s.name)}</option>`).join("")}</optgroup>`).join("")}</select></label>${hasMine() ? `<label class="row small" style="gap:8px"><input type="checkbox" id="call" ${cAll ? "checked" : ""}>Show all subjects</label>` : ""}
      <div class="stack" style="gap:12px">${avail.map(t => {
      const all = t.subtopics.every(s => selected.has(s.slug));
      return `<fieldset class="pick"><legend class="sr">${esc(t.name)}</legend><label class="all"><input type="checkbox" id="t-${t.number}" data-all="${t.number}" ${all ? "checked" : ""}>${t.number}. ${esc(t.name)}</label>
          <div class="grid">${t.subtopics.map(s => `<label><input type="checkbox" id="s-${s.slug}" data-sub="${s.slug}" ${selected.has(s.slug) ? "checked" : ""}>${esc(s.name)}</label>`).join("")}</div></fieldset>`;
    }).join("")}</div>
      <fieldset class="pick"><legend class="small" style="font-weight:500">Difficulty</legend><div class="grid">${BANDS.map(([n, st], i) => `<label><input type="checkbox" id="band-${i}" data-band="${i}" ${cBands.has(i) ? "checked" : ""}>${n} <span class="xs muted">${st}</span></label>`).join("")}</div></fieldset>
      <label class="stack small" style="gap:6px;font-weight:500" for="corder">Order<select class="subj-sel" id="corder"><option value="mix">Mixed</option><option value="easy" ${cEasyFirst ? "selected" : ""}>Easiest first</option></select></label>
      <div class="dock">
        <span class="small muted" id="avail">${poolSize()} available</span><button class="btn btn-primary go" id="start" ${poolSize() ? "" : "disabled"}>Start quiz</button></div>`;
    const ca = body.querySelector("#call"); if (ca) ca.onchange = () => { cAll = ca.checked; if (!cAll && !myIds().has(customSubj)) { customView(); app.querySelector("#call")?.focus(); } else pick(); };
    body.querySelector("#csubj").onchange = e => { customSubj = e.target.value; selected.clear(); customView(); app.querySelector("#csubj")?.focus(); };
    body.querySelectorAll("[data-all]").forEach(c => c.onchange = () => { const t = avail.find(x => x.number === +c.dataset.all); t.subtopics.forEach(s => c.checked ? selected.add(s.slug) : selected.delete(s.slug)); pick(); });
    body.querySelectorAll("[data-sub]").forEach(c => c.onchange = () => { c.checked ? selected.add(c.dataset.sub) : selected.delete(c.dataset.sub); pick(); });
    body.querySelectorAll("[data-band]").forEach(c => c.onchange = () => { c.checked ? cBands.add(+c.dataset.band) : cBands.delete(+c.dataset.band); pick(); });
    body.querySelector("#corder").onchange = e => { cEasyFirst = e.target.value === "easy"; };
    if (keep && document.getElementById(keep)) document.getElementById(keep).focus();
    body.querySelector("#start").onclick = () => {
      let qs = shuffle([...selected].flatMap(s => bank[s]).filter(inBands)); // the whole pool: runQuiz cuts it into sprints
      if (cEasyFirst) qs = qs.map((q, i) => [q, i]).sort((a, b) => ((diffOf(a[0].id) || [6])[0] - (diffOf(b[0].id) || [6])[0]) || a[1] - b[1]).map(x => x[0]);
      body.innerHTML = `<div class="stack"><button class="link" id="back" style="align-self:flex-start">← Change selection</button><div id="quiz"></div></div>`;
      body.querySelector("#back").onclick = pick;
      const shareIds = qs.map(q => q.id).filter(id => !examById[id]);
      const sb = shareBox("Share this quiz", shareUrl(shareIds), null, { title: "Helix Revise quiz", url: shareUrl(shareIds) });
      sb.insertAdjacentHTML("afterbegin", `<p class="small muted" style="text-align:center">Shared links hold up to ${SHARE_MAX} questions${shareIds.length > SHARE_MAX ? `, so only the first ${SHARE_MAX} of these are included` : ""}.</p>`);
      body.querySelector(".stack").append(sb);
      runQuiz(body.querySelector("#quiz"), qs, { onBack: pick, backLabel: "Back to Build a quiz", kind: "mix", ref: customSubj, sprint: true, ordered: cEasyFirst });
      const first = body.querySelector(".qprompt"); if (first) { first.tabIndex = -1; first.focus(); }
    };
  }
  pick();
}

export { customView };
