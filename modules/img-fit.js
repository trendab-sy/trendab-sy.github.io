/* TrendAB v596 — قاعدة واحدة لنسبة صور المنتجات.
   الهدف 3:4 والتسامح 20% على النسبة نفسها.
   الصورة القريبة من 3:4 تعبّي الكرت بقص بسيط (cover)،
   والصورة البعيدة (سكرين شوت طويل أو صورة عريضة) تظهر كاملة (contain)
   على خلفية محايدة، بلا تكبير وبلا قص.
   نفس القاعدة على الرئيسية والفئات والبحث والمنتجات المشابهة. */
(function () {
  'use strict';
  var TARGET = 3 / 4;
  var TOL = 0.20;
  var CARD = [
    '[class*="pc-img-wrap"]',
    '.td-fs-ar-wrap',
    '.tsr-img-wrap',
    '.td-v203-rec-img-wrap',
    '.td-cats-pcard',
    '.td-crec-card',
    '.td-fs-card',
    '.td-sim-card',
    '.td-rv-card',
    '.td-deal-card-img',
    '.td-deal-hero-img',
    '#productGrid .pc > div',
    '#tdCatPageGrid article > div',
    '#tdCatsProdGrid article > div'
  ].join(',');

  function tag(img) {
    if (!img || img.tagName !== 'IMG') return;
    var w = img.naturalWidth, h = img.naturalHeight;
    if (!w || !h) return;
    var wrap = null;
    try { wrap = img.closest(CARD); } catch (_) { wrap = null; }
    if (!wrap) return;
    var r = w / h;
    var fit = (Math.abs(r - TARGET) / TARGET <= TOL) ? 'fill' : 'whole';
    if (img.getAttribute('data-td-fit') !== fit) img.setAttribute('data-td-fit', fit);
  }

  function scan(root) {
    if (!root) return;
    if (root.nodeType === 1 && root.tagName === 'IMG') tag(root);
    if (root.querySelectorAll) {
      var list = root.querySelectorAll('img');
      for (var i = 0; i < list.length; i++) tag(list[i]);
    }
  }

  function boot() {
    scan(document);
    document.addEventListener('load', function (e) { tag(e.target); }, true);
    if (!window.MutationObserver) return;
    var timer = 0;
    var pending = [];
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var n = muts[i].addedNodes;
        for (var j = 0; j < n.length; j++) pending.push(n[j]);
      }
      if (timer) return;
      timer = setTimeout(function () {
        timer = 0;
        var batch = pending;
        pending = [];
        for (var k = 0; k < batch.length; k++) scan(batch[k]);
      }, 120);
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
