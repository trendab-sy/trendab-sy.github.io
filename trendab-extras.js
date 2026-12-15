// 06: البحث البصري بالصورة، الباركود واكتشاف اللوجو، والمساعد الذكي
!function(global) {
  "use strict";
  var IDB_NAME = "td-vm-v5", IDB_STORE = "sigs", memCache = Object.create(null), inflight = Object.create(null), dbPromise = null, idbPreloaded = !1, warmStarted = !1;
  function openDb() {
    return dbPromise || (dbPromise = "undefined" == typeof indexedDB ? Promise.resolve(null) : new Promise((function(resolve) {
      try {
        var req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = function() {
          var db = req.result;
          db.objectStoreNames.contains(IDB_STORE) || db.createObjectStore(IDB_STORE, {
            keyPath: "k"
          });
        }, req.onsuccess = function() {
          resolve(req.result);
        }, req.onerror = function() {
          resolve(null);
        };
      } catch (_) {
        resolve(null);
      }
    })));
  }
  function preloadAllFromIdb() {
    return idbPreloaded ? Promise.resolve() : (idbPreloaded = !0, openDb().then((function(db) {
      if (db) return new Promise((function(resolve) {
        try {
          var store = db.transaction(IDB_STORE, "readonly").objectStore(IDB_STORE);
          if ("function" == typeof store.getAll) {
            var req = store.getAll();
            req.onsuccess = function() {
              for (var rows = req.result || [], i = 0; i < rows.length; i++) {
                var r = rows[i];
                r && r.k && r.sig && 5 === r.sig.v && (memCache[r.k] = r.sig);
              }
              resolve();
            }, req.onerror = function() {
              resolve();
            };
          } else resolve();
        } catch (_) {
          resolve();
        }
      }));
    })));
  }
  function toFastCorsUrl(url) {
    var u = String(url || "").trim();
    if (!u) return "";
    if (/^(data:|blob:|\/|\.?\.\/|img\/)/i.test(u)) return u;
    if (/res\.cloudinary\.com\/[^/]+\/image\/upload\//i.test(u)) return /\/upload\/[^/]*w_\d+/i.test(u) ? u : u.replace("/image/upload/", "/image/upload/w_128,h_128,c_pad,b_auto,q_auto,f_auto/");
    var isPages = !1;
    try {
      isPages = "undefined" != typeof location && /\.pages\.dev$/i.test(location.hostname);
    } catch (_) {}
    if (isPages && /^https?:\/\/(i\.ibb\.co|res\.cloudinary\.com)\//i.test(u)) return "/img-opt?u=" + encodeURIComponent(u) + "&w=128&q=75";
    var clean = u.replace(/^https?:\/\//i, "");
    return "https://wsrv.nl/?url=" + encodeURIComponent(clean) + "&w=128&h=128&fit=contain&output=webp";
  }
  function rgbToHsv(r, g, b) {
    var rn = r / 255, gn = g / 255, bn = b / 255, max = Math.max(rn, gn, bn), d = max - Math.min(rn, gn, bn), h = 0;
    return 0 !== d && (h = (60 * (h = max === rn ? (gn - bn) / d % 6 : max === gn ? (bn - rn) / d + 2 : (rn - gn) / d + 4) + 360) % 360), 
    [ h, 0 === max ? 0 : d / max, max ];
  }
  function extractSigFromRgba(data, S) {
    for (var bg = function(data, S) {
      for (var rs = [], gs = [], bs = [], y = 0; y < S; y++) for (var x = 0; x < S; x++) if (x < 2 || x >= S - 2 || y < 2 || y >= S - 2) {
        var p = 4 * (y * S + x);
        rs.push(data[p]), gs.push(data[p + 1]), bs.push(data[p + 2]);
      }
      rs.sort((function(a, b) {
        return a - b;
      })), gs.sort((function(a, b) {
        return a - b;
      })), bs.sort((function(a, b) {
        return a - b;
      }));
      var mid = Math.floor(rs.length / 2), mr = rs[mid] || 245, mg = gs[mid] || 245, mb = bs[mid] || 245, q1 = Math.floor(.25 * rs.length), q3 = Math.floor(.75 * rs.length);
      return {
        r: mr,
        g: mg,
        b: mb,
        uniform: rs[q3] - rs[q1] + (gs[q3] - gs[q1]) + (bs[q3] - bs[q1]) < 75
      };
    }(data, S), grid = new Array(48), gridW = new Array(16), sil = new Array(16), cellCnt = new Array(16), i = 0; i < 48; i++) grid[i] = 0;
    for (var j = 0; j < 16; j++) gridW[j] = 0, sil[j] = 0, cellCnt[j] = 0;
    for (var zones = new Array(12), zoneW = [ 0, 0, 0 ], z = 0; z < 12; z++) zones[z] = 0;
    for (var hist = new Array(28), h = 0; h < 28; h++) hist[h] = 0;
    for (var histTotal = 0, hog = new Array(64), g = 0; g < 64; g++) hog[g] = 0;
    for (var lumArr = new Float32Array(S * S), fgMask = new Uint8Array(S * S), sumRg = 0, sumYb = 0, sumLum = 0, fgTotalW = 0, chromaW = 0, fgSamples = [], y = 0; y < S; y++) for (var gy = Math.min(3, Math.floor(4 * y / S)), zy = y < .4 * S ? 0 : y < .75 * S ? 1 : 2, dyCenter = y / (S - 1) - .5, x = 0; x < S; x++) {
      var gx = Math.min(3, Math.floor(4 * x / S)), dxCenter = x / (S - 1) - .5, p = 4 * (y * S + x), r = data[p], gr = data[p + 1], b = data[p + 2], lum = (.299 * r + .587 * gr + .114 * b) / 255;
      lumArr[y * S + x] = lum;
      var isStudioEdge = r > 242 && gr > 242 && b > 242 || r < 12 && gr < 12 && b < 12, bgDist = Math.abs(r - bg.r) + Math.abs(gr - bg.g) + Math.abs(b - bg.b), isBg = isStudioEdge || bg.uniform && bgDist < 42, centerDist = Math.sqrt(dxCenter * dxCenter + dyCenter * dyCenter), centerBoost = Math.max(.45, 1.25 - 1.1 * centerDist), w = isBg ? .08 : centerBoost, c4 = 4 * gy + gx;
      if (cellCnt[c4]++, isBg || (sil[c4]++, fgMask[y * S + x] = 1), grid[3 * c4] += r / 255 * w, 
      grid[3 * c4 + 1] += gr / 255 * w, grid[3 * c4 + 2] += b / 255 * w, gridW[c4] += w, 
      zones[4 * zy] += r / 255 * w, zones[4 * zy + 1] += gr / 255 * w, zones[4 * zy + 2] += b / 255 * w, 
      zones[4 * zy + 3] += lum * w, zoneW[zy] += w, !isBg) {
        var chroma = Math.max(r, gr, b) - Math.min(r, gr, b), hsv = rgbToHsv(r, gr, b), hue = hsv[0], sat = hsv[1], val = hsv[2], rg = (r - gr) / 255, yb = (.5 * (r + gr) - b) / 255;
        if (sumRg += rg * w, sumYb += yb * w, sumLum += lum * w, fgTotalW += w, fgSamples.push(rg, yb, w), 
        histTotal += w, chroma < 16 && sat < .13) hist[20 + Math.min(7, Math.floor(8 * val))] += w; else {
          chromaW += w;
          var fBin = hue / 360 * 20, b0 = Math.floor(fBin) % 20, bPrev = (b0 + 19) % 20, bNext = (b0 + 1) % 20;
          hist[b0] += .7 * w, hist[bPrev] += .15 * w, hist[bNext] += .15 * w;
        }
      }
    }
    if (histTotal < 1) for (var fy = 0; fy < S; fy++) for (var fx = 0; fx < S; fx++) {
      var fp = 4 * (fy * S + fx), fhsv = rgbToHsv(data[fp], data[fp + 1], data[fp + 2]);
      histTotal += 1, fhsv[1] < .13 ? hist[20 + Math.min(7, Math.floor(8 * fhsv[2]))] += 1 : hist[Math.floor(fhsv[0] / 360 * 20) % 20] += 1;
    }
    for (var ey = 1; ey < S - 1; ey++) for (var egy = Math.min(3, Math.floor(4 * ey / S)), ex = 1; ex < S - 1; ex++) {
      var egx = Math.min(3, Math.floor(4 * ex / S)), idx = ey * S + ex, gxv = lumArr[idx + 1] - lumArr[idx - 1], gyv = lumArr[idx + S] - lumArr[idx - S], mag = Math.sqrt(gxv * gxv + gyv * gyv);
      if (mag > .03) {
        var ang = Math.atan2(gyv, gxv);
        ang < 0 && (ang += Math.PI);
        var obin = Math.min(3, Math.floor(ang / Math.PI * 4)), fgBoost = fgMask[idx] ? 1 : .2;
        hog[4 * (4 * egy + egx) + obin] += mag * fgBoost;
      }
    }
    for (var k = 0; k < 16; k++) {
      var gw = gridW[k] || 1;
      grid[3 * k] = +(grid[3 * k] / gw).toFixed(4), grid[3 * k + 1] = +(grid[3 * k + 1] / gw).toFixed(4), 
      grid[3 * k + 2] = +(grid[3 * k + 2] / gw).toFixed(4), sil[k] = +(sil[k] / (cellCnt[k] || 1)).toFixed(4);
    }
    for (var zi = 0; zi < 3; zi++) {
      var zw = zoneW[zi] || 1;
      zones[4 * zi] = +(zones[4 * zi] / zw).toFixed(4), zones[4 * zi + 1] = +(zones[4 * zi + 1] / zw).toFixed(4), 
      zones[4 * zi + 2] = +(zones[4 * zi + 2] / zw).toFixed(4), zones[4 * zi + 3] = +(zones[4 * zi + 3] / zw).toFixed(4);
    }
    for (var hi = 0; hi < 28; hi++) hist[hi] = +(hist[hi] / (histTotal || 1)).toFixed(4);
    for (var hogNorm = 0, hg = 0; hg < 64; hg++) hogNorm += hog[hg] * hog[hg];
    hogNorm = Math.sqrt(hogNorm) || 1;
    for (var hg2 = 0; hg2 < 64; hg2++) hog[hg2] = +(hog[hg2] / hogNorm).toFixed(4);
    for (var meanRg = fgTotalW ? sumRg / fgTotalW : 0, meanYb = fgTotalW ? sumYb / fgTotalW : 0, meanLum = fgTotalW ? sumLum / fgTotalW : .5, varRg = 0, varYb = 0, si = 0; si < fgSamples.length; si += 3) {
      var drg = fgSamples[si] - meanRg, dyb = fgSamples[si + 1] - meanYb, sw = fgSamples[si + 2];
      varRg += drg * drg * sw, varYb += dyb * dyb * sw;
    }
    var stdRg = fgTotalW ? Math.sqrt(varRg / fgTotalW) : 0, stdYb = fgTotalW ? Math.sqrt(varYb / fgTotalW) : 0, chromaRatio = fgTotalW ? chromaW / fgTotalW : 0;
    return {
      v: 5,
      grid: grid,
      zones: zones,
      hist: hist,
      sil: sil,
      hog: hog,
      opp: [ +meanRg.toFixed(4), +meanYb.toFixed(4), +meanLum.toFixed(4), +stdRg.toFixed(4), +stdYb.toFixed(4), +chromaRatio.toFixed(4) ],
      domColor: detectDominantColor(hist, meanRg, meanYb, meanLum, chromaRatio)
    };
  }
  function detectDominantColor(hist, meanRg, meanYb, meanLum, chromaRatio) {
    if ("number" == typeof meanRg && chromaRatio > .25 && meanRg > .03 && meanYb > .04) {
      if (meanLum < .48) return "brown";
      if (meanLum > .62 && meanYb > .05) return "beige";
    }
    for (var bestIdx = 24, bestVal = 0, i = 0; i < 28; i++) hist[i] > bestVal && (bestVal = hist[i], 
    bestIdx = i);
    if (bestIdx >= 20) {
      var n = bestIdx - 20;
      return n <= 1 ? "black" : n >= 6 ? "white" : "gray";
    }
    var deg = 18 * (bestIdx + .5);
    return deg < 18 || deg >= 342 ? "red" : deg < 44 ? "brown" : deg < 66 ? "yellow" : deg < 165 ? "green" : deg < 252 ? "blue" : deg < 305 ? "purple" : "pink";
  }
  function extractFromImage(imgOrCanvas, cropRect) {
    var S = 64, c = document.createElement("canvas");
    c.width = S, c.height = S;
    var ctx = c.getContext("2d", {
      willReadFrequently: !0
    }), W = imgOrCanvas.naturalWidth || imgOrCanvas.width || 64, H = imgOrCanvas.naturalHeight || imgOrCanvas.height || 64, rx = cropRect && "number" == typeof cropRect.x ? cropRect.x : .03, ry = cropRect && "number" == typeof cropRect.y ? cropRect.y : .03, rw = cropRect && "number" == typeof cropRect.w ? cropRect.w : .94, rh = cropRect && "number" == typeof cropRect.h ? cropRect.h : .94, sx = Math.max(0, Math.round(W * rx)), sy = Math.max(0, Math.round(H * ry)), sw = Math.max(8, Math.min(W - sx, Math.round(W * rw))), sh = Math.max(8, Math.min(H - sy, Math.round(H * rh)));
    return ctx.drawImage(imgOrCanvas, sx, sy, sw, sh, 0, 0, S, S), extractSigFromRgba(ctx.getImageData(0, 0, S, S).data, S);
  }
  function distance(a, b) {
    if (!(a && b && a.hist && b.hist)) return .95;
    for (var hDist = 0, i = 0; i < 28; i++) hDist += Math.abs(a.hist[i] - b.hist[i]);
    hDist = Math.min(1, .5 * hDist);
    var zDist = 0;
    if (a.zones && b.zones) {
      for (var z = 0; z < 12; z++) {
        var dz = a.zones[z] - b.zones[z];
        zDist += dz * dz;
      }
      zDist = Math.min(1, 1.45 * Math.sqrt(zDist / 12));
    } else zDist = hDist;
    for (var gDist = 0, g = 0; g < 48; g++) {
      var dg = a.grid[g] - b.grid[g];
      gDist += dg * dg;
    }
    gDist = Math.min(1, 1.45 * Math.sqrt(gDist / 48));
    var dot = 0;
    if (a.hog && b.hog) for (var k = 0; k < 64; k++) dot += a.hog[k] * b.hog[k];
    var hogDist = Math.max(0, Math.min(1, 1 - dot)), sDist = 0;
    if (a.sil && b.sil) {
      for (var s = 0; s < 16; s++) {
        var ds = a.sil[s] - b.sil[s];
        sDist += ds * ds;
      }
      sDist = Math.min(1, 1.35 * Math.sqrt(sDist / 16));
    }
    var oppDist = 0;
    if (a.opp && b.opp) {
      var dRg = 3 * (a.opp[0] - b.opp[0]), dYb = 3 * (a.opp[1] - b.opp[1]), dLum = 1.2 * (a.opp[2] - b.opp[2]), dChr = 1.1 * (a.opp[5] - b.opp[5]);
      oppDist = Math.min(1, Math.sqrt((dRg * dRg + dYb * dYb + dLum * dLum + dChr * dChr) / 4));
    } else oppDist = hDist;
    var total = .28 * hDist + .2 * zDist + .16 * gDist + .14 * hogDist + .08 * sDist + .14 * oppDist;
    return a.domColor && b.domColor && (a.domColor === b.domColor ? total = Math.max(0, total - .03) : ("black" === a.domColor || "white" === a.domColor || "gray" === a.domColor) != ("black" === b.domColor || "white" === b.domColor || "gray" === b.domColor) && (total = Math.min(.99, total + .07))), 
    total;
  }
  function getProductImageUrls(p) {
    var urls = [];
    function add(u) {
      if (u && "string" == typeof u) {
        var clean = u.trim();
        clean && -1 === urls.indexOf(clean) && urls.push(clean);
      }
    }
    if (add(p.image), Array.isArray(p.images)) for (var i = 0; i < p.images.length; i++) add(p.images[i]);
    if (p.colorImages && "object" == typeof p.colorImages) for (var vals = Object.values(p.colorImages), j = 0; j < vals.length; j++) add(vals[j]);
    if (Array.isArray(p.colors)) for (var k = 0; k < p.colors.length; k++) {
      var c = p.colors[k];
      c && "object" == typeof c && c.image && add(c.image);
    }
    return urls;
  }
  function getSigForUrl(pid, url) {
    var key = String(pid || "") + "|" + String(url || "");
    return memCache[key] ? Promise.resolve(memCache[key]) : (inflight[key] || (inflight[key] = function(key) {
      return openDb().then((function(db) {
        return db ? new Promise((function(resolve) {
          try {
            var req = db.transaction(IDB_STORE, "readonly").objectStore(IDB_STORE).get(key);
            req.onsuccess = function() {
              resolve(req.result ? req.result.sig : null);
            }, req.onerror = function() {
              resolve(null);
            };
          } catch (_) {
            resolve(null);
          }
        })) : null;
      }));
    }(key).then((function(cached) {
      return cached && 5 === cached.v && Array.isArray(cached.opp) ? (memCache[key] = cached, 
      delete inflight[key], cached) : function(url, timeoutMs) {
        return new Promise((function(resolve) {
          var u1 = toFastCorsUrl(url);
          if (!u1) return resolve(null);
          var settled = !1, timer = setTimeout((function() {
            settled || (settled = !0, resolve(null));
          }), timeoutMs || 2300);
          function done(img) {
            settled || (settled = !0, clearTimeout(timer), resolve(img));
          }
          var im = new Image;
          im.crossOrigin = "anonymous", im.decoding = "async", im.onload = function() {
            im.naturalWidth > 4 && im.naturalHeight > 4 ? done(im) : done(null);
          }, im.onerror = function() {
            var u2 = function(url) {
              var u = String(url || "").trim();
              if (!u || /^(data:|blob:)/i.test(u)) return "";
              var clean = u.replace(/^https?:\/\//i, "");
              return "https://wsrv.nl/?url=" + encodeURIComponent(clean) + "&w=128&h=128&fit=contain&output=webp";
            }(url);
            if (!u2 || u2 === u1) return done(null);
            var im2 = new Image;
            im2.crossOrigin = "anonymous", im2.decoding = "async", im2.onload = function() {
              im2.naturalWidth > 4 && im2.naturalHeight > 4 ? done(im2) : done(null);
            }, im2.onerror = function() {
              done(null);
            }, im2.src = u2;
          }, im.src = u1;
        }));
      }(url, 2300).then((function(img) {
        if (!img) return delete inflight[key], null;
        try {
          var sig = extractFromImage(img, {
            x: .03,
            y: .03,
            w: .94,
            h: .94
          });
          return memCache[key] = sig, function(key, sig) {
            openDb().then((function(db) {
              if (db && sig) try {
                db.transaction(IDB_STORE, "readwrite").objectStore(IDB_STORE).put({
                  k: key,
                  sig: sig,
                  ts: Date.now()
                });
              } catch (_) {}
            }));
          }(key, sig), delete inflight[key], sig;
        } catch (_) {
          return delete inflight[key], null;
        }
      }));
    }))), inflight[key]);
  }
  function getCachedSigSync(pid, url) {
    var key = String(pid || "") + "|" + String(url || "");
    return memCache[key] || null;
  }
  function scoreProductWithPairs(querySig, prod, pairs, origIdx) {
    for (var bestD = .95, bestUrl = prod.image || "", hasSig = !1, i = 0; i < pairs.length; i++) {
      var pr = pairs[i];
      if (pr && pr.sig) {
        hasSig = !0;
        var d = distance(querySig, pr.sig);
        d < bestD && (bestD = d, bestUrl = pr.url);
      }
    }
    if (hasSig && querySig && querySig.domColor) {
      var text = ((prod.name || "") + " " + (Array.isArray(prod.colors) ? prod.colors.join(" ") : prod.colors || "")).toLowerCase(), rx = {
        black: /أسود|اسود|black/,
        white: /أبيض|ابيض|white|سكري|اوف وايت/,
        brown: /بني|كاكاو|قهوة|جملي|brown|camel/,
        beige: /بيج|سكري|كريمي|beige|cream/,
        blue: /أزرق|ازرق|كحلي|سماوي|جينز|blue|navy/,
        red: /أحمر|احمر|خمري|عنابي|red|maroon/,
        pink: /وردي|زهري|بينك|pink/,
        green: /أخضر|اخضر|زيتي|زمردي|green|olive/,
        gray: /رمادي|رصاصي|سكني|gray|grey/,
        yellow: /أصفر|اصفر|ذهبي|خردلي|yellow|gold/,
        purple: /بنفسجي|موف|purple/
      }[querySig.domColor];
      rx && rx.test(text) && (bestD = Math.max(0, bestD - .02));
    }
    return {
      prod: prod,
      dist: bestD,
      simPct: Math.max(1, Math.min(99, Math.round(100 * (1 - bestD)))),
      hasSig: hasSig,
      matchedUrl: bestUrl,
      origIdx: origIdx
    };
  }
  function rankCachedSync(querySig, products) {
    for (var list = Array.isArray(products) ? products : [], out = [], i = 0; i < list.length; i++) {
      var p = list[i];
      if (p) {
        var pairs = getProductImageUrls(p).map((function(u) {
          return {
            url: u,
            sig: getCachedSigSync(p.id, u)
          };
        }));
        out.push(scoreProductWithPairs(querySig, p, pairs, i));
      }
    }
    return out.sort((function(a, b) {
      return a.hasSig !== b.hasSig ? a.hasSig ? -1 : 1 : a.dist - b.dist;
    })), out;
  }
  function buildRoundRobinQueue(products) {
    for (var perProd = [], maxImgs = 0, i = 0; i < products.length; i++) {
      var p = products[i];
      if (p) {
        var urls = getProductImageUrls(p);
        urls.length > maxImgs && (maxImgs = urls.length), perProd.push({
          p: p,
          urls: urls,
          idx: i
        });
      }
    }
    for (var queue = [], layer = 0; layer < maxImgs; layer++) for (var k = 0; k < perProd.length; k++) {
      var entry = perProd[k];
      if (layer < entry.urls.length) {
        var u = entry.urls[layer];
        getCachedSigSync(entry.p.id, u) || queue.push({
          pid: entry.p.id,
          url: u
        });
      }
    }
    return queue;
  }
  function warmCatalog(products) {
    !warmStarted && Array.isArray(products) && products.length && (warmStarted = !0, 
    preloadAllFromIdb().then((function() {
      var queue = buildRoundRobinQueue(products), pos = 0;
      function step() {
        if (!(pos >= queue.length)) {
          var batch = queue.slice(pos, pos + 4);
          pos += 4, Promise.all(batch.map((function(item) {
            return getSigForUrl(item.pid, item.url);
          }))).then((function() {
            pos < queue.length && ("function" == typeof requestIdleCallback ? requestIdleCallback(step, {
              timeout: 1200
            }) : setTimeout(step, 140));
          }));
        }
      }
      "function" == typeof requestIdleCallback ? requestIdleCallback(step, {
        timeout: 1500
      }) : setTimeout(step, 700);
    })));
  }
  if ("undefined" != typeof document) var warmTries = 0, warmTimer = setInterval((function() {
    warmTries++;
    var prods = global.state && Array.isArray(global.state.products) ? global.state.products : null;
    prods && prods.length ? (clearInterval(warmTimer), warmCatalog(prods)) : warmTries > 25 && clearInterval(warmTimer);
  }), 800);
  global.TDVM = {
    extractFromImage: extractFromImage,
    extractSigFromRgba: extractSigFromRgba,
    distance: distance,
    rankProducts: function(querySig, products, options) {
      var list = Array.isArray(products) ? products : [], conc = options && options.concurrency || 10, maxWaitMs = options && options.maxWaitMs || 3600, onProgress = options && "function" == typeof options.onProgress ? options.onProgress : null;
      return preloadAllFromIdb().then((function() {
        var queue = buildRoundRobinQueue(list);
        return queue.length ? new Promise((function(resolve) {
          var resolved = !1, qIdx = 0, active = 0, doneCount = 0, totalQueue = queue.length;
          function finishNow(isFinal) {
            var ranked = rankCachedSync(querySig, list);
            resolved ? onProgress && onProgress(ranked, {
              done: doneCount,
              total: totalQueue,
              final: !!isFinal
            }) : (resolved = !0, resolve(ranked));
          }
          var hardTimer = setTimeout((function() {
            finishNow(!1);
          }), maxWaitMs), progTimer = onProgress ? setInterval((function() {
            resolved || onProgress(rankCachedSync(querySig, list), {
              done: doneCount,
              total: totalQueue,
              final: !1
            });
          }), 1100) : null;
          !function next() {
            if (qIdx >= totalQueue && 0 === active) return clearTimeout(hardTimer), progTimer && clearInterval(progTimer), 
            void finishNow(!0);
            for (;active < conc && qIdx < totalQueue; ) item = queue[qIdx++], active++, getSigForUrl(item.pid, item.url).then((function() {
              doneCount++, active--, next();
            }));
            var item;
          }();
        })) : rankCachedSync(querySig, list);
      }));
    },
    rankCachedSync: rankCachedSync,
    warmCatalog: warmCatalog,
    getProductImageUrls: getProductImageUrls,
    toFastCorsUrl: toFastCorsUrl,
    detectDominantColor: detectDominantColor
  };
}("undefined" != typeof window ? window : globalThis), function(global) {
  "use strict";
  var d = document, VS_HIST_KEY = "td_vs_history_v1", vsState = {
    dataUrl: "",
    imgEl: null,
    crop: {
      x: .05,
      y: .05,
      w: .9,
      h: .9
    },
    ranked: [],
    sort: "best",
    filter: "all",
    searchToken: 0
  };
  function esc(s) {
    return String(null == s ? "" : s).replace(/[&<>"']/g, (function(c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    }));
  }
  function ensureSheet() {
    var sheet = d.getElementById("tdAliVsSheet");
    if (sheet) return sheet;
    if ((sheet = d.createElement("div")).id = "tdAliVsSheet", sheet.setAttribute("dir", "rtl"), 
    sheet.style.cssText = "position:fixed;inset:0;z-index:10060;background:#0f172a;display:none;flex-direction:column;overflow:hidden;", 
    sheet.innerHTML = '<div id="tdAliTopStage" style="position:relative;flex-shrink:0;background:#0b1120;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 12px;display:flex;flex-direction:column;align-items:center;gap:10px;"><div style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;"><button type="button" id="tdAliCloseBtn" aria-label="إغلاق" style="width:36px;height:36px;border-radius:99px;background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.2);color:#fff;font-size:17px;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;">✕</button><div style="color:#fff;font-size:13px;font-weight:900;letter-spacing:.2px;">البحث بالصورة — اسحب الإطار لتحديد القطعة</div><label for="tdVisualFileInp" aria-label="صورة أخرى" title="اختر صورة أخرى" style="width:36px;height:36px;border-radius:99px;background:rgba(20,184,166,0.22);border:1px solid rgba(94,234,212,0.45);color:#5eead4;cursor:pointer;display:flex;align-items:center;justify-content:center;"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" style="pointer-events:none;"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></label></div><div id="tdAliImgFrame" style="position:relative;width:min(240px,62vw);height:min(230px,30vh);border-radius:16px;overflow:hidden;background:#1e293b;box-shadow:0 8px 28px rgba(0,0,0,0.45);touch-action:none;user-select:none;"><img id="tdAliPreviewImg" alt="" style="width:100%;height:100%;object-fit:contain;display:block;pointer-events:none;" /><div id="tdAliCropBox" style="position:absolute;left:5%;top:5%;width:90%;height:90%;border:2px solid #fff;border-radius:10px;box-shadow:0 0 0 999px rgba(0,0,0,0.42);cursor:move;touch-action:none;"><span data-handle="nw" style="position:absolute;top:-5px;left:-5px;width:14px;height:14px;border-top:3px solid #2dd4bf;border-left:3px solid #2dd4bf;border-radius:3px 0 0 0;"></span><span data-handle="ne" style="position:absolute;top:-5px;right:-5px;width:14px;height:14px;border-top:3px solid #2dd4bf;border-right:3px solid #2dd4bf;border-radius:0 3px 0 0;"></span><span data-handle="sw" style="position:absolute;bottom:-5px;left:-5px;width:14px;height:14px;border-bottom:3px solid #2dd4bf;border-left:3px solid #2dd4bf;border-radius:0 0 0 3px;"></span><span data-handle="se" style="position:absolute;bottom:-5px;right:-5px;width:14px;height:14px;border-bottom:3px solid #2dd4bf;border-right:3px solid #2dd4bf;border-radius:0 0 3px 0;"></span></div></div></div><div style="flex:1;background:#f8fafc;border-radius:22px 22px 0 0;display:flex;flex-direction:column;overflow:hidden;"><div style="padding:10px 14px 6px;background:#fff;border-bottom:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;"><div id="tdAliFilterPills" style="display:flex;align-items:center;gap:6px;"><button type="button" data-vsf="all" class="td-vs-pill on">الكل</button><button type="button" data-vsf="color" class="td-vs-pill">نفس اللون</button><button type="button" data-vsf="shape" class="td-vs-pill">نفس القصة</button></div><div id="tdAliSortPills" style="display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:800;"><button type="button" data-vss="best" class="td-vs-sort on">أفضل النتائج</button><button type="button" data-vss="price_asc" class="td-vs-sort">الأقل سعراً</button><button type="button" data-vss="price_desc" class="td-vs-sort">الأعلى سعراً</button></div></div><div id="tdAliStatusBar" style="padding:6px 14px;background:#f1f5f9;font-size:11.5px;font-weight:800;color:#0f766e;display:flex;align-items:center;justify-content:space-between;"><span id="tdAliStatusText">جارٍ مطابقة الصورة...</span><span id="tdAliCountText" style="color:#64748b;"></span></div><div id="tdAliResultsBody" style="flex:1;overflow-y:auto;padding:10px 12px 84px;-webkit-overflow-scrolling:touch;"></div></div><button type="button" id="tdAliAskAdminBtn" style="position:fixed;bottom:calc(16px + env(safe-area-inset-bottom,0px));left:14px;z-index:10065;padding:10px 16px;border-radius:99px;background:#0f172a;color:#fff;border:1px solid rgba(255,255,255,0.2);font-size:12px;font-weight:900;box-shadow:0 8px 22px rgba(0,0,0,0.28);cursor:pointer;display:flex;align-items:center;gap:6px;">💬 طلب توفير الموديل</button>', 
    !d.getElementById("tdAliVsStyle")) {
      var st = d.createElement("style");
      st.id = "tdAliVsStyle", st.textContent = ".td-vs-pill{padding:5px 11px;border-radius:99px;border:1px solid #cbd5e1;background:#fff;color:#334155;font-size:11.5px;font-weight:800;cursor:pointer;}.td-vs-pill.on{background:#0f766e;color:#fff;border-color:#0f766e;}.td-vs-sort{padding:4px 8px;border:none;background:transparent;color:#64748b;font-size:11.5px;font-weight:800;cursor:pointer;}.td-vs-sort.on{color:#0f766e;text-decoration:underline;text-underline-offset:4px;}", 
      d.head.appendChild(st);
    }
    return d.body.appendChild(sheet), function(sheet) {
      d.getElementById("tdAliCloseBtn").onclick = closeSheet, d.getElementById("tdAliFilterPills").addEventListener("click", (function(e) {
        var b = e.target.closest("[data-vsf]");
        b && (vsState.filter = b.getAttribute("data-vsf") || "all", sheet.querySelectorAll("[data-vsf]").forEach((function(x) {
          x.classList.toggle("on", x === b);
        })), renderResults());
      })), d.getElementById("tdAliSortPills").addEventListener("click", (function(e) {
        var b = e.target.closest("[data-vss]");
        b && (vsState.sort = b.getAttribute("data-vss") || "best", sheet.querySelectorAll("[data-vss]").forEach((function(x) {
          x.classList.toggle("on", x === b);
        })), renderResults());
      })), d.getElementById("tdAliResultsBody").addEventListener("click", (function(e) {
        var card = e.target.closest("[data-vs-pid]");
        if (card) {
          var pid = card.getAttribute("data-vs-pid"), mUrl = card.getAttribute("data-vs-url") || "";
          if (closeSheet(), "function" == typeof global.openProductModal && (global.openProductModal(pid), 
          mUrl && "function" == typeof global._modalSetImg && global.state && Array.isArray(global.state.products))) {
            var prod = global.state.products.find((function(x) {
              return String(x.id) === String(pid);
            }));
            if (prod && Array.isArray(prod.images)) {
              var idx = prod.images.indexOf(mUrl);
              idx > 0 && setTimeout((function() {
                global._modalSetImg(idx);
              }), 60);
            }
          }
        }
      })), d.getElementById("tdAliAskAdminBtn").onclick = function() {
        if (vsState.dataUrl) {
          var msg = {
            id: "m_" + Date.now(),
            sender: "customer",
            text: "📷 طلب توفير / استفسار عن هذا الموديل بالصورة",
            image: vsState.dataUrl,
            time: (new Date).toLocaleTimeString("ar-SY", {
              hour: "2-digit",
              minute: "2-digit"
            })
          };
          global.state && Array.isArray(global.state.messages) && (global.state.messages.push(msg), 
          "function" == typeof global.pushMessageToCloud && global.pushMessageToCloud(msg), 
          "function" == typeof global.saveState && global.saveState(), "function" == typeof global.updateBadges && global.updateBadges(), 
          "function" == typeof global.renderMessages && global.renderMessages()), closeSheet(), 
          "function" == typeof global.switchTab && global.switchTab("messages"), "function" == typeof global.showToast && global.showToast("✓ تم إرسال الصورة للإدارة في الدردشة");
        }
      }, function() {
        var frame = d.getElementById("tdAliImgFrame"), box = d.getElementById("tdAliCropBox");
        if (frame && box) {
          var mode = "", startX = 0, startY = 0, startCrop = null;
          box.addEventListener("touchstart", (function(e) {
            e.touches && e.touches[0] && (e.stopPropagation(), onStart(e.touches[0].clientX, e.touches[0].clientY, e.target));
          }), {
            passive: !0
          }), box.addEventListener("touchmove", (function(e) {
            mode && e.touches && e.touches[0] && (e.cancelable && e.preventDefault(), onMove(e.touches[0].clientX, e.touches[0].clientY));
          }), {
            passive: !1
          }), box.addEventListener("touchend", onEnd, {
            passive: !0
          }), box.addEventListener("mousedown", (function(e) {
            e.preventDefault(), onStart(e.clientX, e.clientY, e.target);
          })), d.addEventListener("mousemove", (function(e) {
            mode && onMove(e.clientX, e.clientY);
          })), d.addEventListener("mouseup", onEnd);
        }
        function onStart(cx, cy, target) {
          var h = target && target.getAttribute ? target.getAttribute("data-handle") : "";
          mode = h || "move", startX = cx, startY = cy, startCrop = {
            x: vsState.crop.x,
            y: vsState.crop.y,
            w: vsState.crop.w,
            h: vsState.crop.h
          };
        }
        function onMove(cx, cy) {
          if (mode && startCrop) {
            var rect = frame.getBoundingClientRect(), dx = (cx - startX) / (rect.width || 240), dy = (cy - startY) / (rect.height || 230), c = {
              x: startCrop.x,
              y: startCrop.y,
              w: startCrop.w,
              h: startCrop.h
            };
            if ("move" === mode) c.x = Math.max(0, Math.min(1 - c.w, startCrop.x + dx)), c.y = Math.max(0, Math.min(1 - c.h, startCrop.y + dy)); else {
              if (-1 !== mode.indexOf("e") && (c.w = Math.max(.22, Math.min(1 - c.x, startCrop.w + dx))), 
              -1 !== mode.indexOf("s") && (c.h = Math.max(.22, Math.min(1 - c.y, startCrop.h + dy))), 
              -1 !== mode.indexOf("w")) {
                var nx = Math.max(0, Math.min(startCrop.x + startCrop.w - .22, startCrop.x + dx));
                c.w = startCrop.w + (startCrop.x - nx), c.x = nx;
              }
              if (-1 !== mode.indexOf("n")) {
                var ny = Math.max(0, Math.min(startCrop.y + startCrop.h - .22, startCrop.y + dy));
                c.h = startCrop.h + (startCrop.y - ny), c.y = ny;
              }
            }
            vsState.crop = c, box.style.left = (100 * vsState.crop.x).toFixed(2) + "%", box.style.top = (100 * vsState.crop.y).toFixed(2) + "%", 
            box.style.width = (100 * vsState.crop.w).toFixed(2) + "%", box.style.height = (100 * vsState.crop.h).toFixed(2) + "%";
          }
        }
        function onEnd() {
          mode && (mode = "", runMatch(!0));
        }
      }();
    }(sheet), sheet;
  }
  function closeSheet() {
    vsState.searchToken++;
    var sheet = d.getElementById("tdAliVsSheet");
    sheet && (sheet.style.display = "none"), d.body.style.overflow = "";
  }
  function renderResults() {
    var body = d.getElementById("tdAliResultsBody"), countEl = d.getElementById("tdAliCountText");
    if (body) {
      var list = vsState.ranked.slice();
      "color" === vsState.filter ? (list = list.filter((function(x) {
        return x.hasSig && x.dist < .38;
      }))).length || (list = vsState.ranked.slice(0, 8)) : "shape" === vsState.filter && ((list = list.filter((function(x) {
        return x.hasSig && x.dist < .42;
      }))).length || (list = vsState.ranked.slice(0, 8))), "price_asc" === vsState.sort ? list.sort((function(a, b) {
        return Number(a.prod.priceUsd || 0) * (1 - Number(a.prod.discount || 0) / 100) - Number(b.prod.priceUsd || 0) * (1 - Number(b.prod.discount || 0) / 100);
      })) : "price_desc" === vsState.sort && list.sort((function(a, b) {
        var pa = Number(a.prod.priceUsd || 0) * (1 - Number(a.prod.discount || 0) / 100);
        return Number(b.prod.priceUsd || 0) * (1 - Number(b.prod.discount || 0) / 100) - pa;
      }));
      var picks = list.slice(0, 18);
      if (countEl && (countEl.textContent = picks.length + " نتيجة"), picks.length) {
        var bestDist = vsState.ranked[0] ? vsState.ranked[0].dist : 1, notice = "best" === vsState.sort && bestDist > .38 ? '<div style="margin-bottom:10px;padding:9px 12px;border-radius:12px;background:#fffbeb;border:1px solid #fde68a;color:#92400e;font-size:11.5px;font-weight:800;">💡 لم نجد نفس القطعة بالضبط — إليك أقرب الموديلات في المتجر، أو اطلب توفيرها عبر الدردشة.</div>' : "";
        body.innerHTML = notice + '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">' + picks.map((function(item, i) {
          var p = item.prod, img = global.__safeUrl ? global.__safeUrl(item.matchedUrl || p.image || Array.isArray(p.images) && p.images[0] || "") : item.matchedUrl || p.image || "", badge = "best" === vsState.sort && item.hasSig && (0 === i || item.dist <= bestDist + .025) && item.dist < .26 ? '<span style="position:absolute;top:7px;right:7px;background:#0f766e;color:#fff;font-size:10px;font-weight:900;padding:2px 8px;border-radius:99px;z-index:2;">الأقرب لصورتك</span>' : "";
          return '<button type="button" data-vs-pid="' + esc(p.id) + '" data-vs-url="' + esc(img) + '" style="background:#fff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;text-align:right;cursor:pointer;display:flex;flex-direction:column;padding:0;box-shadow:0 2px 8px rgba(0,0,0,0.04);"><div style="position:relative;width:100%;height:170px;background:#f1f5f9;">' + badge + '<img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" /></div><div style="padding:8px 9px;width:100%;"><div style="font-size:12px;font-weight:800;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(p.name) + '</div><div class="td-price-main" style="font-size:12.5px;margin-top:3px;">' + esc(function(p) {
            var disc = Number(p.discount || 0), usd = Number(p.priceUsd || 0) * (1 - disc / 100);
            try {
              if ("function" == typeof global.getDisplayPrice) return global.getDisplayPrice(usd, p).primary;
              if ("function" == typeof global.formatPrice) return global.formatPrice(usd, p);
            } catch (_) {}
            return "$" + usd.toFixed(0);
          }(p)) + "</div></div></button>";
        })).join("") + "</div>";
      } else body.innerHTML = '<div style="text-align:center;padding:36px 16px;font-size:12.5px;font-weight:800;color:#64748b;">لا توجد منتجات مطابقة حالياً — اضغط «طلب توفير الموديل» لإرسال الصورة للإدارة.</div>';
    }
  }
  function runMatch(isRefine) {
    if (vsState.imgEl && global.TDVM) {
      var token = ++vsState.searchToken, statusEl = d.getElementById("tdAliStatusText"), prods = global.state && Array.isArray(global.state.products) ? global.state.products.filter(Boolean) : [], t0 = Date.now(), querySig = global.TDVM.extractFromImage(vsState.imgEl, vsState.crop), cachedRanked = global.TDVM.rankCachedSync(querySig, prods), cachedHits = cachedRanked.filter((function(x) {
        return x.hasSig;
      })).length;
      if (isRefine && cachedHits >= Math.min(8, prods.length)) return vsState.ranked = cachedRanked, 
      statusEl && (statusEl.textContent = "✓ تم تحديث النتائج حسب التحديد"), void renderResults();
      cachedHits > 0 && isRefine && (vsState.ranked = cachedRanked, renderResults()), 
      statusEl && (statusEl.textContent = isRefine ? "جارٍ مطابقة الجزء المحدّد..." : "جارٍ فحص اللون والشكل..."), 
      global.TDVM.rankProducts(querySig, prods, {
        concurrency: 10,
        maxWaitMs: 3600,
        onProgress: function(partialRanked, info) {
          if (token === vsState.searchToken && partialRanked && partialRanked.length && (vsState.ranked = partialRanked, 
          renderResults(), info && info.final && statusEl)) {
            var secF = ((Date.now() - t0) / 1e3).toFixed(1);
            statusEl.textContent = "✓ اكتمل فحص كل الألوان (" + secF + " ث)";
          }
        }
      }).then((function(ranked) {
        if (token === vsState.searchToken) {
          vsState.ranked = ranked;
          var sec = ((Date.now() - t0) / 1e3).toFixed(1);
          statusEl && (statusEl.textContent = "✓ النتائج جاهزة خلال " + sec + " ث"), renderResults();
        }
      }));
    }
  }
  function handleSelectedFile(file) {
    if (file) {
      "function" == typeof global.tdCloseFullSearch && global.tdCloseFullSearch(), ensureSheet().style.display = "flex", 
      d.body.style.overflow = "hidden";
      var body = d.getElementById("tdAliResultsBody"), statusEl = d.getElementById("tdAliStatusText");
      statusEl && (statusEl.textContent = "جارٍ تجهيز الصورة..."), body && (body.innerHTML = '<div style="text-align:center;padding:42px 16px;font-size:13px;font-weight:800;color:#0f766e;">⏳ جارٍ تحليل الألوان والقصّة...</div>');
      var reader = new FileReader;
      reader.onload = function(ev) {
        var dataUrl, cb, im, raw = String(ev && ev.target && ev.target.result || "");
        raw && (dataUrl = raw, 640, cb = function(compUrl, loadedImg) {
          vsState.dataUrl = compUrl || raw, vsState.imgEl = loadedImg, vsState.crop = {
            x: .05,
            y: .05,
            w: .9,
            h: .9
          }, vsState.sort = "best", vsState.filter = "all";
          var prevImg = d.getElementById("tdAliPreviewImg");
          prevImg && (prevImg.src = vsState.dataUrl);
          var box = d.getElementById("tdAliCropBox");
          box && (box.style.left = "5%", box.style.top = "5%", box.style.width = "90%", box.style.height = "90%"), 
          function(thumb) {
            if (thumb) {
              var arr = function() {
                try {
                  var a = JSON.parse(localStorage.getItem(VS_HIST_KEY) || "[]");
                  return Array.isArray(a) ? a : [];
                } catch (_) {
                  return [];
                }
              }().filter((function(x) {
                return x !== thumb;
              }));
              arr.unshift(thumb);
              try {
                localStorage.setItem(VS_HIST_KEY, JSON.stringify(arr.slice(0, 6)));
              } catch (_) {}
            }
          }(vsState.dataUrl), runMatch(!1);
        }, (im = new Image).onload = function() {
          var w = im.naturalWidth || im.width || 400, h = im.naturalHeight || im.height || 400;
          (w > 640 || h > 640) && (w >= h ? (h = Math.round(640 * h / w), w = 640) : (w = Math.round(640 * w / h), 
          h = 640));
          var c = d.createElement("canvas");
          c.width = w, c.height = h, c.getContext("2d").drawImage(im, 0, 0, w, h);
          var outUrl = c.toDataURL("image/jpeg", .82), readyImg = new Image;
          readyImg.onload = function() {
            cb(outUrl, readyImg);
          }, readyImg.onerror = function() {
            cb(outUrl, im);
          }, readyImg.src = outUrl;
        }, im.onerror = function() {
          cb(dataUrl, null);
        }, im.src = dataUrl);
      }, reader.readAsDataURL(file);
    }
  }
  function bindFileInput() {
    var inp = d.getElementById("tdVisualFileInp");
    inp && !inp.dataset.tdVsBound && (inp.dataset.tdVsBound = "1", inp.addEventListener("change", (function() {
      var file = inp.files && inp.files[0];
      try {
        inp.value = "";
      } catch (_) {}
      file && handleSelectedFile(file);
    })));
  }
  global.tdOpenVisualSearch = function() {
    bindFileInput();
    var inp = d.getElementById("tdVisualFileInp");
    if (inp) try {
      inp.click();
    } catch (_) {}
  }, global.tdCloseVisualSearch = closeSheet, global.tdCloseVsPage = closeSheet, "loading" === d.readyState ? d.addEventListener("DOMContentLoaded", bindFileInput, {
    once: !0
  }) : bindFileInput();
}("undefined" != typeof window ? window : globalThis), function() {
  "use strict";
  var PHRASES = [ "أساعدك؟ ✨", "تخفيضات جديدة 🏷️", "وصل حديثاً 🆕", "عروض اليوم 🔥", "أرخص المنتجات 💎", "اقترح لي إطلالة 👗" ], FIRST_MS = 6e3, SHOW_MS = 4200, GAP_MS = 24e3, MAX_PER_SESSION = 6, SKEY = "td_aipop_n", idx = 0, pop = null, tShow = 0, tHide = 0, visible = !1, stopped = !1;
  function getCount() {
    try {
      return Number(sessionStorage.getItem(SKEY) || 0);
    } catch (_) {
      return 0;
    }
  }
  function ensure() {
    var wrap = document.getElementById("floatingAiWrap");
    return !!wrap && (pop && wrap.contains(pop) || ((pop = document.createElement("button")).id = "tdAiPop", 
    pop.type = "button", pop.setAttribute("role", "status"), pop.setAttribute("aria-live", "polite"), 
    pop.addEventListener("click", (function(e) {
      e.stopPropagation(), stopAll();
      var txt = pop.getAttribute("data-q") || PHRASES[0];
      try {
        if ("function" == typeof window.openAiAssistModal && window.openAiAssistModal(), 
        txt !== PHRASES[0] && "function" == typeof window.askAiAssistant) {
          var q = txt.replace(/[^\u0600-\u06FF\s]/g, "").trim();
          setTimeout((function() {
            window.askAiAssistant(q);
          }), 150);
        }
      } catch (_) {}
    })), wrap.appendChild(pop)), !0);
  }
  function setWrapOn(on) {
    var w = document.getElementById("floatingAiWrap");
    w && w.classList.toggle("td-aipop-on", !!on);
  }
  function show() {
    if (clearTimeout(tHide), !(stopped || getCount() >= MAX_PER_SESSION)) if (document.hidden || document.body.classList.contains("td-overlay-open") || !ensure()) tHide = setTimeout(show, 5e3); else {
      var txt = PHRASES[idx];
      idx = (idx + 1) % PHRASES.length, pop.textContent = txt, pop.setAttribute("data-q", txt), 
      pop.offsetWidth, pop.classList.add("show"), setWrapOn(!0), visible = !0, function() {
        try {
          sessionStorage.setItem(SKEY, String(getCount() + 1));
        } catch (_) {}
      }(), tShow = setTimeout(hide, SHOW_MS);
    }
  }
  function hide() {
    clearTimeout(tShow), pop && pop.classList.remove("show"), setWrapOn(!1), visible = !1, 
    clearTimeout(tHide), !stopped && getCount() < MAX_PER_SESSION && (tHide = setTimeout(show, GAP_MS));
  }
  function stopAll() {
    stopped = !0, clearTimeout(tShow), clearTimeout(tHide), pop && pop.classList.remove("show"), 
    setWrapOn(!1), visible = !1;
  }
  function start() {
    try {
      !function() {
        if (!document.getElementById("tdAiPopCss")) {
          var s = document.createElement("style");
          s.id = "tdAiPopCss", s.textContent = 'html body #floatingAiWrap{position:fixed!important;left:10px!important;bottom:calc(104px + env(safe-area-inset-bottom,0px))!important;width:48px!important;height:48px!important;display:block!important;margin:0!important;padding:0!important;transform:none!important}html body #floatingAiWrap #openAiAssistBtn{position:absolute!important;left:0!important;bottom:0!important;margin:0!important;transform:none!important}html body #floatingAiWrap #aiPromptBubble{display:none!important}#tdAiPop{position:absolute;left:2px;bottom:calc(100% + 11px);margin:0;padding:6px 12px;border:0;border-radius:14px 14px 14px 4px;white-space:nowrap;max-width:min(190px,calc(100vw - 40px));overflow:hidden;text-overflow:ellipsis;font-family:inherit;font-size:11.5px;font-weight:800;line-height:1.4;letter-spacing:0;color:#0f172a;direction:rtl;cursor:pointer;-webkit-tap-highlight-color:transparent;background:linear-gradient(135deg,#ffffff 0%,#f0fdfa 100%);box-shadow:0 6px 18px rgba(15,23,42,.16),0 0 0 1px rgba(15,118,110,.20);opacity:0;transform:translateY(14px) scale(.82);transform-origin:left bottom;pointer-events:none;will-change:opacity,transform;transition:opacity .28s ease,transform .38s cubic-bezier(.2,1.25,.4,1)}#tdAiPop.show{opacity:1;transform:translateY(0) scale(1);pointer-events:auto;animation:tdAiPopBob 3.2s ease-in-out .45s infinite}#tdAiPop::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.75) 50%,transparent 70%);transform:translateX(-120%)}#tdAiPop.show::after{animation:tdAiPopShine 1.1s ease .5s 1 both}@keyframes tdAiPopBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}@keyframes tdAiPopShine{to{transform:translateX(120%)}}html body #floatingAiWrap.td-aipop-on #openAiAssistBtn{animation:tdAiBtnRing 1.8s ease-out 2}@keyframes tdAiBtnRing{0%{box-shadow:0 0 0 0 rgba(15,118,110,.38)}100%{box-shadow:0 0 0 14px rgba(15,118,110,0)}}html[data-theme="dark"] #tdAiPop{color:#f8fafc;background:linear-gradient(135deg,#1e293b 0%,#0f2f33 100%);box-shadow:0 6px 18px rgba(0,0,0,.5),0 0 0 1px rgba(45,212,191,.35)}body.td-overlay-open #tdAiPop{display:none!important}@media (prefers-reduced-motion:reduce){#tdAiPop,#tdAiPop.show{transition:opacity .15s ease;animation:none!important;transform:none!important}#tdAiPop::after{display:none}html body #floatingAiWrap.td-aipop-on #openAiAssistBtn{animation:none!important}}', 
          document.head.appendChild(s);
        }
      }(), ensure();
      var btn = document.getElementById("openAiAssistBtn");
      btn && btn.addEventListener("click", stopAll, !0);
    } catch (_) {}
    tHide = setTimeout(show, FIRST_MS), document.addEventListener("visibilitychange", (function() {
      document.hidden && visible && hide();
    }));
  }
  "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", start, {
    once: !0
  }) : start();
}();