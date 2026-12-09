/* TrendAB Visual Match v245 — محلي، ثابت، يفهرس كل صور المنتج */
(function () {
  'use strict';
  var N = 64;
  var DB_NAME = 'td-vm-v3', STORE = 'd';
  var W = { hist: 0.40, layout: 0.20, hog: 0.25, sil: 0.15 };
  var memIndex = {};
  var building = null;
  var dbp = null;

  function rgb2hsv(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, h = 0;
    if (d > 1e-6) {
      if (mx === r) h = ((g - b) / d) % 6;
      else if (mx === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60; if (h < 0) h += 360;
    }
    return [h, mx === 0 ? 0 : d / mx, mx];
  }
  var HB = 12, NB = 4 + HB * 4;
  function binOf(r, g, b) {
    var c = rgb2hsv(r, g, b), h = c[0], s = c[1], v = c[2];
    if (v < 0.18) return 0;
    if (s < 0.14) return v > 0.86 ? 1 : (v > 0.55 ? 2 : 3);
    return 4 + (Math.floor(((h + 15) % 360) / 30) * 4) + (s > 0.5 ? 2 : 0) + (v > 0.6 ? 1 : 0);
  }

  function describe(src) {
    try {
      var sw = src.naturalWidth || src.width || 0;
      var sh = src.naturalHeight || src.height || 0;
      if (sw < 4 || sh < 4) return null;
      var sc = N / Math.max(sw, sh);
      var w = Math.max(8, Math.round(sw * sc));
      var h = Math.max(8, Math.round(sh * sc));
      var c = document.createElement('canvas');
      c.width = w; c.height = h;
      var ctx = c.getContext('2d');
      if (!ctx) return null;
      ctx.drawImage(src, 0, 0, w, h);
      var px;
      try { px = ctx.getImageData(0, 0, w, h).data; } catch (e) { return null; }
      var n = w * h;
      var hist = new Float32Array(NB);
      var lay = new Float32Array(9);
      var hog = new Float32Array(8);
      var sil = new Float32Array(16);
      var i, x, y, k, r, g, b, bi;
      for (y = 0; y < h; y++) {
        for (x = 0; x < w; x++) {
          k = (y * w + x) * 4;
          r = px[k]; g = px[k + 1]; b = px[k + 2];
          bi = binOf(r, g, b);
          hist[bi] += 1;
          var cell = (y < h / 3 ? 0 : y < 2 * h / 3 ? 1 : 2) * 3 + (x < w / 3 ? 0 : x < 2 * w / 3 ? 1 : 2);
          lay[cell] += (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          var sx = Math.min(3, (x * 4 / w) | 0);
          var sy = Math.min(3, (y * 4 / h) | 0);
          sil[sy * 4 + sx] += 1;
        }
      }
      // simple gradients for hog
      for (y = 1; y < h - 1; y++) {
        for (x = 1; x < w - 1; x++) {
          var i0 = (y * w + x) * 4;
          var il = (y * w + (x - 1)) * 4;
          var ir = (y * w + (x + 1)) * 4;
          var iu = ((y - 1) * w + x) * 4;
          var id = ((y + 1) * w + x) * 4;
          var gx = (px[ir] + px[ir+1] + px[ir+2]) - (px[il] + px[il+1] + px[il+2]);
          var gy = (px[id] + px[id+1] + px[id+2]) - (px[iu] + px[iu+1] + px[iu+2]);
          var ang = Math.atan2(gy, gx);
          var bin = Math.min(7, Math.max(0, ((ang + Math.PI) / (2 * Math.PI) * 8) | 0));
          hog[bin] += Math.sqrt(gx * gx + gy * gy);
        }
      }
      var tot = 0; for (i = 0; i < NB; i++) tot += hist[i];
      if (tot < 1) tot = 1;
      var hArr = []; for (i = 0; i < NB; i++) hArr.push(hist[i] / tot);
      var lSum = 0; for (i = 0; i < 9; i++) lSum += lay[i];
      if (lSum < 1e-6) lSum = 1;
      var lArr = []; for (i = 0; i < 9; i++) lArr.push(lay[i] / lSum);
      var gSum = 0; for (i = 0; i < 8; i++) gSum += hog[i] * hog[i];
      gSum = Math.sqrt(gSum) || 1;
      var gArr = []; for (i = 0; i < 8; i++) gArr.push(hog[i] / gSum);
      var sSum = 0; for (i = 0; i < 16; i++) sSum += sil[i];
      if (sSum < 1) sSum = 1;
      var sArr = []; for (i = 0; i < 16; i++) sArr.push(sil[i] / sSum);
      return { h: hArr, l: lArr, g: gArr, s: sArr };
    } catch (e) {
      return null;
    }
  }

  function dist(a, b) {
    if (!a || !b || !a.h || !b.h) return 1;
    var inter = 0, i;
    for (i = 0; i < a.h.length; i++) inter += Math.min(a.h[i], b.h[i] || 0);
    var hd = 1 - inter;
    var ld = 0; for (i = 0; i < a.l.length; i++) ld += Math.abs(a.l[i] - (b.l[i] || 0));
    ld = Math.min(1, (ld / a.l.length) * 2);
    var dot = 0; for (i = 0; i < a.g.length; i++) dot += a.g[i] * (b.g[i] || 0);
    var gd = Math.max(0, 1 - dot);
    var sd = 0; for (i = 0; i < a.s.length; i++) sd += Math.abs(a.s[i] - (b.s[i] || 0));
    sd = Math.min(1, sd / a.s.length * 1.5);
    return W.hist * hd + W.layout * ld + W.hog * gd + W.sil * sd;
  }

  function thumbUrl(u) {
    u = String(u || '');
    if (u.indexOf('/image/upload/') > -1 && u.indexOf('/image/upload/w_') < 0) {
      return u.replace('/image/upload/', '/image/upload/w_200,h_200,c_fill,q_auto,f_auto/');
    }
    return u;
  }

  function loadImg(u) {
    return new Promise(function (res) {
      try {
        var im = new Image();
        im.crossOrigin = 'anonymous';
        var done = false;
        var finish = function (v) { if (!done) { done = true; res(v); } };
        var t = setTimeout(function () { finish(null); }, 7000);
        im.onload = function () { clearTimeout(t); finish(im); };
        im.onerror = function () {
          clearTimeout(t);
          // try without CORS
          var im2 = new Image();
          var t2 = setTimeout(function () { finish(null); }, 5000);
          im2.onload = function () { clearTimeout(t2); finish(im2); };
          im2.onerror = function () { clearTimeout(t2); finish(null); };
          try { im2.src = u; } catch (e) { finish(null); }
        };
        im.src = u;
      } catch (e) { res(null); }
    });
  }

  function allProdImages(p) {
    if (!p) return [];
    var out = [], seen = {};
    function add(u) {
      if (Array.isArray(u)) { u.forEach(add); return; }
      u = String(u || '').trim();
      if (!u || seen[u]) return;
      if (u.indexOf('data:') === 0 && u.length < 60) return;
      seen[u] = 1;
      out.push(u);
    }
    add(p.image); add(p.img); add(p.thumb); add(p.photo); add(p.cover);
    add(p.images); add(p.imgs); add(p.gallery); add(p.photos);
    if (Array.isArray(p.colorImages)) p.colorImages.forEach(add);
    if (Array.isArray(p.variants)) {
      p.variants.forEach(function (v) {
        if (!v) return;
        add(v.image); add(v.img); add(v.images);
      });
    }
    return out.slice(0, 10);
  }

  function idb() {
    return new Promise(function (res, rej) {
      try {
        var r = indexedDB.open(DB_NAME, 1);
        r.onupgradeneeded = function () { try { r.result.createObjectStore(STORE); } catch (e) {} };
        r.onsuccess = function () { res(r.result); };
        r.onerror = function () { rej(r.error); };
      } catch (e) { rej(e); }
    });
  }
  function idbGetAll(db) {
    return new Promise(function (res) {
      var o = {};
      try {
        var tx = db.transaction(STORE, 'readonly');
        var c = tx.objectStore(STORE).openCursor();
        c.onsuccess = function () {
          var cur = c.result;
          if (cur) { o[cur.key] = cur.value; cur.continue(); }
          else res(o);
        };
        c.onerror = function () { res(o); };
      } catch (e) { res(o); }
    });
  }
  function idbPut(db, key, val) {
    try {
      var tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put(val, key);
    } catch (e) {}
  }

  async function ensureIndex(prods) {
    if (building) return building;
    building = (async function () {
      var db = null, saved = {};
      try { dbp = dbp || idb(); db = await dbp; saved = await idbGetAll(db); } catch (e) {}
      var todo = [];
      (prods || []).forEach(function (p) {
        if (!p || p.inStock === false) return;
        var urls = allProdImages(p);
        urls.forEach(function (u, ix) {
          var key = String(p.id) + '#' + ix;
          var s = saved[key];
          if (s && s.u === u && s.d) {
            memIndex[key] = { id: key, pid: String(p.id), p: p, desc: s.d, u: u, ix: ix };
          } else {
            todo.push({ p: p, u: u, key: key, pid: String(p.id), ix: ix });
          }
        });
      });
      var i = 0;
      async function worker() {
        while (i < todo.length) {
          var t = todo[i++];
          try {
            var im = await loadImg(thumbUrl(t.u));
            if (!im) continue;
            var d = describe(im);
            if (!d) continue;
            memIndex[t.key] = { id: t.key, pid: t.pid, p: t.p, desc: d, u: t.u, ix: t.ix };
            if (db) idbPut(db, t.key, { u: t.u, d: d, pid: t.pid, ix: t.ix });
          } catch (e) {}
        }
      }
      await Promise.all([worker(), worker(), worker(), worker()]);
      return memIndex;
    })();
    try { return await building; } finally { building = null; }
  }

  function imgFromB64(b64, mime) {
    return new Promise(function (res, rej) {
      try {
        var im = new Image();
        im.onload = function () { res(im); };
        im.onerror = function () { rej(new Error('img')); };
        var m = mime || 'image/jpeg';
        if (String(b64).indexOf('data:') === 0) im.src = b64;
        else im.src = 'data:' + m + ';base64,' + b64;
      } catch (e) { rej(e); }
    });
  }

  var T_EXACT = 0.24, T_CLOSE = 0.42, MAXN = 20;

  async function run(b64, mime) {
    try {
      var st = window.state || {};
      var prods = (Array.isArray(st.products) ? st.products : []).filter(function (p) { return p && p.inStock !== false; });
      if (!prods.length) {
        return { summary: 'انتظر تحميل المنتجات ثم أعد المحاولة', matchedItems: [], local: true, error: false, stylistNote: '', detectedItems: [], tags: [], keywords: [], regions: [] };
      }
      var qImg = null;
      try { qImg = await imgFromB64(b64, mime); } catch (e) { qImg = null; }
      if (!qImg) {
        return { summary: 'تعذّر قراءة الصورة — اختر صورة من المعرض', matchedItems: [], local: true, error: false, stylistNote: '', detectedItems: [], tags: [], keywords: [], regions: [] };
      }
      var q = describe(qImg);
      if (!q) {
        return { summary: 'تعذّر تحليل الصورة — جرّب صورة أوضح', matchedItems: [], local: true, error: false, stylistNote: '', detectedItems: [], tags: [], keywords: [], regions: [] };
      }
      try { await ensureIndex(prods); } catch (e) {}
      var items = [];
      Object.keys(memIndex).forEach(function (k) {
        var it = memIndex[k];
        if (it && it.desc && it.p) items.push(it);
      });
      // إذا الفهرس فاضي: ابنِ سريعاً من الصورة الرئيسية فقط
      if (!items.length) {
        for (var pi = 0; pi < prods.length && items.length < 100; pi++) {
          var pp = prods[pi];
          var urls = allProdImages(pp);
          if (!urls.length) continue;
          try {
            var im = await loadImg(thumbUrl(urls[0]));
            if (!im) continue;
            var d = describe(im);
            if (!d) continue;
            items.push({ id: String(pp.id) + '#0', pid: String(pp.id), p: pp, desc: d, u: urls[0], ix: 0 });
          } catch (e) {}
        }
      }
      var ranked = items.map(function (it) {
        return { it: it, d: dist(q, it.desc) };
      }).sort(function (a, b) { return a.d - b.d; });

      var bestByPid = {};
      ranked.forEach(function (r) {
        var pid = r.it.pid || String(r.it.p.id);
        if (!bestByPid[pid] || r.d < bestByPid[pid].d) {
          bestByPid[pid] = { d: r.d, p: r.it.p, u: r.it.u, ix: r.it.ix };
        }
      });
      var uniq = Object.keys(bestByPid).map(function (k) { return bestByPid[k]; });
      uniq.sort(function (a, b) { return a.d - b.d; });

      var out = [];
      uniq.forEach(function (r, idx) {
        if (out.length >= MAXN) return;
        if (r.d <= T_EXACT) out.push({ p: r.p, tier: 'exact', score: r.d, matchImage: r.u });
        else if (r.d <= T_CLOSE) out.push({ p: r.p, tier: idx < 3 ? 'style' : 'close', score: r.d, matchImage: r.u });
      });
      // لا ترجع صفر إذا في منتجات قريبة نسبياً
      if (!out.length && uniq.length) {
        uniq.slice(0, 5).forEach(function (r) {
          if (r.d <= 0.52) out.push({ p: r.p, tier: 'close', score: r.d, matchImage: r.u });
        });
      }

      return {
        summary: out.length ? ('وجدنا ' + out.length + ' منتجاً مشابهاً') : 'لم نجد منتجاً مشابهاً بما يكفي — جرّب صورة أوضح أو اطلب توفيرها',
        stylistNote: '',
        detectedItems: [],
        tags: [],
        keywords: [],
        matchedItems: out,
        regions: [],
        local: true,
        error: false
      };
    } catch (e) {
      return {
        summary: 'تعذّر إكمال البحث — أعد المحاولة',
        matchedItems: [],
        local: true,
        error: false,
        stylistNote: '',
        detectedItems: [],
        tags: [],
        keywords: [],
        regions: []
      };
    }
  }

  window.TDVM = { describe: describe, dist: dist, ensureIndex: ensureIndex, run: run, allProdImages: allProdImages };

  // استبدل محرك البحث بالصورة بالكامل — محلي فقط
  window._runAliVisualQuery = function (b64, mime) {
    return run(b64, mime || 'image/jpeg');
  };

  // تسخين الفهرس
  function warm() {
    try {
      var st = window.state || {};
      if (Array.isArray(st.products) && st.products.length) {
        ensureIndex(st.products.filter(function (p) { return p && p.inStock !== false; }));
      }
    } catch (e) {}
  }
  if (typeof requestIdleCallback === 'function') setTimeout(function () { requestIdleCallback(warm, { timeout: 8000 }); }, 2500);
  else setTimeout(warm, 4000);
})();
