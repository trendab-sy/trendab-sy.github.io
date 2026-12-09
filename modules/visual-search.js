// === TrendAB Visual Search Module v232 (Hybrid Instant + AI, Cancel-Safe, Zero-Hang) ===
(function () {
  "use strict";
  var d = document;
  function esc(s) {
    return "function" == typeof window.__esc ? window.__esc(s) : String(null == s ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var _aliVsState = {
    origImg: null, previewUrl: '', imgSig: '', regions: [], activeReg: 0,
    allMatches: [], summary: '', stylistNote: '', detectedItems: [],
    tags: [], keywords: [], sort: 'best', tier: 'all', refining: false, failed: false
  };
  var _vsQueryCache = {};
  var _activeVsAbort = null;
  var _vsReqSeq = 0;
  var _aliDocDragBound = false;
  var _aliActiveDrag = null;
  var _vsDebounceTimer = null;
  var _lastSearchedBox = [50, 50, 950, 950];
  function _boxDelta(a, b) {
    if (!a || !b) return 999;
    return Math.max(
      Math.abs((a[0] || 0) - (b[0] || 0)),
      Math.abs((a[1] || 0) - (b[1] || 0)),
      Math.abs((a[2] || 0) - (b[2] || 0)),
      Math.abs((a[3] || 0) - (b[3] || 0))
    );
  }

  function _aliCropDataUrl(img, box, maxPx, qual) {
    try {
      var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
      var y1 = Math.max(0, Math.min(0.95, (box[0] || 0) / 1000)), x1 = Math.max(0, Math.min(0.95, (box[1] || 0) / 1000));
      var y2 = Math.max(y1 + 0.05, Math.min(1, (box[2] || 1000) / 1000)), x2 = Math.max(x1 + 0.05, Math.min(1, (box[3] || 1000) / 1000));
      var sx = Math.round(x1 * w), sy = Math.round(y1 * h), sw = Math.max(10, Math.round((x2 - x1) * w)), sh = Math.max(10, Math.round((y2 - y1) * h));
      var dim = maxPx || 320, sc = Math.min(1, dim / Math.max(sw, sh));
      var c = d.createElement('canvas');
      c.width = Math.max(1, Math.round(sw * sc));
      c.height = Math.max(1, Math.round(sh * sc));
      c.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
      var url = c.toDataURL('image/jpeg', qual || 0.72);
      return { url: url, b64: url.split(',')[1] || '', canvas: c };
    } catch (_) { return { url: _aliVsState.previewUrl, b64: '', canvas: null }; }
  }

  function _detectCanvasColorWords(canvas) {
    try {
      if (!canvas) return [];
      var ctx = canvas.getContext('2d');
      var w = canvas.width, h = canvas.height;
      var x0 = Math.floor(w * 0.2), y0 = Math.floor(h * 0.2), cw = Math.max(1, Math.floor(w * 0.6)), ch = Math.max(1, Math.floor(h * 0.6));
      var data = ctx.getImageData(x0, y0, cw, ch).data;
      var counts = { black: 0, white: 0, gray: 0, red: 0, burgundy: 0, pink: 0, brown: 0, beige: 0, blue: 0, navy: 0, green: 0, yellow: 0 };
      for (var i = 0; i < data.length; i += 16) {
        var r = data[i], g = data[i + 1], b = data[i + 2];
        var mx = Math.max(r, g, b), mn = Math.min(r, g, b), df = mx - mn;
        var lum = (r + g + b) / 3;
        if (lum < 48 && df < 28) counts.black++;
        else if (lum > 218 && df < 24) counts.white++;
        else if (df < 22) counts.gray++;
        else if (r > g + 30 && r > b + 30) {
          if (lum < 115) counts.burgundy++;
          else if (b > 130) counts.pink++;
          else counts.red++;
        } else if (r > 160 && g > 135 && b > 100 && r - b < 70) counts.beige++;
        else if (r > g && g > b && lum < 145) counts.brown++;
        else if (b > r + 20 && b >= g) counts[lum < 95 ? 'navy' : 'blue']++;
        else if (g > r + 15 && g > b + 10) counts.green++;
        else if (r > 170 && g > 150 && b < 110) counts.yellow++;
      }
      var mapAr = {
        black: 'اسود', white: 'ابيض', gray: 'رمادي', red: 'احمر', burgundy: 'خمري عنابي',
        pink: 'وردي زهري', brown: 'بني', beige: 'بيج سكري', blue: 'ازرق', navy: 'كحلي', green: 'اخضر زيتي', yellow: 'اصفر خردلي'
      };
      var totalPx = Object.keys(counts).reduce(function (s, k) { return s + counts[k]; }, 0) || 1;
      var best = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; }).filter(function (k) {
        var ratio = counts[k] / totalPx;
        if (k === 'black' || k === 'white') return ratio >= 0.42;
        return ratio >= 0.16;
      }).slice(0, 2);
      return best.map(function (k) { return mapAr[k]; });
    } catch (_) { return []; }
  }

  function _detectVisualHints(canvas) {
    var hints = [];
    try {
      if (!canvas) return hints;
      var ctx = canvas.getContext('2d');
      var w = canvas.width, h = canvas.height;
      var d0 = ctx.getImageData(0, 0, w, h).data;
      var darkPx = 0, brightPx = 0, metalPx = 0, total = 0;
      for (var i = 0; i < d0.length; i += 24) {
        var r = d0[i], g = d0[i + 1], b = d0[i + 2];
        var lum = (r + g + b) / 3, df = Math.max(r, g, b) - Math.min(r, g, b);
        total++;
        if (lum < 55) darkPx++;
        else if (lum > 225 && df < 18) brightPx++;
        else if (df < 18 && lum >= 90 && lum <= 190) metalPx++;
      }
      if (total > 0 && brightPx / total > 0.35 && (darkPx / total > 0.10 || metalPx / total > 0.12)) {
        hints.push('ساعة', 'ذكية', 'الكترونيات', 'سماعة');
      }
    } catch (_) {}
    return hints;
  }

  function _aliLocalFallbackMatches(hintText, colorWords, extraHints) {
    var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    var st = _aliVsState;
    var raw = [hintText || '', st.summary || ''].concat(colorWords || [], extraHints || [], st.detectedItems || [], st.tags || [], st.keywords || []).join(' ');
    var normFn = 'function' == typeof window.tdNormAr ? window.tdNormAr : function (s) { return String(s || '').toLowerCase(); };
    var tokens = normFn(raw).split(/\s+/).filter(function (w) { return w.length >= 2; });
    var inStock = prods.filter(function (p) { return p && !1 !== p.inStock; });
    if (!tokens.length) return inStock.slice(0, 8).map(function (p) { return { p: p, tier: 'close' }; });
    var scored = inStock.map(function (p) {
      var titleHay = normFn([p.name, p.brand, p.category, p.subCategory].join(' '));
      var hay = titleHay + ' ' + normFn([p.desc, p.specs, Array.isArray(p.colors) ? p.colors.join(' ') : p.colors].join(' '));
      var sc = 0;
      tokens.forEach(function (tk) {
        if (titleHay.indexOf(tk) !== -1) sc += 2;
        else if (hay.indexOf(tk) !== -1) sc += 1;
      });
      return { p: p, sc: sc };
    }).filter(function (x) { return x.sc >= 2; }).sort(function (a, b) { return b.sc - a.sc; }).slice(0, 8);
    return scored.map(function (x, i) { return { p: x.p, tier: i === 0 && x.sc >= 4 ? 'style' : 'color' }; });
  }

  function showScanningModal(previewUrl, stepText) {
    var m = d.getElementById('tdAliVsModal');
    if (!m) {
      m = d.createElement('div');
      m.id = 'tdAliVsModal';
      m.setAttribute('dir', 'rtl');
      m.style.cssText = 'position:fixed;inset:0;z-index:100010 !important;background:#0b0f14;color:#f8fafc;display:flex;flex-direction:column;overflow:hidden;';
      d.body.appendChild(m);
    }
    m.style.display = 'flex';
    m.innerHTML = '<div style="flex:1;display:flex;align-items:center;justify-content:center;padding:18px;min-height:0;"><img src="' + previewUrl + '" alt="" style="max-width:100%;max-height:100%;object-fit:contain;border-radius:14px;" /></div>' +
      '<div style="padding:18px 16px calc(28px + env(safe-area-inset-bottom,0px));text-align:center;display:flex;flex-direction:column;align-items:center;">' +
      '<div class="td-ali-dots"><i></i><i></i></div>' +
      '<div id="tdVsStepText" style="font-size:13px;font-weight:800;color:#e2e8f0;margin-bottom:18px;">' + esc(stepText || 'جاري البحث في كتالوج TrendAB الآن...') + '</div>' +
      '<button type="button" id="tdAliCloseScanBtn" aria-label="إغلاق" style="width:46px;height:46px;border-radius:50%;border:1.5px solid rgba(255,255,255,.65);background:transparent;color:#fff;font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center;">✕</button></div>';
    var cb = d.getElementById('tdAliCloseScanBtn');
    if (cb) cb.onclick = function () {
      if (_activeVsAbort) { try { _activeVsAbort.abort(); } catch (_) {} _activeVsAbort = null; }
      m.style.display = 'none';
    };
  }

  function _cacheKeyForBox(box) {
    var b = box || [0, 0, 1000, 1000];
    return (_aliVsState.imgSig || 'img') + ':' + b.map(function (v) { return Math.round((v || 0) / 30) * 30; }).join(',');
  }

  function _renderAliResults() {
    var m = d.getElementById('tdAliVsModal');
    if (!m) return;
    var st = _aliVsState;
    var isDark = 'dark' === d.documentElement.getAttribute('data-theme');
    var sheetBg = isDark ? '#111827' : '#ffffff', cardBg = isDark ? '#1e293b' : '#ffffff', cardBorder = isDark ? 'rgba(255,255,255,.10)' : '#e2e8f0', titleCol = isDark ? '#f1f5f9' : '#0f172a', boxBg = isDark ? '#1e293b' : '#f8fafc';
    var regs = st.regions && st.regions.length ? st.regions : [{ label: 'القطعة', box_2d: [60, 60, 940, 940] }];
    var activeBox = (regs[st.activeReg] && regs[st.activeReg].box_2d) || [60, 60, 940, 940];
    var topPct = (activeBox[0] / 10).toFixed(2) + '%', leftPct = (activeBox[1] / 10).toFixed(2) + '%';
    var wPct = Math.max(8, (activeBox[3] - activeBox[1]) / 10).toFixed(2) + '%', hPct = Math.max(8, (activeBox[2] - activeBox[0]) / 10).toFixed(2) + '%';

    var regThumbs = regs.map(function (rg, idx) {
      var thumb = rg.thumbUrl || st.previewUrl;
      return '<button type="button" class="td-ali-reg' + (idx === st.activeReg ? ' on' : '') + '" data-ali-reg="' + idx + '" title="' + esc(rg.label) + '"><img src="' + thumb + '" alt="' + esc(rg.label) + '" /></button>';
    }).join('');

    var list = (st.allMatches || []).slice();
    if (st.tier !== 'all') list = list.filter(function (x) { return x.tier === st.tier; });
    if (st.sort === 'price_asc') list.sort(function (a, b) { return (Number(a.p.priceUsd || 0) * (1 - Number(a.p.discount || 0) / 100)) - (Number(b.p.priceUsd || 0) * (1 - Number(b.p.discount || 0) / 100)); });
    else if (st.sort === 'price_desc') list.sort(function (a, b) { return (Number(b.p.priceUsd || 0) * (1 - Number(b.p.discount || 0) / 100)) - (Number(a.p.priceUsd || 0) * (1 - Number(a.p.discount || 0) / 100)); });

    var cEx = (st.allMatches || []).filter(function (x) { return x.tier === 'exact'; }).length;
    var cCol = (st.allMatches || []).filter(function (x) { return x.tier === 'color'; }).length;
    var cSty = (st.allMatches || []).filter(function (x) { return x.tier === 'style'; }).length;

    var cards = list.map(function (item) {
      var p = item.p, img = 'function' == typeof window.tdThumbUrl ? window.tdThumbUrl(p.image || '') : p.image || '', disc = Number(p.discount || 0);
      var bTxt = item.tier === 'exact' ? '✨ أفضل تطابق مماثل' : item.tier === 'color' ? '🎨 نفس اللون' : item.tier === 'style' ? '👕 نفس القصّة' : 'بديل مقارب';
      var bCol = item.tier === 'exact' ? '#0f766e' : item.tier === 'color' ? '#b45309' : item.tier === 'style' ? '#1d4ed8' : '#475569';
      var fUsd = Number(p.priceUsd || 0) * (1 - disc / 100);
      var priceHtml = 'function' == typeof window.getDisplayPrice ? (function (dp) { return '<div style="font-size:13.5px;font-weight:900;color:#0f766e;">' + esc(dp.primary) + '</div>' + (dp.oldSyp ? '<div style="font-size:10px;color:#64748b;">(' + esc(dp.oldSyp) + ')</div>' : ''); })(window.getDisplayPrice(fUsd)) : '<div style="font-size:13.5px;font-weight:900;color:#0f766e;">$' + fUsd.toFixed(2) + '</div>';
      return '<div onclick="document.getElementById(\'tdAliVsModal\').style.display=\'none\';if(window.openProductModal)window.openProductModal(\'' + esc(p.id) + '\')" style="background:' + cardBg + ';border:1px solid ' + cardBorder + ';border-radius:14px;overflow:hidden;cursor:pointer;text-align:right;box-shadow:0 2px 10px rgba(0,0,0,.05);">' +
        '<div style="position:relative;aspect-ratio:4/5;background:#f1f5f9;"><img src="' + esc(img) + '" style="width:100%;height:100%;object-fit:cover;object-position:center 15%;display:block;" />' +
        (disc > 0 ? '<span style="position:absolute;top:7px;left:7px;background:#e11d48;color:#fff;font-size:10px;font-weight:900;padding:2px 7px;border-radius:999px;">-' + Math.round(disc) + '%</span>' : '') +
        '</div><div style="padding:8px 9px 10px;"><div style="font-size:11.5px;font-weight:800;color:' + titleCol + ';display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.35;min-height:2.7em;">' + esc(p.name) + '</div>' +
        '<div style="margin-top:4px;">' + priceHtml + '</div>' +
        '<div style="margin-top:5px;font-size:10px;font-weight:900;color:' + bCol + ';">' + bTxt + '</div></div></div>';
    }).join('');

    var waNum = window.state && window.state.whatsappNumber && 'function' == typeof window.normalizeWhatsapp ? window.normalizeWhatsapp(window.state.whatsappNumber) : '';
    var waUrl = waNum ? 'https://wa.me/' + waNum + '?text=' + encodeURIComponent('مرحباً TrendAB، أبحث عن هذه القطعة عبر التواصي الخاصة:\n' + (st.summary || '')) : '';
    var refineBanner = st.refining
      ? '<div style="display:flex;align-items:center;justify-content:center;gap:8px;padding:6px 10px;margin-bottom:8px;border-radius:10px;background:rgba(15,118,110,.09);color:#0f766e;font-size:11px;font-weight:800;"><span class="td-ali-spin" style="width:14px;height:14px;border-width:2px;margin:0;flex-shrink:0;"></span><span>جاري مطابقة الجزء المحدّد بالذكاء الاصطناعي...</span></div>'
      : '';

    var sheetBody = refineBanner +
      (st.summary ? '<div style="font-size:11.5px;font-weight:700;color:' + titleCol + ';background:' + boxBg + ';border:1px solid ' + cardBorder + ';border-radius:12px;padding:8px 10px;margin-bottom:8px;line-height:1.45;">' + esc(st.summary) + (st.stylistNote ? '<div style="color:#0f766e;margin-top:3px;">✨ ' + esc(st.stylistNote) + '</div>' : '') + '</div>' : '') +
      (cards ? '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">' + cards + '</div>' : (st.refining ? '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;"><div class="td-skel-card"><div class="td-skel-img"></div><div class="td-skel-line" style="width:75%"></div><div class="td-skel-line" style="width:45%"></div></div><div class="td-skel-card"><div class="td-skel-img"></div><div class="td-skel-line" style="width:75%"></div><div class="td-skel-line" style="width:45%"></div></div></div>' : '<div style="text-align:center;padding:24px 10px;font-size:13px;font-weight:800;color:#64748b;">لم نجد منتجات مطابقة لهذه الصورة في المتجر حالياً — يمكنك طلب توفيرها عبر واتساب أو تجربة صورة أخرى.</div>')) +
      '<div style="margin-top:12px;padding:10px;border-radius:14px;background:' + boxBg + ';border:1px solid ' + cardBorder + ';display:flex;gap:7px;justify-content:center;flex-wrap:wrap;">' +
      (!st.failed && st.summary ? '<button type="button" onclick="document.getElementById(\'tdAliVsModal\').style.display=\'none\';window._tdAskTrendFromVisual(\'' + esc(st.summary || '').replace(/'/g, "\\'") + '\')" style="padding:7px 12px;border-radius:999px;background:#0f766e;color:#fff;font-size:11px;font-weight:900;border:0;cursor:pointer;">✨ اسأل تريند</button>' : '<button type="button" onclick="document.getElementById(\'tdAliVsModal\').style.display=\'none\';window.openAiAssistModal&&window.openAiAssistModal()" style="padding:7px 12px;border-radius:999px;background:#0f766e;color:#fff;font-size:11px;font-weight:900;border:0;cursor:pointer;">✨ اسأل تريند</button>') +
      (waUrl ? '<a href="' + waUrl + '" target="_blank" rel="noopener noreferrer" style="padding:7px 12px;border-radius:999px;background:#16a34a;color:#fff;font-size:11px;font-weight:900;text-decoration:none;">🟢 واتساب</a>' : '') +
      '<label for="tdVisualFileInp" style="padding:7px 12px;border-radius:999px;background:#334155;color:#fff;font-size:11px;font-weight:900;border:0;cursor:pointer;display:inline-flex;align-items:center;">🖼️ صورة أخرى</label></div>';

    var pill = function (id, lbl, active) {
      return '<button type="button" data-ali-tier="' + id + '" style="flex-shrink:0;padding:4px 10px;border-radius:999px;border:1px solid ' + (active ? '#0f766e' : cardBorder) + ';background:' + (active ? '#0f766e' : boxBg) + ';color:' + (active ? '#fff' : titleCol) + ';font-size:11px;font-weight:800;cursor:pointer;">' + lbl + '</button>';
    };

    m.innerHTML =
      '<div style="position:relative;flex:0 0 38vh;background:#0b0f14;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;padding:calc(8px + env(safe-area-inset-top,0px)) 12px 6px;">' +
        '<div id="tdAliCropHost" class="td-ali-host">' +
          '<img src="' + st.previewUrl + '" alt="" style="max-width:100%;max-height:calc(38vh - 64px);object-fit:contain;display:block;pointer-events:none;" />' +
          '<div id="tdAliCropBox" class="td-ali-box" style="top:' + topPct + ';left:' + leftPct + ';width:' + wPct + ';height:' + hPct + ';"><span data-corner="tl" class="td-ali-c td-ali-tl"></span><span data-corner="tr" class="td-ali-c td-ali-tr"></span><span data-corner="bl" class="td-ali-c td-ali-bl"></span><span data-corner="br" class="td-ali-c td-ali-br"></span></div>' +
        '</div>' +
        '<div style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 4px 2px;">' +
          '<button type="button" id="tdAliCloseResBtn" aria-label="إغلاق" style="width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.16);color:#fff;font-size:16px;font-weight:900;cursor:pointer;flex-shrink:0;">✕</button>' +
          '<div style="display:flex;align-items:center;gap:8px;overflow-x:auto;padding:2px;">' + regThumbs + '</div>' +
        '</div>' +
      '</div>' +
      '<div style="flex:1;min-height:0;display:flex;flex-direction:column;background:' + sheetBg + ';color:' + titleCol + ';border-radius:22px 22px 0 0;overflow:hidden;box-shadow:0 -8px 30px rgba(0,0,0,.3);">' +
        '<div style="padding:10px 14px 8px;border-bottom:1px solid ' + cardBorder + ';flex-shrink:0;">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:7px;">' +
            '<div style="display:flex;gap:12px;font-size:12px;font-weight:900;">' +
              '<button type="button" data-ali-sort="best" style="background:none;border:0;padding:2px 0;cursor:pointer;color:' + (st.sort === 'best' ? '#e11d48' : titleCol) + ';">أفضل النتائج</button>' +
              '<button type="button" data-ali-sort="price_asc" style="background:none;border:0;padding:2px 0;cursor:pointer;color:' + (st.sort === 'price_asc' ? '#e11d48' : titleCol) + ';">الأقل سعراً ↑</button>' +
              '<button type="button" data-ali-sort="price_desc" style="background:none;border:0;padding:2px 0;cursor:pointer;color:' + (st.sort === 'price_desc' ? '#e11d48' : titleCol) + ';">الأعلى سعراً ↓</button>' +
            '</div>' +
            '<span style="font-size:10.5px;font-weight:800;color:#64748b;">' + list.length + ' نتيجة</span>' +
          '</div>' +
          '<div style="display:flex;gap:6px;overflow-x:auto;">' +
            pill('all', 'الكل (' + (st.allMatches || []).length + ')', st.tier === 'all') +
            (cEx ? pill('exact', '✨ مطابق تماماً (' + cEx + ')', st.tier === 'exact') : '') +
            (cCol ? pill('color', '🎨 نفس اللون (' + cCol + ')', st.tier === 'color') : '') +
            (cSty ? pill('style', '👕 نفس القصّة (' + cSty + ')', st.tier === 'style') : '') +
          '</div>' +
        '</div>' +
        '<div style="flex:1;overflow-y:auto;padding:10px 12px calc(22px + env(safe-area-inset-bottom,0px));">' + sheetBody + '</div>' +
      '</div>';

    var closeResBtn = d.getElementById('tdAliCloseResBtn');
    if (closeResBtn) closeResBtn.onclick = function () {
      if (_activeVsAbort) { try { _activeVsAbort.abort(); } catch (_) {} _activeVsAbort = null; }
      m.style.display = 'none';
    };

    m.querySelectorAll('[data-ali-sort]').forEach(function (b) {
      b.onclick = function () { _aliVsState.sort = b.getAttribute('data-ali-sort'); _renderAliResults(); };
    });
    m.querySelectorAll('[data-ali-tier]').forEach(function (b) {
      b.onclick = function () { _aliVsState.tier = b.getAttribute('data-ali-tier'); _renderAliResults(); };
    });

    var runRefine = async function (croppedObj, box, hintLbl) {
      var key = _cacheKeyForBox(box);
      if (_vsQueryCache[key]) {
        var cached = _vsQueryCache[key];
        _aliVsState.allMatches = cached.matchedItems;
        _aliVsState.summary = cached.summary;
        _aliVsState.stylistNote = cached.stylistNote;
        _aliVsState.tier = 'all';
        _aliVsState.refining = false;
        _renderAliResults();
        return;
      }

      // Cancel any previous in-flight request so rapid attempts never queue/hang
      if (_activeVsAbort) { try { _activeVsAbort.abort(); } catch (_) {} _activeVsAbort = null; }
      var mySeq = ++_vsReqSeq;

      // Show clean loading state while AI refines (never pollute with wrong color-only guesses)
      _aliVsState.allMatches = [];
      _aliVsState.tier = 'all';
      _aliVsState.refining = true;
      _aliVsState.failed = false;
      _renderAliResults();

      try {
        if (croppedObj && croppedObj.b64 && window._runAliVisualQuery) {
          var resData = await window._runAliVisualQuery(croppedObj.b64, 'image/jpeg', true);
          if (mySeq !== _vsReqSeq) return; // superseded by newer tap/drag
          if (resData && !resData.error) {
            _aliVsState.allMatches = Array.isArray(resData.matchedItems) ? resData.matchedItems : [];
            if (resData.summary) _aliVsState.summary = resData.summary;
            _aliVsState.stylistNote = resData.stylistNote || '';
            _aliVsState.keywords = resData.keywords || _aliVsState.keywords;
            _aliVsState.failed = false;
            _vsQueryCache[key] = {
              matchedItems: _aliVsState.allMatches.slice(),
              summary: _aliVsState.summary,
              stylistNote: _aliVsState.stylistNote
            };
          } else {
            _aliVsState.failed = true;
            _aliVsState.allMatches = [];
            _aliVsState.summary = 'تعذّر الاتصال بخادم البحث الذكي حالياً — جرّب مرة أخرى أو اطلب توفير الموديل';
          }
        }
      } catch (_) {
        if (mySeq === _vsReqSeq) {
          _aliVsState.failed = true;
          _aliVsState.allMatches = [];
        }
      }
      if (mySeq === _vsReqSeq) {
        _aliVsState.refining = false;
        _renderAliResults();
      }
    };

    var cropBox = d.getElementById('tdAliCropBox');
    var cropHost = d.getElementById('tdAliCropHost');
    if (cropBox && cropHost) {
      var getPt = function (e) { var t = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]) || e; return { x: t.clientX, y: t.clientY }; };
      var startDrag = function (e) {
        if (e.cancelable) e.preventDefault();
        if (_vsDebounceTimer) { clearTimeout(_vsDebounceTimer); _vsDebounceTimer = null; }
        var pt = getPt(e), hr = cropHost.getBoundingClientRect();
        var cur = ((_aliVsState.regions[_aliVsState.activeReg] || {}).box_2d || [60, 60, 940, 940]).slice();
        var origCur = cur.slice();
        var cornerEl = e.target && e.target.closest ? e.target.closest('[data-corner]') : null;
        var corner = cornerEl ? cornerEl.getAttribute('data-corner') : '';
        var inBox = e.target === cropBox || !!cornerEl;
        if (!inBox && hr.width > 0 && hr.height > 0) {
          var rx = Math.max(0, Math.min(1000, ((pt.x - hr.left) / hr.width) * 1000));
          var ry = Math.max(0, Math.min(1000, ((pt.y - hr.top) / hr.height) * 1000));
          var bh = cur[2] - cur[0], bw = cur[3] - cur[1];
          cur[0] = Math.round(Math.max(0, Math.min(1000 - bh, ry - bh / 2)));
          cur[2] = cur[0] + bh;
          cur[1] = Math.round(Math.max(0, Math.min(1000 - bw, rx - bw / 2)));
          cur[3] = cur[1] + bw;
          cropBox.style.top = (cur[0] / 10).toFixed(2) + '%';
          cropBox.style.left = (cur[1] / 10).toFixed(2) + '%';
          cropBox.style.height = (bh / 10).toFixed(2) + '%';
          cropBox.style.width = (bw / 10).toFixed(2) + '%';
        }
        cropBox.classList.add('dragging');
        _aliActiveDrag = { sx: pt.x, sy: pt.y, hr: hr, startBox: cur, origBox: origCur, curBox: cur.slice(), corner: corner, boxEl: cropBox, moved: false };
      };
      var moveDrag = function (e) {
        var dr = _aliActiveDrag;
        if (!dr) return;
        if (e.cancelable) e.preventDefault();
        var pt = getPt(e), dx = ((pt.x - dr.sx) / Math.max(1, dr.hr.width)) * 1000, dy = ((pt.y - dr.sy) / Math.max(1, dr.hr.height)) * 1000;
        if (Math.abs(dx) > 25 || Math.abs(dy) > 25) dr.moved = true;
        var b = dr.startBox.slice(), bh = b[2] - b[0], bw = b[3] - b[1];
        if (!dr.corner) {
          b[0] = Math.max(0, Math.min(1000 - bh, b[0] + dy)); b[2] = b[0] + bh;
          b[1] = Math.max(0, Math.min(1000 - bw, b[1] + dx)); b[3] = b[1] + bw;
        } else {
          if (dr.corner.indexOf('t') >= 0) b[0] = Math.max(0, Math.min(b[2] - 120, b[0] + dy));
          if (dr.corner.indexOf('b') >= 0) b[2] = Math.min(1000, Math.max(b[0] + 120, b[2] + dy));
          if (dr.corner.indexOf('l') >= 0) b[1] = Math.max(0, Math.min(b[3] - 120, b[1] + dx));
          if (dr.corner.indexOf('r') >= 0) b[3] = Math.min(1000, Math.max(b[1] + 120, b[3] + dx));
        }
        dr.curBox = b.map(Math.round);
        dr.boxEl.style.top = (dr.curBox[0] / 10).toFixed(2) + '%';
        dr.boxEl.style.left = (dr.curBox[1] / 10).toFixed(2) + '%';
        dr.boxEl.style.height = ((dr.curBox[2] - dr.curBox[0]) / 10).toFixed(2) + '%';
        dr.boxEl.style.width = ((dr.curBox[3] - dr.curBox[1]) / 10).toFixed(2) + '%';
      };
      var endDrag = function () {
        var dr = _aliActiveDrag;
        if (!dr) return;
        _aliActiveDrag = null;
        if (dr.boxEl) dr.boxEl.classList.remove('dragging');
        var finalBox = dr.curBox;
        var deltaFromLast = _boxDelta(finalBox, _lastSearchedBox);
        if (!dr.moved && deltaFromLast <= 25) return;
        if (deltaFromLast <= 25) return;
        if (!_aliVsState.regions[_aliVsState.activeReg]) _aliVsState.regions[0] = { label: 'مخصص', box_2d: finalBox };
        _aliVsState.regions[_aliVsState.activeReg].box_2d = finalBox;
        var cropped = _aliVsState.origImg ? _aliCropDataUrl(_aliVsState.origImg, finalBox, 224, 0.55) : { b64: '', url: '', canvas: null };
        if (cropped.url) _aliVsState.regions[_aliVsState.activeReg].thumbUrl = cropped.url;
        if (_vsDebounceTimer) clearTimeout(_vsDebounceTimer);
        _vsDebounceTimer = setTimeout(function () {
          _vsDebounceTimer = null;
          _lastSearchedBox = finalBox.slice();
          if (cropped.b64) runRefine(cropped, finalBox, 'تحديد مخصص');
        }, 350);
      };
      cropHost.addEventListener('touchstart', startDrag, { passive: false });
      cropHost.addEventListener('touchmove', moveDrag, { passive: false });
      cropHost.addEventListener('touchend', endDrag);
      cropHost.addEventListener('touchcancel', endDrag);
      cropHost.addEventListener('mousedown', startDrag);
      if (!_aliDocDragBound) {
        _aliDocDragBound = true;
        d.addEventListener('mousemove', moveDrag);
        d.addEventListener('mouseup', endDrag);
      }
    }
    m.querySelectorAll('[data-ali-reg]').forEach(function (b) {
      b.onclick = function () {
        var idx = parseInt(b.getAttribute('data-ali-reg'), 10);
        if (idx === _aliVsState.activeReg) return;
        _aliVsState.activeReg = idx;
        var rg = _aliVsState.regions[idx];
        var box = (rg && rg.box_2d) || [60, 60, 940, 940];
        var cropped = _aliVsState.origImg && rg ? _aliCropDataUrl(_aliVsState.origImg, box, 224, 0.55) : { b64: '', canvas: null };
        if (cropped.b64) runRefine(cropped, box, rg && rg.label);
        else _renderAliResults();
      };
    });
  }

  function showVisualResultsModal(previewUrl, summary, stylistNote, detectedItems, tags, matchedItems, regions, origImg) {
    _aliVsState.previewUrl = previewUrl || _aliVsState.previewUrl;
    _aliVsState.summary = summary || '';
    _aliVsState.stylistNote = stylistNote || '';
    _aliVsState.detectedItems = detectedItems || [];
    _aliVsState.tags = tags || [];
    _aliVsState.allMatches = matchedItems || [];
    _aliVsState.sort = 'best';
    _aliVsState.tier = 'all';
    _aliVsState.refining = false;
    if (previewUrl) _aliVsState.failed = false;
    if (origImg) _aliVsState.origImg = origImg;
    if (Array.isArray(regions) && regions.length) {
      _aliVsState.regions = regions.map(function (rg) {
        var cr = origImg ? _aliCropDataUrl(origImg, rg.box_2d, 140, 0.52) : { url: previewUrl };
        return { label: rg.label || 'قطعة', box_2d: rg.box_2d, thumbUrl: cr.url || previewUrl };
      });
      _aliVsState.activeReg = 0;
      _vsQueryCache[_cacheKeyForBox(_aliVsState.regions[0].box_2d)] = {
        matchedItems: _aliVsState.allMatches.slice(),
        summary: _aliVsState.summary,
        stylistNote: _aliVsState.stylistNote
      };
    } else if (!_aliVsState.regions.length) {
      _aliVsState.regions = [{ label: 'كامل الصورة', box_2d: [50, 50, 950, 950], thumbUrl: previewUrl }];
      _aliVsState.activeReg = 0;
    }
    _renderAliResults();
  }

  window._tdAskTrendFromVisual = function (text) {
    var m = d.getElementById("tdAliVsModal");
    if (m) m.style.display = "none";
    if ("function" == typeof window.openAiAssistModal) window.openAiAssistModal();
    setTimeout(function () {
      if ("function" == typeof window.askAiAssistant) window.askAiAssistant("ابحث لي أو اقترح عليّ خيارات وتنسيقات لـ: " + text);
    }, 220);
  };

  window._runAliVisualQuery = async function (b64, mime, isRefine) {
    /* 1) مطابقة محلية فورية عبر TDVM إن وُجدت */
    try {
      if (window.TDVM && typeof window.TDVM.run === 'function') {
        var localRes = await window.TDVM.run(b64, mime || 'image/jpeg');
        if (localRes && Array.isArray(localRes.matchedItems) && localRes.matchedItems.length) {
          localRes.local = true;
          localRes.error = false;
          return localRes;
        }
        /* حتى لو فارغة نحتفظ بها كاحتياطي بعد فشل الشبكة */
        var localEmpty = localRes || null;
      }
    } catch (_eLoc) { var localEmpty = null; }

    /* 2) محاولة Gemini عبر الـ Worker (تحسين دلالي) */
    var st = window.state || {}, prods = Array.isArray(st.products) ? st.products : [];
    var inStock = prods.filter(function (p) { return p && !1 !== p.inStock; });
    var pool = inStock.slice(0, 250);
    var catList = pool.map(function (p) {
      return {
        id: p.id,
        n: String(p.name || '').slice(0, 56),
        c: String(p.category || '').slice(0, 24),
        s: String(p.subCategory || p.sub || '').slice(0, 24),
        col: (Array.isArray(p.colors) ? p.colors.join(',') : String(p.colors || '')).slice(0, 24)
      };
    });

    if (_activeVsAbort) { try { _activeVsAbort.abort(); } catch (_) {} _activeVsAbort = null; }
    var ac = 'undefined' != typeof AbortController ? new AbortController() : null;
    _activeVsAbort = ac;
    var tm = ac ? setTimeout(function () { try { ac.abort(); } catch (_) {} }, 14000) : null;
    var res = null;
    try {
      res = await fetch('https://trendab-ai.trendab-store.workers.dev', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          visualSearch: true,
          skipRegions: !!isRefine,
          imageBase64: b64,
          imageMime: mime || 'image/jpeg',
          catalog: catList
        }),
        signal: ac ? ac.signal : void 0
      });
    } catch (e) {
      res = null;
    } finally {
      if (tm) clearTimeout(tm);
      if (_activeVsAbort === ac) _activeVsAbort = null;
    }

    if (res && res.ok) {
      try {
        var data = await res.json();
        var matchedItems = [];
        var seen = {};
        function pushP(id, tier) {
          id = String(id || '');
          if (!id || seen[id]) return;
          var p = null;
          for (var i = 0; i < prods.length; i++) { if (String(prods[i].id) === id) { p = prods[i]; break; } }
          if (p) { seen[id] = 1; matchedItems.push({ p: p, tier: tier || 'close' }); }
        }
        if (Array.isArray(data.matches)) {
          data.matches.forEach(function (m) {
            if (!m) return;
            pushP(m.id || m.productId, ['exact', 'color', 'style', 'close'].indexOf(m.tier) >= 0 ? m.tier : 'close');
          });
        }
        if (Array.isArray(data.productIds)) {
          data.productIds.forEach(function (id) { pushP(id, 'close'); });
        }
        if (matchedItems.length) {
          return {
            summary: data.summary || ('وجدنا ' + matchedItems.length + ' منتجات قريبة من صورتك'),
            stylistNote: data.stylistNote || '',
            detectedItems: data.detectedItems || [],
            tags: data.tags || [],
            keywords: data.keywords || [],
            matchedItems: matchedItems,
            regions: data.regions || [],
            local: false,
            error: false
          };
        }
      } catch (_parse) {}
    }

    /* 3) رجوع للنتيجة المحلية أو فارغ واضح بدون رسالة خادم */
    if (localEmpty && Array.isArray(localEmpty.matchedItems)) {
      localEmpty.local = true;
      localEmpty.error = false;
      return localEmpty;
    }
    return {
      error: false,
      local: true,
      matchedItems: [],
      summary: 'لم نجد منتجاً مشابهاً بما يكفي في الكتالوج — جرّب صورة أوضح للقطعة أو اطلب توفيرها',
      stylistNote: '',
      detectedItems: [],
      tags: [],
      keywords: [],
      regions: []
    };
  }
;

  function _ensureFileInp() {
    var inp = d.getElementById('tdVisualFileInp');
    if (!inp) {
      inp = d.createElement('input');
      inp.id = 'tdVisualFileInp';
      inp.type = 'file';
      inp.accept = 'image/*';
      inp.style.cssText = 'position:fixed;top:-100px;left:-100px;width:1px;height:1px;opacity:0;';
      (d.body || d.documentElement).appendChild(inp);
    }
    if (inp.dataset && inp.dataset.tdVsChangeBound === '1') return inp;
    if (inp.dataset) inp.dataset.tdVsChangeBound = '1';
    inp.onchange = async function () {
      var f = inp.files && inp.files[0];
      if (!f) return;
      var quickUrl = '';
      try { if (window.URL && URL.createObjectURL) quickUrl = URL.createObjectURL(f); } catch (_) {}
      showScanningModal(quickUrl, 'جاري قراءة الصورة والبحث في TrendAB...');
      try {
        var resized = await new Promise(function (resolve, reject) {
          var fr = new FileReader();
          fr.onerror = reject;
          fr.onload = function () {
            var img = new Image();
            img.onerror = reject;
            img.onload = function () {
              var w = img.width, h = img.height, sc = Math.min(1, 224 / Math.max(w, h));
              var cw = Math.max(1, Math.round(w * sc)), ch = Math.max(1, Math.round(h * sc));
              var c = d.createElement('canvas'); c.width = cw; c.height = ch;
              c.getContext('2d').drawImage(img, 0, 0, cw, ch);
              var dataUrl = c.toDataURL('image/jpeg', 0.48);
              resolve({ b64: dataUrl.split(',')[1] || '', mime: 'image/jpeg', preview: dataUrl, img: img, canvas: c, sig: (f.size || 0) + '_' + w + 'x' + h });
            };
            img.src = fr.result;
          };
          fr.readAsDataURL(f);
        });
        try { inp.value = ''; } catch (_) {}
        if (quickUrl) { try { URL.revokeObjectURL(quickUrl); } catch (_) {} }
        _aliVsState.regions = [];
        _aliVsState.imgSig = resized.sig;
        _lastSearchedBox = [50, 50, 950, 950];
        if (_vsDebounceTimer) { clearTimeout(_vsDebounceTimer); _vsDebounceTimer = null; }
        var initSeq = ++_vsReqSeq;
        var colWords = _detectCanvasColorWords(resized.canvas);
        var visHints = _detectVisualHints(resized.canvas);
        var fbMatches = _aliLocalFallbackMatches('', colWords, visHints);
        showVisualResultsModal(resized.preview, 'جاري تحليل الصورة ومطابقتها في كتالوج TrendAB...', '', [], colWords, [], [], resized.img);
        _aliVsState.refining = true;
        _renderAliResults();

        var _qb64 = (resized.b64 && resized.b64.length > 100) ? resized.b64 : (resized.preview && resized.preview.split(',')[1]) || '';
        if (!_qb64) { _aliVsState.refining=false; _aliVsState.summary='تعذّر قراءة الصورة'; _aliVsState.allMatches=[]; _renderAliResults(); return; }
        window._runAliVisualQuery(_qb64, resized.mime || 'image/jpeg', false).then(function (resData) {
          if (initSeq !== _vsReqSeq || _aliActiveDrag) return;
          _aliVsState.refining = false;
          if (resData && !resData.error) {
            _aliVsState.keywords = resData.keywords || [];
            _aliVsState.allMatches = Array.isArray(resData.matchedItems) ? resData.matchedItems : [];
            if (resData.summary) _aliVsState.summary = resData.summary;
            _aliVsState.stylistNote = resData.stylistNote || '';
            _aliVsState.detectedItems = resData.detectedItems || [];
            _aliVsState.tags = resData.tags || colWords;
            _aliVsState.failed = false;
            if (Array.isArray(resData.regions) && resData.regions.length) {
              _aliVsState.regions = resData.regions.map(function (rg) {
                var cr = resized.img ? _aliCropDataUrl(resized.img, rg.box_2d, 140, 0.52) : { url: resized.preview };
                return { label: rg.label || 'قطعة', box_2d: rg.box_2d, thumbUrl: cr.url || resized.preview };
              });
              _aliVsState.activeReg = 0;
              _lastSearchedBox = _aliVsState.regions[0].box_2d.slice();
            }
          } else {
            /* فشل الخادم أو المحرك: اعرض المطابقة المحلية إن وُجدت بدل إفراغ النتائج */
            _aliVsState.failed = !(fbMatches && fbMatches.length);
            _aliVsState.allMatches = (fbMatches && fbMatches.length) ? fbMatches : [];
            if (resData && resData.local && Array.isArray(resData.matchedItems) && resData.matchedItems.length) {
              _aliVsState.allMatches = resData.matchedItems;
              _aliVsState.failed = false;
              _aliVsState.summary = resData.summary || ('وجدنا ' + resData.matchedItems.length + ' منتجات قريبة');
            } else if (_aliVsState.allMatches.length) {
              _aliVsState.summary = 'أقرب القطع المتوفرة في TrendAB' + (colWords.length ? (' — ' + colWords.join(' / ')) : '');
            } else {
              _aliVsState.summary = (resData && resData.summary) || 'لم نجد منتجات مطابقة لهذه الصورة حالياً — يمكنك طلب توفيرها عبر واتساب أو تجربة صورة أوضح.';
            }
          }
          _renderAliResults();
        }).catch(function () {
          if (initSeq !== _vsReqSeq) return;
          _aliVsState.refining = false;
          _aliVsState.failed = !(fbMatches && fbMatches.length);
          _aliVsState.allMatches = (fbMatches && fbMatches.length) ? fbMatches : [];
          _aliVsState.summary = _aliVsState.allMatches.length
            ? ('أقرب القطع المتوفرة في TrendAB' + (colWords.length ? (' — ' + colWords.join(' / ')) : ''))
            : 'لم نجد منتجات مطابقة لهذه الصورة حالياً — جرّب صورة أوضح أو اطلب توفير الموديل.';
          _renderAliResults();
        });
      } catch (e) {
        try { inp.value = ''; } catch (_) {}
        _aliVsState.failed = true;
        showVisualResultsModal('', 'تعذّر قراءة الصورة — جرّب صورة أخرى.', '', [], [], [], [], null);
      }
    };
    return inp;
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', _ensureFileInp, { once: true });
  else _ensureFileInp();

  var _openVsFn = function () {
    var inp = _ensureFileInp();
    try { inp.click(); } catch (_) {}
  };
  try {
    Object.defineProperty(window, 'tdOpenVisualSearch', { value: _openVsFn, writable: false, configurable: true });
  } catch (_) {
    window.tdOpenVisualSearch = _openVsFn;
  }

})();
