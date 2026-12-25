/* === TrendAB v645 — category circles must show photos again + fixed search placeholder === */
(function () {
  'use strict';

  /* ---------- 1) دوائر الفئات: صورة حقيقية دايماً ---------- */
  function catName(item) {
    var n = item.getAttribute('data-rail') || '';
    var lbl = item.querySelector('.td-rail-lbl, .td-rail-name, span:not(.td-rail-ico)');
    if (lbl && lbl.textContent.trim()) n = lbl.textContent.trim();
    if (!n) n = (item.getAttribute('aria-label') || '').split('—')[0].trim();
    return n.replace(/^جميع الفئات$/, 'الكل').trim();
  }

  function firstImage(cat) {
    var ps = (window.state && window.state.products) || [];
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i];
      if (!p || p.hidden || p.isDraft) continue;
      if (cat && cat !== 'الكل' && String(p.category || '') !== cat) continue;
      var img = p.image || (Array.isArray(p.images) && p.images[0]) || '';
      if (img) return img;
    }
    return '';
  }

  function proxied(u) {
    if (!u) return '';
    if (/^https?:\/\//i.test(u) && /i\.ibb\.co/i.test(u) && !/wsrv\.nl/i.test(u)) {
      return 'https://wsrv.nl/?url=' + encodeURIComponent('i.ibb.co/' + u.replace(/^https?:\/\/i\.ibb\.co\//i, '')) + '&w=200&we&output=webp&q=80';
    }
    return u;
  }

  function fillCircle(item) {
    var ico = item.querySelector('.td-rail-ico');
    if (!ico) return;
    var img = ico.querySelector('img');
    var cat = catName(item);
    if (!cat || cat === "الكل") return;
    var src = proxied(firstImage(cat));
    if (!src) return;
    if (!img) {
      img = document.createElement('img');
      img.className = 'td-rail-img';
      img.alt = cat;
      img.loading = 'lazy';
      img.decoding = 'async';
      ico.appendChild(img);
    }
    var cur = img.getAttribute('src') || '';
    /* صورة الشعار/الأيقونة مش صورة فئة — لازم تنبدل بصورة منتج حقيقية */
    var isLogo = /icon-\d+\.png|favicon|logo/i.test(cur);
    var broken = isLogo || item.querySelector('.td631-broken') || (img.complete && img.naturalWidth === 0 && cur);
    if (!cur || broken) {
      if (cur !== src) img.setAttribute('src', src);
      img.style.opacity = '1';
      img.style.visibility = 'visible';
      img.classList.remove('td-wait-img');
      var wrap = img.parentElement;
      if (wrap) { wrap.classList.remove('td631-broken'); wrap.classList.add('td-img-loaded'); }
    }
    /* أخفي الأيقونة البديلة إذا الصورة موجودة */
    var svg = ico.querySelector('svg');
    if (svg && img && img.getAttribute('src')) svg.style.display = 'none';
  }

  function circles() {
    var items = document.querySelectorAll('#tdCatRail .td-rail-item, #circularStoryRow .td-rail-item, .td-rail-item');
    for (var i = 0; i < items.length; i++) {
      try { fillCircle(items[i]); } catch (_) {}
    }
  }

  /* ---------- 2) placeholder البحث ثابت ---------- */
  function placeholder() {
    var FIX = 'ابحث في تريند أَب...';
    var i = document.getElementById('searchInput');
    if (i && i.placeholder !== FIX) i.placeholder = FIX;
    var j = document.getElementById('tdFullSearchInput');
    if (j && j.placeholder !== FIX) j.placeholder = FIX;
    var anim = document.querySelectorAll('.trendab-anim-ph');
    for (var k = 0; k < anim.length; k++) {
      if (anim[k].style.display !== 'none') anim[k].style.display = 'none';
    }
  }

  /* ---------- 3) شارة التوفر: على اليسار، ونص «بالطلب» للمنتج العالمي ---------- */
  function badge() {
    /* v647: النقل واللون صار مسؤولية v646-fixes.js — هون بنحدّث النص بس
       حتى ما تتنازع الوحدتين على مكان الشارة (كانت الرجفة من هون). */
    var p = window.selectedModalProduct;
    var glob = false;
    try {
      glob = (p && typeof window.tdIsGlobalProd === 'function') ? !!window.tdIsGlobalProd(p) : !!(p && (p.origin === 'global' || p.isGlobal || p.imported));
    } catch (_) {}
    var b = document.getElementById('tdModalStockBadge') || document.querySelector('#productModal .td-stock-badge');
    if (!b) return;
    var want = glob ? 'بالطلب' : (p && p.inStock === false ? '\u2715 غير متوفر' : '\u2713 متوفر');
    if (b.textContent.trim() !== want) b.textContent = want;
    b.classList.toggle('td645-badge-global', glob);
  }

  /* ---------- 4) صف فلاتر الصفحة: كان مقصوص من فوق وملزوق بالبطاقات ---------- */
  function sortBar() {
    var pills = document.querySelectorAll('.td-cat-sort-pill');
    for (var i = 0; i < pills.length; i++) {
      var bar = pills[i].parentElement;
      if (bar && !bar.classList.contains('td645-sortbar')) bar.classList.add('td645-sortbar');
    }
  }

  /* ---------- 5) صور الفئات الفرعية: مفتاح الأدمن فيه سلاش ----------
     فايربيس بيرفض مفاتيح فيها «/»، فالأدمن بيحفظ «نسائي--فساتين».
     v632 بيقرأ «نسائي/فساتين» بـadminCover وkeyNorm (ما بتشيل السلاش)،
     فما في ولا مفتاح بيطابق. هون منضيف نسخة السلاش على نفس خريطة الإعدادات. */
  var aliasDone = false;

  function safeKey(k) { return String(k || '').replace(/\//g, '--'); }

  function imageMap() {
    var st = window.state;
    var c = st && st.storeConfig;
    var m = c && c.categoryImages;
    return (m && typeof m === 'object') ? m : null;
  }

  function aliasKeys() {
    var m = imageMap();
    if (!m) return false;
    var changed = false, k, v, slash;
    for (k in m) {
      if (!Object.prototype.hasOwnProperty.call(m, k)) continue;
      v = m[k];
      if (typeof v !== 'string' || !v) continue;
      if (k.indexOf('--') === -1) continue;
      slash = k.replace(/--/g, '/');
      if (!m[slash]) { m[slash] = v; changed = true; }
    }
    return changed;
  }

  function coverUrl(u) {
    if (!u) return '';
    try {
      if (typeof window.__safeUrl === 'function') return window.__safeUrl(u, '') || u;
    } catch (_) {}
    return proxied(u) || u;
  }

  /* لو المربع انرسم قبل ما تنضاف المفاتيح، منحطّ صورة الأدمن بيدنا */
  function subCovers() {
    var m = imageMap();
    if (!m) return;
    var tiles = document.querySelectorAll('.td632-t[data-td632-sub]');
    if (!tiles.length) return;
    var active = document.querySelector('.td632-r[aria-current="true"]');
    var head = document.querySelector('.td632-h h1');
    var cat = (active && (active.getAttribute('data-td632-cat') || '').trim()) ||
              (head && head.textContent.trim()) || '';
    if (!cat) return;
    for (var i = 0; i < tiles.length; i++) {
      var sub = (tiles[i].getAttribute('data-td632-sub') || '').trim();
      if (!sub) continue;
      var raw = m[cat + '/' + sub] || m[safeKey(cat + '/' + sub)] || '';
      if (typeof raw !== 'string' || !raw) continue;
      var u = coverUrl(raw);
      if (!u) continue;
      var img = tiles[i].querySelector('img');
      if (!img) continue;
      if (img.getAttribute('src') !== u) {
        img.setAttribute('src', u);
        img.classList.remove('td631-broken');
        tiles[i].classList.remove('td631-broken');
      }
    }
  }

  function run() {
    try { circles(); } catch (_) {}
    try { placeholder(); } catch (_) {}
    try { badge(); } catch (_) {}
    try { sortBar(); } catch (_) {}
    try {
      if (aliasKeys() && !aliasDone && typeof window.renderSplitAllCats === 'function') {
        aliasDone = true;
        window.renderSplitAllCats();
      }
    } catch (_) {}
    try { subCovers(); } catch (_) {}
  }

  function boot() {
    run();
    var n = 0;
    var iv = setInterval(function () { run(); if (++n > 30) clearInterval(iv); }, 700);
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
  window.addEventListener('load', function () { setTimeout(boot, 100); });
})();
