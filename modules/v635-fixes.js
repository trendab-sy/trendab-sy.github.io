/* ===== TrendAB v635 — إصلاحان: زر الرجوع من المنتج داخل صفحة الأقسام + تصحيح ربط المنتجات بفئاتها =====
   إضافي فقط: ما بيمسّ أي ملف قديم ولا أي دالة موجودة إلا بغلاف فوقها. */
(function () {
  'use strict';
  if (window.__tdV635) return;
  window.__tdV635 = 1;

  function norm(v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); }
  function id(x) { return document.getElementById(x); }

  /* ================= ١) تصحيح الفئات: خريطة مشروطة =================
     كل مدخل: المنتج، فئته الغلط يلي منعرفها، وفئته الصح.
     الشرط: ما بنلمس المنتج إلا إذا كان لسا بالغلط بالضبط.
     إذا صاحب المتجر صلّحه من لوحة الإدارة، الشرط ما بيتحقق وبينطفئ المدخل لحاله.
     بلا فئة جديدة، بلا حذف فئة، بلا إعادة تسمية: كل الأهداف أنواع موجودة أصلاً. */
  var FIX = {
    /* أطفال في قسم النسائي */
    'p_1796591985865': { cat: 'أطفال', sub: 'أطقم', fromCat: 'نسائي', fromSub: 'جاكيتات ومعاطف' },
    /* طقم شرعي (طقم لا عباية) */
    'p_1798052670992': { cat: 'نسائي', sub: 'أطقم', fromCat: 'نسائي', fromSub: 'عباية' },
    /* ملاحظة: p_1798049976140 «بيجامة مخمل سوفت وجهين مبطن دبل» ما انلمس — اسمها ووصفها بيجامة
       وكل صورها نظارات شمسية. تباين ببيانات المنتج نفسه، وبيحتاج قرار صاحب المتجر. */
    /* كارديغان كان تحت «فساتين» */
    'p_1796673203906': { cat: 'نسائي', sub: 'جاكيتات ومعاطف', fromCat: 'نسائي', fromSub: 'فساتين' },
    /* عباية كانت تحت «فساتين» */
    'p_1795803636037': { cat: 'نسائي', sub: 'عباية', fromCat: 'نسائي', fromSub: 'فساتين' },
    /* طقم بيجامة كان تحت «بلوزات وقمصان» */
    'p_1796422495184': { cat: 'نسائي', sub: 'بيجاما', fromCat: 'نسائي', fromSub: 'بلوزات وقمصان' },
    /* جاكيت كان تحت «بلوزات وقمصان» */
    'p_1795375090465': { cat: 'نسائي', sub: 'جاكيتات ومعاطف', fromCat: 'نسائي', fromSub: 'بلوزات وقمصان' },
    /* «منوعات» بتنشال: الثلاثة لمنوعات موجودة أصلاً */
    'p_1797881287675': { cat: 'إكسسوارات', sub: 'أقراط', fromCat: 'إكسسوارات', fromSub: 'منوعات' },
    'p_1797709127046': { cat: 'إكسسوارات', sub: 'حقيبة نسائية', fromCat: 'إكسسوارات', fromSub: 'منوعات' },
    'p_1795956601394': { cat: 'نسائي', sub: 'أفرول', fromCat: 'نسائي', fromSub: 'منوعات' }
  };

  var fixesDone = 0;
  function applyFixes() {
    var ps = (window.state && Array.isArray(window.state.products)) ? window.state.products : null;
    if (!ps) return 0;
    var n = 0, i, p, f;
    for (i = 0; i < ps.length; i++) {
      p = ps[i];
      if (!p || !p.id) continue;
      f = FIX[String(p.id)];
      if (!f) continue;
      if (norm(p.category) !== norm(f.fromCat) || norm(p.subCategory) !== norm(f.fromSub)) continue;
      p.category = f.cat;
      p.subCategory = f.sub;
      n++;
    }
    fixesDone += n;
    return n;
  }

  /* «منوعات» ما بتضل بقوائم الفئات الفرعية بأي مكان بالواجهة */
  function stripMisc() {
    var cfg = window.state && window.state.storeConfig;
    if (!cfg) return;
    var keys = ['dynamicSubCategories', 'customSubCategories', 'removedSubCategories'];
    for (var i = 0; i < keys.length; i++) {
      var a = cfg[keys[i]];
      if (!Array.isArray(a)) continue;
      var has = false, j;
      for (j = 0; j < a.length; j++) if (norm(a[j]) === 'منوعات') { has = true; break; }
      if (!has) continue;
      cfg[keys[i]] = a.filter(function (x) { return norm(x) !== 'منوعات'; });
    }
  }

  function catsOpen() {
    var m = id('allCatsModal');
    if (!m) return false;
    var cs = getComputedStyle(m);
    return !m.classList.contains('hidden') && cs.display !== 'none' && cs.visibility !== 'hidden';
  }

  function refreshCats() {
    try { if (catsOpen() && typeof window.renderSplitAllCats === 'function') window.renderSplitAllCats(); } catch (_) {}
  }

  function tick() {
    stripMisc();
    if (applyFixes()) refreshCats();
  }

  /* ================= ٢) زر الرجوع: منتج من صفحة الأقسام =================
     السبب: v630-nav بيسكّر كل «صفحة كاملة» قبل ما يفتح المنتج، وصفحة الأقسام
     من ضمنها — فبتنسكّر الأقسام كلها لحظة فتح المنتج، والرجوع بعدها بيطلع للرئيسية.
     الحل: وقت فتح منتج من داخل الأقسام، منمنع تدخّل الرجوع على الأقسام، فبتضل
     تحتها. الرجوع بعدها بيسكّر المنتج بس، وبيضل الواقف على الفئة. */
  var suppress = 0;

  function markProductOpen() {
    suppress = 1;
    setTimeout(function () { suppress = 0; }, 1600);
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || typeof t.closest !== 'function') return;
    if (t.closest('[data-td632-pid]')) markProductOpen();
  }, true);

  /* تنظيف إدخال التاريخ يلي بيضل معلّق إذا انسكّر المنتج بزر ✕ بدل الرجوع */
  var inPop = 0, popLock = 0;
  function prodEntry() {
    var s = window.history && window.history.state;
    if (!s || typeof s !== 'object') return false;
    return s.tdModal === 'product' || s.tdOverlay === 'product' || s.layer === 'productModal';
  }
  function onProdClosed() {
    if (!catsOpen()) return;
    if (Date.now() - inPop < 900) return;
    if (!prodEntry()) return;
    popLock = 1;
    try { history.back(); } catch (_) {}
    setTimeout(function () { popLock = 0; }, 1200);
  }
  window.addEventListener('popstate', function () { inPop = Date.now(); }, true);

  function wrapBackAction() {
    var cur = window.tdCatsBackAction;
    if (typeof cur !== 'function' || cur.__td635) return;
    var w = function () {
      if (suppress) return;             /* منتج عم يفتح من الأقسام: ما نلمس الأقسام */
      if (popLock) { popLock = 0; return; } /* إدخال تاريخ معلّق انشال */
      return cur.apply(this, arguments);
    };
    w.__td635 = 1;
    window.tdCatsBackAction = w;
  }

  function watchProduct() {
    var pm = id('productModal');
    if (!pm || pm.__td635) return;
    pm.__td635 = 1;
    if (!('MutationObserver' in window)) return;
    new MutationObserver(function () {
      if (!pm.classList.contains('hidden')) { suppress = 0; return; }
      onProdClosed();
    }).observe(pm, { attributes: true, attributeFilter: ['class'] });
  }

  /* ================= التشغيل ================= */
  function boot() {
    tick();
    wrapBackAction();
    watchProduct();
    /* v630 بيلفّ الدوال بعد التحميل وبعد ١٢٠٠ و٣٢٠٠ مللي — منعيد التلفّي بعدها */
    setTimeout(function () { wrapBackAction(); watchProduct(); tick(); }, 400);
    setTimeout(function () { wrapBackAction(); watchProduct(); tick(); }, 1400);
    setTimeout(function () { wrapBackAction(); watchProduct(); tick(); }, 3400);
    setInterval(tick, 1500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
