(function () {
  'use strict';
  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }

  function bindShimmerImg(img) {
    if (!img || img.dataset.tdShim) return;
    if (/logo|icon/i.test((img.alt || '') + ' ' + (img.className || ''))) return;
    var host = img.parentElement;
    if (!host) return;
    img.dataset.tdShim = '1';
    if (img.complete && img.naturalWidth > 0) return;
    img.classList.add('td-wait-img');
    host.classList.add('td-shimmer-host');
    var done = function () { host.classList.add('td-img-ready'); };
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
    setTimeout(done, 4000);
  }

  function scanImages(root) {
    var list = (root || document).querySelectorAll('main img, .pc img, #modalGalleryTrack img, #productModal img, #tdVisualSearchModal img, #tdVsPageBody img');
    for (var i = 0; i < list.length; i++) {
      var im = list[i];
      if (!im.getAttribute('decoding')) im.setAttribute('decoding', 'async');
      if (i < 4) {
        if (!im.getAttribute('fetchpriority')) im.setAttribute('fetchpriority', 'high');
      } else if (!im.getAttribute('loading')) {
        im.setAttribute('loading', 'lazy');
      }
      bindShimmerImg(im);
    }
  }

  function stepRange(which, dir) {
    var minEl = document.getElementById('tfdMinRange');
    var maxEl = document.getElementById('tfdMaxRange');
    if (!minEl || !maxEl) return;
    var maxLim = Number(maxEl.max || 100);
    var step = Math.max(1, Math.round(maxLim / 40));
    var lo = Number(minEl.value || 0);
    var hi = Number(maxEl.value || maxLim);
    if (which === 'min') {
      lo = Math.max(0, Math.min(hi, lo + dir * step));
      minEl.value = String(lo);
      minEl.dispatchEvent(new Event('input', { bubbles: true }));
    } else {
      hi = Math.min(maxLim, Math.max(lo, hi + dir * step));
      maxEl.value = String(hi);
      maxEl.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }

  function injectPriceSteppers() {
    var bounds = document.getElementById('tfdBoundMin');
    if (!bounds || !bounds.parentElement) return;
    var sec = bounds.parentElement.parentElement;
    if (!sec || sec.querySelector('.td-price-steppers')) return;
    var row = document.createElement('div');
    row.className = 'td-price-steppers';
    row.innerHTML =
      '<div class="td-step-box"><button type="button" class="td-step-btn" data-td-step="min:-1" aria-label="إنقاص الأدنى">−</button><span>الأدنى</span><button type="button" class="td-step-btn" data-td-step="min:1" aria-label="زيادة الأدنى">+</button></div>' +
      '<div class="td-step-box"><button type="button" class="td-step-btn" data-td-step="max:-1" aria-label="إنقاص الأقصى">−</button><span>الأقصى</span><button type="button" class="td-step-btn" data-td-step="max:1" aria-label="زيادة الأقصى">+</button></div>';
    row.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-td-step]');
      if (!btn) return;
      var parts = btn.getAttribute('data-td-step').split(':');
      stepRange(parts[0], Number(parts[1]));
    });
    sec.appendChild(row);
  }

  var mo = new MutationObserver(function () {
    scanImages(document);
    injectPriceSteppers();
  });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      scanImages(document);
      injectPriceSteppers();
      mo.observe(document.body, { childList: true, subtree: true });
    });
  } else {
    scanImages(document);
    injectPriceSteppers();
    mo.observe(document.body, { childList: true, subtree: true });
  }
})();
