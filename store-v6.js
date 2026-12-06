/* TrendAB — store-v6.js (v174)
   محرك البحث العربي الذكي، الفهرسة المسبقة للسرعة الفائقة، والتحميل المسبق للصور أثناء الخمول. */
(function () {
  'use strict';
  function normAr(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .replace(/\s+/g, ' ')
      .trim();
  }
  window.tdNormAr = normAr;

  var _idxSig = '';
  var _idxMap = {};
  function ensureIndex() {
    var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    var sig = prods.length + ':' + (prods[0] ? prods[0].id : '') + ':' + (prods[prods.length - 1] ? prods[prods.length - 1].id : '');
    if (sig === _idxSig) return _idxMap;
    _idxSig = sig;
    _idxMap = {};
    for (var i = 0; i < prods.length; i++) {
      var p = prods[i];
      if (!p) continue;
      _idxMap[p.id] = normAr([p.name, p.category, p.subCategory, p.desc, p.brand].filter(Boolean).join(' '));
    }
    return _idxMap;
  }

  window.tdSmartSearch = function (query) {
    var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    var nq = normAr(query);
    if (!nq) return prods;
    var tokens = nq.split(' ').filter(Boolean);
    var map = ensureIndex();
    var scored = [];
    for (var i = 0; i < prods.length; i++) {
      var p = prods[i];
      if (!p) continue;
      var hay = map[p.id] || '';
      var allMatch = true;
      for (var t = 0; t < tokens.length; t++) {
        if (hay.indexOf(tokens[t]) === -1) { allMatch = false; break; }
      }
      if (!allMatch) continue;
      var titleNorm = normAr(p.name);
      var score = titleNorm.indexOf(nq) !== -1 ? 100 : 50;
      if (p.inStock !== false) score += 10;
      scored.push({ p: p, s: score });
    }
    scored.sort(function (a, b) { return b.s - a.s; });
    return scored.map(function (x) { return x.p; });
  };

  /* التحميل المسبق الذكي لصور أول 8 منتجات أثناء الخمول لسرعة فائقة */
  var _prefetched = false;
  function warmThumbnails() {
    if (_prefetched) return;
    var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    if (!prods.length) return;
    _prefetched = true;
    var limit = Math.min(8, prods.length);
    for (var i = 0; i < limit; i++) {
      var src = prods[i] && prods[i].image;
      if (!src) continue;
      var opt = (typeof window.tdThumbUrl === 'function') ? window.tdThumbUrl(src) : src;
      var img = new Image();
      img.decoding = 'async';
      img.src = opt;
    }
  }
  var idle = window.requestIdleCallback ? function (fn) { window.requestIdleCallback(fn, { timeout: 2500 }); } : function (fn) { setTimeout(fn, 900); };
  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () { idle(warmThumbnails); }, 1200);
  });
})();
