// Exam dates, the weekly plan and the calendar file.
import { mySubjects, subBySlug, subjSlugs } from "./data.js";
import { esc } from "./helpers.js";
import { nowS, act } from "./activity.js";
import { DAY, dayStart, weekStart, isSyllabus, subjShort } from "./format.js";
import { hasExam, masteryNow, masteryLevel, solidPlus } from "./mastery.js";
import { dsec } from "./dashboard.js";

// ---- exam dates and the weekly plan ----
// Dates are kept as { subjectId: "YYYY-MM-DD" } in helix-exams-v1. The plan is worked out each time and stores nothing.
/* <exam-plan> */
// days: whole days until the exam (negative = already held); gap: syllabus subtopics not yet Secure.
// The last 7 days are review. Before that: the gap spread over the weeks left, at one subtopic (one sprint) each, at most 6 a week.
const planMaths = (days, gap) => {
  if (days < 0) return { finished: true };
  const weeks = Math.max(1, Math.ceil(days / 7)), review = days <= 7;
  return { weeks, review, target: review ? 0 : Math.min(6, Math.ceil(gap / weeks)) };
};
/* </exam-plan> */
const EXAMS_KEY = "helix-exams-v1", DATE_RE = /^\d{4}-\d\d-\d\d$/;
const examDates = () => { try { const o = JSON.parse(localStorage.getItem(EXAMS_KEY) || "null"); return o && typeof o === "object" && !Array.isArray(o) ? o : {}; } catch { return {}; } };
const saveExam = (sid, v) => { const o = examDates(); if (DATE_RE.test(v)) o[sid] = v; else delete o[sid]; try { localStorage.setItem(EXAMS_KEY, JSON.stringify(o)); } catch {} };
const examDay = v => { const [y, m, d] = v.split("-").map(Number); return new Date(y, m - 1, d); };
const examDayTxt = v => examDay(v).toLocaleDateString("en-AU", { weekday: "short", day: "numeric", month: "short" }).replace(",", "");
const daysTo = v => Math.round((examDay(v) - new Date(dayStart(nowS()) * 1000)) / (DAY * 1000));
const LEVEL_RANK = { "Not started": 0, "Not enough data yet": 1, Beginning: 2, Developing: 3 };
// One entry per subject of mine with a date today or later, soonest first.
function examPlan() {
  const dates = examDates(), m = masteryNow(), wk = weekStart(nowS()), out = [];
  for (const sj of mySubjects()) {
    const v = dates[sj.id]; if (!hasExam(sj) || typeof v !== "string" || !DATE_RE.test(v)) continue;
    const days = daysTo(v);
    const open = subjSlugs(sj).filter(isSyllabus).map(sl => [sl, masteryLevel(m.subs[sl])]).filter(([, l]) => !solidPlus(l));
    const pm = planMaths(days, open.length); if (pm.finished) continue;
    const done = act.s.filter(r => r[3] >= wk && (r[1] === "sub" ? subBySlug[r[2]] && subBySlug[r[2]].subject === sj.id : ["mix", "focus", "test"].includes(r[1]) && r[2] === sj.id)).length;
    const focus = open.map(([sl, l], k) => [LEVEL_RANK[l], k, sl]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, 3).map(x => x[2]);
    out.push({ sj, v, days, done, focus, ...pm });
  }
  return out.sort((a, b) => a.days - b.days);
}
/* <ics> */
// Builds the calendar file text. exams: [{ id, name, date: "YYYY-MM-DD" }]; now: Date. Exams before today are skipped.
// The weekly reminder is all-day, not timed: a floating 4 pm would land mid-lesson for some students, and an all-day
// event needs no timezone, so its UNTIL (a date) matches its DTSTART (a date) exactly as RFC 5545 requires.
function buildIcs(exams, now) {
  const p2 = n => String(n).padStart(2, "0"), ymd = d => "" + d.getUTCFullYear() + p2(d.getUTCMonth() + 1) + p2(d.getUTCDate());
  const utc = (y, m, d) => new Date(Date.UTC(y, m - 1, d)); // calendar days are added in UTC, so daylight saving cannot shift them
  const day = (s, n) => { const [y, m, d] = s.split("-").map(Number); return utc(y, m, d + n); };
  const today = "" + now.getFullYear() + "-" + p2(now.getMonth() + 1) + "-" + p2(now.getDate());
  const stamp = now.toISOString().replace(/[-:]|\.\d+/g, ""); // DTSTAMP in UTC, e.g. 20260101T000000Z
  const esc = s => String(s).replace(/[\\,;]/g, "\\$&").replace(/\r\n|\r|\n/g, "\\n");
  const fold = line => { // 75 octets per line including the leading space of a continuation; never split a UTF-8 character
    const enc = new TextEncoder(), out = []; let cur = "", n = 0;
    for (const ch of line) {
      const b = enc.encode(ch).length;
      if (n + b > (out.length ? 74 : 75)) { out.push(cur); cur = ""; n = 0; }
      cur += ch; n += b;
    }
    out.push(cur); return out.join("\r\n ");
  };
  const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Helix Revise//Exam dates//EN", "CALSCALE:GREGORIAN"];
  for (const e of exams) {
    if (!/^\d{4}-\d\d-\d\d$/.test(e.date) || e.date < today) continue;
    const uid = `exam-${e.id}-${e.date}@helix-revise`;
    L.push("BEGIN:VEVENT", "UID:" + uid, "DTSTAMP:" + stamp, "DTSTART;VALUE=DATE:" + ymd(day(e.date, 0)), "DTEND;VALUE=DATE:" + ymd(day(e.date, 1)),
      "SUMMARY:" + esc(e.name + " exam"), "TRANSP:TRANSPARENT", "END:VEVENT");
    const start = day(today, 1);
    if (ymd(start) > ymd(day(e.date, -1))) continue; // exam is today or tomorrow: no whole day left for a weekly reminder
    L.push("BEGIN:VEVENT", "UID:reminder-" + uid, "DTSTAMP:" + stamp, "DTSTART;VALUE=DATE:" + ymd(start),
      "RRULE:FREQ=WEEKLY;UNTIL=" + ymd(day(e.date, -1)), "SUMMARY:" + esc(`Revise ${e.name}: this week's sprints`),
      "DESCRIPTION:" + esc("Open the Your exam plan section on the Helix Revise dashboard (#dashboard) to see this week's target and what to work on next."),
      "TRANSP:TRANSPARENT", "END:VEVENT");
  }
  L.push("END:VCALENDAR");
  return L.map(fold).join("\r\n") + "\r\n";
}
/* </ics> */
const inDays = n => n === 0 ? "today" : n === 1 ? "tomorrow" : `in ${n} days`;
const sprintsTxt = n => `${n} ${n === 1 ? "sprint" : "sprints"}`;
// A short summary for the Today card: the nearest exam and this week's sprints overall. "" when no dates are set.
function planSummaryHtml() {
  const p = examPlan(); if (!p.length) return "";
  const n = p[0], tot = p.filter(x => !x.review), t = tot.reduce((a, x) => a + x.target, 0), d = tot.reduce((a, x) => a + Math.min(x.done, x.target), 0);
  return `<p class="small">${esc(subjShort(n.sj.id))} exam ${inDays(n.days)}${tot.length ? ` · this week ${d} of ${sprintsTxt(t)}` : " · review week: mixed sprints"}</p>`;
}
function examPlanHtml() {
  const p = examPlan(), dates = examDates(), past = mySubjects().filter(sj => hasExam(sj) && DATE_RE.test(dates[sj.id] || "") && daysTo(dates[sj.id]) < 0);
  const body = !p.length && !past.length ? `<p class="small muted">Set your exam dates in <a class="link" href="#settings">Settings</a> to get a weekly plan.</p>`
    : `<div class="dnext">${p.map(x => `<div class="card pad stack" style="gap:10px"><h3 class="h2s">${esc(subjShort(x.sj.id))} exam ${inDays(x.days)} (${examDayTxt(x.v)})</h3>
        <p class="small">${x.review ? `This week: review. Do mixed sprints and focus on your weak spots. Sprints done this week: ${x.done}.`
        : `This week: ${Math.min(x.done, x.target)} of ${sprintsTxt(x.target)}${x.target === 0 ? " (nothing left to cover; keep reviewing)" : ""}${x.done > x.target ? ` (${x.done} done)` : ""}.`}</p>
        ${x.review || !x.target ? "" : `<div class="bar-row" aria-hidden="true"><div class="bar"><div style="width:${Math.min(100, Math.round(x.done / x.target * 100))}%"></div></div></div>`}
        ${x.focus.length ? `<div><p class="xs muted">Focus on next</p><ul class="dlist">${x.focus.map(sl => `<li><a class="link" href="#${esc(sl)}">${esc(subBySlug[sl].name)}</a></li>`).join("")}</ul></div>` : `<p class="xs muted">Every subtopic is Secure or better. Keep it fresh with mixed sprints.</p>`}</div>`).join("")}
        ${past.map(sj => `<div class="card pad"><h3 class="h2s">${esc(subjShort(sj.id))} exam: finished</h3><p class="xs muted">${examDayTxt(dates[sj.id])}</p></div>`).join("")}</div>`;
  const btn = p.length ? `<div class="stack" style="gap:6px;align-items:flex-start"><button class="btn btn-ghost btn-sm" type="button" data-act="ics">Add to calendar (.ics)</button><p class="xs muted">Saves a file with each exam date and a weekly revision reminder. It is made on this device.</p></div>` : "";
  return dsec("d-plan", "Your exam plan", "", body + btn);
}

export { DATE_RE, examDates, saveExam, examDayTxt, daysTo, examPlan, buildIcs, planSummaryHtml, examPlanHtml };
