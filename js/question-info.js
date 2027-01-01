// The question info panel: topic, marks, time, exam relevance, prerequisites and type.
import { DATA } from "./catalogue.js";
import { subjById, slugOfQ, QT, challenge, subBySlug, OFF_COURSE, OFF_LABEL } from "./data.js";
import { esc, txt, app, marksTxt } from "./helpers.js";
import { autoOf } from "./marking.js";

// ---- question info: topic, marks, time, exam relevance, prerequisites and type ----
// DATA.M: { slug: [weight 1-3, [prerequisite slugs], priorKnowledge, formatNote?] }: each subtopic's exam relevance and prerequisites.
// DATA.T: { id: [type or [types], examMarks, minutes, topic?] }: each question's type, the marks it would be worth in an exam
//   (0 for conversation questions, which are marked as a whole) and a time estimate. Challenge-set questions add the topic they
//   test: a subtopic slug, or the name of a syllabus area that has no subtopic (the Challenge set's own DATA.M entry then applies).
// DATA.E: { subjectId: { w: [low, medium, high], mcq, short, multi, free? } }: how each subject words exam relevance.
const QMETA = DATA.M || {}, QREL = DATA.E || {};
const QTYPES = { recall: ["Recall", "remember a fact, term or definition"], concept: ["Conceptual", "explain or understand an idea"],
  calc: ["Calculation", "work out a value or expression"], apply: ["Application", "use ideas in a new situation"],
  data: ["Data analysis", "interpret a graph, table or set of results"], eval: ["Evaluation", "judge, weigh up or justify"],
  proof: ["Proof", "prove or show that a result holds"], design: ["Investigation design", "plan or critique an investigation"],
  text: ["Text analysis", "analyse how a text creates meaning"], write: ["Extended writing", "write an essay, analysis or other text"],
  read: ["Reading comprehension", "read a text in Chinese and answer questions on it"], lang: ["Language use", "choose or use the right word, grammar or register"],
  speak: ["Speaking", "answer aloud, as in a conversation"] };
const REL = ["Low", "Medium", "High"];
const lowFirst = s => s.charAt(0).toLowerCase() + s.slice(1);
function qinfo(q) {
  const t = QT[q.id]; if (!t) return null;
  const loc = slugOfQ[q.id], types = [].concat(t[0]).filter(x => QTYPES[x]);
  const link = sl => `<a class="link" href="#${esc(sl)}">${txt(subBySlug[sl].name)}</a>`;
  let sid, own, metas, w, note = "", topic;
  if (loc) { // a subtopic question; a Challenge-set question uses the subtopic it tests
    const ts = t[3] && subBySlug[t[3]] ? t[3] : loc, s = subBySlug[ts], m = QMETA[ts] || QMETA[loc] || [2, [], ""];
    sid = s.subject; own = [ts]; metas = [m]; w = m[0]; note = m[3] || "";
    topic = t[3] && !subBySlug[t[3]] ? txt(t[3]) : `${link(ts)}<span class="qt muted">Topic ${s.topic}: ${txt(s.topicName)}</span>`;
  } else { // an exam-style question: the marks-weighted mean of the subtopics its parts test
    sid = q.subject; own = [...new Set(q.parts.map(p => p.topic))]; metas = own.map(sl => QMETA[sl]).filter(Boolean);
    w = Math.floor(q.parts.reduce((a, p) => a + (QMETA[p.topic] ? QMETA[p.topic][0] : 2) * p.marks, 0) / q.marks + 0.5);
    topic = own.map(sl => link(sl) + (OFF_COURSE.has(sl) ? ` <span class="muted">(${lowFirst(OFF_LABEL)})</span>` : "")).join(", ");
  }
  const e = QREL[sid] || { w: ["", "", ""] }, kind = q.type === "multi" ? "multi" : q.type;
  const fmt = note || (kind === "multi" && q.tech === "free" && e.free ? e.free : e[kind] || "");
  const pre = [...new Set(metas.flatMap(m => m[1]))].filter(sl => !own.includes(sl) && subBySlug[sl]).map(sl => {
    const other = subBySlug[sl].subject !== sid && subjById[subBySlug[sl].subject];
    return link(sl) + (other ? ` <span class="muted">(${esc(other.name)}, ${esc(other.label.split(" · ").slice(1).join(" · "))})</span>` : "");
  });
  const off = own.length > 0 && own.every(sl => OFF_COURSE.has(sl)); // no exam relevance to show
  const prior = [...new Set(metas.map(m => m[2]).filter(Boolean))];
  const marksShort = kind === "short" ? (t[1] ? `about ${marksTxt(t[1])}` : "marked as a whole") : marksTxt(t[1]);
  return {
    topic,
    chips: [marksShort, `about ${t[2]} min`, off ? OFF_LABEL : `${REL[w - 1]} relevance`, types.length ? QTYPES[types[0]][0] : ""].filter(Boolean),
    marks: kind === "short" ? (t[1] ? `About ${marksTxt(t[1])} in an exam. ${t[1] > 1 && !autoOf(q.id) ? "Here you tick off one marking point for each mark." : "Here it counts as 1 mark."}` : "Marked as part of the whole conversation, not question by question.")
      : kind === "mcq" ? "1 mark" : marksTxt(t[1]),
    time: `About ${t[2]} minute${t[2] === 1 ? "" : "s"}`,
    rel: off ? `<b>${OFF_LABEL}</b>: the VCAA study design doesn't include this content.` : `<b>${REL[w - 1]}</b>: ${esc(lowFirst(e.w[w - 1]))}.${fmt ? ` ${esc(fmt)}.` : ""}${challenge.has(q.id) ? " Harder than most exam questions." : ""}`,
    pre: pre.length || prior.length ? `${pre.join(", ")}${prior.length ? `<span class="qt${pre.length ? " muted" : ""}">${pre.length ? "Also: " : ""}${txt(prior.join("; "))}</span>` : ""}` : "None: you can start here.",
    type: types.map(x => `<span class="qt"><b>${QTYPES[x][0]}</b>: ${QTYPES[x][1]}</span>`).join(""),
  };
}
// The panel remembers whether it was last left open (per browser), so it stays out of the way unless wanted.
let qinfoOpen = false; try { qinfoOpen = localStorage.getItem("helix-qinfo") === "1"; } catch {}
app.addEventListener("toggle", e => { // toggle does not bubble, so listen in the capture phase
  if (!e.target.matches || !e.target.matches("details.qinfo")) return;
  qinfoOpen = e.target.open; try { localStorage.setItem("helix-qinfo", qinfoOpen ? "1" : "0"); } catch {}
}, true);
const qinfoHtml = (q, cls) => { const i = qinfo(q); if (!i) return "";
  return `<ul class="qmeta qchips" aria-label="Question summary">${i.chips.map(c => `<li class="chip">${esc(c)}</li>`).join("")}</ul>
      <details class="qinfo${cls ? " " + cls : ""}"${qinfoOpen ? " open" : ""}><summary><span class="qi-h">More about this question</span><span class="qi-x" aria-hidden="true">+</span></summary>
      <dl><dt>Topic</dt><dd>${i.topic}</dd><dt>Marks</dt><dd>${i.marks}</dd><dt>Estimated time</dt><dd>${i.time}</dd><dt>Exam relevance</dt><dd>${i.rel}</dd><dt>Prerequisites</dt><dd>${i.pre}</dd><dt>Question type</dt><dd>${i.type}</dd></dl></details>`; };

export { QMETA, QTYPES, qinfoHtml };
