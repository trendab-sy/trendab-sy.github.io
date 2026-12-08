const SHELL_CACHE = 'trendab-shell-v222';
const SHELL_ASSETS = [
  './',
  './index.html',
  './app.js',
  './styles.css',
  './performance.js',
  './store_config.js',
  './trendab-aipop.js',
  './trendab-enhancements.js',
  './trendab-v210.css',
  './trendab-v211.css',
  './trendab-v211.js',
  './trendab-v212.css',
  './trendab-v212.js',
  './trendab-v213.css',
  './trendab-v214.css',
  './trendab-v214.js'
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
