// The home page's reminder to download a backup, and the date of the last one.
import { app } from "./helpers.js";
import { nowS, act } from "./activity.js";

/* <backup-note> */
// Shown to a student with a lot to lose: at least 100 questions answered, no backup in the last 30 days (or ever), and the
// note not dismissed in the last 30 days. st: { last, hid }, unix seconds of the last backup and the last dismissal.
const BN_ANSWERS = 100, BN_WAIT = 30 * 86400;
function backupDue(st, answered, now) {
  // A time in the future comes from a clock that was wrong, so it doesn't count: otherwise the note might never return.
  const recent = t => Number.isFinite(t) && t <= now + 86400 && now - t < BN_WAIT;
  return answered >= BN_ANSWERS && !recent(st.last) && !recent(st.hid);
}
/* </backup-note> */

const BNKEY = "helix-backup-v1";
const readNote = () => { try { const o = JSON.parse(localStorage.getItem(BNKEY)); if (o && typeof o === "object") return o; } catch {} return {}; };
// Throws when the browser refuses storage; the callers handle that.
const writeNote = o => localStorage.setItem(BNKEY, JSON.stringify({ ...readNote(), ...o }));
const markBackup = () => writeNote({ last: nowS() });
const longDate = t => new Date(t * 1000).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" });
const lastBackupTxt = () => { const t = readNote().last; return Number.isFinite(t) ? `Last backup on this device: ${longDate(t)}.` : "You haven't made a backup on this device yet."; };

// Fills host when a backup is due. Only the home page calls this, and a quiz replaces the home page, so it never shows during one.
function backupNote(host) {
  const st = readNote(), n = act.a.filter(r => r[2] <= 0).length; // whole questions: a multi-part question counts once
  if (!backupDue(st, n, nowS())) return;
  try { localStorage.getItem(BNKEY); } catch { return; } // storage is blocked, so there is nothing saved to back up
  host.innerHTML = `<section class="card pad stack bnote" aria-labelledby="bn-h" style="gap:12px"><h2 class="h2s" id="bn-h">Back up your progress</h2>
      <p class="small">You've answered ${n.toLocaleString("en-AU")} questions, and they're saved only in this browser. ${Number.isFinite(st.last) ? `Your last backup was on ${longDate(st.last)}.` : "You haven't made a backup yet."} Clearing the browser's data would lose them.</p>
      <div class="row"><button class="btn btn-primary" type="button" id="bnDown">Download backup</button><button class="btn btn-ghost" type="button" id="bnHide">Dismiss for 30 days</button></div>
      <p class="small" id="bnMsg" role="status"></p></section>`;
  const msg = host.querySelector("#bnMsg");
  host.querySelector("#bnDown").onclick = () => import("./settings.js").then(m => m.downloadBackup()).then(err => {
    msg.textContent = err || "Backup downloaded. Keep the file somewhere safe, and restore it from Settings if you need it.";
    if (!err) { msg.tabIndex = -1; msg.focus(); host.querySelector(".row").remove(); }
  }, () => { msg.textContent = "The backup could not load. Check your connection and try again."; });
  host.querySelector("#bnHide").onclick = () => { try { writeNote({ hid: nowS() }); } catch {} host.replaceChildren(); app.querySelector(".hero a").focus(); };
}

export { backupNote, markBackup, lastBackupTxt };
