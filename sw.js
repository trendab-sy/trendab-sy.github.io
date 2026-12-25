const TD_VER = '660';
const SHELL_CACHE = 'trendab-shell-v=' + TD_VER;
const SHELL_ASSETS = [
  './',
  './index.html',
  './about.html',
  './terms.html',
  './privacy.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './trendab-core.css?v=' + TD_VER + '',
  './modules/theme-polish.css?v=' + TD_VER + '',
  './modules/waterfall.css?v=' + TD_VER + '',
  './modules/img-pos.css?v=' + TD_VER + '',
  './modules/v606-polish.css?v=' + TD_VER + '',
  './modules/v606-motion.css?v=' + TD_VER + '',
  './modules/v607-product-viewer.css?v=' + TD_VER + '',
  './modules/v608-search-cards.css?v=' + TD_VER + '',
  './modules/native-feel.css?v=' + TD_VER + '','./modules/checkout-flow.css?v=' + TD_VER + '','./modules/checkout-flow.js?v=' + TD_VER + '','./modules/orders-track.css?v=' + TD_VER + '','./modules/orders-track.js?v=' + TD_VER + '','./modules/shamcash-page.css?v=' + TD_VER + '','./modules/shein-loader.css?v=' + TD_VER + '','./modules/shein-loader.js?v=' + TD_VER + '','./modules/shamcash-page.js?v=' + TD_VER + '',
  './modules/inline-head.js?v=' + TD_VER + '',
  './modules/csp-actions.js?v=' + TD_VER + '',
  './modules/inline-body.js?v=' + TD_VER + '',
  './modules/security-shield.js?v=' + TD_VER + '',
  './modules/td-cats.js?v=' + TD_VER + '',
  './modules/core-01-base.js?v=' + TD_VER + '',
  './modules/core-02-catalog.js?v=' + TD_VER + '',
  './modules/core-03-product-modal.js?v=' + TD_VER + '',
  './modules/core-04-account-orders.js?v=' + TD_VER + '',
  './modules/core-05-features.js?v=' + TD_VER + '',
  './modules/img-ratio.js?v=' + TD_VER + '',
  './modules/v609-grid.js?v=' + TD_VER + '',
  './modules/v610-home.js?v=' + TD_VER + '',
  './modules/v616-fixes.css?v=' + TD_VER + '',
  './modules/v616-fixes.js?v=' + TD_VER + '',
  './modules/v624-fixes.css?v=' + TD_VER + '',
  './modules/v624-fixes.js?v=' + TD_VER + '',
  './modules/v625-drawer.css?v=' + TD_VER + '',
  './modules/v625-drawer.js?v=' + TD_VER + '',
  './modules/v626-specs-gate.js?v=' + TD_VER + '',
  './modules/v632-cats.css?v=' + TD_VER + '',
  './modules/v632-cats.js?v=' + TD_VER + '',
  './modules/v633-specs.css?v=' + TD_VER + '',
  './modules/v633-specs.js?v=' + TD_VER + '',
  './modules/v634-fixes.css?v=' + TD_VER + '',
  './modules/v634-fixes.js?v=' + TD_VER + '',
  './modules/v635-fixes.css?v=' + TD_VER + '',
  './modules/v635-fixes.js?v=' + TD_VER + '',
  './modules/v636-fixes.css?v=' + TD_VER + '',
  './modules/v636-fixes.js?v=' + TD_VER + '',
  './modules/v637-fixes.css?v=' + TD_VER + '',
  './modules/v637-fixes.js?v=' + TD_VER + '',
  './modules/v638-fixes.css?v=' + TD_VER + '',
  './modules/v638-fixes.js?v=' + TD_VER + '',
  './modules/v639-fixes.css?v=' + TD_VER + '',
  './modules/v639-fixes.js?v=' + TD_VER + '',
  './modules/v640-fixes.css?v=' + TD_VER + '',
  './modules/v641-fixes.css?v=' + TD_VER + '',
  './modules/v641-fixes.js?v=' + TD_VER + '',
  './modules/v642-fixes.css?v=' + TD_VER + '',
  './modules/v642-fixes.js?v=' + TD_VER + '',
  './modules/v643-fixes.css?v=' + TD_VER + '',
  './modules/v644-fixes.css?v=' + TD_VER + '',
  './modules/v644-fixes.js?v=' + TD_VER + '',
  './modules/v645-fixes.css?v=' + TD_VER + '',
  './modules/v645-fixes.js?v=' + TD_VER + '',
  './modules/v646-fixes.css?v=' + TD_VER + '',
  './modules/v646-fixes.js?v=' + TD_VER + '',
  './modules/v647-fixes.js?v=' + TD_VER + '',
  './modules/v648-fixes.css?v=' + TD_VER + '',
  './modules/v648-fixes.js?v=' + TD_VER + '',
  './modules/v650-fixes.css?v=' + TD_VER + '',
  './modules/v650-fixes.js?v=' + TD_VER + '',
  './modules/v655-fixes.css?v=' + TD_VER + '',
  './modules/v655-fixes.js?v=' + TD_VER + '',
  './modules/v655-pages.css?v=' + TD_VER + '',
  './modules/v655-pages.js?v=' + TD_VER + '',
  './modules/product-ratios.json?v=' + TD_VER + '',
  './modules/site-identity.js?v=' + TD_VER + '',
  './modules/analytics.js?v=' + TD_VER + '',
  './trendab-extras.js?v=' + TD_VER + ''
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
          try { client.postMessage({ type: 'SW_UPDATED', v: TD_VER }); } catch (_) {}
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
  if (isHtml) {
    e.respondWith(
      fetchWithTimeout(req, 3500).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put(req, copy)).catch(function () {});
        }
        return res;
      }).catch(function () {
        e.waitUntil(
          fetch(new Request(req.url, { cache: 'no-store' })).then((res) => {
            if (res && res.ok) return caches.open(SHELL_CACHE).then((c) => c.put(req, res));
          }).catch(function () {})
        );
        return caches.match(req)
          .then((c) => c || caches.match('/index.html'))
          .then((c) => c || caches.match('./index.html'));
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
  const fullUrl = new URL(targetUrl, self.location.origin).href;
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
