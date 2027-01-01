// The one-time import of mistakes recorded before mistake analysis existed.
import { qById } from "./data.js";
import { OLD_REASON, DRAFT_MAX, clip, mis, misErr, setMis, misDirty, flushMis } from "./mistakes.js";
import { elog } from "./progress.js";
import { nowS, act } from "./activity.js";
import { dayStart, dateNum } from "./format.js";

// First run: bring in the mistakes already on this device. Incorrect answers from the activity history come first, with
// their exact times. Then error log entries (with their reason, chosen option and working) are added where the history
// does not already have that question's latest mistake. Nothing is classified for the student beyond the reason they
// already gave in the error log.
function importMistakes() {
  if (mis.imported || misErr) return;
  const live = mis.m, recs = [], latest = new Map(), key = (id, part) => id + "#" + part;
  const had = new Set(live.map(r => key(r.id, r.part) + "@" + r.t)); // recorded while the import was waiting, so not brought in twice
  for (const r of live) latest.set(key(r.id, r.part), r);
  for (const r of act.a) if (r[4] < r[5] && qById[r[1]] && !had.has(key(r[1], r[2]) + "@" + r[0])) {
    const x = { k: "h" + r[0].toString(36) + "-" + recs.length.toString(36), t: r[0], id: r[1], part: r[2], slug: r[3], got: r[4], of: r[5],
      pick: null, cats: [], note: "", why: "", stuck: "", src: "history", ed: r[0] };
    recs.push(x); const k = key(x.id, x.part); if (!latest.has(k) || latest.get(k).t <= x.t) latest.set(k, x);
  }
  for (const e of Object.values(elog.items)) {
    const q = qById[e.id]; if (!q || !e.last || !(e.got < e.of)) continue;
    const part = Number.isInteger(e.part) ? e.part : -1, k = key(e.id, part);
    let x = latest.get(k);
    if (!x || dayStart(x.t) < dateNum(e.last)) { // the history does not have it: date it at midday on the day it was last logged
      x = { k: "l" + recs.length.toString(36) + "-" + nowS().toString(36), t: dateNum(e.last) + 12 * 3600, id: e.id, part, slug: e.slug || "",
        got: e.got, of: e.of, pick: null, cats: [], note: "", why: "", stuck: "", src: "log", ed: nowS() };
      recs.push(x); latest.set(k, x);
    }
    if (OLD_REASON[e.reason] && !x.cats.length) x.cats = [OLD_REASON[e.reason]];
    if (Number.isInteger(e.pick) && x.pick === null) x.pick = e.pick;
    if (e.draft && !x.draft) x.draft = clip(e.draft, DRAFT_MAX);
  }
  recs.push(...live); recs.sort((a, b) => a.t - b.t);
  setMis({ imported: true, m: recs });
  recs.forEach(r => misDirty.add(r.k)); misDirty.add(""); // "" makes sure the imported flag is written even with nothing to import
  flushMis();
}

export { importMistakes };
