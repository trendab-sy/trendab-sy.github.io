/* TrendAB v615 — الرئيسية بأقسام (20 منتجاً لكل قسم + سهم صغير بلا نص لكل قسم)، وسكلتون لصفحة القسم.
   الفكرة: لا نبني كرتاً جديداً. نأخذ كروت الشبكة التي رسمها renderShop ونستنسخها إلى أشرطة.
   هكذا تبقى الأسعار والشارات والمفضلة كما هي بالحرف، ولا تظهر صورة إضافية واحدة.
   الصور: كل كرت بعد الرابع يبقى data-src، وv609 هو الذي يكشف القريب فقط.
   التراجع: احذف سطر السكربت من index.html — تعود الشبكة كما هي اليوم بلا أي أثر آخر. */
(function () {
  'use strict';

  var HOME = 'td610Home';
  // sub: سطر صغير تحت العنوان يوضّح شو جوا القسم (v614) — العدد يُضاف بعده تلقائياً بشارة.
  var SECTIONS = [
    { id: 'newest', label: 'وصل حديثاً', sub: 'آخر ما وصل إلى المتجر', limit: 20, newest: true, more: { type: 'newest' } },
    { id: 'women', label: 'نسائي', sub: 'أزياء نسائية', limit: 20, cats: ['نسائي', 'عبايات'], more: { type: 'cat', value: 'نسائي' } },
    { id: 'men', label: 'رجالي', sub: 'أزياء رجالية', limit: 20, cats: ['رجالي'], more: { type: 'cat', value: 'رجالي' } },
    { id: 'kids', label: 'أطفال', sub: 'أزياء أطفال', limit: 20, cats: ['أطفال', 'أطفال صبياني', 'أطفال بناتي'], more: { type: 'cat', value: 'أطفال' } },
    { id: 'acc', label: 'إكسسوارات', sub: 'حقائب وعدسات وإكسسوارات', limit: 20, cats: ['إكسسوارات', 'حقيبة', 'عدسات'], more: { type: 'cat', value: 'إكسسوارات' } },
    { id: 'tech', label: 'ساعات وإلكترونيات', sub: 'ساعات وأجهزة إلكترونية', limit: 20, cats: ['ساعات وإلكترونيات'], more: { type: 'cat', value: 'ساعات وإلكترونيات' } }
  ];

  var CSS = [
    '.td610-sec{margin:0 0 14px;}',
    '.td610-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:2px 2px 8px;}',
    // v614: هيدر واحد لكل قسم — عنوان كبير، وتحته سطر صغير (شو جوا القسم · عدد المنتجات كشارة).
    '.td610-headmain{display:flex;flex-direction:column;gap:3px;min-width:0;}',
    // v617: هيدر القسم صف واحد — السطر الوصفي + شارة العدد جنبه + السهم بالطرف التاني
    '.td610-headrow{flex-direction:row!important;align-items:center!important;gap:8px!important;}',
    '.td610-headrow .td610-title{flex:0 1 auto!important;min-width:0!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;}',
    '.td610-title{font-size:17px;font-weight:900;color:#1c1917;letter-spacing:-.2px;line-height:1.25;}',
    '.td610-sub{display:flex;align-items:center;gap:5px;min-width:0;font-size:12px;font-weight:700;color:#57534e;line-height:1.4;}',
    '.td610-subtxt{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
    '.td610-count{flex:0 0 auto;font-size:12px;font-weight:900;color:#0b5f58;background:#e7f5f2;border:1px solid #bfe7df;border-radius:999px;padding:1px 9px;white-space:nowrap;letter-spacing:0;}',
    'html[data-theme="dark"] .td610-title{color:#f1f5f9;}',
    'html[data-theme="dark"] .td610-sub{color:#94a3b8;}',
    'html[data-theme="dark"] .td610-count{color:#5eead4;background:rgba(45,212,191,.14);border-color:rgba(45,212,191,.30);}',
    // v617: صف دوائر الأقسام رجع للرئيسية تحت الهيرو مباشرة (كان مخفياً في v614).
    // الشكل والقياسات النهائية في modules/v617-cats.css.
    '.td610-more{position:relative;flex:0 0 auto;width:38px;height:38px;display:flex;align-items:center;justify-content:center;padding:0;border-radius:999px;color:#0f766e;background:#ecfdf5;border:1px solid #99f6e4;cursor:pointer;}',
    '.td610-more::after{content:"";position:absolute;inset:-6px;border-radius:999px;}',
    '.td610-more svg{display:block;}',
    'html[data-theme="dark"] .td610-more{color:#5eead4;background:rgba(45,212,191,.12);border-color:rgba(45,212,191,.30);}',
    '.td610-rail{display:flex;gap:10px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x proximity;padding:0 0 6px;scrollbar-width:none;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y;overscroll-behavior-x:contain;}',
    '.td610-rail::-webkit-scrollbar{display:none;}',
    '.td610-cell{flex:0 0 calc(50% - 5px);min-width:calc(50% - 5px);max-width:calc(50% - 5px);scroll-snap-align:start;}',
    '.td610-cell>*{width:100%!important;margin:0!important;}',
    '.td610-cell .pc{display:flex!important;flex-direction:column!important;height:100%!important;}',
    '.td610-cell .pc-img,.td610-cell .pc-img-wrap,.td610-cell article>div:first-child{aspect-ratio:var(--td-card-ar,3/4)!important;height:auto!important;max-height:none!important;min-height:0!important;overflow:hidden!important;position:relative!important;}',
    '.td610-cell .pc{border-radius:14px!important;overflow:hidden!important;background:#fff;border:1px solid rgba(28,25,23,.07);}',
    '.td610-cell .pc h3,.td610-cell .pc .pc-title{font-size:12px!important;line-height:1.35!important;}',
    '.td610-cell .pc .pc-price{font-size:13px!important;}',
    '.td610-cell .pc .pc-wish-btn,.td610-cell .pc .pc-heart{width:28px!important;height:28px!important;}',
    '.td610-cell .pc-img img,.td610-cell .pc-img-wrap img{opacity:1!important;}',
    '.td610-cell .pc-img::before,.td610-cell .pc-img::after,.td610-cell .pc-img-wrap::before,.td610-cell .pc-img-wrap::after{content:none!important;display:none!important;animation:none!important;background:none!important;}',
    '.td610-cell img{width:100%!important;height:100%!important;max-height:none!important;object-fit:cover!important;object-position:center 20%!important;display:block!important;}',
    'body.td610-home #productGrid{display:none!important;}',
    'body.td610-home #td610Home{margin-top:4px!important;}',
    'body.td610-home #tdBrowserAppBanner{margin-top:4px!important;padding-top:4px!important;padding-bottom:4px!important;}',
    'body.td610-home .v41-delivery{padding-top:4px!important;padding-bottom:4px!important;}',
    'body.td610-home #tdQuickChipsSlot .td-shein-tab{padding-top:6px!important;padding-bottom:6px!important;}',
    'body.td610-home #temuTrustBar{padding-top:2px!important;padding-bottom:2px!important;}',
    'body.td610-home .td610-head{padding:0 2px 6px!important;}',
    'body.td610-home .v41-delivery{margin-top:4px!important;}',
    'body.td610-home #heroSlidesBar{margin-top:4px!important;padding-top:0!important;padding-bottom:0!important;height:140px!important;max-height:140px!important;}',
    'body.td610-home #heroSlidesTrack{height:130px!important;max-height:130px!important;}',
    'body.td610-home #heroSlidesBar .hs{height:118px!important;max-height:118px!important;}',
    // v617: صف دوائر الأقسام تحت الهيرو — الدوائر كلها بتتسع بعرض الشاشة بلا قص ولا نص مقطوع.
    'body.td610-home #tdCatRail{display:flex!important;align-items:flex-start!important;justify-content:space-between!important;gap:4px!important;height:auto!important;max-height:none!important;padding:4px 0 2px!important;overflow-x:auto!important;overflow-y:visible!important;scroll-snap-type:none!important;}',
    'body.td610-home #tdCatRail .td-rail-item{flex:1 1 0!important;width:auto!important;min-width:50px!important;max-width:none!important;gap:5px!important;padding:0!important;scroll-snap-align:none!important;}',
    'body.td610-home #tdCatRail .td-rail-ico,body.td610-home #tdCatRail .td-rail-ico:has(>.td-rail-img){width:44px!important;height:44px!important;min-height:44px!important;flex:0 0 44px!important;border-radius:999px!important;}',
    'body.td610-home #tdCatRail .td-rail-lbl{font-size:10px!important;line-height:1.2!important;max-width:100%!important;white-space:normal!important;text-overflow:clip!important;text-align:center!important;display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important;overflow:hidden!important;}',
    'body.td610-home #noonDealsSection{height:205px!important;max-height:205px!important;overflow:hidden!important;}',
    'body.td610-home #noonDealsSection .td-deal-hero{height:143px!important;max-height:143px!important;}',
    'body.td610-home #noonDealsRow{max-height:150px!important;}',
    'body.td610-home #tdCatRail{margin-top:5px!important;}',
    'body.td610-home #tdFeedViewport{margin-top:4px!important;}',
    'body.td610-home #noonDealsSection{margin-top:2px!important;}',
    'body.td610-home #heroSlidesDots{margin-top:2px!important;}',
    'body.td610-home #noonDealsSection{margin-bottom:0!important;}',
    'body.td610-home #temuTrustBar{margin-top:0!important;margin-bottom:0!important;}',
    'body.td610-home #heroSlidesBar{margin-bottom:0!important;}',
    'body.td610-home #circularStoryRow{margin:0!important;padding-top:0!important;padding-bottom:0!important;}',
    'body.td610-home #tdQuickChipsSlot{margin-top:0!important;margin-bottom:0!important;}',
    'body.td610-home #govSelect{margin-top:0!important;margin-bottom:0!important;}',
    'body.td610-home .td610-sec:first-child .td610-head{padding-top:6px!important;}',
    '#tdCategoryPage .h-scroll{flex-wrap:wrap!important;overflow-x:visible!important;row-gap:6px!important;}',
    'body.td-in-cat #tdCatHeroSubs{flex-wrap:wrap!important;overflow-x:visible!important;row-gap:6px!important;padding-bottom:0!important;}',
    'body.td-in-cat #tdCategoryHero{padding-top:12px!important;padding-bottom:8px!important;margin-top:8px!important;}',
    'body.td-in-cat #tdCategoryPage>.h-scroll{padding:2px 0 4px!important;row-gap:4px!important;margin-bottom:0!important;}',
    'body.td-in-cat .td-cat-sort-pill{font-size:10.5px!important;padding:4px 9px!important;line-height:1.1!important;}',
    'body.td-in-cat #tdCategoryPage>.h-scroll{gap:5px!important;}',
    'body.td-in-cat #tdCatPageGrid{padding-top:0!important;}',
    'body.td-in-cat #tdCategoryPage{padding-top:0!important;}',
    '.td610-types{display:flex!important;flex-wrap:wrap!important;gap:6px;padding:6px 0 10px;}',
    '.td610-type{flex-shrink:0;padding:5px 11px;border-radius:999px;font-size:11.5px;font-weight:800;border:1px solid rgba(15,23,42,.12);background:#fff;color:#334155;cursor:pointer;}',
    '.td610-type.on{background:#0f766e;border-color:#0f766e;color:#fff;}',
    'body.td610-home #tdOrigSortFilterBar,body.td610-home #productsCountLabel{display:none!important;}',
    '.td610-skel-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:8px;}',
    '.td610-skel{border-radius:14px;overflow:hidden;border:1px solid rgba(28,25,23,.07);background:#fff;}',
    '.td610-skel-img{height:180px;background:linear-gradient(90deg,#f1f0ee 25%,#e7e5e2 50%,#f1f0ee 75%);background-size:200% 100%;animation:td610sh 1.1s linear infinite;}',
    '.td610-skel-line{height:9px;margin:8px 9px;border-radius:6px;background:#eeece9;}',
    /* v616: أُلغي «تلميح الحافة» (التدرّج/الضباب + السهم) نهائياً —
       كان يغطي طرف الكرت فيوهم أنه مقطوع. الشريط الآن يقف على هامش الحاوية (12px) بلا أي غطاء. */
    '.td610-railbox{position:relative;margin:0;padding:0;}',
    /* v618: صف التوصيل معبّى بين الطرفين — «التوصيل إلى: حلب» على اليمين ومدة التوصيل على اليسار،
       بهوامش داخلية متساوية على الطرفين وحدود الشريط على نفس هامش صف التبويبات (بلا فراغ ميت). */
    '.v41-delivery{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;width:100%!important;max-width:100%!important;box-sizing:border-box!important;padding:4px 10px!important;font-size:10.5px!important;border-radius:11px!important;line-height:1.2!important;min-height:0!important;}',
    '.v41-delivery>div{gap:4px!important;flex:0 0 auto!important;min-width:0!important;align-items:center!important;}',
    '.v41-delivery>div>span{font-size:10.5px!important;white-space:nowrap!important;}',
    '.v41-delivery svg{width:12px!important;height:12px!important;flex:none!important;}',
    '#govSelect{font-size:10.5px!important;padding:1px 6px!important;height:auto!important;line-height:1.35!important;border-radius:8px!important;flex:0 0 auto!important;max-width:40vw!important;margin:0!important;}',
    '#govEtaLabel{font-size:10.5px!important;font-weight:800!important;flex:0 0 auto!important;min-width:0!important;white-space:nowrap!important;overflow:visible!important;line-height:1.2!important;text-align:left!important;}',
    /* v612: مسافة واحدة متساوية بين كل الأقسام (كانت هناك فجوة كبيرة بعد شريط العروض) */
    'body.td610-home #noonDealsSection{height:auto!important;max-height:none!important;overflow:visible!important;margin-bottom:0!important;}',
    'body.td610-home #tdFeedViewport{margin-top:-20px!important;}',
    /* v618: على الشاشات الضيقة (320-345px) يصغر سطر التوصيل قليلاً ليبقى الطرفين على مسافة واحدة من الحدود */
    '@media (max-width:345px){body .v41-delivery{padding:4px 8px!important;gap:6px!important;}body .v41-delivery>div>span{font-size:10px!important;}body #govSelect{font-size:10px!important;padding:1px 5px!important;}body #govEtaLabel{font-size:10px!important;}}',
    '.td610-sec:last-child{margin-bottom:0!important;}',
    '@keyframes td610sh{0%{background-position:-200% 0}100%{background-position:200% 0}}'
  ].join('');

  // الأقسام المدموجة: صفحة القسم تجمع الفئتين، لا الشريط فقط.
  try {
    window.__td610Merge = {
      'نسائي': ['نسائي', 'عبايات'],
      'إكسسوارات': ['إكسسوارات', 'حقيبة'],
      'أطفال': ['أطفال', 'أطفال صبياني']
    };
  } catch (e) {}

  function style() {
    if (document.getElementById('td610Style')) return;
    var s = document.createElement('style');
    s.id = 'td610Style';
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  function products() {
    try { return (window.state && Array.isArray(window.state.products)) ? window.state.products : []; } catch (e) { return []; }
  }
  function catHit(p, c) {
    if (typeof window.tdCatHit === "function") return window.tdCatHit(p, c);
    return String((p && p.category) || "").trim() === String(c || "").trim();
  }
  function multi(p) {
    if (typeof window.tdIsMultiCat === "function") return window.tdIsMultiCat(p);
    return false;
  }
  function isGlobal(p) {
    try { if (typeof window.tdIsGlobalProd === 'function') return !!window.tdIsGlobalProd(p); } catch (e) {}
    var o = String((p && p.origin) || '').toLowerCase();
    return o.indexOf('global') > -1 || !!p.isGlobal || !!p.imported;
  }
  function stamp(p) {
    var n = parseInt(String((p && p.id) || '').replace(/[^0-9]/g, ''), 10);
    return isNaN(n) ? 0 : n;
  }
  function homeMode() {
    var cat = 'الكل', qf = 'all', q = '';
    try { if (typeof activeCategory !== 'undefined' && activeCategory) cat = activeCategory; } catch (e) {}
    try { qf = window._quickFilter || 'all'; } catch (e) {}
    try { var el = document.getElementById('searchInput'); if (el && el.value) q = String(el.value).trim(); } catch (e) {}
    if (window.__td610All) return false;
    return cat === 'الكل' && qf === 'all' && !q && !window._dealsOnlyFilter && !window.wishlistFilterActive;
  }

  function cardsById() {
    var map = {};
    var grid = document.getElementById('productGrid');
    if (!grid) return map;
    var list = grid.querySelectorAll('.pc, article');
    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      var id = c.getAttribute('data-pid') || c.getAttribute('data-id') || '';
      if (id && !map[id]) map[id] = c;
    }
    return map;
  }

  var TOPS = null, topsTried = false;
  function loadTops() {
    if (TOPS || topsTried) return;
    topsTried = true;
    try {
      fetch('./modules/product-tops.json?v=610').then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) { TOPS = j || {}; }).catch(function () { TOPS = {}; });
    } catch (e) { TOPS = {}; }
  }
  function applyTop(card, im, box) {
    var pid = card && card.getAttribute ? card.getAttribute('data-pid') : '';
    if (!pid) return;
    var run = function () {
      var f = TOPS && TOPS[pid];
      if (!f) return;
      try {
        var nh = im.naturalHeight || 0;
        var bh = box ? box.clientHeight : 0;
        if (!nh || !bh || nh <= bh) return;
        var p = (f * nh) / (nh - bh);
        p = Math.max(0, Math.min(0.85, p));
        im.style.setProperty('object-position', '50% ' + Math.round(p * 100) + '%', 'important');
      } catch (e) {}
    };
    if (im.complete && im.naturalWidth) run(); else im.addEventListener('load', run);
  }

  function cleanClone(node) {
    var c = node.cloneNode(true);
    var withId = c.querySelectorAll ? c.querySelectorAll('[id]') : [];
    for (var i = 0; i < withId.length; i++) withId[i].removeAttribute('id');
    if (c.removeAttribute) c.removeAttribute('id');
    var imgs = c.querySelectorAll ? c.querySelectorAll('img') : [];
    for (var j = 0; j < imgs.length; j++) {
      var im = imgs[j];
      var orig = im.getAttribute('data-data-orig') || im.getAttribute('data-orig') || '';
      var sv = im.getAttribute('src') || im.getAttribute('data-src') || '';
      if (orig && /^https?:/i.test(orig)) {
        try { sv = (typeof window.tdThumbUrl === 'function') ? window.tdThumbUrl(orig, 420) : orig; } catch (e) { sv = orig; }
      }
      im.removeAttribute('src');
      if (sv) im.setAttribute('data-src', sv); else im.removeAttribute('data-src');
      im.classList.remove('td-wait-img', 'td-prog-img', 'td-shimmer-host');
      im.removeAttribute('data-lz');
      im.removeAttribute('data-td-shim');
      im.removeAttribute('data-td-fade');
      im.style.opacity = '1';
      if (box && box.classList) box.classList.remove('td-shimmer-host', 'td-wait-img');
      im.removeAttribute('loading');
      im.removeAttribute('srcset');
      im.setAttribute('decoding', 'async');
      var box = im.closest ? (im.closest('.pc-img') || im.closest('.pc-img-wrap') || im.parentNode) : im.parentNode;
      applyTop(c, im, box);
      (function () {
        var ar = 0;
        try { var st = im.style.aspectRatio || ''; var m = /([0-9.]+)\s*\/\s*([0-9.]+)/.exec(st); ar = m ? (Number(m[1]) / Number(m[2])) : 0; } catch (e) {}
        var fix = function () {
          try {
            var r = ar || (im.naturalWidth && im.naturalHeight ? im.naturalWidth / im.naturalHeight : 0);
            if (r && r < 0.62) { try { im.style.setProperty('object-position', '50% 45%', 'important'); } catch (e) { im.style.objectPosition = '50% 45%'; } }
          } catch (e) {}
        };
        fix();
        im.addEventListener('load', fix);
      })();
      var mark = function () { try { if (box && box.classList) box.classList.add('td-img-loaded'); } catch (e) {} };
      if (im.complete && im.naturalWidth) mark();
      im.addEventListener('load', mark);
      im.addEventListener('error', mark);
    }
    return c;
  }

  function plan() {
    var ps = products().filter(function (p) { return p && p.id != null; });
    var newest = ps.slice().sort(function (a, b) { return stamp(b) - stamp(a); });
    var out = [];
    var covered = {};
    var shownIds = {};
    for (var s = 0; s < SECTIONS.length; s++) {
      var sec = SECTIONS[s], list = [], total = 0;
      for (var ti = 0; ti < ps.length; ti++) {
        var tp = ps[ti], tok = false;
        if (sec.newest) tok = true;
        else if (sec.global) tok = isGlobal(tp);
        else if (sec.cats) tok = sec.cats.some(function (c) { return catHit(tp, c); });
        if (!tok) continue;
        total++;
        if (!sec.newest) covered[tp.id] = true;
        list.push(tp);
      }
      if (sec.newest) list = newest;
      else {
        // v612: داخل الفئة، المنتجات التي لم تظهر في شريط أعلى تُقدَّم أولاً،
        // فإن كفت الفئة الشريط لا يتكرر شيء؛ وإن لم تكفِ (فئة صغيرة) يُكمَّل
        // من المنتجات الظاهرة أعلاه حتى لا يبقى الشريط ناقصاً.
        var fresh = [], again = [];
        for (var li = 0; li < list.length; li++) (shownIds[list[li].id] ? again : fresh).push(list[li]);
        list = fresh.concat(again);
      }
      out.push({ sec: sec, all: list, total: total });
      var mark = Math.min(sec.limit, list.length);
      for (var mi = 0; mi < mark; mi++) shownIds[list[mi].id] = true;
    }
    // v612: كل شريط يعرض منتجات فئته كاملة (بلا استثناء منتجات ظهرت في «وصل حديثاً»)،
    // والأمان: أي منتج لا ينتمي لأي قسم يُضاف لآخر شريط بدل أن يختفي.
    var rest = ps.filter(function (p) { return !covered[p.id]; });
    if (rest.length && out.length) {
      var last = out[out.length - 1];
      last.all = last.all.concat(rest);
      last.total = Math.max(last.total, last.all.length);
    }
    return out.filter(function (o) { return o.all.length > 0; });
  }

  function moreBtn(sec) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'td610-more';
    b.setAttribute('data-td610-more', sec.id);
    // v615: سهم بلا نص — الكلام العام مرفوض من صاحب المتجر. aria-label للقارئ الشاشي فقط.
    b.setAttribute('aria-label', sec.label + ' — عرض كل المنتجات');
    b.setAttribute('title', sec.label);
    b.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="M11 18l-6-6 6-6"/></svg>';
    b.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      window.__td610All = false;
      try {
        if (sec.more.type === 'cat') {
          // v612: نفس مسار دائرة القسم بالضبط (handleCustomButton('cat:...'))،
          // فلا يفتح «وصل حديثاً» ولا قائمة كل المنتجات.
          if (typeof window.handleCustomButton === 'function') {
            window.handleCustomButton('cat:' + sec.more.value);
          } else if (typeof window.__setStoreFilter === 'function') {
            window.__setStoreFilter(sec.more.value, 'الكل', { dealsOnly: false, wishlist: false });
          }
        } else if (sec.more.type === 'newest') {
          if (typeof window.handleCustomButton === 'function') window.handleCustomButton('newest');
        } else if (sec.more.type === 'global') {
          try { window._quickFilter = 'global'; } catch (e) {}
          try { if (typeof currentSortMode !== 'undefined') currentSortMode = 'global'; } catch (e) {}
          if (typeof window.__setStoreFilter === 'function') window.__setStoreFilter('الكل', 'الكل', { dealsOnly: false, sort: 'global', wishlist: false });
          try { window._quickFilter = 'global'; } catch (e) {}
          if (typeof window.renderShop === 'function') window.renderShop();
        }
      } catch (e) {}
      try {
        var toTop = function () { window.scrollTo({ top: 0, behavior: 'auto' }); };
        toTop();
        requestAnimationFrame(toTop);
        setTimeout(toTop, 90);
        setTimeout(toTop, 260);
      } catch (e) {}
    });
    return b;
  }

  function build() {
    var grid = document.getElementById('productGrid');
    var box = document.getElementById(HOME);
    if (!box) {
      box = document.createElement('div');
      box.id = HOME;
      if (grid && grid.parentNode) grid.parentNode.insertBefore(box, grid);
      else (document.getElementById('tab-shop') || document.body).appendChild(box);
    }
    var map = cardsById();
    if (!Object.keys(map).length) return;
    var groups = plan();
    box.innerHTML = '';
    for (var i = 0; i < groups.length; i++) {
      var sec = groups[i].sec, all = groups[i].all;

      // الشريط أولاً حتى نعرف كم منتجاً دخل فعلاً (العدّاد والسهم يتبعانه)
      var railbox = document.createElement('div');
      railbox.className = 'td610-railbox';
      var rail = document.createElement('div');
      rail.className = 'td610-rail h-scroll';
      rail.setAttribute('data-td610-rail', sec.id);
      var shown = 0;
      for (var k = 0; k < all.length && shown < sec.limit; k++) {
        var card = map[all[k].id];
        if (!card) continue;
        var cell = document.createElement('div');
        cell.className = 'td610-cell';
        cell.appendChild(cleanClone(card));
        rail.appendChild(cell);
        shown++;
      }
      if (!shown) continue;

      var wrap = document.createElement('section');
      wrap.className = 'td610-sec';
      wrap.setAttribute('data-sec', sec.id);

      var head = document.createElement('div');
      head.className = 'td610-head';
      var main = document.createElement('div');
      main.className = 'td610-headmain td610-headrow';
      var title = document.createElement('div');
      title.className = 'td610-title';
      // v617: اسم القسم صار بدائرة فوق الهيرو — هون السطر الوصفي بدل تكرار نفس الاسم مرتين
      title.textContent = sec.sub ? sec.sub : sec.label;
      var cnt = document.createElement('span');
      cnt.className = 'td610-count';
      var totalShown = groups[i].total || shown;
      cnt.textContent = (totalShown > shown ? totalShown : shown) + ' منتج';
      main.appendChild(title);
      main.appendChild(cnt);
      head.appendChild(main);
      // v615: السهم في كل قسم دايماً (ما بقي نص يشرح إن في منتجات زيادة)
      head.appendChild(moreBtn(sec));

      railbox.appendChild(rail);
      wrap.appendChild(head);
      wrap.appendChild(railbox);
      box.appendChild(wrap);
    }
    window.__td610Built = true;
  }

  function applyHome(on) {
    document.body.classList.toggle('td610-home', !!on);
    var box = document.getElementById(HOME);
    if (box) box.style.display = on ? '' : 'none';
  }

  // كانت sync() تنادي stripGrid() وهي غير معرّفة، فيتوقف التنفيذ بخطأ صامت.
  // الشبكة مخفية أصلاً بـ CSS داخل الرئيسية، فلا حاجة لحذف الكروت.
  function stripGrid() {}

  function gridCardCount() {
    var g = document.getElementById('productGrid');
    return g ? g.querySelectorAll('.pc').length : 0;
  }

  function renderAll() {
    if (window.__td610Busy) return;
    var prev = window.__td610Prev;
    if (typeof prev !== 'function') return;
    if (gridCardCount() >= products().length) return;
    window.__td610Busy = true;
    try {
      try { if (typeof shopVisibleCount !== 'undefined') shopVisibleCount = products().length; } catch (e) {}
      window.__tdCardIdx = 0;
      prev();
    } catch (e) {}
    window.__td610Busy = false;
  }

  function sync() {
    var on = homeMode();
    if (on) {
      if (!products().length) { applyHome(false); return; }
      applyHome(true);
      renderAll();
      var ps = products();
      var sig = ps.length + '|' + (ps[0] ? ps[0].id : '') + '|' + (ps[ps.length - 1] ? ps[ps.length - 1].id : '');
      if (sig !== window.__td610Sig) {
        window.__td610Sig = sig;
        clearTimeout(window.__td610T);
        window.__td610T = setTimeout(function () {
          try { if (homeMode()) { build(); applyHome(true); stripGrid(); } } catch (e) {}
        }, 2200);
      }
      applyHome(true);
      stripGrid();
    } else {
      window.__td610Sig = '';
      applyHome(false);
    }
    skeleton();
  }

  function sectionCats() {
    var out = {};
    for (var i = 0; i < SECTIONS.length; i++) out[SECTIONS[i].id] = SECTIONS[i].cats || null;
    return out;
  }
  function typeChips() {
    var page = document.getElementById('tdCategoryPage');
    if (!page || page.classList.contains('hidden')) return;
    var cat = '';
    try { cat = (typeof activeCategory !== 'undefined' && activeCategory) ? activeCategory : ''; } catch (e) {}
    if (!cat || cat === 'الكل') return;
    var cats = null;
    for (var i = 0; i < SECTIONS.length; i++) if (SECTIONS[i].more && SECTIONS[i].more.value === cat && SECTIONS[i].cats) cats = SECTIONS[i].cats;
    var ps = products().filter(function (p) {
      if (cats) return cats.some(function (c) { return catHit(p, c); });
      return catHit(p, cat);
    });
    var types = [];
    ps.forEach(function (p) {
      var t = String(p.subCategory || '').trim();
      if (t && types.indexOf(t) === -1) types.push(t);
    });
    if (types.length < 2) { var old = document.getElementById('td610Types'); if (old) old.remove(); return; }
    var cur = '';
    try { cur = (typeof activeSubCategory !== 'undefined' && activeSubCategory) ? activeSubCategory : 'الكل'; } catch (e) {}
    var row = document.getElementById('td610Types');
    if (!row) {
      row = document.createElement('div');
      row.id = 'td610Types';
      row.className = 'h-scroll td610-types';
      var pills = page.querySelector('.h-scroll');
      if (pills && pills.parentNode) pills.parentNode.insertBefore(row, pills);
      else page.insertBefore(row, page.firstChild);
    }
    var html = ['<button type="button" class="td610-type' + (cur === 'الكل' || !cur ? ' on' : '') + '" data-type="الكل">الكل</button>'];
    types.sort(function (a, b) { return ps.filter(function (p) { return String(p.subCategory) === b; }).length - ps.filter(function (p) { return String(p.subCategory) === a; }).length; });
    types.forEach(function (t) {
      html.push('<button type="button" class="td610-type' + (cur === t ? ' on' : '') + '" data-type="' + t.replace(/"/g, '&quot;') + '">' + t + '</button>');
    });
    row.innerHTML = html.join('');
    row.onclick = function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest('.td610-type') : null;
      if (!b) return;
      var v = b.getAttribute('data-type') || 'الكل';
      try { if (typeof activeSubCategory !== 'undefined') activeSubCategory = v; } catch (e) {}
      if (typeof window.renderIsolatedCategoryPage === 'function') window.renderIsolatedCategoryPage();
      else if (typeof window.renderShop === 'function') window.renderShop();
      typeChips();
    };
  }

  // سكلتون لصفحة القسم: اليوم تعرض "لا توجد منتجات في هذا القسم حالياً" قبل وصول الكتالوج.
  function skeleton() {
    if (products().length) return;
    var subEl = document.getElementById('tdCatHeroSub');
    if (subEl && /^\s*متوفر الآن/.test(subEl.textContent || '')) subEl.textContent = '...';
    var page = document.getElementById('tdCategoryPage');
    if (!page || page.classList.contains('hidden')) return;
    if (page.querySelector('.td610-skel-grid')) return;
    var empty = page.querySelector('.td-cat-empty-card');
    if (!empty) return;
    var sk = '<div class="td610-skel-grid">';
    for (var i = 0; i < 6; i++) sk += '<div class="td610-skel"><div class="td610-skel-img"></div><div class="td610-skel-line" style="width:70%"></div><div class="td610-skel-line" style="width:45%"></div></div>';
    sk += '</div>';
    empty.outerHTML = sk;
  }

  function hook() {
    if (window.__td610Hooked) return;
    window.__td610Hooked = true;
    var prev = window.renderShop;
    if (typeof prev !== 'function') return;
    window.__td610Prev = prev;
    window.renderShop = function () {
      var r = prev.apply(this, arguments);
      try { if (!window.__td610Busy) sync(); } catch (e) {}
      return r;
    };
  }

  // "الكل" = كل المنتجات بالشبكة. أي شيء آخر يعيد الأقسام.
  function watchChips() {
    var row = document.getElementById('categoryChips');
    if (!row || row.__td610) return;
    row.__td610 = true;
    row.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest('.cat-chip') : null;
      if (!b) return;
      var cat = b.getAttribute('data-cat') || '';
      if (cat === 'عالمي') {
        ev.preventDefault(); ev.stopPropagation();
        window.__td610All = false;
        try { window._quickFilter = 'global'; } catch (e) {}
        try { if (typeof currentSortMode !== 'undefined') currentSortMode = 'global'; } catch (e) {}
        if (typeof window.__setStoreFilter === 'function') window.__setStoreFilter('الكل', 'الكل', { dealsOnly: false, sort: 'global', wishlist: false });
        try { window._quickFilter = 'global'; } catch (e) {}
        if (typeof window.renderShop === 'function') window.renderShop();
        return;
      }
      window.__td610All = (cat === 'الكل');
    }, true);
  }

  function start() {
    style();
    loadTops();
    hook();
    watchChips();
    var n = 0, t = setInterval(function () {
      n++;
      watchChips();
      try { sync(); } catch (e) {}
      if (n > 40) clearInterval(t);
    }, 250);
    document.addEventListener('DOMContentLoaded', function () { try { sync(); } catch (e) {} });
    window.addEventListener('resize', function () { try { if (homeMode()) applyHome(true); } catch (e) {} }, { passive: true });
    try {
      new MutationObserver(function () { if (document.getElementById('categoryChips') && !document.getElementById('categoryChips').__td610) watchChips(); }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
