/* === TrendAB v647 ===
   ١) لما apiBase فاضي أو غير صالح: نداءات الطلب وحالة الطلب تروح على عامل الذكاء
      https://trendab-ai.trendab-store.workers.dev بنفس العقد (/api/create-order, /api/order-status).
      بلا أي مساس بـstoreConfig أو فايربيس.
   ٢) رسائل فشل الطلب: فرق واضح بين فشل شبكة حقيقي وفشل من الخادم (تعديل نصّي بـcore-01-base.js).
   ٣) وقف رجفة الشارة: v645 ما بتتنازع مع v646 على مكان الشارة.
   ٤) احتواء احتمال WebView: لو انسدّت الصفحة بعد الرجوع، منشيل أقفال المودال العالقة.
   ٥) منع تحديث الصفحة إلا بالرئيسية ومن أعلى الصفحة. */
(function () {
  'use strict';

  var API_FALLBACK = 'https://trendab-ai.trendab-store.workers.dev';
  var API_PATHS = ['/api/create-order', '/api/order-status'];

  /* ---------- ١) وجهة نداءات الطلب ---------- */
  function configBase() {
    try {
      var c = window.state && window.state.storeConfig && window.state.storeConfig.apiBase;
      var v = c && String(c).trim();
      return v && /^https:\/\//i.test(v) ? v.replace(/\/$/, '') : '';
    } catch (_) { return ''; }
  }

  function rewriteApi(url) {
    var u;
    try { u = new URL(url, location.href); } catch (_) { return ''; }
    if (API_PATHS.indexOf(u.pathname) === -1) return '';
    var base = configBase();
    if (base && u.origin !== location.origin) return '';   /* apiBase صالح: خليه */
    return API_FALLBACK + u.pathname + u.search;
  }

  function installFetch() {
    if (window.__td647Fetch || typeof window.fetch !== 'function') return;
    window.__td647Fetch = 1;
    var orig = window.fetch;
    window.fetch = function (input, init) {
      try {
        if (typeof input === 'string') {
          var t = rewriteApi(input);
          if (t) input = t;
        } else if (input && typeof input.url === 'string') {
          var t2 = rewriteApi(input.url);
          if (t2) input = new Request(t2, input);
        }
      } catch (_) {}
      return orig.call(this, input, init);
    };
    window.TD_API_FALLBACK = API_FALLBACK;
  }

  window.td647Api = function () {
    var base = configBase();
    return { apiBase: base || null, fallback: API_FALLBACK, usesFallback: !base };
  };

  /* ---------- ٤) أقفال المودال العالقة (احتمال WebView) ---------- */
  var LOCKS = ['td-modal-lock', 'td-overlay-open', 'td-cats-lock', 'td-ext-modal-open', 'td-succ-lock'];

  function overlayOpen() {
    var ids = ['productModal', 'allCatsModal'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && getComputedStyle(el).display !== 'none') return true;
    }
    var open = document.querySelector('.td-ext-modal, [data-td-overlay-open="1"]');
    if (open && getComputedStyle(open).display !== 'none') return true;
    return false;
  }

  function healLocks() {
    if (overlayOpen()) return;
    var b = document.body;
    for (var i = 0; i < LOCKS.length; i++) {
      if (b.classList.contains(LOCKS[i])) b.classList.remove(LOCKS[i]);
    }
    if (b.style.overflow === 'hidden' || getComputedStyle(b).overflowY === 'hidden') b.style.overflow = '';
  }

  /* ---------- ٥) حارس التحديث ---------- */
  function activeTab() {
    var el = document.querySelector('.tab-panel.active');
    return el ? (el.id || '') : '';
  }
  function atTop() { return (window.scrollY || window.pageYOffset || 0) <= 0; }

  var touchFromTop = true;
  function markTouch() { touchFromTop = atTop(); }

  function reloadAllowed() {
    if (activeTab() !== 'tab-shop') return false;   /* الرئيسية فقط */
    if (overlayOpen()) return false;
    if (!atTop()) return false;
    return !!touchFromTop;
  }

  function installReloadGuard() {
    if (window.__td647ReloadGuard) return;
    window.__td647ReloadGuard = 1;
    var orig = window.reloadPage;
    window.reloadPage = function () {
      if (!reloadAllowed()) return false;
      if (typeof orig === 'function') return orig.apply(this, arguments);
      location.reload();
      return true;
    };
    window.td647ReloadAllowed = reloadAllowed;
  }

  function boot() {
    installFetch();
    installReloadGuard();
    healLocks();
    try {
      document.addEventListener('touchstart', markTouch, { passive: true, capture: true });
      document.addEventListener('mousedown', markTouch, { passive: true, capture: true });
    } catch (_) {
      document.addEventListener('touchstart', markTouch, true);
    }
    window.addEventListener('popstate', function () { setTimeout(healLocks, 60); });
    window.addEventListener('pageshow', function () { setTimeout(healLocks, 60); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) healLocks(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { setTimeout(boot, 150); });

  var n = 0;
  var iv = setInterval(function () { installReloadGuard(); healLocks(); if (++n > 12) clearInterval(iv); }, 500);
})();
