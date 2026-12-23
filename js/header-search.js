// The search box in the header.
import { subjects, hasMine, myIds, examStubs, count } from "./data.js";
import { esc, txt } from "./helpers.js";
import { openTopics } from "./subjects.js";
import { htmlEl } from "./quiz.js";
import { route } from "./router.js";

// Site search: header combobox over subtopics, topics, subjects and exam-style questions (names only).
const hs = document.getElementById("hsearch"), hsres = document.getElementById("hsres");
let hsItems = null, hsShown = [], hsAct = -1;
// Subjects share names across units (Chemistry U1/2 and U3/4), so results name the unit too.
const hsSj = sj => esc(`${sj.name} · ${sj.group}`);
const hsIndex = () => hsItems || (hsItems = [
  ...subjects.flatMap(sj => sj.topics.flatMap(t => t.subtopics.filter(s => count(s.slug)).map(s => ({ name: s.name, sub: sj.name, html: esc(s.name), meta: `${hsSj(sj)} · Topic ${t.number}`, hash: s.slug, sid: sj.id })))),
  ...subjects.flatMap(sj => sj.topics.map(t => ({ name: t.name, sub: sj.name, html: esc(t.name), meta: `Topic ${t.number} · ${hsSj(sj)}`, hash: "s-" + sj.id, open: [sj.id, t.number], sid: sj.id }))),
  ...subjects.map(sj => ({ name: sj.name, sub: sj.group || "", html: esc(sj.name), meta: `Subject · ${esc(sj.group)}`, hash: "s-" + sj.id, sid: sj.id })),
  ...subjects.flatMap(sj => (examStubs[sj.id] || []).map(x => ({ name: x[1], sub: sj.name, html: txt(x[1]), meta: `Exam-style question · ${hsSj(sj)}`, hash: "x-" + x[0], sid: sj.id }))),
].map(it => ({ ...it, lc: it.name.toLowerCase(), hay: (it.name + " " + it.sub).toLowerCase() })));
const hsClose = () => { hsres.hidden = true; hs.setAttribute("aria-expanded", "false"); hs.removeAttribute("aria-activedescendant"); hsAct = -1; };
const hsSet = i => {
  hsAct = i;
  [...hsres.children].forEach((li, k) => li.setAttribute("aria-selected", k === i));
  if (i < 0) return hs.removeAttribute("aria-activedescendant");
  hs.setAttribute("aria-activedescendant", "hsr" + i); hsres.children[i].scrollIntoView({ block: "nearest" });
};
const hsRender = () => {
  const q = hs.value.trim().toLowerCase();
  if (!q) { hsShown = []; return hsClose(); }
  const terms = q.split(/\s+/), rank = it => it.lc.startsWith(q) ? 0 : it.lc.split(/\s+/).some(w => w.startsWith(terms[0])) ? 1 : 2;
  const found = hsIndex().filter(it => terms.every(t => it.hay.includes(t))), mine = myIds(); // the index covers every subject, so a changed choice needs no rebuild
  let hits = found.filter(it => mine.has(it.sid)), other = false;
  if (!hits.length && hasMine()) { hits = found; other = true; }
  hsShown = hits.map(it => other ? { ...it, meta: `${it.meta} · Not in your subjects` } : it).map(it => [rank(it), it]).sort((a, b) => a[0] - b[0]).slice(0, 7).map(r => r[1]); // sort is stable, so ties keep type then site order
  hsShown.push({ html: `Search question text for “${esc(hs.value.trim())}”`, meta: "Questions and ids in your subject", hash: "search?" + new URLSearchParams({ q: hs.value.trim() }).toString() });
  hsres.innerHTML = hsShown.length ? hsShown.map((it, i) => `<li role="option" id="hsr${i}" data-i="${i}" aria-selected="false"><b>${it.html}</b><small>${it.meta}</small></li>`).join("") : `<li role="option" aria-disabled="true">No matches</li>`;
  hsAct = -1; hs.removeAttribute("aria-activedescendant");
  hsres.hidden = false; hs.setAttribute("aria-expanded", "true");
};
const hsGo = it => {
  hs.value = ""; hsClose();
  if (it.open) (openTopics[it.open[0]] || (openTopics[it.open[0]] = new Set())).add(it.open[1]);
  if (location.hash === "#" + it.hash) route(true); else location.hash = it.hash;
};
hs.addEventListener("input", hsRender);
hs.addEventListener("focus", () => { if (hs.value.trim()) hsRender(); });
hs.addEventListener("blur", hsClose);
hs.addEventListener("keydown", e => {
  const n = hsShown.length, open = !hsres.hidden;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault(); if (!open) hsRender();
    if (n) hsSet(e.key === "ArrowDown" ? (hsAct + 1) % n : (hsAct < 0 ? n - 1 : (hsAct - 1 + n) % n));
  } else if (e.key === "Enter") { if (open && n) { e.preventDefault(); hsGo(hsShown[Math.max(hsAct, 0)]); } }
  else if (e.key === "Escape") { e.preventDefault(); if (open) { hs.value = ""; hsShown = []; hsClose(); } else hs.blur(); }
});
hsres.addEventListener("mousedown", e => e.preventDefault()); // keep focus so blur does not close the list before the click lands
hsres.addEventListener("click", e => { const li = e.target.closest("li[data-i]"); if (li) hsGo(hsShown[+li.dataset.i]); });
document.addEventListener("keydown", e => {
  const slash = e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey && !(e.target.matches && e.target.matches("textarea, select, [contenteditable], input:not([type=radio]):not([type=checkbox])"));
  if (!slash && !((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) return;
  if (htmlEl.classList.contains("quizzing")) return; // the search box is hidden in focus mode
  e.preventDefault(); hs.focus(); hs.select();
});
window.addEventListener("hashchange", hsClose);
