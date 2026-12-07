const CACHE_NAME = 'trendab-shell-v315';
const IMG_CACHE = 'trendab-images-v2';
const MAX_IMG_CACHE = 400;
const SHELL = ['./', './index.html', './manifest.json', './store_config.js', './styles.css?v=208', './trendab-v210.css?v=1', './trendab-v211.css?v=1', './performance.js?v=208', './app.js?v=208', './trendab-enhancements.js?v=210', './trendab-diag.js?v=208', './trendab-aipop.js?v=2', './trendab-v211.js?v=1', './trendab-v212.css?v=1', './trendab-v212.js?v=1', './trendab-v213.css?v=1', './icon-192.png', './icon-512.png', './img/ai-logo.png'];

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

async function networkFirstWithTimeout(req, timeoutMs, allowIndexFallback) {
  const cache = await caches.open(CACHE_NAME);
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const tmr = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
  try {
    const res = await fetch(req, { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined });
    if (tmr) clearTimeout(tmr);
    if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
    return res;
  } catch (_) {
    if (tmr) clearTimeout(tmr);
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    if (allowIndexFallback) {
      const shell = await cache.match('./index.html');
      if (shell) return shell;
    }
    return new Response('تعذر الاتصال. تحقق من الإنترنت ثم أعد المحاولة.', {
      status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  }
}

async function staleWhileRevalidate(req) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(req, { ignoreSearch: false });
  const update = fetch(req).then((res) => {
    if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
    return res;
  });
  if (cached) {
    update.catch(() => {});
    return cached;
  }
  try { return await update; }
  catch (_) {
    return new Response('المورد غير متاح حالياً.', {
      status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  }
}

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
    event.respondWith(networkFirstWithTimeout(req, 5000, true));
    return;
  }

  if (url.pathname.endsWith('.js') || url.pathname.endsWith('.css') || url.pathname.endsWith('.json')) {
    event.respondWith(staleWhileRevalidate(req));
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
          return res;
        });
      })
    ).catch(() => fetch(req))
  );
});
