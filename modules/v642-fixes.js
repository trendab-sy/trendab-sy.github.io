/* === TrendAB v642 — exactly one chevron on every "عرض الكل" trigger === */
(function () {
  'use strict';

  var SVG = '<svg class="td641-chev" viewBox="0 0 7 12" fill="none" stroke="currentColor" ' +
            'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<path d="M6 1L1.2 6 6 11"/></svg>';

  function once(el) {
    if (!el.querySelector('.td641-chev')) el.insertAdjacentHTML('beforeend', SVG);
    var extra = el.querySelectorAll('.td637-arr');
    for (var i = 0; i < extra.length; i++) {
      var s = extra[i];
      if (s.getAttribute('data-td642') === '1') continue;
      s.setAttribute('data-td642', '1');
      s.style.display = 'none';
      s.setAttribute('aria-hidden', 'true');
      s.textContent = '';
    }
    var svgs = el.querySelectorAll('.td641-chev');
    for (var k = 1; k < svgs.length; k++) svgs[k].parentNode.removeChild(svgs[k]);
  }

  function run() {
    var a = document.querySelectorAll('.td636-all');
    for (var i = 0; i < a.length; i++) once(a[i]);
    var d = document.querySelectorAll('.td-deals-all');
    for (var j = 0; j < d.length; j++) once(d[j]);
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
    var iv = setInterval(function () { run(); if (++n > 30) clearInterval(iv); }, 500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
