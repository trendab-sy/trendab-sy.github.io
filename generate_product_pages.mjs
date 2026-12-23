#!/usr/bin/env node
function roundSyp(v) { const x = Number(v); if (!isFinite(x) || x <= 0) return 0; const step = x >= 500 ? 10 : 5; return Math.ceil(x / step) * step; }
/**
 * TrendAB — Legendary Static SEO Generator (SHEIN / AliExpress / Noon level)
 * Generates:
 *   1. Standalone indexable Product pages: /p/<id>/index.html (+ related products internal links, Product + BreadcrumbList JSON-LD)
 *   2. Standalone indexable Category pages: /c/<catSlug>/index.html (CollectionPage + ItemList + BreadcrumbList JSON-LD)
 *   3. Google Image Sitemap: /sitemap.xml (home + privacy + all categories + all products + <image:image>)
 * Zero dependencies (Node 18+), incremental SHA-1 cache.
 * Never modifies index.html, JS, CSS, manifest.json, sw.js, or existing app files.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const SITE_URL = (process.env.TRENDAB_SITE_URL || 'https://trendab.web.app').replace(/\/+$/, '');
const DB_URL = (process.env.TRENDAB_DB_URL || 'https://bushra-online-4f2d7-default-rtdb.firebaseio.com').replace(/\/+$/, '');
const OUT_ROOT = process.cwd();
const PAGES_DIR = path.join(OUT_ROOT, 'p');
const CATS_DIR = path.join(OUT_ROOT, 'c');
const SITEMAP_PATH = path.join(OUT_ROOT, 'sitemap.xml');
const CACHE_PATH = path.join(OUT_ROOT, '.seo_cache.json');
const MOCK_FILE = process.env.TRENDAB_MOCK_JSON || '';

function escHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escXml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function safeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function safeSlug(id) {
  return String(id || '').trim().replace(/[^a-zA-Z0-9_-]/g, '-');
}

function catSlug(name) {
  const clean = String(name || 'all').trim().toLowerCase();
  const h = crypto.createHash('sha1').update(clean).digest('hex').slice(0, 8);
  const ascii = clean.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return ascii ? `${ascii}-${h}` : `cat-${h}`;
}

function formatPrice(p, rate, localRate) {
  const baseUsd = Number(p.priceUsd || 0);
  const disc = Math.max(0, Math.min(95, Number(p.discount || 0)));
  const finalUsd = disc > 0 ? baseUsd * (1 - disc / 100) : baseUsd;
  const isGlobal = p.origin === 'global' || p.isGlobal === true || p.imported === true;
  if (isGlobal) {
    const gSyp = roundSyp(finalUsd * rate);
    const gOldSyp = roundSyp(baseUsd * rate);
    return {
      text: `${gSyp.toLocaleString('en-US')} ل.س`,
      oldText: disc > 0 ? `${gOldSyp.toLocaleString('en-US')} ل.س` : '',
      value: gSyp,
      discount: disc,
      currency: 'SYP',
      originLabel: 'طلب عالمي',
    };
  }
  const lRate = (typeof localRate === 'number' && localRate > 0) ? localRate : rate;
  const syp = roundSyp(finalUsd * lRate);
  const oldSyp = roundSyp(baseUsd * lRate);
  return {
    text: `${syp.toLocaleString('en-US')} ل.س`,
    oldText: disc > 0 ? `${oldSyp.toLocaleString('en-US')} ل.س` : '',
    value: syp,
    discount: disc,
    currency: 'SYP',
    originLabel: 'متوفر محلياً',
  };
}

function productImage(p) {
  const img = String(p.image || '').trim();
  return /^https?:\/\//i.test(img) ? img : `${SITE_URL}/icon-512.png`;
}

const SHARED_CSS = `
:root{--bg:#f8fafc;--card:#fff;--text:#0f172a;--muted:#64748b;--brand:#0f766e;--brand-dark:#0d5f59;--border:#e2e8f0;--danger:#e11d48;--chip:rgba(15,118,110,.09)}
@media (prefers-color-scheme:dark){:root{--bg:#0b1220;--card:#111a2b;--text:#f1f5f9;--muted:#94a3b8;--border:#23314a;--chip:rgba(45,212,191,.13)}}
*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--bg);color:var(--text);line-height:1.6}
.wrap{max-width:960px;margin:0 auto;padding:14px 14px 44px}
.top{display:flex;align-items:center;justify-content:space-between;padding:8px 2px 14px;gap:10px}
.brand{display:flex;align-items:center;gap:8px;text-decoration:none;color:var(--text);font-weight:900;font-size:16px}
.brand img{width:32px;height:32px;border-radius:8px;border:1px solid var(--border)}
.crumb{font-size:12px;color:var(--muted);margin-bottom:10px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.crumb a{color:var(--brand);text-decoration:none;font-weight:700}
.card{background:var(--card);border:1px solid var(--border);border-radius:20px;overflow:hidden;box-shadow:0 10px 30px rgba(15,23,42,.06)}
.imgbox{position:relative;background:#fff;aspect-ratio:1/1;max-height:460px;width:100%;display:flex;align-items:center;justify-content:center;overflow:hidden}
.imgbox img{width:100%;height:100%;object-fit:contain}
.badge{position:absolute;top:12px;right:12px;background:var(--danger);color:#fff;font-size:12px;font-weight:800;padding:4px 10px;border-radius:999px}
.content{padding:18px 18px 22px}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
.tag{font-size:11.5px;font-weight:700;padding:3px 10px;border-radius:999px;background:var(--chip);color:var(--brand);text-decoration:none}
h1{font-size:21px;line-height:1.4;margin:0 0 10px;font-weight:800}
h2{font-size:17px;margin:24px 0 12px;font-weight:800}
.priceRow{display:flex;align-items:baseline;gap:10px;margin:0 0 12px}
.price{font-size:24px;font-weight:900;color:var(--brand)}
.old{font-size:15px;color:var(--muted);text-decoration:line-through}
.desc{font-size:14.5px;color:var(--muted);margin:0 0 20px;white-space:pre-line}
.cta{display:block;width:100%;text-align:center;padding:14px 20px;border-radius:14px;background:var(--brand);color:#fff;text-decoration:none;font-weight:800;font-size:15.5px}
.cta:hover{background:var(--brand-dark)}
.sec{display:block;width:100%;text-align:center;padding:11px 16px;margin-top:10px;border-radius:14px;border:1px solid var(--border);color:var(--text);text-decoration:none;font-weight:700;font-size:14px}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
@media (min-width:680px){.grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
.mini{background:var(--card);border:1px solid var(--border);border-radius:14px;overflow:hidden;text-decoration:none;color:var(--text);display:flex;flex-direction:column}
.mini img{width:100%;aspect-ratio:1/1;object-fit:cover;background:#fff}
.mini .meta{padding:8px 10px}
.mini .ttl{font-size:12.5px;font-weight:700;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:34px}
.mini .pr{font-size:13.5px;font-weight:900;color:var(--brand);margin-top:4px}
.catbar{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}
.catbar a{padding:6px 12px;border-radius:999px;border:1px solid var(--border);background:var(--card);color:var(--text);text-decoration:none;font-size:12.5px;font-weight:700}
.catbar a.active{background:var(--brand);color:#fff;border-color:var(--brand)}
.foot{text-align:center;font-size:12px;color:var(--muted);margin-top:22px}
`;

function buildProductHtml(p, slug, catInfo, related, rate, localRate, today) {
  const name = String(p.name || 'منتج TrendAB').trim();
  const category = catInfo.name;
  const rawDesc = String(p.desc || p.description || '').replace(/\s+/g, ' ').trim();
  const price = formatPrice(p, rate, localRate);
  const metaDesc = rawDesc
    ? `${price.text} — ${rawDesc}`.slice(0, 175)
    : `${price.text} — اطلب الآن من متجر وتطبيق TrendAB في سوريا مع توصيل إلى حلب ودمشق وجميع المحافظات السورية.`;
  const bodyDesc = rawDesc || 'اطلب هذا المنتج الآن عبر متجر وتطبيق TrendAB (تريند أَب) مع توصيل سريع إلى جميع المحافظات السورية.';
  const image = productImage(p);
  const canonical = `${SITE_URL}/p/${slug}/`;
  const catUrl = `${SITE_URL}/c/${catInfo.slug}/`;
  const appUrl = `${SITE_URL}/?product=${encodeURIComponent(String(p.id))}`;
  const inStock = p.inStock !== false;
  const availability = inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name,
        image: [image],
        description: metaDesc,
        sku: String(p.id),
        category,
        brand: { '@type': 'Brand', name: String(p.brand || 'TrendAB') },
        offers: {
          '@type': 'Offer',
          url: canonical,
          priceCurrency: price.currency,
          price: String(price.value),
          availability,
          itemCondition: 'https://schema.org/NewCondition',
          seller: { '@type': 'Organization', name: 'TrendAB' },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'TrendAB', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: category, item: catUrl },
          { '@type': 'ListItem', position: 3, name, item: canonical },
        ],
      },
    ],
  };

  const relatedHtml = related.length
    ? `<section><h2>منتجات مشابهة من ${escHtml(category)}</h2><div class="grid">${related
        .map((r) => {
          const rp = formatPrice(r, rate, localRate);
          const rSlug = safeSlug(r.id);
          return `<a class="mini" href="${escHtml(SITE_URL)}/p/${escHtml(rSlug)}/"><img loading="lazy" src="${escHtml(productImage(r))}" alt="${escHtml(r.name)}" onerror="this.onerror=null;this.src='${escHtml(SITE_URL)}/icon-512.png';" /><div class="meta"><div class="ttl">${escHtml(r.name)}</div><div class="pr">${escHtml(rp.text)}</div></div></a>`;
        })
        .join('')}</div></section>`
    : '';

  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escHtml(name)} | TrendAB</title>
  <meta name="description" content="${escHtml(metaDesc)}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${escHtml(canonical)}" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="apple-touch-icon" href="/icon-192.png" />
  <meta property="og:type" content="product" />
  <meta property="og:site_name" content="TrendAB | تريند أَب" />
  <meta property="og:title" content="${escHtml(name)} — ${escHtml(price.text)}" />
  <meta property="og:description" content="${escHtml(metaDesc)}" />
  <meta property="og:image" content="${escHtml(image)}" />
  <meta property="og:url" content="${escHtml(canonical)}" />
  <meta property="og:locale" content="ar_SY" />
  <meta property="product:price:amount" content="${escHtml(price.value)}" />
  <meta property="product:price:currency" content="${escHtml(price.currency)}" />
  <link rel="alternate" hreflang="ar-SY" href="${escHtml(canonical)}" />
  <link rel="alternate" hreflang="x-default" href="${escHtml(canonical)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escHtml(name)} — ${escHtml(price.text)}" />
  <meta name="twitter:description" content="${escHtml(metaDesc)}" />
  <meta name="twitter:image" content="${escHtml(image)}" />
  <meta property="product:availability" content="${inStock ? 'in stock' : 'out of stock'}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escHtml(name)} — ${escHtml(price.text)}" />
  <meta name="twitter:description" content="${escHtml(metaDesc)}" />
  <meta name="twitter:image" content="${escHtml(image)}" />
  <script type="application/ld+json">${safeJsonLd(jsonLd)}</script>
  <style>${SHARED_CSS}</style>
</head>
<body>
  <main class="wrap">
    <header class="top">
      <a class="brand" href="${escHtml(SITE_URL)}/">
        <img src="${escHtml(SITE_URL)}/icon-96.png" alt="TrendAB" />
        <span>TrendAB | تريند أَب</span>
      </a>
      <span style="font-size:12px;color:var(--muted);font-weight:700">${inStock ? 'متوفر للطلب' : 'نفدت الكمية'}</span>
    </header>
    <nav class="crumb" aria-label="breadcrumb">
      <a href="${escHtml(SITE_URL)}/">الرئيسية</a><span>›</span>
      <a href="${escHtml(catUrl)}">${escHtml(category)}</a><span>›</span>
      <span>${escHtml(name)}</span>
    </nav>
    <article class="card">
      <div class="imgbox">
        ${price.discount > 0 ? `<span class="badge">خصم ${price.discount}%</span>` : ''}
        <img src="${escHtml(image)}" alt="${escHtml(name)}" onerror="this.onerror=null;this.src='${escHtml(SITE_URL)}/icon-512.png';" />
      </div>
      <div class="content">
        <div class="tags">
          <a class="tag" href="${escHtml(catUrl)}">${escHtml(category)}</a>
          <span class="tag">${escHtml(price.originLabel)}</span>
          <span class="tag">توصيل جميع المحافظات السورية</span>
        </div>
        <h1>${escHtml(name)}</h1>
        <div class="priceRow">
          <span class="price">${escHtml(price.text)}</span>
          ${price.oldText ? `<span class="old">${escHtml(price.oldText)}</span>` : ''}
        </div>
        <p class="desc">${escHtml(bodyDesc)}</p>
        <a class="cta" href="${escHtml(appUrl)}">افتح المنتج واطلب الآن في TrendAB</a>
        <a class="sec" href="${escHtml(catUrl)}">تصفّح قسم ${escHtml(category)}</a>
      </div>
    </article>
    ${relatedHtml}
    <footer class="foot">متجر وتطبيق TrendAB للتسوق الإلكتروني في سوريا · <!-- updated: ${today} --></footer>
  </main>
</body>
</html>
`;
}

function buildCategoryHtml(catInfo, allCats, items, rate, localRate, today) {
  const canonical = `${SITE_URL}/c/${catInfo.slug}/`;
  const title = `${catInfo.name} | تسوق أونلاين في سوريا — TrendAB`;
  const desc = `تصفّح ${items.length} منتجاً في قسم ${catInfo.name} عبر متجر وتطبيق TrendAB (تريند أَب) مع توصيل إلى حلب ودمشق وجميع المحافظات السورية.`;
  const firstImg = items.length ? productImage(items[0]) : `${SITE_URL}/icon-512.png`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: title,
        description: desc,
        url: canonical,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: items.length,
          itemListElement: items.slice(0, 50).map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `${SITE_URL}/p/${safeSlug(p.id)}/`,
            name: String(p.name || ''),
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'TrendAB', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: catInfo.name, item: canonical },
        ],
      },
    ],
  };

  const navHtml = allCats
    .map(
      (c) =>
        `<a class="${c.slug === catInfo.slug ? 'active' : ''}" href="${escHtml(SITE_URL)}/c/${escHtml(c.slug)}/">${escHtml(c.name)} (${c.count})</a>`
    )
    .join('');

  const gridHtml = items
    .map((p) => {
      const pr = formatPrice(p, rate, localRate);
      const pSlug = safeSlug(p.id);
      return `<a class="mini" href="${escHtml(SITE_URL)}/p/${escHtml(pSlug)}/"><img loading="lazy" src="${escHtml(productImage(p))}" alt="${escHtml(p.name)}" onerror="this.onerror=null;this.src='${escHtml(SITE_URL)}/icon-512.png';" /><div class="meta"><div class="ttl">${escHtml(p.name)}</div><div class="pr">${escHtml(pr.text)}</div></div></a>`;
    })
    .join('');

  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escHtml(title)}</title>
  <meta name="description" content="${escHtml(desc)}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${escHtml(canonical)}" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="TrendAB | تريند أَب" />
  <meta property="og:title" content="${escHtml(title)}" />
  <meta property="og:description" content="${escHtml(desc)}" />
  <meta property="og:image" content="${escHtml(firstImg)}" />
  <meta property="og:url" content="${escHtml(canonical)}" />
  <link rel="alternate" hreflang="ar-SY" href="${escHtml(canonical)}" />
  <link rel="alternate" hreflang="x-default" href="${escHtml(canonical)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escHtml(title)}" />
  <meta name="twitter:description" content="${escHtml(desc)}" />
  <meta name="twitter:image" content="${escHtml(firstImg)}" />
  <script type="application/ld+json">${safeJsonLd(jsonLd)}</script>
  <style>${SHARED_CSS}</style>
</head>
<body>
  <main class="wrap">
    <header class="top">
      <a class="brand" href="${escHtml(SITE_URL)}/">
        <img src="${escHtml(SITE_URL)}/icon-96.png" alt="TrendAB" />
        <span>TrendAB | تريند أَب</span>
      </a>
      <a class="tag" href="${escHtml(SITE_URL)}/">فتح المتجر الكامل</a>
    </header>
    <nav class="crumb" aria-label="breadcrumb">
      <a href="${escHtml(SITE_URL)}/">الرئيسية</a><span>›</span>
      <span>${escHtml(catInfo.name)}</span>
    </nav>
    <h1>${escHtml(catInfo.name)} (${items.length})</h1>
    <div class="catbar">${navHtml}</div>
    <div class="grid">${gridHtml}</div>
    <footer class="foot">متجر وتطبيق TrendAB للتسوق الإلكتروني في سوريا · <!-- updated: ${today} --></footer>
  </main>
</body>
</html>
`;
}

function buildSitemap(catEntries, prodEntries, today) {
  const urls = [
    `  <url>\n    <loc>${escXml(SITE_URL)}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n  </url>`,
    `  <url>\n    <loc>${escXml(SITE_URL)}/about.html</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>`,
    `  <url>\n    <loc>${escXml(SITE_URL)}/terms.html</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.5</priority>\n  </url>`,
    `  <url>\n    <loc>${escXml(SITE_URL)}/privacy.html</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.5</priority>\n  </url>`,
    ...catEntries.map(
      (c) =>
        `  <url>\n    <loc>${escXml(SITE_URL)}/c/${escXml(c.slug)}/</loc>\n    <lastmod>${c.lastmod}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>0.9</priority>\n  </url>`
    ),
    ...prodEntries.map((e) => {
      const imgTag =
        e.image && /^https?:\/\//i.test(e.image)
          ? `\n    <image:image><image:loc>${escXml(e.image)}</image:loc><image:title>${escXml(e.name)}</image:title></image:image>`
          : '';
      return `  <url>\n    <loc>${escXml(SITE_URL)}/p/${escXml(e.slug)}/</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>${imgTag}\n  </url>`;
    }),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`;
}

async function fetchData() {
  if (MOCK_FILE) {
    const raw = JSON.parse(fs.readFileSync(MOCK_FILE, 'utf8'));
    return {
      products: Array.isArray(raw.products) ? raw.products : Object.values(raw.products || {}),
      rate: Math.max(1, Number(raw.exchangeRate || 156)),
      localRate: Math.max(1, Number(raw.localExchangeRate || 156)),
    };
  }
  let storeJson = null;
  const storeRes = await fetch(`${DB_URL}/store.json`).catch(() => null);
  if (storeRes && storeRes.ok) {
    storeJson = await storeRes.json();
  }
  let rawProds = null;
  let rateVal = 156;
  let localRateVal = 156;
  if (storeJson && typeof storeJson === 'object') {
    rawProds = storeJson.products ?? null;
    if (Number(storeJson.exchangeRate || 0) > 0) rateVal = Number(storeJson.exchangeRate);
    if (Number(storeJson.localExchangeRate || 0) > 0) localRateVal = Number(storeJson.localExchangeRate);
  }
  const cfgRes = await fetch(`${DB_URL}/storeConfig.json`).catch(() => null);
  if (cfgRes && cfgRes.ok) {
    const cfgJson = await cfgRes.json().catch(() => null);
    if (cfgJson && typeof cfgJson === 'object') {
      if (Number(cfgJson.localExchangeRate || 0) > 0) localRateVal = Number(cfgJson.localExchangeRate);
      if (Number(cfgJson.exchangeRate || 0) > 0) rateVal = Number(cfgJson.exchangeRate);
    }
  }
  if (!rawProds) {
    const prodRes = await fetch(`${DB_URL}/products.json`);
    if (!prodRes.ok) {
      throw new Error(`Failed to fetch /store.json and /products.json: HTTP ${prodRes.status}`);
    }
    rawProds = await prodRes.json();
    const rateRes = await fetch(`${DB_URL}/exchangeRate.json`).catch(() => null);
    if (rateRes && rateRes.ok) {
      const rj = await rateRes.json();
      if (Number(rj || 0) > 0) rateVal = Number(rj);
    }
  }
  const products = Array.isArray(rawProds)
    ? rawProds
    : (rawProds && typeof rawProds === 'object' ? Object.values(rawProds) : []);
  return {
    products: products.filter((p) => p && p.id && p.name && p.hidden !== true),
    rate: Math.max(1, rateVal),
    localRate: Math.max(1, localRateVal),
  };
}

function writeIfChanged(filePath, htmlBody, cacheKey, cache, nextCache, today) {
  const hash = crypto
    .createHash('sha1')
    .update(htmlBody.replace(/<!-- updated: \d{4}-\d{2}-\d{2} -->/, ''))
    .digest('hex');
  const prev = cache[cacheKey];
  if (prev && prev.hash === hash && fs.existsSync(filePath)) {
    nextCache[cacheKey] = prev;
    return false;
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, htmlBody, 'utf8');
  nextCache[cacheKey] = { hash, lastmod: today };
  return true;
}

function pruneDirs(parentDir, activeSet) {
  let removed = 0;
  if (!fs.existsSync(parentDir)) return removed;
  for (const entry of fs.readdirSync(parentDir, { withFileTypes: true })) {
    if (entry.isDirectory() && !activeSet.has(entry.name)) {
      fs.rmSync(path.join(parentDir, entry.name), { recursive: true, force: true });
      removed++;
    }
  }
  return removed;
}

async function main() {
  const { products, rate, localRate } = await fetchData();
  const today = new Date().toISOString().slice(0, 10);
  const cache = fs.existsSync(CACHE_PATH)
    ? JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'))
    : {};
  const nextCache = {};
  const activeProdSlugs = new Set();
  const activeCatSlugs = new Set();

  // Group products by category
  const catMap = new Map();
  for (const p of products) {
    const cName = String(p.category || p.cat || 'منتجات متنوعة').trim() || 'منتجات متنوعة';
    if (!catMap.has(cName)) catMap.set(cName, []);
    catMap.get(cName).push(p);
  }
  const allCats = Array.from(catMap.entries()).map(([name, items]) => ({
    name,
    slug: catSlug(name),
    count: items.length,
    items,
  }));
  const catByName = new Map(allCats.map((c) => [c.name, c]));

  let written = 0;
  let skipped = 0;
  const prodEntries = [];
  const catEntries = [];

  fs.mkdirSync(PAGES_DIR, { recursive: true });
  fs.mkdirSync(CATS_DIR, { recursive: true });

  for (const p of products) {
    const slug = safeSlug(p.id);
    if (!slug) continue;
    activeProdSlugs.add(slug);
    const cName = String(p.category || p.cat || 'منتجات متنوعة').trim() || 'منتجات متنوعة';
    const catInfo = catByName.get(cName);
    const related = (catInfo.items || []).filter((x) => x.id !== p.id).slice(0, 4);
    const htmlBody = buildProductHtml(p, slug, catInfo, related, rate, localRate, today);
    const key = `p:${slug}`;
    if (writeIfChanged(path.join(PAGES_DIR, slug, 'index.html'), htmlBody, key, cache, nextCache, today)) {
      written++;
    } else {
      skipped++;
    }
    prodEntries.push({
      slug,
      lastmod: nextCache[key].lastmod,
      image: productImage(p),
      name: String(p.name || ''),
    });
  }

  for (const c of allCats) {
    activeCatSlugs.add(c.slug);
    const htmlBody = buildCategoryHtml(c, allCats, c.items, rate, localRate, today);
    const key = `c:${c.slug}`;
    if (writeIfChanged(path.join(CATS_DIR, c.slug, 'index.html'), htmlBody, key, cache, nextCache, today)) {
      written++;
    } else {
      skipped++;
    }
    catEntries.push({ slug: c.slug, lastmod: nextCache[key].lastmod });
  }

  const removed = pruneDirs(PAGES_DIR, activeProdSlugs) + pruneDirs(CATS_DIR, activeCatSlugs);

  fs.writeFileSync(SITEMAP_PATH, buildSitemap(catEntries, prodEntries, today), 'utf8');
  fs.writeFileSync(CACHE_PATH, JSON.stringify(nextCache, null, 2), 'utf8');

  console.log(
    `TrendAB SEO done: products=${products.length}, categories=${allCats.length}, written=${written}, skipped=${skipped}, removed=${removed}, rate=${rate}, localRate=${localRate}`
  );
}

main().catch((err) => {
  console.error('SEO generation failed:', err);
  process.exit(1);
});
