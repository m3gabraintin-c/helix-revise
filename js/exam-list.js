// The list of exam-style questions at the bottom of each subject page.
import { challenge, subBySlug, examStubs } from "./data.js";
import { esc, txt, marksTxt, TECH } from "./helpers.js";
import { progress } from "./progress.js";

const topicsOf = x => [...new Set(x[5].map(sl => subBySlug[sl].topicName))];
// The lists use the catalogue's stubs [id, title, tech, marks, parts, topic slugs], so they need no subject file.
const examCard = x => { const [id, title, tech, marks, nparts] = x, q = { id, title, tech, marks, parts: { length: nparts } }, b = progress["x:" + id];
  return `<li><a class="card subj" href="#x-${esc(q.id)}"><span class="call">${challenge.has(q.id) ? "Challenge · " : ""}${esc(TECH[q.tech] || "Extended response")}</span><b>${txt(q.title)}</b>
      <span class="xs muted">${q.parts.length} parts · ${marksTxt(q.marks)} · ${esc(topicsOf(x).join(", "))}</span>
      <span class="xs muted">${b ? `Best: ${b.best} of ${marksTxt(b.total)}` : "Not attempted yet"}</span></a></li>`; };
// The section at the bottom of every subject page.
function examSection(sj) {
  const xs = examStubs[sj.id] || [], marks = xs.reduce((a, x) => a + x[3], 0), tb = progress["t:" + sj.id];
  if (!xs.length) return ""; // a subject with no exam-style questions gets no section
  return `<section class="stack" style="gap:12px" aria-labelledby="xs-h"><h2 class="section-h" id="xs-h">Exam-style questions</h2>
      <p class="small muted" style="max-width:42rem">Long questions where one context runs through several topics, like the extended-response section of the exam. Every part has a worked solution showing the marks each step earns. When you finish, you see which subtopics cost you marks.</p>
      <div class="card pad xtest"><div class="stack" style="gap:2px"><b>Full exam-style test</b><span class="xs muted">All ${xs.length} questions on one page · ${marksTxt(marks)}${tb ? ` · Best: ${tb.best} of ${tb.total}` : ""}</span></div><a class="btn btn-primary" href="#test-${esc(sj.id)}">Start the test</a></div>
      <ul class="xlist">${xs.map(examCard).join("")}</ul></section>`;
}

export { examCard, examSection };
