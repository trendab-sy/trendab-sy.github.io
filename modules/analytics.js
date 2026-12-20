/* TrendAB Module: Privacy-clean 3-counter Store Analytics (v493)
   Tracks ONLY: product views (deduped per session), add-to-cart, zero-result searches.
   Zero cookies, zero PII, silent fail-safe, disabled in ?preview=1. */
(function () {
  "use strict";
  var RTDB = 'https://bushra-online-4f2d7-default-rtdb.firebaseio.com';
// --- Privacy-clean 3-counter analytics (no cookies, no PII, silent fail-safe) ---
  var isPreview = /[?&]preview=1/.test(location.search);
  if (isPreview) return;

  function safeKey(s) {
    return String(s || '').trim().toLowerCase()
      .replace(/[.#$\[\]\/\\]/g, '_')
      .replace(/\s+/g, '_')
      .slice(0, 64);
  }
  function inc(path) {
    try {
      if (navigator.onLine === false) return;
      var payload = JSON.stringify({ '.sv': { increment: 1 } });
      fetch(RTDB + path + '.json', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: payload, keepalive: true }).catch(function () {});
    } catch (_) {}
  }
  function incSearch(q) {
    try {
      if (navigator.onLine === false) return;
      var clean = String(q || '').trim().slice(0, 60);
      var k = safeKey(clean);
      if (!k || k.length < 2) return;
      var payload = JSON.stringify({ q: clean, count: { '.sv': { increment: 1 } }, lastAt: Date.now() });
      fetch(RTDB + '/analytics/missedSearches/' + encodeURIComponent(k) + '.json', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: payload, keepalive: true }).catch(function () {});
    } catch (_) {}
  }

  function hookViewsAndCarts() {
    try {
      if (typeof window.openProductModal === 'function' && !window.openProductModal.__tdStatHook) {
        var origOpen = window.openProductModal;
        var wrappedOpen = function (pid) {
          try {
            var id = (pid && typeof pid === 'object') ? pid.id : pid;
            var k = safeKey(id);
            if (k) {
              var sk = 'td_sv_' + k;
              if (!sessionStorage.getItem(sk)) {
                sessionStorage.setItem(sk, '1');
                inc('/analytics/views/' + encodeURIComponent(k));
              }
            }
          } catch (_) {}
          return origOpen.apply(this, arguments);
        };
        wrappedOpen.__tdStatHook = true;
        window.openProductModal = wrappedOpen;
      }
      if (typeof window.addToCart === 'function' && !window.addToCart.__tdStatHook) {
        var origCart = window.addToCart;
        var wrappedCart = function () {
          try {
            var p = window.selectedModalProduct;
            var k = p && safeKey(p.id);
            if (k) inc('/analytics/carts/' + encodeURIComponent(k));
          } catch (_) {}
          return origCart.apply(this, arguments);
        };
        wrappedCart.__tdStatHook = true;
        window.addToCart = wrappedCart;
      }
    } catch (_) {}
  }

  var searchTimer = null;
  var lastMissed = '';
  function bindSearchMiss() {
    ['searchInput', 'tdFullSearchInput'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || el.__tdMissBound) return;
      el.__tdMissBound = true;
      el.addEventListener('input', function () {
        clearTimeout(searchTimer);
        var val = String(el.value || '').trim();
        if (val.length < 2) return;
        searchTimer = setTimeout(function () {
          try {
            var list = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
            if (!list.length) return;
            var q = val.toLowerCase();
            var found = list.some(function (p) {
              if (!p) return false;
              var hay = [p.name, p.brand, p.category, p.subCategory, p.desc].join(' ').toLowerCase();
              return hay.indexOf(q) >= 0;
            });
            if (!found && val.toLowerCase() !== lastMissed) {
              lastMissed = val.toLowerCase();
              incSearch(val);
            }
          } catch (_) {}
        }, 1600);
      }, { passive: true });
    });
  }

  function init() { hookViewsAndCarts(); bindSearchMiss(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  setTimeout(init, 1200);
  setTimeout(init, 3000);
})();
