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

  function wrapModalSlides() {
    var track = document.getElementById('modalGalleryTrack');
    if (!track) return;
    var directImgs = track.querySelectorAll(':scope > img');
    for (var i = 0; i < directImgs.length; i++) {
      var im = directImgs[i];
      im.setAttribute('loading', 'eager');
      im.setAttribute('decoding', 'async');
      var wrap = document.createElement('div');
      wrap.className = 'td-slide-wrap';
      track.insertBefore(wrap, im);
      wrap.appendChild(im);
      delete im.dataset.tdShim;
      bindShimmerImg(im);
    }
  }

  async function cropAndReSearch(region, btn) {
    var modal = document.getElementById('tdVisualSearchModal');
    if (!modal) return;
    var preview = modal.querySelector('img');
    if (!preview || !preview.src) return;
    modal.querySelectorAll('.td-crop-btn').forEach(function (x) { x.classList.remove('on'); });
    if (btn) btn.classList.add('on');
    try {
      var im = new Image();
      if (!/^data:/.test(preview.src)) im.crossOrigin = 'anonymous';
      await new Promise(function (res, rej) { im.onload = res; im.onerror = rej; im.src = preview.src; });
      var w = im.naturalWidth || im.width, h = im.naturalHeight || im.height;
      var sy = region === 'bottom' ? Math.round(h * 0.42) : 0;
      var sh = region === 'top' ? Math.round(h * 0.58) : (region === 'bottom' ? (h - sy) : h);
      var c = document.createElement('canvas');
      var sc = Math.min(1, 768 / Math.max(w, sh));
      c.width = Math.max(1, Math.round(w * sc));
      c.height = Math.max(1, Math.round(sh * sc));
      c.getContext('2d').drawImage(im, 0, sy, w, sh, 0, 0, c.width, c.height);
      var b64 = c.toDataURL('image/jpeg', 0.80).split(',')[1];
      var st = window.state || {}, prods = Array.isArray(st.products) ? st.products : [];
      var cat = prods.filter(function (p) { return p && p.inStock !== false; }).slice(0, 100).map(function (p) {
        return { id: p.id, name: p.name, category: p.category, sub: p.subCategory || '', colors: Array.isArray(p.colors) ? p.colors.join(',') : (p.colors || '') };
      });
      var r = await fetch('https://trendab-ai.trendab-store.workers.dev', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ visualSearch: true, imageBase64: b64, imageMime: 'image/jpeg', catalog: cat })
      });
      var data = await r.json().catch(function () { return {}; });
      var ids = new Set((Array.isArray(data.matches) ? data.matches.map(function (m) { return String(m.id); }) : (data.productIds || []).map(String)));
      var cards = modal.querySelectorAll('[data-pid], .pc');
      if (ids.size) {
        cards.forEach(function (card) {
          var pid = String(card.getAttribute('data-pid') || '');
          if (pid) card.style.display = ids.has(pid) ? '' : 'none';
        });
      }
    } catch (_) {}
  }

  function injectVsCropBar() {
    var modal = document.getElementById('tdVisualSearchModal');
    if (!modal || modal.querySelector('.td-crop-bar')) return;
    var anchor = modal.querySelector('img');
    if (!anchor || !anchor.parentElement || !anchor.parentElement.parentElement) return;
    var bar = document.createElement('div');
    bar.className = 'td-crop-bar';
    [['full', 'كامل الصورة', true], ['top', 'الجزء العلوي', false], ['bottom', 'الجزء السفلي', false]].forEach(function (it) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'td-crop-btn' + (it[2] ? ' on' : '');
      b.textContent = it[1];
      b.onclick = function () { cropAndReSearch(it[0], b); };
      bar.appendChild(b);
    });
    anchor.parentElement.parentElement.appendChild(bar);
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
    wrapModalSlides();
    scanImages(document);
    injectPriceSteppers();
    injectVsCropBar();
  });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      scanImages(document);
      injectPriceSteppers();
      mo.observe(document.body, { childList: true, subtree: true });
    });
  } else {
    wrapModalSlides();
    scanImages(document);
    injectPriceSteppers();
    injectVsCropBar();
    mo.observe(document.body, { childList: true, subtree: true });
  }
})();
