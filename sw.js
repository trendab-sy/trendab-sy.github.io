const SHELL_CACHE = 'trendab-shell-v269';
const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './styles.css?v=269',
  './modules/theme-and-motion.css?v=269',
  './performance.js?v=269',
  './app.js?v=269',
  './trendab-enhancements.js?v=269',
  './modules/visual-search.js?v=269',
  './modules/visual-match.js?v=269',
  './modules/ui-polish.js?v=269',
  './trendab-aipop.js?v=269'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(SHELL_CACHE).then((c) => c.addAll(SHELL_ASSETS).catch(function () {}))
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((k) => (k === SHELL_CACHE ? null : caches.delete(k))))
    ).then(function () { return self.clients.claim(); })
  );
});

// JS/CSS: شبكة أولاً، والصور لا تتكدس في كاش الـ Service Worker لتقليل استهلاك المساحة
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const path = url.pathname || '';
  const isCode = /\.(js|css)$/i.test(path) || /(?:app|visual-|trendab-|performance|ui-polish|sw)\.js/i.test(path);

  if (isCode || path.endsWith('/index.html') || path === '/' || path.endsWith('/')) {
    e.respondWith(
      fetch(new Request(req.url, { cache: 'no-store' })).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put(req, copy)).catch(function () {});
        }
        return res;
      }).catch(function () {
        return caches.match(req).then((c) => c || caches.match('./index.html'));
      })
    );
    return;
  }

  // ملفات الأيقونات والـ manifest فقط من الكاش، بدون تكديس صور ضخمة
  if (/\.(?:png|jpg|jpeg|webp|svg|json)$/i.test(path) && !path.includes('/img/')) {
    e.respondWith(
      caches.match(req).then((c) => c || fetch(new Request(req.url, { cache: 'no-store' })).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((cache) => cache.put(req, copy)).catch(function () {});
        }
        return res;
      }).catch(function () { return c; }))
    );
  }
});
