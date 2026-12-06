/* TrendAB — store-v7.js (v176)
   ترقية فخامة المتجر: عارض صور ملء الشاشة بالتمرير، ظهور تدريجي ناعم للصور، وتنبيه سلة تفاعلي. */
(function () {
  'use strict';
  var d = document;

  /* ---------- 1) عارض صور المنتج بملء الشاشة (Lightbox مع سحب يمين/يسار) ---------- */
  var lbIdx = 0, lbImgs = [];
  function ensureLightbox() {
    var lb = d.getElementById('tdPhotoLightbox');
    if (lb) return lb;
    lb = d.createElement('div');
    lb.id = 'tdPhotoLightbox';
    lb.setAttribute('dir', 'rtl');
    lb.style.cssText = 'position:fixed;inset:0;z-index:10050;background:rgba(5,8,15,0.96);display:none;flex-direction:column;align-items:center;justify-content:center;touch-action:pan-y;';
    lb.innerHTML =
      '<div style="position:absolute;top:calc(14px + env(safe-area-inset-top,0px));left:16px;right:16px;display:flex;align-items:center;justify-content:space-between;z-index:2;">' +
        '<span id="tdLbCount" style="color:#fff;font-size:12.5px;font-weight:800;background:rgba(255,255,255,0.14);padding:5px 12px;border-radius:999px;">1 / 1</span>' +
        '<button type="button" id="tdLbClose" aria-label="إغلاق" style="width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,0.18);color:#fff;font-size:18px;font-weight:900;cursor:pointer;">✕</button>' +
      '</div>' +
      '<img id="tdLbImg" alt="معاينة الصورة" style="max-width:96vw;max-height:82vh;object-fit:contain;border-radius:12px;transition:opacity 0.18s ease;" />' +
      '<div style="position:absolute;bottom:calc(18px + env(safe-area-inset-bottom,0px));display:flex;gap:14px;z-index:2;">' +
        '<button type="button" id="tdLbPrev" style="padding:8px 18px;border-radius:999px;border:1px solid rgba(255,255,255,0.24);background:rgba(255,255,255,0.12);color:#fff;font-size:13px;font-weight:800;cursor:pointer;">السابق ›</button>' +
        '<button type="button" id="tdLbNext" style="padding:8px 18px;border-radius:999px;border:1px solid rgba(255,255,255,0.24);background:rgba(255,255,255,0.12);color:#fff;font-size:13px;font-weight:800;cursor:pointer;">‹ التالي</button>' +
      '</div>';
    d.body.appendChild(lb);

    function showLb(i) {
      if (!lbImgs.length) return;
      lbIdx = (i + lbImgs.length) % lbImgs.length;
      var imgEl = d.getElementById('tdLbImg');
      var cntEl = d.getElementById('tdLbCount');
      if (imgEl) { imgEl.style.opacity = '0.4'; imgEl.src = lbImgs[lbIdx]; imgEl.onload = function(){ imgEl.style.opacity = '1'; }; }
      if (cntEl) cntEl.textContent = (lbIdx + 1) + ' / ' + lbImgs.length;
    }
    d.getElementById('tdLbClose').onclick = function () { lb.style.display = 'none'; };
    d.getElementById('tdLbPrev').onclick = function (e) { e.stopPropagation(); showLb(lbIdx - 1); };
    d.getElementById('tdLbNext').onclick = function (e) { e.stopPropagation(); showLb(lbIdx + 1); };
    lb.onclick = function (e) { if (e.target === lb) lb.style.display = 'none'; };
    var sx = 0;
    lb.addEventListener('touchstart', function (e) { if (e.touches && e.touches[0]) sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (!e.changedTouches || !e.changedTouches[0]) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 45) showLb(dx > 0 ? lbIdx - 1 : lbIdx + 1);
    }, { passive: true });
    lb.__show = showLb;
    return lb;
  }

  d.addEventListener('click', function (e) {
    var mImg = e.target && e.target.id === 'modalMainImg' ? e.target : null;
    if (!mImg) return;
    var imgs = [];
    var thumbs = d.querySelectorAll('#modalThumbsRow img');
    thumbs.forEach(function (t) { if (t.src && imgs.indexOf(t.src) === -1) imgs.push(t.src); });
    if (!imgs.length && mImg.src) imgs.push(mImg.src);
    var cur = imgs.indexOf(mImg.src);
    lbImgs = imgs;
    var lb = ensureLightbox();
    lb.style.display = 'flex';
    lb.__show(cur >= 0 ? cur : 0);
  });

  /* ---------- 2) ظهور تدريجي ناعم للصور بدون وميض ---------- */
  function attachFade(img) {
    if (!(img instanceof HTMLImageElement) || img.dataset.tdFade === '1') return;
    img.dataset.tdFade = '1';
    if (img.complete && img.naturalWidth > 0) return;
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.22s ease';
    var done = function () { img.style.opacity = '1'; };
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  }
  d.addEventListener('DOMContentLoaded', function () {
    d.querySelectorAll('#productGrid img, #tdCatPageGrid img').forEach(attachFade);
    if ('MutationObserver' in window) {
      new MutationObserver(function (recs) {
        recs.forEach(function (r) {
          r.addedNodes.forEach(function (n) {
            if (n.nodeType !== 1) return;
            if (n.tagName === 'IMG') attachFade(n);
            else if (n.querySelectorAll) n.querySelectorAll('#productGrid img, #tdCatPageGrid img').forEach(attachFade);
          });
        });
      }).observe(d.documentElement, { childList: true, subtree: true });
    }
  });

  /* ---------- 3) زر سريع «عرض السلة ←» عند الإضافة للسلة ---------- */
  var origToast = window.showToast;
  if (typeof origToast === 'function' && !window.__tdV176ToastWrap) {
    window.__tdV176ToastWrap = true;
    window.showToast = function (msg) {
      var r = origToast.apply(this, arguments);
      if (typeof msg === 'string' && msg.indexOf('السلة') !== -1 && msg.indexOf('فارغة') === -1) {
        var b = d.getElementById('toastBanner');
        if (b && !b.querySelector('.td-toast-go')) {
          var go = d.createElement('button');
          go.type = 'button';
          go.className = 'td-toast-go';
          go.textContent = 'عرض السلة ←';
          go.style.cssText = 'margin-inline-start:10px;background:#0f766e;color:#fff;border:0;border-radius:999px;padding:3px 10px;font-size:11px;font-weight:900;cursor:pointer;';
          go.onclick = function (ev) {
            ev.stopPropagation();
            if (typeof window.closeProductModal === 'function') window.closeProductModal();
            if (typeof window.switchTab === 'function') window.switchTab('cart');
          };
          b.appendChild(go);
        }
      }
      return r;
    };
  }
})();
