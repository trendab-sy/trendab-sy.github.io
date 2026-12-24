/* ===== TrendAB v630 — التحديث التلقائي بالرئيسية بس + ما في رندر أثناء التمرير ===== */
(function () {
  'use strict';
  if (window.__td630) return;
  window.__td630 = 1;

  var IDS = ['tdFullSearchPage', 'allCatsModal', 'productModal', 'myAccountModal', 'aboutStoreModal', 'aiAssistModal',
    'noonMenuDrawer', 'tdShamCashModal', 'tdAliVsSheet', 'tdVisualSearchPage', 'trendabSearchResultsModal',
    'trendabFilterDrawer', 'tdLightboxModal', 'tdExtOrderModal', 'trendabAddedUpsell', 'custNotifModal'];

  function overlayOpen() {
    for (var i = 0; i < IDS.length; i++) {
      var e = document.getElementById(IDS[i]);
      if (!e) continue;
      if (e.classList.contains('open')) return true;
      var cs = getComputedStyle(e);
      if (e.classList.contains('hidden') || cs.display === 'none' || cs.visibility === 'hidden') continue;
      var r = e.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) return true;
    }
    if (document.body.classList.contains('td-checkout-open')) return true;
    return false;
  }
  window.__td630OverlayOpen = overlayOpen;

  function onHome() {
    try {
      var tab = (typeof activeTab !== 'undefined') ? activeTab : 'shop';
      return tab === 'shop' && !overlayOpen();
    } catch (_) { return false; }
  }
  window.__td630OnHome = onHome;

  /* 1) مزامنة المتجر الدورية: ما بتطبّق ولا بتعيد رسم شي إلا بالرئيسية */
  function wrapSync() {
    var orig = window.syncFromCloud;
    if (typeof orig !== 'function' || orig.__td630) return;
    var w = function () {
      if (!onHome()) { window.__td630PendingSync = 1; return Promise.resolve(); }
      return orig.apply(this, arguments);
    };
    w.__td630 = 1;
    window.syncFromCloud = w;
  }
  wrapSync();
  setTimeout(wrapSync, 1500);
  setTimeout(wrapSync, 4000);

  /* 2) لما يرجع للرئيسية، نطبّق التحديث المؤجّل مرة وحدة */
  function flush() {
    if (!window.__td630PendingSync || !onHome()) return;
    window.__td630PendingSync = 0;
    try { window.syncFromCloud && window.syncFromCloud(); } catch (_) {}
    try { window.syncStoreConfigFromCloud && window.syncStoreConfigFromCloud(); } catch (_) {}
  }
  document.addEventListener('click', function () { setTimeout(flush, 450); }, true);
  window.addEventListener('popstate', function () { setTimeout(flush, 550); });
  setInterval(flush, 6000);
})();
