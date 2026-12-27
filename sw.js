const TD_VER="745";
const SHELL_CACHE = 'trendab-shell-v=' + TD_VER;
const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './about.html',
  './privacy.html',
  './terms.html',
  './icon-48.png',
  './icon-192.png',
  './favicon.ico',
  './modules/site.css?v=745',
  './modules/boot.js?v=745',
  './modules/app.js?v=745',
  './modules/ui.css?v=745',
  './modules/ui.js?v=745'
]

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
          try { client.postMessage({ type: 'SW_UPDATED', v: TD_VER }); } catch (_) {}
        });
      });
    })
  );
});

function fetchWithTimeout(req, ms) {
  return new Promise((resolve, reject) => {
    const ctrl = ('AbortController' in self) ? new AbortController() : null;
    const timer = setTimeout(() => { try { ctrl && ctrl.abort(); } catch (_) {} reject(new Error('timeout')); }, ms);
    fetch(new Request(req.url, { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined })).then((res) => {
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
  const isCode = /\.(js|css)$/i.test(path) || /(?:trendab-core|trendab-extras|security-shield|sw)\.js/i.test(path);

  // v637: a shared product link (/p/<id>/) must never be answered with a cached
  // index.html from a nested path - send it to the clean root URL instead.
  if (req.mode === 'navigate') {
    const deep = /^\/p\/([^\/]+)\/?$/.exec(path);
    if (deep) {
      let id = deep[1];
      try { id = decodeURIComponent(id); } catch (_) {}
      e.respondWith(Response.redirect('/?p=' + encodeURIComponent(id), 302));
      return;
    }
  }

  // v637: assets -> stale-while-revalidate (instant boot, always refreshed in background)
  if (isCode) {
    e.respondWith(
      caches.match(req).then((cached) => {
        const net = fetch(new Request(req.url, { cache: 'no-store' })).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then((c) => c.put(req, copy)).catch(function () {});
          }
          return res;
        }).catch(() => cached);
        return cached || net;
      })
    );
    return;
  }

  // v637: navigation -> network-first (3.5s) with instant cache fallback + background refresh
  // v662: الصفحات (HTML) ما تنكاش أبداً — دائماً من الشبكة، والكاش بس للعمل بلا إنترنت.
  if (isHtml) {
    e.respondWith(
      fetchWithTimeout(req, 3500).then(function (res) {
        return res;
      }).catch(function () {
        return caches.match(req)
          .then((c) => c || ((path === '/' || path.endsWith('/index.html')) ? caches.match('./index.html') : null))
          .then((c) => c || ((path === '/' || path.endsWith('/index.html')) ? caches.match('./') : new Response('غير متاح دون اتصال', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })));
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

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const data = (event.notification && event.notification.data) || {};
  let targetUrl = data.url || data.targetUrl || data.click_action || '';
  if (!targetUrl && data.productId) {
    targetUrl = '/?p=' + encodeURIComponent(String(data.productId));
  } else if (!targetUrl && data.targetTab === 'ext_order') {
    targetUrl = '/?open=ext_order';
  } else if (!targetUrl && data.targetTab) {
    targetUrl = '/?tab=' + encodeURIComponent(String(data.targetTab));
  }
  if (!targetUrl) targetUrl = '/';
  let fullUrl = new URL(targetUrl, self.location.origin); if (fullUrl.origin !== self.location.origin) fullUrl = new URL('/', self.location.origin); fullUrl = fullUrl.href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientsList) => {
      for (const client of clientsList) {
        if (client.url && client.url.startsWith(self.location.origin) && 'focus' in client) {
          if ('navigate' in client) {
            return client.navigate(fullUrl).then((c) => (c || client).focus()).catch(() => client.focus());
          }
          return client.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(fullUrl);
    })
  );
});
