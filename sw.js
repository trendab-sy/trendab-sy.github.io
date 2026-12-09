const SHELL_CACHE = 'trendab-shell-v242';
const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './styles.css?v=241',
  './modules/theme-and-motion.css?v=241',
  './performance.js?v=241',
  './app.js?v=241',
  './trendab-enhancements.js?v=241',
  './modules/visual-search.js?v=241',
  './modules/visual-match.js?v=242',
  './modules/ui-polish.js?v=241',
  './trendab-aipop.js?v=241',
  './img/cat-all.webp',
  './img/cat-deals.webp',
  './img/cat-newest.webp',
  './img/cat-local.webp',
  './img/cat-women.webp',
  './img/cat-men.webp',
  './img/cat-kids.webp',
  './img/cat-watches.webp',
  './img/cat-acc.webp'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(SHELL_CACHE).then((c) =>
      Promise.all(SHELL_ASSETS.map((u) => c.add(u).catch(() => {})))
    ).catch(() => {})
  );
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

  const isStaticImg = /\.(webp|png|jpg|jpeg|svg|ico)$/i.test(u.pathname);
  if (isStaticImg) {
    e.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        if (res && res.ok) caches.open(SHELL_CACHE).then((c) => c.put(req, res.clone())).catch(() => {});
        return res;
      }).catch(() => cached))
    );
    return;
  }

  // Network-First for HTML/JS/CSS so updates take effect immediately when online
  e.respondWith(
    fetch(req).then((res) => {
      if (res && res.ok) caches.open(SHELL_CACHE).then((c) => c.put(req, res.clone())).catch(() => {});
      return res;
    }).catch(() => {
      if (req.mode === 'navigate') return caches.match('./index.html');
      return caches.match(req).then((c) => c || caches.match(req, { ignoreSearch: true }));
    })
  );
});
