// Entry point. The other modules read the catalogue as they load, so fetch it first and import the app after it.
import { loadCatalogue } from "./catalogue.js";
import "./offline.js";

(async () => {
  try {
    await loadCatalogue();
    await import("./app.js");
  } catch (e) {
    document.getElementById("app").innerHTML = `<div class="wrap w2 view stack" style="text-align:center;align-items:center;padding-block:4rem" role="alert"><h1 class="page-h1">The questions could not load</h1><p class="muted">Check your connection and try again.</p><button class="btn btn-primary" type="button" onclick="location.reload()">Try again</button></div>`;
    throw e; // so the console still shows the cause
  }
})();
