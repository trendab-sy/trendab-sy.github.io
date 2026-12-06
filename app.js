const STORAGE_KEY = 'bushra_online_state_v3';

    const DEFAULT_PRODUCTS = [
      {
        id: 'p1',
        name: 'فستان سهرة حرير زمردي',
        category: 'نسائي',
        subCategory: 'فساتين',
        priceUsd: 48,
        sizes: ['S', 'M', 'L', 'XL'],
        desc: 'فستان طويل بقصة انسيابية وقماش حرير فاخر مناسب للمناسبات والسهرات.',
        image: 'img/a-0a424fed33.webp'
      },
      {
        id: 'p2',
        name: 'بليزر كتان بيج مع قميص',
        category: 'رجالي',
        subCategory: 'بلوزات',
        priceUsd: 55,
        sizes: ['M', 'L', 'XL', 'XXL'],
        desc: 'طقم رسمي أنيق من الكتان الطبيعي مع قميص قطني أبيض عالي الجودة.',
        image: 'img/a-a6d9dddeef.webp'
      },
      {
        id: 'p3',
        name: 'هودي قطن ثقيل + جاكيت جينز',
        category: 'رجالي',
        subCategory: 'بلوزات',
        priceUsd: 38,
        sizes: ['S', 'M', 'L', 'XL'],
        desc: 'طقم كاجوال شتوي دافئ بتفاصيل عصرية وخياطة متينة للاستخدام اليومي.',
        image: 'img/a-e559794119.webp'
      },
      {
        id: 'p4',
        name: 'حقيبة جلدية مع سنيكرز أبيض',
        category: 'منوعات وإلكترونيات',
        subCategory: 'منوعات',
        priceUsd: 42,
        sizes: ['38', '39', '40', '41', '42'],
        desc: 'حقيبة كتف من الجلد المحبب مع حذاء رياضي أبيض مريح بتصميم مينيمال.',
        image: 'img/a-f71b4b00ee.webp'
      }
    ];

    const DEFAULT_STATE = {
      currency: 'USD',
      exchangeRate: 14500,
      whatsappNumber: '963900000000',
      facebookUrl: 'https://facebook.com',
      products: DEFAULT_PRODUCTS,
      cart: [],
      orders: [],
      messages: [
        {
          id: 'm_welcome',
          ts: 0,
          sender: 'admin',
          text: 'أهلاً بك في متجرنا! يمكنك تصفح التشكيلة أو إرسال استفسارك هنا.',
          time: 'الآن'
        }
      ]
    ,
      storeConfig: {
        brandName: 'TrendAB',
        brandSub: 'عالم من الأناقة',
        promoEnabled: false,
        promoText: 'توصيل سريع لجميع المحافظات السورية',
        heroBadge: 'اكتشف تشكيلة الموسم',
        heroTitle: 'أناقتك تبدأ من تريند أَب',
        heroSub: 'اطلب مباشرة داخل التطبيق أو عبر واتساب — الدفع بالدولار أو الليرة السورية',
        heroImage: '',
        footerTagline: 'أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.',
        trust1Title: 'توصيل المحافظات',
        trust1Sub: 'شحن سريع ومضمون',
        trust2Title: 'خامات فاخرة وموثوقة',
        trust2Sub: 'اختيارات عصرية وأنيقة',
        trust3Title: 'خدمة مباشرة',
        trust3Sub: 'نحن هنا لمساعدتك',
        primaryColor: '#1c1917',
        accentColor: '#d97706',
        bgColor: '#faf8f5'
      }
    };

    let state = loadState();
    let activeCategory = 'الكل';
    let activeSubCategory = 'الكل';
    let searchQuery = '';
    let shopVisibleCount = 24;
    let shopFilterSignature = '';
    let shopLoadObserver = null;
    let activeTab = 'shop';
    let chatSenderMode = 'customer';
    let adminUnlocked = false;
    let selectedModalProduct = null;
    let selectedModalSize = '';
    let uploadedImageDataUrl = '';

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          return {
            ...DEFAULT_STATE,
            ...parsed,
            products: Array.isArray(parsed.products) && parsed.products.length ? parsed.products : DEFAULT_PRODUCTS,
            cart: Array.isArray(parsed.cart) ? parsed.cart : [],
            orders: Array.isArray(parsed.orders) ? parsed.orders : [],
            messages: Array.isArray(parsed.messages) && parsed.messages.length ? parsed.messages : DEFAULT_STATE.messages
          };
        }
      } catch (e) {}
      const ssrCold = (window.__TRENDAB_SSR_STORE__ && typeof window.__TRENDAB_SSR_STORE__ === 'object') ? window.__TRENDAB_SSR_STORE__ : null;
      if (ssrCold) {
        const base = JSON.parse(JSON.stringify(DEFAULT_STATE));
        if (Array.isArray(ssrCold.products) && ssrCold.products.length) base.products = ssrCold.products;
        if (ssrCold.storeConfig) base.storeConfig = ssrCold.storeConfig;
        if (ssrCold.exchangeRate) base.exchangeRate = ssrCold.exchangeRate;
        if (ssrCold.whatsappNumber) base.whatsappNumber = ssrCold.whatsappNumber;
        if (ssrCold.facebookUrl) base.facebookUrl = ssrCold.facebookUrl;
        if (ssrCold.deliveryNote) base.deliveryNote = ssrCold.deliveryNote;
        return base;
      }
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }

    const IDB_NAME = 'bushra_online_db_v3';
    const IDB_STORE = 'store_state';

    function idbSaveState(data) {
      try {
        if (!('indexedDB' in window)) return;
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          if (!req.result.objectStoreNames.contains(IDB_STORE)) {
            req.result.createObjectStore(IDB_STORE);
          }
        };
        req.onsuccess = () => {
          const tx = req.result.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).put(data, STORAGE_KEY);
        };
      } catch (e) {}
    }

    function idbHydrateState() {
      try {
        if (!('indexedDB' in window)) return;
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          if (!req.result.objectStoreNames.contains(IDB_STORE)) {
            req.result.createObjectStore(IDB_STORE);
          }
        };
        req.onsuccess = () => {
          const tx = req.result.transaction(IDB_STORE, 'readonly');
          const getReq = tx.objectStore(IDB_STORE).get(STORAGE_KEY);
          getReq.onsuccess = () => {
            const parsed = getReq.result;
            if (parsed && Array.isArray(parsed.products) && parsed.products.length) {
              state = { ...DEFAULT_STATE, ...parsed };
              if (typeof applyStoreConfig === 'function') applyStoreConfig();
              syncHeaderLinks();
              renderShop();
              renderCart();
              renderMessages();
              if (adminUnlocked) renderAdmin();
            }
          };
        };
      } catch (e) {}
    }

    function normalizeWhatsapp(num) {
      let d = (num || '963900000000').replace(/\D/g, '');
      if (d.startsWith('09') && d.length === 10) d = '963' + d.slice(1);
      else if (d.startsWith('00')) d = d.slice(2);
      return d || '963900000000';
    }

    function normalizeFacebookUrl(url) {
      let u = (url || 'https://facebook.com').trim();
      if (!u) return 'https://facebook.com';
      if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
      return u;
    }



    function syncHeaderLinks() {
      const fbEl = document.getElementById('fbHeaderLink');
      const waEl = document.getElementById('waHeaderLink');
      if (fbEl) fbEl.href = normalizeFacebookUrl(state.facebookUrl);
      if (waEl) waEl.href = `https://wa.me/${normalizeWhatsapp(state.whatsappNumber)}`;
    }

    function saveCfgCache(cfg) {
      if (!cfg) return;
      try {
        const lite = {
          brandName: cfg.brandName, brandSub: cfg.brandSub,
          promoEnabled: cfg.promoEnabled, promoText: cfg.promoText,
          heroBadge: cfg.heroBadge, heroTitle: cfg.heroTitle, heroSub: cfg.heroSub,
          primaryColor: cfg.primaryColor, accentColor: cfg.accentColor, bgColor: cfg.bgColor,
          cardRadius: cfg.cardRadius, fontFamily: cfg.fontFamily,
          story1Label: cfg.story1Label, story2Label: cfg.story2Label,
          story3Label: cfg.story3Label, story4Label: cfg.story4Label,
          updatedAt: cfg.updatedAt
        };
        localStorage.setItem('bushra_cfg_cache_v1', JSON.stringify(lite));
      } catch (e) {}
    }
    function saveState() {
      idbSaveState(state);
      saveCfgCache(state.storeConfig);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {}
    }

    function showToast(msg) {
      const el = document.getElementById('toastBanner');
      el.textContent = msg;
      el.classList.remove('hidden');
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
    }

    function formatUsd(val) {
      return '$' + Number(val).toFixed(2).replace(/\.00$/, '');
    }

    function formatSyp(usdVal) {
      const syp = Math.round(Number(usdVal) * Number(state.exchangeRate || 150));
      return syp.toLocaleString('en-US') + ' ل.س';
    }

    function formatSypOld(usdVal) {
      const oldSyp = Math.round(Number(usdVal) * Number(state.exchangeRate || 150) * 100);
      return '(' + oldSyp.toLocaleString('en-US') + ' ل.س قديمة)';
    }

    function getDisplayPrice(usdVal) {
      // USD mode: show dollar only
      // SYP mode: show current SYP + (old SYP) underneath
      if (state.currency === 'USD') {
        return { primary: formatUsd(usdVal), secondary: '', oldSyp: '' };
      }
      return {
        primary: formatSyp(usdVal),
        secondary: formatSypOld(usdVal),
        oldSyp: formatSypOld(usdVal)
      };
    }
    window.formatPrice = function(usdVal) { try { return getDisplayPrice(usdVal).primary; } catch(_) { return "$" + Number(usdVal || 0).toFixed(0); } };

    window.getDisplayPrice = getDisplayPrice;
    function goToStoreHome() {
  activeCategory = 'الكل';
  activeSubCategory = 'الكل';
  searchQuery = '';
  const searchInput = document.getElementById('searchInput');
  if (searchInput) searchInput.value = '';
  switchTab('shop');
  renderShop();
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
}
function goToSearchResults() {
  const input = document.getElementById('searchInput');
  if (input) searchQuery = input.value || '';
  if (!String(searchQuery || '').trim()) { goToStoreHome(); return; }
  activeCategory = 'الكل';
  activeSubCategory = 'الكل';
  if (typeof wishlistFilterActive !== 'undefined') wishlistFilterActive = false;
  switchTab('shop');
  renderShop();
  const grid = document.getElementById('productGrid');
  if (grid && typeof grid.scrollIntoView === 'function') {
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    grid.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }
}
function switchTab(tabName) {
      activeTab = tabName;
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      const target = document.getElementById('tab-' + tabName);
      if (target) target.classList.add('active');

      document.querySelectorAll('.nav-btn').forEach(btn => {
        const isCurrent = btn.dataset.tab === tabName;
        btn.classList.toggle('text-stone-900', isCurrent);
        btn.classList.toggle('font-bold', isCurrent);
        btn.classList.toggle('text-stone-400', !isCurrent);
      });

      if (tabName === 'cart') renderCart();
      const _showFloats = tabName === 'shop';
      const _aiW = document.getElementById('floatingAiWrap'); if (_aiW) _aiW.style.display = _showFloats ? 'flex' : 'none';
      const _waB = document.getElementById('floatingWaBtn'); if (_waB) _waB.style.display = _showFloats ? 'inline-flex' : 'none';
      if (tabName === 'messages') { renderMessages(); if (typeof syncMessagesFromCloud === 'function') syncMessagesFromCloud(); }
      lucide.createIcons();
    }

    function renderShop() {
      try { if (typeof renderNoonDealsStrip === 'function') renderNoonDealsStrip(); } catch(_) {}
      const cats = ['الكل', 'نسائي', 'رجالي', 'أطفال', 'ساعات وإلكترونيات'];
      const chipsEl = document.getElementById('categoryChips');
      chipsEl.innerHTML = cats.map(c => {
        const active = c === activeCategory;
        return `<button type="button" data-cat="${c}" class="cat-chip shrink-0 px-4 py-1.5 rounded-full text-xs font-bold transition ${active ? 'bg-stone-900 text-white' : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-100'}">${c}</button>`;
      }).join('');

      chipsEl.querySelectorAll('.cat-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          activeCategory = btn.dataset.cat;
          renderShop();
        });
      });

      const subCats = ['الكل', 'بلوزات', 'بناطيل', 'بيجاما', 'فساتين', 'منوعات', 'إلكترونيات'];
      const subChipsEl = document.getElementById('subCategoryChips');
      subChipsEl.innerHTML = subCats.map(sc => {
        const active = sc === activeSubCategory;
        return `<button type="button" data-subcat="${sc}" class="subcat-chip shrink-0 px-3 py-1 rounded-lg text-[11px] font-bold transition ${active ? 'bg-amber-600 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}">${sc === 'الكل' ? 'كل الأنواع' : sc}</button>`;
      }).join('');

      subChipsEl.querySelectorAll('.subcat-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          activeSubCategory = btn.dataset.subcat;
          renderShop();
        });
      });

      const filtered = state.products.filter(p => {
        const matchCat = activeCategory === 'الكل' || p.category === activeCategory || (activeCategory === 'إلكترونيات' && (p.category || '').includes('إلكترونيات'));
        const pSub = p.subCategory || 'منوعات';
        const matchSub = activeSubCategory === 'الكل' || pSub === activeSubCategory;
        const q = searchQuery.trim().toLowerCase();
        const matchQ = !q || (window.__bilingualMatchesText ? window.__bilingualMatchesText([p.name, p.desc, p.brand, p.category, pSub, p.specs].join(' '), q) : p.name.toLowerCase().includes(q));
        return matchCat && matchSub && matchQ;
      });

      const filterSignature = [activeCategory, activeSubCategory, searchQuery.trim().toLowerCase()].join('|');
      if (filterSignature !== shopFilterSignature) {
        shopFilterSignature = filterSignature;
        shopVisibleCount = 24;
      }
      if (shopLoadObserver) { shopLoadObserver.disconnect(); shopLoadObserver = null; }

      const grid = document.getElementById('productGrid');
      if (!filtered.length) {
        grid.innerHTML = `<div class="col-span-full text-center py-12 text-stone-400 text-sm">لا توجد منتجات مطابقة لبحثك حالياً.</div>`;
        return;
      }

      grid.innerHTML = filtered.slice(0, shopVisibleCount).map(p => {
        const price = getDisplayPrice(p.priceUsd);
        return `
          <article class="bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
            <div class="relative cursor-pointer product-open" data-id="${p.id}">
              <img loading="lazy" decoding="async" src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.src=DEFAULT_PRODUCTS[0].image;" class="w-full aspect-square object-cover bg-stone-100 ${p.inStock === false ? 'opacity-50' : ''}" />
              <span class="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-white/90 text-[10px] font-bold text-stone-800 shadow-sm">${p.category}</span>
              ${p.inStock === false ? '<span class="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[10px] font-extrabold shadow-sm">نفذت الكمية</span>' : ''}
            </div>
            <div class="p-3 flex-1 flex flex-col justify-between gap-2">
              <div>
                <h3 class="text-xs sm:text-sm font-extrabold text-stone-900 line-clamp-1 cursor-pointer product-open" data-id="${p.id}">${p.name}</h3>
                <div class="mt-1 flex items-end justify-between gap-2">
                  <div class="leading-tight">
                    <span class="text-sm font-extrabold text-amber-700">${price.primary}</span>
                    <span class="block text-[10px] text-stone-500">${price.secondary}</span>
                    <span class="block text-[10px] text-stone-400">${price.oldSyp}</span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        `;
      }).join('');

      if (filtered.length > shopVisibleCount) {
        grid.insertAdjacentHTML('beforeend',
          '<div id="shopLoadMoreSentinel" class="col-span-full flex justify-center py-4">' +
          '<button type="button" id="shopLoadMoreBtn" class="px-6 py-3 rounded-full border border-stone-300 bg-white text-stone-700 text-xs font-extrabold shadow-sm">تحميل المزيد</button>' +
          '</div>');
      }

      grid.querySelectorAll('.product-open').forEach(el => {
        el.addEventListener('click', () => openProductModal(el.dataset.id));
      });
      grid.querySelectorAll('.quick-add-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const prod = state.products.find(x => x.id === btn.dataset.add);
          if (prod) addToCart(prod, prod.sizes[0] || 'M');
        });
      });

      const loadMore = function () {
        if (shopVisibleCount >= filtered.length) return;
        shopVisibleCount = Math.min(shopVisibleCount + 24, filtered.length);
        renderShop();
      };
      const loadMoreBtn = document.getElementById('shopLoadMoreBtn');
      if (loadMoreBtn) loadMoreBtn.addEventListener('click', loadMore);
      const sentinel = document.getElementById('shopLoadMoreSentinel');
      if (sentinel && 'IntersectionObserver' in window) {
        shopLoadObserver = new IntersectionObserver(function (entries) {
          if (entries.some(entry => entry.isIntersecting)) loadMore();
        }, { rootMargin: '500px 0px' });
        shopLoadObserver.observe(sentinel);
      }

      lucide.createIcons();
    }

    function openProductModal(productId) {
      const prod = state.products.find(p => p.id === productId);
      if (!prod) return;
      selectedModalProduct = prod;
      selectedModalSize = prod.sizes[0] || 'M';

      document.getElementById('modalImg').src = prod.image;
      document.getElementById('modalCategory').textContent = prod.category;
      document.getElementById('modalTitle').textContent = prod.name;
      document.getElementById('modalDesc').textContent = prod.desc;
      const price = getDisplayPrice(prod.priceUsd);
      document.getElementById('modalPricePrimary').textContent = price.primary;
      document.getElementById('modalPriceSecondary').textContent = price.secondary;
      document.getElementById('modalPriceOldSyp').textContent = '';

      renderModalSizes();
      const modal = document.getElementById('productModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      lucide.createIcons();
    }

    function renderModalSizes() {
      if (!selectedModalProduct) return;
      const container = document.getElementById('modalSizes');
      container.innerHTML = selectedModalProduct.sizes.map(sz => {
        const active = sz === selectedModalSize;
        return `<button type="button" data-sz="${sz}" class="modal-sz-btn px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ${active ? 'bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-700 border-stone-200'}">${sz}</button>`;
      }).join('');

      container.querySelectorAll('.modal-sz-btn').forEach(b => {
        b.addEventListener('click', () => {
          selectedModalSize = b.dataset.sz;
          renderModalSizes();
        });
      });
    }

    function closeProductModal() {
      const modal = document.getElementById('productModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function addToCart(product, size) {
      const existing = state.cart.find(item => item.productId === product.id && item.size === size);
      if (existing) {
        existing.qty += 1;
      } else {
        state.cart.push({
          id: 'c_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          productId: product.id,
          name: product.name,
          priceUsd: product.priceUsd,
          image: product.image,
          size: size,
          qty: 1
        });
      }
      saveState();
      updateBadges();
      showToast('تمت إضافة "' + product.name + '" للسلة');
    }

    function updateBadges() {
      const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
      const badge = document.getElementById('cartBadge');
      if (totalQty > 0) {
        badge.textContent = totalQty;
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }

      const msgBadge = document.getElementById('msgBadge');
      if (state.messages.length > 0) {
        msgBadge.textContent = state.messages.length;
        msgBadge.classList.remove('hidden');
      }
    }

    function renderCart() {
      const container = document.getElementById('cartItemsContainer');
      const totalUsd = state.cart.reduce((sum, item) => sum + item.priceUsd * item.qty, 0);
      const disp = getDisplayPrice(totalUsd);
      document.getElementById('cartTotalPrimary').textContent = disp.primary;
      document.getElementById('cartTotalSecondary').textContent = disp.secondary;

      if (!state.cart.length) {
        container.innerHTML = `
          <div class="bg-white border border-stone-200 rounded-2xl p-8 text-center space-y-2">
            <i data-lucide="shopping-bag" class="w-8 h-8 text-stone-300 mx-auto"></i>
            <p class="text-sm font-bold text-stone-600">سلة المشتريات فارغة</p>
            <p class="text-xs text-stone-400">تصفح المتجر وأضف الملابس التي تعجبك</p>
          </div>
        `;
        lucide.createIcons();
        return;
      }

      container.innerHTML = state.cart.map(item => {
        const p = getDisplayPrice(item.priceUsd * item.qty);
        return `
          <div class="bg-white border border-stone-200 rounded-2xl p-3 flex items-center gap-3 shadow-sm">
            <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover bg-stone-100 shrink-0" />
            <div class="flex-1 min-w-0">
              <h4 class="text-sm font-extrabold text-stone-900 truncate">${item.name}</h4>
              <p class="text-xs text-stone-500">المقاس: <span class="font-bold text-stone-700">${item.size}</span></p>
              <p class="text-xs font-extrabold text-emerald-800 mt-0.5">${p.primary}${p.secondary ? ' <span class="text-stone-400 font-normal text-[11px]">' + p.secondary + '</span>' : ''}</p>
            </div>
            <div class="flex items-center gap-1.5">
              <button type="button" data-dec="${item.id}" class="cart-dec w-7 h-7 rounded-lg bg-stone-100 font-bold text-stone-700">-</button>
              <span class="text-xs font-extrabold w-5 text-center">${item.qty}</span>
              <button type="button" data-inc="${item.id}" class="cart-inc w-7 h-7 rounded-lg bg-stone-100 font-bold text-stone-700">+</button>
            </div>
          </div>
        `;
      }).join('');

      container.querySelectorAll('.cart-inc').forEach(b => {
        b.addEventListener('click', () => {
          const it = state.cart.find(x => x.id === b.dataset.inc);
          if (it) it.qty += 1;
          saveState(); updateBadges(); renderCart();
        });
      });
      container.querySelectorAll('.cart-dec').forEach(b => {
        b.addEventListener('click', () => {
          const idx = state.cart.findIndex(x => x.id === b.dataset.dec);
          if (idx > -1) {
            if (state.cart[idx].qty > 1) state.cart[idx].qty -= 1;
            else state.cart.splice(idx, 1);
          }
          saveState(); updateBadges(); renderCart();
        });
      });

      lucide.createIcons();
    }

    function getProductCode(p) {
      if (!p) return '#000';
      if (p.code) return p.code;
      const raw = String(p.id || p.productId || '100').replace(/[^a-zA-Z0-9]/g, '').slice(-4).toUpperCase();
      return '#' + (raw || '100');
    }

    function buildOrderSummaryText(orderId, name, phone, address, items, totalUsd) {
      const lines = items.map((i, idx) => {
        const prod = state.products.find(p => p.id === i.productId);
        const code = getProductCode(prod || i);
        const lineUsd = i.priceUsd * i.qty;
        return `${idx + 1}) ${i.name} [${code}]\n   • المقاس: ${i.size} | الكمية: ${i.qty}\n   • السعر: ${formatSyp(lineUsd)}`;
      });
      return `🛍️ طلب جديد — TrendAB\n📌 رقم الطلب: ${orderId}\n👤 الاسم: ${name}\n📞 الهاتف: ${phone}\n📍 العنوان: ${address}\n──────────\n${lines.join('\n')}\n──────────\n💰 الإجمالي: ${formatSyp(totalUsd)}`;
    }

    function submitOrder(viaWhatsapp) {
      if (!state.cart.length) {
        showToast('السلة فارغة، أضف منتجاً أولاً');
        return;
      }
      const nameEl = document.getElementById('custName');
      const phoneEl = document.getElementById('custPhone');
      const addrEl = document.getElementById('custAddress');
      const name = (nameEl?.value || '').trim();
      const phone = (phoneEl?.value || '').trim();
      const address = (addrEl?.value || '').trim();
      [nameEl, phoneEl, addrEl].forEach(el => { if (el) el.style.borderColor = ''; });
      let errMsg = '';
      if (!name || name.length < 2) { if (nameEl) nameEl.style.borderColor = '#e11d48'; errMsg = 'يرجى كتابة الاسم الكامل'; }
      else if (!phone || phone.replace(/\D/g,'').length < 8) { if (phoneEl) phoneEl.style.borderColor = '#e11d48'; errMsg = 'يرجى كتابة رقم هاتف صحيح (8 أرقام على الأقل)'; }
      else if (!address || address.length < 3) { if (addrEl) addrEl.style.borderColor = '#e11d48'; errMsg = 'يرجى كتابة العنوان والتفاصيل'; }
      let errBox = document.getElementById('checkoutInlineErr');
      if (!errBox && addrEl && addrEl.closest('.grid')) {
        errBox = document.createElement('div');
        errBox.id = 'checkoutInlineErr';
        errBox.style.cssText = 'display:none;background:#fff1f2;border:1px solid #fecdd3;color:#be123c;border-radius:12px;padding:8px 12px;font-size:12px;font-weight:800;margin-top:8px;text-align:center;';
        addrEl.closest('.grid').insertAdjacentElement('afterend', errBox);
      }
      if (errMsg) { [nameEl, phoneEl, addrEl].forEach(el => { if (el && el.style.borderColor) { el.classList.remove('trendab-shake'); void el.offsetWidth; el.classList.add('trendab-shake'); } });
        if (errBox) { errBox.textContent = '⚠️ ' + errMsg; errBox.style.display = 'block'; }
        else showToast(errMsg);
        return;
      }
      if (errBox) errBox.style.display = 'none';
      if (false) {
        showToast('يرجى تعبئة الاسم ورقم الهاتف والعنوان');
        return;
      }

      if (window.__orderBusy) return;
      window.__orderBusy = true; setTimeout(() => { window.__orderBusy = false; }, 4000);
      const notes = (document.getElementById('custNotes')?.value || '').trim().slice(0, 300);
      try { localStorage.setItem('bushra_cust_profile_v1', JSON.stringify({ name, phone, address, gov: document.getElementById('govSelect')?.value || '' })); } catch (e) {}
      const totalUsd = state.cart.reduce((s, i) => s + i.priceUsd * i.qty, 0);
      const orderId = 'ORD-' + Date.now().toString(36).toUpperCase().slice(-5) + Math.floor(100 + Math.random() * 900);
      const itemsWithImg = state.cart.map(i => {
        const prod = state.products.find(p => p.id === i.productId);
        return {
          ...i,
          code: getProductCode(prod || i),
          image: (function(){ var im = i.image || (prod ? prod.image : ''); return (im && im.indexOf('data:') === 0) ? '' : im; })()
        };
      });
      const summary = buildOrderSummaryText(orderId, name, phone, address + (notes ? '\n📝 ملاحظات: ' + notes : ''), itemsWithImg, totalUsd);

      const newOrder = {
        id: orderId,
        customer: name,
        phone,
        address,
        items: JSON.parse(JSON.stringify(itemsWithImg)),
        totalUsd,
        notes,
        status: 'قيد المراجعة',
        createdAt: new Date().toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' }),
        ts: Date.now(),
        date: new Date().toISOString().slice(0, 10)
      };

      state.orders.unshift(newOrder);
      pushOrderToCloud(newOrder);
      const orderCustMsg = {
        id: 'm_' + Date.now(),
        sender: 'customer',
        text: `طلب جديد (${newOrder.id})`,
        orderData: newOrder,
        time: newOrder.createdAt
      };
      state.messages.push(orderCustMsg);
      pushMessageToCloud(orderCustMsg);
      state.messages.push({
        id: 'm_' + (Date.now() + 1),
        sender: 'admin',
        text: `شكراً ${name}! استلمنا طلبك (${newOrder.id}) بنجاح وسيتم التواصل معك على الرقم ${phone} لتأكيد التوصيل.`,
        time: newOrder.createdAt
      });

      state.cart = [];
      saveState();
      updateBadges();
      renderCart();
      try { const nf = document.getElementById('custNotes'); if (nf) nf.value = ''; } catch (e) {}

      if (viaWhatsapp) {
        const waNum = normalizeWhatsapp(state.whatsappNumber);
        const url = `https://wa.me/${waNum}?text=${encodeURIComponent(summary)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
      } else {
        showToast('تم إرسال الطلب بنجاح إلى لوحة الإدارة والرسائل!');
        switchTab('messages');
      }
    }

    function renderMessages() {
      const box = document.getElementById('chatMessagesBox');
      box.innerHTML = state.messages.map(m => {
        const isCustomer = m.sender === 'customer';
        let extraHtml = '';

        if (m.orderData) {
          const o = m.orderData;
          const itemsHtml = (o.items || []).map(i => {
            const prod = state.products.find(p => p.id === i.productId);
            const imgSrc = i.image || (prod ? prod.image : '');
            const code = i.code || getProductCode(prod || i);
            return `
              <div class="flex items-center gap-2 p-1.5 rounded-lg ${isCustomer ? 'bg-stone-800 border border-stone-700' : 'bg-stone-50 border border-stone-200'}">
                ${imgSrc ? `<img src="${__esc(imgSrc)}" alt="${__esc(i.name)}" class="w-10 h-10 rounded-md object-cover shrink-0" />` : ''}
                <div class="min-w-0 flex-1">
                  <div class="text-[11px] font-bold truncate">${__esc(i.name)} <span class="text-amber-300">(${__esc(code)})</span></div>
                  <div class="text-[10px] opacity-80">مقاس ${__esc(i.size)} × ${__esc(i.qty)} — ${formatSyp(i.priceUsd * i.qty)}</div>
                </div>
              </div>
            `;
          }).join('');
          extraHtml += `
            <div class="mt-2 space-y-1.5">
              <div class="text-[11px] font-extrabold text-amber-300">📌 رقم الطلب: ${__esc(o.id)}</div>
              <div class="text-[11px] opacity-90">👤 ${__esc(o.customer)} | 📞 ${__esc(o.phone)}</div>
              <div class="text-[11px] opacity-90">📍 ${__esc(o.address)}</div>
              <div class="space-y-1 pt-1">${itemsHtml}</div>
              <div class="text-xs font-extrabold pt-1 border-t border-stone-700">الإجمالي: ${formatSyp(o.totalUsd)}</div>
            </div>
          `;
        }

        if (m.productCard) {
          const pc = m.productCard;
          extraHtml += `
            <div onclick="window.openProductModal && window.openProductModal('${String(pc.id).replace(/[^\w-]/g,'')}')" class="mt-2 flex items-center gap-2 p-2 rounded-xl cursor-pointer hover:opacity-90 active:scale-[0.99] transition ${isCustomer ? 'bg-stone-800 border border-stone-700' : 'bg-stone-50 border border-stone-200'}">
              ${pc.image ? `<img src="${__esc(pc.image)}" alt="${__esc(pc.name)}" class="w-12 h-12 rounded-lg object-cover shrink-0" />` : ''}
              <div class="min-w-0 flex-1">
                <div class="text-xs font-extrabold truncate">${__esc(pc.name)}</div>
                <div class="text-[10px] opacity-80">${__esc(pc.code)} • ${__esc(pc.category || '')}</div>
                <div class="text-[11px] font-bold text-amber-300">${formatUsd(pc.priceUsd)} (${formatSyp(pc.priceUsd)})</div>
              </div>
            </div>
          `;
        }

        if (m.image) {
          extraHtml += `<img src="${__esc(m.image)}" onclick="window.openChatLightbox && window.openChatLightbox(this.src)" alt="صورة مرفقة" class="mt-2 rounded-xl max-h-48 object-cover border border-stone-300 cursor-zoom-in" />`;
        }

        return `
          <div class="flex ${isCustomer ? 'justify-start' : 'justify-end'}">
            <div class="max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm shadow-sm ${isCustomer ? 'bg-stone-900 text-white rounded-tr-sm' : 'bg-white border border-stone-200 text-stone-800 rounded-tl-sm'}">
              <div class="text-[10px] font-bold mb-0.5 ${isCustomer ? 'text-amber-300' : 'text-emerald-700'}">${isCustomer ? 'رسالتك' : 'خدمة عملاء TrendAB'}</div>
              ${m.text ? `<p class="leading-relaxed whitespace-pre-line">${__esc(m.text)}</p>` : ''}
              ${extraHtml}
              <div class="text-[10px] opacity-60 mt-1 text-left">${__esc(m.time)}</div>
            </div>
          </div>
        `;
      }).join('');
      box.scrollTop = box.scrollHeight;
    }

    // Event Bindings
    document.getElementById('currencyToggleBtn')?.addEventListener('click', () => {
      state.currency = state.currency === 'USD' ? 'SYP' : 'USD';
      if (document.getElementById('currencyLabel')) document.getElementById('currencyLabel').textContent = state.currency === 'USD' ? 'USD $' : 'SYP ل.س';
      saveState();
      renderShop();
      if (activeTab === 'cart') renderCart();
    });

    document.getElementById('searchInput').addEventListener('input', e => {
      searchQuery = e.target.value;
      renderShop();
    });
    document.getElementById('searchInput').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); goToSearchResults(); } });

    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.getElementById('closeModalBtn').addEventListener('click', closeProductModal);
    document.getElementById('productModal').addEventListener('click', e => {
      if (e.target.id === 'productModal') closeProductModal();
    });
    document.getElementById('modalAddToCartBtn').addEventListener('click', () => {
      if (selectedModalProduct) {
        addToCart(selectedModalProduct, selectedModalSize);
        closeProductModal();
      }
    });

    document.getElementById('clearCartBtn').addEventListener('click', () => {
      state.cart = [];
      saveState(); updateBadges(); renderCart();
      showToast('تم إفراغ السلة');
    });

    document.getElementById('submitInAppOrderBtn').addEventListener('click', () => submitOrder(false));
    document.getElementById('submitWhatsappOrderBtn').addEventListener('click', () => submitOrder(true));

    document.getElementById('chatForm').addEventListener('submit', e => {
      e.preventDefault();
      const input = document.getElementById('chatInput');
      const txt = input.value.trim();
      if (!txt) return;
      const newMsg = {
        id: 'm_' + Date.now(),
        sender: chatSenderMode,
        text: txt,
        time: new Date().toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' })
      };
      state.messages.push(newMsg);
      pushMessageToCloud(newMsg);
      input.value = '';
      saveState(); updateBadges(); renderMessages();
    });
    // Chat: Attach Product Picker
    const chatProductModal = document.getElementById('chatProductModal');
    document.getElementById('attachProductBtn')?.addEventListener('click', () => {
      const list = document.getElementById('chatProductPickerList');
      list.innerHTML = state.products.map(p => `
        <button type="button" data-pick-prod="${p.id}" class="w-full flex items-center gap-3 p-2.5 rounded-xl border border-stone-200 hover:bg-stone-100 text-right transition">
          <img loading="lazy" decoding="async" src="${p.image}" alt="${p.name}" class="w-12 h-12 rounded-lg object-cover shrink-0 bg-stone-100" />
          <div class="min-w-0 flex-1">
            <div class="text-xs font-extrabold text-stone-900 truncate">${p.name} <span class="text-amber-700">(${getProductCode(p)})</span></div>
            <div class="text-[11px] text-stone-500">${p.category} • ${formatUsd(p.priceUsd)} (${formatSyp(p.priceUsd)})</div>
          </div>
        </button>
      `).join('');
      list.querySelectorAll('[data-pick-prod]').forEach(btn => {
        btn.addEventListener('click', () => {
          const p = state.products.find(x => x.id === btn.dataset.pickProd);
          if (!p) return;
          const prodMsg = {
            id: 'm_' + Date.now(),
            sender: chatSenderMode,
            text: `استفسار عن المنتج: ${p.name} (${getProductCode(p)})`,
            productCard: { id: p.id, name: p.name, code: getProductCode(p), category: p.category, priceUsd: p.priceUsd, image: p.image },
            time: new Date().toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' })
          };
          state.messages.push(prodMsg);
          pushMessageToCloud(prodMsg);
          saveState();
          updateBadges();
          renderMessages();
          chatProductModal.classList.add('hidden');
          chatProductModal.classList.remove('flex');
        });
      });
      chatProductModal.classList.remove('hidden');
      chatProductModal.classList.add('flex');
    });
    document.getElementById('closeChatProductModalBtn')?.addEventListener('click', () => {
      chatProductModal.classList.add('hidden');
      chatProductModal.classList.remove('flex');
    });

    // Chat: Send Image from Phone
    document.getElementById('chatImageInput')?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const imgUrl = await compressImageFile(file);
        const imgMsg = {
          id: 'm_' + Date.now(),
          sender: chatSenderMode,
          text: 'صورة مرفقة',
          image: imgUrl,
          time: new Date().toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' })
        };
        state.messages.push(imgMsg);
        pushMessageToCloud(imgMsg);
        saveState();
        updateBadges();
        renderMessages();
      } catch (err) {
        showToast('تعذر إرفاق الصورة');
      }
      e.target.value = '';
    });

    // Share Product Image + Details to WhatsApp
    document.getElementById('modalShareWaBtn')?.addEventListener('click', () => {
      const p = selectedModalProduct;
      if (!p) return;
      const fUsd = typeof getDiscountedUsd === 'function' ? getDiscountedUsd(p) : p.priceUsd;
      const sz = selectedModalSize || (p.sizes && p.sizes[0]) || 'M';
      const colTxt = selectedModalColor ? `\n🎨 اللون: ${selectedModalColor}` : '';
      const imgLine = (p.image && /^https?:\/\//i.test(p.image)) ? `\n🖼️ صورة القطعة: ${p.image}` : '';
      const brandTxt = typeof getBrandName === 'function' ? getBrandName() : 'TrendAB';
      const caption = `🛍️ طلب عبر واتساب — ${brandTxt}\n📌 القطعة: ${p.name} (${getProductCode(p)})\n💰 السعر: ${formatSyp(fUsd)} (${formatUsd(fUsd)})\n📏 المقاس: ${sz}${colTxt}${imgLine}`;
      const waNum = normalizeWhatsapp(state.whatsappNumber);
      window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(caption)}`, '_blank', 'noopener,noreferrer');
    });


    
    function getBrandName() {
      // الواجهة العامة: TrendAB فقط — الاسم العربي في القائمة الجانبية فقط
      return 'TrendAB';
    }
    function escSafe(s) {
      return String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    }

    function applyStoreConfig() {
      const cfg = state.storeConfig || {};
      if (cfg.primaryColor) document.documentElement.style.setProperty('--brand-primary', cfg.primaryColor);
      if (cfg.accentColor) document.documentElement.style.setProperty('--brand-accent', cfg.accentColor);
      if (cfg.bgColor) document.documentElement.style.setProperty('--brand-bg', /^#eef7f5$/i.test(String(cfg.bgColor || '').trim()) ? '#F8F9FA' : cfg.bgColor);
      const colorVars = { textColor:'--brand-text', cardColor:'--brand-card', supportColor:'--brand-support', extraColor:'--brand-extra', trendColor:'--trendab-trend', trendAColor:'--trendab-a', trendBColor:'--trendab-b' };
      Object.entries(colorVars).forEach(([key, cssVar]) => { if (cfg[key]) document.documentElement.style.setProperty(cssVar, cfg[key]); });
      // Trend word always black (fixed brand rule)
      document.documentElement.style.setProperty('--trendab-trend', '#111111');
      if (cfg.fontFamily) {
        document.documentElement.style.fontFamily = cfg.fontFamily;
        document.body.style.fontFamily = cfg.fontFamily;
      }

      const bn = document.getElementById('headerBrandName');
      const bs = document.getElementById('headerBrandSub');
      if (cfg.brandName && /bushra|بشرى/i.test(String(cfg.brandName))) cfg.brandName = 'TrendAB';
      if (bn) {
        // الواجهة فوق: TrendAB فقط بالألوان المعتمدة — العربي فقط بالقائمة الجانبية
        bn.innerHTML = '<span class="trendab-hdr-main" style="color:#18181B;">Trend</span><span class="trendab-hdr-ab" style="background:linear-gradient(135deg,#14B8A6,#0F766E);-webkit-background-clip:text;-webkit-text-fill-color:transparent;color:#0F766E;">AB</span>';
      }
      if (cfg.brandName && /bushra|بشرى/i.test(String(cfg.brandName))) cfg.brandName = 'TrendAB';
      const _brand = getBrandName();
      document.title = 'TrendAB | تريند أَب — عالم من الأناقة';
      const fbn = document.getElementById('footerBrandName'); if (fbn) fbn.textContent = _brand;
      const fbn2 = document.getElementById('footerBrandTitle'); if (fbn2 && !/^trendab$/i.test(_brand)) fbn2.textContent = _brand;
      const fbs = document.getElementById('footerBrandSub'); if (fbs) { const _sub = (cfg.brandSub || '').trim(); fbs.textContent = (!_sub || /^(ال[أا]زياء العصرية|بوتيك الأزياء العصري)$/.test(_sub)) ? 'عالم من الأناقة' : _sub; }
      const fbm = document.getElementById('footerBrandMark'); if (fbm) fbm.textContent = _brand.charAt(0).toUpperCase();
      const ftg = document.getElementById('footerTagline'); if (ftg) ftg.textContent = cfg.footerTagline || 'أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.';
      const _setTxt = (id, v) => { const el = document.getElementById(id); if (el && v) el.textContent = v; };
      // Normalize legacy copy to the stronger brand phrases
      const _mapLegacy = (v, map) => {
        const t = String(v || '').trim();
        return map[t] || t;
      };
      const trust2SubMap = { 'أحدث صيحات الأناقة': 'اختيارات عصرية وأنيقة', 'أحدث صيحات الأناقه': 'اختيارات عصرية وأنيقة' };
      const trust3SubMap = { 'نرد عليك فوراً': 'نحن هنا لمساعدتك', 'نرد عليك فورا': 'نحن هنا لمساعدتك' };
      const taglineMap = { 'إطلالات عصرية مختارة لتناسب ذوقك كل يوم.': 'أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.', 'إطلالات عصرية مختارة لتناسب ذوقك كل يوم': 'أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.', 'أناقتك تبدأ من تريند أَب — اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.': 'أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.', 'أناقتك تبدأ من تريند أَب — اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك': 'أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.', 'أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك': 'أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.', 'أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.': 'أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.' };
      if (cfg.trust2Sub) cfg.trust2Sub = _mapLegacy(cfg.trust2Sub, trust2SubMap) || 'اختيارات عصرية وأنيقة';
      if (cfg.trust3Sub) cfg.trust3Sub = _mapLegacy(cfg.trust3Sub, trust3SubMap) || 'نحن هنا لمساعدتك';
      if (cfg.footerTagline) cfg.footerTagline = _mapLegacy(cfg.footerTagline, taglineMap); if (ftg) ftg.textContent = cfg.footerTagline || 'أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.';
      if (cfg.heroBadge === 'تشكيلة الموسم الجديد') cfg.heroBadge = 'اكتشف تشكيلة الموسم';
      if (cfg.heroTitle === 'أناقة يومية بتفاصيل فاخرة' || cfg.heroTitle === 'أناقة بتفاصيل فاخرة') cfg.heroTitle = 'أناقتك تبدأ من تريند أَب';
      _setTxt('trust1Title', cfg.trust1Title || 'توصيل المحافظات'); _setTxt('trust1Sub', cfg.trust1Sub || 'شحن سريع ومضمون');
      _setTxt('trust2Title', cfg.trust2Title || 'خامات فاخرة وموثوقة'); _setTxt('trust2Sub', cfg.trust2Sub || 'اختيارات عصرية وأنيقة');
      _setTxt('trust3Title', cfg.trust3Title || 'خدمة مباشرة'); _setTxt('trust3Sub', cfg.trust3Sub || 'نحن هنا لمساعدتك');
      _setTxt('footerCreditLabel', cfg.footerCreditLabel); _setTxt('footerCreditName', cfg.footerCreditName);
      const aih = document.getElementById('aiModalBrandTitle'); if (aih) aih.textContent = 'تريند · رفيقك بالتسوق';
      try {
        if (typeof aiHistory !== 'undefined' && Array.isArray(aiHistory) && aiHistory[0] && aiHistory[0].role === 'bot') {
          aiHistory[0].text = `أهلاً بك بمتجر TrendAB! أنا تريند، رفيقك بالتسوق 😊 شو عبالك اليوم؟ اسألني عن أي قطعة، مقاس، أو سعر وبفرجيك أحلى الخيارات!`;
        }
      } catch (e) {}
      if (Array.isArray(state.messages) && state.messages[0] && state.messages[0].id === 'm1') {
        state.messages[0].text = `أهلاً بك في متجر ${_brand}! يمكنك تصفح التشكيلة أو إرسال استفسارك هنا.`;
      }
      if (bs && cfg.brandSub) bs.textContent = /^(ال[أا]زياء العصرية|بوتيك الأزياء العصري)$/.test(cfg.brandSub.trim()) ? 'عالم من الأناقة' : cfg.brandSub;

      const promoBar = document.getElementById('promoBannerBar');
      const promoTxt = document.getElementById('promoBannerText');
      if (promoBar && promoTxt) {
        promoTxt.textContent = cfg.promoText || '';
        promoBar.classList.toggle('hidden', !cfg.promoEnabled || !cfg.promoText);
      }

      const hb = document.getElementById('heroBadgeText');
      const ht = document.getElementById('heroTitleText');
      const hs = document.getElementById('heroSubText');
      const hi = document.getElementById('heroBannerImg');
      if (hb && cfg.heroBadge) hb.textContent = cfg.heroBadge;
      if (ht && cfg.heroTitle) ht.textContent = cfg.heroTitle;
      if (hs && cfg.heroSub) hs.textContent = cfg.heroSub;
      if (hi && cfg.heroImage) hi.src = cfg.heroImage;
    }

    try {
      const _cachedCfg = JSON.parse(localStorage.getItem('bushra_cfg_cache_v1') || 'null');
      if (_cachedCfg && typeof _cachedCfg === 'object') {
        state.storeConfig = { ...(state.storeConfig || {}), ..._cachedCfg };
      }
    } catch (e) {}
    applyStoreConfig();

    // Cloud Sync (Firebase Realtime Database REST API)
    const CLOUD_DB_URL = "https://bushra-online-4f2d7-default-rtdb.firebaseio.com"; // ضع رابط Firebase هنا لتفعيل المزامنة الفورية

    async function syncFromCloud() {
      if (!CLOUD_DB_URL) return;
      const baseUrl = CLOUD_DB_URL.replace(/\/$/, '');
      try {
        let data = null;
        if (window.__earlyStoreData) {
          try { data = await window.__earlyStoreData; } catch (_) {}
          window.__earlyStoreData = null;
        }
        if (!data) {
          const res = await fetch(`${baseUrl}/store.json?t=${Date.now()}`, { cache: 'no-store' });
          if (res.ok) data = await res.json();
        }
        if (data) {
          if (data && typeof data === 'object') {
            const prevSig = JSON.stringify({
              p: (state.products || []).map(x => [x.id, x.name, x.priceUsd, x.discount, x.category, x.image]),
              r: state.exchangeRate,
              u: state.storeConfig?.updatedAt || 0,
              t: state.storeConfig?.promoBannerText || ''
            });
            if (data.productsCleared === true) state.products = []; else if (Array.isArray(data.products) && (data.products.length || Number(data.updatedAt || 0) > 0)) state.products = data.products;
            if (data.exchangeRate) state.exchangeRate = Number(data.exchangeRate) || state.exchangeRate;
            if (data.whatsappNumber) state.whatsappNumber = data.whatsappNumber;
            if (data.facebookUrl) state.facebookUrl = data.facebookUrl;
            if (data.storeConfig) {
              const curTs = Number(state.storeConfig?.updatedAt || 0);
              const newTs = Number(data.storeConfig?.updatedAt || 0);
              if (!curTs || newTs >= curTs) {
                state.storeConfig = { ...(state.storeConfig || {}), ...data.storeConfig };
              }
            }
            const nextSig = JSON.stringify({
              p: (state.products || []).map(x => [x.id, x.name, x.priceUsd, x.discount, x.category, x.image]),
              r: state.exchangeRate,
              u: state.storeConfig?.updatedAt || 0,
              t: state.storeConfig?.promoBannerText || ''
            });
            const alreadyPainted = !!document.querySelector('#productGrid .pc');
            await saveState();
            if (!alreadyPainted || prevSig !== nextSig) {
              applyStoreConfig();
              syncHeaderLinks();
              renderShop();
            }
          }
        }
        /* old shared /messages.json removed */
      } catch (e) {}
    }

    async function pushOrderToCloud(orderObj) {
      if (!CLOUD_DB_URL) return;
      const baseUrl = CLOUD_DB_URL.replace(/\/$/, '');
      try {
        await fetch(baseUrl + '/orders/' + encodeURIComponent(orderObj.id) + '.json', {
          method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(orderObj)
        });
      } catch (e) {}
    }

    async function pushMessageToCloud(msgObj) {
      if (!CLOUD_DB_URL || !msgObj || !msgObj.id) return;
      const baseUrl = CLOUD_DB_URL.replace(/\/$/, '');
      try {
        await fetch(baseUrl + '/messages/' + encodeURIComponent(msgObj.id) + '.json', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(msgObj)
        });
      } catch (e) {}
    }

    async function syncMessagesFromCloud() {}
    // Init
    if (document.getElementById('currencyLabel')) document.getElementById('currencyLabel').textContent = state.currency === 'USD' ? 'USD $' : 'SYP ل.س';


    syncHeaderLinks();
    idbHydrateState();
    updateBadges();
    
    window.BUSHRA_CLIENT_ID = (function() {
      try {
        let cid = localStorage.getItem('bushra_client_id_v1');
        if (!cid) {
          cid = 'c_' + (function(){try{var a=new Uint8Array(16);crypto.getRandomValues(a);return Array.from(a,function(b){return b.toString(16).padStart(2,'0')}).join('')}catch(e){return Date.now().toString(36)+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)}})();
          localStorage.setItem('bushra_client_id_v1', cid);
        }
        if (!localStorage.getItem('bushra_chat_v15_clean')) {
          window._justMigratedV15 = true;
          localStorage.setItem('bushra_chat_v15_clean', '1');
          state.messages = [{ id: 'm_welcome', sender: 'admin', text: 'أهلاً بك في متجرنا! يمكنك تصفح التشكيلة أو إرسال استفسارك هنا.', time: 'الآن', ts: 0 }];
          try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
              const p = JSON.parse(raw);
              p.messages = state.messages;
              localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
            }
          } catch (e) {}
        }
        return cid;
      } catch (e) {
        return 'c_' + Date.now().toString(36);
      }
    })();

    // === UNIFIED V8: ROCK-SOLID SYNC, FULL SHOP RENDERING, HERO CAROUSEL, NOTIFICATIONS & LOCAL AI ===
    window._cloudStoreLoaded = false;
    function readLocalArraySafe005(storageKey) {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(value) ? value : [];
  } catch (error) { return []; }
}
let wishlistIds = new Set(readLocalArraySafe005('bushra_wishlist_v1'));
    let currentSortMode = 'newest';
    let selectedModalColor = '';
    let wishlistFilterActive = false;

    const DEFAULT_CUSTOM_BUTTONS = [
      { id: 'b1', label: 'التخفيضات 🏷️', bg: '#e11d48', color: '#ffffff', action: 'deals' },
      { id: 'b2', label: 'وصل حديثاً ✨', bg: '#1c1917', color: '#fcd34d', action: 'newest' },
      { id: 'b3', label: 'ملابس نسائية 👗', bg: '#ffffff', color: '#1c1917', action: 'cat:نسائي' },
      { id: 'b4', label: 'ملابس رجالية 👔', bg: '#ffffff', color: '#1c1917', action: 'cat:رجالي' },
      { id: 'b5', label: 'إلكترونيات 🎧', bg: '#ffffff', color: '#1c1917', action: 'cat:إلكترونيات' },
      { id: 'b6', label: 'أطفال 🧸', bg: '#ffffff', color: '#1c1917', action: 'cat:أطفال' }
    ];

    function compressImageFile(file, maxDim = 760, quality = 0.7) {
      return new Promise((resolve, reject) => {
        if (!file) return reject(new Error('no file'));
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('read error'));
        reader.onload = ev => {
          const dataUrl = ev.target.result;
          const img = new Image();
          img.onerror = () => resolve(dataUrl);
          img.onload = () => {
            try {
              let w = img.width, h = img.height;
              if (w > maxDim || h > maxDim) {
                if (w > h) { h = Math.round(h * maxDim / w); w = maxDim; }
                else { w = Math.round(w * maxDim / h); h = maxDim; }
              }
              const canvas = document.createElement('canvas');
              canvas.width = w; canvas.height = h;
              canvas.getContext('2d').drawImage(img, 0, 0, w, h);
              resolve(canvas.toDataURL('image/jpeg', quality));
            } catch (err) { resolve(dataUrl); }
          };
          img.src = dataUrl;
        };
        reader.readAsDataURL(file);
      });
    }

    function getDiscountedUsd(p) {
      const d = Number(p.discount || 0);
      if (d > 0 && d < 95) return Number((Number(p.priceUsd) * (1 - d / 100)).toFixed(2));
      return Number(p.priceUsd);
    }

    function toggleWishlist(id, ev) {
      if (ev) ev.stopPropagation();
      if (wishlistIds.has(id)) wishlistIds.delete(id);
      else wishlistIds.add(id);
      try { localStorage.setItem('bushra_wishlist_v1', JSON.stringify([...wishlistIds])); } catch (e) {}
      renderShop();
    }

    function getOriginBadgeHtml(p, compact) {
      if (p.origin === 'global') {
        return `<span class="inline-flex items-center gap-0.5 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">${compact ? '🌍 عالمي' : '🌍 منتج عالمي مستورد'}</span>`;
      }
      return `<span class="inline-flex items-center gap-0.5 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">${compact ? '🏪 محلي' : '🏪 منتج محلي داخل سوريا (3–4 أيام)'}</span>`;
    }

    function updateGovEta() {
      const gov = document.getElementById('govSelect')?.value || 'حلب';
      const lbl = document.getElementById('govEtaLabel');
      if (lbl) lbl.textContent = '3–4 أيام حسب شركة الشحن 🚚';
    }
    document.getElementById('govSelect')?.addEventListener('change', updateGovEta);
    updateGovEta();

    document.getElementById('sortSelect')?.addEventListener('change', (e) => {
      currentSortMode = e.target.value;
      renderShop();
    });

    // Multi-Slide Hero Carousel (shows for >= 1 slide, auto-slides for >= 2 slides)
    let heroAutoSlideTimer = null;
    let heroCurrentSlide = 0;

    function renderHeroSlides() {
      const cfg = state.storeConfig || {};
      const slides = Array.isArray(cfg.heroSlides) ? cfg.heroSlides.filter(s => s && s.image) : [];
      const bar = document.getElementById('heroSlidesBar');
      const track = document.getElementById('heroSlidesTrack');
      const dots = document.getElementById('heroSlidesDots');
      const singleHero = document.getElementById('singleHeroBannerBox') || document.getElementById('heroBannerImg')?.closest('div.relative');
      if (!bar || !track || !dots) return;

      if (slides.length >= 1) {
        if (singleHero) singleHero.classList.add('hidden');
        bar.classList.remove('hidden');
        track.innerHTML = slides.map(s => `
          <div onclick="if(window.handleCustomButton) handleCustomButton('${s.action || 'all'}'); document.getElementById('productGrid')?.scrollIntoView({behavior:'smooth', block:'start'});" style="min-width:100%; width:100%; cursor:pointer;" class="relative h-44 sm:h-52 bg-stone-900">
            <img src="${s.image}" alt="${s.title || 'إعلان'}" class="w-full h-full object-cover" />
            ${(s.title || s.badge) ? `
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-4 text-white">
                ${s.badge ? `<span style="display:inline-block;width:fit-content;font-size:10.5px;font-weight:900;background:#fbbf24;color:#1c1917;padding:3px 10px;border-radius:9999px;margin-bottom:4px;box-shadow:0 2px 8px rgba(0,0,0,0.25);">${s.badge}</span>` : ''}
                ${s.title ? `<div class="text-sm sm:text-base font-extrabold">${s.title}</div>` : ''}
              </div>
            ` : ''}
          </div>
        `).join('');
        dots.innerHTML = slides.length >= 2
          ? slides.map((_, i) => `<span data-dot="${i}" class="w-2 h-2 rounded-full ${i === 0 ? 'bg-amber-400' : 'bg-white/50'}"></span>`).join('')
          : '';
        clearInterval(heroAutoSlideTimer);
        if (false && slides.length >= 2) {
          heroAutoSlideTimer = setInterval(() => {
            heroCurrentSlide = (heroCurrentSlide + 1) % slides.length;
            track.scrollTo({ left: track.clientWidth * heroCurrentSlide * (document.dir === 'rtl' ? -1 : 1), behavior: 'smooth' });
            dots.querySelectorAll('[data-dot]').forEach((d, idx) => {
              d.className = `w-2 h-2 rounded-full ${idx === heroCurrentSlide ? 'bg-amber-400' : 'bg-white/50'}`;
            });
          }, 4000);
        }
      } else {
        bar.classList.add('hidden');
        if (singleHero) singleHero.classList.remove('hidden');
        clearInterval(heroAutoSlideTimer);
      }
    }

    const _baseApplyStoreConfig = applyStoreConfig;
    applyStoreConfig = function() {
      _baseApplyStoreConfig();
      renderHeroSlides();
    };

    function renderCustomButtonsAndSections() {
      const cfg = state.storeConfig || {};
      const btns = Array.isArray(cfg.customButtons) && cfg.customButtons.length ? cfg.customButtons : DEFAULT_CUSTOM_BUTTONS;
      const strip = document.getElementById('customButtonsStrip');
      if (strip) {
        strip.innerHTML = btns.map(b => `
          <button type="button" onclick="handleCustomButton('${b.action}')" style="background:${b.bg || '#fff'}; color:${b.color || '#1c1917'};" class="px-4 py-2 rounded-2xl border border-stone-200 text-xs font-extrabold shadow-sm whitespace-nowrap transition">${b.label}</button>
        `).join('');
      }

      const deals = state.products.filter(p => Number(p.discount || 0) > 0 && p.inStock !== false);
      const fdSec = document.getElementById('flashDealsSection');
      const fdCar = document.getElementById('flashDealsCarousel');
      if (fdSec && fdCar) {
        if (deals.length) {
          fdSec.classList.remove('hidden');
          fdCar.innerHTML = deals.map(p => {
            const disc = Number(p.discount || 0);
            const finalUsd = getDiscountedUsd(p);
            return `
              <div onclick="openProductModal('${p.id}')" style="width:146px; min-width:146px; max-width:146px;" class="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm cursor-pointer flex flex-col">
                <div style="height:126px; width:100%; overflow:hidden;" class="relative bg-stone-100">
                  <img loading="lazy" decoding="async" src="${p.image}" alt="${p.name}" class="w-full h-full object-cover" />
                  <span class="absolute top-1.5 left-1.5 bg-rose-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">-${disc}%</span>
                </div>
                <div class="p-2 space-y-1">
                  <div class="text-[11px] font-extrabold text-stone-900 line-clamp-1">${p.name}</div>
                  <div class="flex items-center justify-between gap-2 mt-1"><div class="text-xs font-extrabold text-rose-600">${state.currency === 'USD' ? formatUsd(finalUsd) : formatSyp(finalUsd)}</div></div>
                </div>
              </div>
            `;
          }).join('');
        } else {
          fdSec.classList.add('hidden');
        }
      }

      const featBox = document.getElementById('featuredProductsCarousel');
      if (featBox) {
        const items = state.products.filter(p => p.inStock !== false).slice(0, 12);
        featBox.innerHTML = items.map(p => {
          const disc = Number(p.discount || 0);
          const finalUsd = getDiscountedUsd(p);
          return `
            <div onclick="openProductModal('${p.id}')" style="width:146px; min-width:146px; max-width:146px;" class="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm cursor-pointer flex flex-col">
              <div style="position:relative;height:126px;width:100%;overflow:hidden;background:#f5f5f4;flex:none;">
                <img loading="lazy" decoding="async" src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" />
                ${disc > 0 ? `<span style="position:absolute;top:6px;left:6px;background:#e11d48;color:#fff;font-size:10px;font-weight:800;padding:2px 7px;border-radius:9999px;">-${disc}%</span>` : ''}
              </div>
              <div class="p-2 space-y-1">
                <div style="font-size:9.5px;font-weight:800;color:${p.origin === 'global' ? '#1d4ed8' : '#047857'};">${p.origin === 'global' ? '🌍 عالمي' : '🏪 محلي'}</div>
                <div class="text-[11px] font-extrabold text-stone-900 line-clamp-1">${p.name}</div>
                <div class="flex items-center justify-between gap-2 mt-1"><div class="text-xs font-extrabold text-stone-900">${state.currency === 'USD' ? formatUsd(finalUsd) : formatSyp(finalUsd)}</div></div>
              </div>
            </div>
          `;
        }).join('');
      }

      const catGrid = document.getElementById('categoriesOverviewGrid');
      if (catGrid) {
        const cats = [...new Set(state.products.map(p => p.category).filter(Boolean))];
        catGrid.innerHTML = cats.map(c => {
          const items = state.products.filter(p => p.category === c);
          const thumb = items[0]?.image || '';
          return `
            <button type="button" onclick="activeCategory='${c}'; activeSubCategory='الكل'; wishlistFilterActive=false; renderShop(); document.getElementById('productGrid')?.scrollIntoView({behavior:'smooth'});" class="bg-white border border-stone-200 rounded-2xl p-2.5 flex items-center justify-between gap-2 shadow-sm text-right hover:shadow transition">
              <div class="min-w-0">
                <div class="text-xs font-extrabold text-stone-900 truncate">${c}</div>
                <div class="text-[10px] text-stone-500 font-bold">${items.length} منتج</div>
              </div>
              ${thumb ? `<img src="${thumb}" alt="${c}" class="w-11 h-11 rounded-xl object-cover shrink-0 bg-stone-100" />` : ''}
            </button>
          `;
        }).join('');
      }

      const fwa = document.getElementById('floatingWaBtn');
      if (fwa) fwa.href = `https://wa.me/${normalizeWhatsapp(state.whatsappNumber)}`;
    }

    window.__setStoreFilter = function(cat, sub, opts) {
      opts = opts || {};
      window._dealsOnlyFilter = Boolean(opts.dealsOnly);
      wishlistFilterActive = Boolean(opts.wishlist);
      activeCategory = cat || 'الكل';
      activeSubCategory = sub || 'الكل';
      if (opts.sort) {
        currentSortMode = opts.sort;
        const sEl = document.getElementById('sortSelect');
        if (sEl) sEl.value = opts.sort;
      }
      renderShop();
      if (typeof renderNoonDealsStrip === 'function') renderNoonDealsStrip();
      if (!document.getElementById('tdFeedViewport')) window.scrollTo({ top: 0, behavior: 'auto' });
    };

    handleCustomButton = function(action) {
      if (!action) return;
      if (action === 'deals') {
        window._dealsOnlyFilter = true;
        window._quickFilter = 'deals';
        wishlistFilterActive = false;
        activeCategory = 'الكل';
        activeSubCategory = 'الكل';
        const s = document.getElementById('sortSelect');
        if (s) { s.value = 'deals'; currentSortMode = 'deals'; }
        renderShop();
      } else if (action === 'newest') {
        window._dealsOnlyFilter = false;
        window._quickFilter = 'newest';
        wishlistFilterActive = false; activeCategory = 'الكل'; activeSubCategory = 'الكل';
        const s = document.getElementById('sortSelect');
        if (s) { s.value = 'newest'; currentSortMode = 'newest'; }
        renderShop();
      } else if (action === 'all' || action === 'الكل') {
        window._dealsOnlyFilter = false;
        window._quickFilter = 'all';
        wishlistFilterActive = false;
        activeCategory = 'الكل';
        activeSubCategory = 'الكل';
        if (typeof searchQuery !== 'undefined') searchQuery = '';
        const si = document.getElementById('searchInput');
        if (si) si.value = '';
        const s = document.getElementById('sortSelect');
        if (s) { s.value = 'newest'; currentSortMode = 'newest'; }
        renderShop();
      } else if (action.startsWith('cat:')) {
        window._dealsOnlyFilter = false;
        window._quickFilter = 'all';
        wishlistFilterActive = false;
        activeCategory = action.slice(4);
        activeSubCategory = 'الكل';
        renderShop();
      }
      document.getElementById('productGrid')?.scrollIntoView({ behavior: 'smooth' });
    };

    // Unified, clean renderShop() rendering categories + subCategories + wishlist + grid + carousels
    renderShop = function() {
      const cats = ['الكل', 'نسائي', 'رجالي', 'أطفال', 'إلكترونيات', 'منوعات وإلكترونيات'];
      const mainBox = document.getElementById('categoryChips');
      if (mainBox) {
        mainBox.innerHTML = cats.map(c => `
          <button type="button" onclick="activeCategory='${c}'; activeSubCategory='الكل'; wishlistFilterActive=false; renderShop();" class="px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${activeCategory === c && !wishlistFilterActive ? 'theme-primary-bg bg-stone-900 text-white shadow-sm' : 'bg-white border border-stone-200 text-stone-700'}">${c}</button>
        `).join('') + `<button type="button" onclick="wishlistFilterActive=!wishlistFilterActive; renderShop();" class="px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${wishlistFilterActive ? 'bg-rose-600 text-white shadow-sm' : 'bg-white border border-stone-200 text-stone-700'}">❤️ المفضلة (${wishlistIds.size})</button>`;
      }

      const subs = ['الكل', 'بلوزات', 'بناطيل', 'بيجاما', 'فساتين', 'ساعات وإكسسوارات', 'منوعات'];
      const subBox = document.getElementById('subCategoryChips');
      if (subBox) {
        subBox.innerHTML = subs.map(s => `
          <button type="button" onclick="activeSubCategory='${s}'; wishlistFilterActive=false; if('${s}'!=='الكل' && !state.products.some(x => (activeCategory==='الكل'||x.category===activeCategory) && x.subCategory==='${s}')) activeCategory='الكل'; renderShop();" class="px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition ${activeSubCategory === s ? 'theme-accent-bg bg-amber-600 text-white' : 'bg-white border border-stone-200 text-stone-600'}">${s === 'الكل' ? 'كل الأنواع' : s}</button>
        `).join('');
      }

      const grid = document.getElementById('productGrid');
      const empty = document.getElementById('emptyProducts');
      const q = (searchQuery || '').trim().toLowerCase();

      let filtered = state.products.filter(p => {
        const _hay = ((p.name||'') + ' ' + (p.subCategory||'') + ' ' + (p.desc||'')).toLowerCase();
        const matchCat = activeCategory === 'الكل' || p.category === activeCategory || (activeCategory === 'إلكترونيات' && (p.subCategory === 'إلكترونيات' || p.subCategory === 'ساعات وإلكترونيات' || /(ساع|إلكترون|الكترون|سماع|موبايل|شاحن)/.test(_hay)));
        const matchSub = activeSubCategory === 'الكل' || p.subCategory === activeSubCategory || (activeSubCategory === 'أحذية وحقائب' && /(حقيب|شنط|حذاء|أحذي|سنيكرز|بوط|شوز)/.test(_hay)) || (activeSubCategory === 'عطور وتجميل' && /(عطر|عطور|تجميل|مكياج|بشر|كريم|سيروم)/.test(_hay)) || (window.__subMatch && window.__subMatch(p, activeSubCategory));
        const matchWish = (!wishlistFilterActive && currentSortMode !== 'wishlist') || wishlistIds.has(p.id);
        const originText = p.origin === 'global' ? 'عالمي مستورد شي ان علي اكسبريس global' : 'محلي سوري local';
        const priceText = `${p.priceUsd} ${Math.round(p.priceUsd * (state.exchangeRate || 150))} دولار ليرة`;
        const matchQ = !q ||
          (p.name || '').toLowerCase().includes(q) ||
          (p.brand || '').toLowerCase().includes(q) ||
          (p.category || '').toLowerCase().includes(q) ||
          (p.subCategory || '').toLowerCase().includes(q) ||
          (p.desc || '').toLowerCase().includes(q) ||
          (Array.isArray(p.colors) ? p.colors.join(' ').toLowerCase() : '').includes(q) ||
          originText.includes(q) ||
          priceText.includes(q) ||
          getProductCode(p).toLowerCase().includes(q);
        const matchStock = currentSortMode !== 'instock' || p.inStock !== false;
        const matchDealsOnly = currentSortMode !== 'deals' || Number(p.discount || 0) > 0;
        const matchOrigin = (currentSortMode !== 'local' && currentSortMode !== 'global') ||
          (currentSortMode === 'local' && p.origin !== 'global') ||
          (currentSortMode === 'global' && p.origin === 'global');
        return matchCat && matchSub && matchWish && matchQ && matchStock && matchOrigin && matchDealsOnly;
      });

      if (currentSortMode === 'price_asc') filtered.sort((a, b) => getDiscountedUsd(a) - getDiscountedUsd(b));
      else if (currentSortMode === 'price_desc') filtered.sort((a, b) => getDiscountedUsd(b) - getDiscountedUsd(a));
      else if (currentSortMode === 'deals') filtered.sort((a, b) => Number(b.discount || 0) - Number(a.discount || 0));

      const countLbl = document.getElementById('productsCountLabel');
      if (countLbl) { const _n = filtered.length; countLbl.textContent = _n === 0 ? 'لا توجد منتجات' : (_n === 1 ? 'عرض منتج واحد' : (_n === 2 ? 'عرض منتجين' : (_n <= 10 ? `عرض ${_n} منتجات` : `عرض ${_n} منتجاً`))); }

      if (!filtered.length) {
        if (grid) grid.innerHTML = '';
        empty?.classList.remove('hidden');
        try {
          const sw = document.getElementById('emptySuggestionsWrap');
          const sg = document.getElementById('emptySuggestionsGrid');
          const pool = (state.products || []).filter(p => p && p.inStock !== false);
          if (sw && sg && pool.length) {
            const picks = [...pool].sort(() => Math.random() - 0.5).slice(0, 6);
            sg.innerHTML = picks.map(p => {
              const fUsd = typeof getDiscountedUsd === 'function' ? getDiscountedUsd(p) : Number(p.priceUsd || 0);
              const pr = state.currency === 'USD' ? (typeof formatUsd === 'function' ? formatUsd(fUsd) : ('$' + fUsd)) : (typeof formatSyp === 'function' ? formatSyp(fUsd) : (fUsd + ' ل.س'));
              return `<div role="button" tabindex="0" onclick="openProductModal('${p.id}')" style="width:108px;flex-shrink:0;background:#ffffff;border:1px solid #e7e5e4;border-radius:12px;padding:5px;display:flex;flex-direction:column;gap:4px;cursor:pointer;text-align:right;box-shadow:0 1px 4px rgba(0,0,0,0.04);">
                <div style="height:86px;width:100%;border-radius:8px;overflow:hidden;background:#f5f5f4;"><img src="${p.image}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" loading="lazy"></div>
                <div style="font-size:10.5px;line-height:1.25;font-weight:700;color:#1c1917;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${String(p.name || "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}</div>
                <div style="font-size:11px;line-height:1.2;font-weight:900;color:#047857;">${pr}</div>
              </div>`;
            }).join('');
            sw.classList.remove('hidden');
          } else if (sw) { sw.classList.add('hidden'); }
        } catch (_) {}
      } else {
        empty?.classList.add('hidden');
        if (grid) {
          grid.innerHTML = filtered.map(p => {
            const isOut = p.inStock === false;
            const disc = Number(p.discount || 0);
            const finalUsd = getDiscountedUsd(p);
            const liked = wishlistIds.has(p.id);
            const disp = getDisplayPrice(finalUsd);
            const primaryPrice = disp.primary;
            const secondaryPrice = disp.secondary
              ? `<span class="text-[10px] text-stone-400 font-bold">${disp.secondary}</span>`
              : '';
            const oldPriceHtml = disc > 0 ? `<span class="text-[11px] font-bold text-stone-500 line-through whitespace-nowrap">${state.currency === 'USD' ? formatUsd(p.priceUsd) : formatSyp(p.priceUsd)}</span>` : '';

            return `
              <div onclick="openProductModal('${p.id}')" class="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer flex flex-col">
                <div class="relative aspect-[3/4] bg-stone-100 overflow-hidden" style="position:relative;width:100%;height:215px;overflow:hidden;flex:none;">
                  <img loading="lazy" decoding="async" src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" class="w-full h-full object-cover ${isOut ? 'opacity-60' : ''}" />
                  <span class="absolute top-2 right-2 text-[10px] font-bold bg-stone-900/80 text-white px-2 py-0.5 rounded-full">${p.subCategory || p.category}</span>
                  ${disc > 0 && !isOut ? `<span class="absolute top-2 left-2 text-[10px] font-extrabold bg-rose-600 text-white px-2 py-0.5 rounded-full shadow">-${disc}%</span>` : ''}
                  <button type="button" onclick="toggleWishlist('${p.id}', event)" class="pc-wishlist-btn absolute top-2 left-2 z-20 w-11 h-11 rounded-full bg-white/95 shadow-md border border-stone-200 flex items-center justify-center" aria-label="${liked ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}" aria-pressed="${liked ? 'true' : 'false'}"><svg class="pc-wishlist-heart-svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></button>
                  <div class="absolute bottom-2 right-2">${getOriginBadgeHtml(p, true)}</div>
                  ${isOut ? `<div class="absolute inset-0 bg-stone-900/50 flex items-center justify-center"><span class="bg-red-600 text-white text-xs font-extrabold px-3 py-1 rounded-full shadow">نفذت الكمية</span></div>` : ''}
                </div>
                <div class="p-3 flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <div class="text-[10px] font-bold theme-accent-text text-amber-700">${p.brand ? p.brand : (p.category || '')}</div>
                    <h3 class="text-xs sm:text-sm font-extrabold text-stone-900 line-clamp-1 mt-0.5">${p.name}</h3>
                  </div>
                  <div>
                    <div class="flex items-baseline flex-wrap gap-1">
                      <span class="text-sm font-extrabold text-stone-900 whitespace-nowrap">${primaryPrice}</span>
                      ${oldPriceHtml}
                    </div>
                    <div class="text-[11px] font-bold text-stone-500">${secondaryPrice}</div>
                  </div>
                </div>
              </div>
            `;
          }).join('');
        }
      }
      renderCustomButtonsAndSections();
      renderHeroSlides();
      try { lucide.createIcons(); } catch (e) {}
    };

    const _baseOpenModal = openProductModal;
    openProductModal = function(id) {
      _baseOpenModal(id);
      const p = state.products.find(x => x.id === id);
      if (!p) return;
      const finalUsd = getDiscountedUsd(p);
      const disp = getDisplayPrice(finalUsd);
      const mp1 = document.getElementById('modalPricePrimary');
      const mp2 = document.getElementById('modalPriceSecondary');
      const mpOld = document.getElementById('modalPriceOldSyp');
      if (mp1) mp1.textContent = disp.primary;
      if (mp2) mp2.textContent = disp.secondary || '';
      if (mpOld) mpOld.textContent = '';
      const catEl = document.getElementById('modalCategory');
      if (catEl) {
        const originTag = p.origin === 'global' ? '🌍 عالمي مستورد' : '🏪 محلي • 3–4 أيام';
        catEl.textContent = `${p.category} • ${originTag}${p.brand ? ' • ' + p.brand : ''}`;
      }
      const colorsWrap = document.getElementById('modalColorsWrap');
      const colorsBox = document.getElementById('modalColors');
      const colors = Array.isArray(p.colors) && p.colors.length ? p.colors : [];
      if (colorsWrap && colorsBox && colors.length) {
        colorsWrap.classList.remove('hidden');
        selectedModalColor = colors[0];
        colorsBox.innerHTML = colors.map(c => `
          <button type="button" data-color="${c}" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${c === selectedModalColor ? 'theme-primary-bg bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-700 border-stone-200'}">${c}</button>
        `).join('');
        colorsBox.querySelectorAll('[data-color]').forEach(btn => {
          btn.addEventListener('click', () => {
            selectedModalColor = btn.dataset.color;
            colorsBox.querySelectorAll('[data-color]').forEach(b => {
              const act = b.dataset.color === selectedModalColor;
              b.className = `px-3 py-1.5 rounded-xl text-xs font-bold border transition ${act ? 'theme-primary-bg bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-700 border-stone-200'}`;
            });
          });
        });
      } else if (colorsWrap) {
        colorsWrap.classList.add('hidden');
        selectedModalColor = '';
      }
    };

    addToCart = function(product, size) {
      if (!product || product.inStock === false) { showToast('عذراً، هذا المنتج غير متوفر حالياً'); return; }
      const sizeLabel = selectedModalColor ? `${size} • ${selectedModalColor}` : size;
      const finalUsd = getDiscountedUsd(product);
      const existing = state.cart.find(c => c.productId === product.id && c.size === sizeLabel);
      if (existing) existing.qty += 1;
      else state.cart.push({
        productId: product.id, code: getProductCode(product), name: product.name,
        size: sizeLabel, priceUsd: finalUsd, image: product.image, qty: 1
      });
      saveState(); updateBadges(); showToast('تمت الإضافة إلى السلة');
    };

    // === CLEAN FAST CHAT SYNC (/chats/{id}/messages.json) ===
    function getMsgTs(m) {
      if (!m) return 1;
      if (m.id === 'm_welcome') return 0;
      if (m.ts) return Number(m.ts) || 1;
      if (typeof m.id === 'string' && m.id.startsWith('m_')) {
        const n = Number(m.id.slice(2));
        if (!Number.isNaN(n) && n > 0) return n;
      }
      return 1;
    }

    pushMessageToCloud = async function(msgObj) {
      if (!CLOUD_DB_URL || !msgObj || !msgObj.id) return;
      const baseUrl = CLOUD_DB_URL.replace(/\/+$/, '');
      const cleanMsg = { ...msgObj, ts: msgObj.ts || Date.now() };
      if (cleanMsg.productCard && cleanMsg.productCard.image && cleanMsg.productCard.image.startsWith('data:')) {
        cleanMsg.productCard = { ...cleanMsg.productCard, image: '' };
      }
      if (cleanMsg.orderData && Array.isArray(cleanMsg.orderData.items)) {
        cleanMsg.orderData = {
          ...cleanMsg.orderData,
          items: cleanMsg.orderData.items.map(it => ({ ...it, image: (it.image && it.image.startsWith('data:')) ? '' : (it.image || '') }))
        };
      }
      try {
        await fetch(baseUrl + '/chats/' + encodeURIComponent(window.BUSHRA_CLIENT_ID || 'c_temp') + '/messages/' + encodeURIComponent(cleanMsg.id) + '.json', {
          method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cleanMsg)
        });
      } catch (e) {}
    };

    const _baseRenderMessages = renderMessages;
    renderMessages = function() {
      let seenWelcome = false;
      state.messages = state.messages.filter(m => {
        if (!m) return false;
        if (m.id === 'm_welcome') {
          if (seenWelcome) return false;
          seenWelcome = true; m.ts = 0;
        }
        return true;
      });
      state.messages.forEach(m => {
        if (m.productCard && !m.productCard.image) {
          const found = state.products.find(p => p.id === m.productCard.id);
          if (found) m.productCard.image = found.image;
        }
        if (m.orderData && Array.isArray(m.orderData.items)) {
          m.orderData.items.forEach(it => {
            if (!it.image) {
              const found = state.products.find(p => p.id === it.productId);
              if (found) it.image = found.image;
            }
          });
        }
      });
      state.messages.sort((a, b) => getMsgTs(a) - getMsgTs(b));
      _baseRenderMessages();
    };

    function applyCloudMessagesData(mData) {
      if (!mData || typeof mData !== 'object') return;
      const cloudMsgs = Object.values(mData).filter(Boolean);
      const existingIds = new Set(state.messages.map(m => m.id));
      let added = false;
      cloudMsgs.forEach(m => {
        if (m && m.id && !existingIds.has(m.id)) {
          state.messages.push(m); existingIds.add(m.id); added = true;
        }
      });
      if (added) {
        saveState(); updateBadges();
        if (activeTab === 'messages') renderMessages();
      }
    }

    /* v146: إعادة رسم المتجر بعد المزامنة فقط عند تغيّر المحتوى فعلاً، مع حفظ موضع التمرير (لا "إعادة تحميل" مفاجئة أثناء التصفح) */
    window.__tdSafeRenderShop = function (fn) {
      try {
        var st = window.state || state;
        var sig = JSON.stringify([
          (st.products || []).map(function (x) { return [x.id, x.name, x.priceUsd, x.discount, x.category, x.image, x.soldOut, x.stock]; }),
          st.exchangeRate, (st.storeConfig && st.storeConfig.updatedAt) || 0
        ]);
        var painted = !!document.querySelector('#productGrid .pc');
        if (painted && sig === window.__tdLastShopSig) return;
        window.__tdLastShopSig = sig;
        var y = window.pageYOffset || document.documentElement.scrollTop || 0;
        fn();
        if (painted && y > 0) {
          requestAnimationFrame(function () { try { window.scrollTo(0, y); } catch (_) {} });
        }
      } catch (e) { try { fn(); } catch (_) {} }
    };

    function applyCloudStoreData(data) {
      if (!data || typeof data !== 'object') return;
      window._cloudStoreLoaded = true;
      if (Array.isArray(data.products) && data.products.length) state.products = data.products;
      if (data.exchangeRate) state.exchangeRate = Number(data.exchangeRate) || state.exchangeRate;
      if (data.whatsappNumber) state.whatsappNumber = data.whatsappNumber;
      if (data.facebookUrl) state.facebookUrl = data.facebookUrl;
      if (data.storeConfig) state.storeConfig = { ...(state.storeConfig || {}), ...data.storeConfig };
      saveState(); applyStoreConfig(); syncHeaderLinks(); window.__tdSafeRenderShop(renderShop);
      if (activeTab === 'cart') renderCart();
    }

    function applyCloudConfigData(cfg) {
      if (!cfg || typeof cfg !== 'object') return;
      window._cloudStoreLoaded = true;
      if (cfg.exchangeRate) state.exchangeRate = Number(cfg.exchangeRate) || state.exchangeRate;
      if (cfg.whatsappNumber) state.whatsappNumber = cfg.whatsappNumber;
      if (cfg.facebookUrl) state.facebookUrl = cfg.facebookUrl;
      state.storeConfig = { ...(state.storeConfig || {}), ...cfg };
      saveState(); applyStoreConfig(); syncHeaderLinks(); window.__tdSafeRenderShop(renderShop);
      if (activeTab === 'cart') renderCart();
    }

    syncFromCloud = async function() {
      if (!CLOUD_DB_URL) return;
      const baseUrl = CLOUD_DB_URL.replace(/\/+$/, '');
      try {
        const res = await fetch(`${baseUrl}/store.json?t=${Date.now()}`, { cache: 'no-store' });
        if (res.ok) applyCloudStoreData(await res.json());
      } catch (e) {}
    };

    async function syncStoreConfigFromCloud() {
      if (!CLOUD_DB_URL) return;
      const baseUrl = CLOUD_DB_URL.replace(/\/+$/, '');
      try {
        const res = await fetch(`${baseUrl}/storeConfig.json?t=${Date.now()}`, { cache: 'no-store' });
        if (res.ok) applyCloudConfigData(await res.json());
      } catch (e) {}
    }

    let _isSyncingMsgs = false;
    syncMessagesFromCloud = async function() {
      if (!CLOUD_DB_URL || _isSyncingMsgs) return;
      _isSyncingMsgs = true;
      const baseUrl = CLOUD_DB_URL.replace(/\/+$/, '');
      const statusEl = document.getElementById('chatLiveStatus');
      try {
        const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const tmr = ctrl ? setTimeout(() => ctrl.abort(), 6000) : null;
        const res = await fetch(`${baseUrl}/chats/${encodeURIComponent(window.BUSHRA_CLIENT_ID || 'c_temp')}/messages.json?t=${Date.now()}`, {
          cache: 'no-store', signal: ctrl ? ctrl.signal : undefined
        });
        if (tmr) clearTimeout(tmr);
        if (res.ok) {
          const data = await res.json();
          applyCloudMessagesData(data);
          if (statusEl) statusEl.textContent = `🟢 متصل (${state.messages.length})`;
        }
      } catch (e) {
        if (statusEl) statusEl.textContent = '🟡 بانتظار الشبكة...';
      } finally {
        _isSyncingMsgs = false;
      }
    };

    // === NOTIFICATIONS ===
    let custNotifications = readLocalArraySafe005('bushra_notifs_v1');
    let lastNotifId = localStorage.getItem('bushra_last_notif_id') || '';
    let activePushNotifProductId = '';

    function renderNotifList() {
      const list = document.getElementById('custNotifList');
      if (!list) return;
      if (!custNotifications.length) {
        list.innerHTML = '<div class="text-center text-xs text-stone-400 py-6">لا توجد إشعارات حالياً</div>';
        return;
      }
      list.innerHTML = custNotifications.map(n => `
        <div onclick="document.getElementById('custNotifModal').classList.add('hidden'); document.getElementById('custNotifModal').classList.remove('flex'); if('${String(n.productId||'').replace(/[^\w-]/g,'')}') openProductModal('${n.productId||''}');" class="flex items-center gap-2.5 p-2.5 rounded-2xl border border-stone-200 bg-stone-50 cursor-pointer">
          ${n.image ? `<img src="${__esc(n.image)}" alt="" class="w-11 h-11 rounded-xl object-cover shrink-0" />` : '<div class="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">🔔</div>'}
          <div class="min-w-0 flex-1">
            <div class="text-xs font-extrabold text-stone-900 truncate">${__esc(n.title || 'إشعار المتجر')}</div>
            <div class="text-[11px] text-stone-600 line-clamp-2">${__esc(n.body || '')}</div>
            <div class="text-[10px] text-stone-400 mt-0.5">${__esc(n.time || '')}</div>
          </div>
        </div>
      `).join('');
    }

    function showInAppPushNotif(n) {
      if (!n || !n.id || n.id === lastNotifId) return;
      lastNotifId = n.id;
      try { localStorage.setItem('bushra_last_notif_id', lastNotifId); } catch (e) {}
      let imgSrc = n.image || '';
      if (!imgSrc && n.productId) {
        const p = state.products.find(x => x.id === n.productId);
        if (p) imgSrc = p.image || '';
      }
      const _cleanT = String(n.title || 'TrendAB').replace(/bushra\s*online|بشرى\s*أون\s*لاين/gi, 'TrendAB').trim();
      const _cleanB = String(n.body || '').replace(/bushra\s*online|بشرى\s*أون\s*لاين/gi, 'TrendAB').trim();
      const savedN = { ...n, title: _cleanT, body: _cleanB, image: imgSrc };
      if (!custNotifications.some(x => x.id === savedN.id)) {
        custNotifications.unshift(savedN);
        const _cutoff = Date.now() - 14 * 24 * 60 * 60 * 1000;
        custNotifications = custNotifications.filter(x => !x.ts || Number(x.ts) >= _cutoff).slice(0, 10);
        try { localStorage.setItem('bushra_notifs_v1', JSON.stringify(custNotifications)); } catch (e) {}
      }
      document.getElementById('custNotifDot')?.classList.remove('hidden');
      const banner = document.getElementById('pushNotifBanner');
      const imgEl = document.getElementById('pushNotifImg');
      if (false && banner) {
        document.getElementById('pushNotifTitle').textContent = savedN.title || 'إشعار جديد';
        document.getElementById('pushNotifBody').textContent = savedN.body || '';
        activePushNotifProductId = savedN.productId || '';
        if (imgEl) {
          if (imgSrc) { imgEl.src = imgSrc; imgEl.classList.remove('hidden'); }
          else imgEl.classList.add('hidden');
        }
        banner.classList.remove('hidden');
        clearTimeout(window._pushBannerTimer);
        window._pushBannerTimer = setTimeout(() => banner.classList.add('hidden'), 9000);
      }
      try {
        if (window.TrendABAndroid) {
          if (typeof window.TrendABAndroid.markNotifSeen === 'function') window.TrendABAndroid.markNotifSeen(String(savedN.id || ''));
        } else if ('Notification' in window && Notification.permission === 'granted') {
          new Notification(savedN.title || 'TrendAB', { body: savedN.body || '' });
        }
      } catch (e) {}
    }

    document.getElementById('pushNotifCloseBtn')?.addEventListener('click', () => document.getElementById('pushNotifBanner')?.classList.add('hidden'));
    document.getElementById('pushNotifOpenBtn')?.addEventListener('click', () => {
      document.getElementById('pushNotifBanner')?.classList.add('hidden');
      if (activePushNotifProductId) openProductModal(activePushNotifProductId);
    });
    document.getElementById('custNotifBellBtn')?.addEventListener('click', () => {
      document.getElementById('custNotifDot')?.classList.add('hidden');
      renderNotifList();
      const m = document.getElementById('custNotifModal');
      m?.classList.remove('hidden'); m?.classList.add('flex');
    });
    document.getElementById('clearCustNotifsBtn')?.addEventListener('click', () => {
      custNotifications = [];
      try { localStorage.removeItem('bushra_notifs_v1'); } catch (e) {}
      document.getElementById('custNotifDot')?.classList.add('hidden');
      renderNotifList();
      if (typeof showToast === 'function') showToast('تم مسح الإشعارات');
    });
    document.getElementById('closeCustNotifModal')?.addEventListener('click', () => {
      const m = document.getElementById('custNotifModal');
      m?.classList.add('hidden'); m?.classList.remove('flex');
    });
    document.getElementById('enableNativeNotifBtn')?.addEventListener('click', async () => {
      if (window.TrendABAndroid && typeof window.TrendABAndroid.openNotificationSettings === 'function') {
        window.TrendABAndroid.openNotificationSettings();
        return;
      }
      if (!('Notification' in window)) { showToast('التنبيهات تعمل داخل التطبيق مباشرة'); return; }
      const perm = await Notification.requestPermission();
      showToast(perm === 'granted' ? 'تم تفعيل إشعارات الهاتف بنجاح!' : 'تم تفعيل التنبيهات داخل التطبيق');
    });

    async function syncLatestNotifFromCloud() {
      if (!CLOUD_DB_URL) return;
      const baseUrl = CLOUD_DB_URL.replace(/\/+$/, '');
      try {
        const res = await fetch(`${baseUrl}/notifications/latest.json?t=${Date.now()}`, { cache: 'no-store' });
        if (res.ok) {
          const n = await res.json();
          if (n && n.id) showInAppPushNotif(n);
        }
      } catch (e) {}
    }

    // === 100% LOCAL GENIUS AI SHOPPING ASSISTANT (WITH ACTION ROUTING) ===
    let aiHistory = [
      {
        role: 'bot',
        text: 'أهلاً بك! أنا تريند من TrendAB، رفيقك بالتسوق 😊 شو عبالك اليوم؟ خبرني عن أي قطعة ببالك أو الميزانية وبفرجيك أحلى الخيارات!',
        actions: [
          { label: '💬 دردشة المتجر', fn: "window.closeAiAssistModal(); switchTab('messages');" },
          { label: '🟢 واتساب', fn: "window.open('https://wa.me/' + normalizeWhatsapp(state.whatsappNumber), '_blank', 'noopener,noreferrer');" }
        ]
      }
    ];

    function normAr(str) {
      return String(str || '').toLowerCase()
        .replace(/[\u064B-\u065F\u0670]/g, '')
        .replace(/[أإآ]/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي')
        .replace(/[؟?!.,،:؛]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }
    window._lastAiProducts = [];

    function renderAiChat() {
      const box = document.getElementById('aiChatBox');
      if (!box) return;
      box.innerHTML = aiHistory.map(item => {
        if (item.isThinking) {
          return `
            <div class="flex justify-end">
              <div class="rounded-2xl px-4 py-3 bg-white border border-stone-200 shadow-sm flex items-center gap-1.5">
                <span class="ai-dot"></span><span class="ai-dot"></span><span class="ai-dot"></span>
              </div>
            </div>
          `;
        }
        const isUser = item.role === 'user';
        const cardsHtml = (item.products || []).map(p => {
          const finalUsd = getDiscountedUsd(p);
          return `
            <div onclick="window.closeAiAssistModal(); openProductModal('${String(p.id).replace(/[^\w-]/g,'')}');" class="mt-2 flex items-center gap-2 p-2 rounded-xl bg-stone-50 border border-stone-200 cursor-pointer">
              <img src="${__esc(p.image)}" alt="" class="w-11 h-11 rounded-lg object-cover shrink-0" />
              <div class="min-w-0 flex-1">
                <div class="text-xs font-extrabold text-stone-900 truncate">${__esc(p.name)}</div>
                <div class="text-[10px] text-stone-500">${p.origin === 'global' ? '🌍 عالمي' : '🏪 محلي'} • ${formatSyp(finalUsd)} (${formatUsd(finalUsd)})</div>
              </div>
              <span class="text-[10px] font-extrabold text-amber-700">عرض ←</span>
            </div>
          `;
        }).join('');
        const actionsHtml = (item.actions || []).length ? `
          <div class="mt-2 flex flex-wrap gap-1.5">
            ${item.actions.map(a => `<button type="button" onclick="${a.fn}" class="px-2.5 py-1.5 rounded-xl bg-stone-900 text-amber-300 text-[11px] font-extrabold shadow-sm">${a.label}</button>`).join('')}
          </div>
        ` : '';
        return `
          <div class="flex ${isUser ? 'justify-start' : 'justify-end'}">
            <div class="max-w-[88%] rounded-2xl px-3 py-2 text-xs shadow-sm ${isUser ? 'theme-primary-bg bg-stone-900 text-white' : 'bg-white border border-stone-200 text-stone-800'}">
              <p class="leading-relaxed whitespace-pre-line">${__esc(item.text || '').replace(/\*\*(.*?)\*\*/g, '<b>$1</b>').replace(/\*\*/g, '')}</p>
              ${cardsHtml}
              ${actionsHtml}
            </div>
          </div>
        `;
      }).join('');
      box.scrollTop = box.scrollHeight;
    }

    window.openAiAssistModal = function() {
      renderAiChat();
      const m = document.getElementById('aiAssistModal');
      if (m) m.style.display = 'flex';
    };

    window.closeAiAssistModal = function() {
      const m = document.getElementById('aiAssistModal');
      if (m) m.style.display = 'none';
    };

    window.askAiAssistant = async function(queryText) {
      const q = (queryText || '').trim();
      if (!q) return;
      aiHistory = aiHistory.filter(x => !x.isThinking);
      aiHistory.push({ role: 'user', text: q });
      aiHistory.push({ role: 'bot', isThinking: true });
      renderAiChat();

      try {
        const cfg = state.storeConfig || {};
        const proxy = (cfg.aiProxyUrl || 'https://trendab-ai.trendab-store.workers.dev').trim();
        if (proxy) {
          const stock = (state.products || []).filter(p => p && p.inStock !== false).slice(0, 80).map(p => ({
            id: p.id, name: p.name, category: p.category, sub: p.subCategory,
            priceUsd: Number(getDiscountedUsd(p).toFixed(2)), discount: p.discount || 0,
            sizes: p.sizes || [], colors: p.colors || [], origin: p.origin || 'local',
            brand: p.brand || '', desc: (p.desc || '').slice(0, 120)
          }));
          const hist = aiHistory.filter(x => !x.isThinking && x.text).slice(-9, -1).map(x => ({
            role: x.role === 'user' ? 'user' : 'model', text: x.text
          }));
          const ctrl = new AbortController();
          const tmr = setTimeout(() => ctrl.abort(), 25000);
          try {
            const res = await fetch(proxy, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              signal: ctrl.signal,
              body: JSON.stringify((() => {
                const rate = Number(state.exchangeRate) || 150;
                let msgToAi = q;
                let currLabel = String(state.currency || 'ل.س');
                if (rate > 0 && rate < 1000) {
                  const oldRate = Math.round(rate * 100);
                  currLabel += ` (عملة جديدة: 1$ = ${rate} ل.س جديدة = ${oldRate} ل.س قديمة؛ كل 100 قديم = 1 جديد. إذا ذكر الزبون مبلغاً بالألوف مثل 100 ألف أو 150 ألف فالمقصود العملة القديمة)`;
                  const qClean = q.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/,/g, '');
                  const alfMatch = qClean.match(/(\d+(?:\.\d+)?)\s*(?:الف|ألف|الاف|آلاف|k\b)/i);
                  const rawNums = [...qClean.matchAll(/\b(\d{5,9})\b/g)].map(m => Number(m[1]));
                  let oldSyp = 0;
                  if (alfMatch) oldSyp = Math.round(Number(alfMatch[1]) * 1000);
                  else if (rawNums.length) oldSyp = rawNums[0];
                  if (oldSyp >= 10000) {
                    const newSyp = Math.round(oldSyp / 100);
                    const usdVal = (newSyp / rate).toFixed(2);
                    msgToAi += `\n[تحويل تلقائي للعملة: الزبون ذكر ${oldSyp} ل.س قديمة = ${newSyp} ل.س جديدة = $${usdVal} (بسعر صرف ${rate} ل.س جديدة للدولار أي ${oldRate} ل.س قديمة للدولار). رشّح له منتجات تناسب $${usdVal} أو ${newSyp} ل.س جديدة واذكر السعر بوضوح]`;
                  }
                }
                const proCfg = (state.storeConfig && state.storeConfig.proCfg) || {};
                const liveDeliv = (proCfg.deliveryText || 'توصيل 3–4 أيام للمحافظات').trim();
                const govEtaObj = (proCfg.govEta && typeof proCfg.govEta === 'object') ? proCfg.govEta : {};
                const etaPairs = Object.entries(govEtaObj).filter(([k, v]) => v && String(v).trim()).map(([k, v]) => k + ': ' + v).join('، ');
                msgToAi += `\n[إعدادات التوصيل الحية الحالية للمتجر: ${liveDeliv}${etaPairs ? ' | تفصيل المحافظات: ' + etaPairs : ''}. اعتمد هذه المدة بالضبط عند الإجابة عن أي سؤال حول الشحن أو التوصيل]`;
                return {
                  message: msgToAi, history: hist, catalog: stock,
                  brand: 'TrendAB', rate: state.exchangeRate, currency: currLabel, deliveryText: liveDeliv, govEta: govEtaObj, memory: {}
                };
              })())
            });
            clearTimeout(tmr);
            if (res.ok) {
              const data = await res.json();
              if (data && data.reply) {
                const ids = Array.isArray(data.productIds) ? data.productIds : [];
                const matchedProds = ids.map(id => (state.products || []).find(p => p.id === id)).filter(Boolean).slice(0, 4);
                aiHistory = aiHistory.filter(x => !x.isThinking);
                const replyTxt = String(data.reply).slice(0, 1500);
                const needsContact = /(تواصل|واتس|فيس|دردش|ادار|إدار|حكيني|اكلم|رسائل|شكوى|استفسار|صفح|رقم|اتصال)/.test(q + ' ' + replyTxt);
                const contactActions = needsContact ? [
                  { label: '💬 دردشة المتجر', fn: "window.closeAiAssistModal(); switchTab('messages');" },
                  { label: '🟢 واتساب المتجر', fn: "window.open('https://wa.me/' + normalizeWhatsapp(state.whatsappNumber), '_blank', 'noopener,noreferrer');" },
                  { label: '🔵 صفحة فيسبوك', fn: "window.open(state.facebookUrl || 'https://facebook.com', '_blank', 'noopener,noreferrer');" }
                ] : [];
                aiHistory.push({ role: 'bot', text: replyTxt, products: matchedProds, actions: contactActions });
                if (matchedProds.length) window._lastAiProducts = matchedProds;
                renderAiChat();
                return;
              }
            }
          } finally {
            clearTimeout(tmr);
          }
        }
      } catch (e) {
        console.warn('AI proxy fallback:', e);
      }

      const ql = normAr(q);
      let reply = '';
      let matched = [];
      let actions = [];
      const numMatches = [...q.matchAll(/(\d+(?:\.\d+)?)/g)].map(m => Number(m[1]));
      const numMatch = numMatches.length ? [null, numMatches[0]] : null;
      const inStockProds = (state.products || []).filter(p => p && p.inStock !== false);

      const describeProduct = (p) => {
        const fUsd = getDiscountedUsd(p);
        const sizesTxt = (Array.isArray(p.sizes) && p.sizes.length) ? p.sizes.join('، ') : 'مقاس موحد';
        const colorsTxt = (Array.isArray(p.colors) && p.colors.length) ? p.colors.join('، ') : 'حسب الصورة';
        const originTxt = p.origin === 'global' ? 'عالمي مستورد 🌍' : 'محلي جاهز للشحن 🏪';
        const discTxt = Number(p.discount || 0) > 0 ? ` (خصم ${p.discount}%)` : '';
        const stockTxt = p.inStock === false ? ' [نفذت الكمية]' : '';
        return `• ${p.name}${stockTxt}: ${formatSyp(fUsd)} (${formatUsd(fUsd)})${discTxt}\n  المقاسات: ${sizesTxt} | الألوان: ${colorsTxt} | ${originTxt}`;
      };

      const stopWords = new Set(['بدي', 'ابغى', 'اريد', 'في', 'من', 'على', 'عن', 'شو', 'عندكم', 'هل', 'ممكن', 'ايش', 'قديش', 'كم', 'سعر', 'سعرو', 'سعره', 'مقاس', 'مقاسو', 'مقاسات', 'الوان', 'الوانو', 'لون', 'تفاصيل', 'مواصفات', 'متوفر', 'عندي', 'لي', 'لو', 'سمحت', 'موجود', 'بكم', 'وريني', 'فرجيني', 'اعطيني', 'ابعتلي']);
      const qWords = ql.split(/\s+/).filter(w => w.length > 1 && !stopWords.has(w)).map(w => w.replace(/^ال/, ''));
      const scoredProds = (state.products || []).map(p => {
        if (!p) return { p, score: 0 };
        const hay = normAr(`${p.name||''} ${p.category||''} ${p.subCategory||''} ${p.brand||''} ${p.desc||''} ${(p.colors||[]).join(' ')} ${(p.sizes||[]).join(' ')} ${(Array.isArray(p.specs) ? p.specs.join(' ') : (p.specs || ''))} ${getProductCode(p)}`);
        let score = 0;
        qWords.forEach(w => {
          if (normAr(p.name).includes(w) || (window.__bilingualMatchesText && window.__bilingualMatchesText(p.name + ' ' + (p.brand||''), w))) score += 5;
          else if (normAr(p.category + ' ' + p.subCategory).includes(w)) score += 3;
          else if (hay.includes(w)) score += 2;
          else if (w.length > 3 && hay.includes(w.slice(0, -1))) score += 1;
        });
        return { p, score };
      }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);

      const isOffTopicPersonal = /(اسمك الحقيقي|عمرك|متزوج|عازب|وين ساكن|من وين انت|بتحب|تحبني|حبيبي|نكته|قصه|شعر|اغنيه|سياسه|انتخابات|رئيس|دين|فتوى|طقس|درجه الحراره|مباراه|كره قدم|برشلونه|ريال مدريد|برمجه|كود برمجي|واجب مدرسي|امتحان|تاريخ ميلاد|جنسيتك|راتبك|من صممك|من برمجك)/.test(ql);
      const isFollowUpAttr = /^(قديش سعرو|قديش سعره|كم سعرو|كم سعره|شو مقاساتو|شو مقاسو|شو الوانو|شو لونو|متوفر|موجود|تفاصيلو|مواصفاتو|شو نوعو)/.test(ql) || (qWords.length === 0 && /(سعرو|سعره|مقاسو|مقاسات|الوانو|لونو|متوفر|تفاصيل)/.test(ql));

      if (isOffTopicPersonal && scoredProds.length === 0) {
        reply = `أعتذر منك بلطف، أنا المساعد الذكي الخاص بمتجر TrendAB فقط 🛍️ لا أجيب عن الأسئلة الشخصية أو الخارجة عن نطاق المتجر.\nيسعدني جداً مساعدتك في المنتجات، الأسعار، المقاسات، العروض، أو طريقة الطلب!`;
        actions = [
          { label: '🛍️ تصفح المنتجات', fn: "window.closeAiAssistModal(); activeCategory='الكل'; renderShop();" },
          { label: '🔥 عروض اليوم', fn: "askAiAssistant('التخفيضات 🏷️')" }
        ];
      } else if (isFollowUpAttr && window._lastAiProducts && window._lastAiProducts.length > 0) {
        matched = window._lastAiProducts.slice(0, 2);
        reply = `إليك التفاصيل الكاملة للمنتج:\n${matched.map(describeProduct).join('\n')}`;
      } else if (ql.includes('فيس') || ql.includes('facebook') || ql.includes('صفحه')) {
        const fb = state.facebookUrl || 'https://facebook.com';
        reply = `بكل سرور! يمكنك زيارة صفحة متجر ${(state.storeConfig?.brandName || 'TrendAB')} على فيسبوك مباشرة من الزر أدناه:`;
        actions = [
          { label: '🔵 فتح صفحة الفيسبوك', fn: `window.open('${fb}', '_blank', 'noopener,noreferrer');` },
          { label: '💬 دردشة المتجر', fn: "window.closeAiAssistModal(); switchTab('messages');" }
        ];
      } else if (ql.includes('واتس') || ql.includes('whatsapp') || ql.includes('رقم') || ql.includes('هاتف') || ql.includes('تلفون')) {
        const wa = normalizeWhatsapp(state.whatsappNumber);
        reply = `رقم الواتساب الرسمي للمتجر هو: +${wa}\nاضغط الزر أدناه للانتقال فوراً إلى محادثة الواتساب:`;
        actions = [
          { label: '🟢 مراسلة واتساب الآن', fn: `window.open('https://wa.me/${wa}', '_blank', 'noopener,noreferrer');` },
          { label: '💬 دردشة التطبيق', fn: "window.closeAiAssistModal(); switchTab('messages');" }
        ];
      } else if (ql.includes('توصيل') || ql.includes('شحن') || ql.includes('وصول') || ql.includes('مده') || ql.includes('متى')) {
        const proCfg = (state.storeConfig && state.storeConfig.proCfg) || {};
        const liveDeliv = (proCfg.deliveryText || 'توصيل 3–4 أيام للمحافظات').trim();
        const govEtaObj = (proCfg.govEta && typeof proCfg.govEta === 'object') ? proCfg.govEta : {};
        const matchedGov = Object.keys(govEtaObj).find(g => govEtaObj[g] && ql.includes(normAr(g)));
        reply = matchedGov
          ? `🚚 مدة التوصيل إلى ${matchedGov}: ${govEtaObj[matchedGov]} (السياسة العامة: ${liveDeliv}).`
          : `🚚 مدة التوصيل المعتمدة حالياً: ${liveDeliv}.`;
        actions = [
          { label: '🛒 افتح السلة', fn: "window.closeAiAssistModal(); switchTab('cart');" },
          { label: '💬 اسأل الإدارة', fn: "window.closeAiAssistModal(); switchTab('messages');" }
        ];
      } else if (ql.includes('كيف اطلب') || ql.includes('طريقه الطلب') || ql.includes('خطوات الطلب') || ql.includes('شراء') || ql.includes('دفع') || ql.includes('كاش') || ql.includes('استلام')) {
        reply = 'طريقة الطلب سهلة جداً في 3 خطوات:\n1) اختر المنتج واضغط «أضف إلى السلة» مع تحديد المقاس واللون.\n2) افتح تبويب السلة واختر محافظتك لتحديد التوصيل.\n3) أرسل الطلب مباشرة عبر التطبيق أو الواتساب، وتُحدَّد طريقة الدفع المناسبة مباشرةً مع الإدارة عند تأكيد الطلب.';
        actions = [
          { label: '🛒 افتح السلة', fn: "window.closeAiAssistModal(); switchTab('cart');" },
          { label: '💬 اسأل الإدارة', fn: "window.closeAiAssistModal(); switchTab('messages');" }
        ];
      } else if (ql.includes('تواصل') || ql.includes('دردش') || ql.includes('رسايل') || ql.includes('رساله') || ql.includes('محادث') || ql.includes('ادار') || ql.includes('بايع') || ql.includes('اكلم') || ql.includes('مساعده') || ql.includes('شكو')) {
        const wa = normalizeWhatsapp(state.whatsappNumber);
        const fb = state.facebookUrl || 'https://facebook.com';
        reply = 'يمكنك التواصل مع إدارة المتجر مباشرة عبر دردشة التطبيق الفورية، أو عبر الواتساب والفيسبوك:';
        actions = [
          { label: '💬 الانتقال إلى الدردشة', fn: "window.closeAiAssistModal(); switchTab('messages');" },
          { label: '🟢 واتساب المتجر', fn: `window.open('https://wa.me/${wa}', '_blank', 'noopener,noreferrer');` },
          { label: '🔵 صفحة فيسبوك', fn: `window.open('${fb}', '_blank', 'noopener,noreferrer');` }
        ];
      } else if (ql.includes('سله') || ql.includes('سلتي')) {
        const cnt = (state.cart || []).reduce((s, c) => s + Number(c.qty || 1), 0);
        const tot = (state.cart || []).reduce((s, c) => s + Number(c.priceUsd || 0) * Number(c.qty || 1), 0);
        reply = cnt ? `لديك حالياً ${cnt} قطع في السلة بإجمالي ${formatSyp(tot)} (${formatUsd(tot)}).` : 'سلتك فارغة حالياً — تصفح المنتجات وأضف ما يعجبك!';
        actions = [{ label: '🛒 عرض السلة', fn: "window.closeAiAssistModal(); switchTab('cart');" }];
      } else if (ql.includes('مفضل')) {
        reply = `لديك ${wishlistIds.size} منتجات في قائمة المفضلة ❤️.`;
        actions = [{ label: '❤️ عرض المفضلة', fn: "window.closeAiAssistModal(); wishlistFilterActive=true; renderShop();" }];
      } else if (ql.includes('عمله') || ql.includes('صرف') || ql.includes('دولار') || ql.includes('ليره')) {
        reply = `سعر الصرف المعتمد حالياً في المتجر: 1$ = ${Number(state.exchangeRate || 150).toLocaleString('en-US')} ل.س.\nيمكنك التبديل فوراً بين الليرة السورية والدولار من الزر أدناه:`;
        actions = [{ label: '💱 تبديل العملة الآن', fn: "setStoreCurrency(state.currency==='USD'?'SYP':'USD');" }];
      } else if (ql.includes('كم منتج') || ql.includes('اقسام') || ql.includes('تصنيف') || ql.includes('اصناف') || ql.includes('فئات')) {
        const cats = {};
        inStockProds.forEach(p => { const c = p.category || 'منوعات'; cats[c] = (cats[c] || 0) + 1; });
        const summary = Object.entries(cats).map(([k, v]) => `• ${k}: ${v} منتج`).join('\n');
        reply = `يضم المتجر حالياً ${inStockProds.length} منتجاً متوفراً موزعة على الأقسام التالية:\n${summary}`;
        actions = [{ label: '📂 عرض كل الفئات', fn: "window.closeAiAssistModal(); window.openAllCatsModal && window.openAllCatsModal();" }];
      } else if (numMatches.length >= 2 && (ql.includes('بين') || ql.includes('من'))) {
        const isUsd = ql.includes('دولار') || ql.includes('$');
        const rate = Number(state.exchangeRate || 150);
        const minU = isUsd ? Math.min(numMatches[0], numMatches[1]) : Math.min(numMatches[0], numMatches[1]) / rate;
        const maxU = isUsd ? Math.max(numMatches[0], numMatches[1]) : Math.max(numMatches[0], numMatches[1]) / rate;
        matched = inStockProds.filter(p => { const u = getDiscountedUsd(p); return u >= minU && u <= maxU; }).slice(0, 4);
        reply = matched.length ? `إليك المنتجات المتوفرة ضمن الميزانية المحددة:` : `لا توجد منتجات حالياً ضمن هذا النطاق السعري.`;
      } else if (numMatch && (ql.includes('تحت') || ql.includes('اقل') || ql.includes('بحدود') || ql.includes('ميزاني'))) {
        const val = numMatch[1];
        const isUsd = ql.includes('دولار') || ql.includes('$');
        const rate = Number(state.exchangeRate || 150);
        const maxUsd = isUsd ? val : (val / rate);
        matched = inStockProds.filter(p => getDiscountedUsd(p) <= maxUsd).slice(0, 4);
        reply = matched.length
          ? `إليك المنتجات المتوفرة بسعر أقل من ${isUsd ? formatUsd(maxUsd) : formatSyp(maxUsd)}:`
          : `بكل شفافية، لا يوجد حالياً منتج بسعر أقل من ${isUsd ? formatUsd(maxUsd) : formatSyp(maxUsd)}.`;
      } else if (ql.includes('توصيل') || ql.includes('شحن') || ql.includes('بطول') || ql.includes('مده') || ql.includes('محافظ') || ql.includes('حلب') || ql.includes('دمشق') || ql.includes('حمص') || ql.includes('لاذقي') || ql.includes('طرطوس') || ql.includes('حماه')) {
        reply = 'التوصيل لجميع المحافظات السورية (حلب، دمشق، حمص، حماة، اللاذقية، طرطوس وغيرها) للمنتجات المحلية (🏪) يستغرق 3–4 أيام حسب شركة الشحن. أما المنتجات العالمية (🌍) فهي طلبيات مستوردة خاصة تصل وفق المدة المتفق عليها مع الإدارة.';
      } else if (ql.includes('استبدال') || ql.includes('ترجيع') || ql.includes('تبديل') || ql.includes('ضمان') || ql.includes('كفاله')) {
        reply = 'للاستفسار عن تفاصيل المقاسات أو طلب الاستبدال، تواصل مباشرة مع الإدارة وسنخدمك بكل سرور:';
        actions = [{ label: '💬 مراسلة الإدارة', fn: "window.closeAiAssistModal(); switchTab('messages');" }];
      } else if (ql.includes('عالمي') || ql.includes('مستورد')) {
        matched = inStockProds.filter(p => p.origin === 'global').slice(0, 4);
        reply = matched.length ? 'إليك المنتجات العالمية المستوردة (🌍) المتوفرة حالياً:' : 'لا توجد منتجات عالمية مضافة حالياً.';
      } else if (ql.includes('محلي') || ql.includes('سوري')) {
        matched = inStockProds.filter(p => p.origin !== 'global').slice(0, 4);
        reply = matched.length ? 'إليك المنتجات المحلية داخل سوريا الجاهزة للشحن (🏪):' : 'جاري تحديث المنتجات المحلية.';
      } else if (ql.includes('عرض') || ql.includes('عروض') || ql.includes('خصم') || ql.includes('تخفيض')) {
        matched = inStockProds.filter(p => Number(p.discount || 0) > 0).slice(0, 4);
        reply = matched.length ? `إليك أقوى العروض والتخفيضات الحالية 🔥:\n${matched.slice(0, 2).map(describeProduct).join('\n')}` : 'لا توجد تخفيضات مفعلة حالياً.';
      } else if (ql.includes('ارخص') || ql.includes('رخيص')) {
        let pool = inStockProds;
        if (scoredProds.length) pool = scoredProds.map(x => x.p).filter(p => p.inStock !== false);
        matched = [...pool].sort((a, b) => getDiscountedUsd(a) - getDiscountedUsd(b)).slice(0, 4);
        reply = matched.length ? `إليك أفضل الخيارات المتوفرة بأقل سعر:\n${matched.slice(0, 2).map(describeProduct).join('\n')}` : 'لا توجد منتجات متوفرة حالياً.';
      } else if (ql.includes('اغل') || ql.includes('افخم')) {
        matched = [...inStockProds].sort((a, b) => getDiscountedUsd(b) - getDiscountedUsd(a)).slice(0, 4);
        reply = matched.length ? `إليك أفخم القطع المتوفرة لدينا:\n${matched.slice(0, 2).map(describeProduct).join('\n')}` : 'لا توجد منتجات متوفرة حالياً.';
      } else if (/^(مرحبا|اهلا|هلا|هلو|السلام|صباح|مساء|كيفك|شلونك|هاي|hi|hello)/.test(ql)) {
        reply = `أهلاً وسهلاً بك في متجر TrendAB! 😊 لدينا حالياً ${inStockProds.length} منتجاً متوفراً. اسألني عن أي منتج، سعر، مقاس، لون أو طريقة الطلب!`;
        actions = [
          { label: '💬 الدردشة المباشرة', fn: "window.closeAiAssistModal(); switchTab('messages');" },
          { label: '🛍️ عرض كل المنتجات', fn: "window.closeAiAssistModal(); activeCategory='الكل'; activeSubCategory='الكل'; renderShop();" }
        ];
      } else if (/^(شكرا|يسلمو|يعطيك|تمام|ماشي|اوك|ok)/.test(ql)) {
        reply = `العفو! يسعدنا دائماً خدمتك في متجر ${getBrandName()} 💛`;
      } else if (ql.includes('شو عندك') || ql.includes('كل المنتجات') || ql.includes('بتبيع') || ql.includes('تشكيله')) {
        matched = inStockProds.slice(0, 4);
        reply = 'إليك أبرز المنتجات المتوفرة لدينا حالياً — اضغط على أي قطعة لفتحها:';
      } else if (/تطبيق|برنامج|apk|تنزيل|تحميل|تيلجرام|تيليجرام|تلغرام|قناه/.test(ql) && !/فستان|بيجاما|هودي|ساعه|ساعات|حقيبه|شنطه|بنطلون|جاكيت/.test(ql)) {
        var _cfgAi = (window.state && window.state.storeConfig) || {};
        var _apkAi = (_cfgAi.apkDownloadUrl || '').trim() || 'https://trendab-push.trendab-store.workers.dev/TrendAB.apk';
        var _tgAi = (_cfgAi.telegramUrl || '').trim() || 'https://t.me/TrendAB_Store';
        reply = `أكيد! لدينا تطبيق رسمي خفيف وسريع لمتجر **TrendAB** على أندرويد (بدون VPN)، ويمكنك تنزيله مباشرة أو عبر قناتنا على تيلجرام 📲`;
        actions = [
          { label: '📲 تنزيل تطبيق TrendAB', fn: `window.open('${_apkAi}', '_blank', 'noopener,noreferrer');` },
          { label: '✈️ قناة التيلجرام', fn: `window.open('${_tgAi}', '_blank', 'noopener,noreferrer');` }
        ];
      } else if (/صممك|برمجك|طورك|مين عملك|صاحب المتجر/.test(ql)) {
        reply = `أنا **تريند**، مساعد التسوق الذكي الخاص بمتجر **TrendAB** 🛍️\nتم تصميمي وتطويري خصيصاً لمتجر TrendAB بإدارة **أنس باقي** لمساعدتك في العثور على أفضل المنتجات والعروض بسرعة وسهولة.`;
        actions = [
          { label: '💬 دردشة المتجر', fn: "window.closeAiAssistModal(); switchTab('messages');" },
          { label: '🟢 واتساب المتجر', fn: `window.open('https://wa.me/${normalizeWhatsapp(state.whatsappNumber)}', '_blank', 'noopener,noreferrer');` }
        ];
      } else if (/كيفك|شخبارك|شو اخبارك|عامل ايه/.test(ql)) {
        reply = `أهلاً بك! أنا بخير والحمد لله 😊 وجاهز أساعدك تلاقي أحلى القطع والعروض اليوم في **TrendAB**. شو عم تدور؟`;
        actions = [
          { label: '🔥 عرض التخفيضات', fn: "window.closeAiAssistModal(); if(window._applyQuickChip) window._applyQuickChip('deals');" },
          { label: '✨ وصل حديثاً', fn: "window.closeAiAssistModal(); if(window._applyQuickChip) window._applyQuickChip('newest');" }
        ];
      } else if (scoredProds.length > 0) {
        matched = scoredProds.slice(0, 4).map(x => x.p);
        reply = `إليك أدق النتائج المتوفرة لطلبك:\n${matched.slice(0, 2).map(describeProduct).join('\n')}`;
      } else {
        const qLow = String(q || '').toLowerCase();
        if (/اسمك|مين انت|من انت|عرفني|تعارف/.test(qLow)) {
          reply = `أهلاً بك! أنا **تريند**، مساعدك الذكي للتسوق في متجر **TrendAB** 🛍️\nأقدر أساعدك تلاقي أي قطعة، تعرف الأسعار والمقاسات، أو توصلك بأقوى العروض!`;
        } else if (/شكر|يسلمو|ممنون|يعطيك/.test(qLow)) {
          reply = `على الرحب والسعة! دائماً بالخدمة في **TrendAB** — خبرني إذا بدك تبحث عن أي قطعة أو مقاس.`;
        } else {
          reply = `أنا **تريند**، مساعدك في متجر TrendAB 🛍️\nاكتب لي نوع القطعة أو اللون أو الميزانية (مثلاً: بيجاما، فستان، هودي، ساعات) أو تواصل مع الإدارة مباشرة:`;
        }
        actions = [
          { label: '💬 اسأل الإدارة مباشرة', fn: "window.closeAiAssistModal(); switchTab('messages');" },
          { label: '🟢 واتساب المتجر', fn: `window.open('https://wa.me/${normalizeWhatsapp(state.whatsappNumber)}', '_blank', 'noopener,noreferrer');` }
        ];
      }

      if (matched.length > 0) window._lastAiProducts = matched;

      const delayMs = 300 + Math.floor(Math.random() * 200);
      setTimeout(() => {
        aiHistory = aiHistory.filter(x => !x.isThinking);
        aiHistory.push({ role: 'bot', text: reply, products: matched, actions });
        renderAiChat();
      }, delayMs);
    };

    document.getElementById('aiChatForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const inp = document.getElementById('aiChatInput');
      const txt = inp?.value.trim();
      if (!txt) return;
      inp.value = '';
      askAiAssistant(txt);
    });

    // Reliable Message Push with Auto-Retry
    const _origPushMsg = pushMessageToCloud;
    pushMessageToCloud = async function(msgObj) {
      if (!CLOUD_DB_URL || !msgObj || !msgObj.id) return;
      const baseUrl = CLOUD_DB_URL.replace(/\/+$/, '');
      const cleanMsg = { ...msgObj, ts: msgObj.ts || Date.now() };
      if (cleanMsg.productCard && cleanMsg.productCard.image && cleanMsg.productCard.image.startsWith('data:')) {
        cleanMsg.productCard = { ...cleanMsg.productCard, image: '' };
      }
      if (cleanMsg.orderData && Array.isArray(cleanMsg.orderData.items)) {
        cleanMsg.orderData = {
          ...cleanMsg.orderData,
          items: cleanMsg.orderData.items.map(it => ({ ...it, image: (it.image && it.image.startsWith('data:')) ? '' : (it.image || '') }))
        };
      }
      const statusEl = document.getElementById('chatLiveStatus');
      if (statusEl) statusEl.textContent = '🟡 جاري الإرسال...';
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const res = await fetch(baseUrl + '/chats/' + encodeURIComponent(window.BUSHRA_CLIENT_ID || 'c_temp') + '/messages/' + encodeURIComponent(cleanMsg.id) + '.json', {
            method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cleanMsg)
          });
          if (res.ok) {
            if (statusEl) statusEl.textContent = '🟢 متصل مباشر';
            return;
          }
        } catch (e) {}
        await new Promise(r => setTimeout(r, 1200 * (attempt + 1)));
      }
      if (statusEl) statusEl.textContent = '🔴 تعذر الإرسال — تحقق من الإنترنت';
    };

    // Bandwidth-smart version check (20 bytes) so heavy store.json/storeConfig.json NEVER starve messages!
    let _lastStoreVer = localStorage.getItem('bushra_store_ver') || '';
    async function checkStoreVersionAndSync() {
      if (!CLOUD_DB_URL) return;
      const baseUrl = CLOUD_DB_URL.replace(/\/+$/, '');
      try {
        const res = await fetch(`${baseUrl}/store_version.json?t=${Date.now()}`, { cache: 'no-store' });
        if (res.ok) {
          const v = String((await res.json())?.v || '');
          if (v && v !== _lastStoreVer) {
            _lastStoreVer = v;
            try { localStorage.setItem('bushra_store_ver', v); } catch (e) {}
            await syncFromCloud();
            await syncStoreConfigFromCloud();
          }
        }
      } catch (e) {}
    }

    /* EventSource removed to prevent mobile 6-connection starvation */

    syncFromCloud().then(() => syncStoreConfigFromCloud());
    syncMessagesFromCloud();
    syncLatestNotifFromCloud();
    setInterval(() => { if (!document.hidden) syncMessagesFromCloud(); }, 5000);
    setInterval(() => {
      checkStoreVersionAndSync();
      syncLatestNotifFromCloud();
    }, 8000);


    // === V15: PRIVATE PER-CUSTOMER CHAT SESSIONS (/chats/{CLIENT_ID}) ===
    let BUSHRA_CLIENT_ID = window.BUSHRA_CLIENT_ID;
    try {
      var ckMatch = document.cookie.match(/(?:^|;\s*)trendab_cid=([^;]+)/);
      var ckCid = ckMatch ? decodeURIComponent(ckMatch[1]) : '';
      BUSHRA_CLIENT_ID = localStorage.getItem('bushra_client_id_v1') || ckCid || '';
      if (!BUSHRA_CLIENT_ID) {
        BUSHRA_CLIENT_ID = 'C-' + String(Math.floor(1000 + Math.random() * 9000));
      }
      localStorage.setItem('bushra_client_id_v1', BUSHRA_CLIENT_ID);
      if (!localStorage.getItem('trendab_chat_cid_v1')) {
        localStorage.setItem('trendab_chat_cid_v1', BUSHRA_CLIENT_ID.indexOf('C-') === 0 ? BUSHRA_CLIENT_ID : ('C-' + BUSHRA_CLIENT_ID.slice(-4)));
      }
      document.cookie = 'trendab_cid=' + encodeURIComponent(BUSHRA_CLIENT_ID) + '; max-age=31536000; path=/; SameSite=Lax';
    } catch (e) {
      BUSHRA_CLIENT_ID = 'C-1000';
    }
    window.BUSHRA_CLIENT_ID = BUSHRA_CLIENT_ID;

    pushMessageToCloud = async function(msgObj) {
      if (!CLOUD_DB_URL || !msgObj || !msgObj.id) return;
      const baseUrl = CLOUD_DB_URL.replace(/\/+$/, '');
      const cleanMsg = { ...msgObj, ts: msgObj.ts || Date.now(), clientId: BUSHRA_CLIENT_ID };
      if (cleanMsg.productCard && cleanMsg.productCard.image && cleanMsg.productCard.image.startsWith('data:')) {
        cleanMsg.productCard = { ...cleanMsg.productCard, image: '' };
      }
      if (cleanMsg.orderData && Array.isArray(cleanMsg.orderData.items)) {
        cleanMsg.orderData = {
          ...cleanMsg.orderData,
          items: cleanMsg.orderData.items.map(it => ({ ...it, image: (it.image && it.image.startsWith('data:')) ? '' : (it.image || '') }))
        };
      }
      const statusEl = document.getElementById('chatLiveStatus');
      if (statusEl) statusEl.textContent = '🟡 جاري الإرسال...';
      const _prof = (function(){ try { return JSON.parse(localStorage.getItem('bushra_cust_profile_v1') || '{}'); } catch(_) { return {}; } })();
      const _shortCode = (window.__tdCleanDigits ? window.__tdCleanDigits(localStorage.getItem('trendab_chat_cid_v1') || BUSHRA_CLIENT_ID || '1000') : '1000');
      const _rawName = (document.getElementById('tcidName')?.value || document.getElementById('custName')?.value || _prof.name || localStorage.getItem('trendab_chat_name_v1') || cleanMsg.orderData?.customer || '').trim();
      const _rawPhone = (document.getElementById('tcidPhone')?.value || document.getElementById('custPhone')?.value || _prof.phone || localStorage.getItem('trendab_chat_phone_v1') || '').trim();
      const custName = _rawName ? (_rawPhone ? _rawName + ' · ' + _rawPhone : _rawName) : ('عميل #' + _shortCode + (_rawPhone ? ' · ' + _rawPhone : ''));
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const res = await fetch(baseUrl + '/chats/' + encodeURIComponent(BUSHRA_CLIENT_ID) + '/messages/' + encodeURIComponent(cleanMsg.id) + '.json', {
            method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cleanMsg)
          });
          if (res.ok) {
            if (cleanMsg.sender === 'customer' && typeof window.__fireTrendabPush === 'function') { window.__fireTrendabPush({ action: 'notify_admin', category: cleanMsg.orderData ? 'order' : 'chat', targetTab: cleanMsg.orderData ? 'orders' : 'messages', title: cleanMsg.orderData ? ('🛍️ طلب جديد في TrendAB') : ('💬 رسالة جديدة من ' + custName), body: cleanMsg.text || 'رسالة جديدة' }); }
          fetch(baseUrl + '/chats/' + encodeURIComponent(BUSHRA_CLIENT_ID) + '/meta.json', {
              method: 'PUT', headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ id: BUSHRA_CLIENT_ID, name: custName, lastText: cleanMsg.text || 'رسالة', updatedAt: Date.now() })
            }).catch(() => {});
            if (statusEl) statusEl.textContent = '🟢 متصل مباشر';
            return;
          }
        } catch (e) {}
        await new Promise(r => setTimeout(r, 1200 * (attempt + 1)));
      }
      if (statusEl) statusEl.textContent = '🔴 تعذر الإرسال — تحقق من الإنترنت';
    };

    syncMessagesFromCloud = async function() {
      if (!CLOUD_DB_URL || _isSyncingMsgs) return;
      _isSyncingMsgs = true;
      const baseUrl = CLOUD_DB_URL.replace(/\/+$/, '');
      const statusEl = document.getElementById('chatLiveStatus');
      try {
        const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const tmr = ctrl ? setTimeout(() => ctrl.abort(), 6000) : null;
        const res = await fetch(`${baseUrl}/chats/${encodeURIComponent(BUSHRA_CLIENT_ID)}/messages.json?t=${Date.now()}`, {
          cache: 'no-store', signal: ctrl ? ctrl.signal : undefined
        });
        if (tmr) clearTimeout(tmr);
        if (res.ok) {
          const data = await res.json();
          if (data && typeof data === 'object') applyCloudMessagesData(data);
          if (statusEl) statusEl.textContent = `🟢 متصل (${state.messages.length})`;
        }
      } catch (e) {
        if (statusEl) statusEl.textContent = '🟡 بانتظار الشبكة...';
      } finally {
        _isSyncingMsgs = false;
      }
    };

    if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !window.TrendABAndroid) {
      navigator.serviceWorker.register('./sw.js?v=234', { updateViaCache: 'none' }).then((reg) => { try { reg.update(); } catch(_){} }).catch(() => {});
      /* smooth SW update on next launch without mid-session reload */
    }

    // === V18: REAL UNREAD MESSAGE BADGE (HIDE WHEN OPENED) ===
    let _seenMsgIds = new Set(JSON.parse(localStorage.getItem('bushra_seen_msgs_v1') || '[]'));
    // Mark welcome message as seen by default so fresh users see NO badge!
    _seenMsgIds.add('m_welcome'); _seenMsgIds.add('m1');

    function markAllMessagesSeen() {
      (state.messages || []).forEach(m => { if (m && m.id) _seenMsgIds.add(m.id); });
      try { localStorage.setItem('bushra_seen_msgs_v1', JSON.stringify([..._seenMsgIds].slice(-200))); } catch (e) {}
    }

    const _baseUpdateBadgesV18 = updateBadges;
    updateBadges = function() {
      _baseUpdateBadgesV18();
      const mb = document.getElementById('msgBadge');
      if (!mb) return;
      if (activeTab === 'messages') {
        markAllMessagesSeen();
        mb.classList.add('hidden');
        mb.textContent = '0';
        return;
      }
      const unreadMsgs = (state.messages || []).filter(m => m && m.id && !_seenMsgIds.has(m.id));
      const unread = unreadMsgs.length;
      if (unread > 0) {
        if (!window._notifiedChatIds) {
          try { window._notifiedChatIds = new Set(JSON.parse(localStorage.getItem('trendab_notified_chat_ids_v1') || '[]')); }
          catch(_) { window._notifiedChatIds = new Set(); }
        }
        let _chatIdsChanged = false;
        unreadMsgs.forEach(m => {
          if (m.sender !== 'customer' && !window._notifiedChatIds.has(m.id)) {
            window._notifiedChatIds.add(m.id);
            _chatIdsChanged = true;
          }
        });
        if (_chatIdsChanged) {
          try { localStorage.setItem('trendab_notified_chat_ids_v1', JSON.stringify([...window._notifiedChatIds].slice(-200))); } catch(_) {}
        }
      }
      mb.textContent = unread;
      mb.classList.toggle('hidden', unread === 0);
    };

    const _baseSwitchTabV18 = switchTab;
    switchTab = function(tabName) {
      _baseSwitchTabV18(tabName);
      if (tabName === 'messages') {
        markAllMessagesSeen();
        updateBadges();
      }
    };
    updateBadges();

    renderShop();
  
    // === V19: SIDE-BY-SIDE CURRENCY SWITCHER & SINGLE-CURRENCY DISPLAY ===
    window.setStoreCurrency = function(curr) {
      state.currency = curr === 'USD' ? 'USD' : 'SYP';
      saveState();
      updateCurrencyButtonsUI();
      renderShop();
      if (activeTab === 'cart') renderCart();
      if (selectedModalProduct && document.getElementById('productModal') && !document.getElementById('productModal').classList.contains('hidden')) {
        openProductModal(selectedModalProduct.id);
      }
    };

    function updateCurrencyButtonsUI() {
      const sBtn = document.getElementById('currBtnSyp');
      const uBtn = document.getElementById('currBtnUsd');
      const isUsd = state.currency === 'USD';
      if (sBtn) sBtn.className = `px-2.5 py-1 rounded-full text-[11px] font-extrabold transition ${!isUsd ? 'theme-primary-bg bg-stone-900 text-white shadow-sm' : 'text-stone-600'}`;
      if (uBtn) uBtn.className = `px-2.5 py-1 rounded-full text-[11px] font-extrabold transition ${isUsd ? 'theme-primary-bg bg-stone-900 text-white shadow-sm' : 'text-stone-600'}`;
    }

    const _baseRenderShopV19 = renderShop;
    renderShop = function() {
      updateCurrencyButtonsUI();
      _baseRenderShopV19();
      const grid = document.getElementById('productGrid');
      if (grid) {
        grid.querySelectorAll('[onclick^="openProductModal"]').forEach(card => {
          const m = (card.getAttribute('onclick') || '').match(/openProductModal\('([^']+)'\)/);
          if (!m) return;
          const p = state.products.find(x => x.id === m[1]);
          if (!p) return;
          const finalUsd = getDiscountedUsd(p);
          const disc = Number(p.discount || 0);
          const priceWrap = card.querySelector('.p-3 > div:last-child');
          if (!priceWrap) return;
          if (state.currency === 'USD') {
            const oldH = disc > 0 ? `<span class="text-[11px] font-bold text-stone-500 line-through whitespace-nowrap">${formatUsd(p.priceUsd)}</span>` : '';
            priceWrap.innerHTML = `<div class="flex items-baseline flex-wrap gap-1.5"><span class="text-sm font-extrabold text-stone-900 whitespace-nowrap">${formatUsd(finalUsd)}</span>${oldH}</div>`;
          } else {
            const oldH = disc > 0 ? `<span class="text-[11px] font-bold text-stone-500 line-through whitespace-nowrap">${formatSyp(p.priceUsd)}</span>` : '';
            priceWrap.innerHTML = `<div class="flex items-baseline flex-wrap gap-1.5"><span class="text-sm font-extrabold text-stone-900 whitespace-nowrap">${formatSyp(finalUsd)}</span>${oldH}</div><div class="text-[10px] font-bold text-stone-400">${formatSypOld(finalUsd)}</div>`;
          }
        });
      }
    };

    const _baseOpenModalV19 = openProductModal;
    openProductModal = function(id) {
      _baseOpenModalV19(id);
      const p = state.products.find(x => x.id === id);
      if (!p) return;
      const finalUsd = getDiscountedUsd(p);
      const mp1 = document.getElementById('modalPricePrimary');
      const mp2 = document.getElementById('modalPriceSecondary');
      const mpOld = document.getElementById('modalPriceOldSyp');
      if (state.currency === 'USD') {
        if (mp1) mp1.textContent = formatUsd(finalUsd);
        if (mp2) mp2.textContent = '';
        if (mpOld) mpOld.textContent = '';
      } else {
        if (mp1) mp1.textContent = formatSyp(finalUsd);
        if (mp2) mp2.textContent = '';
        if (mpOld) mpOld.textContent = formatSypOld(finalUsd);
      }
    };

    updateCurrencyButtonsUI();
    renderShop();

  
    // === V20: INTERACTIVE MULTI-SLIDE HERO CAROUSEL (SWIPE + ARROWS + DOTS + AUTO) ===
    let _heroIdx = 0;
    let _heroTimer = null;

    function getActiveHeroSlides() {
      const cfg = state.storeConfig || {};
      const custom = Array.isArray(cfg.heroSlides) ? cfg.heroSlides.filter(s => s && s.image) : [];
      if (custom.length >= 2) return custom;

      const mainImg = document.getElementById('heroBannerImg')?.src || cfg.heroImage || (state.products[0]?.image || '');
      const dealProd = state.products.find(p => Number(p.discount || 0) > 0) || state.products[1] || state.products[0];
      const latestProd = state.products[2] || state.products[0];

      const defaults = [
        {
          image: mainImg,
          badge: cfg.heroBadge || 'اكتشف تشكيلة الموسم',
          title: cfg.heroTitle || 'أناقتك تبدأ من تريند أَب',
          sub: cfg.heroSub || 'اطلب مباشرة داخل التطبيق أو عبر واتساب',
          action: 'newest'
        },
        {
          image: dealProd?.image || mainImg,
          badge: '🔥 تخفيضات الموسم',
          title: dealProd ? `${dealProd.name} — خصم خاص` : 'أقوى العروض والخصومات',
          sub: 'اضغط لمشاهدة العروض والقطع المخفضة الآن',
          action: 'deals'
        },
        {
          image: latestProd?.image || mainImg,
          badge: '✨ وصل حديثاً',
          title: latestProd ? latestProd.name : 'أحدث منتجات TrendAB',
          sub: 'تصفح أحدث الأزياء والإلكترونيات المتوفرة',
          action: 'newest'
        }
      ];
      return custom.length === 1 ? [custom[0], defaults[1], defaults[2]] : defaults;
    }

    window.goHeroSlide = function(idx) {
      const slides = getActiveHeroSlides();
      if (!slides.length) return;
      _heroIdx = ((idx % slides.length) + slides.length) % slides.length;
      const track = document.getElementById('heroSlidesTrack');
      if (track) {
        track.style.transform = `translate3d(-${_heroIdx * 100}%, 0, 0)`;
      }
      const dots = document.getElementById('heroSlidesDots');
      if (dots) {
        dots.querySelectorAll('[data-dot]').forEach((d, i) => {
          d.className = `w-2.5 h-2 rounded-full transition ${i === _heroIdx ? 'bg-amber-400' : 'bg-white/50'}`;
        });
      }
    };

    renderHeroSlides = function() {
      const slides = getActiveHeroSlides();
      const bar = document.getElementById('heroSlidesBar');
      const track = document.getElementById('heroSlidesTrack');
      const dots = document.getElementById('heroSlidesDots');
      const singleHero = document.getElementById('singleHeroBannerBox') || document.getElementById('heroBannerImg')?.closest('div.relative');
      if (!bar || !track || !dots) return;

      if (singleHero) singleHero.classList.add('hidden');
      bar.classList.remove('hidden');

      track.innerHTML = slides.map(s => `
        <div onclick="handleCustomButton('${s.action || 'newest'}')" style="min-width:100%; width:100%; height:175px; max-height:175px; overflow:hidden;" class="relative bg-stone-900 cursor-pointer select-none">
          <img src="${s.image}" alt="${s.title || 'إعلان'}" style="width:100%; height:175px; object-fit:cover;object-position:center 20%; display:block;" class="opacity-85" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex flex-col justify-end p-4 text-white">
            ${s.badge ? `<span style="display:inline-block;width:fit-content;font-size:10.5px;font-weight:900;background:#fbbf24;color:#1c1917;padding:3px 10px;border-radius:9999px;margin-bottom:4px;box-shadow:0 2px 8px rgba(0,0,0,0.25);">${s.badge}</span>` : ''}
            ${s.title ? `<div class="text-sm sm:text-base font-extrabold">${s.title}</div>` : ''}
            ${s.sub ? `<div class="text-[11px] text-stone-200 mt-0.5 line-clamp-1">${s.sub}</div>` : ''}
          </div>
        </div>
      `).join('');

      dots.innerHTML = slides.map((_, i) => `<button type="button" onclick="event.stopPropagation(); goHeroSlide(${i});" data-dot="${i}" class="w-2.5 h-2 rounded-full transition ${i === _heroIdx ? 'bg-amber-400' : 'bg-white/50'}"></button>`).join('');

      if (!bar.querySelector('[data-hero-arrows]')) {
        const nav = document.createElement('div');
        nav.setAttribute('data-hero-arrows', '1');
        nav.innerHTML = `

        `;
        if (!track.dataset.infiniteSwipe) {
          track.dataset.infiniteSwipe = '1';
          let hsx = 0, hsy = 0;
          track.addEventListener('touchstart', (e) => {
            if (!e.touches || !e.touches[0]) return;
            hsx = e.touches[0].clientX;
            hsy = e.touches[0].clientY;
          }, { passive: true });
          /* old track touchend swipe disabled */
        }
      }

      clearInterval(_heroTimer);
      /* old 4000ms _heroTimer disabled */
    };

    renderHeroSlides();

  
    // === V21: FULL-HD COMMERCIAL BANNERS + SOUQ AZ CIRCULAR STORY CATEGORIES ===
    const PRO_HD_BANNERS = [
      { image: "img/a-b0a9f820ac.webp", badge: "✨ تشكيلة الموسم الفاخرة", title: "TrendAB — أناقة بتفاصيل عالمية", sub: "أزياء نسائية ورجالية مختارة بعناية", action: "newest" },
      { image: "img/a-8d7589890f.webp", badge: "🔥 تخفيضات الموسم الكبرى", title: "عروض حصرية وخصومات يومية", sub: "اضغط لتصفح المنتجات المخفضة الآن", action: "deals" },
      { image: "img/a-63cc69d548.webp", badge: "⌚ ساعات وإلكترونيات حديثة", title: "أناقة التكنولوجيا والإكسسوارات", sub: "ساعات ذكية وسماعات وإكسسوارات فاخرة", action: "cat:إلكترونيات" }
    ];

    getActiveHeroSlides = function() {
      const cfg = state.storeConfig || {};
      const custom = Array.isArray(cfg.heroSlides) ? cfg.heroSlides.filter(s => s && s.image) : [];
      if (custom.length >= 2) return custom;
      if (custom.length === 1) return [custom[0], PRO_HD_BANNERS[1], PRO_HD_BANNERS[2]];
      return PRO_HD_BANNERS;
    };

    function renderCircularStoryCategories() {
      const host = document.getElementById('circularStoryRow');
      if (!host) return;
      const stories = [
        { label: 'وصل حديثاً', icon: '✨', bg: '#fef3c7', fn: "handleCustomButton('newest')" },
        { label: 'عروض اليوم', icon: '🔥', bg: '#ffe4e6', fn: "handleCustomButton('deals')" },
        { label: 'نسائي', icon: '👗', bg: '#fce7f3', fn: "handleCustomButton('cat:نسائي')" },
        { label: 'رجالي', icon: '👔', bg: '#dbeafe', fn: "handleCustomButton('cat:رجالي')" },
        { label: 'ساعات', icon: '⌚', bg: '#f3e8ff', fn: "activeCategory='الكل'; activeSubCategory='ساعات وإكسسوارات'; renderShop();" },
        { label: 'إلكترونيات', icon: '🎧', bg: '#d1fae5', fn: "handleCustomButton('cat:إلكترونيات')" },
        { label: 'أطفال', icon: '🧸', bg: '#ffedd5', fn: "handleCustomButton('cat:أطفال')" }
      ];
      host.innerHTML = stories.map(s => `
        <button type="button" onclick="${s.fn}" style="width:68px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">
          <div style="width:60px; height:60px; border-radius:9999px; background:${s.bg}; border:2px solid #fff; box-shadow:0 4px 12px rgba(0,0,0,0.08); display:flex; align-items:center; justify-content:center; font-size:24px;">${s.icon}</div>
          <span class="text-[11px] font-extrabold text-stone-800 line-clamp-1">${s.label}</span>
        </button>
      `).join('');
    }

    const _baseRenderShopV21 = renderShop;
    renderShop = function() {
      _baseRenderShopV21();
      renderCircularStoryCategories();
    };

    renderHeroSlides();
    renderCircularStoryCategories();

  
    // === V22: CLEAN SINGLE 3D CATEGORY STRIP + ALL CATEGORIES MODAL (NO DUPLICATION, NO عروض اليوم) ===
    const ICON_3D_NEWEST = "img/a-15613d2848.jpg";
    const ICON_3D_WOMEN  = "img/a-826efbdcf5.jpg";
    const ICON_3D_MEN    = "img/a-01887cbb3a.jpg";
    const ICON_3D_TECH   = "img/a-07acb537e0.jpg";

    // Remove redundant cluttered strips from main home screen
    ['categoryChips', 'subCategoryChips', 'customButtonsStrip', 'flashDealsSection', 'categoriesGridSection'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });

    window.openAllCatsModal = function() {
      const body = document.getElementById('allCatsModalBody');
      if (body) {
        const mainCats = ['الكل', 'نسائي', 'رجالي', 'أطفال', 'إلكترونيات'];
        const subCats = ['بلوزات', 'بناطيل', 'بيجاما', 'فساتين', 'ساعات وإكسسوارات', 'منوعات'];
        const customBtns = Array.isArray(state.storeConfig?.customButtons) ? state.storeConfig.customButtons.filter(b => !(b.label || '').includes('عروض اليوم')) : [];

        const mainHtml = mainCats.map(c => {
          const cnt = c === 'الكل' ? state.products.length : state.products.filter(p => p.category === c || (c === 'إلكترونيات' && (p.category || '').includes('إلكترونيات'))).length;
          return `<button type="button" onclick="activeCategory='${c}'; activeSubCategory='الكل'; wishlistFilterActive=false; window.closeAllCatsModal(); renderShop();" class="p-3 rounded-2xl border text-right transition ${activeCategory === c && !wishlistFilterActive ? 'theme-primary-bg bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-800 border-stone-200'}"><div class="text-xs font-extrabold">${c}</div><div class="text-[10px] opacity-75">${cnt} منتج</div></button>`;
        }).join('');

        const subHtml = subCats.map(s => `
          <button type="button" onclick="activeCategory='الكل'; activeSubCategory='${s}'; wishlistFilterActive=false; window.closeAllCatsModal(); renderShop();" class="px-3 py-1.5 rounded-xl text-xs font-bold border ${activeSubCategory === s ? 'theme-accent-bg bg-amber-600 text-white border-amber-600' : 'bg-white text-stone-700 border-stone-200'}">${s}</button>
        `).join('');

        const customHtml = customBtns.length ? `
          <div class="space-y-2">
            <div class="text-xs font-extrabold text-stone-500">أقسام وروابط سريعة</div>
            <div class="flex flex-wrap gap-2">
              ${customBtns.map(b => `<button type="button" onclick="window.closeAllCatsModal(); handleCustomButton('${b.action}');" style="background:${b.bg || '#fff'}; color:${b.color || '#1c1917'};" class="px-3 py-1.5 rounded-xl border border-stone-200 text-xs font-bold">${b.label}</button>`).join('')}
            </div>
          </div>
        ` : '';

        body.innerHTML = `
          <div class="space-y-2">
            <div class="text-xs font-extrabold text-stone-500">الأقسام الرئيسية</div>
            <div class="grid grid-cols-2 gap-2">${mainHtml}</div>
          </div>
          <div class="space-y-2">
            <div class="text-xs font-extrabold text-stone-500">حسب النوع</div>
            <div class="flex flex-wrap gap-2">${subHtml}</div>
          </div>
          <div class="space-y-2">
            <button type="button" onclick="wishlistFilterActive=!wishlistFilterActive; window.closeAllCatsModal(); renderShop();" class="w-full py-2.5 rounded-2xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-extrabold">❤️ المفضلة (${wishlistIds.size})</button>
          </div>
          ${customHtml}
        `;
      }
      const m = document.getElementById('allCatsModal');
      if (m) m.style.display = 'flex';
    };

    window.closeAllCatsModal = function() {
      const m = document.getElementById('allCatsModal');
      if (m) m.style.display = 'none';
    };

    renderCircularStoryCategories = function() {
      const host = document.getElementById('circularStoryRow');
      if (!host) return;
      const items = [
        { label: 'وصل حديثاً', img: ICON_3D_NEWEST, fn: "handleCustomButton('newest')" },
        { label: 'نسائي', img: ICON_3D_WOMEN, fn: "handleCustomButton('cat:نسائي')" },
        { label: 'رجالي', img: ICON_3D_MEN, fn: "handleCustomButton('cat:رجالي')" },
        { label: 'ساعات وتقنية', img: ICON_3D_TECH, fn: "handleCustomButton('cat:إلكترونيات')" }
      ];
      host.innerHTML = items.map(it => `
        <button type="button" onclick="${it.fn}" style="width:72px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">
          <img src="${it.img}" alt="${_esc(it.label)}" style="width:60px; height:60px; border-radius:9999px; object-fit:cover;object-position:center 20%; border:2px solid #fff; box-shadow:0 4px 12px rgba(0,0,0,0.08);" />
          <span class="text-[11px] font-extrabold text-stone-800 line-clamp-1">${_esc(it.label)}</span>
        </button>
      `).join('') + `
        <button type="button" onclick="window.openAllCatsModal()" style="width:72px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">
          <div style="width:60px; height:60px; border-radius:9999px; background:#f3f4f6; border:2px solid #fff; box-shadow:0 4px 12px rgba(0,0,0,0.08); display:flex; align-items:center; justify-content:center;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#4b5563"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>
          </div>
          <span class="text-[11px] font-extrabold text-stone-800 line-clamp-1">عرض كل الفئات</span>
        </button>
      `;
    };

    // Remove عروض اليوم from hero slide badge if present
    renderCircularStoryCategories();
    renderShop();

  
    // === V23: NO RATINGS/CODES ON CARDS + SPECS + DYNAMIC CATEGORIES + FULL ADMIN VISUAL CONTROL ===
    const DEFAULT_DYNAMIC_CATS = ['نسائي', 'رجالي', 'أطفال', 'إكسسوارات', 'إلكترونيات'];
    const DEFAULT_DYNAMIC_SUBS = ['بلوزات', 'بناطيل', 'بيجاما', 'فساتين', 'ساعات وإكسسوارات', 'منوعات'];

    function applyFullVisualConfigV23() {
      const cfg = state.storeConfig || {};
      // Profile / Store Logo sync
      if (cfg.logoImage) {
        document.querySelectorAll('img[alt="TrendAB"]').forEach(img => { img.src = cfg.logoImage; });
      }
      // Card shape radius control (applies visibly to cards, images, and banners)
      if (cfg.cardRadius !== undefined && cfg.cardRadius !== '') {
        document.documentElement.style.setProperty('--card-radius', cfg.cardRadius);
        document.querySelectorAll('#productGrid > div, #singleHeroBannerBox').forEach(el => {
          el.style.borderRadius = cfg.cardRadius;
          el.style.overflow = 'hidden';
        });
        document.querySelectorAll('#productGrid > div img').forEach(img => {
          img.style.borderRadius = cfg.cardRadius === '0px' ? '0px' : '';
        });
      }
      if (typeof renderCircularStoryCategories === 'function') {
        renderCircularStoryCategories();
      }
      if (typeof renderHeroSlides === 'function') {
        renderHeroSlides();
      }
    }

    const _baseApplyCfgV23 = applyStoreConfig;
    applyStoreConfig = function() {
      _baseApplyCfgV23();
      applyFullVisualConfigV23();
    };

    // Clean product cards: NO fake star ratings (⭐ 4.9) and NO weird codes (#P1)
    const _baseRenderShopV23 = renderShop;
    renderShop = function() {
      _baseRenderShopV23();
      const grid = document.getElementById('productGrid');
      if (grid) {
        grid.querySelectorAll('[onclick^="openProductModal"]').forEach(card => {
          const m = (card.getAttribute('onclick') || '').match(/openProductModal\('([^']+)'\)/);
          if (!m) return;
          const p = state.products.find(x => x.id === m[1]);
          if (!p) return;
          const metaLine = card.querySelector('.p-3 > div:first-child > div:first-child');
          if (metaLine) {
            metaLine.textContent = p.brand ? p.brand : (p.category || '');
          }
        });
      }
      applyFullVisualConfigV23();
    };

    // Dynamic Circular Story Icons (editable from Admin!)
    renderCircularStoryCategories = function() {
      const host = document.getElementById('circularStoryRow');
      if (!host) return;
      const cfg = state.storeConfig || {};
      const items = [
        { label: cfg.story1Label || 'وصل حديثاً', img: cfg.story1Img || ICON_3D_NEWEST, fn: "handleCustomButton('newest')" },
        { label: cfg.story2Label || 'نسائي', img: cfg.story2Img || ICON_3D_WOMEN, fn: "handleCustomButton('cat:نسائي')" },
        { label: cfg.story3Label || 'رجالي', img: cfg.story3Img || ICON_3D_MEN, fn: "handleCustomButton('cat:رجالي')" },
        { label: cfg.story4Label || 'ساعات وإلكترونيات', img: cfg.story4Img || ICON_3D_TECH, fn: "handleCustomButton('cat:إلكترونيات')" }
      ];
      host.innerHTML = items.map(it => `
        <button type="button" onclick="${it.fn}" style="width:74px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">
          <img src="${it.img}" alt="${_esc(it.label)}" style="width:60px; height:60px; border-radius:9999px; object-fit:cover;object-position:center 20%; border:2px solid #fff; box-shadow:0 4px 12px rgba(0,0,0,0.08);" />
          <span class="text-[11px] font-extrabold text-stone-800 line-clamp-1">${_esc(it.label)}</span>
        </button>
      `).join('') + `
        <button type="button" onclick="window.openAllCatsModal()" style="width:74px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">
          <div style="width:60px; height:60px; border-radius:9999px; background:#f3f4f6; border:2px solid #fff; box-shadow:0 4px 12px rgba(0,0,0,0.08); display:flex; align-items:center; justify-content:center;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#4b5563"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>
          </div>
          <span class="text-[11px] font-extrabold text-stone-800 line-clamp-1">عرض كل الفئات</span>
        </button>
      `;
    };

    // Dynamic All Categories Modal using storeConfig.dynamicCategories
    window.openAllCatsModal = function() {
      const body = document.getElementById('allCatsModalBody');
      if (body) {
        const cfg = state.storeConfig || {};
        const mainCats = ['الكل', ...(Array.isArray(cfg.dynamicCategories) && cfg.dynamicCategories.length ? cfg.dynamicCategories : DEFAULT_DYNAMIC_CATS)];
        const subCats = Array.isArray(cfg.dynamicSubCategories) && cfg.dynamicSubCategories.length ? cfg.dynamicSubCategories : DEFAULT_DYNAMIC_SUBS;
        const customBtns = Array.isArray(cfg.customButtons) ? cfg.customButtons.filter(b => !(b.label || '').includes('عروض اليوم')) : [];

        const mainHtml = mainCats.map(c => {
          const cnt = c === 'الكل' ? state.products.length : state.products.filter(p => p.category === c || (c === 'إلكترونيات' && (p.category || '').includes('إلكترونيات'))).length;
          return `<button type="button" onclick="activeCategory='${c}'; activeSubCategory='الكل'; wishlistFilterActive=false; window.closeAllCatsModal(); renderShop();" class="p-3 rounded-2xl border text-right transition ${activeCategory === c && !wishlistFilterActive ? 'theme-primary-bg bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-800 border-stone-200'}"><div class="text-xs font-extrabold">${c}</div><div class="text-[10px] opacity-75">${cnt} منتج</div></button>`;
        }).join('');

        const subHtml = subCats.map(s => `
          <button type="button" onclick="activeCategory='الكل'; activeSubCategory='${s}'; wishlistFilterActive=false; window.closeAllCatsModal(); renderShop();" class="px-3 py-1.5 rounded-xl text-xs font-bold border ${activeSubCategory === s ? 'theme-accent-bg bg-amber-600 text-white border-amber-600' : 'bg-white text-stone-700 border-stone-200'}">${s}</button>
        `).join('');

        const customHtml = customBtns.length ? `
          <div class="space-y-2">
            <div class="text-xs font-extrabold text-stone-500">أقسام وروابط سريعة</div>
            <div class="flex flex-wrap gap-2">
              ${customBtns.map(b => `<button type="button" onclick="window.closeAllCatsModal(); handleCustomButton('${b.action}');" style="background:${b.bg || '#fff'}; color:${b.color || '#1c1917'};" class="px-3 py-1.5 rounded-xl border border-stone-200 text-xs font-bold">${b.label}</button>`).join('')}
            </div>
          </div>
        ` : '';

        body.innerHTML = `
          <div class="space-y-2">
            <div class="text-xs font-extrabold text-stone-500">الأقسام الرئيسية</div>
            <div class="grid grid-cols-2 gap-2">${mainHtml}</div>
          </div>
          <div class="space-y-2">
            <div class="text-xs font-extrabold text-stone-500">حسب النوع</div>
            <div class="flex flex-wrap gap-2">${subHtml}</div>
          </div>
          <div class="space-y-2">
            <button type="button" onclick="wishlistFilterActive=!wishlistFilterActive; window.closeAllCatsModal(); renderShop();" class="w-full py-2.5 rounded-2xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-extrabold">❤️ المفضلة (${wishlistIds.size})</button>
          </div>
          ${customHtml}
        `;
      }
      const m = document.getElementById('allCatsModal');
      if (m) m.style.display = 'flex';
    };

    // Product Modal: Show Features & Specifications (المميزات والمواصفات) cleanly!
    const _baseOpenModalV23 = openProductModal;
    openProductModal = function(id) {
      _baseOpenModalV23(id);
      const p = state.products.find(x => x.id === id);
      if (!p) return;
      const specsBox = document.getElementById('modalSpecsBox');
      const specsList = document.getElementById('modalSpecsList');
      if (specsBox && specsList) {
        const lines = String(p.specs || '').split(/\n|\|/).map(s => s.trim()).filter(Boolean);
        if (lines.length) {
          specsBox.classList.remove('hidden');
          specsList.innerHTML = lines.map((l, idx) => {
            const parts = l.split(/[:：]/);
            const border = idx < lines.length - 1 ? 'border-bottom:1px solid rgba(28,25,23,0.06);' : '';
            if (parts.length >= 2 && parts[0].trim().length <= 28) {
              const k = parts[0].trim();
              const v = parts.slice(1).join(':').trim();
              return `<li style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:7px 0;font-size:12px;${border}"><span style="color:#78716c;font-weight:600;">${k}</span><span style="color:#1c1917;font-weight:800;text-align:left;">${v}</span></li>`;
            }
            return `<li style="display:flex;align-items:center;gap:8px;padding:7px 0;font-size:12px;color:#292524;font-weight:600;${border}"><span style="width:5px;height:5px;border-radius:1px;background:#b45309;transform:rotate(45deg);flex-shrink:0;"></span><span>${l}</span></li>`;
          }).join('');
        } else {
          specsBox.classList.add('hidden');
          specsList.innerHTML = '';
        }
      }
    };

    renderCircularStoryCategories();
    renderShop();
    applyFullVisualConfigV23();


    // Periodic AI prompt bubble: 3 essential prompts starting with "اساعدك؟", shows 5s then hides 7s
    window._currentAiBubblePrompt = 'اساعدك؟';
    window.triggerAiBubblePrompt = function() {
      const q = window._currentAiBubblePrompt || 'اساعدك؟';
      if (window.openAiAssistModal) window.openAiAssistModal();
      if (q === 'اساعدك؟') return;
      setTimeout(() => {
        if (window.askAiAssistant) window.askAiAssistant(q);
      }, 150);
    };
    (function() {
      const phrases = [
        'اساعدك؟',
        'التخفيضات 🏷️',
        'أرخص المنتجات'
      ];
      let idx = 0;
      function showThenHide() {
        const b = document.getElementById('aiPromptBubble');
        if (!b || document.hidden) return;
        const txt = phrases[idx];
        idx = (idx + 1) % phrases.length;
        window._currentAiBubblePrompt = txt;
        b.textContent = txt;
        b.style.opacity = '1';
        b.style.pointerEvents = 'auto';
        b.style.transform = 'translateY(0)';
        setTimeout(() => {
          b.style.opacity = '0';
          b.style.pointerEvents = 'none';
          b.style.transform = 'translateY(6px)';
        }, 5000);
      }
      setTimeout(showThenHide, 2500);
      setInterval(showThenHide, 12000);
    })();
  
    // === V40: STORE — INSTANT SYNC (SSE), PREVIEW MODE, SMART AI ASSISTANT, PERFORMANCE & UX FIXES ===
    (function () {
      'use strict';
      const BASE = (typeof CLOUD_DB_URL === 'string' ? CLOUD_DB_URL : '').replace(/\/+$/, '');
      const PREVIEW = /[?&]preview=1/.test(location.search);

      // ---- 1) Preview mode: لا يكتب شيئاً ولا يقرأ الإعدادات من السحابة؛ يستقبل المسودة من لوحة الإدارة ----
      if (PREVIEW) {
        const _f = window.fetch.bind(window);
        window.fetch = function (u, o) {
          const url = String(u);
          const method = (o && o.method || 'GET').toUpperCase();
          if (method !== 'GET' || /storeConfig|store_version|notifications|chats|messages/.test(url)) {
            return Promise.resolve(new Response('null', { status: 200 }));
          }
          return _f(u, o);
        };
        document.documentElement.setAttribute('data-preview', '1');
        window.addEventListener('message', (e) => {
          const d = e.data;
          if (!d || d.type !== 'bushra-preview-config' || typeof d.config !== 'object') return;
          try {
            state.storeConfig = Object.assign({}, state.storeConfig || {}, d.config);
            applyStoreConfig();
            window.__trendabWaitingCloud = false; if (typeof renderShop === 'function') renderShop();
          } catch (err) {}
        });
        try { parent.postMessage({ type: 'bushra-preview-ready' }, '*'); } catch (e) {}
      }

      // ---- 2) مزامنة فورية: اتصال SSE واحد على store_version (بدل الاستعلام كل 8 ثوان) ----
      if (!PREVIEW && BASE && 'EventSource' in window) {
        let es = null, retry = 0, first = true;
        const open = () => {
          try {
            es = new EventSource(BASE + '/store_version.json');
            const onData = () => {
              if (first) { first = false; return; }   // أول حدث = القيمة الحالية، لا حاجة لإعادة التحميل
              if (typeof checkStoreVersionAndSync === 'function') checkStoreVersionAndSync();
            };
            es.addEventListener('put', onData);
            es.addEventListener('patch', onData);
            es.onopen = () => { retry = 0; };
            es.onerror = () => {
              try { es.close(); } catch (e) {}
              retry = Math.min(retry + 1, 6);
              setTimeout(open, 1500 * retry * retry);
            };
          } catch (e) {}
        };
        open();
        document.addEventListener('visibilitychange', () => {
          if (!document.hidden && typeof checkStoreVersionAndSync === 'function') checkStoreVersionAndSync();
        });
      }

      // ---- 3) أداء: تحميل كسول للصور + فك ترميز غير متزامن ----
      const lazify = (root) => {
        (root || document).querySelectorAll('img:not([data-lz])').forEach(img => {
          img.setAttribute('data-lz', '1');
          img.decoding = 'async';
        });
      };
      lazify();
      new MutationObserver((m) => { if (m.some(x => x.addedNodes.length)) lazify(); })
        .observe(document.body, { childList: true, subtree: true });

      // ---- 4) مساعد التسوق الذكي: فهم اللهجة السورية + الميزانية + ذاكرة المحادثة ----
      const NORM = (s) => String(s || '').toLowerCase()
        .replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
      const CATS = [
        { re: /(فستان|فساتين|سهره|عبايه|جلابيه)/, sub: 'فساتين' },
        { re: /(بلوز|بلوزه|قميص|قمصان|تيشرت|هودي|جاكيت|بليزر|معطف|كنزه)/, sub: 'بلوزات' },
        { re: /(بنطلون|بنطال|بناطيل|جينز|بنطلونات|بنطرون)/, sub: 'بناطيل' },
        { re: /(بيجاما|منامه|قميص نوم)/, sub: 'بيجاما' },
        { re: /(ساعه|ساعات|اكسسوار|اكسسوارات|سلسال|خاتم|حقيبه|شنطه|شنط|حقايب)/, sub: 'ساعات وإكسسوارات' },
        { re: /(سماعه|سماعات|الكترون|موبايل|شاحن|هاتف)/, cat: 'إلكترونيات' }
      ];
      const GEN = [{ re: /(نسائي|نسوي|بنات|حريمي|ستاتي|للمره|لزوجتي|لامي|لاختي|لبنتي)/, cat: 'نسائي' },
                   { re: /(رجالي|شباب|رجال|للرجل|لزوجي|لابي|لاخي)/, cat: 'رجالي' },
                   { re: /(اطفال|ولاد|طفل|صغير|صغيره|للاولاد)/, cat: 'أطفال' }];
      const MEM_KEY = 'bushra_ai_mem_v1';
      const mem = () => { try { return JSON.parse(sessionStorage.getItem(MEM_KEY) || '{}'); } catch (e) { return {}; } };
      const setMem = (m) => { try { sessionStorage.setItem(MEM_KEY, JSON.stringify(m)); } catch (e) {} };

      function parseBudgetUsd(qn) {
        const rate = Number(state.exchangeRate || 150);
        let m = qn.match(/(\d+(?:\.\d+)?)\s*(مليون|الف|الاف|k)?\s*(دولار|\$|usd|ليره|ل\.س|سوري|ليرات)?/);
        // نبحث عن أول رقم مرتبط بكلمة ميزانية/بحدود/اقل/تحت/لحد أو عملة
        const re = /(?:ميزانيتي|ميزانيه|بحدود|حوالي|تحت|اقل من|لحد|حد|بس|معي|عندي)?\s*(\d+(?:\.\d+)?)\s*(مليون|الف|الاف|k)?\s*(دولار|\$|usd|ليره|ل\.س|سوري|ليرات)?/g;
        let best = null, x;
        while ((x = re.exec(qn))) {
          const hasCtx = /(ميزانيتي|ميزانيه|بحدود|حوالي|تحت|اقل من|لحد|حد|معي|عندي)/.test(x[0]);
          if (x[3] || x[2] || hasCtx) { best = x; break; }
        }
        if (!best) return null;
        let v = Number(best[1]);
        if (/مليون/.test(best[2] || '')) v *= 1e6; else if (/(الف|الاف|k)/.test(best[2] || '')) v *= 1e3;
        const isUsd = /(دولار|\$|usd)/.test(best[3] || '') || (!best[3] && v < 2000);
        return isUsd ? v : v / rate;
      }


        // === V12: UNIFIED STORE CONFIG & GENIUS AI ENGINE ===
        const StoreConfig = {
          storeName: (state.storeConfig && state.storeConfig.brandName) || 'TrendAB',
          paymentMethod: 'الدفع آمن ومرن، وتفاصيل الدفع تؤكَّد مع الإدارة.',
          shippingSummary: 'التوصيل متوفر لجميع المحافظات السورية (دمشق، ريف دمشق، حلب، حمص، حماة، اللاذقية، طرطوس، إدلب، درعا، السويداء) خلال 3 إلى 4 أيام حسب المحافظة وشركة الشحن.',
          sizeChartAdults: [
            { size: 'S', minScore: 0, maxScore: 71.9, note: 'مناسب للأجسام النحيفة والمتوسطة' },
            { size: 'M', minScore: 72, maxScore: 91.9, note: 'قصة قياسية مريحة' },
            { size: 'L', minScore: 92, maxScore: 103.9, note: 'مناسب للقصة المريحة والأكتاف الأعرض' },
            { size: 'XL', minScore: 104, maxScore: 115.9, note: 'قصة واسعة ومريحة' },
            { size: 'XXL', minScore: 116, maxScore: 999, note: 'مقاس كبير مريح' }
          ],
          sizeChartKids: [
            { size: '2Y', maxAge: 2, maxHeight: 92, maxWeight: 13, note: 'مناسب للأطفال بعمر سنتين تقريباً' },
            { size: '4Y', maxAge: 4, maxHeight: 104, maxWeight: 18, note: 'قصة مريحة لعمر 3-4 سنوات' },
            { size: '6Y', maxAge: 6, maxHeight: 116, maxWeight: 22, note: 'مناسب لعمر 5-6 سنوات' },
            { size: '8Y', maxAge: 8, maxHeight: 128, maxWeight: 27, note: 'مناسب لعمر 7-8 سنوات' },
            { size: '10Y', maxAge: 10, maxHeight: 140, maxWeight: 34, note: 'مناسب لعمر 9-10 سنوات' },
            { size: '12Y', maxAge: 12, maxHeight: 152, maxWeight: 42, note: 'مناسب لعمر 11-12 سنوات' },
            { size: '14Y', maxAge: 14, maxHeight: 164, maxWeight: 51, note: 'مناسب لعمر 13-14 سنة' }
          ],
          synonyms: {
            'بنطلون': ['بنطال', 'سروال', 'جينز', 'بناطلين', 'بنطلونات'],
            'قميص': ['قمسان', 'قمصان', 'شيرت', 'توب'],
            'تيشيرت': ['تيشرت', 'كنزة', 'كنزه', 'بلوزة', 'بلوزه', 'نص كم'],
            'جاكيت': ['جاكيتات', 'معطف', 'بليزر', 'طقم رسمي', 'بدلة', 'بدله', 'هودي'],
            'فستان': ['فساتين', 'عباية', 'عبايه', 'سهرة'],
            'حذاء': ['بوط', 'سبور', 'شوز', 'كندرة', 'احذية', 'صندل']
          },
          colorMatching: {
            'اسود': ['ابيض', 'رمادي', 'بيج', 'كحلي', 'زيتي', 'بترولي'],
            'ابيض': ['اسود', 'كحلي', 'بترولي', 'ازرق', 'بيج', 'رمادي'],
            'كحلي': ['ابيض', 'بيج', 'رمادي', 'سماوي'],
            'بيج': ['اسود', 'بني', 'ابيض', 'كحلي', 'زيتي'],
            'رمادي': ['اسود', 'ابيض', 'كحلي', 'بترولي'],
            'زيتي': ['اسود', 'بيج', 'ابيض'],
            'زمردي': ['اسود', 'بيج', 'ذهبي', 'ابيض']
          }
        };

        function calcAdultSize(height, weight, fit) {
          if (!height && !weight) return null;
          const h = Number(height) || 165;
          const w = Number(weight) || 60;
          const score = w * 0.78 + (h - 100) * 0.42;
          let found = StoreConfig.sizeChartAdults.find(s => score >= s.minScore && score <= s.maxScore) || StoreConfig.sizeChartAdults[1];
          const order = ['S', 'M', 'L', 'XL', 'XXL'];
          let sz = found.size;
          if (fit === 'oversize') {
            const idx = order.indexOf(sz);
            if (idx >= 0 && idx < order.length - 1) sz = order[idx + 1];
          }
          return { size: sz, note: found.note };
        }

        function calcKidSize({ age = null, height = null, weight = null }) {
          if (age !== null && age !== undefined) {
            const byA = StoreConfig.sizeChartKids.find(s => Number(age) <= s.maxAge);
            if (byA) return byA;
          }
          if (height !== null && height !== undefined) {
            const byH = StoreConfig.sizeChartKids.find(s => Number(height) <= s.maxHeight);
            if (byH) return byH;
          }
          if (weight !== null && weight !== undefined) {
            const byW = StoreConfig.sizeChartKids.find(s => Number(weight) <= s.maxWeight);
            if (byW) return byW;
          }
          return StoreConfig.sizeChartKids[2]; // 6Y
        }

        function _lev(a, b) {
          const m = a.length, n = b.length;
          if (!m) return n; if (!n) return m;
          const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
          for (let i = 0; i <= m; i++) dp[i][0] = i;
          for (let j = 0; j <= n; j++) dp[0][j] = j;
          for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) dp[i][j] = Math.min(dp[i-1][j]+1, dp[i][j-1]+1, dp[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
          return dp[m][n];
        }
        function _fuzzyHas(hay, w) {
          if (!w || w.length < 2) return false;
          if (hay.includes(w)) return true;
          return w.length >= 4 && hay.split(' ').some(t => t.length >= 3 && _lev(t, w) <= 1);
        }
        function aiSynNorm(text) {
          let c = normAr(text);
          for (const [k, vars] of Object.entries(StoreConfig.synonyms)) {
            const nk = normAr(k);
            vars.forEach(v => { c = c.replace(new RegExp(`(^|\\s)${normAr(v)}(\\s|$)`, 'g'), `$1${nk}$2`); });
          }
          return c.trim();
        }
        window._aiUserMem = window._aiUserMem || { height: null, weight: null, size: null, lastProduct: null, waitingForMetrics: false };

        function runUnifiedGeniusAI(q) {
          const clean = aiSynNorm(q);
          const uMem = window._aiUserMem;
          const supportActs = (withAll = false) => {
            const arr = [
              { label: '💬 الدردشة المباشرة', fn: "window.closeAiAssistModal(); switchTab('messages');" },
              { label: '🟢 واتساب المتجر', fn: "window.open('https://wa.me/' + normalizeWhatsapp(state.whatsappNumber), '_blank', 'noopener,noreferrer');" }
            ];
            if (withAll) arr.push({ label: '🛍️ عرض كل المنتجات', fn: "window.closeAiAssistModal(); activeCategory='الكل'; activeSubCategory='الكل'; renderShop();" });
            return arr;
          };

          // 1. Greeting & Friendly Ack
          if (/^(مرحبا|اهلين|اهلا|سلام|السلام عليكم|هلا|كيفك|ما اخبارك|كيف حالك|شلونك|صباح الخير|مساء الخير|هاي)$/.test(clean)) {
            return { reply: `أهلاً بك في ${StoreConfig.storeName}! أنا بخير والحمد لله. أساعدك في ترشيح المنتجات، حساب مقاس الكبار والأطفال، التوصيل، وخيارات الدفع الآمنة والمرنة مع الإدارة. بماذا أخدمك؟`, matched: [], actions: supportActs(true) };
          }
          if (/^(بحبك|يسلمو|شكرا|يعطيك العافيه|ممتاز|حلو|تمام|ماشي)$/.test(clean)) {
            return { reply: 'تسلم يا ذوق! نحن بخدمتك بأي وقت. إذا أردت تنسيق طقم أو حساب مقاسك أخبرني.', matched: [], actions: supportActs(false) };
          }

          // 2. Exchange / Return -> direct Store Chat + WhatsApp
          if (/(تبديل|ترجيع|ارجاع|استرجاع|قياس غلط|ما عجبني|ضيق|كبير)/.test(clean)) {
            return { reply: 'للاستفسار عن سياسة الإرجاع أو التبديل، يرجى التواصل مباشرة مع إدارة المتجر عبر الدردشة أو الواتساب:', matched: [], actions: supportActs(false) };
          }

          // 3. Payment (Sham Cash) & How to Buy
          if (clean.includes('بدي اشتري') || clean.includes('كيف اطلب') || clean.includes('طريقه الطلب')) {
            const lp = uMem.lastProduct || (window._lastAiProducts && window._lastAiProducts[0]);
            return { reply: `${lp ? 'لإتمام طلب ' + lp.name : 'لإتمام طلبك من المتجر'}: اختر القطعة والمقاس وأضفها للسلة. ${StoreConfig.paymentMethod}`, matched: lp ? [lp] : [], actions: supportActs(false) };
          }
          if (/(دفع|شام كاش|تحويل|كاش|حساب)/.test(clean)) {
            return { reply: StoreConfig.paymentMethod, matched: [], actions: supportActs(false) };
          }

          // 4. Shipping (including ريف دمشق & السويداء)
          if (/(توصيل|شحن|مده|يوصل|محافظ|دمشق|ريف دمشق|حلب|حمص|حماه|لاذقيه|طرطوس|ادلب|درعا|سويداء)/.test(clean)) {
            return { reply: StoreConfig.shippingSummary + ' وللتفاصيل الدقيقة تواصل معنا مباشرة:', matched: [], actions: supportActs(false) };
          }

          // 5. Kids Sizes
          if (/(طفل|اطفال|ولد|بنت|صغير|صغار|سنين|سنه|سنوات|عمره|عمرها|اشهر|شهر|بيبي)/.test(clean)) {
            let age = null, kh = null, kw = null;
            const yM = clean.match(/(?:عمر|عمره|عمرها|سنه|سنين|سنوات)?\s*(\d{1,2}(?:\.\d)?)\s*(?:سنين|سنه|سنوات|عام)/);
            if (yM) { const v = Number(yM[1]); if (v >= 1 && v <= 15) age = v; }
            const mM = clean.match(/(\d{1,2})\s*(?:شهر|اشهر)/);
            if (!age && mM) { const m = Number(mM[1]); if (m >= 12 && m <= 36) age = Number((m / 12).toFixed(1)); }
            const hM = clean.match(/(?:طول|طوله|طولها)?\s*(8\d|9\d|1[0-6]\d)\s*(?:سم|سنتي)?/);
            if (hM) kh = Number(hM[1]);
            const wM = clean.match(/(?:وزن|وزنه|وزنها)?\s*([1-5]\d)\s*(?:كيلو|كغ|kg)?/);
            if (wM && Number(wM[1]) !== kh) kw = Number(wM[1]);
            if (age === null && !kh && !kw) {
              const loose = clean.match(/\b([2-9]|1[0-4])\b/);
              if (loose) age = Number(loose[1]);
            }
            if (age === null && !kh && !kw) {
              return { reply: 'لأحسب مقاس الطفل بدقة، اكتب عمره بالسنوات (مثلاً: طفل عمره 6 سنين) أو طوله ووزنه (مثلاً: طوله 115 ووزنه 20).', matched: [], actions: supportActs(false) };
            }
            const kCalc = calcKidSize({ age, height: kh, weight: kw });
            const kProds = (state.products || []).filter(p => p && p.inStock !== false && Array.isArray(p.sizes) && p.sizes.includes(kCalc.size)).slice(0, 4);
            return { reply: `المقاس الأنسب للطفل هو ${kCalc.size} (${kCalc.note}).\n${kProds.length ? 'هذه القطع المتوفرة بمقاسه:' : 'تواصل مع البائع للتأكد من توفر هذا المقاس في قسم الأطفال.'}`, matched: kProds, actions: supportActs(false) };
          }

          // 6. Adult Size Calculation (handles bare numbers like "164 60" -> M)
          let hM = clean.match(/(?:طول|طولي|الطول)\s*(?:هو|يساوي)?\s*(\d{2,3})\s*(?:سم|سنتي)?/);
          let wM = clean.match(/(?:وزن|وزني|الوزن)\s*(?:هو|يساوي)?\s*(\d{2,3})\s*(?:كيلو|كغ|kg)?/);
          if (!hM || !wM) {
            (clean.match(/\b\d{2,3}\b/g) || []).map(Number).forEach(num => {
              if (!hM && num >= 140 && num <= 210) hM = [null, String(num)];
              else if (!wM && num >= 40 && num <= 145 && (!hM || num !== Number(hM[1]))) wM = [null, String(num)];
            });
          }
          if (hM) uMem.height = Number(hM[1]);
          if (wM) uMem.weight = Number(wM[1]);

          if (hM || wM || clean.includes('يناسب مقاسي') || clean.includes('احسبلي مقاسي') || uMem.waitingForMetrics || /(مقاس|قياس)/.test(clean)) {
            if (uMem.height || uMem.weight) {
              uMem.waitingForMetrics = false;
              const fit = /(اوفر|عريض|واسع)/.test(clean) ? 'oversize' : 'regular';
              const calc = calcAdultSize(uMem.height, uMem.weight, fit);
              uMem.size = calc.size;
              const fitted = (state.products || []).filter(p => p && p.inStock !== false && (!Array.isArray(p.sizes) || p.sizes.includes(calc.size))).slice(0, 4);
              if (fitted.length) uMem.lastProduct = fitted[0];
              return { reply: `حسب طولك (${uMem.height || 'غير محدد'} سم) ووزنك (${uMem.weight || 'غير محدد'} كغ)، مقاسك الأنسب هو ${calc.size} (${calc.note}).\n${fitted.length ? 'إليك قطعاً متوفرة بهذا المقاس:' : ''}`, matched: fitted, actions: supportActs(false) };
            }
            uMem.waitingForMetrics = true;
            return { reply: 'لأحسب لك مقاسك بدقة، اكتب طولك ووزنك (مثال: طولي 164 ووزني 60) أو اكتب مقاسك مباشرة (S / M / L / XL).', matched: [], actions: supportActs(false) };
          }

          // 7. Why did you recommend this?
          if (/(لماذا|ليش|سبب)/.test(clean) && uMem.lastProduct) {
            const lp = uMem.lastProduct;
            const fUsd = getDiscountedUsd(lp);
            return { reply: `رشّحت لك "${lp.name}" لأنه متوفر حالياً بسعر ${formatSyp(fUsd)} (${formatUsd(fUsd)})، ${lp.desc ? 'خامته/وصفه: ' + lp.desc : 'ويتوافق مع طلبك'}.`, matched: [lp], actions: supportActs(false) };
          }

          // 8. Outfit matching
          if ((clean.includes('نسق') || clean.includes('لبق') || clean.includes('طقم')) && uMem.lastProduct) {
            const lp = uMem.lastProduct;
            const mc = StoreConfig.colorMatching[normAr((lp.colors && lp.colors[0]) || '')] || ['ابيض', 'اسود', 'بيج'];
            const out = (state.products || []).filter(p => p && p.id !== lp.id && p.inStock !== false && (p.colors || []).some(c => mc.includes(normAr(c)))).slice(0, 3);
            if (out.length) return { reply: `مع "${lp.name}"، هذه القطع تتناسق معه من المخزون الحالي:`, matched: out, actions: supportActs(false) };
          }

          // 9. Smart suggestions & Fuzzy Search / Comparison
          if (clean.includes('اقترح') || clean.includes('تنصح') || clean.includes('شو اشتري')) {
            const avail = (state.products || []).filter(p => p && p.inStock !== false).slice(0, 4);
            if (avail.length) {
              uMem.lastProduct = avail[0];
              return { reply: 'بناءً على المتوفر حالياً في المتجر، هذه أفضل الخيارات المقترحة لك:', matched: avail, actions: supportActs(true) };
            }
          }

          return null;
        }

      function smartLocal(q) {
        const _uRes = runUnifiedGeniusAI(q);
        if (_uRes) return _uRes;
        const qn = NORM(aiSynNorm(q));
        const m = mem();
        const stock = (state.products || []).filter(p => p && p.inStock !== false);
        if (!stock.length) return null;
        let budget = parseBudgetUsd(qn);
        let cat = null, sub = null;
        CATS.forEach(c => { if (!sub && !cat && c.re.test(qn)) { sub = c.sub || null; cat = c.cat || null; } });
        let gender = null; GEN.forEach(g => { if (!gender && g.re.test(qn)) gender = g.cat; });
        const followUp = /(ارخص|اقل|اغلى|اغلي|غيره|غير هيك|بدائل|كمان|زياده)/.test(qn);
        const hasNew = budget || cat || sub || gender;
        if (!hasNew && !followUp) return null;
        if (!hasNew && followUp && !m.last) return null;
        const ctx = hasNew ? { budget: budget ?? m.budget, cat: cat || m.cat, sub: sub || m.sub, gender: gender || m.gender } : Object.assign({}, m.last);
        if (followUp && /(ارخص|اقل)/.test(qn)) ctx.cheaper = true;
        if (followUp && /(اغلى|اغلي|زياده)/.test(qn)) ctx.pricier = true;
        let pool = stock.filter(p => {
          if (ctx.sub && (p.subCategory || '') !== ctx.sub) return false;
          if (ctx.cat && (p.category || '') !== ctx.cat && !(p.category || '').includes(ctx.cat)) return false;
          if (ctx.gender && (p.category || '') !== ctx.gender) return false;
          return true;
        });
        const price = (p) => getDiscountedUsd(p);
        const rate = Number(state.exchangeRate || 150);
        let note = '';
        if (ctx.budget) {
          const within = pool.filter(p => price(p) <= ctx.budget);
          if (within.length) pool = within;
          else if (pool.length) { note = `ما لقيت قطعة ضمن ${formatUsd(ctx.budget)} بهالفئة، هي أقرب الخيارات لميزانيتك:`; pool = [...pool].sort((a, b) => price(a) - price(b)); }
        }
        if (!pool.length) {
          setMem({ last: ctx, budget: ctx.budget, cat: ctx.cat, sub: ctx.sub, gender: ctx.gender });
          return { reply: 'ما لقيت قطعة بهالمواصفات حالياً. جرّب تغيّر الميزانية أو القسم، أو احكي مع الإدارة وبنساعدك.', matched: [],
                   actions: [{ label: 'دردشة المتجر', fn: "window.closeAiAssistModal(); switchTab('messages');" }] };
        }
        if (ctx.cheaper) pool.sort((a, b) => price(a) - price(b));
        else if (ctx.pricier) pool.sort((a, b) => price(b) - price(a));
        else if (ctx.budget) pool.sort((a, b) => price(b) - price(a));   // الأقرب للميزانية من تحت أولاً
        else pool.sort((a, b) => Number(b.discount || 0) - Number(a.discount || 0));
        const top = pool.slice(0, 4);
        setMem({ last: ctx, budget: ctx.budget, cat: ctx.cat, sub: ctx.sub, gender: ctx.gender });
        const line = (p) => `• ${p.name}: ${state.currency === 'USD' ? formatUsd(price(p)) : formatSyp(price(p))}${Number(p.discount || 0) > 0 ? ` (خصم ${p.discount}%)` : ''}`;
        const head = note || (ctx.budget ? `تمام، هي أفضل الخيارات المتوفرة ضمن ميزانيتك (${formatUsd(ctx.budget)} ≈ ${formatSyp(ctx.budget)}):` : 'هي الخيارات المتوفرة لطلبك:');
        return { reply: head + '\n' + top.map(line).join('\n') + '\nإذا بدك أرخص أو أغلى احكيلي، وبقدر ساعدك بالمقاس والتوصيل كمان.', matched: top, actions: [] };
      }


      // ---- محرك محلي موسّع: عروض، جديد، لون، مقاس، بحث بالاسم، سلة، تحية ----
      const STOP = new Set('بدي بديي شو هل في فيه عندكم عندك ممكن لو سمحت يا اخي كتير شي هاد هاي هيك عن على من الى الي يلي مع بس كمان لحالي وين كيف ليش'.split(' '));
      const COLORS = { 'اسود': ['اسود', 'أسود', 'سود'], 'ابيض': ['ابيض', 'أبيض'], 'احمر': ['احمر', 'أحمر'], 'ازرق': ['ازرق', 'أزرق', 'كحلي'], 'اخضر': ['اخضر', 'أخضر', 'زمردي'], 'بيج': ['بيج', 'كاكي', 'رملي'], 'رمادي': ['رمادي'], 'وردي': ['وردي', 'بينك'], 'بني': ['بني', 'جملي'] };
      function names(p) { return NORM([p.name, p.brand, p.category, p.subCategory, (p.colors || []).join(' '), p.desc].join(' ')); }
      function smart2(q) {
        const qn = NORM(q), stock = (state.products || []).filter(p => p && p.inStock !== false);
        const fmt = (p) => state.currency === 'USD' ? formatUsd(getDiscountedUsd(p)) : formatSyp(getDiscountedUsd(p));
        const lines = (arr) => arr.map(p => `• ${p.name}: ${fmt(p)}${Number(p.discount || 0) > 0 ? ` (خصم ${p.discount}%)` : ''}`).join('\n');
        const out = (reply, matched, actions) => { if (Array.isArray(matched) && matched.length) window._lastAiProds = matched; return { reply, matched: matched || [], actions: actions || [] }; };
        if (/^(مرحبا|اهلا|هلا|هاي|السلام|صباح|مساء|هلو)/.test(qn) && qn.split(' ').length <= 4)
          return out('أهلاً وسهلاً فيك! أنا تريند، مساعدك الذكي في متجر TrendAB 🛍️ فيني أساعدك تلاقي أي قطعة حسب ميزانيتك أو اللون أو المقاس، أو أجاوبك على أي استفسار. شو بدك اليوم؟');
        if (/(شكرا|يسلمو|تسلم|مشكور)/.test(qn)) return out('العفو، بخدمتك دايماً. إذا بدك شي تاني أنا هون.');
        if (/(عرض|عروض|تخفيض|تنزيل|خصم|خصوم|حسم|حسوم|اوفر|توفير|اوكازيون|سيل|sale|offer|discount)/.test(qn)) {
          const d = stock.filter(p => Number(p.discount || 0) > 0).sort((a, b) => b.discount - a.discount).slice(0, 4);
          return d.length ? out('هي أقوى التخفيضات والعروض الحالية:\n' + lines(d), d) : out('ما في تخفيضات مفعّلة هالوقت، بس تابعنا لأن العروض بتنزل باستمرار.');
        }
        if (/(ارخص|اوفر|اقتصادي|سعر قليل|اقل سعر)/.test(qn) && !/\d/.test(qn)) {
          const ch = [...stock].sort((a, b) => getDiscountedUsd(a) - getDiscountedUsd(b)).slice(0, 4);
          return ch.length ? out('هدول أرخص القطع المتوفرة حالياً:\n' + lines(ch), ch) : null;
        }
        if (/(اغلى|افخم|فخم|راقي|سهره|مناسب|عرس|حفل)/.test(qn)) {
          const pr = [...stock].sort((a, b) => getDiscountedUsd(b) - getDiscountedUsd(a)).slice(0, 4);
          return pr.length ? out('إليك أفخم القطع المميزة لدينا:\n' + lines(pr), pr) : null;
        }
        if (/(هدي|هدايا|تقديم)/.test(qn)) {
          const gf = stock.slice(0, 4);
          return gf.length ? out('خيارات أنيقة ومناسبة جداً للهدايا:\n' + lines(gf), gf) : null;
        }
        if (/(عالمي|مستورد|اوروب|تركي)/.test(qn)) {
          const gl = stock.filter(p => p.origin === 'global').slice(0, 4);
          return gl.length ? out('هي القطع العالمية المستوردة المتوفرة:\n' + lines(gl), gl) : out('جميع القطع المتوفرة حالياً محلية سريعة التوصيل.');
        }
        if (/(محلي|سريع|داخل سوريا)/.test(qn) && !/(توصيل|شحن|كم يوم)/.test(qn)) {
          const lc = stock.filter(p => (p.origin || 'local') !== 'global').slice(0, 4);
          return lc.length ? out('هي القطع المحلية الجاهزة للشحن السريع (3–4 أيام):\n' + lines(lc), lc) : null;
        }
        if (/(تقترح|اقتراح|ترشح|انصح|محتار|افضل شي)/.test(qn)) {
          const picks = [...stock].sort((a, b) => Number(b.discount || 0) - Number(a.discount || 0)).slice(0, 4);
          return picks.length ? out('إليك أبرز ترشيحاتي لك من تشكيلة المتجر:\n' + lines(picks), picks) : null;
        }
        if (window._lastAiProds && window._lastAiProds.length && !/(يناسب|احسب|طول|وزن|عمر|مقاسي)/.test(qn) && /(منو|منها|مقاس|الوان|لون|باللير|كم سعرو|سعره|تفاصيل|غيرو|بديل)/.test(qn)) {
          const ref = window._lastAiProds[0];
          if (/(مقاس)/.test(qn)) return out(`مقاسات "${ref.name}" المتوفرة: ${(ref.sizes || ['M','L']).join('، ')}`, [ref]);
          if (/(الوان|لون)/.test(qn)) return out(ref.colors && ref.colors.length ? `ألوان "${ref.name}": ${ref.colors.join('، ')}` : `"${ref.name}" متوفر باللون المعروض في الصورة.`, [ref]);
          if (/(باللير|سعر)/.test(qn)) { const fu = getDiscountedUsd(ref); return out(`سعر "${ref.name}": ${formatSyp(fu)} (${formatUsd(fu)})`, [ref]); }
          if (/(غيرو|بديل)/.test(qn)) { const alt = stock.filter(x => x.id !== ref.id).slice(0, 3); if (alt.length) return out('إليك خيارات بديلة قريبة:\n' + lines(alt), alt); }
        }
        if (/(جديد|احدث|وصل حديثا|اخر|وصلت)/.test(qn) && !/(جديده)/.test(qn)) {
          const n = stock.slice(0, 4); return n.length ? out('هدول أحدث القطع عنا:\n' + lines(n), n) : null;
        }
        if (/(سلتي|سله|مشترياتي|شو اخدت|مجموع)/.test(qn)) {
          const c = state.cart || [];
          if (!c.length) return out('سلتك فاضية حالياً. بدك رشّح لك شي؟');
          const tot = c.reduce((a, i) => a + Number(i.priceUsd || 0) * Number(i.qty || 1), 0);
          return out(`بسلتك ${c.length} قطعة، المجموع التقريبي ${formatUsd(tot)} (≈ ${formatSyp(tot)}) قبل الخصومات والتوصيل.`, [], [{ label: 'افتح السلة', fn: "window.closeAiAssistModal(); switchTab('cart');" }]);
        }
        let col = null; Object.entries(COLORS).forEach(([k, v]) => { if (!col && v.some(w => qn.includes(NORM(w)))) col = k; });
        const sz = /(?:مقاس|size|سايز)\s*(xxl|xl|l|m|s|\d{2})/i.exec(q) || /\b(xxl|xl|xs)\b/i.exec(q);
        if (col || sz) {
          let pool = stock;
          if (col) pool = pool.filter(p => COLORS[col].some(w => names(p).includes(NORM(w))));
          if (sz) pool = pool.filter(p => (p.sizes || []).some(x => String(x).toLowerCase() === sz[1].toLowerCase()));
          const top = pool.slice(0, 4);
          const what = [col ? 'باللون ' + col : '', sz ? 'بمقاس ' + sz[1].toUpperCase() : ''].filter(Boolean).join(' و');
          if (!top.length && !sz) return null;
          return top.length ? out(`لقيتلك هالخيارات ${what}:\n` + lines(top), top) : out(`ما لقيت قطع متوفرة ${what} حالياً. جرّب لون أو مقاس تاني، أو احكي مع الإدارة بالدردشة.`);
        }
        // بحث ضمني بالاسم/الماركة
        const toks = qn.split(/\s+/).filter(t => t.length >= 3 && !STOP.has(t));
        if (toks.length) {
          const scored = stock.map(p => { const nm = names(p); return { p, sc: toks.reduce((a, t) => a + (nm.includes(t) ? 1 : 0), 0) }; }).filter(x => x.sc > 0).sort((a, b) => b.sc - a.sc);
          if (scored.length && scored[0].sc >= Math.max(1, Math.ceil(toks.length / 2)) && !/(توصيل|دفع|استرجاع|ارجاع|شحن|اتصال|رقم)/.test(qn)) {
            const top = scored.slice(0, 4).map(x => x.p);
            return out('هي يلي لقيته بناءً على طلبك:\n' + lines(top), top);
          }
        }
        return null;
      }

      // تسريع الرد المحلي (كان 1.7–2.4 ثانية تأخير مصطنع)
      const _local = window.askAiAssistant;
      window.askAiAssistant = async function (queryText) {
        const q = String(queryText || '').trim();
        if (!q) return;
        const cfg = state.storeConfig || {};
        const proxy = (cfg.aiProxyUrl || 'https://trendab-ai.trendab-store.workers.dev').trim();
        const pubKey = (cfg.aiPublicKey || '').trim();

        if (!proxy && !pubKey) {
          const normV53 = (t) => String(t || '').toLowerCase().replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
          const qnV53 = normV53(q);
          const stockV53 = (state.products || []).filter(p => p && p.inStock !== false);
          const numsV53 = [...q.matchAll(/(\d+(?:\.\d+)?)/g)].map(m => Number(m[1]));
          const pushLex = (reply, matched) => {
            aiHistory = aiHistory.filter(x => !x.isThinking);
            aiHistory.push({ role: 'user', text: q });
            aiHistory.push({ role: 'bot', text: reply, matched: (matched || []).slice(0, 4), actions: [
              { label: '💬 اسأل الإدارة مباشرة', fn: "window.closeAiAssistModal(); switchTab('chat');" },
              { label: '🟢 واتساب المتجر', fn: "window.open('https://wa.me/' + normalizeWhatsapp(state.whatsappNumber), '_blank', 'noopener');" }
            ] });
            renderAiChat();
          };
          const isSizeCtx = /(طول|وزن|مقاس|قياس|سم|كغ|كيلو|عمر|سنه|سنين)/.test(qnV53) || window._waitingSizeV53;
          if (isSizeCtx && numsV53.length >= 2) {
            window._waitingSizeV53 = false;
            let h = numsV53.find(n => n >= 115 && n <= 225);
            let w = numsV53.find(n => n !== h && n >= 20 && n <= 180);
            if (!h && !w) { h = Math.max(numsV53[0], numsV53[1]); w = Math.min(numsV53[0], numsV53[1]); }
            if (h && w) {
              const sc = Number(w) + (Number(h) > 178 ? 6 : (Number(h) < 158 ? -4 : 0));
              const sz = sc < 56 ? 'S' : (sc < 68 ? 'M' : (sc < 80 ? 'L' : (sc < 94 ? 'XL' : 'XXL')));
              const matched = stockV53.filter(p => (p.sizes || []).some(s => String(s).toUpperCase() === sz)).slice(0, 4);
              const fmt = (p) => `• ${p.name}: ${formatSyp(getDiscountedUsd(p))}`;
              pushLex(`📏 بناءً على طولك (${h} سم) ووزنك (${w} كغ)، المقاس الأنسب لك هو: ${sz}\n` + (matched.length ? 'قطع متوفرة بمقاس ' + sz + ':\n' + matched.map(fmt).join('\n') : ''), matched);
              return;
            }
          }
          if (/(عمر|طفل|بنت|ولد|سنين|سنه)/.test(qnV53) && numsV53.length === 1 && numsV53[0] >= 1 && numsV53[0] <= 15) {
            window._waitingSizeV53 = false;
            const a = numsV53[0];
            const ksz = a <= 2 ? '2Y' : (a <= 4 ? '4Y' : (a <= 6 ? '6Y' : (a <= 8 ? '8Y' : (a <= 10 ? '10Y' : (a <= 12 ? '12Y' : '14Y')))));
            const matched = stockV53.filter(p => (p.sizes || []).some(s => String(s).toUpperCase() === ksz) || (p.category || '').includes('أطفال')).slice(0, 4);
            pushLex(`📏 لعمر ${a} سنوات، المقاس الأنسب للأطفال هو: ${ksz}`, matched);
            return;
          }
          if (/(يناسب مقاس|احسبلي مقاس|احسب مقاس|شو مقاسي|مقاسي المناسب)/.test(qnV53) && numsV53.length === 0) {
            window._waitingSizeV53 = true;
            pushLex('أكيد! اكتب لي طولك (سم) ووزنك (كغ) — مثال: طولي 164 ووزني 60 — وبحسب لك المقاس الأنسب فوراً، أو اكتب عمر الطفل (2 إلى 14 سنة) 📏', []);
            return;
          }
          const fmtP = (p) => `• ${p.name}: ${formatSyp(getDiscountedUsd(p))} (${formatUsd(getDiscountedUsd(p))})${Number(p.discount || 0) > 0 ? ' — خصم ' + p.discount + '%' : ''}`;
          const prodHay = (p) => normV53([p.name, p.category, p.subCategory, p.desc, p.brand, (p.colors || []).join(' '), p.specs].join(' '));

          if (/(تقترح|اقتراح|ترشح|انصح|محتار|افضل شي)/.test(qnV53)) {
            window._waitingSizeV53 = false;
            const picks = [...stockV53].sort((a, b) => Number(b.discount || 0) - Number(a.discount || 0)).slice(0, 4);
            if (picks.length) {
              pushLex('أكيد! هي أبرز ترشيحاتي لك من تشكيلة المتجر الحالية:\n' + picks.map(fmtP).join('\n') + '\n\nبتحب نرشّح لك شي نسائي ولا رجالي، أو ضمن ميزانية معينة؟', picks);
              return;
            }
          }

          // Broad "منتج / منتجات / شو عندكم / بضاعة"
          if (/^(منتج|منتجات|بضاع|اغراض|كلشي|كل شي)$/.test(qnV53) || /(شو عندك|شو بتبيع|عرض المنتجات|كل المنتجات|شو في بالمتجر)/.test(qnV53)) {
            const cats = [...new Set(stockV53.map(p => p.category).filter(Boolean))].join('، ');
            const top = stockV53.slice(0, 4);
            pushLex(`عنا حالياً ${stockV53.length} منتجات متوفرة (${cats || 'أزياء ومنوعات'}). هي أبرزها:\n` + top.map(fmtP).join('\n') + '\n\nقلي شو نوع القطعة أو الميزانية اللي ببالك وبساعدك فوراً!', top);
            return;
          }

          // Clothing / Fashion umbrella ("ملابس / أزياء / ثياب / لبس / نسائي / رجالي / أطفال")
          if (/(ملابس|ازياء|ثياب|تياب|لبس|نسائي|رجالي|اطفال|فستان|فساتين|بلوز|جاكيت|بنطلون|بناطيل|بيجاما|هودي|بليزر|طقم)/.test(qnV53)) {
            let pool = stockV53;
            let scopeTxt = 'الملابس والأزياء';
            if (/(نسائي|بنات|فستان|فساتين)/.test(qnV53)) {
              pool = stockV53.filter(p => /نسائي|فستان/.test(prodHay(p)));
              scopeTxt = 'الأزياء النسائية';
            } else if (/(رجالي|شباب|بليزر)/.test(qnV53)) {
              pool = stockV53.filter(p => /رجالي|بليزر|هودي/.test(prodHay(p)));
              scopeTxt = 'الأزياء الرجالية';
            } else if (/(اطفال|طفل|اولاد)/.test(qnV53)) {
              pool = stockV53.filter(p => /اطفال/.test(prodHay(p)));
              scopeTxt = 'ملابس الأطفال';
            } else {
              pool = stockV53.filter(p => /(نسائي|رجالي|اطفال|بلوز|فستان|جاكيت|بنطلون|بيجاما|هودي|بليزر|ملابس)/.test(prodHay(p)));
            }
            if (pool.length) {
              const show = pool.slice(0, 4);
              pushLex(`أهلاً بك! هي أجمل قطع ${scopeTxt} المتوفرة حالياً:\n` + show.map(fmtP).join('\n') + '\n\nبدك مقاس معين أو سعر محدد، ولا تحب تشوف خيارات تانية؟', show);
            } else {
              const alt = stockV53.slice(0, 3);
              pushLex(`حالياً ما في قطع مضافة بقسم ${scopeTxt} تحديداً، بس هي أقرب الخيارات المتوفرة عنا هلق:\n` + alt.map(fmtP).join('\n') + '\n\nفيك كمان تتواصل مع الإدارة مباشرة للطلبات الخاصة!', alt);
            }
            return;
          }

          // Watches / Electronics / Bags / Shoes / Beauty / Home categories
          const catMap = [
            { re: /(ساع|الكترون|سماع|موبايل|جوال|شاحن)/, label: 'الساعات والإلكترونيات', kws: ['ساع', 'الكترون', 'سماع', 'موبايل', 'شاحن'] },
            { re: /(حقيب|شنط|احذي|حذاء|سنيكرز|بوط|شوز)/, label: 'الأحذية والحقائب', kws: ['حقيب', 'شنط', 'حذاء', 'احذي', 'سنيكرز'] },
            { re: /(عطر|عطور|تجميل|مكياج|بشره|كريم)/, label: 'العطور والتجميل', kws: ['عطر', 'تجميل', 'مكياج', 'بشره'] },
            { re: /(منزل|مطبخ|ديكور|بيت)/, label: 'المنزل والمطبخ', kws: ['منزل', 'مطبخ', 'ديكور'] }
          ];
          for (const cm of catMap) {
            if (cm.re.test(qnV53)) {
              const found = stockV53.filter(p => cm.kws.some(k => prodHay(p).includes(k)));
              if (found.length) {
                const show = found.slice(0, 4);
                pushLex(`أكيد، هي القطع المتوفرة من قسم ${cm.label}:\n` + show.map(fmtP).join('\n') + '\n\nخبرني إذا بدك تفاصيل أكتر عن أي قطعة منها!', show);
              } else {
                const alt = stockV53.slice(0, 3);
                pushLex(`بصراحة، ما في منتجات مضافة حالياً بقسم ${cm.label}، لكن ممكن تتواصل مع الإدارة مباشرة لتأمين طلبك، أو تشوف أبرز المتوفر عنا هلق:\n` + alt.map(fmtP).join('\n'), alt);
              }
              return;
            }
          }

          // Payment fallback only when neither Worker proxy nor public key is configured
          if (!proxy && !pubKey && /(كيف الدفع|طرق الدفع|طريقة الدفع|شلون الدفع|اشلون الدفع|كيف ادفع|شلون ادفع|كيف اشتري|شلون اشتري|شام كاش|عند الاستلام|الدفع|دفع|الشراء|شراء)/.test(qnV53) && !/(سعر|بكم|قديش|توصيل|شحن)/.test(qnV53)) {
            aiHistory = aiHistory.filter(x => !x.isThinking);
            aiHistory.push({ role: 'user', text: q });
            aiHistory.push({
              role: 'bot',
              text: 'الدفع عنا آمن ومرن 👌 وتفاصيله بتتأكد مع الإدارة، تواصل معهم من هون.',
              matched: [],
              actions: [
                { label: '💬 دردشة المتجر', fn: "window.closeAiAssistModal(); switchTab('messages');" },
                { label: '🟢 واتساب المتجر', fn: "window.open('https://wa.me/' + normalizeWhatsapp(state.whatsappNumber), '_blank', 'noopener,noreferrer');" },
                { label: '🔵 صفحة فيسبوك', fn: "window.open(state.facebookUrl || 'https://facebook.com', '_blank', 'noopener,noreferrer');" }
              ]
            });
            renderAiChat();
            return;
          }

          // Return / Exchange / Warranty / Trust discussion
          if (/(استبدال|تبديل|ترجيع|ارجاع|كفال|ضمان|اصلي|جود)/.test(qnV53)) {
            pushLex('بكل سرور! خاماتنا منتقاة بعناية، وبخصوص الاستبدال أو التعديل أو أي استفسار خاص بطلبك، تواصل مباشرة مع الإدارة عبر الدردشة أو واتساب المتجر وبنرتبلك كل شي فوراً.', []);
            return;
          }
        }

        if (proxy || pubKey) {
          aiHistory = aiHistory.filter(x => !x.isThinking);
          aiHistory.push({ role: 'user', text: q });
          aiHistory.push({ role: 'bot', isThinking: true });
          renderAiChat();
          try {
            const stock = (state.products || []).filter(p => p && p.inStock !== false).slice(0, 80).map(p => ({
              id: p.id, name: p.name, category: p.category, sub: p.subCategory, priceUsd: Number(getDiscountedUsd(p).toFixed(2)),
              discount: p.discount || 0, sizes: p.sizes || [], colors: p.colors || [], origin: p.origin || 'local', brand: p.brand || '', desc: (p.desc || '').slice(0, 120)
            }));
            const hist = aiHistory.filter(x => !x.isThinking && x.text).slice(-9, -1).map(x => ({ role: x.role === 'user' ? 'user' : 'model', text: x.text }));
            const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 20000);
            let data = null;
            if (proxy) {
              try {
                const res = await fetch(proxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctrl.signal,
                  body: JSON.stringify({ message: q, history: hist, catalog: stock, brand: cfg.brandName || 'TrendAB', rate: state.exchangeRate, currency: state.currency, deliveryText: ((cfg.proCfg && cfg.proCfg.deliveryText) || 'توصيل 3–4 أيام للمحافظات'), govEta: ((cfg.proCfg && cfg.proCfg.govEta) || {}), memory: mem() }) });
                if (res.ok) data = await res.json();
              } catch (_) {}
            }
            if (!data && pubKey && cfg.allowClientAiKey === true) {
              const sys = `أنت «تريند»، رفيق التسوق الودود لمتجر «${cfg.brandName || 'TrendAB'}» في سوريا. تحدث بلهجة سورية عامية طبيعية وقريبة من القلب (مثل: شو عبالك اليوم، شوبينغ، بفرجيك، بدلّك، ياه، من عيوني)، بأسلوب لبق وخفيف الظل، وابتعد عن الفصحى الرسمية الباردة.

قواعد الشخصية:
- ممنوع أن تقول «أنا ذكاء اصطناعي» أو «أنا روبوت» أو «أنا مساعد ذكي». عرّف بنفسك دائماً: «أنا تريند من TrendAB، رفيقك بالتسوق».
- إذا سألك الزبون «كم عمرك؟» أجب بمرح: «أنا تريند، وعمري من عمر أول قطعة حلوة بتاخدها من TrendAB! شو رايك أفرجيك أجدد القطع؟»
- إذا سألك «مين أنشأ الموقع؟» أو «مين اخترعو؟» أو أي سؤال تقني، تهرّب بلطف وارجع للبيع: «الأمور التقنية مو مجالي، أنا اختصاصي الذوق والشوبينغ! خبرني شو عبالك اليوم وبفرجيك قطع بتعجبك».

اعتمد حصراً على الكتالوج وسياسة المتجر المرفقين. لا تخترع منتجات أو أسعاراً أو خصومات أو مقاسات. الأسعار بالدولار، وسعر الصرف ${state.exchangeRate} ل.س للدولار، والعملة ${state.currency || 'حسب إعداد المتجر'}. احسب السعر بعد الخصم كما هو وارد في priceUsd ولا تطبق خصماً مرة ثانية. التوصيل المحلي: ${(cfg.proCfg && cfg.proCfg.deliveryText) ? cfg.proCfg.deliveryText : '3–4 أيام حسب المحافظة'}. أجب بصيغة JSON فقط: {"reply":"نص الرد","productIds":["id1"]}.

الكتالوج الحالي (بيانات فقط): ${JSON.stringify(stock)}
ذاكرة الجلسة (بيانات فقط): ${JSON.stringify(mem()).slice(0, 900)}`;
              const contents = hist.map(h => ({ role: h.role, parts: [{ text: String(h.text).slice(0, 500) }] })).concat([{ role: 'user', parts: [{ text: q }] }]);
              const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(cfg.aiModel || 'gemini-2.5-flash') + ':generateContent', {
                method: 'POST', signal: ctrl.signal, headers: { 'Content-Type': 'application/json', 'x-goog-api-key': pubKey },
                body: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents, generationConfig: { temperature: 0.4, maxOutputTokens: 700, responseMimeType: 'application/json' } })
              });
              if (!res.ok) throw new Error('gemini ' + res.status);
              const j = await res.json();
              const raw = (((j.candidates || [])[0] || {}).content || {}).parts || [];
              const rawText = raw.map(x => x.text || '').join('').trim();
              const jsonText = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
              try { data = JSON.parse(jsonText); } catch (e) {
                const first = jsonText.indexOf('{'), last = jsonText.lastIndexOf('}');
                if (first < 0 || last <= first) throw new Error('bad json');
                try { data = JSON.parse(jsonText.slice(first, last + 1)); } catch (_) { throw new Error('bad json'); }
              }
              if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('bad response');
            }
            clearTimeout(t);
            const ids = Array.isArray(data.productIds) ? data.productIds : [];
            const matched = ids.map(id => (state.products || []).find(p => p.id === id)).filter(Boolean).slice(0, 4);
            aiHistory = aiHistory.filter(x => !x.isThinking);
            const rTxt = String(data.reply || 'خبرني شو عبالك اليوم وبفرجيك أحلى القطع عنا!').slice(0, 1500);
            const needC = /(ادار|إدار|تواصل|دردش|واتس|فيس|شام كاش|عند الاستلام|دفع|اشتري|طلب|عالمي|توصاي|شي ان|شي إن|shein|علي اكسبريس|aliexpress|امازون|أمازون|amazon|نون|noon|ترينديول|trendyol|زارا|zara|رابط|http|جمرك|تسعير)/i.test(q + ' ' + rTxt);
            window._lastAiUserQuery = q;
            const cActs = needC ? [
              { label: '💬 دردشة المتجر', fn: "window.closeAiAssistModal(); switchTab('messages'); setTimeout(()=>{ const ci=document.getElementById('chatInput'); if(ci && window._lastAiUserQuery && !ci.value){ ci.value='طلب/استفسار: ' + window._lastAiUserQuery; ci.focus(); } }, 180);" },
              { label: '🟢 واتساب المتجر', fn: "window.open('https://wa.me/' + normalizeWhatsapp(state.whatsappNumber) + (window._lastAiUserQuery ? ('?text=' + encodeURIComponent('مرحباً، بخصوص طلبي في TrendAB: ' + window._lastAiUserQuery)) : ''), '_blank', 'noopener,noreferrer');" },
              { label: '🔵 صفحة فيسبوك', fn: "window.open(state.facebookUrl || 'https://facebook.com', '_blank', 'noopener,noreferrer');" }
            ] : [];
            aiHistory.push({ role: 'bot', text: rTxt, products: matched, actions: cActs });
            if (matched.length) window._lastAiProducts = matched;
            renderAiChat();
            return;
          } catch (err) {
            window._lastAiDiag = (err && err.message ? err.message : String(err));
            aiHistory = aiHistory.filter(x => !x.isThinking);
            aiHistory.pop();   // نسحب رسالة الزبون لأن المساعد المحلي سيضيفها
          }
        }

        const r = smart2(q) || smartLocal(q);
        if (r) {
          aiHistory = aiHistory.filter(x => !x.isThinking);
          aiHistory.push({ role: 'user', text: q });
          if (r.matched.length) window._lastAiProducts = r.matched;
          const diag = '';
          window._lastAiDiag = '';
          aiHistory.push({ role: 'bot', text: r.reply + diag, products: r.matched, actions: r.actions });
          renderAiChat();
          return;
        }
        _local(q);
        if (window._lastAiDiag && aiHistory.length && aiHistory[aiHistory.length - 1].role === 'bot') {
          
          window._lastAiDiag = '';
          renderAiChat();
        }
      };


      // ---- 6) تثبيت كتطبيق (PWA): Service Worker على https فقط ----
      if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !PREVIEW && !window.TrendABAndroid) {
        window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js?v=234', { updateViaCache: 'none' }).catch(() => {}));
      }
      const st = document.createElement('style');
      st.textContent = `[data-preview] #floatingAiWrap, [data-preview] #openAiAssistBtn, [data-preview] .floating-wa-btn { position: fixed !important; bottom: 58px !important; left: 10px !important; z-index: 45; width: 46px; height: 46px; border-radius: 50%; background: linear-gradient(135deg,#25D366,#16a34a); color: #fff; display: inline-flex; align-items: center; justify-content: center; box-shadow: 0 6px 16px rgba(22,163,74,0.34); border: 2px solid rgba(255,255,255,0.88); transition: transform .2s ease; }`;
      document.head.appendChild(st);
    })();

  
    // === V41: STORE VISUAL REDESIGN (header, hero 16:7, product cards, filter bar, no emoji) ===
    (function () {
      'use strict';
      const $ = (id) => document.getElementById(id);
      const PREVIEW = /[?&]preview=1/.test(location.search);
      const EMO = /[\u{1F300}-\u{1FAFF}☀-➿⭐️]+\s*/gu;
      const clean = (t) => String(t == null ? '' : t).replace(EMO, '').trim();
      const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      const S = (d, w) => `<svg width="${w || 18}" height="${w || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
      const IC = {
        heart: '<path d="M19 14c1.5-1.5 3-3.200 3-5.500A5.500 5.500 0 0 0 16.500 3c-1.800 0-3 .5-4.500 2-1.500-1.500-2.700-2-4.500-2A5.500 5.500 0 0 0 2 8.500c0 2.300 1.500 4 3 5.500l7 7Z"/>',
        bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M12 10v6M9 13h6"/>',
        pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
        truck: '<path d="M10 17h4V5H2v12h3"/><path d="M14 8h4l4 4v5h-3"/><circle cx="7.500" cy="17.500" r="2.500"/><circle cx="17.500" cy="17.500" r="2.500"/>',
        search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.300-4.300"/>',
        globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z"/>',
        store: '<path d="m2 7 1.500-4h17L22 7"/><path d="M4 7v13h16V7"/><path d="M2 7a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/>',
        x: '<path d="M18 6 6 18M6 6l12 12"/>'
      };

      // ---------- CSS ----------
      const st = document.createElement('style');
      st.textContent = `
        body { -webkit-font-smoothing:antialiased; }
        header.sticky { background:rgba(255,255,255,.92) !important; backdrop-filter:saturate(180%) blur(14px); -webkit-backdrop-filter:saturate(180%) blur(14px); padding-bottom:.6rem !important; }
        .hdr-search { position:relative; max-width:64rem; margin:.6rem auto 0; }
        .hdr-search svg { position:absolute; right:14px; top:50%; transform:translateY(-50%); color:#78716c; pointer-events:none; }
        .hdr-search input { width:100%; background:#f3f2f0 !important; border:1px solid transparent !important; border-radius:14px !important; padding:.72rem 2.7rem .72rem 1rem !important; font-size:.85rem; transition:all .2s; }
        .hdr-search input:focus { background:#fff !important; border-color:var(--brand-accent,#d97706) !important; box-shadow:0 0 0 4px rgba(15, 118, 110, 0.16) !important; box-shadow:0 0 0 4px color-mix(in srgb, var(--brand-accent,#d97706) 16%, transparent) !important; outline:none; }
        #hdrWish { position:relative; width:2.25rem; height:2.25rem; border-radius:999px; background:#f5f5f4; border:1px solid #e7e5e4; display:flex; align-items:center; justify-content:center; color:#44403c; }
        #hdrWish.on { color:#e11d48; background:#fff1f2; border-color:#fecdd3; } #hdrWish.on svg { fill:currentColor; }
        #hdrWish i { position:absolute; top:-3px; left:-3px; min-width:16px; height:16px; border-radius:8px; background:#e11d48; color:#fff; font:800 10px/16px inherit; text-align:center; font-style:normal; padding:0 3px; }
        /* footer social buttons visible */
        .v41-delivery { display:flex; align-items:center; justify-content:space-between; gap:8px; background:#fff; border:1px solid #ece9e6; border-radius:14px; padding:.55rem .8rem; font-size:.75rem; }
        .v41-delivery svg { color:var(--brand-accent,#d97706); flex:none; }
        /* hero (92222.jpg edge-to-edge peek + translate3d smooth scale) */
        .hero16x7 { position:relative; width:calc(100% + 2rem); margin-inline:-1rem; overflow:hidden; background:transparent; padding:4px 0 6px; }
        .hero16x7 #heroSlidesTrack { display:flex; align-items:center; gap:10px; will-change:transform; touch-action:pan-y; user-select:none; -webkit-user-select:none; }
        .hero16x7 .hs { flex:0 0 80%; width:80%; aspect-ratio:16/7.8; border-radius:var(--card-radius,1.15rem); overflow:hidden; position:relative; cursor:pointer; background:#1c1917; box-shadow:0 10px 26px -12px rgba(28,25,23,.35); transform:scale(0.92); opacity:0.80; transition:transform .38s cubic-bezier(.22,1,.36,1), opacity .38s ease; -webkit-tap-highlight-color:transparent; }
        .hero16x7 .hs.is-active, .hero16x7.single-slide .hs { transform:scale(1); opacity:1; }
        .hero16x7.single-slide .hs { flex:0 0 calc(100% - 1.75rem); width:calc(100% - 1.75rem); margin-inline:auto; }
        @media (min-width:640px) { .hero16x7 { width:100%; margin-inline:0; } .hero16x7 .hs { flex:0 0 84%; width:84%; aspect-ratio:16/6.4; } .hero16x7.single-slide .hs { flex:0 0 100%; width:100%; } }
        #heroSlidesDots.hero-dots { position:static !important; display:flex; justify-content:center; gap:6px; margin-top:.55rem; }
        #heroSlidesDots.hero-dots i { width:7px; height:7px; border-radius:99px; background:#d6d3d1; transition:all .3s; display:block; }
        #heroSlidesDots.hero-dots i.on { width:22px; background:var(--brand-accent,#d97706); }
        /* product cards */
        #productGrid { gap:.75rem !important; }
        .pc { position:relative; background:#fff; border:1px solid rgba(28,25,23,.07); border-radius:var(--card-radius,1rem); overflow:hidden; display:flex; flex-direction:column; cursor:pointer; transition:transform .3s cubic-bezier(.2,.8,.2,1), box-shadow .3s; box-shadow:0 4px 18px rgba(28,25,23,.045); }
        .pc:active { transform:scale(.985); }
        @media (hover:hover) { .pc:hover { transform:translateY(-4px); box-shadow:0 16px 34px -16px rgba(28,25,23,.3); } .pc:hover .pc-img img { transform:scale(1.05); } }
        .pc-img { position:relative; width:100%; height:215px; background:#f5f3f0; overflow:hidden; flex:none; } #productGrid .aspect-\[3\/4\] { position:relative !important; width:100% !important; height:0 !important; padding-bottom:125% !important; overflow:hidden !important; flex:none !important; } #productGrid .aspect-\[3\/4\] img { position:absolute !important; inset:0 !important; width:100% !important; height:100% !important; object-fit:cover !important; display:block !important; }
        .pc-img img { width:100%; height:100%; object-fit:cover;object-position:center 20%; transition:transform .6s cubic-bezier(.2,.8,.2,1); }
        .pc-img.out img { opacity:.5; filter:grayscale(.6); }
        .pc-disc { position:absolute; top:8px; right:8px; background:#e11d48; color:#fff; font-size:10.5px; font-weight:900; padding:3px 8px; border-radius:8px; }
        .pc-heart { position:absolute; top:8px; left:8px; width:32px; height:32px; border-radius:99px; background:rgba(255,255,255,.94); display:flex; align-items:center; justify-content:center; color:#57534e; box-shadow:0 2px 8px rgba(0,0,0,.12); }
        .pc-heart.on { color:#e11d48; } .pc-heart.on svg { fill:currentColor; }
        .pc-out { position:absolute; inset:auto 0 0 0; background:rgba(28,25,23,.82); color:#fff; font-size:11px; font-weight:800; text-align:center; padding:6px; }
        .pc-body { padding:.65rem .7rem .75rem; display:flex; flex-direction:column; gap:.25rem; flex:1; position:relative; }
        .pc-meta { display:flex; align-items:center; gap:5px; font-size:10.5px; color:#78716c; font-weight:700; }
        .pc-meta .or { display:inline-flex; align-items:center; gap:3px; color:#0f766e; } .pc-meta .or.g { color:#1d4ed8; }
        .pc-body h3 { font-size:.8rem; font-weight:800; color:#1c1917; line-height:1.45; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; min-height:2.3em; }
        .pc-price { display:flex; align-items:flex-end; justify-content:space-between; gap:6px; margin-top:auto; padding-top:.25rem; }
        .pc-price b { font-size:.95rem; font-weight:900; color:#1c1917; white-space:nowrap; display:inline-block; } .pc-price s { font-size:12px; font-weight:700; color:#78716c; margin-right:5px; white-space:nowrap; display:inline-block; text-decoration-thickness:1.5px; }
        .pc-price small { display:block; font-size:10.5px; color:#78716c; font-weight:700; }
        .pc-add { flex:none; width:36px; height:36px; border-radius:12px; background:var(--brand-primary,#1c1917); color:#fff; display:flex; align-items:center; justify-content:center; transition:transform .2s; }
        .pc-add:active { transform:scale(.9); } .pc-add:disabled { opacity:.35; }
        /* filter bar */
        #activeFilterBar { display:flex; flex-wrap:wrap; gap:6px; align-items:center; }
        #activeFilterBar:empty { display:none; }
        #activeFilterBar button { display:inline-flex; align-items:center; gap:5px; background:#f0fdfa; background:color-mix(in srgb, var(--brand-accent,#d97706) 12%, #fff); color:var(--brand-primary,#1c1917); border:1px solid #99f6e4; border:1px solid color-mix(in srgb, var(--brand-accent,#d97706) 35%, #fff); padding:5px 10px; border-radius:999px; font-size:11.5px; font-weight:800; }
        #activeFilterBar .clr { background:#fff; border-color:#e7e5e4; color:#78716c; }
        /* categories strip labels */
        #circularStoryRow > * { flex:0 0 auto; }
        #circularStoryRow span, #circularStoryRow p, #circularStoryRow div:last-child { white-space:normal; line-height:1.25; }
        .hero16x7 button { display:none !important; }
        #featuredCarouselSection { display:none !important; }
        #circularStoryRow span { -webkit-line-clamp:2 !important; line-height:1.3; min-height:2.6em; }
        .v41-delivery > div { display:flex; align-items:center; gap:6px; }
        .v41-delivery > div > span { display:inline-flex; align-items:center; gap:5px; white-space:nowrap; }
        .v41-foot { display:flex; justify-content:center; gap:10px; padding:1.4rem 0 .4rem; }
        .v41-foot a { display:inline-flex !important; align-items:center; gap:6px; padding:.55rem 1rem; border-radius:12px; font-size:12px; font-weight:800; }
        @media (prefers-reduced-motion: reduce) { * { transition:none !important; animation:none !important; } }
      `;
      document.head.appendChild(st);

      // ---------- Header ----------
      function buildHeader() {
        const hd = document.querySelector('header'); if (!hd || hd.dataset.v41) return; hd.dataset.v41 = '1';
        const row = hd.firstElementChild;
        const si = $('searchInput');
        if (si) {
          const old = si.parentElement;
          const box = document.createElement('div'); box.className = 'hdr-search';
          box.innerHTML = '<button type="button" class="trendab-search-submit" aria-label="عرض نتائج البحث" title="بحث" style="position:absolute;right:0;top:50%;transform:translateY(-50%);width:44px;height:44px;padding:0;border:0;background:transparent;color:inherit;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:2;"></button>'; const searchBtn = box.firstElementChild; if (searchBtn) { searchBtn.innerHTML = S(IC.search, 18); searchBtn.onclick = goToSearchResults; } si.placeholder = 'ابحث في TrendAB'; si.style.paddingRight = '2.4rem'; si.style.minHeight = '36px'; box.appendChild(si);
          const wishBtn = $('topWishlistBtn');
          if (wishBtn) {
            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex;align-items:center;gap:6px;margin-top:4px;';
            box.style.flex = '1'; box.style.minWidth = '0'; box.style.marginTop = '0';
            wrap.appendChild(box);
            wrap.appendChild(wishBtn);
            row.after(wrap);
            const oldWrap = $('topSearchBarWrap');
            if (oldWrap && !oldWrap.querySelector('input')) oldWrap.remove();
          } else {
            row.after(box);
          }
          if (old && !old.querySelector('input')) old.remove();
        }
        /* hdrWish omitted so center TrendAB wordmark stays clear; topWishlistBtn handles wishlist */
        /* storeFooter already contains waHeaderLink & fbHeaderLink */
        // شريط التوصيل: أيقونات بدل الإيموجي
        const gov = $('govSelect'); const bar = gov && gov.closest('div.flex.items-center.justify-between');
        if (bar) {
          bar.className = 'v41-delivery';
          const lab = gov.previousElementSibling; if (lab) lab.innerHTML = S(IC.pin, 15) + ' <span>التوصيل إلى:</span>';
          const l = gov.parentElement; if (l) l.style.display = 'flex', l.style.alignItems = 'center', l.style.gap = '6px';
        }
        document.querySelectorAll('select option').forEach(o => { o.textContent = clean(o.textContent); });
      }

      // ---------- Hero 16:7 Pure Translate3d Peek Carousel (92222.jpg style + 6s Zero-Collision Timer) ----------
      let heroSig = '', heroTimer = null, heroResumeTimer = null, heroSnapTimer = null;
      let _heroDomIdx = 1, _heroMulti = false, _heroSlidesLen = 0, _heroCurTx = 0, _heroSwipeMoved = false;

      function calcHeroTx(bar, tr, domIdx) {
        if (!bar || !tr || !tr.children.length) return 0;
        const W = bar.clientWidth || window.innerWidth || 360;
        const ratio = _heroMulti ? (W >= 640 ? 0.84 : 0.80) : (W >= 640 ? 1.0 : 0.92);
        const slideW = Math.round(W * ratio);
        Array.prototype.forEach.call(tr.children, (ch) => {
          ch.style.flex = '0 0 ' + slideW + 'px';
          ch.style.width = slideW + 'px';
        });
        const gap = 10;
        const step = slideW + gap;
        const centerOffset = (W - slideW) / 2;
        return centerOffset - domIdx * step;
      }

      function applyHeroTransform(bar, tr, domIdx, animate) {
        if (!bar || !tr) return;
        _heroDomIdx = domIdx;
        const tx = calcHeroTx(bar, tr, domIdx);
        _heroCurTx = tx;
        tr.style.transition = animate ? 'transform .42s cubic-bezier(.22,1,.36,1)' : 'none';
        tr.style.transform = 'translate3d(' + tx + 'px, 0, 0)';
        Array.prototype.forEach.call(tr.children, (ch, k) => ch.classList.toggle('is-active', k === domIdx));
        const dots = $('heroSlidesDots');
        if (dots && _heroSlidesLen > 1) {
          const realIdx = ((domIdx - 1) % _heroSlidesLen + _heroSlidesLen) % _heroSlidesLen;
          dots.querySelectorAll('i').forEach((d, k) => d.classList.toggle('on', k === realIdx));
        }
      }

      function heroGo(idx, isDom = false) {
        const bar = $('heroSlidesBar'), tr = $('heroSlidesTrack');
        if (!bar || !tr || !tr.children.length) return;
        const n = tr.children.length;
        let domIdx = isDom ? idx : (_heroMulti ? idx + 1 : idx);
        domIdx = Math.max(0, Math.min(n - 1, domIdx));
        applyHeroTransform(bar, tr, domIdx, true);
        clearTimeout(heroSnapTimer);
        if (_heroMulti) {
          heroSnapTimer = setTimeout(() => {
            if (_heroDomIdx === 0) applyHeroTransform(bar, tr, _heroSlidesLen, false);
            else if (_heroDomIdx === _heroSlidesLen + 1) applyHeroTransform(bar, tr, 1, false);
          }, 430);
        }
      }
      window.goHeroSlide = heroGo;

      renderHeroSlides = function () {
        const bar = $('heroSlidesBar'), track = $('heroSlidesTrack'), dots = $('heroSlidesDots');
        if (!bar || !track || !dots) return;
        const slides = getActiveHeroSlides();
        const single = $('singleHeroBannerBox'); if (single) single.classList.add('hidden');
        bar.classList.remove('hidden');
        const key = JSON.stringify(slides.map(s => [(s.image || '').length, (s.image || '').slice(-30), s.badge, s.title, s.sub, s.action]));
        if (key === heroSig) return;
        heroSig = key;

        _heroSlidesLen = slides.length;
        _heroMulti = slides.length > 1;
        bar.removeAttribute('style');
        bar.setAttribute('dir', 'ltr');
        bar.className = 'hero16x7' + (_heroMulti ? '' : ' single-slide');
        track.removeAttribute('style');
        track.className = '';
        track.setAttribute('dir', 'ltr');

        const renderList = _heroMulti ? [slides[slides.length - 1], ...slides, slides[0]] : slides;
        track.innerHTML = renderList.map((s, i) => {
          const b = clean(s.badge), t = clean(s.title), u = clean(s.sub);
          const isInitActive = (!_heroMulti && i === 0) || (_heroMulti && i === 1);
          return `<div class="hs${isInitActive ? ' is-active' : ''}" dir="rtl" data-action="${esc(s.action || 'all')}"><img src="${s.image}" alt="${esc(t || 'عرض')}" draggable="false" decoding="async" ${i <= 1 ? 'fetchpriority="high"' : ''}>${(b || t || u) ? `<div class="hs-ov">${b ? `<b>${esc(b)}</b>` : ''}${t ? `<h2>${esc(t)}</h2>` : ''}${u ? `<p>${esc(u)}</p>` : ''}</div>` : ''}</div>`;
        }).join('');

        if (dots.parentElement === bar) bar.after(dots);
        dots.className = 'hero-dots';
        dots.removeAttribute('style');
        dots.innerHTML = _heroMulti ? slides.map((_, i) => `<i data-d="${i}" class="${i === 0 ? 'on' : ''}"></i>`).join('') : '';

        applyHeroTransform(bar, track, _heroMulti ? 1 : 0, false);
        requestAnimationFrame(() => applyHeroTransform(bar, track, _heroMulti ? 1 : 0, false));
        setTimeout(() => applyHeroTransform(bar, track, _heroDomIdx, false), 80);

        let isDragging = false, startX = 0, startY = 0, startTx = 0, lastDx = 0, axisLock = '';

        const startAutoTimer = () => {
          clearInterval(heroTimer);
          if (!_heroMulti || PREVIEW) return;
          heroTimer = setInterval(() => {
            if (isDragging || document.hidden) return;
            heroGo(_heroDomIdx + 1, true);
          }, 6000);
        };

        const resetAutoFromZero = () => {
          clearInterval(heroTimer);
          clearTimeout(heroResumeTimer);
          if (!_heroMulti || PREVIEW) return;
          heroResumeTimer = setTimeout(() => {
            if (!isDragging) startAutoTimer();
          }, 6000);
        };

        const onStart = (cx, cy) => {
          if (!_heroMulti) return;
          clearInterval(heroTimer);
          clearTimeout(heroResumeTimer);
          clearTimeout(heroSnapTimer);
          if (_heroDomIdx === 0) applyHeroTransform(bar, track, _heroSlidesLen, false);
          else if (_heroDomIdx === _heroSlidesLen + 1) applyHeroTransform(bar, track, 1, false);
          isDragging = true;
          startX = cx; startY = cy;
          lastDx = 0; axisLock = '';
          _heroSwipeMoved = false;
          startTx = _heroCurTx;
          track.style.transition = 'none';
        };

        const onMove = (cx, cy, ev) => {
          if (!isDragging) return;
          const dx = cx - startX, dy = cy - startY;
          if (!axisLock) {
            if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
              axisLock = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
            }
          }
          if (axisLock === 'y') return;
          if (axisLock === 'x') {
            _heroSwipeMoved = true;
            lastDx = dx;
            if (ev && ev.cancelable) ev.preventDefault();
            track.style.transform = 'translate3d(' + (startTx + dx) + 'px, 0, 0)';
          }
        };

        const onEnd = () => {
          if (!isDragging) return;
          isDragging = false;
          if (axisLock === 'x') {
            if (lastDx < -32) heroGo(_heroDomIdx + 1, true);
            else if (lastDx > 32) heroGo(_heroDomIdx - 1, true);
            else heroGo(_heroDomIdx, true);
          }
          resetAutoFromZero();
        };

        track.ontouchstart = (e) => { if (e.touches && e.touches[0]) onStart(e.touches[0].clientX, e.touches[0].clientY); };
        track.ontouchmove = (e) => { if (e.touches && e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY, e); };
        track.ontouchend = onEnd;
        track.ontouchcancel = onEnd;

        track.onmousedown = (e) => { if (e.button === 0) onStart(e.clientX, e.clientY); };
        window.addEventListener('mousemove', (e) => { if (isDragging) onMove(e.clientX, e.clientY, e); });
        window.addEventListener('mouseup', () => { if (isDragging) onEnd(); });

        track.onclick = (ev) => {
          if (_heroSwipeMoved) { _heroSwipeMoved = false; return; }
          const card = ev.target.closest('.hs');
          if (!card) return;
          handleCustomButton(card.getAttribute('data-action') || 'all');
        };

        dots.onclick = (e) => {
          const d = e.target.closest('[data-d]');
          if (d) { resetAutoFromZero(); heroGo(Number(d.dataset.d), false); }
        };

        if (!window._heroResizeBound) {
          window._heroResizeBound = true;
          window.addEventListener('resize', () => {
            const b = $('heroSlidesBar'), t = $('heroSlidesTrack');
            if (b && t && t.children.length) applyHeroTransform(b, t, _heroDomIdx, false);
          });
        }

        clearInterval(heroTimer);
        clearTimeout(heroResumeTimer);
        if (_heroMulti && !PREVIEW) startAutoTimer();
      };

      // ---------- Product cards ----------
      function cardHtml(p) {
        const out = p.inStock === false, disc = Number(p.discount || 0), fin = getDiscountedUsd(p), liked = wishlistIds.has(p.id);
        const disp = getDisplayPrice(fin);
        const primary = disp.primary;
        const secondary = disp.secondary || '';
        const glob = p.origin === 'global';
        const meta = clean(p.brand || p.subCategory || p.category || '');
        const strike = disc > 0 ? `<s>${state.currency === 'USD' ? formatUsd(p.priceUsd) : formatSyp(p.priceUsd)}</s>` : '';
        return `<article class="pc" data-pid="${esc(p.id)}" onclick="openProductModal('${esc(p.id)}')">
          <div class="pc-img ${out ? 'out' : ''}"><img src="${p.image}" alt="${esc(p.name)}" loading="lazy" decoding="async">
            ${disc > 0 && !out ? `<span class="pc-disc">-${disc}%</span>` : ''}
            ${(Array.isArray(p.images) && p.images.filter(Boolean).length > 1) ? `<span style="position:absolute;bottom:8px;left:8px;background:rgba(17,17,17,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);color:#fff;font-size:10px;font-weight:700;padding:2px 7px;border-radius:99px;display:inline-flex;align-items:center;gap:3px;border:1px solid rgba(255,255,255,.16);"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3"/></svg>${p.images.filter(Boolean).length}</span>` : ''}
            <button type="button" class="pc-heart ${liked ? 'on' : ''}" aria-label="المفضلة" onclick="toggleWishlist('${esc(p.id)}', event)">${S(IC.heart, 17)}</button>
            ${out ? '<div class="pc-out">نفذت الكمية</div>' : ''}</div>
          <div class="pc-body">
            <div class="pc-meta"><span>${esc(meta)}</span><span class="or ${glob ? 'g' : ''}">${S(glob ? IC.globe : IC.store, 11)}${glob ? 'عالمي' : 'محلي'}</span></div>
            <h3>${esc(p.name)}</h3>
            <div class="pc-price"><div><b>${primary}</b>${strike}${secondary ? `<small>${secondary}</small>` : ''}</div>
              </div>
          </div></article>`;
      }
      window.v41Add = function (id) {
        const p = (state.products || []).find(x => x.id === id); if (!p) return;
        if ((p.sizes || []).length > 1) { openProductModal(id); if (typeof showToast === 'function') showToast('اختر المقاس لإضافته للسلة'); return; }
        addToCart(p, (p.sizes || [])[0] || ''); if (typeof showToast === 'function') showToast('تمت الإضافة للسلة');
      };
      function restyleCards() {
        document.querySelectorAll('#productGrid > div[onclick*="openProductModal"]').forEach(el => {
          const m = /openProductModal\('([^']+)'\)/.exec(el.getAttribute('onclick') || ''); if (!m) return;
          const p = (state.products || []).find(x => x.id === m[1]); if (!p) return;
          const t = document.createElement('template'); t.innerHTML = cardHtml(p).trim(); el.replaceWith(t.content.firstElementChild);
        });
      }

      // ---------- Active filters bar ----------
      function filterBar() {
        const grid = $('productGrid'); if (!grid) return;
        let fb = $('activeFilterBar'); if (!fb) { fb = document.createElement('div'); fb.id = 'activeFilterBar'; grid.before(fb); }
        const chips = [], q = ($('searchInput') || {}).value || '';
        const add = (label, fn) => { chips.push([label, fn]); };
        if (typeof activeCategory !== 'undefined' && activeCategory && activeCategory !== 'الكل') add(activeCategory, () => { activeCategory = 'الكل'; activeSubCategory = 'الكل'; });
        if (typeof activeSubCategory !== 'undefined' && activeSubCategory && activeSubCategory !== 'الكل') add(activeSubCategory, () => { activeSubCategory = 'الكل'; });
        if (wishlistFilterActive) add('المفضلة', () => { wishlistFilterActive = false; });
        if (q.trim()) add('بحث: ' + q.trim(), () => { const si = $('searchInput'); si.value = ''; si.dispatchEvent(new Event('input', { bubbles: true })); });
        fb.innerHTML = '';
        chips.forEach(([l, fn]) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = esc(l) + S(IC.x, 12); b.onclick = () => { fn(); renderShop(); }; fb.appendChild(b); });
        if (chips.length > 1) { const c = document.createElement('button'); c.type = 'button'; c.className = 'clr'; c.textContent = 'مسح الكل'; c.onclick = () => { activeCategory = 'الكل'; activeSubCategory = 'الكل'; wishlistFilterActive = false; const si = $('searchInput'); if (si) si.value = ''; renderShop(); }; fb.appendChild(c); }
        const h = $('hdrWish'); if (h) { h.classList.toggle('on', !!wishlistFilterActive); const n = wishlistIds.size, i = h.querySelector('i'); i.hidden = !n; i.textContent = n; }
      }

      // ---------- ربط ----------
      const _rs = renderShop;
      renderShop = function () { const r = _rs.apply(this, arguments); try { restyleCards(); filterBar(); } catch (e) { console.warn('v41', e); } return r; };
      // إزالة الإيموجي من نصوص دالة التوصيل
      const _eta = window.updateGovEta; 
      const etaEl = $('govEtaLabel');
      if (etaEl) { const fix = () => { const t = clean(etaEl.textContent); if (t !== etaEl.textContent) etaEl.textContent = t; }; new MutationObserver(fix).observe(etaEl, { childList: true, characterData: true, subtree: true }); fix(); }
      buildHeader();
      heroSig = ''; try { renderHeroSlides(); renderShop(); } catch (e) {}
    })();
;

/* جسر المتغيرات: state وغيرها معرّفة بـ let فلا تظهر على window، فنكشفها كخصائص */
  (function(){
    var defs = {
      state: [function(){return state}, function(v){try{state=v}catch(e){}}],
      activeCategory: [function(){return activeCategory}, function(v){try{activeCategory=v}catch(e){}}],
      activeSubCategory: [function(){return activeSubCategory}, function(v){try{activeSubCategory=v}catch(e){}}],
      wishlistFilterActive: [function(){return wishlistFilterActive}, function(v){try{wishlistFilterActive=v}catch(e){}}],
      currentSortMode: [function(){return currentSortMode}, function(v){try{currentSortMode=v}catch(e){}}],
      searchQuery: [function(){return searchQuery}, function(v){try{searchQuery=v}catch(e){}}],
      wishlistIds: [function(){return wishlistIds}, function(v){try{wishlistIds=v}catch(e){}}],
      selectedModalColor: [function(){return selectedModalColor}, function(v){try{selectedModalColor=v}catch(e){}}],
      selectedModalProduct: [function(){return selectedModalProduct}, function(v){try{selectedModalProduct=v}catch(e){}}],
      selectedModalSize: [function(){return selectedModalSize}, function(v){try{selectedModalSize=v}catch(e){}}]
    };
    Object.keys(defs).forEach(function(n){
      try { if (Object.getOwnPropertyDescriptor(window, n)) return; Object.defineProperty(window, n, { configurable: true, get: defs[n][0], set: defs[n][1] }); } catch (e) {}
    });
  })();
;

(function() {
    let _imgs = [];
    let _idx = 0;
    let _galleryKey = '';
    function renderModalGallery() {
      const trackEl = document.getElementById('modalGalleryTrack');
      const prevBtn = document.getElementById('modalPrevImgBtn');
      const nextBtn = document.getElementById('modalNextImgBtn');
      const counterEl = document.getElementById('modalImgCounter');
      const dotsEl = document.getElementById('modalImgDots');
      const thumbsEl = document.getElementById('modalThumbsRow');
      if (!trackEl || !_imgs.length) return;
      const multi = _imgs.length > 1;
      [prevBtn, nextBtn].forEach(el => { if (el) el.style.display = 'none'; });
      [counterEl, dotsEl].forEach(el => { if (el) el.classList.toggle('hidden', !multi); });
      if (multi && counterEl) counterEl.textContent = 'صورة ' + (_idx + 1) + '/' + _imgs.length;

      const key = _imgs.join('|');
      if (key !== _galleryKey) {
        _galleryKey = key;
        trackEl.innerHTML = _imgs.map((u, i) =>
          `<img ${i === 0 ? 'id="modalImg"' : ''} src="${u}" loading="eager" decoding="async" onerror="this.onerror=null;this.src=\"data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 360'%3E%3Crect width='300' height='360' fill='%23f4f4f5'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23a1a1aa' font-family='sans-serif' font-weight='bold' font-size='22' letter-spacing='4'%3ETRENDAB%3C/text%3E%3C/svg%3E\";" alt="" style="min-width:100%;width:100%;height:auto;max-height:60vh;object-fit:contain;object-position:center;display:block;flex-shrink:0;user-select:none;-webkit-user-drag:none;" />`
        ).join('');
        if (thumbsEl) {
          thumbsEl.classList.toggle('hidden', !multi);
          thumbsEl.innerHTML = multi ? _imgs.map((u, i) =>
            `<button type="button" onclick="window._modalSetImg(${i})" style="width:46px;height:46px;flex-shrink:0;border-radius:10px;overflow:hidden;padding:0;border:2px solid #e7e5e4;opacity:0.7;transition:border-color .15s,opacity .15s,transform .15s;"><img src="${u}" loading="eager" decoding="async" onerror="this.onerror=null;this.src=\"data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 360'%3E%3Crect width='300' height='360' fill='%23f4f4f5'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23a1a1aa' font-family='sans-serif' font-weight='bold' font-size='22' letter-spacing='4'%3ETRENDAB%3C/text%3E%3C/svg%3E\";" alt="" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;"></button>`
          ).join('') : '';
        }
        if (dotsEl) {
          dotsEl.innerHTML = multi ? _imgs.map((_, i) =>
            `<button type="button" onclick="window._modalSetImg(${i})" style="width:6px;height:6px;border-radius:99px;background:rgba(255,255,255,0.5);border:none;padding:0;transition:all .18s;" aria-label="صورة ${i + 1}"></button>`
          ).join('') : '';
        }
      }
      trackEl.style.transform = `translate3d(-${_idx * 100}%, 0, 0)`;
      if (thumbsEl && multi) {
        Array.from(thumbsEl.children).forEach((btn, i) => {
          btn.style.borderColor = i === _idx ? 'var(--brand-primary, #0f766e)' : '#e7e5e4';
          btn.style.opacity = i === _idx ? '1' : '0.68';
          btn.style.transform = i === _idx ? 'scale(1.05)' : 'scale(1)';
          if (i === _idx && btn.scrollIntoView) { try { btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); } catch(_) {} }
        });
      }
      if (dotsEl && multi) {
        Array.from(dotsEl.children).forEach((dot, i) => {
          dot.style.width = i === _idx ? '14px' : '6px';
          dot.style.background = i === _idx ? '#ffffff' : 'rgba(255,255,255,0.5)';
        });
      }
    }
    window._modalSetImg = function(i) {
      if (!_imgs.length) return;
      _idx = (i + _imgs.length) % _imgs.length;
      renderModalGallery();
    };
    window._modalStepImg = function(delta) {
      window._modalSlideDir = delta >= 0 ? -1 : 1;
      window._modalSetImg(_idx + delta);
    };

    function syncModalWishHeart() {
      const svg = document.getElementById('modalWishHeartSvg');
      const btn = document.getElementById('modalWishBtn');
      if (!svg || !btn || !window.selectedModalProduct) return;
      const pid = selectedModalProduct.id;
      const fav = typeof wishlistIds !== 'undefined' && wishlistIds.has(pid);
      svg.setAttribute('fill', fav ? '#ef4444' : 'none');
      svg.setAttribute('stroke', fav ? '#ef4444' : '#ffffff');
      btn.style.background = fav ? 'rgba(255,255,255,0.92)' : 'rgba(15,23,42,0.48)';
    }
    window._toggleModalWishlist = function() {
      if (!window.selectedModalProduct || typeof toggleWishlist !== 'function') return;
      toggleWishlist(selectedModalProduct.id);
      syncModalWishHeart();
    };

    const wrap = document.getElementById('modalGalleryWrap');
    if (wrap) {
      let sx = 0, sy = 0, st = 0, axisLock = '', lastDx = 0, startTx = 0, wrapW = 360;
      let trkRef = null, rafId = 0, pendingTx = 0, metaTimer = 0;

      const syncMetaDeferred = () => {
        if (metaTimer) clearTimeout(metaTimer);
        metaTimer = setTimeout(() => {
          const multi = _imgs.length > 1;
          const counterEl = document.getElementById('modalImgCounter');
          const dotsEl = document.getElementById('modalImgDots');
          const thumbsEl = document.getElementById('modalThumbsRow');
          if (multi && counterEl) counterEl.textContent = 'صورة ' + (_idx + 1) + '/' + _imgs.length;
          if (dotsEl && multi) {
            Array.from(dotsEl.children).forEach((dot, i) => {
              dot.style.width = i === _idx ? '14px' : '6px';
              dot.style.background = i === _idx ? '#ffffff' : 'rgba(255,255,255,0.5)';
            });
          }
          if (thumbsEl && multi) {
            Array.from(thumbsEl.children).forEach((btn, i) => {
              btn.style.borderColor = i === _idx ? 'var(--brand-primary, #0f766e)' : '#e7e5e4';
              btn.style.opacity = i === _idx ? '1' : '0.68';
              btn.style.transform = i === _idx ? 'scale(1.05)' : 'scale(1)';
              if (i === _idx && btn.scrollIntoView) {
                try { btn.scrollIntoView({ behavior: 'auto', inline: 'center', block: 'nearest' }); } catch(_) {}
              }
            });
          }
        }, 140);
      };

      wrap.addEventListener('touchstart', (e) => {
        if (_imgs.length <= 1 || !e.touches || !e.touches[0]) return;
        trkRef = document.getElementById('modalGalleryTrack');
        wrapW = wrap.clientWidth || 360;
        startTx = -_idx * wrapW;
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
        st = Date.now();
        axisLock = '';
        lastDx = 0;
        if (trkRef) trkRef.style.transition = 'none';
      }, { passive: true });

      wrap.addEventListener('touchmove', (e) => {
        if (_imgs.length <= 1 || !e.touches || !e.touches[0] || !trkRef) return;
        const dx = e.touches[0].clientX - sx;
        const dy = e.touches[0].clientY - sy;
        if (!axisLock) {
          if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
            axisLock = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
          }
        }
        if (axisLock === 'y') return;
        if (axisLock === 'x') {
          if (e.cancelable) e.preventDefault();
          lastDx = dx;
          const edgeFactor = ((_idx === 0 && dx > 0) || (_idx === _imgs.length - 1 && dx < 0)) ? 0.28 : 1;
          pendingTx = startTx + dx * edgeFactor;
          if (!rafId) {
            rafId = requestAnimationFrame(() => {
              rafId = 0;
              if (trkRef) trkRef.style.transform = 'translate3d(' + pendingTx.toFixed(1) + 'px, 0, 0)';
            });
          }
        }
      }, { passive: false });

      const finishTouch = () => {
        if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
        if (!trkRef || _imgs.length <= 1) { axisLock = ''; return; }
        trkRef.style.transition = 'transform .22s cubic-bezier(.22,1,.36,1)';
        if (axisLock === 'x') {
          const dt = Date.now() - st;
          const threshold = Math.min(54, wrapW * 0.16);
          const fastFlick = (dt < 260 && Math.abs(lastDx) > 14);
          if (Math.abs(lastDx) > threshold || fastFlick) {
            const step = lastDx < 0 ? 1 : -1;
            const nextIdx = _idx + step;
            if (nextIdx >= 0 && nextIdx < _imgs.length) {
              _idx = nextIdx;
              syncMetaDeferred();
            }
          }
          trkRef.style.transform = 'translate3d(' + (-_idx * 100) + '%, 0, 0)';
        }
        axisLock = '';
      };

      wrap.addEventListener('touchend', finishTouch, { passive: true });
      wrap.addEventListener('touchcancel', finishTouch, { passive: true });
    }

    const _origOpen = window.openProductModal;
    if (typeof _origOpen === 'function') {
      window.openProductModal = function(id) {
        _origOpen(id);
        const p = (window.state && Array.isArray(window.state.products)) ? window.state.products.find(x => x.id === id) : null;
        if (!p) return;
        const list = (Array.isArray(p.images) ? p.images : []).filter(Boolean);
        _imgs = list.length ? list : (p.image ? [p.image] : []);
        _idx = 0;
        renderModalGallery();
        syncModalWishHeart();
      };
    }
  })();
;

(function() {
    const DEFAULT_3D_ICONS_MAP = {
      st_new: "img/a-15613d2848.jpg",
      st_deals: "img/a-fecf55281e.webp",
      st_women: "img/a-826efbdcf5.jpg",
      st_men: "img/a-01887cbb3a.jpg",
      st_kids: "img/a-d94c6407ac.webp",
      st_tech: "img/a-07acb537e0.jpg",
      st_bags: "img/a-e8dda2cfc1.webp",
      st_beauty: "img/a-2dca2ab60d.webp",
      st_home: "img/a-34578efa16.webp"
    };
    const _esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    // 1. Default rich horizontal story categories (editable & expandable from Admin!)
    function getDefaultStoryIcons() {
      const cfg = (window.state && window.state.storeConfig) || {};
      return [
        { id: 'st_new', label: cfg.story1Label || 'وصل حديثاً', img: cfg.story1Img || (typeof ICON_3D_NEWEST !== 'undefined' ? ICON_3D_NEWEST : ''), emoji: '✨', bg: '#fef3c7', action: 'newest', subs: [] },
        { id: 'st_deals', label: 'التخفيضات', img: '', emoji: '🏷️', bg: '#ffe4e6', action: 'deals', subs: [] },
        { id: 'st_women', label: cfg.story2Label || 'نسائي', img: cfg.story2Img || (typeof ICON_3D_WOMEN !== 'undefined' ? ICON_3D_WOMEN : ''), emoji: '👗', bg: '#fce7f3', action: 'cat:نسائي', subs: ['فساتين', 'بلوزات', 'بناطيل', 'بيجاما', 'جاكيتات'] },
        { id: 'st_men', label: cfg.story3Label || 'رجالي', img: cfg.story3Img || (typeof ICON_3D_MEN !== 'undefined' ? ICON_3D_MEN : ''), emoji: '👔', bg: '#dbeafe', action: 'cat:رجالي', subs: ['تيشيرتات وقمصان', 'بناطيل وشورتات', 'جاكيتات', 'بيجاما'] },
        { id: 'st_kids', label: 'الأطفال', img: '', emoji: '🧸', bg: '#ffedd5', action: 'cat:أطفال', subs: ['ملابس بنات', 'ملابس أولاد', 'بيجامات أطفال'] },
        { id: 'st_tech', label: cfg.story4Label || 'ساعات وإلكترونيات', img: cfg.story4Img || (typeof ICON_3D_TECH !== 'undefined' ? ICON_3D_TECH : ''), emoji: '⌚', bg: '#d1fae5', action: 'cat:إلكترونيات', subs: ['ساعات ذكية', 'ساعات'] }
      ];
    }

    window.getActiveStoryIcons = function() {
      const cfg = (window.state && window.state.storeConfig) || {};
      const list = (Array.isArray(cfg.storyIcons) && cfg.storyIcons.length) ? cfg.storyIcons : getDefaultStoryIcons();
      const bannedIds = new Set(['st_home', 'st_bags', 'st_beauty']);
      const bannedLabels = new Set(['المنزل والمطبخ', 'أحذية وحقائب', 'عطور وتجميل']);
      const bannedSubs = new Set(['ملابس رياضية', 'سماعات', 'إكسسوارات موبايل', 'اكسسوارات موبايل', 'تشكيلة الأسبوع', 'الأكثر طلباً', 'قطع محدودة', 'خصومات حتى 50%', 'تصفية الموسم', 'عروض التوفير']);
      return list.filter(x => x && !bannedIds.has(x.id) && !bannedLabels.has(x.label)).map(x => {
        if (x.id === 'st_new' || x.id === 'st_deals' || x.label === 'وصل حديثاً' || x.label === 'التخفيضات') {
          return { ...x, subs: [] };
        }
        let subs = Array.isArray(x.subs) ? x.subs.filter(s => !bannedSubs.has(String(s || '').trim())) : [];
        if ((x.id === 'st_men' || x.label === 'رجالي') && !subs.includes('بيجاما')) {
          subs = [...subs, 'بيجاما'];
        }
        if ((x.id === 'st_tech' || x.label === 'ساعات وإلكترونيات') && !subs.includes('ساعات')) {
          subs = [...subs, 'ساعات'];
        }
        return { ...x, subs };
      });
    };

    window.execStoryAction = function(act) {
      if (!act) return;
      if (typeof window.handleCustomButton === 'function' && (act === 'newest' || act === 'deals' || act === 'wishlist' || act.startsWith('cat:'))) {
        window.handleCustomButton(act);
        return;
      }
      if (act.startsWith('sub:')) {
        window._quickFilter = 'all';
        if (typeof window.__setStoreFilter === 'function') window.__setStoreFilter('الكل', act.slice(4), { dealsOnly: false });
        return;
      }
      if (act === 'local' || act === 'global') {
        window._originQuickFilter = act;
        if (typeof window.renderShop === 'function') window.renderShop();
        return;
      }
      if (typeof window.handleCustomButton === 'function') {
        window.handleCustomButton(act);
      }
    };

    // 2. Render Expanded Horizontal Category Icons Strip
    window.renderCircularStoryCategories = function() {
      const host = document.getElementById('circularStoryRow');
      if (!host) return;
      const items = window.getActiveStoryIcons();
      const allBtn = `
        <button type="button" onclick="window.openAllCatsModal()" style="width:74px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">
          <div style="width:62px; height:62px; border-radius:9999px; background:linear-gradient(135deg,#064E3B,#0F766E); border:1.5px solid rgba(212,175,55,0.45); box-shadow:0 6px 16px rgba(15,118,110,0.22); display:flex; color:#FFFFFF; align-items:center; justify-content:center;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#44403c"><rect x="3" y="3" width="8" height="8" rx="2.5"/><rect x="13" y="3" width="8" height="8" rx="2.5"/><rect x="3" y="13" width="8" height="8" rx="2.5"/><rect x="13" y="13" width="8" height="8" rx="2.5"/></svg>
          </div>
          <span class="text-[11px] font-extrabold text-stone-800" style="line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">كل التصنيفات</span>
        </button>`;
      const itemsHtml = items.map(it => {
        const resolvedImg = (it.img && it.img.trim()) ? it.img : (DEFAULT_3D_ICONS_MAP[it.id] || '');
        const visual = resolvedImg
          ? `<img src="${resolvedImg}" alt="${_esc(it.label)}" style="width:64px; height:64px; border-radius:9999px; object-fit:cover;object-position:center 20%; border:2.5px solid #fff; box-shadow:0 6px 16px rgba(0,0,0,0.10); background:${it.bg || '#f5f5f4'};" />`
          : `<div style="width:64px; height:64px; border-radius:9999px; background:${it.bg || '#fef3c7'}; border:2.5px solid #fff; box-shadow:0 6px 16px rgba(0,0,0,0.10); display:flex; align-items:center; justify-content:center; font-size:26px;">${it.emoji || '🛍️'}</div>`;
        const safeAct = String(it.action || 'newest').replace(/'/g, "\'");
        return `
          <button type="button" onclick="window.execStoryAction('${safeAct}')" style="width:74px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">
            ${visual}
            <span class="text-[11px] font-extrabold text-stone-800" style="line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${_esc(it.label)}</span>
          </button>`;
      }).join('');
      host.innerHTML = itemsHtml + allBtn;
      renderQuickFilterChips();
      renderNoonDealsStrip();
    };

    // 3. AliExpress-style Quick Filter Chips
    window._quickFilter = 'all';
    function renderQuickFilterChips() {
      const box = document.getElementById('quickFilterChips');
      if (!box) return;
      const baseTabs = [
        { id: 'all', label: 'الكل', type: 'filter', ico: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" style="margin-inline-end:4px;opacity:.85;"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>' },
        { id: 'newest', label: 'وصل حديثاً', type: 'filter', ico: '' },
        { id: 'deals', label: 'التخفيضات', type: 'filter', ico: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="margin-inline-end:4px;"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>' },
        { id: 'local', label: 'محلي سريع', type: 'filter', ico: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="margin-inline-end:4px;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>' }
      ];
      const seenCats = new Set();
      const cfgCats = (state.storeConfig && Array.isArray(state.storeConfig.categories)) ? state.storeConfig.categories : [];
      cfgCats.forEach(c => {
        const nm = String((c && (c.name || c.label || c)) || '').trim();
        if (nm && nm !== 'الكل' && !seenCats.has(nm)) {
          seenCats.add(nm);
          baseTabs.push({ id: 'cat:' + nm, label: nm, type: 'cat', cat: nm, ico: '' });
        }
      });
      (state.products || []).forEach(p => {
        const nm = String(p.category || '').trim();
        if (nm && nm !== 'الكل' && !seenCats.has(nm)) {
          seenCats.add(nm);
          baseTabs.push({ id: 'cat:' + nm, label: nm, type: 'cat', cat: nm, ico: '' });
        }
      });
      baseTabs.push({ id: 'global', label: 'عالمي مستورد', type: 'filter', ico: '' });
      box.innerHTML = baseTabs.map(c => {
        const isCatActive = c.type === 'cat' && typeof activeCategory !== 'undefined' && activeCategory === c.cat;
        const isFilterActive = c.type === 'filter' && (typeof activeCategory === 'undefined' || activeCategory === 'الكل') && (window._quickFilter || 'all') === c.id;
        const active = isCatActive || isFilterActive;
        const onclick = c.type === 'cat'
          ? `window._applySheinCatTab('${c.cat}')`
          : `window._applyQuickChip('${c.id}')`;
        return `<button type="button" data-shein-tab="${c.id}" onclick="${onclick}" class="td-shein-tab${active ? ' active' : ''}" style="display:inline-flex;align-items:center;">${c.ico || ''}${c.label}</button>`;
      }).join('');
      requestAnimationFrame(() => {
        const actEl = box.querySelector('.td-shein-tab.active');
        if (actEl && box.scrollTo) { try { box.scrollTo({ left: actEl.offsetLeft - box.clientWidth / 2 + actEl.offsetWidth / 2, behavior: 'smooth' }); } catch(_) {} }
      });
    }
    window._applyQuickChip = function(id) {
      window._quickFilter = id;
      if (id === 'all') {
        if (window.__setStoreFilter) window.__setStoreFilter('الكل', 'الكل', { dealsOnly: false, sort: 'newest' });
      } else if (id === 'deals') {
        if (window.__setStoreFilter) window.__setStoreFilter('الكل', 'الكل', { dealsOnly: true, sort: 'deals' });
      } else if (id === 'newest') {
        if (window.__setStoreFilter) window.__setStoreFilter('الكل', 'الكل', { dealsOnly: false, sort: 'newest' });
      } else if (id === 'cheap') {
        if (window.__setStoreFilter) window.__setStoreFilter('الكل', 'الكل', { dealsOnly: false, sort: 'price_asc' });
      } else if (id === 'local' || id === 'global') {
        if (window.__setStoreFilter) window.__setStoreFilter('الكل', 'الكل', { dealsOnly: false, sort: id });
      }
      renderQuickFilterChips();
      if (typeof renderNoonDealsStrip === 'function') renderNoonDealsStrip();
    };

    // 4. Noon-style "أفضل العروض لك" Horizontal Deal Strip
    function _isStoreFiltered() {
      try {
        const cat = (typeof activeCategory !== 'undefined' ? activeCategory : 'الكل');
        const sub = (typeof activeSubCategory !== 'undefined' ? activeSubCategory : 'الكل');
        const q = (document.getElementById('searchInput')?.value || '').trim();
        const qf = window._quickFilter || 'all';
        const sm = (typeof currentSortMode !== 'undefined' ? currentSortMode : 'newest');
        const wl = (typeof wishlistFilterActive !== 'undefined' && wishlistFilterActive);
        return cat !== 'الكل' || sub !== 'الكل' || !!q || qf !== 'all' || sm !== 'newest' || wl;
      } catch (e) { return false; }
    }
    function renderNoonDealsStrip() {
      const sec = document.getElementById('noonDealsSection');
      const row = document.getElementById('noonDealsRow');
      if (!sec || !row || !window.state || !Array.isArray(window.state.products)) return;
      if (_isStoreFiltered()) { sec.classList.add('hidden'); return; }
      const deals = window.state.products.filter(p => p && p.inStock !== false && Number(p.discount || 0) > 0);
      if (!deals.length) {
        sec.classList.add('hidden');
        return;
      }
      sec.classList.remove('hidden');
      const fmt = (usd) => window.state.currency === 'USD'
        ? (typeof formatUsd === 'function' ? formatUsd(usd) : ('$' + usd))
        : (typeof formatSyp === 'function' ? formatSyp(usd) : (usd + ' ل.س'));
      row.innerHTML = deals.slice(0, 10).map(p => {
        const d = Number(p.discount || 0);
        const fUsd = typeof getDiscountedUsd === 'function' ? getDiscountedUsd(p) : p.priceUsd;
        const saveUsd = Math.max(0, Number(p.priceUsd || 0) - fUsd);
        return `
          <div onclick="openProductModal('${p.id}')" style="width:146px;flex-shrink:0;background:#fff;border:1px solid #e7e5e4;border-radius:16px;overflow:hidden;cursor:pointer;display:flex;flex-direction:column;">
            <div style="position:relative;height:132px;background:#f5f5f4;">
              <img src="${p.image}" alt="${_esc(p.name)}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;object-position:center 20%;" loading="lazy" />
              <span style="position:absolute;top:6px;right:6px;background:#e11d48;color:#fff;font-size:10px;font-weight:900;padding:2px 6px;border-radius:8px;">-${d}%</span>
              <button type="button" onclick="event.stopPropagation(); if(typeof addToCart==='function'){var _pr=(state.products||[]).find(function(x){return x.id==='${p.id}';}); if(_pr){addToCart(_pr, (_pr.sizes&&_pr.sizes[0])||''); if(typeof showToast==='function') showToast('تمت الإضافة للسلة ✓');}}" style="position:absolute;bottom:6px;left:6px;width:28px;height:28px;border-radius:10px;background:#fff;color:#1c1917;border:1px solid #e7e5e4;font-weight:900;font-size:16px;box-shadow:0 2px 6px rgba(0,0,0,0.12);">+</button>
            </div>
            <div style="padding:8px;display:flex;flex-direction:column;gap:3px;">
              <div style="font-size:11.5px;font-weight:800;color:#1c1917;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${_esc(p.name)}</div>
              <div style="display:flex;align-items:baseline;gap:5px;flex-wrap:wrap;">
                <span style="font-size:12.5px;font-weight:900;color:#1c1917;white-space:nowrap;">${fmt(fUsd)}</span>
                <span style="font-size:10.5px;font-weight:700;color:#78716c;text-decoration:line-through;white-space:nowrap;">${fmt(p.priceUsd)}</span>
              </div>
              <span style="font-size:10px;font-weight:800;color:#047857;background:#ecfdf5;padding:1px 6px;border-radius:6px;align-self:flex-start;">وفّرت ${fmt(saveUsd)}</span>
            </div>
          </div>`;
      }).join('');
    }

    // 5. Noon/Souq Split-View "كل التصنيفات"
    let _activeSplitCatIdx = 0;
    window.renderSplitAllCats = function(idx) {
      if (typeof idx === 'number') _activeSplitCatIdx = idx;
      const body = document.getElementById('allCatsModalBody');
      if (!body) return;
      const cats = window.getActiveStoryIcons();
      if (_activeSplitCatIdx >= cats.length) _activeSplitCatIdx = 0;
      const active = cats[_activeSplitCatIdx] || cats[0];
      const subs = Array.isArray(active.subs) && active.subs.length
        ? active.subs
        : ['بلوزات', 'بناطيل', 'فساتين', 'بيجاما', 'منوعات'];
      const pastels = ['#e0f2fe', '#dcfce7', '#fef3c7', '#fce7f3', '#f3e8ff', '#ffedd5'];

      const sidebarHtml = cats.map((c, i) => {
        const isSel = i === _activeSplitCatIdx;
        const cImg = (c.img && c.img.trim()) ? c.img : (DEFAULT_3D_ICONS_MAP[c.id] || '');
        const thumb = cImg
          ? `<img src="${cImg}" alt="" style="width:40px;height:40px;border-radius:12px;object-fit:cover;object-position:center 20%;box-shadow:0 2px 6px rgba(0,0,0,0.08);" />`
          : `<div style="width:40px;height:40px;border-radius:12px;background:${c.bg || '#f5f5f4'};display:flex;align-items:center;justify-content:center;font-size:18px;">${c.emoji || '🛍️'}</div>`;
        return `
          <button type="button" onclick="window.renderSplitAllCats(${i})" style="width:100%;padding:10px 6px;display:flex;flex-direction:column;align-items:center;gap:5px;text-align:center;border:none;border-right:3px solid ${isSel ? '#d97706' : 'transparent'};background:${isSel ? '#ffffff' : 'transparent'};color:${isSel ? '#d97706' : '#44403c'};cursor:pointer;">
            ${thumb}
            <span style="font-size:10.5px;font-weight:${isSel ? '900' : '700'};line-height:1.25;">${_esc(c.label)}</span>
          </button>`;
      }).join('');

      const safeAct = String(active.action || 'newest').replace(/'/g, "\'");
      const activeImg = (active.img && active.img.trim()) ? active.img : (DEFAULT_3D_ICONS_MAP[active.id] || '');
      const subCardsHtml = subs.map((s, si) => {
        const matchP = (window.state && Array.isArray(window.state.products))
          ? window.state.products.find(p => p && ((typeof window.__subMatch === 'function' && window.__subMatch(p, s)) || p.subCategory === s || p.category === s))
          : null;
        const tileImg = (matchP && matchP.image) ? matchP.image : activeImg;
        const tileVisual = tileImg
          ? `<img src="${tileImg}" alt="${_esc(s)}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" />`
          : `<span style="font-size:24px;">${active.emoji || '🛍️'}</span>`;
        return `
        <button type="button" onclick="window.closeAllCatsModal(); window._quickFilter='all'; if(window.__setStoreFilter) window.__setStoreFilter('الكل', '${String(s).replace(/'/g, "\\'")}', { dealsOnly: false });" style="display:flex;flex-direction:column;align-items:center;gap:6px;background:transparent;border:none;cursor:pointer;text-align:center;">
          <div style="width:100%;aspect-ratio:1/1;border-radius:16px;background:${pastels[si % pastels.length]};display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:0 3px 10px rgba(0,0,0,0.06);border:1px solid rgba(0,0,0,0.04);">
            ${tileVisual}
          </div>
          <span style="font-size:11px;font-weight:800;color:#292524;line-height:1.25;">${_esc(s)}</span>
        </button>`;
      }).join('');

      body.innerHTML = `
        <div style="width:30%;min-width:96px;overflow-y:auto;background:#f5f5f4;border-left:1px solid #e7e5e4;">
          ${sidebarHtml}
        </div>
        <div style="flex:1;overflow-y:auto;padding:12px;background:#ffffff;" class="space-y-3">
          <div class="flex items-center justify-between">
            <h4 style="font-size:14px;font-weight:900;color:#1c1917;">${_esc(active.label)}</h4>
          </div>
          <button type="button" onclick="window.closeAllCatsModal(); window.execStoryAction('${safeAct}');" style="width:100%;padding:10px 12px;border-radius:14px;background:#fef3c7;color:#b45309;font-size:12px;font-weight:900;display:flex;align-items:center;justify-content:space-between;border:1px solid #fde68a;">
            <span>عرض كل منتجات ${_esc(active.label)}</span>
            <span>←</span>
          </button>
          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding-top:4px;">
            ${subCardsHtml}
          </div>
        </div>`;
    };

    window.openAllCatsModal = function() {
      window.renderSplitAllCats(0);
      const m = document.getElementById('allCatsModal');
      if (m) m.style.display = 'flex';
    };

    // 6. Share active product + Striped Specs Table in Modal
    let _activeModalProdId = null;
    const _prevOpenV31 = window.openProductModal;
    if (typeof _prevOpenV31 === 'function') {
      window.openProductModal = function(id) {
        _activeModalProdId = id;
        _prevOpenV31(id);
        const p = (window.state && Array.isArray(window.state.products)) ? window.state.products.find(x => x.id === id) : null;
        if (!p) return;
        const specsList = document.getElementById('modalSpecsList');
        if (specsList && p.specs) {
          const lines = String(p.specs).split(/\n|\|/).map(s => s.trim()).filter(Boolean);
          if (lines.some(l => l.includes(':'))) {
            specsList.innerHTML = lines.map((l, idx) => {
              const parts = l.split(':');
              const k = parts[0].trim();
              const v = parts.slice(1).join(':').trim();
              return `<div style="display:flex;justify-content:space-between;padding:6px 8px;border-radius:8px;background:${idx % 2 === 0 ? '#f5f5f4' : '#ffffff'};font-size:11.5px;"><span style="color:#78716c;font-weight:700;">${k}</span><span style="color:#1c1917;font-weight:800;">${v}</span></div>`;
            }).join('');
          }
        }
      };
    }

    window._shareActiveProduct = async function() {
      const p = (window.state && Array.isArray(window.state.products)) ? window.state.products.find(x => x.id === _activeModalProdId) : null;
      if (!p) return;
      const fUsd = typeof getDiscountedUsd === 'function' ? getDiscountedUsd(p) : p.priceUsd;
      const priceTxt = typeof formatSyp === 'function' ? `${formatSyp(fUsd)} (${formatUsd(fUsd)})` : `$${fUsd}`;
      const prodUrl = `https://trendab.web.app/?product=${encodeURIComponent(p.id)}`;
      const text = `🛍️ ${p.name}\n💰 السعر: ${priceTxt}\n📦 متجر ${(window.getBrandName ? window.getBrandName() : 'TrendAB')}\n${prodUrl}`;
      if (navigator.share) {
        try {
          if (p.image && navigator.canShare) {
            const ac = typeof AbortController !== 'undefined' ? new AbortController() : null;
            const tm = ac ? setTimeout(() => ac.abort(), 2500) : null;
            const res = await fetch(p.image, ac ? { signal: ac.signal } : undefined).catch(() => null);
            if (tm) clearTimeout(tm);
            if (res && res.ok) {
              const blob = await res.blob();
              const ext = /png/i.test(blob.type) ? 'png' : (/webp/i.test(blob.type) ? 'webp' : 'jpg');
              const file = new File([blob], `TrendAB-${p.id}.${ext}`, { type: blob.type || 'image/jpeg' });
              if (navigator.canShare({ files: [file] })) {
                await navigator.share({ title: p.name, text, files: [file] });
                return;
              }
            }
          }
        } catch (_) {}
        try { await navigator.share({ title: p.name, text }); return; } catch (_) {}
      }
      try {
        await navigator.clipboard.writeText(text);
        if (typeof showToast === 'function') showToast('تم نسخ تفاصيل المنتج للمشاركة ✓');
      } catch (_) {}
    };

    // 7. Back-to-top floating button visibility
    window.addEventListener('scroll', () => {
      const btn = document.getElementById('scrollTopBtn');
      if (!btn) return;
      btn.style.display = window.scrollY > 420 ? 'inline-flex' : 'none';
    }, { passive: true });

    const _prevRenderV32 = window.renderShop;
    if (typeof _prevRenderV32 === 'function') {
      window.renderShop = function() {
        _prevRenderV32();
        if (window._dealsOnlyFilter) {
          const grid = document.getElementById('productGrid');
          if (grid && window.state && Array.isArray(window.state.products)) {
            let shown = 0;
            grid.querySelectorAll('[data-pid]').forEach(el => {
              const p = window.state.products.find(x => x.id === el.getAttribute('data-pid'));
              const hasDisc = p && Number(p.discount || 0) > 0;
              el.style.display = hasDisc ? '' : 'none';
              if (hasDisc) shown++;
            });
            const cntEl = document.getElementById('productCountText') || document.getElementById('shownCount');
            if (cntEl) cntEl.textContent = shown ? `عرض ${shown} منتج بتخفيض` : 'لا توجد تخفيضات حالياً';
          }
        }
      };
    }

    // Re-render on initial load
    if (typeof window.renderCircularStoryCategories === 'function') {
      window.renderCircularStoryCategories();
    }
  })();
;

document.addEventListener('visibilitychange', () => {
      if (!document.hidden && typeof checkStoreVersionAndSync === 'function') {
        checkStoreVersionAndSync();
      }
    });
;

(function(){
      const _origUpd = window.updateBadges;
      function syncHdrCart(){
        const cb = document.getElementById('cartBadge');
        const hb = document.getElementById('hdrCartBadge');
        if (cb && hb) {
          const n = Number(cb.textContent || 0);
          hb.textContent = n;
          hb.style.display = n > 0 ? 'inline-flex' : 'none';
        }
      }
      if (typeof _origUpd === 'function') {
        window.updateBadges = function(){ _origUpd.apply(this, arguments); syncHdrCart(); };
      }
      setTimeout(syncHdrCart, 300);
    })();
;

(function() {
    // A. Replaced by trendab-pro v123 animated placeholder

    // B. Noon-style Accordion Side Menu Drawer
    window.openNoonMenuDrawer = function() {
      const drawer = document.getElementById('noonMenuDrawer');
      const panel = document.getElementById('noonMenuPanel');
      const body = document.getElementById('noonMenuBody');
      if (!drawer || !panel || !body) return;
      const cats = typeof window.getActiveStoryIcons === 'function' ? window.getActiveStoryIcons() : [];
      body.innerHTML = cats.map((c, idx) => {
        const subs = Array.isArray(c.subs) ? c.subs.filter(Boolean) : [];
        const safeAct = String(c.action || 'newest').replace(/'/g, "\\'");
        if (!subs.length) {
          return `
            <div style="border-bottom:1px solid rgba(148,163,184,0.14);">
              <button type="button" onclick="window.closeNoonMenuDrawer(); if(window.handleCustomButton) window.handleCustomButton('${safeAct}');" style="width:100%;display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:#ffffff;border:none;font-size:13.5px;font-weight:800;color:#1c1917;cursor:pointer;">
                <span style="display:inline-flex;align-items:center;gap:10px;"><span style="opacity:0.8;display:inline-flex;">${
                  /وصل|جديد/.test(c.label) ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l1.9 4.5L18.5 9l-4.6 1.5L12 15l-1.9-4.5L5.5 9l4.6-1.5z"/></svg>'
                  : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1"/></svg>'
                }</span><span>${c.label}</span></span>
                <span style="font-size:12px;color:#a8a29e;">‹</span>
              </button>
            </div>`;
        }
        const subLinks = subs.map(s => `
          <button type="button" onclick="window.closeNoonMenuDrawer(); if(window.__setStoreFilter) window.__setStoreFilter('الكل', '${String(s).replace(/'/g, "\\'")}', { dealsOnly: false });" style="display:block;width:100%;text-align:right;padding:9px 24px;font-size:12.5px;font-weight:700;color:#57534e;background:#fafaf9;border:none;border-top:1px solid #f5f5f4;cursor:pointer;">• ${s}</button>
        `).join('');
        return `
          <div style="border-bottom:1px solid #f5f5f4;">
            <button type="button" onclick="const el=document.getElementById('nm_sub_${idx}');const ch=this.querySelector('.nm-chev');const open=el.style.display==='block';el.style.display=open?'none':'block';if(ch)ch.style.transform=open?'rotate(0deg)':'rotate(180deg)';" style="width:100%;display:flex;align-items:center;justify-content:space-between;padding:13px 16px;background:#ffffff;border:none;font-size:13.5px;font-weight:800;color:#1c1917;cursor:pointer;">
              <span style="display:inline-flex;align-items:center;gap:10px;"><span style="opacity:0.8;display:inline-flex;">${
                  /وصل|جديد/.test(c.label) ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l1.9 4.5L18.5 9l-4.6 1.5L12 15l-1.9-4.5L5.5 9l4.6-1.5z"/></svg>'
                  : /تخفيض|عرض/.test(c.label) ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1"/></svg>'
                  : /نسائ/.test(c.label) ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 3h8l-1.5 5L18 21H6l3.5-13L8 3z"/></svg>'
                  : /رجال/.test(c.label) ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>'
                  : /أطفال|اطفال/.test(c.label) ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 6a2 2 0 1 0-2-2c0 1.1.9 2 2 2zm0 0l8 5H4l8-5z"/><path d="M6 13v7h12v-7"/></svg>'
                  : /ساعات|إلكترونيات/.test(c.label) ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="6"/><polyline points="12 9 12 12 14 13"/><path d="M9.5 2.5h5l.5 3.5h-6zM9.5 21.5h5l.5-3.5h-6z"/></svg>'
                  : /أحذية|حقائب/.test(c.label) ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>'
                  : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="7" y="7" width="10" height="13" rx="2"/><path d="M9 7V4h6v3"/><line x1="12" y1="2" x2="12" y2="4"/></svg>'
                }</span><span>${c.label}</span></span>
              <span class="nm-chev" style="font-size:12px;color:#78716c;transition:transform .2s;">⌄</span>
            </button>
            <div id="nm_sub_${idx}" style="display:none;">
              <button type="button" onclick="window.closeNoonMenuDrawer(); if(window.execStoryAction) window.execStoryAction('${safeAct}');" style="display:block;width:100%;text-align:right;padding:9px 24px;font-size:12.5px;font-weight:900;color:#b45309;background:#fffbeb;border:none;border-top:1px solid #fef3c7;cursor:pointer;">عرض كل منتجات ${c.label} ←</button>
              ${subLinks}
            </div>
          </div>`;
      }).join('');
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      drawer.style.display = 'block';
      requestAnimationFrame(() => { requestAnimationFrame(() => { panel.style.transform = 'translateX(0)'; }); });
    };
    window.closeNoonMenuDrawer = function() {
      const drawer = document.getElementById('noonMenuDrawer');
      const panel = document.getElementById('noonMenuPanel');
      if (!drawer || !panel) return;
      panel.style.transform = 'translateX(100%)';
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      setTimeout(() => { drawer.style.display = 'none'; }, 240);
    };
  })();
;

(function() {
      const toggleWaSize = () => {
        const btn = document.getElementById('floatingWaBtn');
        if (!btn) return;
        const doc = document.documentElement;
        const nearBottom = (window.innerHeight + window.scrollY) >= (doc.scrollHeight - 260);
        btn.classList.toggle('wa-expanded', doc.scrollHeight > window.innerHeight + 120 && nearBottom);
      };
      window.addEventListener('scroll', toggleWaSize, { passive: true });
      toggleWaSize();
    })();
;

try { document.documentElement.classList.remove('bushra-preload'); } catch(e) {}
;

(function () {
      'use strict';
      const $ = (id) => document.getElementById(id);
      const PREVIEW = /[?&]preview=1/.test(location.search);
      const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

      let heroSig = '', heroTimer = null, heroResumeTimer = null, heroSnapTimer = null;
      let _domIdx = 1, _multi = false, _slidesLen = 0, _curTx = 0, _swipeMoved = false;

      function calcTx(bar, tr, domIdx) {
        if (!bar || !tr || !tr.children.length) return 0;
        const W = bar.clientWidth || window.innerWidth || 360;
        const ratio = _multi ? (W >= 640 ? 0.84 : 0.80) : (W >= 640 ? 1.0 : 0.92);
        const slideW = Math.round(W * ratio);
        for (let i = 0; i < tr.children.length; i++) {
          tr.children[i].style.flex = '0 0 ' + slideW + 'px';
          tr.children[i].style.width = slideW + 'px';
        }
        const gap = 10;
        const step = slideW + gap;
        const centerOffset = (W - slideW) / 2;
        return centerOffset - domIdx * step;
      }

      function applyTx(bar, tr, domIdx, animate) {
        if (!bar || !tr) return;
        _domIdx = domIdx;
        const tx = calcTx(bar, tr, domIdx);
        _curTx = tx;
        tr.style.transition = animate ? 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
        tr.style.transform = 'translate3d(' + tx + 'px, 0, 0)';
        for (let k = 0; k < tr.children.length; k++) {
          tr.children[k].classList.toggle('is-active', k === domIdx);
        }
        const dots = $('heroSlidesDots');
        if (dots && _slidesLen > 1) {
          const realIdx = ((domIdx - 1) % _slidesLen + _slidesLen) % _slidesLen;
          dots.querySelectorAll('i').forEach((d, k) => d.classList.toggle('on', k === realIdx));
        }
      }

      function heroGo(idx, isDom) {
        const bar = $('heroSlidesBar'), tr = $('heroSlidesTrack');
        if (!bar || !tr || !tr.children.length) return;
        const n = tr.children.length;
        let d = isDom ? idx : (_multi ? idx + 1 : idx);
        d = Math.max(0, Math.min(n - 1, d));
        applyTx(bar, tr, d, true);
        clearTimeout(heroSnapTimer);
        if (_multi) {
          heroSnapTimer = setTimeout(() => {
            if (_domIdx === 0) applyTx(bar, tr, _slidesLen, false);
            else if (_domIdx === _slidesLen + 1) applyTx(bar, tr, 1, false);
          }, 430);
        }
      }

      function renderV93() {
        const bar = $('heroSlidesBar'), track = $('heroSlidesTrack'), dots = $('heroSlidesDots');
        if (!bar || !track || !dots) return;
        const slides = (typeof window.getActiveHeroSlides === 'function') ? window.getActiveHeroSlides() : [];
        if (!slides || !slides.length) return;
        const single = $('singleHeroBannerBox');
        if (single) single.classList.add('hidden');
        bar.classList.remove('hidden');

        const key = JSON.stringify(slides.map(s => [(s.image || '').length, (s.image || '').slice(-24), s.badge || '', s.title || '', s.action || '']));
        if (key === heroSig && bar.classList.contains('hero16x7')) return;
        heroSig = key;

        _slidesLen = slides.length;
        _multi = slides.length > 1;
        bar.removeAttribute('style');
        bar.setAttribute('dir', 'ltr');
        bar.className = 'hero16x7' + (_multi ? '' : ' single-slide');
        track.removeAttribute('style');
        track.className = '';
        track.setAttribute('dir', 'ltr');

        const renderList = _multi ? [slides[slides.length - 1], ...slides, slides[0]] : slides;
        track.innerHTML = renderList.map((s, i) => {
          const b = String(s.badge || '').trim();
          const t = String(s.title || '').trim();
          const u = String(s.sub || '').trim();
          const active = (!_multi && i === 0) || (_multi && i === 1);
          return `<div class="hs${active ? ' is-active' : ''}" dir="rtl" data-action="${esc(s.action || 'all')}"><img src="${s.image}" alt="${esc(t || 'عرض')}" draggable="false" decoding="async">${(b || t || u) ? `<div class="hs-ov">${b ? `<b>${esc(b)}</b>` : ''}${t ? `<h2>${esc(t)}</h2>` : ''}${u ? `<p>${esc(u)}</p>` : ''}</div>` : ''}</div>`;
        }).join('');

        if (dots.parentElement === bar) bar.after(dots);
        dots.className = 'hero-dots';
        dots.removeAttribute('style');
        dots.innerHTML = _multi ? slides.map((_, i) => `<i data-d="${i}" class="${i === 0 ? 'on' : ''}"></i>`).join('') : '';

        applyTx(bar, track, _multi ? 1 : 0, false);
        requestAnimationFrame(() => applyTx(bar, track, _multi ? 1 : 0, false));
        setTimeout(() => applyTx(bar, track, _domIdx, false), 120);

        let isDragging = false, dragAt = 0, startX = 0, startY = 0, startTx = 0, lastDx = 0, axisLock = '';

        const startAuto = () => {
          clearInterval(heroTimer);
          if (!_multi || PREVIEW) return;
          heroTimer = setInterval(() => {
            if (isDragging && (Date.now() - dragAt) < 4000) return;
            isDragging = false;
            if (document.hidden) return;
            heroGo(_domIdx + 1, true);
          }, 6000);
        };

        const resetAuto = () => {
          clearInterval(heroTimer);
          clearTimeout(heroResumeTimer);
          if (!_multi || PREVIEW) return;
          heroResumeTimer = setTimeout(() => {
            isDragging = false;
            if (!document.hidden) heroGo(_domIdx + 1, true);
            startAuto();
          }, 6000);
        };

        const onStart = (cx, cy) => {
          if (!_multi) return;
          clearInterval(heroTimer);
          clearTimeout(heroResumeTimer);
          clearTimeout(heroSnapTimer);
          if (_domIdx === 0) applyTx(bar, track, _slidesLen, false);
          else if (_domIdx === _slidesLen + 1) applyTx(bar, track, 1, false);
          isDragging = true;
          dragAt = Date.now();
          startX = cx; startY = cy; lastDx = 0; axisLock = ''; _swipeMoved = false;
          startTx = _curTx;
          track.style.transition = 'none';
        };

        const onMove = (cx, cy, ev) => {
          if (!isDragging) return;
          const dx = cx - startX, dy = cy - startY;
          if (!axisLock && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
            axisLock = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
            if (axisLock === 'y') {
              isDragging = false;
              resetAuto();
              return;
            }
          }
          if (axisLock === 'y') return;
          if (axisLock === 'x') {
            _swipeMoved = true;
            lastDx = dx;
            if (ev && ev.cancelable) ev.preventDefault();
            track.style.transform = 'translate3d(' + (startTx + dx) + 'px, 0, 0)';
          }
        };

        const onEnd = () => {
          if (!isDragging) return;
          isDragging = false;
          if (axisLock === 'x') {
            if (lastDx < -32) heroGo(_domIdx + 1, true);
            else if (lastDx > 32) heroGo(_domIdx - 1, true);
            else heroGo(_domIdx, true);
          }
          resetAuto();
        };

        track.ontouchstart = (e) => { if (e.touches && e.touches[0]) onStart(e.touches[0].clientX, e.touches[0].clientY); };
        track.ontouchmove = (e) => { if (e.touches && e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY, e); };
        track.ontouchend = onEnd;
        track.ontouchcancel = onEnd;
        track.onmousedown = (e) => { if (e.button === 0) onStart(e.clientX, e.clientY); };
        window.addEventListener('mousemove', (e) => { if (isDragging) onMove(e.clientX, e.clientY, e); });
        window.addEventListener('mouseup', () => { if (isDragging) onEnd(); });

        track.onclick = (ev) => {
          if (_swipeMoved) { _swipeMoved = false; return; }
          const card = ev.target.closest('.hs');
          if (card && typeof window.handleCustomButton === 'function') {
            window.handleCustomButton(card.getAttribute('data-action') || 'all');
          }
        };

        dots.onclick = (e) => {
          const d = e.target.closest('[data-d]');
          if (d) { resetAuto(); heroGo(Number(d.dataset.d), false); }
        };

        clearInterval(heroTimer);
        clearTimeout(heroResumeTimer);
        if (_multi && !PREVIEW) startAuto();
      }

      window.renderHeroSlides = renderV93;
      window.goHeroSlide = heroGo;
      window.addEventListener('resize', () => {
        const b = $('heroSlidesBar'), t = $('heroSlidesTrack');
        if (b && t && t.children.length) applyTx(b, t, _domIdx, false);
      });

      renderV93();
      setTimeout(renderV93, 250);
      setTimeout(renderV93, 900);
    })();
;

(function(){
    if (!('serviceWorker' in navigator)) return;
    var reloaded = false;
    function softReload(){ /* no mid-session reload */ }
    // Avoid reload loop
    try { if (sessionStorage.getItem('sw_reloaded_v121') === '1') return; } catch(e) {}
    navigator.serviceWorker.addEventListener('message', function(ev){
      if (ev && ev.data && ev.data.type === 'SW_UPDATED') {
        var nv = String(ev.data.v || '');
        try {
          if (nv) localStorage.setItem('td_sw_reloaded', nv);
        } catch(_) {}
        softReload();
      }
    });
    navigator.serviceWorker.addEventListener('controllerchange', softReload);
  })();
;

/* TrendAB Pro UX Upgrades v123 — Amazon / Noon / SHEIN / Trendyol / Temu Experience */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var RECENT_SEARCH_KEY = 'trendab_recent_searches_v1';
  var RECENT_VIEW_KEY = 'trendab_recent_viewed_v1';
  var srSortMode = 'relevance';

  var advFilter = {
    minUsd: 0,
    maxUsd: 1000,
    sliderCeilUsd: 100,
    category: 'الكل',
    source: 'all', // 'all' | 'local' | 'global' | 'sale' | 'instock'
    sort: 'newest',
    active: false
  };

  function getLsJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) { return fallback; }
  }
  function setLsJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }


  function getProSettings() {
    var ps = (window.state && window.state.storeConfig && window.state.storeConfig.proSettings) || {};
    return {
      filterEnabled: ps.filterEnabled !== false,
      recentEnabled: ps.recentEnabled !== false,
      upsellEnabled: ps.upsellEnabled !== false,
      flyEnabled: ps.flyEnabled !== false,
      deliveryText: ps.deliveryText || '',
      govEtas: (ps.govEtas && typeof ps.govEtas === 'object') ? ps.govEtas : {},
      trendingWords: (Array.isArray(ps.trendingWords) && ps.trendingWords.length)
        ? ps.trendingWords
        : ['جاكيت', 'عباية', 'ساعات', 'بيجاما', 'فستان', 'طقم']
    };
  }


  function applyCustomGovEta() {
    try {
      var sel = $('govSelect');
      var lbl = $('govEtaLabel');
      if (!sel || !lbl) return;
      var gov = sel.value || 'حلب';
      var ps = getProSettings();
      var custom = ps.govEtas && ps.govEtas[gov];
      if (custom) {
        lbl.textContent = custom + ' 🚚';
      } else if (ps.deliveryText) {
        lbl.textContent = ps.deliveryText + ' 🚚';
      }
    } catch (_) {}
  }

  function getProducts() {
    if (window.state && Array.isArray(window.state.products)) return window.state.products;
    return [];
  }

  function getProductFinalUsd(p) {
    if (!p) return 0;
    try {
      if (typeof getDiscountedUsd === 'function') return Number(getDiscountedUsd(p) || 0);
    } catch (_) {}
    var base = Number(p.priceUsd || 0);
    var disc = Number(p.discount || 0);
    return disc > 0 ? base * (1 - disc / 100) : base;
  }

  function getCurrencyMode() {
    return (window.state && window.state.currency === 'USD') ? 'USD' : 'SYP';
  }

  function fmtPrimary(usd) {
    try {
      if (typeof getDisplayPrice === 'function') return getDisplayPrice(usd).primary;
    } catch (_) {}
    if (getCurrencyMode() === 'USD') return '$' + Number(usd || 0).toFixed(0);
    var rate = (window.state && Number(window.state.exchangeRate)) || 100;
    return Math.round(usd * rate).toLocaleString('en-US') + ' ل.س';
  }

  function fmtOldSyp(usd) {
    try {
      if (typeof formatSypOld === 'function') return formatSypOld(usd);
    } catch (_) {}
    var rate = (window.state && Number(window.state.exchangeRate)) || 100;
    return '(' + Math.round(usd * rate * 100).toLocaleString('en-US') + ' ل.س قديمة)';
  }

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }


  var CONCEPT_GROUPS = [
    ['لبس', 'ملابس', 'ثياب', 'تياب', 'اواعي', 'أواعي', 'ازياء', 'أزياء', 'clothes', 'clothing', 'fashion', 'wear', 'outfit', 'نسائي', 'رجالي', 'أطفال', 'بيجاما', 'سالوبيت', 'جاكيت', 'عباي', 'فستان', 'طقم', 'بلوز', 'بنطلون', 'هودي', 'تريننغ', 'تريكو', 'مخمل'],
    ['الكترونيات', 'إلكترونيات', 'اجهزة', 'أجهزة', 'electronics', 'tech', 'gadgets', 'ساعة', 'سماعة', 'شاحن', 'موبايل', 'هاتف', 'ذكية', 'سمارت', 'watch', 'smartwatch', 'earbuds'],
    ['ساعة', 'ساعات', 'ساعه', 'watch', 'watches', 'wristwatch', 'timepiece'],
    ['ذكية', 'ذكي', 'سمارت', 'smart', 'smartwatch'],
    ['ساعة ذكية', 'ساعات ذكية', 'smartwatch', 'smart watch', 'btalk'],
    ['سماعة', 'سماعات', 'سماعه', 'ايربودز', 'هيدفون', 'earbuds', 'earphones', 'headphones', 'headset', 'airpods', 'buds', 'tws'],
    ['شاحن', 'شواحن', 'ادابتر', 'أدابتر', 'charger', 'charging', 'adapter'],
    ['باور بانك', 'بنك طاقة', 'شاحن متنقل', 'powerbank', 'power bank'],
    ['كابل', 'كيبل', 'وصلة', 'سلك', 'cable', 'cord', 'wire', 'usb', 'type-c'],
    ['موبايل', 'جوال', 'هاتف', 'تلفون', 'تليفون', 'phone', 'smartphone', 'mobile'],
    ['كفر', 'جراب', 'حافظة', 'غطاء', 'case', 'cover', 'bumper', 'sleeve'],
    ['شاشة', 'اسكرين', 'لصقة', 'screen', 'protector', 'glass'],
    ['حامل', 'ستاند', 'قاعدة', 'stand', 'holder', 'mount'],
    ['سبيكر', 'مكبر صوت', 'speaker', 'soundbar'],
    ['بلوتوث', 'لاسلكي', 'وايرلس', 'bluetooth', 'wireless'],
    ['مقاوم للماء', 'ضد الماء', 'waterproof', 'water resistant'],
    ['لابتوب', 'لاب توب', 'كمبيوتر', 'laptop', 'notebook', 'computer', 'pc'],
    ['كيبورد', 'لوحة مفاتيح', 'keyboard'],
    ['ماوس', 'فأرة', 'mouse'],
    ['كاميرا', 'كميرا', 'camera', 'webcam'],
    ['اضاءة', 'إضاءة', 'لمبة', 'ضوء', 'light', 'lamp', 'led'],
    ['أوميغا', 'اوميجا', 'أوميجا', 'اوميغا', 'omega', 'fish oil', 'زيت السمك'],
    ['فيتامين', 'فيتامينات', 'مالتي فيتامين', 'vitamin', 'vitamins', 'multivitamin'],
    ['مكمل', 'مكملات', 'غذائي', 'supplement', 'supplements', 'nutrition'],
    ['كولاجين', 'collagen'],
    ['مغنيسيوم', 'ماغنيسيوم', 'magnesium'],
    ['زنك', 'zinc'],
    ['حديد', 'iron'],
    ['كالسيوم', 'calcium'],
    ['بروتين', 'protein', 'whey'],
    ['كرياتين', 'creatine'],
    ['عطر', 'عطور', 'برفان', 'بارفان', 'perfume', 'parfum', 'fragrance', 'cologne', 'mist'],
    ['كريم', 'مرطب', 'لوشن', 'cream', 'moisturizer', 'lotion', 'balm'],
    ['سيروم', 'serum'],
    ['غسول', 'منظف', 'cleanser', 'face wash'],
    ['واقي شمس', 'صن بلوك', 'sunscreen', 'sunblock', 'spf'],
    ['مكياج', 'ميك اب', 'تجميل', 'makeup', 'cosmetics'],
    ['روج', 'أحمر شفاه', 'حمرة', 'lipstick', 'lip gloss'],
    ['ماسكارا', 'مسكرة', 'mascara'],
    ['كحل', 'ايلاينر', 'eyeliner'],
    ['فاونديشن', 'كريم أساس', 'foundation'],
    ['ماسك', 'قناع', 'mask'],
    ['شامبو', 'shampoo'],
    ['بلسم', 'conditioner'],
    ['مجفف شعر', 'سشوار', 'hair dryer'],
    ['مكواة شعر', 'فير', 'straightener', 'curler'],
    ['فستان', 'فساتين', 'دريس', 'dress', 'gown', 'maxi'],
    ['عباية', 'عبايات', 'عباءة', 'abaya', 'kaftan', 'قفطان'],
    ['حجاب', 'شال', 'طرحة', 'ايشارب', 'hijab', 'scarf', 'shawl'],
    ['جاكيت', 'معطف', 'سترة', 'بالطو', 'كوت', 'jacket', 'coat', 'blazer', 'parka', 'trench'],
    ['هودي', 'سويتشيرت', 'بلوفر', 'كنزة', 'hoodie', 'sweatshirt', 'pullover', 'sweater'],
    ['قميص', 'شيميز', 'بلوزة', 'توب', 'shirt', 'blouse', 'top'],
    ['تيشيرت', 'تي شيرت', 'بولو', 'tshirt', 't-shirt', 'tee', 'polo'],
    ['بنطلون', 'بنطال', 'سروال', 'جينز', 'ليجنز', 'pants', 'trousers', 'jeans', 'denim', 'leggings', 'joggers'],
    ['تنورة', 'جيبة', 'skirt'],
    ['شورت', 'shorts'],
    ['بيجاما', 'بيجامة', 'بجامة', 'منامة', 'نوم', 'pajama', 'pyjama', 'sleepwear', 'loungewear'],
    ['طقم', 'بدلة', 'كابلز', 'مزدوج', 'set', 'suit', 'outfit', 'couple', 'couples', 'matching'],
    ['رياضي', 'سبورت', 'رياضة', 'sport', 'sports', 'athletic', 'gym', 'fitness', 'activewear'],
    ['حذاء', 'أحذية', 'احذية', 'جزمة', 'شوز', 'بوت', 'كعب', 'صندل', 'شبشب', 'سليبر', 'shoes', 'shoe', 'sneakers', 'boots', 'heels', 'sandals', 'slippers'],
    ['حقيبة', 'حقائب', 'شنطة', 'شنط', 'باك باك', 'bag', 'bags', 'handbag', 'backpack', 'tote', 'crossbody', 'purse', 'wallet', 'محفظة', 'جزدان'],
    ['نظارة', 'نظارات', 'شمسية', 'glasses', 'sunglasses', 'eyewear'],
    ['خاتم', 'اسوارة', 'سوار', 'عقد', 'سلسال', 'قلادة', 'حلق', 'قرط', 'مجوهرات', 'اكسسوار', 'ring', 'bracelet', 'necklace', 'earrings', 'jewelry', 'accessories'],
    ['حزام', 'قشاط', 'belt'],
    ['قبعة', 'طاقية', 'كاب', 'hat', 'cap', 'beanie'],
    ['نسائي', 'نساء', 'حريمي', 'بناتي', 'ستاتي', 'women', 'woman', 'ladies', 'female', 'girls'],
    ['رجالي', 'رجال', 'شبابي', 'ولادي', 'men', 'man', 'mens', 'male', 'boys'],
    ['أطفال', 'اطفال', 'طفل', 'بيبي', 'مواليد', 'kids', 'kid', 'children', 'baby', 'toddler'],
    ['شتوي', 'شتاء', 'دافئ', 'فرو', 'صوف', 'winter', 'warm', 'fleece', 'wool', 'fur', 'thermal'],
    ['صيفي', 'صيف', 'خفيف', 'قطن', 'كتان', 'summer', 'lightweight', 'cotton', 'linen'],
    ['كاجوال', 'يومي', 'عملي', 'casual', 'daily'],
    ['رسمي', 'سهرة', 'مناسبات', 'formal', 'evening', 'party', 'elegant'],
    ['جلد', 'جلدي', 'leather'],
    ['مخمل', 'قطيفة', 'velvet'],
    ['حرير', 'ساتان', 'silk', 'satin'],
    ['أسود', 'اسود', 'سوداء', 'black'],
    ['أبيض', 'ابيض', 'بيضاء', 'white'],
    ['أحمر', 'احمر', 'حمراء', 'red'],
    ['أزرق', 'ازرق', 'زرقاء', 'كحلي', 'سماوي', 'blue', 'navy', 'sky'],
    ['أخضر', 'اخضر', 'خضراء', 'زيتي', 'green', 'olive'],
    ['أصفر', 'اصفر', 'صفراء', 'yellow'],
    ['وردي', 'زهري', 'بينك', 'pink', 'rose'],
    ['بنفسجي', 'موف', 'purple', 'violet', 'lavender'],
    ['بني', 'قهوة', 'عسلي', 'جملي', 'brown', 'camel', 'coffee'],
    ['بيج', 'سكري', 'كريمي', 'beige', 'cream', 'ivory'],
    ['رمادي', 'رصاصي', 'سكني', 'فضي', 'gray', 'grey', 'silver'],
    ['ذهبي', 'دهبي', 'gold', 'golden'],
    ['برتقالي', 'orange'],
    ['برو', 'pro'],
    ['ماكس', 'max'],
    ['ألترا', 'الترا', 'ultra'],
    ['بلس', 'بلاس', 'plus'],
    ['ميني', 'mini'],
    ['لايت', 'lite']
  ];

  var BILINGUAL_ALIASES = (function () {
    var map = {};
    CONCEPT_GROUPS.forEach(function (grp) {
      var normGrp = grp.map(function (t) { return t.toLowerCase(); });
      normGrp.forEach(function (term) {
        if (!map[term]) map[term] = [];
        normGrp.forEach(function (other) {
          if (other !== term && map[term].indexOf(other) === -1) map[term].push(other);
        });
      });
    });
    return map;
  })();

  function normSimpleAr(s) {
    return String(s || '').toLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه');
  }

  function toPhoneticVariants(tok) {
    var map = {
      'أ':'a','إ':'a','آ':'a','ا':'a','ى':'i','ة':'t','ب':'b','پ':'b','ت':'t','ث':'s',
      'ج':'j','ح':'h','خ':'k','د':'d','ذ':'z','ر':'r','ز':'z','س':'s','ش':'sh','ص':'s',
      'ض':'d','ط':'t','ظ':'z','ع':'a','غ':'j','ف':'f','ڤ':'f','ق':'k','ك':'k','گ':'j',
      'ل':'l','م':'m','ن':'n','ه':'h','و':'w','ؤ':'w','ي':'y','ئ':'y'
    };
    var s = String(tok || '').toLowerCase().replace(/[\u064B-\u065F\u0670]/g, '');
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      out += map[ch] !== undefined ? map[ch] : ch;
    }
    function buildSkel(base) {
      return base
        .replace(/ph/g, 'f').replace(/gh/g, 'j').replace(/kh/g, 'k')
        .replace(/ch/g, 'sh').replace(/zh/g, 'j').replace(/th/g, 't')
        .replace(/c([eiy])/g, 's$1').replace(/[cq]/g, 'k')
        .replace(/[p]/g, 'b').replace(/[v]/g, 'f').replace(/[g]/g, 'j')
        .replace(/([a-z0-9])\1+/g, '$1')
        .replace(/([a-z])w(?=[aeiou]|$)/g, '$1w')
        .replace(/[aeiouyw]/g, '')
        .replace(/[^a-z0-9]/g, '');
    }
    var variants = [];
    // Variant 1: x -> sh (e.g. xiaomi -> شاومي)
    var v1 = buildSkel(out.replace(/^x/, 'sh').replace(/x/g, 'ks'));
    if (v1) variants.push(v1);
    // Variant 2: x -> ks (e.g. max -> ماكس, galaxy -> جالاكسي)
    var v2 = buildSkel(out.replace(/x/g, 'ks'));
    if (v2 && variants.indexOf(v2) === -1) variants.push(v2);
    // Variant 3: keep w/y at start or as consonant (e.g. huawei -> هواوي, watch -> واتش)
    var v3 = out
      .replace(/ph/g, 'f').replace(/gh/g, 'j').replace(/kh/g, 'k')
      .replace(/ch/g, 'sh').replace(/c([eiy])/g, 's$1').replace(/[cq]/g, 'k')
      .replace(/[p]/g, 'b').replace(/[v]/g, 'f').replace(/[g]/g, 'j')
      .replace(/^x/, 'sh').replace(/x/g, 'ks')
      .replace(/[aeiouy]/g, '')
      .replace(/[^a-z0-9]/g, '')
      .replace(/(.)\1+/g, '$1');
    if (v3 && variants.indexOf(v3) === -1) variants.push(v3);
    return variants;
  }

  function editDist1(a, b) {
    if (a === b) return true;
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > 1) return false;
    var i = 0, j = 0, diffs = 0;
    while (i < la && j < lb) {
      if (a[i] === b[j]) { i++; j++; }
      else {
        if (++diffs > 1) return false;
        if (la > lb) i++;
        else if (lb > la) j++;
        else { i++; j++; }
      }
    }
    if (i < la || j < lb) diffs++;
    return diffs <= 1;
  }

  function phoneticWordMatch(qTok, hWords) {
    var qVars = toPhoneticVariants(qTok).filter(function (v) { return v.length >= 2; });
    if (!qVars.length) return false;
    for (var i = 0; i < hWords.length; i++) {
      var hw = hWords[i];
      var hVars = toPhoneticVariants(hw).filter(function (v) { return v.length >= 2; });
      for (var qi = 0; qi < qVars.length; qi++) {
        var qs = qVars[qi];
        for (var hi = 0; hi < hVars.length; hi++) {
          var hs = hVars[hi];
          if (qs === hs) return true;
          if (qs.length === 2) {
            if (hs.length <= 3 && hs.indexOf(qs) === 0) return true;
          } else {
            // qs.length >= 3 — أوسع قليلاً لتهجئة الأسماء الأجنبية بالعربي
            if (hs.indexOf(qs) === 0 || (hs.length >= 3 && qs.indexOf(hs) === 0)) return true;
            if (qs.length >= 3 && hs.indexOf(qs) !== -1) return true;
            if (qs.length >= 3 && hs.length >= 3 && editDist1(qs, hs)) return true;
          }
        }
      }
    }
    return false;
  }

  function bilingualScoreText(haystack, query) {
    var hRaw = String(haystack || '').toLowerCase();
    var hNorm = normSimpleAr(hRaw);
    var qRaw = String(query || '').trim().toLowerCase();
    var qNorm = normSimpleAr(qRaw);
    if (!qNorm) return 1;
    if (hRaw.indexOf(qRaw) !== -1 || hNorm.indexOf(qNorm) !== -1) return 100;

    // Multi-word phrase alias check (e.g. "ساعة ذكية" -> "smartwatch" / "smart watch")
    var phraseAliases = BILINGUAL_ALIASES[qRaw] || BILINGUAL_ALIASES[qNorm];
    if (phraseAliases && phraseAliases.some(function (al) { return hNorm.indexOf(normSimpleAr(al)) !== -1; })) {
      return 85;
    }

    var qTokens = qRaw.split(/[\s\-_,/]+/).filter(Boolean);
    var hWords = hRaw.split(/[\s\-_,/]+/).filter(Boolean);
    // Add adjacent 2-word compounds so "smartwatch" <-> "smart watch" or "ساعة ذكية"
    var hCompounds = hWords.slice();
    for (var i = 0; i < hWords.length - 1; i++) {
      hCompounds.push(hWords[i] + hWords[i + 1]);
    }

    var totalScore = 0;
    for (var t = 0; t < qTokens.length; t++) {
      var qt = qTokens[t];
      var qtNorm = normSimpleAr(qt);
      if (hRaw.indexOf(qt) !== -1 || hNorm.indexOf(qtNorm) !== -1) {
        totalScore += 30;
        continue;
      }
      var aliases = BILINGUAL_ALIASES[qt] || BILINGUAL_ALIASES[qtNorm];
      if (aliases && aliases.some(function (al) {
        var alN = normSimpleAr(al);
        return hNorm.indexOf(alN) !== -1;
      })) {
        totalScore += 22;
        continue;
      }
      if (phoneticWordMatch(qt, hCompounds)) {
        totalScore += 18;
        continue;
      }
      return 0;
    }
    return totalScore || 1;
  }

  function bilingualMatchesText(haystack, query) {
    return bilingualScoreText(haystack, query) > 0;
  }
  window.__bilingualMatchesText = bilingualMatchesText;
  window.__bilingualScoreText = bilingualScoreText;

  // تعزيز ديناميكي: كل منتج جديد يوسّع قاموس البحث تلقائياً (اسم/ماركة عربي+إنجليزي)
  window.__trendABRebuildSearchFromCatalog = function () {
    try {
      var products = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
      products.forEach(function (p) {
        if (!p) return;
        var terms = [p.name, p.nameEn, p.nameAr, p.brand, p.brandEn, p.brandAr]
          .filter(Boolean).map(function (x) { return String(x).toLowerCase().trim(); });
        terms.forEach(function (term) {
          if (!term || term.length < 2) return;
          var parts = term.split(/[\s\-_/]+/).filter(function (t) { return t.length >= 2; });
          var group = [term].concat(parts);
          group.forEach(function (a) {
            if (!BILINGUAL_ALIASES[a]) BILINGUAL_ALIASES[a] = [];
            group.forEach(function (b) {
              if (a !== b && BILINGUAL_ALIASES[a].indexOf(b) === -1) BILINGUAL_ALIASES[a].push(b);
            });
          });
        });
      });
    } catch (e) {}
  };
  // أعد البناء عند كل بحث وبعد مزامنة المنتجات
  var _prevBilingual = window.__bilingualMatchesText;
  window.__bilingualMatchesText = function (haystack, query) {
    try { window.__trendABRebuildSearchFromCatalog(); } catch (e) {}
    return _prevBilingual(haystack, query);
  };


  function getSearchMatches(query) {
    var q = String(query || '').trim().toLowerCase();
    var prods = getProducts();
    if (!q) return [];
    return prods.map(function (p) {
      if (!p) return null;
      var primary = [p.name, p.brand, p.category, p.subCategory].join(' ');
      var secondary = [p.desc, Array.isArray(p.specs) ? p.specs.join(' ') : p.specs, (p.colors || []).join(' ')].join(' ');
      var scPrimary = bilingualScoreText(primary, q);
      var scAll = scPrimary > 0 ? scPrimary * 2 : bilingualScoreText(primary + ' ' + secondary, q);
      return scAll > 0 ? { p: p, score: scAll } : null;
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score; }).map(function (x) { return x.p; });
  }

  function saveSearchTerm(term) {
    var t = String(term || '').trim();
    if (t.length < 2) return;
    var list = getLsJson(RECENT_SEARCH_KEY, []);
    list = [t].concat(list.filter(function (x) { return x !== t; })).slice(0, 6);
    setLsJson(RECENT_SEARCH_KEY, list);
  }

  /* =========================================================
     1) ANIMATED ROTATING PLACEHOLDER (Strictly Inside Input Box)
     ========================================================= */
  function initAnimatedSearchPlaceholder() {
    var input = $('searchInput');
    if (!input) return;
    var wrap = input.parentElement;
    if (!wrap) return;

    // Ensure wrap is strictly positioned around the input
    wrap.style.position = 'relative';
    input.setAttribute('placeholder', '');

    var oldPh = $('trendabAnimPlaceholder');
    if (oldPh) oldPh.remove();

    var phEl = document.createElement('span');
    phEl.id = 'trendabAnimPlaceholder';
    phEl.className = 'trendab-anim-ph';
    phEl.textContent = 'ابحث في تريند أَب...';
    wrap.appendChild(phEl);

    var idx = 0;
    function getList() {
      var base = [
        'ابحث في تريند أَب...',
        'ابحث عن عباية أو فستان...',
        'ابحث عن جاكيت جلد...',
        'ابحث في التخفيضات 🔥...',
        'ابحث عن ساعات وإلكترونيات...'
      ];
      var prods = getProducts();
      if (prods.length) {
        var prodHints = prods.slice(0, 5).map(function (p) {
          var nm = String(p.name || '').trim();
          if (nm.length > 22) nm = nm.slice(0, 22) + '…';
          return 'ابحث عن: ' + nm;
        });
        return ['ابحث في تريند أَب...'].concat(prodHints).concat(base.slice(1));
      }
      return base;
    }

    function syncVisibility() {
      var hide = Boolean(input.value && input.value.length > 0) || document.activeElement === input;
      phEl.classList.toggle('is-hidden', hide);
    }

    input.addEventListener('focus', syncVisibility);
    input.addEventListener('blur', syncVisibility);
    input.addEventListener('input', syncVisibility);
    syncVisibility();

    if (window.__trendabPhTimer) clearInterval(window.__trendabPhTimer);
    window.__trendabPhTimer = setInterval(function () {
      if (!document.body.contains(input)) return;
      input.setAttribute('placeholder', '');
      if (input.value || document.activeElement === input) return;
      var list = getList();
      idx = (idx + 1) % list.length;
      phEl.classList.add('is-leaving');
      setTimeout(function () {
        phEl.textContent = list[idx];
        phEl.classList.remove('is-leaving');
        phEl.classList.add('is-entering');
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            phEl.classList.remove('is-entering');
          });
        });
      }, 220);
    }, 3000);
  }

  /* =========================================================
     2) FULL-SCREEN SEARCH RESULTS VIEW + DIRECT PRODUCT OPEN
     ========================================================= */
  function ensureSearchResultsModal() {
    var modal = $('trendabSearchResultsModal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'trendabSearchResultsModal';
    modal.className = 'trendab-sr-modal hidden';
    modal.setAttribute('dir', 'rtl');
    modal.innerHTML =
      '<div class="tsr-backdrop"></div>' +
      '<div class="tsr-sheet">' +
        '<div class="tsr-header">' +
          '<button type="button" id="tsrCloseBtn" class="tsr-back-btn" aria-label="رجوع">✕</button>' +
          '<div class="tsr-input-wrap">' +
            '<input id="tsrInput" type="search" enterkeyhint="search" placeholder="ابحث في تريند أَب..." class="tsr-input" />' +
            '<button type="button" id="tsrGoBtn" class="tsr-go-btn" aria-label="بحث">🔍</button>' +
          '</div>' +
        '</div>' +
        '<div class="tsr-meta-bar">' +
          '<span id="tsrCountLabel" class="tsr-count"></span>' +
          '<div class="tsr-sort-pills no-scrollbar">' +
            '<button type="button" class="tsr-pill active" data-srsort="relevance">الأكثر صلة</button>' +
            '<button type="button" class="tsr-pill" data-srsort="price_asc">الأقل سعراً</button>' +
            '<button type="button" class="tsr-pill" data-srsort="price_desc">الأعلى سعراً</button>' +
            '<button type="button" class="tsr-pill" data-srsort="sale">تخفيضات 🔥</button>' +
          '</div>' +
        '</div>' +
        '<div id="tsrGrid" class="tsr-grid"></div>' +
      '</div>';

    document.body.appendChild(modal);

    $('tsrCloseBtn').addEventListener('click', closeSearchResultsModal);
    modal.querySelector('.tsr-backdrop').addEventListener('click', closeSearchResultsModal);

    var tsrInput = $('tsrInput');
    $('tsrGoBtn').addEventListener('click', function () {
      var q = tsrInput.value || '';
      if ($('searchInput')) $('searchInput').value = q;
      renderSearchResultsModal(q);
    });
    tsrInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        var q = tsrInput.value || '';
        if ($('searchInput')) $('searchInput').value = q;
        saveSearchTerm(q);
        renderSearchResultsModal(q);
      }
    });

    modal.querySelectorAll('.tsr-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        srSortMode = btn.getAttribute('data-srsort') || 'relevance';
        modal.querySelectorAll('.tsr-pill').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        if (window._tsrInFilterMode || (!String(tsrInput.value || '').trim() && advFilter.active)) renderFilteredResultsModal();
        else renderSearchResultsModal(tsrInput.value || '');
      });
    });

    return modal;
  }

  function closeSearchResultsModal() {
    var modal = $('trendabSearchResultsModal');
    if (modal) modal.classList.add('hidden');
    var si = $('searchInput');
    if (si && si.value) si.value = '';
    if (typeof searchQuery !== 'undefined') searchQuery = '';
    if (typeof window.goHomeView === 'function' && (!window._quickFilter || window._quickFilter === 'all') && (typeof activeCategory === 'undefined' || activeCategory === 'الكل')) {
      window.goHomeView();
    } else if (typeof window.renderShop === 'function') {
      window.renderShop();
    }
  }

  function renderSearchResultsModal(query) {
    var q0 = String(query || '').trim();
    // كلمة بحث فارغة + تصفية فعّالة ← نعرض نتائج التصفية بدل «0 منتج»
    if (!q0 && (window._tsrInFilterMode || advFilter.active)) { renderFilteredResultsModal(); return; }
    window._tsrInFilterMode = false;
    var modal = ensureSearchResultsModal();
    var q = q0;
    if ($('tsrInput')) $('tsrInput').value = q;

    // كلمة فارغة بلا تصفية ← نعرض كل المنتجات (تصفّح) بدل صفحة فارغة
    var matches = (q ? getSearchMatches(q) : getProducts().filter(Boolean)).slice();
    if (srSortMode === 'sale') {
      matches = matches.filter(function (p) { return Number(p.discount || 0) > 0; });
    } else if (srSortMode === 'price_asc') {
      matches.sort(function (a, b) { return getProductFinalUsd(a) - getProductFinalUsd(b); });
    } else if (srSortMode === 'price_desc') {
      matches.sort(function (a, b) { return getProductFinalUsd(b) - getProductFinalUsd(a); });
    }

    $('tsrCountLabel').textContent = q ? ('نتائج «' + q + '» (' + matches.length + ' منتج)') : ('كل المنتجات (' + matches.length + ' منتج)');
    var grid = $('tsrGrid');

    if (!matches.length) {
      var suggestions = ['جاكيت', 'عباية', 'ساعات', 'بيجاما', 'فستان'];
      grid.innerHTML =
        '<div class="tsr-empty">' +
          '<div class="tsr-empty-icon">🔍</div>' +
          '<div class="tsr-empty-title">لم نجد منتجات مطابقة لـ «' + escHtml(q) + '»</div>' +
          '<div class="tsr-empty-sub">جرّب البحث بإحدى الكلمات الشائعة:</div>' +
          '<div class="tsr-empty-chips">' +
            suggestions.map(function (s) {
              return '<button type="button" class="ts-chip ts-chip-hot" data-tsrsug="' + escHtml(s) + '">' + escHtml(s) + '</button>';
            }).join('') +
          '</div>' +
        '</div>';
      grid.querySelectorAll('[data-tsrsug]').forEach(function (b) {
        b.addEventListener('click', function () {
          var term = b.getAttribute('data-tsrsug');
          if ($('searchInput')) $('searchInput').value = term;
          renderSearchResultsModal(term);
        });
      });
    } else {
      grid.innerHTML = '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:12px 14px 28px;align-items:stretch;">' + matches.map(function (p) {
        var disc = Number(p.discount || 0);
        var fUsd = getProductFinalUsd(p);
        return '<div class="tsr-card" data-srpid="' + escHtml(p.id) + '">' +
          '<div class="tsr-img-wrap">' +
            '<img src="' + escHtml(p.image || '') + '" alt="' + escHtml(p.name) + '" loading="lazy" />' +
            (disc > 0 ? '<span class="trendab-disc-badge">-' + disc + '%</span>' : '') +
          '</div>' +
          '<div class="tsr-card-body">' +
            '<div class="tsr-cat">' + escHtml(p.category || '') + '</div>' +
            '<div class="tsr-name">' + escHtml(p.name) + '</div>' +
            '<div class="tsr-price-row">' +
              '<span class="tsr-price">' + escHtml(fmtPrimary(fUsd)) + '</span>' +
              '' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join('') + '</div>';

      grid.querySelectorAll('.tsr-card').forEach(function (card) {
        card.addEventListener('click', function (e) {
          if (e.target.closest('[data-sradd]')) return;
          var pid = card.getAttribute('data-srpid');
          closeSearchResultsModal();
          if (typeof openProductModal === 'function') openProductModal(pid);
        });
      });
      grid.querySelectorAll('[data-sradd]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          var pid = btn.getAttribute('data-sradd');
          var prod = getProducts().find(function (x) { return String(x.id) === String(pid); });
          if (prod && typeof addToCart === 'function') {
            addToCart(prod, (prod.sizes && prod.sizes[0]) || 'M');
            btn.textContent = '✓ أُضيف';
            setTimeout(function () { btn.textContent = '+ للسلة'; }, 1200);
          }
        });
      });
    }

    modal.classList.remove('hidden');
  }


  function renderFilteredResultsModal() {
    window._tsrInFilterMode = true;
    var modal = ensureSearchResultsModal();
    if ($('tsrInput')) $('tsrInput').value = '';

    var matches = getAdvFilteredProducts().slice();
    var activeSort = advFilter.sort || 'newest';
    if (srSortMode === 'sale' || activeSort === 'deals') {
      matches = matches.filter(function (p) { return Number(p.discount || 0) > 0; });
    } else if (srSortMode === 'price_asc' || activeSort === 'price_asc') {
      matches.sort(function (a, b) { return getProductFinalUsd(a) - getProductFinalUsd(b); });
    } else if (srSortMode === 'price_desc' || activeSort === 'price_desc') {
      matches.sort(function (a, b) { return getProductFinalUsd(b) - getProductFinalUsd(a); });
    }

    var rangeTxt = fmtPrimary(advFilter.minUsd) + ' – ' + fmtPrimary(advFilter.maxUsd);
    $('tsrCountLabel').innerHTML =
      '<span>نتائج التصفية (' + matches.length + ' منتج) · ' + escHtml(rangeTxt) + '</span> ' +
      '<button type="button" id="tsrEditFilterBtn" style="margin-inline-start:8px;padding:3px 9px;border-radius:9999px;background:#ecfdf5;color:#0f766e;border:1px solid #0f766e;font-size:11px;font-weight:800;cursor:pointer;">🎛️ تعديل التصفية</button>';

    var editBtn = $('tsrEditFilterBtn');
    if (editBtn) {
      editBtn.addEventListener('click', function () {
        closeSearchResultsModal();
        openFilterDrawer();
      });
    }

    var grid = $('tsrGrid');
    if (!matches.length) {
      grid.innerHTML =
        '<div class="tsr-empty">' +
          '<div class="tsr-empty-icon">🎛️</div>' +
          '<div class="tsr-empty-title">لا توجد منتجات ضمن هذا النطاق</div>' +
          '<div class="tsr-empty-sub">جرّب توسيع نطاق السعر أو تغيير القسم</div>' +
          '<div class="tsr-empty-chips">' +
            '<button type="button" id="tsrReopenFilter" class="ts-chip ts-chip-hot">تعديل التصفية</button>' +
          '</div>' +
        '</div>';
      var ro = $('tsrReopenFilter');
      if (ro) ro.addEventListener('click', function () { closeSearchResultsModal(); openFilterDrawer(); });
    } else {
      grid.innerHTML = '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:12px 14px 28px;align-items:stretch;">' + matches.map(function (p) {
        var disc = Number(p.discount || 0);
        var fUsd = getProductFinalUsd(p);
        var oldSypHtml = (getCurrencyMode() === 'SYP')
          ? '<div style="font-size:10px;color:#78716c;font-weight:700;">' + escHtml(fmtOldSyp(fUsd)) + '</div>'
          : '';
        return '<div class="tsr-card" style="display:flex;flex-direction:column;background:#ffffff;border:1px solid #e7e5e4;border-radius:16px;overflow:hidden;cursor:pointer;" data-srpid="' + escHtml(p.id) + '">' +
          '<div class="tsr-img-wrap" style="width:100%;height:170px;position:relative;flex-shrink:0;background:#f5f5f4;overflow:hidden;">' +
            '<img src="' + escHtml(p.image || '') + '" alt="' + escHtml(p.name) + '" loading="eager" style="width:100%;height:100%;object-fit:cover;display:block;" />' +
            (disc > 0 ? '<span class="trendab-disc-badge">-' + disc + '%</span>' : '') +
          '</div>' +
          '<div class="tsr-card-body" style="padding:9px 10px 11px;display:flex;flex-direction:column;gap:4px;flex:1;justify-content:space-between;background:#ffffff;">' +
            '<div class="tsr-cat" style="font-size:10px;font-weight:800;color:#0f766e;">' + escHtml(p.category || '') + '</div>' +
            '<div class="tsr-name" style="font-size:12px;font-weight:800;color:#1c1917;line-height:1.35;">' + escHtml(p.name) + '</div>' +
            '<div style="padding-top:2px;"><span class="tsr-price" style="font-size:13.5px;font-weight:900;color:#b45309;">' + escHtml(fmtPrimary(fUsd)) + '</span>' + oldSypHtml + '</div>' +
          '</div>' +
        '</div>';
      }).join('') + '</div>';

      grid.querySelectorAll('.tsr-card').forEach(function (card) {
        card.addEventListener('click', function (e) {
          if (e.target.closest('[data-sradd]')) return;
          var pid = card.getAttribute('data-srpid');
          closeSearchResultsModal();
          if (typeof openProductModal === 'function') openProductModal(pid);
        });
      });
      grid.querySelectorAll('[data-sradd]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          var pid = btn.getAttribute('data-sradd');
          var prod = getProducts().find(function (x) { return String(x.id) === String(pid); });
          if (prod && typeof addToCart === 'function') {
            addToCart(prod, (prod.sizes && prod.sizes[0]) || 'M');
            btn.textContent = '✓ أُضيف';
            setTimeout(function () { btn.textContent = '+ للسلة'; }, 1200);
          }
        });
      });
    }

    modal.classList.remove('hidden');
  }

  function handleProSearchSubmit() {
    var input = $('searchInput');
    var q = input ? String(input.value || '').trim() : '';
    var dd = $('trendabSearchDropdown');
    if (dd) dd.classList.add('hidden');
    if (!q) {
      if (typeof goToStoreHome === 'function') goToStoreHome();
      return;
    }
    saveSearchTerm(q);
    renderSearchResultsModal(q);
  }

  /* =========================================================
     3) SMART LIVE SEARCH DROPDOWN (Amazon / Noon / Trendyol)
     ========================================================= */
  function initSmartSearch() {
    var input = $('searchInput');
    if (!input) return;
    var wrap = input.parentElement;
    if (!wrap) return;
    wrap.style.position = 'relative';
    input.setAttribute('enterkeyhint', 'search');

    var oldDd = $('trendabSearchDropdown');
    if (oldDd) oldDd.remove();

    var dd = document.createElement('div');
    dd.id = 'trendabSearchDropdown';
    dd.className = 'trendab-search-dd hidden';
    wrap.appendChild(dd);

    var TRENDING = getProSettings().trendingWords;

    function renderDropdown() {
      var q = String(input.value || '').trim().toLowerCase();

      if (!q) {
        var recent = getLsJson(RECENT_SEARCH_KEY, []);
        var html = '';
        if (recent.length) {
          html += '<div class="ts-sec"><div class="ts-sec-hdr"><span>عمليات البحث الأخيرة</span><button type="button" id="tsClearRecent" class="ts-clear-btn">مسح</button></div><div class="ts-chips">';
          recent.forEach(function (term) {
            html += '<button type="button" class="ts-chip" data-term="' + escHtml(term) + '">🕒 ' + escHtml(term) + '</button>';
          });
          html += '</div></div>';
        }
        var rvItems = getRecentlyViewedItems();
        if (getProSettings().recentEnabled && rvItems.length) {
          html += '<div class="ts-sec"><div class="ts-sec-hdr"><span>🕒 شاهدتَ مؤخراً</span></div><div class="no-scrollbar" style="display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;">';
          rvItems.slice(0, 6).forEach(function (p) {
            html += '<button type="button" class="ts-rv-chip" data-pid="' + escHtml(p.id) + '" style="width:74px;flex-shrink:0;text-align:right;background:#fafaf9;border:1px solid #e7e5e4;border-radius:10px;padding:4px;cursor:pointer;">' +
              '<img src="' + escHtml(p.image || '') + '" alt="" style="width:100%;height:54px;object-fit:cover;border-radius:6px;" />' +
              '<div style="font-size:9.5px;font-weight:800;color:#1c1917;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escHtml(p.name) + '</div>' +
            '</button>';
          });
          html += '</div></div>';
        }
        html += '<div class="ts-sec"><div class="ts-sec-hdr"><span>🔥 الأكثر بحثاً الآن</span></div><div class="ts-chips">';
        TRENDING.forEach(function (term) {
          html += '<button type="button" class="ts-chip ts-chip-hot" data-term="' + escHtml(term) + '">' + escHtml(term) + '</button>';
        });
        html += '</div></div>';
        dd.innerHTML = html;
      } else {
        var matches = getSearchMatches(q);
        if (!matches.length) {
          dd.innerHTML = '<div class="ts-empty">لا توجد نتائج مطابقة لـ «' + escHtml(input.value) + '» — اضغط بحث لعرض المقترحات</div>';
        } else {
          var rows = matches.slice(0, 5).map(function (p) {
            var disc = Number(p.discount || 0);
            var finalUsd = getProductFinalUsd(p);
            return '<button type="button" class="ts-item" data-pid="' + escHtml(p.id) + '">' +
              '<img src="' + escHtml(p.image || '') + '" alt="" class="ts-thumb" loading="lazy" />' +
              '<div class="ts-meta">' +
                '<div class="ts-title">' + escHtml(p.name) + '</div>' +
                '<div class="ts-sub">' + escHtml(p.category || '') + (disc > 0 ? ' · خصم ' + disc + '%' : '') + '</div>' +
              '</div>' +
              '<div class="ts-price">' + escHtml(fmtPrimary(finalUsd)) + '</div>' +
            '</button>';
          }).join('');
          rows += '<button type="button" id="tsShowAllBtn" class="ts-all-btn">عرض جميع النتائج (' + matches.length + ') ←</button>';
          dd.innerHTML = rows;
        }
      }

      dd.querySelectorAll('.ts-chip').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var term = btn.getAttribute('data-term') || '';
          input.value = term;
          input.dispatchEvent(new Event('input', { bubbles: true }));
          saveSearchTerm(term);
          dd.classList.add('hidden');
          handleProSearchSubmit();
        });
      });

      var clr = $('tsClearRecent');
      if (clr) {
        clr.addEventListener('click', function (e) {
          e.stopPropagation();
          setLsJson(RECENT_SEARCH_KEY, []);
          renderDropdown();
        });
      }

      dd.querySelectorAll('.ts-item, .ts-rv-chip').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var pid = btn.getAttribute('data-pid');
          saveSearchTerm(input.value);
          dd.classList.add('hidden');
          if (typeof openProductModal === 'function') openProductModal(pid);
        });
      });

      var allBtn = $('tsShowAllBtn');
      if (allBtn) {
        allBtn.addEventListener('click', function () {
          dd.classList.add('hidden');
          handleProSearchSubmit();
        });
      }
    }

    input.addEventListener('focus', function () {
      renderDropdown();
      dd.classList.remove('hidden');
    });
    input.addEventListener('input', function () {
      renderDropdown();
      dd.classList.remove('hidden');
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.keyCode === 13) {
        e.preventDefault();
        dd.classList.add('hidden');
        handleProSearchSubmit();
      }
    });

    var searchBtn = wrap.querySelector('.trendab-search-submit');
    if (searchBtn) {
      searchBtn.onclick = function (e) {
        e.preventDefault();
        handleProSearchSubmit();
      };
    }

    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) dd.classList.add('hidden');
    });
  }

  /* =========================================================
     4) WORLD-CLASS FILTER DRAWER (Amazon / Noon / Trendyol)
        - Dual-handle Price Slider (USD or New SYP + Old SYP)
        - Category, Source/Brand, Availability, Sort
     ========================================================= */
  function computeSliderCeil() {
    var prods = getProducts();
    var maxP = 100;
    prods.forEach(function (p) {
      var u = getProductFinalUsd(p);
      if (u > maxP) maxP = u;
    });
    if (maxP <= 100) return 100;
    if (maxP <= 250) return 250;
    if (maxP <= 500) return 500;
    return 1000;
  }

  function getAdvFilteredProducts() {
    var prods = getProducts().slice();
    return prods.filter(function (p) {
      if (!p) return false;
      if (advFilter.category !== 'الكل') {
        var pcat = String(p.category || '');
        var catMatch = pcat === advFilter.category || pcat.indexOf(advFilter.category) !== -1 ||
          ((advFilter.category === 'إلكترونيات' || advFilter.category === 'ساعات وإلكترونيات') && /ساع|إلكترون|الكترون/.test(pcat));
        if (!catMatch) return false;
      }
      if (advFilter.source === 'local' && p.isLocal !== true && p.origin !== 'local') return false;
      if (advFilter.source === 'global' && (p.isLocal === true || p.origin === 'local')) return false;
      if (advFilter.source === 'sale' && Number(p.discount || 0) <= 0) return false;
      if (advFilter.source === 'instock' && p.inStock === false) return false;

      var u = getProductFinalUsd(p);
      if (u < advFilter.minUsd || u > advFilter.maxUsd) return false;
      return true;
    });
  }


  function getCardProductId(card) {
    if (!card) return null;
    var oc = card.getAttribute('onclick') || '';
    var m = oc.match(/openProductModal\(['"]([^'"]+)['"]\)/);
    if (m) return m[1];
    var el = card.querySelector('[data-id]');
    if (el) return el.getAttribute('data-id');
    return card.getAttribute('data-id') || null;
  }

  function applyAdvFilterToGrid() {
    var grid = $('productGrid');
    var lbl = $('productsCountLabel');
    if (!grid) return;
    var prods = getProducts();
    if (!prods.length) return;

    var cards = Array.prototype.slice.call(grid.children);
    var visibleCount = 0;

    cards.forEach(function (card) {
      var pid = getCardProductId(card);
      if (!pid) return;
      var p = prods.find(function (x) { return String(x.id) === String(pid); });
      if (!p) { visibleCount++; return; }

      var show = true;
      if (advFilter.active) {
        if (advFilter.source === 'local' && p.isLocal !== true && p.origin !== 'local') show = false;
        else if (advFilter.source === 'global' && (p.isLocal === true || p.origin === 'local')) show = false;
        else if (advFilter.source === 'sale' && Number(p.discount || 0) <= 0) show = false;
        else if (advFilter.source === 'instock' && p.inStock === false) show = false;

        var u = getProductFinalUsd(p);
        if (u < advFilter.minUsd || u > advFilter.maxUsd) show = false;
      }

      card.style.display = show ? '' : 'none';
      if (show) visibleCount++;
    });

    if (lbl) {
      lbl.textContent = 'عرض ' + visibleCount + ' منتج';
    }
    updateFilterTriggerBadge();
  }

  function countActiveFilters() {
    if (!advFilter.active) return 0;
    var n = 0;
    if (advFilter.minUsd > 0 || advFilter.maxUsd < advFilter.sliderCeilUsd) n++;
    if (advFilter.category !== 'الكل') n++;
    if (advFilter.source !== 'all') n++;
    if (advFilter.sort !== 'newest') n++;
    return n;
  }

  function updateFilterTriggerBadge() {
    var btn = $('trendabOpenFilterBtn');
    if (!btn) return;
    var cnt = countActiveFilters();
    btn.classList.toggle('has-filters', cnt > 0);
    btn.innerHTML = cnt > 0
      ? '🎛️ تصفية <span class="tf-badge">' + cnt + '</span>'
      : '🎛️ تصفية';
  }

  function initFilterButton() {
    if (!getProSettings().filterEnabled) return;
    var sortSel = $('sortSelect');
    if (!sortSel || $('trendabOpenFilterBtn')) return;
    var bar = sortSel.parentElement;
    if (!bar) return;

    var btn = document.createElement('button');
    btn.id = 'trendabOpenFilterBtn';
    btn.type = 'button';
    btn.className = 'trendab-filter-trigger';
    btn.innerHTML = '🎛️ تصفية';
    btn.addEventListener('click', openFilterDrawer);
    bar.insertBefore(btn, sortSel);
  }

  function ensureFilterDrawer() {
    var drawer = $('trendabFilterDrawer');
    if (drawer) return drawer;

    advFilter.sliderCeilUsd = computeSliderCeil();
    if (!advFilter.active) advFilter.maxUsd = advFilter.sliderCeilUsd;

    drawer = document.createElement('div');
    drawer.id = 'trendabFilterDrawer';
    drawer.className = 'trendab-fd-modal hidden';
    drawer.setAttribute('dir', 'rtl');
    drawer.innerHTML =
      '<div class="tfd-backdrop"></div>' +
      '<div class="tfd-sheet">' +
        '<div class="tfd-hdr">' +
          '<div class="tfd-title">🎛️ التصفية والمواصفات</div>' +
          '<button type="button" id="tfdCloseBtn" class="tfd-close" aria-label="إغلاق">✕</button>' +
        '</div>' +
        '<div class="tfd-body">' +
          '<div class="tfd-sec">' +
            '<div class="tfd-sec-title">نطاق السعر</div>' +
            '<div id="tfdOldSypLine" class="tfd-old-syp"></div>' +
            '<div id="tfdPriceLine" class="tfd-price-main"></div>' +
            '<div class="tfd-range-wrap" dir="ltr">' +
              '<div class="tfd-track-bg"></div>' +
              '<div id="tfdTrackFill" class="tfd-track-fill"></div>' +
              '<input id="tfdMinRange" type="range" min="0" max="' + advFilter.sliderCeilUsd + '" step="1" value="' + advFilter.minUsd + '" class="tfd-range" />' +
              '<input id="tfdMaxRange" type="range" min="0" max="' + advFilter.sliderCeilUsd + '" step="1" value="' + advFilter.maxUsd + '" class="tfd-range" />' +
            '</div>' +
            '<div class="tfd-range-bounds" dir="ltr"><span id="tfdBoundMin">$0</span><span id="tfdBoundMax">$' + advFilter.sliderCeilUsd + '</span></div>' +
          '</div>' +

          '<div class="tfd-sec">' +
            '<div class="tfd-sec-title">القسم والفئة</div>' +
            '<div class="tfd-chips" id="tfdCatChips">' +
              ['الكل', 'نسائي', 'رجالي', 'أطفال', 'ساعات وإلكترونيات'].map(function (c) {
                return '<button type="button" class="tfd-chip' + (advFilter.category === c ? ' active' : '') + '" data-fcat="' + c + '">' + c + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="tfd-sec">' +
            '<div class="tfd-sec-title">الماركة والمصدر والتوفّر</div>' +
            '<div class="tfd-chips" id="tfdSrcChips">' +
              [
                { id: 'all', lbl: 'الكل' },
                { id: 'local', lbl: '🏠 محلي سريع' },
                { id: 'global', lbl: '🌍 عالمي مستورد' },
                { id: 'sale', lbl: '🔥 عروض وتخفيضات' },
                { id: 'instock', lbl: '✓ متوفر فقط' }
              ].map(function (o) {
                return '<button type="button" class="tfd-chip' + (advFilter.source === o.id ? ' active' : '') + '" data-fsrc="' + o.id + '">' + o.lbl + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="tfd-sec">' +
            '<div class="tfd-sec-title">الترتيب حسب</div>' +
            '<div class="tfd-chips" id="tfdSortChips">' +
              [
                { id: 'newest', lbl: 'الأحدث' },
                { id: 'price_asc', lbl: 'السعر: الأقل أولاً' },
                { id: 'price_desc', lbl: 'السعر: الأعلى أولاً' },
                { id: 'deals', lbl: 'أقوى العروض' }
              ].map(function (s) {
                return '<button type="button" class="tfd-chip' + (advFilter.sort === s.id ? ' active' : '') + '" data-fsort="' + s.id + '">' + s.lbl + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="tfd-footer">' +
          '<button type="button" id="tfdResetBtn" class="tfd-reset-btn">إعادة ضبط</button>' +
          '<button type="button" id="tfdApplyBtn" class="tfd-apply-btn">عرض النتائج</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(drawer);

    $('tfdCloseBtn').addEventListener('click', closeFilterDrawer);
    drawer.querySelector('.tfd-backdrop').addEventListener('click', closeFilterDrawer);

    var minR = $('tfdMinRange');
    var maxR = $('tfdMaxRange');
    function onSliderInput(changed) {
      var v1 = Number(minR.value);
      var v2 = Number(maxR.value);
      if (v1 > v2) {
        if (changed === 'min') { v1 = v2; minR.value = v1; }
        else { v2 = v1; maxR.value = v2; }
      }
      advFilter.minUsd = v1;
      advFilter.maxUsd = v2;
      advFilter.active = true;
      syncDrawerUI();
    }
    minR.addEventListener('input', function () { onSliderInput('min'); });
    maxR.addEventListener('input', function () { onSliderInput('max'); });

    drawer.querySelectorAll('[data-fcat]').forEach(function (b) {
      b.addEventListener('click', function () {
        advFilter.category = b.getAttribute('data-fcat');
        advFilter.active = true;
        drawer.querySelectorAll('[data-fcat]').forEach(function (x) { x.classList.toggle('active', x === b); });
        syncDrawerUI();
      });
    });

    drawer.querySelectorAll('[data-fsrc]').forEach(function (b) {
      b.addEventListener('click', function () {
        advFilter.source = b.getAttribute('data-fsrc');
        advFilter.active = true;
        drawer.querySelectorAll('[data-fsrc]').forEach(function (x) { x.classList.toggle('active', x === b); });
        syncDrawerUI();
      });
    });

    drawer.querySelectorAll('[data-fsort]').forEach(function (b) {
      b.addEventListener('click', function () {
        advFilter.sort = b.getAttribute('data-fsort');
        advFilter.active = true;
        drawer.querySelectorAll('[data-fsort]').forEach(function (x) { x.classList.toggle('active', x === b); });
        syncDrawerUI();
      });
    });

    $('tfdResetBtn').addEventListener('click', function () {
      advFilter.sliderCeilUsd = computeSliderCeil();
      advFilter.minUsd = 0;
      advFilter.maxUsd = advFilter.sliderCeilUsd;
      advFilter.category = 'الكل';
      advFilter.source = 'all';
      advFilter.sort = 'newest';
      advFilter.active = false;
      minR.max = advFilter.sliderCeilUsd;
      maxR.max = advFilter.sliderCeilUsd;
      minR.value = 0;
      maxR.value = advFilter.sliderCeilUsd;
      drawer.querySelectorAll('[data-fcat]').forEach(function (x) { x.classList.toggle('active', x.getAttribute('data-fcat') === 'الكل'); });
      drawer.querySelectorAll('[data-fsrc]').forEach(function (x) { x.classList.toggle('active', x.getAttribute('data-fsrc') === 'all'); });
      drawer.querySelectorAll('[data-fsort]').forEach(function (x) { x.classList.toggle('active', x.getAttribute('data-fsort') === 'newest'); });
      syncDrawerUI();
    });

    $('tfdApplyBtn').addEventListener('click', function () {
      advFilter.active = true;
      closeFilterDrawer();
      renderFilteredResultsModal();
      updateFilterTriggerBadge();
    });

    return drawer;
  }

  function syncDrawerUI() {
    var ceil = computeSliderCeil();
    advFilter.sliderCeilUsd = ceil;
    var minR = $('tfdMinRange'), maxR = $('tfdMaxRange');
    if (minR && maxR) {
      minR.max = ceil;
      maxR.max = ceil;
      if (!advFilter.active || advFilter.maxUsd > ceil) {
        advFilter.maxUsd = ceil;
        maxR.value = ceil;
      }
    }

    var isUsd = getCurrencyMode() === 'USD';
    var oldLine = $('tfdOldSypLine');
    var mainLine = $('tfdPriceLine');
    var bMin = $('tfdBoundMin');
    var bMax = $('tfdBoundMax');
    var fill = $('tfdTrackFill');

    if (isUsd) {
      if (oldLine) { oldLine.textContent = ''; oldLine.classList.add('hidden'); }
      if (mainLine) mainLine.textContent = 'من ' + fmtPrimary(advFilter.minUsd) + ' — إلى ' + fmtPrimary(advFilter.maxUsd);
      if (bMin) bMin.textContent = fmtPrimary(0);
      if (bMax) bMax.textContent = fmtPrimary(ceil);
    } else {
      if (oldLine) {
        oldLine.classList.remove('hidden');
        oldLine.textContent = '(من ' + fmtOldSyp(advFilter.minUsd).replace(/[()]/g, '') + ' — إلى ' + fmtOldSyp(advFilter.maxUsd).replace(/[()]/g, '') + ')';
      }
      if (mainLine) mainLine.textContent = 'من ' + fmtPrimary(advFilter.minUsd) + ' — إلى ' + fmtPrimary(advFilter.maxUsd);
      if (bMin) bMin.textContent = fmtPrimary(0);
      if (bMax) bMax.textContent = fmtPrimary(ceil);
    }

    if (fill && ceil > 0) {
      var p1 = (advFilter.minUsd / ceil) * 100;
      var p2 = (advFilter.maxUsd / ceil) * 100;
      fill.style.left = p1 + '%';
      fill.style.width = Math.max(0, p2 - p1) + '%';
    }

    var cnt = getAdvFilteredProducts().length;
    var applyBtn = $('tfdApplyBtn');
    if (applyBtn) applyBtn.textContent = 'عرض النتائج (' + cnt + ' منتج)';
  }

  /* v170: أقسام التصفية تُبنى من أقسام المتجر الحقيقية (كانت ثابتة وبأسماء لا تطابق المنتجات فتعطي 0 نتيجة)،
     وتبدأ على القسم الحالي إذا فتح الزبون التصفية من صفحة قسم. */
  function prepareDrawerCategories(d) {
    var ac = (typeof activeCategory !== 'undefined') ? activeCategory : 'الكل';
    if (!advFilter.active) advFilter.category = (ac && ac !== 'الكل') ? ac : 'الكل';
    var cats = ['الكل'];
    getProducts().forEach(function (p) {
      var c = String((p && p.category) || '').trim();
      if (c && c !== 'الكل' && cats.indexOf(c) === -1) cats.push(c);
    });
    if (advFilter.category !== 'الكل' && cats.indexOf(advFilter.category) === -1) cats.push(advFilter.category);
    var box = d.querySelector('#tfdCatChips');
    if (!box) return;
    box.innerHTML = cats.map(function (c) {
      return '<button type="button" class="tfd-chip' + (advFilter.category === c ? ' active' : '') + '" data-fcat="' + escHtml(c) + '">' + escHtml(c) + '</button>';
    }).join('');
    box.querySelectorAll('[data-fcat]').forEach(function (b) {
      b.addEventListener('click', function () {
        advFilter.category = b.getAttribute('data-fcat');
        advFilter.active = true;
        box.querySelectorAll('[data-fcat]').forEach(function (x) { x.classList.toggle('active', x === b); });
        syncDrawerUI();
      });
    });
  }

  function openFilterDrawer() {
    var d = ensureFilterDrawer();
    try { prepareDrawerCategories(d); } catch (_) {}
    syncDrawerUI();
    d.classList.remove('hidden');
  }
  window.openFilterDrawer = openFilterDrawer;

  function closeFilterDrawer() {
    var d = $('trendabFilterDrawer');
    if (d) d.classList.add('hidden');
  }

  /* =========================================================
     5) FLASH DEAL LIVE COUNTDOWN + CARD POLISH + RECENT + CART
     ========================================================= */
  function initFlashCountdown() {
    var sec = $('noonDealsSection');
    if (!sec) return;
    var hdr = sec.querySelector('h2, h3, .noon-deals-hdr, div');
    if (!hdr || $('trendabFlashTimer')) return;

    var timerBadge = document.createElement('span');
    timerBadge.id = 'trendabFlashTimer';
    timerBadge.className = 'trendab-flash-timer';
    timerBadge.setAttribute('dir', 'ltr');
    hdr.appendChild(timerBadge);

    function tick() {
      var now = new Date();
      var end = new Date(now);
      end.setHours(23, 59, 59, 999);
      var diff = Math.max(0, Math.floor((end - now) / 1000));
      var h = String(Math.floor(diff / 3600)).padStart(2, '0');
      var m = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
      var s = String(diff % 60).padStart(2, '0');
      timerBadge.textContent = '⏱ ' + h + ':' + m + ':' + s;
    }
    tick();
    setInterval(tick, 1000);
  }

  function enhanceProductCards() {
    var grid = $('productGrid');
    var prods = getProducts();
    if (!grid || !prods.length) return;

    Array.prototype.forEach.call(grid.children, function (card) {
      var pid = getCardProductId(card);
      if (!pid) return;
      var p = prods.find(function (x) { return String(x.id) === String(pid); });
      if (!p) return;

      var imgWrap = card.querySelector('.product-open') || card.firstElementChild;
      if (imgWrap && Number(p.discount || 0) > 0 && !imgWrap.querySelector('.trendab-disc-badge')) {
        var b = document.createElement('span');
        b.className = 'trendab-disc-badge';
        b.textContent = '-' + Number(p.discount) + '%';
        imgWrap.appendChild(b);
      }

      // Show color dots ONLY when product actually has colors (no fake star ratings)
      var infoEl = card.querySelector('h3, .line-clamp-1, .line-clamp-2'); var infoWrap = infoEl ? infoEl.parentElement : null;
      if (infoWrap && Array.isArray(p.colors) && p.colors.length && !infoWrap.querySelector('.trendab-card-meta')) {
        var meta = document.createElement('div');
        meta.className = 'trendab-card-meta';
        meta.innerHTML = '<span class="tcm-dots">' + p.colors.slice(0, 4).map(function (c) {
          return '<i style="background:' + escHtml(c) + '"></i>';
        }).join('') + '</span>';
        infoWrap.appendChild(meta);
      }
    });

    applyAdvFilterToGrid();
  }

  function trackRecentlyViewed(productId) {
    if (!productId) return;
    var list = getLsJson(RECENT_VIEW_KEY, []);
    list = [String(productId)].concat(list.filter(function (x) { return String(x) !== String(productId); })).slice(0, 8);
    setLsJson(RECENT_VIEW_KEY, list);
    renderRecentlyViewed();
  }

  function getRecentlyViewedItems() {
    var list = getLsJson(RECENT_VIEW_KEY, []);
    var prods = getProducts();
    return list.map(function (id) {
      return prods.find(function (p) { return String(p.id) === String(id); });
    }).filter(Boolean);
  }

  function renderRecentlyViewed() {
    // Keep Home Page clean for infinite scrolling (no bottom strip)
    var oldSec = $('trendabRecentSection');
    if (oldSec && oldSec.parentNode) oldSec.parentNode.removeChild(oldSec);
  }

  function injectRecentlyViewedIntoDrawer() {
    var body = $('noonMenuBody');
    if (!body) return;
    var old = $('trendabDrawerRecent');
    if (old) old.remove();
    var items = getRecentlyViewedItems();
    if (!getProSettings().recentEnabled || !items.length) return;

    var wrap = document.createElement('div');
    wrap.id = 'trendabDrawerRecent';
    wrap.style.cssText = 'padding:12px 14px;border-top:1px solid rgba(148,163,184,0.18);margin-top:4px;';
    wrap.innerHTML =
      '<div style="font-size:12px;font-weight:900;color:#44403c;margin-bottom:8px;">🕒 شاهدتَ مؤخراً</div>' +
      '<div class="no-scrollbar" style="display:flex;gap:8px;overflow-x:auto;padding-bottom:2px;">' +
        items.map(function (p) {
          var fUsd = getProductFinalUsd(p);
          return '<button type="button" data-drvid="' + escHtml(p.id) + '" style="width:86px;flex-shrink:0;text-align:right;background:#fafaf9;border:1px solid #e7e5e4;border-radius:10px;padding:4px;cursor:pointer;">' +
            '<img src="' + escHtml(p.image || '') + '" alt="' + escHtml(p.name) + '" loading="lazy" style="width:100%;height:66px;object-fit:cover;border-radius:7px;" />' +
            '<div style="font-size:10px;font-weight:800;color:#1c1917;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escHtml(p.name) + '</div>' +
            '<div style="font-size:10px;font-weight:900;color:#0f766e;">' + escHtml(fmtPrimary(fUsd)) + '</div>' +
          '</button>';
        }).join('') +
      '</div>';

    body.appendChild(wrap);
    wrap.querySelectorAll('[data-drvid]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-drvid');
        if (typeof window.closeNoonMenuDrawer === 'function') window.closeNoonMenuDrawer();
        if (typeof openProductModal === 'function') openProductModal(pid);
      });
    });
  }

  function initDrawerSwipeGesture() {
    if (window.__trendabDrawerSwipeBound) return;
    window.__trendabDrawerSwipeBound = true;
    var startX = 0, startY = 0, tracking = false, drawerOpenAtStart = false;

    document.addEventListener('touchstart', function (e) {
      if (!e.touches || e.touches.length !== 1) return;
      var t = e.touches[0];
      var drawer = $('noonMenuDrawer');
      var isOpen = drawer && drawer.style.display !== 'none';
      drawerOpenAtStart = isOpen;

      if (!isOpen) {
        // لا تفتح القائمة أثناء وجود نافذة مفتوحة (منتج/سلة/دردشة...) أو عند السحب داخل معرض الصور أو شرائح أفقية
        var target = e.target;
        var anyModalOpen = ['productModal','aiAssistModal','chatProductModal','cartModal','checkoutModal'].some(function (id) {
          var m = document.getElementById(id);
          return !!(m && !m.classList.contains('hidden') && m.style.display !== 'none' && m.offsetParent !== null || (m && getComputedStyle(m).position === 'fixed' && getComputedStyle(m).display !== 'none' && !m.classList.contains('hidden')));
        });
        if (anyModalOpen || (target && target.closest && target.closest('#productModal, #heroSlidesBar, #heroSlidesTrack, .no-scrollbar, .h-scroll, input, textarea, select, .tfd-range-wrap, [data-gallery], .overflow-x-auto'))) {
          tracking = false;
          return;
        }
        // تفتح فقط عند السحب من حافة الشاشة اليمنى (حدود ~18% من العرض) لتجنّب الفتح بالخطأ
        if (t.clientX < window.innerWidth * 0.82) { tracking = false; return; }
        startX = t.clientX;
        startY = t.clientY;
        tracking = true;
      } else {
        startX = t.clientX;
        startY = t.clientY;
        tracking = true;
      }
    }, { passive: true });

    document.addEventListener('touchend', function (e) {
      if (!tracking || !e.changedTouches || !e.changedTouches.length) return;
      tracking = false;
      var t = e.changedTouches[0];
      var dx = t.clientX - startX;
      var dy = t.clientY - startY;

      // Must be clearly horizontal
      if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.35) return;

      if (!drawerOpenAtStart && dx < -55) {
        // Swiped right-to-left -> open right-side drawer!
        if (typeof window.openNoonMenuDrawer === 'function') window.openNoonMenuDrawer();
      } else if (drawerOpenAtStart && dx > 55) {
        // Swiped left-to-right -> close right-side drawer!
        if (typeof window.closeNoonMenuDrawer === 'function') window.closeNoonMenuDrawer();
      }
    }, { passive: true });
  }



  /* =========================================================
     9) SHEIN / ALIEXPRESS FLY-TO-CART ANIMATION & SIMILAR PICKS
     ========================================================= */
  var _upsellTimer = null;

  function flyToCartAnimation(product) {
    try {
      var cartNav = document.querySelector('[data-tab="cart"]');
      if (!cartNav) return;
      var targetRect = cartNav.getBoundingClientRect();
      var srcEl = $('modalAddToCartBtn');
      var modal = $('productModal');
      if (modal && !modal.classList.contains('hidden')) {
        srcEl = modal.querySelector('img') || $('modalAddToCartBtn');
      }
      var srcRect = srcEl ? srcEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 40, height: 40 };

      var flyer = document.createElement('img');
      flyer.src = (product && product.image) || '';
      flyer.className = 'trendab-flyer';
      var startX = srcRect.left + srcRect.width / 2 - 26;
      var startY = srcRect.top + srcRect.height / 2 - 26;
      flyer.style.left = startX + 'px';
      flyer.style.top = startY + 'px';
      document.body.appendChild(flyer);

      var endX = targetRect.left + targetRect.width / 2 - 14;
      var endY = targetRect.top + targetRect.height / 2 - 14;

      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          flyer.style.transform = 'translate3d(' + (endX - startX) + 'px,' + (endY - startY) + 'px,0) scale(0.32)';
          flyer.style.opacity = '0.25';
        });
      });

      setTimeout(function () {
        if (flyer.parentNode) flyer.parentNode.removeChild(flyer);
        cartNav.classList.remove('trendab-cart-pop');
        void cartNav.offsetWidth;
        cartNav.classList.add('trendab-cart-pop');
        setTimeout(function () { cartNav.classList.remove('trendab-cart-pop'); }, 450);
      }, 540);
    } catch (_) {}
  }

  function showAddedUpsellSheet(product) {
    if (!product) return;
    var old = $('trendabAddedUpsell');
    if (old) old.remove();
    if (_upsellTimer) clearTimeout(_upsellTimer);

    var prods = getProducts();
    var baseTokens = String((product.name || '') + ' ' + (product.subCategory || ''))
      .toLowerCase()
      .split(/\s+/)
      .filter(function (w) { return w.length >= 3; });

    function relevanceScore(p) {
      var score = 0;
      if (p.category && product.category && p.category === product.category) score += 100;
      if (p.subCategory && product.subCategory && p.subCategory === product.subCategory) score += 25;
      var txt = String((p.name || '') + ' ' + (p.desc || '')).toLowerCase();
      baseTokens.forEach(function (tok) {
        if (txt.indexOf(tok) !== -1) score += 15;
      });
      return score;
    }

    var candidates = prods.filter(function (p) {
      return p && String(p.id) !== String(product.id) && p.inStock !== false;
    });
    candidates.sort(function (a, b) {
      return relevanceScore(b) - relevanceScore(a);
    });
    var similar = candidates.slice(0, 6);

    var totalQty = (window.state && Array.isArray(window.state.cart))
      ? window.state.cart.reduce(function (s, i) { return s + Number(i.qty || 1); }, 0)
      : 1;

    var sheet = document.createElement('div');
    sheet.id = 'trendabAddedUpsell';
    sheet.className = 'trendab-upsell-toast';
    sheet.setAttribute('dir', 'rtl');
    sheet.innerHTML =
      '<div class="tut-top">' +
        '<img src="' + escHtml(product.image || '') + '" alt="" class="tut-img" />' +
        '<div class="tut-info">' +
          '<div class="tut-ok">✓ أُضيف للسلة · في السلة الآن: ' + totalQty + '</div>' +
          '<div class="tut-name">' + escHtml(product.name || '') + '</div>' +
        '</div>' +
        '<button type="button" id="tutGoCartBtn" class="tut-cart-btn">عرض السلة</button>' +
        '<button type="button" id="tutCloseBtn" class="tut-close" aria-label="إغلاق">✕</button>' +
      '</div>' +
      (similar.length ? (
        '<div class="tut-sim-wrap">' +
          '<div class="tut-sim-title">قد يعجبك أيضاً (مشابه لاختيارك)</div>' +
          '<div class="tut-sim-row no-scrollbar">' +
            similar.map(function (sp) {
              var fUsd = getProductFinalUsd(sp);
              return '<button type="button" class="tut-sim-card" data-spid="' + escHtml(sp.id) + '">' +
                '<img src="' + escHtml(sp.image || '') + '" alt="' + escHtml(sp.name) + '" loading="lazy" />' +
                '<div class="tut-sim-name">' + escHtml(sp.name) + '</div>' +
                '<div class="tut-sim-price">' + escHtml(fmtPrimary(fUsd)) + '</div>' +
              '</button>';
            }).join('') +
          '</div>' +
        '</div>'
      ) : '');

    document.body.appendChild(sheet);
    requestAnimationFrame(function () { sheet.classList.add('show'); });

    $('tutCloseBtn').addEventListener('click', function () { sheet.remove(); });
    $('tutGoCartBtn').addEventListener('click', function () {
      sheet.remove();
      if (typeof closeProductModal === 'function') closeProductModal();
      if (typeof switchTab === 'function') switchTab('cart');
    });
    sheet.querySelectorAll('.tut-sim-card').forEach(function (b) {
      b.addEventListener('click', function () {
        var pid = b.getAttribute('data-spid');
        sheet.remove();
        if (typeof openProductModal === 'function') openProductModal(pid);
      });
    });

    _upsellTimer = setTimeout(function () {
      if (sheet.parentNode) {
        sheet.classList.remove('show');
        setTimeout(function () { if (sheet.parentNode) sheet.remove(); }, 250);
      }
    }, 6500);
  }


  /* =========================================================
     10) CHAT CUSTOMER IDENTITY + QUICK NAME/PHONE BAR
     ========================================================= */
  function getChatIdentity() {
    var cid = '';
    try {
      cid = localStorage.getItem('trendab_chat_cid_v1') || (window.BUSHRA_CLIENT_ID ? (window.BUSHRA_CLIENT_ID.indexOf('C-') === 0 ? window.BUSHRA_CLIENT_ID : ('C-' + window.BUSHRA_CLIENT_ID.slice(-4))) : '');
      if (!cid) {
        cid = 'C-' + String(Math.floor(1000 + Math.random() * 9000));
      }
      localStorage.setItem('trendab_chat_cid_v1', cid);
    } catch (_) { cid = 'C-1000'; }
    var prof = getLsJson('bushra_customer_profile', {});
    var cName = String(prof.name || localStorage.getItem('trendab_chat_name_v1') || '').trim();
    var cPhone = String(prof.phone || localStorage.getItem('trendab_chat_phone_v1') || '').trim();
    return { clientId: cid, customerName: cName, customerPhone: cPhone };
  }

  function initChatIdentityBar() {
    var box = $('chatMessagesBox');
    if (!box || !box.parentElement || $('trendabChatIdBar')) return;
    var ident = getChatIdentity();
    var bar = document.createElement('div');
    bar.id = 'trendabChatIdBar';
    bar.style.cssText = 'padding:8px 10px;background:#ecfdf5;border-bottom:1px solid #a7f3d0;display:flex;flex-wrap:wrap;gap:6px;align-items:center;';
    bar.innerHTML =
      '<span style="font-size:11px;font-weight:800;color:#065f46;">رقم المحادثة #' + escHtml((window.__tdCleanDigits ? window.__tdCleanDigits(ident.clientId) : ident.clientId)) + ':</span>' +
      '<input id="tcidName" type="text" placeholder="اسمك (اختياري)" value="' + escHtml(ident.customerName) + '" style="flex:1;min-width:100px;background:#fff;border:1px solid #a7f3d0;border-radius:8px;padding:4px 8px;font-size:11px;" />' +
      '<input id="tcidPhone" type="tel" placeholder="رقم هاتفك" value="' + escHtml(ident.customerPhone) + '" style="flex:1;min-width:100px;background:#fff;border:1px solid #a7f3d0;border-radius:8px;padding:4px 8px;font-size:11px;" />';
    box.parentElement.insertBefore(bar, box);

    var saveId = function () {
      try {
        var n = ($('tcidName') || {}).value || '';
        var p = ($('tcidPhone') || {}).value || '';
        localStorage.setItem('trendab_chat_name_v1', n.trim());
        localStorage.setItem('trendab_chat_phone_v1', p.trim());
      } catch (_) {}
    };
    $('tcidName').addEventListener('input', saveId);
    $('tcidPhone').addEventListener('input', saveId);
  }


  /* =========================================================
     11) TWO-STEP FRICTION-FREE CHECKOUT (SHEIN / NOON STYLE)
     ========================================================= */
  function initTwoStepCheckout() {
    var card = $('checkoutCard');
    if (!card || $('trendabStep1Box')) return;
    var custName = $('custName');
    var formGrid = custName ? custName.closest('.grid') : null;
    var inAppBtn = $('submitInAppOrderBtn');
    var btnGrid = inAppBtn ? inAppBtn.closest('.grid') : null;
    if (!formGrid || !btnGrid) return;

    // Wrap Step 2 (form + submit buttons)
    var step2 = document.createElement('div');
    step2.id = 'trendabCheckoutStep2';
    step2.className = 'hidden';
    step2.style.cssText = 'space-y:12px;';

    var trustBanner = document.createElement('div');
    trustBanner.style.cssText = 'background:#ecfdf5;border:1px solid #a7f3d0;color:#065f46;border-radius:12px;padding:8px 12px;font-size:11.5px;font-weight:800;margin-bottom:10px;display:flex;align-items:center;justify-content:space-between;gap:8px;';
    trustBanner.innerHTML = '<span>🛡️ بياناتك محمية وتُستخدم لتأكيد الطلب والتوصيل فقط</span><button type="button" id="tckBackBtn" style="background:#fff;border:1px solid #a7f3d0;border-radius:8px;padding:3px 8px;font-size:11px;font-weight:800;color:#065f46;cursor:pointer;flex-shrink:0;">رجوع</button>';

    // Create Step 1 (Clean CTA without scary form!)
    var step1 = document.createElement('div');
    step1.id = 'trendabStep1Box';
    step1.style.cssText = 'display:flex;flex-direction:column;gap:8px;padding-top:4px;';
    step1.innerHTML =
      '<div style="font-size:11.5px;font-weight:700;color:#57534e;text-align:center;">🛡️ الدفع والتفاصيل تُحدَّد مع الإدارة عند تأكيد الطلب</div>' +
      '<button type="button" id="tckContinueBtn" style="width:100%;padding:13px 16px;border-radius:14px;background:#0f766e;color:#fff;font-size:13.5px;font-weight:900;border:0;cursor:pointer;box-shadow:0 4px 14px rgba(15,118,110,.26);">✨ متابعة لإتمام الطلب</button>' +
      '<button type="button" id="tckFastWaBtn" style="width:100%;padding:11px 16px;border-radius:14px;background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;font-size:12.5px;font-weight:800;cursor:pointer;">💬 اطلب مباشرةً عبر واتساب (بدون استمارة)</button>';

    card.insertBefore(step1, formGrid);
    card.insertBefore(step2, formGrid);
    step2.appendChild(trustBanner);
    step2.appendChild(formGrid);
    step2.appendChild(btnGrid);

    $('tckContinueBtn').addEventListener('click', function () {
      step1.classList.add('hidden');
      step2.classList.remove('hidden');
      if ($('custName') && !$('custName').value) $('custName').focus();
    });

    $('tckBackBtn').addEventListener('click', function () {
      step2.classList.add('hidden');
      step1.classList.remove('hidden');
    });

    $('tckFastWaBtn').addEventListener('click', function () {
      var n = ($('custName') || {}).value || '';
      var p = ($('custPhone') || {}).value || '';
      if (n.trim() && p.trim()) {
        var waBtn = $('submitWhatsappOrderBtn');
        if (waBtn) { waBtn.click(); return; }
      }
      var cart = (window.state && Array.isArray(window.state.cart)) ? window.state.cart : [];
      if (!cart.length) return;
      var lines = cart.map(function (i) {
        return '• ' + (i.name || '') + ' (' + (i.size || 'M') + ') × ' + (i.qty || 1);
      });
      var totalUsd = cart.reduce(function (s, i) { return s + (Number(i.priceUsd || 0) * Number(i.qty || 1)); }, 0);
      var msg = '🛍️ طلب جديد — TrendAB | تريند أَب\n' + lines.join('\n') + '\n💰 الإجمالي: ' + fmtPrimary(totalUsd);
      var waNum = (window.state && window.state.whatsappNumber) ? String(window.state.whatsappNumber).replace(/[^0-9]/g, '') : '';
      var url = waNum ? ('https://wa.me/' + waNum + '?text=' + encodeURIComponent(msg)) : ('https://wa.me/?text=' + encodeURIComponent(msg));
      window.open(url, '_blank', 'noopener');
    });
  }

  /* =========================================================
     BOOTSTRAP & HOOKS
     ========================================================= */
  function boot() {
    window.goToSearchResults = handleProSearchSubmit;


    initDrawerSwipeGesture();
    if (typeof window.openNoonMenuDrawer === 'function' && !window.__trendabProDrawerHooked) {
      window.__trendabProDrawerHooked = true;
      var origOpenDrawer = window.openNoonMenuDrawer;
      window.openNoonMenuDrawer = function () {
        var r = origOpenDrawer.apply(this, arguments);
        try { injectRecentlyViewedIntoDrawer(); } catch (_) {}
        return r;
      };
    }

    initChatIdentityBar();

    if (typeof window.pushMessageToCloud === 'function' && !window.__trendabChatIdHooked) {
      window.__trendabChatIdHooked = true;
      var origPushMsg = window.pushMessageToCloud;
      window.pushMessageToCloud = function (msg) {
        try {
          if (msg && msg.sender === 'customer') {
            var id = getChatIdentity();
            msg.clientId = msg.clientId || id.clientId;
            if (id.customerName) msg.customerName = msg.customerName || id.customerName;
            if (id.customerPhone) msg.customerPhone = msg.customerPhone || id.customerPhone;
          }
        } catch (_) {}
        return origPushMsg.apply(this, arguments);
      };
    }

    initTwoStepCheckout();
    try { var dt = getProSettings().deliveryText; var sp = $('trendabDeliveryTrustSpan'); if (sp && dt) sp.textContent = '🚚 ' + dt; } catch (_) {}
    applyCustomGovEta();
    if ($('govSelect') && !$('govSelect').__govEtaHooked) { $('govSelect').__govEtaHooked = true; $('govSelect').addEventListener('change', function(){ setTimeout(applyCustomGovEta, 20); }); }
    initAnimatedSearchPlaceholder();
    initSmartSearch();
    try { var dt = getProSettings().deliveryText; var sp = $('trendabDeliveryTrustSpan'); if (sp && dt) sp.textContent = '🚚 ' + dt; } catch (_) {}
          applyCustomGovEta();
          initFlashCountdown();
    initFilterButton();
    enhanceProductCards();
    renderRecentlyViewed();

    if (typeof window.renderShop === 'function' && !window.__trendabProRenderHooked) {
      window.__trendabProRenderHooked = true;
      var origRenderShop = window.renderShop;
      window.renderShop = function () {
        var res = origRenderShop.apply(this, arguments);
        try {
          initFlashCountdown();
          initFilterButton();
          enhanceProductCards();
          renderRecentlyViewed();
          if ($('trendabFilterDrawer') && !$('trendabFilterDrawer').classList.contains('hidden')) {
            syncDrawerUI();
          }
        } catch (_) {}
        return res;
      };
    }

    if (typeof window.openProductModal === 'function' && !window.__trendabProOpenHooked) {
      window.__trendabProOpenHooked = true;
      var origOpen = window.openProductModal;
      window.openProductModal = function (pid) {
        try { trackRecentlyViewed(pid); } catch (_) {}
        return origOpen.apply(this, arguments);
      };
    }


    if (typeof window.addToCart === 'function' && !window.__trendabProAddHooked) {
      window.__trendabProAddHooked = true;
      var origAddToCart = window.addToCart;
      window.addToCart = function (product, size) {
        var res = origAddToCart.apply(this, arguments);
        try {
          if (getProSettings().flyEnabled) flyToCartAnimation(product);
          if (getProSettings().upsellEnabled) setTimeout(function () { showAddedUpsellSheet(product); }, 380);
        } catch (_) {}
        return res;
      };
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 60); });
  } else {
    setTimeout(boot, 60);
  }
})();
;

window.toggleStoreTheme = function () {
    var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    var next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('trendab_theme_v1', next); } catch(_) {}
    var lbl = document.getElementById('drawerThemeLbl');
    if (lbl) lbl.textContent = next === 'dark' ? '☀️ التبديل للمظهر الفاتح' : '🌙 التبديل للمظهر الداكن';
  };
  document.addEventListener('DOMContentLoaded', function () {
    var panel = document.getElementById('noonMenuPanel');
    var body = document.getElementById('noonMenuBody');
    if (panel && body && !document.getElementById('drawerThemeBtn')) {
      var btn = document.createElement('button');
      btn.id = 'drawerThemeBtn';
      btn.type = 'button';
      btn.onclick = window.toggleStoreTheme;
      btn.style.cssText = 'width:100%;text-align:right;padding:12px 16px;background:transparent;border:none;border-bottom:1px solid rgba(148,163,184,0.16);display:flex;align-items:center;justify-content:space-between;cursor:pointer;color:inherit;font-size:13px;font-weight:800;';
      var isD = document.documentElement.getAttribute('data-theme') === 'dark';
      btn.innerHTML = '<span id="drawerThemeLbl">' + (isD ? '☀️ التبديل للمظهر الفاتح' : '🌙 التبديل للمظهر الداكن') + '</span>';
      body.parentNode.insertBefore(btn, body.nextSibling);
    }
  });
;

window.getMyAccountProfile = function () {
    try { return JSON.parse(localStorage.getItem('trendab_profile_v1') || '{}'); } catch (_) { return {}; }
  };
  window.fillCheckoutFromProfile = function () {
    var pr = window.getMyAccountProfile();
    var setIfEmpty = function (id, val) {
      var el = document.getElementById(id);
      if (el && !el.value.trim() && val) el.value = val;
    };
    setIfEmpty('custName', pr.name);
    setIfEmpty('custPhone', pr.phone);
    setIfEmpty('custAddress', pr.address);
  };
  window.saveMyAccountProfile = function () {
    var pr = {
      name: (document.getElementById('myAccName')?.value || '').trim(),
      phone: (document.getElementById('myAccPhone')?.value || '').trim(),
      address: (document.getElementById('myAccAddress')?.value || '').trim()
    };
    try { localStorage.setItem('trendab_profile_v1', JSON.stringify(pr)); } catch (_) {}
    window.fillCheckoutFromProfile();
    if (typeof showToast === 'function') showToast('تم حفظ بيانات التوصيل على جهازك ✓');
  };
  window.clearMyAccountProfile = function () {
    try { localStorage.removeItem('trendab_profile_v1'); } catch (_) {}
    ['myAccName','myAccPhone','myAccAddress'].forEach(function (id) {
      var el = document.getElementById(id); if (el) el.value = '';
    });
    if (typeof showToast === 'function') showToast('تم مسح بياناتك المحفوظة');
  };
  window.renderMyAccountOrders = function () {
    var box = document.getElementById('myAccOrdersList');
    if (!box) return;
    var orders = [];
    try { orders = JSON.parse(localStorage.getItem('trendab_my_orders_v1') || '[]'); } catch (_) {}
    if (!orders.length) {
      box.innerHTML = '<div class="text-[11px] text-stone-500 bg-stone-50 border border-stone-200 rounded-xl p-3 text-center">لم تسجل أي طلبات بعد من هذا الجهاز.</div>';
      return;
    }
    box.innerHTML = '';
    orders.slice(0, 10).forEach(function (ord, idx) {
      var card = document.createElement('div');
      card.className = 'bg-stone-50 border border-stone-200 rounded-xl p-2.5 space-y-1.5';
      var itemsTxt = (ord.items || []).map(function (it) { return it.name + ' (' + (it.size || 'M') + ' × ' + (it.qty || 1) + ')'; }).join('، ');
      card.innerHTML = '<div class="flex items-center justify-between text-[11px] font-extrabold text-stone-900"><span>' + (ord.id || 'طلب') + '</span><span class="text-stone-500 font-bold">' + (ord.date || '') + '</span></div>' +
        '<div class="text-[11px] text-stone-600">' + itemsTxt + '</div>';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = '🔁 اطلب مجدداً';
      btn.style.cssText = 'padding:5px 10px;border-radius:9px;background:#1c1917;color:#fff;font-size:11px;font-weight:800;border:none;cursor:pointer;';
      btn.onclick = function () {
        if (typeof addToCart === 'function' && window.state && Array.isArray(window.state.products)) {
          var added = 0;
          (ord.items || []).forEach(function (it) {
            var prod = window.state.products.find(function (p) { return p.id === it.id || p.name === it.name; });
            if (prod) { addToCart(prod, it.size || (prod.sizes && prod.sizes[0]) || 'M'); added++; }
          });
          window.closeMyAccountModal();
          if (typeof showToast === 'function') showToast(added ? 'تمت إضافة القطع للسلة ✓' : 'القطع غير متوفرة حالياً');
        }
      };
      card.appendChild(btn);
      box.appendChild(card);
    });
  };
  window.openMyAccountModal = function () {
    var m = document.getElementById('myAccountModal');
    if (!m) return;
    var pr = window.getMyAccountProfile();
    if (document.getElementById('myAccName')) document.getElementById('myAccName').value = pr.name || '';
    if (document.getElementById('myAccPhone')) document.getElementById('myAccPhone').value = pr.phone || '';
    if (document.getElementById('myAccAddress')) document.getElementById('myAccAddress').value = pr.address || '';
    window.renderMyAccountOrders();
    m.classList.remove('hidden'); m.classList.add('flex');
  };
  window.closeMyAccountModal = function () {
    var m = document.getElementById('myAccountModal');
    if (!m) return;
    m.classList.add('hidden'); m.classList.remove('flex');
  };
  document.addEventListener('DOMContentLoaded', function () {
    window.fillCheckoutFromProfile();
    // Add "حسابي (طلباتي وعنواني)" to side drawer
    var body = document.getElementById('noonMenuBody');
    if (body && !document.getElementById('drawerMyAccountBtn')) {
      var accBtn = document.createElement('button');
      accBtn.id = 'drawerMyAccountBtn';
      accBtn.type = 'button';
      accBtn.style.cssText = 'width:100%;text-align:right;padding:12px 16px;background:transparent;border:none;border-bottom:1px solid rgba(148,163,184,0.16);display:flex;align-items:center;justify-content:space-between;cursor:pointer;color:inherit;font-size:13px;font-weight:800;';
      accBtn.innerHTML = '<span>👤 حسابي (طلباتي وعنواني)</span><span style="font-size:11px;opacity:.65;">اختياري</span>';
      accBtn.onclick = function () {
        if (typeof window.closeNoonMenuDrawer === 'function') window.closeNoonMenuDrawer();
        window.openMyAccountModal();
      };
      body.parentNode.insertBefore(accBtn, body);
    }
    // Hook submitOrder to remember customer profile & local order history
    if (typeof window.submitOrder === 'function' && !window.__trendabAccOrderHooked) {
      window.__trendabAccOrderHooked = true;
      var origSubmit = window.submitOrder;
      window.submitOrder = function () {
        try {
          var n = (document.getElementById('custName')?.value || '').trim();
          var ph = (document.getElementById('custPhone')?.value || '').trim();
          var ad = (document.getElementById('custAddress')?.value || '').trim();
          var cartSnap = (window.state && Array.isArray(window.state.cart)) ? window.state.cart.map(function (c) { return { id: c.id, name: c.name, size: c.size, qty: c.qty }; }) : [];
          if (n && ph && ad && cartSnap.length) {
            localStorage.setItem('trendab_profile_v1', JSON.stringify({ name: n, phone: ph, address: ad }));
            var list = [];
            try { list = JSON.parse(localStorage.getItem('trendab_my_orders_v1') || '[]'); } catch (_) {}
            list.unshift({ id: 'ORD-' + String(Date.now()).slice(-5), date: new Date().toLocaleDateString('ar-SY'), items: cartSnap });
            localStorage.setItem('trendab_my_orders_v1', JSON.stringify(list.slice(0, 20)));
          }
        } catch (_) {}
        return origSubmit.apply(this, arguments);
      };
    }
  });
;

(function(){
    try {
      var hasCache = !!localStorage.getItem('bushra_online_v1');
      if (hasCache || window.__TRENDAB_SSR_STORE__) return;
      window.__trendabWaitingCloud = true;
      var showSkel = function() {
        var g = document.getElementById('productGrid');
        if (!g || !window.__trendabWaitingCloud) return;
        g.innerHTML = [1,2,3,4].map(function(){
          return '<div class="trendab-skel-card"><div class="trendab-skel-img"></div><div class="trendab-skel-line" style="width:70%"></div><div class="trendab-skel-line" style="width:45%"></div></div>';
        }).join('');
      };
      document.addEventListener('DOMContentLoaded', showSkel);
      setTimeout(function(){
        if (window.__trendabWaitingCloud) {
          window.__trendabWaitingCloud = false;
          if (typeof renderShop === 'function') renderShop();
        }
      }, 2200);
    } catch(_) {}
  })();
;

(function(){
  var hdr = document.querySelector('header');
  if (hdr) {
    window.addEventListener('scroll', function(){
      hdr.classList.toggle('hdr-scrolled', window.scrollY > 36);
    }, { passive: true });
  }
  function enhanceDrawer() {
    var body = document.getElementById('noonMenuBody');
    if (!body) return;
    if (!document.getElementById('tdDrawerHero')) {
      var hero = document.createElement('div');
      hero.id = 'tdDrawerHero';
      hero.className = 'td-drawer-hero';
      var _menuLogo = 'img/a-7cc340a026.jpg?v=20';
      try {
        var _hdrLogo = document.querySelector('header img[alt="TrendAB"], .hdr-brand img, header img.w-10');
        if (_hdrLogo && _hdrLogo.getAttribute('src')) _menuLogo = _hdrLogo.getAttribute('src');
      } catch (e0) {}
      hero.innerHTML = '<div class="tdh-top" onclick="if(window.goToStoreHome)goToStoreHome();if(window.closeNoonMenuDrawer)closeNoonMenuDrawer();" style="cursor:pointer;"><img id="tdDrawerLogo" src="' + _menuLogo + '" alt="تريند أَب" style="width:48px;height:48px;border-radius:12px;object-fit:cover;background:#fff;border:1px solid rgba(255,255,255,0.35);" onerror="this.onerror=null;this.src=\'img/a-7cc340a026.jpg?v=20\';" /><div class="tdh-name"><div dir="rtl" style="font-weight:900;font-size:20px;">تريند <span style="color:#5eead4;">أَ</span><span style="color:#99f6e4;">ب</span></div><small>تسوق بسهولة • أناقة بأسعار تناسبك</small></div></div>' +
        '<button type="button" class="tdh-login" onclick="window.closeNoonMenuDrawer&&window.closeNoonMenuDrawer();if(window.openMyAccountModal){window.openMyAccountModal();}else if(document.getElementById(\'drawerMyAccountBtn\')){document.getElementById(\'drawerMyAccountBtn\').click();}">حسابي وطلباتي</button>';
      var cards = document.createElement('div');
      cards.className = 'td-drawer-cards';
      var _ic = function(p){return '<span class="tdc-ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg></span>';};
      cards.innerHTML =
        '<button type="button" class="td-drawer-card" onclick="window.closeNoonMenuDrawer&&window.closeNoonMenuDrawer();if(window.openMyAccountModal){window.openMyAccountModal();}else if(document.getElementById(\'drawerMyAccountBtn\')){document.getElementById(\'drawerMyAccountBtn\').click();}">'+_ic('<path d="M6 2l-2 4v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6l-2-4z"/><path d="M4 6h16"/><path d="M16 10a4 4 0 0 1-8 0"/>')+'<span>طلباتي</span></button>' +
        '<button type="button" class="td-drawer-card" onclick="window.closeNoonMenuDrawer&&window.closeNoonMenuDrawer();var wb=document.getElementById(\'topWishlistBtn\');if(wb)wb.click();">'+_ic('<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>')+'<span>المفضلة</span></button>';
      body.insertBefore(cards, body.firstChild);
      body.insertBefore(hero, body.firstChild);
    }
    if (!document.getElementById('tdDrawerVer')) {
      try {
        if (window.TrendABAndroid && typeof window.TrendABAndroid.getAppVersion === 'function') {
          var v = window.TrendABAndroid.getAppVersion();
          if (v) {
            var verEl = document.createElement('div');
            verEl.id = 'tdDrawerVer';
            verEl.className = 'td-drawer-ver';
            verEl.textContent = 'الإصدار ' + v;
            body.appendChild(verEl);
          }
        }
      } catch (e) {}
    }
  }
  var origOpen = window.openNoonMenuDrawer;
  if (typeof origOpen === 'function') {
    window.openNoonMenuDrawer = function(){ origOpen.apply(this, arguments); enhanceDrawer(); };
  }
  document.addEventListener('DOMContentLoaded', enhanceDrawer);
})();
;

(function(){
  function normalizeDirectApkUrl(u) {
    u = String(u || '').trim();
    var m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([A-Za-z0-9_-]+)/i);
    if (m && m[1]) return 'https://drive.usercontent.google.com/download?id=' + m[1] + '&export=download&confirm=t';
    return u;
  }
  function syncSocialAndApkLinks() {
    var cfg = (window.state && window.state.storeConfig) || {};
    var tgUrl = (cfg.telegramUrl || '').trim() || 'https://t.me/TrendAB_Store';
    var apkUrl = normalizeDirectApkUrl(cfg.apkDownloadUrl) || tgUrl;
    var inApk = !!(window.TrendABAndroid);

    var tgFoot = document.getElementById('tgFooterLink');
    if (tgFoot) {
      if (tgUrl) { tgFoot.href = tgUrl; tgFoot.style.display = 'inline-flex'; }
      else { tgFoot.style.display = 'none'; }
    }
    var apkDirect = normalizeDirectApkUrl(cfg.apkDownloadUrl) || 'https://trendab-push.trendab-store.workers.dev/TrendAB.apk';
    var apkWrap = document.getElementById('apkDownloadFooterWrap');
    var apkBtn = document.getElementById('apkDownloadFooterBtn');
    if (apkWrap && apkBtn) {
      if (!inApk && apkUrl) { apkBtn.href = apkUrl; apkWrap.style.display = 'block'; }
      else { apkWrap.style.display = 'none'; }
    }
    var appBan = document.getElementById('tdBrowserAppBanner');
    var appBanBtn = document.getElementById('tdBrowserAppDownloadBtn');
    if (appBan && appBanBtn) {
      var dismissed = false;
      try { dismissed = sessionStorage.getItem('td_hide_app_banner') === '1'; } catch(_) {}
      if (!inApk && !dismissed) {
        appBanBtn.href = apkDirect;
        appBan.style.display = 'flex';
      } else {
        appBan.style.display = 'none';
      }
    }

    var body = document.getElementById('noonMenuBody');
    if (body) {
      var tgRow = document.getElementById('tdDrawerTgLink');
      if (tgUrl) {
        if (!tgRow) {
          tgRow = document.createElement('a');
          tgRow.id = 'tdDrawerTgLink';
          tgRow.target = '_blank';
          tgRow.rel = 'noopener noreferrer';
          tgRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:12px;border:1px solid rgba(148,163,184,0.2);margin-top:6px;text-decoration:none;font-size:13px;font-weight:700;color:inherit;';
          tgRow.innerHTML = '<span style="display:inline-flex;align-items:center;gap:8px;"><svg viewBox="0 0 24 24" width="16" height="16" fill="#0284c7"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg><span>قناة التيلجرام</span></span><span style="opacity:.5;">‹</span>';
          var siteRow = document.getElementById('tdDrawerSiteLink');
      if (!siteRow) {
        siteRow = document.createElement('a');
        siteRow.id = 'tdDrawerSiteLink';
        siteRow.href = 'https://trendab.web.app/?open_web=1';
        siteRow.target = '_blank';
        siteRow.rel = 'noopener noreferrer';
        siteRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-radius:12px;background:rgba(15,118,110,0.06);border:1px solid rgba(15,118,110,0.18);margin-top:8px;text-decoration:none;font-size:12px;font-weight:800;color:#0f766e;';
        siteRow.innerHTML = '<span>🌐 الموقع الرسمي</span><span dir="ltr" style="font-size:11px;opacity:.85;">trendab.web.app</span>';
        var verEl0 = document.getElementById('tdDrawerVer');
        if (verEl0) body.insertBefore(siteRow, verEl0); else body.appendChild(siteRow);
      }
      var ver = document.getElementById('tdDrawerVer');
          if (ver) body.insertBefore(tgRow, ver); else body.appendChild(tgRow);
        }
        tgRow.href = tgUrl;
      } else if (tgRow) { tgRow.remove(); }

      var apkRow = document.getElementById('tdDrawerApkLink');
      if (!inApk && apkUrl) {
        if (!apkRow) {
          apkRow = document.createElement('a');
          apkRow.id = 'tdDrawerApkLink';
          // direct download without blank tab
          apkRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:12px;background:rgba(15,118,110,0.08);border:1px solid rgba(15,118,110,0.25);margin-top:6px;text-decoration:none;font-size:13px;font-weight:800;color:#0f766e;';
          apkRow.innerHTML = '<span>📲 تحميل تطبيق الأندرويد</span><span style="opacity:.7;">‹</span>';
          var ver2 = document.getElementById('tdDrawerVer');
          if (ver2) body.insertBefore(apkRow, ver2); else body.appendChild(apkRow);
        }
        apkRow.href = apkUrl;
      } else if (apkRow) { apkRow.remove(); }
    }
  }

  function checkProductDeepLink() {
    if (window._tdDeepLinkHandled) return;
    try {
      var pid = new URLSearchParams(location.search).get('product');
      if (!pid) return;
      var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
      if (prods.some(function(p){ return String(p.id) === String(pid); }) && typeof window.openProductModal === 'function') {
        window._tdDeepLinkHandled = true;
        window.openProductModal(pid);
      }
    } catch (e) {}
  }

  var origApply = window.applyStoreConfig;
  if (typeof origApply === 'function') {
    window.applyStoreConfig = function(){ origApply.apply(this, arguments); syncSocialAndApkLinks(); checkProductDeepLink(); };
  }
  var origOpenDr = window.openNoonMenuDrawer;
  if (typeof origOpenDr === 'function') {
    window.openNoonMenuDrawer = function(){ origOpenDr.apply(this, arguments); syncSocialAndApkLinks(); };
  }
  document.addEventListener('DOMContentLoaded', function(){
    syncSocialAndApkLinks();
    setTimeout(checkProductDeepLink, 400);
    setTimeout(checkProductDeepLink, 1500);
  });
})();
;

window.openChatLightbox = function(src) {
  var m = document.getElementById('trendabChatLightbox');
  var im = document.getElementById('trendabChatLightboxImg');
  if (!m || !im || !src) return;
  im.src = src;
  m.classList.remove('hidden');
  m.classList.add('flex');
};
;

window.__fireTrendabPush = function(payload) {
  try {
    var w = (window.state && window.state.storeConfig && window.state.storeConfig.pushWorkerUrl) || 'https://trendab-push.trendab-store.workers.dev';
    if (!w || !/^https:\/\//i.test(w)) return;
    fetch(w, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true
    }).catch(function(){});
  } catch(_) {}
};
;

(function(){
  function __hasOpenOverlay(target) {
    var dr = document.getElementById('noonMenuDrawer');
    if (dr && dr.style.display !== 'none' && getComputedStyle(dr).display !== 'none') return true;
    if (target && target.closest && target.closest('#noonMenuDrawer, #noonMenuPanel')) return true;
    var ids = ['productModal','cartModal','aboutStoreModal','myAccountModal','orderModal','aiAssistModal','filterModal','allCatsModal','custNotifModal','trendabChatLightbox','chatProductModal'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && !el.classList.contains('hidden') && getComputedStyle(el).display !== 'none') return true;
    }
    if (typeof activeTab !== 'undefined' && activeTab !== 'shop') return true;
    return false;
  }

  // 1) Pull-to-Refresh when at top of page (only on main shop view with no drawer/modal open)
  var ptrStartY = 0, ptrPulling = false;
  document.addEventListener('touchstart', function(e){
    if (!__hasOpenOverlay(e.target) && window.scrollY <= 4 && e.touches && e.touches.length === 1) {
      ptrStartY = e.touches[0].clientY;
      ptrPulling = true;
    } else { ptrPulling = false; }
  }, { passive: true });
  document.addEventListener('touchend', function(e){
    if (!ptrPulling || !e.changedTouches || !e.changedTouches[0]) return;
    ptrPulling = false;
    if (__hasOpenOverlay(e.target)) return;
    var dy = e.changedTouches[0].clientY - ptrStartY;
    if (dy > 95 && window.scrollY <= 4) {
      if (typeof showToast === 'function') showToast('↻ جارٍ تحديث المتجر...');
      if (typeof window.syncFromCloud === 'function') {
        window.syncFromCloud().then(function(){
          var b = document.getElementById('tdOfflineBar');
          if (b && navigator.onLine) b.style.display = 'none';
        }).catch(function(){});
      }
    }
  }, { passive: true });

  // 2) SHEIN-Style Horizontal Swipe with live drag feedback on #tab-shop (never on story icons, hero, or carousels)
  var sx = 0, sy = 0, sDragging = false;
  document.addEventListener('touchstart', function(e){
    var t = e.target;
    sDragging = false;
    if (true || __hasOpenOverlay(t) || !t || !t.closest || !t.closest('#tab-shop') || t.closest('.h-scroll, .overflow-x-auto, #circularStoryRow, #quickFilterChips, #heroSlidesBar, #heroSliderTrack, #noonDealsSection, input, select')) {
      sx = 0; return;
    }
    if (e.touches && e.touches[0]) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }
  }, { passive: true });
  document.addEventListener('touchmove', function(e){
    if (!sx || !e.touches || !e.touches[0]) return;
    var dx = e.touches[0].clientX - sx;
    var dy = e.touches[0].clientY - sy;
    if (!sDragging && Math.abs(dx) > 26 && Math.abs(dx) > Math.abs(dy) * 1.8) sDragging = true;
    if (sDragging) {
      var g = document.getElementById('productGrid');
      if (g) {
        g.style.transition = 'none';
        var shift = Math.max(-64, Math.min(64, dx * 0.45));
        g.style.transform = 'translate3d(' + shift + 'px,0,0)';
        g.style.opacity = String(Math.max(0.6, 1 - Math.abs(shift) / 160));
      }
    }
  }, { passive: true });
  document.addEventListener('touchend', function(e){
    var g = document.getElementById('productGrid');
    if (!sx || !e.changedTouches || !e.changedTouches[0]) {
      if (g) { g.style.transition = ''; g.style.transform = ''; g.style.opacity = ''; }
      sDragging = false; return;
    }
    var dx = e.changedTouches[0].clientX - sx;
    var dy = e.changedTouches[0].clientY - sy;
    sx = 0; sDragging = false;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.7 && typeof renderShop === 'function') {
      var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
      var tabs = [{ type: 'filter', id: 'all' }, { type: 'filter', id: 'newest' }, { type: 'filter', id: 'deals' }, { type: 'filter', id: 'local' }];
      ['نسائي', 'رجالي', 'الأطفال', 'إلكترونيات'].forEach(function(cn){
        if (prods.some(function(p){ return String(p.category || '').indexOf(cn) !== -1; })) {
          tabs.push({ type: 'cat', id: 'cat:' + cn, cat: cn });
        }
      });
      if (tabs.length < 2) {
        if (g) { g.style.transition = ''; g.style.transform = ''; g.style.opacity = ''; }
        return;
      }
      var activeBtn = document.querySelector('#quickFilterChips .td-shein-tab.active');
      var curId = (activeBtn && activeBtn.getAttribute('data-shein-tab')) || (window._quickFilter || 'all');
      var idx = tabs.findIndex(function(x){ return x.id === curId; });
      if (idx === -1) idx = 0;
      var isNext = dx < 0;
      var nextIdx = isNext ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
      var target = tabs[nextIdx];
      var savedY = window.scrollY || 0;

      // 1. Slide current feed out smoothly
      if (g) {
        g.style.transition = 'transform 0.16s ease, opacity 0.16s ease';
        g.style.transform = 'translate3d(' + (isNext ? '-48px' : '48px') + ',0,0)';
        g.style.opacity = '0.25';
      }

      setTimeout(function() {
        // 2. Show AliExpress skeleton shimmer grid in place
        if (g) {
          var skel = '';
          for (var k = 0; k < 6; k++) {
            skel += '<div class="td-skel-card"><div class="td-skel-box" style="height:175px;width:100%;"></div><div style="padding:10px;"><div class="td-skel-box" style="height:12px;width:85%;border-radius:6px;"></div><div class="td-skel-box" style="height:12px;width:55%;border-radius:6px;margin-top:8px;"></div></div></div>';
          }
          g.style.transition = 'none';
          g.style.transform = 'translate3d(' + (isNext ? '36px' : '-36px') + ',0,0)';
          g.style.opacity = '0.9';
          g.innerHTML = skel;
          void g.offsetWidth;
          g.style.transition = 'transform 0.2s cubic-bezier(0.22,1,0.36,1), opacity 0.2s ease';
          g.style.transform = 'translate3d(0,0,0)';
          g.style.opacity = '1';
        }

        // 3. Switch tab & render new feed in place without yanking back to top!
        setTimeout(function() {
          if (target.type === 'cat') {
            if (typeof window._applySheinCatTab === 'function') window._applySheinCatTab(target.cat);
          } else if (typeof window._applyQuickChip === 'function') {
            window._applyQuickChip(target.id);
          }
          // Keep sticky header docked if user was scrolled down (no jump to 0!)
          if (savedY >= 120) {
            var gridTop = g ? Math.max(125, g.offsetTop - 135) : 125;
            window.scrollTo({ top: Math.min(savedY, gridTop), behavior: 'auto' });
          }
        }, 180);
      }, 150);
    } else if (g) {
      g.style.transition = 'transform 0.2s ease, opacity 0.2s ease';
      g.style.transform = 'translate3d(0,0,0)';
      g.style.opacity = '1';
    }
  }, { passive: true });
})();
;

window.openAboutStoreModal = function() {
  try {
    var wa = (window.state && window.state.whatsappNumber) ? String(window.state.whatsappNumber).replace(/[^0-9]/g, '') : '';
    var fb = (window.state && window.state.facebookUrl) ? String(window.state.facebookUrl).trim() : '';
    var tg = (window.state && window.state.storeConfig && window.state.storeConfig.telegramUrl) ? String(window.state.storeConfig.telegramUrl).trim() : 'https://t.me/TrendAB_Store';
    var waEl = document.getElementById('aboutWaLink');
    var fbEl = document.getElementById('aboutFbLink');
    var tgEl = document.getElementById('aboutTgLink');
    if (waEl && wa) waEl.href = 'https://wa.me/' + wa;
    if (fbEl && fb) fbEl.href = fb;
    if (tgEl) { if (tg) { tgEl.href = tg; tgEl.style.display = 'block'; } else { tgEl.style.display = 'none'; } }
  } catch(_) {}
  var m = document.getElementById('aboutStoreModal');
  if (m) { m.classList.remove('hidden'); m.classList.add('flex'); }
};
window.closeAboutStoreModal = function() {
  var m = document.getElementById('aboutStoreModal');
  if (m) { m.classList.add('hidden'); m.classList.remove('flex'); }
};
;

window.__tdCleanDigits = function(raw) {
  var s = String(raw || '').replace(/^C-/i, '').trim();
  if (/^\d{4,6}$/.test(s)) return s.slice(-4);
  var h = 0;
  for (var i = 0; i < s.length; i++) { h = ((h * 31) + s.charCodeAt(i)) % 9000; }
  return String(1000 + Math.abs(h));
};
;

window._applySheinCatTab = function(catName) {
  window._quickFilter = 'all';
  if (typeof activeCategory !== 'undefined') activeCategory = catName || 'الكل';
  if (typeof activeSubCategory !== 'undefined') activeSubCategory = 'الكل';
  if (typeof renderQuickFilterChips === 'function') renderQuickFilterChips();
  if (typeof renderShop === 'function') renderShop();
  if (catName && catName !== 'الكل' && !document.getElementById('tdFeedViewport')) {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
};
;

(function(){
  function syncCategoryPageView() {
    var cat = (typeof activeCategory !== 'undefined') ? activeCategory : 'الكل';
    var qf = window._quickFilter || 'all';
    var isHome = (cat === 'الكل' && qf === 'all' && !(typeof searchQuery !== 'undefined' && searchQuery));
    var rail = document.getElementById('tdCatRail');
    if (rail) rail.style.display = isHome ? '' : 'none';
    var heroSlides = document.getElementById('heroSlidesBar');
    var stories = document.getElementById('circularStoryRow');
    var deals = document.getElementById('noonDealsSection');
    var catHero = document.getElementById('tdCategoryHero');
    document.body.classList.toggle('td-in-cat', !isHome);
    if (heroSlides) heroSlides.style.display = isHome ? '' : 'none';
    if (stories) stories.style.display = isHome ? '' : 'none';
    if (deals && !isHome) deals.classList.add('hidden');
    if (!catHero) return;
    if (isHome) {
      catHero.classList.add('hidden');
      return;
    }
    catHero.classList.remove('hidden');
    var titles = {
      'newest': 'وصل حديثاً',
      'deals': 'أقوى التخفيضات',
      'local': 'التوصيل المحلي السريع',
      'global': 'تسوق عالمي مستورد',
      'cheap': 'الأقل سعراً',
      'نسائي': 'الأزياء النسائية',
      'رجالي': 'الأزياء الرجالية',
      'الأطفال': 'أزياء الأطفال',
      'إلكترونيات': 'ساعات وإلكترونيات'
    };
    var tEl = document.getElementById('tdCatHeroTitle');
    var sEl = document.getElementById('tdCatHeroSub');
    var subsEl = document.getElementById('tdCatHeroSubs');
    var key = cat !== 'الكل' ? cat : qf;
    if (tEl) tEl.textContent = titles[key] || ('📂 ' + key);
    var cntEl = document.getElementById('productCount');
    if (sEl) sEl.textContent = cntEl ? ('متوفر الآن: ' + cntEl.textContent) : 'تشكيلة مختارة بعناية';
    if (subsEl) {
      var storyList = typeof window.getActiveStoryIcons === 'function' ? window.getActiveStoryIcons() : [];
      var match = storyList.find(function(x){ return x.label === cat || (x.action && x.action === 'cat:' + cat); });
      var subs = (match && Array.isArray(match.subs)) ? match.subs.filter(Boolean) : [];
      if (subs.length) {
        var curSub = (typeof activeSubCategory !== 'undefined') ? activeSubCategory : 'الكل';
        var btns = ['الكل'].concat(subs).map(function(sb){
          var act = curSub === sb;
          var safeSb = String(sb).replace(/'/g, "\\'");
          return '<button type="button" onclick="if(typeof activeSubCategory!==\'undefined\')activeSubCategory=\'' + safeSb + '\';if(typeof renderShop===\'function\')renderShop();" style="flex-shrink:0;padding:4px 11px;border-radius:999px;font-size:11px;font-weight:800;border:1px solid rgba(255,255,255,0.28);cursor:pointer;background:' + (act ? '#ffffff' : 'rgba(255,255,255,0.12)') + ';color:' + (act ? '#0f766e' : '#ffffff') + ';">' + sb + '</button>';
        }).join('');
        subsEl.innerHTML = btns;
        subsEl.style.display = 'flex';
      } else {
        subsEl.innerHTML = '';
        subsEl.style.display = 'none';
      }
    }
  }
  window.__syncCategoryPageView = syncCategoryPageView;
  document.addEventListener('DOMContentLoaded', function(){
    if (typeof window.renderShop === 'function' && !window.__tdWrappedRenderShopV43) {
      window.__tdWrappedRenderShopV43 = true;
      var orig = window.renderShop;
      window.renderShop = function() {
        var r = orig.apply(this, arguments);
        syncCategoryPageView();
        return r;
      };
    }
    setTimeout(syncCategoryPageView, 250);
  });
})();
;

(function(){
  function ensureOfflineBanner() {
    var el = document.getElementById('tdOfflineBanner');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'tdOfflineBanner';
    el.style.cssText = 'display:none;width:100%;background:#f8fafc;color:#475569;padding:8px 14px;font-size:11.5px;font-weight:800;align-items:center;justify-content:space-between;gap:8px;border-bottom:1px solid #e2e8f0;';
    el.innerHTML =
      '<div style="display:flex;align-items:center;gap:7px;min-width:0;">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/><path d="M10.71 5.05A16 16 0 0 1 22.58 9"/><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>' +
        '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">تعذر الاتصال بالشبكة، تحقق من الإنترنت</span>' +
      '</div>' +
      '<button type="button" id="tdOfflineRetryBtn" style="padding:4px 11px;border-radius:99px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;font-size:11px;font-weight:800;cursor:pointer;flex-shrink:0;">إعادة المحاولة</button>';
    var hdr = document.querySelector('header');
    if (hdr && hdr.parentNode) hdr.parentNode.insertBefore(el, hdr.nextSibling);
    else document.body.insertBefore(el, document.body.firstChild);

    el.querySelector('#tdOfflineRetryBtn').onclick = function() {
      if (navigator.onLine) {
        updateConnUI(true);
        if (typeof window.syncFromCloud === 'function') window.syncFromCloud();
        if (typeof showToast === 'function') showToast('✓ جاري تحديث المتجر...');
      } else {
        if (typeof showToast === 'function') showToast('تعذر الاتصال بالشبكة، تحقق من الإنترنت');
      }
    };
    return el;
  }

  function updateConnUI(isOnline) {
    var oldBar = document.getElementById('tdOfflineBar');
    if (oldBar) oldBar.style.display = 'none';
    var banner = ensureOfflineBanner();
    if (banner) banner.style.display = isOnline ? 'none' : 'flex';
    var dot = document.getElementById('tdAiStatusDot');
    var txt = document.getElementById('tdAiStatusText');
    if (dot && txt) {
      if (isOnline) {
        dot.style.background = '#10b981';
        txt.textContent = 'متصل الآن • اسأل عن أي منتج';
      } else {
        dot.style.background = '#f59e0b';
        txt.textContent = 'وضع عدم الاتصال • تصفح المنتجات المتاحة';
      }
    }
  }
  window.__tdUpdateConnUI = updateConnUI;
  window.addEventListener('online', function(){ updateConnUI(true); });
  window.addEventListener('offline', function(){ updateConnUI(false); });
  document.addEventListener('DOMContentLoaded', function(){
    updateConnUI(navigator.onLine !== false);
  });
})();
;

(function(){
  function syncBar() {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (window.TrendABAndroid && typeof window.TrendABAndroid.setSystemTheme === 'function') {
      try { window.TrendABAndroid.setSystemTheme(isDark); } catch(_) {}
    }
  }
  document.addEventListener('DOMContentLoaded', function(){
    syncBar();
    if (typeof window.toggleStoreTheme === 'function' && !window.__tdWrapThemeV47) {
      window.__tdWrapThemeV47 = true;
      var orig = window.toggleStoreTheme;
      window.toggleStoreTheme = function() {
        var r = orig.apply(this, arguments);
        syncBar();
        return r;
      };
    }
  });
  document.addEventListener('click', function(e){
    var btn = e.target && e.target.closest ? e.target.closest('button, .td-shein-tab') : null;
    if (btn && window.TrendABAndroid && typeof window.TrendABAndroid.hapticTap === 'function') {
      try { window.TrendABAndroid.hapticTap(); } catch(_) {}
    }
  }, { passive: true });
})();
;

(function(){
  function cmpVer(a, b) {
    var pa = String(a || '').replace(/[^0-9.]/g, '').split('.').map(Number);
    var pb = String(b || '').replace(/[^0-9.]/g, '').split('.').map(Number);
    for (var i = 0; i < Math.max(pa.length, pb.length, 3); i++) {
      var x = pa[i] || 0, y = pb[i] || 0;
      if (x > y) return 1;
      if (x < y) return -1;
    }
    return 0;
  }
  window.dismissAppUpdateModal = function() {
    var m = document.getElementById('tdAppUpdateModal');
    if (m) { m.classList.add('hidden'); m.classList.remove('flex'); }
    if (window._tdLatestApkVer) {
      try { sessionStorage.setItem('td_skip_apk_ver', window._tdLatestApkVer); } catch(_) {}
    }
  };
  window.checkTrendabAppUpdate = function() {
    if (!window.TrendABAndroid || typeof window.TrendABAndroid.getAppVersion !== 'function') return;
    var cfg = (window.state && window.state.storeConfig) || {};
    var latest = String(cfg.latestAppVersion || '').trim();
    var dlUrl = String(cfg.apkDownloadUrl || '').trim();
    var _gm = dlUrl.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([A-Za-z0-9_-]+)/i);
    if (_gm && _gm[1]) dlUrl = 'https://drive.usercontent.google.com/download?id=' + _gm[1] + '&export=download&confirm=t';
    if (!latest || !dlUrl) return;
    var installed = '';
    try { installed = String(window.TrendABAndroid.getAppVersion() || '').trim(); } catch(_) {}
    if (!installed || cmpVer(latest, installed) <= 0) return;
    try { if (sessionStorage.getItem('td_skip_apk_ver') === latest) return; } catch(_) {}
    window._tdLatestApkVer = latest;
    var card = document.getElementById('tdAppUpdateCard');
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (card) {
      card.style.background = isDark ? '#141B23' : '#ffffff';
      card.style.color = isDark ? '#F3F4F6' : '#1c1917';
    }
    var badge = document.getElementById('tdAppUpdateVerBadge');
    if (badge) badge.textContent = 'الإصدار ' + latest + ' متاح الآن';
    var btn = document.getElementById('tdAppUpdateDownloadBtn');
    if (btn) {
      var isDirectFile = /\.apk(?:$|[?#])/i.test(dlUrl) || /^https?:\/\/(?!trendab\.web\.app|trendab-sy\.github\.io)/i.test(dlUrl);
      var finalUrl = isDirectFile ? dlUrl : (dlUrl + (dlUrl.indexOf('?') === -1 ? '?open_web=1' : '&open_web=1'));
      btn.href = finalUrl;
    }
    var m = document.getElementById('tdAppUpdateModal');
    if (m) { m.classList.remove('hidden'); m.classList.add('flex'); }
  };
  document.addEventListener('DOMContentLoaded', function(){
    setTimeout(window.checkTrendabAppUpdate, 2200);
    if (typeof window.syncFromCloud === 'function' && !window.__tdWrapUpdSync) {
      window.__tdWrapUpdSync = true;
      var orig = window.syncFromCloud;
      window.syncFromCloud = function() {
        return Promise.resolve(orig.apply(this, arguments)).then(function(r){
          setTimeout(window.checkTrendabAppUpdate, 300);
          return r;
        });
      };
    }
  });
})();
;

(function(){
  document.addEventListener('click', function(e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('.quick-add-btn, [data-sradd], button, a')) return;
    var card = t.closest('[data-pid], [onclick*="openProductModal"]');
    if (!card) return;
    var pid = card.getAttribute('data-pid') || '';
    if (!pid) {
      var oc = card.getAttribute('onclick') || '';
      var m = oc.match(/openProductModal\(['"]([^'"]+)['"]\)/);
      if (m) pid = m[1];
    }
    if (!pid) return;
    var mNow = document.getElementById('productModal');
    if (mNow && mNow.style.display === 'none') mNow.style.display = '';
    setTimeout(function() {
      var modal = document.getElementById('productModal');
      if (modal && (modal.classList.contains('hidden') || getComputedStyle(modal).display === 'none') && typeof window.openProductModal === 'function') {
        modal.style.display = '';
        try { window.openProductModal(pid); } catch(_) {}
      }
    }, 50);
  }, false);
})();
;

(function(){
  document.addEventListener('DOMContentLoaded', function(){
    if (typeof window.openProductModal === 'function' && !window.__tdWrapDisplayV56) {
      window.__tdWrapDisplayV56 = true;
      var orig = window.openProductModal;
      window.openProductModal = function() {
        var pm = document.getElementById('productModal');
        if (pm) pm.style.display = '';
        return orig.apply(this, arguments);
      };
    }
  });
})();
;

(function(){
  document.addEventListener('DOMContentLoaded', function(){
    var grid = document.getElementById('productGrid');
    if (grid && (!window.state || !window.state.products || !window.state.products.length)) {
      grid.innerHTML = '<div class="td-skel"></div>'.repeat(4);
    }
  });
})();
;

(function(){
  var timerId = null;
  window.tdHandlePromoBarClick = function() {
    var cfg = (window.state && window.state.storeConfig) || {};
    var code = String(cfg.promoCouponCode || '').trim();
    if (code && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(function(){});
      if (typeof showToast === 'function') showToast('🎟️ تم نسخ كود الخصم: ' + code);
    }
    if (typeof window._applyQuickChip === 'function') window._applyQuickChip('deals');
  };
  window.tdSyncPromoBar = function(overrideCfg) {
    try { var _b = document.getElementById('tdPromoMarqueeBar'); if (_b) _b.style.display = 'none'; if (typeof timerId !== 'undefined' && timerId) { clearInterval(timerId); timerId = null; } } catch(_) {}
    return;
    var bar = document.getElementById('tdPromoMarqueeBar');
    if (!bar) return;
    var cfg = overrideCfg || (window.state && window.state.storeConfig) || {};
    var en = !!cfg.promoTickerEnabled;
    var endTs = Number(cfg.promoTickerEnd || 0);
    if (!en || (endTs > 0 && Date.now() >= endTs)) {
      bar.style.display = 'none';
      if (timerId) { clearInterval(timerId); timerId = null; }
      return;
    }
    var txtEl = document.getElementById('tdPromoMarqueeText');
    var code = String(cfg.promoCouponCode || '').trim();
    var pct = Number(cfg.promoCouponPercent || 0);
    var msg = String(cfg.promoTickerText || '🔥 عروض TrendAB الحصرية لفترة محدودة!');
    if (code && pct > 0) msg += '  •  استخدم كود: ' + code + ' لخصم ' + pct + '%';
    else if (pct > 0 && msg.indexOf('%') === -1) msg += '  •  خصم ' + pct + '%';
    if (txtEl) txtEl.textContent = msg;
    bar.style.display = 'flex';
    var tBadge = document.getElementById('tdPromoTimerBadge');
    if (timerId) { clearInterval(timerId); timerId = null; }
    if (endTs > 0 && tBadge) {
      tBadge.style.display = 'inline-block';
      function tick() {
        var rem = Math.max(0, endTs - Date.now());
        if (rem <= 0) {
          bar.style.display = 'none';
          clearInterval(timerId); timerId = null;
          return;
        }
        var hrs = Math.floor(rem / 3600000);
        var mins = Math.floor((rem % 3600000) / 60000);
        var secs = Math.floor((rem % 60000) / 1000);
        tBadge.textContent = '⏳ ' + String(hrs).padStart(2,'0') + ':' + String(mins).padStart(2,'0') + ':' + String(secs).padStart(2,'0');
      }
      tick();
      timerId = setInterval(tick, 1000);
    } else if (tBadge) {
      tBadge.style.display = 'none';
    }
  };

  // Hook applyStoreConfig immediately (not waiting for DOMContentLoaded)
  if (typeof window.applyStoreConfig === 'function' && !window.__tdWrapApplyPromoV62) {
    window.__tdWrapApplyPromoV62 = true;
    var origApply = window.applyStoreConfig;
    window.applyStoreConfig = function() {
      var r = origApply.apply(this, arguments);
      window.tdSyncPromoBar();
      return r;
    };
  }
  // Direct Firebase fallback fetch so promo bar always syncs immediately on load
  try {
    fetch('https://bushra-online-4f2d7-default-rtdb.firebaseio.com/storeConfig.json?t=' + Date.now())
      .then(function(r){ return r.ok ? r.json() : null; })
      .then(function(cfg){
        if (cfg && typeof cfg === 'object') {
          if (window.state) window.state.storeConfig = Object.assign({}, window.state.storeConfig || {}, cfg);
          window.tdSyncPromoBar(cfg);
        }
      }).catch(function(){});
  } catch(_) {}
  window.tdSyncPromoBar();
})();
;

window.tdHandleNotifRoute = function(tab, pid, cat) {
  try {
    window.__tdOpenedFromNotif = true;
    ['productModal', 'cartModal', 'aiAssistModal', 'allCatsModal', 'chatProductModal'].forEach(function(id) {
      var m = document.getElementById(id);
      if (m) { m.classList.add('hidden'); m.style.display = ''; }
    });
    var dr = document.getElementById('noonMenuDrawer');
    if (dr) dr.style.display = 'none';
    document.body.style.overflow = '';
  } catch(_) {}

  var t = String(tab || '').trim();
  var p = String(pid || '').trim();
  var c = String(cat || '').trim();

  if (p) {
    if (typeof switchTab === 'function') switchTab('shop');
    var tries = 0;
    (function tryOpenProd() {
      var list = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
      var found = list.find(function(x) { return String(x.id) === p; });
      if (found && typeof window.openProductModal === 'function') {
        window.openProductModal(p);
      } else if (tries < 40) {
        tries++;
        setTimeout(tryOpenProd, 250);
      }
    })();
    return;
  }

  if (t === 'messages' || c === 'chat') {
    if (typeof switchTab === 'function') switchTab('messages');
    setTimeout(function() {
      try {
        if (typeof renderMessages === 'function') renderMessages();
        var box = document.getElementById('chatMessagesBox');
        if (box) box.scrollTop = box.scrollHeight;
      } catch(_) {}
    }, 120);
    return;
  }

  if (t === 'offers' || t === 'deals' || c === 'offers') {
    if (typeof switchTab === 'function') switchTab('shop');
    setTimeout(function() {
      if (typeof window._applyQuickChip === 'function') window._applyQuickChip('deals');
      else if (typeof handleCustomButton === 'function') handleCustomButton('deals');
    }, 80);
    return;
  }

  if (t === 'posts' || t === 'newest' || c === 'posts') {
    if (typeof switchTab === 'function') switchTab('shop');
    setTimeout(function() {
      if (typeof window._applyQuickChip === 'function') window._applyQuickChip('newest');
      else if (typeof handleCustomButton === 'function') handleCustomButton('newest');
    }, 80);
    return;
  }

  if (t && typeof switchTab === 'function') {
    switchTab(t);
  }
};
;

window.tdOpenLightbox = function(src) {
  var m = document.getElementById('tdLightboxModal');
  var im = document.getElementById('tdLightboxImg');
  if (!m || !im || !src) return;
  im.classList.remove('td-zoomed');
  im.src = src;
  m.classList.remove('hidden');
};
window.tdCloseLightbox = function() {
  var m = document.getElementById('tdLightboxModal');
  if (m) m.classList.add('hidden');
};
window.tdGoCartFromToast = function() {
  var t = document.getElementById('tdMiniCartToast');
  if (t) t.classList.remove('show');
  var pm = document.getElementById('productModal');
  if (pm) { pm.classList.add('hidden'); pm.style.display = ''; }
  document.body.style.overflow = '';
  if (typeof switchTab === 'function') switchTab('cart');
};
(function(){
  var wrap = document.getElementById('modalGalleryWrap');
  if (wrap && !wrap.__tdLbBound) {
    wrap.__tdLbBound = true;
    var tx = 0, ty = 0;
    wrap.addEventListener('touchstart', function(e){
      if (e.touches && e.touches[0]) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }
    }, { passive: true });
    wrap.addEventListener('click', function(e){
      if (e.target && e.target.closest && e.target.closest('button')) return;
      var trk = document.getElementById('modalGalleryTrack');
      if (!trk) return;
      var imgs = trk.querySelectorAll('img');
      if (!imgs.length) return;
      var active = imgs[0];
      var m = (trk.style.transform || '').match(/-?(\d+)%/);
      if (m) {
        var idx = Math.round(Number(m[1]) / 100);
        if (imgs[idx]) active = imgs[idx];
      }
      if (active && active.src) window.tdOpenLightbox(active.src);
    });
  }
  if (typeof window.addToCart === 'function' && !window.__tdMiniCartHooked) {
    window.__tdMiniCartHooked = true;
    var origAdd = window.addToCart;
    var mcTimer = 0;
    window.addToCart = function() {
      var res = origAdd.apply(this, arguments);
      try {
        if (window.TrendABAndroid && typeof window.TrendABAndroid.hapticTap === 'function') window.TrendABAndroid.hapticTap();
        var t = document.getElementById('tdMiniCartToast');
        if (t) {
          t.classList.add('show');
          if (mcTimer) clearTimeout(mcTimer);
          mcTimer = setTimeout(function(){ t.classList.remove('show'); }, 3200);
        }
      } catch(_) {}
      return res;
    };
  }
})();
;

document.addEventListener('keydown',function(e){if(e.key==='Escape'&&typeof window.tdCloseLightbox==='function')window.tdCloseLightbox();});
;

(function() {
  var RV_KEY = 'td_recently_viewed_v1';
  var esc = window.__esc || function(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); };

  function getRv() { try { return JSON.parse(localStorage.getItem(RV_KEY) || '[]'); } catch(_) { return []; } }
  function saveRv(id) {
    if (!id) return;
    var list = getRv().filter(function(x){ return String(x) !== String(id); });
    list.unshift(String(id));
    try { localStorage.setItem(RV_KEY, JSON.stringify(list.slice(0, 14))); } catch(_) {}
  }

  window.tdRenderRecentlyViewed = function() { return;
    var host = document.getElementById('tdDrawerRvHost');
    if (!host || !window.state || !Array.isArray(window.state.products)) return;
    var ids = getRv();
    var items = ids.map(function(id){
      return window.state.products.find(function(p){ return String(p.id) === String(id); });
    }).filter(Boolean);
    var sec = document.getElementById('tdRecentlyViewedSection');
    if (items.length < 1) { if (sec) sec.style.display = 'none'; return; }
    if (!sec) {
      sec = document.createElement('section');
      sec.id = 'tdRecentlyViewedSection';
      sec.className = 'space-y-2 pt-2 border-t border-stone-200/70';
      sec.style.marginTop = '4px';
      host.appendChild(sec);
      sec.addEventListener('click', function(e) {
        var card = e.target && e.target.closest ? e.target.closest('[data-rv-pid]') : null;
        if (card && typeof window.openProductModal === 'function') {
          if (typeof window.closeNoonMenuDrawer === 'function') window.closeNoonMenuDrawer();
          window.openProductModal(card.getAttribute('data-rv-pid'));
        }
      });
    }
    sec.style.display = 'block';
    sec.innerHTML =
      '<div class="flex items-center justify-between px-0.5">' +
        '<h3 class="text-sm font-extrabold text-stone-900">👀 شاهدته مؤخراً</h3>' +
        '<span class="text-[11px] font-bold text-stone-500">' + items.length + ' منتجات</span>' +
      '</div>' +
      '<div class="h-scroll pb-1" style="gap:10px;">' +
        items.map(function(p) {
          var img = p.image || (Array.isArray(p.images) && p.images[0]) || '';
          var disc = Number(p.discount || 0);
          var usd = Number(p.priceUsd || 0) * (1 - disc / 100);
          var priceTxt = (typeof formatPrice === 'function') ? formatPrice(usd) : ('$' + usd.toFixed(0));
          return '<button type="button" class="td-rv-card" data-rv-pid="' + esc(p.id) + '">' +
            '<img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="eager" decoding="sync" />' +
            '<div style="padding:7px 8px;">' +
              '<div class="td-rv-title text-[11px] font-extrabold text-stone-800 truncate">' + esc(p.name) + '</div>' +
              '<div class="text-[11px] font-black text-emerald-700 mt-0.5">' + esc(priceTxt) + '</div>' +
            '</div>' +
          '</button>';
        }).join('') +
      '</div>';
  };

  if (typeof window.openProductModal === 'function' && !window.__tdV75RvHooked) {
    window.__tdV75RvHooked = true;
    var origOpen = window.openProductModal;
    window.openProductModal = function(pid) {
      saveRv(pid);
      setTimeout(window.tdRenderRecentlyViewed, 120);
      return origOpen.apply(this, arguments);
    };
  }

  // Smooth Back-to-Top button visibility
  var topBtn = document.getElementById('tdBackToTopBtn');
  var scrollTicking = false;
  window.addEventListener('scroll', function() {
    if (!topBtn || scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(function() {
      scrollTicking = false;
      topBtn.classList.toggle('show', window.scrollY > 520);
    });
  }, { passive: true });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && typeof window.tdCloseLightbox === 'function') window.tdCloseLightbox();
  });

  document.addEventListener('DOMContentLoaded', function() {
    setTimeout(window.tdRenderRecentlyViewed, 400);
  });
})();
;

(function() {
  var esc = window.__esc || function(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); };
  function dbBase() { return (typeof CLOUD_DB_URL !== 'undefined' && CLOUD_DB_URL) ? CLOUD_DB_URL.replace(/\/$/, '') : 'https://bushra-online-4f2d7-default-rtdb.firebaseio.com'; }

  // 1) Color-to-Image switching inside #productModal
  document.addEventListener('click', function(e) {
    var btn = e.target && e.target.closest ? e.target.closest('#modalColors button') : null;
    if (!btn || !window.selectedModalProduct) return;
    var p = window.selectedModalProduct;
    var colorName = (btn.getAttribute('data-color') || btn.textContent || '').trim();
    var cmap = p.colorImages || {};
    var targetUrl = cmap[colorName];
    if (!targetUrl && Array.isArray(p.colors)) {
      var found = p.colors.find(function(c){ return c && typeof c === 'object' && (c.name === colorName || c.label === colorName) && c.image; });
      if (found) targetUrl = found.image;
    }
    if (!targetUrl) return;
    var trk = document.getElementById('modalGalleryTrack');
    if (!trk) return;
    var imgs = Array.from(trk.querySelectorAll('img'));
    var idx = imgs.findIndex(function(im){ return im.getAttribute('src') === targetUrl || im.src === targetUrl; });
    if (idx >= 0 && typeof window._modalSetImg === 'function') {
      window._modalSetImg(idx);
    } else if (imgs[0]) {
      imgs[0].src = targetUrl;
      if (typeof window._modalSetImg === 'function') window._modalSetImg(0);
    }
  }, true);

  // 2) Customer Reviews inside #productModal
  var revRating = 5;
  function ensureReviewsBox() {
    var anchor = document.getElementById('tdModalStickyActions') || document.getElementById('modalColorsWrap') || document.getElementById('modalDesc');
    if (!anchor) return null;
    var box = document.getElementById('tdReviewsBox');
    if (!box) {
      box = document.createElement('div');
      box.id = 'tdReviewsBox';
      anchor.parentNode.insertBefore(box, anchor.nextSibling);
    }
    return box;
  }

  window.tdLoadProductReviews = async function(pid) {
    var box = ensureReviewsBox();
    if (!box || !pid) return;
    box.innerHTML = '<div class="flex items-center justify-between"><span class="text-xs font-extrabold text-stone-800">⭐ تقييمات المشترين</span>' + ((window.state && Array.isArray(window.state.orders) && window.state.orders.length > 0) ? '<button type="button" id="tdToggleRevFormBtn" class="text-[11px] font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">✍️ قيّم مشترياتك</button>' : '<span class="text-[10.5px] font-bold text-stone-400">متاح بعد الشراء</span>') + '</div><div id="tdRevList" class="text-[11px] text-stone-500 mt-1.5">جارٍ تحميل التقييمات...</div><div id="tdRevFormWrap" class="hidden mt-2.5 pt-2.5 border-t border-stone-200 space-y-2"></div>';
    var toggleBtn = document.getElementById('tdToggleRevFormBtn');
    var formWrap = document.getElementById('tdRevFormWrap');
    if (toggleBtn && formWrap) {
      toggleBtn.onclick = function() {
        formWrap.classList.toggle('hidden');
        if (!formWrap.innerHTML) {
          revRating = 5;
          formWrap.innerHTML =
            '<div class="flex items-center gap-1" id="tdRevStars">' +
              [1,2,3,4,5].map(function(n){ return '<button type="button" class="td-star-btn on" data-s="' + n + '">⭐</button>'; }).join('') +
            '</div>' +
            '<input id="tdRevName" class="w-full px-2.5 py-1.5 text-xs rounded-lg border border-stone-200 bg-white" placeholder="اسمك (اختياري)" />' +
            '<textarea id="tdRevText" rows="2" class="w-full px-2.5 py-1.5 text-xs rounded-lg border border-stone-200 bg-white" placeholder="اكتب رأيك بالمنتج بكل صراحة..."></textarea>' +
            '<button type="button" id="tdRevSubmitBtn" class="w-full py-2 rounded-xl text-xs font-extrabold text-white" style="background:#0F766E;">إرسال التقييم للمراجعة</button>';
          formWrap.querySelectorAll('.td-star-btn').forEach(function(sb) {
            sb.onclick = function() {
              revRating = Number(sb.getAttribute('data-s') || 5);
              formWrap.querySelectorAll('.td-star-btn').forEach(function(x){
                x.classList.toggle('on', Number(x.getAttribute('data-s')) <= revRating);
              });
            };
          });
          document.getElementById('tdRevSubmitBtn').onclick = async function() {
            var txt = (document.getElementById('tdRevText').value || '').trim();
            var nm = (document.getElementById('tdRevName').value || '').trim() || 'زبون TrendAB';
            if (txt.length < 3) { if (typeof showToast === 'function') showToast('اكتب تعليقاً قصيراً أولاً'); return; }
            this.disabled = true; this.textContent = 'جارٍ الإرسال...';
            try {
              var rid = 'r_' + Date.now() + '_' + Math.random().toString(36).slice(2,6);
              var r = await fetch(dbBase() + '/pendingReviews/' + encodeURIComponent(pid) + '/' + rid + '.json', {
                method: 'PUT', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: rid, productId: pid, name: nm.slice(0,40), stars: revRating, text: txt.slice(0,300), ts: Date.now() })
              });
              if (r.ok) {
                formWrap.innerHTML = '<div class="text-xs font-bold text-emerald-700 py-1">✅ شكراً لك! سيظهر تقييمك فور موافقة الإدارة.</div>';
              } else {
                this.disabled = false; this.textContent = 'إرسال التقييم للمراجعة';
                if (typeof showToast === 'function') showToast('تعذر إرسال التقييم حالياً');
              }
            } catch(_) {
              this.disabled = false; this.textContent = 'إرسال التقييم للمراجعة';
            }
          };
        }
      };
    }
    try {
      var res = await fetch(dbBase() + '/reviews/' + encodeURIComponent(pid) + '.json?t=' + Date.now());
      var data = res.ok ? await res.json() : null;
      var listEl = document.getElementById('tdRevList');
      if (!listEl) return;
      var arr = data && typeof data === 'object' ? Object.values(data).filter(Boolean).sort(function(a,b){ return (b.ts||0)-(a.ts||0); }) : [];
      if (!arr.length) {
        listEl.innerHTML = '<span class="text-stone-400">لا توجد تقييمات منشورة بعد — كن أول من يقيّم!</span>';
        return;
      }
      var avg = (arr.reduce(function(s,x){ return s + Number(x.stars||5); }, 0) / arr.length).toFixed(1);
      listEl.innerHTML = '<div class="text-[11px] font-extrabold text-amber-600 mb-1">التقييم العام: ' + avg + ' / 5 (' + arr.length + ')</div>' +
        arr.slice(0, 5).map(function(rv) {
          var stars = '⭐'.repeat(Math.max(1, Math.min(5, Number(rv.stars || 5))));
          return '<div class="td-rev-item"><div class="flex items-center justify-between font-extrabold"><span>' + esc(rv.name || 'زبون') + '</span><span>' + stars + '</span></div><div class="mt-0.5 opacity-90">' + esc(rv.text || '') + '</div></div>';
        }).join('');
    } catch(_) {}
  };

  if (typeof window.openProductModal === 'function' && !window.__tdV79Hooked) {
    window.__tdV79Hooked = true;
    var origOpen = window.openProductModal;
    window.openProductModal = function(pid) {
      var res = origOpen.apply(this, arguments);
      setTimeout(function(){ window.tdLoadProductReviews(pid); }, 100);
      return res;
    };
  }

  // 3) Live Order Status sync inside #myAccountModal
  window.tdSyncLiveOrderStatuses = async function() {
    var modal = document.getElementById('myAccountModal');
    if (!modal || !window.state || !Array.isArray(window.state.orders) || !window.state.orders.length) return;
    var changed = false;
    await Promise.all(window.state.orders.slice(0, 8).map(async function(o) {
      if (!o || !o.id) return;
      try {
        var r = await fetch(dbBase() + '/orderStatus/' + encodeURIComponent(o.id) + '.json?t=' + Date.now());
        if (r.ok) {
          var d = await r.json();
          if (d && d.status && d.status !== o.status) {
            o.status = d.status;
            changed = true;
          }
        }
      } catch(_) {}
    }));
    if (changed) {
      if (typeof saveState === 'function') saveState();
      if (typeof renderMyAccountModal === 'function') renderMyAccountModal();
    }
  };
  document.addEventListener('click', function(e) {
    if (e.target && e.target.closest && e.target.closest('[onclick*="myAccountModal"], #drawerAccountBtn, #btnMyAccount')) {
      setTimeout(window.tdSyncLiveOrderStatuses, 180);
    }
  }, true);
})();
;

;(function() {
  if (typeof window.openProductModal === 'function' && !window.__tdV80ColorHooked) {
    window.__tdV80ColorHooked = true;
    var origOpen = window.openProductModal;
    window.openProductModal = function(pid) {
      var res = origOpen.apply(this, arguments);
      try {
        var p = window.selectedModalProduct;
        var colorsWrap = document.getElementById('modalColorsWrap');
        var colorsBox = document.getElementById('modalColors');
        var imgs = [];
        if (p) {
          if (Array.isArray(p.images) && p.images.length) imgs = p.images.filter(Boolean);
          else if (p.image) imgs = [p.image];
        }
        var hasExplicitColors = p && Array.isArray(p.colors) && p.colors.length > 0;
        if (!hasExplicitColors && imgs.length > 1 && colorsWrap && colorsBox) {
          colorsWrap.classList.remove('hidden');
          var curLabel = 'شكل 1';
          window.selectedModalColor = curLabel;
          colorsBox.innerHTML = imgs.map(function(u, idx) {
            var lbl = 'شكل ' + (idx + 1);
            var act = idx === 0;
            return '<button type="button" data-color="' + lbl + '" data-img-idx="' + idx + '" class="px-2.5 py-1 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ' +
              (act ? 'theme-primary-bg bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-700 border-stone-200') + '">' +
              '<img src="' + u + '" alt="" style="width:18px;height:18px;border-radius:5px;object-fit:cover;" />' +
              '<span>' + lbl + '</span></button>';
          }).join('');

          var syncActive = function(idx) {
            var lbl = 'شكل ' + (idx + 1);
            window.selectedModalColor = lbl;
            colorsBox.querySelectorAll('[data-color]').forEach(function(b) {
              var act = Number(b.getAttribute('data-img-idx')) === idx;
              b.className = 'px-2.5 py-1 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ' +
                (act ? 'theme-primary-bg bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-700 border-stone-200');
            });
          };

          colorsBox.querySelectorAll('[data-img-idx]').forEach(function(btn) {
            btn.addEventListener('click', function() {
              var idx = Number(btn.getAttribute('data-img-idx') || 0);
              syncActive(idx);
              if (typeof window._modalSetImg === 'function') window._modalSetImg(idx);
            });
          });

          if (!window.__tdV80StepHooked && typeof window._modalSetImg === 'function') {
            window.__tdV80StepHooked = true;
            var origSet = window._modalSetImg;
            window._modalSetImg = function(i) {
              var r = origSet.apply(this, arguments);
              try {
                var cp = window.selectedModalProduct;
                if (cp && (!Array.isArray(cp.colors) || !cp.colors.length)) {
                  var cbox = document.getElementById('modalColors');
                  if (cbox && cbox.querySelector('[data-img-idx]')) {
                    var count = cbox.querySelectorAll('[data-img-idx]').length;
                    var norm = ((i % count) + count) % count;
                    var lbl = 'شكل ' + (norm + 1);
                    window.selectedModalColor = lbl;
                    cbox.querySelectorAll('[data-color]').forEach(function(b) {
                      var act = Number(b.getAttribute('data-img-idx')) === norm;
                      b.className = 'px-2.5 py-1 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ' +
                        (act ? 'theme-primary-bg bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-700 border-stone-200');
                    });
                  }
                }
              } catch(_) {}
              return r;
            };
          }
        }
      } catch(_) {}
      return res;
    };
  }
})();

;(function() {
  if (typeof window.openProductModal === 'function' && !window.__tdV81SmartHooked) {
    window.__tdV81SmartHooked = true;
    var prevOpen = window.openProductModal;
    window.openProductModal = function(pid) {
      var res = prevOpen.apply(this, arguments);
      try {
        var p = window.selectedModalProduct;
        if (!p) return res;
        var text = ((p.category || '') + ' ' + (p.subCategory || '') + ' ' + (p.name || '') + ' ' + (p.desc || '')).toLowerCase();
        var sizeLbl = document.getElementById('tdModalSizeLabel');
        var sizeBox = document.getElementById('modalSizes');
        var colorLbl = document.getElementById('tdModalColorLabel');

        var isHealthBeauty = /فيتامين|مكمل|كبسول|حبوب|أوميغا|اوميغا|omega|كولاجين|سيروم|كريم|شامبو|عطر|برفان|عناية|بشرة|تجميل|\b\d+\s*(ml|مل|g|غ|mg|كبسولة|حبة)\b/.test(text);
        var isAccessoryTech = /ساعة|ساعات|سماعة|إلكترون|الكترون|شاحن|باور|حقيبة|شنطة|اكسسوار|إكسسوار|خاتم|عقد|سلسال|نظارة|محفظة|سوار|ديكور/.test(text);
        var isShoe = /حذاء|أحذية|شوز|بوت|صندل|كوتشي/.test(text);

        var origSizes = Array.isArray(p.sizes) ? p.sizes.filter(Boolean) : [];
        var onlyGenericClothing = !origSizes.length || origSizes.every(function(s){ return /^(S|M|L|XL|XXL|XXXL|ستندر|قياس موحد)$/i.test(String(s).trim()); });

        if (isHealthBeauty) {
          if (sizeLbl) sizeLbl.textContent = 'الحجم / العبوة:';
          if (onlyGenericClothing && sizeBox) {
            var m = text.match(/(\d+\s*(?:ml|مل|g|غرام|كبسولة|حبة|قرص|oz))/i);
            var autoPack = m ? m[1] : 'عبوة أصلية';
            window.selectedModalSize = autoPack;
            sizeBox.innerHTML = '<button type="button" class="px-3.5 py-1.5 rounded-xl text-xs font-bold border bg-stone-900 text-white border-stone-900">' + autoPack + '</button>';
          }
        } else if (isAccessoryTech) {
          if (sizeLbl) sizeLbl.textContent = 'المواصفة / القياس:';
          if (onlyGenericClothing && sizeBox) {
            window.selectedModalSize = 'قياس قياسي';
            sizeBox.innerHTML = '<button type="button" class="px-3.5 py-1.5 rounded-xl text-xs font-bold border bg-stone-900 text-white border-stone-900">قياس قياسي</button>';
          }
        } else if (isShoe) {
          if (sizeLbl) sizeLbl.textContent = 'اختر المقاس:';
          if (onlyGenericClothing && sizeBox) {
            var shoeSizes = ['37', '38', '39', '40', '41'];
            window.selectedModalSize = shoeSizes[1];
            sizeBox.innerHTML = shoeSizes.map(function(sz) {
              var act = sz === window.selectedModalSize;
              return '<button type="button" data-auto-sz="' + sz + '" class="px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ' + (act ? 'bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-700 border-stone-200') + '">' + sz + '</button>';
            }).join('');
            sizeBox.querySelectorAll('[data-auto-sz]').forEach(function(b) {
              b.onclick = function() {
                window.selectedModalSize = b.getAttribute('data-auto-sz');
                sizeBox.querySelectorAll('[data-auto-sz]').forEach(function(x) {
                  var a = x === b;
                  x.className = 'px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ' + (a ? 'bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-700 border-stone-200');
                });
              };
            });
          }
        } else {
          if (sizeLbl) sizeLbl.textContent = 'اختر المقاس:';
        }

        if (colorLbl) {
          colorLbl.textContent = (isHealthBeauty || isAccessoryTech) ? 'اختر الشكل / النوع:' : 'اختر اللون / الشكل:';
        }
      } catch(_) {}
      return res;
    };
  }
})();

;(function() {
  window.tdExtractSmartSizes = function(text) {
    if (!text) return [];
    var t = String(text);
    // 1) Pattern: مقاس 1 بلبس 46 48 50
    var tiered = [];
    var reTier = /مقاس\s*(\d+)\s*[^\d\n]{0,18}?(\d{2}(?:\s*[-–/,]\s*\d{2}|\s+\d{2})+)/g;
    var m;
    while ((m = reTier.exec(t)) !== null) {
      var nums = m[2].match(/\d{2}/g) || [];
      if (nums.length >= 2) tiered.push('مقاس ' + m[1] + ' (' + nums[0] + '-' + nums[nums.length - 1] + ')');
      else tiered.push('مقاس ' + m[1]);
    }
    if (tiered.length) return tiered;

    // 2) Pattern: مقاسات من 38 الى 48 / 38-48
    var rng = t.match(/من\s*(\d{2})\s*(?:الى|إلى|لـ?|حتى|-)\s*(\d{2})/);
    if (rng) {
      var a = parseInt(rng[1], 10), b = parseInt(rng[2], 10);
      if (a >= 26 && b <= 64 && b >= a && (b - a) <= 20) {
        var step = ((b - a) % 2 === 0 && (b - a) >= 4) ? 2 : 1;
        var out = [];
        for (var x = a; x <= b; x += step) out.push(String(x));
        if (out.length) return out;
      }
    }

    // 3) Pattern: *M.l.xl.xxl* or S / M / L / XL / XXL
    var letterMatches = t.match(/\b(3XL|XXL|2XL|XL|XS|S|M|L)\b/gi);
    if (letterMatches && letterMatches.length >= 2) {
      var seen = {}, res = [];
      letterMatches.forEach(function(s) {
        var u = s.toUpperCase();
        if (!seen[u]) { seen[u] = 1; res.push(u); }
      });
      return res;
    }
    return [];
  };

  if (typeof window.openProductModal === 'function' && !window.__tdV82WaSizeHooked) {
    window.__tdV82WaSizeHooked = true;
    var prevOpen = window.openProductModal;
    window.openProductModal = function(pid) {
      var res = prevOpen.apply(this, arguments);
      try {
        var p = window.selectedModalProduct;
        if (!p) return res;
        var origSizes = Array.isArray(p.sizes) ? p.sizes.filter(Boolean) : [];
        var onlyGeneric = !origSizes.length || origSizes.every(function(s){ return /^(S|M|L|XL|XXL|XXXL|ستندر|قياس موحد)$/i.test(String(s).trim()); });
        if (onlyGeneric) {
          var extracted = window.tdExtractSmartSizes((p.name || '') + '\n' + (p.desc || ''));
          if (extracted.length) {
            var sizeBox = document.getElementById('modalSizes');
            var sizeLbl = document.getElementById('tdModalSizeLabel');
            if (sizeLbl) sizeLbl.textContent = 'اختر المقاس:';
            if (sizeBox) {
              window.selectedModalSize = extracted[0];
              sizeBox.innerHTML = extracted.map(function(sz) {
                var act = sz === window.selectedModalSize;
                return '<button type="button" data-wa-sz="' + sz + '" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ' + (act ? 'bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-700 border-stone-200') + '">' + sz + '</button>';
              }).join('');
              sizeBox.querySelectorAll('[data-wa-sz]').forEach(function(b) {
                b.onclick = function() {
                  window.selectedModalSize = b.getAttribute('data-wa-sz');
                  sizeBox.querySelectorAll('[data-wa-sz]').forEach(function(x) {
                    var a = x === b;
                    x.className = 'px-3 py-1.5 rounded-xl text-xs font-bold border transition ' + (a ? 'bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-700 border-stone-200');
                  });
                };
              });
            }
          }
        }
      } catch(_) {}
      return res;
    };
  }
})();

;(function() {
  if (typeof window.openAboutStoreModal === 'function' && !window.__tdV85AboutLock) {
    window.__tdV85AboutLock = true;
    var origO = window.openAboutStoreModal;
    var origC = window.closeAboutStoreModal;
    window.openAboutStoreModal = function() {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      return origO.apply(this, arguments);
    };
    if (typeof origC === 'function') {
      window.closeAboutStoreModal = function() {
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
        return origC.apply(this, arguments);
      };
    }
  }
})();

;(function() {
  var esc = window.__esc || function(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); };

  window.tdRenderModalSimilar = function(pid) {
    var revBox = document.getElementById('tdReviewsBox') || document.getElementById('tdModalStickyActions') || document.getElementById('modalDesc');
    if (!revBox || !window.state || !Array.isArray(window.state.products)) return;
    var cur = window.state.products.find(function(x){ return String(x.id) === String(pid); });
    if (!cur) return;
    var same = window.state.products.filter(function(x){
      return String(x.id) !== String(pid) && (x.category === cur.category || x.subCategory === cur.subCategory);
    });
    if (same.length < 3) {
      same = same.concat(window.state.products.filter(function(x){ return String(x.id) !== String(pid) && same.indexOf(x) === -1; }));
    }
    var picks = same.slice(0, 8);
    var sec = document.getElementById('tdModalSimilarSection');
    if (!picks.length) { if (sec) sec.style.display = 'none'; return; }
    if (!sec) {
      sec = document.createElement('div');
      sec.id = 'tdModalSimilarSection';
      revBox.parentNode.insertBefore(sec, revBox.nextSibling);
      sec.addEventListener('click', function(e) {
        var c = e.target && e.target.closest ? e.target.closest('[data-sim-pid]') : null;
        if (c && typeof window.openProductModal === 'function') {
          window.openProductModal(c.getAttribute('data-sim-pid'));
          var modalScroll = document.querySelector('#productModal .overflow-y-auto, #productModal > div');
          if (modalScroll) modalScroll.scrollTop = 0;
        }
      });
    }
    sec.style.display = 'block';
    sec.innerHTML =
      '<div class="flex items-center justify-between mb-2.5">' +
        '<span class="text-xs font-extrabold text-stone-800">✨ قد يعجبك أيضاً</span>' +
        '<span class="text-[11px] font-bold text-stone-400">' + picks.length + ' منتجات</span>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">' +
        picks.slice(0, 6).map(function(p) {
          var img = p.image || (Array.isArray(p.images) && p.images[0]) || '';
          var disc = Number(p.discount || 0);
          var usd = Number(p.priceUsd || 0) * (1 - disc / 100);
          var priceTxt = (typeof formatPrice === 'function') ? formatPrice(usd) : ('$' + usd.toFixed(0));
          return '<button type="button" class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right" data-sim-pid="' + esc(p.id) + '" style="width:100%;display:block;">' +
            '<div class="pc-img-wrap" style="height:150px;"><img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" /></div>' +
            '<div style="padding:8px;"><div class="td-sim-title text-xs font-extrabold text-stone-800 truncate">' + esc(p.name) + '</div><div class="text-xs font-black text-emerald-700 mt-0.5">' + esc(priceTxt) + '</div></div>' +
          '</button>';
        }).join('') +
      '</div>';
  };

  if (typeof window.openProductModal === 'function' && !window.__tdV88SimHooked) {
    window.__tdV88SimHooked = true;
    var origO = window.openProductModal;
    window.openProductModal = function(pid) {
      var r = origO.apply(this, arguments);
      setTimeout(function(){ window.tdRenderModalSimilar(pid); }, 140);
      return r;
    };
  }
})();

;(function() {
  var HISTORY_KEY = 'td_fs_search_hist_v1';
  var esc = window.__esc || function(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); };
  var POPULAR = ['فساتين', 'بيجاما', 'طقم كابلز', 'جاكيت', 'عباية', 'أحذية', 'ساعات', 'تخفيضات'];

  function getHist() { try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); } catch(_) { return []; } }
  function addHist(q) {
    q = String(q || '').trim();
    if (q.length < 2) return;
    var arr = getHist().filter(function(x){ return x !== q; });
    arr.unshift(q);
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(arr.slice(0, 10))); } catch(_) {}
  }

  function renderFullSearchBody(q) {
    var body = document.getElementById('tdFullSearchBody');
    if (!body) return;
    var query = String(q || '').trim();
    var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];

    if (!query) {
      var hist = getHist();
      var htmlOut = '';
      if (hist.length) {
        htmlOut += '<div class="flex items-center justify-between mb-2"><span class="text-xs font-extrabold">🕒 البحث الأخير</span><button type="button" id="tdFsClearHist" class="text-[11px] font-bold text-stone-400">مسح 🗑️</button></div>';
        htmlOut += '<div class="flex flex-wrap gap-2 mb-4">' + hist.map(function(h){
          return '<button type="button" data-fs-q="' + esc(h) + '" class="td-fs-chip px-3 py-1.5 rounded-full text-xs font-bold bg-stone-100 border border-stone-200">' + esc(h) + '</button>';
        }).join('') + '</div>';
      }
      // AliExpress-style 2-column "اكتشف المزيد" discovery tiles with real category thumbnails & counts
      var catMap = {};
      prods.forEach(function(p) {
        var cat = String(p.category || '').trim();
        if (!cat || cat === 'الكل') return;
        if (!catMap[cat]) catMap[cat] = { name: cat, count: 0, img: p.image || (Array.isArray(p.images) && p.images[0]) || '' };
        catMap[cat].count++;
      });
      var discoverList = Object.keys(catMap).map(function(k) { return catMap[k]; }).slice(0, 6);
      POPULAR.forEach(function(t) {
        if (discoverList.length < 8 && !catMap[t]) {
          var hit = prods.find(function(p) { return ((p.name||'') + ' ' + (p.category||'') + ' ' + (p.desc||'')).indexOf(t) !== -1; });
          if (hit) discoverList.push({ name: t, count: prods.filter(function(p){ return ((p.name||'') + ' ' + (p.category||'') + ' ' + (p.desc||'')).indexOf(t) !== -1; }).length, img: hit.image || (Array.isArray(hit.images) && hit.images[0]) || '' });
        }
      });
      if (discoverList.length) {
        htmlOut += '<div class="text-xs font-extrabold mb-2.5">✨ اكتشف المزيد</div>';
        htmlOut += '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:18px;">' + discoverList.map(function(d) {
          return '<button type="button" data-fs-q="' + esc(d.name) + '" class="td-discover-tile">' +
            '<div style="min-width:0;flex:1;"><div class="text-xs font-extrabold truncate">' + esc(d.name) + '</div><div class="text-[10.5px] font-bold text-stone-400 mt-0.5">' + d.count + ' منتجات</div></div>' +
            (d.img ? '<img src="' + esc(d.img) + '" alt="' + esc(d.name) + '" loading="lazy" />' : '') +
          '</button>';
        }).join('') + '</div>';
      }

      var picks = prods.slice(0, 6);
      if (picks.length) {
        htmlOut += '<div class="text-xs font-extrabold mb-2.5">✨ منتجات رائجة في TrendAB</div>';
        htmlOut += '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">' + picks.map(function(p) {
          var img = p.image || (Array.isArray(p.images) && p.images[0]) || '';
          var disc = Number(p.discount || 0);
          var usd = Number(p.priceUsd || 0) * (1 - disc / 100);
          var priceTxt = (typeof formatPrice === 'function') ? formatPrice(usd) : ('$' + usd.toFixed(0));
          return '<button type="button" data-fs-pid="' + esc(p.id) + '" class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right">' +
            '<div class="pc-img-wrap" style="height:150px;"><img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;" /></div>' +
            '<div style="padding:8px;"><div class="text-xs font-extrabold truncate">' + esc(p.name) + '</div><div class="text-xs font-black text-emerald-700 mt-0.5">' + esc(priceTxt) + '</div></div>' +
          '</button>';
        }).join('') + '</div>';
      }
      body.innerHTML = htmlOut;
      var clr = document.getElementById('tdFsClearHist');
      if (clr) clr.onclick = function(){ try { localStorage.removeItem(HISTORY_KEY); } catch(_) {} renderFullSearchBody(''); };
      return;
    }

    // Live filter results
    var ql = query.toLowerCase();
    var matched = prods.filter(function(p) {
      var hay = ((p.name||'') + ' ' + (p.category||'') + ' ' + (p.subCategory||'') + ' ' + (p.desc||'') + ' ' + (p.brand||'')).toLowerCase();
      return hay.indexOf(ql) !== -1;
    });
    if (!matched.length && typeof window.tdSmartSearchProducts === 'function') {
      try { matched = window.tdSmartSearchProducts(query) || []; } catch(_) {}
    }

    if (!matched.length) {
      body.innerHTML = '<div class="text-center py-10 text-xs font-bold text-stone-400">لم نجد نتائج مطابقة لـ "' + esc(query) + '" — جرّب كلمة أخرى</div>';
      return;
    }

    body.innerHTML = '<div class="text-xs font-extrabold text-stone-500 mb-2.5">النتائج (' + matched.length + ')</div>' +
      '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">' + matched.slice(0, 30).map(function(p) {
        var img = p.image || (Array.isArray(p.images) && p.images[0]) || '';
        var disc = Number(p.discount || 0);
        var usd = Number(p.priceUsd || 0) * (1 - disc / 100);
        var priceTxt = (typeof formatPrice === 'function') ? formatPrice(usd) : ('$' + usd.toFixed(0));
        return '<button type="button" data-fs-pid="' + esc(p.id) + '" class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right">' +
          '<div class="pc-img-wrap" style="height:155px;"><img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;" /></div>' +
          '<div style="padding:8px;"><div class="text-xs font-extrabold truncate">' + esc(p.name) + '</div><div class="text-xs font-black text-emerald-700 mt-0.5">' + esc(priceTxt) + '</div></div>' +
        '</button>';
      }).join('') + '</div>';
  }

  window.tdOpenFullSearch = function() {
    var page = document.getElementById('tdFullSearchPage');
    var inp = document.getElementById('tdFullSearchInput');
    if (!page) return;
    page.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (inp) {
      inp.value = (document.getElementById('searchInput') && document.getElementById('searchInput').value) || '';
      renderFullSearchBody(inp.value);
      setTimeout(function(){ try { inp.focus(); } catch(_) {} }, 60);
    }
  };
  window.tdCloseFullSearch = function() {
    var page = document.getElementById('tdFullSearchPage');
    if (page) page.classList.remove('open');
    document.body.style.overflow = '';
  };

  document.addEventListener('DOMContentLoaded', function() {
    var mainInp = document.getElementById('searchInput');
    if (mainInp) {
      mainInp.addEventListener('focus', function(e) {
        if (window.innerWidth <= 900) {
          e.preventDefault();
          mainInp.blur();
          window.tdOpenFullSearch();
        }
      });
    }
    var backBtn = document.getElementById('tdFullSearchBack');
    if (backBtn) backBtn.onclick = window.tdCloseFullSearch;

    var fsInp = document.getElementById('tdFullSearchInput');
    var fsGo = document.getElementById('tdFullSearchGo');
    var fsBody = document.getElementById('tdFullSearchBody');

    if (fsInp) {
      fsInp.addEventListener('input', function() { renderFullSearchBody(fsInp.value); });
      fsInp.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
          addHist(fsInp.value);
          renderFullSearchBody(fsInp.value);
        }
      });
    }
    if (fsGo && fsInp) {
      fsGo.onclick = function() {
        addHist(fsInp.value);
        renderFullSearchBody(fsInp.value);
      };
    }
    if (fsBody) {
      fsBody.addEventListener('click', function(e) {
        var qBtn = e.target && e.target.closest ? e.target.closest('[data-fs-q]') : null;
        if (qBtn && fsInp) {
          var qv = qBtn.getAttribute('data-fs-q');
          fsInp.value = qv;
          addHist(qv);
          renderFullSearchBody(qv);
          return;
        }
        var pBtn = e.target && e.target.closest ? e.target.closest('[data-fs-pid]') : null;
        if (pBtn && typeof window.openProductModal === 'function') {
          if (fsInp && fsInp.value.trim()) addHist(fsInp.value);
          window.tdCloseFullSearch();
          window.openProductModal(pBtn.getAttribute('data-fs-pid'));
        }
      });
    }
  });
})();

;(function() {
  // 1. SHEIN-style Quick-Jump Tabs inside #productModal (المنتج | التقييمات | قد يعجبك)
  function ensureJumpTabs() {
    var modal = document.getElementById('productModal');
    if (!modal) return;
    var sheet = modal.firstElementChild;
    if (!sheet || document.getElementById('tdProdJumpTabs')) return;
    var bar = document.createElement('div');
    bar.id = 'tdProdJumpTabs';
    bar.innerHTML =
      '<button type="button" class="on" data-jump="top">المنتج</button>' +
      '<button type="button" data-jump="reviews">التقييمات</button>' +
      '<button type="button" data-jump="similar">قد يعجبك</button>';
    sheet.insertBefore(bar, sheet.firstChild);

    bar.addEventListener('click', function(e) {
      var btn = e.target && e.target.closest ? e.target.closest('[data-jump]') : null;
      if (!btn) return;
      bar.querySelectorAll('button').forEach(function(b){ b.classList.toggle('on', b === btn); });
      var key = btn.getAttribute('data-jump');
      if (key === 'top') {
        sheet.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (key === 'reviews') {
        var r = document.getElementById('tdReviewsBox');
        if (r) r.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (key === 'similar') {
        var s = document.getElementById('tdModalSimilarSection');
        if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // 2. Native Back-Gesture (popstate) support for Fullscreen Search & Product Page
  if (typeof window.tdOpenFullSearch === 'function' && !window.__tdV90BackHooked) {
    window.__tdV90BackHooked = true;
    var origFS = window.tdOpenFullSearch;
    window.tdOpenFullSearch = function() {
      try { history.pushState({ tdOverlay: 'search' }, ''); } catch(_) {}
      return origFS.apply(this, arguments);
    };
  }
  if (typeof window.openProductModal === 'function' && !window.__tdV90ProdHooked) {
    window.__tdV90ProdHooked = true;
    var origProd = window.openProductModal;
    window.openProductModal = function() {
      try { ensureJumpTabs(); } catch(_) {}
      try {
        var pm = document.getElementById('productModal');
        if (pm && pm.classList.contains('hidden')) history.pushState({ tdOverlay: 'product' }, '');
      } catch(_) {}
      return origProd.apply(this, arguments);
    };
  }
  window.addEventListener('popstate', function() {
    var fs = document.getElementById('tdFullSearchPage');
    if (fs && fs.classList.contains('open') && typeof window.tdCloseFullSearch === 'function') {
      window.tdCloseFullSearch();
      return;
    }
    var pm = document.getElementById('productModal');
    if (pm && !pm.classList.contains('hidden') && typeof window.closeProductModal === 'function') {
      window.closeProductModal();
    }
  });
})();

;(function() {
  function syncModalCartPill() {
    var pill = document.getElementById('tdModalTopCartBtn');
    if (!pill) return;
    var cart = (window.state && Array.isArray(window.state.cart)) ? window.state.cart : [];
    var qty = cart.reduce(function(s, i){ return s + Number(i.qty || 1); }, 0);
    var cnt = pill.querySelector('.td-mc-cnt');
    if (cnt) {
      cnt.textContent = String(qty);
      cnt.style.display = qty > 0 ? 'flex' : 'none';
    }
  }

  function ensureModalTopCart() {
    var shareBtn = document.getElementById('modalShareBtn');
    if (!shareBtn || document.getElementById('tdModalTopCartBtn')) return;
    var btn = document.createElement('button');
    btn.id = 'tdModalTopCartBtn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'السلة');
    btn.style.cssText = 'position:relative;width:36px;height:36px;border-radius:99px;background:rgba(15,23,42,0.48);color:#fff;border:none;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;backdrop-filter:blur(4px);';
    btn.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>' +
      '<span class="td-mc-cnt" style="display:none;position:absolute;top:-4px;right:-4px;min-width:17px;height:17px;padding:0 4px;border-radius:99px;background:#DC2626;color:#fff;font-size:10px;font-weight:900;align-items:center;justify-content:center;">0</span>';
    btn.onclick = function() {
      if (typeof window.closeProductModal === 'function') window.closeProductModal();
      if (typeof switchTab === 'function') switchTab('cart');
    };
    shareBtn.parentNode.insertBefore(btn, shareBtn);
    syncModalCartPill();
  }

  if (typeof window.openProductModal === 'function' && !window.__tdV91Hooked) {
    window.__tdV91Hooked = true;
    var prevO = window.openProductModal;
    window.openProductModal = function() {
      ensureModalTopCart();
      syncModalCartPill();
      return prevO.apply(this, arguments);
    };
  }
  if (typeof window.updateBadges === 'function' && !window.__tdV91BadgeHooked) {
    window.__tdV91BadgeHooked = true;
    var prevB = window.updateBadges;
    window.updateBadges = function() {
      var r = prevB.apply(this, arguments);
      syncModalCartPill();
      return r;
    };
  }
})();

;(function() {
  var TASTE_KEY = 'td_taste_scores_v1';

  // 1. Camera Button Wiring (Visual Search handled by unified v99 module below)
  document.addEventListener('DOMContentLoaded', function() {
    var homeInp = document.getElementById('searchInput');
    if (homeInp && homeInp.parentNode && !document.getElementById('tdHomeCamBtn')) {
      var cb = document.createElement('button');
      cb.id = 'tdHomeCamBtn';
      cb.type = 'button';
      cb.setAttribute('aria-label', 'بحث بصورة من المعرض');
      cb.style.cssText = 'position:absolute;left:14px;top:50%;transform:translateY(-50%);z-index:4;width:28px;height:28px;border-radius:99px;background:rgba(15,118,110,0.08);border:none;color:#0F766E;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;';
      homeInp.style.paddingLeft = '48px';
      cb.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>';
      cb.onclick = function(e) { e.stopPropagation(); if (typeof window.tdOpenVisualSearch === 'function') window.tdOpenVisualSearch(); };
      homeInp.parentNode.appendChild(cb);
    }
    var fsCam = document.getElementById('tdFsCamBtn');
    if (fsCam) fsCam.onclick = function() {
      if (typeof window.tdCloseFullSearch === 'function') window.tdCloseFullSearch();
      if (typeof window.tdOpenVisualSearch === 'function') window.tdOpenVisualSearch();
    };
  });

  // 2. SHEIN-style Personalized Taste Tracker (boosts preferred categories subtly)
  function getTaste() { try { return JSON.parse(localStorage.getItem(TASTE_KEY) || '{}'); } catch(_) { return {}; } }
  function bumpTaste(cat) {
    if (!cat || cat === 'الكل') return;
    var t = getTaste();
    t[cat] = (Number(t[cat]) || 0) + 1;
    try { localStorage.setItem(TASTE_KEY, JSON.stringify(t)); } catch(_) {}
  }

  if (typeof window.openProductModal === 'function' && !window.__tdV92TasteHooked) {
    window.__tdV92TasteHooked = true;
    var oOpen = window.openProductModal;
    window.openProductModal = function(pid) {
      try {
        var p = (window.state && Array.isArray(window.state.products)) ? window.state.products.find(function(x){ return String(x.id) === String(pid); }) : null;
        if (p && p.category) bumpTaste(p.category);
      } catch(_) {}
      return oOpen.apply(this, arguments);
    };
  }

  // 3. 1-Tap Copy Coupon Code when clicking Promo Marquee Bar
  if (typeof window.tdHandlePromoBarClick === 'function' && !window.__tdV92PromoHooked) {
    window.__tdV92PromoHooked = true;
    var oPromo = window.tdHandlePromoBarClick;
    window.tdHandlePromoBarClick = function() {
      try {
        var cfg = (window.state && window.state.storeConfig) || {};
        var code = String(cfg.promoCouponCode || '').trim();
        if (code && navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).catch(function(){});
          if (typeof showToast === 'function') showToast('✓ تم نسخ كود الخصم: ' + code);
        }
      } catch(_) {}
      return oPromo.apply(this, arguments);
    };
  }
})();

;(function() {
  document.addEventListener('error', function(e) {
    var im = e.target;
    if (!im || im.tagName !== 'IMG') return;
    if (im.closest && im.closest('.pc-img-wrap, #modalGalleryWrap, .td-sim-card, .td-rv-card, .td-fs-card, .pc')) {
      im.classList.add('td-img-hidden');
      im.setAttribute('data-td-retry-src', im.currentSrc || im.src || '');
    }
  }, true);

  document.addEventListener('load', function(e) {
    var im = e.target;
    if (im && im.tagName === 'IMG' && im.classList.contains('td-img-hidden')) {
      im.classList.remove('td-img-hidden');
    }
  }, true);

  window.addEventListener('online', function() {
    document.querySelectorAll('img.td-img-hidden[data-td-retry-src]').forEach(function(im) {
      var s = im.getAttribute('data-td-retry-src');
      if (s && s.indexOf('data:') !== 0) {
        im.src = s + (s.indexOf('?') === -1 ? '?' : '&') + '_r=' + Date.now();
      }
    });
  });
})();

;(function() {
  // Lightbox flex display + zoom toggle
  window.tdOpenLightbox = function(src) {
    var m = document.getElementById('tdLightboxModal');
    var im = document.getElementById('tdLightboxImg');
    var sc = document.getElementById('tdLightboxScroll');
    if (!m || !im || !src) return;
    im.classList.remove('td-zoomed');
    im.src = src;
    if (sc) { sc.scrollTop = 0; sc.scrollLeft = 0; }
    m.classList.remove('hidden');
    m.style.display = 'flex';
  };
  window.tdCloseLightbox = function() {
    var m = document.getElementById('tdLightboxModal');
    if (m) { m.classList.add('hidden'); m.style.display = 'none'; }
  };
  window.tdToggleLightboxZoom = function() {
    var im = document.getElementById('tdLightboxImg');
    var sc = document.getElementById('tdLightboxScroll');
    if (!im) return;
    var zoomed = im.classList.toggle('td-zoomed');
    if (sc) sc.style.alignItems = zoomed ? 'flex-start' : 'center';
  };

})();

;(function() {
  var esc = window.__esc || function(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); };

  window.tdRenderModalSimilar = function(pid) {
    var revBox = document.getElementById('tdReviewsBox') || document.getElementById('tdModalStickyActions') || document.getElementById('modalDesc');
    if (!revBox || !window.state || !Array.isArray(window.state.products)) return;
    var cur = window.state.products.find(function(x){ return String(x.id) === String(pid); });
    if (!cur) return;
    var same = window.state.products.filter(function(x){
      return String(x.id) !== String(pid) && (x.category === cur.category || x.subCategory === cur.subCategory);
    });
    if (same.length < 3) {
      same = same.concat(window.state.products.filter(function(x){ return String(x.id) !== String(pid) && same.indexOf(x) === -1; }));
    }
    var picks = same.slice(0, 8);
    var sec = document.getElementById('tdModalSimilarSection');
    if (!picks.length) { if (sec) sec.style.display = 'none'; return; }
    if (!sec) {
      sec = document.createElement('div');
      sec.id = 'tdModalSimilarSection';
      revBox.parentNode.insertBefore(sec, revBox.nextSibling);
      sec.addEventListener('click', function(e) {
        var c = e.target && e.target.closest ? e.target.closest('[data-sim-pid]') : null;
        if (c && typeof window.openProductModal === 'function') {
          window.openProductModal(c.getAttribute('data-sim-pid'));
          var modalScroll = document.querySelector('#productModal .overflow-y-auto, #productModal > div');
          if (modalScroll) modalScroll.scrollTop = 0;
        }
      });
    }
    sec.style.display = 'block';
    sec.innerHTML =
      '<div class="flex items-center justify-between mb-2">' +
        '<span class="text-xs font-extrabold text-stone-800">✨ قد يعجبك أيضاً</span>' +
        '<span class="text-[11px] font-bold text-stone-400">اسحب ←</span>' +
      '</div>' +
      '<div class="h-scroll pb-1" style="gap:8px;min-height:168px;transform:translateZ(0);-webkit-transform:translateZ(0);">' +
        picks.map(function(p) {
          var img = p.image || (Array.isArray(p.images) && p.images[0]) || '';
          var disc = Number(p.discount || 0);
          var usd = Number(p.priceUsd || 0) * (1 - disc / 100);
          var priceTxt = (typeof formatPrice === 'function') ? formatPrice(usd) : ('$' + usd.toFixed(0));
          return '<button type="button" class="td-sim-card" data-sim-pid="' + esc(p.id) + '">' +
            '<img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="eager" decoding="sync" />' +
            '<div style="padding:6px 7px;">' +
              '<div class="td-sim-title text-[11px] font-extrabold text-stone-800 truncate">' + esc(p.name) + '</div>' +
              '<div class="text-[11px] font-black text-emerald-700 mt-0.5">' + esc(priceTxt) + '</div>' +
            '</div>' +
          '</button>';
        }).join('') +
      '</div>';
  };

  if (typeof window.openProductModal === 'function' && !window.__tdV88SimHooked) {
    window.__tdV88SimHooked = true;
    var origO = window.openProductModal;
    window.openProductModal = function(pid) {
      var r = origO.apply(this, arguments);
      setTimeout(function(){ window.tdRenderModalSimilar(pid); }, 140);
      return r;
    };
  }
})();

;(function() {
  var HISTORY_KEY = 'td_fs_search_hist_v1';
  var esc = window.__esc || function(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); };
  var POPULAR = ['فساتين', 'بيجاما', 'طقم كابلز', 'جاكيت', 'عباية', 'أحذية', 'ساعات', 'تخفيضات'];

  function getHist() { try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); } catch(_) { return []; } }
  function addHist(q) {
    q = String(q || '').trim();
    if (q.length < 2) return;
    var arr = getHist().filter(function(x){ return x !== q; });
    arr.unshift(q);
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(arr.slice(0, 10))); } catch(_) {}
  }

  function renderFullSearchBody(q) {
    var body = document.getElementById('tdFullSearchBody');
    if (!body) return;
    var query = String(q || '').trim();
    var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];

    if (!query) {
      var hist = getHist();
      var htmlOut = '';
      if (hist.length) {
        htmlOut += '<div class="flex items-center justify-between mb-2"><span class="text-xs font-extrabold">🕒 البحث الأخير</span><button type="button" id="tdFsClearHist" class="text-[11px] font-bold text-stone-400">مسح 🗑️</button></div>';
        htmlOut += '<div class="flex flex-wrap gap-2 mb-4">' + hist.map(function(h){
          return '<button type="button" data-fs-q="' + esc(h) + '" class="td-fs-chip px-3 py-1.5 rounded-full text-xs font-bold bg-stone-100 border border-stone-200">' + esc(h) + '</button>';
        }).join('') + '</div>';
      }
      htmlOut += '<div class="text-xs font-extrabold mb-2">🔥 البحث الشائع</div>';
      htmlOut += '<div class="flex flex-wrap gap-2 mb-5">' + POPULAR.map(function(t){
        return '<button type="button" data-fs-q="' + esc(t) + '" class="td-fs-chip px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">' + esc(t) + '</button>';
      }).join('') + '</div>';

      var picks = prods.slice(0, 6);
      if (picks.length) {
        htmlOut += '<div class="text-xs font-extrabold mb-2.5">✨ منتجات رائجة في TrendAB</div>';
        htmlOut += '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">' + picks.map(function(p) {
          var img = p.image || (Array.isArray(p.images) && p.images[0]) || '';
          var disc = Number(p.discount || 0);
          var usd = Number(p.priceUsd || 0) * (1 - disc / 100);
          var priceTxt = (typeof formatPrice === 'function') ? formatPrice(usd) : ('$' + usd.toFixed(0));
          return '<button type="button" data-fs-pid="' + esc(p.id) + '" class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right">' +
            '<div class="pc-img-wrap" style="height:150px;"><img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;" /></div>' +
            '<div style="padding:8px;"><div class="text-xs font-extrabold truncate">' + esc(p.name) + '</div><div class="text-xs font-black text-emerald-700 mt-0.5">' + esc(priceTxt) + '</div></div>' +
          '</button>';
        }).join('') + '</div>';
      }
      body.innerHTML = htmlOut;
      var clr = document.getElementById('tdFsClearHist');
      if (clr) clr.onclick = function(){ try { localStorage.removeItem(HISTORY_KEY); } catch(_) {} renderFullSearchBody(''); };
      return;
    }

    // Live filter results
    var ql = query.toLowerCase();
    var matched = prods.filter(function(p) {
      var hay = ((p.name||'') + ' ' + (p.category||'') + ' ' + (p.subCategory||'') + ' ' + (p.desc||'') + ' ' + (p.brand||'')).toLowerCase();
      return hay.indexOf(ql) !== -1;
    });
    if (!matched.length && typeof window.tdSmartSearchProducts === 'function') {
      try { matched = window.tdSmartSearchProducts(query) || []; } catch(_) {}
    }

    if (!matched.length) {
      body.innerHTML = '<div class="text-center py-10 text-xs font-bold text-stone-400">لم نجد نتائج مطابقة لـ "' + esc(query) + '" — جرّب كلمة أخرى</div>';
      return;
    }

    body.innerHTML = '<div class="text-xs font-extrabold text-stone-500 mb-2.5">النتائج (' + matched.length + ')</div>' +
      '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">' + matched.slice(0, 30).map(function(p) {
        var img = p.image || (Array.isArray(p.images) && p.images[0]) || '';
        var disc = Number(p.discount || 0);
        var usd = Number(p.priceUsd || 0) * (1 - disc / 100);
        var priceTxt = (typeof formatPrice === 'function') ? formatPrice(usd) : ('$' + usd.toFixed(0));
        return '<button type="button" data-fs-pid="' + esc(p.id) + '" class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right">' +
          '<div class="pc-img-wrap" style="height:155px;"><img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;" /></div>' +
          '<div style="padding:8px;"><div class="text-xs font-extrabold truncate">' + esc(p.name) + '</div><div class="text-xs font-black text-emerald-700 mt-0.5">' + esc(priceTxt) + '</div></div>' +
        '</button>';
      }).join('') + '</div>';
  }

  window.tdOpenFullSearch = function() {
    var page = document.getElementById('tdFullSearchPage');
    var inp = document.getElementById('tdFullSearchInput');
    if (!page) return;
    page.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (inp) {
      inp.value = (document.getElementById('searchInput') && document.getElementById('searchInput').value) || '';
      renderFullSearchBody(inp.value);
      setTimeout(function(){ try { inp.focus(); } catch(_) {} }, 60);
    }
  };
  window.tdCloseFullSearch = function() {
    var page = document.getElementById('tdFullSearchPage');
    if (page) page.classList.remove('open');
    document.body.style.overflow = '';
  };

  document.addEventListener('DOMContentLoaded', function() {
    var mainInp = document.getElementById('searchInput');
    if (mainInp) {
      mainInp.addEventListener('focus', function(e) {
        if (window.innerWidth <= 900) {
          e.preventDefault();
          mainInp.blur();
          window.tdOpenFullSearch();
        }
      });
    }
    var backBtn = document.getElementById('tdFullSearchBack');
    if (backBtn) backBtn.onclick = window.tdCloseFullSearch;

    var fsInp = document.getElementById('tdFullSearchInput');
    var fsGo = document.getElementById('tdFullSearchGo');
    var fsBody = document.getElementById('tdFullSearchBody');

    if (fsInp) {
      fsInp.addEventListener('input', function() { renderFullSearchBody(fsInp.value); });
      fsInp.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
          addHist(fsInp.value);
          renderFullSearchBody(fsInp.value);
        }
      });
    }
    if (fsGo && fsInp) {
      fsGo.onclick = function() {
        addHist(fsInp.value);
        renderFullSearchBody(fsInp.value);
      };
    }
    if (fsBody) {
      fsBody.addEventListener('click', function(e) {
        var qBtn = e.target && e.target.closest ? e.target.closest('[data-fs-q]') : null;
        if (qBtn && fsInp) {
          var qv = qBtn.getAttribute('data-fs-q');
          fsInp.value = qv;
          addHist(qv);
          renderFullSearchBody(qv);
          return;
        }
        var pBtn = e.target && e.target.closest ? e.target.closest('[data-fs-pid]') : null;
        if (pBtn && typeof window.openProductModal === 'function') {
          if (fsInp && fsInp.value.trim()) addHist(fsInp.value);
          window.tdCloseFullSearch();
          window.openProductModal(pBtn.getAttribute('data-fs-pid'));
        }
      });
    }
  });
})();

;(function() {
  // 1. SHEIN-style Quick-Jump Tabs inside #productModal (المنتج | التقييمات | قد يعجبك)
  function ensureJumpTabs() {
    var modal = document.getElementById('productModal');
    if (!modal) return;
    var sheet = modal.firstElementChild;
    if (!sheet || document.getElementById('tdProdJumpTabs')) return;
    var bar = document.createElement('div');
    bar.id = 'tdProdJumpTabs';
    bar.innerHTML =
      '<button type="button" class="on" data-jump="top">المنتج</button>' +
      '<button type="button" data-jump="reviews">التقييمات</button>' +
      '<button type="button" data-jump="similar">قد يعجبك</button>';
    sheet.insertBefore(bar, sheet.firstChild);

    bar.addEventListener('click', function(e) {
      var btn = e.target && e.target.closest ? e.target.closest('[data-jump]') : null;
      if (!btn) return;
      bar.querySelectorAll('button').forEach(function(b){ b.classList.toggle('on', b === btn); });
      var key = btn.getAttribute('data-jump');
      if (key === 'top') {
        sheet.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (key === 'reviews') {
        var r = document.getElementById('tdReviewsBox');
        if (r) r.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (key === 'similar') {
        var s = document.getElementById('tdModalSimilarSection');
        if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // 2. Native Back-Gesture (popstate) support for Fullscreen Search & Product Page
  if (typeof window.tdOpenFullSearch === 'function' && !window.__tdV90BackHooked) {
    window.__tdV90BackHooked = true;
    var origFS = window.tdOpenFullSearch;
    window.tdOpenFullSearch = function() {
      try { history.pushState({ tdOverlay: 'search' }, ''); } catch(_) {}
      return origFS.apply(this, arguments);
    };
  }
  if (typeof window.openProductModal === 'function' && !window.__tdV90ProdHooked) {
    window.__tdV90ProdHooked = true;
    var origProd = window.openProductModal;
    window.openProductModal = function() {
      try { ensureJumpTabs(); } catch(_) {}
      try {
        var pm = document.getElementById('productModal');
        if (pm && pm.classList.contains('hidden')) history.pushState({ tdOverlay: 'product' }, '');
      } catch(_) {}
      return origProd.apply(this, arguments);
    };
  }
  window.addEventListener('popstate', function() {
    var fs = document.getElementById('tdFullSearchPage');
    if (fs && fs.classList.contains('open') && typeof window.tdCloseFullSearch === 'function') {
      window.tdCloseFullSearch();
      return;
    }
    var pm = document.getElementById('productModal');
    if (pm && !pm.classList.contains('hidden') && typeof window.closeProductModal === 'function') {
      window.closeProductModal();
    }
  });
})();

;(function() {
  function syncModalCartPill() {
    var pill = document.getElementById('tdModalTopCartBtn');
    if (!pill) return;
    var cart = (window.state && Array.isArray(window.state.cart)) ? window.state.cart : [];
    var qty = cart.reduce(function(s, i){ return s + Number(i.qty || 1); }, 0);
    var cnt = pill.querySelector('.td-mc-cnt');
    if (cnt) {
      cnt.textContent = String(qty);
      cnt.style.display = qty > 0 ? 'flex' : 'none';
    }
  }

  function ensureModalTopCart() {
    var shareBtn = document.getElementById('modalShareBtn');
    if (!shareBtn || document.getElementById('tdModalTopCartBtn')) return;
    var btn = document.createElement('button');
    btn.id = 'tdModalTopCartBtn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'السلة');
    btn.style.cssText = 'position:relative;width:36px;height:36px;border-radius:99px;background:rgba(15,23,42,0.48);color:#fff;border:none;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;backdrop-filter:blur(4px);';
    btn.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>' +
      '<span class="td-mc-cnt" style="display:none;position:absolute;top:-4px;right:-4px;min-width:17px;height:17px;padding:0 4px;border-radius:99px;background:#DC2626;color:#fff;font-size:10px;font-weight:900;align-items:center;justify-content:center;">0</span>';
    btn.onclick = function() {
      if (typeof window.closeProductModal === 'function') window.closeProductModal();
      if (typeof switchTab === 'function') switchTab('cart');
    };
    shareBtn.parentNode.insertBefore(btn, shareBtn);
    syncModalCartPill();
  }

  if (typeof window.openProductModal === 'function' && !window.__tdV91Hooked) {
    window.__tdV91Hooked = true;
    var prevO = window.openProductModal;
    window.openProductModal = function() {
      ensureModalTopCart();
      syncModalCartPill();
      return prevO.apply(this, arguments);
    };
  }
  if (typeof window.updateBadges === 'function' && !window.__tdV91BadgeHooked) {
    window.__tdV91BadgeHooked = true;
    var prevB = window.updateBadges;
    window.updateBadges = function() {
      var r = prevB.apply(this, arguments);
      syncModalCartPill();
      return r;
    };
  }
})();

;(function() {
  var TASTE_KEY = 'td_taste_scores_v1';

  // 1. Camera Button Wiring (Visual Search handled by unified v99 module below)
  document.addEventListener('DOMContentLoaded', function() {
    var homeInp = document.getElementById('searchInput');
    if (homeInp && homeInp.parentNode && !document.getElementById('tdHomeCamBtn')) {
      var cb = document.createElement('button');
      cb.id = 'tdHomeCamBtn';
      cb.type = 'button';
      cb.setAttribute('aria-label', 'بحث بصورة من المعرض');
      cb.style.cssText = 'position:absolute;left:14px;top:50%;transform:translateY(-50%);z-index:4;width:28px;height:28px;border-radius:99px;background:rgba(15,118,110,0.08);border:none;color:#0F766E;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;';
      homeInp.style.paddingLeft = '48px';
      cb.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>';
      cb.onclick = function(e) { e.stopPropagation(); if (typeof window.tdOpenVisualSearch === 'function') window.tdOpenVisualSearch(); };
      homeInp.parentNode.appendChild(cb);
    }
    var fsCam = document.getElementById('tdFsCamBtn');
    if (fsCam) fsCam.onclick = function() {
      if (typeof window.tdCloseFullSearch === 'function') window.tdCloseFullSearch();
      if (typeof window.tdOpenVisualSearch === 'function') window.tdOpenVisualSearch();
    };
  });

  // 2. SHEIN-style Personalized Taste Tracker (boosts preferred categories subtly)
  function getTaste() { try { return JSON.parse(localStorage.getItem(TASTE_KEY) || '{}'); } catch(_) { return {}; } }
  function bumpTaste(cat) {
    if (!cat || cat === 'الكل') return;
    var t = getTaste();
    t[cat] = (Number(t[cat]) || 0) + 1;
    try { localStorage.setItem(TASTE_KEY, JSON.stringify(t)); } catch(_) {}
  }

  if (typeof window.openProductModal === 'function' && !window.__tdV92TasteHooked) {
    window.__tdV92TasteHooked = true;
    var oOpen = window.openProductModal;
    window.openProductModal = function(pid) {
      try {
        var p = (window.state && Array.isArray(window.state.products)) ? window.state.products.find(function(x){ return String(x.id) === String(pid); }) : null;
        if (p && p.category) bumpTaste(p.category);
      } catch(_) {}
      return oOpen.apply(this, arguments);
    };
  }

  // 3. 1-Tap Copy Coupon Code when clicking Promo Marquee Bar
  if (typeof window.tdHandlePromoBarClick === 'function' && !window.__tdV92PromoHooked) {
    window.__tdV92PromoHooked = true;
    var oPromo = window.tdHandlePromoBarClick;
    window.tdHandlePromoBarClick = function() {
      try {
        var cfg = (window.state && window.state.storeConfig) || {};
        var code = String(cfg.promoCouponCode || '').trim();
        if (code && navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).catch(function(){});
          if (typeof showToast === 'function') showToast('✓ تم نسخ كود الخصم: ' + code);
        }
      } catch(_) {}
      return oPromo.apply(this, arguments);
    };
  }
})();

;(function() {
  document.addEventListener('error', function(e) {
    var im = e.target;
    if (!im || im.tagName !== 'IMG') return;
    if (im.closest && im.closest('.pc-img-wrap, #modalGalleryWrap, .td-sim-card, .td-rv-card, .td-fs-card, .pc')) {
      im.classList.add('td-img-hidden');
      im.setAttribute('data-td-retry-src', im.currentSrc || im.src || '');
    }
  }, true);

  document.addEventListener('load', function(e) {
    var im = e.target;
    if (im && im.tagName === 'IMG' && im.classList.contains('td-img-hidden')) {
      im.classList.remove('td-img-hidden');
    }
  }, true);

  window.addEventListener('online', function() {
    document.querySelectorAll('img.td-img-hidden[data-td-retry-src]').forEach(function(im) {
      var s = im.getAttribute('data-td-retry-src');
      if (s && s.indexOf('data:') !== 0) {
        im.src = s + (s.indexOf('?') === -1 ? '?' : '&') + '_r=' + Date.now();
      }
    });
  });
})();

;(function() {
  // Lightbox flex display + zoom toggle
  window.tdOpenLightbox = function(src) {
    var m = document.getElementById('tdLightboxModal');
    var im = document.getElementById('tdLightboxImg');
    var sc = document.getElementById('tdLightboxScroll');
    if (!m || !im || !src) return;
    im.classList.remove('td-zoomed');
    im.src = src;
    if (sc) { sc.scrollTop = 0; sc.scrollLeft = 0; }
    m.classList.remove('hidden');
    m.style.display = 'flex';
  };
  window.tdCloseLightbox = function() {
    var m = document.getElementById('tdLightboxModal');
    if (m) { m.classList.add('hidden'); m.style.display = 'none'; }
  };
  window.tdToggleLightboxZoom = function() {
    var im = document.getElementById('tdLightboxImg');
    var sc = document.getElementById('tdLightboxScroll');
    if (!im) return;
    var zoomed = im.classList.toggle('td-zoomed');
    if (sc) sc.style.alignItems = zoomed ? 'flex-start' : 'center';
  };

  // Visual Search open/close (flex display)
  window.tdOpenVisualSearch = function() {
    var m = document.getElementById('tdVisualSearchModal');
    if (m) m.style.display = 'flex';
  };
  window.tdCloseVisualSearch = function() {
    var m = document.getElementById('tdVisualSearchModal');
    if (m) m.style.display = 'none';
  };

  // Compress image via canvas for fast reliable chat upload
  function compressImg(dataUrl, cb) {
    var img = new Image();
    img.onload = function() {
      var max = 720, w = img.width, h = img.height;
      if (w > max || h > max) {
        if (w >= h) { h = Math.round(h * max / w); w = max; }
        else { w = Math.round(w * max / h); h = max; }
      }
      var c = document.createElement('canvas');
      c.width = w; c.height = h;
      c.getContext('2d').drawImage(img, 0, 0, w, h);
      cb(c.toDataURL('image/jpeg', 0.76));
    };
    img.onerror = function() { cb(dataUrl); };
    img.src = dataUrl;
  }

  document.addEventListener('DOMContentLoaded', function() {
    // Reposition #tdHomeCamBtn cleanly INSIDE left of search pill
    var cb = document.getElementById('tdHomeCamBtn');
    var homeInp = document.getElementById('searchInput');
    if (cb && homeInp) {
      cb.style.cssText = 'position:absolute;left:8px;top:50%;transform:translateY(-50%);z-index:4;width:30px;height:30px;border-radius:99px;background:rgba(15,118,110,0.09);border:none;color:#0F766E;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;';
      homeInp.style.paddingLeft = '44px';
    }

    var vsFile = null, vsCompressed = '';
    var fInp = document.getElementById('tdVsFileInput');
    if (fInp) {
      fInp.__tdOldOnchange = function() {
        var file = fInp.files && fInp.files[0];
        if (!file) return;
        vsFile = file;
        var reader = new FileReader();
        reader.onload = function(ev) {
          var raw = String((ev && ev.target && ev.target.result) || '');
          compressImg(raw, function(out) {
            vsCompressed = out;
            var pw = document.getElementById('tdVsPreviewWrap');
            var pi = document.getElementById('tdVsPreviewImg');
            if (pi) pi.src = vsCompressed;
            if (pw) pw.style.display = 'flex';
          });
        };
        reader.readAsDataURL(file);
      };
    }

    var chatBtn = document.getElementById('tdVsSendChatBtn');
    if (chatBtn) {
      chatBtn.onclick = function() {
        if (!vsCompressed) { if (typeof showToast === 'function') showToast('اختر صورة أولاً'); return; }
        var note = (document.getElementById('tdVsNote') && document.getElementById('tdVsNote').value || '').trim();
        var msgTxt = '📷 طلب توفير / استفسار عن موديل بالصورة' + (note ? ('\n📝 ' + note) : '');
        var newMsg = {
          id: 'm_' + Date.now(),
          sender: 'customer',
          text: msgTxt,
          image: vsCompressed,
          time: new Date().toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' })
        };
        if (window.state && Array.isArray(window.state.messages)) {
          window.state.messages.push(newMsg);
          if (typeof pushMessageToCloud === 'function') pushMessageToCloud(newMsg);
          if (typeof saveState === 'function') saveState();
          if (typeof updateBadges === 'function') updateBadges();
          if (typeof renderMessages === 'function') renderMessages();
        }
        window.tdCloseVisualSearch();
        if (typeof switchTab === 'function') switchTab('messages');
        if (typeof showToast === 'function') showToast('✓ تم إرسال الصورة للإدارة في الدردشة');
      };
    }

    var waBtn = document.getElementById('tdVsSendWaBtn');
    if (waBtn) {
      waBtn.onclick = async function() {
        var note = (document.getElementById('tdVsNote') && document.getElementById('tdVsNote').value || '').trim();
        var txt = 'مرحباً TrendAB، أود الاستفسار عن توفر هذا الموديل بالصورة' + (note ? (': ' + note) : '');
        if (vsFile && navigator.canShare && navigator.canShare({ files: [vsFile] })) {
          try {
            window.tdCloseVisualSearch();
            await navigator.share({ files: [vsFile], title: 'TrendAB', text: txt });
            return;
          } catch(_) {}
        }
        var num = (window.state && window.state.whatsappNumber) ? String(window.state.whatsappNumber).replace(/\D/g,'').replace(/^09/,'9639') : '963900000000';
        window.tdCloseVisualSearch();
        window.open('https://wa.me/' + num + '?text=' + encodeURIComponent(txt), '_blank');
      };
    }
  });
})();

;(function() {
  var esc = window.__esc || function(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); };

  // A) Unified Product Header (0 overlap, clean sticky scroll & reset)
  function buildUnifiedProdHeader() {
    var modal = document.getElementById('productModal');
    if (!modal) return;
    var sheet = modal.firstElementChild;
    if (!sheet) return;
    modal.querySelectorAll('.td-hide-old-topbar').forEach(function(el) { el.style.display = 'none'; });
    var oldClose = document.getElementById('closeModalBtn');
    if (oldClose) {
      oldClose.style.display = 'none';
      if (oldClose.parentNode && oldClose.parentNode !== sheet) oldClose.parentNode.style.display = 'none';
    }
    var oldShare = document.getElementById('modalShareBtn');
    if (oldShare) oldShare.style.display = 'none';
    var oldCart = document.getElementById('tdModalTopCartBtn');
    if (oldCart) oldCart.style.display = 'none';

    var hdr = document.getElementById('tdProdTopHeader');
    if (!hdr) {
      hdr = document.createElement('div');
      hdr.id = 'tdProdTopHeader';
      hdr.innerHTML =
        '<button type="button" id="tdUniCloseBtn" aria-label="رجوع" style="width:34px;height:34px;border-radius:99px;background:rgba(148,163,184,0.14);border:none;font-size:17px;font-weight:900;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;">✕</button>' +
        '<div class="td-hdr-tabs">' +
          '<button type="button" class="on" data-ujump="top">المنتج</button>' +
          '<button type="button" data-ujump="reviews">التقييمات</button>' +
          '<button type="button" data-ujump="similar">قد يعجبك</button>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">' +
          '<button type="button" id="tdUniCartBtn" aria-label="السلة" style="position:relative;width:34px;height:34px;border-radius:99px;background:rgba(148,163,184,0.14);border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>' +
            '<span id="tdUniCartBadge" style="display:none;position:absolute;top:-3px;right:-3px;min-width:16px;height:16px;padding:0 4px;border-radius:99px;background:#DC2626;color:#fff;font-size:10px;font-weight:900;align-items:center;justify-content:center;">0</span>' +
          '</button>' +
          '<button type="button" id="tdUniShareBtn" aria-label="مشاركة" style="width:34px;height:34px;border-radius:99px;background:rgba(148,163,184,0.14);border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;">' +
            '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>' +
          '</button>' +
        '</div>';
      sheet.insertBefore(hdr, sheet.firstChild);

      document.getElementById('tdUniCloseBtn').onclick = function() {
        var c = document.getElementById('closeModalBtn');
        if (c) c.click();
        else if (typeof window.closeProductModal === 'function') window.closeProductModal();
      };
      document.getElementById('tdUniCartBtn').onclick = function() {
        if (typeof window.closeProductModal === 'function') window.closeProductModal();
        if (typeof switchTab === 'function') switchTab('cart');
      };
      document.getElementById('tdUniShareBtn').onclick = function() {
        var sBtn = document.getElementById('modalShareBtn');
        if (sBtn && typeof sBtn.onclick === 'function') sBtn.onclick();
        else if (sBtn) sBtn.click();
      };

      function scrollSheetToEl(el) {
        if (!el) return;
        var sRect = sheet.getBoundingClientRect();
        var eRect = el.getBoundingClientRect();
        var targetTop = sheet.scrollTop + (eRect.top - sRect.top) - 56;
        sheet.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
      }

      hdr.querySelectorAll('[data-ujump]').forEach(function(b) {
        b.onclick = function() {
          hdr.querySelectorAll('[data-ujump]').forEach(function(x){ x.classList.toggle('on', x === b); });
          var k = b.getAttribute('data-ujump');
          if (k === 'top') sheet.scrollTo({ top: 0, behavior: 'smooth' });
          else if (k === 'reviews') scrollSheetToEl(document.getElementById('tdReviewsBox'));
          else if (k === 'similar') scrollSheetToEl(document.getElementById('tdModalSimilarSection'));
        };
      });

      if (!sheet.__tdScrollTabSync) {
        sheet.__tdScrollTabSync = true;
        sheet.addEventListener('scroll', function() {
          var sTop = sheet.scrollTop;
          var sRect = sheet.getBoundingClientRect();
          var rv = document.getElementById('tdReviewsBox');
          var sm = document.getElementById('tdModalSimilarSection');
          var active = 'top';
          var atBottom = (sheet.scrollTop + sheet.clientHeight >= sheet.scrollHeight - 36);
          if (sm && sm.style.display !== 'none' && (atBottom || (sm.getBoundingClientRect().top - sRect.top) <= 180)) active = 'similar';
          else if (rv && rv.style.display !== 'none' && (rv.getBoundingClientRect().top - sRect.top) <= 180) active = 'reviews';
          else if (sTop < 100) active = 'top';
          hdr.querySelectorAll('[data-ujump]').forEach(function(x){
            x.classList.toggle('on', x.getAttribute('data-ujump') === active);
          });
        }, { passive: true });
      }
    }
    hdr.querySelectorAll('[data-ujump]').forEach(function(x){
      x.classList.toggle('on', x.getAttribute('data-ujump') === 'top');
    });
    sheet.scrollTop = 0;
  }

  function syncUniCart() {
    var b = document.getElementById('tdUniCartBadge');
    if (!b) return;
    var cart = (window.state && Array.isArray(window.state.cart)) ? window.state.cart : [];
    var qty = cart.reduce(function(s, i){ return s + Number(i.qty || 1); }, 0);
    b.textContent = String(qty);
    b.style.display = qty > 0 ? 'flex' : 'none';
  }

  if (typeof window.openProductModal === 'function' && !window.__tdV97ProdHook) {
    window.__tdV97ProdHook = true;
    var oP = window.openProductModal;
    window.openProductModal = function() {
      var res = oP.apply(this, arguments);
      try { buildUnifiedProdHeader(); syncUniCart(); } catch(_) {}
      return res;
    };
  }
  if (typeof window.updateBadges === 'function' && !window.__tdV97BadgeHook) {
    window.__tdV97BadgeHook = true;
    var oB = window.updateBadges;
    window.updateBadges = function() { var r = oB.apply(this, arguments); syncUniCart(); return r; };
  }

  // B) Real 2-Finger Pinch-Zoom + Pan + Tap-to-Zoom on #tdLightboxModal
  (function initPinchLightbox() {
    var lb = document.getElementById('tdLightboxModal');
    var im = document.getElementById('tdLightboxImg');
    if (!lb || !im) return;
    var scale = 1, tx = 0, ty = 0, startDist = 0, startScale = 1, panX = 0, panY = 0, isPan = false, lastTap = 0;

    function applyTf(smooth) {
      im.style.transition = smooth ? 'transform .2s ease' : 'none';
      im.style.transform = 'translate3d(' + tx + 'px,' + ty + 'px,0) scale(' + scale + ')';
    }
    window.tdToggleLightboxZoom = function() {
      if (scale > 1.05) { scale = 1; tx = 0; ty = 0; }
      else { scale = 2.2; tx = 0; ty = 0; }
      applyTf(true);
    };
    var oOpenLb = window.tdOpenLightbox;
    window.tdOpenLightbox = function(src) {
      scale = 1; tx = 0; ty = 0; applyTf(false);
      return oOpenLb ? oOpenLb(src) : null;
    };

    lb.addEventListener('touchstart', function(e) {
      if (e.target !== im) return;
      if (e.touches.length === 2) {
        isPan = false;
        var dx = e.touches[0].clientX - e.touches[1].clientX;
        var dy = e.touches[0].clientY - e.touches[1].clientY;
        startDist = Math.hypot(dx, dy) || 1;
        startScale = scale;
      } else if (e.touches.length === 1) {
        var now = Date.now();
        if (now - lastTap < 260) {
          window.tdToggleLightboxZoom();
          lastTap = 0;
          return;
        }
        lastTap = now;
        if (scale > 1.05) {
          isPan = true;
          panX = e.touches[0].clientX - tx;
          panY = e.touches[0].clientY - ty;
        }
      }
    }, { passive: true });

    lb.addEventListener('touchmove', function(e) {
      if (e.target !== im) return;
      if (e.touches.length === 2) {
        if (e.cancelable) e.preventDefault();
        var dx = e.touches[0].clientX - e.touches[1].clientX;
        var dy = e.touches[0].clientY - e.touches[1].clientY;
        var dist = Math.hypot(dx, dy) || 1;
        scale = Math.max(1, Math.min(3.5, startScale * (dist / startDist)));
        if (scale <= 1.02) { tx = 0; ty = 0; }
        applyTf(false);
      } else if (e.touches.length === 1 && isPan && scale > 1.05) {
        if (e.cancelable) e.preventDefault();
        tx = e.touches[0].clientX - panX;
        ty = e.touches[0].clientY - panY;
        applyTf(false);
      }
    }, { passive: false });

    lb.addEventListener('touchend', function() { isPan = false; }, { passive: true });
  })();

  // C) AliExpress-Grade Visual Search (Multi-Region Crops + Silhouette/Edge + Color Histogram + History + Sort)
  var VS_HIST_KEY = 'td_vs_history_v1';
  var latestImgData = '';
  var vsCompressed = '';
  var vsActiveRegions = [];
  var vsActiveRegionIdx = 0;
  var vsActiveRanked = [];
  var vsActiveSort = 'best';
  var vsSearchToken = 0;

  function getVsHistory() {
    try { return JSON.parse(localStorage.getItem(VS_HIST_KEY) || '[]'); } catch(_) { return []; }
  }
  function saveVsHistory(thumbData) {
    if (!thumbData) return;
    var list = getVsHistory().filter(function(x) { return x !== thumbData; });
    list.unshift(thumbData);
    try { localStorage.setItem(VS_HIST_KEY, JSON.stringify(list.slice(0, 6))); } catch(_) {}
  }
  function renderVsHistory() {
    var wrap = document.getElementById('tdVsHistoryWrap');
    var row = document.getElementById('tdVsHistoryRow');
    if (!wrap || !row) return;
    var list = getVsHistory();
    if (!list.length) { wrap.style.display = 'none'; return; }
    wrap.style.display = 'flex';
    row.innerHTML = list.map(function(src, idx) {
      return '<button type="button" data-vs-hist="' + idx + '" style="width:52px;height:52px;border-radius:12px;overflow:hidden;border:1.5px solid rgba(255,255,255,0.22);flex-shrink:0;padding:0;background:#1f2937;cursor:pointer;">' +
        '<img src="' + src + '" alt="" style="width:100%;height:100%;object-fit:cover;display:block;" />' +
      '</button>';
    }).join('');
  }

  function resetVisualSearchInputs() {
    var f1 = document.getElementById('tdVsFileInput');
    if (f1) f1.value = '';
  }

  window.tdOpenVisualSearch = function() {
    resetVisualSearchInputs();
    renderVsHistory();
    var m = document.getElementById('tdVisualSearchModal');
    if (m) { m.classList.remove('hidden'); m.style.display = 'flex'; }
  };
  window.tdCloseVisualSearch = function() {
    var m = document.getElementById('tdVisualSearchModal');
    if (m) { m.classList.add('hidden'); m.style.display = 'none'; }
    resetVisualSearchInputs();
  };
  window.tdCloseVsPage = function() {
    vsSearchToken++;
    var p = document.getElementById('tdVisualSearchPage');
    if (p) p.classList.remove('open');
    resetVisualSearchInputs();
  };

  function compressImg(dataUrl, maxDim, cb) {
    var img = new Image();
    img.onload = function() {
      var w = img.width, h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w >= h) { h = Math.round(h * maxDim / w); w = maxDim; }
        else { w = Math.round(w * maxDim / h); h = maxDim; }
      }
      var c = document.createElement('canvas');
      c.width = w; c.height = h;
      c.getContext('2d').drawImage(img, 0, 0, w, h);
      cb(c.toDataURL('image/jpeg', 0.78), img);
    };
    img.onerror = function() { cb(dataUrl, null); };
    img.src = dataUrl;
  }

  // Extract 4x4 RGB + 6x6 Luminance/Edge + 24-bin HSV Histogram
  function extractVisualSig(canvasOrImg, rx, ry, rw, rh) {
    var S = 36;
    var c = document.createElement('canvas');
    c.width = S; c.height = S;
    var ctx = c.getContext('2d');
    var W = canvasOrImg.width || 36, H = canvasOrImg.height || 36;
    var sx = Math.max(0, Math.round(W * rx));
    var sy = Math.max(0, Math.round(H * ry));
    var sw = Math.max(8, Math.min(W - sx, Math.round(W * rw)));
    var sh = Math.max(8, Math.min(H - sy, Math.round(H * rh)));
    ctx.drawImage(canvasOrImg, sx, sy, sw, sh, 0, 0, S, S);
    var d = ctx.getImageData(0, 0, S, S).data;

    var grid = new Array(48); // 4x4 RGB
    var gCnt = new Array(16);
    for (var i = 0; i < 48; i++) grid[i] = 0;
    for (var i2 = 0; i2 < 16; i2++) gCnt[i2] = 0;

    var lumGrid = new Array(36); // 6x6 Lum
    var lCnt = new Array(36);
    for (var i3 = 0; i3 < 36; i3++) { lumGrid[i3] = 0; lCnt[i3] = 0; }

    var hist = new Array(24); // 18 hue bins + 6 neutral brightness bins
    for (var i4 = 0; i4 < 24; i4++) hist[i4] = 0;
    var hTotal = 0;

    var lumArr = new Float32Array(S * S);
    for (var y = 0; y < S; y++) {
      var gy4 = Math.min(3, Math.floor(y / 9));
      var gy6 = Math.min(5, Math.floor(y / 6));
      for (var x = 0; x < S; x++) {
        var gx4 = Math.min(3, Math.floor(x / 9));
        var gx6 = Math.min(5, Math.floor(x / 6));
        var p = (y * S + x) * 4;
        var r = d[p], g = d[p + 1], b = d[p + 2];
        var lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        lumArr[y * S + x] = lum;

        var c4 = gy4 * 4 + gx4;
        grid[c4 * 3] += r; grid[c4 * 3 + 1] += g; grid[c4 * 3 + 2] += b;
        gCnt[c4]++;

        var c6 = gy6 * 6 + gx6;
        lumGrid[c6] += lum; lCnt[c6]++;

        // Skip near-pure white UI background & near-pure black status bars
        if ((r > 240 && g > 240 && b > 240) || (r < 16 && g < 16 && b < 16)) continue;
        hTotal++;
        var mx = Math.max(r, g, b), mn = Math.min(r, g, b), diff = mx - mn;
        var sat = mx > 0 ? diff / mx : 0;
        if (diff < 20 || sat < 0.14) {
          var bBin = 18 + Math.min(5, Math.floor(lum * 6));
          hist[bBin]++;
        } else {
          var hue = 0;
          if (mx === r) hue = ((g - b) / diff) % 6;
          else if (mx === g) hue = (b - r) / diff + 2;
          else hue = (r - g) / diff + 4;
          hue = (hue * 60 + 360) % 360;
          var hBin = Math.min(17, Math.floor(hue / 20));
          hist[hBin]++;
        }
      }
    }

    // 6x6 Edge density map (captures silhouette & pattern)
    var edgeGrid = new Array(36);
    for (var i5 = 0; i5 < 36; i5++) edgeGrid[i5] = 0;
    for (var ey = 1; ey < S - 1; ey++) {
      var egy = Math.min(5, Math.floor(ey / 6));
      for (var ex = 1; ex < S - 1; ex++) {
        var egx = Math.min(5, Math.floor(ex / 6));
        var idx = ey * S + ex;
        var gxVal = Math.abs(lumArr[idx + 1] - lumArr[idx - 1]);
        var gyVal = Math.abs(lumArr[idx + S] - lumArr[idx - S]);
        edgeGrid[egy * 6 + egx] += (gxVal + gyVal);
      }
    }

    for (var k = 0; k < 16; k++) {
      var cnt = gCnt[k] || 1;
      grid[k * 3] /= (cnt * 255);
      grid[k * 3 + 1] /= (cnt * 255);
      grid[k * 3 + 2] /= (cnt * 255);
    }
    for (var k6 = 0; k6 < 36; k6++) {
      var cnt6 = lCnt[k6] || 1;
      lumGrid[k6] /= cnt6;
      edgeGrid[k6] = Math.min(1, edgeGrid[k6] / (cnt6 * 0.7));
    }
    if (hTotal > 0) {
      for (var m = 0; m < 24; m++) hist[m] /= hTotal;
    }
    return { grid: grid, hist: hist, lum: lumGrid, edge: edgeGrid };
  }

  function sigDistance(a, b) {
    if (!a || !b) return 999;
    var gDist = 0;
    for (var i = 0; i < 48; i++) { var d1 = a.grid[i] - b.grid[i]; gDist += d1 * d1; }
    gDist = Math.sqrt(gDist / 48);

    var hDist = 0;
    for (var j = 0; j < 24; j++) hDist += Math.abs(a.hist[j] - b.hist[j]);
    hDist = hDist / 2;

    var eDist = 0;
    for (var e = 0; e < 36; e++) {
      var dl = a.lum[e] - b.lum[e];
      var de = a.edge[e] - b.edge[e];
      eDist += (dl * dl * 0.55 + de * de * 0.45);
    }
    eDist = Math.sqrt(eDist / 36);

    return gDist * 0.36 + hDist * 0.42 + eDist * 0.22;
  }

  // Scan image rows & columns to strip uniform white/black screenshot UI bars & locate real subject bounds
  function detectContentBounds(img) {
    var S = 64;
    var c = document.createElement('canvas'); c.width = S; c.height = S;
    var ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0, S, S);
    var d = ctx.getImageData(0, 0, S, S).data;
    var rowActive = [], colActive = [];
    for (var y = 0; y < S; y++) {
      var minL = 255, maxL = 0, mid = 0;
      for (var x = 2; x < S - 2; x++) {
        var p = (y * S + x) * 4;
        var r = d[p], g = d[p + 1], b = d[p + 2];
        var l = (r + g + b) / 3;
        if (l < minL) minL = l;
        if (l > maxL) maxL = l;
        if (l > 26 && l < 232) mid++;
      }
      rowActive.push((maxL - minL > 32) && mid >= 10);
    }
    for (var x2 = 0; x2 < S; x2++) {
      var minL2 = 255, maxL2 = 0, mid2 = 0;
      for (var y2 = 4; y2 < S - 4; y2++) {
        var p2 = (y2 * S + x2) * 4;
        var r2 = d[p2], g2 = d[p2 + 1], b2 = d[p2 + 2];
        var l2 = (r2 + g2 + b2) / 3;
        if (l2 < minL2) minL2 = l2;
        if (l2 > maxL2) maxL2 = l2;
        if (l2 > 26 && l2 < 232) mid2++;
      }
      colActive.push((maxL2 - minL2 > 30) && mid2 >= 10);
    }
    var topY = 0, botY = S - 1, leftX = 0, rightX = S - 1;
    while (topY < S - 12 && !rowActive[topY]) topY++;
    while (botY > topY + 12 && !rowActive[botY]) botY--;
    while (leftX < S - 12 && !colActive[leftX]) leftX++;
    while (rightX > leftX + 12 && !colActive[rightX]) rightX--;
    return {
      rx: Math.max(0.03, leftX / S),
      rw: Math.max(0.35, Math.min(0.94, (rightX - leftX + 1) / S)),
      ry: Math.max(0.03, topY / S),
      rh: Math.max(0.28, Math.min(0.94, (botY - topY + 1) / S))
    };
  }

  // Auto-detect screenshot margins & build clickable AliExpress-style crop regions (no black/white bars!)
  function buildSmartRegions(img) {
    var w = img.width, h = img.height;
    var isScreenshot = h > w * 1.38;
    var bounds = detectContentBounds(img);
    var specs = [];
    if (isScreenshot) {
      var photoH = Math.min(0.56, bounds.rh * 0.72);
      var photoY = Math.max(0.06, bounds.ry);
      specs.push({ label: 'المنتج', rx: 0.06, ry: photoY, rw: 0.88, rh: photoH });
      specs.push({ label: 'اليمين', rx: 0.46, ry: photoY + 0.02, rw: 0.48, rh: photoH * 0.92 });
      specs.push({ label: 'اليسار', rx: 0.06, ry: photoY + 0.02, rw: 0.48, rh: photoH * 0.92 });
      specs.push({ label: 'الوسط', rx: 0.16, ry: photoY + photoH * 0.1, rw: 0.68, rh: photoH * 0.8 });
    } else {
      specs.push({ label: 'المنتج', rx: 0.05, ry: bounds.ry, rw: 0.90, rh: bounds.rh });
      specs.push({ label: 'اليمين', rx: 0.45, ry: bounds.ry + 0.02, rw: 0.50, rh: bounds.rh * 0.94 });
      specs.push({ label: 'اليسار', rx: 0.05, ry: bounds.ry + 0.02, rw: 0.50, rh: bounds.rh * 0.94 });
      specs.push({ label: 'الوسط', rx: 0.18, ry: bounds.ry + bounds.rh * 0.1, rw: 0.64, rh: bounds.rh * 0.8 });
    }

    var regions = specs.map(function(sp) {
      var tc = document.createElement('canvas');
      tc.width = 96; tc.height = 96;
      var sx = Math.round(w * sp.rx), sy = Math.round(h * sp.ry);
      var sw = Math.max(12, Math.round(w * sp.rw)), sh = Math.max(12, Math.round(h * sp.rh));
      tc.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, 96, 96);
      return {
        label: sp.label,
        thumb: tc.toDataURL('image/jpeg', 0.8),
        sig: extractVisualSig(img, sp.rx, sp.ry, sp.rw, sp.rh)
      };
    });
    return { isScreenshot: isScreenshot, regions: regions };
  }

  window.__tdImgSigCache = window.__tdImgSigCache || {};

  function loadProductSig(prod, cb) {
    var url = prod.image || (Array.isArray(prod.images) && prod.images[0]) || '';
    if (!url) return cb(null);
    if (window.__tdImgSigCache[url]) return cb(window.__tdImgSigCache[url]);

    var done = false;
    var timer = setTimeout(function() { if (!done) { done = true; cb(null); } }, 2500);
    function finish(sig) {
      if (done) return;
      done = true;
      clearTimeout(timer);
      if (sig) window.__tdImgSigCache[url] = sig;
      cb(sig);
    }

    var proxyUrl = 'https://wsrv.nl/?url=' + encodeURIComponent(url.replace(/^https?:\/\//, '')) + '&w=64&h=64&fit=contain&output=webp';
    var im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = function() {
      try { finish(extractVisualSig(im, 0.04, 0.04, 0.92, 0.92)); } catch(_) { finish(null); }
    };
    im.onerror = function() {
      var im2 = new Image();
      im2.crossOrigin = 'anonymous';
      im2.onload = function() {
        try { finish(extractVisualSig(im2, 0.04, 0.04, 0.92, 0.92)); } catch(_) { finish(null); }
      };
      im2.onerror = function() { finish(null); };
      im2.src = url;
    };
    im.src = proxyUrl;
  }

  function loadUrlSig(url, cb) {
    if (!url) return cb(null);
    if (window.__tdImgSigCache[url]) return cb(window.__tdImgSigCache[url]);
    var done = false;
    var timer = setTimeout(function() { if (!done) { done = true; cb(null); } }, 2400);
    function finish(sig) {
      if (done) return;
      done = true;
      clearTimeout(timer);
      if (sig) window.__tdImgSigCache[url] = sig;
      cb(sig);
    }
    var proxyUrl = 'https://wsrv.nl/?url=' + encodeURIComponent(url.replace(/^https?:\/\//, '')) + '&w=64&h=64&fit=contain&output=webp';
    var im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = function() {
      try { finish(extractVisualSig(im, 0.04, 0.04, 0.92, 0.92)); } catch(_) { finish(null); }
    };
    im.onerror = function() {
      var im2 = new Image();
      im2.crossOrigin = 'anonymous';
      im2.onload = function() {
        try { finish(extractVisualSig(im2, 0.04, 0.04, 0.92, 0.92)); } catch(_) { finish(null); }
      };
      im2.onerror = function() { finish(null); };
      im2.src = url;
    };
    im.src = proxyUrl;
  }

  function getProductImageUrls(p) {
    var urls = [];
    function pushU(u) { if (u && typeof u === 'string' && urls.indexOf(u) === -1) urls.push(u); }
    pushU(p.image);
    if (Array.isArray(p.images)) p.images.forEach(pushU);
    if (Array.isArray(p.colors)) p.colors.forEach(function(c) { if (c && c.image) pushU(c.image); });
    return urls.slice(0, 4);
  }

  function rankByRegion(regionSig, prods, cb) {
    var scored = new Array(prods.length);
    var idx = 0, active = 0, MAX_CONC = 6;
    function next() {
      if (idx >= prods.length && active === 0) {
        scored.sort(function(a, b) { return a.dist - b.dist; });
        return cb(scored);
      }
      while (active < MAX_CONC && idx < prods.length) {
        (function(i) {
          active++;
          var p = prods[i];
          var urls = getProductImageUrls(p);
          if (!urls.length) {
            scored[i] = { prod: p, dist: 0.92, hasSig: false, origIdx: i };
            active--;
            return next();
          }
          var rem = urls.length, bestD = 0.92, gotAny = false;
          urls.forEach(function(u) {
            loadUrlSig(u, function(sig) {
              if (sig && regionSig) {
                gotAny = true;
                var d = sigDistance(regionSig, sig);
                if (d < bestD) bestD = d;
              }
              if (--rem === 0) {
                scored[i] = { prod: p, dist: bestD, hasSig: gotAny, origIdx: i };
                active--;
                next();
              }
            });
          });
        })(idx++);
      }
    }
    next();
  }

  function renderVsRegions() {
    var row = document.getElementById('tdVsRegionsRow');
    if (!row) return;
    row.innerHTML = vsActiveRegions.map(function(rg, i) {
      return '<button type="button" data-vs-reg="' + i + '" class="td-vs-region-btn' + (i === vsActiveRegionIdx ? ' on' : '') + '" title="' + esc(rg.label) + '">' +
        '<img src="' + rg.thumb + '" alt="' + esc(rg.label) + '" />' +
      '</button>';
    }).join('');
  }

  function renderVsResultsGrid() {
    var body = document.getElementById('tdVsPageBody');
    if (!body) return;
    if (!vsActiveRanked.length) {
      body.innerHTML = '<div class="text-center py-12 text-xs font-bold text-stone-400">لا توجد منتجات متاحة حالياً — اضغط «طلب توفير الموديل» لإرسال الصورة للإدارة.</div>';
      return;
    }

    var sorted = vsActiveRanked.slice();
    if (vsActiveSort === 'price_asc') {
      sorted.sort(function(a, b) {
        var pa = Number(a.prod.priceUsd || 0) * (1 - Number(a.prod.discount || 0) / 100);
        var pb = Number(b.prod.priceUsd || 0) * (1 - Number(b.prod.discount || 0) / 100);
        return pa - pb;
      });
    } else if (vsActiveSort === 'price_desc') {
      sorted.sort(function(a, b) {
        var pa = Number(a.prod.priceUsd || 0) * (1 - Number(a.prod.discount || 0) / 100);
        var pb = Number(b.prod.priceUsd || 0) * (1 - Number(b.prod.discount || 0) / 100);
        return pb - pa;
      });
    } else if (vsActiveSort === 'new') {
      sorted.sort(function(a, b) { return a.origIdx - b.origIdx; });
    }

    var picks = sorted.slice(0, 16);
    var bestDist = vsActiveRanked[0] ? vsActiveRanked[0].dist : 1;
    var wishSet = new Set((window.state && Array.isArray(window.state.wishlist)) ? window.state.wishlist.map(String) : []);

    var lowMatchNote = (vsActiveSort === 'best' && bestDist > 0.33)
      ? '<div style="margin-bottom:10px;padding:10px 12px;border-radius:14px;background:#fffbeb;border:1px solid #fde68a;color:#92400e;font-size:11.5px;font-weight:800;">💡 لم نجد تطابقاً قريباً في المتجر حالياً — إليك أقرب الموديلات، أو اضغط «طلب توفير الموديل» وسنوفّره لك!</div>'
      : '';
    body.innerHTML = lowMatchNote +
      '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding-bottom:68px;">' +
        picks.map(function(item, rankIdx) {
          var p = item.prod;
          var img = p.image || (Array.isArray(p.images) && p.images[0]) || '';
          var disc = Number(p.discount || 0);
          var usd = Number(p.priceUsd || 0) * (1 - disc / 100);
          var priceTxt = (typeof formatPrice === 'function') ? formatPrice(usd) : ('$' + usd.toFixed(0));
          var isTop = vsActiveSort === 'best' && item.hasSig && (rankIdx === 0 || item.dist <= bestDist + 0.04) && item.dist < 0.28;
          var liked = wishSet.has(String(p.id));
          var badge = isTop ? '<span style="position:absolute;top:7px;right:7px;background:#0F766E;color:#fff;font-size:10px;font-weight:900;padding:2px 7px;border-radius:99px;z-index:2;box-shadow:0 2px 6px rgba(0,0,0,0.2);">أفضل تطابق</span>' : '';
          var heartBtn = '<button type="button" data-vs-wish="' + esc(p.id) + '" aria-label="المفضلة" style="position:absolute;top:7px;left:7px;width:28px;height:28px;border-radius:99px;background:rgba(15,23,42,0.45);border:none;color:' + (liked ? '#f43f5e' : '#fff') + ';display:flex;align-items:center;justify-content:center;z-index:2;cursor:pointer;font-size:14px;">' + (liked ? '♥' : '♡') + '</button>';
          return '<div class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right relative" style="box-shadow:0 2px 8px rgba(0,0,0,0.04);">' +
            '<div data-vsp-pid="' + esc(p.id) + '" class="pc-img-wrap" style="height:175px;position:relative;cursor:pointer;">' + badge + heartBtn + '<img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;" /></div>' +
            '<div data-vsp-pid="' + esc(p.id) + '" style="padding:8px 9px;cursor:pointer;"><div class="text-xs font-extrabold truncate">' + esc(p.name) + '</div><div class="text-xs font-black text-emerald-700 mt-0.5">' + esc(priceTxt) + '</div>' + (isTop ? '<div style="font-size:10px;font-weight:800;color:#b45309;margin-top:2px;">🔥 الأقرب لصورتك</div>' : '') + '</div>' +
          '</div>';
        }).join('') +
      '</div>';
  }

  function startVisualSearchFromDataUrl(dataUrl) {
    var myToken = ++vsSearchToken;
    var page = document.getElementById('tdVisualSearchPage');
    var body = document.getElementById('tdVsPageBody');
    var regRow = document.getElementById('tdVsRegionsRow');
    if (!page || !body) return;

    window.tdCloseVisualSearch();
    page.classList.add('open');
    vsActiveSort = 'best';
    document.querySelectorAll('#tdVsSortBar [data-vs-sort]').forEach(function(b) {
      b.classList.toggle('on', b.getAttribute('data-vs-sort') === 'best');
    });
    if (regRow) regRow.innerHTML = '';

    // AliExpress-style blurred scanning overlay
    body.innerHTML =
      '<div style="position:relative;min-height:74vh;border-radius:18px;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#0f172a;">' +
        '<img src="' + dataUrl + '" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.32;filter:blur(3px);" />' +
        '<div style="position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:14px;padding:24px;text-align:center;">' +
          '<div style="display:flex;align-items:center;gap:8px;">' +
            '<span style="width:12px;height:12px;border-radius:99px;background:#f59e0b;animation:tdScanPulse 0.9s ease-in-out infinite;"></span>' +
            '<span style="width:12px;height:12px;border-radius:99px;background:#ef4444;animation:tdScanPulse 0.9s ease-in-out 0.35s infinite;"></span>' +
          '</div>' +
          '<div style="font-size:13px;font-weight:900;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,0.5);">جارٍ تحليل الصورة ومطابقتها مع منتجات TrendAB...</div>' +
          '<button type="button" onclick="window.tdCloseVsPage && window.tdCloseVsPage()" style="margin-top:16px;width:44px;height:44px;border-radius:99px;border:1.5px solid rgba(255,255,255,0.65);background:rgba(0,0,0,0.35);color:#fff;font-size:18px;font-weight:900;cursor:pointer;">✕</button>' +
        '</div>' +
      '</div>';

    compressImg(dataUrl, 720, function(compUrl, loadedImg) {
      if (myToken !== vsSearchToken) return;
      latestImgData = compUrl || dataUrl;
      vsCompressed = latestImgData;
      if (!loadedImg) {
        body.innerHTML = '<div class="text-center py-12 text-xs font-bold text-stone-400">تعذر قراءة الصورة — جرّب صورة أخرى.</div>';
        return;
      }

      var scanStart = Date.now();
      var smart = buildSmartRegions(loadedImg);
      vsActiveRegions = smart.regions;
      vsActiveRegionIdx = 0;
      renderVsRegions();
      if (vsActiveRegions[0]) saveVsHistory(vsActiveRegions[0].thumb);

      if (smart.isScreenshot) {
        var st = document.getElementById('tdVsScreenshotToast');
        if (st) {
          st.style.display = 'block';
          setTimeout(function() { st.style.display = 'none'; }, 2600);
        }
      }

      var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products.slice() : [];
      rankByRegion(vsActiveRegions[0] ? vsActiveRegions[0].sig : null, prods, function(ranked) {
        if (myToken !== vsSearchToken) return;
        var elapsed = Date.now() - scanStart;
        var waitMs = Math.max(0, 680 - elapsed);
        setTimeout(function() {
          if (myToken !== vsSearchToken) return;
          vsActiveRanked = ranked;
          renderVsResultsGrid();
        }, waitMs);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function() {
    var cb = document.getElementById('tdHomeCamBtn');
    var homeInp = document.getElementById('searchInput');
    if (cb && homeInp) {
      cb.style.cssText = 'position:absolute;left:14px;top:50%;transform:translateY(-50%);z-index:4;width:28px;height:28px;border-radius:99px;background:rgba(15,118,110,0.08);border:none;color:#0F766E;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;';
      homeInp.style.paddingLeft = '48px';
    }

    function bindImgPicker(inputEl) {
      if (!inputEl) return;
      inputEl.addEventListener('change', function() {
        var file = inputEl.files && inputEl.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function(ev) {
          var raw = String((ev && ev.target && ev.target.result) || '');
          if (raw) startVisualSearchFromDataUrl(raw);
        };
        reader.readAsDataURL(file);
      });
    }
    bindImgPicker(document.getElementById('tdVsFileInput'));

    var histRow = document.getElementById('tdVsHistoryRow');
    if (histRow) {
      histRow.addEventListener('click', function(e) {
        var b = e.target && e.target.closest ? e.target.closest('[data-vs-hist]') : null;
        if (!b) return;
        var list = getVsHistory();
        var src = list[Number(b.getAttribute('data-vs-hist'))];
        if (src) startVisualSearchFromDataUrl(src);
      });
    }
    var clearHist = document.getElementById('tdVsClearHistBtn');
    if (clearHist) {
      clearHist.onclick = function() {
        try { localStorage.removeItem(VS_HIST_KEY); } catch(_) {}
        renderVsHistory();
      };
    }

    var regRow = document.getElementById('tdVsRegionsRow');
    if (regRow) {
      regRow.addEventListener('click', function(e) {
        var b = e.target && e.target.closest ? e.target.closest('[data-vs-reg]') : null;
        if (!b) return;
        var idx = Number(b.getAttribute('data-vs-reg'));
        if (!vsActiveRegions[idx]) return;
        vsActiveRegionIdx = idx;
        renderVsRegions();
        var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products.slice() : [];
        rankByRegion(vsActiveRegions[idx].sig, prods, function(ranked) {
          vsActiveRanked = ranked;
          renderVsResultsGrid();
        });
      });
    }

    var sortBar = document.getElementById('tdVsSortBar');
    if (sortBar) {
      sortBar.addEventListener('click', function(e) {
        var b = e.target && e.target.closest ? e.target.closest('[data-vs-sort]') : null;
        if (!b) return;
        vsActiveSort = b.getAttribute('data-vs-sort') || 'best';
        sortBar.querySelectorAll('[data-vs-sort]').forEach(function(x) { x.classList.toggle('on', x === b); });
        renderVsResultsGrid();
      });
    }

    var vsBody = document.getElementById('tdVsPageBody');
    if (vsBody) {
      vsBody.addEventListener('click', function(e) {
        var wBtn = e.target && e.target.closest ? e.target.closest('[data-vs-wish]') : null;
        if (wBtn) {
          e.stopPropagation();
          var pid = wBtn.getAttribute('data-vs-wish');
          if (window.state && Array.isArray(window.state.wishlist)) {
            var idx = window.state.wishlist.indexOf(pid);
            if (idx === -1) window.state.wishlist.push(pid);
            else window.state.wishlist.splice(idx, 1);
            if (typeof saveState === 'function') saveState();
            if (typeof updateBadges === 'function') updateBadges();
            renderVsResultsGrid();
          }
          return;
        }
        var c = e.target && e.target.closest ? e.target.closest('[data-vsp-pid]') : null;
        if (c && typeof window.openProductModal === 'function') {
          window.tdCloseVsPage();
          window.openProductModal(c.getAttribute('data-vsp-pid'));
        }
      });
    }

    var askAdm = document.getElementById('tdVsPageAskAdmin');
    if (askAdm) {
      askAdm.onclick = function() {
        var imgToSend = (vsActiveRegions[vsActiveRegionIdx] && vsActiveRegions[vsActiveRegionIdx].thumb) || latestImgData || vsCompressed;
        if (!imgToSend) { if (typeof showToast === 'function') showToast('اختر صورة أولاً'); return; }
        compressImg(latestImgData || imgToSend, 720, function(comp) {
          var newMsg = { id: 'm_' + Date.now(), sender: 'customer', text: '📷 طلب توفير / استفسار عن موديل بالصورة', image: comp, time: new Date().toLocaleTimeString('ar-SY', { hour: '2-digit', minute: '2-digit' }) };
          if (window.state && Array.isArray(window.state.messages)) {
            window.state.messages.push(newMsg);
            if (typeof pushMessageToCloud === 'function') pushMessageToCloud(newMsg);
            if (typeof saveState === 'function') saveState();
            if (typeof updateBadges === 'function') updateBadges();
            if (typeof renderMessages === 'function') renderMessages();
          }
          window.tdCloseVsPage();
          if (typeof switchTab === 'function') switchTab('messages');
          if (typeof showToast === 'function') showToast('✓ تم إرسال الصورة للإدارة في الدردشة');
        });
      };
    }
  });
})();

;(function() {
  var esc = window.__esc || function(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); };

  function enhanceCartUI() {
    var container = document.getElementById('cartItemsContainer');
    if (!container || !window.state || !Array.isArray(window.state.cart)) return;
    var cart = window.state.cart;

    if (cart.length) {
      // Ensure selected flag defaults to true
      cart.forEach(function(it) { if (typeof it.selected !== 'boolean') it.selected = true; });
      var selItems = cart.filter(function(it) { return it.selected !== false; });
      var allSel = selItems.length === cart.length;
      var selUsd = selItems.reduce(function(s, it) { return s + Number(it.priceUsd || 0) * Number(it.qty || 1); }, 0);
      if (typeof getDisplayPrice === 'function') {
        var disp = getDisplayPrice(selUsd);
        var pEl = document.getElementById('cartTotalPrimary');
        var sEl = document.getElementById('cartTotalSecondary');
        if (pEl) pEl.textContent = disp.primary;
        if (sEl) sEl.textContent = disp.secondary;
      }

      // Top "تحديد الكل" bar
      var selBar = document.createElement('div');
      selBar.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-radius:14px;background:#fff;border:1px solid rgba(28,25,23,0.08);margin-bottom:8px;';
      selBar.innerHTML =
        '<button type="button" id="tdCartSelectAll" style="display:flex;align-items:center;gap:8px;background:none;border:none;cursor:pointer;font-size:12px;font-weight:900;">' +
          '<span class="td-cart-chk ' + (allSel ? 'on' : '') + '">' + (allSel ? '✓' : '') + '</span>' +
          '<span>تحديد الكل (' + selItems.length + '/' + cart.length + ')</span>' +
        '</button>' +
        '<span style="font-size:11px;font-weight:800;color:#0F766E;">شحن سريع داخل سوريا</span>';

      var cardsHtml = cart.map(function(item) {
        var dispItem = (typeof getDisplayPrice === 'function') ? getDisplayPrice(Number(item.priceUsd || 0) * Number(item.qty || 1)) : { primary: '$' + item.priceUsd, secondary: '' };
        var isOn = item.selected !== false;
        return '<div class="bg-white border border-stone-200 rounded-2xl p-3 flex items-center gap-2.5 shadow-sm" style="margin-bottom:8px;">' +
          '<button type="button" data-cart-chk="' + esc(item.id) + '" class="td-cart-chk ' + (isOn ? 'on' : '') + '" aria-label="تحديد">' + (isOn ? '✓' : '') + '</button>' +
          '<img data-cart-open="' + esc(item.productId) + '" src="' + esc(item.image) + '" alt="' + esc(item.name) + '" class="w-16 h-16 rounded-xl object-cover bg-stone-100 shrink-0 cursor-pointer" />' +
          '<div class="flex-1 min-w-0">' +
            '<h4 data-cart-open="' + esc(item.productId) + '" class="text-xs font-extrabold text-stone-900 truncate cursor-pointer">' + esc(item.name) + '</h4>' +
            '<p class="text-[11px] text-stone-500 mt-0.5">المقاس: <span class="font-bold text-stone-700">' + esc(item.size) + '</span></p>' +
            '<p class="text-xs font-black text-emerald-800 mt-0.5">' + esc(dispItem.primary) + '</p>' +
          '</div>' +
          '<div class="flex flex-col items-end gap-1.5">' +
            '<button type="button" data-cart-del="' + esc(item.id) + '" class="text-stone-400 hover:text-red-500 text-xs px-1" aria-label="حذف">🗑️</button>' +
            '<div class="flex items-center gap-1 bg-stone-100 rounded-full px-1.5 py-0.5">' +
              '<button type="button" data-dec="' + esc(item.id) + '" class="w-6 h-6 rounded-full font-black text-stone-700">-</button>' +
              '<span class="text-xs font-extrabold w-4 text-center">' + Number(item.qty || 1) + '</span>' +
              '<button type="button" data-inc="' + esc(item.id) + '" class="w-6 h-6 rounded-full font-black text-stone-700">+</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join('');

      container.innerHTML = '';
      container.appendChild(selBar);
      var listWrap = document.createElement('div');
      listWrap.innerHTML = cardsHtml;
      container.appendChild(listWrap);

      selBar.querySelector('#tdCartSelectAll').onclick = function() {
        var next = !allSel;
        cart.forEach(function(it) { it.selected = next; });
        if (typeof saveState === 'function') saveState();
        if (typeof window.renderCart === 'function') window.renderCart();
      };
      listWrap.querySelectorAll('[data-cart-chk]').forEach(function(b) {
        b.onclick = function() {
          var it = cart.find(function(x) { return String(x.id) === String(b.getAttribute('data-cart-chk')); });
          if (it) it.selected = !(it.selected !== false);
          if (typeof saveState === 'function') saveState();
          if (typeof window.renderCart === 'function') window.renderCart();
        };
      });
      listWrap.querySelectorAll('[data-cart-del]').forEach(function(b) {
        b.onclick = function() {
          var idx = cart.findIndex(function(x) { return String(x.id) === String(b.getAttribute('data-cart-del')); });
          if (idx > -1) cart.splice(idx, 1);
          if (typeof saveState === 'function') saveState();
          if (typeof updateBadges === 'function') updateBadges();
          if (typeof window.renderCart === 'function') window.renderCart();
        };
      });
      listWrap.querySelectorAll('[data-inc]').forEach(function(b) {
        b.onclick = function() {
          var it = cart.find(function(x) { return String(x.id) === String(b.getAttribute('data-inc')); });
          if (it) it.qty = Number(it.qty || 1) + 1;
          if (typeof saveState === 'function') saveState();
          if (typeof updateBadges === 'function') updateBadges();
          if (typeof window.renderCart === 'function') window.renderCart();
        };
      });
      listWrap.querySelectorAll('[data-dec]').forEach(function(b) {
        b.onclick = function() {
          var idx = cart.findIndex(function(x) { return String(x.id) === String(b.getAttribute('data-dec')); });
          if (idx > -1) {
            if (cart[idx].qty > 1) cart[idx].qty -= 1;
            else cart.splice(idx, 1);
          }
          if (typeof saveState === 'function') saveState();
          if (typeof updateBadges === 'function') updateBadges();
          if (typeof window.renderCart === 'function') window.renderCart();
        };
      });
      listWrap.querySelectorAll('[data-cart-open]').forEach(function(el) {
        el.onclick = function() {
          if (typeof window.openProductModal === 'function') window.openProductModal(el.getAttribute('data-cart-open'));
        };
      });
    }

    var checkoutCard = document.getElementById('checkoutCard');
    if (checkoutCard) checkoutCard.style.display = cart.length ? '' : 'none';

    // AliExpress-style "أصناف ربما تعجبك أيضاً" placed AFTER #checkoutCard at the bottom of #tab-cart
    var tabCart = document.getElementById('tab-cart') || container.parentNode;
    var oldRecSec = document.getElementById('tdCartRecsSection');
    if (oldRecSec && oldRecSec.parentNode) oldRecSec.parentNode.removeChild(oldRecSec);

    var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    if (prods.length && tabCart) {
      var cartIds = new Set(cart.map(function(i) { return String(i.productId); }));
      var recs = prods.filter(function(p) { return !cartIds.has(String(p.id)); }).slice(0, 6);
      if (recs.length) {
        var recSec = document.createElement('div');
        recSec.id = 'tdCartRecsSection';
        recSec.style.marginTop = '16px';
        recSec.innerHTML =
          '<div class="text-xs font-extrabold text-stone-800 mb-2.5">✨ أصناف ربما تعجبك أيضاً</div>' +
          '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">' +
            recs.map(function(p) {
              var img = p.image || (Array.isArray(p.images) && p.images[0]) || '';
              var disc = Number(p.discount || 0);
              var usd = Number(p.priceUsd || 0) * (1 - disc / 100);
              var priceTxt = (typeof formatPrice === 'function') ? formatPrice(usd) : ('$' + usd.toFixed(0));
              return '<button type="button" data-crec-pid="' + esc(p.id) + '" class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right">' +
                '<div class="pc-img-wrap" style="height:150px;"><img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;" /></div>' +
                '<div style="padding:8px;"><div class="text-xs font-extrabold truncate">' + esc(p.name) + '</div><div class="text-xs font-black text-emerald-700 mt-0.5">' + esc(priceTxt) + '</div></div>' +
              '</button>';
            }).join('') +
          '</div>';
        recSec.addEventListener('click', function(e) {
          var c = e.target && e.target.closest ? e.target.closest('[data-crec-pid]') : null;
          if (c && typeof window.openProductModal === 'function') window.openProductModal(c.getAttribute('data-crec-pid'));
        });
        tabCart.appendChild(recSec);
      }
    }
  }

  if (typeof window.renderCart === 'function' && !window.__tdV101CartHooked) {
    window.__tdV101CartHooked = true;
    var origRenderCart = window.renderCart;
    window.renderCart = function() {
      var r = origRenderCart.apply(this, arguments);
      try { enhanceCartUI(); } catch(_) {}
      return r;
    };
  }
})();

;(function() {
  function syncStickyCartBar() {
    var bar = document.getElementById('tdCartStickyBar');
    var tabCart = document.getElementById('tab-cart');
    var isCartActive = tabCart && tabCart.classList.contains('active');
    var cart = (window.state && Array.isArray(window.state.cart)) ? window.state.cart : [];
    if (!isCartActive || !cart.length) {
      if (bar) bar.style.display = 'none';
      return;
    }
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'tdCartStickyBar';
      bar.innerHTML =
        '<button type="button" id="tdStickyCartAll" style="display:flex;align-items:center;gap:6px;background:none;border:none;cursor:pointer;font-size:12px;font-weight:900;">' +
          '<span id="tdStickyChk" class="td-cart-chk on">✓</span>' +
          '<span>الكل</span>' +
        '</button>' +
        '<div style="flex:1;text-align:center;font-size:13px;font-weight:900;" id="tdStickyTotal">0 ل.س</div>' +
        '<button type="button" id="tdStickyGoCheckout" style="padding:9px 16px;border-radius:99px;background:#0F766E;color:#fff;border:none;font-size:12px;font-weight:900;cursor:pointer;">إكمال طلب (0)</button>';
      document.body.appendChild(bar);
      bar.querySelector('#tdStickyCartAll').onclick = function() {
        var b = document.getElementById('tdCartSelectAll');
        if (b) b.click();
      };
      bar.querySelector('#tdStickyGoCheckout').onclick = function() {
        var card = document.getElementById('checkoutCard');
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
    }

    var selItems = cart.filter(function(it) { return it.selected !== false; });
    var allSel = selItems.length === cart.length;
    var selUsd = selItems.reduce(function(s, it) { return s + Number(it.priceUsd || 0) * Number(it.qty || 1); }, 0);
    var priceTxt = (typeof window.formatPrice === 'function') ? window.formatPrice(selUsd) : ('$' + selUsd.toFixed(0));

    var chk = document.getElementById('tdStickyChk');
    if (chk) { chk.classList.toggle('on', allSel); chk.textContent = allSel ? '✓' : ''; }
    var tot = document.getElementById('tdStickyTotal');
    if (tot) tot.textContent = priceTxt;
    var go = document.getElementById('tdStickyGoCheckout');
    if (go) {
      go.textContent = 'إكمال طلب (' + selItems.length + ')';
      go.style.opacity = selItems.length ? '1' : '0.5';
    }
    bar.style.display = 'flex';
  }

  // Show SHEIN-style pulsing TrendAB + 2-dot empty-offline card when offline AND no products cached
  function syncEmptyOfflineState() {
    var grid = document.getElementById('productsGrid');
    var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    var existing = document.getElementById('tdSheinEmptyOffline');
    if (navigator.onLine === false && !prods.length && grid) {
      if (!existing) {
        existing = document.createElement('div');
        existing.id = 'tdSheinEmptyOffline';
        existing.className = 'td-shein-loader';
        existing.innerHTML =
          '<div class="td-shein-brand-pulse">TRENDAB</div>' +
          '<div class="td-two-dots"><span></span><span></span></div>' +
          '<div style="font-size:12.5px;font-weight:800;color:#64748b;">تعذر الاتصال بالشبكة — يرجى المحاولة مجدداً</div>' +
          '<button type="button" onclick="location.reload()" style="padding:8px 20px;border-radius:99px;background:#0F766E;color:#fff;border:none;font-size:12px;font-weight:900;cursor:pointer;">تحديث</button>';
        grid.parentNode.insertBefore(existing, grid);
      }
      existing.style.display = 'flex';
    } else if (existing) {
      existing.style.display = 'none';
    }
  }

  if (typeof window.renderCart === 'function' && !window.__tdV110CartHook) {
    window.__tdV110CartHook = true;
    var oRC = window.renderCart;
    window.renderCart = function() {
      var r = oRC.apply(this, arguments);
      try { syncStickyCartBar(); } catch(_) {}
      return r;
    };
  }
  if (typeof window.switchTab === 'function' && !window.__tdV110TabHook) {
    window.__tdV110TabHook = true;
    var oST = window.switchTab;
    window.switchTab = function() {
      var r = oST.apply(this, arguments);
      try { syncStickyCartBar(); } catch(_) {}
      return r;
    };
  }
  window.addEventListener('online', syncEmptyOfflineState);
  window.addEventListener('offline', syncEmptyOfflineState);
  document.addEventListener('DOMContentLoaded', function() {
    syncStickyCartBar();
    syncEmptyOfflineState();
  });
})();

;(function() {
  var esc = window.__esc || function(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); };

  function renderAliCats(activeIdx) {
    var body = document.getElementById('allCatsModalBody');
    if (!body) return;
    var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    var catsMap = {};
    prods.forEach(function(p) {
      var c = String(p.category || '').trim();
      if (!c || c === 'الكل') return;
      if (!catsMap[c]) catsMap[c] = [];
      catsMap[c].push(p);
    });
    var tabs = [{ id: '__for_you__', label: '❤️ لأجلك', items: prods.slice(0, 24) }];
    Object.keys(catsMap).forEach(function(k) {
      tabs.push({ id: k, label: k, items: catsMap[k] });
    });

    var idx = Math.max(0, Math.min(Number(activeIdx || 0), tabs.length - 1));
    var cur = tabs[idx] || tabs[0];

    body.innerHTML =
      '<div id="tdCatsSidebar" style="width:94px;flex-shrink:0;overflow-y:auto;background:#f4f4f5;border-left:1px solid rgba(28,25,23,0.06);">' +
        tabs.map(function(t, i) {
          var on = i === idx;
          return '<button type="button" data-cat-idx="' + i + '" class="td-cat-side-btn' + (on ? ' on' : '') + '" style="width:100%;padding:13px 8px;font-size:11.5px;font-weight:' + (on ? '900' : '700') + ';color:' + (on ? '#0F766E' : '#57534e') + ';background:' + (on ? '#ffffff' : 'transparent') + ';border:none;border-right:3px solid ' + (on ? '#0F766E' : 'transparent') + ';text-align:right;cursor:pointer;line-height:1.35;">' + esc(t.label) + '</button>';
        }).join('') +
      '</div>' +
      '<div id="tdCatsGridPane" style="flex:1;overflow-y:auto;padding:10px;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">' +
          '<span style="font-size:13px;font-weight:900;">' + esc(cur.label) + '</span>' +
          '<span style="font-size:11px;font-weight:700;color:#78716c;">' + cur.items.length + ' منتج</span>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding-bottom:24px;">' +
          cur.items.map(function(p) {
            var img = p.image || (Array.isArray(p.images) && p.images[0]) || '';
            var disc = Number(p.discount || 0);
            var usd = Number(p.priceUsd || 0) * (1 - disc / 100);
            var priceTxt = (typeof window.formatPrice === 'function') ? window.formatPrice(usd) : ('$' + usd.toFixed(0));
            return '<button type="button" data-cat-pid="' + esc(p.id) + '" class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right">' +
              '<div class="pc-img-wrap" style="height:138px;"><img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" /></div>' +
              '<div style="padding:7px;"><div class="text-[11.5px] font-extrabold truncate">' + esc(p.name) + '</div><div class="text-xs font-black text-emerald-700 mt-0.5">' + esc(priceTxt) + '</div></div>' +
            '</button>';
          }).join('') +
        '</div>' +
      '</div>';

    body.querySelectorAll('[data-cat-idx]').forEach(function(b) {
      b.onclick = function() { renderAliCats(Number(b.getAttribute('data-cat-idx'))); };
    });
    body.querySelectorAll('[data-cat-pid]').forEach(function(b) {
      b.onclick = function() {
        if (typeof window.closeAllCatsModal === 'function') window.closeAllCatsModal();
        if (typeof window.openProductModal === 'function') window.openProductModal(b.getAttribute('data-cat-pid'));
      };
    });
  }

  window.renderSplitAllCats = renderAliCats;
  window.openAllCatsModal = function() {
    renderAliCats(0);
    var m = document.getElementById('allCatsModal');
    if (m) m.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    try { history.pushState({ tdOverlay: 'cats' }, ''); } catch(_) {}
  };
  window.closeAllCatsModal = function() {
    var m = document.getElementById('allCatsModal');
    if (m) m.style.display = 'none';
    document.body.style.overflow = '';
  };

  window.addEventListener('popstate', function() {
    var m = document.getElementById('allCatsModal');
    if (m && m.style.display === 'flex') window.closeAllCatsModal();
  });
})();

;(function() {
  var docked = false;
  var rafPending = false;

  function updateStickyCats() {
    rafPending = false;
    var hdr = document.querySelector('header');
    var slot = document.getElementById('tdQuickChipsSlot');
    var chips = document.getElementById('quickFilterChips');
    var tabShop = document.getElementById('tab-shop');
    if (!hdr || !slot || !chips) return;

    var isShop = tabShop && tabShop.classList.contains('active');
    if (!isShop) {
      if (docked) {
        docked = false;
        slot.appendChild(chips);
        slot.style.minHeight = '';
        chips.style.marginTop = '';
      }
      return;
    }

    var sy = window.scrollY || document.documentElement.scrollTop || 0;
    if (!docked && sy >= 115) {
      docked = true;
      slot.style.minHeight = (chips.offsetHeight || 40) + 'px';
      chips.style.marginTop = '6px';
      chips.style.paddingTop = '4px';
      chips.style.borderTop = '1px solid rgba(28,25,23,0.06)';
      hdr.appendChild(chips);
    } else if (docked && sy <= 85) {
      docked = false;
      slot.appendChild(chips);
      slot.style.minHeight = '';
      chips.style.marginTop = '';
      chips.style.paddingTop = '';
      chips.style.borderTop = '';
    }
  }

  window.addEventListener('scroll', function() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(updateStickyCats);
  }, { passive: true });

  if (typeof window.switchTab === 'function' && !window.__tdV113TabHook) {
    window.__tdV113TabHook = true;
    var oST = window.switchTab;
    window.switchTab = function() {
      var r = oST.apply(this, arguments);
      setTimeout(updateStickyCats, 20);
      return r;
    };
  }
})();

;(function() {
  var esc = window.__esc || function(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); };
  var activeTabIdx = 0;
  var panesBuiltSig = '';
  var paneScrollMap = {};

  function getPagerTabs() {
    var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    var list = [
      { id: 'all', label: 'الكل', filter: function(){ return true; } },
      { id: 'newest', label: 'وصل حديثاً', filter: function(){ return true; } },
      { id: 'deals', label: 'التخفيضات', filter: function(p){ return Number(p.discount || 0) > 0 || p.isDeal; } },
      { id: 'local', label: 'محلي سريع', filter: function(p){ return !p.isGlobal && !p.imported; } }
    ];
    // Include ALL categories present in #quickFilterChips or products
    var seenCats = {};
    document.querySelectorAll('#quickFilterChips [data-shein-tab^="cat:"]').forEach(function(b) {
      var cid = b.getAttribute('data-shein-tab');
      var cn = cid.slice(4);
      if (cn && !seenCats[cn]) {
        seenCats[cn] = true;
        list.push({ id: cid, label: cn, cat: cn, filter: function(p){ return String(p.category || '').indexOf(cn) !== -1; } });
      }
    });
    ['نسائي', 'رجالي', 'أطفال', 'ساعات وإلكترونيات'].forEach(function(cn) {
      if (!seenCats[cn]) {
        seenCats[cn] = true;
        list.push({ id: 'cat:' + cn, label: cn, cat: cn, filter: function(p){ return String(p.category || '').indexOf(cn) !== -1 || (cn === 'ساعات وإلكترونيات' && /ساع|إلكترون|الكترون/.test(String(p.category || ''))); } });
      }
    });
    prods.forEach(function(p) {
      var cn = String(p.category || '').trim();
      if (cn && cn !== 'الكل' && !seenCats[cn]) {
        seenCats[cn] = true;
        list.push({ id: 'cat:' + cn, label: cn, cat: cn, filter: function(p){ return String(p.category || '').indexOf(cn) !== -1; } });
      }
    });
    list.push({ id: 'global', label: 'عالمي مستورد', filter: function(p){ return !!(p.isGlobal || p.imported); } });
    return list;
  }

  function renderPaneCards(prods) {
    if (!prods.length) {
      return '<div style="padding:36px 16px;text-align:center;font-size:12.5px;font-weight:800;color:#94a3b8;">لا توجد منتجات في هذا القسم حالياً</div>';
    }
    var wishSet = new Set((window.state && Array.isArray(window.state.wishlist)) ? window.state.wishlist.map(String) : []);
    return '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:4px 0 18px;">' +
      prods.slice(0, 24).map(function(p) {
        var img = p.image || (Array.isArray(p.images) && p.images[0]) || '';
        var disc = Number(p.discount || 0);
        var rawUsd = Number(p.priceUsd || 0);
        var usd = rawUsd * (1 - disc / 100);
        var priceTxt = (typeof window.formatPrice === 'function') ? window.formatPrice(usd) : ('$' + usd.toFixed(0));
        var oldTxt = disc > 0 ? ((typeof window.formatPrice === 'function') ? window.formatPrice(rawUsd) : ('$' + rawUsd.toFixed(0))) : '';
        var liked = wishSet.has(String(p.id));
        var discBadge = disc > 0 ? '<span class="td-lux-badge-disc">-' + Math.round(disc) + '%</span>' : '';
        var heartBtn = '<button type="button" data-vp-wish="' + esc(p.id) + '" class="td-lux-wish-btn' + (liked ? ' liked' : '') + '" aria-label="المفضلة">' + (liked ? '♥' : '♡') + '</button>';
        var originTag = (!p.isGlobal && !p.imported) ? '<span class="td-lux-origin">توصيل محلي سريع</span>' : '<span class="td-lux-origin">مستورد</span>';
        return '<div class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right relative" style="width:100%;box-shadow:0 2px 8px rgba(0,0,0,0.04);">' +
          '<div data-vp-pid="' + esc(p.id) + '" class="pc-img-wrap" style="height:176px;position:relative;cursor:pointer;">' + discBadge + heartBtn + '<img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" /></div>' +
          '<div data-vp-pid="' + esc(p.id) + '" style="padding:8px 9px;cursor:pointer;">' +
            '<div class="text-xs font-extrabold truncate">' + esc(p.name) + '</div>' +
            '<div style="display:flex;align-items:baseline;gap:6px;margin-top:3px;flex-wrap:wrap;">' +
              '<span class="text-xs font-black text-emerald-700">' + esc(priceTxt) + '</span>' +
              (oldTxt ? '<span style="font-size:10px;color:#9ca3af;text-decoration:line-through;">' + esc(oldTxt) + '</span>' : '') +
            '</div>' +
            originTag +
          '</div>' +
        '</div>';
      }).join('') +
    '</div>';
  }

  function applyTrackX(px, smooth) {
    var trk = document.getElementById('tdFeedTrack');
    if (!trk) return;
    trk.style.willChange = 'transform';
    trk.style.transition = smooth ? 'transform 0.19s cubic-bezier(0.2, 0.9, 0.3, 1)' : 'none';
    trk.style.transform = 'translate3d(' + px + 'px,0,0)';
    if (smooth) {
      clearTimeout(trk.__wcTimer);
      trk.__wcTimer = setTimeout(function() { trk.style.willChange = 'auto'; }, 220);
    }
  }

  function snapToIndex(idx, smooth, restoreScroll) {
    var vp = document.getElementById('tdFeedViewport');
    var trk = document.getElementById('tdFeedTrack');
    if (!vp || !trk) return;
    var tabs = getPagerTabs();
    var prevIdx = activeTabIdx;
    var nextIdx = Math.max(0, Math.min(idx, tabs.length - 1));
    if (nextIdx !== prevIdx) {
      paneScrollMap[prevIdx] = window.scrollY || 0;
    }
    activeTabIdx = nextIdx;
    var w = vp.clientWidth || window.innerWidth || 360;
    applyTrackX(activeTabIdx * w, smooth !== false);
    vp.style.height = 'auto';
    Array.from(trk.children).forEach(function(pane, pIdx) {
      if (pIdx === activeTabIdx) {
        pane.style.height = 'auto';
        pane.style.overflow = 'visible';
      } else {
        setTimeout(function() {
          if (pIdx !== activeTabIdx) {
            pane.style.height = '0px';
            pane.style.overflow = 'hidden';
          }
        }, smooth ? 280 : 0);
      }
    });

    // Highlight active tab in #quickFilterChips
    var target = tabs[activeTabIdx];
    var chips = document.getElementById('quickFilterChips');
    if (chips && target) {
      chips.querySelectorAll('.td-shein-tab').forEach(function(b) {
        var on = b.getAttribute('data-shein-tab') === target.id;
        b.classList.toggle('active', on);
        if (on && chips.scrollTo) {
          try { chips.scrollTo({ left: b.offsetLeft - chips.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' }); } catch(_) {}
        }
      });
    }

    // Sync dedicated category page state on swipe so swiping opens the full category page cleanly!
    if (restoreScroll && nextIdx !== prevIdx && target) {
      if (target.cat) {
        if (typeof activeCategory !== 'undefined') activeCategory = target.cat;
        if (typeof activeSubCategory !== 'undefined') activeSubCategory = 'الكل';
        window._quickFilter = 'all';
      } else {
        if (typeof activeCategory !== 'undefined') activeCategory = 'الكل';
        if (typeof activeSubCategory !== 'undefined') activeSubCategory = 'الكل';
        window._quickFilter = target.id || 'all';
      }
      try {
        var prodsAll = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
        var cnt = prodsAll.filter(target.filter).length;
        var cntEl = document.getElementById('productCount');
        if (cntEl) cntEl.textContent = cnt + ' منتج';
      } catch(_) {}
      if (typeof window.__syncCategoryPageView === 'function') {
        try { window.__syncCategoryPageView(); } catch(_) {}
      }
      if (typeof window.__tdMarkRailActive === 'function') {
        try { window.__tdMarkRailActive(); } catch(_) {}
      }
      if (window.TrendABAndroid && typeof window.TrendABAndroid.hapticTap === 'function') {
        try { window.TrendABAndroid.hapticTap(); } catch(_) {}
      }
      var savedPos = paneScrollMap[nextIdx];
      requestAnimationFrame(function() {
        window.scrollTo(0, typeof savedPos === 'number' ? savedPos : 0);
      });
    }
  }

  function buildFeedPager() {
    var grid = document.getElementById('productGrid');
    if (!grid || !grid.parentNode) return;
    var vp = document.getElementById('tdFeedViewport');
    var tabs = getPagerTabs();
    var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];

    if (!vp) {
      vp = document.createElement('div');
      vp.id = 'tdFeedViewport';
      var trk = document.createElement('div');
      trk.id = 'tdFeedTrack';
      grid.parentNode.insertBefore(vp, grid);
      vp.appendChild(trk);

      var pane0 = document.createElement('div');
      pane0.className = 'td-pager-pane';
      pane0.appendChild(grid);
      trk.appendChild(pane0);

      vp.addEventListener('click', function(e) {
        var w = e.target && e.target.closest ? e.target.closest('[data-vp-wish]') : null;
        if (w) {
          e.stopPropagation();
          var pid = w.getAttribute('data-vp-wish');
          if (window.state && Array.isArray(window.state.wishlist)) {
            var idx = window.state.wishlist.indexOf(pid);
            if (idx === -1) window.state.wishlist.push(pid);
            else window.state.wishlist.splice(idx, 1);
            var isNowLiked = idx === -1;
            w.classList.toggle('liked', isNowLiked);
            w.textContent = isNowLiked ? '♥' : '♡';
            if (window.TrendABAndroid && typeof window.TrendABAndroid.hapticTap === 'function') { try { window.TrendABAndroid.hapticTap(); } catch(_) {} }
            if (typeof saveState === 'function') saveState();
            if (typeof updateBadges === 'function') updateBadges();
          }
          return;
        }
        var c = e.target && e.target.closest ? e.target.closest('[data-vp-pid]') : null;
        if (c && typeof window.openProductModal === 'function') window.openProductModal(c.getAttribute('data-vp-pid'));
      });

      // Attach swipe listener to #tab-shop so swiping works ANYWHERE on the store page (above, below, over buttons/cards!)
      var swipeHost = document.getElementById('tab-shop') || vp;
      var sx = 0, sy = 0, st = 0, mode = '', startX = 0, vpW = 360, adjShown = false;

      swipeHost.addEventListener('touchstart', function(e) {
        if (!e.touches || e.touches.length !== 1) return;
        var t = e.target;
        if (t && t.closest && t.closest('.h-scroll, .overflow-x-auto, #circularStoryRow, #quickFilterChips, #heroSlidesBar, #heroSliderTrack, #noonDealsSection, input, select')) {
          mode = 'skip'; return;
        }
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
        st = Date.now();
        mode = '';
        adjShown = false;
        vpW = vp.clientWidth || window.innerWidth || 360;
        startX = activeTabIdx * vpW;
      }, { passive: true });

      swipeHost.addEventListener('touchmove', function(e) {
        if (mode === 'skip' || !e.touches || e.touches.length !== 1) return;
        var dx = e.touches[0].clientX - sx;
        var dy = e.touches[0].clientY - sy;
        if (!mode) {
          if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 0.9) mode = 'x';
          else if (Math.abs(dy) > 10) mode = 'y';
        }
        if (mode === 'x') {
          if (!adjShown) {
            adjShown = true;
            var trkD = document.getElementById('tdFeedTrack');
            if (trkD) {
              var ch = trkD.children;
              [activeTabIdx - 1, activeTabIdx, activeTabIdx + 1].forEach(function(pi) {
                if (ch[pi]) { ch[pi].style.height = 'auto'; ch[pi].style.overflow = 'visible'; }
              });
            }
          }
          if (e.cancelable) e.preventDefault();
          var curTabs = getPagerTabs();
          var maxX = (curTabs.length - 1) * vpW;
          var nextX = startX + dx;
          if (nextX < 0) nextX = nextX * 0.25;
          else if (nextX > maxX) nextX = maxX + (nextX - maxX) * 0.25;
          applyTrackX(nextX, false);
        }
      }, { passive: false });

      swipeHost.addEventListener('touchend', function(e) {
        if (mode !== 'x' || !e.changedTouches || !e.changedTouches[0]) return;
        var dx = e.changedTouches[0].clientX - sx;
        var dt = Date.now() - st;
        var fast = Math.abs(dx) > 22 && dt < 260;
        var nextIdx = activeTabIdx;
        if (dx > 50 || (fast && dx > 0)) nextIdx = activeTabIdx + 1;
        else if (dx < -50 || (fast && dx < 0)) nextIdx = activeTabIdx - 1;
        snapToIndex(nextIdx, true, nextIdx !== activeTabIdx);
      }, { passive: true });

      window.addEventListener('resize', function() { snapToIndex(activeTabIdx, false, false); }, { passive: true });
    }

    var trkEl = document.getElementById('tdFeedTrack');
    var sig = prods.length + ':' + tabs.map(function(t){ return t.id; }).join(',');
    if (trkEl && panesBuiltSig !== sig) {
      panesBuiltSig = sig;
      while (trkEl.children.length > 1) trkEl.removeChild(trkEl.lastChild);
      for (var i = 1; i < tabs.length; i++) {
        var pDiv = document.createElement('div');
        pDiv.className = 'td-pager-pane';
        pDiv.innerHTML = renderPaneCards(prods.filter(tabs[i].filter));
        trkEl.appendChild(pDiv);
      }
      if (vp) vp.style.height = 'auto';
      Array.from(trkEl.children).forEach(function(pane, pIdx) {
        pane.style.height = pIdx === activeTabIdx ? 'auto' : '0px';
        pane.style.overflow = pIdx === activeTabIdx ? 'visible' : 'hidden';
      });
    }
  }

  window.__tdJumpHomePane = function() { jumpPagerToTabId('all'); };
  function jumpPagerToTabId(tabId) {
    buildFeedPager();
    var tabs = getPagerTabs();
    var idx = tabs.findIndex(function(t) { return t.id === tabId; });
    if (idx !== -1) snapToIndex(idx, true, true);
  }

  if (typeof window.renderShop === 'function' && !window.__tdV121PagerHook) {
    window.__tdV121PagerHook = true;
    var oRS = window.renderShop;
    window.renderShop = function() {
      var r = oRS.apply(this, arguments);
      try { buildFeedPager(); } catch(_) {}
      return r;
    };
  }
  if (typeof window._applyQuickChip === 'function' && !window.__tdV121ChipHook) {
    window.__tdV121ChipHook = true;
    var oQC = window._applyQuickChip;
    window._applyQuickChip = function(id) {
      var r = oQC.apply(this, arguments);
      try { jumpPagerToTabId(id); } catch(_) {}
      return r;
    };
  }
  if (typeof window._applySheinCatTab === 'function' && !window.__tdV121CatHook) {
    window.__tdV121CatHook = true;
    var oSC = window._applySheinCatTab;
    window._applySheinCatTab = function(catName) {
      var r = oSC.apply(this, arguments);
      try { jumpPagerToTabId('cat:' + catName); } catch(_) {}
      return r;
    };
  }
  document.addEventListener('DOMContentLoaded', function() {
    setTimeout(buildFeedPager, 250);
  });
})();
;(function() {
  // Tap active Shop bottom nav button to smoothly scroll back to top (AliExpress / SHEIN / Trendyol standard)
  document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('nav.souq-nav .nav-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var tabShop = document.getElementById('tab-shop');
        if (btn.getAttribute('data-tab') === 'shop' && tabShop && tabShop.classList.contains('active') && (window.scrollY || 0) > 120) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });
  });

  // Unified popstate priority for Visual Search & Lightbox overlays
  window.addEventListener('popstate', function() {
    var lb = document.getElementById('tdLightboxModal');
    if (lb && !lb.classList.contains('hidden') && typeof window.tdCloseLightbox === 'function') { window.tdCloseLightbox(); return; }
    var vsp = document.getElementById('tdVisualSearchPage');
    if (vsp && vsp.classList.contains('open') && typeof window.tdCloseVsPage === 'function') { window.tdCloseVsPage(); return; }
    var vsm = document.getElementById('tdVisualSearchModal');
    if (vsm && vsm.style.display === 'flex' && typeof window.tdCloseVisualSearch === 'function') { window.tdCloseVisualSearch(); return; }
  });
})();

;
/* === v149 Real Cart Coupon Support (reads Admin promoCouponCode & promoCouponPercent) === */
(function(){
  window._tdAppliedCoupon = null;
  window.tdApplyCartCoupon = function() {
    var inp = document.getElementById('tdCartCouponInput');
    var st = document.getElementById('tdCartCouponStatus');
    var code = (inp ? inp.value : '').trim().toUpperCase();
    var cfg = (window.state && window.state.storeConfig) || {};
    var validCode = String(cfg.promoCouponCode || '').trim().toUpperCase();
    var pct = Number(cfg.promoCouponPercent || 0);
    if (!code) {
      window._tdAppliedCoupon = null;
      if (st) { st.className = 'hidden text-[11px] font-bold'; st.textContent = ''; }
      if (typeof renderCart === 'function') renderCart();
      return;
    }
    if (validCode && pct > 0 && code === validCode) {
      window._tdAppliedCoupon = { code: validCode, pct: Math.min(90, pct) };
      if (st) {
        st.className = 'text-[11px] font-extrabold text-emerald-700';
        st.textContent = '✅ تم تطبيق كود الخصم ' + validCode + ' (خصم ' + window._tdAppliedCoupon.pct + '%)';
      }
      if (typeof showToast === 'function') showToast('🎟️ تم تطبيق خصم ' + window._tdAppliedCoupon.pct + '%');
    } else {
      window._tdAppliedCoupon = null;
      if (st) {
        st.className = 'text-[11px] font-bold text-rose-600';
        st.textContent = '⚠️ كود الخصم غير صحيح أو غير مفعّل حالياً';
      }
    }
    if (typeof renderCart === 'function') renderCart();
  };
  var origRenderCart = window.renderCart;
  if (typeof origRenderCart === 'function') {
    window.renderCart = function() {
      origRenderCart.apply(this, arguments);
      try {
        var cp = window._tdAppliedCoupon;
        if (!cp || !cp.pct) return;
        var cart = (window.state && window.state.cart) || [];
        var sel = cart.filter(function(it){ return it && it.selected !== false; });
        var baseUsd = sel.reduce(function(s, it){ return s + Number(it.priceUsd || 0) * Number(it.qty || 1); }, 0);
        var finalUsd = Math.max(0, baseUsd * (1 - cp.pct / 100));
        if (typeof getDisplayPrice === 'function') {
          var d = getDisplayPrice(finalUsd);
          var pEl = document.getElementById('cartTotalPrimary');
          var sEl = document.getElementById('cartTotalSecondary');
          if (pEl) pEl.textContent = d.primary;
          if (sEl) sEl.textContent = d.secondary + ' (بعد خصم ' + cp.pct + '%)';
        }
      } catch(_) {}
    };
  }
})();

;(function(){
  var CAT_PHOTOS = [
    { id: 'cat:نسائي', cat: 'نسائي', label: 'نسائي', img: 'img/cat-women.webp' },
    { id: 'cat:رجالي', cat: 'رجالي', label: 'رجالي', img: 'img/cat-men.webp' },
    { id: 'cat:أطفال', cat: 'أطفال', label: 'أطفال', img: 'img/cat-kids.webp' },
    { id: 'cat:ساعات وإلكترونيات', cat: 'ساعات وإلكترونيات', label: 'ساعات وإلكترونيات', img: 'img/cat-watches.webp' },
    { id: 'cat:إكسسوارات', cat: 'إكسسوارات', label: 'إكسسوارات', img: 'img/cat-acc.webp' },
    { id: 'deals', label: 'التخفيضات', img: 'img/cat-deals.webp' },
    { id: 'newest', label: 'وصل حديثاً', img: 'img/cat-newest.webp' },
    { id: 'local', label: 'محلي سريع', img: 'img/cat-local.webp' }
  ];
  function renderAllCatsPage() {
    var shop = document.getElementById('tab-shop');
    if (!shop) return null;
    var pg = document.getElementById('tdAllCatsPage');
    if (!pg) {
      pg = document.createElement('div');
      pg.id = 'tdAllCatsPage';
      pg.className = 'hidden';
      var anchor = document.getElementById('tdCategoryHero') || shop.firstElementChild;
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(pg, anchor);
      else shop.appendChild(pg);
    }
    var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    var seen = {};
    var items = CAT_PHOTOS.slice();
    items.forEach(function(x){ seen[x.label] = true; });
    var cfg = (window.state && window.state.storeConfig && Array.isArray(window.state.storeConfig.categories)) ? window.state.storeConfig.categories : [];
    cfg.forEach(function(c){
      var nm = String(c && (c.name || c.label || c) || '').trim();
      if (nm && nm !== 'الكل' && !seen[nm]) { seen[nm] = true; items.push({ id: 'cat:' + nm, cat: nm, label: nm, img: 'img/cat-all.webp' }); }
    });
    prods.forEach(function(p){
      var nm = String(p && p.category || '').trim();
      if (nm && nm !== 'الكل' && !seen[nm]) { seen[nm] = true; items.push({ id: 'cat:' + nm, cat: nm, label: nm, img: 'img/cat-all.webp' }); }
    });
    function countFor(it) {
      if (it.id === 'deals') return prods.filter(function(p){ return Number(p.discount||0) > 0; }).length;
      if (it.id === 'newest') return prods.length;
      if (it.id === 'local') return prods.filter(function(p){ return !p.isGlobal && !p.imported; }).length;
      return prods.filter(function(p){
        var c = String(p.category||'');
        return c.indexOf(it.cat) !== -1 || (it.cat === 'ساعات وإلكترونيات' && /ساع|إلكترون|الكترون/.test(c));
      }).length;
    }
    pg.innerHTML =
      '<div style="background:linear-gradient(135deg,#064E3B 0%,#0F766E 65%,#115E59 100%);color:#fff;border-radius:18px;padding:14px 16px;margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:10px;">' +
        '<div><div style="font-size:17px;font-weight:900;">جميع الفئات والأقسام</div><div style="font-size:11.5px;opacity:0.86;margin-top:2px;">اختر القسم لتصفح منتجاته في صفحة مستقلة</div></div>' +
        '<button type="button" onclick="window.closeAllCatsPage()" style="background:rgba(255,255,255,0.18);color:#fff;border:1px solid rgba(255,255,255,0.3);border-radius:999px;padding:6px 13px;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;">← الرئيسية</button>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding-bottom:24px;">' +
        items.map(function(it) {
          var cnt = countFor(it);
          var fn = it.cat
            ? "window.closeAllCatsPage(true);window._applySheinCatTab('" + it.cat.replace(/'/g, "\\'") + "');"
            : "window.closeAllCatsPage(true);window._applyQuickChip('" + it.id + "');";
          return '<button type="button" onclick="' + fn + '" class="td-allcat-tile">' +
            '<div class="td-allcat-imgwrap"><img src="' + it.img + '" alt="' + it.label + '" /></div>' +
            '<div class="td-allcat-name">' + it.label + '</div>' +
            '<div class="td-allcat-cnt">' + (cnt > 0 ? (cnt + ' منتج') : 'تصفح القسم') + '</div>' +
          '</button>';
        }).join('') +
      '</div>';
    return pg;
  }
  window.openAllCatsPage = function() {
    var pg = renderAllCatsPage();
    if (!pg) return;
    document.body.classList.add('td-allcats-open');
    pg.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };
  window.closeAllCatsPage = function(keepScroll) {
    document.body.classList.remove('td-allcats-open');
    var pg = document.getElementById('tdAllCatsPage');
    if (pg) pg.classList.add('hidden');
    if (!keepScroll) window.scrollTo({ top: 0, behavior: 'auto' });
  };
  window.goHomeView = function() {
    window.closeAllCatsPage(true);
    window._quickFilter = 'all';
    window._dealsOnlyFilter = false;
    window._originQuickFilter = '';
    if (typeof wishlistFilterActive !== 'undefined') wishlistFilterActive = false;
    var sInp = document.getElementById('searchInput');
    if (sInp && sInp.value) { sInp.value = ''; if (typeof searchQuery !== 'undefined') searchQuery = ''; }
    if (window.__setStoreFilter) window.__setStoreFilter('الكل', 'الكل', { dealsOnly: false, sort: 'newest', wishlist: false });
    if (typeof renderQuickFilterChips === 'function') renderQuickFilterChips();
    if (typeof renderNoonDealsStrip === 'function') renderNoonDealsStrip();
    if (typeof window.__syncCategoryPageView === 'function') window.__syncCategoryPageView();
    if (typeof window.__tdMarkRailActive === 'function') window.__tdMarkRailActive();
    if (typeof window.__tdJumpHomePane === 'function') window.__tdJumpHomePane();
    window.scrollTo({ top: 0, behavior: 'auto' });
    requestAnimationFrame(function() { window.scrollTo(0, 0); });
    setTimeout(function() { window.scrollTo(0, 0); }, 80);
  };
  var origQuick = window._applyQuickChip;
  window._applyQuickChip = function(id) {
    if (id === 'allcats' && typeof window.openAllCatsPage === 'function') { window.openAllCatsPage(); return; }
    if (id === 'all') {
      window.goHomeView();
      return;
    }
    window.closeAllCatsPage(true);
    if (typeof origQuick === 'function') return origQuick.apply(this, arguments);
  };
  var origCat = window._applySheinCatTab;
  window._applySheinCatTab = function(catName) {
    if (catName === 'جميع الفئات' && typeof window.openAllCatsPage === 'function') { window.openAllCatsPage(); return; }
    window.closeAllCatsPage(true);
    if (typeof origCat === 'function') return origCat.apply(this, arguments);
  };
})();

;(function(){
  var catScrollMap = {};
  var currentCatSort = 'newest';

  function getActiveCatKey() {
    var cat = (typeof activeCategory !== 'undefined') ? activeCategory : 'الكل';
    var qf = window._quickFilter || 'all';
    var sq = (typeof searchQuery !== 'undefined' ? searchQuery : '').trim();
    if (sq) return 'search:' + sq;
    if (cat && cat !== 'الكل') return 'cat:' + cat;
    if (qf && qf !== 'all') return 'qf:' + qf;
    return 'all';
  }

  function filterProductsForCat(prods, cat, qf, sq) {
    return prods.filter(function(p) {
      if (!p) return false;
      if (sq) {
        var normFn = window.tdNormAr || function(x){ return String(x||'').toLowerCase(); };
        var hay = normFn(String(p.name||'') + ' ' + String(p.desc||'') + ' ' + String(p.category||''));
        var toks = normFn(sq).split(' ').filter(Boolean);
        for (var ti = 0; ti < toks.length; ti++) {
          if (hay.indexOf(toks[ti]) === -1) return false;
        }
      }
      if (cat && cat !== 'الكل') {
        var pc = String(p.category || '');
        if (cat === 'ساعات وإلكترونيات') {
          if (pc.indexOf(cat) === -1 && !/ساع|إلكترون|الكترون/.test(pc)) return false;
        } else if (pc.indexOf(cat) === -1) {
          return false;
        }
        var sub = (typeof activeSubCategory !== 'undefined') ? activeSubCategory : 'الكل';
        if (sub && sub !== 'الكل') {
          var subHay = (String(p.subCategory||'') + ' ' + String(p.name||'') + ' ' + String(p.desc||''));
          if (subHay.indexOf(sub) === -1) return false;
        }
      } else if (qf === 'deals') {
        if (!(Number(p.discount || 0) > 0 || p.isDeal)) return false;
      } else if (qf === 'local') {
        if (p.isGlobal || p.imported) return false;
      } else if (qf === 'global') {
        if (!(p.isGlobal || p.imported)) return false;
      }
      return true;
    });
  }

  function sortCatProducts(arr, mode) {
    var copy = arr.slice();
    if (mode === 'deals') copy.sort(function(a,b){ return Number(b.discount||0) - Number(a.discount||0); });
    else if (mode === 'price_asc') copy.sort(function(a,b){ return Number(a.priceUsd||0) - Number(b.priceUsd||0); });
    else if (mode === 'price_desc') copy.sort(function(a,b){ return Number(b.priceUsd||0) - Number(a.priceUsd||0); });
    return copy;
  }

  function renderIsolatedCategoryPage() {
    var shop = document.getElementById('tab-shop');
    if (!shop) return;
    var cat = (typeof activeCategory !== 'undefined') ? activeCategory : 'الكل';
    var qf = window._quickFilter || 'all';
    var sq = (document.getElementById('searchInput')?.value || '').trim();
    var isHome = (cat === 'الكل' && qf === 'all' && !sq);

    var pg = document.getElementById('tdCategoryPage');
    if (isHome) {
      if (pg) pg.classList.add('hidden');
      return;
    }

    if (!pg) {
      pg = document.createElement('div');
      pg.id = 'tdCategoryPage';
      var heroEl = document.getElementById('tdCategoryHero');
      if (heroEl && heroEl.parentNode) heroEl.parentNode.insertBefore(pg, heroEl.nextSibling);
      else shop.appendChild(pg);
    }
    pg.classList.remove('hidden');

    var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    var filtered = sortCatProducts(filterProductsForCat(prods, cat, qf, sq), currentCatSort);

    var cntEl = document.getElementById('productCount');
    if (cntEl) cntEl.textContent = filtered.length + ' منتج';
    var sEl = document.getElementById('tdCatHeroSub');
    if (sEl) sEl.textContent = 'متوفر الآن: ' + filtered.length + ' منتج';

    var sortBtns = [
      { id: 'newest', label: 'الأحدث' },
      { id: 'deals', label: 'الأعلى خصماً' },
      { id: 'price_asc', label: 'الأقل سعراً' },
      { id: 'price_desc', label: 'الأعلى سعراً' }
    ];
    var wishSet = new Set((window.state && Array.isArray(window.state.wishlist)) ? window.state.wishlist.map(String) : []);
    var esc = function(s){ return String(s==null?'':s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };

    var cardsHtml = filtered.length ? (
      '<div id="tdCatPageGrid" class="td-cat-resp-grid">' +
        filtered.map(function(p) {
          var img = p.image || (Array.isArray(p.images) && p.images[0]) || '';
          var disc = Number(p.discount || 0);
          var rawUsd = Number(p.priceUsd || 0);
          var fUsd = rawUsd * (1 - disc / 100);
          var dp = (typeof window.getDisplayPrice === 'function') ? window.getDisplayPrice(fUsd) : null;
          var priceTxt = dp ? dp.primary : ((typeof window.formatPrice === 'function') ? window.formatPrice(fUsd) : ('$' + fUsd.toFixed(0)));
          var secTxt = dp ? dp.secondary : '';
          var oldSypTxt = dp ? dp.oldSyp : '';
          var oldTxt = disc > 0 ? (typeof window.getDisplayPrice === 'function' ? window.getDisplayPrice(rawUsd).primary : ('$' + rawUsd.toFixed(0))) : '';
          var liked = wishSet.has(String(p.id));
          var originTxt = (!p.isGlobal && !p.imported) ? 'محلي' : 'مستورد';
          return '<article data-cat-pid="' + esc(p.id) + '" class="product-card bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm cursor-pointer flex flex-col" style="text-align:right;">' +
            '<div class="relative bg-stone-100" style="aspect-ratio:4/5;overflow:hidden;">' +
              '<img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="eager" decoding="async" style="width:100%;height:100%;object-fit:cover;display:block;" />' +
              (disc > 0 ? '<span class="absolute top-2 right-2 bg-rose-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full">-' + Math.round(disc) + '%</span>' : '') +
              '<button type="button" data-cat-wish="' + esc(p.id) + '" class="td-lux-wish-btn' + (liked ? ' liked' : '') + '" aria-label="المفضلة">' + (liked ? '♥' : '♡') + '</button>' +
            '</div>' +
            '<div class="p-2.5 flex-1 flex flex-col justify-between gap-1.5">' +
              '<div class="text-[10px] font-bold text-emerald-700">' + esc(p.category || 'TrendAB') + ' • ' + originTxt + '</div>' +
              '<h3 class="text-xs font-extrabold text-stone-900 line-clamp-2 leading-snug">' + esc(p.name) + '</h3>' +
              '<div class="pt-0.5">' +
                '<div class="text-sm font-black text-amber-700">' + esc(priceTxt) + '</div>' +
                (secTxt && secTxt !== oldSypTxt ? '<div class="text-[10px] text-stone-500">' + esc(secTxt) + '</div>' : '') +
                (oldSypTxt ? '<div class="text-[10px] font-bold text-stone-400">' + esc(oldSypTxt) + '</div>' : '') +
                (oldTxt ? '<div class="text-[10px] text-stone-400 line-through">' + esc(oldTxt) + '</div>' : '') +
              '</div>' +
            '</div>' +
          '</article>';
        }).join('') +
      '</div>'
    ) : (
      '<div style="padding:48px 18px;text-align:center;background:#fff;border-radius:18px;border:1px solid rgba(15,118,110,0.1);margin-top:8px;">' +
        '<div style="font-size:14px;font-weight:900;color:#0f172a;margin-bottom:6px;">لا توجد منتجات في هذا القسم حالياً</div>' +
        '<div style="font-size:12px;color:#64748b;margin-bottom:14px;">سيتم إضافة منتجات جديدة قريباً</div>' +
        '<button type="button" onclick="window.goHomeView()" style="background:#0f766e;color:#fff;border:none;border-radius:999px;padding:8px 18px;font-size:12px;font-weight:800;cursor:pointer;">← العودة للرئيسية</button>' +
      '</div>'
    );

    pg.innerHTML =
      '<div class="h-scroll" style="display:flex;align-items:center;gap:8px;padding:8px 0 10px;">' +
        '<button type="button" data-cat-filter="1" style="flex-shrink:0;padding:6px 12px;border-radius:999px;font-size:11.5px;font-weight:800;border:1px solid #0f766e;background:#ecfdf5;color:#0f766e;cursor:pointer;display:inline-flex;align-items:center;gap:4px;">🎛️ تصفية</button>' +
        sortBtns.map(function(b){
          var on = currentCatSort === b.id;
          return '<button type="button" data-catsort="' + b.id + '" style="flex-shrink:0;padding:6px 13px;border-radius:999px;font-size:11.5px;font-weight:800;border:1px solid ' + (on ? '#0f766e' : 'rgba(15,23,42,0.12)') + ';background:' + (on ? '#0f766e' : '#ffffff') + ';color:' + (on ? '#ffffff' : '#334155') + ';cursor:pointer;">' + b.label + '</button>';
        }).join('') +
      '</div>' +
      cardsHtml;

    pg.onclick = function(e) {
      var fb = e.target && e.target.closest ? e.target.closest('[data-cat-filter]') : null;
      if (fb) {
        e.stopPropagation();
        if (typeof window.openFilterDrawer === 'function') window.openFilterDrawer();
        else {
          var ob = document.querySelector('#tdOrigSortFilterBar button');
          if (ob) ob.click();
        }
        return;
      }
      var wb = e.target && e.target.closest ? e.target.closest('[data-cat-wish]') : null;
      if (wb) {
        e.stopPropagation();
        if (typeof window.toggleWishlist === 'function') window.toggleWishlist(wb.getAttribute('data-cat-wish'));
        renderIsolatedCategoryPage();
        return;
      }
      var card = e.target && e.target.closest ? e.target.closest('[data-cat-pid]') : null;
      if (card && typeof window.openProductModal === 'function') {
        window.openProductModal(card.getAttribute('data-cat-pid'));
      }
    };
    pg.querySelectorAll('[data-catsort]').forEach(function(btn) {
      btn.onclick = function() {
        currentCatSort = btn.getAttribute('data-catsort') || 'newest';
        renderIsolatedCategoryPage();
      };
    });
  }

  window.__renderIsolatedCategoryPage = renderIsolatedCategoryPage;
  var prevSync = window.__syncCategoryPageView;
  window.__syncCategoryPageView = function() {
    if (typeof prevSync === 'function') prevSync();
    renderIsolatedCategoryPage();
  };
  document.addEventListener('DOMContentLoaded', function() {
    setTimeout(function() {
      if (typeof window.renderShop === 'function' && !window.__tdV160IsoWrap) {
        window.__tdV160IsoWrap = true;
        var orig = window.renderShop;
        window.renderShop = function() {
          var r = orig.apply(this, arguments);
          renderIsolatedCategoryPage();
          return r;
        };
      }
      renderIsolatedCategoryPage();
    }, 300);
  });
})();

;(function(){
  var isDraft = false;
  try { isDraft = /[?&]preview=draft/.test(location.search); } catch(_) {}

  function applyFullThemeFromCfg(cfg) {
    if (!cfg || typeof cfg !== 'object') return;
    var root = document.documentElement;
    if (cfg.primaryColor) root.style.setProperty('--td-primary', cfg.primaryColor);
    if (cfg.accentColor) root.style.setProperty('--td-accent', cfg.accentColor);
    if (cfg.headerBg && cfg.headerBg.toLowerCase() !== '#ffffff') {
      var hdr = document.querySelector('header');
      if (hdr) hdr.style.setProperty('background', cfg.headerBg, 'important');
    }
    if (cfg.navBg && cfg.navBg.toLowerCase() !== '#ffffff') {
      var nav = document.querySelector('nav.souq-nav, nav.fixed.bottom-0, #bottomNavBar');
      if (nav) nav.style.setProperty('background', cfg.navBg, 'important');
    }
    var pri = cfg.primaryColor || '#0f766e';
    var acc = cfg.accentColor || '#d97706';
    var drw = cfg.drawerBg || pri;
    var hro = cfg.heroBg || pri;
    var stEl = document.getElementById('tdDynamicThemeStyle');
    if (!stEl) {
      stEl = document.createElement('style');
      stEl.id = 'tdDynamicThemeStyle';
      document.head.appendChild(stEl);
    }
    stEl.textContent =
      '#tdCategoryHero { background: linear-gradient(135deg, ' + hro + ' 0%, ' + hro + 'dd 100%) !important; }' +
      '.td-drawer-hero { background: linear-gradient(135deg, ' + drw + ' 0%, ' + drw + 'dd 100%) !important; }' +
      '.td-shein-tab.active { color: ' + pri + ' !important; border-bottom-color: ' + pri + ' !important; }' +
      '.text-emerald-700 { color: ' + pri + ' !important; }' +
      
      'nav.souq-nav .nav-btn.active { color: ' + pri + ' !important; }';
    if (cfg.brandColor) {
      document.querySelectorAll('.brand-title, .brand-sub, #footerBrandTitle').forEach(function(el) {
        el.style.setProperty('color', cfg.brandColor, 'important');
      });
    }
    if (cfg.brandName) {
      document.querySelectorAll('.brand-title, #footerBrandTitle').forEach(function(el) {
        el.textContent = cfg.brandName;
      });
    }
    if (cfg.brandSub) {
      document.querySelectorAll('.brand-sub, #footerBrandSub').forEach(function(el) {
        el.textContent = cfg.brandSub;
      });
    }
    if (cfg.footerTagline) {
      var ft = document.getElementById('footerTagline');
      if (ft) ft.textContent = cfg.footerTagline;
    }
  }

  function showDraftBanner() {
    if (document.getElementById('tdDraftPreviewBar')) return;
    var bar = document.createElement('div');
    bar.id = 'tdDraftPreviewBar';
    bar.style.cssText = 'position:sticky;top:0;z-index:9999;background:linear-gradient(90deg,#0f766e,#d97706);color:#fff;padding:7px 12px;font-size:11.5px;font-weight:900;display:flex;align-items:center;justify-content:space-between;gap:8px;box-shadow:0 4px 12px rgba(0,0,0,0.2);';
    bar.innerHTML = '<span>👁️ وضع المعاينة الخاصة — مسودة غير منشورة للزبائن</span><button type="button" onclick="location.href=location.pathname" style="background:rgba(255,255,255,0.22);color:#fff;border:1px solid rgba(255,255,255,0.35);border-radius:999px;padding:3px 10px;font-size:11px;font-weight:800;cursor:pointer;">خروج</button>';
    document.body.insertBefore(bar, document.body.firstChild);
  }

  async function loadDraftIfPreview() {
    if (!isDraft) return;
    showDraftBanner();
    try {
      var res = await fetch('https://bushra-online-4f2d7-default-rtdb.firebaseio.com/storeConfigDraft.json?t=' + Date.now(), { cache: 'no-store' });
      if (!res.ok) return;
      var draft = await res.json();
      if (draft && typeof draft === 'object') {
        if (window.state) window.state.storeConfig = Object.assign({}, window.state.storeConfig || {}, draft);
        if (typeof window.applyStoreConfigToDom === 'function') { try { window.applyStoreConfigToDom(); } catch(_) {} }
        applyFullThemeFromCfg(draft);
      }
    } catch(_) {}
  }

  document.addEventListener('DOMContentLoaded', function() {
    setTimeout(function() {
      if (window.state && window.state.storeConfig) applyFullThemeFromCfg(window.state.storeConfig);
      loadDraftIfPreview();
    }, 350);
  });
})();
