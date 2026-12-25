/* TrendAB v655 — إصلاحات مؤكدة من الفحص الشامل.
   كل شي إضافي: ما في حذف ميزة، وما في تغيير لأسماء الفئات أو لشارة «بالطلب».
   المحاور: أسهم المعرض، عدّاد البحث، عدّادات السلة الموحّدة، ترتيب فحص الطلب،
   لوحة الإشعارات، نافذة الفئات، رابط APK، شام كاش، «SHIEN»، مودال النجاح. */
(function () {
  'use strict';
  if (window.__td655) return;
  window.__td655 = 1;

  var APK_FALLBACK = 'https://trendab-push.trendab-store.workers.dev/TrendAB.apk';

  function q(id) { return document.getElementById(id); }
  function onCapture(ev, sel, fn) {
    document.addEventListener(ev, function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var hit = t.closest(sel);
      if (hit) fn(e, hit);
    }, true);
  }
  function toast(msg) {
    try { if (typeof window.showToast === 'function') { window.showToast(msg); return; } } catch (_) {}
  }
  function cartList() {
    try { return (window.state && Array.isArray(window.state.cart)) ? window.state.cart : []; } catch (_) { return []; }
  }
  function isGlobalItem(x) {
    if (!x) return false;
    try { if (typeof window.tdIsGlobalCartItem === 'function') return !!window.tdIsGlobalCartItem(x); } catch (_) {}
    return x.origin === 'global' || x.isLocal === false || x.isGlobal === true || x.imported === true;
  }

  /* ================= 1) أسهم معرض الصور داخل نافذة المنتج ================= */
  function galleryArrows() {
    var track = q('modalGalleryTrack');
    var prev = q('modalPrevImgBtn');
    var next = q('modalNextImgBtn');
    if (!prev || !next) return;
    var n = track ? track.querySelectorAll('img').length : 0;
    var show = n > 1;
    [prev, next].forEach(function (b) {
      try {
        b.style.setProperty('display', show ? 'flex' : 'none', 'important');
        b.style.setProperty('width', '42px', 'important');
        b.style.setProperty('height', '42px', 'important');
      } catch (_) {}
      if (!b.getAttribute('aria-label')) {
        b.setAttribute('aria-label', b === prev ? 'الصورة السابقة' : 'الصورة التالية');
      }
    });
  }
  function watchGallery() {
    var track = q('modalGalleryTrack');
    if (track && !track.__td655) {
      track.__td655 = 1;
      try {
        new MutationObserver(function () { setTimeout(galleryArrows, 60); })
          .observe(track, { childList: true, subtree: true });
      } catch (_) {}
    }
    galleryArrows();
  }

  /* ================= 2) عدّاد نتائج البحث ================= */
  function searchCardCount() {
    var g = q('tsrGrid');
    if (!g) return -1;
    return g.querySelectorAll('.tsr-card, .td-fs-card, .pc, [data-pid], [data-srpid], article').length;
  }
  function fixSearchLabel() {
    var el = q('tsrCountLabel');
    var g = q('tsrGrid');
    if (!el || !g) return;
    if (q('tsrEditFilterBtn')) return; /* وضع التصفية إله عدّاده الخاص */
    var n = searchCardCount();
    if (n < 0) return;
    var input = q('tsrInput');
    var query = input ? String(input.value || '').replace(/\s+/g, ' ').trim() : '';
    var cur = String(el.textContent || '').replace(/\s+/g, ' ').trim();
    var want;
    if (query) want = 'نتائج «' + query + '» (' + n + ' منتج)';
    else if (/كل المنتجات/.test(cur)) want = 'كل المنتجات (' + n + ' منتج)';
    else want = 'نتائج البحث (' + n + ' منتج)';
    if (cur !== want) el.textContent = want;
  }
  function watchSearchResults() {
    var m = q('trendabSearchResultsModal');
    if (!m) return;
    if (!m.__td655) {
      m.__td655 = 1;
      var timer = null;
      try {
        new MutationObserver(function () {
          if (timer) return;
          timer = setTimeout(function () { timer = null; fixSearchLabel(); }, 40);
        }).observe(m, { childList: true, subtree: true, characterData: true });
      } catch (_) {}
    }
    fixSearchLabel();
  }

  /* ================= 3) عدّادات السلة: رقم واحد صحيح بكل مكان ================= */
  function cartQty() {
    var c = cartList();
    var n = 0;
    for (var i = 0; i < c.length; i++) {
      var it = c[i];
      if (!it) continue;
      var qty = Number(it.qty);
      n += (isFinite(qty) && qty > 0) ? qty : 1;
    }
    return n;
  }
  function syncCartBadges() {
    var n = cartQty();
    var label = n > 99 ? '99+' : String(n);
    var mob = q('cartBadge');
    var desk = q('hdrDesktopCartBadge');
    var uni = q('tdUniCartBadge');
    if (mob) {
      if (mob.textContent !== label) mob.textContent = label;
      mob.classList.toggle('hidden', n <= 0);
    }
    if (desk) {
      if (desk.textContent !== label) desk.textContent = label;
      desk.classList.toggle('hidden', n <= 0);
    }
    if (uni) {
      if (uni.textContent !== label) uni.textContent = label;
      uni.style.display = n > 0 ? 'flex' : 'none';
    }
    var selBar = q('tdCartSelBar');
    if (selBar) {
      var sp = selBar.querySelector('#tdCartSelectAll span:last-child');
      if (sp) {
        var want = 'تحديد الكل (' + n + ')';
        if (String(sp.textContent || '').trim() !== want) sp.textContent = want;
      }
    }
    var topBtn = q('tdCartSelectAllBtn');
    if (topBtn && String(topBtn.textContent || '').indexOf('إلغاء') !== 0) {
      var w2 = 'تحديد الكل (' + n + ')';
      if (String(topBtn.textContent || '').trim() !== w2) topBtn.textContent = w2;
    }
    document.body.classList.toggle('td-cart-empty', n <= 0);
  }
  function watchCart() {
    syncCartBadges();
    var box = q('cartItemsContainer');
    if (box && !box.__td655) {
      box.__td655 = 1;
      try {
        new MutationObserver(function () { setTimeout(syncCartBadges, 30); })
          .observe(box, { childList: true, subtree: true });
      } catch (_) {}
    }
  }
  function wrapCartFns() {
    ['addToCart', 'removeFromCart', 'removeCartItem', 'updateQty', 'changeQty', 'increaseQty', 'decreaseQty', 'clearCart', 'renderCart', 'toggleCartItemSelect', 'selectAllCart'].forEach(function (fn) {
      var orig = window[fn];
      if (typeof orig !== 'function' || orig.__td655) return;
      var wrapped = function () {
        var r = orig.apply(this, arguments);
        setTimeout(function () { syncCartBadges(); syncShamCash(); }, 30);
        return r;
      };
      wrapped.__td655 = 1;
      window[fn] = wrapped;
    });
  }

  /* ================= 4) شام كاش: ما بيختفي بالغلط ================= */
  function syncShamCash() {
    try { if (typeof window.tdSyncShamCashAvailability === 'function') window.tdSyncShamCashAvailability(); } catch (_) {}
    var sel = cartList().filter(function (x) { return x && x.selected !== false; });
    var allGlobal = sel.length > 0 && sel.every(isGlobalItem);
    var btn = q('tdOpenShamCashPageBtn');
    if (btn) btn.classList.toggle('hidden', !allGlobal);
    var opt = q('tdCoPayShamCash');
    if (opt) opt.style.display = allGlobal ? 'flex' : 'none';
  }

  /* ================= 5) ترتيب فحص الطلب: الهاتف قبل الشروط ================= */
  function phoneDigits() {
    var p = q('custPhone');
    return p ? String(p.value || '').replace(/\D/g, '') : '';
  }
  function clearTermsError() {
    var wrap = q('tdCartTermsWrap');
    var err = q('tdCartTermsErr');
    if (wrap) { wrap.style.borderColor = '#e7e5e4'; wrap.style.background = '#fafaf9'; }
    if (err) err.style.display = 'none';
  }
  window.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var btn = t.closest('#submitWhatsappOrderBtn, #submitInAppOrderBtn, #tdOpenShamCashPageBtn');
    if (!btn) return;
    var phone = q('custPhone');
    if (!phone) return;
    var digits = phoneDigits();
    if (digits.length >= 7) {
      phone.classList.remove('td655-phone-err');
      return;
    }
    ev.preventDefault();
    ev.stopPropagation();
    if (typeof ev.stopImmediatePropagation === 'function') ev.stopImmediatePropagation();
    phone.classList.add('td655-phone-err');
    clearTermsError();
    try { phone.focus(); } catch (_) {}
    toast('أدخل رقم هاتف صحيح (7 أرقام على الأقل) قبل تأكيد الطلب.');
  }, true);
  onCapture('input', '#custPhone', function () {
    var p = q('custPhone');
    if (!p) return;
    if (phoneDigits().length >= 7) p.classList.remove('td655-phone-err');
  });

  /* ================= 6) لوحة الإشعارات: قفل بالضغط خارجها وبـ Esc ================= */
  function closeNotifs() {
    var m = q('custNotifModal');
    if (!m) return false;
    if (m.classList.contains('hidden') && getComputedStyle(m).display === 'none') return false;
    m.classList.add('hidden');
    m.classList.remove('flex');
    return true;
  }
  onCapture('click', '#custNotifModal', function (ev, el) {
    if (ev.target === el) closeNotifs();
  });

  /* ================= 7) نافذة الفئات: رجوع بضغطة وحدة + Esc ================= */
  function catsOpen() {
    var m = q('allCatsModal');
    return !!m && getComputedStyle(m).display !== 'none';
  }
  function catsSig() {
    var b = q('allCatsModalBody');
    if (!b) return '';
    var f = b.firstElementChild;
    return String(b.innerHTML.length) + '|' + (f ? f.className : '') + '|' + b.querySelectorAll('[data-td632-pid]').length;
  }
  onCapture('click', '#tdCatsBackBtn', function () {
    if (!catsOpen()) return;
    var before = catsSig();
    setTimeout(function () {
      if (!catsOpen()) return;              /* انسكّرت — تمام */
      if (catsSig() !== before) return;     /* صار تغيير مستوى — تمام */
      var root = document.querySelector('#allCatsModalBody .td632-r');
      if (root) {
        if (typeof window.closeAllCatsModal === 'function') window.closeAllCatsModal();
      } else if (typeof window.tdCatsBackAction === 'function') {
        window.tdCatsBackAction();
      }
    }, 220);
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape' && ev.key !== 'Esc') return;
    var pm = q('productModal');
    if (pm && !pm.classList.contains('hidden') && getComputedStyle(pm).display !== 'none') {
      return; /* نافذة المنتج إلها معالجها الخاص */
    }
    if (closeNotifs()) { ev.preventDefault(); return; }
    if (catsOpen()) {
      ev.preventDefault();
      if (typeof window.closeAllCatsModal === 'function') window.closeAllCatsModal();
    }
  });

  /* ================= 8) تحميل التطبيق APK: تنزيل حقيقي ================= */
  function apkUrl() {
    var a = q('tdBrowserAppDownloadBtn');
    var u = a ? String(a.getAttribute('href') || '') : '';
    if (!/\.apk(\?|$)/i.test(u)) u = APK_FALLBACK;
    return u;
  }
  function downloadApk(ev) {
    ev.preventDefault();
    var url = apkUrl();
    toast('جارٍ تجهيز ملف التطبيق…');
    fetch(url, { mode: 'cors', cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.blob();
      })
      .then(function (b) {
        var blob = new Blob([b], { type: 'application/vnd.android.package-archive' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'TrendAB.apk';
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        setTimeout(function () {
          try { URL.revokeObjectURL(a.href); } catch (_) {}
          a.remove();
        }, 5000);
      })
      .catch(function () {
        try { window.open(url, '_blank', 'noopener'); } catch (_) {}
      });
  }
  onCapture('click', '#tdBrowserAppDownloadBtn, #apkDownloadFooterBtn, #tdAppUpdateDownloadBtn', downloadApk);
  function fixApkHrefs() {
    var url = apkUrl();
    ['apkDownloadFooterBtn', 'tdAppUpdateDownloadBtn'].forEach(function (id) {
      var e = q(id);
      if (!e) return;
      var h = String(e.getAttribute('href') || '');
      if (!/\.apk(\?|$)/i.test(h)) e.setAttribute('href', url);
    });
  }

  /* ================= 9) مودال نجاح الطلب: معتم وواضح ================= */
  function ensureSuccessModal() {
    var m = q('tdOrderSuccessModal');
    if (!m) return;
    if (!m.classList.contains('td-open')) return;
    try {
      m.style.setProperty('display', 'flex', 'important');
      m.style.setProperty('background', 'rgba(12,10,9,0.72)', 'important');
      var sheet = m.querySelector('.td-succ-sheet');
      if (sheet) {
        sheet.style.setProperty('opacity', '1', 'important');
        var dark = document.documentElement.getAttribute('data-theme') === 'dark' || document.body.classList.contains('dark');
        sheet.style.setProperty('background', dark ? '#111827' : '#ffffff', 'important');
      }
    } catch (_) {}
  }
  function watchSuccessModal() {
    var m = q('tdOrderSuccessModal');
    if (!m || m.__td655) return;
    m.__td655 = 1;
    try {
      new MutationObserver(ensureSuccessModal).observe(m, { attributes: true, attributeFilter: ['class', 'style'] });
    } catch (_) {}
  }

  /* ================= 10) «SHIEN» ← «SHEIN» ================= */
  function fixShien(root) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var node, count = 0;
    while ((node = walker.nextNode())) {
      var p = node.parentNode;
      if (!p) continue;
      var tag = p.nodeName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'INPUT') continue;
      var v = node.nodeValue;
      if (v && /SHIEN/i.test(v)) {
        node.nodeValue = v.replace(/SHIEN/gi, 'SHEIN');
        count++;
      }
    }
    return count;
  }

  /* ================= تشغيل ================= */
  function pass() {
    watchGallery();
    watchSearchResults();
    watchCart();
    syncShamCash();
    fixApkHrefs();
    watchSuccessModal();
    ensureSuccessModal();
  }

  function boot() {
    wrapCartFns();
    pass();
    fixShien(document.body);
    /* إعادة المحاولة بعد ما ترندر البيانات */
    [400, 1200, 2600].forEach(function (ms) {
      setTimeout(function () {
        pass();
        fixShien(document.body);
      }, ms);
    });
    /* عند فتح السلة أو إتمام الطلب أو البحث */
    onCapture('click', '#navCartBtn, #hdrDesktopCartBtn, #tdUniCartBtn, [data-tab="tab-cart"], #tdCartProceedBtn', function () {
      setTimeout(function () { syncCartBadges(); syncShamCash(); }, 120);
      setTimeout(function () { syncCartBadges(); syncShamCash(); }, 600);
    });
    onCapture('click', '.trendab-search-submit, #tsrGoBtn, #tsrCloseBtn', function () {
      [80, 300, 800].forEach(function (ms) { setTimeout(fixSearchLabel, ms); });
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') {
        var t = ev.target;
        if (t && t.id === 'searchInput') [80, 300, 800].forEach(function (ms) { setTimeout(fixSearchLabel, ms); });
      }
    }, true);
    /* مراقب عام: يلتقط إنشاء نوافذ جديدة ويشغّل الإصلاحات */
    try {
      var pending = null;
      new MutationObserver(function () {
        if (pending) return;
        pending = setTimeout(function () {
          pending = null;
          watchSearchResults();
          watchCart();
          watchGallery();
          watchSuccessModal();
          fixShien(document.body);
        }, 250);
      }).observe(document.body, { childList: true, subtree: true });
    } catch (_) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
