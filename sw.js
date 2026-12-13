const SHELL_CACHE = 'trendab-shell-v356';
const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './styles.css?v=356',
  './modules/theme-and-motion.css?v=356',
  './performance.js?v=356',
  './modules/security-shield.js?v=356',
  './app.js?v=356',
  './trendab-enhancements.js?v=356',
  './modules/visual-search.js?v=356',
  './modules/visual-match.js?v=356',
  './modules/ui-polish.js?v=356',
  './trendab-aipop.js?v=356'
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
    ).then(function () {
      return self.clients.claim();
    }).then(function () {
      return self.clients.matchAll({ type: 'window' }).then(function (clients) {
        clients.forEach(function (client) {
          try { client.postMessage({ type: 'SW_UPDATED', v: '353' }); } catch (_) {}
        });
      });
    })
  );
});

function fetchWithTimeout(req, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), ms);
    fetch(new Request(req.url, { cache: 'no-store' })).then((res) => {
      clearTimeout(timer);
      resolve(res);
    }, (err) => {
      clearTimeout(timer);
      reject(err);
    });
  });
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const path = url.pathname || '';
  if (path.startsWith('/__/')) return;
  const isHtml = req.mode === 'navigate' || path === '/' || path.endsWith('/') || path.endsWith('.html');
  const isCode = /\.(js|css)$/i.test(path) || /(?:app|visual-|trendab-|performance|ui-polish|security-shield|sw)\.js/i.test(path);

  // Versioned JS/CSS (?v=356): Cache-First for instant 0ms boot on slow internet
  if (isCode && url.search.indexOf('v=') !== -1) {
    e.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(new Request(req.url, { cache: 'no-store' })).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then((c) => c.put(req, copy)).catch(function () {});
          }
          return res;
        }).catch(() => cached);
      })
    );
    return;
  }

  // HTML navigation: fast 1600ms network-first, instant cached fallback + background refresh on slow connections
  if (isHtml || isCode) {
    e.respondWith(
      fetchWithTimeout(req, 1600).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put(req, copy)).catch(function () {});
        }
        return res;
      }).catch(function () {
        if (isHtml) {
          e.waitUntil(
            fetch(new Request(req.url, { cache: 'no-store' })).then((res) => {
              if (res && res.ok) return caches.open(SHELL_CACHE).then((c) => c.put(req, res));
            }).catch(function () {})
          );
          return caches.match(req).then((c) => c || caches.match('./index.html'));
        }
        return caches.match(req);
      })
    );
    return;
  }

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
