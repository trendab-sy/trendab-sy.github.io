const SHELL_CACHE = 'trendab-shell-v225';
const SHELL_ASSETS = [
  './',
  './index.html',
  './performance.js?v=208',
  './app.js?v=208',
  './trendab-enhancements.js?v=210',
  './trendab-diag.js?v=208',
  './trendab-aipop.js?v=2',
  './trendab-v211.js?v=1',
  './trendab-v212.js?v=1',
  './trendab-v214.js',
  './styles.css?v=208',
  './trendab-v210.css?v=1',
  './trendab-v211.css?v=1',
  './trendab-v212.css?v=1',
  './trendab-v213.css?v=1',
  './trendab-v214.css'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(SHELL_CACHE).then((c) => c.addAll(SHELL_ASSETS)).catch(() => {}));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== SHELL_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== location.origin) return;
  e.respondWith(
    caches.match(req).then((cached) => {
      const net = fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => cached);
      return cached || net;
    })
  );
});
