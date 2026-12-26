/* TrendAB v685 — طبقة إصلاح تجربة التصفح (تُحمَّل أخيرًا فوق v684):
   مسارات مستقلة قابلة للمشاركة والرجوع، شريط نصي موحّد، مفضلة تعمل،
   بحث بلا طبقات متداخلة، إنقاذ صور البطاقات، تذييل رئيسية فقط.
   لا تمسّ منطق الدفع/الطلبات/السياسات ولا تكاملات البيانات. */
(function () {
  'use strict';
  if (window.__td685) return;
  window.__td685 = 1;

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

  var CATS = ['نسائي', 'رجالي', 'أطفال', 'إكسسوارات', 'ساعات وإلكترونيات'];
  var CAT_TITLES = {
    'نسائي': 'الأزياء النسائية', 'رجالي': 'الأزياء الرجالية', 'أطفال': 'ملابس الأطفال',
    'إكسسوارات': 'الإكسسوارات', 'ساعات وإلكترونيات': 'ساعات وإلكترونيات', 'إلكترونيات': 'ساعات وإلكترونيات'
  };
  var SECTIONS = { newest: 'وصل حديثًا', deals: 'التخفيضات', local: 'محلي سريع', global: 'عالمي' };

  /* ---------- حالة المسار ---------- */
  var currentRoute = '#/';
  var underlyingRoute = '#/'; /* الصفحة تحت النوافذ (منتج/حساب) */
  var applying = false;
  var pushedByUs = false;
  var scrollMap = {};
  try { scrollMap = JSON.parse(sessionStorage.getItem('td685_scroll') || '{}') || {}; } catch (_) { scrollMap = {}; }

  function saveScroll() {
    try {
      scrollMap[underlyingRoute] = Math.round(window.scrollY || 0);
      sessionStorage.setItem('td685_scroll', JSON.stringify(scrollMap));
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
  function pushRoute(route) {
    pushedByUs = true;
    try {
      /* طبقة v630 دفعت إدخال تاريخ بلا رابط؛ نستبدله بمسارنا بدل إدخال مكرر */
      if (history.state && history.state.tdNav && !history.state.td685) {
        history.replaceState({ td685: 1, route: route }, '', route);
      } else {
        history.pushState({ td685: 1, route: route }, '', route);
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

  /* ---------- رأس الصفحة + حالة فارغة ---------- */
  var pageHead = null, emptyBox = null;
  function ensurePageHead() {
    if (pageHead && doc.contains(pageHead)) return pageHead;
    pageHead = doc.createElement('div');
    pageHead.id = 'v685PageHead';
    pageHead.innerHTML = '<button type="button" class="v685-back" aria-label="رجوع">›</button>' +
      '<h1 id="v685PageTitle"></h1><span class="v685-meta" id="v685PageMeta"></span>';
    pageHead.querySelector('.v685-back').addEventListener('click', function () {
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
    emptyBox.id = 'v685Empty';
    emptyBox.innerHTML = '<div class="v685-empty-ico" aria-hidden="true">♡</div><h2 id="v685EmptyTitle"></h2>' +
      '<p id="v685EmptyText"></p><button type="button" id="v685EmptyBtn">تصفّح المنتجات</button>';
    emptyBox.querySelector('#v685EmptyBtn').addEventListener('click', function () { navigate('#/'); });
    var anchor = el('v685PageHead') || el('tdOrigSortFilterBar') || el('productGrid');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(emptyBox, anchor.nextSibling);
    return emptyBox;
  }
  var footerHome = null;
  function syncFooter(isHome) {
    var footer = el('storeFooter');
    if (isHome) {
      if (!footer && footerHome && footerHome.parent) {
        footerHome.parent.insertBefore(footerHome.node, footerHome.next || null);
        footer = footerHome.node;
      }
      if (footer) footer.style.setProperty('display', 'block', 'important');
    } else if (footer) {
      /* حذف فعلي من أقسام غير الرئيسية، لا إخفاء فقط */
      footerHome = { node: footer, parent: footer.parentNode, next: footer.nextSibling };
      footer.remove();
    }
  }
  function gridCards() { return doc.querySelectorAll('#productGrid .pc'); }
  function updatePageHead() {
    var r = parseRoute(underlyingRoute);
    var isPage = ['category', 'section', 'search', 'favorites'].indexOf(r.name) > -1;
    doc.body.classList.toggle('td685-page', isPage);
    doc.body.classList.toggle('td685-search-results', r.name === 'search');
    doc.body.classList.toggle('td685-home', r.name === 'home');
    syncFooter(r.name === 'home');
    if (!isPage) { doc.body.classList.remove('td685-empty'); syncTabs(r); return; }
    ensurePageHead(); ensureEmpty();
    var title = '';
    if (r.name === 'category') title = (r.sub && r.sub !== 'الكل') ? r.sub : (CAT_TITLES[r.cat] || r.cat);
    else if (r.name === 'section') title = SECTIONS[r.key] || r.key;
    else if (r.name === 'search') title = 'نتائج البحث عن «' + r.q + '»';
    else if (r.name === 'favorites') title = 'المفضلة';
    var t = el('v685PageTitle'); if (t && t.textContent !== title) t.textContent = title;
    var n = gridCards().length;
    var c = el('v685PageMeta');
    if (c) c.textContent = n ? ('(' + n + ')') : 'لا نتائج';
    var lbl = el('productsCountLabel');
    
    /* حالة فارغة واضحة بدل صفحة بيضاء */
    var empty = n === 0;
    doc.body.classList.toggle('td685-empty', empty);
    if (empty) {
      var et = el('v685EmptyTitle'), ex = el('v685EmptyText');
      if (r.name === 'favorites') {
        if (et) et.textContent = 'لا توجد منتجات في المفضلة بعد';
        if (ex) ex.textContent = 'اضغط قلب أي منتج يعجبك وسيظهر هنا مباشرة.';
      } else if (r.name === 'search') {
        if (et) et.textContent = 'لا نتائج مطابقة لبحثك';
        if (ex) ex.textContent = 'جرّب كلمة أخرى أو تصفّح الأقسام من الشريط العلوي.';
      } else {
        if (et) et.textContent = 'لا منتجات في هذا القسم حالياً';
        if (ex) ex.textContent = 'تصفّح باقي الأقسام من الشريط العلوي.';
      }
    }
    syncTabs(r);
  }

  /* ---------- الشريط النصي الموحّد ---------- */
  function ensureTabs() {
    var bar = el('quickFilterChips');
    if (!bar) return;
    var deals = bar.querySelector('[data-shein-tab="deals"]');
    if (deals) deals.removeAttribute('data-td-hidden');
    if (bar.querySelector('.td685-tab')) return;
    var allBtn = bar.querySelector('[data-shein-tab="all"]');
    var anchor = allBtn ? allBtn.nextSibling : bar.firstChild;
    CATS.forEach(function (cat) {
      var b = doc.createElement('button');
      b.type = 'button';
      b.className = 'td685-tab';
      b.textContent = cat;
      b.setAttribute('data-v685-cat', cat);
      b.addEventListener('click', function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        navigate(categoryRoute(cat, 'الكل'));
      });
      bar.insertBefore(b, anchor);
    });
  }
  function syncTabs(r) {
    r = r || parseRoute(underlyingRoute);
    var bar = el('quickFilterChips');
    if (!bar) return;
    ensureTabs();
    var activeEl = null;
    bar.querySelectorAll('.td-shein-tab').forEach(function (b) {
      var key = b.getAttribute('data-shein-tab');
      var on = (r.name === 'home' && key === 'all') || (r.name === 'section' && key === r.key);
      b.classList.toggle('active', !!on);
      if (on) activeEl = b;
    });
    bar.querySelectorAll('.td685-tab').forEach(function (b) {
      var on = r.name === 'category' && b.getAttribute('data-v685-cat') === r.cat;
      b.classList.toggle('active', !!on);
      if (on) activeEl = b;
    });
    if (activeEl && activeEl.scrollIntoView) {
      try { activeEl.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); } catch (_) {}
    }
  }
  function syncHeaderVar() {
    var h = doc.querySelector('header.sticky, header');
    if (h) doc.documentElement.style.setProperty('--td685-header-h', Math.round(h.getBoundingClientRect().height) + 'px');
  }

  /* ---------- تطبيق المسارات ---------- */
  function closeOverlays() {
    var dd = el('trendabSearchDropdown');
    if (dd) { dd.classList.add('hidden'); dd.style.display = 'none'; }
    ['trendabSearchResultsModal', 'tdFullSearchPage'].forEach(function (id) {
      var m = el(id);
      if (m) { m.classList.remove('open'); m.classList.add('hidden'); m.style.display = 'none'; }
    });
    doc.body.classList.remove('td-overlay-open');
    if (window.closeNoonMenuDrawer) { try { window.closeNoonMenuDrawer(); } catch (_) {} }
  }
  function clearSearch() {
    var si = el('searchInput');
    if (si && si.value) {
      si.value = '';
      si.dispatchEvent(new Event('input', { bubbles: true }));
      return true;
    }
    return false;
    var fs = el('tdFullSearchInput');
    if (fs && fs.value) fs.value = '';
  }
  function toShop() {
    if (window.switchTab) { try { window.switchTab('shop'); } catch (_) {} }
  }
  function scrollTopSoon() {
    setTimeout(function () { window.scrollTo({ top: 0, behavior: 'auto' }); }, 60);
    setTimeout(function () { if ((window.scrollY || 0) > 4 && !applying) window.scrollTo({ top: 0, behavior: 'auto' }); }, 420);
  }
  function restoreScroll(route) {
    var y = scrollMap[route];
    if (typeof y !== 'number') { scrollTopSoon(); return; }
    setTimeout(function () { window.scrollTo({ top: y, behavior: 'auto' }); }, 80);
    setTimeout(function () { window.scrollTo({ top: y, behavior: 'auto' }); }, 450);
  }
  function afterRender(route, restore) {
    setTimeout(function () { updatePageHead(); scanImages(); dedupeRails(); markDrawerWide(); }, 350);
    setTimeout(function () { updatePageHead(); scanImages(); }, 1100);
    if (restore) restoreScroll(route); else scrollTopSoon();
  }

  function applyRoute(parsed, opts) {
    opts = opts || {};
    var hadSearch = !!((el('searchInput') || {}).value) && parsed.name !== 'search';
    applying = true;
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
      underlyingRoute = parsed.route;
      closeOverlays();
      if (shown(el('productModal')) && window.closeProductModal) { try { window.closeProductModal(); } catch (_) {} }
      if (shown(el('myAccountModal')) && window.closeMyAccountModal) { try { window.closeMyAccountModal(); } catch (_) {} }
      if (parsed.name === 'cart') {
        if (window.switchTab) window.switchTab('cart');
        [300, 900, 1800].forEach(function (ms) { setTimeout(function () {
          if (currentRoute === '#/cart' && location.hash !== '#/cart') {
            try { history.replaceState({ td685: 1, route: '#/cart' }, '', '#/cart'); } catch (_) {}
          }
        }, ms); });
        doc.body.classList.remove('td685-home', 'td685-page', 'td685-empty');
        afterRender(parsed.route, opts.restore);
        return;
      }
      toShop();
      if (parsed.name === 'home') {
        clearSearch();
        if (window.goHomeView) window.goHomeView();
        else if (window.__setStoreFilter) window.__setStoreFilter('الكل', 'الكل', { wishlist: false, dealsOnly: false });
      } else if (parsed.name === 'category') {
        clearSearch();
        if (window.__setStoreFilter) window.__setStoreFilter(parsed.cat, parsed.sub || 'الكل', { wishlist: false, dealsOnly: false });
      } else if (parsed.name === 'section') {
        if (window.__setStoreFilter) window.__setStoreFilter('الكل', 'الكل', { wishlist: false, dealsOnly: false });
        clearSearch();
        if (window._applyQuickChip) window._applyQuickChip(parsed.key);
        else if (window.__setStoreFilter) window.__setStoreFilter('الكل', 'الكل', { dealsOnly: parsed.key === 'deals', wishlist: false });
      } else if (parsed.name === 'favorites') {
        clearSearch();
        if (window.__setStoreFilter) window.__setStoreFilter('الكل', 'الكل', { wishlist: true, dealsOnly: false });
      } else if (parsed.name === 'search') {
        if (window.__setStoreFilter) window.__setStoreFilter('الكل', 'الكل', { wishlist: false, dealsOnly: false });
        var input = el('searchInput');
        if (input) {
          if (input.value !== parsed.q) {
            input.value = parsed.q;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('keyup', { bubbles: true }));
          }
        }
        [350, 800, 1500].forEach(function (ms) {
          setTimeout(function () {
            if (currentRoute !== parsed.route) return;
            closeOverlays();
            
            reorderSearch(parsed.q);
            updatePageHead();
          }, ms);
        });
      }
      updatePageHead();
      afterRender(parsed.route, opts.restore);
      if (hadSearch && !opts.noReapply) {
        /* معالج البحث المؤجل قد يصفّر الفلتر؛ أعد تطبيق الصفحة بعده */
        setTimeout(function () {
          if (currentRoute === parsed.route) applyRoute(parsed, { restore: opts.restore, noReapply: true });
        }, 800);
      }
    } finally {
      setTimeout(function () { applying = false; }, 120);
    }
  }

  function navigate(route, opts) {
    opts = opts || {};
    saveScroll();
    var parsed = parseRoute(route);
    if (parsed.route === currentRoute && !opts.force) { applyRoute(parsed, opts); return; }
    pushRoute(parsed.route);
    applyRoute(parsed, opts);
  }

  window.addEventListener('hashchange', function () {
    var parsed = parseRoute(location.hash);
    if (parsed.route === currentRoute) { updatePageHead(); return; }
    saveScroll();
    applyRoute(parsed, { restore: true });
  });

  /* ---------- اعتراض النقرات الحالية وربطها بالمسارات ---------- */
  function routeAfter(route, reapply) {
    saveScroll();
    setTimeout(function () {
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
    }, 30);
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
      var key = shein.getAttribute('data-shein-tab');
      routeAfter(key === 'all' ? '#/' : '#/section/' + key);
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
      } else if (kind === 'toggleWishlistFilter' || kind === 'toggleWishlistFilterCloseCats') {
        routeAfter(currentRoute === '#/favorites' ? '#/' : '#/favorites');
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
      } else if (kind === 'goToStoreHomeCloseMenu') {
        routeAfter('#/');
      }
      return;
    }
    var navBtn = t.closest('nav .nav-btn[data-tab], nav button[data-tab], #bottomNavBar [data-tab]');
    if (navBtn) {
      var tab = navBtn.getAttribute('data-tab');
      if (tab === 'shop') routeAfter('#/');
      else if (tab === 'cart') routeAfter('#/cart');
      return;
    }
    var submit = t.closest('.trendab-search-submit');
    if (submit) {
      var q = (el('searchInput') || {}).value || '';
      if (String(q).trim()) routeAfter('#/search?q=' + encodeURIComponent(String(q).trim()), function () { closeOverlays(); });
    }
  }, true);

  doc.addEventListener('focusin', function (ev) {
    if (ev.target && ev.target.id === 'searchInput') doc.body.classList.remove('td685-search-results');
  });
  /* بحث: Enter يفتح صفحة نتائج مستقلة ويغلق الاقتراحات */
  doc.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Enter') return;
    var input = ev.target;
    if (!input || (input.id !== 'searchInput' && input.id !== 'tdFullSearchInput')) return;
    var q = String(input.value || '').trim();
    if (!q) return;
    setTimeout(function () {
      closeOverlays();
      if (window.tdCloseFullSearch) { try { window.tdCloseFullSearch(); } catch (_) {} }
      navigate('#/search?q=' + encodeURIComponent(q), { force: true });
    }, 60);
  }, true);

  /* إغلاق المنتج/الحساب بزر داخلي = رجوع تاريخي إن كنا دفعنا المسار */
  function wrapClose(name, routeName) {
    var orig = window[name];
    if (typeof orig !== 'function' || orig.__td685) return;
    var w = function () {
      var parsed = parseRoute(currentRoute);
      if (!applying && parsed.name === routeName && pushedByUs && parseRoute(location.hash).name === routeName) {
        history.back();
        return;
      }
      return orig.apply(this, arguments);
    };
    w.__td685 = 1;
    window[name] = w;
  }

  /* ---------- صلة نتائج البحث: الاسم ثم النوع ثم القسم ---------- */
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim();
  }
  function reorderSearch(q) {
    var grid = el('productGrid');
    if (!grid || !q) return;
    var nq = norm(q);
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.pc'));
    if (cards.length < 2) return;
    var scored = cards.map(function (c, i) {
      var title = norm((c.querySelector('h3,h4') || {}).textContent || c.textContent);
      var score = title.indexOf(nq) === 0 ? 0 : (title.indexOf(nq) > -1 ? 1 : 2);
      return { c: c, i: i, score: score };
    });
    scored.sort(function (a, b) { return a.score - b.score || a.i - b.i; });
    scored.forEach(function (s) { grid.appendChild(s.c); });
  }

  /* ---------- إنقاذ الصور: مالك واحد، إعادة محاولة، بديل واضح ---------- */
  var imgQueue = [], imgActive = 0, IMG_CONCURRENCY = 6;
  function realUrl(img) {
    var cands = [img.getAttribute('data-v685-src'), img.getAttribute('data-td662'),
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
    return r.bottom > -900 && r.top < window.innerHeight + 900 &&
           r.right > -400 && r.left < window.innerWidth + 400;
  }
  function queueImg(img) {
    if (img.__v685Queued || img.__v685Loading) return;
    img.__v685Queued = 1;
    imgQueue.push(img);
    pumpImgs();
  }
  function pumpImgs() {
    while (imgActive < IMG_CONCURRENCY && imgQueue.length) {
      var img = imgQueue.shift();
      img.__v685Queued = 0;
      if (!doc.contains(img)) continue;
      loadImg(img);
    }
  }
  function loadImg(img) {
    var real = realUrl(img);
    if (!real) { img.src = 'img/td-ph.svg'; return; }
    img.__v685Loading = 1;
    imgActive++;
    img.setAttribute('data-v685-src', real);
    img.removeAttribute('data-td662');
    img.removeAttribute('data-td662-f');
    img.classList.remove('td-img-hidden');
    var host = img.closest('.pc-img,.pc-img-wrap');
    if (host) host.classList.remove('td631-broken');
    img.loading = 'eager';
    try { img.fetchPriority = 'auto'; } catch (_) {}
    img.setAttribute('data-v685-loading', '1');
    /* بديل واضح فورًا أثناء التحميل: لا بطاقة بيج فارغة أبدًا */
    if (isPlaceholder(img) && !/td-ph\.svg/.test(img.getAttribute('src') || '')) img.src = 'img/td-ph.svg';
    var attempt = Number(img.getAttribute('data-v685-try') || 0);
    var url = real;
    if (attempt === 1 && /i\.ibb\.co/i.test(real)) {
      url = 'https://wsrv.nl/?url=' + encodeURIComponent(real.replace(/^https?:\/\//, '')) + '&w=420&output=webp&q=75';
    } else if (attempt >= 2) {
      url = real + (real.indexOf('?') > -1 ? '&' : '?') + 'r685=' + attempt;
    }
    var probe = new Image();
    var done = false;
    function finish(ok) {
      if (done) return;
      done = true;
      img.__v685Loading = 0;
      imgActive--;
      img.removeAttribute('data-v685-loading');
      if (ok) {
        img.src = url;
        img.removeAttribute('data-v685-try');
        img.removeAttribute('data-v685-failed');
        img.classList.add('td-img-ready');
        if (host) { host.classList.add('td-img-ready'); host.classList.remove('td631-broken'); }
      } else {
        var tries = attempt + 1;
        img.setAttribute('data-v685-try', String(tries));
        if (tries < 3) {
          setTimeout(function () { if (doc.contains(img)) queueImg(img); }, [700, 2200, 5000][tries - 1] || 2200);
        } else {
          img.setAttribute('data-v685-failed', String(Date.now()));
          img.src = 'img/td-ph.svg'; /* بديل واضح، والرابط الحقيقي محفوظ لإعادة المحاولة */
        }
      }
      pumpImgs();
    }
    probe.onload = function () { finish(probe.naturalWidth > 0); };
    probe.onerror = function () { finish(false); };
    probe.src = url;
  }
  var imgIO = null;
  function scanImages() {
    var list = doc.querySelectorAll('.pc-img img, .pc-img-wrap img, #tdCatPageGrid img, #noonDealsRow img, .td-deals-row img');
    list.forEach(function (img) {
      if (!img.getAttribute('width')) img.setAttribute('width', '360');
      if (!img.getAttribute('height')) img.setAttribute('height', '450');
      img.classList.remove('td-img-hidden');
      var host = img.closest('.pc-img,.pc-img-wrap');
      if (host && img.complete && img.naturalWidth > 0 && !isPlaceholder(img)) host.classList.remove('td631-broken');
      var real = realUrl(img);
      if (!real) return;
      var failedAt = Number(img.getAttribute('data-v685-failed') || 0);
      var needs = img.hasAttribute('data-td662') || isPlaceholder(img) ||
        (img.complete && img.naturalWidth === 0 && !img.__v685Loading);
      if (!needs) return;
      if (failedAt && Date.now() - failedAt < 20000) return;
      if (failedAt) img.removeAttribute('data-v685-try');
      if (inRange(img)) queueImg(img);
      else if (imgIO) imgIO.observe(img);
    });
  }
  if ('IntersectionObserver' in window) {
    imgIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { imgIO.unobserve(en.target); queueImg(en.target); }
      });
    }, { root: null, rootMargin: '900px 400px', threshold: 0 });
  }
  var scanTimer = 0;
  function scheduleScan() {
    if (scanTimer) return;
    scanTimer = setTimeout(function () { scanTimer = 0; scanImages(); }, 160);
  }
  window.addEventListener('scroll', scheduleScan, { passive: true });
  window.addEventListener('resize', function () { syncHeaderVar(); scheduleScan(); });
  window.addEventListener('online', function () {
    doc.querySelectorAll('img[data-v685-failed]').forEach(function (img) {
      img.removeAttribute('data-v685-failed'); img.removeAttribute('data-v685-try');
    });
    scanImages();
  });
  doc.addEventListener('visibilitychange', function () { if (!doc.hidden) scanImages(); });

  /* ---------- تقليل تكرار الرئيسية ---------- */
  function markDrawerWide() {
    doc.querySelectorAll('#noonMenuDrawer button,#noonMenuDrawer a').forEach(function (b) {
      if (/قناة التيلجرام|تحميل تطبيق الأندرويد/.test(b.textContent)) b.classList.add('td685-drawer-wide');
    });
  }
  function dedupeRails() {
    var rails = doc.querySelectorAll('#tdCuratedRails .td610-rail, #tdCuratedRails [class*="rail"], #tdRecentlyViewedSec');
    rails.forEach(function (rail) {
      var seen = {}, visible = 0;
      rail.querySelectorAll('.pc').forEach(function (card) {
        var pid = card.getAttribute('data-pid') || '';
        if ((pid && seen[pid]) || visible >= 12) {
          card.style.display = 'none';
          card.setAttribute('data-v685-dup', '1');
        } else {
          if (pid) seen[pid] = 1;
          visible++;
          if (card.getAttribute('data-v685-dup')) { card.style.display = ''; card.removeAttribute('data-v685-dup'); }
        }
      });
    });
  }

  /* ---------- الحساب قبل الدخول + Turnstile + تذييل ---------- */
  function syncAccountGuest() {
    var modal = el('myAccountModal');
    if (!modal) return;
    modal.querySelectorAll('.td-hub-card').forEach(function (card) {
      if (/طلباتي|عنواني للتوصيل/.test(txt(card))) card.classList.add('td685-guest-hidden');
    });
    var signed = el('tdGoogleSignedIn');
    var isIn = !!signed && !signed.classList.contains('hidden') && shown(signed);
    doc.body.classList.toggle('td685-signed-in', isIn);
  }
  function quietTurnstile() {
    doc.querySelectorAll('div,span,p').forEach(function (e) {
      if (e.children.length || e.closest('#myAccountModal')) return;
      if (/^(فشل التحقق|يتم التحقق الآن…?)$/.test(txt(e))) e.classList.add('td685-turnstile-quiet');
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
        .replace(/\(ل\.س\)شاملة/g, '(ل.س) شاملة');
      if (fixed !== v) node.nodeValue = fixed;
    }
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
    syncHeaderVar();
    ensureTabs();
    ensurePageHead();
    ensureEmpty();
    fixFooterText();
    quietTurnstile();
    syncAccountGuest();
    wrapClose('closeProductModal', 'product');
    (function wrapOpenProduct() {
      var orig = window.openProductModal;
      if (typeof orig !== 'function' || orig.__td685) return;
      var w = function (arg) {
        var id = arg && typeof arg === 'object' ? arg.id : arg;
        var r = orig.apply(this, arguments);
        if (!applying && id) {
          var route = '#/product/' + encodeURIComponent(id);
          if (route !== currentRoute) { saveScroll(); pushRoute(route); currentRoute = route; }
        }
        return r;
      };
      w.__td685 = 1; window.openProductModal = w;
    })();
    (function wrapOpenAccount() {
      var orig = window.openMyAccountModal;
      if (typeof orig !== 'function' || orig.__td685) return;
      var w = function () {
        var r = orig.apply(this, arguments);
        if (!applying && currentRoute !== '#/account') { saveScroll(); pushRoute('#/account'); currentRoute = '#/account'; }
        syncAccountGuest();
        return r;
      };
      w.__td685 = 1; window.openMyAccountModal = w;
    })();
    wrapClose('closeMyAccountModal', 'account');
    doc.body.classList.add('td685-home');
    var legacy = legacyRoute();
    var parsed = parseRoute(location.hash);
    if (legacy && parsed.name === 'home') {
      try { history.replaceState({ td685: 1, route: legacy }, '', legacy); } catch (_) {}
      parsed = parseRoute(legacy);
    }
    /* انتظر بيانات المنتجات قبل تطبيق مسار عميق */
    var tries = 0;
    (function waitReady() {
      var ready = window.state && Array.isArray(window.state.products) && window.state.products.length > 4;
      if (ready || tries++ > 24) {
        if (parsed.name !== 'home') {
          applyRoute(parsed, { restore: true });
          [1600, 3400].forEach(function (ms) {
            setTimeout(function () {
              if (parseRoute(location.hash).route === parsed.route && currentRoute === parsed.route) {
                applyRoute(parsed, { restore: true });
              }
            }, ms);
          });
        }
        else { currentRoute = '#/'; underlyingRoute = '#/'; updatePageHead(); }
        scanImages(); dedupeRails();
        return;
      }
      setTimeout(waitReady, 250);
    })();
    /* مراقبة إعادة الرسم: تبويبات/عدد/صور/حساب */
    var moTimer = 0;
    new MutationObserver(function () {
      if (moTimer) return;
      moTimer = setTimeout(function () {
        moTimer = 0;
        ensureTabs(); updatePageHead(); scanImages(); dedupeRails(); markDrawerWide(); syncAccountGuest(); quietTurnstile();
      }, 300);
    }).observe(doc.body, { childList: true, subtree: true });
    setInterval(function () { ensureTabs(); scanImages(); }, 4000);
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();

  window.td685Navigate = navigate;
})();
