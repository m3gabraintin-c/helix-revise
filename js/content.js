// Study content: refreshers, hints and the glossary, plus the "Report a problem" link.
import { subjects, slugOfQ, subBySlug } from "./data.js";
import { esc, txt } from "./helpers.js";

const REPO = "https://github.com/m3gabraintin-c/helix-revise";
// Subject and subtopic names for the report link. A question opened from an exam or a share link may have no subtopic.
const reportInfo = q => { const sb = subBySlug[slugOfQ[q.id]], sid = sidOf(q), sj = subjects.find(x => x.id === sid);
  return { id: q.id, subject: sj ? `${sj.name} (${sj.label})` : sid || "", subtopic: sb ? sb.name : "" }; };
// ---- study content: 60-second refreshers, hints and glossary (AI-written pilots in content/<kind>/<subjectId>.json) ----
// Each file is fetched once, on demand. A missing file, or opening the site from file://, resolves to null and the feature stays hidden.
const contentCache = {};
const loadContent = (kind, sid) => contentCache[kind + "/" + sid] || (contentCache[kind + "/" + sid] = fetch(`content/${kind}/${sid}.json`).then(r => r.ok ? r.json() : null).catch(() => { delete contentCache[kind + "/" + sid]; return null; })); // a dropped connection is tried again next time
const sidOf = q => q.subject || (slugOfQ[q.id] && subBySlug[slugOfQ[q.id]].subject);
const issueLink = what => `<a class="link" href="${REPO}/issues/new?title=${encodeURIComponent("Mistake in " + what)}">report a mistake</a>`;
const aiNote = what => `AI-written. Check it against your notes; ${issueLink(what)}.`;
// Subjects with a glossary, so the subject page can link to its flashcards without a fetch. tests/flashcards.test.mjs checks it.
const GLOSSARY_SIDS = new Set(["chem", "general", "methods", "physics", "specialist", "vce-bio12", "vce-bio34", "vce-chem12", "vce-methods12", "vce-physics12", "vce-psych12", "vce-psych34", "vce-spec12"]);
const hintMap = {}; // "<question id>#<part>" -> hint text, filled as each subject's hints load
const pointMap = {}; // question id -> marking points, one a mark, filled as each subject's points load

/* <report-link> */
// A plain link that opens a new GitHub issue from .github/ISSUE_TEMPLATE/wrong-answer.yml, with the question's
// details filled in. GitHub issue forms take each field's id as a query parameter. No backend and no token.
const reportUrl = (repo, q) => {
  const p = new URLSearchParams({ template: "wrong-answer.yml", title: `Problem with ${q.id}`, labels: "wrong-answer",
    "question-id": q.id, subject: q.subject || "", subtopic: q.subtopic || "" });
  return `${repo}/issues/new?${p.toString()}`;
};
/* </report-link> */

/* <content-helpers> */
// Glossary matching. glossBuild makes one regex of every term and alias, longest first, whole words, case-insensitive.
// glossFind lists the matches in text that are the first for their term (seen is shared across a question), up to max terms in all.
// Maths not yet typeset is blanked first: a button inside a formula's TeX would stop KaTeX finding its delimiters.
const glossBuild = terms => {
  const map = new Map();
  for (const t of terms) for (const n of [t.term, ...(t.aliases || [])]) if (n && !map.has(n.toLowerCase())) map.set(n.toLowerCase(), t);
  const names = [...map.keys()].sort((a, b) => b.length - a.length).map(n => (/^\w/.test(n) ? "\\b" : "") + n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + (/\w$/.test(n) ? "\\b" : ""));
  return { map, re: names.length ? new RegExp(names.join("|"), "gi") : null };
};
const glossFind = (text, g, seen, max) => {
  const out = []; if (!g.re) return out;
  g.re.lastIndex = 0;
  const plain = text.replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g, m => " ".repeat(m.length));
  for (let m; seen.size < max && (m = g.re.exec(plain));) {
    const t = g.map.get(m[0].toLowerCase());
    if (t && !seen.has(t)) { seen.add(t); out.push({ start: m.index, end: m.index + m[0].length, def: t.def }); }
  }
  return out;
};
/* </content-helpers> */

// Glossary toggletip: a button followed by a role="status" span. Activating the button fills the span, so screen readers announce the definition.
const glossaries = {};
async function glossify(root, sid) {
  const d = await loadContent("glossary", sid); if (!d || !d.terms) return;
  const g = glossaries[sid] || (glossaries[sid] = glossBuild(d.terms));
  for (const card of root.querySelectorAll(".qcard")) {
    const seen = new Set(), nodes = [];
    for (const el of card.querySelectorAll(".qprompt, .info, .pq")) {
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n; (n = w.nextNode());) if (!n.parentElement.closest(".katex, a, button, input, textarea, .gl, .gl-tip")) nodes.push(n);
    }
    for (const n of nodes) {
      const hits = glossFind(n.nodeValue, g, seen, 6); if (!hits.length) continue;
      const f = document.createDocumentFragment(); let at = 0;
      for (const h of hits) {
        f.append(n.nodeValue.slice(at, h.start));
        const b = document.createElement("button"); b.type = "button"; b.className = "gl"; b.setAttribute("aria-expanded", "false"); b.dataset.def = h.def; b.textContent = n.nodeValue.slice(h.start, h.end);
        const s = document.createElement("span"); s.className = "gl-tip"; s.setAttribute("role", "status");
        f.append(b, s); at = h.end;
      }
      f.append(n.nodeValue.slice(at)); n.replaceWith(f);
    }
  }
}
const glClose = except => document.querySelectorAll(".gl[aria-expanded=true]").forEach(b => { if (b !== except) { b.setAttribute("aria-expanded", "false"); b.nextElementSibling.textContent = ""; } });
document.addEventListener("click", e => {
  const b = e.target.closest(".gl"); glClose(b);
  if (!b) return;
  if (b.getAttribute("aria-expanded") === "true") { glClose(); return; }
  b.setAttribute("aria-expanded", "true");
  const tip = b.nextElementSibling;
  tip.innerHTML = `<span class="gl-pop"><b>${esc(b.textContent)}</b>: ${esc(b.dataset.def)}<span class="xs muted">AI-written definition. Check it against your notes.</span></span>`;
  const p = tip.firstChild, r = p.getBoundingClientRect(); // keep the popover inside the viewport
  p.style.left = Math.max(8 - r.left, Math.min(0, document.documentElement.clientWidth - 8 - r.right)) + "px";
});
document.addEventListener("keydown", e => { if (e.key !== "Escape") return; const o = document.querySelector(".gl[aria-expanded=true]"); if (o) { glClose(); o.focus(); } });

// 60-second refresher: the card on subtopic pages and the inline copy after a wrong answer.
const noteBody = (n, slug) => { const ex = n.example;
  return `<ul>${n.points.map(p => `<li>${txt(p)}</li>`).join("")}</ul>
      ${ex ? `<b class="sub">Worked example</b><p>${txt(ex.question)}</p><ol class="steps">${ex.steps.map(x => `<li>${txt(x)}</li>`).join("")}</ol><p><b>Answer:</b> ${txt(ex.answer)}</p>` : ""}
      ${n.watch ? `<p><b>Watch out:</b> ${txt(n.watch)}</p>` : ""}
      <p class="xs muted">AI-written summary. Check it against your notes; ${issueLink("60-second refresher: " + subBySlug[slug].name)}.</p>`; };
const getNote = async slug => { const d = await loadContent("notes", subBySlug[slug].subject); return d && d[slug] && d[slug].points ? d[slug] : null; };

export { REPO, GLOSSARY_SIDS, reportInfo, contentCache, loadContent, sidOf, aiNote, hintMap, pointMap, reportUrl, glossify, noteBody, getNote };
