#!/usr/bin/env node
/**
 * TrendAB — Free Static Product Preview & SEO Generator (SHEIN / AliExpress style)
 * Generates lightweight /p/<id>/index.html + sitemap.xml on https://trendab.web.app/
 * Zero dependencies (Node 18+), incremental SHA-1 cache (fast even for thousands of products).
 * Never modifies index.html, JS, CSS, manifest, sw.js, or existing site files.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const SITE_URL = (process.env.TRENDAB_SITE_URL || 'https://trendab.web.app').replace(/\/+$/, '');
const DB_URL = (process.env.TRENDAB_DB_URL || 'https://bushra-online-4f2d7-default-rtdb.firebaseio.com').replace(/\/+$/, '');
const OUT_ROOT = process.cwd();
const PAGES_DIR = path.join(OUT_ROOT, 'p');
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

function safeSlug(id) {
  return String(id || '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '-');
}

function formatPrice(p, rate) {
  const baseUsd = Number(p.priceUsd || 0);
  const disc = Math.max(0, Math.min(95, Number(p.discount || 0)));
  const finalUsd = disc > 0 ? baseUsd * (1 - disc / 100) : baseUsd;
  const isGlobal = p.origin === 'global' || p.isGlobal === true || p.imported === true;
  if (isGlobal) {
    return {
      text: `$${Number(finalUsd.toFixed(2))}`,
      value: Number(finalUsd.toFixed(2)),
      currency: 'USD',
    };
  }
  const syp = Math.round(finalUsd * rate);
  return {
    text: `${syp.toLocaleString('en-US')} ل.س`,
    value: syp,
    currency: 'SYP',
  };
}

function buildProductHtml(p, slug, rate, today) {
  const name = String(p.name || 'منتج TrendAB').trim();
  const rawDesc = String(p.desc || p.description || '').replace(/\s+/g, ' ').trim();
  const price = formatPrice(p, rate);
  const desc = rawDesc
    ? `${price.text} — ${rawDesc}`.slice(0, 180)
    : `${price.text} — اطلب الآن من متجر TrendAB مع توصيل لجميع المحافظات السورية.`;

  const imgCandidate = String(p.image || '').trim();
  const image = /^https?:\/\//i.test(imgCandidate)
    ? imgCandidate
    : `${SITE_URL}/icon-512.png`;

  const canonical = `${SITE_URL}/p/${slug}/`;
  const redirectUrl = `${SITE_URL}/?product=${encodeURIComponent(String(p.id))}`;
  const availability = p.inStock === false
    ? 'https://schema.org/OutOfStock'
    : 'https://schema.org/InStock';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    image: [image],
    description: desc,
    sku: String(p.id),
    brand: { '@type': 'Brand', name: String(p.brand || 'TrendAB') },
    offers: {
      '@type': 'Offer',
      url: canonical,
      priceCurrency: price.currency,
      price: String(price.value),
      availability,
      itemCondition: 'https://schema.org/NewCondition',
    },
  };

  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escHtml(name)} | TrendAB</title>
  <meta name="description" content="${escHtml(desc)}" />
  <link rel="canonical" href="${escHtml(canonical)}" />
  <meta property="og:type" content="product" />
  <meta property="og:site_name" content="TrendAB | تريند أَب" />
  <meta property="og:title" content="${escHtml(name)} — ${escHtml(price.text)}" />
  <meta property="og:description" content="${escHtml(desc)}" />
  <meta property="og:image" content="${escHtml(image)}" />
  <meta property="og:url" content="${escHtml(canonical)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escHtml(name)} — ${escHtml(price.text)}" />
  <meta name="twitter:description" content="${escHtml(desc)}" />
  <meta name="twitter:image" content="${escHtml(image)}" />
  <meta http-equiv="refresh" content="0;url=${escHtml(redirectUrl)}" />
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <script>location.replace(${JSON.stringify(redirectUrl)});</script>
</head>
<body style="font-family:system-ui,-apple-system,sans-serif;text-align:center;padding:48px 16px;background:#f8fafc;color:#0f172a;margin:0;">
  <img src="${escHtml(image)}" alt="${escHtml(name)}" style="width:160px;height:160px;object-fit:cover;border-radius:16px;box-shadow:0 8px 24px rgba(0,0,0,.08);" />
  <h1 style="font-size:20px;margin:16px 0 6px;">${escHtml(name)}</h1>
  <p style="font-size:18px;font-weight:800;color:#0f766e;margin:0 0 18px;">${escHtml(price.text)}</p>
  <a href="${escHtml(redirectUrl)}" style="display:inline-block;padding:12px 24px;border-radius:12px;background:#0f766e;color:#fff;text-decoration:none;font-weight:700;">عرض المنتج في متجر TrendAB</a>
  <!-- updated: ${today} -->
</body>
</html>
`;
}

function buildSitemap(entries, today) {
  const urls = [
    `  <url>\n    <loc>${escXml(SITE_URL)}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n  </url>`,
    `  <url>\n    <loc>${escXml(SITE_URL)}/privacy.html</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.4</priority>\n  </url>`,
    ...entries.map((e) =>
      `  <url>\n    <loc>${escXml(SITE_URL)}/p/${escXml(e.slug)}/</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`
    ),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

async function fetchData() {
  if (MOCK_FILE) {
    const raw = JSON.parse(fs.readFileSync(MOCK_FILE, 'utf8'));
    return {
      products: Array.isArray(raw.products) ? raw.products : Object.values(raw.products || {}),
      rate: Math.max(1, Number(raw.exchangeRate || 155)),
    };
  }
  // Primary TrendAB Firebase RTDB path is /store.json ({ products, exchangeRate, ... })
  let storeJson = null;
  const storeRes = await fetch(`${DB_URL}/store.json`).catch(() => null);
  if (storeRes && storeRes.ok) {
    storeJson = await storeRes.json();
  }
  let rawProds = null;
  let rateVal = 155;
  if (storeJson && typeof storeJson === 'object') {
    rawProds = storeJson.products ?? null;
    if (Number(storeJson.exchangeRate || 0) > 0) rateVal = Number(storeJson.exchangeRate);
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
  };
}

async function main() {
  const { products, rate } = await fetchData();
  const today = new Date().toISOString().slice(0, 10);
  const cache = fs.existsSync(CACHE_PATH)
    ? JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'))
    : {};
  const nextCache = {};
  const activeSlugs = new Set();
  const sitemapEntries = [];
  let written = 0;
  let skipped = 0;

  fs.mkdirSync(PAGES_DIR, { recursive: true });

  for (const p of products) {
    const slug = safeSlug(p.id);
    if (!slug) continue;
    activeSlugs.add(slug);

    const htmlBody = buildProductHtml(p, slug, rate, today);
    const hash = crypto
      .createHash('sha1')
      .update(htmlBody.replace(/<!-- updated: \d{4}-\d{2}-\d{2} -->/, ''))
      .digest('hex');

    const dir = path.join(PAGES_DIR, slug);
    const filePath = path.join(dir, 'index.html');
    const prev = cache[slug];

    if (prev && prev.hash === hash && fs.existsSync(filePath)) {
      nextCache[slug] = prev;
      skipped++;
    } else {
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(filePath, htmlBody, 'utf8');
      nextCache[slug] = { hash, lastmod: today };
      written++;
    }
    sitemapEntries.push({ slug, lastmod: nextCache[slug].lastmod });
  }

  // Remove deleted product folders cleanly
  let removed = 0;
  if (fs.existsSync(PAGES_DIR)) {
    for (const entry of fs.readdirSync(PAGES_DIR, { withFileTypes: true })) {
      if (entry.isDirectory() && !activeSlugs.has(entry.name)) {
        fs.rmSync(path.join(PAGES_DIR, entry.name), { recursive: true, force: true });
        removed++;
      }
    }
  }

  fs.writeFileSync(SITEMAP_PATH, buildSitemap(sitemapEntries, today), 'utf8');
  fs.writeFileSync(CACHE_PATH, JSON.stringify(nextCache, null, 2), 'utf8');

  console.log(
    `TrendAB SEO done: total=${products.length}, written=${written}, skipped=${skipped}, removed=${removed}, rate=${rate}`
  );
}

main().catch((err) => {
  console.error('SEO generation failed:', err);
  process.exit(1);
});
