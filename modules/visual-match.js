/* TrendAB — Visual Match v1 (بحث بالصورة محلي، فوري، بلا خادم)
   يقارن صورة الزبون مباشرة بصور المنتجات (لون + توزيع لوني + نسيج/حواف + شكل القطعة).
   - لا يعتمد على Gemini ولا على أي حد يومي، ولا يتوقف إذا انقطع خادم الذكاء الاصطناعي.
   - يبني فهرساً لمرة واحدة ويخزّنه في IndexedDB؛ البحث بعدها بأجزاء من الثانية.
   - يستبدل window._runAliVisualQuery فقط (نفس شكل النتيجة)؛ لا يلمس Firebase ولا المزامنة ولا الطلبات. */
(function () {
  'use strict';
  var N = 96;                                   /* دقة التحليل */
  var DB_NAME = 'td-vm-v2', STORE = 'd';
  var W = { hist: 0.28, layout: 0.20, hog: 0.32, sil: 0.20 };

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
    if (!sw || !sh || !isFinite(sw) || !isFinite(sh)) throw new Error('bad_img_size');
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var x = c.getContext('2d', { willReadFrequently: true }) || c.getContext('2d');
    if (!x) throw new Error('no_ctx');
    try { x.imageSmoothingQuality = 'high'; } catch (_s) {}
    x.drawImage(src, 0, 0, w, h);
    var px;
    try { px = x.getImageData(0, 0, w, h).data; } catch (_g) { throw new Error('pixel_blocked'); }
    var n = w * h;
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
  function describe(src) {
    try { return describeRaw(src, false); }
    catch (_e1) {
      try { return describeRaw(src, true); } catch (_e2) { return null; }
    }
  }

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
    if (!q) return [];
    return items.filter(function (it) { return it && it.desc; }).map(function (it) { return { it: it, d: dist(q, it.desc) }; }).sort(function (a, b) { return a.d - b.d; });
  }

  /* ---------- فهرس المنتجات (IndexedDB) ---------- */
  function idb() { return new Promise(function (res, rej) { try { var r = indexedDB.open(DB_NAME, 1); r.onupgradeneeded = function () { r.result.createObjectStore(STORE); }; r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; } catch (e) { rej(e); } }); }
  function idbGetAll(db) { return new Promise(function (res) { var o = {}, tx = db.transaction(STORE, 'readonly'), c = tx.objectStore(STORE).openCursor(); c.onsuccess = function () { var cur = c.result; if (cur) { o[cur.key] = cur.value; cur.continue(); } else res(o); }; c.onerror = function () { res(o); }; }); }
  function idbPut(db, k, v) { try { db.transaction(STORE, 'readwrite').objectStore(STORE).put(v, k); } catch (_) {} }
  function thumbUrl(u) {
    u = String(u || '');
    if (u.indexOf('/image/upload/') > -1 && u.indexOf('/image/upload/w_') < 0) {
      return u.replace('/image/upload/', '/image/upload/w_240,h_240,c_fill,q_auto,f_auto/');
    }
    return u;
  }
  function loadImg(u) {
    return new Promise(function (res) {
      var im = new Image();
      im.crossOrigin = 'anonymous';
      var t = setTimeout(function () { res(null); }, 8000);
      im.onload = function () { clearTimeout(t); res(im); };
      im.onerror = function () {
        /* إعادة بلا CORS إن فشل السيرفر */
        clearTimeout(t);
        var im2 = new Image();
        var t2 = setTimeout(function () { res(null); }, 6000);
        im2.onload = function () { clearTimeout(t2); res(im2); };
        im2.onerror = function () { clearTimeout(t2); res(null); };
        im2.src = u;
      };
      im.src = u;
    });
  }

  /** كل صور المنتج: الرئيسية + المعرض + صور الألوان إن وُجدت */
  function allProdImages(p) {
    if (!p) return [];
    var out = [], seen = {};
    function add(u) {
      if (Array.isArray(u)) { u.forEach(add); return; }
      u = String(u || '').trim();
      if (!u || seen[u]) return;
      if (u.indexOf('data:') === 0 && u.length < 40) return;
      seen[u] = 1;
      out.push(u);
    }
    add(p.image); add(p.img); add(p.thumb); add(p.photo); add(p.cover);
    add(p.images); add(p.imgs); add(p.gallery); add(p.photos);
    if (p.colors && typeof p.colors === 'object' && !Array.isArray(p.colors)) {
      Object.keys(p.colors).forEach(function (k) {
        var c = p.colors[k];
        if (c && typeof c === 'object') { add(c.image); add(c.img); add(c.images); }
        else add(c);
      });
    }
    if (Array.isArray(p.colorImages)) p.colorImages.forEach(add);
    if (Array.isArray(p.variants)) {
      p.variants.forEach(function (v) {
        if (!v) return;
        add(v.image); add(v.img); add(v.images);
      });
    }
    return out.slice(0, 12); /* حد معقول لكل منتج */
  }

  async function ensureIndex(prods, onProgress) {
    if (building) return building;
    building = (async function () {
      var db = null, saved = {};
      try { dbp = dbp || idb(); db = await dbp; saved = await idbGetAll(db); } catch (_) {}
      var todo = [];
      prods.forEach(function (p) {
        if (!p || p.inStock === false) return;
        var urls = allProdImages(p);
        if (!urls.length) return;
        urls.forEach(function (u, ix) {
          var key = String(p.id) + '#' + ix;
          var s = saved[key];
          if (s && s.u === u && s.d) {
            memIndex[key] = { id: key, pid: String(p.id), p: p, desc: s.d, u: u, ix: ix };
          } else if (memIndex[key] && memIndex[key].u === u) {
            memIndex[key].p = p;
          } else {
            todo.push({ p: p, u: u, key: key, pid: String(p.id), ix: ix });
          }
        });
      });
      var done = 0, i = 0;
      async function worker() {
        while (i < todo.length) {
          var t = todo[i++];
          var im = await loadImg(thumbUrl(t.u));
          if (im) {
            try {
              var d = describe(im);
              if (!d) continue;
              memIndex[t.key] = { id: t.key, pid: t.pid, p: t.p, desc: d, u: t.u, ix: t.ix };
              if (db) idbPut(db, t.key, { u: t.u, d: d, pid: t.pid, ix: t.ix });
            } catch (_) {}
          }
          done++;
          if (onProgress) onProgress(done, todo.length);
        }
      }
      await Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]);
      return memIndex;
    })();
    try { return await building; } finally { building = null; }
  }

  var COLOR_AR = ['أسود', 'أبيض', 'رمادي فاتح', 'رمادي غامق'];
  var HUE_AR = ['أحمر', 'برتقالي', 'أصفر', 'أصفر مخضر', 'أخضر', 'أخضر مزرق', 'سماوي', 'أزرق', 'نيلي', 'بنفسجي', 'وردي', 'وردي أحمر'];
  function colorSummary(h) {
    var idx = []; for (var i = 0; i < h.length; i++) idx.push(i);
    idx.sort(function (a, b) { return h[b] - h[a]; });
    var out = [];
    idx.slice(0, 3).forEach(function (i) {
      if (h[i] < 0.14) return;
      var nm = i < 4 ? COLOR_AR[i] : HUE_AR[Math.floor((i - 4) / 4)];
      if (i >= 4) { var t = (i - 4) % 4; nm = (t & 1 ? '' : 'غامق ') + nm; }
      if (out.indexOf(nm) < 0) out.push(nm);
    });
    return out;
  }
  function imgFromB64(b64, mime) {
    return new Promise(function (res, rej) {
      var im = new Image();
      im.onload = function () { res(im); };
      im.onerror = rej;
      im.src = 'data:' + (mime || 'image/jpeg') + ';base64,' + b64;
    });
  }

  /* عتبات أوسع قليلاً بعد فهرسة كل الصور — الأفضلية لأول نتيجة حسب المسافة */
  var T_EXACT = 0.20, T_CLOSE = 0.38, MAXN = 18;

  async function run(b64, mime) {
    var st = window.state || {};
    var prods = (Array.isArray(st.products) ? st.products : []).filter(function (p) { return p && p.inStock !== false; });
    if (!prods.length) {
      return { summary: 'الكتالوج لم يُحمَّل بعد — أعد المحاولة خلال ثانية', stylistNote: '', detectedItems: [], tags: [], keywords: [], matchedItems: [], regions: [], local: true, error: false };
    }
    var qImg;
    try { qImg = await imgFromB64(b64, mime); } catch (_i) { qImg = null; }
    if (!qImg) {
      return { summary: 'تعذّر قراءة صورة البحث — اختر صورة من المعرض', stylistNote: '', detectedItems: [], tags: [], keywords: [], matchedItems: [], regions: [], local: true, error: false };
    }
    var q = describe(qImg);
    if (!q) {
      return { summary: 'تعذّر تحليل صورة البحث — جرّب صورة بخلفية أوضح', stylistNote: '', detectedItems: [], tags: [], keywords: [], matchedItems: [], regions: [], local: true, error: false };
    }
    try { await ensureIndex(prods); } catch (_ix) {}
    var items = [];
    Object.keys(memIndex).forEach(function (k) {
      var it = memIndex[k];
      if (it && it.desc && it.p) items.push(it);
    });
    if (!items.length) {
      /* فهرس فاضي: ابنِ بسرعة من الصور الرئيسية فقط */
      for (var pi = 0; pi < prods.length && pi < 80; pi++) {
        var pp = prods[pi];
        var uu = (pp.image || pp.img || (pp.images && pp.images[0]) || '');
        if (!uu) continue;
        try {
          var im = await loadImg(thumbUrl(uu));
          if (!im) continue;
          var dd = describe(im);
          if (dd) items.push({ id: String(pp.id) + '#0', pid: String(pp.id), p: pp, desc: dd, u: uu, ix: 0 });
        } catch (_p) {}
      }
    }
    var ranked = rank(q, items);

    /* أفضل مسافة لكل منتج (قد تطابق صورة ثانوية/لون) */
    var bestByPid = {};
    ranked.forEach(function (r) {
      var pid = r.it.pid || String(r.it.p.id);
      if (!bestByPid[pid] || r.d < bestByPid[pid].d) {
        bestByPid[pid] = { d: r.d, p: r.it.p, ix: r.it.ix, u: r.it.u };
      }
    });
    var uniq = Object.keys(bestByPid).map(function (pid) { return bestByPid[pid]; });
    uniq.sort(function (a, b) { return a.d - b.d; });

    var out = [];
    uniq.forEach(function (r, i) {
      if (out.length >= MAXN) return;
      if (r.d <= T_EXACT) out.push({ p: r.p, tier: 'exact', score: r.d, matchImage: r.u, matchIndex: r.ix });
      else if (r.d <= T_CLOSE) out.push({ p: r.p, tier: i < 2 ? 'style' : 'close', score: r.d, matchImage: r.u, matchIndex: r.ix });
    });

    /* إن كانت أفضل مسافة قريبة جداً من العتبة، أظهر أقرب 3 حتى لا تطلع صفر على منتج موجود */
    if (!out.length && uniq.length) {
      uniq.slice(0, 3).forEach(function (r, i) {
        if (r.d <= T_CLOSE + 0.08) {
          out.push({ p: r.p, tier: i === 0 ? 'close' : 'close', score: r.d, matchImage: r.u, matchIndex: r.ix });
        }
      });
    }

    var cols = (q.pb && Math.max.apply(null, q.h) >= 0.3) ? colorSummary(q.h) : [];
    var summary = out.length
      ? ('وجدنا ' + out.length + ' منتج' + (out.length > 1 ? 'ات' : '') + ' مشابه' + (out.length > 1 ? 'ة' : '') + ' في TrendAB')
      : ('لم نجد منتجاً مشابهاً بما يكفي — جرّب صورة أوضح للقطعة أو اطلب توفيرها');
    return {
      summary: summary,
      stylistNote: '',
      detectedItems: [],
      tags: cols,
      keywords: [],
      matchedItems: out,
      regions: [],
      local: true,
      error: false
    };
  }

  window.TDVM = {
    describe: describe, dist: dist, rank: rank, ensureIndex: ensureIndex, run: run,
    allProdImages: allProdImages,
    _W: W,
    _T: function (e, c) { if (e != null) T_EXACT = e; if (c != null) T_CLOSE = c; return [T_EXACT, T_CLOSE]; }
  };

  /* محلي فقط — بدون مسار ذكاء اصطناعي (حسب طلب المتجر) */
  window._runAliVisualQuery = async function (b64, mime) {
    try {
      var r = await run(b64, mime || 'image/jpeg');
      r.error = false;
      r.local = true;
      if (!Array.isArray(r.matchedItems)) r.matchedItems = [];
      return r;
    } catch (e) {
      return {
        error: false, local: true, matchedItems: [],
        summary: 'تعذّر تحليل الصورة — جرّب صورة أوضح',
        stylistNote: '', detectedItems: [], tags: [], keywords: [], regions: []
      };
    }
  };

  /* تسخين الفهرس بصمت بعد التحميل (وقت الخمول) حتى يكون أول بحث فورياً */
  var warm = function () { try { var st = window.state || {}; if (Array.isArray(st.products) && st.products.length) ensureIndex(st.products.filter(function (p) { return p && p.inStock !== false; })); } catch (_) {} };
  if ('requestIdleCallback' in window) setTimeout(function () { requestIdleCallback(warm, { timeout: 6000 }); }, 4000); else setTimeout(warm, 6000);
})();
