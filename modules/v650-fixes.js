/* TrendAB v651 — بدون مؤقت setInterval: مزامنة فورية للسلة والبحث، منع إرسال الهاتف الخاطئ، وإضافة alt للصور الناقصة */
(function () {
  'use strict';
  if (window.__td650) return;
  window.__td650 = 1;

  function syncCartBadges() {
    try {
      var mob = document.getElementById('cartBadge');
      var desk = document.getElementById('hdrDesktopCartBadge');
      var uni = document.getElementById('tdUniCartBadge');
      var n = mob ? (parseInt(String(mob.textContent || '').trim(), 10) || 0) : 0;
      var label = n > 99 ? '99+' : String(n);
      if (desk) {
        desk.textContent = label;
        desk.classList.toggle('hidden', n <= 0);
      }
      if (uni && mob) {
        uni.textContent = label;
        uni.classList.toggle('hidden', n <= 0);
      }
    } catch (_) {}
  }

  function syncSearchCount() {
    try {
      var label = document.getElementById('tsrCountLabel');
      var grid = document.getElementById('tsrGrid');
      if (!label || !grid) return;
      var n = grid.querySelectorAll('[data-pid], .pc, .td-fs-card, article').length;
      if (n > 0) {
        var cur = String(label.textContent || '').trim();
        if (!cur || /\(\s*0\s*منتج\s*\)/.test(cur) || /\(\s*\)/.test(cur)) {
          label.textContent = 'نتائج البحث (' + n + ' منتج)';
        }
      }
    } catch (_) {}
  }

  function closeSearchOverlay() {
    try {
      var closeBtn = document.getElementById('tsrCloseBtn');
      var overlay = document.getElementById('tsrOverlay');
      if (closeBtn && overlay && getComputedStyle(overlay).display !== 'none') {
        closeBtn.click();
      }
      var fsClose = document.getElementById('tdFullSearchClose');
      var fs = document.getElementById('tdFullSearchOverlay');
      if (fsClose && fs && getComputedStyle(fs).display !== 'none') {
        fsClose.click();
      }
    } catch (_) {}
  }

  function syncGalleryCounter() {
    try {
      var pm = document.getElementById('productModal');
      if (!pm || getComputedStyle(pm).display === 'none') return;
      var counter = document.getElementById('modalImgCounter');
      var dotsWrap = document.getElementById('modalImgDots');
      if (!counter || !dotsWrap) return;
      var dots = Array.prototype.slice.call(dotsWrap.children || []);
      if (dots.length < 2) return;
      var activeIdx = -1;
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        if (d.classList.contains('active') || d.getAttribute('aria-current') === 'true' || d.getAttribute('data-active') === '1') {
          activeIdx = i;
          break;
        }
      }
      if (activeIdx >= 0) {
        var want = (activeIdx + 1) + '/' + dots.length;
        var cur = String(counter.textContent || '').replace(/\s+/g, '');
        if (/^\d+\/\d+$/.test(cur) && cur !== want) {
          counter.textContent = want;
        }
      }
    } catch (_) {}
  }

  function fillMissingAlt(scope) {
    try {
      var root = scope || document;
      var imgs = root.querySelectorAll ? root.querySelectorAll('img:not([alt]), img[alt=""]') : [];
      for (var i = 0; i < imgs.length; i++) {
        var img = imgs[i];
        var card = img.closest ? img.closest('.pc, .td-fs-card, article, [data-pid]') : null;
        var titleEl = card ? card.querySelector('h2, h3, h4, .pc-title, .pc-name, .td-fs-title') : null;
        var txt = titleEl ? String(titleEl.textContent || '').trim().slice(0, 80) : '';
        img.setAttribute('alt', txt || 'منتج من TrendAB');
      }
    } catch (_) {}
  }

  /* منع الإرسال الفعلي عند إدخال رقم هاتف غير صالح (أقل من 7 أرقام) */
  function blockInvalidPhone(ev) {
    try {
      var btn = ev.target && ev.target.closest ? ev.target.closest('#submitWhatsappOrderBtn') : null;
      if (!btn) return;
      var phoneEl = document.getElementById('custPhone') || document.querySelector('#checkoutCard input[type="tel"]');
      if (!phoneEl) return;
      var digits = String(phoneEl.value || '').replace(/\D/g, '');
      if (digits.length < 7) {
        ev.preventDefault();
        ev.stopPropagation();
        if (typeof ev.stopImmediatePropagation === 'function') ev.stopImmediatePropagation();
        phoneEl.classList.add('td650-phone-err');
        try { phoneEl.focus(); } catch (_) {}
        try {
          if (typeof window.showToast === 'function') {
            window.showToast('يرجى إدخال رقم هاتف صحيح (7 أرقام على الأقل) قبل تأكيد الطلب.');
          }
        } catch (_) {}
        return false;
      }
      phoneEl.classList.remove('td650-phone-err');
    } catch (_) {}
  }

  function boot() {
    syncCartBadges();
    syncSearchCount();
    fillMissingAlt(document);

    document.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      if (t.closest('#submitWhatsappOrderBtn')) {
        blockInvalidPhone(ev);
        return;
      }
      if (t.closest('#hdrDesktopCartBtn, #navCartBtn, [data-tab="tab-cart"], #tdUniCartBtn')) {
        closeSearchOverlay();
        setTimeout(syncCartBadges, 60);
      }
      if (t.closest('#modalImgDots, #modalThumbsRow, #modalPrevImgBtn, #modalNextImgBtn')) {
        setTimeout(syncGalleryCounter, 80);
      }
    }, true);

    document.addEventListener('input', function (ev) {
      var el = ev.target;
      if (el && el.classList && el.classList.contains('td650-phone-err')) {
        var digits = String(el.value || '').replace(/\D/g, '');
        if (digits.length >= 7) el.classList.remove('td650-phone-err');
      }
    }, true);

    try {
      if (window.MutationObserver) {
        var mob = document.getElementById('cartBadge');
        if (mob) {
          new MutationObserver(syncCartBadges).observe(mob, { childList: true, characterData: true, subtree: true });
        }
        var tsr = document.getElementById('tsrGrid');
        if (tsr) {
          new MutationObserver(function () {
            syncSearchCount();
            fillMissingAlt(tsr);
          }).observe(tsr, { childList: true, subtree: true });
        }
        var pg = document.getElementById('productGrid');
        if (pg) {
          new MutationObserver(function () { fillMissingAlt(pg); }).observe(pg, { childList: true, subtree: true });
        }
        var dots = document.getElementById('modalImgDots');
        if (dots) {
          new MutationObserver(syncGalleryCounter).observe(dots, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'aria-current', 'data-active'] });
        }
      }
    } catch (_) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
