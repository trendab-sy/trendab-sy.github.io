/* v676 — تأكيد الإضافة للسلة + شريط سلة ثابت بصفحة المنتج + شاشة لا يوجد اتصال + قفل مقاسات الطيّة */
(function () {
  'use strict';
  if (window.__v676) return;
  window.__v676 = 1;
  var doc = document;
  function el(id) { return doc.getElementById(id); }
  function cartQty() {
    try { var c = (window.state && window.state.cart) || []; return c.reduce(function (n, i) { return n + (Number(i && i.qty) || 1); }, 0); } catch (e) { return 0; }
  }

  /* ---------- 1. تأكيد الإضافة للسلة ---------- */
  var tEl = null, tTimer = null;
  function addToast(msg, isOff) {
    if (!tEl) { tEl = doc.createElement('div'); tEl.id = 'tdAddToast'; doc.body.appendChild(tEl); }
    tEl.textContent = msg;
    tEl.className = 'show' + (isOff ? ' off' : '');
    clearTimeout(tTimer);
    tTimer = setTimeout(function () { tEl.className = isOff ? 'off' : ''; }, 700);
  }
  function pulseBadge() {
    ['cartBadge', 'hdrDesktopCartBadge'].forEach(function (id) {
      var b = el(id); if (!b) return;
      b.classList.remove('td-badge-pulse');
      void b.offsetWidth;
      b.classList.add('td-badge-pulse');
      setTimeout(function () { b.classList.remove('td-badge-pulse'); }, 700);
    });
  }
  var lastAddBtn = null;
  doc.addEventListener('click', function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest('#modalAddToCartBtn,.td-add,[data-td-click="addToCart"]') : null;
    if (t) lastAddBtn = t;
  }, true);

  function flashAdded() {
    var b = lastAddBtn;
    if (b && doc.contains(b)) {
      if (!b.__tdOrig) { b.__tdOrig = { html: b.innerHTML, bg: b.style.backgroundColor, color: b.style.color }; }
      b.classList.add('td-added-flash');
      b.textContent = 'أضيف ✓';
      setTimeout(function () {
        b.classList.remove('td-added-flash');
        if (b.__tdOrig) { b.innerHTML = b.__tdOrig.html; b.style.backgroundColor = b.__tdOrig.bg; b.style.color = b.__tdOrig.color; delete b.__tdOrig; }
      }, 2000);
    }
    pulseBadge();
    if (!navigator.onLine) { addToast('لا يوجد اتصال · حُفظت في السلة على جهازك', true); }
    else { addToast('تمت الإضافة للسلة'); }
    setStickyDone();
  }

  /* ---------- 2. شريط السلة الثابت بصفحة المنتج ---------- */
  var bar = null, modalWasOpen = false;
  function buildBar() {
    if (bar) return bar;
    bar = doc.createElement('div');
    bar.id = 'tdProdStickyBar';
    bar.innerHTML = '<div class="td-psb-price"><b id="tdPsbPrice">—</b><small>ل.س · الدفع عند الاستلام</small></div>' +
                    '<button type="button" id="tdPsbBtn">أضف للسلة</button>';
    doc.body.appendChild(bar);
    bar.querySelector('#tdPsbBtn').addEventListener('click', function () {
      if (this.getAttribute('data-done') === '1') {
        try { if (typeof window.closeProductModal === 'function') window.closeProductModal(); } catch (e) {}
        try { if (typeof window.switchTab === 'function') window.switchTab('cart'); } catch (e) {}
        return;
      }
      var b = el('modalAddToCartBtn');
      if (b) b.click();
    });
    return bar;
  }
  function setStickyDone() {
    if (!bar) return;
    var b = bar.querySelector('#tdPsbBtn'); if (!b) return;
    b.setAttribute('data-done', '1'); b.classList.add('go'); b.textContent = 'إتمام الطلب';
  }
  function resetSticky() {
    if (!bar) return;
    var b = bar.querySelector('#tdPsbBtn'); if (!b) return;
    b.removeAttribute('data-done'); b.classList.remove('go'); b.textContent = 'أضف للسلة';
  }
  function modalOpen() {
    var m = el('productModal'); if (!m) return false;
    var cs = getComputedStyle(m);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    return m.getBoundingClientRect().height > 40;
  }
  function syncModal() {
    var open = modalOpen();
    if (open) {
      buildBar();
      var p = el('modalPricePrimary');
      var pe = bar.querySelector('#tdPsbPrice');
      var txt = p ? String(p.textContent || '').trim() : '';
      if (pe && txt && pe.textContent !== txt) pe.textContent = txt;
      var sm = bar.querySelector('.td-psb-price small');
      if (sm) { var sl = selLine(); if (sm.textContent !== sl) sm.textContent = sl; }
      if (!modalWasOpen) {
        resetSticky();
        bar.classList.add('on');
        try {
          var sc = el('productModal').querySelector('[class*="overflow-y-auto"]');
          if (sc) sc.style.paddingBottom = '76px';
        } catch (e) {}
      }
    } else if (modalWasOpen && bar) {
      bar.classList.remove('on'); resetSticky();
    }
    modalWasOpen = open;
  }

  /* ---------- 3. شاشة لا يوجد اتصال ---------- */
  var offEl = null;
  function buildOffline() {
    if (offEl) return offEl;
    offEl = doc.createElement('div');
    offEl.id = 'tdOfflineScreen';
    offEl.innerHTML = '<div class="td-off-ico"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
      '<line x1="2" y1="2" x2="22" y2="22"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M2 8.8a15 15 0 0 1 4.2-2.5"/>' +
      '<path d="M10.7 5.1A15 15 0 0 1 22 8.8"/><path d="M5 12.6a10 10 0 0 1 3.3-1.7"/><path d="M15.7 10.9a10 10 0 0 1 3.3 1.7"/>' +
      '<line x1="12" y1="20" x2="12.01" y2="20"/></svg></div>' +
      '<h2>لا يوجد اتصال</h2><p>تحقّق من اتصالك بالإنترنت ثم أعد المحاولة.</p>' +
      '<button type="button" id="tdOfflineRetry">إعادة المحاولة</button>';
    doc.body.appendChild(offEl);
    offEl.querySelector('#tdOfflineRetry').addEventListener('click', function () {
      var btn = this;
      btn.textContent = '...جارٍ المحاولة';
      var done = function (ok) {
        if (ok) { location.reload(); }
        else { btn.textContent = 'ما زال بلا اتصال — إعادة المحاولة'; }
      };
      if (!navigator.onLine) { done(false); return; }
      var settled = false;
      var finish = function (ok) { if (settled) return; settled = true; done(ok); };
      setTimeout(function () { finish(false); }, 4000);
      try {
        fetch(location.href, { method: 'HEAD', cache: 'no-store' }).then(function (r) { finish(!!r); }).catch(function () { finish(false); });
      } catch (e) { finish(false); }
    });
    return offEl;
  }
  function syncNet() {
    if (!navigator.onLine) { buildOffline().classList.add('on'); }
    else if (offEl) { offEl.classList.remove('on'); }
  }
  window.addEventListener('offline', function () { setTimeout(syncNet, 60); });
  window.addEventListener('online', function () { setTimeout(syncNet, 60); });
  if (!navigator.onLine) setTimeout(syncNet, 400);

  /* ---------- 4. قفل مقاسات الطيّة: قسم التخفيضات ---------- */
  (function pollDeals(t) {
    var row = el('noonDealsRow');
    if (row && row.children.length) { doc.body.classList.add('td-deals-ready'); return; }
    if (t > 4000) { doc.body.classList.add('td-deals-ready'); return; }
    setTimeout(function () { pollDeals(t + 200); }, 200);
  })(0);


  /* ---------- 4. حجز أبعاد كل صورة منتج ---------- */
  function reserveImgs() {
    var list = doc.querySelectorAll('.pc-img img, #tdCatPageGrid img, .td-deals-row img, #productGrid .td-skel-card img');
    for (var i = 0; i < list.length; i++) {
      var im = list[i];
      if (im.__tdRes) continue;
      im.__tdRes = 1;
      var ar = im.style.aspectRatio;
      if (!ar) {
        var w = Number(im.getAttribute('width')), h = Number(im.getAttribute('height'));
        ar = (w && h) ? (w + ' / ' + h) : '4 / 5';
        im.style.aspectRatio = ar;
      }
      im.style.width = '100%'; im.style.height = '100%'; im.style.objectFit = 'cover'; im.style.display = 'block';
    }
  }
  setInterval(reserveImgs, 600);
  setTimeout(reserveImgs, 400);

  /* ---------- 5. طبقات الواجهة (إخفاء الأزرار العائمة) ---------- */
  function syncChrome() {
    var m = el('productModal');
    var mo = !!(m && getComputedStyle(m).display !== 'none' && m.getBoundingClientRect().height > 40);
    doc.body.classList.toggle('td-modal-open', mo);
    var c = el('tab-cart');
    doc.body.classList.toggle('td-cart-open', !!(c && c.classList.contains('active')));
  }
  setInterval(syncChrome, 500);

  /* ---------- 6. نكزة 10ms عند الإضافة ---------- */
  doc.addEventListener('click', function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest('#modalAddToCartBtn,.td-add') : null;
    if (t && navigator.vibrate) { try { navigator.vibrate(10); } catch (e) {} }
  }, true);


  /* ---------- نظام الحركة: دخول الكروت بتتابع 30ms (بحد أقصى 300ms) ---------- */
  var cardCounts = { productGrid: 0, tdCatPageGrid: 0 };
  function staggerCards() {
    Object.keys(cardCounts).forEach(function (gid) {
      var g = el(gid); if (!g) return;
      var cards = g.querySelectorAll('.pc');
      var prev = cardCounts[gid] || 0;
      if (cards.length === prev) return;
      cardCounts[gid] = cards.length;
      for (var i = prev; i < cards.length && i < prev + 12; i++) {
        var c = cards[i];
        if (!c || c.getAttribute('data-td-in')) continue;
        c.setAttribute('data-td-in', '1');
        c.style.animation = 'tdCardIn 240ms var(--td-ease) both';
        c.style.animationDelay = Math.min((i - prev) * 30, 300) + 'ms';
      }
    });
  }
  setInterval(staggerCards, 700);


  /* ---------- حارس المقاس (souqaz): يمنع الإضافة ويقول اختر المقاس أولاً ---------- */
  function guardMsg(msg) {
    if (!tEl) { tEl = doc.createElement('div'); tEl.id = 'tdAddToast'; doc.body.appendChild(tEl); }
    tEl.textContent = msg;
    tEl.className = 'show off';
    clearTimeout(tTimer);
    tTimer = setTimeout(function () { tEl.className = 'off'; }, 1400);
    var row = doc.querySelector('#modalSizesRow, .modal-sz-btn');
    if (row) {
      var box = row.closest ? (row.closest('[id*="Size"], [class*="size"]') || row) : row;
      try { box.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
      box.style.animation = 'none'; void box.offsetWidth;
      box.style.animation = 'tdShake 220ms ease-in-out 1';
    }
  }
  function needsSize() {
    var btns = doc.querySelectorAll('.modal-sz-btn');
    if (!btns.length) return false;
    return !(window.selectedModalSize || '');
  }
  doc.addEventListener('click', function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest('#modalAddToCartBtn,#tdPsbBtn') : null;
    if (!t) return;
    if (t.id === 'tdPsbBtn' && t.getAttribute('data-done') === '1') return;
    if (needsSize()) {
      ev.preventDefault(); ev.stopPropagation();
      if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
      guardMsg('اختر المقاس أولاً');
    }
  }, true);

  /* ---------- الشريط الثابت يعرض المقاس واللون المختارين ---------- */
  function selLine() {
    var sz = window.selectedModalSize || '';
    var cl = window.selectedModalColor || '';
    if (sz && cl) return 'المقاس: ' + sz + ' · اللون: ' + cl;
    if (sz) return 'المقاس: ' + sz;
    if (cl) return 'اللون: ' + cl;
    return 'اختر المقاس أولاً';
  }


  /* ---------- v677: سكيليتون صفوف ثابت عند تبديل التصنيف ---------- */
  function skelCard() {
    return '<div class="td-skel-card"><div class="td-skel-img"></div><div class="td-skel-line w70"></div><div class="td-skel-line w45"></div></div>';
  }
  function paintRowSkeleton() {
    var g = el('productGrid'); if (!g) return false;
    if (g.querySelector('.pc')) return false;
    g.innerHTML = '<div class="td-row-skel">' + skelCard() + skelCard() + skelCard() + skelCard() + '</div>';
    return true;
  }
  doc.addEventListener('click', function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest('.td-rail-item,[data-shein-tab],#subCategoryChips button') : null;
    if (!t) return;
    setTimeout(function () {
      if (paintRowSkeleton()) {
        var tries = 0;
        var iv = setInterval(function () {
          tries++;
          var g = el('productGrid');
          if (!g) { clearInterval(iv); return; }
          if (g.querySelector('.pc') || tries > 20) { clearInterval(iv); if (tries > 20) { var r = g.querySelector('.td-row-skel'); if (r) r.remove(); } }
        }, 250);
      }
    }, 60);
  }, true);


  /* ---------- v678: تصغير DOM — كروت محدودة + تأجيل أقسام تحت الطيّة ---------- */
  var KEEP_CARDS = 6;
  var gridStash = null, gridSig = '';
  function gridSignature(g) {
    var cards = g.querySelectorAll('.pc');
    var first = cards[0] ? (cards[0].getAttribute('data-pid') || '') : '';
    var total = 0;
    try { total = (window.state && window.state.products) ? window.state.products.length : 0; } catch (e) {}
    return first + '|' + total;
  }
  function capGrid() {
    var g = el('productGrid'); if (!g) return;
    if (g.__tdH > 0 && !g.style.minHeight) g.style.minHeight = g.__tdH + 'px';
    var cards = [].slice.call(g.querySelectorAll('.pc'));
    if (cards.length <= KEEP_CARDS) return;
    var sig = gridSignature(g);
    if (sig === gridSig) return;         /* already capped with this content */
    var docBefore = document.body.scrollHeight;
    var keep = cards.slice(0, KEEP_CARDS).map(function (c) { return c.outerHTML; }).join('');
    var rest = cards.slice(KEEP_CARDS).map(function (c) { return c.outerHTML; }).join('');
    gridStash = { keep: keep, rest: rest, shown: 0 };
    gridSig = sig;
    g.innerHTML = keep;
    var docAfter = document.body.scrollHeight;
    var lost = docBefore - docAfter;
    var fv = el('tdFeedViewport');
    if (fv && lost > 40) {
      var cur = Math.round(fv.getBoundingClientRect().height) || 0;
      fv.style.minHeight = (cur + lost) + 'px';
      window.__tdReserve = 'lost:' + lost + ' -> minH:' + (cur + lost);
    }
    var s = doc.getElementById('tdGridMore');
    if (!s) { s = doc.createElement('div'); s.id = 'tdGridMore'; s.style.cssText = 'height:1px;width:100%'; g.appendChild(s); }
    setGridSpacer();
  }

  function setGridSpacer() {
    try {
      var g = el('productGrid'); if (!g || !gridStash) { window.__tdSp = 'no-g'; return; }
      var total = 0;
      try { total = (window.state && window.state.products) ? window.state.products.length : 0; } catch (e) {}
      var shown = g.querySelectorAll('.pc').length;
      var restN = Math.max(0, (total || (shown + 20)) - shown);
      var first = g.querySelector('.pc');
      var ch = first ? (first.offsetHeight || first.getBoundingClientRect().height || 0) : 0;
      if (!ch || ch < 60) ch = 250;
      var rows = Math.ceil(restN / 2);
      var h = Math.round(rows * (ch + 12));

      window.__tdSp = 'minH:' + restN + 'x' + Math.round(ch) + '=' + h;
    } catch (e) { window.__tdSp = 'ERR:' + e.message; }
  }
  var growLock = false;
  function growGrid() {
    if (growLock || !gridStash) return;
    var g = el('productGrid'); if (!g) return;
    if (g.querySelectorAll('.pc').length >= gridStash.shown + KEEP_CARDS) { /* nothing */ }
    var html = gridStash.rest;
    if (!html) return;
    growLock = true;
    var t = doc.createElement('div');
    t.innerHTML = html;
    var more = doc.getElementById('tdGridMore');
    var nodes = [].slice.call(t.children);
    var batch = nodes.slice(0, KEEP_CARDS);
    batch.forEach(function (n) { g.insertBefore(n, more || null); });
    gridStash.rest = nodes.slice(KEEP_CARDS).map(function (n) { return n.outerHTML; }).join('');
    gridStash.shown += batch.length;
    if (!gridStash.rest) { if (more) more.remove(); }
    setGridSpacer();
    growLock = false;
  }
  /* أقسام تحت الطيّة: تنشال من DOM مع حجز ارتفاعها، وتنعاد عند الاقتراب */
  var feedStash = null, feedSpacer = null;
  function deferSections() {
    var track = doc.getElementById('tdFeedTrack'); if (!track || feedStash) return;
    var kids = [].slice.call(track.children);
    if (kids.length < 4) return;
    var cut = Math.max(2, Math.ceil(kids.length * 0.55));
    var tail = kids.slice(cut);
    var h = 0;
    tail.forEach(function (k) { h += k.getBoundingClientRect().height || 0; });
    var sentinel = doc.createElement('div');
    sentinel.id = 'tdFeedSentinel';
    sentinel.style.cssText = 'height:1px;width:100%';
    feedSpacer = doc.createElement('div');
    feedSpacer.id = 'tdFeedSpacer';
    feedSpacer.style.cssText = 'height:' + Math.round(h) + 'px;width:100%;pointer-events:none';
    feedStash = tail;
    tail.forEach(function (k) { if (k.parentNode) k.parentNode.removeChild(k); });
    track.appendChild(sentinel);
    track.appendChild(feedSpacer);
    function restore() {
      var ref = doc.getElementById('tdFeedSentinel');
      feedStash.forEach(function (k) { track.insertBefore(k, ref); });
      if (ref) ref.remove();
      if (feedSpacer && feedSpacer.parentNode) feedSpacer.parentNode.removeChild(feedSpacer);
      feedStash = null; feedSpacer = null;
    }
    window.__tdFeedRestore = restore;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (ents) {
        if (ents.some(function (e) { return e.isIntersecting; })) { io.disconnect(); restore(); }
      }, { rootMargin: '1200px 0px' });
      io.observe(sentinel);
    }
  }
  window.addEventListener('scroll', function () {
    if (window.__tdFeedRestore && window.scrollY > 260) { var f = window.__tdFeedRestore; window.__tdFeedRestore = null; try { f(); } catch (e) {} }
    var m = doc.getElementById('tdGridMore');
    if (m) { var b = m.getBoundingClientRect(); if (b.top < window.innerHeight + 500) growGrid(); }
  }, { passive: true });
  setTimeout(function () { capGrid(); }, 18000);
  /* v678: تأجيل الأقسام معطّل — بيحتاج خطّاف رسم من التطبيق نفسه، ما بنشحنه مخاطرة */
  /* setTimeout(function () { capGrid(); deferSections(); }, 4200); */
  setTimeout(function () { capGrid(); }, 16000);
  setTimeout(function () { capGrid(); }, 14000);
  setTimeout(function () { capGrid(); }, 22000);


  /* v678: أقسام مخفيّة تماماً (display:none) ما إلها لزوم بالـDOM — تنشال بعد ما تتأكد إنها مخفيّة */
  function dropHiddenSections() {
    ['featuredCarouselSection', 'categoriesGridSection'].forEach(function (id) {
      var e = doc.getElementById(id);
      if (e && getComputedStyle(e).display === 'none' && e.getElementsByTagName('*').length > 40) {
        if (e.parentNode) e.parentNode.removeChild(e);
      }
    });
  }
  /* dropHiddenSections معطّل: القسمان بيبينوا بالرئيسية لاحقاً */



  try {
    var gObs = el('productGrid');
    if (gObs && 'MutationObserver' in window) {
      var moG = new MutationObserver(function () { if (gridStash) setGridSpacer(); });
      moG.observe(gObs, { childList: true });
    }
  } catch (e) {}



  /* ---------- v681: سهم زر الرجوع بصفحة البحث ---------- */
  function fixSearchBack() {
    var b = doc.getElementById('tsrCloseBtn');
    if (!b || b.querySelector('svg')) return;
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
    b.setAttribute('aria-label', 'رجوع');
  }
  /* ---------- v681: عدّاد البحث من عدد الكروت المرسومة ---------- */
  /* ---------- v681: توست لا يبقى ثواني ---------- */
  function watchToast() {
    var t = doc.getElementById('toastBanner');
    if (!t) return;
    if ('MutationObserver' in window) {
      new MutationObserver(function () {
        if (!t.classList.contains('hidden')) {
          clearTimeout(window.__tdToastT);
          window.__tdToastT = setTimeout(function () { t.classList.add('hidden'); }, 1600);
        }
      }).observe(t, { attributes: true, attributeFilter: ['class'] });
    }
  }
  setInterval(fixSearchBack, 600);
  setTimeout(watchToast, 800);


  /* ---------- v681: مفتاح المظهر الداكن بالدروار (ما كان يشتغل على 1280) ---------- */
  function applyTheme(next) {
    var html = doc.documentElement;
    if (next === 'dark') { html.setAttribute('data-theme', 'dark'); html.classList.add('dark'); }
    else { html.setAttribute('data-theme', 'light'); html.classList.remove('dark'); }
    try { localStorage.setItem('trendab_theme_v1', next); } catch (e) {}
    var row = doc.getElementById('tdDrawerThemeRow');
    if (row) row.setAttribute('aria-checked', next === 'dark' ? 'true' : 'false');
  }
  doc.addEventListener('click', function (ev) {
    var row = ev.target && ev.target.closest ? ev.target.closest('#tdDrawerThemeRow') : null;
    if (!row) return;
    ev.preventDefault(); ev.stopPropagation();
    if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
    var cur = doc.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  }, true);


  /* ---------- v682: رابط «تواصل اختياري مع خدمة العملاء» ما يضل href="#" ---------- */
  doc.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('#tdSuccWaBtn') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href && href !== '#') return;
    ev.preventDefault();
    var wa = doc.getElementById('waHeaderLink') || doc.getElementById('aboutWaLink');
    var real = wa && wa.getAttribute('href');
    if (real && real !== '#') { window.open(real, '_blank'); return; }
    try { if (typeof window.switchTab === 'function') window.switchTab('messages'); } catch (e) {}
  }, true);


  /* ---------- v682: عدّاد البحث — إذا الرقم فاضي/صفر منشيل الرقم بدل ما نعرضه غلط ---------- */
  function cleanSearchCount() {
    var lab = doc.getElementById('tsrCountLabel');
    if (!lab) return;
    var txt = (lab.textContent || '').trim();
    if (!txt) return;
    if (/\(\s*0?\s*\)/.test(txt) || /\(\s*$/.test(txt)) {
      var m = /نتائج\s*«([^»]*)»/.exec(txt);
      var q = m ? m[1] : '';
      var clean = q ? ('نتائج «' + q + '»') : 'نتائج البحث';
      if (lab.textContent.trim() !== clean) lab.textContent = clean;
    }
  }
  function watchSearchCount() {
    var lab = doc.getElementById('tsrCountLabel');
    if (!lab || lab.__tdCC) return;
    lab.__tdCC = 1;
    if ('MutationObserver' in window) {
      new MutationObserver(function () { setTimeout(cleanSearchCount, 0); }).observe(lab, { childList: true, characterData: true, subtree: true });
    }
    cleanSearchCount();
  }
  setInterval(watchSearchCount, 800);

  /* ---------- loops ---------- */
  var lastQty = cartQty();
  setInterval(function () {
    var q = cartQty();
    if (q > lastQty) flashAdded();
    lastQty = q;
  }, 350);
  setInterval(syncModal, 400);
  setTimeout(syncModal, 600);
})();
