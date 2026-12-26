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
      im.style.width = '100%'; im.style.height = 'auto'; im.style.display = 'block';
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

/* ===== v684: hide quick chips whose grid would be a near-empty page ===== */
(function(){
  if(window.__tdV684Chips) return; window.__tdV684Chips=1;
  var MAP={'التخفيضات':'deals','وصل حديثاً':'newest','محلي سريع':'local','عالمي':'global'};
  var MIN={deals:6,newest:4,local:4,global:4};
  var OPTS={deals:{dealsOnly:true,sort:'deals'},newest:{dealsOnly:false,sort:'newest'},local:{dealsOnly:false,sort:'local'},global:{dealsOnly:false,sort:'global'}};
  var measured={}, done=false;
  function chips(){return [].slice.call(document.querySelectorAll('button.td-shein-tab'));}
  function chipFor(k){var a=chips();for(var i=0;i<a.length;i++){if(MAP[(a[i].textContent||'').trim()]===k)return a[i];}return null;}
  function apply(){
    Object.keys(MIN).forEach(function(k){
      var b=chipFor(k); if(!b) return;
      var n=measured[k];
      if(n===undefined||n<0||n<MIN[k]) b.setAttribute('data-td-hidden','1');
      else b.removeAttribute('data-td-hidden');
    });
  }
  function measure(){
    var grid=document.getElementById('productGrid');
    if(!grid||!window.__setStoreFilter) return false;
    var cur=window._quickFilter||'all';
    Object.keys(OPTS).forEach(function(k){
      try{ window.__setStoreFilter('الكل','الكل',OPTS[k]); measured[k]=grid.querySelectorAll('.pc').length; }
      catch(e){ measured[k]=-1; }
    });
    try{ if(window._applyQuickChip) window._applyQuickChip(cur); else window.__setStoreFilter('الكل','الكل',{dealsOnly:false,sort:'newest'}); }catch(e){}
    apply(); done=true; return true;
  }
  function boot(){ apply(); if(!measure()){ var n=0,iv=setInterval(function(){ if(measure()||++n>20) clearInterval(iv); },400); } }
  window.addEventListener('load',function(){ setTimeout(boot,120); });
  document.addEventListener('td:store-ready',function(){ if(!done) setTimeout(boot,50); });
})();
