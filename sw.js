// Caches the app so it runs offline after the first visit.
// Bump VERSION whenever you change index.html so iPads pick up the new copy.
const VERSION = "lineup-v12";
const PORTRAITS = Array.from({length: 16}, (_, i) => `./portraits/suspect-${String(i + 1).padStart(2, "0")}.webp`);
const FILES = ["./", "./index.html", "./manifest.json", "./icon-180.png", "./icon-512.png", ...PORTRAITS];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
  if (e.request.method === "GET" && res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
  return res;
}).catch(() => caches.match("./index.html")))));
