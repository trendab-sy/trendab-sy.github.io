/* TrendAB Visual Match Engine — v247 (Pure Algorithmic, Zero AI, CORS-Safe) */
(function (global) {
  'use strict';

  var IDB_NAME = 'td-vm-v4';
  var IDB_STORE = 'sigs';
  var memCache = Object.create(null);
  var inflight = Object.create(null);
  var dbPromise = null;
  var warmStarted = false;

  function openDb() {
    if (dbPromise) return dbPromise;
    if (typeof indexedDB === 'undefined') {
      dbPromise = Promise.resolve(null);
      return dbPromise;
    }
    dbPromise = new Promise(function (resolve) {
      try {
        var req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = function () {
          var db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE, { keyPath: 'k' });
          }
        };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { resolve(null); };
      } catch (_) {
        resolve(null);
      }
    });
    return dbPromise;
  }

  function idbGet(key) {
    return openDb().then(function (db) {
      if (!db) return null;
      return new Promise(function (resolve) {
        try {
          var tx = db.transaction(IDB_STORE, 'readonly');
          var req = tx.objectStore(IDB_STORE).get(key);
          req.onsuccess = function () { resolve(req.result ? req.result.sig : null); };
          req.onerror = function () { resolve(null); };
        } catch (_) {
          resolve(null);
        }
      });
    });
  }

  function idbSet(key, sig) {
    return openDb().then(function (db) {
      if (!db || !sig) return;
      try {
        var tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put({ k: key, sig: sig, ts: Date.now() });
      } catch (_) {}
    });
  }

  function toFastCorsUrl(url) {
    var u = String(url || '').trim();
    if (!u) return '';
    if (/^(data:|blob:|\/|\.?\.\/|img\/)/i.test(u)) return u;
    if (/res\.cloudinary\.com\/[^/]+\/image\/upload\//i.test(u)) {
      if (!/\/upload\/[^/]*w_\d+/i.test(u)) {
        return u.replace('/image/upload/', '/image/upload/w_128,h_128,c_pad,b_auto,q_auto,f_auto/');
      }
      return u;
    }
    var isPages = false;
    try {
      isPages = typeof location !== 'undefined' && /\.pages\.dev$/i.test(location.hostname);
    } catch (_) {}
    if (isPages && /^https?:\/\/(i\.ibb\.co|res\.cloudinary\.com)\//i.test(u)) {
      return '/img-opt?u=' + encodeURIComponent(u) + '&w=128&q=75';
    }
    var clean = u.replace(/^https?:\/\//i, '');
    return 'https://wsrv.nl/?url=' + encodeURIComponent(clean) + '&w=128&h=128&fit=contain&output=webp';
  }

  function toWsrvFallback(url) {
    var u = String(url || '').trim();
    if (!u || /^(data:|blob:)/i.test(u)) return '';
    var clean = u.replace(/^https?:\/\//i, '');
    return 'https://wsrv.nl/?url=' + encodeURIComponent(clean) + '&w=128&h=128&fit=contain&output=webp';
  }

  function loadCorsImage(url, timeoutMs) {
    return new Promise(function (resolve) {
      var u1 = toFastCorsUrl(url);
      if (!u1) return resolve(null);
      var settled = false;
      var timer = setTimeout(function () {
        if (!settled) { settled = true; resolve(null); }
      }, timeoutMs || 2500);

      function done(img) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(img);
      }

      var im = new Image();
      im.crossOrigin = 'anonymous';
      im.decoding = 'async';
      im.onload = function () {
        if (im.naturalWidth > 4 && im.naturalHeight > 4) done(im);
        else done(null);
      };
      im.onerror = function () {
        var u2 = toWsrvFallback(url);
        if (!u2 || u2 === u1) return done(null);
        var im2 = new Image();
        im2.crossOrigin = 'anonymous';
        im2.decoding = 'async';
        im2.onload = function () {
          if (im2.naturalWidth > 4 && im2.naturalHeight > 4) done(im2);
          else done(null);
        };
        im2.onerror = function () { done(null); };
        im2.src = u2;
      };
      im.src = u1;
    });
  }

  function rgbToHsv(r, g, b) {
    var rn = r / 255, gn = g / 255, bn = b / 255;
    var max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
    var d = max - min;
    var s = max === 0 ? 0 : d / max;
    var v = max;
    var h = 0;
    if (d !== 0) {
      if (max === rn) h = ((gn - bn) / d) % 6;
      else if (max === gn) h = (bn - rn) / d + 2;
      else h = (rn - gn) / d + 4;
      h = (h * 60 + 360) % 360;
    }
    return [h, s, v];
  }

  function estimateBorderBg(data, S) {
    var rs = [], gs = [], bs = [];
    for (var y = 0; y < S; y++) {
      for (var x = 0; x < S; x++) {
        if (x < 2 || x >= S - 2 || y < 2 || y >= S - 2) {
          var p = (y * S + x) * 4;
          rs.push(data[p]);
          gs.push(data[p + 1]);
          bs.push(data[p + 2]);
        }
      }
    }
    rs.sort(function (a, b) { return a - b; });
    gs.sort(function (a, b) { return a - b; });
    bs.sort(function (a, b) { return a - b; });
    var mid = Math.floor(rs.length / 2);
    var mr = rs[mid] || 245, mg = gs[mid] || 245, mb = bs[mid] || 245;
    var q1 = Math.floor(rs.length * 0.25), q3 = Math.floor(rs.length * 0.75);
    var spread = (rs[q3] - rs[q1]) + (gs[q3] - gs[q1]) + (bs[q3] - bs[q1]);
    return { r: mr, g: mg, b: mb, uniform: spread < 75 };
  }

  function extractSigFromRgba(data, S) {
    var bg = estimateBorderBg(data, S);
    var grid = new Array(48);
    var gridW = new Array(16);
    var sil = new Array(16);
    var cellCnt = new Array(16);
    for (var i = 0; i < 48; i++) grid[i] = 0;
    for (var j = 0; j < 16; j++) { gridW[j] = 0; sil[j] = 0; cellCnt[j] = 0; }

    var zones = new Array(12); // 3 zones x (r, g, b, lum)
    var zoneW = [0, 0, 0];
    for (var z = 0; z < 12; z++) zones[z] = 0;

    var hist = new Array(28); // 20 hue + 8 neutral
    for (var h = 0; h < 28; h++) hist[h] = 0;
    var histTotal = 0;

    var hog = new Array(64); // 4x4 cells x 4 orientations
    for (var g = 0; g < 64; g++) hog[g] = 0;

    var lumArr = new Float32Array(S * S);
    var fgMask = new Uint8Array(S * S);

    for (var y = 0; y < S; y++) {
      var gy = Math.min(3, Math.floor((y * 4) / S));
      var zy = y < S * 0.40 ? 0 : (y < S * 0.75 ? 1 : 2);
      var dyCenter = (y / (S - 1)) - 0.5;
      for (var x = 0; x < S; x++) {
        var gx = Math.min(3, Math.floor((x * 4) / S));
        var dxCenter = (x / (S - 1)) - 0.5;
        var p = (y * S + x) * 4;
        var r = data[p], gr = data[p + 1], b = data[p + 2];
        var lum = (0.299 * r + 0.587 * gr + 0.114 * b) / 255;
        lumArr[y * S + x] = lum;

        var isStudioEdge = (r > 242 && gr > 242 && b > 242) || (r < 14 && gr < 14 && b < 14);
        var bgDist = Math.abs(r - bg.r) + Math.abs(gr - bg.g) + Math.abs(b - bg.b);
        var isBg = isStudioEdge || (bg.uniform && bgDist < 42);
        var centerDist = Math.sqrt(dxCenter * dxCenter + dyCenter * dyCenter);
        var centerBoost = Math.max(0.45, 1.25 - centerDist * 1.1);
        var w = isBg ? 0.08 : centerBoost;

        var c4 = gy * 4 + gx;
        cellCnt[c4]++;
        if (!isBg) {
          sil[c4]++;
          fgMask[y * S + x] = 1;
        }

        grid[c4 * 3] += (r / 255) * w;
        grid[c4 * 3 + 1] += (gr / 255) * w;
        grid[c4 * 3 + 2] += (b / 255) * w;
        gridW[c4] += w;

        zones[zy * 4] += (r / 255) * w;
        zones[zy * 4 + 1] += (gr / 255) * w;
        zones[zy * 4 + 2] += (b / 255) * w;
        zones[zy * 4 + 3] += lum * w;
        zoneW[zy] += w;

        if (!isBg) {
          var hsv = rgbToHsv(r, gr, b);
          var hue = hsv[0], sat = hsv[1], val = hsv[2];
          histTotal += w;
          if (sat < 0.16 || val < 0.12) {
            var nBin = Math.min(7, Math.floor(val * 8));
            hist[20 + nBin] += w;
          } else {
            var fBin = (hue / 360) * 20;
            var b0 = Math.floor(fBin) % 20;
            var bPrev = (b0 + 19) % 20;
            var bNext = (b0 + 1) % 20;
            hist[b0] += w * 0.70;
            hist[bPrev] += w * 0.15;
            hist[bNext] += w * 0.15;
          }
        }
      }
    }

    // Fallback if image was almost all uniform background
    if (histTotal < 1) {
      for (var fy = 0; fy < S; fy++) {
        for (var fx = 0; fx < S; fx++) {
          var fp = (fy * S + fx) * 4;
          var fhsv = rgbToHsv(data[fp], data[fp + 1], data[fp + 2]);
          histTotal += 1;
          if (fhsv[1] < 0.16) hist[20 + Math.min(7, Math.floor(fhsv[2] * 8))] += 1;
          else hist[Math.floor((fhsv[0] / 360) * 20) % 20] += 1;
        }
      }
    }

    // 4x4 HOG (4 orientations)
    for (var ey = 1; ey < S - 1; ey++) {
      var egy = Math.min(3, Math.floor((ey * 4) / S));
      for (var ex = 1; ex < S - 1; ex++) {
        var egx = Math.min(3, Math.floor((ex * 4) / S));
        var idx = ey * S + ex;
        var gxv = lumArr[idx + 1] - lumArr[idx - 1];
        var gyv = lumArr[idx + S] - lumArr[idx - S];
        var mag = Math.sqrt(gxv * gxv + gyv * gyv);
        if (mag > 0.03) {
          var ang = Math.atan2(gyv, gxv); // -pi..pi
          if (ang < 0) ang += Math.PI; // 0..pi
          var obin = Math.min(3, Math.floor((ang / Math.PI) * 4));
          var fgBoost = fgMask[idx] ? 1.0 : 0.2;
          hog[(egy * 4 + egx) * 4 + obin] += mag * fgBoost;
        }
      }
    }

    for (var k = 0; k < 16; k++) {
      var gw = gridW[k] || 1;
      grid[k * 3] = +(grid[k * 3] / gw).toFixed(4);
      grid[k * 3 + 1] = +(grid[k * 3 + 1] / gw).toFixed(4);
      grid[k * 3 + 2] = +(grid[k * 3 + 2] / gw).toFixed(4);
      sil[k] = +(sil[k] / (cellCnt[k] || 1)).toFixed(4);
    }

    for (var zi = 0; zi < 3; zi++) {
      var zw = zoneW[zi] || 1;
      zones[zi * 4] = +(zones[zi * 4] / zw).toFixed(4);
      zones[zi * 4 + 1] = +(zones[zi * 4 + 1] / zw).toFixed(4);
      zones[zi * 4 + 2] = +(zones[zi * 4 + 2] / zw).toFixed(4);
      zones[zi * 4 + 3] = +(zones[zi * 4 + 3] / zw).toFixed(4);
    }

    for (var hi = 0; hi < 28; hi++) {
      hist[hi] = +(hist[hi] / (histTotal || 1)).toFixed(4);
    }

    var hogNorm = 0;
    for (var hg = 0; hg < 64; hg++) hogNorm += hog[hg] * hog[hg];
    hogNorm = Math.sqrt(hogNorm) || 1;
    for (var hg2 = 0; hg2 < 64; hg2++) {
      hog[hg2] = +(hog[hg2] / hogNorm).toFixed(4);
    }

    return {
      v: 4,
      grid: grid,
      zones: zones,
      hist: hist,
      sil: sil,
      hog: hog,
      domColor: detectDominantColor(hist)
    };
  }

  function detectDominantColor(hist) {
    var bestIdx = 24, bestVal = 0;
    for (var i = 0; i < 28; i++) {
      if (hist[i] > bestVal) { bestVal = hist[i]; bestIdx = i; }
    }
    if (bestIdx >= 20) {
      var n = bestIdx - 20;
      if (n <= 1) return 'black';
      if (n >= 6) return 'white';
      return 'gray';
    }
    var deg = (bestIdx + 0.5) * 18;
    if (deg < 18 || deg >= 342) return 'red';
    if (deg < 42) return 'brown';
    if (deg < 66) return 'yellow';
    if (deg < 165) return 'green';
    if (deg < 252) return 'blue';
    if (deg < 305) return 'purple';
    return 'pink';
  }

  function extractFromImage(imgOrCanvas, cropRect) {
    var S = 64;
    var c = document.createElement('canvas');
    c.width = S;
    c.height = S;
    var ctx = c.getContext('2d', { willReadFrequently: true });
    var W = imgOrCanvas.naturalWidth || imgOrCanvas.width || 64;
    var H = imgOrCanvas.naturalHeight || imgOrCanvas.height || 64;
    var rx = cropRect && typeof cropRect.x === 'number' ? cropRect.x : 0.03;
    var ry = cropRect && typeof cropRect.y === 'number' ? cropRect.y : 0.03;
    var rw = cropRect && typeof cropRect.w === 'number' ? cropRect.w : 0.94;
    var rh = cropRect && typeof cropRect.h === 'number' ? cropRect.h : 0.94;
    var sx = Math.max(0, Math.round(W * rx));
    var sy = Math.max(0, Math.round(H * ry));
    var sw = Math.max(8, Math.min(W - sx, Math.round(W * rw)));
    var sh = Math.max(8, Math.min(H - sy, Math.round(H * rh)));
    ctx.drawImage(imgOrCanvas, sx, sy, sw, sh, 0, 0, S, S);
    var data = ctx.getImageData(0, 0, S, S).data;
    return extractSigFromRgba(data, S);
  }

  function distance(a, b) {
    if (!a || !b || !a.hist || !b.hist) return 0.95;

    // 1) Soft-binned HSV + Neutral Histogram (L1 / 2 -> [0, 1])
    var hDist = 0;
    for (var i = 0; i < 28; i++) {
      hDist += Math.abs(a.hist[i] - b.hist[i]);
    }
    hDist = Math.min(1, hDist * 0.5);

    // 2) 3-Zone Vertical Color & Luminance (Top / Mid / Bottom)
    var zDist = 0;
    if (a.zones && b.zones) {
      for (var z = 0; z < 12; z++) {
        var dz = a.zones[z] - b.zones[z];
        zDist += dz * dz;
      }
      zDist = Math.min(1, Math.sqrt(zDist / 12) * 1.45);
    } else {
      zDist = hDist;
    }

    // 3) 4x4 Spatial RGB Grid
    var gDist = 0;
    for (var g = 0; g < 48; g++) {
      var dg = a.grid[g] - b.grid[g];
      gDist += dg * dg;
    }
    gDist = Math.min(1, Math.sqrt(gDist / 48) * 1.45);

    // 4) 4x4 HOG Edge Orientation (Cosine distance)
    var dot = 0;
    if (a.hog && b.hog) {
      for (var k = 0; k < 64; k++) dot += a.hog[k] * b.hog[k];
    }
    var hogDist = Math.max(0, Math.min(1, 1 - dot));

    // 5) 4x4 Foreground Silhouette
    var sDist = 0;
    if (a.sil && b.sil) {
      for (var s = 0; s < 16; s++) {
        var ds = a.sil[s] - b.sil[s];
        sDist += ds * ds;
      }
      sDist = Math.min(1, Math.sqrt(sDist / 16) * 1.35);
    }

    var total = 0.30 * hDist + 0.24 * zDist + 0.20 * gDist + 0.16 * hogDist + 0.10 * sDist;

    // Color family tie-break bonus
    if (a.domColor && b.domColor && a.domColor === b.domColor) {
      total = Math.max(0, total - 0.025);
    }
    return total;
  }

  function getProductImageUrls(p) {
    var urls = [];
    function add(u) {
      if (u && typeof u === 'string' && urls.indexOf(u) === -1) urls.push(u);
    }
    add(p.image);
    if (Array.isArray(p.images)) p.images.forEach(add);
    if (Array.isArray(p.colors)) {
      p.colors.forEach(function (c) {
        if (c && typeof c === 'object' && c.image) add(c.image);
      });
    }
    return urls.slice(0, 3);
  }

  function getSigForUrl(pid, url) {
    var key = String(pid || '') + '|' + String(url || '');
    if (memCache[key]) return Promise.resolve(memCache[key]);
    if (inflight[key]) return inflight[key];

    inflight[key] = idbGet(key).then(function (cached) {
      if (cached && cached.v === 4 && Array.isArray(cached.hog)) {
        memCache[key] = cached;
        delete inflight[key];
        return cached;
      }
      return loadCorsImage(url, 2500).then(function (img) {
        if (!img) {
          delete inflight[key];
          return null;
        }
        try {
          var sig = extractFromImage(img, { x: 0.03, y: 0.03, w: 0.94, h: 0.94 });
          memCache[key] = sig;
          idbSet(key, sig);
          delete inflight[key];
          return sig;
        } catch (_) {
          delete inflight[key];
          return null;
        }
      });
    });
    return inflight[key];
  }

  function getCachedSigSync(pid, url) {
    var key = String(pid || '') + '|' + String(url || '');
    return memCache[key] || null;
  }

  function scoreProductWithSigs(querySig, prod, sigs, origIdx) {
    var bestD = 0.95;
    var hasSig = false;
    for (var i = 0; i < sigs.length; i++) {
      if (sigs[i]) {
        hasSig = true;
        var d = distance(querySig, sigs[i]);
        if (d < bestD) bestD = d;
      }
    }
    // Small semantic boost if dominant color matches Arabic/English product metadata
    if (hasSig && querySig && querySig.domColor) {
      var text = ((prod.name || '') + ' ' + (Array.isArray(prod.colors) ? prod.colors.join(' ') : (prod.colors || ''))).toLowerCase();
      var colorHints = {
        black: /أسود|اسود|black/,
        white: /أبيض|ابيض|white|سكري|اوف وايت/,
        brown: /بني|كاكاو|قهوة|جملي|brown|camel/,
        blue: /أزرق|ازرق|كحلي|سماوي|جينز|blue|navy/,
        red: /أحمر|احمر|خمري|عنابي|red|maroon/,
        pink: /وردي|زهري|بينك|pink/,
        green: /أخضر|اخضر|زيتي|زمردي|green|olive/,
        gray: /رمادي|رصاصي|سكني|gray|grey/,
        yellow: /أصفر|اصفر|ذهبي|خردلي|yellow|gold/,
        purple: /بنفسجي|موف|purple/
      };
      var rx = colorHints[querySig.domColor];
      if (rx && rx.test(text)) bestD = Math.max(0, bestD - 0.02);
    }
    var simPct = Math.max(1, Math.min(99, Math.round((1 - bestD) * 100)));
    return { prod: prod, dist: bestD, simPct: simPct, hasSig: hasSig, origIdx: origIdx };
  }

  function rankCachedSync(querySig, products) {
    var list = Array.isArray(products) ? products : [];
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      if (!p) continue;
      var urls = getProductImageUrls(p);
      var sigs = urls.map(function (u) { return getCachedSigSync(p.id, u); });
      out.push(scoreProductWithSigs(querySig, p, sigs, i));
    }
    out.sort(function (a, b) {
      if (a.hasSig !== b.hasSig) return a.hasSig ? -1 : 1;
      return a.dist - b.dist;
    });
    return out;
  }

  function rankProducts(querySig, products, options) {
    var list = Array.isArray(products) ? products : [];
    var conc = (options && options.concurrency) || 8;
    var results = new Array(list.length);
    var idx = 0;
    var active = 0;

    return new Promise(function (resolve) {
      if (!list.length) return resolve([]);
      function next() {
        if (idx >= list.length && active === 0) {
          var finalOut = results.filter(Boolean);
          finalOut.sort(function (a, b) {
            if (a.hasSig !== b.hasSig) return a.hasSig ? -1 : 1;
            return a.dist - b.dist;
          });
          resolve(finalOut);
          return;
        }
        while (active < conc && idx < list.length) {
          (function (i) {
            active++;
            var p = list[i];
            if (!p) {
              results[i] = null;
              active--;
              next();
              return;
            }
            var urls = getProductImageUrls(p);
            if (!urls.length) {
              results[i] = scoreProductWithSigs(querySig, p, [], i);
              active--;
              next();
              return;
            }
            Promise.all(urls.map(function (u) { return getSigForUrl(p.id, u); }))
              .then(function (sigs) {
                results[i] = scoreProductWithSigs(querySig, p, sigs, i);
              })
              .catch(function () {
                results[i] = scoreProductWithSigs(querySig, p, [], i);
              })
              .then(function () {
                active--;
                next();
              });
          })(idx++);
        }
      }
      next();
    });
  }

  function warmCatalog(products) {
    if (warmStarted || !Array.isArray(products) || !products.length) return;
    warmStarted = true;
    var queue = [];
    for (var i = 0; i < products.length; i++) {
      var p = products[i];
      if (p && p.image) queue.push({ id: p.id, url: p.image });
    }
    var pos = 0;
    function step() {
      if (pos >= queue.length) return;
      var batch = queue.slice(pos, pos + 4);
      pos += 4;
      Promise.all(batch.map(function (item) {
        return getSigForUrl(item.id, item.url);
      })).then(function () {
        if (pos < queue.length) {
          if (typeof requestIdleCallback === 'function') {
            requestIdleCallback(step, { timeout: 1200 });
          } else {
            setTimeout(step, 120);
          }
        }
      });
    }
    if (typeof requestIdleCallback === 'function') {
      requestIdleCallback(step, { timeout: 2000 });
    } else {
      setTimeout(step, 900);
    }
  }

  // Auto-warm once products are available
  if (typeof document !== 'undefined') {
    var warmTries = 0;
    var warmTimer = setInterval(function () {
      warmTries++;
      var prods = global.state && Array.isArray(global.state.products) ? global.state.products : null;
      if (prods && prods.length) {
        clearInterval(warmTimer);
        warmCatalog(prods);
      } else if (warmTries > 25) {
        clearInterval(warmTimer);
      }
    }, 800);
  }

  global.TDVM = {
    extractFromImage: extractFromImage,
    extractSigFromRgba: extractSigFromRgba,
    distance: distance,
    rankProducts: rankProducts,
    rankCachedSync: rankCachedSync,
    warmCatalog: warmCatalog,
    toFastCorsUrl: toFastCorsUrl,
    detectDominantColor: detectDominantColor
  };
})(typeof window !== 'undefined' ? window : globalThis);
