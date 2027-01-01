// Settings page: reading options, backup and restore.
import { subjects, mineIds, hasMine, mySubjects, saveMine } from "./data.js";
import { flushMis } from "./mistakes.js";
import { esc, app } from "./helpers.js";
import { setRestoring, today } from "./progress.js";
import { flushAct } from "./activity.js";
import { GLOSSARY_SIDS } from "./content.js";
import { GOAL_KEY, getGoal } from "./home.js";
import { groups, byArea, areaSplit } from "./subjects.js";
import { subjShort } from "./format.js";
import { hasExam, saveSnapshot } from "./mastery.js";
import { markBackup, lastBackupTxt } from "./backup-note.js";
import { DATE_RE, examDates, saveExam, examDayTxt, daysTo } from "./plan.js";

function settingsView() {
  let cur = ""; try { cur = localStorage.getItem("helix-theme") || ""; } catch {}
  if (cur !== "light" && cur !== "dark") cur = "";
  const rd = readingPrefs();
  const reading = [["size", "Text size", [["", "Default"], ["l", "Large"], ["xl", "Larger"]]], ["spacing", "Line spacing", [["", "Default"], ["wide", "Wide"]]], ["font", "Font", [["", "Default"], ["easy", "Easy to read"]]], ["width", "Line length", [["", "Default"], ["narrow", "Narrow"]]]];
  app.innerHTML = `<div class="wrap w2 view stack"><h1 class="page-h1">Settings</h1>
      <fieldset class="pick"><legend class="small" style="font-weight:500">Appearance</legend><div style="display:flex;flex-wrap:wrap;gap:12px 24px">${[["", "System"], ["light", "Light"], ["dark", "Dark"]].map(([v, n]) => `<label><input type="radio" name="theme" value="${v}" ${cur === v ? "checked" : ""}>${n}</label>`).join("")}</div></fieldset>
      <section class="stack" aria-labelledby="s-reading"><h2 id="s-reading" class="h2s">Reading</h2>
      ${reading.map(([k, t, opts]) => `<fieldset class="pick" data-rd="${k}"><legend class="small" style="font-weight:500">${t}</legend><div style="display:flex;flex-wrap:wrap;gap:12px 24px">${opts.map(([v, n]) => `<label><input type="radio" name="rd-${k}" value="${v}" ${(rd[k] || "") === v ? "checked" : ""}>${n}</label>`).join("")}</div></fieldset>`).join("")}</section>
      <section class="stack" style="gap:12px" aria-labelledby="my-h"><h2 class="h2s" id="my-h">My subjects</h2><p class="small muted">Tick the subjects you study and the site shows only those on the home page, subjects list, search, dashboard and quiz builder. Tick none to see every subject. Changes save straight away.</p>
        <div class="stack" id="mysubj" style="gap:12px">${groups().map(g => `<fieldset class="pick"><legend class="small" style="font-weight:500">${esc(g)}</legend>${(gs => { const box = s => `<label><input type="checkbox" value="${s.id}" ${mineIds.includes(s.id) ? "checked" : ""}>${esc(s.name)}</label>`;
          return areaSplit(gs) ? byArea(gs).map(([a, ss]) => `<p class="xs muted area-l">${esc(a)}</p><div class="grid" style="margin-top:4px">${ss.map(box).join("")}</div>`).join("") : `<div class="grid">${gs.map(box).join("")}</div>`; })(subjects.filter(s => s.group === g))}</fieldset>`).join("")}</div>
        <p class="small muted" id="mymsg" role="status"></p></section>
      <section class="stack" style="gap:12px" aria-labelledby="ex-h"><h2 class="h2s" id="ex-h">Exam dates</h2><p class="small muted">Add the date of each exam and the dashboard shows a countdown and a weekly plan. Dates are saved on this device only.</p>
        <div class="stack" id="exams" style="gap:12px">${mySubjects().filter(hasExam).map(sj => { const v = examDates()[sj.id] || "", old = DATE_RE.test(v) && daysTo(v) < 0;
        return `<div class="row" style="gap:12px;flex-wrap:wrap"><label for="ex-${esc(sj.id)}">${esc(subjShort(sj.id))}</label><input type="date" id="ex-${esc(sj.id)}" data-sid="${esc(sj.id)}" value="${esc(v)}"><button class="btn btn-ghost btn-sm" type="button" data-clear="${esc(sj.id)}">Clear</button>${old ? `<span class="small muted">Finished</span>` : ""}</div>`; }).join("") || `<p class="small muted">None of your subjects has an exam to set.</p>`}</div>
        <p class="small muted" id="exmsg" role="status"></p></section>
      <section class="stack" style="gap:12px" aria-labelledby="goal-h"><h2 class="h2s" id="goal-h">Daily goal</h2><p class="small muted">How many questions to answer each day. Meeting it keeps your streak going on the home page.</p>
        <fieldset class="pick"><legend class="sr-only">Questions a day</legend><div style="display:flex;flex-wrap:wrap;gap:12px 24px">${[5, 10, 20].map(n => `<label><input type="radio" name="goal" value="${n}"${n === getGoal() ? " checked" : ""}> ${n} questions</label>`).join("")}</div></fieldset>
        <p class="small muted" id="goalmsg" role="status"></p></section>
      <section class="stack" aria-labelledby="bk-h"><h2 id="bk-h" class="h2s">Back up your progress</h2>
        <p class="small muted">The backup holds your quiz scores, error log, mistake analysis, activity history and settings. It contains no personal details. To move your progress to another device, download a backup here and restore it there. Restoring adds the backup to what is already on the device, so nothing here is lost.</p>
        <p class="small" id="bkLast">${lastBackupTxt()}</p>
        <button class="btn btn-primary" id="bkDown" type="button">Download backup</button>
        <div class="stack" style="gap:8px"><label for="bkFile">Restore from a backup</label><input type="file" id="bkFile" accept=".json,application/json"></div>
        <p class="small" id="bkMsg" role="alert"></p></section>
      ${"serviceWorker" in navigator && /^https?:$/.test(location.protocol) ? `<section class="stack" aria-labelledby="off-h"><h2 id="off-h" class="h2s">Offline use</h2>
        <p class="small muted">The site itself works without internet once you have visited it. Subjects you have already opened also work offline. To use a subject you have not opened yet, download everything while you are online (about 5 MB). Your progress is always saved on this device.</p>
        <button class="btn btn-primary" id="offBtn" type="button">Download all subjects for offline use</button>
        <p class="small" id="offMsg" role="status"></p></section>` : ""}</div>`;
  app.querySelector("#mysubj").addEventListener("change", () => {
    saveMine([...app.querySelectorAll("#mysubj input:checked")].map(i => i.value));
    app.querySelector("#mymsg").textContent = hasMine() ? `Saved: showing ${mySubjects().length} ${mySubjects().length === 1 ? "subject" : "subjects"}.` : "Saved: showing all subjects.";
  });
  const exs = app.querySelector("#exams"), exSaved = sid => { app.querySelector("#exmsg").textContent = examDates()[sid] ? `Saved: ${subjShort(sid)} exam on ${examDayTxt(examDates()[sid])}.` : `Cleared the ${subjShort(sid)} exam date.`; };
  exs.addEventListener("change", e => { const i = e.target.closest("input[data-sid]"); if (i) { saveExam(i.dataset.sid, i.value); exSaved(i.dataset.sid); } });
  exs.addEventListener("click", e => { const b = e.target.closest("[data-clear]"); if (b) { const i = exs.querySelector(`input[data-sid="${b.dataset.clear}"]`); i.value = ""; saveExam(b.dataset.clear, ""); exSaved(b.dataset.clear); } });
  app.querySelector("#goalmsg").parentNode.addEventListener("change", e => {
    try { localStorage.setItem(GOAL_KEY, e.target.value); app.querySelector("#goalmsg").textContent = `Saved: ${e.target.value} questions a day.`; } catch { app.querySelector("#goalmsg").textContent = "Your browser would not save the goal."; }
  });
  app.querySelector("#bkDown").addEventListener("click", () => { const err = downloadBackup(); backupMsg(err); if (!err) app.querySelector("#bkLast").textContent = lastBackupTxt(); });
  const offBtn = app.querySelector("#offBtn");
  if (offBtn) offBtn.addEventListener("click", async () => {
    const msg = app.querySelector("#offMsg"), n = subjects.length; let saved = 0, failed = 0;
    // The service worker stores these responses; before it controls the page (first visit) there is nothing to save them into.
    if (!navigator.serviceWorker.controller) { msg.textContent = "Offline use is not ready yet. Reload the page once, then try again."; return; }
    offBtn.disabled = true; msg.textContent = `Saved 0 of ${n} subjects`;
    await fetch("content/answers.json").then(r => r.arrayBuffer()).catch(() => {}); // so typed answers are still marked offline
    for (const sj of subjects) {
      try { const r = await fetch(`data/${sj.id}.json`); if (!r.ok) throw 0; await r.arrayBuffer();
        await fetch(`content/points/${sj.id}.json`).then(x => x.arrayBuffer()).catch(() => {}); // for marking written answers
        if (GLOSSARY_SIDS.has(sj.id)) await fetch(`content/glossary/${sj.id}.json`).then(x => x.arrayBuffer()); // for the flashcards
        saved++; } catch { failed++; }
      if (!msg.isConnected) return;
      msg.textContent = `Saved ${saved} of ${n} subjects`;
    }
    msg.textContent = failed ? `Saved ${saved} of ${n} subjects. ${failed} could not be saved; check your connection and try again.` : `Saved all ${n} subjects. They now work offline.`;
    offBtn.disabled = false;
  });
  app.querySelector("#bkFile").addEventListener("change", e => { const f = e.target.files[0]; if (f) restoreBackup(f).then(() => { e.target.value = ""; }); }); // cleared, so the same file can be chosen again
  app.querySelector("fieldset").addEventListener("change", e => {
    const v = e.target.value;
    if (v) document.documentElement.dataset.theme = v; else delete document.documentElement.dataset.theme;
    try { v ? localStorage.setItem("helix-theme", v) : localStorage.removeItem("helix-theme"); } catch {}
    document.querySelector('meta[name="theme-color"]').content = (v || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark" ? "#1b1c19" : "#e3ddd0";
  });
  app.querySelectorAll("fieldset[data-rd]").forEach(f => f.addEventListener("change", e => setReading(f.dataset.rd, e.target.value)));
}
// Reading choices are saved as { size, spacing, font, width }; defaults are left out. Each one sets a data attribute on <html>.
const RD_ATTR = { size: "text", spacing: "spacing", font: "font", width: "width" };
function readingPrefs() { try { return JSON.parse(localStorage.getItem("helix-reading-v1")) || {}; } catch { return {}; } }
function setReading(k, v) {
  const r = readingPrefs(); if (v) r[k] = v; else delete r[k];
  try { localStorage.setItem("helix-reading-v1", JSON.stringify(r)); } catch {}
  const ds = document.documentElement.dataset; if (v) ds[RD_ATTR[k]] = v; else delete ds[RD_ATTR[k]];
  if (v === "easy" && !document.querySelector('link[href*="Atkinson"]')) document.head.appendChild(Object.assign(document.createElement("link"), { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap" }));
}
/* <backup-check> */
// Checks a backup file's text before anything changes: { data, exported } if usable, otherwise { error }.
// The browser holds about 5 million characters for the site. In the file, quotes are escaped and some characters take 3 bytes, so a full history can pass 5 MB.
const BK_MAX = 20 * 1024 * 1024, BK_VERSION = 1; // BK_VERSION: the backup format this copy of the site writes and understands
const backupCheck = (size, text) => {
  if (size >= BK_MAX) return { error: "That file is too big to be a Helix Revise backup, so nothing was changed." };
  let o = null; try { o = JSON.parse(text); } catch {}
  if (!o || typeof o !== "object" || o.app !== "helix-revise" || !o.data || typeof o.data !== "object" || Array.isArray(o.data))
    return { error: "That file is not a Helix Revise backup, so nothing was changed." };
  if (Number.isFinite(o.version) && o.version > BK_VERSION)
    return { error: "That backup was made by a newer version of Helix Revise. Reload this page to update the site, then try again. Nothing was changed." };
  if (!Object.entries(o.data).every(([k, v]) => k.startsWith("helix-") && typeof v === "string"))
    return { error: "That backup holds data Helix Revise does not recognise, so nothing was changed." };
  return { data: o.data, exported: typeof o.exported === "string" ? o.exported : "" };
};
// Merges a backup into what this device already holds, both as { "helix-…": string }. Nothing on the device is lost:
// histories are combined without duplicates, the better score wins, and for single settings the device's own value is kept.
const bkJSON = v => { try { return JSON.parse(v); } catch { return undefined; } };
const bkUnion = (a, b, key) => { const seen = new Set(), out = [];
  for (const r of [...a, ...b]) { const k = key(r); if (!seen.has(k)) { seen.add(k); out.push(r); } } return out; };
const BK_MERGE = {
  "helix-activity-v1": (c, i) => {
    if (!Array.isArray(c.a) || !Array.isArray(i.a)) return null;
    const a = bkUnion(c.a, i.a, JSON.stringify).sort((x, y) => x[0] - y[0]).slice(-20000);
    const s = bkUnion(c.s || [], i.s || [], JSON.stringify).sort((x, y) => x[4] - y[4]).slice(-2000); // by finishing time: the newest are kept and listed first
    return { since: Math.min(...[c.since, i.since].filter(Number.isFinite)), legacy: !!(c.legacy || i.legacy), trimmed: !!(c.trimmed || i.trimmed), a, s };
  },
  "helix-progress-v2": (c, i) => {
    const out = { ...i };
    for (const [k, v] of Object.entries(c)) { const w = i[k];
      if (!w || !(w.best * v.total > v.best * w.total)) out[k] = { ...v, attempts: Math.max(v.attempts || 0, (w && w.attempts) || 0) };
      else out[k] = { ...w, attempts: Math.max(v.attempts || 0, w.attempts || 0) }; }
    return out;
  },
  "helix-errors-v1": (c, i) => { // an entry in both: the one answered most recently, or this device's. A note is never dropped.
    if (!c.items || !i.items) return null;
    const at = e => [e.last, e.right, e.cleared].filter(x => typeof x === "string").sort().pop() || "", items = { ...i.items };
    for (const [k, e] of Object.entries(c.items)) { const o = i.items[k], [a, b] = o && at(o) > at(e) ? [o, e] : [e, o]; items[k] = b && b.note && !a.note ? { ...a, note: b.note } : a; }
    return { auto: c.auto !== false, items };
  },
  "helix-mistakes-v1": (c, i) => {
    if (!Array.isArray(c.m) || !Array.isArray(i.m)) return null;
    const by = new Map(); for (const r of [...i.m, ...c.m]) { const o = by.get(r.k); if (!o || (r.ed || r.t) >= (o.ed || o.t)) by.set(r.k, r); } // the later edit wins; the device's copy on a tie
    return { imported: !!(c.imported || i.imported), m: [...by.values()].sort((x, y) => x.t - y.t).slice(-3000) };
  },
  "helix-mastery-v1": (c, i) => Array.isArray(c.snaps) && Array.isArray(i.snaps)
    ? { ...c, snaps: bkUnion(c.snaps, i.snaps, x => x[0]).sort((x, y) => (x[0] < y[0] ? -1 : 1)).slice(-180) } : null,
  "helix-exams-v1": (c, i) => ({ ...i, ...c }),
  "helix-cards-v1": (c, i) => { // { subject: { term: [[time, knew], …] } }: join each card's answers, then keep those since its latest miss
    const out = {}, list = x => (Array.isArray(x) ? x : []);
    for (const s of new Set([...Object.keys(i), ...Object.keys(c)])) { out[s] = {};
      for (const t of new Set([...Object.keys(i[s] || {}), ...Object.keys(c[s] || {})])) {
        const h = bkUnion(list((c[s] || {})[t]), list((i[s] || {})[t]), JSON.stringify).sort((x, y) => x[0] - y[0]), miss = h.map(x => x[1]).lastIndexOf(0);
        out[s][t] = miss > 0 ? h.slice(miss) : h; } }
    return out;
  },
  "helix-subjects-v1": (c, i) => Array.isArray(c) && Array.isArray(i) ? [...new Set([...c, ...i])] : null,
};
const backupMerge = (cur, inc) => {
  const out = { ...cur };
  for (const [k, v] of Object.entries(inc)) {
    if (!(k in cur)) { out[k] = v; continue; }
    const f = BK_MERGE[k]; if (!f) continue; // a single setting: keep this device's choice
    const c = bkJSON(cur[k]), i = bkJSON(v);
    if (!c || typeof c !== "object") { if (i && typeof i === "object") out[k] = v; continue; } // this device's copy is unreadable
    if (!i || typeof i !== "object") continue;
    const m = f(c, i); if (m) out[k] = JSON.stringify(m);
  }
  return out;
};
/* </backup-check> */
function backupMsg(text) { app.querySelector("#bkMsg").textContent = text; }
const helixKeys = () => { const ks = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith("helix-")) ks.push(k); } return ks; };
// Returns "" once the download has started, or why it couldn't. Also used by the reminder on the home page (js/backup-note.js).
function downloadBackup() {
  flushAct(); flushMis(); saveSnapshot(); // write out answers still waiting in memory, so the backup is current
  let data;
  try { markBackup(); } catch {} // before the copy is made, so the file holds its own date
  try { data = Object.fromEntries(helixKeys().map(k => [k, localStorage.getItem(k)])); }
  catch { return "Your browser is not letting this site read its saved progress, so there is no backup to download."; }
  const url = URL.createObjectURL(new Blob([JSON.stringify({ app: "helix-revise", version: BK_VERSION, exported: new Date().toISOString(), data }, null, 2)], { type: "application/json" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: `helix-revise-backup-${today()}.json` });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return "";
}
async function restoreBackup(file) {
  backupMsg("");
  const r = backupCheck(file.size, await file.text().catch(() => ""));
  if (r.error) return backupMsg(r.error);
  const when = new Date(r.exported || ""), from = isNaN(when) ? "an unknown date" : when.toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" });
  if (!confirm(`Add the backup from ${from} to the progress on this device? Your history and scores from both are kept.`)) return;
  flushAct(); flushMis(); // so answers still in memory are part of the merge
  setRestoring(true); // stops every page write now, including the ones on pagehide, until the reload below
  let old = null;
  try {
    old = Object.fromEntries(helixKeys().map(k => [k, localStorage.getItem(k)]));
    for (const [k, v] of Object.entries(backupMerge(old, r.data))) if (v !== old[k]) localStorage.setItem(k, v);
  } catch { // storage refused part of the backup: put back what was there
    setRestoring(false);
    if (old) try { helixKeys().forEach(k => localStorage.removeItem(k)); for (const [k, v] of Object.entries(old)) localStorage.setItem(k, v); } catch {}
    return backupMsg("Your browser would not save the backup, so your progress has not been changed.");
  }
  location.reload();
}

export { settingsView, downloadBackup };
