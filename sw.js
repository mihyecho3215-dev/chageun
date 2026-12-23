// 인터넷이 되면 늘 새 버전을 받고, 안 되면 마지막에 받아 둔 것을 연다
const FILES = ["./", "sounds2.js", "manifest.json", "icon-180.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open("app").then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(res => {
    if (res.ok) {
      const copy = res.clone();
      e.waitUntil(caches.open("app").then(c => c.put(e.request, copy)));
    }
    return res;
  }).catch(() => caches.match(e.request)));
});
