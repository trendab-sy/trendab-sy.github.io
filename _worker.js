// Cloudflare Pages Edge Worker:
// 1) / & /index.html: حقن البيانات العامة من Firebase (كاش 30 ثانية للبيانات فقط) مع منع تخزين HTML
// 2) /img-opt: ضغط وتحويل الصور إلى WebP لتوفير باقة الإنترنت وتسريع التحميل
const ALLOW = /^(i\.ibb\.co|res\.cloudinary\.com)$/i;
const FB_STORE_URL = 'https://bushra-online-4f2d7-default-rtdb.firebaseio.com/store.json';
const clamp = (n, a, b) => Math.min(b, Math.max(a, Number.isFinite(n) ? n : a));
const NO_CACHE_PATHS = new Set(['/', '/index.html', '/sw.js', '/manifest.json', '/store_config.js', '/store-fixes.js', '/store-plus.js']);
const SEC_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()'
};
function applySecurity(headers) { for (const k in SEC_HEADERS) headers.set(k, SEC_HEADERS[k]); return headers; }
const jsonLd = (o) => '<script type="application/ld+json">' + JSON.stringify(o).replace(/</g, '\\u003c') + '</script>';
const escH = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const absUrl = (origin, src) => { try { return new URL(String(src || ''), origin + '/').href; } catch (_) { return ''; } };
const safeId = (v) => String(v == null ? '' : v).replace(/[^\w-]/g, '');
function productLd(p, origin) {
  const o = { '@type': 'Product', name: String(p.name || ''), url: origin + '/?product=' + encodeURIComponent(safeId(p.id)) };
  const img = absUrl(origin, p.image); if (img) o.image = img;
  if (p.desc) o.description = String(p.desc).slice(0, 300);
  if (p.category) o.category = String(p.category);
  const price = Number(p.priceUsd);
  if (Number.isFinite(price) && price > 0) o.offers = { '@type': 'Offer', priceCurrency: 'USD', price: price.toFixed(2), availability: p.soldOut ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock', url: o.url };
  return o;
}
function buildSeo(store, u) {
  const origin = u.origin;
  const prods = (Array.isArray(store.products) ? store.products : []).filter((p) => p && p.id && p.name);
  let head = '<link rel="canonical" href="' + escH(origin + '/') + '" />';
  let body = '';
  const pid = u.searchParams.get('product');
  const cur = pid ? prods.find((p) => String(p.id) === String(pid)) : null;
  if (cur) {
    const ld = Object.assign({ '@context': 'https://schema.org' }, productLd(cur, origin));
    head = '<link rel="canonical" href="' + escH(ld.url) + '" />' + jsonLd(ld) +
      '<meta property="og:title" content="' + escH(cur.name + ' | TrendAB') + '" />' +
      (ld.image ? '<meta property="og:image" content="' + escH(ld.image) + '" />' : '');
  } else if (prods.length) {
    head += jsonLd({ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: prods.slice(0, 50).map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: productLd(p, origin) })) });
  }
  if (prods.length) {
    body = '<noscript><main dir="rtl" style="padding:16px;font-family:sans-serif"><h1>TrendAB | تريند أَب</h1><ul>' +
      prods.slice(0, 80).map((p) => '<li><a href="/?product=' + encodeURIComponent(safeId(p.id)) + '">' + escH(p.name) + '</a></li>').join('') +
      '</ul></main></noscript>';
  }
  return { head, body };
}
async function handleSitemap(u, ctx) {
  const store = await fetchPublicStoreEdge(ctx, u.origin);
  const prods = store && Array.isArray(store.products) ? store.products.filter((p) => p && p.id) : [];
  const urls = [u.origin + '/'].concat(prods.slice(0, 2000).map((p) => u.origin + '/?product=' + encodeURIComponent(safeId(p.id))));
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((x, i) => '  <url><loc>' + escH(x) + '</loc><changefreq>' + (i ? 'weekly' : 'daily') + '</changefreq></url>').join('\n') + '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=1800' } });
}
function applyNoCache(response) {
  if (!response) return response;
  const headers = new Headers(response.headers);
  headers.set('Cache-Control', 'no-cache, no-store, must-revalidate');
  headers.set('Pragma', 'no-cache');
  headers.set('Expires', '0');
  applySecurity(headers);
  headers.delete('content-length');
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
async function fetchPageAsset(req, env) {
  const response = await env.ASSETS.fetch(req);
  return NO_CACHE_PATHS.has(new URL(req.url).pathname) ? applyNoCache(response) : response;
}

export default {
  async fetch(req, env, ctx) {
    try {
      const u = new URL(req.url);
      if (u.pathname === '/img-opt') return await handleImgOpt(req, u, ctx);
      if (u.pathname === '/sitemap.xml') return await handleSitemap(u, ctx);
      if (u.pathname === '/robots.txt') return new Response('User-agent: *\nAllow: /\nSitemap: ' + u.origin + '/sitemap.xml\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
      if ((req.method === 'GET' || req.method === 'HEAD') && (u.pathname === '/' || u.pathname === '/index.html')) {
        return await serveSsrIndex(req, env, ctx, u);
      }
      return await fetchPageAsset(req, env);
    } catch (e) {
      try { return await fetchPageAsset(req, env); } catch (_) { return new Response('error', { status: 500 }); }
    }
  }
};

async function fetchPublicStoreEdge(ctx, origin) {
  const cache = caches.default;
  const cacheKey = new Request(origin + '/__ssr_store_cache_v1');
  try {
    const cached = await cache.match(cacheKey);
    if (cached) return await cached.json();
  } catch (_) {}

  const ac = new AbortController();
  const tm = setTimeout(() => ac.abort(), 1600);
  try {
    const r = await fetch(FB_STORE_URL, { signal: ac.signal, headers: { 'Accept': 'application/json' } });
    if (!r.ok) return null;
    const raw = await r.json();
    if (!raw || typeof raw !== 'object') return null;
    // نُمرّر فقط بيانات الواجهة العامة (بدون طلبات الزبائن أو الرسائل)
    const pub = {
      products: Array.isArray(raw.products) ? raw.products : undefined,
      storeConfig: raw.storeConfig && typeof raw.storeConfig === 'object' ? raw.storeConfig : undefined,
      exchangeRate: raw.exchangeRate,
      whatsappNumber: raw.whatsappNumber,
      facebookUrl: raw.facebookUrl,
      deliveryNote: raw.deliveryNote,
      _ssrTs: Date.now()
    };
    const res = new Response(JSON.stringify(pub), {
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=30' }
    });
    try { ctx.waitUntil(cache.put(cacheKey, res)); } catch (_) {}
    return pub;
  } catch (_) {
    return null;
  } finally {
    clearTimeout(tm);
  }
}

async function serveSsrIndex(req, env, ctx, u) {
  const [assetRes, pubStore] = await Promise.all([
    fetchPageAsset(req, env),
    req.method === 'GET' ? fetchPublicStoreEdge(ctx, u.origin) : Promise.resolve(null)
  ]);
  if (!assetRes || !assetRes.ok || !pubStore) return assetRes;
  const ct = assetRes.headers.get('content-type') || '';
  if (!/text\/html/i.test(ct)) return assetRes;
  const html = await assetRes.text();
  const safeJson = JSON.stringify(pubStore).replace(/<\/script/gi, '<\\/script');
  const seo = buildSeo(pubStore, u);
  const inject = '<script id="trendab-ssr-boot">window.__TRENDAB_SSR_STORE__=' + safeJson + ';</script>' + seo.head;
  let outHtml = html.includes('</head>') ? html.replace('</head>', inject + '\n</head>') : (inject + html);
  if (seo.body && /<body[^>]*>/i.test(outHtml)) outHtml = outHtml.replace(/<body[^>]*>/i, function (m) { return m + seo.body; });
  const headers = new Headers(assetRes.headers);
  headers.set('Cache-Control', 'no-cache, no-store, must-revalidate');
  headers.set('Pragma', 'no-cache');
  headers.set('Expires', '0');
  applySecurity(headers);
  headers.delete('content-length');
  return new Response(outHtml, { status: assetRes.status, headers });
}

async function handleImgOpt(req, u, ctx) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('', { status: 405 });
  let t;
  try { t = new URL(u.searchParams.get('u') || ''); } catch (_) { return new Response('bad', { status: 400 }); }
  if (t.protocol !== 'https:' || !ALLOW.test(t.hostname)) return new Response('bad host', { status: 400 });
  const w = clamp(parseInt(u.searchParams.get('w'), 10) || 520, 40, 1800);
  const q = clamp(parseInt(u.searchParams.get('q'), 10) || 80, 40, 95);
  const cache = caches.default;
  const key = new Request(u.origin + '/img-opt?u=' + encodeURIComponent(t.href) + '&w=' + w + '&q=' + q);
  const hit = await cache.match(key);
  if (hit) return hit;

  let body = null, type = '';
  try {
    const r = await fetch(t.href, { cf: { image: { width: w, fit: 'scale-down', quality: q, format: 'webp' }, cacheEverything: true } });
    const ct = r.headers.get('content-type') || '';
    if (r.ok && /image\/(webp|avif)/i.test(ct)) { body = await r.arrayBuffer(); type = ct; }
  } catch (_) {}
  if (!body) {
    try {
      const r = await fetch('https://wsrv.nl/?url=' + encodeURIComponent(t.host + t.pathname + t.search) + '&w=' + w + '&we&output=webp&q=' + q);
      const ct = r.headers.get('content-type') || '';
      if (r.ok && /^image\//i.test(ct)) { body = await r.arrayBuffer(); type = ct; }
    } catch (_) {}
  }
  if (!body) return new Response('upstream', { status: 502 });
  const res = new Response(body, { status: 200, headers: {
    'Content-Type': type, 'Cache-Control': 'public, max-age=2592000, immutable', 'Access-Control-Allow-Origin': '*', 'Vary': 'Accept'
  } });
  ctx.waitUntil(cache.put(key, res.clone()));
  return res;
}
