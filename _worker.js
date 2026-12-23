// Cloudflare Pages Edge Worker:
// 1) / & /index.html: حقن البيانات العامة من Firebase (كاش 30 ثانية للبيانات فقط) مع منع تخزين HTML
// 2) /img-opt: ضغط وتحويل الصور إلى WebP لتوفير باقة الإنترنت وتسريع التحميل
const ALLOW = /^(i\.ibb\.co|res\.cloudinary\.com)$/i;
const FB_STORE_URL = 'https://bushra-online-4f2d7-default-rtdb.firebaseio.com/store.json';
let __fbSaCache = { token: '', exp: 0 };
function b64url(bytes) {
  let s = '';
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) s += String.fromCharCode(arr[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}
function pemToArrayBuffer(pem) {
  const b64 = String(pem || '').replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out.buffer;
}
async function getFbAccessToken(env) {
  const now = Math.floor(Date.now() / 1000);
  if (__fbSaCache.token && __fbSaCache.exp > now + 60) return __fbSaCache.token;
  const raw = env && typeof env.FIREBASE_SERVICE_ACCOUNT === 'string' ? env.FIREBASE_SERVICE_ACCOUNT.trim() : '';
  if (!raw) return '';
  try {
    const sa = JSON.parse(raw);
    if (!sa.client_email || !sa.private_key) return '';
    const enc = new TextEncoder();
    const hdr = b64url(enc.encode(JSON.stringify({ alg: 'RS256', typ: 'JWT' })));
    const payload = b64url(enc.encode(JSON.stringify({
      iss: sa.client_email,
      sub: sa.client_email,
      aud: 'https://oauth2.googleapis.com/token',
      scope: 'https://www.googleapis.com/auth/firebase.database https://www.googleapis.com/auth/userinfo.email',
      iat: now,
      exp: now + 3600
    })));
    const signingInput = hdr + '.' + payload;
    const key = await crypto.subtle.importKey(
      'pkcs8',
      pemToArrayBuffer(sa.private_key),
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
      false,
      ['sign']
    );
    const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, enc.encode(signingInput));
    const jwt = signingInput + '.' + b64url(sig);
    const tr = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=' + encodeURIComponent(jwt)
    });
    if (!tr.ok) return '';
    const td = await tr.json();
    if (!td.access_token) return '';
    __fbSaCache = { token: td.access_token, exp: now + (Number(td.expires_in) || 3600) };
    return td.access_token;
  } catch (_) {
    return '';
  }
}
async function fbUrl(path, env) {
  const base = 'https://bushra-online-4f2d7-default-rtdb.firebaseio.com/' + path;
  const tok = await getFbAccessToken(env);
  if (tok) return base + (base.includes('?') ? '&' : '?') + 'access_token=' + encodeURIComponent(tok);
  const auth = env && typeof env.FIREBASE_DB_SECRET === 'string' ? env.FIREBASE_DB_SECRET.trim() : '';
  return auth ? base + (base.includes('?') ? '&' : '?') + 'auth=' + encodeURIComponent(auth) : base;
}

const clamp = (n, a, b) => Math.min(b, Math.max(a, Number.isFinite(n) ? n : a));
const NO_CACHE_PATHS = new Set(['/', '/index.html', '/sw.js', '/manifest.json', '/store_config.js', '/store-fixes.js', '/store-plus.js']);
const CSP_POLICY = "default-src 'self'; script-src 'self' https://accounts.google.com https://www.googleapis.com https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline' https://accounts.google.com; img-src 'self' data: blob: https://i.ibb.co https://res.cloudinary.com https://wsrv.nl https://drive.usercontent.google.com https://*.googleusercontent.com https://accounts.google.com; font-src 'self' data:; connect-src 'self' https://trendab.web.app https://trendab.pages.dev https://challenges.cloudflare.com https://bushra-online-4f2d7-default-rtdb.firebaseio.com https://*.firebaseio.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://accounts.google.com https://www.googleapis.com https://trendab-ai.trendab-store.workers.dev https://trendab-push.trendab-store.workers.dev https://i.ibb.co https://res.cloudinary.com https://wsrv.nl; frame-src 'self' https://accounts.google.com https://challenges.cloudflare.com; object-src 'none'; base-uri 'self'; form-action 'self' https://wa.me; frame-ancestors 'self'";
const SEC_HEADERS = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'X-Content-Type-Options': 'nosniff',
  'X-Permitted-Cross-Domain-Policies': 'none',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'Content-Security-Policy': CSP_POLICY
};
const _rlMap = new Map();
function checkRateLimit(req, keyPrefix, maxReq, windowMs) {
  const ip = req.headers.get('CF-Connecting-IP') || req.headers.get('X-Forwarded-For') || 'unknown';
  const k = keyPrefix + ':' + ip;
  const now = Date.now();
  let rec = _rlMap.get(k);
  if (!rec || now - rec.ts > windowMs) rec = { ts: now, count: 0 };
  rec.count++;
  _rlMap.set(k, rec);
  if (_rlMap.size > 2000) {
    for (const [mk, mv] of _rlMap) { if (now - mv.ts > windowMs) _rlMap.delete(mk); }
  }
  return rec.count <= maxReq;
}
function cleanStr(v, max) {
  return String(v == null ? '' : v).replace(/<[^>]*>/g, '').replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, max || 200);
}
function catalogUnitPrice(cat) {
  if (!cat) return NaN;
  if (Number(cat.sourceBaseUsd) > 0 && Number(cat.fixedMarginUsd) >= 0 && Number(cat.sourceDiscount) > 0) {
    return Number((Number(cat.sourceBaseUsd) * (1 - Math.min(90, Number(cat.sourceDiscount)) / 100) + Number(cat.fixedMarginUsd)).toFixed(2));
  }
  const base = Number(cat.priceUsd);
  const d = Number(cat.discount || 0);
  return Number.isFinite(base) ? Number((d > 0 && d < 95 ? base * (1 - d / 100) : base).toFixed(2)) : NaN;
}
function safeCatalogImage(cat, requested) {
  const allowed = new Set();
  const add = (v) => { if (typeof v === 'string' && v) allowed.add(v); };
  if (cat) {
    add(cat.image);
    if (Array.isArray(cat.images)) cat.images.forEach(add);
    if (cat.colorImages && typeof cat.colorImages === 'object') Object.values(cat.colorImages).forEach(add);
    if (Array.isArray(cat.colors)) cat.colors.forEach((c) => { if (c && typeof c === 'object') add(c.image); });
  }
  const req = String(requested || '');
  if (allowed.has(req)) return req;
  return cat && typeof cat.image === 'string' ? cat.image : '';
}
function sanitizePublicConfig(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return undefined;
  const blocked = /^(aiPublicKey|allowClientAiKey|geminiApiKey|googleApiKey|apiKey|secret|secretKey|privateKey|accessToken|refreshToken|password)$/i;
  const out = {};
  for (const [k, v] of Object.entries(input)) {
    if (blocked.test(k)) continue;
    if (v && typeof v === 'object' && !Array.isArray(v)) out[k] = sanitizePublicConfig(v);
    else if (Array.isArray(v)) out[k] = v.map((x) => x && typeof x === 'object' && !Array.isArray(x) ? sanitizePublicConfig(x) : x);
    else out[k] = v;
  }
  if (out.shamCashEnabled === false) {
    for (const sk of ['shamCashAccount', 'shamCashNumber', 'shamCashPhone', 'shamCashQr', 'shamCashQrUrl', 'shamCashBarcode', 'shamCashBarcodeUrl', 'shamCashName']) {
      delete out[sk];
    }
  }
  out.allowClientAiKey = false;
  return out;
}
const ORDER_CORS_ORIGINS = new Set(['https://trendab.web.app', 'https://trendab.pages.dev', 'https://trendab-sy.github.io', 'https://trendab-sy-github-io.pages.dev']);
function getOrderCorsHeaders(req) {
  const origin = req.headers.get('Origin') || '';
  const h = { 'Vary': 'Origin' };
  if (ORDER_CORS_ORIGINS.has(origin)) {
    h['Access-Control-Allow-Origin'] = origin;
    h['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    h['Access-Control-Allow-Headers'] = 'Content-Type, Authorization';
    h['Access-Control-Max-Age'] = '86400';
  }
  return h;
}
async function verifyTurnstileToken(token, secret, ip) {
  if (!token || typeof token !== 'string' || token.length > 4096) return false;
  try {
    const fd = new URLSearchParams();
    fd.set('secret', secret);
    fd.set('response', token);
    if (ip && ip !== 'unknown') fd.set('remoteip', ip);
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: fd.toString()
    });
    if (!r.ok) return false;
    const data = await r.json();
    return Boolean(data && data.success === true);
  } catch (_) {
    return false;
  }
}
const PUSH_WORKER_URL = 'https://trendab-push.trendab-store.workers.dev';
function notifyAdminPush(env, ctx, payload) {
  let url = PUSH_WORKER_URL;
  try {
    if (env && typeof env.PUSH_WORKER_URL === 'string' && /^https:\/\//i.test(env.PUSH_WORKER_URL.trim())) url = env.PUSH_WORKER_URL.trim();
  } catch (_) {}
  const p = fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload || {})
  }).then(function (r) { return !!(r && r.ok); }).catch(function () { return false; });
  try { if (ctx && typeof ctx.waitUntil === 'function') ctx.waitUntil(p); } catch (_) {}
  return p;
}

async function handleCreateOrder(req, u, ctx, env) {
  const cors = getOrderCorsHeaders(req);
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  const json = (obj, status) => new Response(JSON.stringify(obj), { status, headers: Object.assign({ 'Content-Type': 'application/json' }, cors) });
  try {
  if (req.method !== 'POST') return json({ ok: false, error: 'method_not_allowed' }, 405);
  if (env && env.RATE_LIMITER && typeof env.RATE_LIMITER.limit === 'function') {
    const ipKey = req.headers.get('CF-Connecting-IP') || 'unknown';
    const rl = await env.RATE_LIMITER.limit({ key: 'ord:' + ipKey });
    if (!rl || rl.success === false) return json({ ok: false, error: 'rate_limited' }, 429);
  }
  if (!checkRateLimit(req, 'ord', 10, 60000)) return json({ ok: false, error: 'rate_limited' }, 429);
  let body;
  try { body = await req.json(); } catch (_) { return json({ ok: false, error: 'bad_json' }, 400); }
  const tsSecret = env && typeof env.TURNSTILE_SECRET_KEY === 'string' ? env.TURNSTILE_SECRET_KEY.trim() : '';
  if (tsSecret) {
    const tsToken = body && typeof body.turnstileToken === 'string' ? body.turnstileToken.trim() : '';
    const clientIp = req.headers.get('CF-Connecting-IP') || req.headers.get('X-Forwarded-For') || '';
    const tsOk = await verifyTurnstileToken(tsToken, tsSecret, clientIp);
    if (!tsOk) return json({ ok: false, error: 'turnstile_failed' }, 403);
  }
  if (!body || typeof body !== 'object' || !Array.isArray(body.items) || !body.items.length || body.items.length > 50) {
    return json({ ok: false, error: 'invalid_items' }, 400);
  }
  const customer = cleanStr(body.customer, 120);
  const phone = cleanStr(body.phone, 40);
  const address = cleanStr(body.address, 300);
  if (customer.length < 2 || phone.replace(/\D/g, '').length < 8 || address.length < 3) {
    return json({ ok: false, error: 'invalid_customer' }, 400);
  }
  const store = await fetchPublicStoreEdge(ctx, u.origin);
  const catalog = store && Array.isArray(store.products) ? store.products : null;
  if (!catalog || !catalog.length) return json({ ok: false, error: 'catalog_unavailable' }, 503);
  const prodMap = new Map(catalog.filter((p) => p && p.id != null).map((p) => [String(p.id), p]));
  let serverTotal = 0;
  let totalQty = 0;
  const verifiedItems = [];
  for (const it of body.items) {
    if (!it || typeof it !== 'object') return json({ ok: false, error: 'invalid_item' }, 400);
    const pid = String(it.productId || it.id || '');
    const cat = prodMap.get(pid);
    // لا نقبل منتجاً خارج الكتالوج ولا سعراً/اسماً/أصلاً من العميل أبداً.
    if (!cat) return json({ ok: false, error: 'unknown_product', productId: pid.slice(0, 80) }, 400);
    if (cat.inStock === false || cat.soldOut === true) return json({ ok: false, error: 'out_of_stock', productId: pid.slice(0, 80) }, 400);
    const qtyRaw = Number(it.qty == null ? 1 : it.qty);
    if (!Number.isInteger(qtyRaw) || qtyRaw < 1 || qtyRaw > 50) return json({ ok: false, error: 'invalid_quantity' }, 400);
    totalQty += qtyRaw;
    if (totalQty > 200) return json({ ok: false, error: 'invalid_quantity' }, 400);
    const unitPrice = catalogUnitPrice(cat);
    if (!Number.isFinite(unitPrice) || unitPrice <= 0 || unitPrice > 100000) return json({ ok: false, error: 'invalid_catalog_price' }, 400);
    serverTotal += unitPrice * qtyRaw;
    verifiedItems.push({
      productId: pid,
      code: cleanStr(cat.code || it.code, 40),
      name: cleanStr(cat.name, 160),
      size: cleanStr(it.size, 80),
      color: cleanStr(it.color, 80),
      priceUsd: unitPrice,
      image: safeCatalogImage(cat, it.image),
      qty: qtyRaw,
      selected: true,
      origin: cat.origin === 'global' || cat.isGlobal || cat.imported ? 'global' : 'local'
    });
  }
  serverTotal = Number(serverTotal.toFixed(2));
  let couponCode = '';
  const requestedCoupon = cleanStr(body.couponCode, 60).toUpperCase();
  if (requestedCoupon) {
    const cfg = store.storeConfig && typeof store.storeConfig === 'object' ? store.storeConfig : {};
    const validCode = String(cfg.promoCouponCode || '').trim().toUpperCase();
    const pct = Number(cfg.promoCouponPercent || 0);
    if (!validCode || requestedCoupon !== validCode || !(pct > 0)) return json({ ok: false, error: 'invalid_coupon' }, 400);
    couponCode = validCode;
    serverTotal = Number((serverTotal * Math.max(0, 1 - Math.min(90, pct) / 100)).toFixed(2));
  }
  // رقم الطلب يُولَّد على السيرفر فقط. رقم العميل يُستخدم كمفتاح إعادة محاولة (idempotency) فقط،
  // ولا يُعتمد إلا إذا كان الطلب الموجود بنفس الرقم هو نفس هذا الطلب (نفس الهاتف ونفس الإجمالي وعدد العناصر).
  const clientRef = cleanStr(body.id, 40).toUpperCase();
  const genOrderId = function () {
    const rnd = new Uint8Array(4);
    crypto.getRandomValues(rnd);
    return 'ORD-' + Date.now().toString(36).toUpperCase() + Array.from(rnd, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
  };
  let orderId = genOrderId();
  if (clientRef && /^ORD-[A-Z0-9_-]{3,}$/.test(clientRef)) {
    try {
      const exRes = await fetch(await fbUrl('orders/' + encodeURIComponent(clientRef) + '.json', env));
      if (exRes.ok) {
        const ex = await exRes.json();
        const sameOrder = ex && typeof ex === 'object' &&
          String(ex.phone || '').replace(/\D/g, '') === phone.replace(/\D/g, '') &&
          Number(ex.totalUsd || 0) === Number(serverTotal) &&
          Array.isArray(ex.items) && ex.items.length === verifiedItems.length;
        if (sameOrder) orderId = clientRef;
      }
    } catch (_) {}
  }
  const verifiedOrder = {
    id: orderId,
    customer,
    phone,
    address,
    items: verifiedItems,
    totalUsd: serverTotal,
    couponCode,
    notes: cleanStr(body.notes, 600),
    status: 'قيد المراجعة',
    createdAt: cleanStr(body.createdAt, 40),
    ts: Number.isFinite(Number(body.ts)) && Number(body.ts) > 0 ? Number(body.ts) : Date.now(),
    date: /^\d{4}-\d{2}-\d{2}$/.test(String(body.date || '')) ? String(body.date) : new Date().toISOString().slice(0, 10)
  };
  const userEmail = cleanStr(body.userEmail, 160).toLowerCase();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEmail)) verifiedOrder.userEmail = userEmail;
  const userUid = cleanStr(body.userUid, 128);
  if (/^[\w-]+$/.test(userUid)) verifiedOrder.userUid = userUid;
  if (body.paymentMethod === 'shamcash') {
    verifiedOrder.paymentMethod = 'shamcash';
    verifiedOrder.shamCashCurrency = 'SYP';
    verifiedOrder.shamCashAmountText = cleanStr(body.shamCashAmountText, 80);
    verifiedOrder.shamCashTxId = cleanStr(body.shamCashTxId, 120);
    verifiedOrder.shamCashAccount = cleanStr(body.shamCashAccount, 120);
    const receipt = String(body.shamCashReceipt || '');
    if (/^data:image\/(?:png|jpe?g|webp);base64,/i.test(receipt) && receipt.length <= 900000) verifiedOrder.shamCashReceipt = receipt;
  }
  const fbRes = await fetch(await fbUrl('orders/' + encodeURIComponent(orderId) + '.json', env), {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(verifiedOrder)
  });
  if (!fbRes.ok) return json({ ok: false, error: 'db_write_failed', fbStatus: fbRes.status }, 502);
  return json({ ok: true, order: verifiedOrder }, 200);
  } catch (err) { return json({ ok: false, error: 'server_error', detail: String(err && err.message || err).slice(0, 120) }, 500); }
}

async function handleSubmitReview(req, u, ctx, env) {
  const json = (obj, status = 200) => {
    const h = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
    const orig = req.headers.get('Origin') || '';
    if (ORDER_CORS_ORIGINS.has(orig)) {
      h['Access-Control-Allow-Origin'] = orig;
      h['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
      h['Access-Control-Allow-Headers'] = 'Content-Type, Authorization';
      h['Vary'] = 'Origin';
    }
    return new Response(JSON.stringify(obj), { status, headers: h });
  };
  if (req.method === 'OPTIONS') return json({ ok: true }, 204);
  if (req.method !== 'POST') return json({ ok: false, error: 'method_not_allowed' }, 405);
  if (env && env.RATE_LIMITER && typeof env.RATE_LIMITER.limit === 'function') {
    const ipKey = req.headers.get('CF-Connecting-IP') || 'unknown';
    const rl = await env.RATE_LIMITER.limit({ key: 'rev:' + ipKey });
    if (!rl || rl.success === false) return json({ ok: false, error: 'rate_limited' }, 429);
  }
  if (!checkRateLimit(req, 'rev', 6, 60000)) return json({ ok: false, error: 'rate_limited' }, 429);
  let body;
  try { body = await req.json(); } catch (_) { return json({ ok: false, error: 'bad_json' }, 400); }
  const tsSecret = env && typeof env.TURNSTILE_SECRET_KEY === 'string' ? env.TURNSTILE_SECRET_KEY.trim() : '';
  const tsToken = String(body && body.turnstileToken || '').trim();
  if (tsSecret) {
    const okTs = await verifyTurnstileToken(tsToken, tsSecret, req.headers.get('CF-Connecting-IP') || '');
    if (!okTs) return json({ ok: false, error: 'turnstile_failed' }, 403);
  }
  const cleanStr = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, max);
  const productId = safeId(body && body.productId);
  const reviewId = safeId(body && body.id) || ('rev_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8));
  const name = cleanStr(body && body.name, 40);
  const comment = cleanStr(body && (body.comment != null ? body.comment : body.text), 500);
  const stars = Math.round(Number(body && body.stars));
  if (!productId || !name || !Number.isFinite(stars) || stars < 1 || stars > 5) {
    return json({ ok: false, error: 'invalid_review' }, 400);
  }
  const review = {
    id: reviewId,
    productId,
    name,
    stars,
    text: comment,
    comment,
    verifiedBuyer: false,
    ts: Date.now()
  };
  const safeUid = cleanStr(body && body.userUid, 128);
  if (/^[\w-]+$/.test(safeUid)) review.userUid = safeUid;
  const rawPhoto = String(body && body.photo || '');
  if (/^data:image\/(?:png|jpe?g|webp);base64,/i.test(rawPhoto) && rawPhoto.length <= 900000) review.photo = rawPhoto;
  const fbRes = await fetch(await fbUrl('reviews/' + encodeURIComponent(productId) + '/' + encodeURIComponent(reviewId) + '.json', env), {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(review)
  });
  if (!fbRes.ok) return json({ ok: false, error: 'db_write_failed' }, 502);
  return json({ ok: true, review }, 200);
}

async function handleSendMessage(req, u, ctx, env) {
  const json = (obj, status = 200) => {
    const h = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
    const orig = req.headers.get('Origin') || '';
    if (ORDER_CORS_ORIGINS.has(orig)) {
      h['Access-Control-Allow-Origin'] = orig;
      h['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
      h['Access-Control-Allow-Headers'] = 'Content-Type, Authorization';
      h['Vary'] = 'Origin';
    }
    return new Response(JSON.stringify(obj), { status, headers: h });
  };
  if (req.method === 'OPTIONS') return json({ ok: true }, 204);
  if (req.method !== 'POST') return json({ ok: false, error: 'method_not_allowed' }, 405);
  if (env && env.RATE_LIMITER && typeof env.RATE_LIMITER.limit === 'function') {
    const ipKey = req.headers.get('CF-Connecting-IP') || 'unknown';
    const rl = await env.RATE_LIMITER.limit({ key: 'msg:' + ipKey });
    if (!rl || rl.success === false) return json({ ok: false, error: 'rate_limited' }, 429);
  }
  if (!checkRateLimit(req, 'msg', 10, 60000)) return json({ ok: false, error: 'rate_limited' }, 429);
  let body;
  try { body = await req.json(); } catch (_) { return json({ ok: false, error: 'bad_json' }, 400); }
  const tsSecret = env && typeof env.TURNSTILE_SECRET_KEY === 'string' ? env.TURNSTILE_SECRET_KEY.trim() : '';
  if (tsSecret) {
    const tsToken = String(body && body.turnstileToken || '').trim();
    const okTs = await verifyTurnstileToken(tsToken, tsSecret, req.headers.get('CF-Connecting-IP') || '');
    if (!okTs) return json({ ok: false, error: 'turnstile_failed' }, 403);
  }
  const cleanStr = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, max);
  const msgId = safeId(body && body.id) || ('msg_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8));
  const text = cleanStr(body && body.text, 1000);
  if (!text) return json({ ok: false, error: 'empty_message' }, 400);
  const msg = {
    id: msgId,
    sender: 'customer',
    text,
    ts: Date.now()
  };
  const clientId = safeId(body && body.clientId);
  if (clientId) msg.clientId = clientId;
  const fbRes = await fetch(await fbUrl('messages/' + encodeURIComponent(msgId) + '.json', env), {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(msg)
  });
  if (!fbRes.ok) return json({ ok: false, error: 'db_write_failed' }, 502);
  const who = cleanStr(body && (body.customerName || body.name), 80);
  const pushOk = await notifyAdminPush(env, ctx, {
    action: 'notify_admin',
    category: 'chat',
    targetTab: 'messages',
    title: who ? ('رسالة جديدة من ' + who) : 'رسالة جديدة من زبون',
    body: text.slice(0, 180),
    msgId: msgId,
    clientId: clientId || '',
    priority: 'high'
  });
  return json({ ok: true, message: msg, push: pushOk }, 200);
}


async function handleChatNotify(req, u, ctx, env) {
  const json = (obj, status = 200) => {
    const h = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
    const orig = req.headers.get('Origin') || '';
    if (ORDER_CORS_ORIGINS.has(orig)) {
      h['Access-Control-Allow-Origin'] = orig;
      h['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
      h['Access-Control-Allow-Headers'] = 'Content-Type, Authorization';
      h['Vary'] = 'Origin';
    }
    return new Response(JSON.stringify(obj), { status, headers: h });
  };
  if (req.method === 'OPTIONS') return json({ ok: true }, 204);
  if (req.method !== 'POST') return json({ ok: false, error: 'method_not_allowed' }, 405);
  if (!checkRateLimit(req, 'chatpush', 30, 60000)) return json({ ok: false, error: 'rate_limited' }, 429);
  let body = {};
  try { body = await req.json(); } catch (_) { return json({ ok: false, error: 'bad_json' }, 400); }
  const clientId = safeId(body && body.clientId);
  const msgId = safeId(body && body.id);
  if (!/^c_[a-fA-F0-9]{32,64}$/.test(clientId)) return json({ ok: false, error: 'invalid_client_id' }, 400);
  if (!msgId) return json({ ok: false, error: 'invalid_message_id' }, 400);
  // لا نرسل إشعاراً إلا إذا كانت الرسالة موجودة فعلاً في المحادثة (يمنع سبام الإشعارات)
  let exists = false;
  try {
    const mRes = await fetch(await fbUrl('chats/' + encodeURIComponent(clientId) + '/messages/' + encodeURIComponent(msgId) + '.json', env));
    if (mRes.ok) {
      const m = await mRes.json();
      exists = !!(m && typeof m === 'object' && m.text);
    }
  } catch (_) {}
  if (!exists) return json({ ok: false, error: 'message_not_found' }, 404);
  const title = cleanStr(body && body.title, 120) || 'رسالة جديدة من زبون';
  const text = cleanStr(body && body.body, 200);
  const pushOk = await notifyAdminPush(env, ctx, {
    action: 'notify_admin',
    category: String(body && body.category || 'chat') === 'order' ? 'order' : 'chat',
    targetTab: String(body && body.category || 'chat') === 'order' ? 'orders' : 'messages',
    title: title,
    body: text || 'رسالة جديدة',
    msgId: msgId,
    clientId: clientId,
    priority: 'high'
  });
  return json({ ok: true, push: pushOk }, 200);
}

async function handleChatRead(req, u, ctx, env) {
  const json = (obj, status = 200) => {
    const h = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
    const orig = req.headers.get('Origin') || '';
    if (ORDER_CORS_ORIGINS.has(orig)) {
      h['Access-Control-Allow-Origin'] = orig;
      h['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
      h['Access-Control-Allow-Headers'] = 'Content-Type';
      h['Vary'] = 'Origin';
    }
    return new Response(JSON.stringify(obj), { status, headers: h });
  };
  if (req.method === 'OPTIONS') return json({ ok: true }, 204);
  if (req.method !== 'GET' && req.method !== 'POST') return json({ ok: false, error: 'method_not_allowed' }, 405);
  if (env && env.RATE_LIMITER && typeof env.RATE_LIMITER.limit === 'function') {
    const ipKey = req.headers.get('CF-Connecting-IP') || 'unknown';
    const rl = await env.RATE_LIMITER.limit({ key: 'crd:' + ipKey });
    if (!rl || rl.success === false) return json({ ok: false, error: 'rate_limited' }, 429);
  }
  if (!checkRateLimit(req, 'chatread', 45, 60000)) return json({ ok: false, error: 'rate_limited' }, 429);
  let clientId = '';
  let since = 0;
  if (req.method === 'GET') {
    clientId = u.searchParams.get('clientId') || u.searchParams.get('cid') || '';
    since = Number(u.searchParams.get('since') || 0) || 0;
  } else {
    let body = {};
    try { body = await req.json(); } catch (_) { return json({ ok: false, error: 'bad_json' }, 400); }
    clientId = body && (body.clientId || body.cid) || '';
    since = Number(body && body.since || 0) || 0;
  }
  clientId = String(clientId).trim();
  if (!/^c_[a-fA-F0-9]{32,64}$/.test(clientId)) return json({ ok: false, error: 'invalid_client_id' }, 400);
  let raw = null;
  try {
    const r = await fetch(await fbUrl('chats/' + encodeURIComponent(clientId) + '/messages.json', env), { headers: { 'Cache-Control': 'no-cache' } });
    if (r.ok) raw = await r.json();
  } catch (_) {}
  const cap = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u001F\u007F]/g, '').slice(0, max);
  const cleanCard = (o) => {
    if (!o || typeof o !== 'object' || Array.isArray(o)) return undefined;
    const out = Object.assign({}, o);
    if (typeof out.image === 'string' && out.image.startsWith('data:')) out.image = '';
    return out;
  };
  const cleanOrder = (o) => {
    if (!o || typeof o !== 'object' || Array.isArray(o)) return undefined;
    const out = Object.assign({}, o);
    if (Array.isArray(out.items)) {
      out.items = out.items.map((it) => {
        if (!it || typeof it !== 'object') return it;
        const c = Object.assign({}, it);
        if (typeof c.image === 'string' && c.image.startsWith('data:')) c.image = '';
        return c;
      });
    }
    return out;
  };
  const list = [];
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    for (const k of Object.keys(raw)) {
      const m = raw[k];
      if (!m || typeof m !== 'object' || !m.id) continue;
      const ts = Number(m.ts) || 0;
      if (since && ts <= since) continue;
      const item = { id: cap(m.id, 128), sender: cap(m.sender, 20) || 'customer', text: cap(m.text, 2000), ts: ts };
      if (m.time) item.time = cap(m.time, 40);
      item.clientId = cap(m.clientId || clientId, 128);
      if (typeof m.image === 'string' && /^https:\/\//i.test(m.image)) item.image = cap(m.image, 1500);
      const pc = cleanCard(m.productCard);
      if (pc) item.productCard = pc;
      const od = cleanOrder(m.orderData);
      if (od) item.orderData = od;
      if (m.customerName) item.customerName = cap(m.customerName, 80);
      list.push(item);
    }
  }
  list.sort((a, b) => a.ts - b.ts);
  const messages = {};
  for (const m of list.slice(-300)) messages[m.id] = m;
  return json({ ok: true, clientId: clientId, count: Object.keys(messages).length, messages: messages }, 200);
}

async function handleOrderStatus(req, u, ctx, env) {
  const json = (obj, status = 200) => {
    const h = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
    const orig = req.headers.get('Origin') || '';
    if (ORDER_CORS_ORIGINS.has(orig)) {
      h['Access-Control-Allow-Origin'] = orig;
      h['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
      h['Access-Control-Allow-Headers'] = 'Content-Type, Authorization';
      h['Vary'] = 'Origin';
    }
    return new Response(JSON.stringify(obj), { status, headers: h });
  };
  if (req.method === 'OPTIONS') return json({ ok: true }, 204);
  if (req.method !== 'GET' && req.method !== 'POST') return json({ ok: false, error: 'method_not_allowed' }, 405);
  if (env && env.RATE_LIMITER && typeof env.RATE_LIMITER.limit === 'function') {
    const ipKey = req.headers.get('CF-Connecting-IP') || 'unknown';
    const rl = await env.RATE_LIMITER.limit({ key: 'ost:' + ipKey });
    if (!rl || rl.success === false) return json({ ok: false, error: 'rate_limited' }, 429);
  }
  if (!checkRateLimit(req, 'ost', 15, 60000)) return json({ ok: false, error: 'rate_limited' }, 429);
  let orderId = '';
  let phoneLast4 = '';
  let reqBody = null;
  if (req.method === 'GET') {
    orderId = cleanStr(u.searchParams.get('id'), 40).toUpperCase();
    phoneLast4 = String(u.searchParams.get('p') || '').replace(/\D/g, '').slice(-4);
  } else {
    let body = {};
    try { body = await req.json(); } catch (_) { return json({ ok: false, error: 'bad_json' }, 400); }
    reqBody = body;
    orderId = cleanStr(body && body.id, 40).toUpperCase();
    phoneLast4 = String(body && (body.phoneLast4 || body.phone || '')).replace(/\D/g, '').slice(-4);
  }
  if (!/^(ORD|INQ)-[A-Z0-9_-]{3,40}$/.test(orderId)) return json({ ok: false, error: 'invalid_order_id' }, 400);
  let authEmail = '';
  let authUid = '';
  const authHdr = req.headers.get('Authorization') || '';
  if (authHdr.startsWith('Bearer ') && env && env.FIREBASE_API_KEY) {
    const tok = authHdr.slice(7).trim();
    if (tok.length > 40) {
      try {
        const vr = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=' + encodeURIComponent(env.FIREBASE_API_KEY), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ idToken: tok })
        });
        if (vr.ok) {
          const vd = await vr.json();
          const usr = vd && Array.isArray(vd.users) ? vd.users[0] : null;
          if (usr) {
            authEmail = String(usr.email || '').trim().toLowerCase();
            authUid = String(usr.localId || '').trim();
          }
        }
      } catch (_) {}
    }
  }
  const hasAuth = Boolean(authEmail || authUid);
  if (!hasAuth && phoneLast4.length !== 4) return json({ ok: false, error: 'phone_verification_required' }, 403);
  try {
    const oRes = await fetch(await fbUrl('orders/' + encodeURIComponent(orderId) + '.json', env));
    if (!oRes.ok) return json({ ok: false, error: 'lookup_failed' }, 502);
    const ord = await oRes.json();
    if (!ord || typeof ord !== 'object') return json({ ok: false, error: 'not_found' }, 404);
    const realDigits = String(ord.phone || '').replace(/\D/g, '').slice(-4);
    const phoneOk = phoneLast4.length === 4 && realDigits && realDigits === phoneLast4;
    const ownerOk = (authEmail && String(ord.userEmail || '').trim().toLowerCase() === authEmail) ||
                    (authUid && String(ord.userUid || '').trim() === authUid) ||
                    (authEmail === 'anas.baki2000@gmail.com' || authEmail === 'trendab1ai@gmail.com');
    if (!phoneOk && !ownerOk) return json({ ok: false, error: 'verification_failed' }, 403);
    // إلغاء الزبون لطلبه: يُنفَّذ على السيرفر بعد التحقق، ويُرفض بعد بدء التجهيز أو التأكيد.
    const wantsCancel = req.method === 'POST' && reqBody && String(reqBody.action || '').toLowerCase() === 'cancel';
    if (wantsCancel) {
      let curStatus = String(ord.status || '');
      try {
        const curRes = await fetch(await fbUrl('orderStatus/' + encodeURIComponent(orderId) + '.json', env));
        if (curRes.ok) {
          const cur = await curRes.json();
          if (cur && typeof cur === 'object' && cur.status) curStatus = String(cur.status);
        }
      } catch (_) {}
      if (/ملغي|الغاء|إلغاء|مرفوض|cancel/i.test(curStatus)) {
        return json({ ok: true, id: orderId, status: 'ملغي', alreadyCancelled: true }, 200);
      }
      if (curStatus.trim() && !/قيد المراجعة|جديد|pending|بانتظار/i.test(curStatus)) {
        return json({ ok: false, error: 'too_late_to_cancel', status: curStatus }, 409);
      }
      const cancelPayload = {
        status: 'ملغي',
        cancelledByCustomer: true,
        cancelledAt: Date.now(),
        updatedAt: Date.now(),
        ts: Date.now(),
        id: orderId
      };
      const wRes = await fetch(await fbUrl('orderStatus/' + encodeURIComponent(orderId) + '.json', env), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cancelPayload)
      });
      if (!wRes.ok) return json({ ok: false, error: 'db_write_failed', fbStatus: wRes.status }, 502);
      return json({ ok: true, id: orderId, status: 'ملغي' }, 200);
    }
    let statusVal = ord.status || 'قيد المراجعة';
    let deletedVal = false;
    let updatedAt = Number(ord.ts || Date.now());
    const sRes = await fetch(await fbUrl('orderStatus/' + encodeURIComponent(orderId) + '.json', env));
    if (sRes.ok) {
      const st = await sRes.json();
      if (st && typeof st === 'object') {
        if (st.status) statusVal = st.status;
        if (st.deleted) deletedVal = true;
        if (Number(st.updatedAt || st.ts) > 0) updatedAt = Number(st.updatedAt || st.ts);
      }
    }
    return json({ ok: true, id: orderId, status: statusVal, deleted: deletedVal, updatedAt }, 200);
  } catch (_) {
    return json({ ok: false, error: 'server_error' }, 500);
  }
}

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
  if (Number.isFinite(price) && price > 0) o.offers = { '@type': 'Offer', priceCurrency: 'SYP', price: price.toFixed(2), availability: p.soldOut ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock', url: o.url };
  return o;
}
const CANONICAL_ORIGIN = 'https://trendab.web.app';
function buildSeo(store, u) {
  const origin = CANONICAL_ORIGIN;
  const prods = (Array.isArray(store.products) ? store.products : []).filter((p) => p && p.id && p.name);
  let canonicalUrl = origin + '/';
  let head = '';
  let body = '';
  const pid = u.searchParams.get('product');
  const cur = pid ? prods.find((p) => String(p.id) === String(pid)) : null;
  if (cur) {
    const ld = Object.assign({ '@context': 'https://schema.org' }, productLd(cur, origin));
    canonicalUrl = ld.url;
    head = jsonLd(ld) +
      '<meta property="og:title" content="' + escH(cur.name + ' | TrendAB') + '" />' +
      (ld.image ? '<meta property="og:image" content="' + escH(ld.image) + '" />' : '');
  } else if (prods.length) {
    head = jsonLd({ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: prods.slice(0, 50).map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: productLd(p, origin) })) });
  }
  if (prods.length) {
    body = '<noscript><main dir="rtl" style="padding:16px;font-family:sans-serif"><h1>TrendAB | تريند أَب</h1><ul>' +
      prods.slice(0, 80).map((p) => '<li><a href="' + origin + '/?product=' + encodeURIComponent(safeId(p.id)) + '">' + escH(p.name) + '</a></li>').join('') +
      '</ul></main></noscript>';
  }
  return { canonicalUrl, head, body };
}
async function handleSitemap(u, ctx) {
  const store = await fetchPublicStoreEdge(ctx, u.origin);
  const prods = store && Array.isArray(store.products) ? store.products.filter((p) => p && p.id) : [];
  const urls = [CANONICAL_ORIGIN + '/'].concat(prods.slice(0, 2000).map((p) => CANONICAL_ORIGIN + '/?product=' + encodeURIComponent(safeId(p.id))));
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

const BLOCKED_PATH_RE = /(?:^|\/)(?:\.git|\.github|\.env(?:\.[^/]*)?|\.htaccess|\.htpasswd|\.gitignore|\.gitattributes|\.nojekyll|\.DS_Store|node_modules)(?:\/|$)|^\/(?:firebase\.json|firebase\.rules\.json|database\.rules\.json|_worker\.js|_headers|_routes\.json|wrangler\.toml|package(?:-lock)?\.json|build\.mjs|generate_product_pages\.mjs|README[^/]*\.md|.*\.(?:map|log|zip|bak|sql|sh|py|keystore|jks))$/i;

export default {
  async fetch(req, env, ctx) {
    try {
      const u = new URL(req.url);
      if (BLOCKED_PATH_RE.test(decodeURIComponent(u.pathname || ''))) {
        return new Response('Not Found', {
          status: 404,
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff',
            'X-Robots-Tag': 'noindex, nofollow'
          }
        });
      }
      if (u.pathname === '/api/create-order') return await handleCreateOrder(req, u, ctx, env);
      if (u.pathname === '/api/submit-review') return await handleSubmitReview(req, u, ctx, env);
      if (u.pathname === '/api/send-message') return await handleSendMessage(req, u, ctx, env);
      if (u.pathname === '/api/chat-notify') return await handleChatNotify(req, u, ctx, env);
      if (u.pathname === '/api/chat-read') return await handleChatRead(req, u, ctx, env);
      if (u.pathname === '/api/order-status') return await handleOrderStatus(req, u, ctx, env);
      if (u.pathname === '/img-opt') return await handleImgOpt(req, u, ctx);
      if (u.pathname === '/sitemap.xml') return await handleSitemap(u, ctx);
      if (u.pathname === '/robots.txt') return new Response('User-agent: *\nAllow: /\nSitemap: ' + CANONICAL_ORIGIN + '/sitemap.xml\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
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
      storeConfig: sanitizePublicConfig(raw.storeConfig),
      exchangeRate: raw.exchangeRate,
      whatsappNumber: raw.whatsappNumber,
      facebookUrl: raw.facebookUrl,
      deliveryNote: raw.deliveryNote,
      _ssrTs: Date.now()
    };
    const res = new Response(JSON.stringify(pub), {
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=15, stale-while-revalidate=60' }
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
  const safeJson = JSON.stringify(pubStore).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  const seo = buildSeo(pubStore, u);
  let baseHtml = html;
  const canonTag = '<link rel="canonical" href="' + escH(seo.canonicalUrl) + '" />';
  if (/<link\s+rel=["']canonical["'][^>]*>/i.test(baseHtml)) {
    baseHtml = baseHtml.replace(/<link\s+rel=["']canonical["'][^>]*>/i, canonTag);
  }
  const inject = '<script type="application/json" id="trendab-ssr-store">' + safeJson + '</script>' + seo.head;
  let outHtml = baseHtml.includes('</head>') ? baseHtml.replace('</head>', inject + '\n</head>') : (inject + baseHtml);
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
