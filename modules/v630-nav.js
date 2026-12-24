/* ===== TrendAB v630 — وحدة التنقل: زر الرجوع = صفحة وحدة، ما في صفحات متراكبة، زر الرئيسية بيرجّع للرئيسية فعلياً ===== */
(function () {
  'use strict';
  if (window.__td630Nav) return;
  window.__td630Nav = 1;

  function el(id) { return document.getElementById(id); }
  function shown(e) {
    if (!e) return false;
    var cs = getComputedStyle(e);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    if (e.classList.contains('hidden')) return false;
    var r = e.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }
  function hasOpen(e) { return !!e && e.classList.contains('open'); }

  function clickClose(root) {
    if (!root) return false;
    var b = root.querySelector('[data-td-click*="lose"],[data-td-click*="ack"],[data-td-click="closeLightbox"]');
    if (b) { try { b.click(); return true; } catch (_) {} }
    return false;
  }
  function hide(id) { var e = el(id); if (!e) return false; e.classList.add('hidden'); e.style.display = 'none'; return true; }

  /* الطبقات: الأعلى أولاً. كل طبقة إلها isOpen و close. */
  var LAYERS = [
    { id: 'tdAliVsSheet', open: function () { return shown(el('tdAliVsSheet')); }, close: function () { window.tdCloseVisualSearch ? window.tdCloseVisualSearch() : hide('tdAliVsSheet'); } },
    { id: 'tdVisualSearchPage', open: function () { return hasOpen(el('tdVisualSearchPage')); }, close: function () { window.tdCloseVsPage ? window.tdCloseVsPage() : 0; } },
    { id: 'tdLightboxModal', open: function () { return shown(el('tdLightboxModal')); }, close: function () { window.tdCloseLightbox && window.tdCloseLightbox(); } },
    { id: 'trendabChatLightbox', open: function () { return shown(el('trendabChatLightbox')); }, close: function () { hide('trendabChatLightbox'); } },
    { id: 'tdShamCashModal', open: function () { return shown(el('tdShamCashModal')); }, close: function () { window.tdCloseShamCashPage ? window.tdCloseShamCashPage() : hide('tdShamCashModal'); } },
    { id: 'aboutStoreModal', open: function () { return shown(el('aboutStoreModal')); }, close: function () { window.closeAboutStoreModal ? window.closeAboutStoreModal() : hide('aboutStoreModal'); } },
    { id: 'myAccountModal', open: function () { return shown(el('myAccountModal')); }, close: function () { window.closeMyAccountModal ? window.closeMyAccountModal() : hide('myAccountModal'); } },
    { id: 'aiAssistModal', open: function () { return shown(el('aiAssistModal')); }, close: function () { window.closeAiAssistModal ? window.closeAiAssistModal() : hide('aiAssistModal'); } },
    { id: 'custNotifModal', open: function () { return shown(el('custNotifModal')); }, close: function () { hide('custNotifModal'); } },
    { id: 'trendabFilterDrawer', open: function () { return shown(el('trendabFilterDrawer')); }, close: function () { clickClose(el('trendabFilterDrawer')); } },
    { id: 'trendabSearchResultsModal', open: function () { return shown(el('trendabSearchResultsModal')); }, close: function () { clickClose(el('trendabSearchResultsModal')); } },
    { id: 'productModal', open: function () { return shown(el('productModal')); }, close: function () { window.closeProductModal ? window.closeProductModal() : hide('productModal'); } },
    { id: 'tdFullSearchPage', open: function () { return hasOpen(el('tdFullSearchPage')); }, close: function () { window.tdCloseFullSearch ? window.tdCloseFullSearch() : 0; } },
    { id: 'noonMenuDrawer', open: function () { return shown(el('noonMenuDrawer')); }, close: function () { window.closeNoonMenuDrawer ? window.closeNoonMenuDrawer() : hide('noonMenuDrawer'); } },
    { id: 'allCatsModal', open: function () { return shown(el('allCatsModal')); }, close: function () { window.tdCatsBackAction ? window.tdCatsBackAction() : (window.closeAllCatsModal && window.closeAllCatsModal()); } },
    { id: 'trendabAddedUpsell', open: function () { return shown(el('trendabAddedUpsell')); }, close: function () { clickClose(el('trendabAddedUpsell')); } }
  ];

  /* الصفحات الكاملة: وحدة بس بالوقت نفسه */
  var FULL = ['tdFullSearchPage', 'allCatsModal', 'myAccountModal', 'aboutStoreModal', 'tdShamCashModal', 'tdAliVsSheet', 'tdVisualSearchPage'];

  function openLayers() {
    var out = [];
    for (var i = 0; i < LAYERS.length; i++) { try { if (LAYERS[i].open()) out.push(LAYERS[i]); } catch (_) {} }
    return out;
  }
  function topLayer() { var l = openLayers(); return l.length ? l[0] : null; }
  function closeAll() {
    for (var pass = 0; pass < 2; pass++) {
      var l = openLayers();
      for (var i = 0; i < l.length; i++) { try { l[i].close(); } catch (_) {} }
    }
  }
  function closeOtherFull(keep) {
    for (var i = 0; i < FULL.length; i++) {
      var id = FULL[i]; if (id === keep) continue;
      var e = el(id); if (!e) continue;
      var isOpen = hasOpen(e) || shown(e);
      if (!isOpen) continue;
      for (var j = 0; j < LAYERS.length; j++) if (LAYERS[j].id === id) { try { LAYERS[j].close(); } catch (_) {} }
    }
  }

  /* 1) كل فتحة صفحة كاملة بتسكّر غيرها + بتضمن إدخال تاريخ، فزر الرجوع بيسكّرها بدل ما يطلع من الموقع */
  function wrap(name, layerId) {
    var orig = window[name];
    if (typeof orig !== 'function' || orig.__td630) return false;
    var w = function () {
      if (layerId) closeOtherFull(layerId);
      var len0 = history.length, r;
      try { r = orig.apply(this, arguments); } catch (e) { throw e; }
      try {
        var opened = false;
        for (var i = 0; i < LAYERS.length; i++) if (LAYERS[i].id === layerId) { opened = LAYERS[i].open(); break; }
        if (opened && history.length === len0) history.pushState({ tdNav: 1, layer: layerId }, '');
      } catch (_) {}
      return r;
    };
    w.__td630 = 1;
    try { window[name] = w; } catch (_) { return false; }
    return true;
  }
  var WRAPS = [
    ['tdOpenFullSearch', 'tdFullSearchPage'],
    ['tdOpenVisualSearch', 'tdAliVsSheet'],
    ['openAiAssistModal', 'aiAssistModal'],
    ['openMyAccountModal', 'myAccountModal'],
    ['openAboutStoreModal', 'aboutStoreModal'],
    ['openNoonMenuDrawer', 'noonMenuDrawer'],
    ['tdOpenShamCashPage', 'tdShamCashModal'],
    ['openProductModal', 'productModal'],
    ['openAllCatsModal', 'allCatsModal'],
    ['openFilterDrawer', 'trendabFilterDrawer'],
    ['tdOpenExtOrderModal', 'tdExtOrderModal']
  ];
  function applyWraps() { for (var i = 0; i < WRAPS.length; i++) { try { wrap(WRAPS[i][0], WRAPS[i][1]); } catch (_) {} } }

  /* 2) زر الرجوع: طبقة وحدة بالضبط */
  window.addEventListener('popstate', function (e) {
    var l = openLayers();
    if (l.length) {
      var top = l[0];
      var catsWasOpen = top.id === 'allCatsModal';
      try { top.close(); } catch (_) {}
      /* صفحة الأقسام: رجوع مستوى واحد — إذا ضلت مفتوحة منعيد الإدخال */
      if (catsWasOpen) {
        var cats = el('allCatsModal');
        if (cats && shown(cats)) { try { history.pushState({ tdNav: 1, layer: 'allCatsModal' }, ''); } catch (_) {} }
      }
      try { e.stopImmediatePropagation(); } catch (_) {}
      return;
    }
    /* ما في طبقة مفتوحة: نخلي الهاندلرز القديمة تتعامل مع التابات */
  }, true);

  /* 3) زر «الرئيسية» بالشريط السفلي: يسكّر كل شي ويرجّع للرئيسية فعلياً */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || typeof t.closest !== 'function') return;
    var btn = t.closest('nav .nav-btn[data-tab="shop"], nav button[data-tab="shop"]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    closeAll();
    try { if (window.goHomeView) window.goHomeView(); } catch (_) {}
    try { if (window.closeNoonMenuDrawer) window.closeNoonMenuDrawer(); } catch (_) {}
    try { if (typeof switchTab === 'function') switchTab('shop', true); } catch (_) {}
    try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (_) {}
    try { if (window.__td630PendingSync && window.syncFromCloud) { window.__td630PendingSync = 0; window.syncFromCloud(); } } catch (_) {}
  }, true);

  function boot() {
    applyWraps();
    setTimeout(applyWraps, 1200);
    setTimeout(applyWraps, 3200);
    /* بعد أي فتح، تأكد إنه ما في صفحتين كاملتين مع بعض */
    if ('MutationObserver' in window) {
      try {
        new MutationObserver(function () {
          var open = [];
          for (var i = 0; i < FULL.length; i++) { var e = el(FULL[i]); if (e && (hasOpen(e) || shown(e))) open.push(FULL[i]); }
          if (open.length > 1) closeOtherFull(open[0]);
        }).observe(document.body, { attributes: true, attributeFilter: ['class', 'style'], subtree: true, childList: false });
      } catch (_) {}
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
