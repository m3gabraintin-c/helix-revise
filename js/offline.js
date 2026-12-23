// Registers the service worker and keeps the Offline badge in step with the connection.

// Offline support (sw.js). Only over http(s): service workers do not run from file://.
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
// The header's Offline badge follows the browser's connection state.
{ const badge = document.getElementById("offbadge"), sync = () => { badge.hidden = navigator.onLine !== false; };
  addEventListener("online", sync); addEventListener("offline", sync); sync(); }
