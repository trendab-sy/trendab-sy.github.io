/* TrendAB v600 — حجز مساحة الصورة قبل تحميلها، وإعادة ترتيب الماسونري بعد وصول الصور.
   الكرت ما بيحمل width/height للصورة، والكتالوج ما فيه أبعاد، فالحل:
   نحفظ نسبة كل صورة بالـlocalStorage أول مرة نشوفها، وبعدها بنحجز مساحتها فوراً
   بـaspect-ratio على عنصر الصورة نفسه. النتيجة: زيارة أولى بتترتب فيها الكروت
   مع وصول الصور، وزيارات بعدها بلا أي قفزة.
   الصورة نفسها ما بتنقص ولا بتنكبّر: النسبة محفوظة من naturalWidth/naturalHeight. */
(function () {
  'use strict';
  var KEY = 'td_img_ratio_v600';
  var MAX = 500;
  var CARD = [
    '[class*="pc-img-wrap"]', '.td-fs-ar-wrap', '.tsr-img-wrap', '.td-v203-rec-img-wrap',
    '.td-cats-pcard', '.td-crec-card', '.td-fs-card', '.td-sim-card', '.td-rv-card',
    '.td-deal-card-img', '.td-deal-hero-img',
    '#productGrid .pc > div', '#tdCatPageGrid article > div', '#tdCatsProdGrid article > div'
  ].join(',');
  var mem = null, packTimer = 0, packs = 0, t = 0, pending = [];

  function store() {
    if (mem) return mem;
    try { mem = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (_) { mem = {}; }
    return mem;
  }
  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(store())); } catch (_) {}
  }
  function keyOf(img) {
    return String(img.currentSrc || img.getAttribute('src') || '').slice(0, 300);
  }
  function isCardImg(img) {
    try { return !!img.closest(CARD); } catch (_) { return false; }
  }

  function reserve(img) {
    if (!img || img.tagName !== 'IMG' || !isCardImg(img)) return;
    var k = keyOf(img);
    if (!k) return;
    var r = store()[k];
    if (r && !img.style.aspectRatio) {
      try { img.style.aspectRatio = String(r); } catch (_) {}
    }
  }

  function remember(img) {
    if (!img || img.tagName !== 'IMG' || !isCardImg(img)) return;
    var w = img.naturalWidth, h = img.naturalHeight;
    if (!w || !h) return;
    var k = keyOf(img);
    if (!k) return;
    var r = Number((w / h).toFixed(4));
    var m = store();
    if (m[k] !== r) {
      m[k] = r;
      var keys = Object.keys(m);
      if (keys.length > MAX) { for (var i = 0; i < keys.length - MAX; i++) delete m[keys[i]]; }
      persist();
    }
    try { img.style.aspectRatio = String(r); } catch (_) {}
    schedulePack();
  }

  /* إعادة ترتيب واحدة بعد وصول دفعة صور، بس إذا المستخدم لسا فوق الصفحة، وبحد أقصى 3 مرات. */
  function schedulePack() {
    if (packs >= 3 || typeof window.tdScheduleWaterfall !== 'function') return;
    if (packTimer) clearTimeout(packTimer);
    packTimer = setTimeout(function () {
      packTimer = 0;
      try {
        if ((window.scrollY || 0) > 200) return;
        packs++;
        window.tdScheduleWaterfall();
      } catch (_) {}
    }, 320);
  }

  function scan(root) {
    if (!root) return;
    if (root.nodeType === 1 && root.tagName === 'IMG') reserve(root);
    if (root.querySelectorAll) {
      var list = root.querySelectorAll('img');
      for (var i = 0; i < list.length; i++) reserve(list[i]);
    }
  }

  function boot() {
    scan(document);
    document.addEventListener('load', function (e) { remember(e.target); }, true);
    if (!window.MutationObserver) return;
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var n = muts[i].addedNodes;
        for (var j = 0; j < n.length; j++) pending.push(n[j]);
      }
      if (t) return;
      t = setTimeout(function () {
        t = 0;
        var batch = pending; pending = [];
        for (var k = 0; k < batch.length; k++) scan(batch[k]);
      }, 120);
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
