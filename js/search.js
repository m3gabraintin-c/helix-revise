// Question search page (#search).
import { subjects, subjById, mySubjects, bank, qById, exams, ready, ensureSubjects, subBySlug } from "./data.js";
import { esc, txt, app } from "./helpers.js";
import { typeset } from "./maths.js";
import { shareEncode } from "./share.js";

/* <qsearch> */
// Question search. qsNorm lowercases and turns maths markup and punctuation into spaces. qsEntry makes one searchable
// record per question (its prompt or title, options and info and part text). qsFind returns matching records, best first:
// an exact id, then ids starting with the query, then text matches where every word in the query appears.
const qsNorm = s => " " + String(s || "").toLowerCase().replace(/\\[()[\]]/g, " ").replace(/[^\p{L}\p{N}]+/gu, " ").trim() + " ";
const qsEntry = (q, slug) => ({ id: q.id, slug, t: qsNorm([q.prompt, q.title, ...(q.options || []), ...(q.pieces || []).map(p => p.text || p.question)].join(" ")) });
const qsFind = (entries, query, max) => {
  const raw = String(query || "").trim().toLowerCase(), words = qsNorm(raw).trim().split(" ").filter(Boolean);
  if (!words.length) return [];
  const scored = [];
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i], id = e.id.toLowerCase();
    let sc = -1;
    if (id === raw) sc = 1000;
    else if (raw.length >= 3 && /[-\d]/.test(raw) && id.startsWith(raw)) sc = 500;
    else if (words.every(w => e.t.includes(w))) sc = words.reduce((a, w) => a + (e.t.includes(" " + w + " ") ? 2 : e.t.includes(" " + w) ? 1 : 0), 0);
    if (sc >= 0) scored.push([sc, i]);
  }
  return scored.sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, max).map(([, i]) => entries[i]);
};
/* </qsearch> */
// Question search page (#search?q=…&s=<subject id or "all">). Searches the chosen subject; other subject files are
// fetched only when "All subjects" is chosen. Each subject's index is built once, on first search.
const qsCache = {};
const qsEntries = sid => qsCache[sid] || (qsCache[sid] = subjById[sid].allTopics.flatMap(t => t.subtopics).flatMap(sb =>
  (bank[sb.slug] || []).map(q => qsEntry(q, sb.slug))).concat((exams[sid] || []).map(q => qsEntry(q, ""))));
const QS_MAX = 100;
function searchView(params) {
  const mine = mySubjects(), loaded = subjects.filter(sj => ready[sj.id]);
  const sidParam = params.get("s") || "";
  let scope = sidParam === "all" || subjById[sidParam] ? sidParam : (loaded.find(sj => mine.includes(sj)) || loaded[0] || mine[0] || subjects[0]).id;
  const opts = [...new Set([...mine, ...subjects.filter(sj => sj.id === scope)])];
  app.innerHTML = `<div class="wrap w2 view stack"><h1 class="page-h1">Search questions</h1>
      <form class="stack" style="gap:12px" id="qsform" role="search"><div class="row" style="gap:8px;align-items:flex-end;flex-wrap:wrap">
        <label class="stack" style="gap:4px;flex:1 1 16rem"><span class="small">Words or a question id</span><input type="search" id="qsq" class="ans" style="min-height:44px" value="${esc(params.get("q") || "")}" autocomplete="off"></label>
        <label class="stack" style="gap:4px"><span class="small">Subject</span><select id="qss" style="min-height:44px">${opts.map(sj => `<option value="${sj.id}"${sj.id === scope ? " selected" : ""}>${esc(sj.name)} · ${esc(sj.group)}</option>`).join("")}<option value="all"${scope === "all" ? " selected" : ""}>All subjects (loads every subject)</option></select></label>
        <button class="btn btn-primary" type="submit">Search</button></div></form>
      <p class="small muted" id="qsmsg" role="status"></p><div id="qsout" class="stack" style="gap:20px"></div></div>`;
  const qEl = app.querySelector("#qsq"), sEl = app.querySelector("#qss"), msg = app.querySelector("#qsmsg"), out = app.querySelector("#qsout");
  let run = 0;
  const go = async () => {
    if (!qEl.isConnected) return; // the student left the page while a search was waiting
    const q = qEl.value.trim(), sc = sEl.value, me = ++run;
    history.replaceState(null, "", "#search?" + new URLSearchParams({ q, s: sc }).toString());
    if (!q) { msg.textContent = ""; out.innerHTML = ""; return; }
    const ids = sc === "all" ? subjects.map(sj => sj.id) : [sc];
    if (ids.some(id => !ready[id])) { msg.textContent = sc === "all" ? "Loading every subject…" : "Loading…"; try { await ensureSubjects(ids); } catch { if (me === run) msg.textContent = "Some subjects could not be loaded. Check your connection and try again."; return; } }
    if (me !== run) return;
    const hits = ids.flatMap(id => qsFind(qsEntries(id), q, QS_MAX + 1).map(e => ({ ...e, sid: id }))).slice(0, QS_MAX + 1);
    const more = hits.length > QS_MAX; if (more) hits.pop();
    msg.textContent = hits.length ? `${more ? "First " : ""}${hits.length} ${hits.length === 1 ? "question" : "questions"}${more ? ". Add more words to narrow it down." : ""}` : "No questions match.";
    const groups = new Map(); for (const h of hits) { const k = h.slug || "x-" + h.sid; (groups.get(k) || groups.set(k, []).get(k)).push(h); }
    out.innerHTML = [...groups].map(([k, l]) => { const sb = subBySlug[k], sj = subjById[l[0].sid];
      return `<section class="stack" style="gap:8px"><h2 class="h2s">${esc(sb ? sb.name : "Exam-style questions")} <span class="small muted">· ${esc(sj.name)} · ${esc(sj.group)}</span></h2><ul class="stack" style="gap:8px;list-style:none;padding:0">${l.map(h => { const qq = qById[h.id];
        return `<li class="card" style="padding:12px 16px"><p class="small">${txt((qq.prompt || qq.title || "").slice(0, 220))}</p><p class="xs muted" style="margin-top:4px">${esc(h.id)} · <a class="link" href="#${shareEncode([h.id])}">Practise this question</a></p></li>`; }).join("")}</ul></section>`; }).join("");
    typeset(out);
  };
  app.querySelector("#qsform").onsubmit = e => { e.preventDefault(); go(); };
  sEl.onchange = go;
  let tm = 0; qEl.oninput = () => { clearTimeout(tm); tm = setTimeout(go, 250); };
  go(); qEl.focus();
}

export { searchView };
