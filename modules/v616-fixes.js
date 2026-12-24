/* TrendAB v616 — شريط الخيارات يبقى ظاهراً وقابلاً للسحب وهو نازل.
   يحسب ارتفاع الهيدر ويضعه في --td-chips-top، ويأخذ لون خلفية الصفحة للشريط.
   بلا أي تغيير على المحتوى أو الترتيب. */
(function () {
  'use strict';
  var slot = document.getElementById('tdQuickChipsSlot');
  if (!slot) return;
  var hdr = document.querySelector('header');
  var root = document.documentElement;
  var raf = 0;

  function paintBg() {
    try {
      var c = getComputedStyle(document.body).backgroundColor;
      if (c && c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') slot.style.setProperty('--td-chips-bg', c);
    } catch (e) {}
  }
  function setTop() {
    try {
      var h = hdr ? Math.round(hdr.getBoundingClientRect().height) : 0;
      if (h > 20) root.style.setProperty('--td-chips-top', h + 'px');
    } catch (e) {}
  }
  function setStuck() {
    try {
      var t = parseFloat(getComputedStyle(slot).top) || 0;
      var top = slot.getBoundingClientRect().top;
      slot.classList.toggle('td-chips-stuck', top <= t + 0.6);
    } catch (e) {}
  }
  function update() { setTop(); setStuck(); }
  function onScroll() {
    if (raf) return;
    raf = requestAnimationFrame(function () { raf = 0; update(); });
  }
  function init() {
    paintBg();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('load', function () { paintBg(); update(); });
    try {
      new MutationObserver(paintBg).observe(root, { attributes: true, attributeFilter: ['data-theme', 'class'] });
    } catch (e) {}
    setTimeout(function () { paintBg(); update(); }, 700);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
