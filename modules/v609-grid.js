/* TrendAB v609 — نسب من ملف + srcset + محمّل للصور المؤجّلة من القالب.
   القالب يضع data-src بدل src لكل كرت بعد الرابع. هذه الوحدة:
   1) تحجز ارتفاع كل كرت من ملف النسب قبل التحميل.
   2) تضع src فوراً (بنفس الإطار) لكل كرت قريب من الشاشة.
   3) تضبط srcset 294/588/882 بجودة 88 على كل صورة.
   4) شبكة أمان: إن لم تعمل الوحدة خلال ثانية، تُرجع src لكل الصور (أسوأ حالة = الموقع اليوم).
   التراجع: احذف الملف وسطر السكربت، وأعد src في سطر القالب. */
(function () {
  'use strict';
  var GRID = '#productGrid', NEAR = 200, SIZES = '294px', WIDTHS = [294, 588, 882];
  var RATIOS = null, io = null, ran = false, timer = 0;

  function loadRatios() {
    if (RATIOS) return Promise.resolve(RATIOS);
    return fetch('./modules/product-ratios.json?v=610', { cache: 'force-cache' })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (j) { RATIOS = j || {}; return RATIOS; })
      .catch(function () { RATIOS = {}; return RATIOS; });
  }
  function pidOf(img) { try { var c = img.closest('.pc'); return c && c.getAttribute('data-pid'); } catch (e) { return null; } }
  function ratioOf(img) {
    var pid = pidOf(img), r = pid && RATIOS ? Number(RATIOS[pid]) : 0;
    if (r) return r;
    try {
      var ps = (window.state && window.state.products) || [];
      for (var i = 0; i < ps.length; i++) if (ps[i] && String(ps[i].id) === String(pid)) return Number(ps[i].ratio) || 0;
    } catch (e) {}
    return 0;
  }
  function setSS(img) {
    if (img.getAttribute('data-td-srcset')) return;
    var src = img.getAttribute('data-src') || img.getAttribute('src') || '';
    if (src.indexOf('wsrv.nl') === -1 || !/[?&]w=\d+/.test(src)) return;
    var hi = /[?&]q=\d+/.test(src) ? src.replace(/([?&])q=\d+/, '$1q=88') : src + '&q=88';
    img.setAttribute('srcset', WIDTHS.map(function (w) { return hi.replace(/([?&])w=\d+/, '$1w=' + w) + ' ' + w + 'w'; }).join(', '));
    img.setAttribute('sizes', SIZES);
    img.setAttribute('data-td-srcset', '1');
  }
  function reveal(img) {
    var d = img.getAttribute('data-src');
    if (!d) return;
    img.removeAttribute('data-src');
    setSS(img);
    img.setAttribute('src', d);
  }
  function near(img) {
    var r = img.getBoundingClientRect(), vh = window.innerHeight || 800, vw = window.innerWidth || 390;
    if (!r.width || !r.height) return false;                 // كرت مخفي لا يُحمّل صورته
    return r.top < vh + NEAR && r.bottom > -NEAR && r.left < vw + NEAR && r.right > -NEAR;
  }
  function observer() {
    if (io) return io;
    io = new IntersectionObserver(function (es) {
      for (var i = 0; i < es.length; i++) {
        if (!es[i].isIntersecting) continue;
        io.unobserve(es[i].target);
        reveal(es[i].target);
      }
    }, { rootMargin: NEAR + 'px 0px' });
    return io;
  }
  function pass() {
    timer = 0;
    var list;
    try { list = document.querySelectorAll(GRID + ' .pc img, #td610Home .pc img, .td610-lazy img'); } catch (e) { return; }
    for (var i = 0; i < list.length; i++) {
      var img = list[i];
      var ratio = ratioOf(img);
      if (ratio && !img.style.aspectRatio) { try { img.style.aspectRatio = String(ratio); } catch (e) {} }
      if (img.getAttribute('data-src')) {
        if (near(img)) reveal(img);
        else { setSS(img); observer().observe(img); }
      } else setSS(img);
    }
    ran = true;
  }
  function schedule() { if (!timer) timer = setTimeout(pass, 100); }
  function start() {
    loadRatios().then(function () { pass(); });
    setTimeout(pass, 600); setTimeout(pass, 1600);
    try { new MutationObserver(pass).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    setTimeout(function () {                       // شبكة أمان
      if (ran) return;
      try {
        var l = document.querySelectorAll(GRID + ' .pc img[data-src]');
        for (var i = 0; i < l.length; i++) reveal(l[i]);
      } catch (e) {}
    }, 1000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
