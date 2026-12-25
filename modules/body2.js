/* TrendAB v662 — حزمة نصوص الجسم (تعمل أثناء القراءة) */

/* ==== modules/inline-body.js ==== */
(function(){
  try {
    if (!window.__TRENDAB_SSR_STORE__) {
      var _el = document.getElementById('trendab-ssr-store');
      if (_el && _el.textContent) window.__TRENDAB_SSR_STORE__ = JSON.parse(_el.textContent);
    }
  } catch (_) {}
})();
/* TrendAB Body Init (extracted from index.html for strict CSP v507) */
window.switchAboutTab = function(tab) {
  var t = tab || 'about';
  document.querySelectorAll('#aboutStoreTabs [data-about-tab]').forEach(function(b) {
    var active = b.getAttribute('data-about-tab') === t;
    b.className = active
      ? 'py-2 px-1 rounded-xl text-[11px] font-extrabold transition text-center bg-stone-900 text-white'
      : 'py-2 px-1 rounded-xl text-[11px] font-extrabold transition text-center bg-white text-stone-700 border border-stone-200';
  });
  document.querySelectorAll('#aboutStoreModal [data-about-panel]').forEach(function(p) {
    p.classList.toggle('hidden', p.getAttribute('data-about-panel') !== t);
  });
};
;
(function(){
    var loaded = false, waiters = [];
    function flush(){
      var w = waiters; waiters = [];
      for (var i = 0; i < w.length; i++) { try { w[i](); } catch (_) {} }
    }
    function loadExtras(cb){
      if (typeof cb === 'function') {
        if (loaded && window.__tdExtrasIn) { try { cb(); } catch (_) {} return; }
        waiters.push(cb);
      }
      if (loaded) return;
      loaded = true;
      var s = document.createElement('script');
      s.src = './trendab-extras.js?v=' + (window.TD_VERSION || '609');
      s.defer = true;
      s.onload = function(){ window.__tdExtrasIn = 1; flush(); };
      s.onerror = function(){ loaded = false; waiters = []; };
      document.body.appendChild(s);
    }
    window.tdLoadExtras = loadExtras;

    /* v625: كل أزرار الكاميرا بالصفحة (الرئيسية + صفحة البحث + الأقسام) + المساعد */
    var SEL = '#visualSearchBtn,#headerVisualSearchBtn,#floatingAiBtn,#aiAssistBtn,#openAiAssistBtn,#aiPromptBubble,#tdHomeCamBtn,#tdFsCamBtn,#tdCatsCamBtn,#tdVisualFileInp';
    function ready(){ return typeof window.tdOpenVisualSearch === 'function'; }
    function camOf(e){
      var t = e.target;
      if (!t || typeof t.closest !== 'function') return null;
      return t.closest(SEL);
    }

    /* نبدأ التنزيل من أول لمسة — قبل ما يفتح منتقي الصور */
    function warm(e){ if (camOf(e)) loadExtras(); }
    document.addEventListener('pointerdown', warm, true);
    document.addEventListener('touchstart', warm, true);

    document.addEventListener('click', function(e){
      var el = camOf(e);
      if (!el) return;
      /* زر كاميرا الأقسام ينادي دالة من الملف؛ ننتظره ثم نعيد الضغطة بدل ضغطة ميتة */
      if (el.id === 'tdCatsCamBtn' && !ready() && !el.__tdCamWait) {
        el.__tdCamWait = 1;
        e.preventDefault();
        e.stopPropagation();
        loadExtras(function(){ el.__tdCamWait = 0; try { el.click(); } catch (_) {} });
        return;
      }
      loadExtras();
    }, true);

    /* شبكة أمان: لو اختار صورة قبل ما يوصل الملف، نعيد إطلاق الحدث بعد التحميل */
    document.addEventListener('change', function(e){
      var inp = e.target;
      if (!inp || inp.id !== 'tdVisualFileInp' || ready()) return;
      loadExtras(function(){
        try { if (inp.files && inp.files[0]) inp.dispatchEvent(new Event('change', { bubbles: true })); } catch (_) {}
      });
    }, true);
  })();


/* ==== modules/v630-fixes.js ==== */
/* ===== TrendAB v630 — التحديث التلقائي بالرئيسية بس + ما في رندر أثناء التمرير ===== */
(function () {
  'use strict';
  if (window.__td630) return;
  window.__td630 = 1;

  var IDS = ['tdFullSearchPage', 'allCatsModal', 'productModal', 'myAccountModal', 'aboutStoreModal', 'aiAssistModal',
    'noonMenuDrawer', 'tdShamCashModal', 'tdAliVsSheet', 'tdVisualSearchPage', 'trendabSearchResultsModal',
    'trendabFilterDrawer', 'tdLightboxModal', 'tdExtOrderModal', 'trendabAddedUpsell', 'custNotifModal'];

  function overlayOpen() {
    for (var i = 0; i < IDS.length; i++) {
      var e = document.getElementById(IDS[i]);
      if (!e) continue;
      if (e.classList.contains('open')) return true;
      var cs = getComputedStyle(e);
      if (e.classList.contains('hidden') || cs.display === 'none' || cs.visibility === 'hidden') continue;
      var r = e.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) return true;
    }
    if (document.body.classList.contains('td-checkout-open')) return true;
    return false;
  }
  window.__td630OverlayOpen = overlayOpen;

  function onHome() {
    try {
      var tab = (typeof activeTab !== 'undefined') ? activeTab : 'shop';
      return tab === 'shop' && !overlayOpen();
    } catch (_) { return false; }
  }
  window.__td630OnHome = onHome;

  /* 1) مزامنة المتجر الدورية: ما بتطبّق ولا بتعيد رسم شي إلا بالرئيسية */
  function wrapSync() {
    var orig = window.syncFromCloud;
    if (typeof orig !== 'function' || orig.__td630) return;
    var w = function () {
      if (!onHome()) { window.__td630PendingSync = 1; return Promise.resolve(); }
      return orig.apply(this, arguments);
    };
    w.__td630 = 1;
    window.syncFromCloud = w;
  }
  wrapSync();
  setTimeout(wrapSync, 1500);
  setTimeout(wrapSync, 4000);

  /* 2) لما يرجع للرئيسية، نطبّق التحديث المؤجّل مرة وحدة */
  function flush() {
    if (!window.__td630PendingSync || !onHome()) return;
    window.__td630PendingSync = 0;
    try { window.syncFromCloud && window.syncFromCloud(); } catch (_) {}
    try { window.syncStoreConfigFromCloud && window.syncStoreConfigFromCloud(); } catch (_) {}
  }
  document.addEventListener('click', function () { setTimeout(flush, 450); }, true);
  window.addEventListener('popstate', function () { setTimeout(flush, 550); });
  setInterval(flush, 6000);
})();


/* ==== modules/v631-refresh.js ==== */
/* ===== TrendAB v631 — سحب-للتحديث + اسم TrendAB وقت التحميل + بلاسهولدر صور ثابت =====
   إضافي بالكامل: ما بيلمس أي ملف قديم. بيتركّب بسطر <script> واحد.
   1) سحب الصفحة من فوق (لما تكون فعلياً بأعلى الصفحة) = سبينر دائري ناعم بينزل مع الإيد،
      وعلى الفلتة تحديث حقيقي وسريع (طلب store.json واحد + إعادة رسم) بلا إعادة تحميل الصفحة.
   2) وقت التحميل: اسم TrendAB رمادي نابض بمكان واحد بالشاشة.
   3) على صور المنتجات قبل ما تحمل: نفس الاسم رمادي ثابت، بلا نبض وبلا وميض، والصورة تطلع فوقه.
   ممنوع أي رسالة فشل ظاهرة للمستخدم. */
(function () {
  'use strict';
  if (window.__td631) return;
  window.__td631 = 1;

  var THRESHOLD = 58;      // مسافة السحب اللي بتفعّل التحديث (بكسل)
  var MAXPULL = 112;       // أقصى نزول للسبينر
  var MIN_SPIN = 460;      // أقل مدة دوران عند التحديث (ms) لتبقى الحركة محسوسة
  var MAX_SPIN = 3200;     // سقف الأمان (ms)

  var HOSTS = '.pc-img, .pc-img-wrap, .td-deal-card-img, .td-deal-hero-img';

  function isDark() {
    try {
      return document.documentElement.getAttribute('data-theme') === 'dark' ||
        document.body.classList.contains('dark');
    } catch (e) { return false; }
  }

  /* ---------------- 1) الستايل ---------------- */
  function injectCSS() {
    if (document.getElementById('td631css')) return;
    var st = document.createElement('style');
    st.id = 'td631css';
    st.textContent = [
      /* السحب الأصلي للمتصفح ما يشتغل — عنا واحد أنظف */
      'html{overscroll-behavior-y:contain}',

      /* ---- بلاسهولدر الصور: اسم TrendAB رمادي ثابت، بلا نبض وبلا وميض ---- */
      '.td631-host{position:relative;z-index:0}',
      '.pc-img::before,.pc-img-wrap::before,.td-deal-card-img::before,.td-deal-hero-img::before{content:none !important;animation:none !important;display:none !important}',
      '.pc-img.td-shimmer-host,.pc-img-wrap.td-shimmer-host,.td-deal-card-img.td-shimmer-host,.td-deal-hero-img.td-shimmer-host{animation:none !important;background:#f3f4f6 !important}',
      '.pc-img.td-shimmer-host::after,.pc-img-wrap.td-shimmer-host::after,.td-deal-card-img.td-shimmer-host::after,.td-deal-hero-img.td-shimmer-host::after{content:none !important;animation:none !important;display:none !important}',
      '.td631-ph{position:absolute;inset:0;z-index:-1;display:flex;align-items:center;justify-content:center;',
      'background:#f3f4f6;color:#c3cad1;font-family:Cairo,system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;',
      'font-size:12.5px;font-weight:800;letter-spacing:.02em;line-height:1;pointer-events:none;',
      'opacity:1;transition:opacity .24s ease}',
      '.td631-ph.off{opacity:0}',
      '.td631-host.td631-broken > img{opacity:0 !important;visibility:hidden !important;color:transparent !important;font-size:0 !important}',
      'html[data-theme="dark"] .td631-ph,body.dark .td631-ph{background:#141b21;color:#55636f}',
      'html[data-theme="dark"] .pc-img.td-shimmer-host,html[data-theme="dark"] .pc-img-wrap.td-shimmer-host,',
      'html[data-theme="dark"] .td-deal-card-img.td-shimmer-host,html[data-theme="dark"] .td-deal-hero-img.td-shimmer-host,',
      'body.dark .pc-img.td-shimmer-host,body.dark .pc-img-wrap.td-shimmer-host,',
      'body.dark .td-deal-card-img.td-shimmer-host,body.dark .td-deal-hero-img.td-shimmer-host{background:#141b21 !important}',

      /* ---- اسم TrendAB النابض وقت تحميل الصفحة ---- */
      '#td631boot{position:fixed;left:0;right:0;top:0;bottom:0;z-index:60;display:flex;align-items:center;',
      'justify-content:center;pointer-events:none;opacity:0;transition:opacity .3s ease;background:#fff}',
      'html[data-theme="dark"] #td631boot,body.dark #td631boot{background:#0b0f13}',
      '#td631boot.on{opacity:1}',
      '#td631boot b{font-family:Cairo,system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;font-weight:800;',
      'font-size:23px;letter-spacing:.02em;color:#bcc3ca;animation:td631pulse 1.25s ease-in-out infinite}',
      'html[data-theme="dark"] #td631boot b,body.dark #td631boot b{color:#4b5761}',
      '@keyframes td631pulse{0%,100%{opacity:.32}50%{opacity:1}}',

      /* ---- سبينر السحب ---- */
      '#td631ptr{position:fixed;left:50%;top:0;width:44px;height:44px;border-radius:50%;background:#fff;',
      'box-shadow:0 8px 22px rgba(15,23,42,.16),0 0 0 1px rgba(15,23,42,.05);display:flex;align-items:center;justify-content:center;',
      'z-index:70;opacity:0;pointer-events:none;will-change:transform,opacity;',
      'transform:translate3d(-50%,-46px,0);transition:opacity .16s ease}',
      '#td631ptr i{display:block;width:22px;height:22px;border-radius:50%;box-sizing:border-box;',
      'border:3px solid #e6ebe9;border-top-color:#0f766e;will-change:transform}',
      '#td631ptr.run i{animation:td631spin .78s linear infinite}',
      '#td631ptr.back{transition:transform .28s cubic-bezier(.22,.9,.28,1),opacity .2s ease}',
      'html[data-theme="dark"] #td631ptr,body.dark #td631ptr{background:#1c2a28;box-shadow:0 10px 24px rgba(0,0,0,.6),0 0 0 1px rgba(94,234,212,.16)}',
      'html[data-theme="dark"] #td631ptr i,body.dark #td631ptr i{border-color:#26332f;border-top-color:#5eead4}',
      '@keyframes td631spin{to{transform:rotate(360deg)}}'
    ].join('');
    (document.head || document.documentElement).appendChild(st);
  }

  /* ---------------- 2) بلاسهولدر الصور ---------------- */
  function dec(box) {
    if (!box || box.__td631) return;
    var img = box.querySelector('img');
    if (!img) return;
    box.__td631 = 1;
    try { box.classList.add('td631-host'); } catch (e) { return; }
    // الكرت ممكن يكون نسخة من كرت تاني (الرئيسية بتستنسخ الكروت) — منستعمل البلاسهولدر الموجود
    var ph = null;
    for (var k = 0; k < box.children.length; k++) {
      var ch = box.children[k];
      if (ch && ch.classList && ch.classList.contains('td631-ph')) { ph = ch; break; }
    }
    if (ph) {
      ph.classList.remove('off');
      ph.__off = 0;
      try { box.insertBefore(ph, box.firstChild); } catch (e) {}
    } else {
      ph = document.createElement('span');
      ph.className = 'td631-ph';
      ph.setAttribute('aria-hidden', 'true');
      ph.textContent = 'TrendAB';
      try { box.insertBefore(ph, box.firstChild); } catch (e) { return; }
    }

    var out = function () { ph.classList.add('off'); };
    var broken = function () {
      // صورة مكسورة: منترك الاسم ظاهر بدل مربّع فاضي ونص alt
      try { box.classList.add('td631-broken'); } catch (e) {}
    };
    if (img.complete) {
      if (img.naturalWidth > 0) { out(); return; }
      broken();
    }
    img.addEventListener('load', function () {
      if (img.naturalWidth > 0) { try { box.classList.remove('td631-broken'); } catch (e) {} out(); }
      else broken();
    });
    img.addEventListener('error', broken);
    setTimeout(function () {
      if (!box.classList.contains('td631-broken')) out();
    }, 9000);
    box.__td631Ph = ph;
  }

  function scan(root) {
    var base = root && root.querySelectorAll ? root : document;
    try {
      if (base.nodeType === 1 && base.matches && base.matches(HOSTS)) dec(base);
      var list = base.querySelectorAll(HOSTS);
      for (var i = 0; i < list.length; i++) dec(list[i]);
    } catch (e) {}
  }

  // صورة بتبدّل مصدرها (لون تاني/نسخة تانية): منرجّع الاسم يظهر لحد ما تحمل
  var attrQueued = 0;
  function queueAttr(nodes) {
    if (attrQueued) return;
    attrQueued = 1;
    requestAnimationFrame(function () {
      attrQueued = 0;
      for (var i = 0; i < nodes.length; i++) {
        var im = nodes[i];
        if (!im || im.tagName !== 'IMG') continue;
        var host = im.closest ? im.closest('.td631-host') : null;
        if (!host || !host.__td631Ph) continue;
        if (im.complete && im.naturalWidth > 0) continue;
        try { host.classList.remove('td631-broken'); } catch (e) {}
        host.__td631Ph.classList.remove('off');
      }
    });
  }

  var scanQueued = 0;
  function queueScan(nodes) {
    if (scanQueued) return;
    scanQueued = 1;
    requestAnimationFrame(function () {
      scanQueued = 0;
      if (nodes && nodes.length) {
        for (var i = 0; i < nodes.length; i++) {
          var n = nodes[i];
          if (n && n.nodeType === 1) scan(n);
        }
      } else scan(document);
    });
  }

  function watchImages() {
    try {
      var mo = new MutationObserver(function (muts) {
        var added = [], attrs = [];
        for (var i = 0; i < muts.length; i++) {
          var m = muts[i];
          if (m.type === 'attributes') { attrs.push(m.target); continue; }
          var an = m.addedNodes;
          for (var j = 0; j < an.length; j++) if (an[j].nodeType === 1) added.push(an[j]);
        }
        if (added.length) queueScan(added);
        if (attrs.length) queueAttr(attrs);
      });
      mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'data-src'] });
    } catch (e) {}
    scan(document);
    setTimeout(function () { scan(document); }, 400);
    setTimeout(function () { scan(document); }, 1500);
    setTimeout(function () { scan(document); }, 4000);
  }

  /* ---------------- 3) اسم TrendAB النابض وقت التحميل ---------------- */
  function bootWord() {
    if (document.getElementById('td631boot')) return;
    var el = document.createElement('div');
    el.id = 'td631boot';
    el.setAttribute('aria-hidden', 'true');
    var b = document.createElement('b');
    b.textContent = 'TrendAB';
    el.appendChild(b);
    try { document.body.appendChild(el); } catch (e) { return; }

    var t0 = Date.now();
    // ما منطلّع الاسم إلا إذا التحميل فعلاً تأخّر — عشان ما يصير وميض عالتحميل السريع
    setTimeout(function () {
      var ready = 0;
      try { ready = (window.state && window.state.products && window.state.products.length) ? 1 : 0; } catch (e) {}
      if (!ready && !stopped) el.classList.add('on');
    }, 260);
    var stopped = 0;
    function stop() {
      if (stopped) return;
      stopped = 1;
      clearInterval(iv);
      el.classList.remove('on');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 300);
    }
    var iv = setInterval(function () {
      var ready = 0;
      try {
        ready = (window.state && window.state.products && window.state.products.length) ? 1 : 0;
      } catch (e) {}
      if (!ready) {
        try { ready = document.querySelector('#productGrid .pc') ? 1 : 0; } catch (e) {}
      }
      if (ready || Date.now() - t0 > 4200) stop();
    }, 140);
    window.__td631BootStop = stop;
  }

  /* ---------------- 4) سحب-للتحديث ---------------- */
  var ptr = { el: null, ring: null, content: null, active: 0, decided: 0, busy: 0, y0: 0, x0: 0, off: 0 };
  var HOLD = 66;          // فراغ التحديث وقت الدوران

  function atTop() {
    try {
      var se = document.scrollingElement || document.documentElement;
      var y = (typeof window.scrollY === 'number') ? window.scrollY : (se ? se.scrollTop : 0);
      return (y || 0) <= 0;
    } catch (e) { return false; }
  }

  /* v649: السحب للتحديث بالرئيسية بس */
  function onHomeTab() {
    try {
      var el = document.querySelector('.tab-panel.active');
      var id = el ? (el.id || '') : '';
      if (id !== 'tab-shop') return false;
      if (typeof window.__td630OnHome === 'function' && !window.__td630OnHome()) return false;
      return true;
    } catch (e) { return false; }
  }

  function blocked() {
    try { if (window.__td630OverlayOpen && window.__td630OverlayOpen()) return true; } catch (e) {}
    try { if (document.body.classList.contains('td-checkout-open')) return true; } catch (e) {}
    if (!onHomeTab()) return true;
    return false;
  }

  // المحتوى اللي بينزل مع الإيد (كل شي تحت الهيدر — الهيدر والبارات السفلية ما بيتحركوا)
  function contentEl() {
    if (ptr.content && document.body.contains(ptr.content)) return ptr.content;
    var c = null;
    try { c = document.querySelector('main'); } catch (e) {}
    if (!c) {
      try {
        var hd = document.querySelector('header');
        var n = hd ? hd.nextElementSibling : null;
        while (n && n.tagName === 'SCRIPT') n = n.nextElementSibling;
        c = n;
      } catch (e) {}
    }
    ptr.content = c;
    return c;
  }

  function moveContent(v, smooth) {
    var c = contentEl();
    if (!c) return;
    /* v649: ممنوع أي transform على main برّا الرئيسية — transform بيكسر position:fixed
       لكل عنصر جوّاته (شريط السلة الطاير). */
    if (!onHomeTab()) {
      try { c.style.transition = ''; c.style.transform = ''; c.style.willChange = ''; } catch (e) {}
      return;
    }
    try {
      if (smooth) {
        c.style.transition = 'transform .3s cubic-bezier(.22,.9,.28,1)';
        c.style.transform = 'translate3d(0,' + v + 'px,0)';
        setTimeout(function () {
          if (c) { c.style.transition = ''; c.style.transform = ''; c.style.willChange = ''; }
        }, 340);
      } else {
        c.style.transition = 'none';
        c.style.willChange = 'transform';
        c.style.transform = 'translate3d(0,' + v + 'px,0)';
      }
    } catch (e) {}
  }

  function buildPtr() {
    if (ptr.el) return ptr.el;
    var el = document.createElement('div');
    el.id = 'td631ptr';
    el.setAttribute('aria-hidden', 'true');
    var i = document.createElement('i');
    el.appendChild(i);
    document.body.appendChild(el);
    ptr.el = el; ptr.ring = i;
    return el;
  }

  function headOffset() {
    var h = 0;
    try {
      var hd = document.querySelector('header');
      if (hd) {
        var r = hd.getBoundingClientRect();
        if (r.height > 0 && r.height < 260) h = Math.max(0, r.bottom);
      }
    } catch (e) {}
    return h;
  }

  function setOff(v) {
    ptr.off = v;
    moveContent(v, false);
    var p = Math.min(1, v / THRESHOLD);
    var center = headOffset() + Math.max(v / 2, 24);
    ptr.el.style.opacity = String(Math.min(1, p * 1.2));
    ptr.el.style.transform = 'translate3d(-50%,' + (center - 22) + 'px,0) scale(' + (0.84 + 0.16 * p) + ')';
    if (!ptr.busy) ptr.ring.style.transform = 'rotate(' + (v * 3.2) + 'deg)';
  }

  function reset(smooth) {
    ptr.active = 0; ptr.decided = 0; ptr.busy = 0;
    /* v649: نضمن ما يضل ولا transform معلّق على main بأي مسار */
    try {
      var _c = contentEl();
      if (_c) { _c.style.transition = ''; _c.style.transform = ''; _c.style.willChange = ''; }
    } catch (e) {}
    if (!ptr.el) { moveContent(0, smooth); return; }
    var el = ptr.el;
    el.classList.remove('run');
    // بيختفي بمكانه (ما بيطلع فوق الهيدر) والفراغ بيسكّر تحته
    el.style.transition = 'opacity .18s ease';
    el.style.opacity = '0';
    setTimeout(function () {
      if (!el) return;
      el.style.transition = '';
      el.style.transform = 'translate3d(-50%,-46px,0)';
    }, 220);
    if (ptr.ring) ptr.ring.style.transform = 'rotate(0deg)';
    ptr.off = 0;
    moveContent(0, smooth);
  }

  function realRefresh(done) {
    var finished = 0;
    var finish = function () {
      if (finished) return;
      finished = 1;
      done();
    };
    var p = null;
    try {
      if (typeof window.syncFromCloud === 'function') p = window.syncFromCloud();
    } catch (e) {}
    Promise.resolve(p).then(function () {
      try {
        if (typeof window.syncStoreConfigFromCloud === 'function') return window.syncStoreConfigFromCloud();
      } catch (e) {}
    }).then(function () {
      try {
        var home = !window.__td630OnHome || window.__td630OnHome();
        if (home && typeof window.renderShop === 'function') window.renderShop();
      } catch (e) {}
      finish();
    }).catch(function () { finish(); });
    setTimeout(finish, MAX_SPIN);
  }

  function trigger() {
    if (ptr.busy) return;
    ptr.busy = 1;
    var t0 = Date.now();
    buildPtr();
    // الفراغ يبقى مفتوح والسبينر جوّاته
    moveContent(HOLD, false);
    ptr.el.classList.add('run');
    ptr.el.style.opacity = '1';
    ptr.el.style.transform = 'translate3d(-50%,' + (headOffset() + HOLD / 2 - 22) + 'px,0) scale(1)';
    realRefresh(function () {
      var left = MIN_SPIN - (Date.now() - t0);
      setTimeout(function () {
        if (ptr.el) ptr.el.classList.remove('run');
        reset(true);
        ptr.busy = 0;
      }, Math.max(0, left));
    });
  }

  function onStart(e) {
    if (ptr.busy) return;
    if (!e.touches || e.touches.length !== 1) { ptr.active = 0; return; }
    if (!atTop() || blocked()) { ptr.active = 0; return; }
    ptr.active = 1; ptr.decided = 0; ptr.off = 0;
    ptr.y0 = e.touches[0].clientY;
    ptr.x0 = e.touches[0].clientX;
    buildPtr();
    ptr.el.style.transition = 'none';
    ptr.el.style.opacity = '0';
    ptr.el.style.transform = 'translate3d(-50%,-46px,0)';
    if (ptr.ring) ptr.ring.style.transform = 'rotate(0deg)';
  }

  function onMove(e) {
    if (!ptr.active || ptr.busy) return;
    if (!e.touches || e.touches.length !== 1) { reset(false); return; }
    var dy = e.touches[0].clientY - ptr.y0;
    var dx = e.touches[0].clientX - ptr.x0;
    if (!ptr.decided) {
      if (Math.abs(dy) < 7 && Math.abs(dx) < 7) return;
      // لازم سحب لتحت، عمودي، وإنت فعلياً بأعلى الصفحة — وإلا ما منتدخّل أبداً
      if (dy <= 0 || Math.abs(dx) > Math.abs(dy) || !atTop()) { ptr.active = 0; return; }
      ptr.decided = 1;
    }
    if (e.cancelable) { try { e.preventDefault(); } catch (er) {} }
    var off = dy * 0.55;
    if (off > MAXPULL) off = MAXPULL + (off - MAXPULL) * 0.12;
    if (off > MAXPULL + 16) off = MAXPULL + 16;
    setOff(off);
  }

  function onEnd() {
    if (!ptr.active) return;
    if (!ptr.decided) { ptr.active = 0; return; }
    var off = ptr.off;
    ptr.active = 0; ptr.decided = 0;
    if (off >= THRESHOLD) trigger();
    else reset(true);
  }

  /* ---------------- 5) تهدئة التحديث القديم (سحب 95px) عشان ما يتكرّر بصمت ---------------- */
  // الموقع فيه سحب-لتحديث قديم بيطلّع شريط أسود «جارٍ تحديث المتجر» وبينادي syncFromCloud.
  // منخلّي التحديث واحد بس: منمنع تكرار الطلب، ومنشيل الشريط الأسود (السبينر بيوصّل الفكرة أنظف).
  function quietOld() {
    var orig = window.syncFromCloud;
    if (typeof orig === 'function' && !orig.__td631) {
      var last = 0, inflight = null;
      var w = function () {
        var now = Date.now();
        if (inflight && now - last < 1400) return inflight;
        last = now;
        try { inflight = Promise.resolve(orig.apply(this, arguments)); }
        catch (e) { inflight = Promise.resolve(); }
        return inflight;
      };
      w.__td631 = 1;
      window.syncFromCloud = w;
    }
    var st = window.showToast;
    if (typeof st === 'function' && !st.__td631) {
      var q = function (msg) {
        try {
          var s = String(msg == null ? '' : msg);
          if (s.indexOf('تحديث المتجر') !== -1) return;
        } catch (e) {}
        return st.apply(this, arguments);
      };
      q.__td631 = 1;
      window.showToast = q;
    }
  }

  /* ---------------- تشغيل ---------------- */
  function start() {
    injectCSS();
    quietOld();
    setTimeout(quietOld, 1200);
    setTimeout(quietOld, 3500);
    bootWord();
    watchImages();
    try {
      document.addEventListener('touchstart', onStart, { passive: true, capture: true });
      document.addEventListener('touchmove', onMove, { passive: false, capture: true });
      document.addEventListener('touchend', onEnd, { passive: true, capture: true });
      document.addEventListener('touchcancel', function () { if (ptr.active) reset(true); }, { passive: true, capture: true });
    } catch (e) {}
    // تحديث يدوي متاح برمجياً (للاختبار وللتطبيق لاحقاً)
    window.__td631Pull = function () { trigger(); };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

