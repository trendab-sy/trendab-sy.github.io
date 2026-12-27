/* v666 مدمج: مورد أقل، نفس الترتيب */
try{
(function () {
'use strict';
var W = window, D = document;
function byId(i) { return D.getElementById(i); }
function siteLast() {
try {
var body = byId('noonMenuBody'), site = byId('tdDrawerSiteLink');
if (!body || !site) return;
if (site.getAttribute('target') !== '_blank') site.setAttribute('target', '_blank');
if (site.getAttribute('rel') !== 'noopener noreferrer') site.setAttribute('rel', 'noopener noreferrer');
if (body.lastElementChild !== site) body.appendChild(site);
} catch (e) {}
}
function openDrawerPatched(orig, self, args) {
var body = byId('noonMenuBody'), foot = byId('tdDrawerFooter');
try { if (foot && foot.parentNode) foot.parentNode.removeChild(foot); } catch (e) {}
var r;
try { r = orig.apply(self, args); } catch (e) { r = undefined; }
try { if (foot && body) body.appendChild(foot); } catch (e) {}
siteLast();
[60, 200, 450, 900, 1500].forEach(function (ms) { setTimeout(siteLast, ms); });
return r;
}
function footerGuard() {}
function feedReserve() {
try { var vp = byId('tdFeedViewport'); if (vp) vp.classList.remove('td-v669-reserve'); } catch (e) {}
}
function repaintIfStale() {
try {
var c = (W.state && W.state.cart) || [];
var el = byId('cartTotalPrimary');
var txt = el ? (el.textContent || '').trim() : '';
if (c.length && /^0(\s|$)/.test(txt) && typeof W.renderCart === 'function') W.renderCart();
} catch (e) {}
}
function cartTabFix() {
try {
if (W.__v671Tab || typeof W.switchTab !== 'function') return;
W.__v671Tab = true;
var orig = W.switchTab;
W.switchTab = function (name) {
var r = orig.apply(this, arguments);
try { if (String(name) === 'cart') repaintIfStale(); } catch (e) {}
return r;
};
D.addEventListener('click', function () { setTimeout(repaintIfStale, 150); }, true);
try { setInterval(repaintIfStale, 500); } catch (e) {}
} catch (e) {}
}
function pullToRefresh() {}
function stopWaterfall() {
try {
if (typeof W.tdLayoutWaterfall === 'function' && !W.tdLayoutWaterfall.__v675) {
var noop = function () {};
noop.__v675 = true;
W.tdLayoutWaterfall = noop;
}
} catch (e) {}
}
function hook() {
try {
if (typeof W.openNoonMenuDrawer === 'function' && !W.__v666DrawerHooked) {
W.__v666DrawerHooked = true;
var orig = W.openNoonMenuDrawer;
W.openNoonMenuDrawer = function () { return openDrawerPatched(orig, this, arguments); };
}
} catch (e) {}
}
function boot() {
hook(); siteLast(); footerGuard(); feedReserve(); cartTabFix(); pullToRefresh(); stopWaterfall();
[200, 800, 2000, 4000].forEach(function (ms) { setTimeout(stopWaterfall, ms); });
[300, 1000, 2500].forEach(function (ms) { setTimeout(cartTabFix, ms); });
[300, 900, 2000, 4000, 8000].forEach(function (ms) { setTimeout(function(){ hook(); footerGuard(); feedReserve(); }, ms); });
try {
var wrap = byId('noonMenuDrawer');
if (wrap && W.MutationObserver) {
var pending = false;
new W.MutationObserver(function () {
if (pending) return;
pending = true;
setTimeout(function () { pending = false; try { hook(); siteLast(); footerGuard(); feedReserve(); } catch (e) {} }, 80);
}).observe(wrap, { childList: true, subtree: true });
}
} catch (e) {}
}
if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', boot); else boot();
})();
}catch(_){}
/* TrendAB v687 — طبقة إصلاح التصفح الوحيدة (بديلة v685، تُحمَّل أخيرًا):
   مسارات مستقلة، شريط نصي لاصق وحيد، مرسّم صفحات واحد بعدّاد من البطاقات
   المرئية فعليًا، تذييل رئيسية فقط بإخفاء CSS (بلا حذف/إدراج)، صور 4/5،
   بحث يغلق اقتراحاته، عائمات/توست بلا تداخل. لا تمسّ الدفع/الطلبات/السياسات. */
(function () {
  'use strict';
  if (window.__td686) return;
  window.__td686 = 1;
  window.TD_VERSION = '708';

  var doc = document;
  function el(id) { return doc.getElementById(id); }
  function txt(e) { return e ? String(e.textContent || '').trim().replace(/\s+/g, ' ') : ''; }
  function shown(e) {
    if (!e) return false;
    var cs = getComputedStyle(e);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    var r = e.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }

  /* ===== جولة سادسة: الحالة الحقيقية =====
     `state` معرّفة بـ let في core-01 فهي ربط معجمي عام لا يلتصق
     بـ window. جسر core-02 (defineProperty على window) قد لا يُثبَّت
     أبدًا إن وُجد descriptor سابق أو توقفت الوحدة قبله، فيصبح
     S() undefined وتنهار كل الطبقات المعتمدة عليه (مرسّم
     القسم، العدّادات، المفضلة، السلة) بينما البطاقات موجودة مخفية.
     الحل الجذري: نقرأ الربط المعجمي مباشرة عبر S() ولا نعتمد
     S() أبدًا، ونعيد تثبيت الجسر إن كان مفقودًا/مختلفًا
     حتى تعمل الطبقات القديمة كما صُممت. */
  var lsStateCache = { at: 0, val: null };
  function S() {
    try { if (typeof state !== 'undefined' && state && typeof state === 'object') return state; }
    catch (_) {}
    /* آخر ملاذ: إن ماتت حزمة التطبيق قبل تعريف الحالة، اقرأ النسخة
       المحفوظة محليًا حتى ترسم القوائم بطاقات حقيقية بدل الفراغ. */
    var now = Date.now();
    if (now - lsStateCache.at < 2000) return lsStateCache.val;
    lsStateCache.at = now;
    try {
      var raw = localStorage.getItem('bushra_online_state_v3');
      lsStateCache.val = raw ? JSON.parse(raw) : null;
    } catch (_) { lsStateCache.val = null; }
    return lsStateCache.val;
  }
  function installStateBridge() {
    try {
      var real = S();
      if (real && window.state !== real) {
        Object.defineProperty(window, 'state', {
          configurable: true,
          get: function () { return S(); },
          set: function (v) { try { state = v; } catch (_) {} }
        });
      }
    } catch (_) {}
    try {
      if (typeof selectedModalSize !== 'undefined' && window.selectedModalSize !== selectedModalSize) {
        Object.defineProperty(window, 'selectedModalSize', {
          configurable: true,
          get: function () { try { return selectedModalSize; } catch (_) { return ''; } },
          set: function (v) { try { selectedModalSize = v; } catch (_) {} }
        });
      }
    } catch (_) {}
    try {
      if (typeof selectedModalProduct !== 'undefined' && window.selectedModalProduct !== selectedModalProduct) {
        Object.defineProperty(window, 'selectedModalProduct', {
          configurable: true,
          get: function () { try { return selectedModalProduct; } catch (_) { return null; } },
          set: function (v) { try { selectedModalProduct = v; } catch (_) {} }
        });
      }
    } catch (_) {}
    try {
      if (typeof selectedModalColor !== 'undefined' && window.selectedModalColor !== selectedModalColor) {
        Object.defineProperty(window, 'selectedModalColor', {
          configurable: true,
          get: function () { try { return selectedModalColor; } catch (_) { return ''; } },
          set: function (v) { try { selectedModalColor = v; } catch (_) {} }
        });
      }
    } catch (_) {}
    try {
      if (typeof activeCategory !== 'undefined' && window.activeCategory !== activeCategory) {
        Object.defineProperty(window, 'activeCategory', {
          configurable: true,
          get: function () { try { return activeCategory; } catch (_) { return 'الكل'; } },
          set: function (v) { try { activeCategory = v; } catch (_) {} }
        });
      }
    } catch (_) {}
    try {
      if (typeof searchQuery !== 'undefined' && window.searchQuery !== searchQuery) {
        Object.defineProperty(window, 'searchQuery', {
          configurable: true,
          get: function () { try { return searchQuery; } catch (_) { return ''; } },
          set: function (v) { try { searchQuery = v; } catch (_) {} }
        });
      }
    } catch (_) {}
  }
  installStateBridge();


  /* ===== جولة خامسة: كسر حلقة المراقب/التعديل جذريًا =====
     القواعد: (1) حارس إعادة دخول ourDepth — أي دالة إصلاح تُستدعى من
     داخل عملنا لا تعيد فتح المراقب. (2) فصل MutationObserver أثناء
     كتاباتنا + تصريف takeRecords، فلا نرى تعديلاتنا أصلًا. (3) لا عمل
     متزامن داخل رد المراقب: جدولة واحدة مجمّعة (debounce) بسقف زمني
     لكل دورة وقاطع عند تكرار مفرط. (4) مراقبة نطاقات ضيقة childList
     فقط بلا سمات style/class على كامل الجسم. (5) كتابة DOM فقط إن
     تغيّرت القيمة فعليًا (setClass/setText/setAttr/setStyle) وتوقيع
     حالة يمنع إعادة تطبيق نفس الحالة. بذلك أي mutation منا لا يمكن
     أن يعيد إطلاق نفس العمل: لا يُرصد، وإن رصدته طبقة قديمة وردّت
     بتعديل، فالدورة التالية تجد التوقيع مطابقًا فلا تكتب شيئًا،
     وإن قاومت الطبقة القديمة مرارًا فتح القاطع وتوقّفنا مؤقتًا
     وبقيت قواعد CSS (كلاسات الجسم) هي المنفّذة للعرض. */
  var mo = null, ourDepth = 0, observedNodes = (typeof WeakSet !== 'undefined') ? new WeakSet() : null;
  var dirty = {}, workTimer = 0, workStamps = [], circuitUntil = 0;
  function setClass(e, name, on) {
    if (e && e.classList && e.classList.contains(name) !== !!on) e.classList.toggle(name, !!on);
  }
  function setText(e, v) { if (e && e.textContent !== v) e.textContent = v; }
  function setAttr(e, n, v) { if (e && e.getAttribute(n) !== v) e.setAttribute(n, v); }
  function setStyle(e, prop, val, prio) {
    if (!e || !e.style) return;
    prio = prio || '';
    if (e.style.getPropertyValue(prop) !== val || e.style.getPropertyPriority(prop) !== prio) {
      e.style.setProperty(prop, val, prio);
    }
  }
  function observeTargets() {
    if (!mo) return;
    try { mo.observe(doc.body, { childList: true }); } catch (_) {}
    ['tdCatPageGrid', 'productGrid', 'tdCategoryPage', 'tdQuickChipsSlot',
     'noonDealsRow', 'td610Home', 'trendabSearchDropdown', 'tdV200SearchSuggestions',
     'tdCatHeroSubs', 'modalThumbsRow', 'tdFullSearchPage', 'noonMenuBody',
     'tdCategoryHero', 'noonDealsSection', 'heroSlidesBar', 'circularStoryRow'].forEach(function (id) {
      var n = el(id);
      if (!n) return;
      if (observedNodes) { if (observedNodes.has(n)) return; observedNodes.add(n); }
      try { mo.observe(n, { childList: true, subtree: true }); } catch (_) {}
    });
  }
  function withOur(fn) {
    if (ourDepth > 0) return fn();
    ourDepth++;
    if (mo) { try { mo.disconnect(); mo.takeRecords(); } catch (_) {} }
    try { return fn(); } finally {
      ourDepth--;
      if (mo) { try { mo.takeRecords(); } catch (_) {} observeTargets(); }
    }
  }
  function scheduleWork(flags, delay) {
    if (flags) for (var k in flags) dirty[k] = 1;
    if (workTimer) return;
    var now = Date.now();
    workStamps = workStamps.filter(function (t) { return now - t < 5000; });
    var wait = (delay == null ? 140 : delay);
    /* جولة سادسة: لا قاطع يؤجل إصلاح القائمة ثواني (كان يجمّد العدّاد/
       الأداة على حالة مكسورة). كسر الحلقة يبقى بفصل المراقب أثناء
       كتاباتنا + حراس الكتابة + التجميع، والسقف هنا 300ms فقط. */
    if (workStamps.length > 40) wait = Math.max(wait, 300);
    workTimer = setTimeout(runWork, wait);
  }
  function runWork() {
    workTimer = 0;
    if (doc.hidden) { scheduleWork(null, 900); return; }
    workStamps.push(Date.now());
    var flags = dirty; dirty = {};
    var tasks = [];
    if (flags.head || flags.sort) tasks.push(['head', function () { updatePageHead(); syncRound7(); }]);
    if (flags.tabs) tasks.push(['tabs', function () { ensureTabs(); syncTabs(); }]);
    if (flags.labels) tasks.push(['labels', function () { fixAllLabels(); ensureTabs(); }]);
    if (flags.images) tasks.push(['images', function () { scanImages(); }]);
    if (flags.rails) tasks.push(['rails', function () { dedupeRails(); markDrawerWide(); }]);
    if (flags.sync) tasks.push(['sync', function () { syncAll(); }]);
    if (flags.watchdog) tasks.push(['watchdog', function () { listWatchdog(); }]);
    var t0 = (window.performance && performance.now) ? performance.now() : Date.now();
    for (var i = 0; i < tasks.length; i++) {
      var elapsed = ((window.performance && performance.now) ? performance.now() : Date.now()) - t0;
      if (i > 0 && elapsed > 12) { /* سقف عمل لكل دورة: الباقي لدورة لاحقة */
        var rest = {};
        for (var j = i; j < tasks.length; j++) rest[tasks[j][0]] = 1;
        scheduleWork(rest, 60);
        break;
      }
      try { tasks[i][1](); } catch (_) {}
    }
  }
  function startObserver() {
    if (mo || !('MutationObserver' in window)) return;
    mo = new MutationObserver(function (records) {
      if (ourDepth > 0) { try { mo.takeRecords(); } catch (_) {} return; }
      var flags = {}, seen = 0;
      for (var i = 0; i < records.length && seen < 60; i++) {
        var t = records[i].target;
        if (!t || t.nodeType !== 1) continue;
        seen++;
        if (t.id === 'v686PageHead' || t.id === 'v686Empty' || t.id === 'td662Bar') continue;
        if (t.closest && t.closest('#v686PageHead,#v686Empty,#td662Bar')) continue;
        if (t.id === 'tdCatPageGrid' || (t.closest && t.closest('#tdCatPageGrid'))) { lastGridAt.cat = Date.now(); flags.head = 1; flags.images = 1; }
        else if (t.id === 'productGrid' || (t.closest && t.closest('#productGrid'))) { lastGridAt.prod = Date.now(); flags.head = 1; flags.images = 1; }
        else if (t.closest && t.closest('#tdCategoryPage')) { flags.head = 1; flags.images = 1; }
        else if (t.closest && t.closest('#tdQuickChipsSlot')) { flags.labels = 1; flags.tabs = 1; }
        else if (t.closest && t.closest('#noonDealsRow,#td610Home')) { flags.images = 1; flags.sync = 1; flags.head = 1; }
        else if (t.closest && t.closest('#tdCategoryHero,#noonDealsSection,#heroSlidesBar,#circularStoryRow')) { flags.head = 1; }
        else if (t.closest && t.closest('#trendabSearchDropdown,#tdV200SearchSuggestions,#tdFullSearchPage,#tdCatHeroSubs')) { flags.labels = 1; }
        else if (t.closest && t.closest('#noonMenuBody')) { flags.head = 1; }
        else if (t === doc.body) { flags.sync = 1; flags.head = 1; }
      }
      if (records.length > 60) { flags.head = 1; flags.images = 1; flags.sync = 1; }
      /* جولة10: إنفاذ متزامن قبل الرسم التالي (microtask المراقب):
         إعادة رسم قديمة لا تُرسم أبدًا بـ87 رئيسية أو مجموعة قائمة
         زائدة/ناقصة أو نتائج بحث بلا صلة، فلا سباق عدّاد/بطاقات. */
      if (flags.head) enforceSync();
      if (Object.keys(flags).length) scheduleWork(flags);
    });
    observeTargets();
  }

  var enforceStamps = [];
  function enforceSync() {
    if (ourDepth > 0 || doc.hidden) return;
    var now = Date.now();
    enforceStamps = enforceStamps.filter(function (t) { return now - t < 2000; });
    if (enforceStamps.length > 10 &&
        parseRoute(underlyingRoute).name !== 'home') return; /* طبقة تقاوم: المراقب الدوري يكفي، عدا قص الرئيسية */
    var r = parseRoute(underlyingRoute);
    try {
      if (r.name === 'home') {
        /* جولة12 (#2): قص الرئيسية قبل أي رسم لا يخضع لقاطع المعدل —
           كان يسمح بوميض 87 لنحو 180ms عند عودة متقطعة */
        var grid = el('productGrid');
        if (!grid) return;
        var vis = orderedHomeCards(grid).filter(function (c) {
          return c.style.display !== 'none' && !c.classList.contains('td686-home-extra');
        }).length;
        if (vis > homeCap) { enforceStamps.push(now); syncHomeCap(); }
      } else if (['category', 'section', 'search', 'favorites'].indexOf(r.name) > -1) {
        if (shown(el('productModal')) || shown(el('myAccountModal'))) return;
        syncHomeSections(r);
        if (!productsReady()) { syncListSkeleton(r); return; }
        if (listMismatch(r)) {
          enforceStamps.push(now);
          primeListPage(r);
          updatePageHead();
        }
      }
    } catch (_) {}
  }
  var CATS = ['نسائي', 'رجالي', 'أطفال', 'إكسسوارات', 'ساعات وإلكترونيات'];
  var CAT_TITLES = {
    'نسائي': 'الأزياء النسائية', 'رجالي': 'الأزياء الرجالية', 'أطفال': 'ملابس الأطفال',
    'إكسسوارات': 'الإكسسوارات', 'ساعات وإلكترونيات': 'ساعات وإلكترونيات', 'إلكترونيات': 'ساعات وإلكترونيات'
  };
  var SECTIONS = { newest: 'وصل حديثاً', deals: 'التخفيضات', local: 'محلي سريع', global: 'عالمي' };

  /* ---------- حالة المسار ---------- */
  var currentRoute = '#/';
  var underlyingRoute = '#/'; /* الصفحة تحت النوافذ (منتج/حساب) */
  var lastNavAt = Date.now(); /* جولة8: آخر تنقّل صريح — بعده لا رجوع تلقائي للأعلى */
  var userScrolledAt = 0, ourScrollUntil = 0, internalInput = false;
  var sortMode686 = 'featured';
  var applying = false;
  var pushedByUs = false;
  var scrollMap = {};
  try { scrollMap = JSON.parse(sessionStorage.getItem('td686_scroll') || sessionStorage.getItem('td685_scroll') || '{}') || {}; } catch (_) { scrollMap = {}; }

  function saveScroll() {
    try {
      scrollMap[underlyingRoute] = Math.round(window.scrollY || 0);
      sessionStorage.setItem('td686_scroll', JSON.stringify(scrollMap));
    } catch (_) {}
  }
  var scrollTimer = 0;
  window.addEventListener('scroll', function () {
    if (scrollTimer) return;
    scrollTimer = setTimeout(function () { scrollTimer = 0; saveScroll(); }, 250);
  }, { passive: true });

  /* منع إدخالات تاريخ مكررة من طبقات قديمة للمنتج/الحساب/البحث:
     مسارنا هو الإدخال الوحيد، فالرجوع خطوة واحدة دائمًا */
  (function guardLegacyHistory() {
    var origPush = history.pushState.bind(history);
    history.pushState = function (state, title, url) {
      try {
        if (state && (state.tdOverlay || state.tdModal ||
            (state.tdNav && ['productModal', 'myAccountModal', 'tdFullSearchPage'].indexOf(state.layer) > -1))) {
          history.replaceState(state, title, url || location.href);
          return;
        }
      } catch (_) {}
      return origPush(state, title, url);
    };
  })();
  /* جولة8 (#5): حارس تمرير — أي scrollTo(0) من طبقة قديمة بعد استقرار
     الصفحة (>900ms من آخر تنقّل صريح) والمستخدم عميق بالصفحة يُتجاهل.
     تنقّل صريح يفتح النافذة، واستعادة موضع (y>0) لا تُمسّ أبدًا. */
  var origScrollTo = window.scrollTo.bind(window);
  window.scrollTo = function (a, b) {
    var top = null;
    if (typeof a === 'number') top = (typeof b === 'number' ? b : a);
    else if (a && typeof a === 'object') top = a.top;
    if (top === 0 && (window.scrollY || 0) > 240 && !applying &&
        Date.now() > ourScrollUntil && Date.now() - lastNavAt > 900) return;
    return origScrollTo.apply(window, arguments);
  };
  function ourScrollTo(y) {
    ourScrollUntil = Date.now() + 350;
    try { origScrollTo({ top: y, behavior: 'auto' }); } catch (_) {}
  }
  var floatScrollTimer = 0;
  window.addEventListener('scroll', function () {
    if ((window.scrollY || 0) > 240 && Date.now() > ourScrollUntil &&
        Date.now() - lastNavAt > 250) userScrolledAt = Date.now();
    var atTop = (window.scrollY || 0) < 240;
    if (doc.body && doc.body.classList.contains('td686-at-top') !== atTop) {
      doc.body.classList.toggle('td686-at-top', atTop);
    }
    /* جولة12 (#1): فحص التصادم في الإطار التالي مباشرة، لا بعد 90ms
       تظهر فيها العائمة فوق سعر قديم أثناء التمرير */
    if (!floatScrollTimer) {
      var raf12 = window.requestAnimationFrame || function (fn) { return setTimeout(fn, 16); };
      floatScrollTimer = raf12(function () {
        floatScrollTimer = 0;
        try { floatCollision(); } catch (_) {}
      try {
        var hr = parseRoute(underlyingRoute);
        if (hr.name === 'home' && productsReady() && !shown(el('productModal')) &&
            visibleCardCount(hr) === 0 && Date.now() - lastNavAt > 600) {
          applyRoute(hr, { preserveScroll: true, noReapply: true });
        }
      } catch (_) {}
      });
    }
  }, { passive: true });
  function pushRoute(route) {
    pushedByUs = true;
    try {
      /* طبقة v630 دفعت إدخال تاريخ بلا رابط؛ نستبدله بمسارنا بدل إدخال مكرر */
      if (history.state && history.state.tdNav && !history.state.td686) {
        history.replaceState({ td686: 1, route: route }, '', route);
      } else {
        history.pushState({ td686: 1, route: route }, '', route);
      }
    } catch (_) { location.hash = route; }
  }
  function parseRoute(hash) {
    var h = String(hash || '');
    if (!h || h === '#' || h === '#shop' || h === '#/') return { name: 'home', route: '#/' };
    if (h === '#cart') return { name: 'cart', route: '#/cart' };
    var m;
    if ((m = /^#\/category\/([^?]+)(?:\?sub=([^&]+))?/.exec(h))) {
      var cat = safeDecode(m[1]), sub = m[2] ? safeDecode(m[2]) : 'الكل';
      return { name: 'category', cat: cat, sub: sub, route: categoryRoute(cat, sub) };
    }
    if ((m = /^#\/section\/(newest|deals|local|global)/.exec(h))) return { name: 'section', key: m[1], route: '#/section/' + m[1] };
    if ((m = /^#\/product\/([^/?#]+)/.exec(h))) return { name: 'product', id: safeDecode(m[1]), route: '#/product/' + m[1] };
    if ((m = /^#\/search\?q=([^&]*)/.exec(h))) return { name: 'search', q: safeDecode(m[1]), route: '#/search?q=' + encodeURIComponent(safeDecode(m[1])) };
    if (h === '#/favorites') return { name: 'favorites', route: h };
    if (h === '#/account') return { name: 'account', route: h };
    if (h === '#/cart') return { name: 'cart', route: h };
    return { name: 'home', route: '#/' };
  }
  function safeDecode(s) { try { return decodeURIComponent(s); } catch (_) { return s; } }
  function categoryRoute(cat, sub) {
    var r = '#/category/' + encodeURIComponent(cat);
    if (sub && sub !== 'الكل') r += '?sub=' + encodeURIComponent(sub);
    return r;
  }


  /* ===== v687: تنقّل حتمي ذري =====
     أسباب كوارث v686 بالفيديو الحي: (1) وصول بيانات Firebase بعد
     التنقّل لا يعيد رسم المسار الحالي أبدًا (المراقب يشترط منتجات
     متوقعة>0، والإقلاع يتوقف بعد ~6ث) فتبقى أقسام عنوانًا فارغًا.
     (2) كلاسات الجسم/إخفاء أقسام الرئيسية تُضبط بعد رسم الطبقة
     القديمة لا قبله، فيتسرب بانر/دوائر/تخفيضات فوق محتوى قديم.
     (3) شرائح فرعية من قوالب ثابتة مكررة/ميتة لا من المنتجات.
     (4) توست بلا مالك زمني يبقى حتى يزيله غيره.
     الحل: حالة مسار ذرية قبل أي رسم، هيكل تحميل صريح، مراقب
     مرجع المنتجات يعيد رسم المسار عند الوصول/الاستبدال، فرعيات
     من subCategory الفعلية بعدّاد، وتوست بمهلة مالك واحد. */
  function productsReady() {
    var st = S();
    return !!(st && Array.isArray(st.products) && st.products.length > 0);
  }
  function isListRoute(r) {
    return ['category', 'section', 'search', 'favorites'].indexOf(r.name) > -1;
  }
  var SUB_ALIAS = {
    'بلوزات': 'بلوزات وقمصان', 'قمصان': 'بلوزات وقمصان',
    'تيشيرتات': 'بلوزات وقمصان', 'تيشيرتات وقمصان': 'بلوزات وقمصان',
    'بناطيل': 'بناطيل وفيزونات', 'بناطيل وشورتات': 'بناطيل وفيزونات',
    'شورتات': 'بناطيل وفيزونات', 'فيزونات': 'بناطيل وفيزونات',
    'جاكيتات': 'جاكيتات ومعاطف', 'معاطف': 'جاكيتات ومعاطف',
    'فساتين وسهرة': 'فساتين', 'سهرة': 'فساتين',
    'بيجامات': 'بيجاما', 'أطقم وبدلات': 'أطقم',
    'ساعات': 'ساعات ذكية', 'ساعة ذكية': 'ساعات ذكية',
    'حقيبة': 'حقيبة نسائية', 'حقائب': 'حقيبة نسائية',
    'حقائب نسائية': 'حقيبة نسائية', 'ساعة': 'ساعة نسائية',
    'ساعات نسائية': 'ساعة نسائية', 'خاتم': 'خواتم', 'قرط': 'أقراط',
    'نظارة': 'نظارات', 'عدسة': 'عدسات', 'عبايات': 'عباية',
    'أفرولات': 'أفرول'
  };
  function canonSub(v) {
    var t = String(v || '').trim().replace(/\s+/g, ' ');
    return SUB_ALIAS[t] || t;
  }
  function canonCat(v) {
    var t = String(v || '').trim();
    if (/^(ساعات|إلكترونيات|الكترونيات)$/.test(t)) return 'ساعات وإلكترونيات';
    if (t === 'اكسسوارات') return 'إكسسوارات';
    if (t === 'اطفال') return 'أطفال';
    return t;
  }
  function catHitExact(pr, cat) {
    if (!pr) return false;
    if (canonCat(pr.category) === canonCat(cat)) return true;
    var extra = pr.extraCats;
    if (Array.isArray(extra)) return extra.some(function (x) { return canonCat(x) === canonCat(cat); });
    if (typeof extra === 'string' && extra) {
      return extra.split(/[,،+]/).some(function (x) { return canonCat(x) === canonCat(cat); });
    }
    return false;
  }
  /* هيكل تحميل صريح: لا صفحة عنوان فارغة أثناء انتظار البيانات */
  var listSkel = null;
  function ensureListSkeleton() {
    if (listSkel && doc.contains(listSkel)) return listSkel;
    listSkel = doc.createElement('div');
    listSkel.id = 'td687Skeleton';
    listSkel.setAttribute('role', 'status');
    listSkel.setAttribute('aria-label', 'جارٍ تحميل المنتجات');
    var card = '<div class="td687-skel-card"><div class="td687-skel-img"></div>' +
      '<div class="td687-skel-line"></div><div class="td687-skel-line short"></div></div>';
    listSkel.innerHTML = '<div class="td687-skel-note">جارٍ تحميل المنتجات…</div>' +
      '<div class="td687-skel-grid">' + card + card + card + card + card + card + '</div>';
    var head = ensurePageHead();
    if (head && head.parentNode) head.parentNode.insertBefore(listSkel, head.nextSibling);
    else { var shop = el('tab-shop'); if (shop) shop.appendChild(listSkel); }
    return listSkel;
  }
  function syncListSkeleton(r) {
    var show = isListRoute(r) && !productsReady();
    setClass(doc.body, 'td687-loading', show);
    if (show) {
      var sk = ensureListSkeleton();
      setStyle(sk, 'display', 'block', 'important');
      setClass(doc.body, 'td686-empty', false);
    } else if (listSkel) {
      setStyle(listSkel, 'display', 'none', 'important');
    }
    return show;
  }
  /* توست: مالك زمني واحد، إزالة عند التنقّل، اختفاء ~2.5ث */
  var toastTimer = 0, toastSig = '', toastSessionStart = 0, toastSuppressUntil = 0;
  function hideToastNode(id) {
    var n = el(id); if (!n) return;
    n.classList.remove('show');
    if (id === 'toastBanner') { n.classList.add('hidden'); }
    if (id === 'trendabAddedUpsell') { n.remove(); return; }
    setStyle(n, 'display', 'none', 'important');
    n.setAttribute('data-v686-toast-hidden', '1');
  }
  function dismissToasts() {
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = 0; }
    toastSig = ''; toastSessionStart = 0;
    ['trendabAddedUpsell', 'tdMiniCartToast', 'tdAddToast', 'toastBanner']
      .forEach(hideToastNode);
  }
  /* حالة جسم ذرية قبل أي رسم قديم: لا هيدر/تبويبات فوق محتوى سابق */
  function applyRouteChrome(parsed) {
    var isPage = isListRoute(parsed);
    setClass(doc.body, 'td686-page', isPage);
    setClass(doc.body, 'td686-home', parsed.name === 'home');
    setClass(doc.body, 'td686-fav', parsed.name === 'favorites');
    setClass(doc.body, 'td686-deals', parsed.name === 'section' && parsed.key === 'deals');
    setClass(doc.body, 'td686-search-results', parsed.name === 'search');
    setClass(doc.body, 'td687-cart', parsed.name === 'cart');
    if (!isPage) {
      setClass(doc.body, 'td686-catgrid', false);
      setClass(doc.body, 'td686-prodgrid', false);
      setText(el('v686PageTitle'), '');
      setText(el('v686PageMeta'), '');
      var staleSub = el('v686PageSub');
      if (staleSub) { setText(staleSub, ''); setStyle(staleSub, 'display', 'none'); }
      if (pageHead) setStyle(pageHead, 'display', 'none', 'important');
      setClass(doc.body, 'td686-empty', false);
    }
    syncFooter(parsed.name === 'home');
    syncHomeSections(parsed);
    syncListSkeleton(parsed);
  }
  /* مراقب مرجع المنتجات: وصول/استبدال البيانات يعيد رسم المسار
     الحالي فورًا مهما تأخرت الشبكة (سبب فراغ الأقسام الجذري) */
  var lastProductsRef = null, lastProductsLen = -1;
  function watchProducts() {
    var st = S();
    var arr = (st && Array.isArray(st.products)) ? st.products : null;
    var len = arr ? arr.length : 0;
    if (arr === lastProductsRef && len === lastProductsLen) return;
    var first = lastProductsRef === null && lastProductsLen === -1;
    lastProductsRef = arr; lastProductsLen = len;
    if (first && !len) return;
    var r = parseRoute(underlyingRoute);
    if (isListRoute(r)) {
      primeListPage(r);
      updatePageHead();
      syncSubChips(r);
    } else if (r.name === 'home') {
      updatePageHead();
      syncHomeCap();
    }
    syncListSkeleton(r);
    refreshCounts(doc);
  }

  /* ---------- رأس الصفحة + حالة فارغة ---------- */
  var pageHead = null, emptyBox = null;
  function ensurePageHead() {
    if (pageHead && doc.contains(pageHead)) return pageHead;
    pageHead = doc.createElement('div');
    pageHead.id = 'v686PageHead';
    pageHead.innerHTML = '<button type="button" class="v686-back" aria-label="رجوع">›</button>' +
      '<h2 id="v686PageTitle"></h2><span class="v686-meta" id="v686PageMeta"></span>' +
      '<div class="v686-sub" id="v686PageSub" style="display:none"></div>';
    pageHead.querySelector('.v686-back').addEventListener('click', function () {
      if (history.length > 1) history.back();
      else navigate('#/');
    });
    var slot = el('tdQuickChipsSlot');
    if (slot && slot.parentNode) slot.parentNode.insertBefore(pageHead, slot.nextSibling);
    else { var anchor = el('tdOrigSortFilterBar') || el('productGrid');
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(pageHead, anchor);
      else { var shop = el('tab-shop'); if (shop) shop.appendChild(pageHead); } }
    return pageHead;
  }
  function ensureEmpty() {
    if (emptyBox && doc.contains(emptyBox)) return emptyBox;
    emptyBox = doc.createElement('div');
    emptyBox.id = 'v686Empty';
    emptyBox.innerHTML = '<div class="v686-empty-ico" aria-hidden="true">♡</div><h2 id="v686EmptyTitle"></h2>' +
      '<p id="v686EmptyText"></p><button type="button" id="v686EmptyBtn">تصفّح المنتجات</button>';
    emptyBox.querySelector('#v686EmptyBtn').addEventListener('click', function () { navigate('#/'); });
    var anchor = el('v686PageHead') || el('tdOrigSortFilterBar') || el('productGrid');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(emptyBox, anchor.nextSibling);
    return emptyBox;
  }
  /* v686: التذييل لا يُحذف ولا يُعاد إدراجه أبدًا؛ الإخفاء CSS فقط خارج
     الرئيسية (body:not(.td686-home)). نمسح أي display inline قديم من v685. */
  function syncFooter(isHome) {
    var footer = el('storeFooter');
    if (!footer) return;
    /* حتمي: تذييل الرئيسية فقط، بلا اعتماد على كلاس جسم قد يتأخر */
    setStyle(footer, 'display', isHome ? '' : 'none', isHome ? '' : 'important');
  }
  /* v686 جولة أخيرة: اختيار الشبكة من عدد البطاقات فعليًا لا من ظهورها
     الحالي (كان جمودًا: شبكة مخفية بالكلاس لا تُكتشف أبدًا)، وبطاقة
     «فارغ» من مرسّم لا تخفي بطاقات مرسّم آخر فيه نتائج حقيقية. */
  var lastGridAt = { cat: 0, prod: 0 };
  var routeAppliedAt = 0;
  function gridCardEls(which) {
    var g = el(which === 'cat' ? 'tdCatPageGrid' : 'productGrid');
    if (!g) return [];
    var out = [];
    g.querySelectorAll(':scope > article, :scope > .pc, :scope > .td-wf-col > article, :scope > .td-wf-col > .pc')
      .forEach(function (c) {
        if (!c.classList.contains('td-skel-card') && !c.classList.contains('trendab-skel-card') &&
            !c.classList.contains('td-cat-empty-card')) out.push(c);
      });
    return out;
  }
  /* جولة رابعة: اختيار شبكة حتمي لكل نوع مسار — لا قلب أبدًا بتوقيت
     آخر Mutation (كان يقلب قسم/نسائي بين مرسّم القسم وشبكة الرئيسية
     المخفية داخل البيجر، فتومض البطاقات والأداة والعدّاد لصفر).
     قسم/تصنيف = مرسّم القسم دائمًا، بحث/مفضلة = شبكة المنتجات دائمًا
     (وتُعرض من داخل البيجر بـCSS). الاستثناء الوحيد: رسم بديل مثبّت
     لهذا المسار بعد فشل المرسّم فعليًا، فيبقى ثابتًا حتى تغيّر المسار. */
  var fallbackRoute = '';
  function chooseGrid(r) {
    var catN = gridCardEls('cat').length;
    var prodN = gridCardEls('prod').length;
    var catPage = el('tdCategoryPage');
    var catEmpty = !!(catPage && catPage.querySelector('.td-cat-empty-card'));
    var useCat = (r.name === 'category' || r.name === 'section');
    if (fallbackRoute && fallbackRoute === r.route) useCat = false;
    /* جولة سادسة: شبكة حقيقية ببطاقات فعلية، لا مرسّم مفترض. إن غاب
       tdCategoryPage أو فرغت شبكته وبطاقات شبكة المنتجات موجودة،
       فالمعروض هو شبكة المنتجات — لا بطاقات DOM مخفية أبدًا. */
    if (useCat && prodN > 0 && (!catPage || catN === 0)) useCat = false;
    if (!useCat && prodN === 0 && catN > 0 &&
        (r.name === 'category' || r.name === 'section')) useCat = true;
    return { useCat: useCat, catN: catN, prodN: prodN, catEmpty: catEmpty };
  }
  /* بطاقات مرئية فعليًا (لا DOM مخفي داخل بيجر/صفحة مخفية) */
  function visibleCardCount(r) {
    var g = chooseGrid(r);
    var n = g.useCat ? g.catN : g.prodN;
    if (!n) return 0;
    var grid = el(g.useCat ? 'tdCatPageGrid' : 'productGrid');
    if (!grid) return 0;
    /* فحص حاوية واحدة بدل getComputedStyle/rect لكل بطاقة (كان تجميدًا) */
    var cs = getComputedStyle(grid);
    if (cs.display === 'none' || cs.visibility === 'hidden') return 0;
    var rect = grid.getBoundingClientRect();
    return (rect.width > 0 && rect.height > 0) ? n : 0;
  }
  /* آخر حالة مستقرة: عدّاد/أداة/شبكة لا تومض لصفر أثناء إعادة رسم */
  var stableList = { route: '', meta: '', n: 0, useCat: null };
  var snapList = { route: '', which: '', html: '', at: 0 };
  var snapCache = {}; /* جولة7: حالة كل مسار محفوظة للانتقال بلا صفر */
  function maybeSnapshot(r, useCat, n) {
    if (n <= 0 || Date.now() - routeAppliedAt < 500) return;
    if (snapList.route === r.route && snapList.n === n) return;
    if (snapList.route === r.route && Date.now() - snapList.at < 5000) return;
    var grid = el(useCat ? 'tdCatPageGrid' : 'productGrid');
    if (!grid || grid.querySelector('[data-v686-snap]')) return;
    /* لا لقطة لبطاقات مسار سابق لم يُستبدل بعد */
    var exp = expectedProducts(r);
    if (exp.length) {
      var ids = {};
      exp.forEach(function (pr) { ids[String(pr.id)] = 1; });
      var cards = gridCardEls(useCat ? 'cat' : 'prod');
      var hit = cards.filter(function (c) { return ids[String(cardPid(c))]; }).length;
      if (cards.length && hit / cards.length < 0.5) return;
    }
    var snapHtml = grid.innerHTML;
    if (snapHtml.length > 400000) return;
    snapList = { route: r.route, which: useCat ? 'cat' : 'prod', html: snapHtml, at: Date.now(), n: n };
    snapCache[r.route] = snapList;
  }
  /* إعادة لقطة مستقرة فورًا إن فرّغ مرسّم الشبكة مؤقتًا وبقيت منتجات مطابقة */
  function restoreSnapshotIfBlank(r) {
    if (snapList.route !== r.route || !snapList.html) return false;
    var grid = chooseGrid(r);
    var n = grid.useCat ? grid.catN : grid.prodN;
    if (n > 0) return false;
    if (!expectedProducts(r).length) return false;
    var target = el(grid.useCat ? 'tdCatPageGrid' : 'productGrid');
    if (!target) {
      if (!grid.useCat) return false;
      var page = el('tdCategoryPage');
      if (!page) return false;
      target = doc.createElement('div');
      target.id = 'tdCatPageGrid';
      target.className = 'td-cat-resp-grid';
      page.appendChild(target);
      setClass(page, 'hidden', false);
    }
    target.innerHTML = snapList.html;
    gridCardEls(grid.useCat ? 'cat' : 'prod').forEach(function (c) {
      c.setAttribute('data-v686-snap', '1');
    });
    return true;
  }
  /* لقطة + بطاقات حقيقية جديدة معًا = احذف اللقطة فقط */
  function cleanMixedSnapshot() {
    ['tdCatPageGrid', 'productGrid'].forEach(function (id) {
      var g = el(id); if (!g) return;
      var snaps = g.querySelectorAll(':scope > [data-v686-snap], :scope > .td-wf-col > [data-v686-snap]');
      if (!snaps.length) return;
      var real = Array.prototype.slice.call(
        g.querySelectorAll(':scope > article, :scope > .pc, :scope > .td-wf-col > article, :scope > .td-wf-col > .pc')
      ).filter(function (c) {
        return !c.hasAttribute('data-v686-snap') &&
          !c.classList.contains('td-skel-card') && !c.classList.contains('trendab-skel-card');
      });
      if (real.length) snaps.forEach(function (c) { c.remove(); });
    });
  }
  function visibleCards() {
    var r = parseRoute(underlyingRoute);
    var g = chooseGrid(r);
    return gridCardEls(g.useCat ? 'cat' : 'prod');
  }
  function gridCards() { return visibleCards(); }
  var emptySince = 0;
  function updatePageHead() {
    if (ourDepth === 0) return withOur(function () { return updatePageHead(); });
    var r = parseRoute(underlyingRoute);
    var isPage = ['category', 'section', 'search', 'favorites'].indexOf(r.name) > -1;
    setClass(doc.body, 'td686-page', isPage);
    setClass(doc.body, 'td686-search-results', r.name === 'search');
    setClass(doc.body, 'td686-home', r.name === 'home');
    setClass(doc.body, 'td686-fav', r.name === 'favorites');
    setClass(doc.body, 'td686-deals', r.name === 'section' && r.key === 'deals');
    syncFooter(r.name === 'home');
    if (!isPage) {
      /* جولة9: لا عنوان/عدّاد قسم سابق يبقى بالرئيسية أبدًا */
      setText(el('v686PageTitle'), '');
      setText(el('v686PageMeta'), '');
      var staleSub = el('v686PageSub');
      if (staleSub) { setText(staleSub, ''); setStyle(staleSub, 'display', 'none'); }
      if (pageHead) setStyle(pageHead, 'display', 'none', 'important');
      if (r.name === 'home') syncHomeCap();
      syncHomeSections(r); syncListSkeleton(r); syncSubChips(r);
      setClass(doc.body, 'td686-empty', false);
      setClass(doc.body, 'td686-catgrid', false);
      setClass(doc.body, 'td686-prodgrid', false);
      emptySince = 0; syncTabs(r); ensureSortTool(r, true, 0); return;
    }
    ensurePageHead(); ensureEmpty(); placeSubChips();
    syncHomeSections(r); syncListSkeleton(r); syncSubChips(r);
    /* جولة10: مجموعة دقيقة قبل العدّاد — لا عدّاد لمجموعة متسربة/زائدة */
    if (S() && Array.isArray(S().products) && S().products.length) primeListPage(r);
    if (pageHead) pageHead.style.removeProperty('display');
    var title = '';
    if (r.name === 'category') title = (r.sub && r.sub !== 'الكل') ? r.sub : (CAT_TITLES[r.cat] || r.cat);
    else if (r.name === 'section') title = SECTIONS[r.key] || r.key;
    else if (r.name === 'search') title = 'نتائج البحث عن \u00ab' + r.q + '\u00bb';
    else if (r.name === 'favorites') title = 'المفضلة';
    setText(el('v686PageTitle'), title);
    /* نص عالمي صحيح: شحن دولي بالطلب، لا توصيل محافظات */
    var sub = el('v686PageSub');
    if (sub) {
      var subTxt = '';
      if (r.name === 'section' && r.key === 'global') {
        subTxt = 'شحن دولي بالطلب \u2014 تُحسب الكلفة والمدة وتُثبَّت معك قبل التأكيد';
      } else if (r.name === 'section' && r.key === 'local') {
        subTxt = 'محلي جاهز للشحن \u00b7 \u200f3\u200f–\u200f5\u200f أيام للمحافظات';
      } else if (r.name === 'section' && r.key === 'deals') {
        subTxt = 'أقوى التخفيضات المتاحة الآن';
      }
      setText(sub, subTxt);
      setStyle(sub, 'display', subTxt ? '' : 'none');
    }
    /* مرسّم واحد حتمي لكل مسار (chooseGrid) — بلا قلب أثناء إعادة الرسم */
    cleanMixedSnapshot();
    var grid = chooseGrid(r);
    var useCat = grid.useCat, catEmpty = grid.catEmpty;
    setClass(doc.body, 'td686-catgrid', useCat);
    setClass(doc.body, 'td686-prodgrid', !useCat);
    var n = useCat ? grid.catN : grid.prodN;
    /* مفضلة فارغة حتمية من حالة المفضلة نفسها، لا من بطاقات قديمة بالشبكة */
    var favEmpty = r.name === 'favorites' && S() && Array.isArray(S().wishlist) &&
      S().wishlist.length === 0;
    if (r.name === 'favorites' && !favEmpty) {
      try {
        var wl = JSON.parse(localStorage.getItem('bushra_wishlist_v1') || 'null');
        if (Array.isArray(wl) && wl.length === 0 && !(S() && S().wishlist && S().wishlist.length)) favEmpty = true;
      } catch (_) {}
    }
    if (favEmpty) n = 0;
    /* فراغ مؤقت أثناء إعادة رسم وبطاقات مطابقة موجودة: أعد اللقطة المستقرة */
    if (n === 0 && !favEmpty && restoreSnapshotIfBlank(r)) {
      grid = chooseGrid(r);
      n = grid.useCat ? grid.catN : grid.prodN;
    }
    /* إجمالي أكبر من المعروض (تحميل المزيد): اعرض "المعروض من الإجمالي" */
    var moreBtn = el('tdCatPageMoreBtn');
    var moreN = (useCat && moreBtn) ? parseInt((txt(moreBtn).match(/\d+/) || ['0'])[0], 10) : 0;
    var expectedNow = (!favEmpty && S() && Array.isArray(S().products) &&
      S().products.length) ? expectedProducts(r).length : 0;
    var c = el('v686PageMeta');
    if (c) {
      var meta = n ? '(' + n + ')' : ''; /* جولة7: العدّاد = البطاقات المرئية بالضبط */
      if (n > 0) {
        stableList = { route: r.route, meta: meta, n: n, useCat: useCat };
        maybeSnapshot(r, useCat, n);
      } else if (!favEmpty && expectedNow > 0) {
        /* لا وميض عدّاد لصفر: آخر عدّاد مستقر، أو الإجمالي المتوقع أول دخول */
        meta = (stableList.route === r.route && stableList.meta)
          ? stableList.meta : '(' + expectedNow + ')';
      }
      setText(c, meta);
      setStyle(c, 'display', meta ? '' : 'none');
    }
    /* لا «لا نتائج» كاذبة: فارغ فقط إن لا بطاقات مرئية واستقرّ المرسّم
       (بطاقة فارغة صريحة، أو منتجات محمّلة ومرّت مهلة قصيرة بلا بطاقات) */
    var productsReady = !!(S() && Array.isArray(S().products) && S().products.length);
    if (n > 0) emptySince = 0;
    else if (!emptySince) emptySince = Date.now();
    /* جولة10: منتجات جاهزة ولا متوقع = فارغ صادق فورًا (بحث بلا صلة)،
       لا انتظار مهلة تترك هيكلًا/بطاقات قديمة بلا حالة */
    var settled = favEmpty || catEmpty || productsReady;
    /* إن وُجدت منتجات مطابقة فعليًا فالفراغ كاذب حتمًا: لا حالة فارغة،
       والمراقب يعيد التطبيق ثم يرسم بديلًا حتى تظهر البطاقات */
    var expectedN = (n === 0 && productsReady && !favEmpty) ? expectedProducts(r).length : 0;
    var empty = n === 0 && settled && expectedN === 0;
    setClass(doc.body, 'td686-empty', empty);
    if (empty) {
      var et = el('v686EmptyTitle'), ex = el('v686EmptyText');
      if (r.name === 'favorites') {
        setText(et, 'لا توجد منتجات في المفضلة بعد');
        setText(ex, 'اضغط قلب أي منتج يعجبك وسيظهر هنا مباشرة.');
      } else if (r.name === 'search') {
        setText(et, 'لا نتائج مطابقة لبحثك');
        setText(ex, 'جرّب كلمة أخرى أو تصفّح الأقسام من الشريط العلوي.');
      } else {
        setText(et, 'لا منتجات في هذا القسم حالياً');
        setText(ex, 'تصفّح باقي الأقسام من الشريط العلوي.');
      }
    }
    markSingleGrids();
    syncBuyBar();
    syncOverlayClasses();
    syncTabs(r);
    /* أداة الترتيب تبقى ظاهرة أثناء إعادة الرسم ما دامت نتائج مطابقة موجودة */
    var toolN = n > 0 ? n : (!empty && expectedNow > 0
      ? Math.max(expectedNow, stableList.route === r.route ? stableList.n : 0) : 0);
    ensureSortTool(r, empty, toolN, grid);
  }


  /* ---------- أداة ترتيب واحدة بالضبط بكل صفحة قائمة ---------- */
  var sortToolBusy = false;
  function setDisp(elm, val) {
    if (!elm) return;
    if (elm.style.display !== val || elm.style.getPropertyPriority('display') !== 'important') {
      elm.style.setProperty('display', val, 'important');
    }
  }
  function cardPid(c) {
    return c.getAttribute('data-cat-pid') || c.getAttribute('data-pid') ||
      c.getAttribute('data-td-arg') || '';
  }
  function domSortCards(value) {
    if (['price_asc', 'price_desc', 'deals'].indexOf(value) < 0) return;
    var cards = visibleCards();
    if (cards.length < 2 || !cards[0].parentNode) return;
    var byId = {};
    ((S() && S().products) || []).forEach(function (pr) { byId[String(pr.id)] = pr; });
    function price(c) {
      var pr = byId[String(cardPid(c))];
      if (pr) {
        try { return window.getDiscountedUsd ? window.getDiscountedUsd(pr) : Number(pr.priceUsd || 0); }
        catch (_) { return Number(pr.priceUsd || 0); }
      }
      var m = String(c.textContent || '').replace(/,/g, '').match(/\d+(?:\.\d+)?/);
      return m ? Number(m[0]) : 0;
    }
    function disc(c) {
      var pr = byId[String(cardPid(c))];
      return pr ? Number(pr.discount || 0) : 0;
    }
    var parent = cards[0].parentNode;
    var sorted = cards.slice().sort(function (a, b) {
      if (value === 'price_asc') return price(a) - price(b);
      if (value === 'price_desc') return price(b) - price(a);
      return disc(b) - disc(a);
    });
    if (sorted.some(function (c, i) { return c !== cards[i]; })) {
      sorted.forEach(function (c) { parent.appendChild(c); });
    }
  }
  function wireSortSelect(sel) {
    if (!sel || sel.__v686Wired) return;
    sel.__v686Wired = 1;
    sel.addEventListener('change', function () {
      /* جولة8: ترتيب حتمي بمرسّمنا — لا نقر رقائق مخفية ولا حدث فرز قديم
         يعيد تصفية القائمة بفلتر متسرب. */
      sortMode686 = sel.value;
      var src = el('sortSelect');
      if (src) src.value = sel.value;
      try { currentSortMode = sel.value; } catch (_) {}
      var r = parseRoute(underlyingRoute);
      var exp = expectedProducts(r);
      if (exp.length && ['category', 'section', 'search', 'favorites'].indexOf(r.name) > -1) {
        renderFallbackCards(r, sortedExpected(r, exp));
        updatePageHead();
      } else {
        domSortCards(sel.value);
        ensureSortTool();
      }
    });
  }
  var SORT_DEFAULTS = [
    ['featured', 'الأنسب لك'], ['newest', 'الأحدث'], ['deals', 'الأعلى خصماً'],
    ['price_asc', 'الأقل سعراً'], ['price_desc', 'الأعلى سعراً']
  ];
  function ensureSortSelect(bar) {
    var sel = bar.querySelector('#td662Sort, select');
    if (sel && sel.options && sel.options.length) {
      if (sel.id !== 'td662Sort') sel.id = 'td662Sort';
      wireSortSelect(sel); return sel;
    }
    if (sel) sel.remove();
    sel = doc.createElement('select');
    sel.id = 'td662Sort';
    sel.className = 'td662-sort';
    sel.setAttribute('aria-label', 'ترتيب');
    var src = el('sortSelect');
    if (src && src.options && src.options.length) {
      Array.prototype.forEach.call(src.options, function (o) {
        var op = doc.createElement('option');
        op.value = o.value; op.textContent = o.text; op.selected = o.selected;
        sel.appendChild(op);
      });
    } else {
      SORT_DEFAULTS.forEach(function (pair) {
        var op = doc.createElement('option');
        op.value = pair[0]; op.textContent = pair[1];
        sel.appendChild(op);
      });
    }
    if (!bar.querySelector('#td662Open')) {
      var lab = doc.createElement('span');
      lab.textContent = 'ترتيب:';
      lab.style.cssText = 'font-size:12px;font-weight:900;color:#0f766e;flex:0 0 auto';
      bar.appendChild(lab);
    }
    bar.appendChild(sel);
    wireSortSelect(sel);
    return sel;
  }
  /* مالك واحد لأداة الترتيب: يُستدعى دوريًا (150ms) ومع كل Mutation
     (40ms)، فيفرض أداة واحدة بالضبط inline !important مهما فعلت
     الطبقات القديمة (td662 يعيد بناء شريطه ويخفي الحبوب بعد كل رسم،
     وrenderBar قد يحذف select أو يتركه بلا خيارات). لا سباق توقيت:
     الحالة النهائية في أي لحظة بعد 150ms كحد أقصى هي أداة واحدة. */
  /* جولة سادسة: أداة ترتيب واحدة حتميًا بكل قائمة — قائمة اختيار
     واحدة (#td662Bar) دائمًا، وحبوب المرسّم القديمة مخفية دائمًا.
     أُلغي وضع الحبوب وقاطع «المقاومة» (جولة خامسة) اللذان جعلا
     الأداة غير حتمية: صفر أو اثنتين بحسب التوقيت. الكتابة محروسة
     بـ setDisp/setClass فلا حلقة مراقب. */
  function ensureSortTool(r, empty, n, gridIn) {
    if (ourDepth === 0) return withOur(function () { return ensureSortTool(r, empty, n); });
    if (sortToolBusy) return;
    r = r || parseRoute(underlyingRoute);
    var isPage = ['category', 'section', 'search', 'favorites'].indexOf(r.name) > -1;
    sortToolBusy = true;
    try {
      doc.querySelectorAll('.td645-sortbar, #tdQuickSortBar, #sortPillsRow, .sort-pills')
        .forEach(function (x) { setClass(x, 'td662-hide', true); setDisp(x, 'none'); });
      /* جولة8 (#3): رقائق ترتيب مرسّم القسم (تصفية+الأحدث/الأعلى خصمًا...)
         تحت صف الأداة = ترتيب مكرر. تُخفى هي وحاويتها، والأداة الوحيدة
         هي #td662Bar. تبقى بالـDOM مخفية لتوافق أي معالج قديم. */
      doc.querySelectorAll('#tdCategoryPage .td-cat-sort-pill, #tdCategoryPage [data-catsort], ' +
        '#tdCategoryPage .td-cat-filter-btn, #tdCategoryPage [data-cat-filter]')
        .forEach(function (x) {
          setClass(x, 'td662-hide', true); setDisp(x, 'none');
          var row = x.parentNode;
          if (row && row.id !== 'tdCategoryPage' && row.querySelector('.td-cat-sort-pill')) {
            setClass(row, 'td686-sort-chips-row', true); setDisp(row, 'none');
          }
        });
      var bars = Array.prototype.slice.call(doc.querySelectorAll('[id="td662Bar"]'));
      var bar = bars[0] || null;
      bars.slice(1).forEach(function (b) { b.remove(); });
      doc.querySelectorAll('[id="td662Sort"]').forEach(function (sel) {
        if (!bar || !bar.contains(sel)) sel.remove();
      });
      if (!isPage) {
        if (bar) { setClass(bar, 'hidden', true); setDisp(bar, 'none'); }
        setClass(doc.body, 'td686-sort-pills', false);
        setClass(doc.body, 'td686-sort-select', false);
        return;
      }
      var grid = gridIn || chooseGrid(r);
      if (typeof n !== 'number') n = grid.useCat ? grid.catN : grid.prodN;
      if (n === 0 && !empty) {
        var expN = expectedProducts(r).length;
        if (expN > 0) n = Math.max(expN, stableList.route === r.route ? stableList.n : 0);
      }
      if (n === 0) {
        if (bar) { setClass(bar, 'hidden', true); setDisp(bar, 'none'); }
        setClass(doc.body, 'td686-sort-select', false);
        setClass(doc.body, 'td686-sort-pills', false);
        return;
      }
      ensurePageHead();
      if (!bar) {
        bar = doc.createElement('div');
        bar.id = 'td662Bar';
        bar.className = 'td662-bar';
        bar.setAttribute('dir', 'rtl');
      }
      var head = el('v686PageHead');
      if (head && head.parentNode) {
        if (bar.parentNode !== head.parentNode ||
            (head.compareDocumentPosition(bar) & Node.DOCUMENT_POSITION_PRECEDING)) {
          head.parentNode.insertBefore(bar, head.nextSibling);
        }
      } else if (!bar.parentNode) {
        var g = el('productGrid');
        if (g && g.parentNode) g.parentNode.insertBefore(bar, g);
        else doc.body.appendChild(bar);
      }
      setClass(bar, 'hidden', false);
      setClass(bar, 'td662-hide', false);
      setDisp(bar, 'flex');
      ensureSortSelect(bar);
      setClass(doc.body, 'td686-sort-select', true);
      setClass(doc.body, 'td686-sort-pills', false);
      setClass(doc.body, 'td686-sort-forced', false);
    } catch (_) {} finally { sortToolBusy = false; }
  }

  /* ---------- الشريط النصي الموحّد ---------- */
  function ensureTabs() {
    if (ourDepth === 0) return withOur(function () { return ensureTabs(); });
    var bar = el('quickFilterChips');
    if (!bar) return;
    bar.querySelectorAll('[data-shein-tab]').forEach(function (b) {
      if (b.hasAttribute('data-td-hidden')) b.removeAttribute('data-td-hidden');
    });
    if (bar.querySelector('.td686-tab')) return;
    var allBtn = bar.querySelector('[data-shein-tab="all"]');
    var anchor = allBtn ? allBtn.nextSibling : bar.firstChild;
    CATS.forEach(function (cat) {
      var b = doc.createElement('button');
      b.type = 'button';
      b.className = 'td686-tab';
      b.textContent = cat;
      b.setAttribute('data-v686-cat', cat);
      b.addEventListener('click', function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        navigate(categoryRoute(cat, 'الكل'));
      });
      bar.insertBefore(b, anchor);
    });
  }
  var lastTabRoute = '';
  function syncTabs(r) {
    if (ourDepth === 0) return withOur(function () { return syncTabs(r); });
    r = r || parseRoute(underlyingRoute);
    var bar = el('quickFilterChips');
    if (!bar) return;
    ensureTabs();
    var activeEl = null;
    bar.querySelectorAll('.td-shein-tab').forEach(function (b) {
      var key = b.getAttribute('data-shein-tab');
      /* أحمر للتخفيضات فقط مهما كان مفتاح التبويب القديم */
      setClass(b, 'td686-deals-tab', key === 'deals' || /التخفيضات/.test(txt(b)));
      var on = (r.name === 'home' && key === 'all') || (r.name === 'section' && key === r.key);
      setClass(b, 'active', !!on);
      if (on) activeEl = b;
    });
    bar.querySelectorAll('.td686-tab').forEach(function (b) {
      var on = r.name === 'category' && b.getAttribute('data-v686-cat') === r.cat;
      setClass(b, 'active', !!on);
      if (on) activeEl = b;
    });
    /* v686: تمرير أفقي داخل الشريط فقط، وعند تغيّر المسار فقط.
       الرئيسية/البداية: الشريط عند أوله و«الكل» ظاهرة كاملة بلا قص.
       غيرها: التبويب النشط يُوسَّط داخل الشريط فقط. */
    if (r.route !== lastTabRoute && Date.now()-(window.__tdTabUserAt||0)>4000) {
      lastTabRoute = r.route;
      try {
        if (r.name === 'home' || !activeEl) {
          bar.scrollTo({ left: 0, behavior: 'auto' });
        } else {
          var barRect = bar.getBoundingClientRect(), actRect = activeEl.getBoundingClientRect();
          var target = bar.scrollLeft + (actRect.left - barRect.left) -
            (bar.clientWidth - actRect.width) / 2;
          bar.scrollTo({ left: target, behavior: 'smooth' });
        }
      } catch (_) {}
    } else if (r.route !== lastTabRoute) { lastTabRoute = r.route; }
  }
  function syncHeaderVar() {
    /* جولة ثانية: --td686-tabs-h ثابت 48px في CSS ولا يُشتق من ارتفاع
       الشريط نفسه أبدًا (كان حلقة تضخّم 178->336->1196). ولا نراقب
       الشريط بـResizeObserver. الهيدر/التنقل فقط، بقيم مقيّدة. */
    setStyle(doc.documentElement, '--td686-tabs-h', '48px');
    setStyle(doc.documentElement, '--td-chips-top', '0px');
    var h = doc.querySelector('header.sticky, header');
    if (h) {
      var hh = Math.max(44, Math.min(180, Math.round(h.getBoundingClientRect().height)));
      if (hh) setStyle(doc.documentElement, '--td686-header-h', hh + 'px');
    }
    var nav = doc.querySelector('nav.souq-nav');
    if (nav) {
      var nh = Math.max(48, Math.min(84, Math.round(nav.getBoundingClientRect().height)));
      if (nh) setStyle(doc.documentElement, '--td686-nav-h', nh + 'px');
    }
  }
  var headerRO = null;
  function watchHeaderSize() {
    syncHeaderVar();
    if (!('ResizeObserver' in window) || headerRO) return;
    headerRO = new ResizeObserver(function () { syncHeaderVar(); });
    ['header.sticky', 'nav.souq-nav'].forEach(function (sel) {
      var n = doc.querySelector(sel); if (n) headerRO.observe(n);
    });
  }
  /* جولة رابعة (مالك): الشريط اللاصق تبويبات نصية فقط — لا زرا قائمة/بحث
     مصغران يزاحمان التبويبات ويقصّان «الكل». القائمة من الهيدر والفئات/
     المفضلة/حسابي من التنقل السفلي، والبحث من حقل البحث الواضح أعلى.
     أي زر مصغر باقٍ من نسخة سابقة يُزال نهائيًا. */
  function ensureMiniButtons() {
    ['td686MiniMenu', 'td686MiniSearch'].forEach(function (id) {
      var b = el(id); if (b) b.remove();
    });
    doc.querySelectorAll('#tdQuickChipsSlot .td686-mini').forEach(function (b) { b.remove(); });
  }
  /* ---------- تطبيق المسارات ---------- */
  var suppressSuggestUntil = 0;
  function closeSuggestions() {
    ['trendabSearchDropdown', 'tdV200SearchSuggestions'].forEach(function (id) {
      var dd = el(id);
      /* جولة9: إخفاء بالكلاس فقط — inline display:none كان يسمّم إعادة الفتح
         (الطبقة القديمة تزيل hidden فقط فيبقى البحث/الاقتراحات ميتة) */
      if (dd) { dd.classList.add('hidden'); dd.hidden = true; dd.style.removeProperty('display'); }
    });
  }
  function closeOverlays() {
    suppressSuggestUntil = Date.now() + 4000;
    closeSuggestions();
    ['trendabSearchResultsModal', 'tdFullSearchPage'].forEach(function (id) {
      var m = el(id);
      if (m) { m.classList.remove('open'); m.classList.add('hidden'); m.style.removeProperty('display'); }
    });
    doc.body.classList.remove('td-overlay-open');
    unlockScroll();
    if (window.closeNoonMenuDrawer) { try { window.closeNoonMenuDrawer(); } catch (_) {} }
  }  /* جولة9: بحث كامل حتمي بعد أي سلسلة تنقّل. الفتح القديم يضيف open فقط،
     فأي display inline باقٍ كان يبقيه مخفيًا والتركيز على BODY والكتابة تضيع. */
  function openFullSearch() {
    var page = el('tdFullSearchPage'), input = el('tdFullSearchInput');
    if (!page || !input) return false;
    suppressSuggestUntil = 0;
    closeSuggestions();
    var main = el('searchInput');
    if (main && String(main.value || '').trim() && input.value !== main.value) input.value = main.value;
    page.classList.remove('hidden');
    page.classList.add('open');
    setStyle(page, 'display', 'flex', 'important');
    setStyle(page, 'visibility', 'visible', 'important');
    doc.body.style.overflow = 'hidden';
    setClass(doc.body, 'td686-fullsearch-open', true);
    function focusIt() {
      if (!page.classList.contains('open')) return;
      if (doc.activeElement !== input) { try { input.focus({ preventScroll: true }); } catch (_) { try { input.focus(); } catch (_) {} } }
    }
    focusIt();
    if (window.requestAnimationFrame) requestAnimationFrame(focusIt);
    [60, 180, 420].forEach(function (ms) { setTimeout(focusIt, ms); });
    return true;
  }
  function closeFullSearch() {
    var page = el('tdFullSearchPage');
    if (page) {
      page.classList.remove('open');
      page.classList.add('hidden');
      page.style.removeProperty('display');
      page.style.removeProperty('visibility');
    }
    setClass(doc.body, 'td686-fullsearch-open', false);
    unlockScroll();
  }
  function wrapFullSearch() {
    if (!window.tdOpenFullSearch || !window.tdOpenFullSearch.__td686Own) {
      var openOwn = function () { return openFullSearch(); };
      openOwn.__td686Own = 1;
      window.tdOpenFullSearch = openOwn;
    }
    if (!window.tdCloseFullSearch || !window.tdCloseFullSearch.__td686Own) {
      var closeOwn = function () { return closeFullSearch(); };
      closeOwn.__td686Own = 1;
      window.tdCloseFullSearch = closeOwn;
    }
  }
  function clearSearch() {
    suppressSuggestUntil = Date.now() + 4000;
    var changed = false;
    ['searchInput', 'tdFullSearchInput'].forEach(function (id) {
      var si = el(id);
      if (si && si.value) {
        si.value = '';
        internalInput = true;
        si.dispatchEvent(new Event('input', { bubbles: true }));
        internalInput = false;
        changed = true;
      }
    });
    closeSuggestions();
    if (window.tdCloseFullSearch) { try { window.tdCloseFullSearch(); } catch (_) {} }
    return changed;
  }  function toShop() {
    if (window.switchTab) { try { window.switchTab('shop'); } catch (_) {} }
  }
  function scrollTopSoon() {
    var navAt = lastNavAt;
    [60, 420].forEach(function (ms) {
      setTimeout(function () {
        if (lastNavAt !== navAt) return;
        if (userScrolledAt > navAt + 200) return; /* المستخدم تمرّر: لا سحب للأعلى */
        ourScrollTo(0);
      }, ms);
    });
  }
  function restoreScroll(route) {
    var y = scrollMap[route];
    if (typeof y !== 'number') { scrollTopSoon(); return; }
    var navAt = lastNavAt;
    [80, 450].forEach(function (ms) {
      setTimeout(function () {
        if (lastNavAt !== navAt || userScrolledAt > navAt + 200) return;
        ourScrollTo(y);
      }, ms);
    });
  }
  function afterRender(route, restore) {
    setTimeout(function () { updatePageHead(); scanImages(); dedupeRails(); markDrawerWide(); }, 350);
    setTimeout(function () { updatePageHead(); scanImages(); }, 1100);
    if (arguments[2] && arguments[2].preserveScroll) return;
    if (restore) restoreScroll(route); else scrollTopSoon();
  }

  /* جولة8 (#2): تصفير كل فلاتر الطبقات القديمة عند أي تنقّل قسم/رئيسية:
     _quickFilter/_originQuickFilter/_dealsOnlyFilter/المفضلة/الفرز المحلي
     (sort=local كان يتسرب فيصفّي النسائي للمحلي فقط). القسم الحالي وحده
     يبقى، والفرز يعود للأنسب عند تغيّر المسار. */
  function resetLegacyFilters(parsed) {
    var isSec = parsed.name === 'section';
    window._quickFilter = isSec ? parsed.key : 'all';
    window._dealsOnlyFilter = isSec && parsed.key === 'deals';
    window._originQuickFilter = (isSec && (parsed.key === 'local' || parsed.key === 'global'))
      ? parsed.key : '';
    try { wishlistFilterActive = parsed.name === 'favorites'; } catch (_) {}
    try { activeCategory = parsed.name === 'category' ? parsed.cat : 'الكل'; } catch (_) {}
    try { activeSubCategory = parsed.name === 'category' ? (parsed.sub || 'الكل') : 'الكل'; } catch (_) {}
    if (parsed.name !== 'search') { try { searchQuery = ''; } catch (_) {} }
    try { currentSortMode = sortMode686; } catch (_) {}
    var ss = el('sortSelect');
    if (ss && ss.value !== sortMode686 &&
        Array.prototype.some.call(ss.options || [], function (o) { return o.value === sortMode686; })) {
      ss.value = sortMode686;
    }
    var ts = el('td662Sort');
    if (ts && ts.value !== sortMode686) ts.value = sortMode686;
    doc.querySelectorAll('#trendabFilterDrawer input[type="checkbox"], #activeFilterBar input[type="checkbox"]')
      .forEach(function (c) { if (c.checked) c.checked = false; });
  }
  function applyRoute(parsed, opts) {
    opts = opts || {};
    if (parsed.route !== underlyingRoute && !opts.preserveScroll) sortMode686 = 'featured';
    var hadSearch = !!((el('searchInput') || {}).value) && parsed.name !== 'search';
    applying = true;
    if (parsed.route !== currentRoute) {
      /* مسار جديد: لا لقطة/عدّاد/بديل من مسار سابق */
      if (fallbackRoute !== parsed.route) fallbackRoute = '';
      if (stableList.route !== parsed.route) stableList = { route: '', meta: '', n: 0, useCat: null };
      if (snapList.route !== parsed.route) snapList = { route: '', which: '', html: '', at: 0 };
      emptySince = 0;
    }
    routeAppliedAt = Date.now();
    currentRoute = parsed.route;
    try {
      if (parsed.name === 'product') {
        if (window.openProductModal) window.openProductModal(parsed.id);
        setTimeout(scanImages, 400);
        return;
      }
      if (parsed.name === 'account') {
        if (window.openMyAccountModal) window.openMyAccountModal('profile');
        syncAccountGuest();
        return;
      }
      /* صفحات كاملة */
      var prevUnderlying = underlyingRoute;
      underlyingRoute = parsed.route;
      dismissToasts();
      applyRouteChrome(parsed); /* v687: ذري قبل رسم الطبقة القديمة */
      resetLegacyFilters(parsed);
      primeListPage(parsed); /* جولة7: لا صفر بطاقات ولا عدّاد قديم بالانتقال */
      closeOverlays();
      if (shown(el('productModal')) && window.closeProductModal) { try { window.closeProductModal(); } catch (_) {} }
      if (shown(el('myAccountModal')) && window.closeMyAccountModal) { try { window.closeMyAccountModal(); } catch (_) {} }
      if (parsed.name === 'cart') {
        if (window.switchTab) window.switchTab('cart');
        [300, 900, 1800].forEach(function (ms) { setTimeout(function () {
          if (currentRoute === '#/cart' && location.hash !== '#/cart') {
            try { history.replaceState({ td686: 1, route: '#/cart' }, '', '#/cart'); } catch (_) {}
          }
        }, ms); });
        applyRouteChrome(parsed);
        afterRender(parsed.route, opts.restore, opts);
        return;
      }
      toShop();
      if (parsed.name === 'home') {
        clearSearch();
        /* جولة9: عودة رئيسية نظيفة دائمًا (نقرة/رجوع/شعار/تبويب): سقف 24،
           لا استعادة تمرير عميق ولا توسعة عرض-المزيد سابقة */
        homeCap = 24;
        /* جولة12 (#2): كلاس الرئيسية وسقفها قبل رسم الطبقة القديمة،
           فيعمل قص CSS البنيوي أثناء الرسم نفسه لا بعده */
        if (doc.body) {
          wrapAddToCart();
    if (parseRoute(location.hash).name === 'home') doc.body.classList.add('td686-home');
          doc.body.classList.remove('td686-page');
          doc.body.setAttribute('data-v686-home-cap', '24');
        }
        delete scrollMap['#/'];
        try { sessionStorage.setItem('td686_scroll', JSON.stringify(scrollMap)); } catch (_) {}
        stableList = { route: '', meta: '', n: 0, useCat: null };
        if (fallbackRoute === '#/') fallbackRoute = '';
        if (window.goHomeView) window.goHomeView();
        else if (window.__setStoreFilter) window.__setStoreFilter('الكل', 'الكل', { wishlist: false, dealsOnly: false, sort: 'featured' });
        resetLegacyFilters(parsed);
      } else if (parsed.name === 'category') {
        clearSearch();
        if (window.__setStoreFilter) window.__setStoreFilter(parsed.cat, parsed.sub || 'الكل', { wishlist: false, dealsOnly: false, sort: sortMode686 });
        resetLegacyFilters(parsed);
      } else if (parsed.name === 'section') {
        clearSearch();
        /* لا _applyQuickChip: كان يضبط sort=local/deals فيتسرب للقسم التالي.
           مرسّمنا الحتمي (prime) يعرض منتجات القسم كاملة. */
        if (window.__setStoreFilter) window.__setStoreFilter('الكل', 'الكل', { wishlist: false, dealsOnly: parsed.key === 'deals', sort: sortMode686 });
        resetLegacyFilters(parsed);
      } else if (parsed.name === 'favorites') {
        clearSearch();
        if (window.__setStoreFilter) window.__setStoreFilter('الكل', 'الكل', { wishlist: true, dealsOnly: false, sort: sortMode686 });
        resetLegacyFilters(parsed);
      } else if (parsed.name === 'search') {
        /* مسار بحث مباشر: صفّر أي فلتر سريع/قسم باقٍ قبل كتابة الاستعلام،
           وإلا صفّى مرسّم القسم النتائج بالتخفيضات/القسم السابق ففرغت */
        if (window.__setStoreFilter) window.__setStoreFilter('الكل', 'الكل', { wishlist: false, dealsOnly: false, sort: sortMode686 });
        resetLegacyFilters(parsed);
        var input = el('searchInput');
        suppressSuggestUntil = Date.now() + 6000;
        if (input) {
          if (input.value !== parsed.q) input.value = parsed.q;
          internalInput = true;
          input.dispatchEvent(new Event('input', { bubbles: true }));
          input.dispatchEvent(new Event('keyup', { bubbles: true }));
          internalInput = false;
        }
        var fullInp = el('tdFullSearchInput');
        if (fullInp && fullInp.value !== parsed.q) fullInp.value = parsed.q;
        closeSuggestions(); /* لا blur: بحث مباشر يبقى قابلًا للتحرير */
        [350, 800, 1500].forEach(function (ms) {
          setTimeout(function () {
            if (currentRoute !== parsed.route) return;
            closeOverlays();
            primeListPage(parsed);
            reorderSearch(parsed.q);
            updatePageHead();
          }, ms);
        });
      }
      /* إعادة تثبيت بعد رسم الطبقة القديمة المتزامن: العدد الكامل فورًا */
      primeListPage(parsed);
      setTimeout(function () {
        if (currentRoute === parsed.route) { primeListPage(parsed); updatePageHead(); }
      }, 250);
      updatePageHead();
      afterRender(parsed.route, parsed.name === 'home' ? false : opts.restore, opts);
      if (parsed.name === 'home') {
        var homeNavAt = lastNavAt;
        [600, 1500].forEach(function (ms) {
          setTimeout(function () {
            if (currentRoute !== '#/' || lastNavAt !== homeNavAt) return;
            if (homeExpandedAt > homeNavAt) return; /* المستخدم وسّع بنفسه بعد الوصول */
            homeCap = 24; updatePageHead(); syncHomeCap();
          }, ms);
        });
      }
      if (hadSearch && !opts.noReapply) {
        /* معالج البحث المؤجل قد يصفّر الفلتر؛ أعد تطبيق الصفحة بعده */
        setTimeout(function () {
          if (currentRoute === parsed.route) applyRoute(parsed, { restore: opts.restore, noReapply: true, preserveScroll: true });
        }, 800);
      }
    } finally {
      setTimeout(function () { applying = false; }, 120);
    }
  }

  function navigate(route, opts) {
    opts = opts || {};
    lastNavAt = Date.now(); userScrolledAt = 0;
    saveScroll();
    var parsed = parseRoute(route);
    if (parsed.route === currentRoute && !opts.force) { applyRoute(parsed, opts); return; }
    pushRoute(parsed.route);
    applyRoute(parsed, opts);
  }

  window.addEventListener('hashchange', function () {
    var parsed = parseRoute(location.hash);
    if (parsed.route !== currentRoute) dismissToasts();
    if (parsed.route === currentRoute) { updatePageHead(); return; }
    lastNavAt = Date.now(); userScrolledAt = 0;
    saveScroll();
    applyRoute(parsed, { restore: true });
  });

  /* ---------- اعتراض النقرات الحالية وربطها بالمسارات ---------- */
  function routeAfter(route, reapply) {
    lastNavAt = Date.now(); userScrolledAt = 0;
    saveScroll();
    (function () {
      if (reapply) reapply();
      var parsed = parseRoute(route);
      if (parsed.route !== currentRoute) {
        pushRoute(parsed.route);
        currentRoute = parsed.route;
        if (['category', 'section', 'search', 'favorites', 'home'].indexOf(parsed.name) > -1) underlyingRoute = parsed.route;
      }
      if (['category', 'section', 'search', 'favorites', 'home'].indexOf(parsed.name) > -1) {
        applyRoute(parsed, {});
      } else {
        updatePageHead();
        scrollTopSoon();
      }
      setTimeout(function () { updatePageHead(); scanImages(); }, 700);
    })();
  }
  function currentCatFromUI() {
    var active = doc.querySelector('#categoryChips button.bg-stone-900, #categoryChips button.active');
    if (active) return txt(active).replace(/\s*\(\d+\)\s*$/, '');
    var title = txt(el('tdCatHeroTitle'));
    for (var k in CAT_TITLES) if (CAT_TITLES[k] === title) return k;
    return 'الكل';
  }

  doc.addEventListener('click', function (ev) {
    var t = ev.target;
    if (t.closest && t.closest('#quickFilterChips,[data-rail],#categoryChips,#subCategoryChips,.pc')) saveScroll();
    if (!t || !t.closest) return;

    /* المفضلة من الدرج: كانت تنادي عنصرًا غير موجود — إصلاح مباشر */
    var favBtn = t.closest('[data-td-click="closeMenuClickWishlist"]');
    if (favBtn) {
      ev.preventDefault(); ev.stopPropagation();
      if (window.closeNoonMenuDrawer) { try { window.closeNoonMenuDrawer(); } catch (_) {} }
      navigate('#/favorites');
      return;
    }

    var shein = t.closest('.td-shein-tab[data-shein-tab]');
    if (shein) {
      /* جولة10: تنقّل متزامن — routeAfter(30ms) كان يترك رسمًا قديمًا
         كاملًا (87) يُقاس قبل تطبيق القسم أحيانًا */
      ev.preventDefault(); ev.stopPropagation();
      var key = shein.getAttribute('data-shein-tab');
      navigate(key === 'all' ? '#/' : '#/section/' + key);
      return;
    }
    var rail = t.closest('[data-rail]');
    if (rail) {
      var rv = rail.getAttribute('data-rail') || '';
      if (rv.indexOf('cat:') === 0) routeAfter(categoryRoute(rv.slice(4), 'الكل'));
      return;
    }
    var act = t.closest('[data-td-click]');
    if (act) {
      var kind = act.getAttribute('data-td-click');
      var arg = act.getAttribute('data-td-arg') || '';
      if (kind === 'selectCategory' || kind === 'selectCategoryScroll' || kind === 'selectCategoryCloseCats') {
        routeAfter(arg === 'الكل' ? '#/' : categoryRoute(arg, 'الكل'));
      } else if (kind === 'selectSubCategory' || kind === 'selectSubCategorySimple' || kind === 'selectSubCategoryCloseCats') {
        var cat = currentCatFromUI();
        routeAfter(categoryRoute(cat === 'الكل' ? 'نسائي' : cat, arg));
      } else if (kind === 'openWishlistFilter' || kind === 'toggleWishlistFilter' ||
                 kind === 'toggleWishlistFilterCloseCats') {
        /* جولة10 (#1): زر المفضلة السفلي openWishlistFilter لم يكن
           معترضًا أصلًا، فالقديم يصفّي الشبكة وبقي المسار رئيسية:
           هيكل بلا عنوان/حالة. الآن = المسار المباشر حرفيًا. */
        ev.preventDefault(); ev.stopPropagation();
        closeCats(false); closeDrawer(false);
        navigate('#/favorites');
      } else if (kind === 'closeMenuSetFilter' || kind === 'closeCatsSetFilter') {
        var panel = act.closest('[id^="nm_sub_"]');
        var panelCat = { nm_sub_2: 'نسائي', nm_sub_3: 'رجالي', nm_sub_4: 'أطفال', nm_sub_5: 'ساعات وإلكترونيات' }[panel && panel.id] || 'الكل';
        routeAfter(categoryRoute(panelCat === 'الكل' ? 'نسائي' : panelCat, arg), function () {
          if (window.__setStoreFilter) window.__setStoreFilter(panelCat, arg, { wishlist: false, dealsOnly: false });
        });
      } else if (kind === 'closeMenuExecStory' && arg.indexOf('cat:') === 0) {
        routeAfter(categoryRoute(arg.slice(4), 'الكل'));
      } else if (kind === 'closeMenuHandleCustom' || kind === 'handleCustomButton' || kind === 'closeCatsHandleCustom') {
        if (SECTIONS[arg]) routeAfter('#/section/' + arg);
        else if (arg && arg !== 'all') routeAfter(categoryRoute(arg, 'الكل'));
        else routeAfter('#/');
      } else if (kind === 'openProduct' && arg) {
        saveScroll();
        setTimeout(function () {
          var route = '#/product/' + encodeURIComponent(arg);
          if (route !== currentRoute) {
            pushRoute(route);
            currentRoute = route;
          }
        }, 30);
      } else if (kind === 'openAccountCloseMenu' || kind === 'openAccountTab') {
        setTimeout(function () {
          if (currentRoute !== '#/account') {
            pushRoute('#/account');
            currentRoute = '#/account';
          }
          syncAccountGuest();
        }, 30);
      } else if (kind === 'goToStoreHomeCloseMenu' || kind === 'tdGoHome' ||
                 kind === 'goToStoreHome' || kind === 'goHomeView') {
        /* جولة9: شعار/زر الرئيسية بالترويسة كانا خارج المسارات فيبقى
           عنوان القسم وعدّاده فوق الرئيسية */
        ev.preventDefault(); ev.stopPropagation();
        closeDrawer(false); closeCats(false);
        navigate('#/');
      } else if (kind === 'switchTab' && arg === 'shop') {
        ev.preventDefault(); ev.stopPropagation();
        navigate('#/');
      } else if (kind === 'switchTab' && arg === 'cart') {
        ev.preventDefault(); ev.stopPropagation();
        navigate('#/cart');
      }
      return;
    }
    var navBtn = t.closest('nav .nav-btn[data-tab], nav button[data-tab], #bottomNavBar [data-tab]');
    if (navBtn) {
      /* جولة10: سفلي متزامن كالمسار المباشر — عودة رئيسية بسقف24 فورًا */
      ev.preventDefault(); ev.stopPropagation();
      var tab = navBtn.getAttribute('data-tab');
      if (tab === 'shop') navigate('#/');
      else if (tab === 'cart') {
        var up = el('trendabAddedUpsell'); if (up) up.remove();
        navigate('#/cart');
      }
      return;
    }
    var submit = t.closest('.trendab-search-submit');
    if (submit) {
      var q = (el('searchInput') || {}).value || '';
      if (String(q).trim()) routeAfter('#/search?q=' + encodeURIComponent(String(q).trim()), function () { closeOverlays(); });
    }
  }, true);

  doc.addEventListener('focusin', function (ev) {
    if (ev.target && ev.target.id === 'searchInput') {
      doc.body.classList.remove('td686-search-results');
      suppressSuggestUntil = 0; /* تحرير فعلي من المستخدم */
      if (window.innerWidth <= 900) {
        ev.preventDefault(); ev.stopPropagation();
        if (ev.target.blur) ev.target.blur();
        openFullSearch();
      }
    }
  }, true);
  doc.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    /* زر رجوع البحث مربوط بالدالة القديمة مباشرة: نغلق بملكيتنا */
    if (t.closest('#tdFullSearchBack')) {
      ev.preventDefault(); ev.stopPropagation();
      closeFullSearch();
      return;
    }
    if (t.closest('#tdFullSearchGo')) {
      var fq = String((el('tdFullSearchInput') || {}).value || '').trim();
      if (fq) {
        ev.preventDefault(); ev.stopPropagation();
        if (searchTypeTimer) { clearTimeout(searchTypeTimer); searchTypeTimer = 0; }
        closeFullSearch();
        navigate('#/search?q=' + encodeURIComponent(fq), { force: true });
      }
      return;
    }
    if (window.innerWidth > 900) return;
    if (t.closest('#searchInput') || t.closest('#topSearchBarWrap .trendab-search-submit')) {
      if (String((el('searchInput') || {}).value || '').trim() &&
          t.closest('.trendab-search-submit')) return; /* زر بحث بقيمة: نتائج مباشرة */
      ev.preventDefault(); ev.stopPropagation();
      openFullSearch();
    }
  }, true);
  /* كتم إعادة فتح الاقتراحات برمجيًا حتى تحرير فعلي */
  doc.addEventListener('input', function (ev) {
    if (ev.target && (ev.target.id === 'searchInput' || ev.target.id === 'tdFullSearchInput')) {
      if (ev.isTrusted) suppressSuggestUntil = 0;
      /* أثناء الكتابة/الاقتراحات: all→الكل فورًا، بلا انتظار دورة بطيئة */
      scheduleLabelFix();
    }
  }, true);
  /* بحث: Enter يفتح صفحة نتائج مستقلة ويغلق الاقتراحات */
  doc.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Enter') return;
    var input = ev.target;
    if (!input || (input.id !== 'searchInput' && input.id !== 'tdFullSearchInput')) return;
    var q = String(input.value || '').trim();
    if (!q) return;
    /* جولة8 (#4): Enter (حتى برمجي) ينقل فورًا لنتائج حقيقية،
       ويمنع معالج البحث الكامل القديم من إفراغ الشبكة بعده. */
    ev.preventDefault(); ev.stopPropagation();
    if (searchTypeTimer) { clearTimeout(searchTypeTimer); searchTypeTimer = 0; }
    suppressSuggestUntil = Date.now() + 6000;
    closeSuggestions(); closeOverlays();
    if (window.tdCloseFullSearch) { try { window.tdCloseFullSearch(); } catch (_) {} }
    unlockScroll();
    if (input.blur) input.blur();
    navigate('#/search?q=' + encodeURIComponent(q), { force: true });
  }, true);

  /* إغلاق المنتج/الحساب بزر داخلي = رجوع تاريخي إن كنا دفعنا المسار */
  function wrapClose(name, routeName) {
    var orig = window[name];
    if (typeof orig !== 'function' || orig.__td686) return;
    var w = function () {
      var parsed = parseRoute(currentRoute);
      if (!applying && parsed.name === routeName && pushedByUs && parseRoute(location.hash).name === routeName) {
        history.back();
        return;
      }
      return orig.apply(this, arguments);
    };
    w.__td686 = 1;
    window[name] = w;
  }

  /* ---------- صلة نتائج البحث: الاسم ثم النوع ثم القسم ---------- */
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim();
  }
  var SEARCH_SYN = {
    'حذاء': ['حذاء', 'احذيه', 'شوز', 'shoe', 'shoes', 'سنيكرز', 'كوتشي'],
    'احذيه': ['احذيه', 'حذاء', 'شوز', 'shoe', 'shoes', 'سنيكرز', 'كوتشي'],
    'ساعه': ['ساعه', 'ساعات', 'watch'],
    'فستان': ['فستان', 'فساتين', 'dress'],
    'بيجاما': ['بيجاما', 'بيجامه', 'pajama']
  };
  function searchScore(pr, q) {
    var title = norm(pr && pr.name), sub = norm(pr && pr.subCategory),
      cat = norm(pr && pr.category), brand = norm(pr && pr.brand),
      desc = norm(pr && pr.desc), nq = norm(q);
    var words = nq.split(' ').filter(Boolean);
    var score = 0;
    if (title.indexOf(nq) === 0) score -= 40;
    else if (title.indexOf(nq) > -1) score -= 25;
    words.forEach(function (w) {
      var vars = SEARCH_SYN[w] || [w];
      function hit(hay, exactWord) {
        return vars.some(function (v) {
          return exactWord ? (' ' + hay + ' ').indexOf(' ' + v + ' ') > -1 ||
            (' ' + hay + ' ').indexOf(' ' + v) > -1 : hay.indexOf(v) > -1;
        });
      }
      if (hit(title, true)) score += 0;
      else if (hit(title, false)) score += 10;
      else if (hit(sub, false)) score += 30;
      else if (hit(cat, false)) score += 40;
      else if (hit(brand, false)) score += 50;
      else if (hit(desc, false)) score += 70;
      else score += 100;
    });
    /* ملحقات الحذاء لا تسبق الحذاء نفسه */
    if (/حذاء|احذيه|شوز/.test(nq) &&
        /جوارب|شراب|رباط|نعل داخلي|منظف|ملمع|حقيبه حذاء/.test(title) &&
        !/^(حذاء|احذيه|شوز)/.test(title)) score += 60;
    return score;
  }
  function reorderSearch(q) {
    var grid = el('productGrid');
    if (!grid || !q) return;
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.pc'));
    if (cards.length < 2) return;
    var byId = {};
    ((S() && S().products) || []).forEach(function (pr) { if (pr) byId[String(pr.id)] = pr; });
    var scored = cards.map(function (c, i) {
      var pr = byId[String(cardPid(c))] ||
        { name: (c.querySelector('h3,h4') || {}).textContent || c.textContent };
      return { c: c, i: i, score: searchScore(pr, q) };
    });
    scored.sort(function (a, b) { return a.score - b.score || a.i - b.i; });
    if (scored.some(function (x, i) { return x.i !== i; })) {
      scored.forEach(function (x) { grid.appendChild(x.c); });
    }
  }

  /* ---------- منتجات متوقعة + مراقب قائمة + رسم بديل ----------
     مسار بحث مباشر أو تنقّل بحث→قسم قد يترك الشبكة فارغة كذبًا (مرسّم
     القسم يصفّي بنص البحث الباقي، أو بطاقة «فارغ» تخفي نتائج الشبكة
     الأخرى). إن وُجدت منتجات مطابقة فعليًا والبطاقات صفر: نعيد تطبيق
     المسار مرتين، ثم نرسم بديلًا حقيقيًا قابلًا للنقر والترتيب. */
  function escHtml(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function skeletonAr(v) {
    return norm(v).replace(/[اوي]/g, '').replace(/\s+/g, ' ').trim();
  }
  function isGlobalProd(pr) {
    if (!pr) return false;
    try { if (window.tdIsGlobalProd) return !!window.tdIsGlobalProd(pr); } catch (_) {}
    return pr.origin === 'global' || !!pr.isGlobal || !!pr.imported;
  }
  var expCache = { key: '', ref: null, val: [] };
  function expectedProducts(r) {
    var all = (S() && Array.isArray(S().products)) ? S().products : [];
    if (!all.length) return [];
    var wishN = (S() && Array.isArray(S().wishlist)) ? S().wishlist.length : 0;
    var wishKey = wishN ? S().wishlist.slice(0, 200).join(',') : '';
    /* جولة10: توقيع كتالوج كامل — تغيّر قسم/أصل منتج بنفس العدد
       والهويات كان يبقي عدّاد درج/قائمة قديمًا (62/4 مقابل 61/5) */
    var sig = all.map(function (pr) {
      return pr ? [pr.id, pr.category, pr.subCategory,
        Array.isArray(pr.extraCats) ? pr.extraCats.join('+') : pr.extraCats,
        pr.origin, pr.isGlobal ? 1 : 0, pr.imported ? 1 : 0,
        pr.discount || 0, pr.name].join(':') : '';
    }).join('|');
    var cacheKey = r.route + '|' + wishKey + '|' + sig;
    if (expCache.key === cacheKey && expCache.ref === all) return expCache.val;
    var result = computeExpected(r, all);
    expCache = { key: cacheKey, ref: all, val: result };
    return result;
  }
  function computeExpected(r, all) {
    if (r.name === 'favorites') {
      var ids = {};
      ((S() && S().wishlist) || []).forEach(function (id) { ids[String(id)] = 1; });
      return all.filter(function (pr) { return pr && ids[String(pr.id)]; });
    }
    if (r.name === 'category') {
      /* v687: مطابقة دقيقة للقسم والفرعي الفعليين فقط. المطابقة
         بالاسم/الوصف كانت تُدخل منتجات غريبة (أطفال 5 بدل 4)
         وتجعل شرائح ميتة تبدو ممتلئة أو العكس. */
      var wantSub = canonSub(r.sub || 'الكل');
      return all.filter(function (pr) {
        if (!catHitExact(pr, r.cat)) return false;
        if (!wantSub || wantSub === 'الكل') return true;
        return canonSub(pr.subCategory) === wantSub;
      });
    }
    if (r.name === 'section') {
      if (r.key === 'deals') return all.filter(function (pr) { return pr && (Number(pr.discount || 0) > 0 || pr.isDeal); });
      if (r.key === 'local') return all.filter(function (pr) { return pr && !isGlobalProd(pr); });
      if (r.key === 'global') return all.filter(function (pr) { return pr && isGlobalProd(pr); });
      return all.slice();
    }
    if (r.name === 'search') {
      var words = norm(r.q).split(' ').filter(Boolean);
      if (!words.length) return [];
      return all.filter(function (pr) {
        if (!pr) return false;
        /* جولة11 (#1): الصلة من حقول الهوية فقط (اسم/فرعي/قسم/علامة).
           ذكر «حذاء» في وصف خاتم («يناسب الحذاء») أو مواصفاته لا يجعله
           نتيجة حذاء، والعتبة تُطبَّق هنا على المجموعة التي يفرضها
           primeListPage على المرسّم الحي فعليًا لا على محاكاة. */
        var hay = [pr.name, pr.category, pr.subCategory, pr.brand].join(' ');
        var nh = norm(hay);
        /* صلة قوية مباشرة/مرادف معروف لكل كلمة */
        var direct = words.every(function (w) {
          var vars = SEARCH_SYN[w] || [w];
          return vars.some(function (v) { return nh.indexOf(v) > -1; });
        });
        if (direct) return true;
        /* عتبة صلة — المطابقة الصوتية الضبابية وحدها (18/كلمة:
           حذاء→خاتم/ساعة) لا تكفي أبدًا. يلزم ≥22/كلمة على الهوية
           (دقيقة30/مرادف22) أو مرادف مجموعة85. */
        if (window.__bilingualScoreText) {
          try {
            var sc = Number(window.__bilingualScoreText(hay, r.q) || 0);
            if (sc >= 85 || sc >= 22 * words.length) return true;
          } catch (_) {}
        }
        /* هيكل عظمي للكلمات الطويلة فقط (قصيرة = مصادفات) */
        var sk = skeletonAr(hay);
        return words.every(function (w) {
          return w.length >= 5 && skeletonAr(w).length >= 4 &&
            sk.indexOf(skeletonAr(w)) > -1;
        });
      });
    }
    return [];
  }
  function fallbackPrice(pr) {
    try {
      var d = window.getDiscountedUsd ? window.getDiscountedUsd(pr) : Number(pr.priceUsd || 0);
      if (window.getDisplayPrice) {
        var dp = window.getDisplayPrice(d, pr);
        if (dp && dp.primary) return dp.primary;
      }
      if (window.formatPrice) return window.formatPrice(d, pr);
      return '$' + Math.round(d);
    } catch (_) { return '$' + Math.round(Number(pr.priceUsd || 0)); }
  }
  function isElectronicsProd(pr) {
    var hay = [pr && pr.name, pr && pr.category, pr && pr.subCategory, pr && pr.brand].join(' ');
    return /إلكترون|الكترون|ساع|هاتف|جوال|سماع|شاحن|blackview|smart\s*watch|phone|tablet|لابتوب|كمبيوتر/i.test(hay);
  }
  /* جولة8: ترتيب حتمي لمنتجات المسار بحسب أداة الترتيب الوحيدة */
  function sortedExpected(r, products) {
    var list = products.slice();
    function price(pr) {
      try { return window.getDiscountedUsd ? window.getDiscountedUsd(pr) : Number(pr.priceUsd || 0); }
      catch (_) { return Number(pr.priceUsd || 0); }
    }
    if (sortMode686 === 'price_asc') list.sort(function (a, b) { return price(a) - price(b); });
    else if (sortMode686 === 'price_desc') list.sort(function (a, b) { return price(b) - price(a); });
    else if (sortMode686 === 'deals') list.sort(function (a, b) { return Number(b.discount || 0) - Number(a.discount || 0); });
    else if (sortMode686 === 'newest') list.sort(function (a, b) {
      return Number(b.ts || b.createdAt || b.id || 0) - Number(a.ts || a.createdAt || a.id || 0);
    });
    else if (r.name === 'search') {
      list = list.map(function (pr, i) { return { pr: pr, i: i, sc: searchScore(pr, r.q) }; })
        .sort(function (a, b) { return a.sc - b.sc || a.i - b.i; })
        .map(function (x) { return x.pr; });
    } else if (r.name === 'section' && r.key === 'deals') {
      list.sort(function (a, b) { return Number(b.discount || 0) - Number(a.discount || 0); });
    }
    return list;
  }
  function renderFallbackCards(r, products) {
    if (ourDepth === 0) return withOur(function () { return renderFallbackCards(r, products); });
    var grid = el('productGrid');
    if (!grid || !products.length) return false;
    toShop();
    var wish = {};
    ((S() && S().wishlist) || []).forEach(function (id) { wish[String(id)] = 1; });
    grid.innerHTML = products.slice(0, 96).map(function (pr, idx) {
      var img = pr.image || (Array.isArray(pr.images) && pr.images[0]) || 'img/td-ph.svg';
      var disc = Number(pr.discount || 0);
      var liked = !!wish[String(pr.id)];
      var heart = '';
      try { heart = window.tdHeartSvg ? window.tdHeartSvg(liked) : '\u2661'; } catch (_) { heart = '\u2661'; }
      return '<article class="pc' + (isElectronicsProd(pr) ? ' td686-contain-card' : '') +
        '" data-v686-fallback="1" data-pid="' + escHtml(pr.id) + '"' +
        ' data-td-click="openProduct" data-td-arg="' + escHtml(pr.id) + '">' +
        '<div class="pc-img-wrap"><img src="img/td-ph.svg" data-v686-src="' + escHtml(img) + '"' +
        ' alt="" width="360" height="450" loading="' + (idx < 4 ? 'eager' : 'lazy') +
        '" decoding="async" />' +
        (disc > 0 ? '<span class="td686-fb-disc">-' + Math.round(disc) + '%</span>' : '') +
        '<button type="button" class="td-lux-wish-btn' + (liked ? ' liked' : '') +
        '" data-vp-wish="' + escHtml(pr.id) + '" data-td-click="toggleWishlistItem" data-td-arg="' +
        escHtml(pr.id) + '" aria-label="المفضلة" aria-pressed="' + (liked ? 'true' : 'false') +
        '">' + heart + '</button></div>' +
        '<div class="td686-fb-body"><h3>' +
        escHtml(pr.name || '') + '</h3>' +
        '<div class="td-price-main"><span>' + escHtml(fallbackPrice(pr)) +
        '</span><span class="td686-origin-line">' +
        (isGlobalProd(pr) ? 'عالمي' : 'محلي') + '</span></div></div></article>';
    }).join('');
    /* بديل مثبّت لهذا المسار: اختيار الشبكة لا يقلب بعده أبدًا */
    fallbackRoute = r.route;
    setClass(doc.body, 'td686-catgrid', false);
    setClass(doc.body, 'td686-empty', false);
    setClass(doc.body, 'td686-prodgrid', true);
    scanImages();
    return visibleCardCount(r) > 0;
  }
  var watchRoute = '', watchSince = 0, watchTries = 0, watchLast = 0;
  function listWatchdog() {
    if (ourDepth === 0) return withOur(function () { return listWatchdog(); });
    var r = parseRoute(underlyingRoute);
    if (['category', 'section', 'search', 'favorites'].indexOf(r.name) < 0) { watchRoute = ''; return; }
    if (watchRoute !== r.route) {
      watchRoute = r.route; watchSince = Date.now(); watchTries = 0; watchLast = 0;
    }
    if (shown(el('productModal')) || shown(el('myAccountModal'))) return;
    /* المعيار بطاقات مرئية فعليًا، لا بطاقات DOM داخل حاوية مخفية:
       بحث (8) ومفضلة (1) كانتا بطاقات موجودة لكن غير مرئية أبدًا. */
    var exp0 = expectedProducts(r);
    var visN = visibleCardCount(r);
    if (visN > 0) {
      /* جولة10: أي اختلاف مجموعة (نقص24/زيادة62/كل87 بمحلي) يُصحَّح
         للمجموعة الدقيقة، لا النقص فقط كما كان */
      if (listMismatch(r) && Date.now() - watchLast > 400) {
        watchLast = Date.now();
        primeListPage(r);
        updatePageHead();
        return;
      }
      watchTries = 0; return;
    }
    if (!exp0.length && listMismatch(r)) { primeListPage(r); updatePageHead(); return; }
    var exp = exp0;
    if (!exp.length) return;
    var age = Date.now() - watchSince;
    /* بحث/مفضلة: رسم بديل حقيقي حتميًا بعد مهلة قصيرة، بلا إعادة تطبيق
       متكررة تفرغ الشبكة أو تومضها. القسم/التصنيف: إعادة تطبيق مرة
       واحدة ثم بديل مثبّت إن بقي المرسّم غائبًا. */
    /* شبكة فيها بطاقات لكنها مخفية بالعرض: أظهرها فورًا بدل إعادة الرسم */
    var cg0 = chooseGrid(r);
    var gridEl = el(cg0.useCat ? 'tdCatPageGrid' : 'productGrid');
    if (gridEl && (cg0.useCat ? cg0.catN : cg0.prodN) > 0 &&
        getComputedStyle(gridEl).display === 'none') {
      setStyle(gridEl, 'display', 'grid', 'important');
      updatePageHead();
      return;
    }
    if (r.name === 'search' || r.name === 'favorites' || !el('tdCategoryPage')) {
      if (Date.now() - watchLast > 250) {
        watchLast = Date.now();
        if (renderFallbackCards(r, sortedExpected(r, exp))) updatePageHead();
      }
      return;
    }
    /* v687: منتجات جاهزة وبطاقات صفر = رسم فوري، لا مهل عمر */
    if (Date.now() - watchLast > 250) {
      watchLast = Date.now();
      if (renderFallbackCards(r, sortedExpected(r, exp))) updatePageHead();
    }
  }

  /* ---------- إنقاذ الصور: مالك واحد، إعادة محاولة، بديل واضح ---------- */
  var imgQueue = [], imgActive = 0, IMG_CONCURRENCY = 4;
  function realUrl(img) {
    var cands = [img.getAttribute('data-v686-hero-src'), img.getAttribute('data-v686-src'), img.getAttribute('data-td662'),
      img.getAttribute('data-orig'), img.getAttribute('data-src'), img.getAttribute('src')];
    for (var i = 0; i < cands.length; i++) {
      var u = cands[i];
      if (u && /^https?:\/\//i.test(u)) return u;
    }
    return '';
  }
  function isPlaceholder(img) {
    var s = img.getAttribute('src') || '';
    return !s || s.indexOf('data:') === 0 || /td-ph\.svg|icon-192\.png/.test(s);
  }
  function inRange(img) {
    var r = img.getBoundingClientRect();
    if (!r.width || !r.height) return false;
    return r.bottom > -140 && r.top < window.innerHeight + 140 &&
           r.right > -100 && r.left < window.innerWidth + 100;
  }
  function queueImg(img) {
    if (img.__v686Queued || img.__v686Loading) return;
    img.__v686Queued = 1;
    imgQueue.push(img);
    pumpImgs();
  }
  function pumpImgs() {
    while (imgActive < IMG_CONCURRENCY && imgQueue.length) {
      var img = imgQueue.shift();
      img.__v686Queued = 0;
      if (!doc.contains(img)) continue;
      loadImg(img);
    }
  }
  function imgHost(img) {
    return img.closest('.pc-img,.pc-img-wrap,.td-deal-hero-img,.td-deal-card-img,.tsr-img-wrap,.hs,#singleHeroBannerBox,#heroSlidesBar') ||
      (img.parentElement && img.parentElement !== doc.body ? img.parentElement : null);
  }
  function bannerFallback(img) {
    var slide = img.closest('#heroSlidesBar .hs, #singleHeroBannerBox');
    var s = ((img.getAttribute('data-v686-alt') || '') + ' ' + (img.alt || '') + ' ' +
      (slide ? (slide.getAttribute('data-action') || '') + ' ' + slide.textContent : ''));
    if (/أطفال|اطفال|kids/i.test(s)) return 'img/cat-kids.webp';
    if (/نسائ|women/i.test(s)) return 'img/cat-women.webp';
    if (/رجال|men/i.test(s)) return 'img/cat-men.webp';
    if (/إكسسوار|اكسسوار|حقائب|acc/i.test(s)) return 'img/cat-acc.webp';
    if (/ساعات|إلكترونيات|watch/i.test(s)) return 'img/cat-watches.webp';
    if (/تخفيض|deals/i.test(s)) return 'img/cat-deals.webp';
    if (/وصل|جديد|newest/i.test(s)) return 'img/cat-newest.webp';
    if (/محلي|local/i.test(s)) return 'img/cat-local.webp';
    return 'img/cat-all.webp';
  }
  function markImgFailed(img, failed) {
    var host = imgHost(img);
    if (host) setClass(host, 'td686-img-failed', !!failed);
    setClass(img, 'td686-broken-img', !!failed);
    if (failed) {
      var banner = !!img.closest('#heroSlidesBar,#singleHeroBannerBox');
      /* v706: بانر فاشل = صورة فئة محلية حقيقية، لا مستطيل فارغ */
      var want = banner ? bannerFallback(img) : 'img/td-ph.svg';
      if ((img.getAttribute('src') || '').indexOf(want) === -1) img.src = want;
      if (img.getAttribute('alt')) img.setAttribute('data-v686-alt', img.getAttribute('alt'));
      img.alt = '';
    }
  }
  function loadImg(img) {
    var real = realUrl(img);
    if (!real) { img.src = 'img/td-ph.svg'; return; }
    img.__v686Loading = 1;
    imgActive++;
    img.setAttribute('data-v686-src', real);
    img.removeAttribute('data-td662');
    img.removeAttribute('data-td662-f');
    img.classList.remove('td-img-hidden');
    var host = imgHost(img);
    if (host) host.classList.remove('td631-broken');
    var rr = img.getBoundingClientRect();
    img.loading = (rr.top < window.innerHeight + 300) ? 'eager' : 'lazy';
    try { img.fetchPriority = (rr.top < window.innerHeight) ? 'high' : 'auto'; } catch (_) {}
    img.setAttribute('data-v686-loading', '1');
    var attempt = Number(img.getAttribute('data-v686-try') || 0);
    var url = real;
    /* v687 LCP: مصغرة wsrv أولًا لبطاقات i.ibb (نحو نصف الحجم)،
       والرابط الأصلي يبقى محفوظًا للرجوع عند أي فشل */
    if (attempt === 0 && /i\.ibb\.co/i.test(real)) {
      var wpx = img.closest('#productModal') ? 800
        : img.closest('#heroSlidesBar,#singleHeroBannerBox') ? 900 : 420;
      url = 'https://wsrv.nl/?url=' + encodeURIComponent(real.replace(/^https?:\/\//, '')) +
        '&w=' + wpx + '&output=webp&q=75';
    } else if (attempt >= 2) {
      url = real + (real.indexOf('?') > -1 ? '&' : '?') + 'r686=' + attempt;
    }
    /* جولة14 أداء: الصورة نفسها هي الطلب الوحيد — لا probe ثانٍ ولا
       placeholder يُطلب من الشبكة قبلها (كانا يضخّمان موارد الإقلاع). */
    var done = false;
    function finish(ok) {
      if (done) return;
      done = true;
      img.__v686Loading = 0;
      imgActive--;
      img.removeAttribute('data-v686-loading');
      img.removeEventListener('load', onLoad);
      img.removeEventListener('error', onErr);
      if (ok) {
        img.removeAttribute('data-v686-try');
        img.removeAttribute('data-v686-failed');
        img.classList.add('td-img-ready');
        markImgFailed(img, false);
        if (host) { host.classList.add('td-img-ready'); host.classList.remove('td631-broken'); }
      } else {
        var tries = attempt + 1;
        img.setAttribute('data-v686-try', String(tries));
        if (tries < 3) {
          setTimeout(function () { if (doc.contains(img)) queueImg(img); }, [700, 2200, 5000][tries - 1] || 2200);
        } else {
          img.setAttribute('data-v686-failed', String(Date.now()));
          markImgFailed(img, true); /* بديل واضح بشعار TrendAB، والرابط الحقيقي محفوظ */
        }
      }
      pumpImgs();
    }
    function onLoad() { finish(img.naturalWidth > 0); }
    function onErr() { finish(false); }
    img.addEventListener('load', onLoad);
    img.addEventListener('error', onErr);
    if (img.getAttribute('src') !== url) img.src = url;
    else if (img.complete) finish(img.naturalWidth > 0);
  }
  var imgIO = null;
  var scanCursor = 0;
  function scanImages() {
    if (ourDepth === 0) return withOur(function () { return scanImages(); });
    /* v687 LCP: أول صورة بطاقة فقط eager/high، الباقي lazy/low،
       وروابط i.ibb المباشرة تُحوَّل لمصغرة wsrv قبل اكتمالها */
    var cardImgs = doc.querySelectorAll('#productGrid .pc img, #tdCatPageGrid article img');
    cardImgs.forEach(function (img, idx) {
      if (img.complete && img.naturalWidth > 0 && !isPlaceholder(img)) return;
      if (idx === 0) {
        if (img.loading !== 'eager') img.loading = 'eager';
        try { if (img.fetchPriority !== 'high') img.fetchPriority = 'high'; } catch (_) {}
      } else {
        if (img.loading !== 'lazy') img.loading = 'lazy';
        try { if (img.fetchPriority !== 'low') img.fetchPriority = 'low'; } catch (_) {}
      }
      var src0 = img.getAttribute('src') || '';
      if (/^https:\/\/i\.ibb\.co\//i.test(src0) && !img.complete) {
        img.setAttribute('data-v686-src', src0);
        img.src = 'https://wsrv.nl/?url=' +
          encodeURIComponent(src0.replace(/^https?:\/\//, '')) + '&w=420&output=webp&q=75';
      }
    });
    var list = doc.querySelectorAll('.pc-img img, .pc-img-wrap img, #tdCatPageGrid img, #noonDealsRow img, .td-deals-row img, ' +
      '.td-deal-hero-img img, .td-deal-card-img img, #td610Home img, .td-fs-card img, .tsr-img-wrap img, .td610-cell img, ' +
      '#heroSlidesBar img, #singleHeroBannerBox img, #circularStoryRow img, #tdCatRail img, .td-rail-item img');
    if (!list.length) { scanCursor = 0; return; }
    if (scanCursor >= list.length) scanCursor = 0;
    var eagerBudget = 1, budget = 48, checked = 0;
    var t0 = (window.performance && performance.now) ? performance.now() : Date.now();
    while (checked < list.length && budget > 0) {
      var img = list[scanCursor];
      scanCursor = (scanCursor + 1) % list.length;
      checked++;
      var ready = img.complete && img.naturalWidth > 0 && !isPlaceholder(img) &&
        img.getAttribute('width') && !img.hasAttribute('data-td662');
      if (ready) {
        if (img.classList.contains('td686-broken-img')) markImgFailed(img, false);
        continue; /* سليم: بلا rect ولا كتابة */
      }
      budget--;
      if (!img.getAttribute('width')) img.setAttribute('width', '360');
      if (!img.getAttribute('height')) img.setAttribute('height', '450');
      if (!img.getAttribute('sizes')) img.setAttribute('sizes', '(max-width:899px) 46vw, 240px');
      if (!img.getAttribute('decoding')) img.setAttribute('decoding', 'async');
      setClass(img, 'td-img-hidden', false);
      var brokenNow = img.complete && img.naturalWidth === 0 && !img.__v686Loading &&
        !/td-ph\.svg/.test(img.getAttribute('src') || '') && !!img.getAttribute('src');
      var real = realUrl(img);
      if (brokenNow && !real) { markImgFailed(img, true); continue; }
      if (!real) continue;
      var failedAt = Number(img.getAttribute('data-v686-failed') || 0);
      var needs = img.hasAttribute('data-td662') || isPlaceholder(img) || brokenNow;
      if (!needs) continue;
      if (failedAt && Date.now() - failedAt < 20000) { markImgFailed(img, true); continue; }
      if (failedAt && img.hasAttribute('data-v686-try')) img.removeAttribute('data-v686-try');
      var r0 = img.getBoundingClientRect();
      var aboveFold = r0.width > 0 && r0.top < window.innerHeight && r0.bottom > 0;
      if (aboveFold && eagerBudget > 0) {
        eagerBudget--;
        if (img.loading !== 'eager') img.loading = 'eager';
        try { if (img.fetchPriority !== 'high') img.fetchPriority = 'high'; } catch (_) {}
      } else if (!aboveFold && img.loading !== 'lazy' && !img.__v686Loading) {
        img.loading = 'lazy';
        try { if (img.fetchPriority !== 'low') img.fetchPriority = 'low'; } catch (_) {}
      }
      if (inRange(img)) queueImg(img);
      else if (imgIO) imgIO.observe(img);
      if (((window.performance && performance.now) ? performance.now() : Date.now()) - t0 > 10) break;
    }
    if (checked < list.length) scheduleWork({ images: 1 }, 80);
    else scanCursor = 0;
  }
  if ('IntersectionObserver' in window) {
    imgIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { imgIO.unobserve(en.target); queueImg(en.target); }
      });
    }, { root: null, rootMargin: '250px 120px', threshold: 0 });
  }
  /* فشل فوري: بديل TrendAB واضح الآن، وإعادة المحاولة بالخلفية */
  doc.addEventListener('error', function (ev) {
    var img = ev.target;
    if (!img || img.tagName !== 'IMG') return;
    if (/td-ph\.svg/.test(img.getAttribute('src') || '')) { markImgFailed(img, true); return; }
    if (!img.closest('#tab-shop, #productModal, #noonDealsSection, #td610Home')) return;
    var real = realUrl(img);
    if (real) setAttr(img, 'data-v686-src', real);
    markImgFailed(img, true);
    if (real && !img.__v686Loading) queueImg(img);
  }, true);
  var scanTimer = 0, lastScanAt = 0;
  function scheduleScan() {
    if (scanTimer) return;
    var wait = Math.max(0, 450 - (Date.now() - lastScanAt));
    scanTimer = setTimeout(function () { scanTimer = 0; lastScanAt = Date.now(); scanImages(); }, wait);
  }
  var scrollIdleTimer = 0, scrollingNow = false;
  function onScrollFx() {
    scheduleScan();
    if (!scrollingNow) { scrollingNow = true; setClass(doc.body, 'td686-scrolling', true); }
    if (scrollIdleTimer) clearTimeout(scrollIdleTimer);
    scrollIdleTimer = setTimeout(function () {
      scrollIdleTimer = 0; scrollingNow = false;
      setClass(doc.body, 'td686-scrolling', false);
    }, 750);
    if ((window.scrollY || 0) > 260) setClass(doc.body, 'td686-banner-gone', true);
  }
  window.addEventListener('scroll', onScrollFx, { passive: true });
  var resizeTimer = 0;
  window.addEventListener('resize', function () {
    if (resizeTimer) return;
    resizeTimer = setTimeout(function () {
      resizeTimer = 0; syncHeaderVar(); centerThumbs(); scheduleScan();
    }, 200);
  });
  window.addEventListener('online', function () {
    doc.querySelectorAll('img[data-v686-failed]').forEach(function (img) {
      img.removeAttribute('data-v686-failed'); img.removeAttribute('data-v686-try');
    });
    scanImages();
  });
  doc.addEventListener('visibilitychange', function () { if (!doc.hidden) scanImages(); });

  /* ---------- تقليل تكرار الرئيسية ---------- */
  function markDrawerWide() {
    if (ourDepth === 0) return withOur(function () { return markDrawerWide(); });
    doc.querySelectorAll('#noonMenuDrawer button,#noonMenuDrawer a').forEach(function (b) {
      if (/قناة التيلجرام|تحميل تطبيق الأندرويد/.test(b.textContent)) setClass(b, 'td686-drawer-wide', true);
    });
  }
  function dedupeRails() {
    if (ourDepth === 0) return withOur(function () { return dedupeRails(); });
    var rails = doc.querySelectorAll('#tdCuratedRails .td610-rail, #tdCuratedRails [class*="rail"], #tdRecentlyViewedSec');
    rails.forEach(function (rail) {
      var seen = {}, visible = 0;
      rail.querySelectorAll('.pc').forEach(function (card) {
        var pid = card.getAttribute('data-pid') || '';
        if ((pid && seen[pid]) || visible >= 12) {
          setStyle(card, 'display', 'none');
          setAttr(card, 'data-v686-dup', '1');
        } else {
          if (pid) seen[pid] = 1;
          visible++;
          if (card.getAttribute('data-v686-dup')) {
            setStyle(card, 'display', '');
            card.removeAttribute('data-v686-dup');
          }
        }
      });
    });
  }

  /* ---------- الحساب قبل الدخول + Turnstile + تذييل ---------- */
  function syncAccountGuest() {
    if (ourDepth === 0) return withOur(function () { return syncAccountGuest(); });
    var modal = el('myAccountModal');
    if (!modal) return;
    modal.querySelectorAll('.td-hub-card').forEach(function (card) {
      if (/طلباتي|عنواني للتوصيل/.test(txt(card))) setClass(card, 'td686-guest-hidden', true);
    });
    var signed = el('tdGoogleSignedIn');
    var isIn = !!signed && !signed.classList.contains('hidden') && shown(signed);
    setClass(doc.body, 'td686-signed-in', isIn);
  }
  function quietTurnstile() {
    if (ourDepth === 0) return withOur(function () { return quietTurnstile(); });
    doc.querySelectorAll('body > div, body > span, body > p, #tdTurnstileWrap *, #tab-cart div, #tab-cart span').forEach(function (e) {
      if (e.children.length || e.closest('#myAccountModal')) return;
      if (/^(فشل التحقق|يتم التحقق الآن…?)$/.test(txt(e))) setClass(e, 'td686-turnstile-quiet', true);
    });
  }
  function fixFooterText() {
    var footer = el('storeFooter');
    if (!footer) return;
    var walker = doc.createTreeWalker(footer, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      var v = node.nodeValue;
      var fixed = v.replace(/حصراًبالليرة/g, 'حصراً بالليرة')
        .replace(/الاستيرادبالليرة/g, 'الاستيراد بالليرة')
        .replace(/\(ل\.س\)شاملة/g, '(ل.س) شاملة')
        .replace(/([\u0600-\u06FF])(TrendAB)/g, '$1 $2')
        .replace(/(TrendAB)([\u0600-\u06FF])/g, '$1 $2')
        .replace(/\s{2,}/g, ' ');
      if (fixed !== v) node.nodeValue = fixed;
    }
  }


  /* ---------- v686: شرائح فرعية فوق الشبكة + شبكة منتج واحد ---------- */
  function placeSubChips() {
    var subs = el('tdCatHeroSubs'), head = el('v686PageHead');
    if (!subs || !head || !head.parentNode) return;
    if (subs.parentNode !== head.parentNode || subs.previousElementSibling !== head) {
      head.parentNode.insertBefore(subs, head.nextSibling);
    }
  }
  /* v687: شرائح فرعية مالك واحد من subCategory الفعلية بعدّاد.
     لا قوالب ثابتة: المكرر بالمسميين يتوحّد بالاسم الفعلي،
     الفارغ/الميت لا يظهر، وإكسسوارات تأخذ فرعيات منتجاتها. */
  function syncSubChips(r) {
    r = r || parseRoute(underlyingRoute);
    var subs = el('tdCatHeroSubs');
    if (!subs) return;
    placeSubChips();
    if (r.name !== 'category' || !productsReady()) {
      /* أثناء التحميل لا شرائح قالب قديمة مكررة/ميتة أبدًا */
      setStyle(subs, 'display', 'none', 'important');
      subs.removeAttribute('data-td687-sig');
      return;
    }
    var counts = {}, order = [];
    ((S() && S().products) || []).forEach(function (pr) {
      if (!catHitExact(pr, r.cat)) return;
      var sub = canonSub(pr.subCategory);
      if (!sub) return;
      if (!counts[sub]) { counts[sub] = 0; order.push(sub); }
      counts[sub]++;
    });
    order.sort(function (a, b) { return counts[b] - counts[a] || a.localeCompare(b, 'ar'); });
    if (order.length < 2) {
      setStyle(subs, 'display', 'none', 'important');
      subs.removeAttribute('data-td687-sig');
      return;
    }
    var total = order.reduce(function (n, k) { return n + counts[k]; }, 0);
    var active = canonSub(r.sub || 'الكل');
    var sig = r.cat + '|' + active + '|' + order.map(function (k) { return k + ':' + counts[k]; }).join(',');
    setStyle(subs, 'display', 'flex', 'important');
    if (subs.getAttribute('data-td687-sig') === sig &&
        subs.querySelector('[data-td687-sub]')) return;
    subs.setAttribute('data-td687-sig', sig);
    var html = '<button type="button" class="td687-subchip' + (active === 'الكل' ? ' on' : '') +
      '" data-td687-sub="الكل" aria-pressed="' + (active === 'الكل') + '">الكل (' + total + ')</button>';
    order.forEach(function (sub) {
      html += '<button type="button" class="td687-subchip' + (active === sub ? ' on' : '') +
        '" data-td687-sub="' + escHtml(sub) + '" aria-pressed="' + (active === sub) + '">' +
        escHtml(sub) + ' (' + counts[sub] + ')</button>';
    });
    subs.innerHTML = html;
  }
  doc.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var chip = t.closest('[data-td687-sub]');
    if (!chip) return;
    ev.preventDefault(); ev.stopPropagation();
    if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
    var r = parseRoute(underlyingRoute);
    if (r.name !== 'category') return;
    navigate(categoryRoute(r.cat, chip.getAttribute('data-td687-sub')));
  }, true);
  function markSingleGrids() {
    /* جولة9: الوحيدة تُحسب من المرئي فعليًا (لا DOM مخفي/موسّع)، وتُعلَّم
       البطاقة نفسها فتتوسط حتى لو اختلفت بنية الشبكة/الصف. */
    function visCards(cards) {
      return cards.filter(function (c) {
        var cs = getComputedStyle(c);
        if (cs.display === 'none' || cs.visibility === 'hidden') return false;
        var r = c.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      });
    }
    var desk11 = window.innerWidth >= 900;
    [['tdCatPageGrid', 'cat'], ['productGrid', 'prod']].forEach(function (pair) {
      var g = el(pair[0]); if (!g) return;
      var all = gridCardEls(pair[1]);
      var vis = visCards(all);
      var few = vis.length >= 1 && vis.length < 10;
      /* جولة10: <10 مكتب تتوسط (flex) لا تنحاز لليمين بمسارات auto-fill */
      setClass(g, 'td686-single', vis.length === 1);
      setClass(g, 'td686-few', few);
      setAttr(g, 'data-v686-count', String(vis.length));
      all.forEach(function (c) { setClass(c, 'td686-single-card', vis.length === 1 && c === vis[0]); });
      Array.prototype.forEach.call(g.children, function (c) {
        var isCard = all.indexOf(c) > -1 || c.classList.contains('td-wf-col');
        setClass(c, 'td686-stray', !isCard && few);
      });
      /* جولة11 (#2): توسيط فعلي لا يعتمد على كلاس قد تُغلبه طبقة قديمة
         بـ inline justify-content:start وأعمدة240 — inline !important
         منا يغلب الكل. أعمدة waterfall تصبح display:contents فتدخل
         البطاقات نفسها مجموعة التوسيط، والغرباء (عرض الكل/فاصل198)
         يُخفون inline فلا ينحرف مركز الوحيدة 99px. عند ≥10/موبايل
         تُرفع كتاباتنا فقط وتعود الشبكة الأصلية كما كانت. */
      if (desk11 && few) {
        g.setAttribute('data-v686-few-inline', '1');
        setStyle(g, 'display', 'flex', 'important');
        setStyle(g, 'flex-wrap', 'wrap', 'important');
        setStyle(g, 'justify-content', 'center', 'important');
        setStyle(g, 'align-items', 'stretch', 'important');
        setStyle(g, 'gap', '16px', 'important');
        setStyle(g, 'width', '100%', 'important');
        setStyle(g, 'max-width', '100%', 'important');
        setStyle(g, 'margin-inline', 'auto', 'important');
        setStyle(g, 'box-sizing', 'border-box', 'important');
        Array.prototype.forEach.call(g.children, function (c) {
          if (c.classList.contains('td-wf-col')) {
            c.setAttribute('data-v686-few-inline', '1');
            setStyle(c, 'display', 'contents', 'important');
          } else if (all.indexOf(c) < 0) {
            c.setAttribute('data-v686-few-inline', '1');
            setStyle(c, 'display', 'none', 'important');
          }
        });
        vis.forEach(function (c) {
          c.setAttribute('data-v686-few-inline', '1');
          if (vis.length === 1) {
            var singleW = doc.body.classList.contains('td686-deals') ? '240px' : 'min(340px,100%)';
            setStyle(c, 'flex', '0 1 ' + singleW, 'important');
            setStyle(c, 'width', singleW, 'important');
            setStyle(c, 'max-width', singleW, 'important');
            setStyle(c, 'margin-inline', 'auto', 'important');
          } else {
            setStyle(c, 'flex', '0 1 240px', 'important');
            setStyle(c, 'width', '240px', 'important');
            setStyle(c, 'max-width', '240px', 'important');
            setStyle(c, 'margin-inline', '0', 'important');
          }
        });
      } else if (g.getAttribute('data-v686-few-inline')) {
        g.removeAttribute('data-v686-few-inline');
        ['display', 'flex-wrap', 'justify-content', 'align-items', 'gap',
         'width', 'max-width', 'margin-inline', 'box-sizing'].forEach(function (prop) {
          g.style.removeProperty(prop);
        });
        g.querySelectorAll('[data-v686-few-inline]').forEach(function (c) {
          c.removeAttribute('data-v686-few-inline');
          ['display', 'flex', 'width', 'max-width', 'margin-inline'].forEach(function (prop) {
            c.style.removeProperty(prop);
          });
        });
      }
    });
    var row = el('noonDealsRow');
    if (row) {
      var kids = Array.prototype.slice.call(row.children).filter(function (c) {
        return c.querySelector && (c.querySelector('img') || /(^|\s)td-deal-(card|hero)(\s|$)/.test(c.className || ''));
      });
      var visKids = visCards(kids);
      setClass(row, 'td686-single', visKids.length === 1);
      setClass(row, 'td686-few', visKids.length >= 1 && visKids.length < 10);
      setAttr(row, 'data-v686-count', String(visKids.length));
      kids.forEach(function (c) { setClass(c, 'td686-single-card', visKids.length === 1 && c === visKids[0]); });
      /* جولة10: عنصر غريب بصف التخفيضات (عرض الكل/فاصل ~198px) كان
         يدخل مجموعة التوسيط فينحرف مركز الوحيدة 99px — يُخفى عند <10 */
      Array.prototype.forEach.call(row.children, function (c) {
        setClass(c, 'td686-stray', kids.indexOf(c) < 0 &&
          visKids.length >= 1 && visKids.length < 10);
      });
      /* جولة11: نفس الإنفاذ inline لصف التخفيضات بالرئيسية */
      if (window.innerWidth >= 900 && visKids.length >= 1 && visKids.length < 10) {
        row.setAttribute('data-v686-few-inline', '1');
        setStyle(row, 'display', 'flex', 'important');
        setStyle(row, 'justify-content', 'center', 'important');
        setStyle(row, 'overflow-x', 'hidden', 'important');
        Array.prototype.forEach.call(row.children, function (c) {
          if (kids.indexOf(c) < 0) {
            c.setAttribute('data-v686-few-inline', '1');
            setStyle(c, 'display', 'none', 'important');
          }
        });
        if (visKids.length === 1) {
          visKids[0].setAttribute('data-v686-few-inline', '1');
          setStyle(visKids[0], 'margin-inline', 'auto', 'important');
        }
      } else if (row.getAttribute('data-v686-few-inline')) {
        row.removeAttribute('data-v686-few-inline');
        ['display', 'justify-content', 'overflow-x'].forEach(function (prop) {
          row.style.removeProperty(prop);
        });
        row.querySelectorAll('[data-v686-few-inline]').forEach(function (c) {
          c.removeAttribute('data-v686-few-inline');
          c.style.removeProperty('display');
          c.style.removeProperty('margin-inline');
        });
      }
    }
  }
  /* كلمة all الخام -> الكل بكل الحالات: شريط التبويبات يُعاد بناؤه من
     إعدادات المتجر (quickTabLabels.all قد تكون "all" حرفيًا) مع كل
     renderShop أثناء كتابة البحث، فالإصلاح فوري/دوري ويحفظ الأيقونة */
  function fixAllLabels() {
    if (ourDepth === 0) return withOur(function () { return fixAllLabels(); });
    var scopes = '#quickFilterChips, #tdCatHeroSubs, #categoryChips, #subCategoryChips, ' +
      '#activeFilterBar, #customButtonsStrip, #trendabSearchDropdown, ' +
      '#tdV200SearchSuggestions, #tdFullSearchPage, #circularStoryRow, #tdCatRail, header';
    var scopeEls = doc.querySelectorAll(scopes);
    var anyAll = false;
    scopeEls.forEach(function (scope) { if (/\ball\b/i.test(scope.textContent || '')) anyAll = true; });
    if (!anyAll) return;
    scopeEls.forEach(function (scope) {
      scope.querySelectorAll('button, a, [role="button"], option, span, .td-rail-lbl, .tsr-pill, .tfd-chip')
        .forEach(function (b) {
          if (!/^all$/i.test(txt(b))) return;
          var replaced = false;
          Array.prototype.forEach.call(b.childNodes, function (node) {
            if (node.nodeType === 3 && /^all$/i.test(String(node.nodeValue || '').trim())) {
              node.nodeValue = node.nodeValue.replace(/all/i, 'الكل');
              replaced = true;
            }
          });
          if (!replaced && !b.querySelector('svg, img')) b.textContent = 'الكل';
          else if (!replaced) b.appendChild(doc.createTextNode('الكل'));
        });
    });
    /* تبويب all نفسه: عنوانه الكل دائمًا مهما جاء من الإعدادات */
    doc.querySelectorAll('#quickFilterChips [data-shein-tab="all"]').forEach(function (b) {
      if (/^all$/i.test(txt(b))) {
        Array.prototype.forEach.call(b.childNodes, function (node) {
          if (node.nodeType === 3) node.nodeValue = node.nodeValue.replace(/all/i, 'الكل');
        });
      }
    });
  }
  function scheduleLabelFix() { scheduleWork({ labels: 1, tabs: 1 }, 60); }
  /* نص عالمي في الترويسات القديمة */
  function fixGlobalText() {
    var r = parseRoute(underlyingRoute);
    if (!(r.name === 'section' && r.key === 'global')) return;
    ['tdCatHeroSub', 'tdExtOrderHub'].forEach(function (id) {
      var n = el(id); if (!n) return;
      var walker = doc.createTreeWalker(n, NodeFilter.SHOW_TEXT), node;
      while ((node = walker.nextNode())) {
        if (/محافظات/.test(node.nodeValue)) {
          node.nodeValue = node.nodeValue
            .replace(/توصيل[^.،]*محافظات[^.،]*/g, 'شحن دولي بالطلب')
            .replace(/3\s*[–-]\s*5\s*أيام[^.،]*/g, 'تُحسب المدة والكلفة عند التأكيد');
        }
      }
    });
  }
  /* منتج عالمي: سطر التوصيل بالمحافظات لا ينطبق */
  function modalProduct() {
    try {
      if (typeof selectedModalProduct !== 'undefined' && selectedModalProduct) return selectedModalProduct;
    } catch (_) {}
    var r = parseRoute(currentRoute);
    if (r.name === 'product' && S() && Array.isArray(S().products)) {
      for (var i = 0; i < S().products.length; i++) {
        if (String(S().products[i].id) === String(r.id)) return S().products[i];
      }
    }
    return null;
  }
  function modalIsGlobal() {
    var pr = modalProduct();
    if (pr) return isGlobalProd(pr);
    var badge = el('modalOriginBadge');
    return !!(badge && /عالمي/.test(txt(badge)));
  }
  function fixModalOriginText() {
    var isGlobal = modalIsGlobal();
    doc.querySelectorAll('#tdPolicyInfoCard .td-pol-row').forEach(function (row) {
      if (isGlobal && /محافظات/.test(row.textContent)) {
        if (!row.getAttribute('data-v686-orig')) row.setAttribute('data-v686-orig', row.innerHTML);
        row.innerHTML = '<div><b>الشحن:</b> شحن دولي بالطلب — تُحسب الكلفة والمدة وتُثبَّت معك قبل التأكيد.</div>';
      } else if (!isGlobal && row.getAttribute('data-v686-orig')) {
        row.innerHTML = row.getAttribute('data-v686-orig');
        row.removeAttribute('data-v686-orig');
      }
    });
  }
  /* ---------- منتج: مقاسات بلا تكرار دلالي + مصغرات وسط ---------- */
  function sizeKey(s) {
    return String(s || '').toLowerCase()
      .replace(/سنوات|سنة|سنين|years?|yrs?/g, '')
      .replace(/[\s\-_/().]+/g, '').trim();
  }
  function dedupeSizes() {
    if (ourDepth === 0) return withOur(function () { return dedupeSizes(); });
    var box = el('modalSizes'); if (!box) return;
    var btns = Array.prototype.slice.call(box.querySelectorAll('button'));
    if (btns.length < 2) return;
    /* لا نلمس الأنماط إن كانت الحالة صحيحة أصلًا (منع حلقة MutationObserver) */
    var selected = String(window.selectedModalSize || '');
    btns.forEach(function (b) {
      if (b.getAttribute('data-v686-dup-size') && b.style.display === 'none' &&
          btns.indexOf(b) === btns.findIndex(function (x) { return sizeKey(x.getAttribute('data-sz') || x.getAttribute('data-wa-sz') || txt(x)) === sizeKey(b.getAttribute('data-sz') || b.getAttribute('data-wa-sz') || txt(b)); })) {
        b.style.display = ''; b.removeAttribute('data-v686-dup-size');
      }
    });
    var seen = {};
    btns.forEach(function (b) {
      var raw = b.getAttribute('data-sz') || b.getAttribute('data-wa-sz') || txt(b);
      var k = sizeKey(raw);
      if (!k) return;
      if (!seen[k]) { seen[k] = b; return; }
      /* أبقِ الزر المطابق للمقاس المختار فعليًا حتى لا ينكسر الاختيار */
      var keep = seen[k], drop = b;
      var keepRaw = keep.getAttribute('data-sz') || keep.getAttribute('data-wa-sz') || txt(keep);
      if (selected && String(raw) === selected && String(keepRaw) !== selected) { keep = b; drop = seen[k]; seen[k] = b; }
      if (keep.style.display === 'none' && keep.getAttribute('data-v686-dup-size')) {
        keep.style.display = ''; keep.removeAttribute('data-v686-dup-size');
      }
      if (drop.style.display !== 'none') drop.style.display = 'none';
      if (!drop.getAttribute('data-v686-dup-size')) drop.setAttribute('data-v686-dup-size', '1');
    });
  }
  function centerThumbs() {
    var row = el('modalThumbsRow'); if (!row) return;
    if (row.children.length > 1) {
      setClass(row, 'hidden', false);
      setStyle(row, 'display', 'flex', 'important');
    }
    setClass(row, 'td686-thumbs-center', row.scrollWidth <= row.clientWidth + 4);
    /* جولة12 (#10): عدد المصغرات لملء العرض بلا فراغ جانبي ميت */
    setAttr(row, 'data-v686-thumb-count', String(row.children.length));
  }
  /* مصغرات المنتج: نقرة المصغرة تغيّر الصورة حتميًا بتحريك المسار
     مباشرة وتحديث العداد/النقاط/الحالة، بلا اعتماد على معالج قديم */
  doc.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var btn = t.closest('#modalThumbsRow .td-thumb-btn, #modalThumbsRow button, #modalImgDots button');
    if (!btn) return;
    var idx = Number(btn.getAttribute('data-td-arg'));
    if (!isFinite(idx)) {
      var row = btn.parentElement;
      idx = row ? Array.prototype.indexOf.call(row.children, btn) : 0;
    }
    var track = el('modalGalleryTrack');
    if (!track || !track.children.length) return;
    idx = Math.max(0, Math.min(track.children.length - 1, idx));
    ev.preventDefault(); ev.stopPropagation();
    withOur(function () {
      track.style.transform = 'translate3d(-' + (100 * idx) + '%, 0, 0)';
      track.setAttribute('data-v686-idx', String(idx));
      var counter = el('modalImgCounter');
      if (counter) setText(counter, 'صورة ' + (idx + 1) + '/' + track.children.length);
      var thumbs = el('modalThumbsRow');
      if (thumbs) Array.prototype.forEach.call(thumbs.children, function (b, n) {
        setClass(b, 'td686-thumb-on', n === idx);
        setStyle(b, 'border-color', n === idx ? '#0f766e' : '#e7e5e4');
        setStyle(b, 'opacity', n === idx ? '1' : '0.68');
      });
      var dots = el('modalImgDots');
      if (dots) Array.prototype.forEach.call(dots.children, function (b, n) {
        setClass(b, 'td686-dot-on', n === idx);
        b.style.removeProperty('width'); b.style.removeProperty('background');
      });
      /* إبقاء حالة المعالج الأصلي متسقة إن وُجد، دون إعادة نقر */
      if (window._modalSetImg && !btn.__v686Syncing) {
        btn.__v686Syncing = 1;
        try { window._modalSetImg(idx); } catch (_) {}
        btn.__v686Syncing = 0;
        track.style.transform = 'translate3d(-' + (100 * idx) + '%, 0, 0)';
      }
    });
  }, true);
  /* ---------- سلة: عدّاد من الحالة نفسها (محدد × كمية) ---------- */
  function cartCount() {
    var cart = null;
    if (S() && Array.isArray(S().cart)) cart = S().cart;
    else {
      try {
        var raw = localStorage.getItem('bushra_cart_v1') || localStorage.getItem('bushra_cart_v2');
        var parsed = raw ? JSON.parse(raw) : null;
        if (Array.isArray(parsed)) cart = parsed;
      } catch (_) {}
    }
    if (!cart) return null;
    return cart.filter(function (i) { return i && i.selected !== false; })
      .reduce(function (s, i) { return s + (Number(i.qty || i.quantity || i.count || 1) || 0); }, 0);
  }
  function syncCartBadges() {
    var n = cartCount();
    if (n === null) return;
    ['cartBadge', 'hdrCartBadge', 'hdrDesktopCartBadge'].forEach(function (id) {
      var b = el(id); if (!b) return;
      var label = n > 99 ? '99+' : String(n);
      setText(b, label);
      setClass(b, 'hidden', n <= 0);
      setStyle(b, 'display', n > 0 ? 'inline-flex' : 'none');
    });
  }
  /* عدّاد مفضلة: شارة على زر التنقل السفلي وبلاطة الدرج، تختفي عند صفر */
  function favCount() {
    var ids = null;
    try {
      if (typeof wishlistIds !== 'undefined' && wishlistIds && typeof wishlistIds.size === 'number') {
        ids = Array.from(wishlistIds);
      }
    } catch (_) {}
    if (!ids && S() && Array.isArray(S().wishlist)) ids = S().wishlist;
    if (!ids) {
      try {
        var wl = JSON.parse(localStorage.getItem('bushra_wishlist_v1') || 'null');
        if (Array.isArray(wl)) ids = wl;
      } catch (_) {}
    }
    if (!ids) return 0;
    var seen = {}, n = 0;
    ids.forEach(function (id) {
      var k = String(id == null ? '' : id);
      if (k && !seen[k]) { seen[k] = 1; n++; }
    });
    return n;
  }
  function ensureFavBadge(host, id) {
    if (!host) return null;
    var b = id ? el(id) : host.querySelector('.td686-fav-badge');
    if (!b || !host.contains(b)) {
      b = doc.createElement('span');
      if (id) b.id = id;
      b.className = 'td686-fav-badge';
      b.setAttribute('aria-hidden', 'true');
      host.appendChild(b);
    }
    setClass(host, 'td686-fav-host', true);
    return b;
  }
  function syncFavBadges() {
    var n = favCount();
    var label = n > 99 ? '99+' : String(n);
    var hosts = [
      [doc.querySelector('[data-td-click="openWishlistFilter"]'), 'wishlistBadge'],
      [doc.querySelector('#noonMenuDrawer [data-td-click="closeMenuClickWishlist"]'), 'drawerWishlistBadge']
    ];
    hosts.forEach(function (pair) {
      var b = ensureFavBadge(pair[0], pair[1]);
      if (!b) return;
      setText(b, n > 0 ? label : '');
      setClass(b, 'hidden', n <= 0);
      setStyle(b, 'display', n > 0 ? 'inline-flex' : 'none', 'important');
    });
  }
  var favSyncTimers = [];
  function scheduleFavSync() {
    favSyncTimers.forEach(clearTimeout);
    favSyncTimers = [0, 80, 350].map(function (ms) {
      return setTimeout(function () { try { syncFavBadges(); } catch (_) {} }, ms);
    });
  }
  function wrapToggleWishlist() {
    if (typeof window.toggleWishlist !== 'function' || window.toggleWishlist.__td686Fav) return;
    var orig = window.toggleWishlist;
    var w = function () {
      var r = orig.apply(this, arguments);
      scheduleFavSync();
      return r;
    };
    w.__td686Fav = 1;
    window.toggleWishlist = w;
  }
  doc.addEventListener('click', function (ev) {
    var t = ev.target;
    if (t && t.closest && t.closest('[data-vp-wish],[data-td-click="toggleWishlistItem"],' +
        '.pc-heart,.td-lux-wish-btn,.pc-wishlist-btn,#modalWishBtn')) scheduleFavSync();
  }, true);
  /* زر واتساب نجاح الطلب: وجهة صحيحة من إعدادات ظاهرة */
  function syncSuccWa() {
    var a = el('tdSuccWaBtn'); if (!a) return;
    var num = '';
    try {
      var st = S() || {};
      num = String(st.whatsappNumber || (st.storeConfig && (st.storeConfig.whatsapp || st.storeConfig.whatsappNumber)) || '');
    } catch (_) {}
    if (!num) {
      var fw = el('floatingWaBtn');
      var m = fw && /wa\.me\/(\d+)/.exec(fw.getAttribute('href') || '');
      if (m) num = m[1];
    }
    num = num.replace(/\D/g, '');
    if (num.length >= 9) {
      var href = 'https://wa.me/' + num;
      setAttr(a, 'href', href);
      if (a.hasAttribute('aria-disabled')) a.removeAttribute('aria-disabled');
      setStyle(a, 'opacity', ''); setStyle(a, 'pointer-events', '');
    } else if (!a.getAttribute('href') || a.getAttribute('href') === '#') {
      setAttr(a, 'aria-disabled', 'true');
      setStyle(a, 'opacity', '.55');
      setStyle(a, 'pointer-events', 'none');
    }
  }
  /* ---------- درج/ورقة فئات/تصفية: حفظ/استعادة موضع التمرير ----------
     الفتح يقفل overflow أو يخفي أقسامًا فينهار ارتفاع الصفحة ويُصفَّر
     scrollY. الحفظ عند الفتح فقط (لا يُكتب فوقه عند الإغلاق أبدًا)،
     والاستعادة بعد الإغلاق واستعادة overflow، ما لم يتنقّل المستخدم
     لمسار آخر من داخل الدرج/الورقة. لكل طبقة حفظها المستقل. */
  var overlayScroll = {};
  function saveOverlayScroll(key) {
    if (overlayScroll[key]) return; /* فتح مكرر لا يكتب فوق الأصل */
    overlayScroll[key] = { y: Math.round(window.scrollY || 0), route: currentRoute };
  }
  function restoreOverlayScroll(key) {
    var saved = overlayScroll[key];
    if (!saved) return;
    delete overlayScroll[key];
    if (currentRoute !== saved.route) return; /* تنقّل فعلي من الدرج */
    var y = saved.y;
    if (y <= 0) return;
    [0, 60, 180, 420, 800].forEach(function (ms) {
      setTimeout(function () {
        if (currentRoute === saved.route && Math.abs((window.scrollY || 0) - y) > 2) {
          window.scrollTo({ top: y, behavior: 'auto' });
        }
      }, ms);
    });
  }
  function wrapOverlayScroll(openName, closeName, key) {
    var open = window[openName];
    if (typeof open === 'function' && !open.__td686Scroll) {
      var wo = function () {
        saveOverlayScroll(key);
        var r = open.apply(this, arguments);
        /* إن صفّر القفلُ الموضعَ فورًا وبقيت الصفحة طويلة، أعد الموضع
           خلف الطبقة حتى لا يقفز المحتوى عند الإغلاق */
        var saved = overlayScroll[key];
        if (saved && saved.y > 0 && (window.scrollY || 0) === 0) {
          try { window.scrollTo({ top: saved.y, behavior: 'auto' }); } catch (_) {}
        }
        return r;
      };
      wo.__td686Scroll = 1; wo.__td686Own = open.__td686Own;
      window[openName] = wo;
    }
    if (closeName) {
      var close = window[closeName];
      if (typeof close === 'function' && !close.__td686Scroll) {
        var wc = function () {
          var r = close.apply(this, arguments);
          /* إغلاق بقصد الرئيسية (closeAllCatsPage(true)): لا استعادة */
          if (key === 'catsPage' && arguments[0] === true) delete overlayScroll[key];
          else restoreOverlayScroll(key);
          return r;
        };
        wc.__td686Scroll = 1; wc.__td686Own = close.__td686Own;
        window[closeName] = wc;
      }
    }
  }
  function wrapDrawer() {
    /* جولة9: أي استدعاء قديم لفتح الدرج يمر بدرجنا النظيف، لا يعيد رسم القديم */
    if (!window.openNoonMenuDrawer || !window.openNoonMenuDrawer.__td686Own) {
      var openOwn = function () { openDrawer(); };
      openOwn.__td686Own = 1;
      window.openNoonMenuDrawer = openOwn;
    }
    if (!window.closeNoonMenuDrawer || !window.closeNoonMenuDrawer.__td686Own) {
      var closeOwn = function () { closeDrawer(true); };
      closeOwn.__td686Own = 1;
      window.closeNoonMenuDrawer = closeOwn;
    }
    wrapOverlayScroll('openNoonMenuDrawer', 'closeNoonMenuDrawer', 'drawer');
    wrapOverlayScroll('openAllCatsModal', 'closeAllCatsModal', 'cats');
    wrapOverlayScroll('openAllCatsPage', 'closeAllCatsPage', 'catsPage');
    wrapOverlayScroll('openFilterDrawer', null, 'filter');
  }
  /* إغلاق طبقة بلا دالة إغلاق معروفة (تصفية/رجوع تاريخي): راقب اختفاءها */
  var overlayWasOpen = {};
  function watchOverlayClose() {
    [['trendabFilterDrawer', 'filter'], ['allCatsModal', 'cats'],
     ['noonMenuDrawer', 'drawer'], ['tdAllCatsPage', 'catsPage']].forEach(function (pair) {
      var node = el(pair[0]);
      var open = !!(node && shown(node));
      if (overlayWasOpen[pair[1]] && !open) restoreOverlayScroll(pair[1]);
      overlayWasOpen[pair[1]] = open;
    });
  }
  doc.addEventListener('click', function (ev) {
    var t = ev.target;
    if (t && t.closest && t.closest('[data-td-click="hideAppBanner"], .td-bab-close')) {
      setClass(doc.body, 'td686-banner-gone', true);
      try { sessionStorage.setItem('td686_banner_off', '1'); } catch (_) {}
    }
  }, true);
  try {
    if (sessionStorage.getItem('td686_banner_off') === '1') {
      doc.addEventListener('DOMContentLoaded', function () {
        setClass(doc.body, 'td686-banner-gone', true);
      });
    }
  } catch (_) {}
  /* نقرة فتح درج/فئات من الهيدر/التنقل: احفظ قبل أي معالج آخر */
  doc.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('[data-td-click="openNoonMenu"]')) saveOverlayScroll('drawer');
    else if (t.closest('[data-td-click="openAllCatsOrMenu"], [data-td-click="openAllCatsModal"]')) {
      saveOverlayScroll('cats');
    }
  }, true);
  /* ---------- سبينر: حارس إخفاء قاطع بعد 3.5s (المالك الوحيد v631) ---------- */
  var ptrSince = {};
  function ptrWatchdog() {
    ['td631ptr', 'tdPtr'].forEach(function (id) {
      var n = el(id); if (!n) return;
      var cs = getComputedStyle(n);
      var visible = cs.display !== 'none' && Number(cs.opacity || 0) > 0.05 &&
        (n.classList.contains('run') || n.classList.contains('on'));
      if (!visible) { delete ptrSince[id]; return; }
      if (!ptrSince[id]) ptrSince[id] = Date.now();
      if (Date.now() - ptrSince[id] > 3500) {
        n.classList.remove('run', 'on');
        n.style.opacity = '0';
        if (id === 'tdPtr') n.style.display = 'none';
        var main = doc.querySelector('main, #tab-shop');
        if (main && /translate3d\(0(px)?,\s*[1-9]/.test(main.style.transform || '')) {
          main.style.transition = ''; main.style.transform = ''; main.style.willChange = '';
        }
        delete ptrSince[id];
      }
    });
    /* هيكل إقلاع لا يبقى فوق محتوى جاهز */
    var sk = el('tdBootSkeleton');
    if (sk && (visibleCards().length > 0 || Date.now() - bootAt > 1200)) {
      sk.remove();
      doc.documentElement.classList.remove('td-booting');
      doc.body.classList.remove('td-booting');
    }
  }
  var bootAt = Date.now();
  /* ---------- Turnstile: لا تهيئة أثناء التصفح، رسالة واضحة عند الحاجة ---------- */
  function turnstileNote(show) {
    var wrap = el('tdTurnstileWrap'); if (!wrap || !wrap.parentNode) return;
    var note = el('td686TurnstileNote');
    if (!show) { if (note) note.remove(); return; }
    if (note) return;
    note = doc.createElement('div');
    note.id = 'td686TurnstileNote';
    note.className = 'td686-ts-note';
    note.innerHTML = 'تعذّر إكمال التحقق الأمني الآن. تحقق من اتصالك ثم أعد المحاولة قبل إرسال الطلب. ' +
      '<button type="button" id="td686TsRetry" style="border:0;background:#0f766e;color:#fff;border-radius:999px;padding:3px 12px;font-weight:900;cursor:pointer;font-family:inherit">إعادة المحاولة</button>';
    wrap.parentNode.insertBefore(note, wrap.nextSibling);
    var btn = el('td686TsRetry');
    if (btn) btn.addEventListener('click', function () {
      turnstileNote(false);
      try { if (window.turnstile&&window.__tdTurnstileWidgetId!=null) window.turnstile.reset(window.__tdTurnstileWidgetId); else if (window.tdResetTurnstile) window.tdResetTurnstile(); } catch (_) {} window.__tdTurnstileError=false;
      try { if (window.__td686OrigRenderTs) window.__td686OrigRenderTs(); } catch (_) {}
    });
  }
  function wrapTurnstile() {
    var orig = window.tdRenderTurnstile;
    if (typeof orig !== 'function' || orig.__td686) return;
    window.__td686OrigRenderTs = orig;
    var w = function () {
      var wrap = el('tdTurnstileWrap'); if(wrap){wrap.style.width='100%';wrap.style.minWidth='300px';wrap.style.flexBasis='100%';wrap.style.minHeight='65px';}
      var cartVisible = true; /* v701: ارسم أينما طُلب (طبقة الدفع ليست تبويب سلة) */
      if (wrap && wrap.querySelector('iframe') && window.__tdTurnstileWidgetId !== null &&
          window.__tdTurnstileWidgetId !== undefined) return; /* مرسوم أصلًا */
      var r = orig.apply(this, arguments);
      setTimeout(function () {
        var failed = window.__tdTurnstileError && !(wrap && wrap.querySelector('iframe'));
        turnstileNote(!!failed && cartVisible);
      }, 4000);
      return r;
    };
    w.__td686 = 1;
    window.tdRenderTurnstile = w;
  }
  /* ---------- تحليلات 401: قاطع جلسة بدل تكرار طلبات مرفوضة ---------- */
  function analyticsBreaker() {
    if (window.__td686AnalyticsGuard || typeof window.fetch !== 'function') return;
    window.__td686AnalyticsGuard = 1;
    var origFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      var url = '';
      try { url = String(typeof input === 'string' ? input : (input && input.url) || ''); } catch (_) {}
      var isAnalytics = /firebaseio\.com\/analytics\//.test(url);
      if (isAnalytics) {
        var off = false;
        try { off = sessionStorage.getItem('td686_analytics_off') === '1'; } catch (_) {}
        if (off) return Promise.resolve(new Response(null, { status: 204 }));
      }
      var p = origFetch(input, init);
      if (isAnalytics && p && p.then) {
        p.then(function (res) {
          if (res && (res.status === 401 || res.status === 403)) {
            try { sessionStorage.setItem('td686_analytics_off', '1'); } catch (_) {}
          }
        }).catch(function () {});
      }
      return p;
    };
  }
  /* ---------- هوية: اسم قديم Bushra Online لا يظهر ---------- */
  function fixBrand() {
    try {
      var cfg = S() && S().storeConfig;
      if (cfg && /bushra/i.test(String(cfg.brandName || ''))) cfg.brandName = 'TrendAB';
    } catch (_) {}
    if (/bushra/i.test(doc.title)) doc.title = doc.title.replace(/Bushra Online/gi, 'TrendAB');
    var hb = el('headerBrandName');
    if (hb && /bushra/i.test(hb.textContent) && !hb.querySelector('.trendab-hdr-main')) hb.textContent = 'TrendAB';
  }

  /* ---------- جولة ثانية: upsell/APK/كمية ---------- */
  function syncUpsell() {
    var up = el('trendabAddedUpsell');
    if (!up) return;
    /* لا يبقى فوق السلة ولا يغطيها */
    if (doc.body.classList.contains('td-tab-cart') || currentRoute === '#/cart') up.remove();
  }
  function syncApkLinks() {
    ['apkDownloadFooterBtn', 'tdAppUpdateDownloadBtn'].forEach(function (id) {
      var a = el(id); if (!a) return;
      var href = a.getAttribute('href') || '';
      if (!href || href === '#') {
        a.setAttribute('href', 'https://trendab-push.trendab-store.workers.dev/TrendAB.apk');
      }
      if (a.hasAttribute('aria-disabled')) a.removeAttribute('aria-disabled');
    });
  }
  function syncProductQty() {
    var qty = el('modalQtyBar'), actions = el('tdModalStickyActions');
    if (qty && actions && qty.parentNode !== actions) {
      actions.insertBefore(qty, actions.firstChild);
    }
  }
  /* شريط شراء واحد ظاهر فقط: الثابت أسفل الشاشة (#tdPsbBtn) يختفي
     متى ظهرت إجراءات المودال نفسها (#tdModalStickyActions) في الشاشة،
     ويظهر فقط عندما تكون خارجها — لا ازدواج أسفل الشاشة أبدًا. */
  function syncBuyBar() {
    var bar = el('tdProdStickyBar');
    if (!bar) return;
    var open = shown(el('productModal'));
    var actions = el('tdModalStickyActions');
    /* جولة سادسة: شريط شراء ثابت طوال فتح المنتج — لا يختفي عند
       تمرير المقاسات/الإجراءات. */
    setClass(doc.body, 'td686-buy-inview', false);
    setClass(bar, 'on', !!open);
  }
  /* توصيل: «محلي · 3–5 أيام للمحافظات» مختصر أنيق، بلا إيحاء للعالمي.
     النص الحي من الإعدادات قد يخلو من «محلي» أو يطول؛ نوحّد الصياغة
     مع الحفاظ على المدة الفعلية إن اختلفت. */
  function etaRange(text) {
    var t = String(text || '').replace(/\u200f/g, '');
    var m = /(\d+)\s*[–\-—]\s*(\d+)\s*(?:أيام|يوم)/.exec(t) ||
      /من\s*(\d+)\s*إلى\s*(\d+)\s*(?:أيام|يوم)/.exec(t);
    return m ? m[1] + '–' + m[2] : null;
  }
  function setDeliveryHtml(elm, range, suffix) {
    if (!elm || !range) return;
    var sig = range + '|' + suffix + '|rtl';
    if (elm.getAttribute('data-v686-eta') === sig && elm.querySelector('bdi')) return;
    elm.setAttribute('data-v686-eta', sig);
    elm.setAttribute('dir', 'rtl');
    /* المدى داخل bdi باتجاه RTL: 3 على اليمين قبل 5 (قراءة عربية) */
    if (suffix === 'exact') {
      /* جولة12 (#8): النص الحرفي المطلوب بالشريط العلوي والمزايا */
      elm.innerHTML = 'محلي \u00b7 <bdi dir="rtl" class="td686-eta-range">' +
        escHtml(range) + '</bdi> أيام';
      return;
    }
    elm.innerHTML = 'محلي \u00b7 <bdi dir="rtl" class="td686-eta-range">' +
      escHtml(range) + '</bdi> أيام' + (suffix ? ' ' + escHtml(suffix) : '');
  }
  function fixDeliveryLabels() {
    if (ourDepth === 0) return withOur(function () { return fixDeliveryLabels(); });
    var gov = el('govEtaLabel');
    if (gov) setDeliveryHtml(gov, etaRange(gov.textContent), 'exact');
    var tb = el('tdTbDeliveryText');
    if (tb) setDeliveryHtml(tb, etaRange(tb.textContent), 'exact');
    var modal = el('tdModalDeliveryText');
    if (modal && shown(el('productModal'))) {
      var isGlobal = modalIsGlobal();
      if (isGlobal) {
        if (modal.getAttribute('data-v686-eta') !== 'global') {
          modal.setAttribute('data-v686-eta', 'global');
          setText(modal, 'شحن دولي بالطلب');
        }
      } else {
        if (modal.getAttribute('data-v686-eta') === 'global') modal.removeAttribute('data-v686-eta');
        setDeliveryHtml(modal, etaRange(modal.textContent), 'exact');
      }
    }
  }
  /* إلكترونيات/ساعات: صورة contain على أبيض لا تُقصّ جوانبها ولا شعارها */
  function markElectronicsCards() {
    if (ourDepth === 0) return withOur(function () { return markElectronicsCards(); });
    var byId = {};
    ((S() && S().products) || []).forEach(function (pr) {
      if (pr) byId[String(pr.id)] = pr;
    });
    var cards = doc.querySelectorAll('#productGrid .pc, #tdCatPageGrid article, ' +
      '#noonDealsRow .td-deal-hero, #noonDealsRow .td-deal-card, #noonDealsRow > *, ' +
      '.td610-cell, .td-fs-card, #tdCatsProdGrid article');
    var budget = 90;
    for (var i = 0; i < cards.length && budget > 0; i++) {
      var card = cards[i];
      if (card.classList.contains('td686-contain-card')) continue;
      budget--;
      var pid = cardPid(card) || card.getAttribute('data-deal-pid') ||
        card.getAttribute('data-product-id') || card.getAttribute('data-id') || '';
      var pr = pid ? byId[String(pid)] : null;
      var hit = pr ? isElectronicsProd(pr)
        : /blackview|إلكترون|الكترون|ساعة ذكية|smart\s*watch/i.test(card.textContent || '');
      if (hit) setClass(card, 'td686-contain-card', true);
    }
  }
  /* ---------- حالة نوافذ: إخفاء عائمات أثناء منتج/حساب/سلة ---------- */
  function syncOverlayClasses() {
    var product = shown(el('productModal'));
    setClass(doc.body, 'td686-product', !!product);
    var overlay = product || shown(el('myAccountModal')) || shown(el('aiAssistModal')) ||
      shown(el('noonMenuDrawer')) || doc.body.classList.contains('td-tab-cart');
    setClass(doc.body, 'td686-overlay', !!overlay);
  }
  /* ---------- جولة سادسة: بحث ظاهر بارز واحد ----------
     الحقل الأصلي داخل #topSearchBarWrap المخفي بـ CSS الإقلاع،
     والطبقة القديمة تنقله للهيدر عادة. إن لم يحدث النقل (توقفت
     الوحدة) بقي البحث مستحيلًا. هنا: إن كان الحقل غير مرئي نظهر
     غلافه حتميًا؛ وإن كان مرئيًا بالهيدر يبقى الغلاف مخفيًا —
     بحث واحد ظاهر دائمًا، وEnter مربوط بالحقل نفسه أصلًا. */
  function ensureSearchVisible() {
    var input = el('searchInput');
    if (!input) return;
    var wrap = el('topSearchBarWrap');
    if (shown(input)) {
      if (wrap && !wrap.contains(input)) setClass(wrap, 'td686-search-on', false);
      return;
    }
    if (wrap && wrap.contains(input)) {
      setClass(wrap, 'hidden', false);
      setClass(wrap, 'td686-search-on', true);
      setStyle(wrap, 'display', 'flex', 'important');
      setStyle(wrap, 'visibility', 'visible', 'important');
    }
  }
  /* ---------- دوائر بصور حقيقية + شرائح واحدة ---------- */
  var CIRCLE_IMG = [
    [/نسائ/, 'img/cat-women.webp'], [/رجال/, 'img/cat-men.webp'],
    [/أطفال|اطفال/, 'img/cat-kids.webp'], [/إكسسوار|اكسسوار|حقائب/, 'img/cat-acc.webp'],
    [/ساعات|إلكترون|الكترون/, 'img/cat-watches.webp'], [/تخفيض|عروض/, 'img/cat-deals.webp'],
    [/حديث|جديد/, 'img/cat-newest.webp'], [/محلي/, 'img/cat-local.webp'],
    [/الكل|جميع|فئات/, 'img/cat-all.webp']
  ];
  function fixCirclesAndChips() {
    doc.querySelectorAll('#tdCatRail img, #circularStoryRow img').forEach(function (img) {
      var src = img.getAttribute('src') || '';
      if (!/td-ph\.svg/.test(src) && src) return;
      var host = img.closest('button, a, .td-rail-item, [data-rail]');
      var label = host ? txt(host) : '';
      for (var i = 0; i < CIRCLE_IMG.length; i++) {
        if (CIRCLE_IMG[i][0].test(label)) {
          img.setAttribute('data-v686-src', CIRCLE_IMG[i][1]);
          if (src !== CIRCLE_IMG[i][1]) img.src = CIRCLE_IMG[i][1];
          setClass(img, 'td686-broken-img', false);
          break;
        }
      }
    });
    /* شرائح فرعية مكررة بنفس النص: واحدة فقط */
    var subs = el('tdCatHeroSubs');
    if (subs) {
      var seen = {};
      Array.prototype.slice.call(subs.querySelectorAll('button')).forEach(function (b) {
        var k = txt(b);
        if (!k) return;
        if (seen[k]) b.remove(); else seen[k] = 1;
      });
    }
    /* تبويبات مكررة بنفس المفتاح/القسم: واحدة فقط */
    var bar = el('quickFilterChips');
    if (bar) {
      var seenTab = {};
      Array.prototype.slice.call(bar.querySelectorAll('button')).forEach(function (b) {
        var k = b.getAttribute('data-shein-tab') || b.getAttribute('data-v686-cat') || '';
        if (!k) return;
        if (seenTab[k]) b.remove(); else seenTab[k] = 1;
      });
    }
  }
  /* ---------- شبكة الرئيسية: لا عمود واحد ممتد ----------
     إن ظهرت شبكة المنتجات بالرئيسية (فشل إخفاء البيجر) فهي شبكة
     عمودين؛ وإن عملت الريلز/التخفيضات تبقى مخفية كما صُممت حتى
     لا تتمدد الرئيسية. */
  function syncHomeGrid() {
    var r = parseRoute(underlyingRoute);
    if (r.name !== 'home') { setClass(doc.body, 'td686-home-grid', false); return; }
    var grid = el('productGrid');
    var gridCards = grid ? gridCardEls('prod').length : 0;
    /* جولة7: الرئيسية شبكة عمودين دائمًا كالأقسام، والريلز المكررة تُخفى */
    setClass(doc.body, 'td686-home-grid', gridCards > 0);
  }
  var syncing = false;
  function syncAll() {
    if (ourDepth === 0) return withOur(function () { return syncAll(); });
    if (syncing) return;
    syncing = true;
    try {
      if (Date.now() < suppressSuggestUntil) closeSuggestions();
      ensureMiniButtons();
      fixAllLabels();
      fixGlobalText();
      fixModalOriginText();
      dedupeSizes();
      centerThumbs();
      syncCartBadges();
      wrapToggleWishlist();
      syncFavBadges();
      syncSuccWa();
      wrapDrawer();
      wrapFullSearch();
      wrapTurnstile();
      fixBrand();
      syncOverlayClasses();
      syncUpsell();
      syncApkLinks();
      syncProductQty();
      syncBuyBar();
      fixDeliveryLabels();
      markElectronicsCards();
      markSingleGrids();
      installStateBridge();
      ensureSearchVisible();
      fixCirclesAndChips();
      syncHomeGrid();
      syncRound7();
    } catch (_) {} finally { syncing = false; }
  }

  /* ---------- جولة12 (#3): متغيرات Shein ----------
     لا مقاس/لون مختار تلقائيًا أبدًا (القديم يختار أول مقاس XS).
     الإضافة قبل اكتمال الاختيار لا تضيف: تمرير للمجموعة الناقصة
     وتمييزها بإطار/اهتزاز + رسالة. بعد الاكتمال تضيف كالمعتاد.
     الإضافة السريعة من بطاقة ذات متغيرات تفتح المنتقي لا تضيف عمياء،
     وبلا متغيرات تضيف فورًا. */
  var chosenSize = '', chosenColor = '', variantPid = '';
  function variantOptions(pr, dataOnly) {
    var sizes = [], colors = [];
    if (pr) {
      if (Array.isArray(pr.sizes)) sizes = pr.sizes.map(function (x) { return String(x || '').trim(); }).filter(Boolean);
      if (Array.isArray(pr.colors)) {
        colors = pr.colors.map(function (x) {
          return String((x && typeof x === 'object') ? (x.name || x.label || '') : (x || '')).trim();
        }).filter(Boolean);
      }
    }
    if (!sizes.length && !dataOnly) {
      var sb = el('modalSizes');
      if (sb) sizes = Array.prototype.map.call(sb.querySelectorAll('button'), function (b) {
        return b.getAttribute('data-sz') || b.getAttribute('data-wa-sz') || txt(b);
      }).filter(Boolean);
    }
    if (!colors.length && !dataOnly) {
      var cb = el('modalColors');
      if (cb && shown(el('modalColorsWrap'))) {
        colors = Array.prototype.map.call(cb.querySelectorAll('button[data-color]'), function (b) {
          return b.getAttribute('data-color') || '';
        }).filter(Boolean);
      }
    }
    return { sizes: sizes, colors: colors };
  }
  function missingVariants(pr) {
    var o = variantOptions(pr || modalProduct());
    var miss = [];
    if (o.sizes.length && !chosenSize) miss.push('size');
    if (o.colors.length && !chosenColor) miss.push('color');
    return miss;
  }
  function clearVariantSelection() {
    chosenSize = ''; chosenColor = '';
    try { selectedModalSize = ''; } catch (_) {}
    try { selectedModalColor = ''; } catch (_) {}
    try { window.selectedModalSize = ''; } catch (_) {}
    try { window.selectedModalColor = ''; } catch (_) {}
    var sb = el('modalSizes');
    if (sb) sb.querySelectorAll('button').forEach(function (b) {
      b.classList.remove('theme-primary-bg', 'bg-stone-900', 'text-white', 'border-stone-900');
      b.classList.add('bg-stone-50', 'text-stone-700', 'border-stone-200');
      b.setAttribute('aria-pressed', 'false');
    });
    var cb = el('modalColors');
    if (cb) {
      if (window.tdApplyColorSwatchUI) { try { window.tdApplyColorSwatchUI(cb, ''); } catch (_) {} }
      cb.querySelectorAll('button').forEach(function (b) {
        b.classList.remove('theme-primary-bg', 'bg-stone-900', 'text-white', 'border-stone-900');
        b.setAttribute('aria-pressed', 'false');
      });
    }
    if (window.tdUpdateModalColorLabel) { try { window.tdUpdateModalColorLabel(''); } catch (_) {} }
    var sl = el('tdModalSizeLabel');
    if (sl) setText(sl, 'اختر المقاس:');
    doc.querySelectorAll('.td686-variant-need').forEach(function (n) {
      n.classList.remove('td686-variant-need');
    });
    var msg = el('td686VariantMsg');
    if (msg) msg.remove();
  }
  function ensureVariantState() {
    var modal = el('productModal');
    if (!modal || !shown(modal)) { variantPid = ''; return; }
    var pr = modalProduct();
    var pid = pr ? String(pr.id) : (parseRoute(currentRoute).id || '');
    if (pid && pid !== variantPid) {
      variantPid = pid;
      clearVariantSelection();
      return;
    }
    /* اختيار تلقائي تسرب من رسم قديم بلا نقرة مستخدم: يُلغى فورًا.
       واختيار المستخدم المسجل يُثبَّت حتى لا يضيع بإعادة رسم. */
    if (chosenSize) { try { selectedModalSize = chosenSize; } catch (_) {} }
    else {
      var curS = '';
      try { curS = String(selectedModalSize || ''); } catch (_) {}
      if (curS) {
        try { selectedModalSize = ''; } catch (_) {}
        try { window.selectedModalSize = ''; } catch (_) {}
        var sb2 = el('modalSizes');
        if (sb2) sb2.querySelectorAll('button').forEach(function (b) {
          b.classList.remove('theme-primary-bg', 'bg-stone-900', 'text-white', 'border-stone-900');
          b.classList.add('bg-stone-50', 'text-stone-700', 'border-stone-200');
          b.setAttribute('aria-pressed', 'false');
        });
      }
    }
    if (chosenColor) { try { selectedModalColor = chosenColor; } catch (_) {} }
    else {
      var curC = '';
      try { curC = String(selectedModalColor || ''); } catch (_) {}
      if (curC) {
        try { selectedModalColor = ''; } catch (_) {}
        try { window.selectedModalColor = ''; } catch (_) {}
        var cb2 = el('modalColors');
        if (cb2) {
          if (window.tdApplyColorSwatchUI) { try { window.tdApplyColorSwatchUI(cb2, ''); } catch (_) {} }
          cb2.querySelectorAll('button').forEach(function (b) {
            b.classList.remove('theme-primary-bg', 'bg-stone-900', 'text-white', 'border-stone-900');
            b.setAttribute('aria-pressed', 'false');
          });
        }
      }
    }
  }
  var lastVariantToast = { text: '', at: 0 };
  function highlightMissing(miss) {
    var sizeBox = el('modalSizes');
    var sizeWrap = sizeBox ? (sizeBox.parentElement || sizeBox) : null;
    var colorWrap = el('modalColorsWrap');
    doc.querySelectorAll('.td686-variant-need').forEach(function (n) {
      n.classList.remove('td686-variant-need');
    });
    var targets = [];
    if (miss.indexOf('size') > -1 && sizeWrap) targets.push(sizeWrap);
    if (miss.indexOf('color') > -1 && colorWrap) targets.push(colorWrap);
    targets.forEach(function (n) {
      void n.offsetWidth; /* إعادة تشغيل الاهتزاز كل محاولة */
      n.classList.add('td686-variant-need');
    });
    var text = miss.length > 1 ? 'اختر المقاس واللون أولاً'
      : (miss[0] === 'color' ? 'اختر اللون أولاً' : 'اختر المقاس أولاً');
    var msg = el('td686VariantMsg');
    if (!msg) {
      msg = doc.createElement('div');
      msg.id = 'td686VariantMsg';
      msg.className = 'td686-variant-msg';
      msg.setAttribute('role', 'alert');
    }
    /* الصندوق يلاصق أول مجموعة ناقصة دائمًا: إن وُجد من محاولة
       سابقة (ناقصان ثم واحد) يُنقل لموضعه الجديد لا يبقى بعيدًا. */
    var anchor = targets[0] || el('tdModalStickyActions');
    if (anchor && anchor.parentNode && msg.nextSibling !== anchor) {
      anchor.parentNode.insertBefore(msg, anchor);
    }
    setText(msg, text);
    if (targets[0] && targets[0].scrollIntoView) {
      try { targets[0].scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (_) {}
    }
    /* توست/اهتزاز بلا تكرار: نفس الرسالة خلال 1.5 ثانية (نقر مزدوج،
       لاصق يمرّر للأسود، إعادة تمييز الإضافة السريعة) لا تُعاد،
       بينما الإطار/الصندوق/التمرير يتجددون كل محاولة. */
    var now = Date.now();
    if (text !== lastVariantToast.text || now - lastVariantToast.at > 1500) {
      lastVariantToast = { text: text, at: now };
      if (navigator.vibrate) { try { navigator.vibrate([35, 45, 35]); } catch (_) {} }
      /* رسالة واحدة فقط: صندوق التمييز نفسه، بلا توست مكرر فوقه */
    }
  }
  doc.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var szBtn = t.closest('#modalSizes button');
    if (szBtn && shown(szBtn)) {
      chosenSize = szBtn.getAttribute('data-sz') || szBtn.getAttribute('data-wa-sz') || txt(szBtn);
      var pr0 = modalProduct();
      if (pr0) variantPid = String(pr0.id);
      try { selectedModalSize = chosenSize; } catch (_) {}
      var sw = el('modalSizes');
      if (sw && sw.parentElement) sw.parentElement.classList.remove('td686-variant-need');
      if (!missingVariants().length) {
        var m0 = el('td686VariantMsg'); if (m0) m0.remove();
      }
      return;
    }
    var clBtn = t.closest('#modalColors button[data-color]');
    if (clBtn && shown(clBtn)) {
      chosenColor = clBtn.getAttribute('data-color') || '';
      var pr1 = modalProduct();
      if (pr1) variantPid = String(pr1.id);
      try { selectedModalColor = chosenColor; } catch (_) {}
      try { window.selectedModalColor = chosenColor; } catch (_) {}
      var cw = el('modalColorsWrap');
      if (cw) cw.classList.remove('td686-variant-need');
      if (!missingVariants().length) {
        var m1 = el('td686VariantMsg'); if (m1) m1.remove();
      }
      return;
    }
    var addBtn = t.closest('#modalAddToCartBtn, #tdPsbBtn, #modalShareWaBtn, ' +
      '[data-td-click="addModalToCart"], [data-td-click="addToCartFromModal"]');
    if (addBtn) {
      if (addBtn.id === 'tdPsbBtn' && addBtn.getAttribute('data-done') === '1') return;
      if (!shown(el('productModal'))) return;
      var _o = variantOptions(modalProduct());
      if (!chosenSize && _o.sizes.length === 1) chosenSize = _o.sizes[0];
      if (!chosenColor && _o.colors.length === 1) chosenColor = _o.colors[0];
      if (!chosenSize) { var _sb = doc.querySelector('#modalSizes button[aria-pressed="true"], #modalSizes button.theme-primary-bg, #modalSizes button.bg-stone-900');
        if (_sb) chosenSize = _sb.getAttribute('data-sz') || _sb.getAttribute('data-wa-sz') || txt(_sb); }
      if (!chosenColor) { var _cb = doc.querySelector('#modalColors button[data-color][aria-pressed="true"], #modalColors button[data-color].theme-primary-bg, #modalColors button[data-color].bg-stone-900');
        if (_cb) chosenColor = _cb.getAttribute('data-color') || ''; }
      if (chosenSize) { try { selectedModalSize = chosenSize; } catch (_) {} try { window.selectedModalSize = chosenSize; } catch (_) {} }
      if (chosenColor) { try { selectedModalColor = chosenColor; } catch (_) {} try { window.selectedModalColor = chosenColor; } catch (_) {} }
      var miss = missingVariants();
      if (miss.length) {
        ev.preventDefault(); ev.stopPropagation();
        if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
        highlightMissing(miss);
        return;
      }
      try { selectedModalSize = chosenSize; } catch (_) {}
      try { selectedModalColor = chosenColor; } catch (_) {}
      try { window.selectedModalColor = chosenColor; } catch (_) {}
      window.__td686LastVariant = [chosenSize, chosenColor].filter(Boolean).join(' \u2022 ');
      setTimeout(syncCartBadges, 350);
      setTimeout(syncCartBadges, 1000);
      return;
    }
    /* إضافة سريعة من بطاقة: متغيرات = منتقي، بلا متغيرات = فوري */
    var quick = t.closest('[data-td-click="quickAddDeal"], .quick-add-btn, ' +
      '[data-sradd], .pc-add, .td-deal-plus, .td-deal-cta');
    if (quick) {
      var card = quick.closest('[data-pid], [data-deal-pid], [data-td-arg], article, .pc, .td-deal-hero, .td-deal-card');
      var pid = quick.getAttribute('data-td-arg') || quick.getAttribute('data-add') ||
        quick.getAttribute('data-sradd') || quick.getAttribute('data-pid') ||
        (card && (card.getAttribute('data-pid') || card.getAttribute('data-deal-pid') ||
          card.getAttribute('data-td-arg'))) || '';
      var pr = null;
      ((S() && S().products) || []).forEach(function (x) {
        if (String(x.id) === String(pid)) pr = x;
      });
      if (!pr) return; /* بلا منتج معروف: لا نعترض المعالج الأصلي */
      var o = variantOptions(pr, true);
      if (!o.sizes.length && !o.colors.length) {
        if (typeof window.addToCart !== 'function') return;
        ev.preventDefault(); ev.stopPropagation();
        if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
        try { window.addToCart(pr, ''); } catch (_) {}
        setTimeout(syncCartBadges, 350);
        return;
      }
      ev.preventDefault(); ev.stopPropagation();
      if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
      variantPid = String(pr.id);
      if (window.openProductModal) window.openProductModal(pr.id);
      [160, 380].forEach(function (ms) {
        setTimeout(function () {
          if (shown(el('productModal'))) highlightMissing(missingVariants(pr));
        }, ms);
      });
    }
  }, true);
  /* v41Add القديمة تضيف بأول مقاس إن كان وحيدًا وتتجاهل اللون */
  function wrapQuickAddFn() {
    var orig = window.v41Add;
    if (typeof orig !== 'function' || orig.__td686VarWrap) return;
    var w = function (pid) {
      var pr = null;
      ((S() && S().products) || []).forEach(function (x) {
        if (String(x.id) === String(pid)) pr = x;
      });
      if (!pr) return orig.apply(this, arguments);
      var o = variantOptions(pr, true);
      if (!o.sizes.length && !o.colors.length) return orig.apply(this, arguments);
      variantPid = String(pr.id);
      if (window.openProductModal) window.openProductModal(pr.id);
      [160, 380].forEach(function (ms) {
        setTimeout(function () {
          if (shown(el('productModal'))) highlightMissing(missingVariants(pr));
        }, ms);
      });
    };
    w.__td686VarWrap = 1;
    try { window.v41Add = w; } catch (_) {}
  }
  /* ---------- درج/فئات: فتح حتمي + حفظ تمرير ----------
     إن لم تفتح الطبقة القديمة خلال مهلة قصيرة نفتحها مباشرة. */
  doc.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    if (t.closest('[data-td-click="openNoonMenu"]')) {
      saveOverlayScroll('drawer');
      setTimeout(function () {
        var d = el('noonMenuDrawer');
        if (!d || shown(d)) return;
        if (window.openNoonMenuDrawer) { try { window.openNoonMenuDrawer(); } catch (_) {} }
        if (!shown(d)) {
          d.style.display = 'block';
          var panel = el('noonMenuPanel');
          if (panel) panel.style.transform = 'translateX(0)';
        }
      }, 420);
    } else if (t.closest('[data-td-click="openAllCatsOrMenu"], [data-td-click="openAllCatsModal"]')) {
      saveOverlayScroll('cats');
      setTimeout(function () {
        var m = el('allCatsModal'), pg = el('tdAllCatsPage');
        if (shown(m) || shown(pg)) return;
        if (window.openAllCatsModal) { try { window.openAllCatsModal(); } catch (_) {} }
        if (m && !shown(m)) m.style.display = 'flex';
      }, 420);
    }
  }, true);

  /* ===== جولة سابعة: مالك حتمي لكل عنصر قبول ===== */
  var CIRCLES = [
    ['نسائي', 'img/cat-women.webp', null],
    ['رجالي', 'img/cat-men.webp', null],
    ['أطفال', 'img/cat-kids.webp', null],
    ['إكسسوارات', 'img/cat-acc.webp', null],
    ['ساعات وإلكترونيات', 'img/cat-watches.webp', null],
    ['جميع الفئات', 'img/cat-all.webp', 'cats']
  ];
  function killBoot() {
    /* v687: لا كشف صفحة فارغة قبل وصول البيانات (سقف 9ث) */
    if (!productsReady() && Date.now() - bootAt < 9000 &&
        parseRoute(underlyingRoute).name === 'home') return;
    try {
      doc.documentElement.classList.remove('td-booting');
      if (doc.body) doc.body.classList.remove('td-booting');
      var sk = el('tdBootSkeleton'); if (sk) sk.remove();
      var gd = el('tdBootGuard'); if (gd) gd.remove();
    } catch (_) {}
  }
  function ensureCircles() {
    var skel = el('tdRailBootSkel');
    var rail = el('tdCatRail');
    var items = rail ? rail.querySelectorAll('.td-rail-item, .td686-circle, button, a') : [];
    var real = 0;
    Array.prototype.forEach.call(items, function (b) {
      var img = b.querySelector('img');
      if (txt(b) && img && (img.getAttribute('src') || '')) real++;
    });
    if (real >= 4) {
      /* إرجاع إكسسوارات إن غابت من الريل (إعداد/بيانات) + ترتيب موحّد */
      if (!rail.querySelector('[data-rail="cat:إكسسوارات"]')) {
        var acc = doc.createElement('button');
        acc.type = 'button'; acc.setAttribute('role', 'tab');
        acc.setAttribute('data-rail', 'cat:إكسسوارات');
        acc.className = 'td-rail-item';
        acc.innerHTML = '<span class="td-rail-ico"><img src="img/cat-acc.webp" alt="إكسسوارات" class="td-rail-img" loading="lazy" decoding="async"></span>' +
          '<span class="td-rail-lbl">إكسسوارات</span>';
        var watch = rail.querySelector('[data-rail="cat:ساعات وإلكترونيات"]');
        var allc = rail.querySelector('[data-rail="allcats"]');
        rail.insertBefore(acc, watch || allc || null);
      }
      var ORDER = ['cat:نسائي', 'cat:رجالي', 'cat:أطفال', 'cat:إكسسوارات',
        'cat:ساعات وإلكترونيات'];
      var kids = Array.prototype.slice.call(rail.children);
      var sorted = kids.slice().sort(function (a, b) {
        var ka = a.getAttribute && a.getAttribute('data-rail') || '';
        var kb = b.getAttribute && b.getAttribute('data-rail') || '';
        var ia = ka === 'allcats' ? 99 : ORDER.indexOf(ka);
        var ib = kb === 'allcats' ? 99 : ORDER.indexOf(kb);
        if (ia < 0) ia = 50; if (ib < 0) ib = 50;
        return ia - ib;
      });
      if (sorted.some(function (n, i) { return n !== kids[i]; })) {
        sorted.forEach(function (n) { rail.appendChild(n); });
      }
      setStyle(rail, 'display', parseRoute(underlyingRoute).name === 'home'
        ? 'flex' : 'none', 'important');
      setClass(doc.body, 'td686-rail-ready', true);
      if (skel) skel.remove();
      return;
    }
    /* ريل غائب/فارغ: نبنيه بصور وعناوين حقيقية محلية فورًا */
    var anchor = skel || el('circularStoryRow') || el('temuTrustBar');
    if (!anchor || !anchor.parentNode) return;
    if (!rail) {
      rail = doc.createElement('div');
      rail.id = 'tdCatRail';
      rail.className = 'h-scroll td-rail';
      anchor.parentNode.insertBefore(rail, anchor);
    }
    if (!rail.querySelector('.td686-circle')) {
      rail.innerHTML = CIRCLES.map(function (c) {
        return '<button type="button" class="td686-circle" data-v686-circle="' + escHtml(c[0]) + '">' +
          '<span class="td686-circle-ico"><img src="' + c[1] + '" alt="' + escHtml(c[0]) +
          '" loading="lazy" decoding="async"></span>' +
          '<span class="td686-circle-lbl">' + escHtml(c[0]) + '</span></button>';
      }).join('');
    }
    setStyle(rail, 'display', parseRoute(underlyingRoute).name === 'home'
        ? 'flex' : 'none', 'important');
    setClass(doc.body, 'td686-rail-ready', true);
    if (skel) skel.remove();
  }
  function catCount(cat) {
    try { return expectedProducts({ name: 'category', cat: cat, sub: 'الكل', route: categoryRoute(cat, 'الكل') }).length; }
    catch (_) { return 0; }
  }
  function refreshCounts(root) {
    if (!root) return;
    root.querySelectorAll('[data-v686-count-cat]').forEach(function (n) {
      var c = catCount(n.getAttribute('data-v686-count-cat'));
      setText(n, n.getAttribute('data-v686-count-fmt') === 'prod'
        ? (c ? c + ' منتج' : 'تصفّح القسم') : (c ? String(c) : '‹'));
    });
  }
  function fillCats() {
    var body = el('allCatsModalBody');
    if (!body) return;
    if (body.querySelector('.td686-cats-grid') && body.querySelector('[data-v686-count-cat]')) {
      refreshCounts(body); return;
    }
    var cards = CATS.map(function (cat) {
      var img = 'img/cat-all.webp';
      for (var i = 0; i < CIRCLE_IMG.length; i++) if (CIRCLE_IMG[i][0].test(cat)) { img = CIRCLE_IMG[i][1]; break; }
      var n = catCount(cat);
      return '<button type="button" class="td686-cat-card" data-v686-cat-go="' + escHtml(cat) + '">' +
        '<img src="' + img + '" alt="' + escHtml(cat) + '" loading="lazy" decoding="async">' +
        '<b>' + escHtml(CAT_TITLES[cat] || cat) + '</b>' +
        '<span data-v686-count-cat="' + escHtml(cat) + '" data-v686-count-fmt="prod">' +
        (n ? n + ' منتج' : 'تصفّح القسم') + '</span></button>';
    }).join('');
    body.innerHTML = '<div class="td686-cats-title">تسوّق حسب الفئة</div>' +
      '<div class="td686-cats-grid">' + cards + '</div>' +
      '<div class="td686-cats-sec">' +
      '<button type="button" data-v686-sec-go="newest">وصل حديثاً</button>' +
      '<button type="button" data-v686-sec-go="deals">التخفيضات</button>' +
      '<button type="button" data-v686-sec-go="local">محلي سريع</button>' +
      '<button type="button" data-v686-sec-go="global">عالمي</button>' +
      '<button type="button" data-v686-sec-go="favorites">المفضلة</button></div>';
    if (S() && S().products && S().products.length) body.setAttribute('data-v686-counts', '1');
  }
  /* جولة12 (#7): أيقونة لكل صف درج (كانت 0/13) */
  var DRAWER_ICONS = {
    'الرئيسية': '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
    'جميع الفئات': '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    'الأزياء النسائية': '<path d="M9 3h6l1 5 3 11a1 1 0 0 1-1 1.2H6A1 1 0 0 1 5 19l3-11z"/><path d="M9 3a3 3 0 0 0 6 0"/>',
    'الأزياء الرجالية': '<path d="M8 4 3 8l3 3 2-1v10h8V10l2 1 3-3-5-4a4 4 0 0 1-8 0z"/>',
    'ملابس الأطفال': '<circle cx="12" cy="8" r="4"/><path d="M5 21c1-4 4-6 7-6s6 2 7 6"/>',
    'الإكسسوارات': '<path d="M6 3h12l3 6-9 12L3 9z"/><path d="M3 9h18M12 21 8 9l2.5-6M12 21l4-12-2.5-6"/>',
    'ساعات وإلكترونيات': '<circle cx="12" cy="12" r="6"/><path d="M12 9v3l2 2M9 3.5 9.5 6M15 3.5 14.5 6M9 20.5l.5-2.5M15 20.5l-.5-2.5"/>',
    'وصل حديثاً': '<path d="M12 3l1.9 4.6L18.5 9l-4.6 1.4L12 15l-1.9-4.6L5.5 9l4.6-1.4z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    'التخفيضات': '<path d="M20.59 13.41 11 3H4v7l9.59 9.59a2 2 0 0 0 2.82 0l4.18-4.18a2 2 0 0 0 0-2.83z"/><circle cx="7.5" cy="7.5" r="1"/>',
    'محلي سريع': '<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5z"/>',
    'عالمي · شحن دولي': '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/>',
    'المفضلة': '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    'السلة': '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>'
  };
  function drawerIcon(label) {
    var paths = DRAWER_ICONS[label] || DRAWER_ICONS[String(label||'').replace('حديث\u064b\u0627','حديث\u0627\u064b')] || '<circle cx="12" cy="12" r="8"/>';
    return '<span class="td686-drawer-ico" aria-hidden="true"><svg width="16" height="16" ' +
      'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round">' + paths + '</svg></span>';
  }
  function drawerInfoHtml() {
    var apk = el('apkDownloadFooterBtn');
    var apkHref = (apk && apk.getAttribute('href')) ||
      'https://trendab-push.trendab-store.workers.dev/TrendAB.apk';
    var ver = '';
    try {
      if (window.TrendABAndroid && typeof window.TrendABAndroid.getAppVersion === 'function') {
        ver = String(window.TrendABAndroid.getAppVersion() || '');
      }
    } catch (_) {}
    return '<div class="td686-drawer-info">' +
      '<div class="td686-drawer-info-title">التطبيق والروابط</div>' +
      '<button type="button" class="td686-drawer-link" data-td-click="openTelegramStore">' +
      drawerIcon('عالمي · شحن دولي') + '<span>قناة التيلجرام</span><small>‹</small></button>' +
      '<a class="td686-drawer-link" href="https://trendab.web.app/?open_web=1" target="_blank" rel="noopener noreferrer">' +
      drawerIcon('الرئيسية') + '<span>الموقع الرسمي</span><small dir="ltr">trendab.web.app</small></a>' +
      '<a class="td686-drawer-link td686-drawer-apk" href="' + escHtml(apkHref) + '">' +
      drawerIcon('محلي سريع') + '<span>تحميل تطبيق الأندرويد</span><small>‹</small></a>' +
      '<div class="td686-drawer-ver">TrendAB · سوريا — حلب' +
      (ver ? ' · الإصدار ' + escHtml(ver) : '') + '</div></div>';
  }
  function cleanDrawerPanel() {
    /* جولة12 (#7): التذييل الأصلي يعود (تسوق عالمي/اسأل/حول/مظهر/تواصل)
       فلا فراغ ميت ولا معلومات مفقودة؛ يُخفى فقط زر مظهر مكرر خارجي */
    var panel = el('noonMenuPanel'), body = el('noonMenuBody');
    if (!panel) return;
    Array.prototype.forEach.call(panel.children, function (child, i) {
      if (i === 0 || child === body || child.id === 'tdDrawerFooter') {
        setClass(child, 'td686-drawer-junk', false);
        if (child.id === 'tdDrawerFooter') child.style.removeProperty('display');
        return;
      }
      setClass(child, 'td686-drawer-junk', true);
      setStyle(child, 'display', 'none', 'important');
    });
    var themeBtn = el('drawerThemeBtn');
    if (themeBtn) { setClass(themeBtn, 'td686-drawer-junk', true); setStyle(themeBtn, 'display', 'none', 'important'); }
  }
  function cleanDrawerDuplicates(body) {
    /* بلاطة المفضلة الأصلية بجانب طلباتي تبقى كما الأصل (لا فراغ
       مقابل طلباتي)؛ لا صف مفضلة بتنقّلنا. روابط معلومات مكررة
       خارج أقسامنا تُحذف. */
    var panel = el('noonMenuPanel') || body;
    if (!panel) return;
    Array.prototype.slice.call(panel.querySelectorAll('a,button')).forEach(function (n) {
      if (n.closest('.td-drawer-card')) return;
      if (n.closest('.td686-drawer-nav')) {
        if (txt(n) === 'المفضلة') n.remove(); /* بلاطة أصلية تكفي */
        return;
      }
      var fav = n.getAttribute('data-td-click') === 'closeMenuClickWishlist' ||
        txt(n) === 'المفضلة';
      if (fav || (!n.closest('.td686-drawer-info,.td686-drawer-extra') &&
          /قناة التيلجرام|تحميل تطبيق الأندرويد|الموقع الرسمي/.test(txt(n)))) {
        var wrap = n.closest('.tdd-rowwrap') || n;
        if (wrap.parentNode) wrap.remove();
      }
    });
  }
  function restructureDrawerFooter(body) {
    /* الدرج كله يتمرر: تسوق عالمي/اسأل تريند داخل جسم التمرير،
       والشريط السفلي الثابت الصغير: حول + تبديل اللون + التواصل فقط */
    var footer = el('tdDrawerFooter');
    if (!footer || !body) return;
    var extra = body.querySelector(':scope > .td686-drawer-extra');
    if (!extra) {
      extra = doc.createElement('div');
      extra.className = 'td686-drawer-extra';
      body.appendChild(extra);
    }
    Array.prototype.slice.call(footer.querySelectorAll('.tdd-rowwrap')).forEach(function (wrap) {
      var keep = wrap.querySelector('#tdDrawerAboutBtn, #tdDrawerThemeRow');
      if (!keep && wrap.parentNode !== extra) extra.appendChild(wrap);
    });
    setClass(footer, 'td686-drawer-bar', true);
  }
  function fillDrawer() {
    var body = el('noonMenuBody');
    if (!body) return;
    cleanDrawerPanel();
    if (body.querySelector(':scope > .td686-drawer-nav') &&
        body.querySelector('.td686-drawer-ico') &&
        body.querySelector('.td686-drawer-info') &&
        !body.querySelector('.td686-drawer-nav [data-v686-count-cat]')) {
      cleanDrawerDuplicates(body);
      restructureDrawerFooter(body);
      return;
    }
    var rows = [
      ['#/', 'الرئيسية'], ['cats', 'جميع الفئات'],
      [categoryRoute('نسائي', 'الكل'), 'الأزياء النسائية'],
      [categoryRoute('رجالي', 'الكل'), 'الأزياء الرجالية'],
      [categoryRoute('أطفال', 'الكل'), 'ملابس الأطفال'],
      [categoryRoute('إكسسوارات', 'الكل'), 'الإكسسوارات'],
      [categoryRoute('ساعات وإلكترونيات', 'الكل'), 'ساعات وإلكترونيات'],
      ['#/section/newest', 'وصل حديثاً'], ['#/section/deals', 'التخفيضات'],
      ['#/section/local', 'محلي سريع'], ['#/section/global', 'عالمي · شحن دولي'],
      ['#/cart', 'السلة']
    ];
    /* بلا أرقام عدد منتجات بجانب الفئات (طلب مالك) — سهم فقط */
    var navHtml = '<nav class="td686-drawer-nav" aria-label="أقسام المتجر">' + rows.map(function (r) {
      return '<button type="button" data-v686-nav="' + escHtml(r[0]) + '">' + drawerIcon(r[1]) +
        '<span class="td686-drawer-lbl">' + escHtml(r[1]) +
        '</span><small aria-hidden="true">‹</small></button>';
    }).join('') + '</nav>' + drawerInfoHtml();
    var oldNav = body.querySelector(':scope > .td686-drawer-nav');
    var oldInfo = body.querySelector(':scope > .td686-drawer-info');
    if (oldNav || oldInfo) {
      var holder = doc.createElement('div');
      holder.innerHTML = navHtml;
      if (oldNav) oldNav.replaceWith(holder.querySelector('.td686-drawer-nav'));
      else body.appendChild(holder.querySelector('.td686-drawer-nav'));
      var info = holder.querySelector('.td686-drawer-info');
      if (oldInfo && info) oldInfo.replaceWith(info);
      else if (info) body.appendChild(info);
    } else if (!body.querySelector('.td686-drawer-nav')) {
      /* أول بناء: استبدال محتوى قديم مكرر/متداخل بتنقّلنا وحده */
      body.innerHTML = navHtml;
    }
    cleanDrawerDuplicates(body);
    restructureDrawerFooter(body);
  }
  function unlockScroll() {
    try {
      doc.documentElement.style.overflow = '';
      doc.body.style.overflow = '';
      doc.body.classList.remove('td-cats-lock', 'td-overlay-open');
      doc.documentElement.classList.remove('td-cats-lock');
    } catch (_) {}
  }
  function openCats() {
    saveOverlayScroll('cats');
    fillCats();
    var m = el('allCatsModal');
    if (m) {
      m.classList.remove('hidden');
      setStyle(m, 'display', 'flex', 'important');
      setStyle(m, 'visibility', 'visible', 'important');
    }
    setClass(doc.body, 'td686-cats-open', true);
    overlayWasOpen.cats = true;
  }
  function closeCats(restore) {
    var m = el('allCatsModal'), pg = el('tdAllCatsPage');
    if (m) setStyle(m, 'display', 'none', 'important');
    if (pg) setStyle(pg, 'display', 'none', 'important');
    setClass(doc.body, 'td686-cats-open', false);
    overlayWasOpen.cats = false;
    unlockScroll();
    if (restore !== false) restoreOverlayScroll('cats');
    else delete overlayScroll.cats;
  }
  function openDrawer() {
    saveOverlayScroll('drawer');
    fillDrawer();
    var d = el('noonMenuDrawer'), panel = el('noonMenuPanel');
    if (d) {
      d.classList.remove('hidden');
      setStyle(d, 'display', 'block', 'important');
      setStyle(d, 'visibility', 'visible', 'important');
    }
    if (panel) setStyle(panel, 'transform', 'translateX(0)', 'important');
    setClass(doc.body, 'td686-drawer-open', true);
    overlayWasOpen.drawer = true;
    var dBody = el('noonMenuBody');
    if (dBody) dBody.scrollTop = 0;
    var saved = overlayScroll.drawer;
    if (saved && saved.y > 0 && (window.scrollY || 0) !== saved.y) {
      try { window.scrollTo({ top: saved.y, behavior: 'auto' }); } catch (_) {}
    }
  }
  function closeDrawer(restore) {
    var d = el('noonMenuDrawer'), panel = el('noonMenuPanel');
    if (panel) setStyle(panel, 'transform', 'translateX(100%)', 'important');
    if (d) setStyle(d, 'display', 'none', 'important');
    setClass(doc.body, 'td686-drawer-open', false);
    overlayWasOpen.drawer = false;
    unlockScroll();
    if (restore !== false) restoreOverlayScroll('drawer');
    else delete overlayScroll.drawer;
  }
  var HOME_ONLY = ['noonDealsSection', 'heroSlidesBar', 'singleHeroBannerBox',
    'tdCatRail', 'circularStoryRow', 'temuTrustBar', 'tdCuratedRails', 'td610Home',
    'flashDealsSection', 'featuredCarouselSection', 'categoriesGridSection',
    'tdRecentlyViewedSec', 'tdBrowserAppBanner', 'tdExtOrderHub', 'tdRailBootSkel'];
  function syncHomeSections(r) {
    r = r || parseRoute(underlyingRoute);
    var isHome = r.name === 'home';
    HOME_ONLY.forEach(function (id) {
      var n = el(id); if (!n) return;
      if (!isHome) {
        /* جولة8 (#6): inline !important — كان display:block inline من
           الرئيسية يغلب CSS الإخفاء فيتسرب قسم التخفيضات لصفحاته. */
        setStyle(n, 'display', 'none', 'important');
        n.setAttribute('data-v686-homeonly', '1');
      } else if (n.getAttribute('data-v686-homeonly')) {
        n.removeAttribute('data-v686-homeonly');
        if (id !== 'noonDealsSection') n.style.removeProperty('display');
      }
    });
  }
  var dealsRenderSig = '';
  function syncDeals() {
    var row = el('noonDealsRow'), pill = el('tdDealsCountPill'), sec = el('noonDealsSection');
    var isHome = parseRoute(underlyingRoute).name === 'home';
    syncHomeSections();
    if (!row) return;
    var countCards = function () {
      var c = 0;
      Array.prototype.forEach.call(row.querySelectorAll(':scope > *'), function (x) {
        if (x.querySelector('img') || /(^|\s)td-deal-(card|hero)(\s|$)/.test(x.className || '')) c++;
      });
      return c;
    };
    var n = countCards();
    /* تخفيضات ظاهرة بالرئيسية إن وجد خصم فعلي: إن فرغ الصف والبيانات
       فيها خصم، أعد الرسم مرة لكل توقيع بيانات بدل بقاء القسم مخفيًا */
    var discounted = ((S() && S().products) || []).filter(function (pr) {
      return pr && pr.inStock !== false && Number(pr.discount || 0) > 0;
    });
    if (isHome && n === 0 && discounted.length &&
        typeof window.renderNoonDealsStrip === 'function') {
      var sig = discounted.length + ':' + discounted.map(function (pr) {
        return pr.id + 'x' + pr.discount;
      }).join(',');
      if (sig !== dealsRenderSig) {
        dealsRenderSig = sig;
        try { window.renderNoonDealsStrip(); } catch (_) {}
        n = countCards();
      }
    }
    if (pill) {
      /* جولة8 (#8): العدّاد (n) دائمًا — لا «عرض مميز» ولو لحظيًا */
      setText(pill, n ? '(' + n + ')' : '');
      setClass(pill, 'td686-pill-ready', true);
    }
    if (sec) {
      if (isHome && n > 0) {
        sec.classList.remove('hidden');
        setStyle(sec, 'display', 'block', 'important');
      } else {
        setStyle(sec, 'display', 'none', 'important');
      }
    }
  }
  /* حارس فوري لنص عدّاد التخفيضات ضد إعادة كتابة الطبقة القديمة */
  var pillGuard = null;
  function guardDealsPill() {
    var pill = el('tdDealsCountPill');
    if (!pill || pillGuard || !('MutationObserver' in window)) return;
    pillGuard = new MutationObserver(function () {
      var t = txt(pill);
      if (t && !/^\(\d+\)$/.test(t)) syncDeals();
    });
    pillGuard.observe(pill, { childList: true, characterData: true, subtree: true });
  }
  var homeCap = 24;
  var homeExpandedAt = 0; /* جولة9: توسعة المستخدم بعد الوصول لا تُصفَّر */
  function orderedHomeCards(grid) {
    var cols = grid.querySelectorAll(':scope > .td-wf-col');
    if (cols.length < 2) return gridCardEls('prod');
    var per = Array.prototype.map.call(cols, function (col) {
      return Array.prototype.slice.call(col.querySelectorAll(':scope > article, :scope > .pc'))
        .filter(function (c) {
          return !c.classList.contains('td-skel-card') && !c.classList.contains('trendab-skel-card');
        });
    });
    var out = [], max = Math.max.apply(null, per.map(function (a) { return a.length; }).concat([0]));
    for (var i = 0; i < max; i++) per.forEach(function (a) { if (a[i]) out.push(a[i]); });
    return out;
  }
  function syncHomeCap() {
    var r = parseRoute(underlyingRoute);
    if (doc.body) doc.body.setAttribute('data-v686-home-cap', String(homeCap));
    var grid = el('productGrid');
    if (!grid) return;
    var cards = orderedHomeCards(grid);
    if (r.name !== 'home') {
      cards.forEach(function (c) {
        setClass(c, 'td686-home-extra', false);
        if (c.style.display === 'none') c.style.removeProperty('display');
      });
      var old = el('td686HomeMore'); if (old) old.remove();
      return;
    }
    /* جولة8 (#1): إخفاء inline !important فوق الكلاس — قاعدة البطاقة
       display:flex خصوصيتها أعلى من كلاس الإخفاء فكانت 87 كلها مرئية. */
    cards.forEach(function (c, i) {
      var extra = i >= homeCap;
      setClass(c, 'td686-home-extra', extra);
      if (extra) setStyle(c, 'display', 'none', 'important');
      else if (c.style.display === 'none') c.style.removeProperty('display');
    });
    /* جولة11: القص مطبّق على بطاقات حقيقية — يجوز كشف الإقلاع */
    if (cards.length) doc.documentElement.classList.add('td686-booted');
    var more = el('td686HomeMore');
    if (cards.length > homeCap) {
      if (!more) {
        more = doc.createElement('div');
        more.id = 'td686HomeMore';
      }
      /* جولة11 (#4): بلا كلمة «منتجات» — طبقة قديمة تجرّد الأعداد من
         أي نص فيه «منتج» فكان العدد يظهر/يختفي بتناوب سباق التسمية */
      var label = 'عرض المزيد (' + (cards.length - homeCap) + ')';
      if (!more.querySelector('button')) {
        more.innerHTML = '<button type="button"></button>';
      }
      setText(more.querySelector('button'), label);
      var host = grid.parentNode;
      if (host && (more.parentNode !== host || more.previousElementSibling !== grid)) {
        host.insertBefore(more, grid.nextSibling);
      }
      setStyle(more, 'display', 'flex', 'important');
    } else if (more) more.remove();
    fixMoreButtons();
  }
  /* جولة12 (#2): أي رسم قديم للرئيسية (renderShop/goHomeView/فلتر)
     يُقصّ في نفس المهمة قبل الرسم التالي، فلا وميض 87 عند العودة
     مهما تأخر المراقب/الدوري. إعادة لفّ إن استبدلت طبقة الدالة. */
  function wrapHomeRenders() {
    ['renderShop', 'goHomeView', '__setStoreFilter', '_applyQuickChip'].forEach(function (name) {
      var orig = window[name];
      if (typeof orig !== 'function' || orig.__td686CapWrap) return;
      var w = function () {
        var r = orig.apply(this, arguments);
        try {
          var route = parseRoute(underlyingRoute);
          if (route.name === 'home') syncHomeCap();
          else if (isListRoute(route)) {
            /* v687: رسم قديم (وصول بيانات/فلتر) لا يترك محتوى
               رئيسية أو مجموعة خاطئة فوق صفحة قائمة ولو إطارًا */
            syncHomeSections(route);
            if (productsReady() && listMismatch(route)) primeListPage(route);
            syncSubChips(route);
          }
        } catch (_) {}
        return r;
      };
      w.__td686CapWrap = 1;
      try { window[name] = w; } catch (_) {}
    });
  }
  /* عرض المزيد تدريجي: +24 كل نقرة، بلا قفز تمرير */
  doc.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.closest || !t.closest('#td686HomeMore button')) return;
    ev.preventDefault(); ev.stopPropagation();
    homeCap += 24;
    homeExpandedAt = Date.now();
    syncHomeCap();
    scanImages();
  }, true);
  function dedupeChips() {
    ['categoryChips', 'subCategoryChips', 'customButtonsStrip', 'tdCatHeroSubs'].forEach(function (id) {
      var box = el(id); if (!box) return;
      var seen = {};
      Array.prototype.slice.call(box.querySelectorAll('button, a')).forEach(function (b) {
        var k = txt(b);
        if (!k) return;
        if (seen[k]) b.remove(); else seen[k] = 1;
      });
    });
  }
  /* جولة11 (#3) + جولة12 (#4): hero بكل العروض — المرسّم القديم يضبط
     الشريحة 84% مكتب/80% موبايل ويوسّطها فتظهر أشرطة بيج peek
     (موبايل فجوات 37/36 عند390 و47/20 عند360). الملكية لنا:
     شريحة=100% الحاوية، فجوة صفر، صورة cover بقص أنيق، وتحويل
     المسار ‎-idx×100%‎ يُصحَّح بمراقب microtask قبل الرسم التالي. */
  var heroGuard = null, heroDragUntil = 0, heroDragging = false;
  /* جولة14 (#1): peek حقيقي — المرسّم الأصلي يوسّط شريحة 80%/84%
     بفجوة10 مع نسخ طرفية، فيظهر الجاران. لا نفرض 100% ولا نلمس
     النقاط تحت السلايدر. دورنا: أولوية/تأجيل الصور البعيدة فقط،
     ومسح أي inline قديم من جولة الشريحة الكاملة. */
  function heroDeskFix() {
    var bar = el('heroSlidesBar'), track = el('heroSlidesTrack');
    if (!bar || !track || !track.children.length) return;
    var slides = Array.prototype.slice.call(track.children);
    var active = -1;
    slides.forEach(function (sl, i) {
      if (sl.classList && sl.classList.contains('is-active')) active = i;
      /* inline الشريحة الكاملة من جولة سابقة (100%/transform none) يُمسح
         حتى تعود هندسة peek الأصلية؛ inline المرسّم بالبكسل يبقى. */
      if (/100%/.test(sl.style.flex || '') || /100%/.test(sl.style.width || '')) {
        sl.style.removeProperty('flex'); sl.style.removeProperty('width');
        sl.style.removeProperty('max-width'); sl.style.removeProperty('height');
      }
      if (sl.style.transform === 'none') sl.style.removeProperty('transform');
      if (sl.style.opacity === '1' && !sl.classList.contains('is-active')) {
        sl.style.removeProperty('opacity');
      }
    });
    if (active < 0) return; /* هيكل إقلاع: لا شريحة نشطة بعد */
    /* مكتب: نسخة إضافية بعد نسخة الالتفاف حتى لا يختفي الجار الأيمن
       عند موضع الالتفاف ثم يقفز peek عند العودة للأولى الحقيقية.
       ملحقة بالنهاية فلا تغيّر فهارس المرسّم/النقاط؛ موبايل لا يُمس. */
    var extra = track.querySelector('[data-v686-hero-extra="1"]');
    if (window.innerWidth >= 900 && slides.length >= 3 &&
        !bar.classList.contains('single-slide')) {
      if (!extra) {
        extra = slides[2].cloneNode(true);
        extra.setAttribute('data-v686-hero-extra', '1');
        extra.setAttribute('aria-hidden', 'true');
        extra.classList.remove('is-active');
        track.appendChild(extra);
        slides = Array.prototype.slice.call(track.children);
      }
      if (slides[active] === extra) {
        extra.classList.remove('is-active');
        slides[1].classList.add('is-active');
        active = 1;
        track.style.transition = 'none';
      }
    } else if (extra) {
      extra.remove();
      slides = Array.prototype.slice.call(track.children);
      active = slides.findIndex(function (sl) {
        return sl.classList && sl.classList.contains('is-active');
      });
      if (active < 0) active = 1;
    }
    /* تحويل نسبة مئوية من جولة الشريحة الكاملة لا يصلح لـpeek */
    if (/translate3d\(-?[\d.]+%/.test(track.style.transform || '') && slides.length > 1) {
      var W = bar.clientWidth || window.innerWidth;
      var ratio = W >= 640 ? 0.84 : 0.8;
      var a = Math.round(W * ratio);
      track.style.transform = 'translate3d(' + ((W - a) / 2 - active * (a + 10)) + 'px, 0, 0)';
    }
    /* مكتب فقط: النشطة وسط الحاوية فعليًا وجاران بالطرفين. تحويل
       مرسّم محسوب بعرض سابق (تغيير مقاس/إقلاع) كان يزيحها +413
       ويقصّ اليمين عند1440. موبايل peek الناجح لا يُلمس، ولا
       تصحيح أثناء سحب المستخدم. */
    if (window.innerWidth >= 900 && slides.length > 1 &&
        !bar.classList.contains('single-slide') && !heroDragging &&
        Date.now() >= heroDragUntil) {
      var bw = bar.clientWidth;
      /* عرض كسري دقيق (907.2) لا offsetWidth المقرّب (907) حتى لا
         يتراكم انزياح 0.2px مع كل شريحة */
      var sw = parseFloat(getComputedStyle(slides[active]).width) ||
        slides[active].offsetWidth;
      if (bw > 0 && sw > 0 && sw < bw) {
        var gap = parseFloat(getComputedStyle(track).columnGap) || 10;
        var want = (bw - sw) / 2 - active * (sw + gap);
        var m = /translate3d\((-?[\d.]+)px/.exec(track.style.transform || '');
        var cur = m ? parseFloat(m[1]) : null;
        if (cur === null || Math.abs(cur - want) > 0.1) {
          if (cur !== null && Math.abs(cur - want) > 40) track.style.transition = 'none';
          track.style.transform = 'translate3d(' + want + 'px, 0, 0)';
        }
      }
    }
    slides.forEach(function (sl, i) {
      var img = sl.querySelector('img');
      if (!img) return;
      var dist = Math.abs(i - active);
      if (!img.getAttribute('decoding')) img.setAttribute('decoding', 'async');
      if (dist <= 1 && img.style.display === 'none') img.style.removeProperty('display');
      if (dist === 0) {
        var deferred = img.getAttribute('data-v686-hero-src');
        if (deferred && img.getAttribute('src') !== deferred) img.src = deferred;
        if (img.loading !== 'eager') img.loading = 'eager';
        try { img.fetchPriority = 'high'; } catch (_) {}
      } else if (dist === 1) {
        var d1 = img.getAttribute('data-v686-hero-src');
        if (d1 && img.getAttribute('src') !== d1) img.src = d1;
        if (img.loading !== 'lazy') img.loading = 'lazy';
        try { img.fetchPriority = 'low'; } catch (_) {}
      } else {
        /* v706: لا حذف لمصدر شريحة بعيدة أبدًا — الحذف كان يحوّلها
           لبديل فارغ عند كاسح الصور المكسورة (بانر الأطفال الرابع).
           lazy يكفي لتأجيل الطلب وبقاء الصورة جاهزة عند الوصول. */
        var d2 = img.getAttribute('data-v686-hero-src');
        var cur = img.getAttribute('src') || '';
        if (d2 && (!cur || /td-ph/.test(cur))) img.src = d2;
        if (img.style.display === 'none') img.style.removeProperty('display');
        if (img.loading !== 'lazy') img.loading = 'lazy';
        try { img.fetchPriority = 'low'; } catch (_) {}
      }
    });
  }
  function guardHero() {
    var track = el('heroSlidesTrack');
    if (!track || heroGuard || !('MutationObserver' in window)) return;
    heroGuard = new MutationObserver(function () { heroDeskFix(); });
    heroGuard.observe(track, { attributes: true, attributeFilter: ['style', 'class'],
      childList: true, subtree: true });
    var bar = el('heroSlidesBar');
    if (bar && !bar.__v686HeroDrag) {
      bar.__v686HeroDrag = 1;
      bar.addEventListener('pointerdown', function () {
        heroDragging = true; heroDragUntil = Date.now() + 4000;
      }, true);
      ['pointerup', 'pointercancel'].forEach(function (ev) {
        bar.addEventListener(ev, function () {
          heroDragging = false;
          heroDragUntil = Date.now() + 460;
          setTimeout(heroDeskFix, 480);
        }, true);
      });
    }
  }
  function fixHeroTrust() {
    guardHero();
    heroDeskFix();
    doc.querySelectorAll('#heroSlidesBar img, #singleHeroBannerBox img').forEach(function (img) {
      /* جولة12 (#4): cover بكل العروض — البانر يملأ حاويته بلا أشرطة */
      setStyle(img, 'object-fit', 'cover', 'important');
      setStyle(img, 'object-position', 'center center', 'important');
      setStyle(img, 'background', 'transparent', 'important');
    });
    var trust = el('temuTrustBar');
    if (trust) {
      setStyle(trust, 'height', 'auto', 'important');
      setStyle(trust, 'min-height', '40px', 'important');
      setStyle(trust, 'max-height', 'none', 'important');
      setStyle(trust, 'overflow', 'visible', 'important');
    }
    var sort = el('tdOrigSortFilterBar');
    if (sort) setStyle(sort, 'display', 'none', 'important');
  }
  function fixOriginBadges() {
    var pr = modalProduct();
    var badge = el('modalOriginBadge');
    if (pr && badge && shown(el('productModal'))) {
      setText(badge, isGlobalProd(pr) ? 'عالمي' : 'محلي');
      /* final4 مالك: محلي/عالمي على اليسار مقابل السعر، لا تحت الاسم */
      var priceWrap = el('modalPriceWrap');
      if (priceWrap && badge.parentNode !== priceWrap) priceWrap.appendChild(badge);
      badge.classList.add('td686-origin-left');
      badge.classList.toggle('td686-origin-global', isGlobalProd(pr));
      badge.classList.toggle('td686-origin-local', !isGlobalProd(pr));
      /* منتج: شارة هوية واحدة — تكرارات شريط الثقة/الأصل تُخفى */
      doc.querySelectorAll('#productModal .td-lux-origin, #productModal [class*="origin"]').forEach(function (n) {
        if (n !== badge) setStyle(n, 'display', 'none', 'important');
      });
      doc.querySelectorAll('#modalTrustStrip > span').forEach(function (n) {
        if (/عالمي|محلي جاهز/.test(txt(n)) && n !== badge) {
          setStyle(n, 'display', 'none', 'important');
        }
      });
    }
    var byId = {};
    ((S() && S().products) || []).forEach(function (p) { if (p) byId[String(p.id)] = p; });
    var ORIGIN_RE = /^(محلي|عالمي|محلي جاهز للشحن|عالمي مستورد|عالمي · شحن دولي بالطلب|محلي سريع)$/;
    /* final4 مالك: محلي/عالمي شريحة صغيرة بسيطة على يسار سطر السعر،
       لا تحت الاسم ولا على الصورة، وبلا تداخل مع الاسم أو السعر. */
    doc.querySelectorAll('.pc, .td-fs-card, .td-deal-card, .td-deal-hero, ' +
      '.td610-cell, #tdCatPageGrid article, #tdCatsProdGrid article, ' +
      '.tut-sim-card, #noonDealsRow > *').forEach(function (card) {
      /* final6 مالك: لا سعر قديم/مشطوب خارج المنتج أبدًا بكل البطاقات
         (رئيسية/أقسام/بحث/تخفيضات/رفوف/مشابه)؛ يبقى داخل المنتج فقط،
         وشارة نسبة الخصم تبقى. */
      card.querySelectorAll('s, del, .line-through, .td-deal-price-old, .td686-fb-old, ' +
        '.td686-old-price, [class*="price-old"], [class*="old-price"]')
        .forEach(function (n) { n.remove(); });
      var host = card.querySelector('.pc-img-wrap, .pc-img, .td-deal-card-img, ' +
        '.td-deal-hero-img, .td-fs-ar-wrap');
      var name = card.querySelector('h3, h4, .td-deal-card-name, ' +
        '.td-deal-hero-name, .tut-sim-name');
      if (!name || !name.parentNode) return;
      var pidEl = card.querySelector('[data-vp-pid]');
      var pid = cardPid(card) || card.getAttribute('data-deal-pid') ||
        (pidEl ? pidEl.getAttribute('data-vp-pid') : '') || '';
      var prod = pid ? byId[String(pid)] : null;
      var want = prod ? (isGlobalProd(prod) ? 'عالمي' : 'محلي') : '';
      var line = null;
      Array.prototype.slice.call(card.querySelectorAll(
        '.td686-origin-badge, .td-lux-origin, .td686-origin-line, span, small'
      )).forEach(function (n) {
        var isOrigin = n.classList.contains('td686-origin-badge') ||
          n.classList.contains('td-lux-origin') ||
          n.classList.contains('td686-origin-line') ||
          (!n.children.length && ORIGIN_RE.test(txt(n)));
        if (!isOrigin) return;
        if (!want && ORIGIN_RE.test(txt(n))) want = /عالمي/.test(txt(n)) ? 'عالمي' : 'محلي';
        if (!line && n.classList.contains('td686-origin-line') &&
            !(host && host.contains(n))) {
          line = n; return;
        }
        n.remove();
      });
      if (!want) return;
      if (!line) {
        line = doc.createElement('span');
        line.className = 'td686-origin-line';
      }
      /* يسار سطر السعر: آخر عنصر بصف السعر (RTL) فيجلس بالطرف الأيسر */
      var priceRow = card.querySelector('.pc-price-row, .td-deal-price-row, ' +
        '.pc-price, .td-price-main, .td-deal-price, .tut-sim-price');
      if (priceRow && !(host && host.contains(priceRow))) {
        priceRow.classList.add('td686-price-origin-row');
        if (line.parentNode !== priceRow) priceRow.appendChild(line);
      } else if (line.parentNode !== name.parentNode) {
        name.parentNode.appendChild(line);
      }
      if (txt(line) !== want) line.textContent = want;
      line.classList.toggle('td686-origin-global', want === 'عالمي');
      line.classList.toggle('td686-origin-local', want === 'محلي');
    });
  }
  /* جولة13: تنظيف منتقي سريع/توست/سعر — رسالة واحدة، بلا مصغرة فارغة،
     بلا منتج مشابه مكسور، سعر حالي + شارة خصم فقط قبل السلة */
  function cleanRound13() {
    /* مصغرات فارغة/مكسورة بالمنتقي */
    doc.querySelectorAll('#modalThumbsRow > button').forEach(function (b) {
      var img = b.querySelector('img');
      var src = img ? (img.getAttribute('src') || '') : '';
      var broken = !img || !src || src.indexOf('data:') === 0 ||
        (img.complete && img.naturalWidth === 0 && img.getAttribute('data-v686-src') === src);
      setStyle(b, 'display', broken ? 'none' : '', 'important');
    });
    /* توست إضافة: رسالة واحدة — العرض المشابه يغلب التوستات الصغيرة */
    var upsell = el('trendabAddedUpsell');
    if (upsell) {
      ['toastBanner', 'tdMiniCartToast', 'tdAddToast'].forEach(function (id) {
        var n = el(id);
        if (n) { n.classList.remove('show'); setStyle(n, 'display', 'none', 'important'); }
      });
      var uimg = upsell.querySelector('.tut-img');
      if (uimg && !(uimg.getAttribute('src') || '')) setStyle(uimg, 'display', 'none', 'important');
      upsell.querySelectorAll('.tut-sim-card').forEach(function (c) {
        var img = c.querySelector('img');
        var src = img ? (img.getAttribute('src') || '') : '';
        if (!img || !src || (img.complete && img.naturalWidth === 0)) {
          setStyle(c, 'display', 'none', 'important');
        }
      });
    }
    /* final4 مالك: سعر الليرة القديمة يرجع تحت السعر الحالي داخل
       المنتج كما كان واضحًا (الحالي ×100)، بلا وفّرت ولا تكرار. */
    var primary = el('modalPricePrimary');
    if (primary && shown(el('productModal'))) {
      primary.querySelectorAll('.td-save-pill').forEach(function (n) { n.remove(); });
      var sec = el('modalPriceSecondary');
      if (sec && txt(sec)) sec.textContent = '';
      var oldSyp = el('modalPriceOldSyp');
      if (oldSyp) {
        /* من السعر المعروض نفسه حتى يطابق ما يراه الزبون تحت السعر */
        var nowEl = primary.querySelector('.td-disc-now');
        var numTxt = txt(nowEl || primary).replace(/[^0-9.]/g, '');
        var curSyp = Number(numTxt) || 0;
        if (!curSyp) {
          var prOld = modalProduct();
          try {
            if (prOld && typeof window.tdSypUnit === 'function') curSyp = Number(window.tdSypUnit(prOld)) || 0;
          } catch (_) {}
        }
        var wantOld = curSyp > 0
          ? '(يعادل ' + Math.round(curSyp * 100).toLocaleString('en-US') + ' ل.س قديمة)' : '';
        if (txt(oldSyp) !== wantOld) oldSyp.textContent = wantOld;
      }
    }
    heroDeskFix();
  }
  var lastModalPid = '';
  function ensureThumbs() {
    var modal = el('productModal');
    if (!modal || !shown(modal)) { lastModalPid = ''; return; }
    var pr = modalProduct();
    var pid = pr ? String(pr.id) : (parseRoute(currentRoute).id || '');
    var imgs = [];
    if (pr) {
      if (Array.isArray(pr.images)) imgs = pr.images.filter(Boolean);
      if (!imgs.length && pr.image) imgs = [pr.image];
      else if (pr.image && imgs.indexOf(pr.image) < 0) imgs.unshift(pr.image);
    }
    var track = el('modalGalleryTrack');
    if (!imgs.length && track) {
      Array.prototype.forEach.call(track.querySelectorAll('img'), function (im) {
        var u = im.getAttribute('data-v686-src') || im.getAttribute('src') || '';
        if (u && u.indexOf('data:') !== 0 && imgs.indexOf(u) < 0) imgs.push(u);
      });
    }
    var row = el('modalThumbsRow');
    if (track && imgs.length > 1 && track.children.length !== imgs.length) {
      track.innerHTML = imgs.map(function (u, i) {
        return '<img decoding="async"' + (i === 0 ? ' id="modalImg"' : '') +
          ' src="' + escHtml(u) + '" data-v686-src="' + escHtml(u) + '" alt="">';
      }).join('');
    }
    if (pid && pid !== lastModalPid) {
      lastModalPid = pid;
      if (track) {
        track.style.transform = 'translate3d(0,0,0)';
        track.setAttribute('data-v686-idx', '0');
      }
      var counter = el('modalImgCounter');
      if (counter && imgs.length) setText(counter, 'صورة 1/' + imgs.length);
    }
    if (!row) return;
    if (imgs.length > 1) {
      var cur = row.querySelectorAll('button img, img');
      var need = cur.length !== imgs.length;
      if (!need) {
        for (var i = 0; i < imgs.length; i++) {
          var src = cur[i].getAttribute('data-v686-src') || cur[i].getAttribute('src') || '';
          if (src !== imgs[i]) { need = true; break; }
        }
      }
      if (need) {
        row.innerHTML = imgs.map(function (u, i) {
          return '<button type="button" class="td-thumb-btn' + (i === 0 ? ' td686-thumb-on' : '') +
            '" data-td-arg="' + i + '" aria-label="صورة ' + (i + 1) + '">' +
            '<img src="' + escHtml(u) + '" data-v686-src="' + escHtml(u) +
            '" alt="" loading="lazy" decoding="async"></button>';
        }).join('');
      }
      row.classList.remove('hidden');
      setClass(row, 'td686-thumbs-on', true);
      setStyle(row, 'display', 'flex', 'important');
      setStyle(row, 'visibility', 'visible', 'important');
      setStyle(row, 'opacity', '1', 'important');
    } else {
      setClass(row, 'td686-thumbs-on', false);
      setStyle(row, 'display', 'none', 'important');
    }
  }
  function floatCollision() {
    /* جولة11: العائمات بأعلى الرئيسية كانت تغطي سعر تخفيضات موبايل —
       الفحص الآن ضد مستطيلات العائمات كلها وأسعار البطاقات المرئية
       فعليًا (تخفيضات/شبكة)، لا ضد أشرطة فقط. أي تقاطع = إخفاء فوري. */
    var floats = ['floatingWaBtn', 'floatingAiWrap', 'scrollTopBtn']
      .map(el).filter(function (f) {
        if (!f) return false;
        var cs = getComputedStyle(f), r = f.getBoundingClientRect();
        /* visibility:hidden من كلاس إخفائنا لا تعني غياب العائمة */
        return cs.display !== 'none' && r.width > 0 && r.height > 0;
      });
    if (!floats.length) { setClass(doc.body, 'td686-float-hide', false); return; }
    var frs = floats.map(function (f) { return f.getBoundingClientRect(); });
    function hits(r) {
      return r.width > 0 && r.height > 0 && frs.some(function (wr) {
        return wr.left - 8 < r.right && wr.right + 8 > r.left &&
               wr.top - 8 < r.bottom && wr.bottom + 8 > r.top;
      });
    }
    var hit = false;
    ['td662Bar', 'v686PageHead', 'tdProdStickyBar', 'tdModalStickyActions']
      .forEach(function (id) {
        var t = el(id);
        if (t && shown(t) && hits(t.getBoundingClientRect())) hit = true;
      });
    if (!hit) {
      /* جولة12 (#1): أي سعر مرئي بالرئيسية/القوائم، خصوصًا السعر
         القديم بالتخفيضات (.td-deal-price-old / s) الذي غطّته العائمات */
      var prices = doc.querySelectorAll(
        '#tab-shop [class*="price" i], #tab-shop s, #tab-shop .td686-fb-old, ' +
        '#noonDealsRow .td-deal-hero-foot, #tdCatPageGrid [class*="price" i], ' +
        '#tdCatPageGrid s, ' +
        '#tab-shop .pc button, #tdCatPageGrid article button, ' +
        '#checkoutCard button, #submitWhatsappOrderBtn');
      for (var i = 0; i < prices.length && i < 400 && !hit; i++) {
        var r = prices[i].getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) continue;
        if (hits(r)) hit = true;
      }
    }
    setClass(doc.body, 'td686-float-hide', hit);
  }
  /* مجموعة مرئية ≠ متوقعة بالضبط (نقص/زيادة/غريب/مكرر/فارغ كاذب) */
  function listMismatch(r) {
    if (!S() || !Array.isArray(S().products) || !S().products.length) return false;
    var exp = expectedProducts(r);
    var grid = chooseGrid(r);
    var cards = gridCardEls(grid.useCat ? 'cat' : 'prod');
    if (!exp.length) {
      /* جولة11: بطاقات متداخلة أعمق من أبناء الشبكة المباشرين كانت
         تفلت من العدّ فتبقى نتائج بلا صلة ظاهرة تحت «لا نتائج» */
      return cards.length > 0 || ['productGrid', 'tdCatPageGrid'].some(function (id) {
        var g = el(id);
        return !!(g && g.querySelector('.pc, article'));
      });
    }
    if (cards.length !== Math.min(exp.length, 96)) return true;
    var ids = {}, seen = {};
    exp.forEach(function (p) { ids[String(p.id)] = 1; });
    for (var i = 0; i < cards.length; i++) {
      var pid = String(cardPid(cards[i]));
      if (!ids[pid] || seen[pid]) return true;
      seen[pid] = 1;
    }
    return false;
  }
  function primeListPage(parsed) {
    if (['category', 'section', 'search', 'favorites'].indexOf(parsed.name) < 0) return;
    if (!productsReady()) { syncListSkeleton(parsed); return; }
    syncListSkeleton(parsed);
    try {
      var meta = el('v686PageMeta');
      var exp = expectedProducts(parsed);
      if (meta) setText(meta, exp.length ? '(' + Math.min(exp.length, 96) + ')' : '');
      if (!exp.length) {
        /* جولة10: لا متوقع ومنتجات جاهزة = شبكة فارغة صادقة فورًا،
           لا بطاقات قديمة/ضبابية تبقى تحت عنوان البحث/المفضلة */
        if (S() && Array.isArray(S().products) && S().products.length) {
          ['productGrid', 'tdCatPageGrid'].forEach(function (id) {
            var g = el(id);
            if (g && g.querySelector('.pc, article')) g.innerHTML = '';
          });
          if (fallbackRoute === parsed.route) fallbackRoute = '';
        }
        return;
      }
      var snap = snapCache[parsed.route];
      var match = !listMismatch(parsed);
      if (!match) {
        if (snap && snap.html && snap.n === Math.min(exp.length, 96)) {
          var target = el(snap.which === 'cat' ? 'tdCatPageGrid' : 'productGrid');
          if (target) {
            target.innerHTML = snap.html;
            fallbackRoute = snap.which === 'cat' ? '' : parsed.route;
            setClass(doc.body, 'td686-catgrid', snap.which === 'cat');
            setClass(doc.body, 'td686-prodgrid', snap.which !== 'cat');
            setClass(doc.body, 'td686-empty', false);
            return;
          }
        }
        renderFallbackCards(parsed, sortedExpected(parsed, exp));
      }
    } catch (_) {}
  }
  /* جولة11 (#4): ملكية واحدة لزر المزيد وعدد ثابت — مالك واحد مرئي
     بكل سياق (رئيسية: زرنا، قائمة: tdCatPageMoreBtn)، والبقية مخفية
     inline، وحارس MutationObserver يعيد التسمية بعدّها فورًا (microtask
     قبل الرسم) إن كتبتها طبقة قديمة بلا عدد. التوسيع نفسه كما كان. */
  var moreGuard = null, moreGuardBusy = false;
  function moreRemain() {
    var r = parseRoute(underlyingRoute);
    if (r.name === 'home') {
      var cards = orderedHomeCards(el('productGrid') || doc.body);
      return Math.max(0, cards.length - homeCap);
    }
    if (['category', 'section', 'search', 'favorites'].indexOf(r.name) > -1) {
      return Math.max(0, Math.min(expectedProducts(r).length, 96) - visibleCardCount(r));
    }
    return 0;
  }
  function guardMoreButtons() {
    if (!('MutationObserver' in window)) return;
    if (!moreGuard) {
      moreGuard = new MutationObserver(function () {
        if (moreGuardBusy) return;
        moreGuardBusy = true;
        try { fixMoreButtons(); } catch (_) {}
        moreGuardBusy = false;
      });
    }
    doc.querySelectorAll('#td686HomeMore button, #tdCatPageMoreBtn').forEach(function (b) {
      if (b.__v686MoreGuarded) return;
      b.__v686MoreGuarded = 1;
      moreGuard.observe(b, { childList: true, characterData: true, subtree: true });
    });
  }
  function fixMoreButtons() {
    /* جولة10: زر v634 القديم نصه «عرض المزيد» بلا عدد ويعيد كتابته
       دوريًا ومكرر مع زرنا — يُزال، وزرنا وحده بعدد دائمًا */
    doc.querySelectorAll('.td634-more-wrap').forEach(function (w) { w.remove(); });
    var r = parseRoute(underlyingRoute);
    var remain = moreRemain();
    var ownerId = r.name === 'home' ? '' : 'tdCatPageMoreBtn';
    doc.querySelectorAll('#tdCatPageMoreBtn, #shopLoadMoreBtn, .td-load-more-btn')
      .forEach(function (b) {
        if (!b || b.id === 'tdCatsMoreBtn') return;
        if (b.id !== ownerId || !remain) {
          setStyle(b, 'display', 'none', 'important');
          return;
        }
        b.style.removeProperty('display');
        setText(b, 'عرض المزيد (' + remain + ')');
      });
    var homeBtn = doc.querySelector('#td686HomeMore button');
    if (homeBtn && r.name === 'home' && remain) {
      setText(homeBtn, 'عرض المزيد (' + remain + ')');
    }
    guardMoreButtons();
  }
  var r7Busy = false;
  function syncRound7() {
    if (r7Busy) return;
    r7Busy = true;
    try {
      killBoot();
      guardDealsPill();
      ensureCircles();
      fillCats();
      fillDrawer();
      syncDeals();
      markSingleGrids();
      syncHomeCap();
      wrapHomeRenders();
      fixMoreButtons();
      dedupeChips();
      fixHeroTrust();
      fixOriginBadges();
      cleanRound13();
      fixDeliveryLabels();
      ensureThumbs();
      ensureVariantState();
      syncRound14();
      wrapQuickAddFn();
      wrapToggleWishlist();
      syncFavBadges();
      floatCollision();
      setClass(doc.body, 'td686-at-top', (window.scrollY || 0) < 240);
    } catch (_) {} finally { r7Busy = false; }
  }
  /* نقرات جولة7: فئات/درج/تخفيضات/بحث/دوائر — حتمية قبل الطبقات القديمة */
  doc.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var circle = t.closest('[data-v686-circle]');
    if (circle) {
      ev.preventDefault(); ev.stopPropagation();
      var label = circle.getAttribute('data-v686-circle');
      var found = null;
      CIRCLES.forEach(function (c) { if (c[0] === label) found = c; });
      if (found && found[2] === 'cats') openCats();
      else if (found && found[2]) navigate(found[2]);
      else navigate(categoryRoute(label, 'الكل'));
      return;
    }
    var catGo = t.closest('[data-v686-cat-go]');
    if (catGo) {
      ev.preventDefault(); ev.stopPropagation();
      closeCats(false);
      navigate(categoryRoute(catGo.getAttribute('data-v686-cat-go'), 'الكل'));
      return;
    }
    var secGo = t.closest('[data-v686-sec-go]');
    if (secGo) {
      ev.preventDefault(); ev.stopPropagation();
      closeCats(false);
      var k = secGo.getAttribute('data-v686-sec-go');
      navigate(k === 'favorites' ? '#/favorites' : '#/section/' + k);
      return;
    }
    var navGo = t.closest('[data-v686-nav]');
    if (navGo) {
      ev.preventDefault(); ev.stopPropagation();
      var dest = navGo.getAttribute('data-v686-nav');
      closeDrawer(false);
      if (dest === 'cats') openCats(); else navigate(dest);
      return;
    }
    if (t.closest('[data-td-click="openAllCatsOrMenu"], [data-td-click="openAllCatsModal"], [data-rail="allcats"]')) {
      ev.preventDefault(); ev.stopPropagation();
      openCats();
      return;
    }
    if (t.closest('[data-td-click="catsOpenSearch"], #tdCatsSearchFakeBtn')) {
      ev.preventDefault(); ev.stopPropagation();
      closeCats(false);
      navigate('#/');
      setTimeout(function () {
        var si = el('searchInput');
        if (si) { si.scrollIntoView({ block: 'center' }); si.focus(); }
      }, 250);
      return;
    }
    if (t.closest('[data-td-click="catsBack"], #tdCatsBackBtn')) {
      ev.preventDefault(); ev.stopPropagation();
      closeCats(true);
      return;
    }
    if (t.closest('[data-td-click="openNoonMenu"]')) {
      ev.preventDefault(); ev.stopPropagation();
      openDrawer();
      return;
    }
    if (t.closest('[data-td-click="closeNoonMenu"]')) {
      ev.preventDefault(); ev.stopPropagation();
      closeDrawer(true);
      return;
    }
    var backdrop = t.closest('[data-td-click="closeNoonMenuBackdrop"]');
    if (backdrop && t === backdrop) {
      ev.preventDefault(); ev.stopPropagation();
      closeDrawer(true);
      return;
    }
    if (t.closest('.td-deals-all, #tdDealsCountPill, [data-td-click="sortDeals"]')) {
      ev.preventDefault(); ev.stopPropagation();
      navigate('#/section/deals');
      return;
    }
    if (t.closest('.trendab-search-submit, [data-td-click="goToSearchResults"]')) {
      var q = String((el('searchInput') || {}).value || '').trim();
      if (q) {
        ev.preventDefault(); ev.stopPropagation();
        closeSuggestions();
        navigate('#/search?q=' + encodeURIComponent(q), { force: true });
      }
      return;
    }
  }, true);
  /* Escape يغلق الطبقة الأعلى ويحفظ موضع التمرير */
  doc.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape' && ev.key !== 'Esc') return;
    if (shown(el('allCatsModal')) || shown(el('tdAllCatsPage'))) {
      ev.preventDefault(); closeCats(true); return;
    }
    if (shown(el('noonMenuDrawer'))) {
      ev.preventDefault(); closeDrawer(true); return;
    }
    var fd = el('trendabFilterDrawer');
    if (fd && shown(fd)) {
      ev.preventDefault();
      setStyle(fd, 'display', 'none', 'important');
      unlockScroll(); restoreOverlayScroll('filter'); return;
    }
    if (shown(el('productModal')) && window.closeProductModal) {
      ev.preventDefault();
      try { window.closeProductModal(); } catch (_) {}
      return;
    }
    closeSuggestions();
  }, true);
  /* بحث مباشر: كتابة ثم توقف قصير = صفحة نتائج مستقلة، لا فلترة رئيسية */
  var searchTypeTimer = 0;
  doc.addEventListener('input', function (ev) {
    /* جولة8 (#4): كتابة في البحث الرئيسي أو الكامل (tdFullSearchInput)،
       موثوقة أو برمجية، ثم توقف قصير = صفحة نتائج مستقلة بلا صفر.
       إدخالنا الداخلي (تصفير/تطبيق مسار) مستثنى بعلم internalInput. */
    if (internalInput || !ev.target ||
        (ev.target.id !== 'searchInput' && ev.target.id !== 'tdFullSearchInput')) return;
    var srcId = ev.target.id;
    var q = String(ev.target.value || '').trim();
    if (searchTypeTimer) clearTimeout(searchTypeTimer);
    if (q.length < 2) return;
    searchTypeTimer = setTimeout(function () {
      searchTypeTimer = 0;
      var cur = String((el(srcId) || {}).value || '').trim();
      if (cur.length < 2) return;
      var route = '#/search?q=' + encodeURIComponent(cur);
      if (route === currentRoute) { primeListPage(parseRoute(route)); updatePageHead(); return; }
      closeSuggestions(); closeOverlays();
      if (window.tdCloseFullSearch) { try { window.tdCloseFullSearch(); } catch (_) {} }
      unlockScroll();
      if (parseRoute(currentRoute).name === 'search') {
        lastNavAt = Date.now();
        try { history.replaceState({ td686: 1, route: route }, '', route); } catch (_) {}
        currentRoute = route;
        applyRoute(parseRoute(route), { noReapply: true });
      } else {
        navigate(route, { force: true });
      }
      closeSuggestions();
    }, 600);
  }, true);
  setInterval(function () { if (!doc.hidden) syncRound7(); }, 800);
  [400, 1200, 2500].forEach(function (ms) {
    setTimeout(function () { killBoot(); syncRound7(); }, ms);
  });


  /* ===== جولة14: قبول FAIL + إضافات منافسين آمنة بهوية TrendAB =====
     دليل المقاسات من مواصفات المنتج الفعلية فقط (لا قياسات مخترعة)،
     و«أعلمني عند التوفر» غير مفعّل: لا توجد في الكود المحمّل خدمة
     اشتراك/إشعار إعادة توفر (inStock/variantStock للعرض فقط)، فزر
     وعد بلا أساس ممنوع — موثّق هنا وفي تقرير التسليم. */
  function variantLabel(size, color) {
    var parts = [];
    [String(size || ''), String((color && typeof color === 'object') ? (color.name || color.label || '') : (color || ''))]
      .forEach(function (v) {
        v.split(/[\u2022\u00b7|]/).forEach(function (part) {
          part = part.trim();
          if (part && parts.indexOf(part) === -1) parts.push(part);
        });
      });
    return parts.join(' \u2022 ');
  }
  function dedupeDiscountBadges() {
    doc.querySelectorAll('#productGrid .pc, #tdCatPageGrid article, #noonDealsRow > *, .td-fs-card')
      .forEach(function (card) {
        var seen = {};
        card.querySelectorAll('.pc-disc, .td-deal-badge, .td686-fb-disc, ' +
          '.trendab-disc-badge, .td-lux-badge-disc, .td-disc-pill').forEach(function (b) {
          var t = txt(b).replace(/\s+/g, '');
          if (!/^-\d+%$/.test(t)) return;
          /* مكررة متراكبة: حذف من DOM فعليًا لا إخفاء فقط */
          if (seen[t]) b.remove();
          else { seen[t] = 1; setClass(b, 'td686-dup-badge', false); }
        });
      });
  }
  function toastIntended(n, id) {
    if (!n) return false;
    if (id === 'trendabAddedUpsell') return shown(n);
    if (n.classList.contains('show')) return true;
    if (id === 'toastBanner') return !n.classList.contains('hidden') && txt(n).length > 0;
    return false;
  }
  function toastSingleOwner() {
    var ids = ['trendabAddedUpsell', 'tdMiniCartToast', 'tdAddToast', 'toastBanner'];
    /* v687: جلسة توست واحدة بسقف صلب 2.6ث — توست متأخر من طبقة
       قديمة بعد إخفاء الأول لا يبدأ جلسة جديدة فوق الأسفل */
    if (Date.now() < toastSuppressUntil) {
      ids.forEach(function (id) {
        var n = el(id);
        if (n && toastIntended(n, id) && /أضيف|إضافة|للسلة|تمت/.test(txt(n))) hideToastNode(id);
      });
      return;
    }
    if (toastSessionStart && Date.now() - toastSessionStart > 2600) {
      toastSuppressUntil = Date.now() + 6000;
      toastSessionStart = 0; toastSig = '';
      if (toastTimer) { clearTimeout(toastTimer); toastTimer = 0; }
      ids.forEach(hideToastNode);
      return;
    }
    var intended = ids.filter(function (id) { return toastIntended(el(id), id); });
    var owner = intended[0] || '';
    ids.forEach(function (id) {
      var n = el(id); if (!n) return;
      if (owner && id !== owner) {
        n.setAttribute('data-v686-toast-hidden', '1');
        setStyle(n, 'display', 'none', 'important');
        if (id !== 'toastBanner') n.classList.remove('show');
      } else if (n.getAttribute('data-v686-toast-hidden')) {
        n.removeAttribute('data-v686-toast-hidden');
        n.style.removeProperty('display');
      }
    });
    /* «في السلة الآن: 1»: الرقم لا ينزل وحده لسطر ثانٍ؛ يُربط
       بكلمته بـspan لا ينكسر، مرة واحدة لكل توست. */
    var upOk = doc.querySelector('#trendabAddedUpsell .tut-ok');
    if (upOk && !upOk.querySelector('.td686-toast-count')) {
      var okMatch = /^(.*?)\s*(الآن:\s*\d+)\s*$/.exec(txt(upOk));
      if (okMatch) {
        var countSpan = doc.createElement('span');
        countSpan.className = 'td686-toast-count';
        countSpan.textContent = okMatch[2];
        upOk.textContent = okMatch[1] + ' ';
        upOk.appendChild(countSpan);
      }
    }
    /* v687: مهلة مالك واحد ~2.5ث من أول ظهور، وتتجدد فقط
       إن تغيّر التوست/نصه فعلًا — لا تعليق فوق الأسفل/الشيك آوت */
    if (!owner) { toastSig = ''; toastSessionStart = 0; if (toastTimer) { clearTimeout(toastTimer); toastTimer = 0; } return; }
    if (!toastSessionStart) toastSessionStart = Date.now();
    var ownerNode = el(owner);
    var sigNow = owner + '|' + txt(ownerNode).slice(0, 120);
    if (sigNow !== toastSig) {
      toastSig = sigNow;
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        toastTimer = 0; toastSig = ''; toastSessionStart = 0;
        toastSuppressUntil = Date.now() + 6000;
        ids.forEach(hideToastNode);
      }, Math.max(300, 1800 - (Date.now() - toastSessionStart)));
    }
    var label = String(window.__td686LastVariant || '');
    if (!label) return;
    var node = el(owner);
    if (!node || /أضيف|إضافة|للسلة/.test(txt(node)) === false) return;
    if (txt(node).indexOf(label) > -1) return;
    var chip = node.querySelector('.td686-variant-chip');
    if (!chip) {
      chip = doc.createElement('span');
      chip.className = 'td686-variant-chip';
      if (owner === 'trendabAddedUpsell') {
        var anchor = node.querySelector('.tut-name, h3, h4, .tut-title') || node.firstElementChild;
        if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(chip, anchor.nextSibling);
        else node.appendChild(chip);
      } else if (owner === 'tdMiniCartToast') {
        var btn = node.querySelector('button');
        if (btn) node.insertBefore(chip, btn); else node.appendChild(chip);
      } else {
        node.appendChild(doc.createTextNode(' '));
        node.appendChild(chip);
      }
    }
    setText(chip, label);
  }
  function cartVariantChips() {
    var box = el('cartItemsContainer');
    var cart = (S() && Array.isArray(S().cart)) ? S().cart : null;
    if (!box || !cart || !cart.length) return;
    var cards = Array.prototype.slice.call(box.children).filter(function (c) {
      return c.querySelector && c.querySelector('h4');
    });
    cards.forEach(function (card, i) {
      var item = cart[i];
      if (!item) return;
      var title = card.querySelector('h4');
      if (!title || txt(title) !== String(item.name || '').trim().replace(/\s+/g, ' ')) return;
      var label = variantLabel(item.size, item.color);
      var chipWrap = card.querySelector('.td686-cart-variant');
      if (!label) { if (chipWrap) chipWrap.remove(); return; }
      if (!chipWrap) {
        chipWrap = doc.createElement('div');
        chipWrap.className = 'td686-cart-variant';
        chipWrap.innerHTML = '<span class="td686-variant-chip"></span>';
        title.parentNode.insertBefore(chipWrap, title.nextSibling);
      }
      setText(chipWrap.querySelector('.td686-variant-chip'), label);
      /* سطرا مقاس/لون منفصلان مكرران مع الشريحة يُخفَيان */
      card.querySelectorAll('p, span').forEach(function (n) {
        if (n.closest('.td686-cart-variant')) return;
        var t = txt(n);
        if (/^(المقاس|اللون)\s*:/.test(t) && t.length < 80) {
          setClass(n, 'td686-dup-badge', true);
          var row = n.closest('p');
          if (row && row !== n && txt(row) === t) setClass(row, 'td686-dup-badge', true);
        }
      });
    });
  }
  function stickyPriceText() {
    var primary = el('modalPricePrimary');
    if (!primary) return '';
    var now = primary.querySelector('.td-disc-now');
    var pill = primary.querySelector('.td-disc-pill');
    var base = now ? txt(now) : txt(primary).split(/\s+-\d+%/)[0];
    var disc = pill ? txt(pill).replace(/\s+/g, '') : '';
    if (!/^-\d+%$/.test(disc)) {
      var m = /-\d+%/.exec(txt(primary));
      disc = m ? m[0] : '';
    }
    return base ? base + (disc ? ' ' + disc : '') : '';
  }
  function productRound14() {
    var modal = el('productModal');
    if (!modal || !shown(modal)) return;
    var miss = missingVariants();
    /* إتمام الطلب: لا يظهر ولا يعمل قبل اكتمال المتغير (Shein) */
    var checkout = el('modalShareWaBtn');
    if (checkout) {
      setClass(checkout, 'td686-checkout-wait', miss.length > 0);
      if (miss.length) {
        checkout.setAttribute('disabled', 'disabled');
        checkout.setAttribute('aria-hidden', 'true');
      } else {
        checkout.removeAttribute('disabled');
        checkout.removeAttribute('aria-hidden');
      }
    }
    var stickyBtn = el('tdPsbBtn');
    if (stickyBtn && miss.length && stickyBtn.getAttribute('data-done') === '1') {
      stickyBtn.removeAttribute('data-done');
      stickyBtn.classList.remove('go');
      setText(stickyBtn, 'أضف للسلة');
    }
    /* شريط الإضافة السريعة: سعر حالي + نص خصم كامل (-25%) بلا قص،
       وحارس فوري ضد كاتب قديم دوري يعيد النص الطويل المقتطع */
    var bar = el('tdProdStickyBar');
    if (bar) {
      var priceEl = bar.querySelector('#tdPsbPrice');
      var priceTxt = stickyPriceText();
      if (priceEl && priceTxt) {
        setText(priceEl, priceTxt);
        if (!priceEl.__v686Guard && 'MutationObserver' in window) {
          priceEl.__v686Guard = 1;
          new MutationObserver(function () {
            var want = stickyPriceText();
            if (want && priceEl.textContent !== want) priceEl.textContent = want;
          }).observe(priceEl, { childList: true, characterData: true, subtree: true });
        }
      }
      var small = bar.querySelector('.td-psb-price small');
      if (small) {
        var label = variantLabel(chosenSize, chosenColor);
        setText(small, label || (miss.length > 1 ? 'اختر المقاس واللون'
          : miss[0] === 'size' ? 'اختر المقاس'
          : miss[0] === 'color' ? 'اختر اللون' : 'ل.س \u00b7 الدفع عند الاستلام'));
      }
    }
    /* أصل مرة واحدة بشريط الثقة (بطاقة السياسات لا تُمسّ محتوى) */
    var isGlobal = modalIsGlobal();
    var delivery = el('tdModalDeliveryText');
    if (delivery) {
      var item = delivery.closest('span');
      if (isGlobal) {
        if (item) setClass(item, 'td686-origin-dup', true);
      } else {
        if (item) setClass(item, 'td686-origin-dup', false);
        Array.prototype.slice.call(delivery.childNodes).forEach(function (node) {
          if (node.nodeType === 3 && /محلي/.test(node.nodeValue)) {
            node.nodeValue = node.nodeValue.replace(/محلي\s*·?\s*/g, '');
          }
        });
      }
    }
    doc.querySelectorAll('#modalTrustStrip > span').forEach(function (n) {
      if (n.id === 'modalOriginBadge' || n.contains(el('modalOriginBadge')) ||
          (delivery && n.contains(delivery))) return;
      if (/عالمي|محلي جاهز|شحن دولي بالطلب/.test(txt(n))) {
        setClass(n, 'td686-origin-dup', true);
      }
    });
    sizeGuideFromSpecs();
  }
  function sizeGuideFromSpecs() {
    var modal = el('productModal');
    var pr = modalProduct();
    if (!modal || !pr) return;
    var lines = [];
    try {
      if (window.tdExtractSpecsLines) lines = window.tdExtractSpecsLines(pr) || [];
    } catch (_) {}
    if (!lines.length) {
      var list = el('modalSpecsList');
      if (list) lines = Array.prototype.map.call(list.querySelectorAll('li'), txt).filter(Boolean);
    }
    var KEY = /صدر|خصر|ورك|طول|كم|كتف|محيط|فخذ|ساق|bust|waist|hip|length|sleeve|shoulder|chest/i;
    var rows = [], seen = {};
    lines.forEach(function (line) {
      var t = String(line || '').trim();
      if (!KEY.test(t)) return;
      var nums = t.match(/\d+(?:[.,]\d+)?/g) || [];
      var hasUnit = /سم|cm|إنش|inch/i.test(t);
      if (!nums.length || (!hasUnit && nums.length < 2)) return;
      if (seen[t]) return;
      seen[t] = 1;
      var parts = t.split(/[:：]/);
      rows.push(parts.length >= 2 && parts[0].trim().length <= 28
        ? [parts[0].trim(), parts.slice(1).join(':').trim()] : ['القياس', t]);
    });
    var enough = rows.length >= 2 ||
      (rows.length === 1 && (rows[0][1].match(/\d+(?:[.,]\d+)?/g) || []).length >= 3);
    var guide = el('td686SizeGuide');
    if (!enough) {
      if (guide) guide.remove();
      modal.setAttribute('data-v686-size-guide', 'insufficient-specs');
      return;
    }
    modal.setAttribute('data-v686-size-guide', 'from-specs');
    var sig = rows.map(function (r) { return r.join(':'); }).join('|');
    if (guide && guide.getAttribute('data-v686-sig') === sig) return;
    if (!guide) {
      guide = doc.createElement('div');
      guide.id = 'td686SizeGuide';
      guide.className = 'td686-size-guide';
      var anchor = el('modalSpecsBox') || el('tdModalStickyActions');
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(guide, anchor);
      else modal.appendChild(guide);
    }
    guide.setAttribute('data-v686-sig', sig);
    guide.innerHTML = '<h4>دليل المقاسات \u2014 من مواصفات المنتج</h4><table>' +
      rows.map(function (r) {
        return '<tr><th>' + escHtml(r[0]) + '</th><td>' + escHtml(r[1]) + '</td></tr>';
      }).join('') + '</table>';
  }
  function editDist(a, b) {
    var m = a.length, n = b.length;
    if (Math.abs(m - n) > 2) return 9;
    var prev = [], cur = [], i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1,
          prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      var tmp = prev; prev = cur; cur = tmp;
    }
    return prev[n];
  }
  function emptySearchHelp() {
    var r = parseRoute(underlyingRoute);
    var box = el('v686Empty');
    if (!box || r.name !== 'search' || !doc.body.classList.contains('td686-empty')) return;
    var help = box.querySelector('.td686-empty-suggest');
    if (help && help.getAttribute('data-v686-q') === r.q) return;
    var qWords = norm(r.q).split(' ').filter(Boolean);
    var terms = {};
    ((S() && S().products) || []).forEach(function (pr) {
      if (!pr) return;
      [pr.category, pr.subCategory, pr.brand, pr.name].forEach(function (field) {
        String(field || '').split(/[\s,،\-_/()]+/).forEach(function (w) {
          var t = String(w || '').trim();
          if (t.length >= 3) terms[t] = 1;
        });
      });
    });
    var scored = Object.keys(terms).map(function (term) {
      var nt = norm(term), best = 9;
      qWords.forEach(function (qw) {
        var d = editDist(nt, qw);
        if (nt.indexOf(qw) === 0 || qw.indexOf(nt) === 0) d = Math.min(d, 1);
        if (skeletonAr(nt) && skeletonAr(nt) === skeletonAr(qw)) d = Math.min(d, 1);
        best = Math.min(best, d);
      });
      return { term: term, d: best };
    }).filter(function (x) {
      return x.d <= 2 && norm(x.term) !== norm(r.q) &&
        expectedProducts({ name: 'search', q: x.term, route: '#/search?q=' + encodeURIComponent(x.term) }).length > 0;
    }).sort(function (a, b) { return a.d - b.d || a.term.length - b.term.length; });
    var picks = [], seenPick = {};
    scored.forEach(function (x) {
      var k = norm(x.term);
      if (!seenPick[k] && picks.length < 6) { seenPick[k] = 1; picks.push(x.term); }
    });
    if (!picks.length) {
      ['وصل حديثاً', 'التخفيضات', 'نسائي', 'رجالي'].forEach(function (t) { picks.push(t); });
    }
    if (!help) {
      help = doc.createElement('div');
      help.className = 'td686-empty-suggest';
      var mainBtn = el('v686EmptyBtn');
      if (mainBtn && mainBtn.parentNode) mainBtn.parentNode.insertBefore(help, mainBtn);
      else box.appendChild(help);
    }
    help.setAttribute('data-v686-q', r.q);
    help.innerHTML = '<p>هل تقصد؟</p><div class="td686-empty-chips">' +
      picks.map(function (t) {
        return '<button type="button" data-v686-suggest="' + escHtml(t) + '">' +
          escHtml(t) + '</button>';
      }).join('') + '</div>';
    var mainBtn2 = el('v686EmptyBtn');
    if (mainBtn2) setText(mainBtn2, 'عرض الكل');
  }
  doc.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var chip = t.closest('[data-v686-suggest]');
    if (chip) {
      ev.preventDefault(); ev.stopPropagation();
      var term = chip.getAttribute('data-v686-suggest');
      if (/^(وصل حديث(?:اً|ًا)|التخفيضات)$/.test(term)) {
        navigate('#/section/' + (term === 'التخفيضات' ? 'deals' : 'newest'));
      } else if (/^(نسائي|رجالي)$/.test(term)) {
        navigate(categoryRoute(term, 'الكل'));
      } else {
        navigate('#/search?q=' + encodeURIComponent(term), { force: true });
      }
    }
  }, true);
  function deferBelowFold() {
    var budget = 60;
    doc.querySelectorAll('#productGrid img, #tdCatPageGrid img, #noonDealsRow img, ' +
      '#tdCatRail img, #td610Home img').forEach(function (img, idx) {
      if (budget <= 0) return;
      if (img.complete && img.naturalWidth > 0) return;
      var src = img.getAttribute('src') || '';
      if (!/^https?:\/\//i.test(src)) return;
      var r = img.getBoundingClientRect();
      if (!r.width && !r.height) return;
      var far = r.top > window.innerHeight + 140 || r.bottom < -140 ||
        r.left > window.innerWidth + 100 || r.right < -100;
      if (!far) return;
      budget--;
      img.setAttribute('data-v686-src', src);
      img.removeAttribute('src');
      img.loading = 'lazy';
      try { img.fetchPriority = 'low'; } catch (_) {}
      if (imgIO) imgIO.observe(img);
    });
  }

  /* v687 عاجل: إضافة صادقة فقط.
     addToCart القديمة ترجع قبل الإضافة عند غياب متغير/نفاد،
     وأغلفة قديمة تعرض توست نجاح قبل النتيجة (عدّاد 0 وسلة فارغة).
     هنا مالك أخير: undefined inStock = متوفر (فقط false الصريح
     نفاد)، متغيرات بلا اختيار = منتقي لا إضافة عمياء، وتوست
     النجاح لا يعيش إلا إن زادت السلة فعليًا. */
  function cartQtyTotal() {
    var cart = (S() && Array.isArray(S().cart)) ? S().cart : [];
    return cart.reduce(function (n, i) { return n + (Number(i && (i.qty || i.quantity || 1)) || 0); }, 0);
  }
  function honestToast(text) {
    var t = el('toastBanner');
    if (!t) return;
    toastSuppressUntil = 0; toastSessionStart = Date.now(); toastSig = '';
    t.textContent = text;
    t.classList.remove('hidden');
    t.style.removeProperty('display');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastTimer = 0; toastSessionStart = 0;
      toastSuppressUntil = Date.now() + 1200;
      hideToastNode('toastBanner');
    }, 2400);
  }
  function suppressSuccessToasts() {
    toastSuppressUntil = Date.now() + 2000;
    toastSessionStart = 0; toastSig = '';
    ['trendabAddedUpsell', 'tdMiniCartToast', 'tdAddToast'].forEach(hideToastNode);
    var t = el('toastBanner');
    if (t && /أضيف|تمت الإضافة|للسلة/.test(txt(t))) hideToastNode('toastBanner');
  }
  function wrapAddToCart() {
    var orig = window.addToCart;
    if (typeof orig !== 'function' || orig.__td687) return;
    var w = function (prod, size, color, qty) {
      var pr = prod;
      if (pr && typeof pr !== 'object') {
        var found = null;
        ((S() && S().products) || []).forEach(function (x) {
          if (String(x.id) === String(pr)) found = x;
        });
        pr = found;
      }
      if (!pr) { suppressSuccessToasts(); return false; }
      if (pr.inStock === false) {
        suppressSuccessToasts();
        honestToast('عذراً، هذا المنتج غير متوفر حالياً');
        return false;
      }
      var o = variantOptions(pr, true);
      var modalOpen = shown(el('productModal')) && variantPid === String(pr.id);
      var sizeArg = String(size || '').trim();
      var colorArg = String(color || '').trim();
      /* مقاس افتراضي من بطاقة (أول مقاس/M) ليس اختيار مستخدم */
      var blindSize = sizeArg && o.sizes.length > 1 && !modalOpen &&
        (sizeArg === o.sizes[0] || sizeArg === 'M');
      var needSize = o.sizes.length > 0 && !(modalOpen ? chosenSize : (sizeArg && !blindSize));
      var needColor = o.colors.length > 0 && !(modalOpen ? chosenColor : colorArg);
      if (needSize || needColor) {
        suppressSuccessToasts();
        variantPid = String(pr.id);
        if (!modalOpen && window.openProductModal) window.openProductModal(pr.id);
        [160, 380].forEach(function (ms) {
          setTimeout(function () {
            if (shown(el('productModal'))) highlightMissing(missingVariants(pr));
          }, ms);
        });
        return false;
      }
      var before = cartQtyTotal();
      var args = Array.prototype.slice.call(arguments);
      if (modalOpen) {
        args[0] = pr;
        if (!sizeArg && chosenSize) args[1] = chosenSize;
        if (!colorArg && chosenColor) args[2] = chosenColor;
      }
      toastSuppressUntil = 0; toastSessionStart = 0; toastSig = '';
      var result;
      try { result = orig.apply(this, args); } catch (_) { result = undefined; }
      var after = cartQtyTotal();
      if (after > before) {
        syncCartBadges();
        setTimeout(syncCartBadges, 300);
        return true;
      }
      /* لا زيادة سلة = لا نجاح، مهما عرضت الأغلفة القديمة */
      suppressSuccessToasts();
      honestToast('لم تتم الإضافة — اختر المقاس واللون أولاً');
      return false;
    };
    w.__td687 = 1;
    try { window.addToCart = w; } catch (_) {}
  }
  /* توست نجاح متأخر الإنشاء أثناء الكتم يُخفى قبل الرسم */
  if ('MutationObserver' in window) {
    new MutationObserver(function () {
      if (Date.now() < toastSuppressUntil) {
        var up = el('trendabAddedUpsell');
        if (up) up.remove();
      }
    }).observe(doc.body || doc.documentElement, { childList: true, subtree: false });
  }
  function syncRound14() {
    try { wrapAddToCart(); } catch (_) {}
    try { dedupeDiscountBadges(); } catch (_) {}
    try { toastSingleOwner(); } catch (_) {}
    try { cartVariantChips(); } catch (_) {}
    try { productRound14(); } catch (_) {}
    try { emptySearchHelp(); } catch (_) {}
    try { deferBelowFold(); } catch (_) {}
  }

  /* ---------- إقلاع ---------- */
  function legacyRoute() {
    var q = new URLSearchParams(location.search);
    if (q.get('p')) return '#/product/' + encodeURIComponent(q.get('p'));
    if (q.get('view') === 'newest') return '#/section/newest';
    if (q.get('view') === 'cart' || q.get('tab') === 'cart') return '#/cart';
    return null;
  }
  function boot() {
    bootAt = Date.now();
    window.TD_VERSION = '708';
    installStateBridge();
    ensureSearchVisible();
    analyticsBreaker();
    watchHeaderSize();
    ensureMiniButtons();
    syncAll();
    ensureTabs();
    ensurePageHead();
    ensureEmpty();
    fixFooterText();
    quietTurnstile();
    syncAccountGuest();
    wrapClose('closeProductModal', 'product');
    (function wrapOpenProduct() {
      var orig = window.openProductModal;
      if (typeof orig !== 'function' || orig.__td686) return;
      var w = function (arg) {
        chosenSize = ''; chosenColor = '';
        var id = arg && typeof arg === 'object' ? arg.id : arg;
        variantPid = id ? String(id) : '';
        var r = orig.apply(this, arguments);
        /* جولة12 (#3): القديم يختار أول مقاس تلقائيًا — يُلغى فورًا */
        clearVariantSelection();
        setTimeout(function () { if (!chosenSize && !chosenColor) clearVariantSelection(); }, 90);
        if (!applying && id) {
          var route = '#/product/' + encodeURIComponent(id);
          if (route !== currentRoute) { saveScroll(); pushRoute(route); currentRoute = route; }
        }
        return r;
      };
      w.__td686 = 1; window.openProductModal = w;
    })();
    (function wrapOpenAccount() {
      var orig = window.openMyAccountModal;
      if (typeof orig !== 'function' || orig.__td686) return;
      var w = function () {
        var r = orig.apply(this, arguments);
        if (!applying && currentRoute !== '#/account') { saveScroll(); pushRoute('#/account'); currentRoute = '#/account'; }
        syncAccountGuest();
        return r;
      };
      w.__td686 = 1; window.openMyAccountModal = w;
    })();
    wrapClose('closeMyAccountModal', 'account');
    doc.body.classList.add('td686-home');
    var legacy = legacyRoute();
    var parsed = parseRoute(location.hash);
    if (legacy && parsed.name === 'home') {
      try { history.replaceState({ td686: 1, route: legacy }, '', legacy); } catch (_) {}
      parsed = parseRoute(legacy);
    }
    /* v687: مسار عميق يُطبَّق فورًا (هيكل تحميل/عنوان صحيح)،
       ومراقب البيانات يعيد رسمه عند الوصول — لا انتظار أعمى
       يترك رئيسية قديمة ثم يخطف تنقّل المستخدم لاحقًا */
    if (parsed.name !== 'home') applyRoute(parsed, { restore: true });
    var tries = 0;
    (function waitReady() {
      var ready = S() && Array.isArray(S().products) && S().products.length > 4;
      if (ready || tries++ > 80) {
        if (parsed.name !== 'home' && parseRoute(location.hash).route === parsed.route) {
          if (visibleCardCount(parsed) === 0) applyRoute(parsed, { restore: true, preserveScroll: true });
          [1600, 3400].forEach(function (ms) {
            setTimeout(function () {
              /* جولة8 (#5): لا إعادة تطبيق دورية تسحب التمرير للأعلى —
                 فقط إن القائمة مكسورة فعليًا، وبلا لمس موضع التمرير. */
              if (parseRoute(location.hash).route === parsed.route && currentRoute === parsed.route &&
                  visibleCardCount(parsed) === 0 && expectedProducts(parsed).length) {
                applyRoute(parsed, { restore: true, preserveScroll: true, noReapply: true });
              }
            }, ms);
          });
        }
        else if (parsed.name === 'home') { currentRoute = '#/'; underlyingRoute = '#/'; updatePageHead(); }
        else {
          /* المستخدم تنقّل أثناء التحميل: مساره الحالي هو الملك */
          var cur = parseRoute(location.hash);
          if (cur.route !== currentRoute) applyRoute(cur, { preserveScroll: true });
          else { primeListPage(cur); updatePageHead(); }
        }
        scanImages(); dedupeRails();
        return;
      }
      setTimeout(waitReady, 250);
    })();
    /* مراقبة ضيقة مجمّعة: لا عمل متزامن ولا سمات على كامل الجسم.
       أداة الترتيب/العدّاد محميان بـCSS فورًا، والإصلاح DOMي يصل
       بعد debounce قصير بتوقيع يمنع إعادة كتابة نفس الحالة. */
    startObserver();
    setInterval(function () {
      if (doc.hidden) return;
      try { watchProducts(); } catch (_) {}
      try { toastSingleOwner(); } catch (_) {}
      try { floatCollision(); } catch (_) {}
      var r = parseRoute(underlyingRoute);
      if (['category', 'section', 'search', 'favorites'].indexOf(r.name) > -1) {
        scheduleWork({ head: 1, watchdog: 1, tabs: 1 }, 0);
      } else {
        scheduleWork({ tabs: 1 }, 0);
      }
      watchOverlayClose();
      if (shown(el('productModal'))) syncBuyBar();
    }, 350);
    setInterval(function () {
      if (doc.hidden) return;
      observeTargets();
      scheduleWork({ tabs: 1, images: 1, sync: 1, head: 1 }, 0);
    }, 5000);
    setInterval(ptrWatchdog, 1000);
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();

  window.td686Navigate = navigate;
  window.td685Navigate = navigate; /* توافق خلفي */
})();

/* final3 SEO: dynamic canonical/title/meta/OG per product & category */
(function(){
  var BASE='https://trendab.web.app/';
  function meta(sel){return document.querySelector(sel)}
  function setMeta(sel,val){var m=meta(sel);if(m&&val)m.setAttribute('content',val)}
  var home={title:document.title,
    desc:(meta('meta[name="description"]')||{}).content||'',
    ogt:(meta('meta[property="og:title"]')||{}).content||'',
    ogd:(meta('meta[property="og:description"]')||{}).content||''};
  function apply(title,desc,url){
    document.title=title;
    setMeta('meta[name="description"]',desc);
    setMeta('meta[property="og:title"]',title);
    setMeta('meta[property="og:description"]',desc);
    setMeta('meta[property="og:url"]',url);
    setMeta('meta[name="twitter:title"]',title);
    setMeta('meta[name="twitter:description"]',desc);
    var c=meta('link[rel="canonical"]'); if(c)c.setAttribute('href',url);
  }
  function products(){
    var s=window.state||{};
    return s.products||s.catalog||s.items||(window.TD_PRODUCTS)||[];
  }
  function findProduct(id){
    var list=products();
    for(var i=0;i<list.length;i++){if(String(list[i].id)===String(id))return list[i]}
    return null;
  }
  var last='';
  function update(){
    var hash=location.hash||'', qs=new URLSearchParams(location.search);
    var pm=hash.match(/#\/product\/([^/?#]+)/), pid=qs.get('product')||(pm?decodeURIComponent(pm[1]):null);
    var cm=hash.match(/#\/category\/([^/?#]+)/), sm=hash.match(/#\/section\/([^/?#]+)/);
    var key=pid?('p:'+pid):cm?('c:'+cm[1]):sm?('s:'+sm[1]):'home';
    if(key===last && key!=='home' && !key.startsWith('p:'))return;
    if(key.startsWith('p:')){
      var p=findProduct(pid);
      var name=p?(p.name||p.title||''):(document.querySelector('#modalTitle')||{}).textContent||'';
      name=(name||'').trim(); if(!name)return;
      if(key===last && document.title.indexOf(name)>-1)return;
      last=key;
      var desc=(p&&(p.description||p.desc))?String(p.description||p.desc).slice(0,160):
        (name+' — تسوقه الآن من TrendAB تريند أَب مع توصيل إلى حلب ودمشق وجميع المحافظات السورية.');
      apply(name+' | TrendAB تريند أَب',desc,BASE+'?product='+encodeURIComponent(pid));
      if(p&&(p.image||p.img))setMeta('meta[property="og:image"]',p.image||p.img);
      return;
    }
    if(last===key)return; last=key;
    if(cm||sm){
      var cat=decodeURIComponent((cm||sm)[1]);
      var names={deals:'التخفيضات',newest:'وصل حديثاً',local:'محلي سريع',global:'عالمي'};
      var label=names[cat]||cat;
      apply(label+' | TrendAB تريند أَب',
        'تسوق '+label+' من TrendAB تريند أَب — أزياء وساعات وإكسسوارات مع توصيل إلى حلب ودمشق وجميع المحافظات السورية.',
        BASE+hash);
      return;
    }
    apply(home.title,home.desc,BASE);
    setMeta('meta[property="og:title"]',home.ogt);
    setMeta('meta[property="og:description"]',home.ogd);
  }
  window.addEventListener('hashchange',function(){setTimeout(update,300)});
  window.addEventListener('popstate',function(){setTimeout(update,300)});
  setInterval(update,1200); setTimeout(update,800);
})();

/* final4 owner: broken/weak-net images = TrendAB text only, centered.
   Scoped sweep for areas scanImages does not own (product/thumbs/banner):
   any broken img or logo-icon fallback there becomes img/td-ph.svg
   (text-only placeholder). Real loaded images untouched. */
(function(){
  var SEL='#productModal img, #modalThumbsRow img, #heroSlidesBar img, '+
    '#singleHeroBannerBox img, .pc img, #tdCatPageGrid img, '+
    '.td-deal-hero img, .td-deal-card img, .td-fs-card img, .tut-sim-card img';
  function sweep(){
    document.querySelectorAll(SEL).forEach(function(img){
      var src=img.getAttribute('src')||'';
      var slide=img.closest('#heroSlidesBar .hs, #singleHeroBannerBox');
      if(/td-ph\.svg/.test(src)){if(slide)slide.classList.add('td686-ph-slide');return;}
      if(slide)slide.classList.remove('td686-ph-slide');
      var iconFb=/icon-192\.png/.test(src);
      var broken=!!src && img.complete && img.naturalWidth===0 &&
        !img.hasAttribute('data-v686-loading');
      if(iconFb||broken){
        if(slide||img.closest('#heroSlidesBar,#singleHeroBannerBox')){
          var dfr=img.getAttribute('data-v686-hero-src');
          var _s=(img.alt||'')+' '+(slide?(slide.getAttribute('data-action')||'')+' '+slide.textContent:'');var fb=/أطفال|اطفال/.test(_s)?'img/cat-kids.webp':/نسائ/.test(_s)?'img/cat-women.webp':/رجال/.test(_s)?'img/cat-men.webp':/إلكترونيات|ساعات/.test(_s)?'img/cat-watches.webp':/إكسسوار|اكسسوار/.test(_s)?'img/cat-acc.webp':'img/cat-all.webp';
          img.src=(dfr&&img.getAttribute('src')!==dfr&&!img.__td706Retried)?(img.__td706Retried=1,dfr):fb;
          img.classList.remove('td686-broken-img');
          if(img.style.display==='none')img.style.removeProperty('display');
          return;
        }
        img.src='img/td-ph.svg';
        img.alt='TrendAB';
        img.classList.add('td686-broken-img');
        img.style.removeProperty('padding');
      }
    });
  }
  setInterval(sweep,1500); setTimeout(sweep,600);
})();

/* final7 owner: kill broken-image corner squares fast; banner placeholder
   is a quiet blank (no TrendAB text); card/product placeholder stays the
   thinner, lighter-gray TrendAB wordmark in img/td-ph.svg. */
(function(){
  var CARD='.pc img,.td-fs-card img,.td-deal-card img,.td-deal-hero img,'+
    '#tdCatPageGrid img,#tdCatsProdGrid img,.tut-sim-card img,'+
    '#productModal img,#modalThumbsRow img,#tab-cart img';
  var BANNER='#heroSlidesBar img,#singleHeroBannerBox img';
  function fix(img,banner){
    if(banner){
      var dfr=img.getAttribute('data-v686-hero-src');
      var sl0=img.closest('#heroSlidesBar .hs,#singleHeroBannerBox');
      var txt0=(img.getAttribute('data-v686-alt')||'')+' '+(img.alt||'')+' '+(sl0?(sl0.getAttribute('data-action')||'')+' '+sl0.textContent:'');
      var fb=/أطفال|اطفال/.test(txt0)?'img/cat-kids.webp':
        /نسائ/.test(txt0)?'img/cat-women.webp':/رجال/.test(txt0)?'img/cat-men.webp':
        /ساعات|إلكترونيات/.test(txt0)?'img/cat-watches.webp':
        /إكسسوار|اكسسوار/.test(txt0)?'img/cat-acc.webp':'img/cat-all.webp';
      img.src=(dfr&&img.getAttribute('src')!==dfr&&!img.__td706Retried)?(img.__td706Retried=1,dfr):fb;
      img.classList.remove('td686-broken-img');
      if(sl0)sl0.classList.remove('td686-ph-slide');
      if(img.style.display==='none')img.style.removeProperty('display');
      return;
    }
    var want='img/td-ph.svg';
    if((img.getAttribute('src')||'').indexOf(want)===-1)img.src=want;
    if(img.alt)img.setAttribute('data-v686-alt',img.alt);
    img.alt='';
    img.classList.add('td686-broken-img');
    var slide=img.closest('#heroSlidesBar .hs,#singleHeroBannerBox');
    if(slide)slide.classList.add('td686-ph-slide');
  }
  function bad(img){
    var src=img.getAttribute('src')||'';
    if(/td-ph-banner\.svg/.test(src))return false;
    if(/td-ph\.svg/.test(src))return !!img.closest('#heroSlidesBar,#singleHeroBannerBox');
    if(img.getAttribute('data-v686-hero-src')&&!/td-ph/.test(src))return false;
    if(!src||src.indexOf('data:')===0||/icon-192\.png/.test(src))return true;
    return img.complete&&img.naturalWidth===0&&!img.hasAttribute('data-v686-loading');
  }
  function sweep(){
    document.querySelectorAll(BANNER).forEach(function(img){if(bad(img))fix(img,true);});
    document.querySelectorAll(CARD).forEach(function(img){if(bad(img))fix(img,false);});
  }
  document.addEventListener('error',function(ev){
    var img=ev.target;
    if(!img||img.tagName!=='IMG')return;
    if(img.closest('#heroSlidesBar,#singleHeroBannerBox'))fix(img,true);
    else if(img.closest('.pc,.td-fs-card,.td-deal-card,.td-deal-hero,#tdCatPageGrid,#tdCatsProdGrid,.tut-sim-card,#productModal,#tab-cart'))fix(img,false);
  },true);
  if('MutationObserver' in window){
    var pending=false;
    new MutationObserver(function(){
      if(pending)return;pending=true;
      requestAnimationFrame(function(){pending=false;sweep();});
    }).observe(document.documentElement,{childList:true,subtree:true});
  }
  setInterval(sweep,350);sweep();
})();

/* v689 owner: (1) heart press must not shake/blink the page: only the
   heart itself reacts, no card scale, no full re-render. (2) top tab bar:
   manual horizontal swipe must work; no auto-jumping while user drags. */
(function(){
  function markTabUser(){window.__tdTabUserAt=Date.now();}
  document.addEventListener('touchstart',function(ev){
    if(ev.target&&ev.target.closest&&ev.target.closest('#quickFilterChips'))markTabUser();
  },{passive:true,capture:true});
  document.addEventListener('touchmove',function(ev){
    if(ev.target&&ev.target.closest&&ev.target.closest('#quickFilterChips'))markTabUser();
  },{passive:true,capture:true});
  document.addEventListener('wheel',function(ev){
    if(ev.target&&ev.target.closest&&ev.target.closest('#quickFilterChips'))markTabUser();
  },{passive:true,capture:true});
  /* mouse drag for desktop testing */
  var drag=null;
  document.addEventListener('pointerdown',function(ev){
    var bar=ev.target&&ev.target.closest?ev.target.closest('#quickFilterChips'):null;
    if(!bar||ev.pointerType==='touch')return;
    drag={bar:bar,x:ev.clientX,left:bar.scrollLeft,moved:false};markTabUser();
  },true);
  document.addEventListener('pointermove',function(ev){
    if(!drag)return;
    var dx=ev.clientX-drag.x;
    if(Math.abs(dx)>4)drag.moved=true;
    if(drag.moved){drag.bar.scrollLeft=drag.left-dx;markTabUser();}
  },true);
  document.addEventListener('pointerup',function(ev){
    if(drag&&drag.moved){ev.preventDefault();ev.stopPropagation();}
    drag=null;markTabUser();
  },true);
  /* preserve tab scroll position across old-layer rebuilds */
  var savedLeft=null,savedAt=0;
  setInterval(function(){
    var bar=document.getElementById('quickFilterChips');if(!bar)return;
    if(Date.now()-(window.__tdTabUserAt||0)<4000){savedLeft=bar.scrollLeft;savedAt=Date.now();}
    else if(savedLeft!==null&&Date.now()-savedAt<4000&&Math.abs(bar.scrollLeft-savedLeft)>2&&bar.scrollWidth>bar.clientWidth){
      bar.scrollLeft=savedLeft;
    }
  },250);
})();

/* v692: حارس نص زر تأكيد الطلب — لا شريط أخضر بلا نص أبدًا */
try{(function(){function fix(){try{var b=document.getElementById('submitWhatsappOrderBtn');if(!b)return;var sp=b.querySelector('span');if(!sp){sp=document.createElement('span');b.appendChild(sp)}if(!String(sp.textContent||'').trim())sp.textContent='تأكيد الطلب';if(b.getAttribute('aria-label')!==sp.textContent.trim())b.setAttribute('aria-label',sp.textContent.trim());[['color','#fff'],['font-size','15px'],['line-height','1.4'],['opacity','1'],['visibility','visible'],['display','inline']].forEach(function(kv){if(sp.style.getPropertyValue(kv[0])!==kv[1])sp.style.setProperty(kv[0],kv[1],'important')});if(b.style.getPropertyValue('color')!=='#fff')b.style.setProperty('color','#fff','important')}catch(e){}}fix();setInterval(fix,1500);document.addEventListener('click',function(){setTimeout(fix,120)},true)})()}catch(e){}

/* v692 Shein: منبثقة الإضافة مكتوب فيها بس المقاس واللون — بلا زحمة */
try{(function(){
  var ids=['trendabAddedUpsell','tdMiniCartToast','tdAddToast','toastBanner'];
  function simplify(){
    var label=String(window.__td686LastVariant||'').trim(); if(!label)return;
    ids.forEach(function(id){
      var n=document.getElementById(id); if(!n)return;
      var t=(n.textContent||'');
      if(!/أضيف|إضافة|للسلة|تمت/.test(t)&&t.indexOf(label)===-1)return;
      n.querySelectorAll('*').forEach(function(e){
        if(e.classList&&e.classList.contains('td686-variant-chip'))return;
        if(e.closest&&e.closest('.td694-toast-head'))return;
        if(e.children.length)return;
        var s=(e.textContent||'').trim();
        if(/^(✓\s*)?(تمت الإضافة( للسلة)?|أضيف للسلة|تمت إضافته.*|في السلة الآن.*)$/.test(s))
          e.classList.add('td692-toast-hide');
      });
      Array.prototype.slice.call(n.childNodes).forEach(function(c){
        if(c.nodeType===3&&/تمت الإضافة|أضيف للسلة/.test(c.textContent))c.textContent='';
      });
    });
  }
  setInterval(simplify,200);
})()}catch(e){}

/* v693: استعادة أنيميشن الطيارة — صورة المنتج تطير للسلة عند نجاح الإضافة */
try{(function(){
  if(window.__td693Fly)return; window.__td693Fly=1;
  var lastImg=null,lastAt=0;
  document.addEventListener('pointerdown',function(e){
    var t=e.target; if(!t||!t.closest)return;
    var scope=t.closest('#productModal,.pc,article,[data-product-id]')||document;
    var img=scope.querySelector&&scope.querySelector('img');
    if(img){lastImg=img;lastAt=Date.now()}
  },true);
  function cartTarget(){
    var sels=['#tab-cart','#cartBadge','[data-td-click="openCart"]','[data-td-click="goCart"]','a[href="#/cart"]'];
    for(var i=0;i<sels.length;i++){var n=document.querySelector(sels[i]);if(n){var r=n.getBoundingClientRect();if(r.width&&r.height)return{node:n,x:r.left+r.width/2,y:r.top+r.height/2}}}
    return null;
  }
  window.__td693FlyToCart=function(){
    try{
      if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      var img=(Date.now()-lastAt<6000&&lastImg)||document.querySelector('#productModal img,.pc img');
      var tgt=cartTarget(); if(!img||!tgt)return;
      var r=img.getBoundingClientRect(); if(!r.width||!r.height)return;
      var size=Math.min(92,Math.max(56,r.width*.42));
      var c=document.createElement('img'); c.className='td693-fly'; c.src=img.currentSrc||img.src; c.alt='';
      c.style.cssText='left:'+(r.left+r.width/2-size/2)+'px;top:'+(r.top+r.height/2-size/2)+'px;width:'+size+'px;height:'+size+'px';
      var p=document.createElement('div'); p.className='td693-fly-plane';
      p.innerHTML='<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.5 3.5 10 15l-4.2-1.6L3.5 15.7 5 17.2l2.3-2.3 1.6 4.2L21.5 3.5Z"/></svg>';
      p.style.cssText='left:'+(r.left+r.width/2+size/2-13)+'px;top:'+(r.top+r.height/2-size/2-13)+'px';
      document.body.appendChild(c); document.body.appendChild(p);
      var dx=tgt.x-(r.left+r.width/2), dy=tgt.y-(r.top+r.height/2);
      var midX=dx*.45, midY=Math.min(dy*.45,-90);
      var opts={duration:780,easing:'cubic-bezier(.22,.9,.28,1)',fill:'forwards'};
      c.animate([
        {transform:'translate(0,0) scale(1) rotate(0deg)',opacity:1,borderRadius:'14px'},
        {transform:'translate('+midX+'px,'+midY+'px) scale(.62) rotate(-5deg)',opacity:.96,offset:.48},
        {transform:'translate('+dx+'px,'+dy+'px) scale(.12) rotate(8deg)',opacity:.25,borderRadius:'999px'}
      ],opts);
      p.animate([
        {transform:'translate(0,0) scale(1) rotate(0deg)',opacity:1},
        {transform:'translate('+midX+'px,'+midY+'px) scale(1.08) rotate(-12deg)',opacity:1,offset:.48},
        {transform:'translate('+dx+'px,'+dy+'px) scale(.55) rotate(18deg)',opacity:0}
      ],opts);
      setTimeout(function(){
        c.remove();p.remove();
        var n=tgt.node; n.classList.remove('td693-cart-bump'); void n.offsetWidth; n.classList.add('td693-cart-bump');
        setTimeout(function(){n.classList.remove('td693-cart-bump')},500);
      },800);
    }catch(e){}
  };
  /* مالك أخير: الطيران فقط عند زيادة السلة فعليًا */
  function qty(){try{var s=window.state||{};return (s.cart||[]).reduce(function(n,i){return n+(Number(i&&(i.qty||i.quantity||1))||0)},0)}catch(e){return 0}}
  var iv=setInterval(function(){
    var orig=window.addToCart;
    if(typeof orig!=='function'||orig.__td693)return;
    var w=function(){var b=qty();var r=orig.apply(this,arguments);if(qty()>b)setTimeout(window.__td693FlyToCart,30);return r};
    w.__td693=1; window.addToCart=w; clearInterval(iv);
  },250);
  setTimeout(function(){clearInterval(iv)},20000);
})()}catch(e){}

/* v695: منبثقة «✓ تمت الإضافة» فقط بلا لون ومقاس — وسط الشاشة، لا تغطي عنوانًا ولا زرًا */
try{(function(){
  var ids=['trendabAddedUpsell','tdMiniCartToast','tdAddToast','toastBanner'];
  var SUCCESS=/تمت الإضافة|أضيف للسلة|أضيف إلى السلة|في السلة الآن/;
  function visible(n){
    if(!n)return false;
    if(n.classList.contains('hidden'))return false;
    var cs=getComputedStyle(n);
    return cs.display!=='none'&&cs.visibility!=='hidden'&&parseFloat(cs.opacity||'1')>0.05;
  }
  function dress(){
    var label=String(window.__td686LastVariant||'').trim();
    ids.forEach(function(id){
      var n=document.getElementById(id); if(!n)return;
      var t=(n.textContent||'').replace(/\s+/g,' ').trim();
      var isAdd=SUCCESS.test(t)||(label&&t.indexOf(label)>-1&&/سلة|إضافة/.test(t));
      if(!isAdd){n.classList.remove('td694-shein-toast');return}
      if(!visible(n)&&!n.classList.contains('show'))return;
      n.classList.add('td694-shein-toast');
      /* إخفاء سطور النجاح الأصلية المكررة — الرأس الموحّد تحت بيحل محلها */
      n.querySelectorAll('*').forEach(function(e){
        if(e.closest&&e.closest('.td694-toast-head')){e.classList.remove('td692-toast-hide');return}
        if(e.classList&&(e.classList.contains('td686-variant-chip')||e.classList.contains('td694-toast-head')||e.classList.contains('td694-toast-variant')))return;
        if(e.children.length)return;
        var s=(e.textContent||'').trim();
        if(/^(✓\s*)?(تمت الإضافة( للسلة)?|أضيف للسلة|أضيف إلى السلة|تمت إضافته.*|في السلة الآن.*)$/.test(s))
          e.classList.add('td692-toast-hide');
      });
      Array.prototype.slice.call(n.childNodes).forEach(function(c){
        if(c.nodeType===3&&SUCCESS.test(c.textContent))c.textContent='';
      });
      var head=n.querySelector('.td694-toast-head');
      if(!head){
        head=document.createElement('div');head.className='td694-toast-head';
        head.innerHTML='<span class="td694-toast-check" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg></span><span>تمت الإضافة</span>';
        n.insertBefore(head,n.firstChild);
      }
      /* v695: بلا لون ومقاس بالمنبثقة */
      n.querySelectorAll('.td686-variant-chip,.td694-toast-variant').forEach(function(e){e.classList.add('td692-toast-hide');e.style.display='none'});
    });
  }
  setInterval(dress,180); dress();
})()}catch(e){}

/* v696: مالك توست نهائي — سبب التعليق opacity:1 قسرية بلا شرط
   ظهور، فبقي tdAddToast مرئيًا بعد زوال .show وعبر التنقل.
   هنا: ظهور مؤرخ أول مرة، إزالة صلبة بعد 1.8ث، إزالة عند
   التنقل، وتطهير عند الإقلاع فلا بقاء بعد reload. */
try{(function(){
  window.TD_VERSION='708'; window.TD_VER='708';
  var IDS=['trendabAddedUpsell','tdMiniCartToast','tdAddToast','toastBanner'];
  var born={};
  function node(id){return document.getElementById(id)}
  function intended(n,id){
    if(!n)return false;
    if(id==='toastBanner')return !n.classList.contains('hidden')&&(n.textContent||'').trim().length>0;
    if(id==='trendabAddedUpsell')return true;
    return n.classList.contains('show');
  }
  function kill(id){
    var n=node(id); delete born[id]; if(!n)return;
    n.classList.remove('show','td694-shein-toast');
    if(id==='trendabAddedUpsell'){n.remove();return}
    if(id==='toastBanner')n.classList.add('hidden');
    n.style.setProperty('display','none','important');
    n.style.setProperty('opacity','0','important');
    n.style.setProperty('pointer-events','none','important');
    n.setAttribute('data-v696-toast-dead','1');
  }
  function killAll(){IDS.forEach(kill)}
  /* تطهير إقلاع: لا توست موروث/مُعاد إحياؤه بعد reload */
  killAll();
  setInterval(function(){
    var now=Date.now();
    IDS.forEach(function(id){
      var n=node(id); if(!n){delete born[id];return}
      if(!intended(n,id)){delete born[id];
        if(id!=='trendabAddedUpsell'&&getComputedStyle(n).opacity!=='0'&&n.style.display!=='none')kill(id);
        return}
      if(!born[id]){born[id]=now;
        n.removeAttribute('data-v696-toast-dead');
        n.style.removeProperty('display');n.style.removeProperty('opacity');
        n.style.removeProperty('pointer-events');}
      else if(now-born[id]>1800)kill(id);
    });
  },120);
  ['hashchange','popstate'].forEach(function(ev){window.addEventListener(ev,killAll,true)});
  document.addEventListener('click',function(e){
    var t=e.target&&e.target.closest?e.target.closest('a[href^="#/"],[data-td-click]'):null;
    if(t&&!/addToCart|modalAddToCart/.test(t.getAttribute('data-td-click')||''))setTimeout(killAll,30);
  },true);
  window.__td696KillToasts=killAll;
})()}catch(e){}

/* v696: نافذة تصفية — ✕ وEscape يغلقان دائمًا */
try{(function(){
  function filterNodes(){
    return Array.prototype.slice.call(document.querySelectorAll(
      '[id*="filter" i][class*="modal" i],[id*="filter" i][class*="sheet" i],[id*="filter" i][class*="drawer" i],.td-filter-modal,.filter-modal'));
  }
  function closeFilters(){
    filterNodes().forEach(function(n){
      n.classList.add('hidden');n.classList.remove('show','open','active');
      n.style.setProperty('display','none','important');
    });
    document.body.classList.remove('td-filter-open','filter-open');
  }
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeFilters()},true);
  document.addEventListener('click',function(e){
    var b=e.target&&e.target.closest?e.target.closest('button,a'):null; if(!b)return;
    var inFilter=filterNodes().some(function(n){return n.contains(b)&&getComputedStyle(n).display!=='none'});
    if(inFilter&&/^\s*[✕×x]\s*$/i.test(b.textContent||'')){e.preventDefault();closeFilters()}
  },true);
})()}catch(e){}

/* v696: كود خصم غير صالح = رسالة خطأ واضحة، لا صمت */
try{(function(){
  document.addEventListener('click',function(e){
    var b=e.target&&e.target.closest?e.target.closest('button'):null; if(!b)return;
    if(!/تطبيق|تفعيل|apply/i.test(b.textContent||''))return;
    var scope=b.closest('section,form,div')||document;
    var inp=scope.querySelector('input[id*="coupon" i],input[id*="discount" i],input[id*="promo" i],input[placeholder*="خصم"]');
    if(!inp||!inp.value.trim())return;
    setTimeout(function(){
      var applied=/خصم|discount/i.test((document.body.textContent||''))&&
        !!document.querySelector('[id*="discount" i]:not(input)');
      var msg=document.getElementById('td696CouponMsg');
      if(!msg){msg=document.createElement('div');msg.id='td696CouponMsg';
        msg.setAttribute('role','alert');
        msg.style.cssText='color:#dc2626;font-size:12px;font-weight:800;margin-top:6px';
        inp.parentNode.appendChild(msg)}
      /* إن لم يظهر أثر خصم فعلي بعد التطبيق فالكود غير صالح */
      var ok=window.__tdCouponApplied===true;
      msg.textContent=ok?'':'كود الخصم غير صالح أو منتهي الصلاحية';
      msg.style.display=ok?'none':'block';
    },600);
  },true);
})()}catch(e){}

/* v696: شريط منتج لاصق يحدث السعر مع الكمية */
try{(function(){
  function qty(){
    var q=document.querySelector('#modalQtyBar input,#modalQty,[id*="qty" i] input,.qty-val,.td-qty-val');
    var v=q?(q.value!==undefined?q.value:q.textContent):'';
    var n=parseInt(String(v).replace(/[^\d]/g,''),10);
    return n>0?n:1;
  }
  function unit(){
    var p=document.getElementById('modalPricePrimary');
    var m=p?String(p.textContent||'').replace(/,/g,'').match(/([\d.]+)\s*ل\.س/):null;
    return m?parseFloat(m[1]):0;
  }
  setInterval(function(){
    var bar=document.getElementById('tdProdStickyBar'); if(!bar)return;
    var price=bar.querySelector('#tdPsbPrice'); if(!price)return;
    var u=unit(),q=qty(); if(!u)return;
    var want=Math.round(u*q).toLocaleString('en-US')+(q>1?' ('+q+' × '+Math.round(u).toLocaleString('en-US')+')':'');
    if(price.textContent!==want)price.textContent=want;
  },300);
})()}catch(e){}
/* v698 cart sync guard — freshness, not blanket empty-block:
   local newer wins; cloud newer (incl. empty/delete from another
   device) applies normally. Local mutation time persists. */
(function(){try{
 var LS='td_cart_updated_at_v1';
 function localAt(){try{return +localStorage.getItem(LS)||0}catch(_){return 0}}
 function stamp(t){var v=String(t||Date.now());try{localStorage.setItem(LS,v);localStorage.setItem('td_cart_edited_at',v)}catch(_){}}
 var lastGood=null,userRemoveAt=0,lastSig='',lastLen=-1;
 function sig(c){try{return JSON.stringify(c)}catch(_){return ''}}
 document.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest('button,a,[data-td-click],[data-cart-del]'):null;if(!t)return;var s=[t.id||'',t.className||'',t.getAttribute&&t.getAttribute('data-td-click')||'',t.getAttribute&&t.getAttribute('data-cart-del')!==null?'cart-del':'',t.getAttribute&&t.getAttribute('aria-label')||'',t.getAttribute&&t.getAttribute('title')||'',t.textContent||''].join(' ');if(/remove|delete|clear|cart-del|حذف|إزالة|تفريغ|إفراغ/i.test(s)){userRemoveAt=Date.now();lastGood=null;stamp(userRemoveAt);try{localStorage.setItem('td_cart_cleared_at',String(userRemoveAt))}catch(_){}}},true);
 setInterval(function(){try{
  var c=window.state&&window.state.cart;if(!Array.isArray(c))return;
  var sg=sig(c);
  if(lastLen>0&&c.length<lastLen){userRemoveAt=Date.now();lastGood=null;stamp(userRemoveAt);if(!c.length){try{localStorage.setItem('td_cart_cleared_at',String(userRemoveAt))}catch(_){}}}
  lastLen=c.length;
  if(c.length){
    if(sg!==lastSig && !window.__tdRestoringSync){stamp();lastSig=sg;}
    lastGood=JSON.parse(JSON.stringify(c));return;
  }
  /* emptied: restore only if local cart was fresh/newer than wipe
     (recent local add, no manual remove). Newer cloud empty is
     accepted in __tdSetRealCart and clears lastGood there. */
  if(lastGood&&lastGood.length&&Date.now()-localAt()<120000&&Date.now()-userRemoveAt>2500&&!(+localStorage.getItem('td_cart_cleared_at')>Date.now()-120000)){
    window.state.cart=JSON.parse(JSON.stringify(lastGood));lastSig=sig(window.state.cart);
    if(typeof window.saveState==='function')try{window.saveState();}catch(_){}
    if(typeof window.updateBadges==='function')try{window.updateBadges();}catch(_){}
    if(typeof window.renderCart==='function')try{window.renderCart();}catch(_){}
  } else if(Date.now()-userRemoveAt<=2500){lastGood=null;lastSig='[]';}
 }catch(_){}},350);
 var orig=window.__tdSetRealCart;
 if(typeof orig==='function'){window.__tdSetRealCart=function(arr,cloudAt){
   try{
     var cur=window.state&&window.state.cart,la=localAt();
     var ca=(typeof cloudAt==='number')?cloudAt:((cloudAt&&+cloudAt.updatedAt)||0);
     if(ca&&ca>la){ /* cloud newer: apply as-is, empty included */
       lastGood=(Array.isArray(arr)&&arr.length)?JSON.parse(JSON.stringify(arr)):null;
       stamp(ca);lastSig=sig(arr||[]);return orig(arr);
     }
     if(Array.isArray(cur)&&cur.length&&(!Array.isArray(arr)||!arr.length)){
       /* empty cloud: block only while local fresh/newer; stale
          local accepts other-device delete */
       if(ca&&ca<=la)return;
       if(!ca&&Date.now()-la<120000)return;
       lastGood=null;stamp();lastSig='[]';return orig(arr);
     }
     if(Array.isArray(cur)&&cur.length&&Array.isArray(arr)&&arr.length&&(!ca||ca<=la)){
       var seen={},merged=[];cur.concat(arr).forEach(function(it){if(!it)return;var k=String(it.productId||it.id||'')+'|'+(it.size||'')+'|'+(it.color||'');if(seen[k])return;seen[k]=1;merged.push(it);});
       return orig(merged);
     }
   }catch(_){}
   return orig(arr);
 };}
 window.__tdCartLocalUpdatedAt=localAt;
}catch(_){}})();

/* v698: مالك زر شريط المنتج #tdPsbBtn — المسار نفسه لا الدالة.
   كسر ثانٍ: data-done قد يعلق من منتج سابق فيحوّل الزر لذهاب
   للسلة، والوكيل عبر modalAddToCartBtn يعيد دخول الحراس.
   هنا: تصفير data-done عند تبديل المنتج، وعند اكتمال المتغيرات
   إضافة مباشرة واحدة وإيقاف باقي المسار. النقص يبقى للتمييز. */
(function(){try{
 var lastPid='';
 setInterval(function(){
   var pr=window.selectedModalProduct, pid=pr?String(pr.id||''):'';
   var b=document.getElementById('tdPsbBtn');
   if(pid&&pid!==lastPid){lastPid=pid;
     if(b){b.removeAttribute('data-done');b.classList.remove('go');
       if(/إتمام/.test(b.textContent||''))b.textContent='أضف للسلة';}}
 },300);
 document.addEventListener('click',function(ev){
   var t=ev.target&&ev.target.closest?ev.target.closest('#tdPsbBtn'):null;
   if(!t||t.getAttribute('data-done')==='1')return;
   var pr=window.selectedModalProduct; if(!pr||typeof window.addToCart!=='function')return;
   function opts(list){return (Array.isArray(list)?list:[]).map(function(x){
     return String((x&&typeof x==='object')?(x.name||x.label||''):(x||'')).trim();}).filter(Boolean);}
   var sizes=opts(pr.sizes), colors=opts(pr.colors);
   var sz=window.selectedModalSize||(sizes.length===1?sizes[0]:'');
   var cl=window.selectedModalColor||(colors.length===1?colors[0]:'');
   if((sizes.length&&!sz)||(colors.length&&!cl))return; /* نقص حقيقي: التمييز يتولاه */
   ev.preventDefault();ev.stopPropagation();
   if(ev.stopImmediatePropagation)ev.stopImmediatePropagation();
   window.selectedModalSize=sz; window.selectedModalColor=cl;
   try{selectedModalSize=sz;}catch(_){}
   try{selectedModalColor=cl;}catch(_){}
   var before=(window.state&&window.state.cart||[]).length;
   window.addToCart(pr,sz);
   var after=(window.state&&window.state.cart||[]).length;
   if(after>before && typeof window.closeProductModal==='function'){
     try{window.closeProductModal();}catch(_){}}
 },true);
}catch(_){}})();

/* v701: سلة فارغة قرار + توست صادق + تلميع تقارير */
(function(){try{
  function cartLen(){try{return (window.state&&window.state.cart||[]).length}catch(_){return 0}}
  function stamp(){try{localStorage.setItem('td_cart_edited_at',String(Date.now()))}catch(_){}}
  var lastSig=null,lastIncrease=0,lastLen=cartLen();
  setInterval(function(){
    var c=(window.state&&window.state.cart)||[];
    var sig=c.map(function(i){return (i.productId||i.id)+'|'+(i.size||'')+'|'+(i.color||'')+'|'+(i.qty||i.quantity||1)}).join(',');
    if(lastSig!==null&&sig!==lastSig){stamp(); if(c.length>lastLen)lastIncrease=Date.now();
      if(c.length<lastLen){lastIncrease=0;try{localStorage.setItem('td_cart_cleared_at',String(Date.now()))}catch(_){}
        ['tdAddToast','tdMiniCartToast','trendabAddedUpsell'].forEach(function(id){var n=document.getElementById(id);if(n){n.classList.remove('show');n.style.display='none';n.style.opacity='0';n.style.pointerEvents='none';}});
        if(typeof window.showToast==='function')window.showToast(c.length?'تم حذف المنتج من السلة':'تم إفراغ السلة');}}
    lastSig=sig; lastLen=c.length;
    /* توست نجاح فقط عند زيادة فعلية حديثة */
    if(Date.now()-lastIncrease>2500){
      ['tdAddToast','tdMiniCartToast','trendabAddedUpsell'].forEach(function(id){
        var n=document.getElementById(id);
        if(n&&/تمت الإضافة|أضيف للسلة/.test(n.textContent||'')&&!/اختر/.test(n.textContent||'')){
          n.classList.remove('show'); n.style.display='none'; n.style.opacity='0'; n.style.pointerEvents='none';
        }});
    }
    /* alt صور + aria + required */
    document.querySelectorAll('img:not([alt])').forEach(function(im){im.alt='TrendAB';});
    document.querySelectorAll('.pc img,article img').forEach(function(im){
      if(!im.alt||im.alt==='TrendAB'){var card=im.closest('.pc,article');var h=card&&card.querySelector('h3');if(h)im.alt=h.textContent.trim();}});
    var g=document.getElementById('govSelect'); if(g&&!g.getAttribute('aria-label'))g.setAttribute('aria-label','المحافظة');
    var s=document.getElementById('sortSelect'); if(s&&!s.getAttribute('aria-label'))s.setAttribute('aria-label','الترتيب');
    document.querySelectorAll('input[name="phone"],input[type="tel"],#checkoutPhone,#coPhone').forEach(function(i){
      i.required=true; i.setAttribute('pattern','[0-9+\\s-]{7,15}'); i.setAttribute('inputmode','tel');});
    document.querySelectorAll('#checkoutName,#coName,input[name="name"]').forEach(function(i){i.required=true;});
    /* بانر بلا src: اخفِ الخانة */
    document.querySelectorAll('#heroSlidesTrack img,.hero16x7 img').forEach(function(im){
      /* v706: بلا src = استعد المؤجل وأظهر، لا إخفاء */
      if(!im.getAttribute('src')){var d=im.getAttribute('data-v686-hero-src'); if(d)im.src=d;}
      if(im.style.display==='none')im.style.removeProperty('display');});
  },600);
  /* رابط تتبع الطلب بالدرج فقط — لا تحت التذييل (طلب مالك) */
  function addTrack(){
    var foot=document.getElementById('storeFooter');
    if(foot)foot.querySelectorAll('[data-td699-track]').forEach(function(a){a.remove();});
    if(document.querySelector('#noonMenuDrawer [data-td699-track]'))return;
    var drawer=document.querySelector('#noonMenuDrawer,.td-drawer,aside');
    [drawer].forEach(function(host){
      if(!host||/تتبع الطلب/.test(host.textContent||''))return;
      var a=document.createElement('a');a.href='#/account';a.textContent='تتبع الطلب';
      a.addEventListener('click',function(ev){ev.preventDefault();
        if(window.openMyAccountModal)window.openMyAccountModal('orders');
        if(window.openMyOrdersWithFilter)try{window.openMyOrdersWithFilter('all');}catch(_){}
        setTimeout(function(){var inp=document.getElementById('tdLiveTrackInput');
          if(inp){try{inp.scrollIntoView({behavior:'smooth',block:'center'});}catch(_){}
            try{inp.focus();}catch(_){}}},320);});
      a.setAttribute('data-td699-track','1');
      a.style.cssText='display:block;padding:10px 14px;font-weight:800;color:inherit;text-decoration:none';
      host.appendChild(a);});
  }
  setTimeout(addTrack,1500); setInterval(addTrack,5000);
}catch(_){}})();

/* v702: شريط أخضر بكل صفحات الفئات + منتجات ظاهرة + توحيد مسار */
(function(){try{
 function routeInfo(){
  var h=decodeURIComponent(location.hash||'');
  var m=h.match(/^#\/category\/([^?]+)/); if(m)return{title:m[1]};
  m=h.match(/^#\/section\/(newest|deals|local|global)/);
  if(m)return{title:{newest:'وصل حديثاً',deals:'التخفيضات',local:'محلي سريع',global:'عالمي'}[m[1]]};
  return null;
 }
 function green(){
  var info=routeInfo(), old=document.getElementById('td702GreenBar');
  if(!info){if(old)old.remove();var _h=document.getElementById('v686PageHead');if(_h){_h.classList.remove('td706-hide-head');_h.style.removeProperty('display');}return;}
  var grid=document.getElementById('tdCatPageGrid')||document.getElementById('productGrid');
  var head=document.getElementById('v686PageHead');
  var headVisible=head&&(head.classList.contains('td706-hide-head')||head.getBoundingClientRect().height>0);
  if(!grid&&!headVisible)return;
  var cards=0;
  var m=headVisible&&/\((\d+)\)/.exec(head.textContent||'');
  if(m)cards=+m[1];
  else if(grid)cards=grid.querySelectorAll('.pc,article').length;
  if(!old){old=document.createElement('div');old.id='td702GreenBar';}
  /* v706: الشريط الأخضر مكان الترويسة الظاهرة، لا داخل شبكة مخفية */
  if(headVisible){
    if(old.nextSibling!==head)head.parentNode.insertBefore(old,head);
    head.classList.add('td706-hide-head');
  }else if(grid&&old.parentNode!==grid.parentNode){
    grid.parentNode.insertBefore(old,grid);
  }
  var html='<div><h2>'+info.title+'</h2><div class="cnt">متوفر الآن: '+cards+' منتج</div></div><a href="#/">← الرئيسية</a>';
  if(old.innerHTML!==html)old.innerHTML=html;
  /* منتجات ظاهرة دائمًا */
  grid.style.opacity='1';grid.style.visibility='visible';
  grid.querySelectorAll('.pc,article').forEach(function(c){c.style.opacity='1';c.style.visibility='visible';});
 }
 setInterval(green,700); window.addEventListener('hashchange',function(){setTimeout(green,300)});
 /* سعر قديم خارجي: إخفاء نص ليرة قديمة بالبطاقات */
 setInterval(function(){
  document.querySelectorAll('.pc,article').forEach(function(c){
   c.querySelectorAll('div,span,small').forEach(function(n){
    if(n.children.length===0&&/ل\.س قديمة/.test(n.textContent||''))n.style.display='none';});
  });
 },900);
}catch(_){}})();


/* ===== TrendAB v704 clean: canonical + alt (single source) ===== */
(function(){'use strict';
 function canonical(){try{var l=document.querySelector('link[rel="canonical"]');if(!l){l=document.createElement('link');l.rel='canonical';document.head.appendChild(l);}
  var m=location.hash.match(/#\/product\/([^/?&]+)/)||location.search.match(/[?&]product=([^&]+)/);
  var c=location.hash.match(/#\/(category|section)\/([^/?&]+)/);
  l.href=m?'https://trendab.web.app/?product='+encodeURIComponent(decodeURIComponent(m[1])):c?'https://trendab.web.app/#/'+c[1]+'/'+c[2]:'https://trendab.web.app/';}catch(e){}}
 function alts(){try{document.querySelectorAll('img:not([alt]),img[alt=""]').forEach(function(im){var card=im.closest('[class*=card],article,li');var t=card?card.querySelector('h3,h4,[class*=title],[class*=name]'):null;var v=t?t.textContent.trim().slice(0,120):'';im.alt=v||'TrendAB';});}catch(e){}}
 var run=function(){canonical();alts();};
 window.addEventListener('hashchange',run);document.addEventListener('DOMContentLoaded',run);
 try{new MutationObserver(function(){clearTimeout(window.__td704t);window.__td704t=setTimeout(alts,400);}).observe(document.documentElement,{childList:true,subtree:true});}catch(e){}
 run();
})();


/* v706: حارس بانر أخير — لا شريحة فارغة أبدًا.
   السبب: تأجيل الشريحة البعيدة كان يحذف src، فكاسح الصور المكسورة
   يحوّلها لبديل td-ph-banner الفارغ (بانر الأطفال الرابع مختفٍ).
   هنا: أي بانر بلا مصدر/بديل فارغ/مكسور يستعيد مصدره المؤجل،
   وإن فشل المصدر نفسه يأخذ صورة فئته المحلية الحقيقية. */
(function(){try{
 function fb(img){
  var sl=img.closest('#heroSlidesBar .hs,#singleHeroBannerBox');
  var s=(img.getAttribute('data-v686-alt')||'')+' '+(img.alt||'')+' '+
    (sl?(sl.getAttribute('data-action')||'')+' '+sl.textContent:'');
  if(/أطفال|اطفال|kids/i.test(s))return 'img/cat-kids.webp';
  if(/نسائ|women/i.test(s))return 'img/cat-women.webp';
  if(/رجال|men/i.test(s))return 'img/cat-men.webp';
  if(/إكسسوار|اكسسوار|حقائب/i.test(s))return 'img/cat-acc.webp';
  if(/ساعات|إلكترونيات/i.test(s))return 'img/cat-watches.webp';
  if(/تخفيض|deals/i.test(s))return 'img/cat-deals.webp';
  if(/وصل|جديد|newest/i.test(s))return 'img/cat-newest.webp';
  if(/محلي|local/i.test(s))return 'img/cat-local.webp';
  return 'img/cat-all.webp';
 }
 function guard(){
  document.querySelectorAll('#heroSlidesBar img,#singleHeroBannerBox img').forEach(function(img){
   if(img.style.display==='none')img.style.removeProperty('display');
   var src=img.getAttribute('src')||'';
   var dfr=img.getAttribute('data-v686-hero-src');
   var blank=!src||src.indexOf('data:')===0||/td-ph(-banner)?\.svg/.test(src)||/icon-192\.png/.test(src);
   var broken=!!src&&img.complete&&img.naturalWidth===0&&!img.hasAttribute('data-v686-loading');
   if(blank||broken){
     if(dfr&&src!==dfr&&!img.__td706Retried){img.__td706Retried=1;img.src=dfr;}
     else if(src!==fb(img))img.src=fb(img);
     img.classList.remove('td686-broken-img');
     var sl=img.closest('#heroSlidesBar .hs,#singleHeroBannerBox');
     if(sl)sl.classList.remove('td686-ph-slide');
   }
  });
 }
 guard(); setInterval(guard,600);
 document.addEventListener('error',function(ev){
   var img=ev.target;
   if(img&&img.tagName==='IMG'&&img.closest&&img.closest('#heroSlidesBar,#singleHeroBannerBox'))
     setTimeout(guard,30);
 },true);
}catch(_){}})();
