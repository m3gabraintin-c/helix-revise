// Shared quiz links (#share=).
import { qById, examById } from "./data.js";
import { esc, app } from "./helpers.js";
import { runQuiz } from "./quiz.js";

/* <share-codec> */
// Shared quiz links: "#share=<ids joined by .>&n=<name>". Ids are [A-Za-z0-9_-], so they are URL-safe as they are (about 14 characters each).
const SHARE_MAX = 30, SHARE_ID = /^[A-Za-z0-9_-]{1,60}$/;
const shareEncode = (ids, name) => "share=" + [...new Set(ids)].filter(id => SHARE_ID.test(id)).slice(0, SHARE_MAX).join(".") + (name ? "&n=" + encodeURIComponent(String(name).slice(0, 40)) : "");
const shareDecode = hash => {
  const m = /^share=([^&]*)(?:&n=(.*))?$/.exec(hash);
  if (!m) return null;
  const ids = m[1].split("."); let name = "";
  try { name = m[2] ? decodeURIComponent(m[2]).slice(0, 40) : ""; } catch (e) { /* bad name: ignore it */ }
  return ids.length <= SHARE_MAX && ids.every(id => SHARE_ID.test(id)) ? { ids, name } : null;
};
/* </share-codec> */
const shareUrl = ids => location.origin + location.pathname + location.search + "#" + shareEncode(ids);
// Share button with a polite status line; falls back to a selectable read-only field when nothing can be shared or copied.
function shareBox(label, text, url, shareData) {
  const box = document.createElement("div"); box.className = "stack"; box.style.gap = "8px";
  box.innerHTML = `<div class="row" style="justify-content:center"><button class="btn btn-ghost" type="button">${esc(label)}</button></div><p class="small" role="status"></p>`;
  const st = box.querySelector("p");
  box.querySelector("button").onclick = async () => {
    try {
      if (navigator.share) { await navigator.share(shareData); return; }
      await navigator.clipboard.writeText(text);
      st.textContent = "Link copied";
    } catch (e) {
      if (e && e.name === "AbortError") return;
      st.innerHTML = `<label class="stack small" style="gap:6px">Copy this link<input class="subj-sel" readonly value="${esc(text)}"></label>`;
      const inp = st.querySelector("input"); inp.focus(); inp.select();
    }
  };
  return box;
}
function sharedView(sh) {
  const qs = sh && sh.ids.map(id => qById[id]).filter(q => q && !examById[q.id]);
  if (!qs || !qs.length) {
    app.innerHTML = `<div class="wrap w2 view stack" style="text-align:center;align-items:center;padding-block:4rem"><h1 class="page-h1">This quiz link does not work</h1><p class="muted">The link may be cut short, or its questions may have been removed.</p><a class="btn btn-primary" href="#custom">Build a quiz</a></div>`;
    return;
  }
  const gone = sh.ids.length - qs.length, title = sh.name || "Shared quiz", url = shareUrl(qs.map(q => q.id)) + (sh.name ? "&n=" + encodeURIComponent(sh.name) : "");
  app.innerHTML = `<div class="wrap w2 view stack-lg" style="gap:24px"><div class="stack" style="gap:4px"><h1 class="page-h1">${esc(title)}</h1>${gone ? `<p class="small muted">${gone} ${gone === 1 ? "question" : "questions"} in this link no longer ${gone === 1 ? "exists" : "exist"}.</p>` : ""}</div><div id="quiz"></div></div>`;
  const host = app.querySelector("#quiz");
  // "Share your score" goes on the results card, via runQuiz's onDone hook.
  runQuiz(host, qs, { backHref: "#custom", kind: "share", ref: "", onDone: ({ got, of }) => {
    const card = host.querySelector(".result"); if (!card || card.querySelector("[data-sharescore]")) return;
    const text = `I scored ${got} out of ${of} on this Helix Revise quiz. Can you beat it? ${url}`;
    const b = shareBox("Share your score", text, url, { text }); b.dataset.sharescore = "1"; card.append(b);
  } });
  const first = host.querySelector(".qprompt"); if (first) { first.tabIndex = -1; first.focus(); }
}

export { SHARE_MAX, SHARE_ID, shareEncode, shareDecode, shareUrl, shareBox, sharedView };
