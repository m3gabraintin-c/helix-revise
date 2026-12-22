// Dates, durations, percentages and names as text.
import { hiddenSlug, subjById, slugOfQ, examById, subBySlug, examStubs, examSid } from "./data.js";
import { nowS } from "./activity.js";

// ---- dashboard (#dashboard) ----
// Worked out in the browser from what is already in memory: the activity history, best scores (progress) and the error log.
// One pass over the history per visit. Nothing is fetched, and nothing leaves the device.
const DAY = 86400;
const dayStart = t => { const d = new Date(t * 1000); d.setHours(0, 0, 0, 0); return Math.floor(d.getTime() / 1000); };
const weekStart = t => { const d = new Date(t * 1000); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return Math.floor(d.getTime() / 1000); };
const dateNum = s => { const [y, m, d] = String(s).split("-").map(Number); return Math.floor(new Date(y, m - 1, d).getTime() / 1000); };
const isSyllabus = s => !!subBySlug[s] && !s.endsWith("-challenge") && !hiddenSlug(s); // hidden texts leave mastery and recommendations
// Below these amounts a figure would mostly be noise, so the dashboard says there is not enough data instead.
const MIN_ACC = 10, MIN_SUB_MARKS = 6, MIN_SUB_QS = 3, MIN_WEEK = 10, MIN_BAND = 10;
const subjOfKey = k => k.startsWith("x:") ? examSid[k.slice(2)] : k.startsWith("t:") ? k.slice(2) : subBySlug[k] && subBySlug[k].subject;
const subjShort = sid => { const sj = subjById[sid]; if (!sj) return ""; const u = sj.label.split(" · ")[1]; return !u ? sj.name : `${sj.name} ${u}`; };
const fmtDur = s => { s = Math.round(s); if (s < 60) return s ? "Under 1 min" : "0 min"; const m = Math.round(s / 60); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}`; };
const fmtDay = t => new Date(t * 1000).toLocaleDateString("en-AU", { day: "numeric", month: "short" });
const whenTxt = t => { const n = Math.round((dayStart(nowS()) - dayStart(t)) / DAY); return n <= 0 ? "Today" : n === 1 ? "Yesterday" : n < 7 ? `${n} days ago` : fmtDay(t); };
const pct = (got, of) => Math.round(got / of * 100);
const scoreBadge = (got, of) => { const p = pct(got, of); return `<span class="score ${p >= 80 ? "s-good" : p >= 50 ? "s-mid" : "s-bad"}" title="${got} of ${of}">${got}/${of}</span>`; };
const qText = q => q.type === "multi" ? q.title : q.prompt;
const qHref = id => examById[id] ? `#x-${id}` : slugOfQ[id] ? `#${slugOfQ[id]}` : "#dashboard";
const SESS = { sub: "Subtopic quiz", mix: "Built quiz", err: "Error log practice", due: "Due for revision", focus: "Focus quiz", exam: "Exam-style question", test: "Exam-style test", mis: "Mistake practice", share: "Shared quiz", weak: "Weak spots", today: "Today's session", xm: "Exam mode" };
const sessName = (kind, ref) => {
  const base = SESS[kind] || "Practice";
  if (kind === "sub" && subBySlug[ref]) return `${base}: ${subBySlug[ref].name}`;
  if (kind === "exam" && examSid[ref]) return `${base}: ${examStubs[examSid[ref]].find(x => x[0] === ref)[1]}`;
  if ((kind === "mix" || kind === "focus" || kind === "test") && subjById[ref]) return `${base}: ${subjShort(ref)}`;
  return base;
};

export {
  DAY, dayStart, weekStart, dateNum, isSyllabus, MIN_ACC, MIN_SUB_MARKS, MIN_SUB_QS, MIN_WEEK, MIN_BAND, subjOfKey, subjShort,
  fmtDur, fmtDay, whenTxt, pct, scoreBadge, qText, qHref, sessName
};
