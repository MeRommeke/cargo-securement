/* Cargo Securement Intelligence – offline support for the home-screen app.
   Every file is cached on the first visit, so the calculator opens without a network.
   A new version is picked up in the background and used from the next start.
   Raise VERSION with every release (the build script does this from data/stowwise-data.js). */
const VERSION = "cs-1.3.7";
const FILES = [
  "./", "./index.html", "./manifest.webmanifest",
  "./js/ui.js", "./js/engine.js", "./data/stowwise-data.js",
  "./lib/jspdf.umd.min.js", "./lib/jspdf.plugin.autotable.min.js",
  "./assets/cs-icon.png",
  "./icons/icon-16.png", "./icons/icon-32.png", "./icons/icon-180.png", "./icons/icon-192.png", "./icons/icon-512.png",
  "./icons/maskable-192.png", "./icons/maskable-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// cache first (works offline), refreshed from the network in the background
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(e.request, {ignoreSearch: true});
    const net = fetch(e.request).then(res => { if (res && res.ok) cache.put(e.request, res.clone()); return res; }).catch(() => null);
    return hit || (await net) || cache.match("./index.html");
  }));
});
