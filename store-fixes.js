/* Bushra Online — store-fixes.js (v43)
   يُحمَّل بعد سكربتات المتجر الأساسية. يعتمد على المتغيرات العامة: state, activeCategory, ... */
(function () {
  'use strict';

  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var $ = function (id) { return document.getElementById(id); };

  /* ========== 1) مطابقة ذكية للأقسام الفرعية ========== */
  var SUB_KEYWORDS = {
    'تشكيلة الأسبوع': [''], 'الأكثر طلباً': [''], 'قطع محدودة': [''],
    'خصومات حتى 50%': ['__deals__'], 'تصفية الموسم': ['__deals__'], 'عروض التوفير': ['__deals__'],
    'فساتين': ['فستان', 'فساتين', 'سهرة', 'عباية'],
    'بلوزات': ['بلوز', 'قميص', 'تيشيرت', 'هودي', 'بليزر', 'كنزة'],
    'تيشيرتات وقمصان': ['تيشيرت', 'قميص', 'بلوز', 'قطن'],
    'بناطيل': ['بنطلون', 'بنطال', 'بناطيل', 'جينز'],
    'بناطيل وشورتات': ['بنطلون', 'بنطال', 'بناطيل', 'جينز', 'شورت'],
    'بيجاما': ['بيجاما', 'منامة'], 'بيجامات أطفال': ['بيجاما', 'أطفال'],
    'جاكيتات': ['جاكيت', 'معطف', 'بليزر', 'شتوي'],
    'ملابس رياضية': ['رياض', 'هودي', 'سنيكرز'],
    'ملابس بنات': ['بنات', 'اطفال', 'أطفال'], 'ملابس أولاد': ['اولاد', 'أولاد', 'اطفال', 'أطفال'],
    'ساعات ذكية': ['ساعة', 'ساعات', 'ذكية'], 'سماعات': ['سماعة', 'سماعات'],
    'إكسسوارات موبايل': ['موبايل', 'شاحن'], 'حقائب يد': ['حقيبة', 'شنطة', 'جلدية'],
    'أحذية وحقائب': ['حذاء', 'احذية', 'أحذية', 'سنيكرز', 'حقيبة', 'حقائب', 'شنطة'],
    'عطور وتجميل': ['عطر', 'عطور', 'تجميل', 'مكياج', 'بشرة'],
    'المنزل والمطبخ': ['منزل', 'مطبخ', 'ديكور', 'منظم'],
    'سنيكرز': ['سنيكرز', 'حذاء', 'رياضي'], 'أحذية كلاسيك': ['حذاء', 'كلاسيك'],
    'عطور': ['عطر', 'عطور'], 'عناية بالبشرة': ['بشرة', 'عناية', 'كريم'], 'مكياج': ['مكياج', 'تجميل'],
    'ديكور': ['ديكور', 'منزل'], 'مستلزمات المطبخ': ['مطبخ'], 'منظمات': ['منظم']
  };
  function norm(t) {
    return String(t || '').toLowerCase().replace(/[ً-ْـ]/g, '')
      .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  }
  window.__subMatch = function (p, sub) {
    if (!sub || sub === 'الكل') return true;
    if ((p.subCategory || '') === sub || (p.category || '') === sub) return true;
    var kws = SUB_KEYWORDS[sub];
    var hay = norm([p.name, p.category, p.subCategory, p.desc, p.brand].join(' '));
    if (Array.isArray(kws)) {
      if (kws.indexOf('') !== -1) return true;
      if (kws.indexOf('__deals__') !== -1) return Number(p.discount || 0) > 0;
      return kws.some(function (k) { return hay.indexOf(norm(k)) !== -1; });
    }
    return hay.indexOf(norm(sub)) !== -1;
  };

  /* ========== 2) السلة: كمية + لون صحيح بدون "نزيف" ========== */
  var modalQty = 1;
  addToCart = function (product, size, colorOpt, qtyOpt) {
    if (!product || product.inStock === false) {
      showToast('عذراً، هذا المنتج غير متوفر حالياً');
      return;
    }
    var modal = $('productModal');
    var modalOpenForThis = modal && !modal.classList.contains('hidden') &&
      selectedModalProduct && selectedModalProduct.id === product.id;
    var color = colorOpt !== undefined ? colorOpt : (modalOpenForThis ? (selectedModalColor || '') : '');
    var qty = Math.max(1, Math.min(20, Number(qtyOpt || 1)));
    var base = size || (product.sizes && product.sizes[0]) || 'M';
    var sizeLabel = color ? base + ' • ' + color : base;
    var finalUsd = getDiscountedUsd(product);
    var existing = state.cart.find(function (c) { return c.productId === product.id && c.size === sizeLabel; });
    if (existing) existing.qty = Math.min(50, existing.qty + qty);
    else state.cart.push({
      id: 'c_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      productId: product.id, code: getProductCode(product), name: product.name,
      size: sizeLabel, priceUsd: finalUsd, image: product.image, qty: qty
    });
    saveState(); updateBadges();
    showToast('تمت إضافة "' + product.name + '" للسلة ✓');
  };

  var _close = closeProductModal;
  closeProductModal = function () {
    selectedModalColor = '';
    _close.apply(this, arguments);
  };

  /* ========== 3) مودال المنتج: خصم + كمية ========== */
  var _open = openProductModal;
  openProductModal = function (id) {
    _open.apply(this, arguments);
    var p = (state.products || []).find(function (x) { return x.id === id; });
    if (!p) return;
    modalQty = 1;

    var disc = Number(p.discount || 0);
    var fin = getDiscountedUsd(p);
    var mp1 = $('modalPricePrimary');
    var cur = state.currency === 'USD';
    if (mp1) {
      if (disc > 0) {
        var nowTxt = cur ? formatUsd(fin) : formatSyp(fin);
        var oldTxt = cur ? formatUsd(p.priceUsd) : formatSyp(p.priceUsd);
        mp1.innerHTML = '<span>' + esc(nowTxt) + '</span> <s style="font-size:12px;color:#78716c;font-weight:700;margin-inline:4px">' + esc(oldTxt) +
          '</s> <span style="background:#e11d48;color:#fff;font-size:10px;padding:2px 7px;border-radius:7px;font-weight:900">-' + disc + '%</span>';
      }
    }
    // Origin badge in trust strip
    var ob = $('modalOriginBadge');
    if (ob) {
      if ((p.origin || 'local') === 'global') {
        ob.textContent = 'عالمي مستورد';
        ob.style.color = '#0369a1';
      } else {
        ob.textContent = 'محلي جاهز للشحن';
        ob.style.color = '#0f766e';
      }
    }

    var btn = $('modalAddToCartBtn');
    if (!btn) return;
    var out = p.inStock === false;
    var bar = $('modalQtyBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'modalQtyBar';
      bar.className = 'flex items-center justify-between bg-stone-50 border border-stone-200 rounded-xl px-3 py-2';
      bar.innerHTML = '<span class="text-xs font-bold text-stone-700">الكمية المطلوبة:</span>' +
        '<div class="flex items-center gap-2">' +
        '<button type="button" id="mQtyDec" class="w-8 h-8 rounded-lg bg-white border border-stone-200 font-extrabold text-stone-800" aria-label="إنقاص">-</button>' +
        '<span id="mQtyVal" class="text-sm font-extrabold w-6 text-center">1</span>' +
        '<button type="button" id="mQtyInc" class="w-8 h-8 rounded-lg bg-white border border-stone-200 font-extrabold text-stone-800" aria-label="زيادة">+</button></div>';
      btn.parentElement.before(bar);
      $('mQtyDec').onclick = function () { modalQty = Math.max(1, modalQty - 1); $('mQtyVal').textContent = modalQty; };
      $('mQtyInc').onclick = function () { modalQty = Math.min(20, modalQty + 1); $('mQtyVal').textContent = modalQty; };
    }
    $('mQtyVal').textContent = '1';
    bar.style.display = out ? 'none' : '';

    var fresh = btn.cloneNode(true);       // يزيل مستمع الإضافة القديم (كمية 1)
    btn.parentNode.replaceChild(fresh, btn);
    fresh.disabled = out;
    fresh.style.opacity = out ? '0.45' : '1';
    fresh.addEventListener('click', function () {
      if (!selectedModalProduct) return;
      addToCart(selectedModalProduct, selectedModalSize || 'M', selectedModalColor || '', modalQty);
      closeProductModal();
    });
  };

  /* ========== 4) نموذج الطلب: ملاحظات + تذكّر بيانات الزبون ========== */
  function ensureNotes() {
    var addr = $('custAddress');
    if (!addr || $('custNotes')) return;
    var box = addr.parentElement;
    var wrap = document.createElement('div');
    wrap.innerHTML = '<label class="block text-xs font-bold text-stone-600 mb-1">ملاحظات إضافية (اختياري)</label>' +
      '<input id="custNotes" type="text" maxlength="300" placeholder="مثال: لون بديل أو وقت مناسب للتوصيل" ' +
      'class="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-stone-900" />';
    box.after(wrap);
  }
  function loadProfile() {
    try {
      var p = JSON.parse(localStorage.getItem('bushra_cust_profile_v1') || 'null');
      if (!p) return;
      [['custName', p.name], ['custPhone', p.phone], ['custAddress', p.address]].forEach(function (x) {
        var el = $(x[0]); if (el && !el.value && x[1]) el.value = x[1];
      });
      var g = $('govSelect'); if (g && p.gov) g.value = p.gov;
    } catch (e) {}
  }
  var _renderCart = renderCart;
  renderCart = function () {
    var r = _renderCart.apply(this, arguments);
    ensureNotes(); loadProfile();
    return r;
  };
  ensureNotes(); loadProfile();

  /* ========== 5) نقاط البانر تتبع الشريحة الظاهرة (يعمل مع RTL) ========== */
  var track = $('heroSlidesTrack');
  if (track) {
    var fixDots = function () {
      var dots = $('heroSlidesDots'); if (!dots) return;
      var tr = track.getBoundingClientRect(), c = tr.left + tr.width / 2, best = 0, bd = Infinity;
      Array.prototype.forEach.call(track.children, function (ch, i) {
        var r = ch.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - c);
        if (d < bd) { bd = d; best = i; }
      });
      Array.prototype.forEach.call(dots.querySelectorAll('i'), function (d, k) { d.classList.toggle('on', k === best); });
    };
    track.addEventListener('scroll', fixDots, { passive: true });
  }

  try { renderShop(); } catch (e) {}
})();

/* v128 — مزامنة الوضع الداكن (شريط الحالة + theme-color) وإخفاء الأزرار العائمة عند النوافذ */
(function () {
  'use strict';
  var root = document.documentElement;
  function syncTheme() {
    var dark = root.getAttribute('data-theme') === 'dark';
    try {
      var metas = document.querySelectorAll('meta[name="theme-color"]');
      Array.prototype.forEach.call(metas, function (m) { m.setAttribute('content', dark ? '#0b0f14' : '#ffffff'); });
    } catch (_) {}
    try {
      if (window.TrendABAndroid && typeof window.TrendABAndroid.setSystemTheme === 'function') window.TrendABAndroid.setSystemTheme(dark);
    } catch (_) {}
  }
  syncTheme();
  try { new MutationObserver(syncTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] }); } catch (_) {}

  var ids = ['productModal','cartModal','aiAssistModal','myAccountModal','orderModal','chatProductModal','filterModal','custNotifModal','aboutStoreModal','allCatsModal','tdLightboxModal','tdFullSearchPage','tdVisualSearchPage','trendabSearchResultsModal'];
  function visible(el) {
    if (!el) return false;
    if (el.classList.contains('hidden') && !el.classList.contains('open')) return false;
    var cs = getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden';
  }
  var pending = false;
  function check() {
    pending = false;
    var open = false;
    for (var i = 0; i < ids.length; i++) { if (visible(document.getElementById(ids[i]))) { open = true; break; } }
    document.body.classList.toggle('td-overlay-open', open);
  }
  function schedule() { if (!pending) { pending = true; setTimeout(check, 80); } }
  try {
    new MutationObserver(function (muts) {
      for (var k = 0; k < muts.length; k++) {
        var t = muts[k].target;
        if (t && t.id && ids.indexOf(t.id) !== -1) { schedule(); return; }
      }
    }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
  } catch (_) {}
  check();
})();


/* v146 — تجربة تطبيق أصلي: إشارة الجاهزية للغلاف، إزالة سلوك المتصفح، تنظيف SW، وPixel اختياري */
(function () {
  'use strict';
  var A = window.TrendABAndroid;
  var root = document.documentElement;
  if (A) {
    root.classList.add('td-app');
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
        navigator.serviceWorker.getRegistrations().then(function (rs) { rs.forEach(function (r) { r.unregister(); }); }).catch(function () {});
      }
    } catch (_) {}
    var signalled = false;
    function ready() {
      if (signalled) return; signalled = true;
      try { if (typeof A.appReady === 'function') A.appReady(); } catch (_) {}
    }
    function check() { if (document.querySelector('#productGrid .pc')) { ready(); return true; } return false; }
    if (!check()) {
      try {
        var mo = new MutationObserver(function () { if (check()) mo.disconnect(); });
        mo.observe(document.body, { childList: true, subtree: true });
      } catch (_) {}
      setTimeout(ready, 3200);
    }
    // منع قائمة الضغط المطوّل وسحب الصور (سلوك متصفح)
    document.addEventListener('contextmenu', function (e) {
      var t = e.target; if (t && /^(INPUT|TEXTAREA)$/.test(t.tagName)) return; e.preventDefault();
    }, true);
    document.addEventListener('dragstart', function (e) { e.preventDefault(); }, true);
  }

  /* Facebook Pixel: يعمل فقط عند ضبط storeConfig.fbPixelId من لوحة الإدارة؛ لا يغيّر أي منطق للطلبات */
  function initPixel() {
    try {
      var id = window.state && window.state.storeConfig && window.state.storeConfig.fbPixelId;
      if (!id || window.__tdFbq || !/^\d{8,20}$/.test(String(id))) return;
      window.__tdFbq = true;
      !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', String(id)); window.fbq('track', 'PageView');
    } catch (_) {}
  }
  setTimeout(initPixel, 2500); setTimeout(initPixel, 8000);
})();
