/* TrendAB — Visual Match v1 (بحث بالصورة محلي، فوري، بلا خادم)
   يقارن صورة الزبون مباشرة بصور المنتجات (لون + توزيع لوني + نسيج/حواف + شكل القطعة).
   - لا يعتمد على Gemini ولا على أي حد يومي، ولا يتوقف إذا انقطع خادم الذكاء الاصطناعي.
   - يبني فهرساً لمرة واحدة ويخزّنه في IndexedDB؛ البحث بعدها بأجزاء من الثانية.
   - يستبدل window._runAliVisualQuery فقط (نفس شكل النتيجة)؛ لا يلمس Firebase ولا المزامنة ولا الطلبات. */
(function () {
  'use strict';
  var N = 96;                                   /* دقة التحليل */
  var DB_NAME = 'td-vm-v1', STORE = 'd';
  var W = { hist: 0.34, layout: 0.22, hog: 0.28, sil: 0.16 };

  /* ---------- مساعدات لون ---------- */
  function rgb2hsv(r, g, b) {
    r /= 255; g /= 255; b /= 255; var mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, h = 0;
    if (d > 1e-6) { if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4; h *= 60; if (h < 0) h += 360; }
    return [h, mx === 0 ? 0 : d / mx, mx];
  }
  var HB = 12, NB = 4 + HB * 4;                 /* 4 رمادية + 12 درجة × (إشباع 2 × سطوع 2) */
  function binOf(r, g, b) {
    var c = rgb2hsv(r, g, b), h = c[0], s = c[1], v = c[2];
    if (v < 0.18) return 0;                      /* أسود */
    if (s < 0.14) return v > 0.86 ? 1 : (v > 0.55 ? 2 : 3);   /* أبيض / رمادي فاتح / رمادي غامق */
    return 4 + (Math.floor(((h + 15) % 360) / 30) * 4) + (s > 0.5 ? 2 : 0) + (v > 0.6 ? 1 : 0);
  }

  /* ---------- الوصف البصري ---------- */
  function describeRaw(src, noCrop) {   /* src: canvas أو img */
    var sw = src.naturalWidth || src.width, sh = src.naturalHeight || src.height, sc = N / Math.max(sw, sh);
    var w = Math.max(8, Math.round(sw * sc)), h = Math.max(8, Math.round(sh * sc));
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, w, h);
    var px = x.getImageData(0, 0, w, h).data, n = w * h;
    /* خلفية من الإطار الخارجي */
    var br = [], bg = [], bb = [], ring = Math.max(2, Math.round(Math.min(w, h) * 0.07));
    for (var yy = 0; yy < h; yy++) for (var xx = 0; xx < w; xx++) if (xx < ring || yy < ring || xx >= w - ring || yy >= h - ring) { var p0 = (yy * w + xx) * 4; br.push(px[p0]); bg.push(px[p0 + 1]); bb.push(px[p0 + 2]); }
    function med(a) { a.sort(function (p, q) { return p - q; }); return a[a.length >> 1]; }
    var mr = med(br), mg = med(bg), mb = med(bb), spread = 0;
    for (var i0 = 0; i0 < br.length; i0++) spread += Math.abs(br[i0] - mr) + Math.abs(bg[i0] - mg) + Math.abs(bb[i0] - mb); spread /= (br.length * 3);
    var plainBg = spread < 22;
    var wt = new Float32Array(n), gray = new Float32Array(n), fgSum = 0;
    for (var y = 0; y < h; y++) for (var x2 = 0; x2 < w; x2++) {
      var k = y * w + x2, p = k * 4, r = px[p], g = px[p + 1], b = px[p + 2];
      gray[k] = 0.299 * r + 0.587 * g + 0.114 * b;
      var dx = (x2 / w - 0.5) / 0.38, dy = (y / h - 0.5) / 0.42, gauss = Math.exp(-(dx * dx + dy * dy) / 2);
      var fg = plainBg ? Math.min(1, (Math.abs(r - mr) + Math.abs(g - mg) + Math.abs(b - mb)) / 70) : 1;
      wt[k] = (0.12 + 0.88 * fg) * (plainBg ? (0.55 + 0.45 * gauss) : (0.25 + 0.75 * gauss)); fgSum += plainBg ? fg : 0;
    }
    /* 1) هيستوغرام اللون */
    var hist = new Float32Array(NB), tot = 0;
    for (var k2 = 0; k2 < n; k2++) { var q = k2 * 4, bi = binOf(px[q], px[q + 1], px[q + 2]), ww = wt[k2]; hist[bi] += ww; tot += ww; }
    var sm = new Float32Array(NB); for (var i = 0; i < NB; i++) sm[i] = hist[i];
    for (var hb = 0; hb < HB; hb++) for (var t = 0; t < 4; t++) { var a = 4 + hb * 4 + t, nx = 4 + ((hb + 1) % HB) * 4 + t, pv = 4 + ((hb + HB - 1) % HB) * 4 + t; sm[nx] += 0.2 * hist[a]; sm[pv] += 0.2 * hist[a]; tot += 0.4 * hist[a]; }
    for (var i2 = 0; i2 < NB; i2++) sm[i2] /= (tot || 1);
    /* 2) توزيع لوني 4×4 */
    var G = 4, lay = new Float32Array(G * G * 3), lw = new Float32Array(G * G);
    for (var y3 = 0; y3 < h; y3++) for (var x3 = 0; x3 < w; x3++) { var kk = y3 * w + x3, gi = Math.min(G - 1, (y3 * G / h) | 0) * G + Math.min(G - 1, (x3 * G / w) | 0), pp = kk * 4, wv = wt[kk]; lay[gi * 3] += wv * px[pp] / 255; lay[gi * 3 + 1] += wv * px[pp + 1] / 255; lay[gi * 3 + 2] += wv * px[pp + 2] / 255; lw[gi] += wv; }
    for (var g2 = 0; g2 < G * G; g2++) { var d2 = lw[g2] || 1; lay[g2 * 3] /= d2; lay[g2 * 3 + 1] /= d2; lay[g2 * 3 + 2] /= d2; }
    /* 3) HOG مبسّط: 3×3 خلايا × 8 اتجاهات */
    var HC = 3, hog = new Float32Array(HC * HC * 8);
    for (var y4 = 1; y4 < h - 1; y4++) for (var x4 = 1; x4 < w - 1; x4++) {
      var k4 = y4 * w + x4, gx = gray[k4 + 1] - gray[k4 - 1], gy = gray[k4 + w] - gray[k4 - w], mag = Math.sqrt(gx * gx + gy * gy); if (mag < 6) continue;
      var ang = Math.atan2(gy, gx); if (ang < 0) ang += Math.PI; var ob = Math.min(7, (ang / Math.PI * 8) | 0), ci = Math.min(HC - 1, (y4 * HC / h) | 0) * HC + Math.min(HC - 1, (x4 * HC / w) | 0);
      hog[ci * 8 + ob] += mag * wt[k4];
    }
    var hn = 0; for (var i3 = 0; i3 < hog.length; i3++) hn += hog[i3] * hog[i3]; hn = Math.sqrt(hn) || 1; for (var i4 = 0; i4 < hog.length; i4++) hog[i4] /= hn;
    /* 4) شكل القطعة 8×8 */
    var S = 8, sil = new Float32Array(S * S), sc2 = new Float32Array(S * S);
    for (var y5 = 0; y5 < h; y5++) for (var x5 = 0; x5 < w; x5++) { var k5 = y5 * w + x5, si = Math.min(S - 1, (y5 * S / h) | 0) * S + Math.min(S - 1, (x5 * S / w) | 0), pq = k5 * 4, fgv = plainBg ? Math.min(1, (Math.abs(px[pq] - mr) + Math.abs(px[pq + 1] - mg) + Math.abs(px[pq + 2] - mb)) / 70) : wt[k5]; sil[si] += fgv; sc2[si]++; }
    for (var s2 = 0; s2 < S * S; s2++) sil[s2] /= (sc2[s2] || 1);
    var out = { h: Array.from(sm), l: Array.from(lay), g: Array.from(hog), s: Array.from(sil), pb: plainBg ? 1 : 0, ar: sw / sh };
    if (!noCrop && plainBg) {   /* قصّ تلقائي حول القطعة نفسها: يوحّد الحجم والموضع بين صورة الزبون وصور الكتالوج */
      var x0 = w, y0 = h, x1 = -1, y1 = -1, cnt = 0;
      for (var ya = 0; ya < h; ya++) for (var xa = 0; xa < w; xa++) { var pa = (ya * w + xa) * 4, f = (Math.abs(px[pa] - mr) + Math.abs(px[pa + 1] - mg) + Math.abs(px[pa + 2] - mb)) / 70; if (f > 0.55) { cnt++; if (xa < x0) x0 = xa; if (xa > x1) x1 = xa; if (ya < y0) y0 = ya; if (ya > y1) y1 = ya; } }
      var frac = cnt / n, bw = x1 - x0 + 1, bh = y1 - y0 + 1;
      if (cnt > 0 && frac > 0.04 && bw * bh < 0.8 * n && bw > 12 && bh > 12) {
        var m = Math.round(Math.max(bw, bh) * 0.06), sx = Math.max(0, x0 - m) / sc, sy = Math.max(0, y0 - m) / sc, ex = Math.min(w, x1 + m + 1) / sc, ey = Math.min(h, y1 + m + 1) / sc;
        var cc = document.createElement('canvas'); cc.width = Math.max(8, Math.round(ex - sx)); cc.height = Math.max(8, Math.round(ey - sy));
        cc.getContext('2d').drawImage(src, sx, sy, ex - sx, ey - sy, 0, 0, cc.width, cc.height);
        var d2 = describeRaw(cc, true); d2.cropped = 1; return d2;
      }
    }
    return out;
  }
  function describe(src) { return describeRaw(src, false); }

  /* ---------- المسافة ---------- */
  function dist(a, b) {
    var inter = 0, i; for (i = 0; i < a.h.length; i++) inter += Math.min(a.h[i], b.h[i]);
    var hd = 1 - inter;
    var ld = 0; for (i = 0; i < a.l.length; i++) ld += Math.abs(a.l[i] - b.l[i]); ld /= a.l.length; ld = Math.min(1, ld * 2.2);
    var dot = 0; for (i = 0; i < a.g.length; i++) dot += a.g[i] * b.g[i]; var gd = Math.max(0, 1 - dot);
    var sd = 0; for (i = 0; i < a.s.length; i++) sd += Math.abs(a.s[i] - b.s[i]); sd = Math.min(1, sd / a.s.length * 1.6);
    return W.hist * hd + W.layout * ld + W.hog * gd + W.sil * sd;
  }
  function rank(q, items) {
    return items.map(function (it) { return { it: it, d: dist(q, it.desc) }; }).sort(function (a, b) { return a.d - b.d; });
  }

  /* ---------- فهرس المنتجات (IndexedDB) ---------- */
  function idb() { return new Promise(function (res, rej) { try { var r = indexedDB.open(DB_NAME, 1); r.onupgradeneeded = function () { r.result.createObjectStore(STORE); }; r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; } catch (e) { rej(e); } }); }
  function idbGetAll(db) { return new Promise(function (res) { var o = {}, tx = db.transaction(STORE, 'readonly'), c = tx.objectStore(STORE).openCursor(); c.onsuccess = function () { var cur = c.result; if (cur) { o[cur.key] = cur.value; cur.continue(); } else res(o); }; c.onerror = function () { res(o); }; }); }
  function idbPut(db, k, v) { try { db.transaction(STORE, 'readwrite').objectStore(STORE).put(v, k); } catch (_) {} }
  function thumbUrl(u) { u = String(u || ''); return u.indexOf('/image/upload/') > -1 && u.indexOf('/image/upload/w_') < 0 ? u.replace('/image/upload/', '/image/upload/w_160,q_auto:low,f_jpg/') : u; }
  function loadImg(u) { return new Promise(function (res) { var im = new Image(); im.crossOrigin = 'anonymous'; var t = setTimeout(function () { res(null); }, 7000); im.onload = function () { clearTimeout(t); res(im); }; im.onerror = function () { clearTimeout(t); res(null); }; im.src = u; }); }
  var memIndex = {}, building = null, dbp = null;
  function prodImage(p) { if (!p) return ''; var u = p.image || p.img || p.thumb || p.photo || (Array.isArray(p.images) && p.images.filter(Boolean)[0]) || (Array.isArray(p.imgs) && p.imgs.filter(Boolean)[0]) || ''; if (Array.isArray(u)) u = u[0] || ''; return String(u || ''); }
  async function ensureIndex(prods, onProgress) {
    if (building) return building;
    building = (async function () {
      var db = null, saved = {}; try { dbp = dbp || idb(); db = await dbp; saved = await idbGetAll(db); } catch (_) {}
      var todo = [];
      prods.forEach(function (p) {
        var u = prodImage(p); if (!u) return; var key = String(p.id), s = saved[key];
        if (s && s.u === u && s.d) memIndex[key] = { id: key, p: p, desc: s.d }; else if (memIndex[key] && memIndex[key].u === u) memIndex[key].p = p; else todo.push({ p: p, u: u, key: key });
      });
      var done = 0, i = 0;
      async function worker() {
        while (i < todo.length) {
          var t = todo[i++], im = await loadImg(thumbUrl(t.u));
          if (im) { try { var d = describe(im); memIndex[t.key] = { id: t.key, p: t.p, desc: d, u: t.u }; if (db) idbPut(db, t.key, { u: t.u, d: d }); } catch (_) {} }
          done++; if (onProgress) onProgress(done, todo.length);
        }
      }
      await Promise.all([worker(), worker(), worker(), worker()]);
      return memIndex;
    })();
    try { return await building; } finally { building = null; }
  }

  /* ---------- النتيجة بنفس شكل _runAliVisualQuery ---------- */
  var COLOR_AR = ['أسود', 'أبيض', 'رمادي فاتح', 'رمادي غامق'];
  var HUE_AR = ['أحمر', 'برتقالي', 'أصفر', 'أصفر مخضر', 'أخضر', 'أخضر مزرق', 'سماوي', 'أزرق', 'نيلي', 'بنفسجي', 'وردي', 'وردي أحمر'];
  function colorSummary(h) {
    var idx = []; for (var i = 0; i < h.length; i++) idx.push(i); idx.sort(function (a, b) { return h[b] - h[a]; });
    var out = [];
    idx.slice(0, 3).forEach(function (i) { if (h[i] < 0.14) return; var nm = i < 4 ? COLOR_AR[i] : HUE_AR[Math.floor((i - 4) / 4)]; if (i >= 4) { var t = (i - 4) % 4; nm = (t & 1 ? '' : 'غامق ') + nm; } if (out.indexOf(nm) < 0) out.push(nm); });
    return out;
  }
  function imgFromB64(b64, mime) { return new Promise(function (res, rej) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = rej; im.src = 'data:' + (mime || 'image/jpeg') + ';base64,' + b64; }); }

  var T_EXACT = 0.22, T_CLOSE = 0.34, MAXN = 16;
  async function run(b64, mime) {
    var st = window.state || {}, prods = (Array.isArray(st.products) ? st.products : []).filter(function (p) { return p && p.inStock !== false; });
    var q = describe(await imgFromB64(b64, mime));
    await ensureIndex(prods);
    var items = prods.map(function (p) { return memIndex[String(p.id)]; }).filter(Boolean);
    var ranked = rank(q, items), out = [];
    ranked.forEach(function (r, i) {
      if (out.length >= MAXN) return;
      if (r.d <= T_EXACT) out.push({ p: r.it.p, tier: 'exact', score: r.d });
      else if (r.d <= T_CLOSE) out.push({ p: r.it.p, tier: i < 3 ? 'style' : 'close', score: r.d });
    });
    var cols = (q.pb && Math.max.apply(null, q.h) >= 0.3) ? colorSummary(q.h) : [];   /* لا نذكر ألواناً إلا عند ثقة عالية (خلفية سادة) كي لا نعرض معلومة خاطئة */
    var summary = out.length ? ('أقرب ' + out.length + ' منتجات من كتالوج TrendAB' + (cols.length ? ' — الألوان الغالبة: ' + cols.join(' / ') : '')) : ('لم نجد منتجاً مشابهاً بما يكفي' + (cols.length ? ' (الألوان الغالبة: ' + cols.join(' / ') + ')' : '') + ' — جرّب صورة أوضح للقطعة أو اطلب توفيرها');
    return { summary: summary, stylistNote: '', detectedItems: [], tags: cols, keywords: [], matchedItems: out, regions: [], local: true };
  }
  window.TDVM = { describe: describe, dist: dist, rank: rank, ensureIndex: ensureIndex, run: run, _W: W, _T: function (e, c) { if (e != null) T_EXACT = e; if (c != null) T_CLOSE = c; return [T_EXACT, T_CLOSE]; } };
  /* مطابقة محلية أولاً، وإن ضعفت النتائج نكمّل بـ Gemini عبر نفس مسار البحث */
  var _tdPrevAliQuery = window._runAliVisualQuery;
  window._runAliVisualQuery = async function (b64, mime, isRefine) {
    var localRes = null;
    try {
      localRes = await run(b64, mime || 'image/jpeg');
      if (localRes && Array.isArray(localRes.matchedItems) && localRes.matchedItems.length) {
        localRes.error = false;
        localRes.local = true;
        return localRes;
      }
    } catch (_e) { localRes = null; }

    if (typeof _tdPrevAliQuery === 'function') {
      try {
        var aiRes = await _tdPrevAliQuery(b64, mime, isRefine);
        if (aiRes && Array.isArray(aiRes.matchedItems) && aiRes.matchedItems.length) {
          aiRes.error = false;
          return aiRes;
        }
        if (aiRes && !aiRes.error && localRes) {
          localRes.error = false;
          localRes.local = true;
          return localRes;
        }
        if (aiRes) { aiRes.error = false; return aiRes; }
      } catch (_e2) {}
    }

    return {
      error: false,
      local: true,
      matchedItems: (localRes && localRes.matchedItems) || [],
      summary: (localRes && localRes.summary) || 'لم نجد منتجاً مشابهاً بما يكفي — جرّب صورة أوضح أو اطلب توفير الموديل',
      stylistNote: '',
      detectedItems: [],
      tags: (localRes && localRes.tags) || [],
      keywords: [],
      regions: []
    };
  };
  /* تسخين الفهرس بصمت بعد التحميل (وقت الخمول) حتى يكون أول بحث فورياً */
  var warm = function () { try { var st = window.state || {}; if (Array.isArray(st.products) && st.products.length) ensureIndex(st.products.filter(function (p) { return p && p.inStock !== false; })); } catch (_) {} };
  if ('requestIdleCallback' in window) setTimeout(function () { requestIdleCallback(warm, { timeout: 6000 }); }, 4000); else setTimeout(warm, 6000);
})();
