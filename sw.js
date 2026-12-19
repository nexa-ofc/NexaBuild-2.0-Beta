/* NexaBuild service worker — jaringan dulu, cache hanya cadangan saat offline.
   Menaikkan nomor C otomatis membersihkan cache lama. Video tidak di-cache oleh SW (browser mengurusnya). */
const C = "nx-v20";
const SHELL = ["./", "index.html", "privacy.html", "manifest.json", "css/app.css",
  "js/icons.js", "js/core.js", "js/home.js", "js/history.js", "js/console.js", "js/analyze.js", "js/results.js",
  "js/build.js", "js/vendor/jszip.min.js", "js/templates.js", "js/theme.js", "js/extras.js", "js/template.js", "js/boot.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "video/hero-poster.jpg"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(C).then(c => Promise.allSettled(SHELL.map(u => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C && x !== "ext").map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.hostname === "api.github.com" || r.headers.has("range") || /\.(mp4|webm)$/i.test(u.pathname)) return;
  if (/(fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net)$/.test(u.hostname)) {
    e.respondWith(caches.open("ext").then(c => c.match(r).then(m => m || fetch(r).then(x => { if (x.ok) c.put(r, x.clone()); return x; }))));
    return;
  }
  if (u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const k = res.clone(); caches.open(C).then(c => c.put(r, k)); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match("index.html"))));
});
