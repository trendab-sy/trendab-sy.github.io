const TD_VER="832";
const SHELL_CACHE = 'trendab-shell-v' + TD_VER;
const SHELL_ASSETS = [
  './',
  './manifest.json',
  './icon-48.png',
  './modules/site.css?v=' + TD_VER,
  './modules/v830-lite.js?v=' + TD_VER,
  './modules/boot.js?v=' + TD_VER,
  './modules/app.js?v=' + TD_VER,
  './modules/ui.css?v=' + TD_VER,
  './modules/ui.js?v=' + TD_VER,
  './modules/v815.css?v=' + TD_VER,
  './modules/v815.js?v=' + TD_VER,
  './modules/deeplink-cat.js?v=' + TD_VER,
  './modules/banner-fix.js?v=' + TD_VER,
  './modules/v832-motion.css?v=' + TD_VER,
  './modules/v832-pages.js?v=' + TD_VER,
  './fonts/cairo-ar.woff2',
  './catalog.json'
];

// v765: precache للهيكل اللازم فقط — الصفحات الثابتة والأيقونات
// الكبيرة تُخزَّن عند زيارتها فعليًا، لا بأول فتح على حساب البيانات.
// v747 cache transition hardening:
// - precache each shell asset independently (cache:'default' — versioned URLs
//   are immutable, so HTTP cache reuse is safe and avoids re-downloading
//   ~457KB gzip on every release over slow networks), so one failed asset
//   cannot abort the whole shell;
// - read/write only this version's cache, never an older version's cache, so an
//   unversioned asset cannot be served mixed from a previous release;
// - activate immediately, delete every older cache, and claim open clients.
// User data (cart, wishlist, account, sync) lives outside Cache Storage and is
// never touched here, so upgrading needs no data clearing.
function shellMatch(req) {
  return caches.open(SHELL_CACHE).then((c) => c.match(req));
}
function shellPut(req, res) {
  if (!res || !res.ok) return Promise.resolve();
  const copy = res.clone();
  return caches.open(SHELL_CACHE).then((c) => c.put(req, copy)).catch(function () {});
}

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(SHELL_CACHE).then((cache) =>
      Promise.all(SHELL_ASSETS.map((asset) =>
        fetch(new Request(asset, { cache: 'default' }))
          .then((res) => (res && res.ok ? cache.put(asset, res) : null))
          .catch(function () { return null; })
      ))
    )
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

  if (req.mode === 'navigate') {
    const deep = /^\/p\/([^\/]+)\/?$/.exec(path);
    if (deep) {
      let id = deep[1];
      try { id = decodeURIComponent(id); } catch (_) {}
      e.respondWith(Response.redirect('/?p=' + encodeURIComponent(id), 302));
      return;
    }
  }

  // Versioned code: stale-while-revalidate inside this version's cache only.
  // A ?v=832 URL can only ever hold v747 bytes; an older query string is never
  // answered from, or written into, the v747 shell.
  if (isCode) {
    const reqVer = url.searchParams.get('v');
    if (reqVer && reqVer !== TD_VER) {
      e.respondWith(fetch(new Request(req.url, { cache: 'no-store' })).catch(() => shellMatch(req)));
      return;
    }
    // v747: كود مرقّم بالإصدار ثابت المحتوى — كاش أولًا بلا إعادة تحميل
    // خلفية تنافس البيانات والصور على شبكة بطيئة عند كل فتح.
    e.respondWith(
      shellMatch(req).then((cached) => cached || fetch(req).then((res) => {
        shellPut(req, res);
        return res;
      }))
    );
    return;
  }

  // Navigation: network-first (3.5s) so a new release is picked up without
  // clearing data; the fresh HTML refreshes this version's offline shell, and
  // the shell is only the offline fallback.
  if (isHtml) {
    // v768: navigation is network-first (3s). A fresh release always wins on the
    // first load; the cached shell is only the fallback when the network fails.
    e.respondWith((async function () {
      try {
        const res = await fetchWithTimeout(req, 3000);
        if (res && res.ok) {
          if (path === '/' || path.endsWith('/index.html') || path.endsWith('/about.html') ||
              path.endsWith('/privacy.html') || path.endsWith('/terms.html')) {
            shellPut(req, res.clone());
          }
          return res;
        }
      } catch (_) {}
      const c = await shellMatch(req);
      if (c) return c;
      const idx = (await shellMatch('./index.html')) || (await shellMatch('./'));
      if (idx) return idx;
      return new Response('غير متاح دون اتصال', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    })());
    return;
  }

  if (/\.(?:png|jpg|jpeg|webp|svg|json)$/i.test(path) && !path.includes('/img/')) {
    e.respondWith(
      shellMatch(req).then((c) => c || fetch(req).then((res) => {
        shellPut(req, res);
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
