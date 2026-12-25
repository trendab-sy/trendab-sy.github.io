/* === TrendAB v637 — deep-link + cart total + deals/search polish (additive only) === */
(function () {
  'use strict';

  /* ---------- 1) small ‹ arrow on every "عرض الكل" pill ---------- */
  function addArrows() {
    var list = document.querySelectorAll('.td636-all');
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      if (b.querySelector('.td637-arr')) continue;
      var s = document.createElement('span');
      s.className = 'td637-arr';
      s.setAttribute('aria-hidden', 'true');
      s.textContent = '\u2039';
      b.appendChild(s);
    }
  }
  var mo = null;
  function watchArrows() {
    addArrows();
    try {
      if (!mo && window.MutationObserver && document.body) {
        mo = new MutationObserver(function () { addArrows(); });
        mo.observe(document.body, { childList: true, subtree: true });
      }
    } catch (_) {}
  }

  /* ---------- 2) deep link /p/<id>/ -> /?p=<id> (backup; <head> does it first) ---------- */
  function normalizeDeepLink() {
    var m = /^\/p\/([^\/]+)\/?$/.exec(location.pathname || '');
    if (!m) return false;
    var id = m[1];
    try { id = decodeURIComponent(id); } catch (_) {}
    location.replace('/?p=' + encodeURIComponent(id));
    return true;
  }

  /* ---------- 3) cart total must equal the sum of the visible row prices ---------- */
  function patchCartTotals() {
    if (typeof window.tdFormatCartTotals !== 'function' || window.tdFormatCartTotals.__v637) return;
    var orig = window.tdFormatCartTotals;
    var fixed = function (cart, disc) {
      try {
        var r = Number(disc) > 0 ? Math.max(0, 1 - Number(disc) / 100) : 1, lS = 0, gS = 0;
        (cart || []).forEach(function (it) {
          var qty = Math.max(1, Number(it.qty || 1));
          var isG = (typeof window.tdIsGlobalCartItem === 'function') ? window.tdIsGlobalCartItem(it) : false;
          var rt = isG ? window.tdGetGlobalRate() : window.tdGetLocalRate();
          var unit = window.tdRoundSyp(Number(it.priceUsd || 0) * rt);
          if (r < 1) unit = window.tdRoundSyp(unit * r);
          var line = unit * qty;
          if (isG) gS += line; else lS += line;
        });
        var tot = lS + gS;
        return { primary: tot.toLocaleString('en-US') + ' ل.س', secondary: '', oldSyp: '' };
      } catch (_) { return orig.apply(window, arguments); }
    };
    fixed.__v637 = true;
    window.tdFormatCartTotals = fixed;
  }

  /* a card counts as shown when it is not hidden by the deals filter (display:none on the card) */
  function shownCards(grid) {
    var n = 0;
    if (!grid) return n;
    var cs = grid.querySelectorAll('[data-pid]');
    for (var i = 0; i < cs.length; i++) {
      if (window.getComputedStyle(cs[i]).display !== 'none') n++;
    }
    return n;
  }

  /* ---------- 4) deals tab: honest layout, no empty-looking section ---------- */
  function dealsPolish() {
    var grid = document.getElementById('productGrid');
    if (!grid) return;
    var on = !!window._dealsOnlyFilter;
    var cards = grid.querySelectorAll('[data-pid]');
    var vis = shownCards(grid);
    if (on && vis > 0 && vis <= 2) grid.classList.add('td637-deals-sparse');
    else grid.classList.remove('td637-deals-sparse');
    var note = document.getElementById('td637DealsNote');
    var rendered = cards.length > 0;
    if (on && rendered && vis === 0) {
      if (!note) {
        note = document.createElement('div');
        note.id = 'td637DealsNote';
        note.className = 'td637-deals-note';
        note.innerHTML = '<span>ما في تخفيضات فعّالة حالياً.</span><button type="button" class="td637-note-btn">تصفّح كل المنتجات</button>';
        note.querySelector('.td637-note-btn').addEventListener('click', function () {
          if (typeof window.goToStoreHome === 'function') window.goToStoreHome();
        });
        (grid.parentNode || grid).insertBefore(note, grid);
      }
    } else if (note) {
      note.parentNode && note.parentNode.removeChild(note);
    }
  }

  /* ---------- 6) cart rows must show unit x qty, the same number the total adds up ---------- */
  function fixCartRows() {
    var box = document.getElementById('cartItemsContainer');
    if (!box) return;
    var cart = (window.state && window.state.cart) || [];
    if (!cart.length || typeof window.formatSyp !== 'function') return;
    for (var i = 0; i < cart.length; i++) {
      var it = cart[i];
      var qty = Math.max(1, Number(it.qty || 1));
      if (qty < 2) continue;
      var isG = (typeof window.tdIsGlobalCartItem === 'function') ? window.tdIsGlobalCartItem(it) : false;
      var rt = isG ? window.tdGetGlobalRate() : window.tdGetLocalRate();
      var oldTxt = window.formatSyp(Number(it.priceUsd || 0) * qty, isG);
      var unit = window.tdRoundSyp(Number(it.priceUsd || 0) * rt);
      var newTxt = (unit * qty).toLocaleString('en-US') + ' ل.س';
      if (!oldTxt || oldTxt === newTxt) continue;
      var walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, null);
      var n;
      while ((n = walker.nextNode())) {
        if (n.nodeValue && n.nodeValue.indexOf(oldTxt) >= 0) {
          n.nodeValue = n.nodeValue.split(oldTxt).join(newTxt);
        }
      }
    }
  }

  /* ---------- 5) clearing a no-result search must bring the grid back ---------- */
  function searchGuard() {
    var inp = document.getElementById('searchInput');
    if (!inp || inp.__v637) return;
    inp.__v637 = 1;
    var t = null;
    inp.addEventListener('input', function () {
      clearTimeout(t);
      t = setTimeout(function () {
        var q = String(inp.value || '').trim();
        if (q) return;
        var grid = document.getElementById('productGrid');
        var shown = shownCards(grid);
        if (shown === 0 && typeof window.goToStoreHome === 'function') {
          try { window.goToStoreHome(); } catch (_) {}
        }
      }, 420);
    }, true);

    /* the search results live in their own modal: closing it must restore the shop grid */
    document.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      if (!t.closest('#tsrCloseBtn, .tsr-backdrop')) return;
      setTimeout(function () {
        var grid = document.getElementById('productGrid');
        var shown = shownCards(grid);
        if (shown === 0 && typeof window.goToStoreHome === 'function') {
          try { window.goToStoreHome(); } catch (_) {}
        }
      }, 220);
    }, true);
  }

  /* ---------- 7) search result counter: never leave an empty "()" ---------- */
  function cleanSearchLabel() {
    var el = document.getElementById('tsrCountLabel');
    if (!el) return;
    var txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!txt || txt === '()' || /\(\s*\)/.test(txt)) {
      var n = 0, g = document.getElementById('tsrGrid');
      if (g) n = g.querySelectorAll('[data-pid],.pc,article').length;
      el.textContent = 'نتائج البحث (' + n + ' منتج)';
    }
  }

  /* ---------- 8) filter drawer: apply button always carries the live count ---------- */
  function filterButtonCount() {
    var btn = document.getElementById('tfdApplyBtn');
    if (!btn) return;
    var txt = (btn.textContent || '').trim();
    if (/\(\d+\s*منتج\)/.test(txt)) return;
    var n = shownCards(document.getElementById('productGrid'));
    if (n > 0) btn.textContent = 'عرض النتائج (' + n + ' منتج)';
  }

  function pass() {
    try { dealsPolish(); } catch (_) {}
    try { fixCartRows(); } catch (_) {}
    try { cleanSearchLabel(); } catch (_) {}
    try { filterButtonCount(); } catch (_) {}
  }

  function bumpSW() {
    try {
      if (!('serviceWorker' in navigator)) return;
      navigator.serviceWorker.register('/sw.js?v=647', { updateViaCache: 'none' })
        .then(function (r) { try { r.update(); } catch (_) {} })
        .catch(function () {});
    } catch (_) {}
  }

  function boot() {
    bumpSW();
    normalizeDeepLink();
    patchCartTotals();
    watchArrows();
    searchGuard();
    pass();
    var n = 0;
    var iv = setInterval(function () {
      pass();
      if (++n > 24) clearInterval(iv);
    }, 500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { setTimeout(boot, 60); });

  /* re-apply after every cart render / filter change */
  try {
    var wrap = function (name) {
      var f = window[name];
      if (typeof f !== 'function' || f.__v637w) return;
      var w = function () { var r = f.apply(this, arguments); setTimeout(pass, 30); return r; };
      w.__v637w = true;
      window[name] = w;
    };
    wrap('renderCart');
    wrap('renderShop');
    wrap('renderNoonDealsStrip');
  } catch (_) {}
})();
