/* === store-plus.js === */
/* TrendAB — store-plus.js (v1)
   إضافات اختيارية مستقلة: كلها داخل try/catch ولا تلمس منطق المتجر الأساسي.
   1) زر تثبيت التطبيق (PWA)   2) حساب زبون اختياري (معطّل افتراضياً).
   (سجل البحث والفرز والاقتراحات موجودة أصلاً في المتجر، فلا تُكرَّر هنا) */
(function () {
  'use strict';
  var ls = {
    get: function (k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (_) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (_) {} }
  };
  var esc = window.__esc || function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var $ = function (id) { return document.getElementById(id); };
  var inApp = !!window.TrendABAndroid;

  /* PWA install pill permanently removed */

  /* ---------- 2) حساب زبون اختياري (Firebase Auth عبر REST) ---------- */
  (function accounts() {
    try {
      var cfg = function () { return (window.state && window.state.storeConfig) || (window.__TRENDAB_SSR_STORE__ && window.__TRENDAB_SSR_STORE__.storeConfig) || {}; };
      var API_KEY = 'AIzaSyCmePUxf2uB00U1v_z6eDKaWpMVwoWtqn8';
      var DB = 'https://bushra-online-4f2d7-default-rtdb.firebaseio.com';
      var SKEY = 'trendab_auth_v1';
      function sess() { try { return JSON.parse(ls.get(SKEY) || 'null'); } catch (_) { return null; } }
      function post(url, body) {
        return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error((j.error && j.error.message) || 'ERR'); return j; }); });
      }
      function setSess(j) { ls.set(SKEY, JSON.stringify({ uid: j.localId, email: j.email, idToken: j.idToken, refreshToken: j.refreshToken, exp: Date.now() + (parseInt(j.expiresIn || '3600', 10) - 60) * 1000 })); }
      function token() {
        var s = sess(); if (!s) return Promise.reject(new Error('NO'));
        if (Date.now() < s.exp) return Promise.resolve(s);
        return post('https://securetoken.googleapis.com/v1/token?key=' + API_KEY, { grant_type: 'refresh_token', refresh_token: s.refreshToken }).then(function (j) {
          var n = { uid: j.user_id, email: s.email, idToken: j.id_token, refreshToken: j.refresh_token, exp: Date.now() + (parseInt(j.expires_in || '3600', 10) - 60) * 1000 };
          ls.set(SKEY, JSON.stringify(n)); return n;
        });
      }
      function pushProfile() {
        return token().then(function (s) {
          var p = window.getMyAccountProfile ? window.getMyAccountProfile() : {};
          return fetch(DB + '/users/' + encodeURIComponent(s.uid) + '/profile.json?auth=' + encodeURIComponent(s.idToken), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: p.name || '', phone: p.phone || '', address: p.address || '', updatedAt: Date.now() }) });
        });
      }
      function pullProfile() {
        return token().then(function (s) {
          return fetch(DB + '/users/' + encodeURIComponent(s.uid) + '/profile.json?auth=' + encodeURIComponent(s.idToken)).then(function (r) { return r.ok ? r.json() : null; });
        }).then(function (p) {
          if (!p || typeof p !== 'object') return;
          var cur = window.getMyAccountProfile ? window.getMyAccountProfile() : {};
          if (!cur.name && !cur.phone && !cur.address) {
            ls.set('trendab_profile_v1', JSON.stringify({ name: String(p.name || ''), phone: String(p.phone || ''), address: String(p.address || '') }));
            if (window.openMyAccountModal) { try { var n = $('myAccName'), t = $('myAccPhone'), a = $('myAccAddress'); if (n) n.value = p.name || ''; if (t) t.value = p.phone || ''; if (a) a.value = p.address || ''; } catch (_) {} }
          }
        });
      }
      var MSG = { EMAIL_EXISTS: 'هذا البريد مسجّل مسبقاً', INVALID_LOGIN_CREDENTIALS: 'البريد أو كلمة المرور غير صحيحة', INVALID_PASSWORD: 'كلمة المرور غير صحيحة', EMAIL_NOT_FOUND: 'لا يوجد حساب بهذا البريد', INVALID_EMAIL: 'البريد غير صالح', MISSING_PASSWORD: 'أدخل كلمة المرور', OPERATION_NOT_ALLOWED: 'تسجيل الدخول غير مفعّل بعد' };
      function say(t, ok) { var m = $('tdpAuthMsg'); if (m) { m.textContent = t; m.style.color = ok ? '#0f766e' : '#e11d48'; } }
      function paint() {
        var host = $('tdpAuthBox'); if (!host) return;
        var s = sess();
        host.innerHTML = s
          ? '<div style="font-size:12px;font-weight:800;color:#18181b">✅ مسجّل: ' + esc(s.email) + '</div><div style="font-size:11px;color:#57534e;margin:4px 0 8px">بيانات التوصيل تُزامَن تلقائياً بين أجهزتك.</div><div style="display:flex;gap:8px"><button type="button" id="tdpSync" style="flex:1;padding:8px;border-radius:10px;border:0;background:#0f766e;color:#fff;font-weight:800;font-size:12px;cursor:pointer">مزامنة الآن</button><button type="button" id="tdpOut" style="padding:8px 12px;border-radius:10px;border:1px solid #e7e5e4;background:#fff;font-weight:800;font-size:12px;cursor:pointer">خروج</button></div><div id="tdpAuthMsg" style="font-size:11px;margin-top:6px;font-weight:700"></div>'
          : '<div style="font-size:12px;font-weight:800;color:#18181b;margin-bottom:6px">🔐 دخول اختياري لمزامنة بياناتك</div><input id="tdpEmail" type="email" autocomplete="email" placeholder="البريد الإلكتروني" style="width:100%;border:1px solid #e7e5e4;border-radius:10px;padding:8px 10px;font-size:12px;margin-bottom:6px;direction:ltr" /><input id="tdpPass" type="password" autocomplete="current-password" placeholder="كلمة المرور (6 أحرف على الأقل)" style="width:100%;border:1px solid #e7e5e4;border-radius:10px;padding:8px 10px;font-size:12px;margin-bottom:8px;direction:ltr" /><div style="display:flex;gap:8px"><button type="button" id="tdpIn" style="flex:1;padding:8px;border-radius:10px;border:0;background:#18181b;color:#fff;font-weight:800;font-size:12px;cursor:pointer">دخول</button><button type="button" id="tdpUp" style="flex:1;padding:8px;border-radius:10px;border:1px solid #18181b;background:#fff;font-weight:800;font-size:12px;cursor:pointer">إنشاء حساب</button></div><div id="tdpAuthMsg" style="font-size:11px;margin-top:6px;font-weight:700"></div>';
        var go = function (mode) {
          var e = ($('tdpEmail').value || '').trim(), p = $('tdpPass').value || '';
          if (!e || p.length < 6) return say('أدخل بريداً صالحاً وكلمة مرور من 6 أحرف', false);
          say('جارٍ المعالجة…', true);
          post('https://identitytoolkit.googleapis.com/v1/accounts:' + (mode === 'up' ? 'signUp' : 'signInWithPassword') + '?key=' + API_KEY, { email: e, password: p, returnSecureToken: true })
            .then(function (j) { setSess(j); paint(); return pullProfile().then(pushProfile); })
            .then(function () { say('تم', true); })
            .catch(function (er) { var k = String(er.message || '').split(' ')[0]; say(MSG[k] || 'تعذّر تسجيل الدخول، حاول لاحقاً', false); });
        };
        if (s) {
          $('tdpSync').onclick = function () { say('جارٍ المزامنة…', true); pushProfile().then(function (r) { say(r && r.ok ? 'تمت المزامنة' : 'تعذّرت المزامنة', !!(r && r.ok)); }).catch(function () { say('تعذّرت المزامنة', false); }); };
          $('tdpOut').onclick = function () { ls.del(SKEY); paint(); };
        } else { $('tdpIn').onclick = function () { go('in'); }; $('tdpUp').onclick = function () { go('up'); }; }
      }
      function mount() {
        if (cfg().enableAccounts !== true) return;
        var modal = $('myAccountModal'); if (!modal || $('tdpAuthBox')) return;
        var body = modal.querySelector('.overflow-y-auto'); if (!body) return;
        var box = document.createElement('div'); box.id = 'tdpAuthBox'; box.className = 'bg-stone-50 border border-stone-200 rounded-2xl p-3';
        body.insertBefore(box, body.firstChild); paint();
        try { var sub = modal.querySelector('h3 + p'); if (sub) sub.textContent = 'يُحفظ على جهازك، ويمكنك تسجيل الدخول اختيارياً لمزامنته بين أجهزتك'; } catch (_) {}
      }
      var tries = 0, iv = setInterval(function () { tries++; mount(); if ($('tdpAuthBox') || tries > 20) clearInterval(iv); }, 700);
      document.addEventListener('click', function () { if (cfg().enableAccounts === true && !$('tdpAuthBox')) setTimeout(mount, 50); }, true);
    } catch (_) {}
  })();
})();


/* TrendAB native bridge v68 — safe enhancements */
(function(){
  try {
    // شارة الرسائل غير المقروءة للتطبيق
    window.tdSetAppBadge = function(n){
      try {
        n = parseInt(n,10)||0;
        if (window.TrendABAndroid && window.TrendABAndroid.setBadgeCount) {
          window.TrendABAndroid.setBadgeCount(n);
        }
      } catch(e){}
    };
    window.tdClearAppBadge = function(){
      try {
        if (window.TrendABAndroid && window.TrendABAndroid.clearBadge) window.TrendABAndroid.clearBadge();
        else if (window.TrendABAndroid && window.TrendABAndroid.setBadgeCount) window.TrendABAndroid.setBadgeCount(0);
      } catch(e){}
    };
    // عند فتح تبويب الرسائل امسح الشارة
    var _st = window.switchTab;
    if (typeof _st === 'function' && !window.__tdBadgeHook) {
      window.__tdBadgeHook = 1;
      window.switchTab = function(name){
        var r = _st.apply(this, arguments);
        try { if (name === 'messages') window.tdClearAppBadge(); } catch(e){}
        return r;
      };
    }
    // اهتزاز خفيف عند إضافة للسلة إن وُجد الجسر
    if (!window.__tdHapticCart && typeof window.addToCart === 'function') {
      window.__tdHapticCart = 1;
      var _ac = window.addToCart;
      window.addToCart = function(){
        try { if (window.TrendABAndroid && window.TrendABAndroid.hapticTap) window.TrendABAndroid.hapticTap(); } catch(e){}
        return _ac.apply(this, arguments);
      };
    }
  } catch(e){}
})();
;
/* === store-fixes.js === */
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
;
/* === store-v3.js === */
/* TrendAB — store-v3.js
   ميزات واجهة مستقلة (للقراءة والعرض فقط): لا تعدّل الطلبات ولا السلة ولا المزامنة ولا قواعد Firebase.
   1) عدّاد تنازلي لعروض اليوم   2) شوهد مؤخراً   3) خط تتبّع الطلب داخل «حسابي»
   كل جزء داخل try/catch؛ إن فشل أي جزء لا يتأثر المتجر. */
(function () {
  'use strict';
  var DB = 'https://bushra-online-4f2d7-default-rtdb.firebaseio.com';
  var $ = function (id) { return document.getElementById(id); };
  var ls = {
    get: function (k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (_) {} }
  };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------- 1) عدّاد عروض اليوم: يتجدد كل يوم عند منتصف الليل ---------- */
  (function flashTimer() {
    try {
      var timerEl = null;
      function ensure() {
        var sec = $('flashDealsSection');
        if (!sec) return false;
        if (timerEl && sec.contains(timerEl)) return true;
        var h3 = sec.querySelector('h3');
        if (!h3) return false;
        timerEl = document.createElement('span');
        timerEl.id = 'tdFlashTimer';
        timerEl.className = 'td-flash-timer';
        timerEl.setAttribute('aria-label', 'الوقت المتبقي للعروض');
        h3.appendChild(timerEl);
        return true;
      }
      function tick() {
        var sec = $('flashDealsSection');
        if (!sec || sec.classList.contains('hidden') || document.hidden) return;
        if (!ensure()) return;
        var now = new Date();
        var end = new Date(now); end.setHours(24, 0, 0, 0);
        var s = Math.max(0, Math.floor((end - now) / 1000));
        timerEl.innerHTML = '<span>⏳</span><b>' + pad(Math.floor(s / 3600)) + '</b>:<b>' + pad(Math.floor(s % 3600 / 60)) + '</b>:<b>' + pad(s % 60) + '</b>';
      }
      setInterval(tick, 1000); tick();
    } catch (_) {}
  })();

  /* ---------- 2) شوهد مؤخراً ---------- */
  (function recent() {
    try {
      var KEY = 'td_recent_v1', MAX = 12;
      function read() { try { var a = JSON.parse(ls.get(KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (_) { return []; } }
      function record(id) {
        if (id == null || id === '') return;
        var a = read().filter(function (x) { return String(x) !== String(id); });
        a.unshift(String(id)); ls.set(KEY, JSON.stringify(a.slice(0, MAX)));
      }
      function priceText(p) {
        var d = Number(p.discount || 0), usd;
        try { usd = (typeof getDiscountedUsd === 'function') ? getDiscountedUsd(p) : null; } catch (_) { usd = null; }
        if (usd == null) { var base = Number(p.priceUsd != null ? p.priceUsd : (p.price || 0)); usd = d > 0 ? base * (1 - d / 100) : base; }
        try {
          var cur = window.state && window.state.currency;
          if (cur !== 'USD' && typeof formatSyp === 'function') return formatSyp(usd);
          if (typeof formatUsd === 'function') return formatUsd(usd);
        } catch (_) {}
        return '$' + (Math.round(usd * 100) / 100);
      }
      function render() {
        var st = window.state; if (!st || !Array.isArray(st.products) || !st.products.length) return false;
        var ids = read();
        var items = ids.map(function (id) { return st.products.filter(function (p) { return String(p.id) === String(id) && p.inStock !== false; })[0]; }).filter(Boolean);
        var sec = $('tdRecentSection');
        if (!items.length) { if (sec) sec.classList.add('hidden'); return true; }
        if (!sec) {
          var anchor = $('categoriesGridSection'); if (!anchor || !anchor.parentNode) return false;
          sec = document.createElement('div'); sec.id = 'tdRecentSection'; sec.className = 'space-y-2';
          sec.innerHTML = '<div class="flex items-center justify-between px-1"><h3 class="text-sm font-extrabold text-stone-900">🕘 شوهد مؤخراً</h3><button type="button" id="tdRecentClear" class="text-[11px] font-bold text-stone-500">مسح</button></div><div id="tdRecentCarousel" class="h-scroll pb-1"></div>';
          anchor.parentNode.insertBefore(sec, anchor);
          $('tdRecentClear').onclick = function () { ls.set(KEY, '[]'); render(); };
        }
        sec.classList.remove('hidden');
        $('tdRecentCarousel').innerHTML = items.map(function (p) {
          var d = Number(p.discount || 0);
          return '<div onclick="openProductModal(\'' + esc(p.id) + '\')" style="width:128px;min-width:128px;max-width:128px;" class="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm cursor-pointer flex flex-col">' +
            '<div style="height:110px;width:100%;overflow:hidden;" class="relative bg-stone-100"><img loading="lazy" decoding="async" src="' + esc(p.image) + '" alt="' + esc(p.name) + '" class="w-full h-full object-cover" />' +
            (d > 0 ? '<span class="absolute top-1.5 left-1.5 bg-rose-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">-' + d + '%</span>' : '') + '</div>' +
            '<div class="p-2 space-y-1"><div class="text-[11px] font-extrabold text-stone-900 line-clamp-1">' + esc(p.name) + '</div><div class="text-xs font-extrabold text-rose-600">' + esc(priceText(p)) + '</div></div></div>';
        }).join('');
        return true;
      }
      // سجّل المنتج عند فتحه (لفّ خفيف، لا يغيّر سلوك الدالة الأصلية)
      function hook() {
        if (typeof window.openProductModal !== 'function' || window.__tdRecentHooked) return;
        window.__tdRecentHooked = true;
        var orig = window.openProductModal;
        window.openProductModal = function (id) {
          var r = orig.apply(this, arguments);
          try { record(id); setTimeout(render, 900); } catch (_) {}
          return r;
        };
      }
      hook(); setTimeout(hook, 1500);
      var tries = 0, iv = setInterval(function () { tries++; if (render() || tries > 25) clearInterval(iv); }, 800);
    } catch (_) {}
  })();

  /* ---------- 3) تتبّع الطلب داخل «حسابي» (عرض فقط) ---------- */
  (function tracking() {
    try {
      var STEPS = ['تم الطلب', 'قيد التجهيز', 'في الطريق', 'تم التسليم'];
      function stage(status) {
        var s = String(status || '');
        if (/ملغ|الغ|رفض|مرتجع|فشل/.test(s)) return -1;
        if (/تسليم|سُلّم|سلم|مكتمل|وصل|تم الاستلام/.test(s)) return 3;
        if (/شحن|توصيل|طريق|خرج|مندوب/.test(s)) return 2;
        if (/تجهيز|تحضير|تأكيد|مؤكد|موافق|قبول/.test(s)) return 1;
        return 0;
      }
      function timelineHtml(status) {
        var st = stage(status);
        if (st < 0) return '<div class="td-track-cancel">⛔ ' + esc(status) + '</div>';
        return '<div class="td-track" data-stage="' + st + '"><div class="td-track-label">حالة الطلب: <b>' + esc(status || 'قيد المراجعة') + '</b></div><div class="td-track-steps">' +
          STEPS.map(function (t, i) { return '<div class="td-step' + (i <= st ? ' on' : '') + (i === st ? ' cur' : '') + '"><span class="dot">' + (i < st ? '✓' : (i === st ? '●' : '')) + '</span><span class="lbl">' + t + '</span></div>'; }).join('') + '</div></div>';
      }
      function localStatus(id) {
        try { var o = (window.state.orders || []).filter(function (x) { return x && String(x.id) === String(id); })[0]; return o && o.status; } catch (_) { return ''; }
      }
      function decorate() {
        var box = $('myAccOrdersList'); if (!box) return;
        Array.prototype.forEach.call(box.children, function (card) {
          if (card.getAttribute('data-td-track')) return;
          var first = card.querySelector('span'); var id = first ? first.textContent.trim() : '';
          if (!id) return;
          card.setAttribute('data-td-track', id);
          var holder = document.createElement('div'); holder.className = 'td-track-wrap';
          holder.innerHTML = timelineHtml(localStatus(id) || 'قيد المراجعة');
          var btn = card.querySelector('button');
          card.insertBefore(holder, btn || null);
          // تحديث الحالة الحيّة (قراءة فقط من نفس المسار الذي يستخدمه المتجر)
          try {
            fetch(DB + '/orderStatus/' + encodeURIComponent(id) + '.json?t=' + Date.now())
              .then(function (r) { return r.ok ? r.json() : null; })
              .then(function (d) { if (d && d.status) holder.innerHTML = timelineHtml(d.status); })
              .catch(function () {});
          } catch (_) {}
        });
      }
      function hook() {
        if (typeof window.renderMyAccountOrders !== 'function' || window.__tdTrackHooked) return;
        window.__tdTrackHooked = true;
        var orig = window.renderMyAccountOrders;
        window.renderMyAccountOrders = function () { var r = orig.apply(this, arguments); try { decorate(); } catch (_) {} return r; };
      }
      hook(); setTimeout(hook, 1500);
    } catch (_) {}
  })();

  /* ---------- 4) صف أيقونات الأقسام (Premium Category Rail) ----------
     يستخدم دوال المتجر الموجودة (_applySheinCatTab / _applyQuickChip) فيتزامن مع التمرير بين الصفحات والتبويبات.
     الصف القديم (circularStoryRow) لا يُحذف: يُخفى بصرياً فقط، ويعود فوراً إن تعذّر بناء الصف الجديد. */
  (function categoryRail() {
    try {
      var ICONS = {
        grid: '<rect x="3" y="3" width="8" height="8" rx="2.5" fill="#0f766e" fill-opacity="0.22" stroke="#0f766e" stroke-width="1.8"/><rect x="13" y="3" width="8" height="8" rx="2.5" fill="#14b8a6" fill-opacity="0.3" stroke="#0f766e" stroke-width="1.8"/><rect x="3" y="13" width="8" height="8" rx="2.5" fill="#14b8a6" fill-opacity="0.3" stroke="#0f766e" stroke-width="1.8"/><rect x="13" y="13" width="8" height="8" rx="2.5" fill="#fbbf24" fill-opacity="0.38" stroke="#d97706" stroke-width="1.8"/>',
        all: '<rect x="3" y="3" width="8" height="8" rx="2.5" fill="var(--c1)" fill-opacity="0.22" stroke="var(--c2)" stroke-width="1.8"/><rect x="13" y="3" width="8" height="8" rx="2.5" fill="var(--c2)" fill-opacity="0.35" stroke="var(--c1)" stroke-width="1.8"/><rect x="3" y="13" width="8" height="8" rx="2.5" fill="var(--c2)" fill-opacity="0.35" stroke="var(--c1)" stroke-width="1.8"/><rect x="13" y="13" width="8" height="8" rx="2.5" fill="#fbbf24" fill-opacity="0.35" stroke="#d97706" stroke-width="1.8"/>',
        deals: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" fill="var(--c2)" fill-opacity="0.26" stroke="var(--c2)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="7.5" cy="7.5" r="1.6" fill="#fbbf24"/><path d="M10.5 14.5l4-4" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/>',
        newest: '<path d="M12 2.5l2.2 5.6 5.8 2.1-5.8 2.1L12 18l-2.2-5.7L4 10.2l5.8-2.1z" fill="var(--c2)" fill-opacity="0.3" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><path d="M19 15l.9 2.3L22 18.2l-2.1.9L19 21.5l-.9-2.4-2.1-.9 2.1-.9z" fill="#fbbf24" stroke="#f59e0b" stroke-width="1.2" stroke-linejoin="round"/>',
        local: '<polygon points="13 2 3 14 11.5 14 10.5 22 21 10 12.5 10 13 2" fill="#fbbf24" fill-opacity="0.35" stroke="#f59e0b" stroke-width="1.8" stroke-linejoin="round"/>',
        global: '<circle cx="12" cy="12" r="9.5" fill="var(--c2)" fill-opacity="0.22" stroke="var(--c2)" stroke-width="1.7"/><path d="M2.5 12h19" stroke="var(--c2)" stroke-width="1.5"/><path d="M12 2.5a14 14 0 0 1 3.8 9.5A14 14 0 0 1 12 21.5 14 14 0 0 1 8.2 12 14 14 0 0 1 12 2.5z" fill="var(--c1)" fill-opacity="0.18" stroke="var(--c2)" stroke-width="1.5"/><circle cx="17.5" cy="6.5" r="1.8" fill="#fbbf24"/>',
        shirt: '<path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" fill="var(--c2)" fill-opacity="0.26" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><path d="M9.5 2.5L12 6l2.5-3.5" stroke="#fbbf24" stroke-width="1.5" stroke-linecap="round"/>',
        dress: '<path d="M9 2l3 3.5L15 2l1.6 7.2L20 21.5H4L7.4 9.2z" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><path d="M7.4 9.5h9.2" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/><path d="M10 13.5l2 2 2-2" stroke="var(--c2)" stroke-width="1.4" stroke-linecap="round" opacity="0.75"/>',
        moon: '<path d="M20.5 13.2A8.8 8.8 0 1 1 10.8 3.5a7 7 0 0 0 9.7 9.7z" fill="var(--c2)" fill-opacity="0.3" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><circle cx="17.5" cy="5.5" r="1.4" fill="#fbbf24"/><circle cx="20" cy="9" r="0.9" fill="#fbbf24"/>',
        baby: '<circle cx="12" cy="8" r="4" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7"/><path d="M5 21c0-4.2 3-6.5 7-6.5s7 2.3 7 6.5z" fill="var(--c2)" fill-opacity="0.22" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="17.5" r="1.2" fill="#fbbf24"/>',
        shoe: '<path d="M2.5 17h19v3h-19z" fill="var(--c1)" fill-opacity="0.3" stroke="var(--c2)" stroke-width="1.6" stroke-linejoin="round"/><path d="M4 17c0-5 2.5-8 5.5-8l2.5 2.5c2 1.8 5 2 8 2.5V17z" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/>',
        bag: '<path d="M6 7h12l1.5 13a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 20L6 7z" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 7V5a3 3 0 0 1 6 0v2" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/><rect x="10.5" y="11" width="3" height="2.2" rx="0.8" fill="#fbbf24"/>',
        watch: '<rect x="8.5" y="2" width="7" height="4" rx="1" fill="var(--c2)" fill-opacity="0.25" stroke="var(--c2)" stroke-width="1.5"/><rect x="8.5" y="18" width="7" height="4" rx="1" fill="var(--c2)" fill-opacity="0.25" stroke="var(--c2)" stroke-width="1.5"/><circle cx="12" cy="12" r="6" fill="var(--c2)" fill-opacity="0.22" stroke="var(--c2)" stroke-width="1.8"/><polyline points="12 9 12 12 14.2 13.5" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/>',
        phones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2" stroke="var(--c2)" stroke-width="2" stroke-linecap="round"/><rect x="3" y="13" width="4" height="6.5" rx="2" fill="var(--c2)" fill-opacity="0.35" stroke="var(--c2)" stroke-width="1.6"/><rect x="17" y="13" width="4" height="6.5" rx="2" fill="var(--c2)" fill-opacity="0.35" stroke="var(--c2)" stroke-width="1.6"/>',
        home: '<path d="M3 10.5l9-7.5 9 7.5V20a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 20z" fill="var(--c2)" fill-opacity="0.25" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><rect x="9.5" y="13" width="5" height="8.5" rx="1" fill="#fbbf24" fill-opacity="0.4" stroke="#f59e0b" stroke-width="1.5"/>',
        beauty: '<rect x="7" y="9" width="10" height="12" rx="3" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7"/><rect x="9.5" y="4" width="5" height="5" rx="1" fill="#fbbf24" fill-opacity="0.45" stroke="#f59e0b" stroke-width="1.5"/><path d="M12 2v2" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/>',
        sport: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6" stroke="var(--c2)" stroke-width="2.2" stroke-linecap="round"/><path d="M6.5 12h11" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/>',
        gem: '<polygon points="6 3 18 3 22 9 12 21 2 9" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><path d="M2 9h20M8.5 3l3.5 6 3.5-6M12 9v12" stroke="#fbbf24" stroke-width="1.3" opacity="0.85"/>'
      };
      var PAL = [['#0f766e', '#14b8a6'], ['#be185d', '#f472b6'], ['#1d4ed8', '#60a5fa'], ['#b45309', '#fbbf24'], ['#6d28d9', '#a78bfa'], ['#047857', '#34d399'], ['#be123c', '#fb7185'], ['#0e7490', '#22d3ee']];
      function pick(label) {
        var t = String(label || '');
        if (/بيجام|نوم|منزلي|مخمل|روب/.test(t)) return 'moon';
        if (/نسائ|نساء|فست|عباي|جلابي/.test(t)) return 'dress';
        if (/رجال|شباب|قميص|تيشرت/.test(t)) return 'shirt';
        if (/طفل|أطفال|اطفال|بيبي|رضع/.test(t)) return 'baby';
        if (/حذاء|أحذية|احذية|صندل|بوت|شحاط/.test(t)) return 'shoe';
        if (/حقيب|شنط|محفظ/.test(t)) return 'bag';
        if (/ساع/.test(t)) return 'watch';
        if (/إلكترون|الكترون|سماع|هاتف|جوال|تقنية/.test(t)) return 'phones';
        if (/ديكور|أثاث|اثاث|مطبخ|بيت|منزل/.test(t)) return 'home';
        if (/عطر|جمال|مكياج|عناية|تجميل/.test(t)) return 'beauty';
        if (/رياض|لياقة|جيم/.test(t)) return 'sport';
        if (/إكسسوار|اكسسوار|مجوهر|خاتم|سوار/.test(t)) return 'gem';
        return 'all';
      }
      var PHOTO_ICONS = {
        all: 'img/cat-all.webp',
        deals: 'img/cat-deals.webp',
        newest: 'img/cat-newest.webp',
        local: 'img/cat-local.webp',
        dress: 'img/cat-women.webp',
        shirt: 'img/cat-men.webp',
        baby: 'img/cat-kids.webp',
        watch: 'img/cat-watches.webp',
        phones: 'img/cat-watches.webp',
        gem: 'img/cat-acc.webp'
      };
      function svg(key, label) {
        if (PHOTO_ICONS[key]) {
          return '<img src="' + PHOTO_ICONS[key] + '" alt="' + esc(label || '') + '" class="td-rail-img" loading="eager" decoding="async" />';
        }
        return '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[key] || ICONS.all) + '</svg>';
      }
      function items() {
        var st = window.state || {};
        var list = [
          { id: 'all', label: 'الكل', ico: 'all', fn: "_applyQuickChip('all')" },
          { id: 'deals', label: 'التخفيضات', ico: 'deals', fn: "_applyQuickChip('deals')" },
          { id: 'newest', label: 'وصل حديثاً', ico: 'newest', fn: "_applyQuickChip('newest')" },
          { id: 'local', label: 'محلي سريع', ico: 'local', fn: "_applyQuickChip('local')" }
        ];
        var seen = {};
        var cfg = (st.storeConfig && Array.isArray(st.storeConfig.categories)) ? st.storeConfig.categories : [];
        function addCat(nm) {
          nm = String(nm || '').trim(); if (!nm || nm === 'الكل' || seen[nm]) return; seen[nm] = 1;
          list.push({ id: 'cat:' + nm, label: nm, ico: pick(nm), cat: nm });
        }
        ['نسائي', 'رجالي', 'أطفال', 'ساعات وإلكترونيات'].forEach(addCat);
        cfg.forEach(function (c) { addCat(c && (c.name || c.label || c)); });
        (st.products || []).forEach(function (p) { addCat(p && p.category); });
        list.push({ id: 'global', label: 'عالمي', ico: 'global', fn: "_applyQuickChip('global')" });
        list.push({ id: 'allcats', label: 'جميع الفئات', ico: 'grid', fn: "openAllCatsPage()" });
        return list;
      }
      var sig = '';
      function build() {
        var story = $('circularStoryRow'); if (!story || !story.parentNode) return false;
        var list = items(); var nsig = list.map(function (x) { return x.id; }).join('|');
        var rail = $('tdCatRail');
        if (rail && nsig === sig) return true;
        sig = nsig;
        if (!rail) { rail = document.createElement('div'); rail.id = 'tdCatRail'; rail.className = 'h-scroll td-rail'; rail.setAttribute('role', 'tablist'); story.parentNode.insertBefore(rail, story.nextSibling); }
        rail.innerHTML = list.map(function (it, i) {
          var pal = PAL[i % PAL.length];
          return '<button type="button" role="tab" data-rail="' + esc(it.id) + '" style="--c1:' + pal[0] + ';--c2:' + pal[1] + ';" class="td-rail-item"><span class="td-rail-ico">' + svg(it.ico, it.label) + '</span><span class="td-rail-lbl">' + esc(it.label) + '</span></button>';
        }).join('');
        rail.onclick = function (e) {
          var b = e.target.closest && e.target.closest('.td-rail-item'); if (!b) return;
          var id = b.getAttribute('data-rail'), it = list.filter(function (x) { return x.id === id; })[0]; if (!it) return;
          try { if (window.TrendABAndroid && window.TrendABAndroid.hapticTap) window.TrendABAndroid.hapticTap(); } catch (_) {}
          try {
            if (it.id === 'allcats' && window.openAllCatsPage) window.openAllCatsPage(); else if (it.cat) window._applySheinCatTab(it.cat); else window._applyQuickChip(it.id);
          } catch (_) {}
          markActive();
        };
        document.body.classList.add('td-rail-on');
        markActive(); mirror();
        return true;
      }
      window.__tdMarkRailActive = markActive;
      function markActive() {
        var rail = $('tdCatRail'); if (!rail) return;
        var on = document.querySelector('#quickFilterChips .td-shein-tab.active');
        var id = on ? on.getAttribute('data-shein-tab') : 'all';
        Array.prototype.forEach.call(rail.querySelectorAll('.td-rail-item'), function (b) {
          var act = b.getAttribute('data-rail') === id; b.classList.toggle('active', act); b.setAttribute('aria-selected', act ? 'true' : 'false');
          if (act && rail.scrollTo) { try { rail.scrollTo({ left: b.offsetLeft - rail.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' }); } catch (_) {} }
        });
      }
      // الصف يظهر فقط في الصفحة الرئيسية (مثل الصف القديم) ويتبع تحويل المتجر لصفحة قسم
      function mirror() {
        var story = $('circularStoryRow'), rail = $('tdCatRail'); if (!story || !rail) return;
        rail.style.display = (story.style.display === 'none') ? 'none' : '';
      }
      function boot() {
        if (!build()) return;
        try { new MutationObserver(mirror).observe($('circularStoryRow'), { attributes: true, attributeFilter: ['style'] }); } catch (_) {}
        var chips = $('quickFilterChips');
        if (chips) { try { new MutationObserver(function () { markActive(); }).observe(chips, { subtree: true, attributes: true, attributeFilter: ['class'], childList: true }); } catch (_) {} }
      }
      var n = 0, iv = setInterval(function () {
        n++;
        var ok = false; try { ok = build(); } catch (_) {}
        if (ok && !window.__tdRailBooted) { window.__tdRailBooted = true; boot(); }
        if (n > 40) clearInterval(iv);
      }, 600);
      // إعادة البناء عند تغيّر قائمة الأقسام (مزامنة السحابة)
      setInterval(function () { try { if (window.__tdRailBooted) { build(); markActive(); } } catch (_) {} }, 4000);
    } catch (_) {}
  })();
})();
;
/* === store-v4.js === */
/* TrendAB — store-v4.js
   ترقية تجربة التسوق بأسلوب TrendAB الخاص (يجمع أفضل ما في SHEIN / Trendyol / Noon / SouqAZ / Digishi):
   1) شريط الفرز السريع + مسح الفلاتر النشطة (#tdQuickSortBar)
   2) دوائر الألوان الحقيقية + زر «+ أضف للسلة» السريع على البطاقة
   3) شبكة الفئات الملوّنة مع عدد المنتجات (#tdVisualCatGrid)
*/
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  var COLOR_MAP = [
    [/أسود|اسود|black/i, '#18181b'],
    [/أبيض|ابيض|white|أوف وايت|اوف وايت/i, '#f8fafc'],
    [/كحلي|نيفي|navy/i, '#1e3a8a'],
    [/أزرق|ازرق|سماوي|blue|jeans|جينز/i, '#2563eb'],
    [/أحمر|احمر|red/i, '#dc2626'],
    [/خمري|عنابي|برغندي|burgundy|maroon/i, '#881337'],
    [/زمردي|أخضر|اخضر|زيتي|green|olive/i, '#0f766e'],
    [/بيج|كريمي|رملي|سكري|beige|cream/i, '#d6c7b2'],
    [/بني|جملي|كاكاو|شوكولا|brown|camel/i, '#92400e'],
    [/وردي|زهري|بينك|pink|rose/i, '#f472b6'],
    [/رمادي|رصاصي|فضي|grey|gray|silver/i, '#71717a'],
    [/بنفسجي|موف|ليلكي|purple|violet/i, '#7e22ce'],
    [/أصفر|اصفر|ذهبي|خردلي|yellow|gold/i, '#eab308'],
    [/برتقالي|orange|coral/i, '#ea580c']
  ];

  function mapColorHex(name) {
    var n = String(name || '').trim();
    for (var i = 0; i < COLOR_MAP.length; i++) {
      if (COLOR_MAP[i][0].test(n)) return COLOR_MAP[i][1];
    }
    return '#94a3b8';
  }

  function findProduct(pid) {
    var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    for (var i = 0; i < prods.length; i++) {
      if (String(prods[i].id) === String(pid)) return prods[i];
    }
    return null;
  }

  /* 1) دوائر الألوان + زر + أضف للسلة على كل بطاقة */
  function enhanceProductCards() {
    var cards = document.querySelectorAll('#productGrid .pc[data-pid]');
    cards.forEach(function (card) {
      if (card.dataset.tdV4Done === '1') return;
      var pid = card.dataset.pid;
      var p = findProduct(pid);
      if (!p) return;
      card.dataset.tdV4Done = '1';

      var body = card.querySelector('.pc-body');
      if (!body) return;

      // Color dots
      var colors = Array.isArray(p.colors) ? p.colors.filter(Boolean) : [];
      if (colors.length && !body.querySelector('.td-v4-colors')) {
        var row = document.createElement('div');
        row.className = 'td-v4-colors';
        var show = colors.slice(0, 4);
        row.innerHTML = show.map(function (c) {
          var hex = mapColorHex(c);
          return '<span class="td-v4-dot" title="' + esc(c) + '" style="background:' + hex + ';"></span>';
        }).join('') + (colors.length > 4 ? '<span class="td-v4-more">+' + (colors.length - 4) + '</span>' : '');
        var priceEl = body.querySelector('.pc-price');
        if (priceEl) body.insertBefore(row, priceEl.nextSibling);
        else body.appendChild(row);
      }

    });
  }

  /* 2) شريط الفرز السريع + مسح الفلتر النشط */
  function syncQuickSortBar() {
    var slot = $('tdQuickChipsSlot');
    if (!slot) return;
    var bar = $('tdQuickSortBar');
    var sortSel = $('sortSelect');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'tdQuickSortBar';
      bar.className = 'td-v4-sort-bar h-scroll';
      var opts = [
        { val: 'featured', label: 'الأنسب' },
        { val: 'newest', label: 'الأحدث' },
        { val: 'discount', label: 'الأعلى خصماً' },
        { val: 'price_asc', label: 'الأقل سعراً' },
        { val: 'price_desc', label: 'الأعلى سعراً' }
      ];
      bar.innerHTML = opts.map(function (o) {
        return '<button type="button" class="td-v4-sort-pill" data-sort-val="' + o.val + '">' + o.label + '</button>';
      }).join('') + '<button type="button" id="tdV4ClearFilterBtn" class="td-v4-clear-pill" style="display:none;">مسح الكل ✕</button>';
      slot.insertAdjacentElement('afterend', bar);
      bar.querySelectorAll('.td-v4-sort-pill').forEach(function (b) {
        b.onclick = function () {
          var v = b.dataset.sortVal;
          if (sortSel) {
            // Add missing option safely if needed
            if (!Array.from(sortSel.options).some(function (o) { return o.value === v; })) {
              var opt = document.createElement('option');
              opt.value = v; opt.textContent = b.textContent;
              sortSel.appendChild(opt);
            }
            sortSel.value = v;
            sortSel.dispatchEvent(new Event('change', { bubbles: true }));
          }
          syncQuickSortBar();
        };
      });
      var clr = $('tdV4ClearFilterBtn');
      if (clr) {
        clr.onclick = function () {
          if (typeof window.goToStoreHome === 'function') window.goToStoreHome();
          else if (typeof window.__setStoreFilter === 'function') window.__setStoreFilter('الكل', 'الكل', { dealsOnly: false });
        };
      }
    }
    var curSort = sortSel ? sortSel.value : 'featured';
    bar.querySelectorAll('.td-v4-sort-pill').forEach(function (b) {
      b.classList.toggle('on', b.dataset.sortVal === curSort);
    });
    var clrBtn = $('tdV4ClearFilterBtn');
    if (clrBtn) {
      var hasFilter = (typeof window.activeCategory !== 'undefined' && window.activeCategory !== 'الكل')
        || (typeof window.searchQuery !== 'undefined' && !!window.searchQuery)
        || !!window.wishlistFilterActive
        || (window._quickFilter && window._quickFilter !== 'all');
      clrBtn.style.display = hasFilter ? 'inline-flex' : 'none';
    }
  }

  /* 3) شبكة الفئات الملوّنة بعدد المنتجات */
  var CAT_PASTELS = [
    { bg: 'rgba(15, 118, 110, 0.09)', fg: '#0f766e' },
    { bg: 'rgba(217, 119, 6, 0.10)', fg: '#b45309' },
    { bg: 'rgba(225, 29, 72, 0.08)', fg: '#be123c' },
    { bg: 'rgba(37, 99, 235, 0.09)', fg: '#1d4ed8' },
    { bg: 'rgba(124, 58, 237, 0.09)', fg: '#6d28d9' },
    { bg: 'rgba(5, 150, 105, 0.09)', fg: '#047857' }
  ];

  function renderVisualCatGrid() {
    var grid = $('productGrid');
    if (!grid || !grid.parentNode) return;
    var wrap = $('tdVisualCatGrid');
    var showGrid = (typeof window.activeCategory === 'undefined' || window.activeCategory === 'الكل')
      && (typeof window.searchQuery === 'undefined' || !window.searchQuery)
      && !window.wishlistFilterActive;

    var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    if (!prods.length) {
      if (wrap) wrap.style.display = 'none';
      return;
    }

    var counts = {};
    prods.forEach(function (p) {
      var c = (p && p.category) ? String(p.category).trim() : '';
      if (c) counts[c] = (counts[c] || 0) + 1;
    });
    var cats = Object.keys(counts).slice(0, 6);
    if (cats.length < 2) {
      if (wrap) wrap.style.display = 'none';
      return;
    }

    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'tdVisualCatGrid';
      grid.parentNode.insertBefore(wrap, grid);
    }
    wrap.style.display = showGrid ? 'block' : 'none';
    if (!showGrid) return;

    var sig = cats.map(function (c) { return c + ':' + counts[c]; }).join('|');
    if (wrap.dataset.sig === sig) return;
    wrap.dataset.sig = sig;

    wrap.innerHTML =
      '<div class="td-v4-cat-head"><span>تصفح حسب القسم</span><button type="button" onclick="window.openAllCatsModal && window.openAllCatsModal()">عرض الكل ‹</button></div>' +
      '<div class="td-v4-cat-tiles">' +
      cats.map(function (c, i) {
        var pal = CAT_PASTELS[i % CAT_PASTELS.length];
        var sample = prods.find(function (p) { return p.category === c && p.image; });
        var imgHtml = sample ? '<img src="' + esc(sample.image) + '" alt="' + esc(c) + '" loading="lazy" decoding="async" />' : '';
        return '<button type="button" class="td-v4-cat-tile" data-cat-pick="' + esc(c) + '" style="--tile-bg:' + pal.bg + ';--tile-fg:' + pal.fg + ';">' +
          '<div class="td-v4-tile-top"><strong>' + esc(c) + '</strong><span>+' + counts[c] + '</span></div>' +
          '<div class="td-v4-tile-img">' + imgHtml + '</div>' +
        '</button>';
      }).join('') +
      '</div>';

    wrap.querySelectorAll('.td-v4-cat-tile').forEach(function (b) {
      b.onclick = function () {
        var cat = b.dataset.catPick;
        if (typeof window.__setStoreFilter === 'function') window.__setStoreFilter(cat, 'الكل', { dealsOnly: false });
        else if (typeof window._applySheinCatTab === 'function') window._applySheinCatTab(cat);
      };
    });
  }

  function runAll() {
    try { syncQuickSortBar(); } catch (_) {}
    /* Category icons handled cleanly by #tdV3CatBar */
    try { enhanceProductCards(); } catch (_) {}
  }

  function init() {
    runAll();
    var grid = $('productGrid');
    if (grid && 'MutationObserver' in window) {
      var t = null;
      var mo = new MutationObserver(function () {
        if (t) cancelAnimationFrame(t);
        t = requestAnimationFrame(runAll);
      });
      mo.observe(grid, { childList: true });
    }
    setInterval(runAll, 1800);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
;
/* === store-v5.js === */
/* TrendAB — store-v5.js (v171)
   طبقة استقرار ووصولية وتشخيص. إضافية بالكامل: لا تعدّل الطلبات ولا السلة ولا المزامنة ولا قواعد Firebase.
   كل جزء داخل try/catch؛ فشل أي جزء لا يؤثر على المتجر. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (_) {} return null; }
  var idle = window.requestIdleCallback ? function (f) { window.requestIdleCallback(f, { timeout: 1500 }); } : function (f) { setTimeout(f, 300); };

  /* ---------- 1) سجل أخطاء خفيف + تشخيص (للدعم الفني): window.tdDiag() ---------- */
  var diag = { errors: [], vitals: {}, started: Date.now() };
  try { diag.errors = JSON.parse(ls('td_err_log_v1') || '[]'); } catch (_) { diag.errors = []; }
  function logErr(msg, src, line) {
    try {
      diag.errors.unshift({ t: new Date().toISOString(), m: String(msg || '').slice(0, 160), s: String(src || '').split('/').pop().slice(0, 40), l: line || 0 });
      diag.errors = diag.errors.slice(0, 25); ls('td_err_log_v1', JSON.stringify(diag.errors));
    } catch (_) {}
  }
  window.addEventListener('error', function (e) { logErr(e && e.message, e && e.filename, e && e.lineno); });
  window.addEventListener('unhandledrejection', function (e) { logErr('promise: ' + (e && e.reason && (e.reason.message || e.reason)), '', 0); });
  try {
    new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { diag.vitals.lcp = Math.round(e.startTime); }); }).observe({ type: 'largest-contentful-paint', buffered: true });
    var cls = 0;
    new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { if (!e.hadRecentInput) cls += e.value; }); diag.vitals.cls = Math.round(cls * 1000) / 1000; }).observe({ type: 'layout-shift', buffered: true });
    var tbt = 0;
    new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { tbt += Math.max(0, e.duration - 50); }); diag.vitals.tbt = Math.round(tbt); }).observe({ type: 'longtask', buffered: true });
  } catch (_) {}
  window.tdDiag = function () {
    var n = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
    return { version: ls('td_app_ver'), vitals: diag.vitals, dcl: Math.round(n.domContentLoadedEventEnd || 0), load: Math.round(n.loadEventEnd || 0), dom: d.getElementsByTagName('*').length, errors: diag.errors };
  };

  /* ---------- 2) شريط حالة الاتصال ---------- */
  (function connectivity() {
    var bar = null, hideT = 0;
    function ensure() {
      if (bar) return bar;
      bar = d.createElement('div'); bar.id = 'tdNetBar'; bar.setAttribute('role', 'status'); bar.setAttribute('aria-live', 'polite');
      d.body.appendChild(bar); return bar;
    }
    function show(msg, cls, ms) {
      var b = ensure(); b.className = 'show ' + cls; b.textContent = msg;
      clearTimeout(hideT); if (ms) hideT = setTimeout(function () { b.className = ''; }, ms);
    }
    window.addEventListener('offline', function () { show('📡 لا يوجد اتصال — بيانات محفوظة', 'off', 0); });
    window.addEventListener('online', function () { show('✓ عاد الاتصال', 'on', 2200); });
    if (navigator.onLine === false) setTimeout(function () { show('📡 لا يوجد اتصال — بيانات محفوظة', 'off', 0); }, 800);
  })();

  /* ---------- 3) وصولية: أسماء للأزرار الأيقونية + alt للصور ---------- */
  var NAMES = { '✕': 'إغلاق', '×': 'إغلاق', '✖': 'إغلاق', '↑': 'العودة للأعلى', '♥': 'المفضلة', '♡': 'المفضلة', '‹': 'السابق', '›': 'التالي', '+': 'زيادة', '−': 'إنقاص', '-': 'إنقاص' };
  var ICON_NAMES = { x: 'إغلاق', 'shopping-bag': 'السلة', 'shopping-cart': 'السلة', heart: 'المفضلة', search: 'بحث', menu: 'القائمة', bell: 'الإشعارات', camera: 'بحث بالصورة', 'arrow-up': 'العودة للأعلى', trash: 'حذف', 'trash-2': 'حذف', plus: 'زيادة', minus: 'إنقاص', share: 'مشاركة', 'share-2': 'مشاركة', 'chevron-down': 'توسيع', 'chevron-left': 'السابق', 'chevron-right': 'التالي', user: 'حسابي', 'message-circle': 'الدردشة' };
  function fixA11y() {
    try {
      Array.prototype.forEach.call(d.querySelectorAll('img:not([alt])'), function (im) { im.setAttribute('alt', ''); });
      Array.prototype.forEach.call(d.querySelectorAll('button:not([aria-label]), a[role="button"]:not([aria-label])'), function (b) {
        if (b.getAttribute('title')) { b.setAttribute('aria-label', b.getAttribute('title')); return; }
        var t = (b.textContent || '').replace(/\s+/g, ' ').trim();
        if (t && !NAMES[t]) return;                       // له نص مقروء
        var name = NAMES[t];
        if (!name) { var ic = b.querySelector('[data-lucide]'); if (ic) name = ICON_NAMES[ic.getAttribute('data-lucide')]; }
        if (name) b.setAttribute('aria-label', name);
      });
      Array.prototype.forEach.call(d.querySelectorAll('input:not([aria-label]):not([type="hidden"])'), function (i) {
        var ph = i.getAttribute('placeholder'); if (ph && !i.id) return; if (ph) i.setAttribute('aria-label', ph);
      });
    } catch (_) {}
  }
  var pending = false;
  function scheduleA11y() { if (pending) return; pending = true; idle(function () { pending = false; fixA11y(); }); }
  try { new MutationObserver(scheduleA11y).observe(d.body, { childList: true, subtree: true }); } catch (_) {}
  scheduleA11y();

  /* ---------- 4) صور: تحميل كسول وفك ترميز غير متزامن لأي صورة بلا إعداد ---------- */
  function tuneImages() {
    try {
      var grid = d.getElementById('productGrid'); var i = 0;
      Array.prototype.forEach.call(d.querySelectorAll('img:not([data-td5])'), function (im) {
        im.setAttribute('data-td5', '1');
        if (!im.hasAttribute('decoding')) im.setAttribute('decoding', 'async');
        if (!im.hasAttribute('loading') && !(grid && i++ < 4 && grid.contains(im))) im.setAttribute('loading', 'lazy');
      });
    } catch (_) {}
  }
  var pend2 = false;
  function scheduleImg() { if (pend2) return; pend2 = true; idle(function () { pend2 = false; tuneImages(); }); }
  try { new MutationObserver(scheduleImg).observe(d.body, { childList: true, subtree: true }); } catch (_) {}
  scheduleImg();


  /* ---------- 4) هيكل تحميل سريع + دليل الطلب البسيط للزبون السوري ---------- */
  (function bootSkeletonAndGuide() {
    try {
      var grid = d.getElementById('productGrid');
      if (grid && !grid.children.length) {
        var skel = '<div id="tdBootSkeleton" style="display:contents;">' +
          [1,2,3,4].map(function() {
            return '<div class="td-skel-card"><div class="td-skel-img"></div><div class="td-skel-line" style="width:72%;"></div><div class="td-skel-line" style="width:45%;"></div></div>';
          }).join('') + '</div>';
        grid.innerHTML = skel;
        setTimeout(function() { var s = d.getElementById('tdBootSkeleton'); if (s && grid.children.length > 1) s.remove(); }, 6000);
      }

      window.openTrustGuide = function() {
        var m = d.getElementById('tdTrustGuideModal');
        if (!m) {
          m = d.createElement('div');
          m.id = 'tdTrustGuideModal';
          m.setAttribute('dir', 'rtl');
          m.style.cssText = 'position:fixed;inset:0;z-index:9995;display:flex;align-items:flex-end;justify-content:center;background:rgba(15,23,42,0.52);';
          m.innerHTML =
            '<div style="width:100%;max-width:460px;background:#ffffff;border-radius:22px 22px 0 0;padding:18px 18px 24px;box-shadow:0 -8px 30px rgba(0,0,0,0.2);" onclick="event.stopPropagation()">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">' +
                '<div style="font-size:15px;font-weight:900;color:#0f766e;">🛡️ كيف تطلب من TrendAB بكل سهولة؟</div>' +
                '<button type="button" onclick="document.getElementById(\'tdTrustGuideModal\').style.display=\'none\'" style="width:32px;height:32px;border-radius:50%;border:0;background:#f1f5f9;color:#0f172a;font-weight:900;cursor:pointer;">✕</button>' +
              '</div>' +
              '<div style="display:flex;flex-direction:column;gap:10px;font-size:12.5px;color:#334155;line-height:1.6;">' +
                '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;"><b style="color:#0f172a;">1. اختر ما يعجبك بدون تسجيل حساب:</b> تصفح الأقسام، اختر اللون أو المقاس المتوفر وأضف للسلة فوراً.</div>' +
                '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;"><b style="color:#0f172a;">2. معلومات بسيطة فقط:</b> اكتب اسمك، رقم هاتفك، ومحافظتك لإرسال الطلب وتأكيده معك مباشرة.</div>' +
                '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;"><b style="color:#0f172a;">3. توصيل ومتابعة واضحة:</b> تصل الشحنة خلال 3–4 أيام للمحافظات السورية حسب شركة الشحن، وتتابع حالتها من قسم «طلباتي».</div>' +
              '</div>' +
              '<button type="button" onclick="document.getElementById(\'tdTrustGuideModal\').style.display=\'none\'" style="margin-top:14px;width:100%;padding:11px;border-radius:14px;border:0;background:#0f766e;color:#fff;font-size:13px;font-weight:900;cursor:pointer;">فهمت، متابعة التسوق</button>' +
            '</div>';
          m.onclick = function() { m.style.display = 'none'; };
          d.body.appendChild(m);
        } else {
          m.style.display = 'flex';
        }
      };

      d.addEventListener('DOMContentLoaded', function() {
        var tb = d.getElementById('temuTrustBar');
        if (tb) { tb.style.cursor = 'pointer'; tb.title = 'اضغط لمعرفة طريقة الطلب والتوصيل'; tb.addEventListener('click', window.openTrustGuide); }
      });
    } catch (_) {}
  })();

})();
;
/* === store-v6.js === */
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
;
/* === store-v7.js === */
/* TrendAB — store-v7.js (v176)
   ترقية فخامة المتجر: عارض صور ملء الشاشة بالتمرير، ظهور تدريجي ناعم للصور، وتنبيه سلة تفاعلي. */
(function () {
  'use strict';
  var d = document;

  /* ---------- 1) عارض صور المنتج بملء الشاشة (Lightbox مع سحب يمين/يسار) ---------- */
  var lbIdx = 0, lbImgs = [];
  function ensureLightbox() {
    var lb = d.getElementById('tdPhotoLightbox');
    if (lb) return lb;
    lb = d.createElement('div');
    lb.id = 'tdPhotoLightbox';
    lb.setAttribute('dir', 'rtl');
    lb.style.cssText = 'position:fixed;inset:0;z-index:10050;background:rgba(5,8,15,0.96);display:none;flex-direction:column;align-items:center;justify-content:center;touch-action:pan-y;';
    lb.innerHTML =
      '<div style="position:absolute;top:calc(14px + env(safe-area-inset-top,0px));left:16px;right:16px;display:flex;align-items:center;justify-content:space-between;z-index:2;">' +
        '<span id="tdLbCount" style="color:#fff;font-size:12.5px;font-weight:800;background:rgba(255,255,255,0.14);padding:5px 12px;border-radius:999px;">1 / 1</span>' +
        '<button type="button" id="tdLbClose" aria-label="إغلاق" style="width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,0.18);color:#fff;font-size:18px;font-weight:900;cursor:pointer;">✕</button>' +
      '</div>' +
      '<img id="tdLbImg" alt="معاينة الصورة" style="max-width:96vw;max-height:82vh;object-fit:contain;border-radius:12px;transition:opacity 0.18s ease;" />' +
      '<div style="position:absolute;bottom:calc(18px + env(safe-area-inset-bottom,0px));display:flex;gap:14px;z-index:2;">' +
        '<button type="button" id="tdLbPrev" style="padding:8px 18px;border-radius:999px;border:1px solid rgba(255,255,255,0.24);background:rgba(255,255,255,0.12);color:#fff;font-size:13px;font-weight:800;cursor:pointer;">السابق ›</button>' +
        '<button type="button" id="tdLbNext" style="padding:8px 18px;border-radius:999px;border:1px solid rgba(255,255,255,0.24);background:rgba(255,255,255,0.12);color:#fff;font-size:13px;font-weight:800;cursor:pointer;">‹ التالي</button>' +
      '</div>';
    d.body.appendChild(lb);

    function showLb(i) {
      if (!lbImgs.length) return;
      lbIdx = (i + lbImgs.length) % lbImgs.length;
      var imgEl = d.getElementById('tdLbImg');
      var cntEl = d.getElementById('tdLbCount');
      if (imgEl) { imgEl.style.opacity = '0.4'; imgEl.src = lbImgs[lbIdx]; imgEl.onload = function(){ imgEl.style.opacity = '1'; }; }
      if (cntEl) cntEl.textContent = (lbIdx + 1) + ' / ' + lbImgs.length;
    }
    d.getElementById('tdLbClose').onclick = function () { lb.style.display = 'none'; };
    d.getElementById('tdLbPrev').onclick = function (e) { e.stopPropagation(); showLb(lbIdx - 1); };
    d.getElementById('tdLbNext').onclick = function (e) { e.stopPropagation(); showLb(lbIdx + 1); };
    lb.onclick = function (e) { if (e.target === lb) lb.style.display = 'none'; };
    var sx = 0;
    lb.addEventListener('touchstart', function (e) { if (e.touches && e.touches[0]) sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (!e.changedTouches || !e.changedTouches[0]) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 45) showLb(dx > 0 ? lbIdx - 1 : lbIdx + 1);
    }, { passive: true });
    lb.__show = showLb;
    return lb;
  }

  d.addEventListener('click', function (e) {
    var mImg = e.target && e.target.id === 'modalMainImg' ? e.target : null;
    if (!mImg) return;
    var imgs = [];
    var thumbs = d.querySelectorAll('#modalThumbsRow img');
    thumbs.forEach(function (t) { if (t.src && imgs.indexOf(t.src) === -1) imgs.push(t.src); });
    if (!imgs.length && mImg.src) imgs.push(mImg.src);
    var cur = imgs.indexOf(mImg.src);
    lbImgs = imgs;
    var lb = ensureLightbox();
    lb.style.display = 'flex';
    lb.__show(cur >= 0 ? cur : 0);
  });

  /* ---------- 2) ظهور تدريجي ناعم للصور بدون وميض ---------- */
  function attachFade(img) {
    if (!(img instanceof HTMLImageElement) || img.dataset.tdFade === '1') return;
    img.dataset.tdFade = '1';
    if (img.complete && img.naturalWidth > 0) return;
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.22s ease';
    var done = function () { img.style.opacity = '1'; };
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  }
  d.addEventListener('DOMContentLoaded', function () {
    d.querySelectorAll('#productGrid img, #tdCatPageGrid img').forEach(attachFade);
    if ('MutationObserver' in window) {
      new MutationObserver(function (recs) {
        recs.forEach(function (r) {
          r.addedNodes.forEach(function (n) {
            if (n.nodeType !== 1) return;
            if (n.tagName === 'IMG') attachFade(n);
            else if (n.querySelectorAll) n.querySelectorAll('#productGrid img, #tdCatPageGrid img').forEach(attachFade);
          });
        });
      }).observe(d.documentElement, { childList: true, subtree: true });
    }
  });

  /* ---------- 3) زر سريع «عرض السلة ←» عند الإضافة للسلة ---------- */
  var origToast = window.showToast;
  if (typeof origToast === 'function' && !window.__tdV176ToastWrap) {
    window.__tdV176ToastWrap = true;
    window.showToast = function (msg) {
      var r = origToast.apply(this, arguments);
      if (typeof msg === 'string' && msg.indexOf('السلة') !== -1 && msg.indexOf('فارغة') === -1) {
        var b = d.getElementById('toastBanner');
        if (b && !b.querySelector('.td-toast-go')) {
          var go = d.createElement('button');
          go.type = 'button';
          go.className = 'td-toast-go';
          go.textContent = 'عرض السلة ←';
          go.style.cssText = 'margin-inline-start:10px;background:#0f766e;color:#fff;border:0;border-radius:999px;padding:3px 10px;font-size:11px;font-weight:900;cursor:pointer;';
          go.onclick = function (ev) {
            ev.stopPropagation();
            if (typeof window.closeProductModal === 'function') window.closeProductModal();
            if (typeof window.switchTab === 'function') window.switchTab('cart');
          };
          b.appendChild(go);
        }
      }
      return r;
    };
  }
})();
;
/* === store-v8.js === */
/* TrendAB — store-v8.js (v178)
   1) البحث البصري الحقيقي بالصورة عبر Gemini Vision
   2) متابعة تغيّر حالة الطلب تلقائياً وإشعار الزبون فورياً */
(function () {
  'use strict';
  var d = document;
  var AI_URL = 'https://trendab-ai.trendab-store.workers.dev';
  var DB_URL = 'https://bushra-online-4f2d7-default-rtdb.firebaseio.com';

  function resizeFileToB64(file, maxSide) {
    return new Promise(function (resolve, reject) {
      var fr = new FileReader();
      fr.onerror = reject;
      fr.onload = function () {
        var img = new Image();
        img.onerror = reject;
        img.onload = function () {
          var w = img.width, h = img.height;
          var sc = Math.min(1, maxSide / Math.max(w, h));
          var cw = Math.max(1, Math.round(w * sc)), ch = Math.max(1, Math.round(h * sc));
          var c = d.createElement('canvas'); c.width = cw; c.height = ch;
          var ctx = c.getContext('2d');
          ctx.drawImage(img, 0, 0, cw, ch);
          var dataUrl = c.toDataURL('image/jpeg', 0.78);
          resolve({ b64: dataUrl.split(',')[1] || '', mime: 'image/jpeg', preview: dataUrl });
        };
        img.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }

  function showVisualSearchModal(previewUrl, statusTxt, prods) {
    var m = d.getElementById('tdVisualSearchModal');
    if (!m) {
      m = d.createElement('div');
      m.id = 'tdVisualSearchModal';
      m.setAttribute('dir', 'rtl');
      m.style.cssText = 'position:fixed;inset:0;z-index:10020;background:rgba(15,23,42,0.58);display:flex;align-items:flex-end;justify-content:center;';
      m.onclick = function (e) { if (e.target === m) m.style.display = 'none'; };
      d.body.appendChild(m);
    }
    m.style.display = 'flex';
    var esc = function (s) { return String(s || '').replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };
    var cards = (prods || []).map(function (p) {
      var img = (typeof window.tdThumbUrl === 'function') ? window.tdThumbUrl(p.image || '') : (p.image || '');
      var pr = (typeof window.formatPrice === 'function') ? window.formatPrice(Number(p.priceUsd || 0) * (1 - Number(p.discount || 0) / 100)) : ('$' + p.priceUsd);
      return '<div onclick="document.getElementById(\'tdVisualSearchModal\').style.display=\'none\';if(window.openProductModal)window.openProductModal(\'' + esc(p.id) + '\')" style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;cursor:pointer;text-align:right;">' +
        '<img src="' + esc(img) + '" style="width:100%;height:140px;object-fit:cover;object-position:center 15%;display:block;" />' +
        '<div style="padding:8px;"><div style="font-size:11.5px;font-weight:800;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(p.name) + '</div>' +
        '<div style="font-size:12px;font-weight:900;color:#b45309;margin-top:2px;">' + esc(pr) + '</div></div></div>';
    }).join('');

    m.innerHTML =
      '<div style="width:100%;max-width:480px;max-height:86vh;overflow-y:auto;background:#ffffff;border-radius:22px 22px 0 0;padding:16px 16px 24px;" onclick="event.stopPropagation()">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">' +
          '<div style="font-size:14.5px;font-weight:900;color:#0f766e;">🖼️ البحث بصورة من المعرض</div>' +
          '<button type="button" onclick="document.getElementById(\'tdVisualSearchModal\').style.display=\'none\'" style="width:32px;height:32px;border-radius:50%;border:0;background:#f1f5f9;font-weight:900;cursor:pointer;">✕</button>' +
        '</div>' +
        (previewUrl ? '<div style="display:flex;align-items:center;gap:12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px;margin-bottom:12px;"><img src="' + previewUrl + '" style="width:54px;height:54px;border-radius:10px;object-fit:cover;" /><div style="font-size:12px;font-weight:700;color:#334155;">' + esc(statusTxt) + '</div></div>' : '<div style="font-size:12.5px;color:#334155;margin-bottom:12px;">' + esc(statusTxt) + '</div>') +
        (cards ? '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">' + cards + '</div>' : '') +
      '</div>';
  }

  window.tdOpenVisualSearch = function () {
    var inp = d.getElementById('tdVisualFileInp');
    if (!inp) {
      inp = d.createElement('input');
      inp.id = 'tdVisualFileInp';
      inp.type = 'file';
      inp.accept = 'image/*';
      inp.style.display = 'none';
      d.body.appendChild(inp);
      inp.onchange = async function () {
        var f = inp.files && inp.files[0];
        inp.value = '';
        if (!f) return;
        try {
          var resized = await resizeFileToB64(f, 640);
          showVisualSearchModal(resized.preview, 'جاري تحليل الصورة والبحث في تشكيلة TrendAB...', []);
          var st = window.state || {};
          var prods = Array.isArray(st.products) ? st.products : [];
          var catList = prods.slice(0, 60).map(function (p) {
            return { id: p.id, name: p.name, category: p.category, desc: String(p.desc || '').slice(0, 90), priceUsd: p.priceUsd, discount: p.discount || 0 };
          });
          var res = await fetch(AI_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              message: 'حلل هذه الصورة واختَر أقرب 4 منتجات من الكتالوج تشبهها في النوع أو اللون أو الستايل، واشرح باختصار بالعربية.',
              imageBase64: resized.b64,
              imageMime: resized.mime,
              catalog: catList
            })
          });
          var data = await res.json().catch(function () { return {}; });
          var ids = Array.isArray(data.productIds) ? data.productIds : [];
          var matched = ids.map(function (id) { return prods.filter(function (x) { return String(x.id) === String(id); })[0]; }).filter(Boolean);
          if (!matched.length) matched = prods.slice(0, 4);
          showVisualSearchModal(resized.preview, data.reply || 'أقرب القطع المتوفرة حالياً في المتجر:', matched);
        } catch (err) {
          showVisualSearchModal('', 'تعذر تحليل الصورة حالياً — تحقق من الإنترنت ثم حاول مجدداً.', []);
        }
      };
    }
    inp.click();
  };

  var STATUS_KEY = 'td_seen_order_status_v1';
  async function checkOrderUpdates() {
    try {
      var st = window.state;
      var orders = (st && Array.isArray(st.orders)) ? st.orders : [];
      if (!orders.length || !navigator.onLine) return;
      var seen = {};
      try { seen = JSON.parse(localStorage.getItem(STATUS_KEY) || '{}'); } catch (_) { seen = {}; }
      var changed = false;
      for (var i = 0; i < Math.min(orders.length, 5); i++) {
        var o = orders[i];
        if (!o || !o.id) continue;
        var res = await fetch(DB_URL + '/orderStatus/' + encodeURIComponent(o.id) + '.json', { cache: 'no-store' }).catch(function () { return null; });
        if (!res || !res.ok) continue;
        var info = await res.json().catch(function () { return null; });
        var cur = info && (info.status || info.label);
        if (!cur) continue;
        if (seen[o.id] && seen[o.id] !== cur) {
          if (typeof window.showToast === 'function') window.showToast('📦 تحديث لطلبك #' + String(o.id).slice(-4) + ': ' + cur);
        }
        if (seen[o.id] !== cur) { seen[o.id] = cur; changed = true; }
      }
      if (changed) { try { localStorage.setItem(STATUS_KEY, JSON.stringify(seen)); } catch (_) {} }
    } catch (_) {}
  }
  d.addEventListener('DOMContentLoaded', function () {
    setTimeout(checkOrderUpdates, 3500);
    setInterval(checkOrderUpdates, 90000);
  });
})();

/* === Auto-Load-More Sentinel & Syrian Buyer FAQ v182 === */
;(function () {
  'use strict';
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (ent) {
        if (!ent.isIntersecting) return;
        var btn = ent.target.querySelector('button');
        if (btn && !btn.disabled) btn.click();
      });
    }, { rootMargin: '320px 0px' });
    setInterval(function () {
      var sen = document.getElementById('shopLoadMoreSentinel');
      if (sen && !sen.dataset.tdIo) { sen.dataset.tdIo = '1'; io.observe(sen); }
    }, 800);
  }

  var prevGuide = window.openTrustGuide;
  window.openTrustGuide = function () {
    if (typeof prevGuide === 'function') prevGuide();
    var m = document.getElementById('tdTrustGuideModal');
    if (m && !m.querySelector('#tdFaqBox')) {
      var card = m.firstElementChild;
      var btn = card && card.querySelector('button[onclick*="tdTrustGuideModal"]');
      if (card) {
        var faq = document.createElement('div');
        faq.id = 'tdFaqBox';
        faq.style.cssText = 'margin-top:12px;padding-top:10px;border-top:1px solid #e2e8f0;display:flex;flex-direction:column;gap:6px;font-size:11.5px;color:#475569;';
        faq.innerHTML =
          '<div style="font-weight:900;color:#0f172a;">❓ أسئلة شائعة:</div>' +
          '<div><b>• هل يلزم تسجيل حساب؟</b> لا، اطلب مباشرة بالاسم والرقم والمحافظة.</div>' +
          '<div><b>• كيف أتتبع طلبي؟</b> من قسم «طلباتي» يظهر شريط الحالة لحظة بلحظة.</div>' +
          '<div><b>• هل الصور مطابقة؟</b> نعرض الصور بدقتها الكاملة داخل صفحة المنتج للمعاينة الواضحة.</div>';
        var lastBtn = card.lastElementChild;
        card.insertBefore(faq, lastBtn);
      }
    }
  };
})();

/* === TrendAB v192 — discovery navigation (isolated, DOM-only) === */
;(function () {
  'use strict';
  var d = document;
  function init() {
    var shop = d.getElementById('tab-shop');
    var anchor = d.getElementById('circularStoryRow');
    if (!shop || !anchor || d.getElementById('tdDiscoveryNav')) return;

    var nav = d.createElement('nav');
    nav.id = 'tdDiscoveryNav';
    nav.className = 'td-discovery-nav';
    nav.setAttribute('aria-label', 'اختصارات التسوق');
    nav.innerHTML = [
      ['categoriesGridSection', 'كل الأقسام', '▦'],
      ['productGrid', 'تصفح المنتجات', '✦'],
      ['flashDealsSection', 'العروض', '٪'],
      ['topSearchBarWrap', 'ابحث', '⌕']
    ].map(function (item) {
      return '<button type="button" class="td-discovery-link" data-target="' + item[0] + '"><span aria-hidden="true">' + item[2] + '</span><b>' + item[1] + '</b></button>';
    }).join('');
    anchor.insertAdjacentElement('afterend', nav);

    nav.addEventListener('click', function (ev) {
      var btn = ev.target.closest('button[data-target]');
      if (!btn) return;
      var target = d.getElementById(btn.getAttribute('data-target'));
      if (!target) return;
      if (btn.getAttribute('data-target') === 'flashDealsSection' && target.classList.contains('hidden')) {
        var deals = d.getElementById('noonDealsSection');
        if (deals && !deals.classList.contains('hidden')) target = deals;
        else return;
      }
      target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      if (btn.getAttribute('data-target') === 'topSearchBarWrap') {
        var input = d.getElementById('searchInput');
        if (input) window.setTimeout(function () { input.focus({ preventScroll: true }); }, 180);
      }
    });

    // Keep the shortcut row aligned with real available sections.
    var dealsBtn = nav.querySelector('[data-target="flashDealsSection"]');
    if (dealsBtn) {
      var dealsSection = d.getElementById('flashDealsSection');
      var noonDeals = d.getElementById('noonDealsSection');
      if ((!dealsSection || dealsSection.classList.contains('hidden')) && (!noonDeals || noonDeals.classList.contains('hidden'))) {
        dealsBtn.hidden = true;
      }
    }
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
