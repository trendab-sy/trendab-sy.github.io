(function () {
  'use strict';
  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }

  function bindShimmerImg(img) {
    if (!img || img.dataset.tdShim) return;
    var host = img.closest('.pc-img, .pc-media, .modal-img-wrap, .gallery-slide') || img.parentElement;
    if (!host || (host.clientWidth < 50 && !img.closest('.pc, #modalGalleryTrack'))) return;
    img.dataset.tdShim = '1';
    host.classList.add('td-shimmer-host');
    var done = function () { host.classList.add('td-img-ready'); };
    if (img.complete && img.naturalWidth > 0) { done(); return; }
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
    setTimeout(done, 8000);
  }

  function scanImages(root) {
    var list = (root || document).querySelectorAll('.pc img, #modalGalleryTrack img, [data-cat-grid] img');
    for (var i = 0; i < list.length; i++) bindShimmerImg(list[i]);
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

  function enhanceVsPieceTabs() {
    var body = document.getElementById('tdVsPageBody');
    if (!body || body.querySelector('.td-piece-tabs')) return;
    var chips = body.querySelectorAll('button');
    var pieces = [];
    for (var i = 0; i < chips.length; i++) {
      var t = (chips[i].textContent || '').trim();
      if (t.indexOf('🔍 ') === 0) pieces.push(t.slice(2).trim());
    }
    if (pieces.length < 2) return;
    var bar = document.createElement('div');
    bar.className = 'td-piece-tabs';
    var mk = function (label, key, active) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'td-piece-tab' + (active ? ' on' : '');
      b.textContent = label;
      b.onclick = function () {
        bar.querySelectorAll('.td-piece-tab').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        var cards = body.querySelectorAll('[data-vs-card], .pc, a[data-pid]');
        var kw = key.split(/\s+/)[0] || '';
        cards.forEach(function (c) {
          if (!kw) { c.style.display = ''; return; }
          var txt = (c.textContent || '');
          c.style.display = txt.indexOf(kw) >= 0 ? '' : 'none';
        });
      };
      return b;
    };
    bar.appendChild(mk('الكل', '', true));
    pieces.forEach(function (pc) { bar.appendChild(mk(pc, pc, false)); });
    body.insertBefore(bar, body.firstChild);
  }

  var mo = new MutationObserver(function () {
    scanImages(document);
    injectPriceSteppers();
    enhanceVsPieceTabs();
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
