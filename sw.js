const CACHE_NAME = 'trendab-shell-v223';
const IMG_CACHE = 'trendab-images-v2';
const MAX_IMG_CACHE = 80;
const SHELL = ['./', './index.html', './manifest.json', './store_config.js', './store-fixes.js', './styles.css?v=123', './app.js?v=123', './store-plus.js?v=1', './icon-192.png', './icon-512.png', './img/ai-logo.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(SHELL.map((a) => cache.add(new Request(a, { cache: 'reload' })).catch(() => {})))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== IMG_CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim()).then(() =>
      self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
        clients.forEach((c) => { try { c.postMessage({ type: 'SW_UPDATED', v: CACHE_NAME }); } catch (_) {} });
      })
    )
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (_) { return; }

  if (url.hostname.includes('ibb.co') || url.hostname.includes('imgbb.com') || url.hostname.includes('cloudinary.com') || url.pathname === '/img-opt') {
    event.respondWith(
      caches.open(IMG_CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res && (res.ok || res.type === 'opaque')) {
              cache.put(req, res.clone()).then(() =>
                cache.keys().then((keys) => {
                  if (keys.length > MAX_IMG_CACHE) {
                    return Promise.all(keys.slice(0, keys.length - MAX_IMG_CACHE).map((k) => cache.delete(k)));
                  }
                })
              ).catch(() => {});
            }
            return res;
          }).catch(() => cached || fetch(req));
        })
      ).catch(() => fetch(req))
    );
    return;
  }

  if (url.hostname.includes('firebaseio.com') || url.hostname.includes('googleapis.com')) return;
  if (url.origin !== location.origin) return;

  if (req.mode === 'navigate' || url.pathname === '/' || url.pathname.endsWith('.html')) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(req, { ignoreSearch: true }) || await cache.match('./index.html');
      const netPromise = fetch(url.href, { cache: 'no-store' }).then((res) => {
        if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
        return res;
      });
      if (!cached) {
        try { return await netPromise; } catch (_) { return fetch(req); }
      }
      try {
        const timeoutPromise = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 6000));
        const res = await Promise.race([netPromise, timeoutPromise]);
        if (res && res.ok) return res;
        return cached;
      } catch (_) {
        event.waitUntil(netPromise.catch(() => {}));
        return cached;
      }
    })());
    return;
  }

  // JS, CSS, JSON: شبكة أولاً مع تحديث الكاش
  if (url.pathname.endsWith('.js') || url.pathname.endsWith('.css') || url.pathname.endsWith('.json')) {
    event.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true }))
    );
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(req, { ignoreSearch: true }).then((cached) => {
        const net = fetch(req).then((res) => {
          if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
          return res;
        }).catch(() => cached);
        return cached || net;
      })
    ).catch(() => fetch(req))
  );
});
