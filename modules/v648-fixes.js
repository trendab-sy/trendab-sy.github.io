/* === TrendAB v648 ===
   السحب للتحديث (pull-to-refresh) ممنوع تماماً بكل الصفحات غير الرئيسية.
   الحل قياسي وطبقاته ثلاث:
   ١) كلاس td-not-home على <html> + CSS: overscroll-behavior-y: contain (يمنع
      سلسلة السحب للـWebView) و touch-action مناسبة.
   ٢) حاجز touchmove غير سلبي بيمنع اللمسة يلي بتبلّش من أعلى الصفحة وهي مش
      الرئيسية — هاد يلي بيمنع سحب WebView الأصلي على أندرويد.
   ٣) حارس reloadPage من v647 بقي شغال كطبقة أخيرة.
   الرئيسية بتضل مسموحة بالكامل. */
(function () {
  'use strict';

  var html = document.documentElement;

  var OVERLAY_IDS = ['productModal', 'allCatsModal', 'myAccountModal', 'aboutStoreModal',
    'noonMenuDrawer', 'aiAssistModal', 'custNotifModal', 'tdShamCashModal',
    'tdExtOrderModal', 'tdOrderSuccessModal', 'tdLightboxModal'];

  function overlayOpen() {
    var ids = OVERLAY_IDS;
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && getComputedStyle(el).display !== 'none') return true;
    }
    var cat = document.querySelector('.td632');
    if (cat && cat.offsetParent !== null) return true;
    var open = document.querySelector('.td-ext-modal, [data-td-overlay-open="1"]');
    if (open && getComputedStyle(open).display !== 'none') return true;
    return false;
  }

  function activeTab() {
    var el = document.querySelector('.tab-panel.active');
    return el ? (el.id || '') : '';
  }

  function isHome() {
    if (activeTab() !== 'tab-shop') return false;
    if (overlayOpen()) return false;
    return true;
  }

  function sync() {
    try {
      if (isHome()) {
        if (html.hasAttribute('data-td-not-home')) html.removeAttribute('data-td-not-home');
      } else if (html.getAttribute('data-td-not-home') !== '1') {
        html.setAttribute('data-td-not-home', '1');
      }
    } catch (_) {}
  }

  /* الحاجز: لمسة بلّشت من فوق الصفحة + مش الرئيسية = ممنوع السحب */
  var startY = null;
  var fromTop = false;

  function innerScrolled(target) {
    var el = target;
    var k = 0;
    while (el && el !== document.body && k < 12) {
      try {
        if (el.scrollTop > 0 && el.scrollHeight > el.clientHeight + 4) return true;
      } catch (_) {}
      el = el.parentElement; k++;
    }
    return false;
  }

  function onStart(e) {
    var t = e.touches && e.touches[0];
    startY = t ? t.clientY : null;
    fromTop = (window.scrollY || 0) <= 0;
    if (fromTop && t && innerScrolled(e.target)) fromTop = false;
  }

  function onMove(e) {
    if (isHome()) return;
    var t = e.touches && e.touches[0];
    if (!t || startY === null) return;
    var dy = t.clientY - startY;
    if (fromTop && dy > 0) {          /* سحب لتحت من أعلى الصفحة */
      if (e.cancelable) e.preventDefault();
      window.__td648Blocked = (window.__td648Blocked || 0) + 1;
    }
  }

  function install() {
    sync();
    if (window.__td648Touch) return;
    window.__td648Touch = 1;
    document.addEventListener('touchstart', onStart, { passive: true, capture: true });
    document.addEventListener('touchmove', onMove, { passive: false, capture: true });
  }

  function boot() {
    install();
    try {
      if (window.MutationObserver && document.body) {
        var t = null;
        new MutationObserver(function () { if (t) clearTimeout(t); t = setTimeout(sync, 120); })
          .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
      }
    } catch (_) {}
    window.addEventListener('popstate', function () { setTimeout(sync, 50); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { setTimeout(boot, 120); });

  /* مراقبة خفيفة مستمرة: بتكتب فقط لما تتغيّر الحالة */
  setInterval(sync, 700);
  document.addEventListener('click', function () { setTimeout(sync, 120); }, true);
  document.addEventListener('touchend', function () { setTimeout(sync, 120); }, true);
  window.td648IsHome = isHome;
})();
