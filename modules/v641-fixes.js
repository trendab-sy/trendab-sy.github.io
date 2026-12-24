/* === TrendAB v641 — plain "عرض الكل" trigger with a thin left chevron === */
(function () {
  'use strict';

  var SVG = '<svg class="td641-chev" viewBox="0 0 7 12" fill="none" stroke="currentColor" ' +
            'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<path d="M6 1L1.2 6 6 11"/></svg>';

  function fix(sel) {
    var list = document.querySelectorAll(sel);
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      if (b.querySelector('.td641-chev')) continue;
      var old = b.querySelector('.td637-arr');
      if (old && old.parentNode) old.parentNode.removeChild(old);
      b.insertAdjacentHTML('beforeend', SVG);
    }
  }

  function run() {
    fix('.td636-all');
    fix('.td-deals-all');
  }

  function boot() {
    run();
    try {
      if (window.MutationObserver && document.body) {
        var mo = new MutationObserver(function () { run(); });
        mo.observe(document.body, { childList: true, subtree: true });
      }
    } catch (_) {}
    var n = 0;
    var iv = setInterval(function () { run(); if (++n > 20) clearInterval(iv); }, 600);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
