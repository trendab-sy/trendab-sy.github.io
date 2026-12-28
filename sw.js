const TD_VER = "800";
const SHELL_CACHE = "trendab-shell-v=" + TD_VER;
const PRECACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./favicon.ico",
  "./icon-48.png",
  "./icon-192.png",
  "./assets/style.css?v=800",
  "./assets/pricing.js?v=800",
  "./assets/app.js?v=800",
];

self.addEventListener("install", (ev) => {
  ev.waitUntil(
    caches.open(SHELL_CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (ev) => {
  ev.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== SHELL_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function fetchWithTimeout(req, ms) {
  return new Promise((resolve, reject) => {
    const ctrl = "AbortController" in self ? new AbortController() : null;
    const t = setTimeout(() => { try { ctrl && ctrl.abort(); } catch (_) {} reject(new Error("timeout")); }, ms);
    fetch(req, ctrl ? { signal: ctrl.signal } : undefined)
      .then((r) => { clearTimeout(t); resolve(r); })
      .catch((e) => { clearTimeout(t); reject(e); });
  });
}

self.addEventListener("fetch", (ev) => {
  const req = ev.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === "navigate") {
    ev.respondWith(
      fetchWithTimeout(req, 6000)
        .then((res) => {
          const clone = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put("./index.html", clone)).catch(() => {});
          return res;
        })
        .catch(() => caches.match("./index.html").then((c) => c || caches.match("./")))
    );
    return;
  }

  ev.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put(req, clone)).catch(() => {});
        }
        return res;
      });
    })
  );
});
