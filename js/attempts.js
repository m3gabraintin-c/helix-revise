// Records each answer and session in the activity history, and schedules the mastery update.
import { slugOfQ, QT, subBySlug } from "./data.js";
import { nowS, act, pend, saveAct } from "./activity.js";
import { scheduleMastery } from "./mastery.js";

// The subtopic a question (or part) tests: a part's own tag, a Challenge-set question's tested subtopic, or where it is listed.
const testedSlug = (q, p) => p ? p.topic : QT[q.id] && QT[q.id][3] && subBySlug[QT[q.id][3]] ? QT[q.id][3] : slugOfQ[q.id] || "";
let sessN = 0;
const newSession = (kind, ref) => ({ id: nowS().toString(36) + "-" + (sessN++).toString(36), kind, ref: ref || "", start: nowS(), secs: 0 });
function addAttempt(sess, q, p, got, of, secs, conf) {
  const r = [nowS(), q.id, p ? p.n : -1, testedSlug(q, p), got, of, Math.round(secs), sess ? sess.id : ""];
  if (Number.isInteger(conf)) r.push(conf);
  act.a.push(r); pend.a.push(r);
  if (sess) sess.secs += secs;
  saveAct(); scheduleMastery();
  return r;
}
// A multi-part question's time is shared between its parts by marks. Returns the parts' rows.
const addMulti = (sess, q, gots, secs) => q.parts.map(p => addAttempt(sess, q, p, gots[p.n], p.marks, secs * p.marks / q.marks));
function endSession(sess, n, got, of) {
  const r = [sess.id, sess.kind, sess.ref, sess.start, nowS(), n, got, of, Math.round(sess.secs)];
  act.s.push(r); pend.s.push(r);
  saveAct();
}

export { testedSlug, newSession, addAttempt, addMulti, endSession };
