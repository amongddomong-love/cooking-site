// 우리집 생활 도우미 Service Worker (2026-12-07) — Network-First
const CACHE_NAME = "life-hub-v20261207";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./nav.js",
  "./home/",
  "./home/index.html",
  "./home/home.css",
  "./home/app.js",
  "./meal/",
  "./home-care/",
  "./money/",
  "./season/",
  "./body/",
  "./reading/"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(c => c.addAll(CORE_ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
