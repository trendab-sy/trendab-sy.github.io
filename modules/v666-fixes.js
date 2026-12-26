/* ===== TrendAB v666 — drawer: official-site button as the last row =====
   Deliberately minimal. Earlier attempts in this build (moving the close
   button into the hero, inserting group headings) disturbed the store's own
   drawer renderer and left the panel half empty, so they were pulled.
   What is left is additive and idempotent. */
(function () {
  'use strict';
  var W = window, D = document;
  function byId(i) { return D.getElementById(i); }

  function siteLast() {
    try {
      var body = byId('noonMenuBody'), site = byId('tdDrawerSiteLink');
      if (!body || !site) return;
      if (site.getAttribute('target') !== '_blank') site.setAttribute('target', '_blank');
      if (site.getAttribute('rel') !== 'noopener noreferrer') site.setAttribute('rel', 'noopener noreferrer');
      if (body.lastElementChild !== site) body.appendChild(site);
    } catch (e) {}
  }

  /* Detach / re-attach: openNoonMenuDrawer rewrites #noonMenuBody with
     innerHTML, so the pinned footer block has to be taken out of the body
     before that write and put back (last) after it. */
  function openDrawerPatched(orig, self, args) {
    var body = byId('noonMenuBody'), foot = byId('tdDrawerFooter');
    try { if (foot && foot.parentNode) foot.parentNode.removeChild(foot); } catch (e) {}
    var r;
    try { r = orig.apply(self, args); } catch (e) { r = undefined; }
    try { if (foot && body) body.appendChild(foot); } catch (e) {}
    siteLast();
    [60, 200, 450, 900, 1500].forEach(function (ms) { setTimeout(siteLast, ms); });
    return r;
  }


  /* ---- v669: footer must never be hidden after its first paint ---- */
  function footerGuard() {
    try {
      var f = byId('storeFooter');
      if (!f) return;
      var un = function () {
        try {
          if (document.body.classList.contains('td-allcats-open')) return;
          if (f.style && f.style.display === 'none') f.style.display = '';
          var cs = W.getComputedStyle ? W.getComputedStyle(f) : null;
          if (cs && cs.display === 'none') { f.style.setProperty('display', 'block', 'important'); }
        } catch (e) {}
      };
      un();
      if (W.MutationObserver && !f.__v669) {
        f.__v669 = true;
        new W.MutationObserver(un).observe(f, { attributes: true, attributeFilter: ['style', 'class'] });
      }
    } catch (e) {}
  }

  /* ---- v669: keep the feed area reserved until real cards exist ---- */
  function feedReserve() {
    try {
      var vp = byId('tdFeedViewport');
      if (!vp) return;
      var has = vp.querySelector('article,.pc,.td-fs-card');
      if (!has) vp.classList.add('td-v669-reserve');
      else vp.classList.remove('td-v669-reserve');
    } catch (e) {}
  }


  /* v671: opening the cart from the bottom nav / header after adding a product
     left the stale totals on screen ("0 ل.س") until something else re-rendered.
     The toast path (tdGoCartFromToast) already repaints; the tab-switch path
     did not. Smallest fix: repaint with the store's own renderCart() right
     after switchTab('cart'). */
  function repaintIfStale() {
    try {
      var c = (W.state && W.state.cart) || [];
      var el = byId('cartTotalPrimary');
      var txt = el ? (el.textContent || '').trim() : '';
      if (c.length && /^0(\s|$)/.test(txt) && typeof W.renderCart === 'function') W.renderCart();
    } catch (e) {}
  }

  function cartTabFix() {
    try {
      if (W.__v671Tab || typeof W.switchTab !== 'function') return;
      W.__v671Tab = true;
      var orig = W.switchTab;
      W.switchTab = function (name) {
        var r = orig.apply(this, arguments);
        try { if (String(name) === 'cart') repaintIfStale(); } catch (e) {}
        return r;
      };
      /* safety net: any click that lands on a visible cart tab with items but
         "0" on the total repaints once with the store's own renderCart() */
      D.addEventListener('click', function () { setTimeout(repaintIfStale, 150); }, true);
      try { setInterval(repaintIfStale, 500); } catch (e) {}
    } catch (e) {}
  }


  /* ---- v673: pull to refresh (data only, no page reload) ---- */
  function pullToRefresh() {
    try {
      if (W.__v673Ptr || !('ontouchstart' in W)) return;
      W.__v673Ptr = true;
      var startY = 0, pulling = false, dist = 0, busy = false, ind = null;
      function pill() {
        if (ind && ind.parentNode) return ind;
        ind = D.createElement('div');
        ind.id = 'tdPtr';
        ind.innerHTML = '<i></i><b>حدّث</b>';
        D.body.appendChild(ind);
        return ind;
      }
      function reset() {
        var el = pill();
        el.classList.remove('on');
        el.style.display = 'none';
      }
      D.addEventListener('touchstart', function (e) {
        if (busy || W.scrollY > 0 || e.touches.length !== 1) { pulling = false; return; }
        if (D.querySelector('#noonMenuDrawer[style*="display: block"], #productModal[style*="display: flex"]')) { pulling = false; return; }
        startY = e.touches[0].clientY; pulling = true; dist = 0;
      }, { passive: true });
      D.addEventListener('touchmove', function (e) {
        if (!pulling || busy) return;
        var dy = e.touches[0].clientY - startY;
        if (dy <= 0 || W.scrollY > 0) { pulling = false; reset(); return; }
        dist = Math.min(80, dy * 0.55);
        var el = pill();
        el.style.display = 'flex';
        el.style.opacity = String(Math.min(1, dist / 45));
        el.style.transform = 'translateX(-50%) scale(' + (0.7 + Math.min(0.3, dist / 260)) + ')';
      }, { passive: true });
      D.addEventListener('touchend', function () {
        if (!pulling) return;
        pulling = false;
        var el = pill();
        if (dist < 45) { reset(); dist = 0; return; }
        busy = true;
        el.style.display = 'flex';
        el.classList.add('on');
        el.style.opacity = '1';
        el.style.transform = 'translateX(-50%) scale(1)';
        el.querySelector('b').textContent = 'يحدّث…';
        var done = function () {
          try { if (typeof W.renderShop === 'function') W.renderShop(); } catch (e) {}
          try { if (typeof W.renderCart === 'function') W.renderCart(); } catch (e) {}
          try { if (typeof W.renderHeroSlides === 'function') W.renderHeroSlides(); } catch (e) {}
        };
        var sync = null;
        try { if (typeof W.syncFromCloud === 'function') sync = W.syncFromCloud(); } catch (e) {}
        Promise.resolve(sync).then(done, done).then(function () {
          setTimeout(function () {
            busy = false;
            el.querySelector('b').textContent = 'تم التحديث';
            setTimeout(function () { reset(); el.querySelector('b').textContent = 'حدّث'; }, 450);
          }, 350);
        });
        dist = 0;
      }, { passive: true });
    } catch (e) {}
  }


  /* v675: the waterfall re-distributes cards after images load (the single
     biggest layout shift on list pages). With the CSS grid owning the layout
     it has nothing to do, so it becomes a no-op. */
  function stopWaterfall() {
    try {
      if (typeof W.tdLayoutWaterfall === 'function' && !W.tdLayoutWaterfall.__v675) {
        var noop = function () {};
        noop.__v675 = true;
        W.tdLayoutWaterfall = noop;
      }
    } catch (e) {}
  }

  function hook() {
    try {
      if (typeof W.openNoonMenuDrawer === 'function' && !W.__v666DrawerHooked) {
        W.__v666DrawerHooked = true;
        var orig = W.openNoonMenuDrawer;
        W.openNoonMenuDrawer = function () { return openDrawerPatched(orig, this, arguments); };
      }
    } catch (e) {}
  }

  function boot() {
    hook(); siteLast(); footerGuard(); feedReserve(); cartTabFix(); pullToRefresh(); stopWaterfall();
    [200, 800, 2000, 4000].forEach(function (ms) { setTimeout(stopWaterfall, ms); });
    [300, 1000, 2500].forEach(function (ms) { setTimeout(cartTabFix, ms); });
    [300, 900, 2000, 4000, 8000].forEach(function (ms) { setTimeout(function(){ hook(); footerGuard(); feedReserve(); }, ms); });
    try {
      var wrap = byId('noonMenuDrawer');
      if (wrap && W.MutationObserver) {
        var pending = false;
        new W.MutationObserver(function () {
          if (pending) return;
          pending = true;
          setTimeout(function () { pending = false; try { hook(); siteLast(); footerGuard(); feedReserve(); } catch (e) {} }, 80);
        }).observe(wrap, { childList: true, subtree: true });
      }
    } catch (e) {}
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', boot); else boot();
})();
