/* TrendAB Visual Search UI — v247 (Pure Algorithmic via TDVM, Native Picker Safe) */
(function (global) {
  'use strict';

  var d = document;
  var VS_HIST_KEY = 'td_vs_history_v1';
  var vsState = {
    dataUrl: '',
    imgEl: null,
    crop: { x: 0.05, y: 0.05, w: 0.90, h: 0.90 },
    ranked: [],
    sort: 'best',
    filter: 'all',
    searchToken: 0
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function fmtPrice(p) {
    var disc = Number(p.discount || 0);
    var usd = Number(p.priceUsd || 0) * (1 - disc / 100);
    try {
      if (typeof global.getDisplayPrice === 'function') return global.getDisplayPrice(usd, p).primary;
      if (typeof global.formatPrice === 'function') return global.formatPrice(usd, p);
    } catch (_) {}
    return '$' + usd.toFixed(0);
  }

  function getHistory() {
    try {
      var a = JSON.parse(localStorage.getItem(VS_HIST_KEY) || '[]');
      return Array.isArray(a) ? a : [];
    } catch (_) { return []; }
  }

  function saveHistory(thumb) {
    if (!thumb) return;
    var arr = getHistory().filter(function (x) { return x !== thumb; });
    arr.unshift(thumb);
    try { localStorage.setItem(VS_HIST_KEY, JSON.stringify(arr.slice(0, 6))); } catch (_) {}
  }

  function compressDataUrl(dataUrl, maxDim, cb) {
    var im = new Image();
    im.onload = function () {
      var w = im.naturalWidth || im.width || 400;
      var h = im.naturalHeight || im.height || 400;
      if (w > maxDim || h > maxDim) {
        if (w >= h) { h = Math.round(h * maxDim / w); w = maxDim; }
        else { w = Math.round(w * maxDim / h); h = maxDim; }
      }
      var c = d.createElement('canvas');
      c.width = w;
      c.height = h;
      c.getContext('2d').drawImage(im, 0, 0, w, h);
      var outUrl = c.toDataURL('image/jpeg', 0.82);
      var readyImg = new Image();
      readyImg.onload = function () { cb(outUrl, readyImg); };
      readyImg.onerror = function () { cb(outUrl, im); };
      readyImg.src = outUrl;
    };
    im.onerror = function () { cb(dataUrl, null); };
    im.src = dataUrl;
  }

  function ensureSheet() {
    var sheet = d.getElementById('tdAliVsSheet');
    if (sheet) return sheet;

    sheet = d.createElement('div');
    sheet.id = 'tdAliVsSheet';
    sheet.setAttribute('dir', 'rtl');
    sheet.style.cssText = 'position:fixed;inset:0;z-index:10060;background:#0f172a;display:none;flex-direction:column;overflow:hidden;';
    sheet.innerHTML =
      '<div id="tdAliTopStage" style="position:relative;flex-shrink:0;background:#0b1120;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 12px;display:flex;flex-direction:column;align-items:center;gap:10px;">' +
        '<div style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
          '<button type="button" id="tdAliCloseBtn" aria-label="إغلاق" style="width:36px;height:36px;border-radius:99px;background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.2);color:#fff;font-size:17px;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;">✕</button>' +
          '<div style="color:#fff;font-size:13px;font-weight:900;letter-spacing:.2px;">البحث بالصورة — اسحب الإطار لتحديد القطعة</div>' +
          '<label for="tdVisualFileInp" aria-label="صورة أخرى" title="اختر صورة أخرى" style="width:36px;height:36px;border-radius:99px;background:rgba(20,184,166,0.22);border:1px solid rgba(94,234,212,0.45);color:#5eead4;cursor:pointer;display:flex;align-items:center;justify-content:center;">' +
            '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" style="pointer-events:none;"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>' +
          '</label>' +
        '</div>' +
        '<div id="tdAliImgFrame" style="position:relative;width:min(240px,62vw);height:min(230px,30vh);border-radius:16px;overflow:hidden;background:#1e293b;box-shadow:0 8px 28px rgba(0,0,0,0.45);touch-action:none;user-select:none;">' +
          '<img id="tdAliPreviewImg" alt="" style="width:100%;height:100%;object-fit:contain;display:block;pointer-events:none;" />' +
          '<div id="tdAliCropBox" style="position:absolute;left:5%;top:5%;width:90%;height:90%;border:2px solid #fff;border-radius:10px;box-shadow:0 0 0 999px rgba(0,0,0,0.42);cursor:move;touch-action:none;">' +
            '<span data-handle="nw" style="position:absolute;top:-5px;left:-5px;width:14px;height:14px;border-top:3px solid #2dd4bf;border-left:3px solid #2dd4bf;border-radius:3px 0 0 0;"></span>' +
            '<span data-handle="ne" style="position:absolute;top:-5px;right:-5px;width:14px;height:14px;border-top:3px solid #2dd4bf;border-right:3px solid #2dd4bf;border-radius:0 3px 0 0;"></span>' +
            '<span data-handle="sw" style="position:absolute;bottom:-5px;left:-5px;width:14px;height:14px;border-bottom:3px solid #2dd4bf;border-left:3px solid #2dd4bf;border-radius:0 0 0 3px;"></span>' +
            '<span data-handle="se" style="position:absolute;bottom:-5px;right:-5px;width:14px;height:14px;border-bottom:3px solid #2dd4bf;border-right:3px solid #2dd4bf;border-radius:0 0 3px 0;"></span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div style="flex:1;background:#f8fafc;border-radius:22px 22px 0 0;display:flex;flex-direction:column;overflow:hidden;">' +
        '<div style="padding:10px 14px 6px;background:#fff;border-bottom:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
          '<div id="tdAliFilterPills" style="display:flex;align-items:center;gap:6px;">' +
            '<button type="button" data-vsf="all" class="td-vs-pill on">الكل</button>' +
            '<button type="button" data-vsf="color" class="td-vs-pill">نفس اللون</button>' +
            '<button type="button" data-vsf="shape" class="td-vs-pill">نفس القصة</button>' +
          '</div>' +
          '<div id="tdAliSortPills" style="display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:800;">' +
            '<button type="button" data-vss="best" class="td-vs-sort on">أفضل النتائج</button>' +
            '<button type="button" data-vss="price_asc" class="td-vs-sort">الأقل سعراً</button>' +
            '<button type="button" data-vss="price_desc" class="td-vs-sort">الأعلى سعراً</button>' +
          '</div>' +
        '</div>' +
        '<div id="tdAliStatusBar" style="padding:6px 14px;background:#f1f5f9;font-size:11.5px;font-weight:800;color:#0f766e;display:flex;align-items:center;justify-content:space-between;">' +
          '<span id="tdAliStatusText">جارٍ مطابقة الصورة...</span>' +
          '<span id="tdAliCountText" style="color:#64748b;"></span>' +
        '</div>' +
        '<div id="tdAliResultsBody" style="flex:1;overflow-y:auto;padding:10px 12px 84px;-webkit-overflow-scrolling:touch;"></div>' +
      '</div>' +
      '<button type="button" id="tdAliAskAdminBtn" style="position:fixed;bottom:calc(16px + env(safe-area-inset-bottom,0px));left:14px;z-index:10065;padding:10px 16px;border-radius:99px;background:#0f172a;color:#fff;border:1px solid rgba(255,255,255,0.2);font-size:12px;font-weight:900;box-shadow:0 8px 22px rgba(0,0,0,0.28);cursor:pointer;display:flex;align-items:center;gap:6px;">💬 طلب توفير الموديل</button>';

    if (!d.getElementById('tdAliVsStyle')) {
      var st = d.createElement('style');
      st.id = 'tdAliVsStyle';
      st.textContent =
        '.td-vs-pill{padding:5px 11px;border-radius:99px;border:1px solid #cbd5e1;background:#fff;color:#334155;font-size:11.5px;font-weight:800;cursor:pointer;}' +
        '.td-vs-pill.on{background:#0f766e;color:#fff;border-color:#0f766e;}' +
        '.td-vs-sort{padding:4px 8px;border:none;background:transparent;color:#64748b;font-size:11.5px;font-weight:800;cursor:pointer;}' +
        '.td-vs-sort.on{color:#0f766e;text-decoration:underline;text-underline-offset:4px;}';
      d.head.appendChild(st);
    }

    d.body.appendChild(sheet);
    bindSheetEvents(sheet);
    return sheet;
  }

  function bindSheetEvents(sheet) {
    d.getElementById('tdAliCloseBtn').onclick = closeSheet;

    d.getElementById('tdAliFilterPills').addEventListener('click', function (e) {
      var b = e.target.closest('[data-vsf]');
      if (!b) return;
      vsState.filter = b.getAttribute('data-vsf') || 'all';
      sheet.querySelectorAll('[data-vsf]').forEach(function (x) { x.classList.toggle('on', x === b); });
      renderResults();
    });

    d.getElementById('tdAliSortPills').addEventListener('click', function (e) {
      var b = e.target.closest('[data-vss]');
      if (!b) return;
      vsState.sort = b.getAttribute('data-vss') || 'best';
      sheet.querySelectorAll('[data-vss]').forEach(function (x) { x.classList.toggle('on', x === b); });
      renderResults();
    });

    d.getElementById('tdAliResultsBody').addEventListener('click', function (e) {
      var card = e.target.closest('[data-vs-pid]');
      if (!card) return;
      var pid = card.getAttribute('data-vs-pid');
      var mUrl = card.getAttribute('data-vs-url') || '';
      closeSheet();
      if (typeof global.openProductModal === 'function') {
        global.openProductModal(pid);
        if (mUrl && typeof global._modalSetImg === 'function' && global.state && Array.isArray(global.state.products)) {
          var prod = global.state.products.find(function (x) { return String(x.id) === String(pid); });
          if (prod && Array.isArray(prod.images)) {
            var idx = prod.images.indexOf(mUrl);
            if (idx > 0) setTimeout(function () { global._modalSetImg(idx); }, 60);
          }
        }
      }
    });

    d.getElementById('tdAliAskAdminBtn').onclick = function () {
      if (!vsState.dataUrl) return;
      var msg = {
        id: 'm_' + Date.now(),
        sender: 'customer',
        text: '📷 طلب توفير / استفسار عن هذا الموديل بالصورة',
        image: vsState.dataUrl,
        time: new Date().toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' })
      };
      if (global.state && Array.isArray(global.state.messages)) {
        global.state.messages.push(msg);
        if (typeof global.pushMessageToCloud === 'function') global.pushMessageToCloud(msg);
        if (typeof global.saveState === 'function') global.saveState();
        if (typeof global.updateBadges === 'function') global.updateBadges();
        if (typeof global.renderMessages === 'function') global.renderMessages();
      }
      closeSheet();
      if (typeof global.switchTab === 'function') global.switchTab('messages');
      if (typeof global.showToast === 'function') global.showToast('✓ تم إرسال الصورة للإدارة في الدردشة');
    };

    bindCropDrag();
  }

  function bindCropDrag() {
    var frame = d.getElementById('tdAliImgFrame');
    var box = d.getElementById('tdAliCropBox');
    if (!frame || !box) return;

    var mode = '';
    var startX = 0, startY = 0;
    var startCrop = null;

    function applyBoxCss() {
      box.style.left = (vsState.crop.x * 100).toFixed(2) + '%';
      box.style.top = (vsState.crop.y * 100).toFixed(2) + '%';
      box.style.width = (vsState.crop.w * 100).toFixed(2) + '%';
      box.style.height = (vsState.crop.h * 100).toFixed(2) + '%';
    }

    function onStart(cx, cy, target) {
      var h = target && target.getAttribute ? target.getAttribute('data-handle') : '';
      mode = h || 'move';
      startX = cx;
      startY = cy;
      startCrop = { x: vsState.crop.x, y: vsState.crop.y, w: vsState.crop.w, h: vsState.crop.h };
    }

    function onMove(cx, cy) {
      if (!mode || !startCrop) return;
      var rect = frame.getBoundingClientRect();
      var dx = (cx - startX) / (rect.width || 240);
      var dy = (cy - startY) / (rect.height || 230);
      var c = { x: startCrop.x, y: startCrop.y, w: startCrop.w, h: startCrop.h };

      if (mode === 'move') {
        c.x = Math.max(0, Math.min(1 - c.w, startCrop.x + dx));
        c.y = Math.max(0, Math.min(1 - c.h, startCrop.y + dy));
      } else {
        if (mode.indexOf('e') !== -1) c.w = Math.max(0.22, Math.min(1 - c.x, startCrop.w + dx));
        if (mode.indexOf('s') !== -1) c.h = Math.max(0.22, Math.min(1 - c.y, startCrop.h + dy));
        if (mode.indexOf('w') !== -1) {
          var nx = Math.max(0, Math.min(startCrop.x + startCrop.w - 0.22, startCrop.x + dx));
          c.w = startCrop.w + (startCrop.x - nx);
          c.x = nx;
        }
        if (mode.indexOf('n') !== -1) {
          var ny = Math.max(0, Math.min(startCrop.y + startCrop.h - 0.22, startCrop.y + dy));
          c.h = startCrop.h + (startCrop.y - ny);
          c.y = ny;
        }
      }
      vsState.crop = c;
      applyBoxCss();
    }

    function onEnd() {
      if (!mode) return;
      mode = '';
      runMatch(true);
    }

    box.addEventListener('touchstart', function (e) {
      if (!e.touches || !e.touches[0]) return;
      e.stopPropagation();
      onStart(e.touches[0].clientX, e.touches[0].clientY, e.target);
    }, { passive: true });
    box.addEventListener('touchmove', function (e) {
      if (!mode || !e.touches || !e.touches[0]) return;
      if (e.cancelable) e.preventDefault();
      onMove(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });
    box.addEventListener('touchend', onEnd, { passive: true });

    box.addEventListener('mousedown', function (e) {
      e.preventDefault();
      onStart(e.clientX, e.clientY, e.target);
    });
    d.addEventListener('mousemove', function (e) { if (mode) onMove(e.clientX, e.clientY); });
    d.addEventListener('mouseup', onEnd);
  }

  function closeSheet() {
    vsState.searchToken++;
    var sheet = d.getElementById('tdAliVsSheet');
    if (sheet) sheet.style.display = 'none';
    d.body.style.overflow = '';
  }

  function renderResults() {
    var body = d.getElementById('tdAliResultsBody');
    var countEl = d.getElementById('tdAliCountText');
    if (!body) return;

    var list = vsState.ranked.slice();
    if (vsState.filter === 'color') {
      list = list.filter(function (x) { return x.hasSig && x.dist < 0.38; });
      if (!list.length) list = vsState.ranked.slice(0, 8);
    } else if (vsState.filter === 'shape') {
      list = list.filter(function (x) { return x.hasSig && x.dist < 0.42; });
      if (!list.length) list = vsState.ranked.slice(0, 8);
    }

    if (vsState.sort === 'price_asc') {
      list.sort(function (a, b) {
        var pa = Number(a.prod.priceUsd || 0) * (1 - Number(a.prod.discount || 0) / 100);
        var pb = Number(b.prod.priceUsd || 0) * (1 - Number(b.prod.discount || 0) / 100);
        return pa - pb;
      });
    } else if (vsState.sort === 'price_desc') {
      list.sort(function (a, b) {
        var pa = Number(a.prod.priceUsd || 0) * (1 - Number(a.prod.discount || 0) / 100);
        var pb = Number(b.prod.priceUsd || 0) * (1 - Number(b.prod.discount || 0) / 100);
        return pb - pa;
      });
    }

    var picks = list.slice(0, 18);
    if (countEl) countEl.textContent = picks.length + ' نتيجة';

    if (!picks.length) {
      body.innerHTML = '<div style="text-align:center;padding:36px 16px;font-size:12.5px;font-weight:800;color:#64748b;">لا توجد منتجات مطابقة حالياً — اضغط «طلب توفير الموديل» لإرسال الصورة للإدارة.</div>';
      return;
    }

    var bestDist = vsState.ranked[0] ? vsState.ranked[0].dist : 1;
    var notice = (vsState.sort === 'best' && bestDist > 0.38)
      ? '<div style="margin-bottom:10px;padding:9px 12px;border-radius:12px;background:#fffbeb;border:1px solid #fde68a;color:#92400e;font-size:11.5px;font-weight:800;">💡 لم نجد نفس القطعة بالضبط — إليك أقرب الموديلات في المتجر، أو اطلب توفيرها عبر الدردشة.</div>'
      : '';

    body.innerHTML = notice +
      '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">' +
      picks.map(function (item, i) {
        var p = item.prod;
        var img = item.matchedUrl || p.image || (Array.isArray(p.images) && p.images[0]) || '';
        var isTop = vsState.sort === 'best' && item.hasSig && (i === 0 || item.dist <= bestDist + 0.025) && item.dist < 0.26;
        var badge = isTop
          ? '<span style="position:absolute;top:7px;right:7px;background:#0f766e;color:#fff;font-size:10px;font-weight:900;padding:2px 8px;border-radius:99px;z-index:2;">الأقرب لصورتك</span>'
          : '';
        return '<button type="button" data-vs-pid="' + esc(p.id) + '" data-vs-url="' + esc(img) + '" style="background:#fff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;text-align:right;cursor:pointer;display:flex;flex-direction:column;padding:0;box-shadow:0 2px 8px rgba(0,0,0,0.04);">' +
          '<div style="position:relative;width:100%;height:170px;background:#f1f5f9;">' +
            badge +
            '<img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" />' +
          '</div>' +
          '<div style="padding:8px 9px;width:100%;">' +
            '<div style="font-size:12px;font-weight:800;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(p.name) + '</div>' +
            '<div style="font-size:12.5px;font-weight:900;color:#0f766e;margin-top:3px;">' + esc(fmtPrice(p)) + '</div>' +
          '</div>' +
        '</button>';
      }).join('') +
      '</div>';
  }

  function runMatch(isRefine) {
    if (!vsState.imgEl || !global.TDVM) return;
    var token = ++vsState.searchToken;
    var statusEl = d.getElementById('tdAliStatusText');
    var prods = (global.state && Array.isArray(global.state.products)) ? global.state.products.filter(Boolean) : [];
    var t0 = Date.now();

    var querySig = global.TDVM.extractFromImage(vsState.imgEl, vsState.crop);

    // Instant local pass from cached signatures (<20ms)
    var cachedRanked = global.TDVM.rankCachedSync(querySig, prods);
    var cachedHits = cachedRanked.filter(function (x) { return x.hasSig; }).length;

    if (isRefine && cachedHits >= Math.min(8, prods.length)) {
      vsState.ranked = cachedRanked;
      if (statusEl) statusEl.textContent = '✓ تم تحديث النتائج حسب التحديد';
      renderResults();
      return;
    }

    if (cachedHits > 0 && isRefine) {
      vsState.ranked = cachedRanked;
      renderResults();
    }

    if (statusEl) statusEl.textContent = isRefine ? 'جارٍ مطابقة الجزء المحدّد...' : 'جارٍ فحص اللون والشكل...';

    global.TDVM.rankProducts(querySig, prods, {
      concurrency: 10,
      maxWaitMs: 3600,
      onProgress: function (partialRanked, info) {
        if (token !== vsState.searchToken) return;
        if (partialRanked && partialRanked.length) {
          vsState.ranked = partialRanked;
          renderResults();
          if (info && info.final && statusEl) {
            var secF = ((Date.now() - t0) / 1000).toFixed(1);
            statusEl.textContent = '✓ اكتمل فحص كل الألوان (' + secF + ' ث)';
          }
        }
      }
    }).then(function (ranked) {
      if (token !== vsState.searchToken) return;
      vsState.ranked = ranked;
      var sec = ((Date.now() - t0) / 1000).toFixed(1);
      if (statusEl) statusEl.textContent = '✓ النتائج جاهزة خلال ' + sec + ' ث';
      renderResults();
    });
  }

  function handleSelectedFile(file) {
    if (!file) return;
    if (typeof global.tdCloseFullSearch === 'function') global.tdCloseFullSearch();
    var sheet = ensureSheet();
    sheet.style.display = 'flex';
    d.body.style.overflow = 'hidden';

    var body = d.getElementById('tdAliResultsBody');
    var statusEl = d.getElementById('tdAliStatusText');
    if (statusEl) statusEl.textContent = 'جارٍ تجهيز الصورة...';
    if (body) body.innerHTML = '<div style="text-align:center;padding:42px 16px;font-size:13px;font-weight:800;color:#0f766e;">⏳ جارٍ تحليل الألوان والقصّة...</div>';

    var reader = new FileReader();
    reader.onload = function (ev) {
      var raw = String((ev && ev.target && ev.target.result) || '');
      if (!raw) return;
      compressDataUrl(raw, 640, function (compUrl, loadedImg) {
        vsState.dataUrl = compUrl || raw;
        vsState.imgEl = loadedImg;
        vsState.crop = { x: 0.05, y: 0.05, w: 0.90, h: 0.90 };
        vsState.sort = 'best';
        vsState.filter = 'all';

        var prevImg = d.getElementById('tdAliPreviewImg');
        if (prevImg) prevImg.src = vsState.dataUrl;
        var box = d.getElementById('tdAliCropBox');
        if (box) { box.style.left = '5%'; box.style.top = '5%'; box.style.width = '90%'; box.style.height = '90%'; }

        saveHistory(vsState.dataUrl);
        runMatch(false);
      });
    };
    reader.readAsDataURL(file);
  }

  function bindFileInput() {
    var inp = d.getElementById('tdVisualFileInp');
    if (!inp || inp.dataset.tdVsBound) return;
    inp.dataset.tdVsBound = '1';
    inp.addEventListener('change', function () {
      var file = inp.files && inp.files[0];
      try { inp.value = ''; } catch (_) {}
      if (file) handleSelectedFile(file);
    });
  }

  global.tdOpenVisualSearch = function () {
    bindFileInput();
    var inp = d.getElementById('tdVisualFileInp');
    if (inp) {
      try { inp.click(); } catch (_) {}
    }
  };
  global.tdCloseVisualSearch = closeSheet;
  global.tdCloseVsPage = closeSheet;

  if (d.readyState === 'loading') {
    d.addEventListener('DOMContentLoaded', bindFileInput, { once: true });
  } else {
    bindFileInput();
  }
})(typeof window !== 'undefined' ? window : globalThis);
