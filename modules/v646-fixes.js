/* === TrendAB v646 — شارة التوفر على أقصى يسار صف الثقة + نقل بطاقة المعلومات تحت التقييمات ===
   الملف إضافي بحت: ما بيلمس أي كود قديم. */
(function () {
  'use strict';

  /* ---------- المنتج الحالي ---------- */
  function product() {
    var p = window.selectedModalProduct;
    if (p && typeof p === 'object' && (p.id || p.name)) return p;
    var id = p && typeof p === 'string' ? p : '';
    var ps = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    if (id) {
      for (var i = 0; i < ps.length; i++) if (String(ps[i].id) === String(id)) return ps[i];
    }
    return null;
  }

  /* ---------- عالمي / محلي: من حقل المنتج نفسه، مش من نص الصف ---------- */
  function isGlobal(p) {
    if (!p) return false;
    try {
      if (typeof window.tdIsGlobalProd === 'function') return !!window.tdIsGlobalProd(p);
    } catch (_) {}
    return p.origin === 'global' || !!p.isGlobal || !!p.imported;
  }

  /* ---------- ١) الشارة ---------- */
  function badge() {
    var p = product();
    var b = document.getElementById('tdModalStockBadge') ||
            document.querySelector('#productModal .td-stock-badge');
    if (!b) return;

    var glob = isGlobal(p);
    var want = glob ? 'بالطلب' : (p && p.inStock === false ? '\u2715 غير متوفر' : '\u2713 متوفر');
    if (b.textContent.trim() !== want) b.textContent = want;

    /* الكلاس دايماً — قبل كان بينضاف بس وقت النقل، فإذا الشارة أصلاً
       جوّا الصف ما كان يوصلها أي تنسيق وتبقى بالوسط. */
    b.classList.add('td645-badge');
    b.classList.toggle('td645-badge-global', glob);

    /* صف الثقة داخل نافذة المنتج: #modalTrustStrip.
       الشارة عنصر مباشر فيه وموضعها مطلق على أقصى اليسار (v646-fixes.css). */
    var strip = document.getElementById('modalTrustStrip');
    if (!strip) return;
    if (b.parentElement !== strip) strip.appendChild(b);
  }

  /* ---------- ٢) بطاقة المعلومات تحت التقييمات ---------- */
  function moveCard() {
    var card = document.getElementById('tdPolicyInfoCard');
    var rev = document.getElementById('tdReviewsBox');
    if (!card || !rev) return;
    if (!rev.parentElement || card.parentElement !== rev.parentElement) return;
    if (card.compareDocumentPosition(rev) & Node.DOCUMENT_POSITION_FOLLOWING) {
      rev.parentElement.insertBefore(card, rev.nextSibling);
    }
  }

  function run() {
    try { badge(); } catch (_) {}
    try { moveCard(); } catch (_) {}
  }

  /* الخطاف: نطبّق الشارة فوراً بعد كل فتح منتج — بلا انتظار الفاصل الزمني.
     هيك ما بيبقى في ولا لحظة بتطلع فيها «متوفر» على منتج عالمي. */
  function hook() {
    if (window.__td646Hook) return;
    if (typeof window.openProductModal !== 'function') return;
    window.__td646Hook = 1;
    var orig = window.openProductModal;
    window.openProductModal = function () {
      var r = orig.apply(this, arguments);
      try { run(); } catch (_) {}
      setTimeout(function () { try { run(); } catch (_) {} }, 60);
      return r;
    };
  }

  function boot() {
    hook();
    run();
    var n = 0;
    var iv = setInterval(function () { hook(); run(); if (++n > 40) clearInterval(iv); }, 500);
    try {
      if (window.MutationObserver && document.body) {
        var t = null;
        new MutationObserver(function () { if (t) clearTimeout(t); t = setTimeout(run, 200); })
          .observe(document.body, { childList: true, subtree: true });
      }
    } catch (_) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { setTimeout(boot, 120); });
})();
