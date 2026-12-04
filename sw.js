const CACHE_NAME = 'trendab-shell-v233';
const IMG_CACHE = 'trendab-images-v2';
const MAX_IMG_CACHE = 80;
const SHELL = ['./', './index.html', './manifest.json', './store_config.js', './store-fixes.js', './styles.css?v=133', './app.js?v=133', './performance.js?v=1', './store-plus.js?v=1', './icon-192.png', './icon-512.png', './img/ai-logo.png'];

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
      const refresh = fetch(req, { cache: 'no-store' }).then((res) => {
        if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
        return res;
      });
      if (cached) {
        event.waitUntil(refresh.then(() => self.clients.matchAll({ type: 'window' })).then((clients) => {
          clients.forEach((client) => { try { client.postMessage({ type: 'TRENDAB_CACHE_REFRESHED' }); } catch (_) {} });
        }).catch(() => {}));
        return cached;
      }
      try { return await refresh; }
      catch (_) { return new Response('تعذر الاتصال. تحقق من الإنترنت ثم أعد المحاولة.', {
        status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      }); }
    })());
    return;
  }

  // Versioned app assets: serve cached files immediately, refresh in the background.
  if (url.pathname.endsWith('.js') || url.pathname.endsWith('.css') || url.pathname.endsWith('.json')) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(req, { ignoreSearch: true });
      const refresh = fetch(req, { cache: 'no-store' }).then((res) => {
        if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
        return res;
      });
      if (cached) {
        event.waitUntil(refresh.catch(() => {}));
        return cached;
      }
      try { return await refresh; }
      catch (_) { return new Response('', { status: 504 }); }
    })());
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
