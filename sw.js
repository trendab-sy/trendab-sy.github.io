/* TrendAB v819 — Atomic Safe Service Worker (no premature cache wipe) */
var TD_VER = "819";
var SHELL = "trendab-shell-v" + TD_VER;
var IMGS = "trendab-imgs-v1";
var PRECACHE = [
  "./",
  "./index.html",
  "./assets/app.js?v=821",
  "./assets/style.css?v=821",
  "./fonts/cairo-ar.woff2",
  "./catalog.json",
  "./manifest.json",
  "./icon-96.png",
  "./icon-192.png",
  "./img/cat-women.webp",
  "./img/cat-men.webp",
  "./img/cat-kids.webp",
  "./img/cat-acc.webp",
  "./img/cat-watches.webp",
  "./img/cat-newest.webp",
  "./img/cat-deals.webp",
  "./img/cat-local.webp",
  "./img/cat-all.webp"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(SHELL).then(function (c) {
      return c.addAll(PRECACHE);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) {
          return k !== SHELL && k !== IMGS;
        }).map(function (k) {
          return caches.delete(k);
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = req.url;
  if (url.indexOf("firebaseio.com") !== -1 || url.indexOf("workers.dev") !== -1 || url.indexOf("/api/") !== -1) {
    return;
  }
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).catch(function () { return caches.match("./index.html"); })
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          var target = (req.destination === "image" || url.indexOf("/img/") !== -1) ? IMGS : SHELL;
          caches.open(target).then(function (c) { c.put(req, copy); }).catch(function () {});
        }
        return res;
      });
    })
  );
});
