// 01: الأداء، الإعدادات، الحالة، العملات، وشبكة المنتجات
!function() {
  "use strict";
  function toThumbUrl(src) {
    if (!src || "string" != typeof src) return src;
    if (-1 === src.indexOf("res.cloudinary.com/") || -1 === src.indexOf("/image/upload/")) return src;
    var parts = src.split("/image/upload/");
    if (2 !== parts.length) return src;
    var rest = parts[1];
    return /^(?:[^/]*,)?(?:w_|c_|f_auto|q_auto)/.test(rest) ? src : parts[0] + "/image/upload/f_auto,q_auto:eco,w_320,c_limit/" + rest;
  }
  function tuneImage(img) {
    if (img instanceof HTMLImageElement && "1" !== img.dataset.tdPerfReady) {
      if (img.dataset.tdPerfReady = "1", img.decoding = "async", img.hasAttribute("data-eager") || img.closest("#heroSlidesBar, #singleHeroBannerBox, .brand-logo, .logo, #productModal, #modalThumbsRow, #aiAssistModal")) return img.loading = "eager", 
      void (img.decoding = "sync");
      var cur = img.getAttribute("src") || "", opt = toThumbUrl(cur);
      opt && opt !== cur && img.setAttribute("src", opt), img.loading = "lazy";
    }
  }
  function scan(root) {
    root && (1 === root.nodeType && "IMG" === root.tagName && tuneImage(root), root.querySelectorAll && root.querySelectorAll("img").forEach(tuneImage));
  }
  function start() {
    scan(document), "MutationObserver" in window && new MutationObserver((function(records) {
      records.forEach((function(record) {
        record.addedNodes.forEach((function(node) {
          1 === node.nodeType && scan(node);
        }));
      }));
    })).observe(document.documentElement, {
      childList: !0,
      subtree: !0
    });
  }
  window.tdThumbUrl = toThumbUrl, "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", start, {
    once: !0
  }) : start();
}(), window.tdFormatCatSub = function(p) {
  if (!p) return "";
  var c = String(p.category || "").trim(), s = String(p.subCategory || "").trim();
  return s && "منوعات" !== s ? s : c || "";
}, window.tdThumbUrl = function(u, w) {
  try {
    var s = String(u || "").trim();
    if (!s || /^data:/i.test(s)) return s;
    var W = Number(w) || 420;
    return -1 === s.indexOf("res.cloudinary.com/") || -1 === s.indexOf("/image/upload/") || /\/image\/upload\/[^/]*(?:w_|c_|q_auto|f_auto)/.test(s) ? s : s.replace("/image/upload/", "/image/upload/c_limit,w_" + W + ",q_auto:good,f_auto/");
  } catch (_) {
    return u;
  }
};

const STORAGE_KEY = "bushra_online_state_v3", DEFAULT_PRODUCTS = [ {
  id: "p1",
  name: "فستان سهرة حرير زمردي",
  category: "نسائي",
  subCategory: "فساتين",
  priceUsd: 48,
  sizes: [ "S", "M", "L", "XL" ],
  desc: "فستان طويل بقصة انسيابية وقماش حرير فاخر مناسب للمناسبات والسهرات.",
  image: "img/a-0a424fed33.webp"
}, {
  id: "p2",
  name: "بليزر كتان بيج مع قميص",
  category: "رجالي",
  subCategory: "بلوزات",
  priceUsd: 55,
  sizes: [ "M", "L", "XL", "XXL" ],
  desc: "طقم رسمي أنيق من الكتان الطبيعي مع قميص قطني أبيض عالي الجودة.",
  image: "img/a-a6d9dddeef.webp"
}, {
  id: "p3",
  name: "هودي قطن ثقيل + جاكيت جينز",
  category: "رجالي",
  subCategory: "بلوزات",
  priceUsd: 38,
  sizes: [ "S", "M", "L", "XL" ],
  desc: "طقم كاجوال شتوي دافئ بتفاصيل عصرية وخياطة متينة للاستخدام اليومي.",
  image: "img/a-e559794119.webp"
}, {
  id: "p4",
  name: "حقيبة جلدية مع سنيكرز أبيض",
  category: "منوعات وإلكترونيات",
  subCategory: "منوعات",
  priceUsd: 42,
  sizes: [ "38", "39", "40", "41", "42" ],
  desc: "حقيبة كتف من الجلد المحبب مع حذاء رياضي أبيض مريح بتصميم مينيمال.",
  image: "img/a-f71b4b00ee.webp"
} ], DEFAULT_STATE = {
  currency: "USD",
  exchangeRate: 14500,
  whatsappNumber: "963900000000",
  facebookUrl: "https://facebook.com",
  products: DEFAULT_PRODUCTS,
  cart: [],
  orders: [],
  messages: [ {
    id: "m_welcome",
    ts: 0,
    sender: "admin",
    text: "أهلاً بك في متجرنا! يمكنك تصفح التشكيلة أو إرسال استفسارك هنا.",
    time: "الآن"
  } ],
  storeConfig: {
    brandName: "TrendAB",
    brandSub: "عالم من الأناقة",
    promoEnabled: !1,
    promoText: "توصيل سريع لجميع المحافظات السورية",
    heroBadge: "اكتشف تشكيلة الموسم",
    heroTitle: "أناقتك تبدأ من تريند أَب",
    heroSub: "اطلب مباشرة داخل التطبيق أو عبر واتساب — الدفع بالدولار أو الليرة السورية",
    heroImage: "",
    footerTagline: "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.",
    trust1Title: "توصيل المحافظات",
    trust1Sub: "شحن سريع ومضمون",
    trust2Title: "خامات فاخرة وموثوقة",
    trust2Sub: "اختيارات عصرية وأنيقة",
    trust3Title: "خدمة مباشرة",
    trust3Sub: "نحن هنا لمساعدتك",
    primaryColor: "#0f766e",
    accentColor: "#0d9488",
    bgColor: "#faf8f5"
  }
};

let state = loadState(), activeCategory = "الكل", activeSubCategory = "الكل", searchQuery = "", shopVisibleCount = 24, shopFilterSignature = "", shopLoadObserver = null, activeTab = "shop", chatSenderMode = "customer", adminUnlocked = !1, selectedModalProduct = null, selectedModalSize = "", uploadedImageDataUrl = "";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_STATE,
        ...parsed,
        products: Array.isArray(parsed.products) && parsed.products.length ? parsed.products : [],
        cart: Array.isArray(parsed.cart) ? parsed.cart : [],
        orders: Array.isArray(parsed.orders) ? parsed.orders : [],
        messages: Array.isArray(parsed.messages) && parsed.messages.length ? parsed.messages : DEFAULT_STATE.messages
      };
    }
  } catch (e) {}
  const ssrCold = window.__TRENDAB_SSR_STORE__ && "object" == typeof window.__TRENDAB_SSR_STORE__ ? window.__TRENDAB_SSR_STORE__ : null;
  if (ssrCold) {
    const base = JSON.parse(JSON.stringify(DEFAULT_STATE));
    return Array.isArray(ssrCold.products) && ssrCold.products.length && (base.products = ssrCold.products), 
    ssrCold.storeConfig && (base.storeConfig = ssrCold.storeConfig), ssrCold.exchangeRate && (base.exchangeRate = ssrCold.exchangeRate), 
    ssrCold.whatsappNumber && (base.whatsappNumber = ssrCold.whatsappNumber), ssrCold.facebookUrl && (base.facebookUrl = ssrCold.facebookUrl), 
    ssrCold.deliveryNote && (base.deliveryNote = ssrCold.deliveryNote), base;
  }
  window.__trendabWaitingCloud = !0;
  const emptyBase = JSON.parse(JSON.stringify(DEFAULT_STATE));
  return emptyBase.products = [], emptyBase;
}

const IDB_NAME = "bushra_online_db_v3", IDB_STORE = "store_state";

function idbSaveState(data) {
  try {
    if (!("indexedDB" in window)) return;
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      req.result.objectStoreNames.contains(IDB_STORE) || req.result.createObjectStore(IDB_STORE);
    }, req.onsuccess = () => {
      req.result.transaction(IDB_STORE, "readwrite").objectStore(IDB_STORE).put(data, STORAGE_KEY);
    };
  } catch (e) {}
}

function idbHydrateState() {
  try {
    if (!("indexedDB" in window)) return;
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      req.result.objectStoreNames.contains(IDB_STORE) || req.result.createObjectStore(IDB_STORE);
    }, req.onsuccess = () => {
      const getReq = req.result.transaction(IDB_STORE, "readonly").objectStore(IDB_STORE).get(STORAGE_KEY);
      getReq.onsuccess = () => {
        const parsed = getReq.result;
        parsed && Array.isArray(parsed.products) && parsed.products.length && (state = {
          ...DEFAULT_STATE,
          ...parsed
        }, "function" == typeof applyStoreConfig && applyStoreConfig(), syncHeaderLinks(), 
        window.__tdSafeRenderShop ? window.__tdSafeRenderShop(renderShop) : renderShop(), 
        renderCart(), renderMessages(), adminUnlocked && renderAdmin());
      };
    };
  } catch (e) {}
}

function normalizeWhatsapp(num) {
  let d = (num || "963900000000").replace(/\D/g, "");
  return d.startsWith("09") && 10 === d.length ? d = "963" + d.slice(1) : d.startsWith("00") && (d = d.slice(2)), 
  d || "963900000000";
}

function normalizeFacebookUrl(url) {
  let u = (url || "https://facebook.com").trim();
  return u ? (/^https?:\/\//i.test(u) || (u = "https://" + u), u) : "https://facebook.com";
}

function syncHeaderLinks() {
  const fbEl = document.getElementById("fbHeaderLink"), waEl = document.getElementById("waHeaderLink");
  fbEl && (fbEl.href = normalizeFacebookUrl(state.facebookUrl)), waEl && (waEl.href = `https://wa.me/${normalizeWhatsapp(state.whatsappNumber)}`);
}

function saveCfgCache(cfg) {
  if (cfg) try {
    const lite = {
      brandName: cfg.brandName,
      brandSub: cfg.brandSub,
      promoEnabled: cfg.promoEnabled,
      promoText: cfg.promoText,
      heroBadge: cfg.heroBadge,
      heroTitle: cfg.heroTitle,
      heroSub: cfg.heroSub,
      primaryColor: cfg.primaryColor,
      accentColor: cfg.accentColor,
      bgColor: cfg.bgColor,
      cardRadius: cfg.cardRadius,
      fontFamily: cfg.fontFamily,
      story1Label: cfg.story1Label,
      story2Label: cfg.story2Label,
      story3Label: cfg.story3Label,
      story4Label: cfg.story4Label,
      updatedAt: cfg.updatedAt
    };
    localStorage.setItem("bushra_cfg_cache_v1", JSON.stringify(lite));
  } catch (e) {}
}

function saveState() {
  idbSaveState(state), saveCfgCache(state.storeConfig);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

function showToast(msg) {
  const el = document.getElementById("toastBanner");
  el.textContent = msg, el.classList.remove("hidden"), clearTimeout(window._toastTimer), 
  window._toastTimer = setTimeout((() => el.classList.add("hidden")), 2600);
}

function formatUsd(val) {
  var n = Number(val);
  return isFinite(n) || (n = 0), "$" + n.toFixed(2).replace(/\.00$/, "");
}

function formatSyp(usdVal) {
  var n = Number(usdVal);
  isFinite(n) || (n = 0);
  var r = Number(state.exchangeRate || 150);
  return (!isFinite(r) || r <= 0) && (r = 150), Math.round(n * r).toLocaleString("en-US") + " ل.س";
}

function formatSypOld(usdVal) {
  var n = Number(usdVal);
  isFinite(n) || (n = 0);
  var r = Number(state.exchangeRate || 150);
  return (!isFinite(r) || r <= 0) && (r = 150), "(" + (100 * Math.round(n * r)).toLocaleString("en-US") + " ل.س قديمة)";
}

function tdIsGlobalProd(p) {
  return !(!p || "global" !== p.origin && !p.isGlobal && !p.imported);
}

function tdIsGlobalCartItem(it) {
  if (!it) return !1;
  if ("global" === it.origin || it.isGlobal || it.imported) return !0;
  try {
    return tdIsGlobalProd((state.products || []).find((function(x) {
      return String(x.id) === String(it.productId || it.id);
    })));
  } catch (_) {
    return !1;
  }
}

function tdFormatCartTotals(items, pct) {
  var loc = 0, glb = 0, mult = pct > 0 ? Math.max(0, 1 - Number(pct) / 100) : 1;
  if ((items || []).forEach((function(it) {
    var v = Number(it.priceUsd || 0) * Number(it.qty || 1) * mult;
    tdIsGlobalCartItem(it) ? glb += v : loc += v;
  })), glb > 0 && 0 === loc) return {
    primary: formatUsd(glb),
    secondary: ""
  };
  if (glb > 0 && loc > 0) {
    if ("USD" === state.currency) return {
      primary: formatUsd(loc + glb),
      secondary: "المحلي " + formatUsd(loc) + " • العالمي " + formatUsd(glb)
    };
    var ld = getDisplayPrice(loc);
    return {
      primary: ld.primary + " + " + formatUsd(glb),
      secondary: "المحلي " + ld.primary + " • العالمي " + formatUsd(glb)
    };
  }
  return getDisplayPrice(loc);
}

function getDisplayPrice(usdVal, prodOrForceUsd) {
  return !0 === prodOrForceUsd || tdIsGlobalProd(prodOrForceUsd) || "USD" === state.currency ? {
    primary: formatUsd(usdVal),
    secondary: "",
    oldSyp: ""
  } : {
    primary: formatSyp(usdVal),
    secondary: formatSypOld(usdVal),
    oldSyp: formatSypOld(usdVal)
  };
}

function goToStoreHome() {
  activeCategory = "الكل", activeSubCategory = "الكل", searchQuery = "";
  const searchInput = document.getElementById("searchInput");
  searchInput && (searchInput.value = ""), switchTab("shop"), renderShop();
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({
    top: 0,
    behavior: reducedMotion ? "auto" : "smooth"
  });
}

function goToSearchResults() {
  const input = document.getElementById("searchInput");
  if (input && (searchQuery = input.value || ""), !String(searchQuery || "").trim()) return void goToStoreHome();
  activeCategory = "الكل", activeSubCategory = "الكل", void 0 !== wishlistFilterActive && (wishlistFilterActive = !1), 
  switchTab("shop"), renderShop();
  const grid = document.getElementById("productGrid");
  if (grid && "function" == typeof grid.scrollIntoView) {
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    grid.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start"
    });
  }
}

function switchTab(tabName) {
  activeTab = tabName;
  try {
    window.scrollTo({
      top: 0,
      behavior: "auto"
    });
  } catch (_) {}
  document.querySelectorAll(".tab-panel").forEach((p => p.classList.remove("active")));
  const target = document.getElementById("tab-" + tabName);
  target && target.classList.add("active"), document.querySelectorAll(".nav-btn").forEach((btn => {
    const isCurrent = btn.dataset.tab === tabName;
    btn.classList.toggle("text-stone-900", isCurrent), btn.classList.toggle("font-bold", isCurrent), 
    btn.classList.toggle("text-stone-400", !isCurrent);
  })), "cart" === tabName && renderCart();
  const _showFloats = "shop" === tabName;
  try {
    document.body.classList.toggle("td-tab-shop", "shop" === tabName), document.body.classList.toggle("td-tab-cart", "cart" === tabName), 
    document.body.classList.toggle("td-tab-messages", "messages" === tabName), document.body.classList.toggle("td-tab-orders", "orders" === tabName);
  } catch (_) {}
  const _aiW = document.getElementById("floatingAiWrap");
  _aiW && (_aiW.style.display = _showFloats ? "flex" : "none");
  const _waB = document.getElementById("floatingWaBtn");
  _waB && (_waB.style.display = _showFloats ? "inline-flex" : "none");
  const _stB = document.getElementById("scrollTopBtn");
  !_showFloats && _stB && (_stB.style.display = "none"), "messages" === tabName && (renderMessages(), 
  "function" == typeof syncMessagesFromCloud && syncMessagesFromCloud()), lucide.createIcons();
}

function renderShop() {
  try {
    "function" == typeof renderQuickFilterChips && renderQuickFilterChips();
  } catch (_) {}
  if (setTimeout((function() {
    window.tdCheckProductDeepLink && window.tdCheckProductDeepLink();
  }), 30), window.__trendabWaitingCloud && (!state.products || !state.products.length)) {
    const g = document.getElementById("productGrid"), em = document.getElementById("emptyProducts"), ct = document.getElementById("productCountText");
    return em && em.classList.add("hidden"), ct && (ct.textContent = "جاري تحميل التشكيلة..."), 
    void (g && (g.innerHTML = [ 1, 2, 3, 4, 5, 6 ].map((() => '<div class="trendab-skel-card"><div class="trendab-skel-img"></div><div class="trendab-skel-line" style="width:72%"></div><div class="trendab-skel-line" style="width:45%"></div></div>')).join("")));
  }
  try {
    "function" == typeof renderNoonDealsStrip && renderNoonDealsStrip();
  } catch (_) {}
  const chipsEl = document.getElementById("categoryChips");
  chipsEl.innerHTML = [ "الكل", "نسائي", "رجالي", "أطفال", "ساعات وإلكترونيات" ].map((c => `<button type="button" data-cat="${c}" class="cat-chip shrink-0 px-4 py-1.5 rounded-full text-xs font-bold transition ${c === activeCategory ? "bg-stone-900 text-white" : "bg-white border border-stone-200 text-stone-600 hover:bg-stone-100"}">${c}</button>`)).join(""), 
  chipsEl.querySelectorAll(".cat-chip").forEach((btn => {
    btn.addEventListener("click", (() => {
      activeCategory = btn.dataset.cat, renderShop();
    }));
  }));
  const subChipsEl = document.getElementById("subCategoryChips");
  subChipsEl.innerHTML = [ "الكل", "بلوزات", "بناطيل", "بيجاما", "فساتين", "منوعات", "إلكترونيات" ].map((sc => `<button type="button" data-subcat="${sc}" class="subcat-chip shrink-0 px-3 py-1 rounded-lg text-[11px] font-bold transition ${sc === activeSubCategory ? "bg-amber-600 text-white" : "bg-stone-100 text-stone-600 hover:bg-stone-200"}">${"الكل" === sc ? "كل الأنواع" : sc}</button>`)).join(""), 
  subChipsEl.querySelectorAll(".subcat-chip").forEach((btn => {
    btn.addEventListener("click", (() => {
      activeSubCategory = btn.dataset.subcat, renderShop();
    }));
  }));
  const filtered = state.products.filter((p => {
    const matchCat = "الكل" === activeCategory || p.category === activeCategory || "إلكترونيات" === activeCategory && (p.category || "").includes("إلكترونيات"), pSub = p.subCategory || "منوعات", matchSub = "الكل" === activeSubCategory || pSub === activeSubCategory, q = searchQuery.trim().toLowerCase(), matchQ = !q || (window.__bilingualMatchesText ? window.__bilingualMatchesText([ p.name, p.desc, p.brand, p.category, pSub, p.specs ].join(" "), q) : p.name.toLowerCase().includes(q));
    return matchCat && matchSub && matchQ;
  })), filterSignature = [ activeCategory, activeSubCategory, searchQuery.trim().toLowerCase() ].join("|");
  filterSignature !== shopFilterSignature && (shopFilterSignature = filterSignature, 
  shopVisibleCount = 24), shopLoadObserver && (shopLoadObserver.disconnect(), shopLoadObserver = null);
  const grid = document.getElementById("productGrid");
  if (!filtered.length) return void (grid.innerHTML = '<div class="col-span-full text-center py-12 text-stone-400 text-sm">لا توجد منتجات مطابقة لبحثك حالياً.</div>');
  grid.innerHTML = filtered.slice(0, shopVisibleCount).map((p => {
    const price = getDisplayPrice(p.priceUsd, p);
    return `\n          <article class="bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">\n            <div class="relative cursor-pointer product-open" data-id="${p.id}">\n              <img loading="lazy" decoding="async" src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.src=DEFAULT_PRODUCTS[0].image;" class="w-full aspect-square object-cover bg-stone-100 ${!1 === p.inStock ? "opacity-50" : ""}" />\n              <span class="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-white/90 text-[10px] font-bold text-stone-800 shadow-sm">${p.category}</span>\n              ${!1 === p.inStock ? '<span class="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[10px] font-extrabold shadow-sm">نفذت الكمية</span>' : ""}\n            </div>\n            <div class="p-3 flex-1 flex flex-col justify-between gap-2">\n              <div>\n                <h3 class="text-xs sm:text-sm font-extrabold text-stone-900 line-clamp-1 cursor-pointer product-open" data-id="${p.id}">${p.name}</h3>\n                <div class="mt-1 flex items-end justify-between gap-2">\n                  <div class="leading-tight">\n                    <span class="td-price-main text-sm font-extrabold text-stone-900">${price.primary}</span>\n                    ${price.secondary && price.secondary !== price.oldSyp ? `<span class="block text-[10px] text-stone-500">${price.secondary}</span>` : ""}\n                    ${price.oldSyp ? `<span class="block text-[10px] text-stone-400">${price.oldSyp}</span>` : ""}\n                  </div>\n                </div>\n              </div>\n            </div>\n          </article>\n        `;
  })).join(""), filtered.length > shopVisibleCount && grid.insertAdjacentHTML("beforeend", '<div id="shopLoadMoreSentinel" class="col-span-full flex justify-center py-4"><button type="button" id="shopLoadMoreBtn" class="px-6 py-3 rounded-full border border-stone-300 bg-white text-stone-700 text-xs font-extrabold shadow-sm">تحميل المزيد</button></div>'), 
  grid.querySelectorAll(".product-open").forEach((el => {
    el.addEventListener("click", (() => openProductModal(el.dataset.id)));
  })), grid.querySelectorAll(".quick-add-btn").forEach((btn => {
    btn.addEventListener("click", (() => {
      const prod = state.products.find((x => x.id === btn.dataset.add));
      prod && addToCart(prod, prod.sizes[0] || "M");
    }));
  }));
  const loadMore = function() {
    shopVisibleCount >= filtered.length || (shopVisibleCount = Math.min(shopVisibleCount + 24, filtered.length), 
    renderShop());
  }, loadMoreBtn = document.getElementById("shopLoadMoreBtn");
  loadMoreBtn && loadMoreBtn.addEventListener("click", loadMore);
  const sentinel = document.getElementById("shopLoadMoreSentinel");
  sentinel && "IntersectionObserver" in window && (shopLoadObserver = new IntersectionObserver((function(entries) {
    entries.some((entry => entry.isIntersecting)) && loadMore();
  }), {
    rootMargin: "500px 0px"
  }), shopLoadObserver.observe(sentinel)), lucide.createIcons();
}


// 02: نافذة المنتج، السلة، الكوبونات، والطلبات
function openProductModal(productId) {
  const prod = state.products.find((p => p.id === productId));
  if (!prod) return;
  try {
    var _pm = document.getElementById("productModal");
    _pm && _pm.classList.contains("hidden") && (window._tdSavedScrollY = window.scrollY || window.pageYOffset || 0, 
    window.history && window.history.pushState && !window._tdModalPopLock && (window.history.pushState({
      tdModal: "product",
      pid: productId
    }, ""), window._tdModalHistoryPushed = !0));
  } catch (_) {}
  var dEl, rawD, isNonCloth;
  selectedModalProduct = prod, selectedModalSize = prod.sizes[0] || "M", document.getElementById("modalImg").src = prod.image, 
  function(el) {
    if (el) {
      var br = String(prod.brand || "").trim();
      br ? (el.textContent = br, el.classList.remove("hidden"), el.style.display = "inline-flex") : (el.textContent = "", 
      el.classList.add("hidden"), el.style.display = "none");
    }
  }(document.getElementById("modalCategory")), document.getElementById("modalTitle").textContent = prod.name, 
  dEl = document.getElementById("modalDesc"), rawD = String(prod.desc || "").trim(), 
  isNonCloth = /ساعة|ساعات|سماعة|إلكترون|الكترون|شاحن|إكسسوار|اكسسوار|عناية|عطر|فيتامين|مكمل/i.test((prod.category || "") + " " + (prod.subCategory || "") + " " + (prod.name || "")), 
  dEl && ("قطعة أزياء عصرية عالية الجودة." === rawD && isNonCloth ? (dEl.textContent = "", 
  dEl.classList.add("hidden")) : (dEl.textContent = rawD, dEl.classList.remove("hidden")));
  const price = getDisplayPrice("function" == typeof getDiscountedUsd ? getDiscountedUsd(prod) : prod.priceUsd, prod);
  document.getElementById("modalPricePrimary").textContent = price.primary, document.getElementById("modalPriceSecondary").textContent = price.secondary, 
  document.getElementById("modalPriceOldSyp").textContent = "", renderModalSizes();
  const modal = document.getElementById("productModal");
  modal.classList.remove("hidden"), modal.classList.add("flex"), lucide.createIcons();
}

function renderModalSizes() {
  if (!selectedModalProduct) return;
  const container = document.getElementById("modalSizes");
  container.innerHTML = selectedModalProduct.sizes.map((sz => `<button type="button" data-sz="${sz}" aria-pressed="${sz === selectedModalSize ? "true" : "false"}" class="modal-sz-btn px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ${sz === selectedModalSize ? "theme-primary-bg bg-stone-900 text-white border-stone-900" : "bg-stone-50 text-stone-700 border-stone-200"}">${sz}</button>`)).join(""), 
  container.querySelectorAll(".modal-sz-btn").forEach((b => {
    b.addEventListener("click", (() => {
      selectedModalSize = b.dataset.sz, renderModalSizes();
    }));
  }));
}

function closeProductModal() {
  const modal = document.getElementById("productModal");
  modal.classList.add("hidden"), modal.classList.remove("flex");
  try {
    var sy = Number(window._tdSavedScrollY || 0);
    sy > 0 && (requestAnimationFrame((function() {
      window.scrollTo({
        top: sy,
        behavior: "auto"
      });
    })), setTimeout((function() {
      window.scrollTo({
        top: sy,
        behavior: "auto"
      });
    }), 50));
  } catch (_) {}
}

function addToCart(product, size) {
  var chosenColor = void 0 !== selectedModalColor && selectedModalColor ? String(selectedModalColor).trim() : "", chosenImg = product.image;
  try {
    if (chosenColor && product.colorImages && product.colorImages[chosenColor]) chosenImg = product.colorImages[chosenColor]; else if (chosenColor && Array.isArray(product.colors)) {
      var cf = product.colors.find((function(c) {
        return c && "object" == typeof c && (c.name === chosenColor || c.label === chosenColor) && c.image;
      }));
      cf && (chosenImg = cf.image);
    }
    var pm = document.getElementById("productModal");
    if (pm && !pm.classList.contains("hidden") && chosenImg === product.image) {
      var trk = document.getElementById("modalGalleryTrack"), cnt = document.getElementById("modalImgCounter");
      if (trk && cnt) {
        var mm = (cnt.textContent || "").match(/(\d+)\s*\//), idx = mm ? Math.max(0, Number(mm[1]) - 1) : 0, ims = trk.querySelectorAll("img");
        ims[idx] && ims[idx].getAttribute("src") && (chosenImg = ims[idx].getAttribute("src"));
      }
    }
  } catch (_) {}
  const existing = state.cart.find((item => item.productId === product.id && item.size === size && (item.color || "") === chosenColor && item.image === chosenImg));
  existing ? existing.qty += 1 : state.cart.push({
    id: "c_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
    productId: product.id,
    name: product.name,
    priceUsd: product.priceUsd,
    image: chosenImg,
    color: chosenColor,
    size: size,
    qty: 1,
    origin: product.origin || (product.isGlobal || product.imported ? "global" : "local")
  }), saveState(), updateBadges(), showToast('تمت إضافة "' + product.name + '" للسلة');
}

function updateBadges() {
  const totalQty = state.cart.reduce(((sum, i) => sum + i.qty), 0), badge = document.getElementById("cartBadge");
  badge && (totalQty > 0 ? (badge.textContent = String(totalQty), badge.classList.remove("hidden"), 
  badge.style.display = "inline-flex") : (badge.textContent = "", badge.classList.add("hidden"), 
  badge.style.display = "none"));
  const msgBadge = document.getElementById("msgBadge");
  state.messages.length > 0 && (msgBadge.textContent = state.messages.length, msgBadge.classList.remove("hidden"));
}

function renderCart() {
  const container = document.getElementById("cartItemsContainer"), disp = tdFormatCartTotals(state.cart, 0);
  if (document.getElementById("cartTotalPrimary").textContent = disp.primary, document.getElementById("cartTotalSecondary").textContent = disp.secondary, 
  !state.cart.length) return container.innerHTML = '\n          <div class="bg-white border border-stone-200 rounded-2xl p-8 text-center space-y-2">\n            <i data-lucide="shopping-bag" class="w-8 h-8 text-stone-300 mx-auto"></i>\n            <p class="text-sm font-bold text-stone-600">سلة المشتريات فارغة</p>\n            <p class="text-xs text-stone-400">تصفح المتجر وأضف الملابس التي تعجبك</p>\n          </div>\n        ', 
  void lucide.createIcons();
  container.innerHTML = state.cart.map((item => {
    const p = getDisplayPrice(item.priceUsd * item.qty, tdIsGlobalCartItem(item));
    return `\n          <div class="bg-white border border-stone-200 rounded-2xl p-3 flex items-center gap-3 shadow-sm">\n            <img src="${"function" == typeof window.tdResolveCartItemImage ? window.tdResolveCartItemImage(item) : item.image}" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover bg-stone-100 shrink-0" />\n            <div class="flex-1 min-w-0">\n              <h4 class="text-sm font-extrabold text-stone-900 truncate">${item.name}</h4>\n              <p class="text-xs text-stone-500">المقاس: <span class="font-bold text-stone-700">${item.size}</span></p>\n              <p class="td-price-main mt-0.5">${p.primary}${p.secondary ? ' <span class="text-stone-400 font-normal text-[11px]">' + p.secondary + "</span>" : ""}</p>\n            </div>\n            <div class="flex items-center gap-1.5">\n              <button type="button" data-dec="${item.id}" class="cart-dec w-7 h-7 rounded-lg bg-stone-100 font-bold text-stone-700">-</button>\n              <span class="text-xs font-extrabold w-5 text-center">${item.qty}</span>\n              <button type="button" data-inc="${item.id}" class="cart-inc w-7 h-7 rounded-lg bg-stone-100 font-bold text-stone-700">+</button>\n            </div>\n          </div>\n        `;
  })).join(""), container.querySelectorAll(".cart-inc").forEach((b => {
    b.addEventListener("click", (() => {
      const it = state.cart.find((x => x.id === b.dataset.inc));
      it && (it.qty += 1), saveState(), updateBadges(), renderCart();
    }));
  })), container.querySelectorAll(".cart-dec").forEach((b => {
    b.addEventListener("click", (() => {
      const idx = state.cart.findIndex((x => x.id === b.dataset.dec));
      idx > -1 && (state.cart[idx].qty > 1 ? state.cart[idx].qty -= 1 : state.cart.splice(idx, 1)), 
      saveState(), updateBadges(), renderCart();
    }));
  })), lucide.createIcons();
}

function getProductCode(p) {
  return p ? p.code ? p.code : "#" + (String(p.id || p.productId || "100").replace(/[^a-zA-Z0-9]/g, "").slice(-4).toUpperCase() || "100") : "#000";
}

function buildOrderSummaryText(orderId, name, phone, address, items, totalUsd) {
  return `🛍️ طلب جديد — TrendAB\n📌 رقم الطلب: ${orderId}\n👤 الاسم: ${name}\n📞 الهاتف: ${phone}\n📍 العنوان: ${address}\n──────────\n${items.map(((i, idx) => {
    const code = getProductCode(state.products.find((p => p.id === i.productId)) || i), lineUsd = i.priceUsd * i.qty, linePrice = tdIsGlobalCartItem(i) ? formatUsd(lineUsd) : formatSyp(lineUsd);
    return `${idx + 1}) ${i.name} [${code}]\n   • المقاس: ${i.size} | الكمية: ${i.qty}\n   • السعر: ${linePrice}`;
  })).join("\n")}\n──────────\n💰 الإجمالي: ${tdFormatCartTotals(state.cart, 0).primary}`;
}

function submitOrder(viaWhatsapp) {
  if (!state.cart.length) return void showToast("السلة فارغة، أضف منتجاً أولاً");
  const selectedCart = state.cart.filter((i => i && !1 !== i.selected));
  if (!selectedCart.length) return void showToast("يرجى تحديد منتج واحد على الأقل من السلة");
  const nameEl = document.getElementById("custName"), phoneEl = document.getElementById("custPhone"), addrEl = document.getElementById("custAddress"), name = (nameEl?.value || "").trim(), phone = (phoneEl?.value || "").trim(), address = (addrEl?.value || "").trim();
  [ nameEl, phoneEl, addrEl ].forEach((el => {
    el && (el.style.borderColor = "");
  }));
  let errMsg = "";
  !name || name.length < 2 ? (nameEl && (nameEl.style.borderColor = "#e11d48"), errMsg = "يرجى كتابة الاسم الكامل") : !phone || phone.replace(/\D/g, "").length < 8 ? (phoneEl && (phoneEl.style.borderColor = "#e11d48"), 
  errMsg = "يرجى كتابة رقم هاتف صحيح (8 أرقام على الأقل)") : (!address || address.length < 3) && (addrEl && (addrEl.style.borderColor = "#e11d48"), 
  errMsg = "يرجى كتابة العنوان والتفاصيل");
  let errBox = document.getElementById("checkoutInlineErr");
  if (!errBox && addrEl && addrEl.closest(".grid") && (errBox = document.createElement("div"), 
  errBox.id = "checkoutInlineErr", errBox.style.cssText = "display:none;background:#fff1f2;border:1px solid #fecdd3;color:#be123c;border-radius:12px;padding:8px 12px;font-size:12px;font-weight:800;margin-top:8px;text-align:center;", 
  addrEl.closest(".grid").insertAdjacentElement("afterend", errBox)), errMsg) return [ nameEl, phoneEl, addrEl ].forEach((el => {
    el && el.style.borderColor && (el.classList.remove("trendab-shake"), el.offsetWidth, 
    el.classList.add("trendab-shake"));
  })), void (errBox ? (errBox.textContent = "⚠️ " + errMsg, errBox.style.display = "block") : showToast(errMsg));
  if (errBox && (errBox.style.display = "none"), window.__orderBusy) return;
  window.__orderBusy = !0, setTimeout((() => {
    window.__orderBusy = !1;
  }), 4e3);
  const notes = (document.getElementById("custNotes")?.value || "").trim().slice(0, 300);
  try {
    localStorage.setItem("bushra_cust_profile_v1", JSON.stringify({
      name: name,
      phone: phone,
      address: address,
      gov: document.getElementById("govSelect")?.value || ""
    }));
  } catch (e) {}
  const rawTotalUsd = selectedCart.reduce(((s, i) => s + Number(i.priceUsd || 0) * Number(i.qty || 1)), 0), cPct = Number(window.__tdActiveCouponPct || window._tdAppliedCoupon && window._tdAppliedCoupon.pct || 0), totalUsd = cPct > 0 ? Number((rawTotalUsd * Math.max(0, 1 - cPct / 100)).toFixed(2)) : rawTotalUsd, orderId = "ORD-" + Date.now().toString(36).toUpperCase().slice(-5) + Math.floor(100 + 900 * Math.random()), itemsWithImg = selectedCart.map((i => {
    const prod = state.products.find((p => p.id === i.productId)), resImg = ("function" == typeof window.tdResolveCartItemImage ? window.tdResolveCartItemImage(i) : "") || i.image || (prod ? prod.image : "");
    return {
      ...i,
      code: getProductCode(prod || i),
      image: resImg && 0 === resImg.indexOf("data:") ? "" : resImg
    };
  })), scTxEl = document.getElementById("tdShamCashTxId"), scTx = (scTxEl && scTxEl.value || "").trim(), scRc = window.__tdShamCashReceipt || "", scMeta = window.__tdShamCashMeta || {}, scModal = document.getElementById("tdShamCashModal"), isSc = !viaWhatsapp && (scModal && !scModal.classList.contains("hidden") || !!scRc || !!scTx), scNoteParts = [];
  isSc && scNoteParts.push("💳 شام كاش (" + (scMeta.amountText || "") + ")" + (scTx ? " — رقم العملية: " + scTx : "")), 
  isSc && scMeta.accountLabel && scNoteParts.push("🏦 الحساب المحوّل إليه: " + scMeta.accountLabel);
  var _tdGu = null;
  try {
    _tdGu = JSON.parse(localStorage.getItem("td_google_user") || "null");
  } catch (_) {}
  const fullNotes = [ notes ].concat(scNoteParts).filter(Boolean).join("\n"), summary = buildOrderSummaryText(orderId, name, phone, address + (fullNotes ? "\n📝 ملاحظات: " + fullNotes : ""), itemsWithImg, totalUsd), newOrder = {
    id: orderId,
    customer: name,
    phone: phone,
    address: address,
    items: JSON.parse(JSON.stringify(itemsWithImg)),
    totalUsd: totalUsd,
    notes: fullNotes,
    status: "قيد المراجعة",
    createdAt: (new Date).toLocaleTimeString("ar-SY", {
      hour: "2-digit",
      minute: "2-digit"
    }),
    ts: Date.now(),
    date: (new Date).toISOString().slice(0, 10)
  };
  _tdGu && _tdGu.email && (newOrder.userEmail = String(_tdGu.email).trim().toLowerCase(), 
  _tdGu.uid && (newOrder.userUid = String(_tdGu.uid))), isSc && (newOrder.paymentMethod = "shamcash", 
  newOrder.shamCashCurrency = scMeta.currency || "USD", newOrder.shamCashAmountText = scMeta.amountText || "", 
  scTx && (newOrder.shamCashTxId = scTx), scRc && (newOrder.shamCashReceipt = scRc), 
  scMeta.accountLabel && (newOrder.shamCashAccount = scMeta.accountLabel)), state.orders.unshift(newOrder), 
  pushOrderToCloud(newOrder);
  const chatOrderCopy = JSON.parse(JSON.stringify(newOrder));
  delete chatOrderCopy.shamCashReceipt;
  const orderCustMsg = {
    id: "m_" + Date.now(),
    sender: "customer",
    text: `طلب جديد (${newOrder.id})`,
    orderData: chatOrderCopy,
    time: newOrder.createdAt
  };
  state.messages.push(orderCustMsg), pushMessageToCloud(orderCustMsg), state.messages.push({
    id: "m_" + (Date.now() + 1),
    sender: "admin",
    text: `شكراً ${name}! استلمنا طلبك (${newOrder.id}) بنجاح وسيتم التواصل معك على الرقم ${phone} لتأكيد التوصيل.`,
    time: newOrder.createdAt
  }), state.cart = state.cart.filter((i => i && !1 === i.selected)), saveState(), 
  updateBadges(), renderCart();
  try {
    const nf = document.getElementById("custNotes");
    nf && (nf.value = "");
  } catch (e) {}
  if (viaWhatsapp) {
    const url = `https://wa.me/${normalizeWhatsapp(state.whatsappNumber)}?text=${encodeURIComponent(summary)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  } else showToast("تم إرسال الطلب بنجاح إلى لوحة الإدارة والرسائل!"), switchTab("messages");
}

function renderMessages() {
  const box = document.getElementById("chatMessagesBox");
  box.innerHTML = state.messages.map((m => {
    const isCustomer = "customer" === m.sender;
    let extraHtml = "";
    if (m.orderData) {
      const o = m.orderData, itemsHtml = (o.items || []).map((i => {
        const prod = state.products.find((p => p.id === i.productId)), imgSrc = i.image || (prod ? prod.image : ""), code = i.code || getProductCode(prod || i);
        return `\n              <div class="flex items-center gap-2 p-1.5 rounded-lg ${isCustomer ? "bg-stone-800 border border-stone-700" : "bg-stone-50 border border-stone-200"}">\n                ${imgSrc ? `<img src="${__esc(imgSrc)}" alt="${__esc(i.name)}" class="w-10 h-10 rounded-md object-cover shrink-0" />` : ""}\n                <div class="min-w-0 flex-1">\n                  <div class="text-[11px] font-bold truncate">${__esc(i.name)} <span class="text-amber-300">(${__esc(code)})</span></div>\n                  <div class="text-[10px] opacity-80">مقاس ${__esc(i.size)} × ${__esc(i.qty)} — ${formatSyp(i.priceUsd * i.qty)}</div>\n                </div>\n              </div>\n            `;
      })).join("");
      extraHtml += `\n            <div class="mt-2 space-y-1.5">\n              <div class="text-[11px] font-extrabold text-amber-300">📌 رقم الطلب: ${__esc(o.id)}</div>\n              <div class="text-[11px] opacity-90">👤 ${__esc(o.customer)} | 📞 ${__esc(o.phone)}</div>\n              <div class="text-[11px] opacity-90">📍 ${__esc(o.address)}</div>\n              <div class="space-y-1 pt-1">${itemsHtml}</div>\n              <div class="text-xs font-extrabold pt-1 border-t border-stone-700">الإجمالي: ${formatSyp(o.totalUsd)}</div>\n            </div>\n          `;
    }
    if (m.productCard) {
      const pc = m.productCard;
      extraHtml += `\n            <div onclick="window.openProductModal && window.openProductModal('${String(pc.id).replace(/[^\w-]/g, "")}')" class="mt-2 flex items-center gap-2 p-2 rounded-xl cursor-pointer hover:opacity-90 active:scale-[0.99] transition ${isCustomer ? "bg-stone-800 border border-stone-700" : "bg-stone-50 border border-stone-200"}">\n              ${pc.image ? `<img src="${__esc(pc.image)}" alt="${__esc(pc.name)}" class="w-12 h-12 rounded-lg object-cover shrink-0" />` : ""}\n              <div class="min-w-0 flex-1">\n                <div class="text-xs font-extrabold truncate">${__esc(pc.name)}</div>\n                <div class="text-[10px] opacity-80">${__esc(pc.code)} • ${__esc(pc.category || "")}</div>\n                <div class="text-[11px] font-bold text-amber-300">${formatUsd(pc.priceUsd)} (${formatSyp(pc.priceUsd)})</div>\n              </div>\n            </div>\n          `;
    }
    return m.image && (extraHtml += `<img src="${__esc(m.image)}" onclick="window.openChatLightbox && window.openChatLightbox(this.src)" alt="صورة مرفقة" class="mt-2 rounded-xl max-h-48 object-cover border border-stone-300 cursor-zoom-in" />`), 
    `\n          <div class="flex ${isCustomer ? "justify-start" : "justify-end"}">\n            <div class="max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm shadow-sm ${isCustomer ? "bg-stone-900 text-white rounded-tr-sm" : "bg-white border border-stone-200 text-stone-800 rounded-tl-sm"}">\n              <div class="text-[10px] font-bold mb-0.5 ${isCustomer ? "text-amber-300" : "text-emerald-700"}">${isCustomer ? "رسالتك" : "خدمة عملاء TrendAB"}</div>\n              ${m.text ? `<p class="leading-relaxed whitespace-pre-line">${__esc(m.text)}</p>` : ""}\n              ${extraHtml}\n              <div class="text-[10px] opacity-60 mt-1 text-left">${__esc(m.time)}</div>\n            </div>\n          </div>\n        `;
  })).join(""), box.scrollTop = box.scrollHeight;
}

window.tdIsGlobalProd = tdIsGlobalProd, window.tdIsGlobalCartItem = tdIsGlobalCartItem, 
window.tdFormatCartTotals = tdFormatCartTotals, window.formatPrice = function(usdVal, prodOrForceUsd) {
  try {
    return getDisplayPrice(usdVal, prodOrForceUsd).primary;
  } catch (_) {
    return "$" + Number(usdVal || 0).toFixed(0);
  }
}, window.getDisplayPrice = getDisplayPrice, document.getElementById("currencyToggleBtn")?.addEventListener("click", (() => {
  state.currency = "USD" === state.currency ? "SYP" : "USD", document.getElementById("currencyLabel") && (document.getElementById("currencyLabel").textContent = "USD" === state.currency ? "USD $" : "SYP ل.س"), 
  saveState(), renderShop(), "cart" === activeTab && renderCart();
})), document.getElementById("searchInput").addEventListener("input", (e => {
  searchQuery = e.target.value, renderShop();
})), document.getElementById("searchInput").addEventListener("keydown", (e => {
  "Enter" === e.key && (e.preventDefault(), goToSearchResults());
})), document.querySelectorAll(".nav-btn").forEach((btn => {
  btn.addEventListener("click", (() => switchTab(btn.dataset.tab)));
})), document.getElementById("closeModalBtn").addEventListener("click", closeProductModal), 
document.getElementById("productModal").addEventListener("click", (e => {
  "productModal" === e.target.id && closeProductModal();
})), document.getElementById("modalAddToCartBtn").addEventListener("click", (() => {
  selectedModalProduct && (addToCart(selectedModalProduct, selectedModalSize), closeProductModal());
})), document.getElementById("clearCartBtn").addEventListener("click", (() => {
  state.cart = [], saveState(), updateBadges(), renderCart(), showToast("تم إفراغ السلة");
})), document.getElementById("submitInAppOrderBtn").addEventListener("click", (() => submitOrder(!1))), 
document.getElementById("submitWhatsappOrderBtn").addEventListener("click", (() => submitOrder(!0))), 
document.getElementById("chatForm").addEventListener("submit", (e => {
  e.preventDefault();
  const input = document.getElementById("chatInput"), txt = input.value.trim();
  if (!txt) return;
  const newMsg = {
    id: "m_" + Date.now(),
    sender: chatSenderMode,
    text: txt,
    time: (new Date).toLocaleTimeString("ar-SY", {
      hour: "2-digit",
      minute: "2-digit"
    })
  };
  state.messages.push(newMsg), pushMessageToCloud(newMsg), input.value = "", saveState(), 
  updateBadges(), renderMessages();
}));

const chatProductModal = document.getElementById("chatProductModal");

function getBrandName() {
  return "TrendAB";
}

function escSafe(s) {
  return String(s || "").replace(/[&<>"']/g, (c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c])));
}

function tdGetLiveDeliveryEta(govName) {
  try {
    const cfg = window.state && window.state.storeConfig || {}, proCfg = cfg.proCfg && "object" == typeof cfg.proCfg ? cfg.proCfg : {}, proSet = cfg.proSettings && "object" == typeof cfg.proSettings ? cfg.proSettings : {}, gov = govName || (document.getElementById("govSelect") ? document.getElementById("govSelect").value : ""), govMap = Object.assign({}, proSet.govEtas && "object" == typeof proSet.govEtas ? proSet.govEtas : {}, proCfg.govEta && "object" == typeof proCfg.govEta ? proCfg.govEta : {});
    return gov && govMap[gov] && String(govMap[gov]).trim() ? String(govMap[gov]).trim() : String(proCfg.deliveryText || proSet.deliveryText || "").trim() || "توصيل 3–4 أيام للمحافظات";
  } catch (_) {
    return "توصيل 3–4 أيام للمحافظات";
  }
}

function tdGetShortEta(govName) {
  try {
    const full = tdGetLiveDeliveryEta(govName), m = full.match(/\d+\s*[-–—إلى]+\s*\d+\s*(?:أيام|يوم|ساعات|ساعة)|\d+\s*(?:أيام|يوم|ساعات|ساعة)/);
    return m ? m[0].trim() : full.replace(/^(?:توصيل|شحن)\s+/, "").trim();
  } catch (_) {
    return "3–4 أيام";
  }
}

function tdSyncAllDeliveryEtas() {
  try {
    const live = tdGetLiveDeliveryEta(), shortEta = tdGetShortEta(), govLbl = document.getElementById("govEtaLabel");
    if (govLbl) {
      const sel = document.getElementById("govSelect"), gov = sel ? sel.value : "", govTxt = gov ? tdGetLiveDeliveryEta(gov) : live;
      govLbl.textContent = govTxt + " 🚚";
    }
    const sp = document.getElementById("trendabDeliveryTrustSpan");
    sp && (sp.textContent = "🚚 " + live);
    const tb = document.getElementById("tdTbDeliveryText");
    tb && (tb.textContent = /^(?:توصيل|شحن)/.test(live) ? live : "توصيل " + live);
    const md = document.getElementById("tdModalDeliveryText");
    md && (md.textContent = /^(?:توصيل|شحن)/.test(shortEta) ? shortEta : "توصيل " + shortEta), 
    "undefined" != typeof StoreConfig && StoreConfig && (StoreConfig.shippingSummary = "التوصيل متوفر لجميع المحافظات السورية (دمشق، ريف دمشق، حلب، حمص، حماة، اللاذقية، طرطوس، إدلب، درعا، السويداء): " + live + " حسب المحافظة وشركة الشحن.");
  } catch (_) {}
}

function tdHexToRgb(hex) {
  try {
    let h = String(hex || "").trim().replace(/^#/, "");
    if (3 === h.length && (h = h.split("").map((c => c + c)).join("")), !/^[0-9a-f]{6}$/i.test(h)) return null;
    const n = parseInt(h, 16);
    return [ n >> 16 & 255, n >> 8 & 255, 255 & n ];
  } catch (_) {
    return null;
  }
}

function tdMixRgb(rgb, target, ratio) {
  return rgb.map(((v, i) => Math.round(v + (target[i] - v) * ratio)));
}

function tdRgbToHex(rgb) {
  return "#" + rgb.map((v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, "0"))).join("");
}

function tdApplyDynamicPalette(cfg) {
  try {
    cfg = cfg || {};
    const root = document.documentElement.style;
    if (!0 === cfg.isDefaultTheme || 0 === cfg.storePaletteVersion) {
      [ "--brand-primary", "--td-primary", "--brand-primary-rgb", "--brand-primary-light", "--brand-primary-darktext", "--brand-primary-dark", "--brand-primary-soft", "--brand-primary-soft-dark", "--brand-primary-border", "--brand-primary-border-dark", "--brand-accent", "--td-brand", "--td-accent", "--brand-accent-rgb", "--brand-accent-soft", "--brand-bg", "--brand-text", "--brand-card", "--brand-support", "--brand-extra", "--trendab-trend", "--trendab-a", "--trendab-b" ].forEach((function(k) {
        root.removeProperty(k);
      }));
      var _dst = document.getElementById("tdDynamicThemeStyle");
      return void (_dst && _dst.remove());
    }
    isLegacyDark = c => !c, pri = isLegacyDark(cfg.primaryColor) ? "#0f766e" : String(cfg.primaryColor).trim(), 
    acc = cfg.accentColor && tdHexToRgb(cfg.accentColor) ? String(cfg.accentColor).trim() : "#0d9488", 
    rgb = tdHexToRgb(pri) || [ 15, 118, 110 ], argb = tdHexToRgb(acc) || [ 217, 119, 6 ], 
    _hslShift = function(c, targetL, minS) {
      var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), h = 0, s = 0, l = (mx + mn) / 2;
      if (mx !== mn) {
        var d = mx - mn;
        s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn), h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4, 
        h /= 6;
      }
      s = s > .08 ? Math.max(s, minS) : s;
      var q = (l = targetL) < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q, f = function(t) {
        return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? p + 6 * (q - p) * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p;
      };
      return [ Math.round(255 * f(h + 1 / 3)), Math.round(255 * f(h)), Math.round(255 * f(h - 1 / 3)) ];
    }, lightRgb = _hslShift(rgb, .4, .76), darkTextRgb = _hslShift(rgb, .64, .74), darkRgb = tdMixRgb(rgb, [ 0, 0, 0 ], .26), 
    root.setProperty("--brand-primary", pri), root.setProperty("--td-primary", pri), 
    root.setProperty("--td-brand", pri), root.setProperty("--brand-primary-rgb", rgb.join(",")), 
    root.setProperty("--brand-primary-light", tdRgbToHex(lightRgb)), root.setProperty("--brand-primary-darktext", tdRgbToHex(darkTextRgb)), 
    root.setProperty("--brand-primary-dark", tdRgbToHex(darkRgb)), root.setProperty("--brand-primary-soft", `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.10)`), 
    root.setProperty("--brand-primary-soft-dark", `rgba(${lightRgb[0]},${lightRgb[1]},${lightRgb[2]},0.16)`), 
    root.setProperty("--brand-primary-border", `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.24)`), 
    root.setProperty("--brand-primary-border-dark", `rgba(${lightRgb[0]},${lightRgb[1]},${lightRgb[2]},0.32)`), 
    root.setProperty("--brand-accent", acc), root.setProperty("--td-accent", acc), root.setProperty("--brand-accent-rgb", argb.join(",")), 
    root.setProperty("--brand-accent-soft", `rgba(${argb[0]},${argb[1]},${argb[2]},0.12)`);
  } catch (_) {}
}

function applyStoreConfig() {
  try {
    state.storeConfig && localStorage.setItem("bushra_cached_cfg_v1", JSON.stringify(state.storeConfig));
  } catch (_) {}
  tdApplyDynamicPalette(state.storeConfig || {});
  const cfg = state.storeConfig || {};
  cfg.primaryColor && document.documentElement.style.setProperty("--brand-primary", cfg.primaryColor), 
  cfg.accentColor && document.documentElement.style.setProperty("--brand-accent", cfg.accentColor), 
  cfg.bgColor && document.documentElement.style.setProperty("--brand-bg", /^#eef7f5$/i.test(String(cfg.bgColor || "").trim()) ? "#F8F9FA" : cfg.bgColor), 
  Object.entries({
    textColor: "--brand-text",
    cardColor: "--brand-card",
    supportColor: "--brand-support",
    extraColor: "--brand-extra",
    trendColor: "--trendab-trend",
    trendAColor: "--trendab-a",
    trendBColor: "--trendab-b"
  }).forEach((([key, cssVar]) => {
    cfg[key] && document.documentElement.style.setProperty(cssVar, cfg[key]);
  })), document.documentElement.style.setProperty("--trendab-trend", "#111111"), cfg.fontFamily && (document.documentElement.style.fontFamily = cfg.fontFamily, 
  document.body.style.fontFamily = cfg.fontFamily);
  const bn = document.getElementById("headerBrandName"), bs = document.getElementById("headerBrandSub");
  cfg.brandName && /bushra|بشرى/i.test(String(cfg.brandName)) && (cfg.brandName = "TrendAB"), 
  bn && (bn.innerHTML = '<span class="trendab-hdr-main" style="color:var(--trendab-trend,#18181B);">Trend</span><span class="trendab-hdr-ab" style="background:linear-gradient(135deg,var(--brand-primary-light,#14B8A6),var(--brand-primary,#0F766E));-webkit-background-clip:text;-webkit-text-fill-color:transparent;color:var(--brand-primary,#0F766E);">AB</span>'), 
  cfg.brandName && /bushra|بشرى/i.test(String(cfg.brandName)) && (cfg.brandName = "TrendAB");
  const _brand = getBrandName();
  document.title = "TrendAB | تريند أَب — عالم من الأناقة";
  const fbn = document.getElementById("footerBrandName");
  fbn && (fbn.textContent = _brand);
  const fbn2 = document.getElementById("footerBrandTitle");
  fbn2 && !/^trendab$/i.test(_brand) && (fbn2.textContent = _brand);
  const fbs = document.getElementById("footerBrandSub");
  if (fbs) {
    const _sub = (cfg.brandSub || "").trim();
    fbs.textContent = !_sub || /^(ال[أا]زياء العصرية|بوتيك الأزياء العصري)$/.test(_sub) ? "عالم من الأناقة" : _sub;
  }
  const fbm = document.getElementById("footerBrandMark");
  fbm && (fbm.textContent = _brand.charAt(0).toUpperCase());
  const ftg = document.getElementById("footerTagline");
  ftg && (ftg.textContent = cfg.footerTagline || "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.");
  const _setTxt = (id, v) => {
    const el = document.getElementById(id);
    el && v && (el.textContent = v);
  }, _mapLegacy = (v, map) => {
    const t = String(v || "").trim();
    return map[t] || t;
  };
  cfg.trust2Sub && (cfg.trust2Sub = _mapLegacy(cfg.trust2Sub, {
    "أحدث صيحات الأناقة": "اختيارات عصرية وأنيقة",
    "أحدث صيحات الأناقه": "اختيارات عصرية وأنيقة"
  }) || "اختيارات عصرية وأنيقة"), cfg.trust3Sub && (cfg.trust3Sub = _mapLegacy(cfg.trust3Sub, {
    "نرد عليك فوراً": "نحن هنا لمساعدتك",
    "نرد عليك فورا": "نحن هنا لمساعدتك"
  }) || "نحن هنا لمساعدتك"), cfg.footerTagline && (cfg.footerTagline = _mapLegacy(cfg.footerTagline, {
    "إطلالات عصرية مختارة لتناسب ذوقك كل يوم.": "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.",
    "إطلالات عصرية مختارة لتناسب ذوقك كل يوم": "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.",
    "أناقتك تبدأ من تريند أَب — اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.": "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.",
    "أناقتك تبدأ من تريند أَب — اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك": "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.",
    "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك": "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.",
    "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.": "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك."
  })), ftg && (ftg.textContent = cfg.footerTagline || "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك."), 
  "تشكيلة الموسم الجديد" === cfg.heroBadge && (cfg.heroBadge = "اكتشف تشكيلة الموسم"), 
  "أناقة يومية بتفاصيل فاخرة" !== cfg.heroTitle && "أناقة بتفاصيل فاخرة" !== cfg.heroTitle || (cfg.heroTitle = "أناقتك تبدأ من تريند أَب"), 
  _setTxt("trust1Title", cfg.trust1Title || "توصيل المحافظات"), _setTxt("trust1Sub", cfg.trust1Sub || "شحن سريع ومضمون"), 
  _setTxt("trust2Title", cfg.trust2Title || "خامات فاخرة وموثوقة"), _setTxt("trust2Sub", cfg.trust2Sub || "اختيارات عصرية وأنيقة"), 
  _setTxt("trust3Title", cfg.trust3Title || "خدمة مباشرة"), _setTxt("trust3Sub", cfg.trust3Sub || "نحن هنا لمساعدتك"), 
  _setTxt("footerCreditLabel", cfg.footerCreditLabel), _setTxt("footerCreditName", cfg.footerCreditName);
  const aih = document.getElementById("aiModalBrandTitle");
  aih && (aih.textContent = "تريند · رفيقك بالتسوق");
  try {
    void 0 !== aiHistory && Array.isArray(aiHistory) && aiHistory[0] && "bot" === aiHistory[0].role && (aiHistory[0].text = "أهلاً بك بمتجر TrendAB! أنا تريند، رفيقك بالتسوق 😊 شو عبالك اليوم؟ اسألني عن أي قطعة، مقاس، أو سعر وبفرجيك أحلى الخيارات!");
  } catch (e) {}
  Array.isArray(state.messages) && state.messages[0] && "m1" === state.messages[0].id && (state.messages[0].text = `أهلاً بك في متجر ${_brand}! يمكنك تصفح التشكيلة أو إرسال استفسارك هنا.`), 
  bs && cfg.brandSub && (bs.textContent = /^(ال[أا]زياء العصرية|بوتيك الأزياء العصري)$/.test(cfg.brandSub.trim()) ? "عالم من الأناقة" : cfg.brandSub);
  const promoBar = document.getElementById("promoBannerBar"), promoTxt = document.getElementById("promoBannerText");
  promoBar && promoTxt && (promoTxt.textContent = cfg.promoText || "", promoBar.classList.toggle("hidden", !cfg.promoEnabled || !cfg.promoText));
  const hb = document.getElementById("heroBadgeText"), ht = document.getElementById("heroTitleText"), hs = document.getElementById("heroSubText"), hi = document.getElementById("heroBannerImg");
  hb && cfg.heroBadge && (hb.textContent = cfg.heroBadge), ht && cfg.heroTitle && (ht.textContent = cfg.heroTitle), 
  hs && cfg.heroSub && (hs.textContent = cfg.heroSub), hi && cfg.heroImage && (hi.src = cfg.heroImage);
}

window.tdGetLiveDeliveryEta = tdGetLiveDeliveryEta, window.tdGetShortEta = tdGetShortEta, 
window.tdSyncAllDeliveryEtas = tdSyncAllDeliveryEtas, document.getElementById("attachProductBtn")?.addEventListener("click", (() => {
  const list = document.getElementById("chatProductPickerList");
  list.innerHTML = state.products.map((p => `\n        <button type="button" data-pick-prod="${p.id}" class="w-full flex items-center gap-3 p-2.5 rounded-xl border border-stone-200 hover:bg-stone-100 text-right transition">\n          <img loading="lazy" decoding="async" src="${p.image}" alt="${p.name}" class="w-12 h-12 rounded-lg object-cover shrink-0 bg-stone-100" />\n          <div class="min-w-0 flex-1">\n            <div class="text-xs font-extrabold text-stone-900 truncate">${p.name} <span class="text-amber-700">(${getProductCode(p)})</span></div>\n            <div class="text-[11px] text-stone-500">${p.category} • ${formatUsd(p.priceUsd)} (${formatSyp(p.priceUsd)})</div>\n          </div>\n        </button>\n      `)).join(""), 
  list.querySelectorAll("[data-pick-prod]").forEach((btn => {
    btn.addEventListener("click", (() => {
      const p = state.products.find((x => x.id === btn.dataset.pickProd));
      if (!p) return;
      const prodMsg = {
        id: "m_" + Date.now(),
        sender: chatSenderMode,
        text: `استفسار عن المنتج: ${p.name} (${getProductCode(p)})`,
        productCard: {
          id: p.id,
          name: p.name,
          code: getProductCode(p),
          category: p.category,
          priceUsd: p.priceUsd,
          image: p.image
        },
        time: (new Date).toLocaleTimeString("ar-SY", {
          hour: "2-digit",
          minute: "2-digit"
        })
      };
      state.messages.push(prodMsg), pushMessageToCloud(prodMsg), saveState(), updateBadges(), 
      renderMessages(), chatProductModal.classList.add("hidden"), chatProductModal.classList.remove("flex");
    }));
  })), chatProductModal.classList.remove("hidden"), chatProductModal.classList.add("flex");
})), document.getElementById("closeChatProductModalBtn")?.addEventListener("click", (() => {
  chatProductModal.classList.add("hidden"), chatProductModal.classList.remove("flex");
})), document.getElementById("chatImageInput")?.addEventListener("change", (async e => {
  const file = e.target.files?.[0];
  if (file) {
    try {
      const imgUrl = await compressImageFile(file), imgMsg = {
        id: "m_" + Date.now(),
        sender: chatSenderMode,
        text: "صورة مرفقة",
        image: imgUrl,
        time: (new Date).toLocaleTimeString("ar-SY", {
          hour: "2-digit",
          minute: "2-digit"
        })
      };
      state.messages.push(imgMsg), pushMessageToCloud(imgMsg), saveState(), updateBadges(), 
      renderMessages();
    } catch (err) {
      showToast("تعذر إرفاق الصورة");
    }
    e.target.value = "";
  }
})), document.getElementById("modalShareWaBtn")?.addEventListener("click", (() => {
  const p = selectedModalProduct;
  if (!p) return;
  const fUsd = "function" == typeof getDiscountedUsd ? getDiscountedUsd(p) : p.priceUsd, sz = selectedModalSize || p.sizes && p.sizes[0] || "M";
  let col = "";
  try {
    const actSw = document.querySelector("#modalColors button.theme-primary-bg");
    actSw && (col = (actSw.getAttribute("data-color") || "").trim());
  } catch (_) {}
  col || (col = String(void 0 !== window.selectedModalColor && window.selectedModalColor || selectedModalColor || "").trim());
  const varImg = ("function" == typeof window.tdResolveVariantImage ? window.tdResolveVariantImage(p, col) : p.image) || p.image || "", inqId = "INQ-" + Date.now().toString(36).toUpperCase().slice(-5) + Math.floor(100 + 900 * Math.random()), sizeLabel = col ? `${sz} • ${col}` : sz;
  try {
    const pr = "function" == typeof window.getMyAccountProfile ? window.getMyAccountProfile() : {}, inqItem = {
      id: p.id,
      productId: p.id,
      code: getProductCode(p),
      name: p.name,
      size: sizeLabel,
      color: col,
      priceUsd: fUsd,
      image: varImg && 0 === varImg.indexOf("data:") ? "" : varImg,
      qty: 1
    }, inqObj = {
      id: inqId,
      isInquiry: !0,
      status: "استفسار واتساب 💬",
      customer: (pr.name || "").trim() || "زائر واتساب",
      phone: (pr.phone || "").trim() || "عبر الواتساب",
      address: (pr.address || "").trim() || "استفسار مباشر من صفحة المنتج",
      items: [ inqItem ],
      totalUsd: fUsd,
      notes: "💬 استفسار / طلب مبدئي عبر واتساب من صفحة المنتج",
      createdAt: (new Date).toLocaleTimeString("ar-SY", {
        hour: "2-digit",
        minute: "2-digit"
      }),
      ts: Date.now(),
      date: (new Date).toISOString().slice(0, 10)
    };
    pushOrderToCloud(inqObj);
    const inqList = JSON.parse(localStorage.getItem("trendab_my_inquiries_v1") || "[]").filter((x => x && x.id !== inqId));
    inqList.unshift({
      id: inqId,
      status: inqObj.status,
      date: (new Date).toLocaleDateString("ar-SY"),
      items: [ inqItem ]
    }), localStorage.setItem("trendab_my_inquiries_v1", JSON.stringify(inqList.slice(0, 25)));
  } catch (_) {}
  const colTxt = col ? `\n🎨 اللون: ${col}` : "", imgLine = varImg && /^https?:\/\//i.test(varImg) ? `\n🖼️ صورة القطعة: ${varImg}` : "", caption = `🛍️ طلب / استفسار عبر واتساب — ${"function" == typeof getBrandName ? getBrandName() : "TrendAB"}\n🔖 المرجع: ${inqId}\n📌 القطعة: ${p.name} (${getProductCode(p)})\n💰 السعر: ${tdIsGlobalProd(p) ? formatUsd(fUsd) : `${formatSyp(fUsd)} (${formatUsd(fUsd)})`}\n📏 المقاس: ${sz}${colTxt}${imgLine}`, waNum = normalizeWhatsapp(state.whatsappNumber);
  window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(caption)}`, "_blank", "noopener,noreferrer");
}));

try {
  const _cachedCfg = JSON.parse(localStorage.getItem("bushra_cfg_cache_v1") || "null");
  _cachedCfg && "object" == typeof _cachedCfg && (state.storeConfig = {
    ...state.storeConfig || {},
    ..._cachedCfg
  });
} catch (e) {}

applyStoreConfig();


// 03: المزامنة السحابية مع Firebase، الحساب، والتقييمات
const CLOUD_DB_URL = "https://bushra-online-4f2d7-default-rtdb.firebaseio.com";

async function syncFromCloud() {
  if (!CLOUD_DB_URL) return;
  const baseUrl = CLOUD_DB_URL.replace(/\/$/, "");
  try {
    let data = null;
    if (window.__earlyStoreData) {
      try {
        data = await window.__earlyStoreData;
      } catch (_) {}
      window.__earlyStoreData = null;
    }
    if (!data) {
      const res = await fetch(`${baseUrl}/store.json?t=${Date.now()}`, {
        cache: "no-store"
      });
      res.ok && (data = await res.json());
    }
    if (data && data && "object" == typeof data) {
      const prevSig = JSON.stringify({
        p: (state.products || []).map((x => [ x.id, x.name, x.priceUsd, x.discount, x.category, x.image, !1 !== x.inStock ])),
        r: state.exchangeRate,
        u: state.storeConfig?.updatedAt || 0,
        t: state.storeConfig?.promoBannerText || ""
      });
      if (!0 === data.productsCleared ? state.products = [] : Array.isArray(data.products) && (data.products.length || Number(data.updatedAt || 0) > 0) && (state.products = data.products), 
      data.exchangeRate && (state.exchangeRate = Number(data.exchangeRate) || state.exchangeRate), 
      data.whatsappNumber && (state.whatsappNumber = data.whatsappNumber), data.facebookUrl && (state.facebookUrl = data.facebookUrl), 
      data.storeConfig && !/[?&]preview=draft\b/.test(location.search)) {
        const curTs = Number(state.storeConfig?.updatedAt || 0), newTs = Number(data.storeConfig?.updatedAt || 0);
        (!curTs || newTs >= curTs) && (state.storeConfig = {
          ...state.storeConfig || {},
          ...data.storeConfig
        });
      }
      const nextSig = JSON.stringify({
        p: (state.products || []).map((x => [ x.id, x.name, x.priceUsd, x.discount, x.category, x.image, !1 !== x.inStock ])),
        r: state.exchangeRate,
        u: state.storeConfig?.updatedAt || 0,
        t: state.storeConfig?.promoBannerText || ""
      }), alreadyPainted = !!document.querySelector("#productGrid .pc");
      window.__trendabWaitingCloud = !1, await saveState(), alreadyPainted && prevSig === nextSig || (applyStoreConfig(), 
      syncHeaderLinks(), "function" == typeof renderHeroSlides && renderHeroSlides(), 
      "function" == typeof renderCircularStoryCategories && renderCircularStoryCategories(), 
      renderShop());
    }
  } catch (e) {} finally {
    window.__trendabWaitingCloud && state.products && state.products.length && (window.__trendabWaitingCloud = !1, 
    renderShop());
  }
}

async function pushOrderToCloud(orderObj) {
  try {
    const er = await fetch("/api/create-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(orderObj)
    });
    if (er && er.ok) return;
  } catch (_) {}
  if (!CLOUD_DB_URL) return;
  const baseUrl = CLOUD_DB_URL.replace(/\/$/, "");
  try {
    await fetch(baseUrl + "/orders/" + encodeURIComponent(orderObj.id) + ".json", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(orderObj)
    });
  } catch (e) {}
}

async function pushMessageToCloud(msgObj) {
  if (!CLOUD_DB_URL || !msgObj || !msgObj.id) return;
  const baseUrl = CLOUD_DB_URL.replace(/\/$/, "");
  try {
    await fetch(baseUrl + "/messages/" + encodeURIComponent(msgObj.id) + ".json", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(msgObj)
    });
  } catch (e) {}
}

async function syncMessagesFromCloud() {}

function readLocalArraySafe005(storageKey) {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(value) ? value : [];
  } catch (error) {
    return [];
  }
}

document.getElementById("currencyLabel") && (document.getElementById("currencyLabel").textContent = "USD" === state.currency ? "USD $" : "SYP ل.س"), 
syncHeaderLinks(), idbHydrateState(), updateBadges(), window.BUSHRA_CLIENT_ID = function() {
  try {
    let cid = localStorage.getItem("bushra_client_id_v1");
    if (cid || (cid = "c_" + function() {
      try {
        var a = new Uint8Array(16);
        return crypto.getRandomValues(a), Array.from(a, (function(b) {
          return b.toString(16).padStart(2, "0");
        })).join("");
      } catch (e) {
        return Date.now().toString(36) + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
      }
    }(), localStorage.setItem("bushra_client_id_v1", cid)), !localStorage.getItem("bushra_chat_v15_clean")) {
      window._justMigratedV15 = !0, localStorage.setItem("bushra_chat_v15_clean", "1"), 
      state.messages = [ {
        id: "m_welcome",
        sender: "admin",
        text: "أهلاً بك في متجرنا! يمكنك تصفح التشكيلة أو إرسال استفسارك هنا.",
        time: "الآن",
        ts: 0
      } ];
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const p = JSON.parse(raw);
          p.messages = state.messages, localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
        }
      } catch (e) {}
    }
    return cid;
  } catch (e) {
    return "c_" + Date.now().toString(36);
  }
}(), window._cloudStoreLoaded = !1, window.tdInterest = function() {
  var K = "trendab_interest_v1";
  function rd() {
    try {
      var d = JSON.parse(localStorage.getItem(K) || "{}");
      return d && "object" == typeof d ? d : {};
    } catch (_) {
      return {};
    }
  }
  function sv(d) {
    try {
      localStorage.setItem(K, JSON.stringify(d));
    } catch (_) {}
  }
  function norm(s) {
    return String(s || "").toLowerCase().replace(/[\u064B-\u065F\u0670]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").trim();
  }
  function decay(d) {
    var now = Date.now(), last = Number(d.updatedAt || now), days = Math.max(0, (now - last) / 864e5);
    if (days >= .5) {
      var f = Math.pow(.86, days);
      [ "cats", "subs", "kws" ].forEach((function(b) {
        d[b] && Object.keys(d[b]).forEach((function(k) {
          d[b][k] = Number((d[b][k] * f).toFixed(3)), d[b][k] < .15 && delete d[b][k];
        }));
      }));
    }
    return d.updatedAt = now, d;
  }
  function bump(map, key, pts) {
    if (key) {
      var k = norm(key);
      k && k.length >= 2 && (map[k] = Math.min(120, Number(((map[k] || 0) + pts).toFixed(2))));
    }
  }
  return {
    trackProd: function(p, pts) {
      if (p) {
        var d = decay(rd());
        d.cats = d.cats || {}, d.subs = d.subs || {}, d.kws = d.kws || {}, d.count = (d.count || 0) + 1, 
        bump(d.cats, p.category, pts), bump(d.subs, p.subCategory, .85 * pts), bump(d.kws, p.brand, .7 * pts), 
        String(p.name || "").split(/[\s\-_/]+/).filter((function(w) {
          return w.length >= 3;
        })).slice(0, 5).forEach((function(w) {
          bump(d.kws, w, .35 * pts);
        })), sv(d);
      }
    },
    trackCat: function(cat, sub) {
      var d = decay(rd());
      d.cats = d.cats || {}, d.subs = d.subs || {}, cat && "الكل" !== cat && (bump(d.cats, cat, 2), 
      d.count = (d.count || 0) + 1), sub && "الكل" !== sub && (bump(d.subs, sub, 2), d.count = (d.count || 0) + 1), 
      sv(d);
    },
    trackQuery: function(q) {
      var t = norm(q);
      if (!(t.length < 2)) {
        var d = decay(rd());
        d.kws = d.kws || {}, d.count = (d.count || 0) + 1, t.split(/\s+/).filter((function(w) {
          return w.length >= 2;
        })).slice(0, 5).forEach((function(w) {
          bump(d.kws, w, 2.2);
        })), sv(d);
      }
    },
    getCount: function() {
      return Number(rd().count || 0);
    },
    score: function(p, idx, total) {
      if (!p) return -999;
      var d = rd(), sc = !1 === p.inStock ? -100 : 25, cats = d.cats || {}, subs = d.subs || {}, kws = d.kws || {}, c = norm(p.category), s = norm(p.subCategory), b = norm(p.brand);
      c && cats[c] && (sc += 1.6 * cats[c]), s && subs[s] && (sc += 1.4 * subs[s]), b && kws[b] && (sc += 1.1 * kws[b]);
      var hay = norm([ p.name, p.category, p.subCategory, p.brand, p.desc ].join(" "));
      return Object.keys(kws).forEach((function(k) {
        k.length >= 2 && -1 !== hay.indexOf(k) && (sc += .65 * kws[k]);
      })), sc + Math.max(0, .04 * (total - idx));
    }
  };
}();

let wishlistIds = new Set(readLocalArraySafe005("bushra_wishlist_v1")), currentSortMode = window.tdInterest && window.tdInterest.getCount() >= 2 ? "featured" : "newest", selectedModalColor = "", wishlistFilterActive = !1;

setTimeout((function() {
  var s = document.getElementById("sortSelect");
  s && (s.value = currentSortMode);
}), 0);

const DEFAULT_CUSTOM_BUTTONS = [ {
  id: "b1",
  label: "التخفيضات 🏷️",
  bg: "#e11d48",
  color: "#ffffff",
  action: "deals"
}, {
  id: "b2",
  label: "وصل حديثاً ✨",
  bg: "#1c1917",
  color: "#fcd34d",
  action: "newest"
}, {
  id: "b3",
  label: "ملابس نسائية 👗",
  bg: "#ffffff",
  color: "#1c1917",
  action: "cat:نسائي"
}, {
  id: "b4",
  label: "ملابس رجالية 👔",
  bg: "#ffffff",
  color: "#1c1917",
  action: "cat:رجالي"
}, {
  id: "b5",
  label: "إلكترونيات 🎧",
  bg: "#ffffff",
  color: "#1c1917",
  action: "cat:إلكترونيات"
}, {
  id: "b6",
  label: "أطفال 🧸",
  bg: "#ffffff",
  color: "#1c1917",
  action: "cat:أطفال"
} ];

function compressImageFile(file, maxDim = 760, quality = .7) {
  return new Promise(((resolve, reject) => {
    if (!file) return reject(new Error("no file"));
    const reader = new FileReader;
    reader.onerror = () => reject(new Error("read error")), reader.onload = ev => {
      const dataUrl = ev.target.result, img = new Image;
      img.onerror = () => resolve(dataUrl), img.onload = () => {
        try {
          let w = img.width, h = img.height;
          (w > maxDim || h > maxDim) && (w > h ? (h = Math.round(h * maxDim / w), w = maxDim) : (w = Math.round(w * maxDim / h), 
          h = maxDim));
          const canvas = document.createElement("canvas");
          canvas.width = w, canvas.height = h, canvas.getContext("2d").drawImage(img, 0, 0, w, h), 
          resolve(canvas.toDataURL("image/jpeg", quality));
        } catch (err) {
          resolve(dataUrl);
        }
      }, img.src = dataUrl;
    }, reader.readAsDataURL(file);
  }));
}

function getDiscountedUsd(p) {
  if (p && Number(p.sourceBaseUsd) > 0 && Number(p.fixedMarginUsd) >= 0 && Number(p.sourceDiscount) > 0) return Number((Number(p.sourceBaseUsd) * (1 - Math.min(90, Number(p.sourceDiscount)) / 100) + Number(p.fixedMarginUsd)).toFixed(2));
  const d = Number(p.discount || 0);
  return Number(d > 0 && d < 95 ? (Number(p.priceUsd) * (1 - d / 100)).toFixed(2) : p.priceUsd);
}

function toggleWishlist(id, ev) {
  ev && (ev.preventDefault && ev.preventDefault(), ev.stopPropagation && ev.stopPropagation());
  var sid = String(id);
  wishlistIds.has(sid) ? wishlistIds.delete(sid) : wishlistIds.add(sid);
  try {
    localStorage.setItem("bushra_wishlist_v1", JSON.stringify([ ...wishlistIds ]));
  } catch (e) {}
  window.state && (window.state.wishlist = [ ...wishlistIds ]), window.tdSaveWishlistToCloud && window.tdSaveWishlistToCloud([ ...wishlistIds ]);
  var liked = wishlistIds.has(sid);
  if (liked && window.tdInterest) {
    var _wp = (state.products || []).find((function(x) {
      return String(x.id) === sid;
    }));
    _wp && window.tdInterest.trackProd(_wp, 4);
  }
  document.querySelectorAll('[data-cat-wish="' + sid + '"], [data-vp-wish="' + sid + '"]').forEach((function(b) {
    b.classList.toggle("liked", liked), b.textContent = liked ? "♥" : "♡";
  })), "function" == typeof window.__tdSyncHeart ? window.__tdSyncHeart(sid, liked) : document.querySelectorAll(".pc-heart, .pc-wishlist-btn").forEach((function(b) {
    (b.getAttribute("onclick") || "").indexOf("'" + sid + "'") >= 0 && (b.classList.toggle("on", !!liked), 
    b.setAttribute("aria-pressed", liked ? "true" : "false"));
  })), (wishlistFilterActive || "wishlist" === currentSortMode) && (renderShop(), 
  document.body.classList.contains("td-in-cat") && "function" == typeof window.renderIsolatedCategoryPage && window.renderIsolatedCategoryPage());
}

function getOriginBadgeHtml(p, compact) {
  return "global" === p.origin ? `<span class="inline-flex items-center gap-0.5 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">${compact ? "🌍 عالمي" : "🌍 منتج عالمي مستورد"}</span>` : `<span class="inline-flex items-center gap-0.5 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">${compact ? "محلي" : "منتج محلي داخل سوريا (" + tdGetShortEta() + ")"}</span>`;
}

function updateGovEta() {
  tdSyncAllDeliveryEtas();
}

window.toggleWishlist = toggleWishlist, document.getElementById("govSelect")?.addEventListener("change", updateGovEta), 
updateGovEta(), document.getElementById("sortSelect")?.addEventListener("change", (e => {
  currentSortMode = e.target.value, renderShop();
}));

let heroAutoSlideTimer = null, heroCurrentSlide = 0;

function renderHeroSlides() {
  const cfg = state.storeConfig || {}, slides = Array.isArray(cfg.heroSlides) ? cfg.heroSlides.filter((s => s && s.image)) : [], bar = document.getElementById("heroSlidesBar"), track = document.getElementById("heroSlidesTrack"), dots = document.getElementById("heroSlidesDots"), singleHero = document.getElementById("singleHeroBannerBox") || document.getElementById("heroBannerImg")?.closest("div.relative");
  if (window.__trendabWaitingCloud && !slides.length && !localStorage.getItem("bushra_cached_cfg_v1")) return singleHero && singleHero.classList.add("hidden"), 
  bar && bar.classList.remove("hidden"), track && (track.innerHTML = '<div class="trendab-skel-hero" style="min-width:100%;width:100%;"></div>'), 
  void (dots && (dots.innerHTML = ""));
  bar && track && dots && (slides.length >= 1 ? (singleHero && singleHero.classList.add("hidden"), 
  bar.classList.remove("hidden"), track.innerHTML = slides.map((s => `\n          <div onclick="if(window.handleCustomButton) handleCustomButton('${s.action || "all"}'); document.getElementById('productGrid')?.scrollIntoView({behavior:'smooth', block:'start'});" style="min-width:100%; width:100%; cursor:pointer;" class="relative h-44 sm:h-52 bg-stone-900">\n            <img src="${s.image}" alt="${s.title || "إعلان"}" class="w-full h-full object-cover" />\n            ${s.title || s.badge ? `\n              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-4 text-white">\n                ${s.badge ? `<span style="display:inline-block;width:fit-content;font-size:10.5px;font-weight:900;background:#fbbf24;color:#1c1917;padding:3px 10px;border-radius:9999px;margin-bottom:4px;box-shadow:0 2px 8px rgba(0,0,0,0.25);">${s.badge}</span>` : ""}\n                ${s.title ? `<div class="text-sm sm:text-base font-extrabold">${s.title}</div>` : ""}\n              </div>\n            ` : ""}\n          </div>\n        `)).join(""), 
  dots.innerHTML = slides.length >= 2 ? slides.map(((_, i) => `<span data-dot="${i}" class="w-2 h-2 rounded-full ${0 === i ? "bg-amber-400" : "bg-white/50"}"></span>`)).join("") : "", 
  clearInterval(heroAutoSlideTimer)) : (bar.classList.add("hidden"), singleHero && singleHero.classList.remove("hidden"), 
  clearInterval(heroAutoSlideTimer)));
}

const _baseApplyStoreConfig = applyStoreConfig;

function renderCustomButtonsAndSections() {
  const cfg = state.storeConfig || {}, btns = Array.isArray(cfg.customButtons) && cfg.customButtons.length ? cfg.customButtons : DEFAULT_CUSTOM_BUTTONS, strip = document.getElementById("customButtonsStrip");
  strip && (strip.innerHTML = btns.map((b => `\n          <button type="button" onclick="handleCustomButton('${b.action}')" style="background:${b.bg || "#fff"}; color:${b.color || "#1c1917"};" class="px-4 py-2 rounded-2xl border border-stone-200 text-xs font-extrabold shadow-sm whitespace-nowrap transition">${b.label}</button>\n        `)).join(""));
  const deals = state.products.filter((p => Number(p.discount || 0) > 0 && !1 !== p.inStock)), fdSec = document.getElementById("flashDealsSection"), fdCar = document.getElementById("flashDealsCarousel");
  fdSec && fdCar && (deals.length ? (fdSec.classList.remove("hidden"), fdCar.innerHTML = deals.map((p => {
    const disc = Number(p.discount || 0), finalUsd = getDiscountedUsd(p);
    return `\n              <div onclick="openProductModal('${p.id}')" style="width:146px; min-width:146px; max-width:146px;" class="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm cursor-pointer flex flex-col">\n                <div style="height:126px; width:100%; overflow:hidden;" class="relative bg-stone-100">\n                  <img loading="lazy" decoding="async" src="${p.image}" alt="${p.name}" class="w-full h-full object-cover" />\n                  <span class="absolute top-1.5 left-1.5 bg-rose-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">-${disc}%</span>\n                </div>\n                <div class="p-2 space-y-1">\n                  <div class="text-[11px] font-extrabold text-stone-900 line-clamp-1">${p.name}</div>\n                  <div class="flex items-center justify-between gap-2 mt-1"><div class="text-xs font-extrabold text-stone-900">${"USD" === state.currency || tdIsGlobalProd(p) ? formatUsd(finalUsd) : formatSyp(finalUsd)}</div></div>\n                </div>\n              </div>\n            `;
  })).join("")) : fdSec.classList.add("hidden"));
  const featBox = document.getElementById("featuredProductsCarousel");
  if (featBox) {
    const items = state.products.filter((p => !1 !== p.inStock)).slice(0, 12);
    featBox.innerHTML = items.map((p => {
      const disc = Number(p.discount || 0), finalUsd = getDiscountedUsd(p);
      return `\n            <div onclick="openProductModal('${p.id}')" style="width:146px; min-width:146px; max-width:146px;" class="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm cursor-pointer flex flex-col">\n              <div style="position:relative;height:126px;width:100%;overflow:hidden;background:#f5f5f4;flex:none;">\n                <img loading="lazy" decoding="async" src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" />\n                ${disc > 0 ? `<span style="position:absolute;top:6px;left:6px;background:#e11d48;color:#fff;font-size:10px;font-weight:800;padding:2px 7px;border-radius:9999px;">-${disc}%</span>` : ""}\n              </div>\n              <div class="p-2 space-y-1">\n                <div style="font-size:9.5px;font-weight:800;color:${"global" === p.origin ? "#1d4ed8" : "#047857"};">${"global" === p.origin ? "🌍 عالمي" : "🏪 محلي"}</div>\n                <div class="text-[11px] font-extrabold text-stone-900 line-clamp-1">${p.name}</div>\n                <div class="flex items-center justify-between gap-2 mt-1"><div class="text-xs font-extrabold text-stone-900">${"USD" === state.currency || tdIsGlobalProd(p) ? formatUsd(finalUsd) : formatSyp(finalUsd)}</div></div>\n              </div>\n            </div>\n          `;
    })).join("");
  }
  const catGrid = document.getElementById("categoriesOverviewGrid");
  if (catGrid) {
    const cats = [ ...new Set(state.products.map((p => p.category)).filter(Boolean)) ];
    catGrid.innerHTML = cats.map((c => {
      const items = state.products.filter((p => p.category === c)), thumb = items[0]?.image || "";
      return `\n            <button type="button" onclick="activeCategory='${c}'; activeSubCategory='الكل'; wishlistFilterActive=false; renderShop(); document.getElementById('productGrid')?.scrollIntoView({behavior:'smooth'});" class="bg-white border border-stone-200 rounded-2xl p-2.5 flex items-center justify-between gap-2 shadow-sm text-right hover:shadow transition">\n              <div class="min-w-0">\n                <div class="text-xs font-extrabold text-stone-900 truncate">${c}</div>\n                <div class="text-[10px] text-stone-500 font-bold">${items.length} منتج</div>\n              </div>\n              ${thumb ? `<img src="${thumb}" alt="${c}" class="w-11 h-11 rounded-xl object-cover shrink-0 bg-stone-100" />` : ""}\n            </button>\n          `;
    })).join("");
  }
  const fwa = document.getElementById("floatingWaBtn");
  fwa && (fwa.href = `https://wa.me/${normalizeWhatsapp(state.whatsappNumber)}`);
}

applyStoreConfig = function() {
  _baseApplyStoreConfig(), renderHeroSlides(), tdSyncAllDeliveryEtas();
}, window.__setStoreFilter = function(cat, sub, opts) {
  try {
    window.tdInterest && window.tdInterest.trackCat(cat, sub);
  } catch (_) {}
  if (opts = opts || {}, window._dealsOnlyFilter = Boolean(opts.dealsOnly), wishlistFilterActive = Boolean(opts.wishlist), 
  activeCategory = cat || "الكل", activeSubCategory = sub || "الكل", opts.sort) {
    currentSortMode = opts.sort;
    const sEl = document.getElementById("sortSelect");
    sEl && (sEl.value = opts.sort);
  }
  renderShop(), "function" == typeof renderNoonDealsStrip && renderNoonDealsStrip(), 
  document.getElementById("tdFeedViewport") || window.scrollTo({
    top: 0,
    behavior: "auto"
  });
}, handleCustomButton = function(action) {
  if (action) {
    if ("deals" === action) {
      window._dealsOnlyFilter = !0, window._quickFilter = "deals", wishlistFilterActive = !1, 
      activeCategory = "الكل", activeSubCategory = "الكل";
      const s = document.getElementById("sortSelect");
      s && (s.value = "deals", currentSortMode = "deals"), renderShop();
    } else if ("newest" === action) {
      window._dealsOnlyFilter = !1, window._quickFilter = "newest", wishlistFilterActive = !1, 
      activeCategory = "الكل", activeSubCategory = "الكل";
      const s = document.getElementById("sortSelect");
      s && (s.value = "newest", currentSortMode = "newest"), renderShop();
    } else if ("all" === action || "الكل" === action) {
      window._dealsOnlyFilter = !1, window._quickFilter = "all", wishlistFilterActive = !1, 
      activeCategory = "الكل", activeSubCategory = "الكل", void 0 !== searchQuery && (searchQuery = "");
      const si = document.getElementById("searchInput");
      si && (si.value = "");
      const s = document.getElementById("sortSelect");
      s && (s.value = "newest", currentSortMode = "newest"), renderShop();
    } else action.startsWith("cat:") && (window._dealsOnlyFilter = !1, window._quickFilter = "all", 
    wishlistFilterActive = !1, activeCategory = action.slice(4), activeSubCategory = "الكل", 
    renderShop());
    document.getElementById("productGrid")?.scrollIntoView({
      behavior: "smooth"
    });
  }
}, renderShop = function() {
  if (window.__trendabWaitingCloud && (!state.products || !state.products.length)) {
    const g = document.getElementById("productGrid"), em = document.getElementById("emptyProducts"), ct = document.getElementById("productCountText");
    return em && em.classList.add("hidden"), ct && (ct.textContent = "جاري تحميل التشكيلة..."), 
    void (g && (g.innerHTML = [ 1, 2, 3, 4, 5, 6 ].map((() => '<div class="trendab-skel-card"><div class="trendab-skel-img"></div><div class="trendab-skel-line" style="width:72%"></div><div class="trendab-skel-line" style="width:45%"></div></div>')).join("")));
  }
  const mainBox = document.getElementById("categoryChips");
  mainBox && (mainBox.innerHTML = [ "الكل", "نسائي", "رجالي", "أطفال", "إلكترونيات", "منوعات وإلكترونيات" ].map((c => `\n          <button type="button" onclick="activeCategory='${c}'; activeSubCategory='الكل'; wishlistFilterActive=false; renderShop();" class="px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${activeCategory !== c || wishlistFilterActive ? "bg-white border border-stone-200 text-stone-700" : "theme-primary-bg bg-stone-900 text-white shadow-sm"}">${c}</button>\n        `)).join("") + `<button type="button" onclick="wishlistFilterActive=!wishlistFilterActive; renderShop();" class="px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${wishlistFilterActive ? "bg-rose-600 text-white shadow-sm" : "bg-white border border-stone-200 text-stone-700"}">❤️ المفضلة (${wishlistIds.size})</button>`);
  const subBox = document.getElementById("subCategoryChips");
  subBox && (subBox.innerHTML = [ "الكل", "بلوزات", "بناطيل", "بيجاما", "فساتين", "ساعات وإكسسوارات", "منوعات" ].map((s => `\n          <button type="button" onclick="activeSubCategory='${s}'; wishlistFilterActive=false; if('${s}'!=='الكل' && !state.products.some(x => (activeCategory==='الكل'||x.category===activeCategory) && x.subCategory==='${s}')) activeCategory='الكل'; renderShop();" class="px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition ${activeSubCategory === s ? "theme-accent-bg bg-amber-600 text-white" : "bg-white border border-stone-200 text-stone-600"}">${"الكل" === s ? "كل الأنواع" : s}</button>\n        `)).join(""));
  const grid = document.getElementById("productGrid"), empty = document.getElementById("emptyProducts"), q = (searchQuery || "").trim().toLowerCase();
  let filtered = state.products.filter((p => {
    const _hay = ((p.name || "") + " " + (p.subCategory || "") + " " + (p.desc || "")).toLowerCase(), matchCat = "الكل" === activeCategory || p.category === activeCategory || "إلكترونيات" === activeCategory && ("إلكترونيات" === p.subCategory || "ساعات وإلكترونيات" === p.subCategory || /(ساع|إلكترون|الكترون|سماع|موبايل|شاحن)/.test(_hay)), matchSub = "الكل" === activeSubCategory || p.subCategory === activeSubCategory || "أحذية وحقائب" === activeSubCategory && /(حقيب|شنط|حذاء|أحذي|سنيكرز|بوط|شوز)/.test(_hay) || "عطور وتجميل" === activeSubCategory && /(عطر|عطور|تجميل|مكياج|بشر|كريم|سيروم)/.test(_hay) || window.__subMatch && window.__subMatch(p, activeSubCategory), matchWish = !wishlistFilterActive && "wishlist" !== currentSortMode || wishlistIds.has(p.id), originText = "global" === p.origin ? "عالمي مستورد شي ان علي اكسبريس global" : "محلي سوري local", priceText = `${p.priceUsd} ${Math.round(p.priceUsd * (state.exchangeRate || 150))} دولار ليرة`, matchQ = !q || (p.name || "").toLowerCase().includes(q) || (p.brand || "").toLowerCase().includes(q) || (p.category || "").toLowerCase().includes(q) || (p.subCategory || "").toLowerCase().includes(q) || (p.desc || "").toLowerCase().includes(q) || (Array.isArray(p.colors) ? p.colors.join(" ").toLowerCase() : "").includes(q) || originText.includes(q) || priceText.includes(q) || getProductCode(p).toLowerCase().includes(q), matchStock = "instock" !== currentSortMode || !1 !== p.inStock, matchDealsOnly = "deals" !== currentSortMode && "discount" !== currentSortMode || Number(p.discount || 0) > 0, matchOrigin = "local" !== currentSortMode && "global" !== currentSortMode || "local" === currentSortMode && "global" !== p.origin || "global" === currentSortMode && "global" === p.origin;
    return matchCat && matchSub && matchWish && matchQ && matchStock && matchOrigin && matchDealsOnly;
  }));
  "price_asc" === currentSortMode ? filtered.sort(((a, b) => getDiscountedUsd(a) - getDiscountedUsd(b))) : "price_desc" === currentSortMode ? filtered.sort(((a, b) => getDiscountedUsd(b) - getDiscountedUsd(a))) : "deals" === currentSortMode || "discount" === currentSortMode ? filtered.sort(((a, b) => Number(b.discount || 0) - Number(a.discount || 0))) : "featured" === currentSortMode && window.tdInterest && window.tdInterest.getCount() >= 2 && (filtered = filtered.map(((p, idx) => ({
    p: p,
    sc: window.tdInterest.score(p, idx, filtered.length)
  }))).sort(((a, b) => b.sc - a.sc)).map((x => x.p)));
  const countLbl = document.getElementById("productsCountLabel");
  if (countLbl) {
    const _n = filtered.length;
    countLbl.textContent = 0 === _n ? "لا توجد منتجات" : 1 === _n ? "عرض منتج واحد" : 2 === _n ? "عرض منتجين" : _n <= 10 ? `عرض ${_n} منتجات` : `عرض ${_n} منتجاً`;
  }
  if (filtered.length) {
    empty?.classList.add("hidden");
    const _gridSig = JSON.stringify([ activeCategory, activeSubCategory, q, currentSortMode, wishlistFilterActive, state.currency, state.exchangeRate, filtered.map((p => [ p.id, p.name, p.priceUsd, p.discount, p.inStock, p.image, wishlistIds.has(p.id) ])) ]);
    !grid || grid.dataset.tdGridSig === _gridSig && grid.querySelector(".pc") || (grid.dataset.tdGridSig = _gridSig, 
    grid.innerHTML = filtered.map((p => {
      const isOut = !1 === p.inStock, disc = Number(p.discount || 0), finalUsd = getDiscountedUsd(p), liked = wishlistIds.has(p.id), disp = getDisplayPrice(finalUsd, p), primaryPrice = disp.primary, secondaryPrice = disp.secondary ? `<span class="text-[10px] text-stone-400 font-bold">${disp.secondary}</span>` : "", oldPriceHtml = disc > 0 ? `<span class="text-[11px] font-bold text-stone-500 line-through whitespace-nowrap">${"USD" === state.currency || tdIsGlobalProd(p) ? formatUsd(p.priceUsd) : formatSyp(p.priceUsd)}</span>` : "";
      return `\n              <div onclick="openProductModal('${p.id}')" class="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer flex flex-col">\n                <div class="relative aspect-[3/4] bg-stone-100 overflow-hidden" style="position:relative;width:100%;height:215px;overflow:hidden;flex:none;">\n                  <img loading="lazy" decoding="async" src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" class="w-full h-full object-cover ${isOut ? "opacity-60" : ""}" />\n                  <span class="absolute top-2 right-2 text-[10px] font-bold bg-stone-900/80 text-white px-2 py-0.5 rounded-full">${p.subCategory || p.category}</span>\n                  ${disc > 0 && !isOut ? `<span class="absolute top-2 left-2 text-[10px] font-extrabold bg-rose-600 text-white px-2 py-0.5 rounded-full shadow">-${disc}%</span>` : ""}\n                  <button type="button" onclick="toggleWishlist('${p.id}', event)" class="pc-wishlist-btn absolute top-2 left-2 z-20 rounded-full flex items-center justify-center" aria-label="${liked ? "إزالة من المفضلة" : "إضافة للمفضلة"}" aria-pressed="${liked ? "true" : "false"}"><svg class="pc-wishlist-heart-svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></button>\n                  <div class="absolute bottom-2 right-2">${getOriginBadgeHtml(p, !0)}</div>\n                  ${isOut ? '<div class="absolute inset-0 bg-stone-900/50 flex items-center justify-center"><span class="bg-red-600 text-white text-xs font-extrabold px-3 py-1 rounded-full shadow">نفذت الكمية</span></div>' : ""}\n                </div>\n                <div class="p-3 flex-1 flex flex-col justify-between space-y-2">\n                  <div>\n                    <div class="text-[10px] font-bold theme-accent-text text-amber-700">${p.brand ? p.brand : p.category || ""}</div>\n                    <h3 class="text-xs sm:text-sm font-extrabold text-stone-900 line-clamp-1 mt-0.5">${p.name}</h3>\n                  </div>\n                  <div>\n                    <div class="flex items-baseline flex-wrap gap-1">\n                      <span class="text-sm font-extrabold text-stone-900 whitespace-nowrap">${primaryPrice}</span>\n                      ${oldPriceHtml}\n                    </div>\n                    <div class="text-[11px] font-bold text-stone-500">${secondaryPrice}</div>\n                  </div>\n                </div>\n              </div>\n            `;
    })).join(""));
  } else {
    grid && (delete grid.dataset.tdGridSig, grid.innerHTML = ""), empty?.classList.remove("hidden");
    try {
      const sw = document.getElementById("emptySuggestionsWrap"), sg = document.getElementById("emptySuggestionsGrid"), pool = (state.products || []).filter((p => p && !1 !== p.inStock));
      if (sw && sg && pool.length) {
        const picks = [ ...pool ].sort((() => Math.random() - .5)).slice(0, 6);
        sg.innerHTML = picks.map((p => {
          const fUsd = "function" == typeof getDiscountedUsd ? getDiscountedUsd(p) : Number(p.priceUsd || 0), pr = "USD" === state.currency || tdIsGlobalProd(p) ? "function" == typeof formatUsd ? formatUsd(fUsd) : "$" + fUsd : "function" == typeof formatSyp ? formatSyp(fUsd) : fUsd + " ل.س";
          return `<div role="button" tabindex="0" onclick="openProductModal('${p.id}')" class="td-empty-sug-card" style="width:108px;flex-shrink:0;border-radius:12px;padding:5px;display:flex;flex-direction:column;gap:4px;cursor:pointer;text-align:right;box-shadow:0 1px 4px rgba(0,0,0,0.04);">\n                <div class="td-empty-sug-img" style="height:86px;width:100%;border-radius:8px;overflow:hidden;"><img src="${p.image}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" loading="lazy"></div>\n                <div class="td-empty-sug-title" style="font-size:10.5px;line-height:1.25;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${String(p.name || "").replace(/[&<>"]/g, (c => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;"
          }[c])))}</div>\n                <div class="td-price-main td-empty-sug-price">${pr}</div>\n              </div>`;
        })).join(""), sw.classList.remove("hidden");
      } else sw && sw.classList.add("hidden");
    } catch (_) {}
  }
  renderCustomButtonsAndSections(), renderHeroSlides();
  try {
    lucide.createIcons();
  } catch (e) {}
};

const _baseOpenModal = openProductModal;

function getMsgTs(m) {
  if (!m) return 1;
  if ("m_welcome" === m.id) return 0;
  if (m.ts) return Number(m.ts) || 1;
  if ("string" == typeof m.id && m.id.startsWith("m_")) {
    const n = Number(m.id.slice(2));
    if (!Number.isNaN(n) && n > 0) return n;
  }
  return 1;
}

openProductModal = function(id) {
  _baseOpenModal(id);
  const p = state.products.find((x => x.id === id));
  if (!p) return;
  const disp = getDisplayPrice(getDiscountedUsd(p), p), mp1 = document.getElementById("modalPricePrimary"), mp2 = document.getElementById("modalPriceSecondary"), mpOld = document.getElementById("modalPriceOldSyp");
  mp1 && (mp1.textContent = disp.primary), mp2 && (mp2.textContent = disp.secondary || ""), 
  mpOld && (mpOld.textContent = "");
  const catEl = document.getElementById("modalCategory");
  if (catEl) {
    const br = String(p.brand || "").trim();
    br ? (catEl.textContent = br, catEl.classList.remove("hidden"), catEl.style.display = "inline-flex") : (catEl.textContent = "", 
    catEl.classList.add("hidden"), catEl.style.display = "none");
  }
  tdSyncAllDeliveryEtas();
  const colorsWrap = document.getElementById("modalColorsWrap"), colorsBox = document.getElementById("modalColors"), colors = Array.isArray(p.colors) && p.colors.length ? p.colors.flatMap((c => String(c || "").split(/[,،]+/).map((s => s.trim())).filter(Boolean))) : [], _updateVarStock = function(col) {
    let vb = document.getElementById("tdVariantStockBadge");
    const vs = p && p.variantStock && "object" == typeof p.variantStock ? p.variantStock : null, addBtn = document.getElementById("modalAddToCartBtn");
    if (!vs || !(col in vs)) return vb && (vb.classList.add("hidden"), vb.textContent = ""), 
    void (addBtn && !1 !== p.inStock && (addBtn.disabled = !1));
    const qty = Math.max(0, parseInt(vs[col], 10) || 0);
    !vb && colorsWrap && (vb = document.createElement("div"), vb.id = "tdVariantStockBadge", 
    vb.style.cssText = "margin-top:6px;font-size:11.5px;font-weight:800;", colorsWrap.appendChild(vb)), 
    vb && (vb.classList.remove("hidden"), vb.style.color = qty > 0 ? "var(--brand-primary,#047857)" : "#dc2626", 
    vb.textContent = qty > 0 ? "✓ متوفر " + qty + " قطعة من هذا اللون" : "✕ نفد هذا اللون حالياً"), 
    addBtn && (addBtn.disabled = !1 === p.inStock || qty <= 0);
  };
  window.tdUpdateModalColorLabel = function(name) {
    var lbl = document.getElementById("tdModalColorLabel");
    if (lbl) if (name) {
      var safe = String(name).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      lbl.innerHTML = 'اللون / الشكل: <span style="color:var(--brand-primary,#0f766e);font-weight:800;">' + safe + "</span>";
    } else lbl.textContent = "اختر اللون / الشكل:";
  }, window.tdApplyColorSwatchUI = function(box, active) {
    box && box.querySelectorAll("[data-color]").forEach((function(b) {
      var act = b.getAttribute("data-color") === active;
      if ("1" === b.getAttribute("data-has-img")) {
        b.style.borderColor = act ? "var(--brand-primary,#0f766e)" : "#e7e5e4", b.style.background = act ? "var(--brand-primary-soft,#f0fdfa)" : "#ffffff", 
        b.style.boxShadow = act ? "0 0 0 2px var(--brand-primary-border,rgba(15,118,110,0.22))" : "none";
        var cap = b.querySelector(".td-swatch-cap");
        cap && (cap.style.color = act ? "#0f766e" : "#44403c", cap.style.fontWeight = act ? "800" : "600");
      } else b.className = "px-3 py-1.5 rounded-xl text-xs font-bold border transition " + (act ? "theme-primary-bg bg-stone-900 text-white border-stone-900" : "bg-stone-50 text-stone-700 border-stone-200");
    }));
  }, window.tdSwitchGalleryToColor = function(prod, colorName) {
    if (prod && colorName) {
      var targetUrl = (prod.colorImages || {})[colorName] || "";
      if (!targetUrl && Array.isArray(prod.colors)) {
        var f = prod.colors.find((function(x) {
          return x && "object" == typeof x && (x.name === colorName || x.label === colorName) && x.image;
        }));
        f && (targetUrl = f.image);
      }
      if (targetUrl) {
        var trk = document.getElementById("modalGalleryTrack");
        if (trk) {
          var ims = Array.from(trk.querySelectorAll("img")), idx = ims.findIndex((function(im) {
            return im.getAttribute("src") === targetUrl || im.src === targetUrl;
          }));
          idx >= 0 && "function" == typeof window._modalSetImg ? window._modalSetImg(idx) : ims[0] && (ims[0].src = targetUrl, 
          "function" == typeof window._modalSetImg && window._modalSetImg(0));
        }
      }
    }
  }, colorsWrap && colorsBox && colors.length ? (colorsWrap.classList.remove("hidden"), 
  selectedModalColor = window.selectedModalColor = colors[0], colorsBox.innerHTML = colors.map((c => {
    const cImg = p.colorImages && p.colorImages[c] || "", safeC = String(c).replace(/"/g, "&quot;");
    return cImg ? `\n          <button type="button" data-color="${safeC}" data-has-img="1" title="${safeC}" style="width:62px;padding:3px;border-radius:12px;border:2px solid #e7e5e4;background:#fff;display:inline-flex;flex-direction:column;align-items:center;gap:3px;transition:all .15s ease;flex-shrink:0;cursor:pointer;"><img src="${cImg}" alt="${safeC}" style="width:52px;height:52px;border-radius:8px;object-fit:cover;display:block;background:#f5f5f4;" /><span class="td-swatch-cap" style="font-size:10px;line-height:1.15;max-width:56px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#44403c;">${c}</span></button>\n        ` : `\n          <button type="button" data-color="${safeC}" data-has-img="0" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition bg-stone-50 text-stone-700 border-stone-200"><span>${c}</span></button>\n        `;
  })).join(""), window.tdUpdateModalColorLabel(selectedModalColor), window.tdApplyColorSwatchUI(colorsBox, selectedModalColor), 
  _updateVarStock(selectedModalColor), setTimeout((function() {
    window.tdSwitchGalleryToColor(p, selectedModalColor);
  }), 30), colorsBox.querySelectorAll("[data-color]").forEach((btn => {
    btn.addEventListener("click", (() => {
      selectedModalColor = window.selectedModalColor = btn.dataset.color, _updateVarStock(selectedModalColor), 
      window.tdUpdateModalColorLabel(selectedModalColor), window.tdApplyColorSwatchUI(colorsBox, selectedModalColor), 
      window.tdSwitchGalleryToColor(p, selectedModalColor);
    }));
  }))) : colorsWrap && (colorsWrap.classList.add("hidden"), selectedModalColor = window.selectedModalColor = "", 
  window.tdUpdateModalColorLabel(""));
}, addToCart = function(product, size) {
  if (!product || !1 === product.inStock) return void showToast("عذراً، هذا المنتج غير متوفر حالياً");
  try {
    window.tdInterest && window.tdInterest.trackProd(product, 6);
  } catch (_) {}
  let chosenColor = "";
  try {
    const pm = document.getElementById("productModal");
    if (pm && !pm.classList.contains("hidden")) {
      const actSw = document.querySelector("#modalColors button.theme-primary-bg");
      actSw && (chosenColor = (actSw.getAttribute("data-color") || "").trim());
    }
  } catch (_) {}
  chosenColor || (chosenColor = String(void 0 !== window.selectedModalColor && window.selectedModalColor || void 0 !== selectedModalColor && selectedModalColor || "").trim());
  const chosenImg = ("function" == typeof window.tdResolveVariantImage ? window.tdResolveVariantImage(product, chosenColor) : product.image) || product.image, sizeLabel = chosenColor ? `${size} • ${chosenColor}` : size, finalUsd = getDiscountedUsd(product), existing = state.cart.find((c => c.productId === product.id && c.size === sizeLabel && (c.image || "") === (chosenImg || "")));
  existing ? (existing.qty += 1, chosenImg && (existing.image = chosenImg), chosenColor && (existing.color = chosenColor)) : state.cart.push({
    id: "c_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
    productId: product.id,
    code: getProductCode(product),
    name: product.name,
    size: sizeLabel,
    color: chosenColor,
    priceUsd: finalUsd,
    image: chosenImg,
    qty: 1,
    selected: !0,
    origin: product.origin || (product.isGlobal || product.imported ? "global" : "local")
  }), saveState(), updateBadges(), showToast("تمت الإضافة إلى السلة");
}, pushMessageToCloud = async function(msgObj) {
  if (!CLOUD_DB_URL || !msgObj || !msgObj.id) return;
  const baseUrl = CLOUD_DB_URL.replace(/\/+$/, ""), cleanMsg = {
    ...msgObj,
    ts: msgObj.ts || Date.now()
  };
  cleanMsg.productCard && cleanMsg.productCard.image && cleanMsg.productCard.image.startsWith("data:") && (cleanMsg.productCard = {
    ...cleanMsg.productCard,
    image: ""
  }), cleanMsg.orderData && Array.isArray(cleanMsg.orderData.items) && (cleanMsg.orderData = {
    ...cleanMsg.orderData,
    items: cleanMsg.orderData.items.map((it => ({
      ...it,
      image: it.image && it.image.startsWith("data:") ? "" : it.image || ""
    })))
  });
  try {
    await fetch(baseUrl + "/chats/" + encodeURIComponent(window.BUSHRA_CLIENT_ID || "c_temp") + "/messages/" + encodeURIComponent(cleanMsg.id) + ".json", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(cleanMsg)
    });
  } catch (e) {}
};

const _baseRenderMessages = renderMessages;

function applyCloudMessagesData(mData) {
  if (!mData || "object" != typeof mData) return;
  const cloudMsgs = Object.values(mData).filter(Boolean), existingIds = new Set(state.messages.map((m => m.id)));
  let added = !1;
  cloudMsgs.forEach((m => {
    m && m.id && !existingIds.has(m.id) && (state.messages.push(m), existingIds.add(m.id), 
    added = !0);
  })), added && (saveState(), updateBadges(), "messages" === activeTab && renderMessages());
}

function applyCloudStoreData(data) {
  data && "object" == typeof data && (window._cloudStoreLoaded = !0, Array.isArray(data.products) && data.products.length && (state.products = data.products), 
  data.exchangeRate && (state.exchangeRate = Number(data.exchangeRate) || state.exchangeRate), 
  data.whatsappNumber && (state.whatsappNumber = data.whatsappNumber), data.facebookUrl && (state.facebookUrl = data.facebookUrl), 
  data.storeConfig && (state.storeConfig = {
    ...state.storeConfig || {},
    ...data.storeConfig
  }), saveState(), applyStoreConfig(), syncHeaderLinks(), window.__tdSafeRenderShop(renderShop), 
  "cart" === activeTab && renderCart());
}

function applyCloudConfigData(cfg) {
  /[?&]preview=draft\b/.test(location.search) || cfg && "object" == typeof cfg && (window._cloudStoreLoaded = !0, 
  cfg.exchangeRate && (state.exchangeRate = Number(cfg.exchangeRate) || state.exchangeRate), 
  cfg.whatsappNumber && (state.whatsappNumber = cfg.whatsappNumber), cfg.facebookUrl && (state.facebookUrl = cfg.facebookUrl), 
  state.storeConfig = {
    ...state.storeConfig || {},
    ...cfg
  }, saveState(), applyStoreConfig(), syncHeaderLinks(), window.__tdSafeRenderShop(renderShop), 
  "cart" === activeTab && renderCart());
}

async function syncStoreConfigFromCloud() {
  if (!CLOUD_DB_URL) return;
  const baseUrl = CLOUD_DB_URL.replace(/\/+$/, "");
  try {
    const res = await fetch(`${baseUrl}/storeConfig.json?t=${Date.now()}`, {
      cache: "no-store"
    });
    res.ok && applyCloudConfigData(await res.json());
  } catch (e) {}
}

renderMessages = function() {
  let seenWelcome = !1;
  state.messages = state.messages.filter((m => {
    if (!m) return !1;
    if ("m_welcome" === m.id) {
      if (seenWelcome) return !1;
      seenWelcome = !0, m.ts = 0;
    }
    return !0;
  })), state.messages.forEach((m => {
    if (m.productCard && !m.productCard.image) {
      const found = state.products.find((p => p.id === m.productCard.id));
      found && (m.productCard.image = found.image);
    }
    m.orderData && Array.isArray(m.orderData.items) && m.orderData.items.forEach((it => {
      if (!it.image) {
        const found = state.products.find((p => p.id === it.productId));
        found && (it.image = found.image);
      }
    }));
  })), state.messages.sort(((a, b) => getMsgTs(a) - getMsgTs(b))), _baseRenderMessages();
}, window.__tdSafeRenderShop = function(fn) {
  try {
    var st = window.state || state, sig = JSON.stringify([ (st.products || []).map((function(x) {
      return [ x.id, x.name, x.priceUsd, x.discount, x.category, x.image, x.soldOut, x.stock ];
    })), st.exchangeRate, st.currency ]), painted = !!document.querySelector("#productGrid .pc");
    if (painted && sig === window.__tdLastShopSig) return;
    window.__tdLastShopSig = sig;
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    fn(), painted && y > 0 && requestAnimationFrame((function() {
      try {
        window.scrollTo(0, y);
      } catch (_) {}
    }));
  } catch (e) {
    try {
      fn();
    } catch (_) {}
  }
}, syncFromCloud = async function() {
  if (!CLOUD_DB_URL) return;
  const baseUrl = CLOUD_DB_URL.replace(/\/+$/, "");
  try {
    const res = await fetch(`${baseUrl}/store.json?t=${Date.now()}`, {
      cache: "no-store"
    });
    res.ok && applyCloudStoreData(await res.json());
  } catch (e) {}
};

let _isSyncingMsgs = !1;

syncMessagesFromCloud = async function() {
  if (!CLOUD_DB_URL || _isSyncingMsgs) return;
  _isSyncingMsgs = !0;
  const baseUrl = CLOUD_DB_URL.replace(/\/+$/, ""), statusEl = document.getElementById("chatLiveStatus");
  try {
    const ctrl = "undefined" != typeof AbortController ? new AbortController : null, tmr = ctrl ? setTimeout((() => ctrl.abort()), 6e3) : null, res = await fetch(`${baseUrl}/chats/${encodeURIComponent(window.BUSHRA_CLIENT_ID || "c_temp")}/messages.json?t=${Date.now()}`, {
      cache: "no-store",
      signal: ctrl ? ctrl.signal : void 0
    });
    tmr && clearTimeout(tmr), res.ok && (applyCloudMessagesData(await res.json()), statusEl && (statusEl.textContent = `🟢 متصل (${state.messages.length})`));
  } catch (e) {
    statusEl && (statusEl.textContent = "🟡 بانتظار الشبكة...");
  } finally {
    _isSyncingMsgs = !1;
  }
};

let custNotifications = readLocalArraySafe005("bushra_notifs_v1"), lastNotifId = localStorage.getItem("bushra_last_notif_id") || "", activePushNotifProductId = "";

function renderNotifList() {
  const list = document.getElementById("custNotifList");
  list && (custNotifications.length ? list.innerHTML = custNotifications.map((n => `\n        <div onclick="document.getElementById('custNotifModal').classList.add('hidden'); document.getElementById('custNotifModal').classList.remove('flex'); if('${String(n.productId || "").replace(/[^\w-]/g, "")}') openProductModal('${n.productId || ""}');" class="flex items-center gap-2.5 p-2.5 rounded-2xl border border-stone-200 bg-stone-50 cursor-pointer">\n          ${n.image ? `<img src="${__esc(n.image)}" alt="" class="w-11 h-11 rounded-xl object-cover shrink-0" />` : '<div class="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">🔔</div>'}\n          <div class="min-w-0 flex-1">\n            <div class="text-xs font-extrabold text-stone-900 truncate">${__esc(n.title || "إشعار المتجر")}</div>\n            <div class="text-[11px] text-stone-600 line-clamp-2">${__esc(n.body || "")}</div>\n            <div class="text-[10px] text-stone-400 mt-0.5">${__esc(n.time || "")}</div>\n          </div>\n        </div>\n      `)).join("") : list.innerHTML = '<div class="text-center text-xs text-stone-400 py-6">لا توجد إشعارات حالياً</div>');
}

function showInAppPushNotif(n) {
  if (!n || !n.id || n.id === lastNotifId) return;
  lastNotifId = n.id;
  try {
    localStorage.setItem("bushra_last_notif_id", lastNotifId);
  } catch (e) {}
  let imgSrc = n.image || "";
  if (!imgSrc && n.productId) {
    const p = state.products.find((x => x.id === n.productId));
    p && (imgSrc = p.image || "");
  }
  const _cleanT = String(n.title || "TrendAB").replace(/bushra\s*online|بشرى\s*أون\s*لاين/gi, "TrendAB").trim(), _cleanB = String(n.body || "").replace(/bushra\s*online|بشرى\s*أون\s*لاين/gi, "TrendAB").trim(), savedN = {
    ...n,
    title: _cleanT,
    body: _cleanB,
    image: imgSrc
  };
  if (!custNotifications.some((x => x.id === savedN.id))) {
    custNotifications.unshift(savedN);
    const _cutoff = Date.now() - 12096e5;
    custNotifications = custNotifications.filter((x => !x.ts || Number(x.ts) >= _cutoff)).slice(0, 10);
    try {
      localStorage.setItem("bushra_notifs_v1", JSON.stringify(custNotifications));
    } catch (e) {}
  }
  document.getElementById("custNotifDot")?.classList.remove("hidden"), document.getElementById("pushNotifBanner"), 
  document.getElementById("pushNotifImg");
  try {
    window.TrendABAndroid ? "function" == typeof window.TrendABAndroid.markNotifSeen && window.TrendABAndroid.markNotifSeen(String(savedN.id || "")) : "Notification" in window && "granted" === Notification.permission && new Notification(savedN.title || "TrendAB", {
      body: savedN.body || ""
    });
  } catch (e) {}
}

async function syncLatestNotifFromCloud() {
  if (!CLOUD_DB_URL) return;
  const baseUrl = CLOUD_DB_URL.replace(/\/+$/, "");
  try {
    const res = await fetch(`${baseUrl}/notifications/latest.json?t=${Date.now()}`, {
      cache: "no-store"
    });
    if (res.ok) {
      const n = await res.json();
      n && n.id && showInAppPushNotif(n);
    }
  } catch (e) {}
}

document.getElementById("pushNotifCloseBtn")?.addEventListener("click", (() => document.getElementById("pushNotifBanner")?.classList.add("hidden"))), 
document.getElementById("pushNotifOpenBtn")?.addEventListener("click", (() => {
  document.getElementById("pushNotifBanner")?.classList.add("hidden"), activePushNotifProductId && openProductModal(activePushNotifProductId);
})), document.getElementById("custNotifBellBtn")?.addEventListener("click", (() => {
  document.getElementById("custNotifDot")?.classList.add("hidden"), renderNotifList();
  const m = document.getElementById("custNotifModal");
  m?.classList.remove("hidden"), m?.classList.add("flex");
})), document.getElementById("clearCustNotifsBtn")?.addEventListener("click", (() => {
  custNotifications = [];
  try {
    localStorage.removeItem("bushra_notifs_v1");
  } catch (e) {}
  document.getElementById("custNotifDot")?.classList.add("hidden"), renderNotifList(), 
  "function" == typeof showToast && showToast("تم مسح الإشعارات");
})), document.getElementById("closeCustNotifModal")?.addEventListener("click", (() => {
  const m = document.getElementById("custNotifModal");
  m?.classList.add("hidden"), m?.classList.remove("flex");
})), document.getElementById("enableNativeNotifBtn")?.addEventListener("click", (async () => {
  window.TrendABAndroid && "function" == typeof window.TrendABAndroid.openNotificationSettings ? window.TrendABAndroid.openNotificationSettings() : "Notification" in window ? showToast("granted" === await Notification.requestPermission() ? "تم تفعيل إشعارات الهاتف بنجاح!" : "تم تفعيل التنبيهات داخل التطبيق") : showToast("التنبيهات تعمل داخل التطبيق مباشرة");
}));

let aiHistory = [ {
  role: "bot",
  text: "أهلاً بك! أنا تريند من TrendAB، رفيقك بالتسوق 😊 شو عبالك اليوم؟ خبرني عن أي قطعة ببالك أو الميزانية وبفرجيك أحلى الخيارات!",
  actions: [ {
    label: "💬 دردشة المتجر",
    fn: "window.closeAiAssistModal(); switchTab('messages');"
  }, {
    label: "🟢 واتساب",
    fn: "window.open('https://wa.me/' + normalizeWhatsapp(state.whatsappNumber), '_blank', 'noopener,noreferrer');"
  } ]
} ];

function normAr(str) {
  return String(str || "").toLowerCase().replace(/[\u064B-\u065F\u0670]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[؟?!.,،:؛]/g, " ").replace(/\s+/g, " ").trim();
}

function renderAiChat() {
  const box = document.getElementById("aiChatBox");
  box && (box.innerHTML = aiHistory.map((item => {
    if (item.isThinking) return '\n            <div class="flex justify-end">\n              <div class="rounded-2xl px-4 py-3 bg-white border border-stone-200 shadow-sm flex items-center gap-1.5">\n                <span class="ai-dot"></span><span class="ai-dot"></span><span class="ai-dot"></span>\n              </div>\n            </div>\n          ';
    const isUser = "user" === item.role, cardsHtml = (item.products || []).map((p => {
      const finalUsd = getDiscountedUsd(p);
      return `\n            <div onclick="window.closeAiAssistModal(); openProductModal('${String(p.id).replace(/[^\w-]/g, "")}');" class="mt-2 flex items-center gap-2 p-2 rounded-xl bg-stone-50 border border-stone-200 cursor-pointer">\n              <img src="${__esc(p.image)}" alt="" class="w-11 h-11 rounded-lg object-cover shrink-0" />\n              <div class="min-w-0 flex-1">\n                <div class="text-xs font-extrabold text-stone-900 truncate">${__esc(p.name)}</div>\n                <div class="text-[10px] text-stone-500">${tdIsGlobalProd(p) ? "🌍 عالمي" : "🏪 محلي"} • ${tdIsGlobalProd(p) ? formatUsd(finalUsd) : `${formatSyp(finalUsd)} (${formatUsd(finalUsd)})`}</div>\n              </div>\n              <span class="text-[10px] font-extrabold text-amber-700">عرض ←</span>\n            </div>\n          `;
    })).join(""), actionsHtml = (item.actions || []).length ? `\n          <div class="mt-2 flex flex-wrap gap-1.5">\n            ${item.actions.map((a => `<button type="button" onclick="${a.fn}" class="px-2.5 py-1.5 rounded-xl bg-stone-900 text-amber-300 text-[11px] font-extrabold shadow-sm">${a.label}</button>`)).join("")}\n          </div>\n        ` : "";
    return `\n          <div class="flex ${isUser ? "justify-start" : "justify-end"}">\n            <div class="max-w-[88%] rounded-2xl px-3 py-2 text-xs shadow-sm ${isUser ? "theme-primary-bg bg-stone-900 text-white" : "bg-white border border-stone-200 text-stone-800"}">\n              <p class="leading-relaxed whitespace-pre-line">${__esc(item.text || "").replace(/\*\*(.*?)\*\*/g, "<b>$1</b>").replace(/\*\*/g, "")}</p>\n              ${cardsHtml}\n              ${actionsHtml}\n            </div>\n          </div>\n        `;
  })).join(""), box.scrollTop = box.scrollHeight);
}

window._lastAiProducts = [], window.openAiAssistModal = function() {
  renderAiChat();
  const m = document.getElementById("aiAssistModal");
  m && (m.style.display = "flex");
}, window.closeAiAssistModal = function() {
  const m = document.getElementById("aiAssistModal");
  m && (m.style.display = "none");
}, window.askAiAssistant = async function(queryText) {
  const q = (queryText || "").trim();
  if (!q) return;
  aiHistory = aiHistory.filter((x => !x.isThinking)), aiHistory.push({
    role: "user",
    text: q
  }), aiHistory.push({
    role: "bot",
    isThinking: !0
  }), renderAiChat();
  try {
    const proxy = ((state.storeConfig || {}).aiProxyUrl || "https://trendab-ai.trendab-store.workers.dev").trim();
    if (proxy && !1 !== navigator.onLine) {
      const _allInStock = (state.products || []).filter((p => p && !1 !== p.inStock)), stock = (/ارخص|أرخص|رخيص|اقل سعر|أقل سعر/.test(q) ? _allInStock.slice().sort(((a, b) => getDiscountedUsd(a) - getDiscountedUsd(b))) : _allInStock).slice(0, 35).map((p => ({
        id: p.id,
        name: p.name,
        category: p.category,
        sub: p.subCategory,
        priceUsd: Number(getDiscountedUsd(p).toFixed(2)),
        discount: p.discount || 0,
        sizes: p.sizes || [],
        colors: p.colors || [],
        origin: p.origin || "local",
        brand: p.brand || "",
        desc: (p.desc || "").slice(0, 70)
      }))), hist = aiHistory.filter((x => !x.isThinking && x.text)).slice(-9, -1).map((x => ({
        role: "user" === x.role ? "user" : "model",
        text: x.text
      }))), ctrl = new AbortController, tmr = setTimeout((() => ctrl.abort()), 22e3);
      try {
        const res = await fetch(proxy, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          signal: ctrl.signal,
          body: JSON.stringify((() => {
            const rate = Number(state.exchangeRate) || 150;
            let msgToAi = q, currLabel = String(state.currency || "ل.س");
            if (rate > 0 && rate < 1e3) {
              const oldRate = Math.round(100 * rate);
              currLabel += ` (عملة جديدة: 1$ = ${rate} ل.س جديدة = ${oldRate} ل.س قديمة؛ كل 100 قديم = 1 جديد. إذا ذكر الزبون مبلغاً بالألوف مثل 100 ألف أو 150 ألف فالمقصود العملة القديمة)`;
              const qClean = q.replace(/[٠-٩]/g, (d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/,/g, ""), alfMatch = qClean.match(/(\d+(?:\.\d+)?)\s*(?:الف|ألف|الاف|آلاف|k\b)/i), rawNums = [ ...qClean.matchAll(/\b(\d{5,9})\b/g) ].map((m => Number(m[1])));
              let oldSyp = 0;
              if (alfMatch ? oldSyp = Math.round(1e3 * Number(alfMatch[1])) : rawNums.length && (oldSyp = rawNums[0]), 
              oldSyp >= 1e4) {
                const newSyp = Math.round(oldSyp / 100), usdVal = (newSyp / rate).toFixed(2);
                msgToAi += `\n[تحويل تلقائي للعملة: الزبون ذكر ${oldSyp} ل.س قديمة = ${newSyp} ل.س جديدة = $${usdVal} (بسعر صرف ${rate} ل.س جديدة للدولار أي ${oldRate} ل.س قديمة للدولار). رشّح له منتجات تناسب $${usdVal} أو ${newSyp} ل.س جديدة واذكر السعر بوضوح]`;
              }
            }
            const proCfg = state.storeConfig && state.storeConfig.proCfg || {}, proSet = state.storeConfig && state.storeConfig.proSettings || {}, liveDeliv = tdGetLiveDeliveryEta(), govEtaObj = Object.assign({}, proSet.govEtas && "object" == typeof proSet.govEtas ? proSet.govEtas : {}, proCfg.govEta && "object" == typeof proCfg.govEta ? proCfg.govEta : {}), etaPairs = Object.entries(govEtaObj).filter((([k, v]) => v && String(v).trim())).map((([k, v]) => k + ": " + v)).join("، ");
            return msgToAi += `\n[إعدادات التوصيل الحية الحالية للمتجر: ${liveDeliv}${etaPairs ? " | تفصيل المحافظات: " + etaPairs : ""}. اعتمد هذه المدة بالضبط عند الإجابة عن أي سؤال حول الشحن أو التوصيل]`, 
            {
              message: msgToAi,
              history: hist,
              catalog: stock,
              brand: "TrendAB",
              rate: state.exchangeRate,
              currency: currLabel,
              deliveryText: liveDeliv,
              govEta: govEtaObj,
              memory: {}
            };
          })())
        });
        if (clearTimeout(tmr), res.ok) {
          const data = await res.json();
          if (data && data.reply) {
            let rawRep = String(data.reply).trim(), rawIds = Array.isArray(data.productIds) ? data.productIds : [];
            if (rawRep.startsWith("{") && /"reply"\s*:/.test(rawRep)) try {
              const j = JSON.parse(rawRep);
              j && j.reply && (rawRep = String(j.reply), Array.isArray(j.productIds) && (rawIds = j.productIds));
            } catch (_) {
              const rm = rawRep.match(/"reply"\s*:\s*"([\s\S]*?)"\s*(?:,\s*"productIds"|\}\s*$)/), im = rawRep.match(/"productIds"\s*:\s*\[([\s\S]*?)\]/);
              rm && (rawRep = rm[1].replace(/\\n/g, "\n").replace(/\\"/g, '"').replace(/\\\\/g, "\\"), 
              im && !rawIds.length && (rawIds = [ ...im[1].matchAll(/"([^"]+)"/g) ].map((x => x[1]))));
            }
            const matchedProds = rawIds.map((id => (state.products || []).find((p => p.id === id)))).filter(Boolean).slice(0, 4);
            aiHistory = aiHistory.filter((x => !x.isThinking));
            const replyTxt = rawRep.slice(0, 1500), contactActions = /(تواصل|واتس|فيس|دردش|ادار|إدار|حكيني|اكلم|رسائل|شكوى|استفسار|صفح|رقم|اتصال)/.test(q + " " + replyTxt) ? [ {
              label: "💬 دردشة المتجر",
              fn: "window.closeAiAssistModal(); switchTab('messages');"
            }, {
              label: "🟢 واتساب المتجر",
              fn: "window.open('https://wa.me/' + normalizeWhatsapp(state.whatsappNumber), '_blank', 'noopener,noreferrer');"
            }, {
              label: "🔵 صفحة فيسبوك",
              fn: "window.open(state.facebookUrl || 'https://facebook.com', '_blank', 'noopener,noreferrer');"
            } ] : [];
            return aiHistory.push({
              role: "bot",
              text: replyTxt,
              products: matchedProds,
              actions: contactActions
            }), matchedProds.length && (window._lastAiProducts = matchedProds), void renderAiChat();
          }
        }
      } finally {
        clearTimeout(tmr);
      }
    }
  } catch (e) {
    console.warn("AI proxy fallback:", e);
  }
  const ql = normAr(q);
  let reply = "", matched = [], actions = [];
  const numMatches = [ ...q.matchAll(/(\d+(?:\.\d+)?)/g) ].map((m => Number(m[1]))), numMatch = numMatches.length ? [ null, numMatches[0] ] : null, inStockProds = (state.products || []).filter((p => p && !1 !== p.inStock)), describeProduct = p => {
    const fUsd = getDiscountedUsd(p), sizesTxt = Array.isArray(p.sizes) && p.sizes.length ? p.sizes.join("، ") : "مقاس موحد", colorsTxt = Array.isArray(p.colors) && p.colors.length ? p.colors.join("، ") : "حسب الصورة", originTxt = "global" === p.origin ? "عالمي مستورد 🌍" : "محلي جاهز للشحن 🏪", discTxt = Number(p.discount || 0) > 0 ? ` (خصم ${p.discount}%)` : "", stockTxt = !1 === p.inStock ? " [نفذت الكمية]" : "";
    return `• ${p.name}${stockTxt}: ${tdIsGlobalProd(p) ? `${formatUsd(fUsd)} (عالمي بالدولار فقط)` : `${formatSyp(fUsd)} (${formatUsd(fUsd)})`}${discTxt}\n  المقاسات: ${sizesTxt} | الألوان: ${colorsTxt} | ${originTxt}`;
  }, stopWords = new Set([ "بدي", "ابغى", "اريد", "في", "من", "على", "عن", "شو", "عندكم", "هل", "ممكن", "ايش", "قديش", "كم", "سعر", "سعرو", "سعره", "مقاس", "مقاسو", "مقاسات", "الوان", "الوانو", "لون", "تفاصيل", "مواصفات", "متوفر", "عندي", "لي", "لو", "سمحت", "موجود", "بكم", "وريني", "فرجيني", "اعطيني", "ابعتلي" ]), qWords = ql.split(/\s+/).filter((w => w.length > 1 && !stopWords.has(w))).map((w => w.replace(/^ال/, ""))), scoredProds = (state.products || []).map((p => {
    if (!p) return {
      p: p,
      score: 0
    };
    const hay = normAr(`${p.name || ""} ${p.category || ""} ${p.subCategory || ""} ${p.brand || ""} ${p.desc || ""} ${(p.colors || []).join(" ")} ${(p.sizes || []).join(" ")} ${Array.isArray(p.specs) ? p.specs.join(" ") : p.specs || ""} ${getProductCode(p)}`);
    let score = 0;
    return qWords.forEach((w => {
      normAr(p.name).includes(w) || window.__bilingualMatchesText && window.__bilingualMatchesText(p.name + " " + (p.brand || ""), w) ? score += 5 : normAr(p.category + " " + p.subCategory).includes(w) ? score += 3 : hay.includes(w) ? score += 2 : w.length > 3 && hay.includes(w.slice(0, -1)) && (score += 1);
    })), {
      p: p,
      score: score
    };
  })).filter((x => x.score > 0)).sort(((a, b) => b.score - a.score)), isOffTopicPersonal = /(اسمك الحقيقي|عمرك|متزوج|عازب|وين ساكن|من وين انت|بتحب|تحبني|حبيبي|نكته|قصه|شعر|اغنيه|سياسه|انتخابات|رئيس|دين|فتوى|طقس|درجه الحراره|مباراه|كره قدم|برشلونه|ريال مدريد|برمجه|كود برمجي|واجب مدرسي|امتحان|تاريخ ميلاد|جنسيتك|راتبك|من صممك|من برمجك)/.test(ql), isFollowUpAttr = /^(قديش سعرو|قديش سعره|كم سعرو|كم سعره|شو مقاساتو|شو مقاسو|شو الوانو|شو لونو|متوفر|موجود|تفاصيلو|مواصفاتو|شو نوعو)/.test(ql) || 0 === qWords.length && /(سعرو|سعره|مقاسو|مقاسات|الوانو|لونو|متوفر|تفاصيل)/.test(ql);
  if (isOffTopicPersonal && 0 === scoredProds.length) reply = "أعتذر منك بلطف، أنا المساعد الذكي الخاص بمتجر TrendAB فقط 🛍️ لا أجيب عن الأسئلة الشخصية أو الخارجة عن نطاق المتجر.\nيسعدني جداً مساعدتك في المنتجات، الأسعار، المقاسات، العروض، أو طريقة الطلب!", 
  actions = [ {
    label: "🛍️ تصفح المنتجات",
    fn: "window.closeAiAssistModal(); activeCategory='الكل'; renderShop();"
  }, {
    label: "🔥 عروض اليوم",
    fn: "askAiAssistant('التخفيضات 🏷️')"
  } ]; else if (isFollowUpAttr && window._lastAiProducts && window._lastAiProducts.length > 0) matched = window._lastAiProducts.slice(0, 2), 
  reply = `إليك التفاصيل الكاملة للمنتج:\n${matched.map(describeProduct).join("\n")}`; else if (ql.includes("فيس") || ql.includes("facebook") || ql.includes("صفحه")) {
    const fb = state.facebookUrl || "https://facebook.com";
    reply = `بكل سرور! يمكنك زيارة صفحة متجر ${state.storeConfig?.brandName || "TrendAB"} على فيسبوك مباشرة من الزر أدناه:`, 
    actions = [ {
      label: "🔵 فتح صفحة الفيسبوك",
      fn: `window.open('${fb}', '_blank', 'noopener,noreferrer');`
    }, {
      label: "💬 دردشة المتجر",
      fn: "window.closeAiAssistModal(); switchTab('messages');"
    } ];
  } else if (ql.includes("واتس") || ql.includes("whatsapp") || ql.includes("رقم") || ql.includes("هاتف") || ql.includes("تلفون")) {
    const wa = normalizeWhatsapp(state.whatsappNumber);
    reply = `رقم الواتساب الرسمي للمتجر هو: +${wa}\nاضغط الزر أدناه للانتقال فوراً إلى محادثة الواتساب:`, 
    actions = [ {
      label: "🟢 مراسلة واتساب الآن",
      fn: `window.open('https://wa.me/${wa}', '_blank', 'noopener,noreferrer');`
    }, {
      label: "💬 دردشة التطبيق",
      fn: "window.closeAiAssistModal(); switchTab('messages');"
    } ];
  } else if (ql.includes("توصيل") || ql.includes("شحن") || ql.includes("وصول") || ql.includes("مده") || ql.includes("متى")) {
    const proCfg = state.storeConfig && state.storeConfig.proCfg || {}, proSet = state.storeConfig && state.storeConfig.proSettings || {}, liveDeliv = tdGetLiveDeliveryEta(), govEtaObj = Object.assign({}, proSet.govEtas && "object" == typeof proSet.govEtas ? proSet.govEtas : {}, proCfg.govEta && "object" == typeof proCfg.govEta ? proCfg.govEta : {}), matchedGov = Object.keys(govEtaObj).find((g => govEtaObj[g] && ql.includes(normAr(g))));
    reply = matchedGov ? `🚚 مدة التوصيل إلى ${matchedGov}: ${govEtaObj[matchedGov]} (السياسة العامة: ${liveDeliv}).` : `🚚 مدة التوصيل المعتمدة حالياً: ${liveDeliv}.`, 
    actions = [ {
      label: "🛒 افتح السلة",
      fn: "window.closeAiAssistModal(); switchTab('cart');"
    }, {
      label: "💬 اسأل الإدارة",
      fn: "window.closeAiAssistModal(); switchTab('messages');"
    } ];
  } else if (ql.includes("كيف اطلب") || ql.includes("طريقه الطلب") || ql.includes("خطوات الطلب") || ql.includes("شراء") || ql.includes("دفع") || ql.includes("كاش") || ql.includes("استلام")) reply = "طريقة الطلب سهلة جداً في 3 خطوات:\n1) اختر المنتج واضغط «أضف إلى السلة» مع تحديد المقاس واللون.\n2) افتح تبويب السلة واختر محافظتك لتحديد التوصيل.\n3) أرسل الطلب مباشرة عبر التطبيق أو الواتساب، وتُحدَّد طريقة الدفع المناسبة مباشرةً مع الإدارة عند تأكيد الطلب.", 
  actions = [ {
    label: "🛒 افتح السلة",
    fn: "window.closeAiAssistModal(); switchTab('cart');"
  }, {
    label: "💬 اسأل الإدارة",
    fn: "window.closeAiAssistModal(); switchTab('messages');"
  } ]; else if (ql.includes("تواصل") || ql.includes("دردش") || ql.includes("رسايل") || ql.includes("رساله") || ql.includes("محادث") || ql.includes("ادار") || ql.includes("بايع") || ql.includes("اكلم") || ql.includes("مساعده") || ql.includes("شكو")) {
    const wa = normalizeWhatsapp(state.whatsappNumber), fb = state.facebookUrl || "https://facebook.com";
    reply = "يمكنك التواصل مع إدارة المتجر مباشرة عبر دردشة التطبيق الفورية، أو عبر الواتساب والفيسبوك:", 
    actions = [ {
      label: "💬 الانتقال إلى الدردشة",
      fn: "window.closeAiAssistModal(); switchTab('messages');"
    }, {
      label: "🟢 واتساب المتجر",
      fn: `window.open('https://wa.me/${wa}', '_blank', 'noopener,noreferrer');`
    }, {
      label: "🔵 صفحة فيسبوك",
      fn: `window.open('${fb}', '_blank', 'noopener,noreferrer');`
    } ];
  } else if (ql.includes("سله") || ql.includes("سلتي")) {
    const cnt = (state.cart || []).reduce(((s, c) => s + Number(c.qty || 1)), 0), tot = (state.cart || []).reduce(((s, c) => s + Number(c.priceUsd || 0) * Number(c.qty || 1)), 0);
    reply = cnt ? `لديك حالياً ${cnt} قطع في السلة بإجمالي ${formatSyp(tot)} (${formatUsd(tot)}).` : "سلتك فارغة حالياً — تصفح المنتجات وأضف ما يعجبك!", 
    actions = [ {
      label: "🛒 عرض السلة",
      fn: "window.closeAiAssistModal(); switchTab('cart');"
    } ];
  } else if (ql.includes("مفضل")) reply = `لديك ${wishlistIds.size} منتجات في قائمة المفضلة ❤️.`, 
  actions = [ {
    label: "❤️ عرض المفضلة",
    fn: "window.closeAiAssistModal(); wishlistFilterActive=true; renderShop();"
  } ]; else if (ql.includes("عمله") || ql.includes("صرف") || ql.includes("دولار") || ql.includes("ليره")) reply = `سعر الصرف المعتمد حالياً في المتجر: 1$ = ${Number(state.exchangeRate || 150).toLocaleString("en-US")} ل.س.\nيمكنك التبديل فوراً بين الليرة السورية والدولار من الزر أدناه:`, 
  actions = [ {
    label: "💱 تبديل العملة الآن",
    fn: "setStoreCurrency(state.currency==='USD'?'SYP':'USD');"
  } ]; else if (ql.includes("كم منتج") || ql.includes("اقسام") || ql.includes("تصنيف") || ql.includes("اصناف") || ql.includes("فئات")) {
    const cats = {};
    inStockProds.forEach((p => {
      const c = p.category || "منوعات";
      cats[c] = (cats[c] || 0) + 1;
    }));
    const summary = Object.entries(cats).map((([k, v]) => `• ${k}: ${v} منتج`)).join("\n");
    reply = `يضم المتجر حالياً ${inStockProds.length} منتجاً متوفراً موزعة على الأقسام التالية:\n${summary}`, 
    actions = [ {
      label: "📂 عرض كل الفئات",
      fn: "window.closeAiAssistModal(); window.openAllCatsModal && window.openAllCatsModal();"
    } ];
  } else if (numMatches.length >= 2 && (ql.includes("بين") || ql.includes("من"))) {
    const isUsd = ql.includes("دولار") || ql.includes("$"), rate = Number(state.exchangeRate || 150), minU = isUsd ? Math.min(numMatches[0], numMatches[1]) : Math.min(numMatches[0], numMatches[1]) / rate, maxU = isUsd ? Math.max(numMatches[0], numMatches[1]) : Math.max(numMatches[0], numMatches[1]) / rate;
    matched = inStockProds.filter((p => {
      const u = getDiscountedUsd(p);
      return u >= minU && u <= maxU;
    })).slice(0, 4), reply = matched.length ? "إليك المنتجات المتوفرة ضمن الميزانية المحددة:" : "لا توجد منتجات حالياً ضمن هذا النطاق السعري.";
  } else if (numMatch && (ql.includes("تحت") || ql.includes("اقل") || ql.includes("بحدود") || ql.includes("ميزاني"))) {
    const val = numMatch[1], isUsd = ql.includes("دولار") || ql.includes("$"), rate = Number(state.exchangeRate || 150), maxUsd = isUsd ? val : val / rate;
    matched = inStockProds.filter((p => getDiscountedUsd(p) <= maxUsd)).slice(0, 4), 
    reply = matched.length ? `إليك المنتجات المتوفرة بسعر أقل من ${isUsd ? formatUsd(maxUsd) : formatSyp(maxUsd)}:` : `بكل شفافية، لا يوجد حالياً منتج بسعر أقل من ${isUsd ? formatUsd(maxUsd) : formatSyp(maxUsd)}.`;
  } else if (ql.includes("توصيل") || ql.includes("شحن") || ql.includes("بطول") || ql.includes("مده") || ql.includes("محافظ") || ql.includes("حلب") || ql.includes("دمشق") || ql.includes("حمص") || ql.includes("لاذقي") || ql.includes("طرطوس") || ql.includes("حماه")) reply = `التوصيل لجميع المحافظات السورية (حلب، دمشق، حمص، حماة، اللاذقية، طرطوس وغيرها) للمنتجات المحلية: ${tdGetLiveDeliveryEta()} حسب شركة الشحن. أما المنتجات العالمية فهي طلبيات مستوردة خاصة تصل وفق المدة المتفق عليها مع الإدارة.`; else if (ql.includes("استبدال") || ql.includes("ترجيع") || ql.includes("تبديل") || ql.includes("ضمان") || ql.includes("كفاله")) reply = "الطلب المثبّت يُعتمد وفق الموديل والمقاس المؤكد مع الإدارة، ولأي استفسار قبل التثبيت تواصل مباشرة مع الإدارة وسنخدمك بكل سرور:", 
  actions = [ {
    label: "💬 مراسلة الإدارة",
    fn: "window.closeAiAssistModal(); switchTab('messages');"
  } ]; else if (ql.includes("عالمي") || ql.includes("مستورد")) matched = inStockProds.filter((p => "global" === p.origin)).slice(0, 4), 
  reply = matched.length ? "إليك المنتجات العالمية المستوردة (🌍) المتوفرة حالياً:" : "لا توجد منتجات عالمية مضافة حالياً."; else if (ql.includes("محلي") || ql.includes("سوري")) matched = inStockProds.filter((p => "global" !== p.origin)).slice(0, 4), 
  reply = matched.length ? "إليك المنتجات المحلية داخل سوريا الجاهزة للشحن (🏪):" : "جاري تحديث المنتجات المحلية."; else if (ql.includes("عرض") || ql.includes("عروض") || ql.includes("خصم") || ql.includes("تخفيض")) matched = inStockProds.filter((p => Number(p.discount || 0) > 0)).slice(0, 4), 
  reply = matched.length ? `إليك أقوى العروض والتخفيضات الحالية 🔥:\n${matched.slice(0, 2).map(describeProduct).join("\n")}` : "لا توجد تخفيضات مفعلة حالياً."; else if (ql.includes("ارخص") || ql.includes("رخيص")) {
    let pool = inStockProds;
    scoredProds.length && (pool = scoredProds.map((x => x.p)).filter((p => !1 !== p.inStock))), 
    matched = [ ...pool ].sort(((a, b) => getDiscountedUsd(a) - getDiscountedUsd(b))).slice(0, 4), 
    reply = matched.length ? `إليك أفضل الخيارات المتوفرة بأقل سعر:\n${matched.slice(0, 2).map(describeProduct).join("\n")}` : "لا توجد منتجات متوفرة حالياً.";
  } else if (ql.includes("اغل") || ql.includes("افخم")) matched = [ ...inStockProds ].sort(((a, b) => getDiscountedUsd(b) - getDiscountedUsd(a))).slice(0, 4), 
  reply = matched.length ? `إليك أفخم القطع المتوفرة لدينا:\n${matched.slice(0, 2).map(describeProduct).join("\n")}` : "لا توجد منتجات متوفرة حالياً."; else if (/^(مرحبا|اهلا|هلا|هلو|السلام|صباح|مساء|كيفك|شلونك|هاي|hi|hello)/.test(ql)) reply = `أهلاً وسهلاً بك في متجر TrendAB! 😊 لدينا حالياً ${inStockProds.length} منتجاً متوفراً. اسألني عن أي منتج، سعر، مقاس، لون أو طريقة الطلب!`, 
  actions = [ {
    label: "💬 الدردشة المباشرة",
    fn: "window.closeAiAssistModal(); switchTab('messages');"
  }, {
    label: "🛍️ عرض كل المنتجات",
    fn: "window.closeAiAssistModal(); activeCategory='الكل'; activeSubCategory='الكل'; renderShop();"
  } ]; else if (/^(شكرا|يسلمو|يعطيك|تمام|ماشي|اوك|ok)/.test(ql)) reply = `العفو! يسعدنا دائماً خدمتك في متجر ${getBrandName()} 💛`; else if (ql.includes("شو عندك") || ql.includes("كل المنتجات") || ql.includes("بتبيع") || ql.includes("تشكيله")) matched = inStockProds.slice(0, 4), 
  reply = "إليك أبرز المنتجات المتوفرة لدينا حالياً — اضغط على أي قطعة لفتحها:"; else if (/تطبيق|برنامج|apk|تنزيل|تحميل|تيلجرام|تيليجرام|تلغرام|قناه/.test(ql) && !/فستان|بيجاما|هودي|ساعه|ساعات|حقيبه|شنطه|بنطلون|جاكيت/.test(ql)) {
    var _cfgAi = window.state && window.state.storeConfig || {}, _apkAi = (_cfgAi.apkDownloadUrl || "").trim() || "https://trendab-push.trendab-store.workers.dev/TrendAB.apk", _tgAi = (_cfgAi.telegramUrl || "").trim() || "https://t.me/TrendAB_Store";
    reply = "أكيد! لدينا تطبيق رسمي خفيف وسريع لمتجر **TrendAB** على أندرويد (بدون VPN)، ويمكنك تنزيله مباشرة أو عبر قناتنا على تيلجرام 📲", 
    actions = [ {
      label: "📲 تنزيل تطبيق TrendAB",
      fn: `window.open('${_apkAi}', '_blank', 'noopener,noreferrer');`
    }, {
      label: "✈️ قناة التيلجرام",
      fn: `window.open('${_tgAi}', '_blank', 'noopener,noreferrer');`
    } ];
  } else if (/صممك|برمجك|طورك|مين عملك|صاحب المتجر/.test(ql)) reply = "أنا **تريند**، مساعد التسوق الذكي الخاص بمتجر **TrendAB** 🛍️\nتم تصميمي وتطويري خصيصاً لمتجر TrendAB بإدارة **أنس باقي** لمساعدتك في العثور على أفضل المنتجات والعروض بسرعة وسهولة.", 
  actions = [ {
    label: "💬 دردشة المتجر",
    fn: "window.closeAiAssistModal(); switchTab('messages');"
  }, {
    label: "🟢 واتساب المتجر",
    fn: `window.open('https://wa.me/${normalizeWhatsapp(state.whatsappNumber)}', '_blank', 'noopener,noreferrer');`
  } ]; else if (/كيفك|شخبارك|شو اخبارك|عامل ايه/.test(ql)) reply = "أهلاً بك! أنا بخير والحمد لله 😊 وجاهز أساعدك تلاقي أحلى القطع والعروض اليوم في **TrendAB**. شو عم تدور؟", 
  actions = [ {
    label: "🔥 عرض التخفيضات",
    fn: "window.closeAiAssistModal(); if(window._applyQuickChip) window._applyQuickChip('deals');"
  }, {
    label: "✨ وصل حديثاً",
    fn: "window.closeAiAssistModal(); if(window._applyQuickChip) window._applyQuickChip('newest');"
  } ]; else if (scoredProds.length > 0) matched = scoredProds.slice(0, 4).map((x => x.p)), 
  reply = `إليك أدق النتائج المتوفرة لطلبك:\n${matched.slice(0, 2).map(describeProduct).join("\n")}`; else {
    const qLow = String(q || "").toLowerCase();
    reply = /اسمك|مين انت|من انت|عرفني|تعارف/.test(qLow) ? "أهلاً بك! أنا **تريند**، مساعدك الذكي للتسوق في متجر **TrendAB** 🛍️\nأقدر أساعدك تلاقي أي قطعة، تعرف الأسعار والمقاسات، أو توصلك بأقوى العروض!" : /شكر|يسلمو|ممنون|يعطيك/.test(qLow) ? "على الرحب والسعة! دائماً بالخدمة في **TrendAB** — خبرني إذا بدك تبحث عن أي قطعة أو مقاس." : "أنا **تريند**، مساعدك في متجر TrendAB 🛍️\nاكتب لي نوع القطعة أو اللون أو الميزانية (مثلاً: بيجاما، فستان، هودي، ساعات) أو تواصل مع الإدارة مباشرة:", 
    actions = [ {
      label: "💬 اسأل الإدارة مباشرة",
      fn: "window.closeAiAssistModal(); switchTab('messages');"
    }, {
      label: "🟢 واتساب المتجر",
      fn: `window.open('https://wa.me/${normalizeWhatsapp(state.whatsappNumber)}', '_blank', 'noopener,noreferrer');`
    } ];
  }
  matched.length > 0 && (window._lastAiProducts = matched);
  const delayMs = 300 + Math.floor(200 * Math.random());
  setTimeout((() => {
    aiHistory = aiHistory.filter((x => !x.isThinking)), aiHistory.push({
      role: "bot",
      text: reply,
      products: matched,
      actions: actions
    }), renderAiChat();
  }), delayMs);
}, document.getElementById("aiChatForm")?.addEventListener("submit", (e => {
  e.preventDefault();
  const inp = document.getElementById("aiChatInput"), txt = inp?.value.trim();
  txt && (inp.value = "", askAiAssistant(txt));
}));

const _origPushMsg = pushMessageToCloud;

pushMessageToCloud = async function(msgObj) {
  if (!CLOUD_DB_URL || !msgObj || !msgObj.id) return;
  const baseUrl = CLOUD_DB_URL.replace(/\/+$/, ""), cleanMsg = {
    ...msgObj,
    ts: msgObj.ts || Date.now()
  };
  cleanMsg.productCard && cleanMsg.productCard.image && cleanMsg.productCard.image.startsWith("data:") && (cleanMsg.productCard = {
    ...cleanMsg.productCard,
    image: ""
  }), cleanMsg.orderData && Array.isArray(cleanMsg.orderData.items) && (cleanMsg.orderData = {
    ...cleanMsg.orderData,
    items: cleanMsg.orderData.items.map((it => ({
      ...it,
      image: it.image && it.image.startsWith("data:") ? "" : it.image || ""
    })))
  });
  const statusEl = document.getElementById("chatLiveStatus");
  statusEl && (statusEl.textContent = "🟡 جاري الإرسال...");
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      if ((await fetch(baseUrl + "/chats/" + encodeURIComponent(window.BUSHRA_CLIENT_ID || "c_temp") + "/messages/" + encodeURIComponent(cleanMsg.id) + ".json", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(cleanMsg)
      })).ok) return void (statusEl && (statusEl.textContent = "🟢 متصل مباشر"));
    } catch (e) {}
    await new Promise((r => setTimeout(r, 1200 * (attempt + 1))));
  }
  statusEl && (statusEl.textContent = "🔴 تعذر الإرسال — تحقق من الإنترنت");
};

let _lastStoreVer = localStorage.getItem("bushra_store_ver") || "";

async function checkStoreVersionAndSync() {
  if (/[?&]preview=draft\b/.test(location.search)) return;
  if (!CLOUD_DB_URL) return;
  const baseUrl = CLOUD_DB_URL.replace(/\/+$/, "");
  try {
    const res = await fetch(`${baseUrl}/store_version.json?t=${Date.now()}`, {
      cache: "no-store"
    });
    if (res.ok) {
      const v = String((await res.json())?.v || "");
      if (v && v !== _lastStoreVer) {
        _lastStoreVer = v;
        try {
          localStorage.setItem("bushra_store_ver", v);
        } catch (e) {}
        await syncFromCloud(), await syncStoreConfigFromCloud();
      }
    }
  } catch (e) {}
}

Promise.allSettled([ syncFromCloud(), syncStoreConfigFromCloud() ]), syncMessagesFromCloud(), 
syncLatestNotifFromCloud(), setInterval((() => {
  document.hidden || syncMessagesFromCloud();
}), 5e3), setInterval((() => {
  checkStoreVersionAndSync(), syncLatestNotifFromCloud();
}), 8e3);

let BUSHRA_CLIENT_ID = window.BUSHRA_CLIENT_ID;

try {
  var ckMatch = document.cookie.match(/(?:^|;\s*)trendab_cid=([^;]+)/), ckCid = ckMatch ? decodeURIComponent(ckMatch[1]) : "";
  BUSHRA_CLIENT_ID = localStorage.getItem("bushra_client_id_v1") || ckCid || "", BUSHRA_CLIENT_ID || (BUSHRA_CLIENT_ID = "C-" + String(Math.floor(1e3 + 9e3 * Math.random()))), 
  localStorage.setItem("bushra_client_id_v1", BUSHRA_CLIENT_ID), localStorage.getItem("trendab_chat_cid_v1") || localStorage.setItem("trendab_chat_cid_v1", 0 === BUSHRA_CLIENT_ID.indexOf("C-") ? BUSHRA_CLIENT_ID : "C-" + BUSHRA_CLIENT_ID.slice(-4)), 
  document.cookie = "trendab_cid=" + encodeURIComponent(BUSHRA_CLIENT_ID) + "; max-age=31536000; path=/; SameSite=Lax";
} catch (e) {
  BUSHRA_CLIENT_ID = "C-1000";
}

window.BUSHRA_CLIENT_ID = BUSHRA_CLIENT_ID, pushMessageToCloud = async function(msgObj) {
  if (!CLOUD_DB_URL || !msgObj || !msgObj.id) return;
  const baseUrl = CLOUD_DB_URL.replace(/\/+$/, ""), cleanMsg = {
    ...msgObj,
    ts: msgObj.ts || Date.now(),
    clientId: BUSHRA_CLIENT_ID
  };
  cleanMsg.productCard && cleanMsg.productCard.image && cleanMsg.productCard.image.startsWith("data:") && (cleanMsg.productCard = {
    ...cleanMsg.productCard,
    image: ""
  }), cleanMsg.orderData && Array.isArray(cleanMsg.orderData.items) && (cleanMsg.orderData = {
    ...cleanMsg.orderData,
    items: cleanMsg.orderData.items.map((it => ({
      ...it,
      image: it.image && it.image.startsWith("data:") ? "" : it.image || ""
    })))
  });
  const statusEl = document.getElementById("chatLiveStatus");
  statusEl && (statusEl.textContent = "🟡 جاري الإرسال...");
  const _prof = function() {
    try {
      return JSON.parse(localStorage.getItem("bushra_cust_profile_v1") || "{}");
    } catch (_) {
      return {};
    }
  }(), _shortCode = window.__tdCleanDigits ? window.__tdCleanDigits(localStorage.getItem("trendab_chat_cid_v1") || BUSHRA_CLIENT_ID || "1000") : "1000", _rawName = (document.getElementById("tcidName")?.value || document.getElementById("custName")?.value || _prof.name || localStorage.getItem("trendab_chat_name_v1") || cleanMsg.orderData?.customer || "").trim(), _rawPhone = (document.getElementById("tcidPhone")?.value || document.getElementById("custPhone")?.value || _prof.phone || localStorage.getItem("trendab_chat_phone_v1") || "").trim(), custName = _rawName ? _rawPhone ? _rawName + " · " + _rawPhone : _rawName : "عميل #" + _shortCode + (_rawPhone ? " · " + _rawPhone : "");
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      if ((await fetch(baseUrl + "/chats/" + encodeURIComponent(BUSHRA_CLIENT_ID) + "/messages/" + encodeURIComponent(cleanMsg.id) + ".json", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(cleanMsg)
      })).ok) return "customer" === cleanMsg.sender && "function" == typeof window.__fireTrendabPush && window.__fireTrendabPush({
        action: "notify_admin",
        category: cleanMsg.orderData ? "order" : "chat",
        targetTab: cleanMsg.orderData ? "orders" : "messages",
        title: cleanMsg.orderData ? "🛍️ طلب جديد في TrendAB" : "💬 رسالة جديدة من " + custName,
        body: cleanMsg.text || "رسالة جديدة"
      }), fetch(baseUrl + "/chats/" + encodeURIComponent(BUSHRA_CLIENT_ID) + "/meta.json", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          id: BUSHRA_CLIENT_ID,
          name: custName,
          lastText: cleanMsg.text || "رسالة",
          updatedAt: Date.now()
        })
      }).catch((() => {})), void (statusEl && (statusEl.textContent = "🟢 متصل مباشر"));
    } catch (e) {}
    await new Promise((r => setTimeout(r, 1200 * (attempt + 1))));
  }
  statusEl && (statusEl.textContent = "🔴 تعذر الإرسال — تحقق من الإنترنت");
}, syncMessagesFromCloud = async function() {
  if (!CLOUD_DB_URL || _isSyncingMsgs) return;
  _isSyncingMsgs = !0;
  const baseUrl = CLOUD_DB_URL.replace(/\/+$/, ""), statusEl = document.getElementById("chatLiveStatus");
  try {
    const ctrl = "undefined" != typeof AbortController ? new AbortController : null, tmr = ctrl ? setTimeout((() => ctrl.abort()), 6e3) : null, res = await fetch(`${baseUrl}/chats/${encodeURIComponent(BUSHRA_CLIENT_ID)}/messages.json?t=${Date.now()}`, {
      cache: "no-store",
      signal: ctrl ? ctrl.signal : void 0
    });
    if (tmr && clearTimeout(tmr), res.ok) {
      const data = await res.json();
      data && "object" == typeof data && applyCloudMessagesData(data), statusEl && (statusEl.textContent = `🟢 متصل (${state.messages.length})`);
    }
  } catch (e) {
    statusEl && (statusEl.textContent = "🟡 بانتظار الشبكة...");
  } finally {
    _isSyncingMsgs = !1;
  }
}, "serviceWorker" in navigator && location.protocol.startsWith("http") && !window.TrendABAndroid && navigator.serviceWorker.register("./sw.js?v=387", {
  updateViaCache: "none"
}).then((reg => {
  try {
    reg.update();
  } catch (_) {}
})).catch((() => {})), navigator.serviceWorker.addEventListener("message", (e => {
  if (e.data && "SW_UPDATED" === e.data.type) try {
    sessionStorage.setItem("td_sw_rel_" + e.data.v, "1");
  } catch (_) {}
}));

let _seenMsgIds = new Set(JSON.parse(localStorage.getItem("bushra_seen_msgs_v1") || "[]"));

function markAllMessagesSeen() {
  (state.messages || []).forEach((m => {
    m && m.id && _seenMsgIds.add(m.id);
  }));
  try {
    localStorage.setItem("bushra_seen_msgs_v1", JSON.stringify([ ..._seenMsgIds ].slice(-200)));
  } catch (e) {}
}

_seenMsgIds.add("m_welcome"), _seenMsgIds.add("m1");

const _baseUpdateBadgesV18 = updateBadges, _baseSwitchTabV18 = switchTab;

function updateCurrencyButtonsUI() {
  const sBtn = document.getElementById("currBtnSyp"), uBtn = document.getElementById("currBtnUsd"), isUsd = "USD" === state.currency;
  sBtn && (sBtn.className = "px-2.5 py-1 rounded-full text-[11px] font-extrabold transition " + (isUsd ? "text-stone-600" : "theme-primary-bg bg-stone-900 text-white shadow-sm")), 
  uBtn && (uBtn.className = "px-2.5 py-1 rounded-full text-[11px] font-extrabold transition " + (isUsd ? "theme-primary-bg bg-stone-900 text-white shadow-sm" : "text-stone-600"));
}

switchTab = function(tabName) {
  _baseSwitchTabV18(tabName), "messages" === tabName && (markAllMessagesSeen(), updateBadges());
}, (updateBadges = function() {
  _baseUpdateBadgesV18();
  const mb = document.getElementById("msgBadge");
  if (!mb) return;
  if ("messages" === activeTab) return markAllMessagesSeen(), mb.classList.add("hidden"), 
  void (mb.textContent = "0");
  const unreadMsgs = (state.messages || []).filter((m => m && m.id && !_seenMsgIds.has(m.id))), unread = unreadMsgs.length;
  if (unread > 0) {
    if (!window._notifiedChatIds) try {
      window._notifiedChatIds = new Set(JSON.parse(localStorage.getItem("trendab_notified_chat_ids_v1") || "[]"));
    } catch (_) {
      window._notifiedChatIds = new Set;
    }
    let _chatIdsChanged = !1;
    if (unreadMsgs.forEach((m => {
      "customer" === m.sender || window._notifiedChatIds.has(m.id) || (window._notifiedChatIds.add(m.id), 
      _chatIdsChanged = !0);
    })), _chatIdsChanged) try {
      localStorage.setItem("trendab_notified_chat_ids_v1", JSON.stringify([ ...window._notifiedChatIds ].slice(-200)));
    } catch (_) {}
  }
  mb.textContent = unread, mb.classList.toggle("hidden", 0 === unread);
})(), renderShop(), window.setStoreCurrency = function(curr) {
  state.currency = "USD" === curr ? "USD" : "SYP", saveState(), updateCurrencyButtonsUI(), 
  renderShop(), "cart" === activeTab && renderCart(), selectedModalProduct && document.getElementById("productModal") && !document.getElementById("productModal").classList.contains("hidden") && openProductModal(selectedModalProduct.id);
};

const _baseRenderShopV19 = renderShop;

renderShop = function() {
  updateCurrencyButtonsUI(), _baseRenderShopV19();
  const grid = document.getElementById("productGrid");
  grid && grid.querySelectorAll('[onclick^="openProductModal"]').forEach((card => {
    const m = (card.getAttribute("onclick") || "").match(/openProductModal\('([^']+)'\)/);
    if (!m) return;
    const p = state.products.find((x => x.id === m[1]));
    if (!p) return;
    const finalUsd = getDiscountedUsd(p), disc = Number(p.discount || 0), priceWrap = card.querySelector(".p-3 > div:last-child");
    if (priceWrap) if (tdIsGlobalProd(p) || "USD" === state.currency) {
      const oldH = disc > 0 ? `<span class="text-[11px] font-bold text-stone-500 line-through whitespace-nowrap">${formatUsd(p.priceUsd)}</span>` : "";
      priceWrap.innerHTML = `<div class="flex items-baseline flex-wrap gap-1.5"><span class="text-sm font-extrabold text-stone-900 whitespace-nowrap">${formatUsd(finalUsd)}</span>${oldH}</div>`;
    } else {
      const oldH = disc > 0 ? `<span class="text-[11px] font-bold text-stone-500 line-through whitespace-nowrap">${formatSyp(p.priceUsd)}</span>` : "";
      priceWrap.innerHTML = `<div class="flex items-baseline flex-wrap gap-1.5"><span class="text-sm font-extrabold text-stone-900 whitespace-nowrap">${formatSyp(finalUsd)}</span>${oldH}</div><div class="text-[10px] font-bold text-stone-400">${formatSypOld(finalUsd)}</div>`;
    }
  }));
};

const _baseOpenModalV19 = openProductModal;

openProductModal = function(id) {
  _baseOpenModalV19(id);
  const p = state.products.find((x => x.id === id));
  if (!p) return;
  const finalUsd = getDiscountedUsd(p), mp1 = document.getElementById("modalPricePrimary"), mp2 = document.getElementById("modalPriceSecondary"), mpOld = document.getElementById("modalPriceOldSyp");
  tdIsGlobalProd(p) || "USD" === state.currency ? (mp1 && (mp1.textContent = formatUsd(finalUsd)), 
  mp2 && (mp2.textContent = ""), mpOld && (mpOld.textContent = "")) : (mp1 && (mp1.textContent = formatSyp(finalUsd)), 
  mp2 && (mp2.textContent = ""), mpOld && (mpOld.textContent = formatSypOld(finalUsd)));
}, updateCurrencyButtonsUI(), renderShop();

let _heroIdx = 0, _heroTimer = null;


// 04: البحث، القوائم، والمودالات المساعدة
function getActiveHeroSlides() {
  const cfg = state.storeConfig || {}, custom = Array.isArray(cfg.heroSlides) ? cfg.heroSlides.filter((s => s && s.image)) : [];
  if (custom.length >= 2) return custom;
  const mainImg = document.getElementById("heroBannerImg")?.src || cfg.heroImage || state.products[0]?.image || "", dealProd = state.products.find((p => Number(p.discount || 0) > 0)) || state.products[1] || state.products[0], latestProd = state.products[2] || state.products[0], defaults = [ {
    image: mainImg,
    badge: cfg.heroBadge || "اكتشف تشكيلة الموسم",
    title: cfg.heroTitle || "أناقتك تبدأ من تريند أَب",
    sub: cfg.heroSub || "اطلب مباشرة داخل التطبيق أو عبر واتساب",
    action: "newest"
  }, {
    image: dealProd?.image || mainImg,
    badge: "🔥 تخفيضات الموسم",
    title: dealProd ? `${dealProd.name} — خصم خاص` : "أقوى العروض والخصومات",
    sub: "اضغط لمشاهدة العروض والقطع المخفضة الآن",
    action: "deals"
  }, {
    image: latestProd?.image || mainImg,
    badge: "✨ وصل حديثاً",
    title: latestProd ? latestProd.name : "أحدث منتجات TrendAB",
    sub: "تصفح أحدث الأزياء والإلكترونيات المتوفرة",
    action: "newest"
  } ];
  return 1 === custom.length ? [ custom[0], defaults[1], defaults[2] ] : defaults;
}

window.goHeroSlide = function(idx) {
  const slides = getActiveHeroSlides();
  if (!slides.length) return;
  _heroIdx = (idx % slides.length + slides.length) % slides.length;
  const track = document.getElementById("heroSlidesTrack");
  track && (track.style.transform = `translate3d(-${100 * _heroIdx}%, 0, 0)`);
  const dots = document.getElementById("heroSlidesDots");
  dots && dots.querySelectorAll("[data-dot]").forEach(((d, i) => {
    d.className = "w-2.5 h-2 rounded-full transition " + (i === _heroIdx ? "bg-amber-400" : "bg-white/50");
  }));
}, (renderHeroSlides = function() {
  const slides = getActiveHeroSlides(), bar = document.getElementById("heroSlidesBar"), track = document.getElementById("heroSlidesTrack"), dots = document.getElementById("heroSlidesDots"), singleHero = document.getElementById("singleHeroBannerBox") || document.getElementById("heroBannerImg")?.closest("div.relative");
  if (bar && track && dots) {
    if (singleHero && singleHero.classList.add("hidden"), bar.classList.remove("hidden"), 
    track.innerHTML = slides.map((s => `\n        <div onclick="handleCustomButton('${s.action || "newest"}')" style="min-width:100%; width:100%; height:175px; max-height:175px; overflow:hidden;" class="relative bg-stone-900 cursor-pointer select-none">\n          <img src="${s.image}" alt="${s.title || "إعلان"}" style="width:100%; height:175px; object-fit:cover;object-position:center 20%; display:block;" class="opacity-85" />\n          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex flex-col justify-end p-4 text-white">\n            ${s.badge ? `<span style="display:inline-block;width:fit-content;font-size:10.5px;font-weight:900;background:#fbbf24;color:#1c1917;padding:3px 10px;border-radius:9999px;margin-bottom:4px;box-shadow:0 2px 8px rgba(0,0,0,0.25);">${s.badge}</span>` : ""}\n            ${s.title ? `<div class="text-sm sm:text-base font-extrabold">${s.title}</div>` : ""}\n            ${s.sub ? `<div class="text-[11px] text-stone-200 mt-0.5 line-clamp-1">${s.sub}</div>` : ""}\n          </div>\n        </div>\n      `)).join(""), 
    dots.innerHTML = slides.map(((_, i) => `<button type="button" onclick="event.stopPropagation(); goHeroSlide(${i});" data-dot="${i}" class="w-2.5 h-2 rounded-full transition ${i === _heroIdx ? "bg-amber-400" : "bg-white/50"}"></button>`)).join(""), 
    !bar.querySelector("[data-hero-arrows]")) {
      const nav = document.createElement("div");
      if (nav.setAttribute("data-hero-arrows", "1"), nav.innerHTML = "\n\n        ", !track.dataset.infiniteSwipe) {
        track.dataset.infiniteSwipe = "1";
        let hsx = 0, hsy = 0;
        track.addEventListener("touchstart", (e => {
          e.touches && e.touches[0] && (hsx = e.touches[0].clientX, hsy = e.touches[0].clientY);
        }), {
          passive: !0
        });
      }
    }
    clearInterval(_heroTimer);
  }
})();

const PRO_HD_BANNERS = [ {
  image: "img/a-b0a9f820ac.webp",
  badge: "✨ تشكيلة الموسم الفاخرة",
  title: "TrendAB — أناقة بتفاصيل عالمية",
  sub: "أزياء نسائية ورجالية مختارة بعناية",
  action: "newest"
}, {
  image: "img/a-8d7589890f.webp",
  badge: "🔥 تخفيضات الموسم الكبرى",
  title: "عروض حصرية وخصومات يومية",
  sub: "اضغط لتصفح المنتجات المخفضة الآن",
  action: "deals"
}, {
  image: "img/a-63cc69d548.webp",
  badge: "⌚ ساعات وإلكترونيات حديثة",
  title: "أناقة التكنولوجيا والإكسسوارات",
  sub: "ساعات ذكية وسماعات وإكسسوارات فاخرة",
  action: "cat:إلكترونيات"
} ];

function renderCircularStoryCategories() {
  const host = document.getElementById("circularStoryRow");
  host && (!window.__trendabWaitingCloud || state.products && state.products.length || localStorage.getItem("bushra_cached_cfg_v1") ? host.innerHTML = [ {
    label: "وصل حديثاً",
    icon: "✨",
    bg: "#fef3c7",
    fn: "handleCustomButton('newest')"
  }, {
    label: "عروض اليوم",
    icon: "🔥",
    bg: "#ffe4e6",
    fn: "handleCustomButton('deals')"
  }, {
    label: "نسائي",
    icon: "👗",
    bg: "#fce7f3",
    fn: "handleCustomButton('cat:نسائي')"
  }, {
    label: "رجالي",
    icon: "👔",
    bg: "#dbeafe",
    fn: "handleCustomButton('cat:رجالي')"
  }, {
    label: "ساعات",
    icon: "⌚",
    bg: "#f3e8ff",
    fn: "activeCategory='الكل'; activeSubCategory='ساعات وإكسسوارات'; renderShop();"
  }, {
    label: "إلكترونيات",
    icon: "🎧",
    bg: "#d1fae5",
    fn: "handleCustomButton('cat:إلكترونيات')"
  }, {
    label: "أطفال",
    icon: "🧸",
    bg: "#ffedd5",
    fn: "handleCustomButton('cat:أطفال')"
  } ].map((s => `\n        <button type="button" onclick="${s.fn}" style="width:68px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">\n          <div style="width:60px; height:60px; border-radius:9999px; background:${s.bg}; border:2px solid #fff; box-shadow:0 4px 12px rgba(0,0,0,0.08); display:flex; align-items:center; justify-content:center; font-size:24px;">${s.icon}</div>\n          <span class="text-[11px] font-extrabold text-stone-800 line-clamp-1">${s.label}</span>\n        </button>\n      `)).join("") : host.innerHTML = [ 1, 2, 3, 4, 5 ].map((() => '<div class="trendab-skel-circle-wrap"><div class="trendab-skel-circle"></div><div class="trendab-skel-line" style="width:44px;margin:4px auto 0;"></div></div>')).join(""));
}

getActiveHeroSlides = function() {
  const cfg = state.storeConfig || {}, custom = Array.isArray(cfg.heroSlides) ? cfg.heroSlides.filter((s => s && s.image)) : [];
  return custom.length >= 2 ? custom : 1 === custom.length ? [ custom[0], PRO_HD_BANNERS[1], PRO_HD_BANNERS[2] ] : PRO_HD_BANNERS;
};

const _baseRenderShopV21 = renderShop;

renderShop = function() {
  _baseRenderShopV21(), renderCircularStoryCategories();
}, renderHeroSlides(), renderCircularStoryCategories();

const ICON_3D_NEWEST = "img/a-15613d2848.jpg", ICON_3D_WOMEN = "img/a-826efbdcf5.jpg", ICON_3D_MEN = "img/a-01887cbb3a.jpg", ICON_3D_TECH = "img/a-07acb537e0.jpg";

[ "categoryChips", "subCategoryChips", "customButtonsStrip", "flashDealsSection", "categoriesGridSection" ].forEach((id => {
  const el = document.getElementById(id);
  el && (el.style.display = "none");
})), window.openAllCatsModal = function() {
  const body = document.getElementById("allCatsModalBody");
  if (body) {
    const mainCats = [ "الكل", "نسائي", "رجالي", "أطفال", "إلكترونيات" ], subCats = [ "بلوزات", "بناطيل", "بيجاما", "فساتين", "ساعات وإكسسوارات", "منوعات" ], customBtns = Array.isArray(state.storeConfig?.customButtons) ? state.storeConfig.customButtons.filter((b => !(b.label || "").includes("عروض اليوم"))) : [], mainHtml = mainCats.map((c => {
      const cnt = "الكل" === c ? state.products.length : state.products.filter((p => p.category === c || "إلكترونيات" === c && (p.category || "").includes("إلكترونيات"))).length;
      return `<button type="button" onclick="activeCategory='${c}'; activeSubCategory='الكل'; wishlistFilterActive=false; window.closeAllCatsModal(); renderShop();" class="p-3 rounded-2xl border text-right transition ${activeCategory !== c || wishlistFilterActive ? "bg-stone-50 text-stone-800 border-stone-200" : "theme-primary-bg bg-stone-900 text-white border-stone-900"}"><div class="text-xs font-extrabold">${c}</div><div class="text-[10px] opacity-75">${cnt} منتج</div></button>`;
    })).join(""), subHtml = subCats.map((s => `\n          <button type="button" onclick="activeCategory='الكل'; activeSubCategory='${s}'; wishlistFilterActive=false; window.closeAllCatsModal(); renderShop();" class="px-3 py-1.5 rounded-xl text-xs font-bold border ${activeSubCategory === s ? "theme-accent-bg bg-amber-600 text-white border-amber-600" : "bg-white text-stone-700 border-stone-200"}">${s}</button>\n        `)).join(""), customHtml = customBtns.length ? `\n          <div class="space-y-2">\n            <div class="text-xs font-extrabold text-stone-500">أقسام وروابط سريعة</div>\n            <div class="flex flex-wrap gap-2">\n              ${customBtns.map((b => `<button type="button" onclick="window.closeAllCatsModal(); handleCustomButton('${b.action}');" style="background:${b.bg || "#fff"}; color:${b.color || "#1c1917"};" class="px-3 py-1.5 rounded-xl border border-stone-200 text-xs font-bold">${b.label}</button>`)).join("")}\n            </div>\n          </div>\n        ` : "";
    body.innerHTML = `\n          <div class="space-y-2">\n            <div class="text-xs font-extrabold text-stone-500">الأقسام الرئيسية</div>\n            <div class="grid grid-cols-2 gap-2">${mainHtml}</div>\n          </div>\n          <div class="space-y-2">\n            <div class="text-xs font-extrabold text-stone-500">حسب النوع</div>\n            <div class="flex flex-wrap gap-2">${subHtml}</div>\n          </div>\n          <div class="space-y-2">\n            <button type="button" onclick="wishlistFilterActive=!wishlistFilterActive; window.closeAllCatsModal(); renderShop();" class="w-full py-2.5 rounded-2xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-extrabold">❤️ المفضلة (${wishlistIds.size})</button>\n          </div>\n          ${customHtml}\n        `;
  }
  const m = document.getElementById("allCatsModal");
  m && (m.style.display = "flex");
}, window.closeAllCatsModal = function() {
  const m = document.getElementById("allCatsModal");
  m && (m.style.display = "none");
}, (renderCircularStoryCategories = function() {
  const host = document.getElementById("circularStoryRow");
  if (!host) return;
  const items = [ {
    label: "وصل حديثاً",
    img: ICON_3D_NEWEST,
    fn: "handleCustomButton('newest')"
  }, {
    label: "نسائي",
    img: ICON_3D_WOMEN,
    fn: "handleCustomButton('cat:نسائي')"
  }, {
    label: "رجالي",
    img: ICON_3D_MEN,
    fn: "handleCustomButton('cat:رجالي')"
  }, {
    label: "ساعات وتقنية",
    img: ICON_3D_TECH,
    fn: "handleCustomButton('cat:إلكترونيات')"
  } ];
  host.innerHTML = items.map((it => `\n        <button type="button" onclick="${it.fn}" style="width:72px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">\n          <img src="${it.img}" alt="${_esc(it.label)}" style="width:60px; height:60px; border-radius:9999px; object-fit:cover;object-position:center 20%; border:2px solid #fff; box-shadow:0 4px 12px rgba(0,0,0,0.08);" />\n          <span class="text-[11px] font-extrabold text-stone-800 line-clamp-1">${_esc(it.label)}</span>\n        </button>\n      `)).join("") + '\n        <button type="button" onclick="window.openAllCatsModal()" style="width:72px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">\n          <div style="width:60px; height:60px; border-radius:9999px; background:#f3f4f6; border:2px solid #fff; box-shadow:0 4px 12px rgba(0,0,0,0.08); display:flex; align-items:center; justify-content:center;">\n            <svg width="24" height="24" viewBox="0 0 24 24" fill="#4b5563"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>\n          </div>\n          <span class="text-[11px] font-extrabold text-stone-800 line-clamp-1">عرض كل الفئات</span>\n        </button>\n      ';
})(), renderShop();

const DEFAULT_DYNAMIC_CATS = [ "نسائي", "رجالي", "أطفال", "ساعات وإلكترونيات" ], DEFAULT_DYNAMIC_SUBS = [ "بلوزات", "بناطيل", "بيجاما", "فساتين", "ساعات وإكسسوارات", "منوعات" ];

function applyFullVisualConfigV23() {
  const cfg = state.storeConfig || {};
  cfg.logoImage && document.querySelectorAll('img[alt="TrendAB"]').forEach((img => {
    img.src = cfg.logoImage;
  })), void 0 !== cfg.cardRadius && "" !== cfg.cardRadius && (document.documentElement.style.setProperty("--card-radius", cfg.cardRadius), 
  document.querySelectorAll("#productGrid > div, #singleHeroBannerBox").forEach((el => {
    el.style.borderRadius = cfg.cardRadius, el.style.overflow = "hidden";
  })), document.querySelectorAll("#productGrid > div img").forEach((img => {
    img.style.borderRadius = "0px" === cfg.cardRadius ? "0px" : "";
  }))), "function" == typeof renderCircularStoryCategories && renderCircularStoryCategories(), 
  "function" == typeof renderHeroSlides && renderHeroSlides();
}

const _baseApplyCfgV23 = applyStoreConfig;

applyStoreConfig = function() {
  _baseApplyCfgV23(), applyFullVisualConfigV23();
};

const _baseRenderShopV23 = renderShop;

renderShop = function() {
  _baseRenderShopV23();
  const grid = document.getElementById("productGrid");
  grid && grid.querySelectorAll('[onclick^="openProductModal"]').forEach((card => {
    const m = (card.getAttribute("onclick") || "").match(/openProductModal\('([^']+)'\)/);
    if (!m) return;
    const p = state.products.find((x => x.id === m[1]));
    if (!p) return;
    const metaLine = card.querySelector(".p-3 > div:first-child > div:first-child");
    metaLine && (metaLine.textContent = p.brand ? p.brand : p.category || "");
  })), applyFullVisualConfigV23();
}, renderCircularStoryCategories = function() {
  const host = document.getElementById("circularStoryRow");
  if (!host) return;
  const cfg = state.storeConfig || {}, items = [ {
    label: cfg.story1Label || "وصل حديثاً",
    img: cfg.story1Img || ICON_3D_NEWEST,
    fn: "handleCustomButton('newest')"
  }, {
    label: cfg.story2Label || "نسائي",
    img: cfg.story2Img || ICON_3D_WOMEN,
    fn: "handleCustomButton('cat:نسائي')"
  }, {
    label: cfg.story3Label || "رجالي",
    img: cfg.story3Img || ICON_3D_MEN,
    fn: "handleCustomButton('cat:رجالي')"
  }, {
    label: cfg.story4Label || "ساعات وإلكترونيات",
    img: cfg.story4Img || ICON_3D_TECH,
    fn: "handleCustomButton('cat:إلكترونيات')"
  } ];
  host.innerHTML = items.map((it => `\n        <button type="button" onclick="${it.fn}" style="width:74px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">\n          <img src="${it.img}" alt="${_esc(it.label)}" style="width:60px; height:60px; border-radius:9999px; object-fit:cover;object-position:center 20%; border:2px solid #fff; box-shadow:0 4px 12px rgba(0,0,0,0.08);" />\n          <span class="text-[11px] font-extrabold text-stone-800 line-clamp-1">${_esc(it.label)}</span>\n        </button>\n      `)).join("") + '\n        <button type="button" onclick="window.openAllCatsModal()" style="width:74px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">\n          <div style="width:60px; height:60px; border-radius:9999px; background:#f3f4f6; border:2px solid #fff; box-shadow:0 4px 12px rgba(0,0,0,0.08); display:flex; align-items:center; justify-content:center;">\n            <svg width="24" height="24" viewBox="0 0 24 24" fill="#4b5563"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>\n          </div>\n          <span class="text-[11px] font-extrabold text-stone-800 line-clamp-1">عرض كل الفئات</span>\n        </button>\n      ';
}, window.openAllCatsModal = function() {
  const body = document.getElementById("allCatsModalBody");
  if (body) {
    const cfg = state.storeConfig || {}, mainCats = [ "الكل", ...Array.isArray(cfg.dynamicCategories) && cfg.dynamicCategories.length ? cfg.dynamicCategories : DEFAULT_DYNAMIC_CATS ], subCats = Array.isArray(cfg.dynamicSubCategories) && cfg.dynamicSubCategories.length ? cfg.dynamicSubCategories : DEFAULT_DYNAMIC_SUBS, customBtns = Array.isArray(cfg.customButtons) ? cfg.customButtons.filter((b => !(b.label || "").includes("عروض اليوم"))) : [], mainHtml = mainCats.map((c => {
      const cnt = "الكل" === c ? state.products.length : state.products.filter((p => p.category === c || "إلكترونيات" === c && (p.category || "").includes("إلكترونيات"))).length;
      return `<button type="button" onclick="activeCategory='${c}'; activeSubCategory='الكل'; wishlistFilterActive=false; window.closeAllCatsModal(); renderShop();" class="p-3 rounded-2xl border text-right transition ${activeCategory !== c || wishlistFilterActive ? "bg-stone-50 text-stone-800 border-stone-200" : "theme-primary-bg bg-stone-900 text-white border-stone-900"}"><div class="text-xs font-extrabold">${c}</div><div class="text-[10px] opacity-75">${cnt} منتج</div></button>`;
    })).join(""), subHtml = subCats.map((s => `\n          <button type="button" onclick="activeCategory='الكل'; activeSubCategory='${s}'; wishlistFilterActive=false; window.closeAllCatsModal(); renderShop();" class="px-3 py-1.5 rounded-xl text-xs font-bold border ${activeSubCategory === s ? "theme-accent-bg bg-amber-600 text-white border-amber-600" : "bg-white text-stone-700 border-stone-200"}">${s}</button>\n        `)).join(""), customHtml = customBtns.length ? `\n          <div class="space-y-2">\n            <div class="text-xs font-extrabold text-stone-500">أقسام وروابط سريعة</div>\n            <div class="flex flex-wrap gap-2">\n              ${customBtns.map((b => `<button type="button" onclick="window.closeAllCatsModal(); handleCustomButton('${b.action}');" style="background:${b.bg || "#fff"}; color:${b.color || "#1c1917"};" class="px-3 py-1.5 rounded-xl border border-stone-200 text-xs font-bold">${b.label}</button>`)).join("")}\n            </div>\n          </div>\n        ` : "";
    body.innerHTML = `\n          <div class="space-y-2">\n            <div class="text-xs font-extrabold text-stone-500">الأقسام الرئيسية</div>\n            <div class="grid grid-cols-2 gap-2">${mainHtml}</div>\n          </div>\n          <div class="space-y-2">\n            <div class="text-xs font-extrabold text-stone-500">حسب النوع</div>\n            <div class="flex flex-wrap gap-2">${subHtml}</div>\n          </div>\n          <div class="space-y-2">\n            <button type="button" onclick="wishlistFilterActive=!wishlistFilterActive; window.closeAllCatsModal(); renderShop();" class="w-full py-2.5 rounded-2xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-extrabold">❤️ المفضلة (${wishlistIds.size})</button>\n          </div>\n          ${customHtml}\n        `;
  }
  const m = document.getElementById("allCatsModal");
  m && (m.style.display = "flex");
};

const _baseOpenModalV23 = openProductModal;

openProductModal = function(id) {
  _baseOpenModalV23(id);
  const p = state.products.find((x => x.id === id));
  if (!p) return;
  try {
    window.tdInterest && window.tdInterest.trackProd(p, 3);
  } catch (_) {}
  window.tdExtractSpecsLines = window.tdExtractSpecsLines || function(pr) {
    if (!pr) return [];
    const raw = pr.specs || pr.features || pr.specifications || pr.details || "";
    return Array.isArray(raw) ? raw.map((x => x && "object" == typeof x ? (x.k || x.key || x.name || x.label || "") + ": " + (x.v || x.val || x.value || "") : String(x || ""))).map((s => s.trim())).filter(Boolean) : raw && "object" == typeof raw ? Object.entries(raw).map((([k, v]) => `${k}: ${v}`)).filter((s => s.trim().length > 1)) : String(raw).split(/\n|\||•/).map((s => s.trim())).filter(Boolean);
  };
  const specsBox = document.getElementById("modalSpecsBox"), specsList = document.getElementById("modalSpecsList");
  if (specsBox && specsList) {
    const lines = window.tdExtractSpecsLines(p);
    lines.length ? (specsBox.classList.remove("hidden"), specsList.innerHTML = lines.map(((l, idx) => {
      const parts = l.split(/[:：]/), border = idx < lines.length - 1 ? "border-bottom:1px solid rgba(28,25,23,0.06);" : "";
      return parts.length >= 2 && parts[0].trim().length <= 28 ? `<li class="td-spec-row" style="${border}"><span class="td-spec-k">${parts[0].trim()}</span><span class="td-spec-v">${parts.slice(1).join(":").trim()}</span></li>` : `<li style="display:flex;align-items:center;gap:8px;padding:7px 0;font-size:12px;color:#292524;font-weight:600;${border}"><span style="width:5px;height:5px;border-radius:1px;background:#b45309;transform:rotate(45deg);flex-shrink:0;"></span><span>${l}</span></li>`;
    })).join("")) : (specsBox.classList.add("hidden"), specsList.innerHTML = "");
  }
}, renderCircularStoryCategories(), renderShop(), applyFullVisualConfigV23(), window._currentAiBubblePrompt = "اساعدك؟", 
window.triggerAiBubblePrompt = function() {
  const q = window._currentAiBubblePrompt || "اساعدك؟";
  window.openAiAssistModal && window.openAiAssistModal(), "اساعدك؟" !== q && setTimeout((() => {
    window.askAiAssistant && window.askAiAssistant(q);
  }), 150);
}, function() {
  const phrases = [ "أساعدك؟ ✨", "منتجات جديدة 🆕", "التخفيضات 🏷️", "أرخص المنتجات 💎" ];
  let idx = 0;
  function showThenHide() {
    const b = document.getElementById("aiPromptBubble");
    if (!b || document.hidden) return;
    const txt = phrases[idx];
    idx = (idx + 1) % phrases.length, window._currentAiBubblePrompt = txt, b.textContent = txt, 
    b.style.opacity = "1", b.style.pointerEvents = "auto", b.style.transform = "translateY(0)", 
    setTimeout((() => {
      b.style.opacity = "0", b.style.pointerEvents = "none", b.style.transform = "translateY(6px)";
    }), 5e3);
  }
  setTimeout(showThenHide, 1600), setInterval(showThenHide, 9e3);
}(), function() {
  "use strict";
  const BASE = ("string" == typeof CLOUD_DB_URL ? CLOUD_DB_URL : "").replace(/\/+$/, ""), PREVIEW = /[?&]preview=1/.test(location.search);
  if (PREVIEW) {
    const _f = window.fetch.bind(window);
    window.fetch = function(u, o) {
      const url = String(u);
      return "GET" !== (o && o.method || "GET").toUpperCase() || /storeConfig|store_version|notifications|chats|messages/.test(url) ? Promise.resolve(new Response("null", {
        status: 200
      })) : _f(u, o);
    }, document.documentElement.setAttribute("data-preview", "1"), window.addEventListener("message", (e => {
      const d = e.data;
      if (d && "bushra-preview-config" === d.type && "object" == typeof d.config) try {
        state.storeConfig = Object.assign({}, state.storeConfig || {}, d.config), applyStoreConfig(), 
        "function" == typeof applyFullThemeFromCfg && applyFullThemeFromCfg(state.storeConfig), 
        "function" == typeof tdSyncAllDeliveryEtas && tdSyncAllDeliveryEtas(), "function" == typeof syncHeaderLinks && syncHeaderLinks(), 
        window.__trendabWaitingCloud = !1, "function" == typeof renderShop && renderShop();
      } catch (err) {}
    }));
    try {
      parent.postMessage({
        type: "bushra-preview-ready"
      }, "*");
    } catch (e) {}
  }
  if (!PREVIEW && BASE && "EventSource" in window) {
    let es = null, retry = 0, first = !0;
    const open = () => {
      try {
        es = new EventSource(BASE + "/store_version.json");
        const onData = () => {
          first ? first = !1 : "function" == typeof checkStoreVersionAndSync && checkStoreVersionAndSync();
        };
        es.addEventListener("put", onData), es.addEventListener("patch", onData), es.onopen = () => {
          retry = 0;
        }, es.onerror = () => {
          try {
            es.close();
          } catch (e) {}
          retry = Math.min(retry + 1, 6), setTimeout(open, 1500 * retry * retry);
        };
      } catch (e) {}
    };
    open(), document.addEventListener("visibilitychange", (() => {
      document.hidden || "function" != typeof checkStoreVersionAndSync || checkStoreVersionAndSync();
    }));
  }
  const lazify = root => {
    (root || document).querySelectorAll("img:not([data-lz])").forEach((img => {
      img.setAttribute("data-lz", "1"), img.decoding = "async";
    }));
  };
  lazify(), new MutationObserver((m => {
    m.some((x => x.addedNodes.length)) && lazify();
  })).observe(document.body, {
    childList: !0,
    subtree: !0
  });
  const mem = () => {
    try {
      return JSON.parse(sessionStorage.getItem("bushra_ai_mem_v1") || "{}");
    } catch (e) {
      return {};
    }
  };
  state.storeConfig && state.storeConfig.brandName, window._aiUserMem = window._aiUserMem || {
    height: null,
    weight: null,
    size: null,
    lastProduct: null,
    waitingForMetrics: !1
  }, new Set("بدي بديي شو هل في فيه عندكم عندك ممكن لو سمحت يا اخي كتير شي هاد هاي هيك عن على من الى الي يلي مع بس كمان لحالي وين كيف ليش".split(" ")), 
  window.askAiAssistant, window.askAiAssistant = async function(queryText) {
    const q = String(queryText || "").trim();
    if (!q) return;
    const cfg = state.storeConfig || {}, proxy = (cfg.aiProxyUrl || "https://trendab-ai.trendab-store.workers.dev").trim(), pubKey = (cfg.aiPublicKey || "").trim();
    if (!proxy && !pubKey) {
      const normV53 = t => String(t || "").toLowerCase().replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي"), qnV53 = normV53(q), stockV53 = (state.products || []).filter((p => p && !1 !== p.inStock)), numsV53 = [ ...q.matchAll(/(\d+(?:\.\d+)?)/g) ].map((m => Number(m[1]))), pushLex = (reply, matched) => {
        aiHistory = aiHistory.filter((x => !x.isThinking)), aiHistory.push({
          role: "user",
          text: q
        }), aiHistory.push({
          role: "bot",
          text: reply,
          matched: (matched || []).slice(0, 4),
          actions: [ {
            label: "💬 اسأل الإدارة مباشرة",
            fn: "window.closeAiAssistModal(); switchTab('chat');"
          }, {
            label: "🟢 واتساب المتجر",
            fn: "window.open('https://wa.me/' + normalizeWhatsapp(state.whatsappNumber), '_blank', 'noopener');"
          } ]
        }), renderAiChat();
      };
      if ((/(طول|وزن|مقاس|قياس|سم|كغ|كيلو|عمر|سنه|سنين)/.test(qnV53) || window._waitingSizeV53) && numsV53.length >= 2) {
        window._waitingSizeV53 = !1;
        let h = numsV53.find((n => n >= 115 && n <= 225)), w = numsV53.find((n => n !== h && n >= 20 && n <= 180));
        if (h || w || (h = Math.max(numsV53[0], numsV53[1]), w = Math.min(numsV53[0], numsV53[1])), 
        h && w) {
          const sc = Number(w) + (Number(h) > 178 ? 6 : Number(h) < 158 ? -4 : 0), sz = sc < 56 ? "S" : sc < 68 ? "M" : sc < 80 ? "L" : sc < 94 ? "XL" : "XXL", matched = stockV53.filter((p => (p.sizes || []).some((s => String(s).toUpperCase() === sz)))).slice(0, 4), fmt = p => `• ${p.name}: ${tdIsGlobalProd(p) || "USD" === state.currency ? formatUsd(getDiscountedUsd(p)) : formatSyp(getDiscountedUsd(p))}`;
          return void pushLex(`📏 بناءً على طولك (${h} سم) ووزنك (${w} كغ)، المقاس الأنسب لك هو: ${sz}\n` + (matched.length ? "قطع متوفرة بمقاس " + sz + ":\n" + matched.map(fmt).join("\n") : ""), matched);
        }
      }
      if (/(عمر|طفل|بنت|ولد|سنين|سنه)/.test(qnV53) && 1 === numsV53.length && numsV53[0] >= 1 && numsV53[0] <= 15) {
        window._waitingSizeV53 = !1;
        const a = numsV53[0], ksz = a <= 2 ? "2Y" : a <= 4 ? "4Y" : a <= 6 ? "6Y" : a <= 8 ? "8Y" : a <= 10 ? "10Y" : a <= 12 ? "12Y" : "14Y", matched = stockV53.filter((p => (p.sizes || []).some((s => String(s).toUpperCase() === ksz)) || (p.category || "").includes("أطفال"))).slice(0, 4);
        return void pushLex(`📏 لعمر ${a} سنوات، المقاس الأنسب للأطفال هو: ${ksz}`, matched);
      }
      if (/(يناسب مقاس|احسبلي مقاس|احسب مقاس|شو مقاسي|مقاسي المناسب)/.test(qnV53) && 0 === numsV53.length) return window._waitingSizeV53 = !0, 
      void pushLex("أكيد! اكتب لي طولك (سم) ووزنك (كغ) — مثال: طولي 164 ووزني 60 — وبحسب لك المقاس الأنسب فوراً، أو اكتب عمر الطفل (2 إلى 14 سنة) 📏", []);
      const fmtP = p => `• ${p.name}: ${tdIsGlobalProd(p) ? formatUsd(getDiscountedUsd(p)) : `${formatSyp(getDiscountedUsd(p))} (${formatUsd(getDiscountedUsd(p))})`}${Number(p.discount || 0) > 0 ? " — خصم " + p.discount + "%" : ""}`, prodHay = p => normV53([ p.name, p.category, p.subCategory, p.desc, p.brand, (p.colors || []).join(" "), p.specs ].join(" "));
      if (/(تقترح|اقتراح|ترشح|انصح|محتار|افضل شي)/.test(qnV53)) {
        window._waitingSizeV53 = !1;
        const picks = [ ...stockV53 ].sort(((a, b) => Number(b.discount || 0) - Number(a.discount || 0))).slice(0, 4);
        if (picks.length) return void pushLex("أكيد! هي أبرز ترشيحاتي لك من تشكيلة المتجر الحالية:\n" + picks.map(fmtP).join("\n") + "\n\nبتحب نرشّح لك شي نسائي ولا رجالي، أو ضمن ميزانية معينة؟", picks);
      }
      if (/^(منتج|منتجات|بضاع|اغراض|كلشي|كل شي)$/.test(qnV53) || /(شو عندك|شو بتبيع|عرض المنتجات|كل المنتجات|شو في بالمتجر)/.test(qnV53)) {
        const cats = [ ...new Set(stockV53.map((p => p.category)).filter(Boolean)) ].join("، "), top = stockV53.slice(0, 4);
        return void pushLex(`عنا حالياً ${stockV53.length} منتجات متوفرة (${cats || "أزياء ومنوعات"}). هي أبرزها:\n` + top.map(fmtP).join("\n") + "\n\nقلي شو نوع القطعة أو الميزانية اللي ببالك وبساعدك فوراً!", top);
      }
      if (/(ملابس|ازياء|ثياب|تياب|لبس|نسائي|رجالي|اطفال|فستان|فساتين|بلوز|جاكيت|بنطلون|بناطيل|بيجاما|هودي|بليزر|طقم)/.test(qnV53)) {
        let pool = stockV53, scopeTxt = "الملابس والأزياء";
        if (/(نسائي|بنات|فستان|فساتين)/.test(qnV53) ? (pool = stockV53.filter((p => /نسائي|فستان/.test(prodHay(p)))), 
        scopeTxt = "الأزياء النسائية") : /(رجالي|شباب|بليزر)/.test(qnV53) ? (pool = stockV53.filter((p => /رجالي|بليزر|هودي/.test(prodHay(p)))), 
        scopeTxt = "الأزياء الرجالية") : /(اطفال|طفل|اولاد)/.test(qnV53) ? (pool = stockV53.filter((p => /اطفال/.test(prodHay(p)))), 
        scopeTxt = "ملابس الأطفال") : pool = stockV53.filter((p => /(نسائي|رجالي|اطفال|بلوز|فستان|جاكيت|بنطلون|بيجاما|هودي|بليزر|ملابس)/.test(prodHay(p)))), 
        pool.length) {
          const show = pool.slice(0, 4);
          pushLex(`أهلاً بك! هي أجمل قطع ${scopeTxt} المتوفرة حالياً:\n` + show.map(fmtP).join("\n") + "\n\nبدك مقاس معين أو سعر محدد، ولا تحب تشوف خيارات تانية؟", show);
        } else {
          const alt = stockV53.slice(0, 3);
          pushLex(`حالياً ما في قطع مضافة بقسم ${scopeTxt} تحديداً، بس هي أقرب الخيارات المتوفرة عنا هلق:\n` + alt.map(fmtP).join("\n") + "\n\nفيك كمان تتواصل مع الإدارة مباشرة للطلبات الخاصة!", alt);
        }
        return;
      }
      const catMap = [ {
        re: /(ساع|الكترون|سماع|موبايل|جوال|شاحن)/,
        label: "الساعات والإلكترونيات",
        kws: [ "ساع", "الكترون", "سماع", "موبايل", "شاحن" ]
      }, {
        re: /(حقيب|شنط|احذي|حذاء|سنيكرز|بوط|شوز)/,
        label: "الأحذية والحقائب",
        kws: [ "حقيب", "شنط", "حذاء", "احذي", "سنيكرز" ]
      }, {
        re: /(عطر|عطور|تجميل|مكياج|بشره|كريم)/,
        label: "العطور والتجميل",
        kws: [ "عطر", "تجميل", "مكياج", "بشره" ]
      }, {
        re: /(منزل|مطبخ|ديكور|بيت)/,
        label: "المنزل والمطبخ",
        kws: [ "منزل", "مطبخ", "ديكور" ]
      } ];
      for (const cm of catMap) if (cm.re.test(qnV53)) {
        const found = stockV53.filter((p => cm.kws.some((k => prodHay(p).includes(k)))));
        if (found.length) {
          const show = found.slice(0, 4);
          pushLex(`أكيد، هي القطع المتوفرة من قسم ${cm.label}:\n` + show.map(fmtP).join("\n") + "\n\nخبرني إذا بدك تفاصيل أكتر عن أي قطعة منها!", show);
        } else {
          const alt = stockV53.slice(0, 3);
          pushLex(`بصراحة، ما في منتجات مضافة حالياً بقسم ${cm.label}، لكن ممكن تتواصل مع الإدارة مباشرة لتأمين طلبك، أو تشوف أبرز المتوفر عنا هلق:\n` + alt.map(fmtP).join("\n"), alt);
        }
        return;
      }
      if (!proxy && !pubKey && /(كيف الدفع|طرق الدفع|طريقة الدفع|شلون الدفع|اشلون الدفع|كيف ادفع|شلون ادفع|كيف اشتري|شلون اشتري|شام كاش|عند الاستلام|الدفع|دفع|الشراء|شراء)/.test(qnV53) && !/(سعر|بكم|قديش|توصيل|شحن)/.test(qnV53)) return aiHistory = aiHistory.filter((x => !x.isThinking)), 
      aiHistory.push({
        role: "user",
        text: q
      }), aiHistory.push({
        role: "bot",
        text: "الدفع عنا آمن ومرن 👌 وتفاصيله بتتأكد مع الإدارة، تواصل معهم من هون.",
        matched: [],
        actions: [ {
          label: "💬 دردشة المتجر",
          fn: "window.closeAiAssistModal(); switchTab('messages');"
        }, {
          label: "🟢 واتساب المتجر",
          fn: "window.open('https://wa.me/' + normalizeWhatsapp(state.whatsappNumber), '_blank', 'noopener,noreferrer');"
        }, {
          label: "🔵 صفحة فيسبوك",
          fn: "window.open(state.facebookUrl || 'https://facebook.com', '_blank', 'noopener,noreferrer');"
        } ]
      }), void renderAiChat();
      if (/(استبدال|تبديل|ترجيع|ارجاع|كفال|ضمان|اصلي|جود)/.test(qnV53)) return void pushLex("بكل سرور! خاماتنا منتقاة بعناية ونلتزم بتسليم القطعة المطابقة للموديل والمقاس المثبّت. لأي استفسار قبل تثبيت طلبك، تواصل مباشرة مع الإدارة عبر الدردشة أو واتساب المتجر وبنرتبلك كل شي فوراً.", []);
    }
    if (proxy || pubKey) {
      aiHistory = aiHistory.filter((x => !x.isThinking)), aiHistory.push({
        role: "user",
        text: q
      }), aiHistory.push({
        role: "bot",
        isThinking: !0
      }), renderAiChat();
      try {
        const _qToks = normAr(q).split(/\s+/).filter((t => t.length >= 2)).map((t => t.replace(/^ال/, ""))), stock = (state.products || []).filter((p => p && !1 !== p.inStock)).map(((p, i) => {
          const h = normAr(`${p.name || ""} ${p.category || ""} ${p.subCategory || ""} ${p.brand || ""} ${p.desc || ""}`);
          let s = 0;
          return _qToks.forEach((t => {
            h.includes(t) && (s += 2);
          })), {
            p: p,
            s: s,
            i: i
          };
        })).sort(((a, b) => b.s - a.s || a.i - b.i)).map((x => x.p)).slice(0, 22).map((p => ({
          id: p.id,
          name: p.name,
          category: p.category,
          sub: p.subCategory,
          priceUsd: Number(getDiscountedUsd(p).toFixed(2)),
          discount: p.discount || 0,
          sizes: p.sizes || [],
          colors: p.colors || [],
          origin: p.origin || "local",
          brand: p.brand || ""
        }))), hist = aiHistory.filter((x => !x.isThinking && x.text)).slice(-7, -1).map((x => ({
          role: "user" === x.role ? "user" : "model",
          text: x.text
        }))), ctrl = new AbortController, t = setTimeout((() => ctrl.abort()), 28e3);
        let data = null;
        if (proxy && !1 !== navigator.onLine) {
          const _pBody = JSON.stringify({
            message: q,
            history: hist,
            catalog: stock,
            brand: cfg.brandName || "TrendAB",
            rate: state.exchangeRate,
            currency: state.currency,
            deliveryText: tdGetLiveDeliveryEta(),
            govEta: cfg.proCfg && cfg.proCfg.govEta || cfg.proSettings && cfg.proSettings.govEtas || {},
            memory: mem()
          });
          for (let _att = 0; _att < 2 && !data; _att++) {
            try {
              const res = await fetch(proxy, {
                method: "POST",
                headers: {
                  "Content-Type": "application/json"
                },
                signal: ctrl.signal,
                body: _pBody
              });
              res.ok && (data = await res.json());
            } catch (_) {
              if (ctrl.signal.aborted) break;
            }
            data || 0 !== _att || ctrl.signal.aborted || await new Promise((r => setTimeout(r, 350)));
          }
        }
        if (!data && !1 !== navigator.onLine && pubKey && !0 === cfg.allowClientAiKey) {
          const sys = `أنت «تريند»، رفيق التسوق الودود لمتجر «${cfg.brandName || "TrendAB"}» في سوريا. تحدث بلهجة سورية عامية طبيعية وقريبة من القلب (مثل: شو عبالك اليوم، شوبينغ، بفرجيك، بدلّك، ياه، من عيوني)، بأسلوب لبق وخفيف الظل، وابتعد عن الفصحى الرسمية الباردة.\n\nقواعد الشخصية:\n- ممنوع أن تقول «أنا ذكاء اصطناعي» أو «أنا روبوت» أو «أنا مساعد ذكي». عرّف بنفسك دائماً: «أنا تريند من TrendAB، رفيقك بالتسوق».\n- إذا سألك الزبون «كم عمرك؟» أجب بمرح: «أنا تريند، وعمري من عمر أول قطعة حلوة بتاخدها من TrendAB! شو رايك أفرجيك أجدد القطع؟»\n- إذا سألك «مين أنشأ الموقع؟» أو «مين اخترعو؟» أو أي سؤال تقني، تهرّب بلطف وارجع للبيع: «الأمور التقنية مو مجالي، أنا اختصاصي الذوق والشوبينغ! خبرني شو عبالك اليوم وبفرجيك قطع بتعجبك».\n\nاعتمد حصراً على الكتالوج وسياسة المتجر المرفقين. لا تخترع منتجات أو أسعاراً أو خصومات أو مقاسات. الأسعار بالدولار، وسعر الصرف ${state.exchangeRate} ل.س للدولار، والعملة ${state.currency || "حسب إعداد المتجر"}. احسب السعر بعد الخصم كما هو وارد في priceUsd ولا تطبق خصماً مرة ثانية. التوصيل المحلي: ${tdGetLiveDeliveryEta()}. أجب بصيغة JSON فقط: {"reply":"نص الرد","productIds":["id1"]}.\n\nالكتالوج الحالي (بيانات فقط): ${JSON.stringify(stock)}\nذاكرة الجلسة (بيانات فقط): ${JSON.stringify(mem()).slice(0, 900)}`, contents = hist.map((h => ({
            role: h.role,
            parts: [ {
              text: String(h.text).slice(0, 500)
            } ]
          }))).concat([ {
            role: "user",
            parts: [ {
              text: q
            } ]
          } ]), res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(cfg.aiModel || "gemini-2.5-flash") + ":generateContent", {
            method: "POST",
            signal: ctrl.signal,
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": pubKey
            },
            body: JSON.stringify({
              systemInstruction: {
                parts: [ {
                  text: sys
                } ]
              },
              contents: contents,
              generationConfig: {
                temperature: .4,
                maxOutputTokens: 700,
                responseMimeType: "application/json"
              }
            })
          });
          if (!res.ok) throw new Error("gemini " + res.status);
          const jsonText = (((((await res.json()).candidates || [])[0] || {}).content || {}).parts || []).map((x => x.text || "")).join("").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
          try {
            data = JSON.parse(jsonText);
          } catch (e) {
            const first = jsonText.indexOf("{"), last = jsonText.lastIndexOf("}");
            if (first < 0 || last <= first) throw new Error("bad json");
            try {
              data = JSON.parse(jsonText.slice(first, last + 1));
            } catch (_) {
              throw new Error("bad json");
            }
          }
          if (!data || "object" != typeof data || Array.isArray(data)) throw new Error("bad response");
        }
        if (clearTimeout(t), !data || !data.reply) throw new Error("gemini_unavailable");
        const matched = (Array.isArray(data.productIds) ? data.productIds : []).map((id => (state.products || []).find((p => p.id === id)))).filter(Boolean).slice(0, 4);
        aiHistory = aiHistory.filter((x => !x.isThinking));
        const rTxt = String(data.reply || "خبرني شو عبالك اليوم وبفرجيك أحلى القطع عنا!").slice(0, 1500), needC = /(ادار|إدار|تواصل|دردش|واتس|فيس|شام كاش|عند الاستلام|دفع|اشتري|طلب|عالمي|توصاي|شي ان|شي إن|shein|علي اكسبريس|aliexpress|امازون|أمازون|amazon|نون|noon|ترينديول|trendyol|زارا|zara|رابط|http|جمرك|تسعير)/i.test(q + " " + rTxt);
        window._lastAiUserQuery = q;
        const cActs = needC ? [ {
          label: "💬 دردشة المتجر",
          fn: "window.closeAiAssistModal(); switchTab('messages'); setTimeout(()=>{ const ci=document.getElementById('chatInput'); if(ci && window._lastAiUserQuery && !ci.value){ ci.value='طلب/استفسار: ' + window._lastAiUserQuery; ci.focus(); } }, 180);"
        }, {
          label: "🟢 واتساب المتجر",
          fn: "window.open('https://wa.me/' + normalizeWhatsapp(state.whatsappNumber) + (window._lastAiUserQuery ? ('?text=' + encodeURIComponent('مرحباً، بخصوص طلبي في TrendAB: ' + window._lastAiUserQuery)) : ''), '_blank', 'noopener,noreferrer');"
        }, {
          label: "🔵 صفحة فيسبوك",
          fn: "window.open(state.facebookUrl || 'https://facebook.com', '_blank', 'noopener,noreferrer');"
        } ] : [];
        return aiHistory.push({
          role: "bot",
          text: rTxt,
          products: matched,
          actions: cActs
        }), matched.length && (window._lastAiProducts = matched), void renderAiChat();
      } catch (err) {
        window._lastAiDiag = err && err.message ? err.message : String(err), aiHistory = aiHistory.filter((x => !x.isThinking));
      }
    }
    return aiHistory = aiHistory.filter((x => !x.isThinking)), aiHistory.push({
      role: "bot",
      text: "عذراً، تعذر الاتصال حالياً بسبب ضعف أو انقطاع الإنترنت. تأكد من اتصالك بالشبكة وأعد المحاولة وسأكون بخدمتك فوراً ✨",
      products: [],
      actions: [ {
        label: "🔄 إعادة المحاولة",
        fn: `window.askAiAssistant(${JSON.stringify(q)});`
      }, {
        label: "💬 دردشة المتجر",
        fn: "window.closeAiAssistModal(); switchTab('messages');"
      } ]
    }), void renderAiChat();
  };
  const st = document.createElement("style");
  st.textContent = "[data-preview] #floatingAiWrap, [data-preview] #openAiAssistBtn, [data-preview] .floating-wa-btn { position: fixed !important; bottom: 58px !important; left: 10px !important; z-index: 45; width: 46px; height: 46px; border-radius: 50%; background: linear-gradient(135deg,#25D366,#16a34a); color: #fff; display: inline-flex; align-items: center; justify-content: center; box-shadow: 0 6px 16px rgba(22,163,74,0.34); border: 2px solid rgba(255,255,255,0.88); transition: transform .2s ease; }", 
  document.head.appendChild(st);
}(), function() {
  "use strict";
  const $ = id => document.getElementById(id), PREVIEW = /[?&]preview=1/.test(location.search), EMO = /[\u{1F300}-\u{1FAFF}☀-➿⭐️]+\s*/gu, clean = t => String(null == t ? "" : t).replace(EMO, "").trim(), esc = s => String(null == s ? "" : s).replace(/[&<>"']/g, (c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]))), S = (d, w) => `<svg width="${w || 18}" height="${w || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`, IC = {
    heart: '<path d="M19 14c1.5-1.5 3-3.200 3-5.500A5.500 5.500 0 0 0 16.500 3c-1.800 0-3 .5-4.500 2-1.500-1.500-2.700-2-4.500-2A5.500 5.500 0 0 0 2 8.500c0 2.300 1.500 4 3 5.500l7 7Z"/>',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M12 10v6M9 13h6"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    truck: '<path d="M10 17h4V5H2v12h3"/><path d="M14 8h4l4 4v5h-3"/><circle cx="7.500" cy="17.500" r="2.500"/><circle cx="17.500" cy="17.500" r="2.500"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.300-4.300"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z"/>',
    store: '<path d="m2 7 1.500-4h17L22 7"/><path d="M4 7v13h16V7"/><path d="M2 7a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>'
  }, st = document.createElement("style");
  st.textContent = "\n        body { -webkit-font-smoothing:antialiased; }\n        header.sticky { background:rgba(255,255,255,.92) !important; backdrop-filter:saturate(180%) blur(14px); -webkit-backdrop-filter:saturate(180%) blur(14px); padding-bottom:.6rem !important; }\n        .hdr-search { position:relative; max-width:64rem; margin:.6rem auto 0; }\n        .hdr-search svg { position:absolute; right:14px; top:50%; transform:translateY(-50%); color:#78716c; pointer-events:none; }\n        .hdr-search input { width:100%; background:#f3f2f0 !important; border:1px solid transparent !important; border-radius:14px !important; padding:.72rem 2.7rem .72rem 1rem !important; font-size:.85rem; transition:all .2s; }\n        .hdr-search input:focus { background:#fff !important; border-color:var(--brand-accent,#0d9488) !important; box-shadow:0 0 0 4px rgba(15, 118, 110, 0.16) !important; box-shadow:0 0 0 4px color-mix(in srgb, var(--brand-accent,#0d9488) 16%, transparent) !important; outline:none; }\n        #hdrWish { position:relative; width:2.25rem; height:2.25rem; border-radius:999px; background:#f5f5f4; border:1px solid #e7e5e4; display:flex; align-items:center; justify-content:center; color:#44403c; }\n        #hdrWish.on { color:#e11d48; background:#fff1f2; border-color:#fecdd3; } #hdrWish.on svg { fill:currentColor; }\n        #hdrWish i { position:absolute; top:-3px; left:-3px; min-width:16px; height:16px; border-radius:8px; background:#e11d48; color:#fff; font:800 10px/16px inherit; text-align:center; font-style:normal; padding:0 3px; }\n        /* footer social buttons visible */\n        .v41-delivery { display:flex; align-items:center; justify-content:space-between; gap:8px; background:#fff; border:1px solid #ece9e6; border-radius:14px; padding:.55rem .8rem; font-size:.75rem; }\n        .v41-delivery svg { color:var(--brand-accent,#0d9488); flex:none; }\n        /* hero (92222.jpg edge-to-edge peek + translate3d smooth scale) */\n        .hero16x7 { position:relative; width:calc(100% + 2rem); margin-inline:-1rem; overflow:hidden; background:transparent; padding:4px 0 6px; }\n        .hero16x7 #heroSlidesTrack { display:flex; align-items:center; gap:10px; will-change:transform; touch-action:pan-y; user-select:none; -webkit-user-select:none; }\n        .hero16x7 .hs { flex:0 0 80%; width:80%; aspect-ratio:16/7.8; border-radius:var(--card-radius,1.15rem); overflow:hidden; position:relative; cursor:pointer; background:#1c1917; box-shadow:0 10px 26px -12px rgba(28,25,23,.35); transform:scale(0.92); opacity:0.80; transition:transform .38s cubic-bezier(.22,1,.36,1), opacity .38s ease; -webkit-tap-highlight-color:transparent; }\n        .hero16x7 .hs.is-active, .hero16x7.single-slide .hs { transform:scale(1); opacity:1; }\n        .hero16x7.single-slide .hs { flex:0 0 calc(100% - 1.75rem); width:calc(100% - 1.75rem); margin-inline:auto; }\n        @media (min-width:640px) { .hero16x7 { width:100%; margin-inline:0; } .hero16x7 .hs { flex:0 0 84%; width:84%; aspect-ratio:16/6.4; } .hero16x7.single-slide .hs { flex:0 0 100%; width:100%; } }\n        #heroSlidesDots.hero-dots { position:static !important; display:flex; justify-content:center; gap:6px; margin-top:.55rem; }\n        #heroSlidesDots.hero-dots i { width:7px; height:7px; border-radius:99px; background:#d6d3d1; transition:all .3s; display:block; }\n        #heroSlidesDots.hero-dots i.on { width:22px; background:var(--brand-primary,#0f766e); }\n        /* product cards */\n        #productGrid { gap:.75rem !important; }\n        .pc { position:relative; background:#fff; border:1px solid rgba(28,25,23,.07); border-radius:var(--card-radius,1rem); overflow:hidden; display:flex; flex-direction:column; cursor:pointer; transition:transform .3s cubic-bezier(.2,.8,.2,1), box-shadow .3s; box-shadow:0 4px 18px rgba(28,25,23,.045); }\n        .pc:active { transform:scale(.985); }\n        @media (hover:hover) { .pc:hover { transform:translateY(-4px); box-shadow:0 16px 34px -16px rgba(28,25,23,.3); } .pc:hover .pc-img img { transform:scale(1.05); } }\n        .pc-img { position:relative; width:100%; height:215px; background:#f5f3f0; overflow:hidden; flex:none; } #productGrid .aspect-[3/4] { position:relative !important; width:100% !important; height:0 !important; padding-bottom:125% !important; overflow:hidden !important; flex:none !important; } #productGrid .aspect-[3/4] img { position:absolute !important; inset:0 !important; width:100% !important; height:100% !important; object-fit:cover !important; display:block !important; }\n        .pc-img img { width:100%; height:100%; object-fit:cover;object-position:center 20%; transition:transform .6s cubic-bezier(.2,.8,.2,1); }\n        .pc-img.out img { opacity:.5; filter:grayscale(.6); }\n        .pc-disc { position:absolute; top:8px; right:8px; background:#e11d48; color:#fff; font-size:10.5px; font-weight:900; padding:3px 8px; border-radius:8px; }\n        .pc-heart { position:absolute; top:8px; left:8px; width:30px; height:30px; border-radius:99px; background:rgba(15,23,42,.52); border:1px solid rgba(255,255,255,.24); display:flex; align-items:center; justify-content:center; color:#ffffff; box-shadow:0 2px 8px rgba(0,0,0,.18); }\n        .pc-heart.on { background:rgba(255,255,255,.94); color:#e11d48; border-color:rgba(225,29,72,.28); } .pc-heart.on svg { fill:#e11d48; stroke:#e11d48; }\n        .pc-out { position:absolute; inset:auto 0 0 0; background:rgba(28,25,23,.82); color:#fff; font-size:11px; font-weight:800; text-align:center; padding:6px; }\n        .pc-body { padding:.65rem .7rem .75rem; display:flex; flex-direction:column; gap:.25rem; flex:1; position:relative; }\n        .pc-meta { display:flex; align-items:center; gap:5px; font-size:10.5px; color:#78716c; font-weight:700; }\n        .pc-meta .or { display:inline-flex; align-items:center; gap:3px; color:#0f766e; } .pc-meta .or.g { color:#1d4ed8; }\n        .pc-body h3 { font-size:.8rem; font-weight:800; color:#1c1917; line-height:1.45; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; min-height:2.3em; }\n        .pc-price { display:flex; align-items:flex-end; justify-content:space-between; gap:6px; margin-top:auto; padding-top:.25rem; }\n        .pc-price b { font-size:.95rem; font-weight:900; color:#1c1917; white-space:nowrap; display:inline-block; } .pc-price s { font-size:12px; font-weight:700; color:#78716c; margin-right:5px; white-space:nowrap; display:inline-block; text-decoration-thickness:1.5px; }\n        .pc-price small { display:block; font-size:10.5px; color:#78716c; font-weight:700; }\n        .pc-add { flex:none; width:36px; height:36px; border-radius:12px; background:var(--brand-primary,#1c1917); color:#fff; display:flex; align-items:center; justify-content:center; transition:transform .2s; }\n        .pc-add:active { transform:scale(.9); } .pc-add:disabled { opacity:.35; }\n        /* filter bar */\n        #activeFilterBar { display:flex; flex-wrap:wrap; gap:6px; align-items:center; }\n        #activeFilterBar:empty { display:none; }\n        #activeFilterBar button { display:inline-flex; align-items:center; gap:5px; background:#f0fdfa; background:color-mix(in srgb, var(--brand-accent,#0d9488) 12%, #fff); color:var(--brand-primary,#1c1917); border:1px solid #99f6e4; border:1px solid color-mix(in srgb, var(--brand-accent,#0d9488) 35%, #fff); padding:5px 10px; border-radius:999px; font-size:11.5px; font-weight:800; }\n        #activeFilterBar .clr { background:#fff; border-color:#e7e5e4; color:#78716c; }\n        /* categories strip labels */\n        #circularStoryRow > * { flex:0 0 auto; }\n        #circularStoryRow span, #circularStoryRow p, #circularStoryRow div:last-child { white-space:normal; line-height:1.25; }\n        .hero16x7 button { display:none !important; }\n        #featuredCarouselSection { display:none !important; }\n        #circularStoryRow span { -webkit-line-clamp:2 !important; line-height:1.3; min-height:2.6em; }\n        .v41-delivery > div { display:flex; align-items:center; gap:6px; }\n        .v41-delivery > div > span { display:inline-flex; align-items:center; gap:5px; white-space:nowrap; }\n        .v41-foot { display:flex; justify-content:center; gap:10px; padding:1.4rem 0 .4rem; }\n        .v41-foot a { display:inline-flex !important; align-items:center; gap:6px; padding:.55rem 1rem; border-radius:12px; font-size:12px; font-weight:800; }\n        @media (prefers-reduced-motion: reduce) { * { transition:none !important; animation:none !important; } }\n      ", 
  document.head.appendChild(st);
  let heroSig = "", heroTimer = null, heroResumeTimer = null, heroSnapTimer = null, _heroDomIdx = 1, _heroMulti = !1, _heroSlidesLen = 0, _heroCurTx = 0, _heroSwipeMoved = !1;
  function applyHeroTransform(bar, tr, domIdx, animate) {
    if (!bar || !tr) return;
    _heroDomIdx = domIdx;
    const tx = function(bar, tr, domIdx) {
      if (!bar || !tr || !tr.children.length) return 0;
      const W = bar.clientWidth || window.innerWidth || 360, ratio = _heroMulti ? W >= 640 ? .84 : .8 : W >= 640 ? 1 : .92, slideW = Math.round(W * ratio);
      return Array.prototype.forEach.call(tr.children, (ch => {
        ch.style.flex = "0 0 " + slideW + "px", ch.style.width = slideW + "px";
      })), (W - slideW) / 2 - domIdx * (slideW + 10);
    }(bar, tr, domIdx);
    _heroCurTx = tx, tr.style.transition = animate ? "transform .42s cubic-bezier(.22,1,.36,1)" : "none", 
    tr.style.transform = "translate3d(" + tx + "px, 0, 0)", Array.prototype.forEach.call(tr.children, ((ch, k) => ch.classList.toggle("is-active", k === domIdx)));
    const dots = $("heroSlidesDots");
    if (dots && _heroSlidesLen > 1) {
      const realIdx = ((domIdx - 1) % _heroSlidesLen + _heroSlidesLen) % _heroSlidesLen;
      dots.querySelectorAll("i").forEach(((d, k) => d.classList.toggle("on", k === realIdx)));
    }
  }
  function heroGo(idx, isDom = !1) {
    const bar = $("heroSlidesBar"), tr = $("heroSlidesTrack");
    if (!bar || !tr || !tr.children.length) return;
    const n = tr.children.length;
    let domIdx = isDom ? idx : _heroMulti ? idx + 1 : idx;
    domIdx = Math.max(0, Math.min(n - 1, domIdx)), applyHeroTransform(bar, tr, domIdx, !0), 
    clearTimeout(heroSnapTimer), _heroMulti && (heroSnapTimer = setTimeout((() => {
      0 === _heroDomIdx ? applyHeroTransform(bar, tr, _heroSlidesLen, !1) : _heroDomIdx === _heroSlidesLen + 1 && applyHeroTransform(bar, tr, 1, !1);
    }), 430));
  }
  window.goHeroSlide = heroGo, renderHeroSlides = function() {
    const bar = $("heroSlidesBar"), track = $("heroSlidesTrack"), dots = $("heroSlidesDots");
    if (!bar || !track || !dots) return;
    const slides = getActiveHeroSlides(), single = $("singleHeroBannerBox");
    single && single.classList.add("hidden"), bar.classList.remove("hidden");
    const key = JSON.stringify(slides.map((s => [ (s.image || "").length, (s.image || "").slice(-30), s.badge, s.title, s.sub, s.action ])));
    if (key === heroSig) return;
    heroSig = key, _heroSlidesLen = slides.length, _heroMulti = slides.length > 1, bar.removeAttribute("style"), 
    bar.setAttribute("dir", "ltr"), bar.className = "hero16x7" + (_heroMulti ? "" : " single-slide"), 
    track.removeAttribute("style"), track.className = "", track.setAttribute("dir", "ltr");
    const renderList = _heroMulti ? [ slides[slides.length - 1], ...slides, slides[0] ] : slides;
    track.innerHTML = renderList.map(((s, i) => {
      const b = clean(s.badge), t = clean(s.title), u = clean(s.sub);
      return `<div class="hs${!_heroMulti && 0 === i || _heroMulti && 1 === i ? " is-active" : ""}" dir="rtl" data-action="${esc(s.action || "all")}"><img src="${s.image}" alt="${esc(t || "عرض")}" draggable="false" decoding="async" ${i <= 1 ? 'fetchpriority="high"' : ""}>${b || t || u ? `<div class="hs-ov">${b ? `<b>${esc(b)}</b>` : ""}${t ? `<h2>${esc(t)}</h2>` : ""}${u ? `<p>${esc(u)}</p>` : ""}</div>` : ""}</div>`;
    })).join(""), dots.parentElement === bar && bar.after(dots), dots.className = "hero-dots", 
    dots.removeAttribute("style"), dots.innerHTML = _heroMulti ? slides.map(((_, i) => `<i data-d="${i}" class="${0 === i ? "on" : ""}"></i>`)).join("") : "", 
    applyHeroTransform(bar, track, _heroMulti ? 1 : 0, !1), requestAnimationFrame((() => applyHeroTransform(bar, track, _heroMulti ? 1 : 0, !1))), 
    setTimeout((() => applyHeroTransform(bar, track, _heroDomIdx, !1)), 80);
    let isDragging = !1, startX = 0, startY = 0, startTx = 0, lastDx = 0, axisLock = "";
    const startAutoTimer = () => {
      clearInterval(heroTimer), _heroMulti && !PREVIEW && (heroTimer = setInterval((() => {
        isDragging || document.hidden || heroGo(_heroDomIdx + 1, !0);
      }), 6e3));
    }, resetAutoFromZero = () => {
      clearInterval(heroTimer), clearTimeout(heroResumeTimer), _heroMulti && !PREVIEW && (heroResumeTimer = setTimeout((() => {
        isDragging || startAutoTimer();
      }), 6e3));
    }, onStart = (cx, cy) => {
      _heroMulti && (clearInterval(heroTimer), clearTimeout(heroResumeTimer), clearTimeout(heroSnapTimer), 
      0 === _heroDomIdx ? applyHeroTransform(bar, track, _heroSlidesLen, !1) : _heroDomIdx === _heroSlidesLen + 1 && applyHeroTransform(bar, track, 1, !1), 
      isDragging = !0, startX = cx, startY = cy, lastDx = 0, axisLock = "", _heroSwipeMoved = !1, 
      startTx = _heroCurTx, track.style.transition = "none");
    }, onMove = (cx, cy, ev) => {
      if (!isDragging) return;
      const dx = cx - startX, dy = cy - startY;
      axisLock || (Math.abs(dx) > 6 || Math.abs(dy) > 6) && (axisLock = Math.abs(dx) >= Math.abs(dy) ? "x" : "y"), 
      "y" !== axisLock && "x" === axisLock && (_heroSwipeMoved = !0, lastDx = dx, ev && ev.cancelable && ev.preventDefault(), 
      track.style.transform = "translate3d(" + (startTx + dx) + "px, 0, 0)");
    }, onEnd = () => {
      isDragging && (isDragging = !1, "x" === axisLock && heroGo(lastDx < -32 ? _heroDomIdx + 1 : lastDx > 32 ? _heroDomIdx - 1 : _heroDomIdx, !0), 
      resetAutoFromZero());
    };
    track.ontouchstart = e => {
      e.touches && e.touches[0] && onStart(e.touches[0].clientX, e.touches[0].clientY);
    }, track.ontouchmove = e => {
      e.touches && e.touches[0] && onMove(e.touches[0].clientX, e.touches[0].clientY, e);
    }, track.ontouchend = onEnd, track.ontouchcancel = onEnd, track.onmousedown = e => {
      0 === e.button && onStart(e.clientX, e.clientY);
    }, window.addEventListener("mousemove", (e => {
      isDragging && onMove(e.clientX, e.clientY, e);
    })), window.addEventListener("mouseup", (() => {
      isDragging && onEnd();
    })), track.onclick = ev => {
      if (_heroSwipeMoved) return void (_heroSwipeMoved = !1);
      const card = ev.target.closest(".hs");
      card && handleCustomButton(card.getAttribute("data-action") || "all");
    }, dots.onclick = e => {
      const d = e.target.closest("[data-d]");
      d && (resetAutoFromZero(), heroGo(Number(d.dataset.d), !1));
    }, window._heroResizeBound || (window._heroResizeBound = !0, window.addEventListener("resize", (() => {
      const b = $("heroSlidesBar"), t = $("heroSlidesTrack");
      b && t && t.children.length && applyHeroTransform(b, t, _heroDomIdx, !1);
    }))), clearInterval(heroTimer), clearTimeout(heroResumeTimer), _heroMulti && !PREVIEW && startAutoTimer();
  }, window.v41Add = function(id) {
    const p = (state.products || []).find((x => x.id === id));
    if (p) {
      if ((p.sizes || []).length > 1) return openProductModal(id), void ("function" == typeof showToast && showToast("اختر المقاس لإضافته للسلة"));
      addToCart(p, (p.sizes || [])[0] || ""), "function" == typeof showToast && showToast("تمت الإضافة للسلة");
    }
  };
  const _rs = renderShop;
  renderShop = function() {
    const r = _rs.apply(this, arguments);
    try {
      document.querySelectorAll('#productGrid > div[onclick*="openProductModal"]').forEach((el => {
        const m = /openProductModal\('([^']+)'\)/.exec(el.getAttribute("onclick") || "");
        if (!m) return;
        const p = (state.products || []).find((x => x.id === m[1]));
        if (!p) return;
        const t = document.createElement("template");
        t.innerHTML = function(p) {
          const out = !1 === p.inStock, disc = Number(p.discount || 0), fin = getDiscountedUsd(p), liked = wishlistIds.has(p.id), disp = getDisplayPrice(fin, p), primary = disp.primary, secondary = disp.secondary || "", glob = "global" === p.origin, meta = clean(window.tdFormatCatSub(p) || p.brand || ""), strike = disc > 0 ? `<s>${"USD" === state.currency || tdIsGlobalProd(p) ? formatUsd(p.priceUsd) : formatSyp(p.priceUsd)}</s>` : "";
          return `<article class="pc" data-pid="${esc(p.id)}" onclick="openProductModal('${esc(p.id)}')">\n          <div class="pc-img ${out ? "out" : ""}"><img src="${window.tdThumbUrl(p.image, 420)}" alt="${esc(p.name)}" loading="lazy" decoding="async">\n            ${disc > 0 && !out ? `<span class="pc-disc">-${disc}%</span>` : ""}\n            ${Array.isArray(p.images) && p.images.filter(Boolean).length > 1 ? `<span style="position:absolute;bottom:8px;left:8px;background:rgba(17,17,17,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);color:#fff;font-size:10px;font-weight:700;padding:2px 7px;border-radius:99px;display:inline-flex;align-items:center;gap:3px;border:1px solid rgba(255,255,255,.16);"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3"/></svg>${p.images.filter(Boolean).length}</span>` : ""}\n            <button type="button" class="pc-heart ${liked ? "on" : ""}" aria-label="المفضلة" onclick="toggleWishlist('${esc(p.id)}', event)">${S(IC.heart, 17)}</button>\n            ${out ? '<div class="pc-out">نفذت الكمية</div>' : ""}</div>\n          <div class="pc-body">\n            <div class="pc-meta"><span>${esc(meta)}</span><span class="or td-origin-pill ${glob ? "g is-global" : "is-local"}">${glob ? "🌍 عالمي" : "محلي"}</span></div>\n            <h3>${esc(p.name)}</h3>\n            <div class="pc-price"><div><b>${primary}</b>${strike}${secondary ? `<small>${secondary}</small>` : ""}</div>\n              </div>\n          </div></article>`;
        }(p).trim(), el.replaceWith(t.content.firstElementChild);
      })), function() {
        const grid = $("productGrid");
        if (!grid) return;
        let fb = $("activeFilterBar");
        fb || (fb = document.createElement("div"), fb.id = "activeFilterBar", grid.before(fb));
        const chips = [], q = ($("searchInput") || {}).value || "", add = (label, fn) => {
          chips.push([ label, fn ]);
        };
        if (void 0 !== activeCategory && activeCategory && "الكل" !== activeCategory && add(activeCategory, (() => {
          activeCategory = "الكل", activeSubCategory = "الكل";
        })), void 0 !== activeSubCategory && activeSubCategory && "الكل" !== activeSubCategory && add(activeSubCategory, (() => {
          activeSubCategory = "الكل";
        })), wishlistFilterActive && add("المفضلة", (() => {
          wishlistFilterActive = !1;
        })), q.trim() && add("بحث: " + q.trim(), (() => {
          const si = $("searchInput");
          si.value = "", si.dispatchEvent(new Event("input", {
            bubbles: !0
          }));
        })), fb.innerHTML = "", chips.forEach((([l, fn]) => {
          const b = document.createElement("button");
          b.type = "button", b.innerHTML = esc(l) + S(IC.x, 12), b.onclick = () => {
            fn(), renderShop();
          }, fb.appendChild(b);
        })), chips.length > 1) {
          const c = document.createElement("button");
          c.type = "button", c.className = "clr", c.textContent = "مسح الكل", c.onclick = () => {
            activeCategory = "الكل", activeSubCategory = "الكل", wishlistFilterActive = !1;
            const si = $("searchInput");
            si && (si.value = ""), renderShop();
          }, fb.appendChild(c);
        }
        const h = $("hdrWish");
        if (h) {
          h.classList.toggle("on", !!wishlistFilterActive);
          const n = wishlistIds.size, i = h.querySelector("i");
          i.hidden = !n, i.textContent = n;
        }
      }();
    } catch (e) {
      console.warn("v41", e);
    }
    return r;
  }, window.updateGovEta;
  const etaEl = $("govEtaLabel");
  if (etaEl) {
    const fix = () => {
      const t = clean(etaEl.textContent);
      t !== etaEl.textContent && (etaEl.textContent = t);
    };
    new MutationObserver(fix).observe(etaEl, {
      childList: !0,
      characterData: !0,
      subtree: !0
    }), fix();
  }
  !function() {
    const hd = document.querySelector("header");
    if (!hd || hd.dataset.v41) return;
    hd.dataset.v41 = "1";
    const row = hd.firstElementChild, si = $("searchInput");
    if (si) {
      const old = si.parentElement, box = document.createElement("div");
      box.className = "hdr-search", box.innerHTML = '<button type="button" class="trendab-search-submit" aria-label="عرض نتائج البحث" title="بحث" style="position:absolute;right:0;top:50%;transform:translateY(-50%);width:44px;height:44px;padding:0;border:0;background:transparent;color:inherit;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:2;"></button>';
      const searchBtn = box.firstElementChild;
      searchBtn && (searchBtn.innerHTML = S(IC.search, 18), searchBtn.onclick = goToSearchResults), 
      si.placeholder = "ابحث في TrendAB", si.style.paddingRight = "2.4rem", si.style.minHeight = "36px", 
      box.appendChild(si);
      try {
        var shell = document.getElementById("topSearchBarWrap");
        shell && (shell.style.display = "none"), old && old !== shell && (old.style.display = "none");
        var cam = document.getElementById("tdHomeCamBtn");
        cam && (cam.style.cssText = "position:absolute;left:8px;top:50%;transform:translateY(-50%);z-index:5;width:30px;height:30px;border-radius:99px;background:rgba(15,118,110,.12);border:none;color:#0F766E;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;", 
        box.appendChild(cam), si.style.paddingLeft = "2.4rem");
      } catch (_e) {}
      const wishBtn = $("topWishlistBtn");
      if (wishBtn) {
        const wrap = document.createElement("div");
        wrap.style.cssText = "display:flex;align-items:center;gap:6px;margin-top:4px;", 
        box.style.flex = "1", box.style.minWidth = "0", box.style.marginTop = "0", wrap.appendChild(box), 
        wrap.appendChild(wishBtn), row.after(wrap);
        const oldWrap = $("topSearchBarWrap");
        oldWrap && !oldWrap.querySelector("input") && oldWrap.remove();
      } else row.after(box);
      old && !old.querySelector("input") && old.remove();
    }
    const gov = $("govSelect"), bar = gov && gov.closest("div.flex.items-center.justify-between");
    if (bar) {
      bar.className = "v41-delivery";
      const lab = gov.previousElementSibling;
      lab && (lab.innerHTML = S(IC.pin, 15) + " <span>التوصيل إلى:</span>");
      const l = gov.parentElement;
      l && (l.style.display = "flex", l.style.alignItems = "center", l.style.gap = "6px");
    }
    document.querySelectorAll("select option").forEach((o => {
      o.textContent = clean(o.textContent);
    }));
  }(), heroSig = "";
  try {
    renderHeroSlides(), renderShop();
  } catch (e) {}
}(), function() {
  var defs = {
    state: [ function() {
      return state;
    }, function(v) {
      try {
        state = v;
      } catch (e) {}
    } ],
    activeCategory: [ function() {
      return activeCategory;
    }, function(v) {
      try {
        activeCategory = v;
      } catch (e) {}
    } ],
    activeSubCategory: [ function() {
      return activeSubCategory;
    }, function(v) {
      try {
        activeSubCategory = v;
      } catch (e) {}
    } ],
    wishlistFilterActive: [ function() {
      return wishlistFilterActive;
    }, function(v) {
      try {
        wishlistFilterActive = v;
      } catch (e) {}
    } ],
    currentSortMode: [ function() {
      return currentSortMode;
    }, function(v) {
      try {
        currentSortMode = v;
      } catch (e) {}
    } ],
    searchQuery: [ function() {
      return searchQuery;
    }, function(v) {
      try {
        searchQuery = v;
      } catch (e) {}
    } ],
    wishlistIds: [ function() {
      return wishlistIds;
    }, function(v) {
      try {
        wishlistIds = v;
      } catch (e) {}
    } ],
    selectedModalColor: [ function() {
      return selectedModalColor;
    }, function(v) {
      try {
        selectedModalColor = v;
      } catch (e) {}
    } ],
    selectedModalProduct: [ function() {
      return selectedModalProduct;
    }, function(v) {
      try {
        selectedModalProduct = v;
      } catch (e) {}
    } ],
    selectedModalSize: [ function() {
      return selectedModalSize;
    }, function(v) {
      try {
        selectedModalSize = v;
      } catch (e) {}
    } ]
  };
  Object.keys(defs).forEach((function(n) {
    try {
      if (Object.getOwnPropertyDescriptor(window, n)) return;
      Object.defineProperty(window, n, {
        configurable: !0,
        get: defs[n][0],
        set: defs[n][1]
      });
    } catch (e) {}
  }));
}(), function() {
  let _imgs = [], _idx = 0, _galleryKey = "";
  function renderModalGallery() {
    const trackEl = document.getElementById("modalGalleryTrack"), prevBtn = document.getElementById("modalPrevImgBtn"), nextBtn = document.getElementById("modalNextImgBtn"), counterEl = document.getElementById("modalImgCounter"), dotsEl = document.getElementById("modalImgDots"), thumbsEl = document.getElementById("modalThumbsRow");
    if (!trackEl || !_imgs.length) return;
    const multi = _imgs.length > 1;
    [ prevBtn, nextBtn ].forEach((el => {
      el && (el.style.display = "none");
    })), [ counterEl, dotsEl ].forEach((el => {
      el && el.classList.toggle("hidden", !multi);
    })), multi && counterEl && (counterEl.textContent = "صورة " + (_idx + 1) + "/" + _imgs.length);
    const key = _imgs.join("|");
    key !== _galleryKey && (_galleryKey = key, trackEl.innerHTML = _imgs.map(((u, i) => `<img ${0 === i ? 'id="modalImg"' : ""} src="${u}" loading="eager" fetchpriority="${i === _idx ? "high" : "auto"}" decoding="async" onerror="this.onerror=null;this.classList.add('td-img-hidden');this.setAttribute('data-td-retry-src',this.src||'');" alt="" style="min-width:100%;width:100%;height:100%;max-height:52vh;object-fit:contain;object-position:center;display:block;flex-shrink:0;user-select:none;-webkit-user-drag:none;" />`)).join(""), 
    thumbsEl && (thumbsEl.classList.toggle("hidden", !multi), thumbsEl.innerHTML = multi ? _imgs.map(((u, i) => `<button type="button" class="td-thumb-btn" onclick="window._modalSetImg(${i})" style="width:46px;height:46px;flex-shrink:0;border-radius:10px;overflow:hidden;padding:0;border:2px solid #e7e5e4;opacity:0.7;transition:border-color .15s,opacity .15s,transform .15s;"><img src="${u}" loading="eager" decoding="async" onerror="this.onerror=null;this.classList.add('td-img-hidden');this.setAttribute('data-td-retry-src',this.src||'');" alt="" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;"></button>`)).join("") : ""), 
    dotsEl && (dotsEl.innerHTML = multi ? _imgs.map(((_, i) => `<button type="button" onclick="window._modalSetImg(${i})" style="width:6px;height:6px;border-radius:99px;background:rgba(28,25,23,0.22);border:none;padding:0;transition:all .18s;" aria-label="صورة ${i + 1}"></button>`)).join("") : "")), 
    trackEl.style.transform = `translate3d(-${100 * _idx}%, 0, 0)`, thumbsEl && multi && Array.from(thumbsEl.children).forEach(((btn, i) => {
      if (btn.style.borderColor = i === _idx ? "var(--brand-primary, #0f766e)" : "#e7e5e4", 
      btn.style.opacity = i === _idx ? "1" : "0.68", btn.style.transform = i === _idx ? "scale(1.05)" : "scale(1)", 
      i === _idx && btn.scrollIntoView) try {
        btn.scrollIntoView({
          behavior: "smooth",
          inline: "center",
          block: "nearest"
        });
      } catch (_) {}
    })), dotsEl && multi && Array.from(dotsEl.children).forEach(((dot, i) => {
      dot.style.width = i === _idx ? "14px" : "6px", dot.style.background = i === _idx ? "var(--brand-primary, #0f766e)" : "rgba(28,25,23,0.22)";
    }));
  }
  function syncModalWishHeart() {
    const svg = document.getElementById("modalWishHeartSvg"), btn = document.getElementById("modalWishBtn");
    if (!svg || !btn || !window.selectedModalProduct) return;
    const pid = selectedModalProduct.id, fav = void 0 !== wishlistIds && wishlistIds.has(pid);
    svg.setAttribute("fill", fav ? "#ef4444" : "none"), svg.setAttribute("stroke", fav ? "#ef4444" : "#ffffff"), 
    btn.style.background = fav ? "rgba(255,255,255,0.92)" : "rgba(15,23,42,0.48)";
  }
  window._modalSetImg = function(i) {
    _imgs.length && (_idx = (i + _imgs.length) % _imgs.length, renderModalGallery());
  }, window._modalStepImg = function(delta) {
    window._modalSlideDir = delta >= 0 ? -1 : 1, window._modalSetImg(_idx + delta);
  }, window._toggleModalWishlist = function() {
    window.selectedModalProduct && "function" == typeof toggleWishlist && (toggleWishlist(selectedModalProduct.id), 
    syncModalWishHeart());
  };
  const wrap = document.getElementById("modalGalleryWrap");
  if (wrap) {
    let sx = 0, sy = 0, st = 0, axisLock = "", lastDx = 0, startTx = 0, wrapW = 360, trkRef = null, rafId = 0, pendingTx = 0, metaTimer = 0;
    const syncMetaDeferred = () => {
      metaTimer && clearTimeout(metaTimer), metaTimer = setTimeout((() => {
        const multi = _imgs.length > 1, counterEl = document.getElementById("modalImgCounter"), dotsEl = document.getElementById("modalImgDots"), thumbsEl = document.getElementById("modalThumbsRow");
        multi && counterEl && (counterEl.textContent = "صورة " + (_idx + 1) + "/" + _imgs.length), 
        dotsEl && multi && Array.from(dotsEl.children).forEach(((dot, i) => {
          dot.style.width = i === _idx ? "14px" : "6px", dot.style.background = i === _idx ? "var(--brand-primary, #0f766e)" : "rgba(28,25,23,0.22)";
        })), thumbsEl && multi && Array.from(thumbsEl.children).forEach(((btn, i) => {
          if (btn.style.borderColor = i === _idx ? "var(--brand-primary, #0f766e)" : "#e7e5e4", 
          btn.style.opacity = i === _idx ? "1" : "0.68", btn.style.transform = i === _idx ? "scale(1.05)" : "scale(1)", 
          i === _idx && btn.scrollIntoView) try {
            btn.scrollIntoView({
              behavior: "auto",
              inline: "center",
              block: "nearest"
            });
          } catch (_) {}
        }));
      }), 140);
    };
    wrap.addEventListener("touchstart", (e => {
      _imgs.length <= 1 || !e.touches || !e.touches[0] || (trkRef = document.getElementById("modalGalleryTrack"), 
      wrapW = wrap.clientWidth || 360, startTx = -_idx * wrapW, sx = e.touches[0].clientX, 
      sy = e.touches[0].clientY, st = Date.now(), axisLock = "", lastDx = 0, trkRef && (trkRef.style.transition = "none"));
    }), {
      passive: !0
    }), wrap.addEventListener("touchmove", (e => {
      if (_imgs.length <= 1 || !e.touches || !e.touches[0] || !trkRef) return;
      const dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy;
      if (axisLock || (Math.abs(dx) > 6 || Math.abs(dy) > 6) && (axisLock = Math.abs(dx) >= Math.abs(dy) ? "x" : "y"), 
      "y" !== axisLock && "x" === axisLock) {
        e.cancelable && e.preventDefault(), lastDx = dx;
        const edgeFactor = 0 === _idx && dx > 0 || _idx === _imgs.length - 1 && dx < 0 ? .28 : 1;
        pendingTx = startTx + dx * edgeFactor, rafId || (rafId = requestAnimationFrame((() => {
          rafId = 0, trkRef && (trkRef.style.transform = "translate3d(" + pendingTx.toFixed(1) + "px, 0, 0)");
        })));
      }
    }), {
      passive: !1
    });
    const finishTouch = () => {
      if (rafId && (cancelAnimationFrame(rafId), rafId = 0), !trkRef || _imgs.length <= 1) axisLock = ""; else {
        if (trkRef.style.transition = "transform .22s cubic-bezier(.22,1,.36,1)", "x" === axisLock) {
          const dt = Date.now() - st, threshold = Math.min(54, .16 * wrapW), fastFlick = dt < 260 && Math.abs(lastDx) > 14;
          if (Math.abs(lastDx) > threshold || fastFlick) {
            const nextIdx = _idx + (lastDx < 0 ? 1 : -1);
            nextIdx >= 0 && nextIdx < _imgs.length && (_idx = nextIdx, syncMetaDeferred());
          }
          trkRef.style.transform = "translate3d(" + 100 * -_idx + "%, 0, 0)";
        }
        axisLock = "";
      }
    };
    wrap.addEventListener("touchend", finishTouch, {
      passive: !0
    }), wrap.addEventListener("touchcancel", finishTouch, {
      passive: !0
    });
  }
  const _origOpen = window.openProductModal;
  "function" == typeof _origOpen && (window.openProductModal = function(id) {
    _origOpen(id);
    const p = window.state && Array.isArray(window.state.products) ? window.state.products.find((x => x.id === id)) : null;
    if (!p) return;
    const list = (Array.isArray(p.images) ? p.images : []).filter(Boolean);
    _imgs = list.length ? list : p.image ? [ p.image ] : [], _idx = 0, renderModalGallery(), 
    syncModalWishHeart();
  });
}(), function() {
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
  }, _esc = v => String(null == v ? "" : v).replace(/[&<>"']/g, (ch => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch])));
  function _tdCatMatches(p, t) {
    if (!p) return !1;
    if (!t) return !0;
    const pc = String(p.category || "").trim(), tg = String(t || "").trim(), sub = String(p.subCategory || "").trim();
    return pc === tg || -1 !== pc.indexOf(tg) || !(!/نسائي/.test(tg) && !/رجالي/.test(tg) || !/نسائي.*رجالي|رجالي.*نسائي|كابلز|مشترك/.test(pc)) || !(!/ساع|إلكترون|الكترون/.test(tg) || !/ساع|إلكترون|الكترون|إكسسوار|اكسسوار/.test(pc)) || !(!/طفل|أطفال|اطفال|بيبي/.test(tg) || !/طفل|أطفال|اطفال|بيبي/.test(pc) && !/بناتي|صبياني/.test(sub));
  }
  function renderQuickFilterChips() {
    const box = document.getElementById("quickFilterChips");
    if (!box) return;
    const st = window.state || {}, sc = st.storeConfig || {}, prods = Array.isArray(st.products) ? st.products : [], hasProds = prods.length > 0, hiddenArr = Array.isArray(sc.hiddenQuickTabs) ? sc.hiddenQuickTabs : [], qLabels = sc.quickTabLabels && "object" == typeof sc.quickTabLabels ? sc.quickTabLabels : {}, cLabels = sc.categoryLabels && "object" == typeof sc.categoryLabels ? sc.categoryLabels : {}, lbl = (id, def) => String(qLabels[id] || cLabels[id] || def || "").trim() || def, isGlob = p => "function" == typeof tdIsGlobalProd ? tdIsGlobalProd(p) : "global" === p.origin, rawTabs = [ {
      id: "all",
      label: lbl("all", "الكل"),
      type: "filter",
      ico: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" style="margin-inline-end:4px;opacity:.85;"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>'
    }, {
      id: "newest",
      label: lbl("newest", "وصل حديثاً"),
      type: "filter",
      ico: ""
    }, {
      id: "deals",
      label: lbl("deals", "التخفيضات"),
      type: "filter",
      ico: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="margin-inline-end:4px;"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>'
    }, {
      id: "local",
      label: lbl("local", "محلي سريع"),
      type: "filter",
      ico: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="margin-inline-end:4px;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'
    }, {
      id: "global",
      label: lbl("global", "عالمي مستورد"),
      type: "filter",
      ico: ""
    } ];
    (Array.isArray(sc.customQuickTabs) ? sc.customQuickTabs : Array.isArray(sc.quickTabs) ? sc.quickTabs : []).forEach((ct => {
      if (!ct || !ct.label) return;
      const cid = String(ct.id || "custom:" + ct.label), cat = ct.cat ? String(ct.cat).trim() : "";
      rawTabs.some((x => x.id === cid)) || rawTabs.push({
        id: cid,
        label: lbl(cid, ct.label),
        type: cat ? "cat" : "filter",
        cat: cat,
        ico: ""
      });
    }));
    const baseTabs = rawTabs.filter((c => -1 === hiddenArr.indexOf(c.id) && (!hasProds || ("deals" === c.id ? prods.some((p => p && (Number(p.discount || 0) > 0 || p.isDeal))) : "local" === c.id ? prods.some((p => p && !isGlob(p))) : "global" === c.id ? prods.some((p => p && isGlob(p))) : "cat" !== c.type || !c.cat || prods.some((p => _tdCatMatches(p, c.cat)))))));
    box.innerHTML = baseTabs.map((c => {
      const isCatActive = "cat" === c.type && void 0 !== activeCategory && activeCategory === c.cat, isFilterActive = "filter" === c.type && (void 0 === activeCategory || "الكل" === activeCategory) && (window._quickFilter || "all") === c.id, active = isCatActive || isFilterActive, onclick = "cat" === c.type ? `window._applySheinCatTab('${c.cat}')` : `window._applyQuickChip('${c.id}')`;
      return `<button type="button" data-shein-tab="${c.id}" onclick="${onclick}" class="td-shein-tab${active ? " active" : ""}" style="display:inline-flex;align-items:center;">${c.ico || ""}${c.label}</button>`;
    })).join(""), requestAnimationFrame((() => {
      const actEl = box.querySelector(".td-shein-tab.active");
      if (actEl && box.scrollTo) try {
        box.scrollTo({
          left: actEl.offsetLeft - box.clientWidth / 2 + actEl.offsetWidth / 2,
          behavior: "smooth"
        });
      } catch (_) {}
    }));
  }
  function renderNoonDealsStrip() {
    const sec = document.getElementById("noonDealsSection"), row = document.getElementById("noonDealsRow");
    if (!(sec && row && window.state && Array.isArray(window.state.products))) return;
    if (function() {
      try {
        const cat = void 0 !== activeCategory ? activeCategory : "الكل", sub = void 0 !== activeSubCategory ? activeSubCategory : "الكل", q = (document.getElementById("searchInput")?.value || "").trim(), qf = window._quickFilter || "all";
        return "الكل" !== cat || "الكل" !== sub || !!q || "all" !== qf || "newest" !== (void 0 !== currentSortMode ? currentSortMode : "newest") || void 0 !== wishlistFilterActive && wishlistFilterActive;
      } catch (e) {
        return !1;
      }
    }()) return void sec.classList.add("hidden");
    const deals = window.state.products.filter((p => p && !1 !== p.inStock && Number(p.discount || 0) > 0));
    if (!deals.length) return void sec.classList.add("hidden");
    sec.classList.remove("hidden");
    const fmt = (usd, pr) => pr && tdIsGlobalProd(pr) || "USD" === window.state.currency ? "function" == typeof formatUsd ? formatUsd(usd) : "$" + usd : "function" == typeof formatSyp ? formatSyp(usd) : usd + " ل.س";
    if (row.innerHTML = deals.slice(0, 10).map((p => {
      const d = Number(p.discount || 0), fUsd = "function" == typeof getDiscountedUsd ? getDiscountedUsd(p) : p.priceUsd, saveUsd = Math.max(0, Number(p.priceUsd || 0) - fUsd);
      return `\n          <div onclick="openProductModal('${p.id}')" style="width:146px;flex-shrink:0;background:#fff;border:1px solid #e7e5e4;border-radius:16px;overflow:hidden;cursor:pointer;display:flex;flex-direction:column;">\n            <div style="position:relative;height:132px;background:#f5f5f4;">\n              <img src="${p.image}" alt="${_esc(p.name)}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;object-position:center 20%;" loading="lazy" />\n              <span style="position:absolute;top:6px;right:6px;background:#e11d48;color:#fff;font-size:10px;font-weight:900;padding:2px 6px;border-radius:8px;">-${d}%</span>\n              <button type="button" onclick="event.stopPropagation(); if(typeof addToCart==='function'){var _pr=(state.products||[]).find(function(x){return x.id==='${p.id}';}); if(_pr){addToCart(_pr, (_pr.sizes&&_pr.sizes[0])||''); if(typeof showToast==='function') showToast('تمت الإضافة للسلة ✓');}}" style="position:absolute;bottom:6px;left:6px;width:28px;height:28px;border-radius:10px;background:#fff;color:#1c1917;border:1px solid #e7e5e4;font-weight:900;font-size:16px;box-shadow:0 2px 6px rgba(0,0,0,0.12);">+</button>\n            </div>\n            <div style="padding:8px;display:flex;flex-direction:column;gap:3px;">\n              <div style="font-size:11.5px;font-weight:800;color:#1c1917;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${_esc(p.name)}</div>\n              <div style="display:flex;align-items:baseline;gap:5px;flex-wrap:wrap;">\n                <span style="font-size:12.5px;font-weight:900;color:#1c1917;white-space:nowrap;">${fmt(fUsd, p)}</span>\n                <span style="font-size:10.5px;font-weight:700;color:#78716c;text-decoration:line-through;white-space:nowrap;">${fmt(p.priceUsd, p)}</span>\n              </div>\n              <span style="font-size:10px;font-weight:800;color:#047857;background:#ecfdf5;padding:1px 6px;border-radius:6px;align-self:flex-start;">وفّرت ${fmt(saveUsd)}</span>\n            </div>\n          </div>`;
    })).join(""), "function" == typeof buildFeedPager) try {
      buildFeedPager();
    } catch (_) {}
  }
  window._tdCatMatches = _tdCatMatches, window.getActiveStoryIcons = function() {
    const cfg = window.state && window.state.storeConfig || {}, list = Array.isArray(cfg.storyIcons) && cfg.storyIcons.length ? cfg.storyIcons : function() {
      const cfg = window.state && window.state.storeConfig || {};
      return [ {
        id: "st_new",
        label: cfg.story1Label || "وصل حديثاً",
        img: cfg.story1Img || ICON_3D_NEWEST,
        emoji: "✨",
        bg: "#fef3c7",
        action: "newest",
        subs: []
      }, {
        id: "st_deals",
        label: "التخفيضات",
        img: "",
        emoji: "🏷️",
        bg: "#ffe4e6",
        action: "deals",
        subs: []
      }, {
        id: "st_women",
        label: cfg.story2Label || "نسائي",
        img: cfg.story2Img || ICON_3D_WOMEN,
        emoji: "👗",
        bg: "#fce7f3",
        action: "cat:نسائي",
        subs: [ "فساتين", "بلوزات", "بناطيل", "بيجاما", "جاكيتات" ]
      }, {
        id: "st_men",
        label: cfg.story3Label || "رجالي",
        img: cfg.story3Img || ICON_3D_MEN,
        emoji: "👔",
        bg: "#dbeafe",
        action: "cat:رجالي",
        subs: [ "تيشيرتات وقمصان", "بناطيل وشورتات", "جاكيتات", "بيجاما" ]
      }, {
        id: "st_kids",
        label: "الأطفال",
        img: "",
        emoji: "🧸",
        bg: "#ffedd5",
        action: "cat:أطفال",
        subs: [ "ملابس بنات", "ملابس أولاد", "بيجامات أطفال" ]
      }, {
        id: "st_tech",
        label: cfg.story4Label || "ساعات وإلكترونيات",
        img: cfg.story4Img || ICON_3D_TECH,
        emoji: "⌚",
        bg: "#d1fae5",
        action: "cat:إلكترونيات",
        subs: [ "ساعات ذكية", "ساعات", "إلكترونيات" ]
      } ];
    }(), bannedIds = new Set([ "st_home", "st_bags", "st_beauty" ]), bannedLabels = new Set([ "المنزل والمطبخ", "أحذية وحقائب", "عطور وتجميل" ]), bannedSubs = new Set([ "ملابس رياضية", "سماعات", "إكسسوارات موبايل", "اكسسوارات موبايل", "تشكيلة الأسبوع", "الأكثر طلباً", "قطع محدودة", "خصومات حتى 50%", "تصفية الموسم", "عروض التوفير" ]);
    return list.filter((x => x && !bannedIds.has(x.id) && !bannedLabels.has(x.label))).map((x => {
      if ("st_new" === x.id || "st_deals" === x.id || "وصل حديثاً" === x.label || "التخفيضات" === x.label) return {
        ...x,
        subs: []
      };
      let subs = Array.isArray(x.subs) ? x.subs.filter((s => !bannedSubs.has(String(s || "").trim()))) : [];
      return "st_men" !== x.id && "رجالي" !== x.label || subs.includes("بيجاما") || (subs = [ ...subs, "بيجاما" ]), 
      "st_tech" !== x.id && "ساعات وإلكترونيات" !== x.label || subs.includes("ساعات") || (subs = [ ...subs, "ساعات" ]), 
      {
        ...x,
        subs: subs
      };
    }));
  }, window.execStoryAction = function(act) {
    if (act) {
      if ("function" != typeof window.handleCustomButton || "newest" !== act && "deals" !== act && "wishlist" !== act && !act.startsWith("cat:")) return act.startsWith("sub:") ? (window._quickFilter = "all", 
      void ("function" == typeof window.__setStoreFilter && window.__setStoreFilter("الكل", act.slice(4), {
        dealsOnly: !1
      }))) : "local" === act || "global" === act ? (window._originQuickFilter = act, void ("function" == typeof window.renderShop && window.renderShop())) : void ("function" == typeof window.handleCustomButton && window.handleCustomButton(act));
      window.handleCustomButton(act);
    }
  }, window.renderCircularStoryCategories = function() {
    const host = document.getElementById("circularStoryRow");
    if (!host) return;
    const _stProds = window.state && Array.isArray(window.state.products) ? window.state.products : [], _hasP = _stProds.length > 0, _isGl = p => "function" == typeof tdIsGlobalProd ? tdIsGlobalProd(p) : "global" === p.origin, itemsHtml = window.getActiveStoryIcons().filter((it => {
      if (!_hasP) return !0;
      const act = String(it && it.action || "");
      return "deals" === act ? _stProds.some((p => p && (Number(p.discount || 0) > 0 || p.isDeal))) : "local" === act ? _stProds.some((p => p && !_isGl(p))) : "global" === act ? _stProds.some((p => p && _isGl(p))) : 0 !== act.indexOf("cat:") || _stProds.some((p => _tdCatMatches(p, act.slice(4))));
    })).map((it => {
      const resolvedImg = it.img && it.img.trim() ? it.img : DEFAULT_3D_ICONS_MAP[it.id] || "", visual = resolvedImg ? `<img src="${resolvedImg}" alt="${_esc(it.label)}" style="width:64px; height:64px; border-radius:9999px; object-fit:cover;object-position:center 20%; border:2.5px solid #fff; box-shadow:0 6px 16px rgba(0,0,0,0.10); background:${it.bg || "#f5f5f4"};" />` : `<div style="width:64px; height:64px; border-radius:9999px; background:${it.bg || "#fef3c7"}; border:2.5px solid #fff; box-shadow:0 6px 16px rgba(0,0,0,0.10); display:flex; align-items:center; justify-content:center; font-size:26px;">${it.emoji || "🛍️"}</div>`;
      return `\n          <button type="button" onclick="window.execStoryAction('${String(it.action || "newest").replace(/'/g, "'")}')" style="width:74px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">\n            ${visual}\n            <span class="text-[11px] font-extrabold text-stone-800" style="line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${_esc(it.label)}</span>\n          </button>`;
    })).join("");
    host.innerHTML = itemsHtml + '\n        <button type="button" onclick="window.openAllCatsModal()" style="width:74px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">\n          <div style="width:62px; height:62px; border-radius:9999px; background:linear-gradient(135deg,#064E3B,#0F766E); border:1.5px solid rgba(212,175,55,0.45); box-shadow:0 6px 16px rgba(15,118,110,0.22); display:flex; color:#FFFFFF; align-items:center; justify-content:center;">\n            <svg width="24" height="24" viewBox="0 0 24 24" fill="#44403c"><rect x="3" y="3" width="8" height="8" rx="2.5"/><rect x="13" y="3" width="8" height="8" rx="2.5"/><rect x="3" y="13" width="8" height="8" rx="2.5"/><rect x="13" y="13" width="8" height="8" rx="2.5"/></svg>\n          </div>\n          <span class="text-[11px] font-extrabold text-stone-800" style="line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">كل التصنيفات</span>\n        </button>', 
    renderQuickFilterChips(), renderNoonDealsStrip();
  }, window._quickFilter = "all", window._applyQuickChip = function(id) {
    window._quickFilter = id, "all" === id ? window.__setStoreFilter && window.__setStoreFilter("الكل", "الكل", {
      dealsOnly: !1,
      sort: "newest"
    }) : "deals" === id ? window.__setStoreFilter && window.__setStoreFilter("الكل", "الكل", {
      dealsOnly: !0,
      sort: "deals"
    }) : "newest" === id ? window.__setStoreFilter && window.__setStoreFilter("الكل", "الكل", {
      dealsOnly: !1,
      sort: "newest"
    }) : "cheap" === id ? window.__setStoreFilter && window.__setStoreFilter("الكل", "الكل", {
      dealsOnly: !1,
      sort: "price_asc"
    }) : "local" !== id && "global" !== id || window.__setStoreFilter && window.__setStoreFilter("الكل", "الكل", {
      dealsOnly: !1,
      sort: id
    }), renderQuickFilterChips(), renderNoonDealsStrip();
  };
  let _activeSplitCatIdx = 0;
  window.renderSplitAllCats = function(idx) {
    "number" == typeof idx && (_activeSplitCatIdx = idx);
    const body = document.getElementById("allCatsModalBody");
    if (!body) return;
    const cats = window.getActiveStoryIcons();
    _activeSplitCatIdx >= cats.length && (_activeSplitCatIdx = 0);
    const active = cats[_activeSplitCatIdx] || cats[0], subs = Array.isArray(active.subs) && active.subs.length ? active.subs : [ "بلوزات", "بناطيل", "فساتين", "بيجاما", "منوعات" ], pastels = [ "#e0f2fe", "#dcfce7", "#fef3c7", "#fce7f3", "#f3e8ff", "#ffedd5" ], sidebarHtml = cats.map(((c, i) => {
      const isSel = i === _activeSplitCatIdx, cImg = c.img && c.img.trim() ? c.img : DEFAULT_3D_ICONS_MAP[c.id] || "";
      return `\n          <button type="button" onclick="window.renderSplitAllCats(${i})" style="width:100%;padding:10px 6px;display:flex;flex-direction:column;align-items:center;gap:5px;text-align:center;border:none;border-right:3px solid ${isSel ? "#d97706" : "transparent"};background:${isSel ? "#ffffff" : "transparent"};color:${isSel ? "#d97706" : "#44403c"};cursor:pointer;">\n            ${cImg ? `<img src="${cImg}" alt="" style="width:40px;height:40px;border-radius:12px;object-fit:cover;object-position:center 20%;box-shadow:0 2px 6px rgba(0,0,0,0.08);" />` : `<div style="width:40px;height:40px;border-radius:12px;background:${c.bg || "#f5f5f4"};display:flex;align-items:center;justify-content:center;font-size:18px;">${c.emoji || "🛍️"}</div>`}\n            <span style="font-size:10.5px;font-weight:${isSel ? "900" : "700"};line-height:1.25;">${_esc(c.label)}</span>\n          </button>`;
    })).join(""), safeAct = String(active.action || "newest").replace(/'/g, "'"), activeImg = active.img && active.img.trim() ? active.img : DEFAULT_3D_ICONS_MAP[active.id] || "", subCardsHtml = subs.map(((s, si) => {
      const matchP = window.state && Array.isArray(window.state.products) ? window.state.products.find((p => p && ("function" == typeof window.__subMatch && window.__subMatch(p, s) || p.subCategory === s || p.category === s))) : null, tileImg = matchP && matchP.image ? matchP.image : activeImg, tileVisual = tileImg ? `<img src="${tileImg}" alt="${_esc(s)}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" />` : `<span style="font-size:24px;">${active.emoji || "🛍️"}</span>`;
      return `\n        <button type="button" onclick="window.closeAllCatsModal(); window._quickFilter='all'; if(window.__setStoreFilter) window.__setStoreFilter('الكل', '${String(s).replace(/'/g, "\\'")}', { dealsOnly: false });" style="display:flex;flex-direction:column;align-items:center;gap:6px;background:transparent;border:none;cursor:pointer;text-align:center;">\n          <div style="width:100%;aspect-ratio:1/1;border-radius:16px;background:${pastels[si % pastels.length]};display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:0 3px 10px rgba(0,0,0,0.06);border:1px solid rgba(0,0,0,0.04);">\n            ${tileVisual}\n          </div>\n          <span style="font-size:11px;font-weight:800;color:#292524;line-height:1.25;">${_esc(s)}</span>\n        </button>`;
    })).join("");
    body.innerHTML = `\n        <div style="width:30%;min-width:96px;overflow-y:auto;background:#f5f5f4;border-left:1px solid #e7e5e4;">\n          ${sidebarHtml}\n        </div>\n        <div style="flex:1;overflow-y:auto;padding:12px;background:#ffffff;" class="space-y-3">\n          <div class="flex items-center justify-between">\n            <h4 style="font-size:14px;font-weight:900;color:#1c1917;">${_esc(active.label)}</h4>\n          </div>\n          <button type="button" onclick="window.closeAllCatsModal(); window.execStoryAction('${safeAct}');" style="width:100%;padding:10px 12px;border-radius:14px;background:#fef3c7;color:#b45309;font-size:12px;font-weight:900;display:flex;align-items:center;justify-content:space-between;border:1px solid #fde68a;">\n            <span>عرض كل منتجات ${_esc(active.label)}</span>\n            <span>←</span>\n          </button>\n          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding-top:4px;">\n            ${subCardsHtml}\n          </div>\n        </div>`;
  }, window.openAllCatsModal = function() {
    window.renderSplitAllCats(0);
    const m = document.getElementById("allCatsModal");
    m && (m.style.display = "flex");
  };
  let _activeModalProdId = null;
  const _prevOpenV31 = window.openProductModal;
  "function" == typeof _prevOpenV31 && (window.openProductModal = function(id) {
    _activeModalProdId = id, _prevOpenV31(id);
    const p = window.state && Array.isArray(window.state.products) ? window.state.products.find((x => x.id === id)) : null;
    if (!p) return;
    const specsBox = document.getElementById("modalSpecsBox"), specsList = document.getElementById("modalSpecsList");
    if (specsList) {
      const lines = window.tdExtractSpecsLines ? window.tdExtractSpecsLines(p) : String(p.specs || "").split(/\n|\|/).map((s => s.trim())).filter(Boolean);
      lines.length ? (specsBox && specsBox.classList.remove("hidden"), specsList.innerHTML = lines.map(((l, idx) => {
        const parts = l.split(/[:：]|\s[-—]\s/), alt = idx % 2 == 0 ? " td-spec-alt" : "";
        return parts.length >= 2 && parts[0].trim() && parts.slice(1).join(":").trim() ? `<div class="td-spec-row${alt}"><span class="td-spec-k">${parts[0].trim()}</span><span class="td-spec-v">${parts.slice(1).join(":").trim()}</span></div>` : `<div class="td-spec-row td-spec-full${alt}"><span class="td-spec-v" style="text-align:right;width:100%;">✓ ${l}</span></div>`;
      })).join("")) : (specsBox && specsBox.classList.add("hidden"), specsList.innerHTML = "");
    }
  }), window._shareActiveProduct = async function() {
    const p = window.state && Array.isArray(window.state.products) ? window.state.products.find((x => x.id === _activeModalProdId)) : null;
    if (!p) return;
    const fUsd = "function" == typeof getDiscountedUsd ? getDiscountedUsd(p) : p.priceUsd, priceTxt = "function" == typeof formatSyp ? `${formatSyp(fUsd)} (${formatUsd(fUsd)})` : `$${fUsd}`, prodUrl = `https://trendab.web.app/?product=${encodeURIComponent(p.id)}`, text = `🛍️ ${p.name}\n💰 السعر: ${priceTxt}\n📦 متجر ${window.getBrandName ? window.getBrandName() : "TrendAB"}\n${prodUrl}`;
    if (navigator.share) {
      try {
        if (p.image && navigator.canShare) {
          const ac = "undefined" != typeof AbortController ? new AbortController : null, tm = ac ? setTimeout((() => ac.abort()), 2500) : null, res = await fetch(p.image, ac ? {
            signal: ac.signal
          } : void 0).catch((() => null));
          if (tm && clearTimeout(tm), res && res.ok) {
            const blob = await res.blob(), ext = /png/i.test(blob.type) ? "png" : /webp/i.test(blob.type) ? "webp" : "jpg", file = new File([ blob ], `TrendAB-${p.id}.${ext}`, {
              type: blob.type || "image/jpeg"
            });
            if (navigator.canShare({
              files: [ file ]
            })) return void await navigator.share({
              title: p.name,
              text: text,
              files: [ file ]
            });
          }
        }
      } catch (_) {}
      try {
        return void await navigator.share({
          title: p.name,
          text: text
        });
      } catch (_) {}
    }
    try {
      await navigator.clipboard.writeText(text), "function" == typeof showToast && showToast("تم نسخ تفاصيل المنتج للمشاركة ✓");
    } catch (_) {}
  }, window.addEventListener("scroll", (() => {
    const btn = document.getElementById("scrollTopBtn");
    btn && (btn.style.display = window.scrollY > 420 ? "inline-flex" : "none");
  }), {
    passive: !0
  });
  const _prevRenderV32 = window.renderShop;
  "function" == typeof _prevRenderV32 && (window.renderShop = function() {
    if (_prevRenderV32(), window._dealsOnlyFilter) {
      const grid = document.getElementById("productGrid");
      if (grid && window.state && Array.isArray(window.state.products)) {
        let shown = 0;
        grid.querySelectorAll("[data-pid]").forEach((el => {
          const p = window.state.products.find((x => x.id === el.getAttribute("data-pid"))), hasDisc = p && Number(p.discount || 0) > 0;
          el.style.display = hasDisc ? "" : "none", hasDisc && shown++;
        }));
        const cntEl = document.getElementById("productCountText") || document.getElementById("shownCount");
        cntEl && (cntEl.textContent = shown ? `عرض ${shown} منتج بتخفيض` : "لا توجد تخفيضات حالياً");
      }
    }
  }), "function" == typeof window.renderCircularStoryCategories && window.renderCircularStoryCategories();
}(), document.addEventListener("visibilitychange", (() => {
  document.hidden || "function" != typeof checkStoreVersionAndSync || checkStoreVersionAndSync();
})), function() {
  const _origUpd = window.updateBadges;
  function syncHdrCart() {
    const cb = document.getElementById("cartBadge"), hb = document.getElementById("hdrCartBadge");
    if (cb && hb) {
      const n = Number(cb.textContent || 0);
      hb.textContent = n, hb.style.display = n > 0 ? "inline-flex" : "none";
    }
  }
  "function" == typeof _origUpd && (window.updateBadges = function() {
    _origUpd.apply(this, arguments), syncHdrCart();
  }), setTimeout(syncHdrCart, 300);
}(), window.openNoonMenuDrawer = function() {
  const drawer = document.getElementById("noonMenuDrawer"), panel = document.getElementById("noonMenuPanel"), body = document.getElementById("noonMenuBody");
  if (!drawer || !panel || !body) return;
  try {
    clearTimeout(window.__tdDrawerCloseT);
  } catch (_) {}
  drawer.style.pointerEvents = "auto";
  const cats = "function" == typeof window.getActiveStoryIcons ? window.getActiveStoryIcons() : [];
  body.innerHTML = cats.map(((c, idx) => {
    const subs = Array.isArray(c.subs) ? c.subs.filter(Boolean) : [], safeAct = String(c.action || "newest").replace(/'/g, "\\'");
    if (!subs.length) return `\n            <div style="border-bottom:1px solid rgba(148,163,184,0.14);">\n              <button type="button" onclick="window.closeNoonMenuDrawer(); if(window.handleCustomButton) window.handleCustomButton('${safeAct}');" style="width:100%;display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:#ffffff;border:none;font-size:13.5px;font-weight:800;color:#1c1917;cursor:pointer;">\n                <span style="display:inline-flex;align-items:center;gap:10px;"><span style="opacity:0.8;display:inline-flex;">${/وصل|جديد/.test(c.label) ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l1.9 4.5L18.5 9l-4.6 1.5L12 15l-1.9-4.5L5.5 9l4.6-1.5z"/></svg>' : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1"/></svg>'}</span><span>${c.label}</span></span>\n                <span style="font-size:12px;color:#a8a29e;">‹</span>\n              </button>\n            </div>`;
    const subLinks = subs.map((s => `\n          <button type="button" onclick="window.closeNoonMenuDrawer(); if(window.__setStoreFilter) window.__setStoreFilter('الكل', '${String(s).replace(/'/g, "\\'")}', { dealsOnly: false });" style="display:block;width:100%;text-align:right;padding:9px 24px;font-size:12.5px;font-weight:700;color:#57534e;background:#fafaf9;border:none;border-top:1px solid #f5f5f4;cursor:pointer;">• ${s}</button>\n        `)).join("");
    return `\n          <div style="border-bottom:1px solid #f5f5f4;">\n            <button type="button" onclick="const el=document.getElementById('nm_sub_${idx}');const ch=this.querySelector('.nm-chev');const open=el.style.display==='block';el.style.display=open?'none':'block';if(ch)ch.style.transform=open?'rotate(0deg)':'rotate(180deg)';" style="width:100%;display:flex;align-items:center;justify-content:space-between;padding:13px 16px;background:#ffffff;border:none;font-size:13.5px;font-weight:800;color:#1c1917;cursor:pointer;">\n              <span style="display:inline-flex;align-items:center;gap:10px;"><span style="opacity:0.8;display:inline-flex;">${/وصل|جديد/.test(c.label) ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l1.9 4.5L18.5 9l-4.6 1.5L12 15l-1.9-4.5L5.5 9l4.6-1.5z"/></svg>' : /تخفيض|عرض/.test(c.label) ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1"/></svg>' : /نسائ/.test(c.label) ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 3h8l-1.5 5L18 21H6l3.5-13L8 3z"/></svg>' : /رجال/.test(c.label) ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>' : /أطفال|اطفال/.test(c.label) ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 6a2 2 0 1 0-2-2c0 1.1.9 2 2 2zm0 0l8 5H4l8-5z"/><path d="M6 13v7h12v-7"/></svg>' : /ساعات|إلكترونيات/.test(c.label) ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="6"/><polyline points="12 9 12 12 14 13"/><path d="M9.5 2.5h5l.5 3.5h-6zM9.5 21.5h5l.5-3.5h-6z"/></svg>' : /أحذية|حقائب/.test(c.label) ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>' : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="7" y="7" width="10" height="13" rx="2"/><path d="M9 7V4h6v3"/><line x1="12" y1="2" x2="12" y2="4"/></svg>'}</span><span>${c.label}</span></span>\n              <span class="nm-chev" style="font-size:12px;color:#78716c;transition:transform .2s;">⌄</span>\n            </button>\n            <div id="nm_sub_${idx}" style="display:none;">\n              <button type="button" onclick="window.closeNoonMenuDrawer(); if(window.execStoryAction) window.execStoryAction('${safeAct}');" style="display:block;width:100%;text-align:right;padding:9px 24px;font-size:12.5px;font-weight:900;color:#b45309;background:#fffbeb;border:none;border-top:1px solid #fef3c7;cursor:pointer;">عرض كل منتجات ${c.label} ←</button>\n              ${subLinks}\n            </div>\n          </div>`;
  })).join(""), document.documentElement.style.overflow = "hidden", document.body.style.overflow = "hidden", 
  drawer.style.display = "block", requestAnimationFrame((() => {
    requestAnimationFrame((() => {
      panel.style.transform = "translateX(0)";
    }));
  }));
}, window.closeNoonMenuDrawer = function() {
  const drawer = document.getElementById("noonMenuDrawer"), panel = document.getElementById("noonMenuPanel");
  if (drawer && panel) {
    try {
      clearTimeout(window.__tdDrawerCloseT);
    } catch (_) {}
    drawer.style.pointerEvents = "none", panel.style.transform = "translateX(100%)", 
    document.documentElement.style.overflow = "", document.body.style.overflow = "", 
    window.__tdDrawerCloseT = setTimeout((() => {
      drawer.style.display = "none", drawer.style.pointerEvents = "";
    }), 160);
  }
}, function() {
  const toggleWaSize = () => {
    const btn = document.getElementById("floatingWaBtn");
    btn && btn.classList.remove("wa-expanded");
  };
  window.addEventListener("scroll", toggleWaSize, {
    passive: !0
  }), toggleWaSize();
}();

try {
  document.documentElement.classList.remove("bushra-preload");
} catch (e) {}


// 05: شريط الفئات الدائري، التحسينات البصرية، و Service Worker
!function() {
  "use strict";
  const $ = id => document.getElementById(id), PREVIEW = /[?&]preview=1/.test(location.search), esc = s => String(null == s ? "" : s).replace(/[&<>"']/g, (c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c])));
  let heroSig = "", heroTimer = null, heroResumeTimer = null, heroSnapTimer = null, _domIdx = 1, _multi = !1, _slidesLen = 0, _curTx = 0, _swipeMoved = !1;
  function applyTx(bar, tr, domIdx, animate) {
    if (!bar || !tr) return;
    _domIdx = domIdx;
    const tx = function(bar, tr, domIdx) {
      if (!bar || !tr || !tr.children.length) return 0;
      const W = bar.clientWidth || window.innerWidth || 360, ratio = _multi ? W >= 640 ? .84 : .8 : W >= 640 ? 1 : .92, slideW = Math.round(W * ratio);
      for (let i = 0; i < tr.children.length; i++) tr.children[i].style.flex = "0 0 " + slideW + "px", 
      tr.children[i].style.width = slideW + "px";
      return (W - slideW) / 2 - domIdx * (slideW + 10);
    }(bar, tr, domIdx);
    _curTx = tx, tr.style.transition = animate ? "transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)" : "none", 
    tr.style.transform = "translate3d(" + tx + "px, 0, 0)";
    for (let k = 0; k < tr.children.length; k++) tr.children[k].classList.toggle("is-active", k === domIdx);
    const dots = $("heroSlidesDots");
    if (dots && _slidesLen > 1) {
      const realIdx = ((domIdx - 1) % _slidesLen + _slidesLen) % _slidesLen;
      dots.querySelectorAll("i").forEach(((d, k) => d.classList.toggle("on", k === realIdx)));
    }
  }
  function heroGo(idx, isDom) {
    const bar = $("heroSlidesBar"), tr = $("heroSlidesTrack");
    if (!bar || !tr || !tr.children.length) return;
    const n = tr.children.length;
    let d = isDom ? idx : _multi ? idx + 1 : idx;
    d = Math.max(0, Math.min(n - 1, d)), applyTx(bar, tr, d, !0), clearTimeout(heroSnapTimer), 
    _multi && (heroSnapTimer = setTimeout((() => {
      0 === _domIdx ? applyTx(bar, tr, _slidesLen, !1) : _domIdx === _slidesLen + 1 && applyTx(bar, tr, 1, !1);
    }), 430));
  }
  function renderV93() {
    const bar = $("heroSlidesBar"), track = $("heroSlidesTrack"), dots = $("heroSlidesDots");
    if (!bar || !track || !dots) return;
    const slides = "function" == typeof window.getActiveHeroSlides ? window.getActiveHeroSlides() : [];
    if (!slides || !slides.length) return void bar.classList.add("hidden");
    const single = $("singleHeroBannerBox");
    single && single.classList.add("hidden"), bar.classList.remove("hidden");
    const key = JSON.stringify(slides.map((s => [ (s.image || "").length, (s.image || "").slice(-24), s.badge || "", s.title || "", s.action || "" ])));
    if (key === heroSig && bar.classList.contains("hero16x7")) return;
    heroSig = key, _slidesLen = slides.length, _multi = slides.length > 1, bar.removeAttribute("style"), 
    bar.setAttribute("dir", "ltr"), bar.className = "hero16x7" + (_multi ? "" : " single-slide"), 
    track.removeAttribute("style"), track.className = "", track.setAttribute("dir", "ltr");
    const renderList = _multi ? [ slides[slides.length - 1], ...slides, slides[0] ] : slides;
    track.innerHTML = renderList.map(((s, i) => {
      const b = String(s.badge || "").trim(), t = String(s.title || "").trim(), u = String(s.sub || "").trim();
      return `<div class="hs${!_multi && 0 === i || _multi && 1 === i ? " is-active" : ""}" dir="rtl" data-action="${esc(s.action || "all")}"><img src="${s.image}" alt="${esc(t || "عرض")}" draggable="false" decoding="async">${b || t || u ? `<div class="hs-ov">${b ? `<b>${esc(b)}</b>` : ""}${t ? `<h2>${esc(t)}</h2>` : ""}${u ? `<p>${esc(u)}</p>` : ""}</div>` : ""}</div>`;
    })).join(""), dots.parentElement === bar && bar.after(dots), dots.className = "hero-dots", 
    dots.removeAttribute("style"), dots.innerHTML = _multi ? slides.map(((_, i) => `<i data-d="${i}" class="${0 === i ? "on" : ""}"></i>`)).join("") : "", 
    applyTx(bar, track, _multi ? 1 : 0, !1), requestAnimationFrame((() => applyTx(bar, track, _multi ? 1 : 0, !1))), 
    setTimeout((() => applyTx(bar, track, _domIdx, !1)), 120);
    let isDragging = !1, dragAt = 0, startX = 0, startY = 0, startTx = 0, lastDx = 0, axisLock = "";
    const startAuto = () => {
      clearInterval(heroTimer), _multi && !PREVIEW && (heroTimer = setInterval((() => {
        isDragging && Date.now() - dragAt < 4e3 || (isDragging = !1, document.hidden || heroGo(_domIdx + 1, !0));
      }), 6e3));
    }, resetAuto = () => {
      clearInterval(heroTimer), clearTimeout(heroResumeTimer), _multi && !PREVIEW && (heroResumeTimer = setTimeout((() => {
        isDragging = !1, document.hidden || heroGo(_domIdx + 1, !0), startAuto();
      }), 6e3));
    }, onStart = (cx, cy) => {
      _multi && (clearInterval(heroTimer), clearTimeout(heroResumeTimer), clearTimeout(heroSnapTimer), 
      0 === _domIdx ? applyTx(bar, track, _slidesLen, !1) : _domIdx === _slidesLen + 1 && applyTx(bar, track, 1, !1), 
      isDragging = !0, dragAt = Date.now(), startX = cx, startY = cy, lastDx = 0, axisLock = "", 
      _swipeMoved = !1, startTx = _curTx, track.style.transition = "none");
    }, onMove = (cx, cy, ev) => {
      if (!isDragging) return;
      const dx = cx - startX, dy = cy - startY;
      if (!axisLock && (Math.abs(dx) > 6 || Math.abs(dy) > 6) && (axisLock = Math.abs(dx) >= Math.abs(dy) ? "x" : "y", 
      "y" === axisLock)) return isDragging = !1, void resetAuto();
      "y" !== axisLock && "x" === axisLock && (_swipeMoved = !0, lastDx = dx, ev && ev.cancelable && ev.preventDefault(), 
      track.style.transform = "translate3d(" + (startTx + dx) + "px, 0, 0)");
    }, onEnd = () => {
      isDragging && (isDragging = !1, "x" === axisLock && heroGo(lastDx < -32 ? _domIdx + 1 : lastDx > 32 ? _domIdx - 1 : _domIdx, !0), 
      resetAuto());
    };
    track.ontouchstart = e => {
      e.touches && e.touches[0] && onStart(e.touches[0].clientX, e.touches[0].clientY);
    }, track.ontouchmove = e => {
      e.touches && e.touches[0] && onMove(e.touches[0].clientX, e.touches[0].clientY, e);
    }, track.ontouchend = onEnd, track.ontouchcancel = onEnd, track.onmousedown = e => {
      0 === e.button && onStart(e.clientX, e.clientY);
    }, window.addEventListener("mousemove", (e => {
      isDragging && onMove(e.clientX, e.clientY, e);
    })), window.addEventListener("mouseup", (() => {
      isDragging && onEnd();
    })), track.onclick = ev => {
      if (_swipeMoved) return void (_swipeMoved = !1);
      const card = ev.target.closest(".hs");
      card && "function" == typeof window.handleCustomButton && window.handleCustomButton(card.getAttribute("data-action") || "all");
    }, dots.onclick = e => {
      const d = e.target.closest("[data-d]");
      d && (resetAuto(), heroGo(Number(d.dataset.d), !1));
    }, clearInterval(heroTimer), clearTimeout(heroResumeTimer), _multi && !PREVIEW && startAuto();
  }
  window.renderHeroSlides = renderV93, window.goHeroSlide = heroGo, window.addEventListener("resize", (() => {
    const b = $("heroSlidesBar"), t = $("heroSlidesTrack");
    b && t && t.children.length && applyTx(b, t, _domIdx, !1);
  })), renderV93(), setTimeout(renderV93, 250), setTimeout(renderV93, 900);
}(), function() {
  if ("serviceWorker" in navigator) {
    try {
      if ("1" === sessionStorage.getItem("sw_reloaded_v310")) return;
    } catch (e) {}
    navigator.serviceWorker.addEventListener("message", (function(ev) {
      if (ev && ev.data && "SW_UPDATED" === ev.data.type) {
        var nv = String(ev.data.v || "");
        try {
          nv && localStorage.setItem("td_sw_reloaded", nv);
        } catch (_) {}
      }
    }));
  }
}(), function() {
  "use strict";
  var $ = function(id) {
    return document.getElementById(id);
  }, RECENT_SEARCH_KEY = "trendab_recent_searches_v1", RECENT_VIEW_KEY = "trendab_recent_viewed_v1", srSortMode = "relevance", advFilter = {
    minUsd: 0,
    maxUsd: 1e3,
    sliderCeilUsd: 100,
    category: "الكل",
    source: "all",
    sort: "newest",
    active: !1
  };
  function getLsJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }
  function setLsJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }
  function getProSettings() {
    var cfg = window.state && window.state.storeConfig || {}, ps = cfg.proSettings || {}, pc = cfg.proCfg || {};
    return {
      filterEnabled: !1 !== ps.filterEnabled,
      recentEnabled: !1 !== ps.recentEnabled,
      upsellEnabled: !1 !== ps.upsellEnabled,
      flyEnabled: !1 !== ps.flyEnabled,
      deliveryText: pc.deliveryText || ps.deliveryText || "",
      govEtas: Object.assign({}, ps.govEtas && "object" == typeof ps.govEtas ? ps.govEtas : {}, pc.govEta && "object" == typeof pc.govEta ? pc.govEta : {}),
      trendingWords: Array.isArray(ps.trendingWords) && ps.trendingWords.length ? ps.trendingWords : [ "جاكيت", "عباية", "ساعات", "بيجاما", "فستان", "طقم" ]
    };
  }
  function applyCustomGovEta() {
    tdSyncAllDeliveryEtas();
  }
  function getProducts() {
    return window.state && Array.isArray(window.state.products) ? window.state.products : [];
  }
  function getProductFinalUsd(p) {
    if (!p) return 0;
    try {
      if ("function" == typeof getDiscountedUsd) return Number(getDiscountedUsd(p) || 0);
    } catch (_) {}
    var base = Number(p.priceUsd || 0), disc = Number(p.discount || 0);
    return disc > 0 ? base * (1 - disc / 100) : base;
  }
  function getCurrencyMode() {
    return window.state && "USD" === window.state.currency ? "USD" : "SYP";
  }
  function fmtPrimary(usd) {
    try {
      if ("function" == typeof getDisplayPrice) return getDisplayPrice(usd).primary;
    } catch (_) {}
    if ("USD" === getCurrencyMode()) return "$" + Number(usd || 0).toFixed(0);
    var rate = window.state && Number(window.state.exchangeRate) || 150;
    return Math.round(usd * rate).toLocaleString("en-US") + " ل.س";
  }
  function fmtOldSyp(usd) {
    try {
      if ("function" == typeof formatSypOld) return formatSypOld(usd);
    } catch (_) {}
    var rate = window.state && Number(window.state.exchangeRate) || 150;
    return "(" + Math.round(usd * rate * 100).toLocaleString("en-US") + " ل.س قديمة)";
  }
  function escHtml(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  var map, BILINGUAL_ALIASES = (map = {}, [ [ "لبس", "ملابس", "ثياب", "تياب", "اواعي", "أواعي", "ازياء", "أزياء", "clothes", "clothing", "fashion", "wear", "outfit" ], [ "الكترونيات", "إلكترونيات", "اجهزة", "أجهزة", "electronics", "tech", "gadgets" ], [ "ساعة", "ساعات", "ساعه", "watch", "watches", "wristwatch", "timepiece" ], [ "ذكية", "ذكي", "سمارت", "smart", "smartwatch" ], [ "ساعة ذكية", "ساعات ذكية", "smartwatch", "smart watch", "btalk" ], [ "سماعة", "سماعات", "سماعه", "ايربودز", "هيدفون", "earbuds", "earphones", "headphones", "headset", "airpods", "buds", "tws" ], [ "شاحن", "شواحن", "ادابتر", "أدابتر", "charger", "charging", "adapter" ], [ "باور بانك", "بنك طاقة", "شاحن متنقل", "powerbank", "power bank" ], [ "كابل", "كيبل", "وصلة", "سلك", "cable", "cord", "wire", "usb", "type-c" ], [ "موبايل", "جوال", "هاتف", "تلفون", "تليفون", "phone", "smartphone", "mobile" ], [ "كفر", "جراب", "حافظة", "غطاء", "case", "cover", "bumper", "sleeve" ], [ "شاشة", "اسكرين", "لصقة", "screen", "protector", "glass" ], [ "حامل", "ستاند", "قاعدة", "stand", "holder", "mount" ], [ "سبيكر", "مكبر صوت", "speaker", "soundbar" ], [ "بلوتوث", "لاسلكي", "وايرلس", "bluetooth", "wireless" ], [ "مقاوم للماء", "ضد الماء", "waterproof", "water resistant" ], [ "لابتوب", "لاب توب", "كمبيوتر", "laptop", "notebook", "computer", "pc" ], [ "كيبورد", "لوحة مفاتيح", "keyboard" ], [ "ماوس", "فأرة", "mouse" ], [ "كاميرا", "كميرا", "camera", "webcam" ], [ "اضاءة", "إضاءة", "لمبة", "ضوء", "light", "lamp", "led" ], [ "أوميغا", "اوميجا", "أوميجا", "اوميغا", "omega", "fish oil", "زيت السمك" ], [ "فيتامين", "فيتامينات", "مالتي فيتامين", "vitamin", "vitamins", "multivitamin" ], [ "مكمل", "مكملات", "غذائي", "supplement", "supplements", "nutrition" ], [ "كولاجين", "collagen" ], [ "مغنيسيوم", "ماغنيسيوم", "magnesium" ], [ "زنك", "zinc" ], [ "حديد", "iron" ], [ "كالسيوم", "calcium" ], [ "بروتين", "protein", "whey" ], [ "كرياتين", "creatine" ], [ "عطر", "عطور", "برفان", "بارفان", "perfume", "parfum", "fragrance", "cologne", "mist" ], [ "كريم", "مرطب", "لوشن", "cream", "moisturizer", "lotion", "balm" ], [ "سيروم", "serum" ], [ "غسول", "منظف", "cleanser", "face wash" ], [ "واقي شمس", "صن بلوك", "sunscreen", "sunblock", "spf" ], [ "مكياج", "ميك اب", "تجميل", "makeup", "cosmetics" ], [ "روج", "أحمر شفاه", "حمرة", "lipstick", "lip gloss" ], [ "ماسكارا", "مسكرة", "mascara" ], [ "كحل", "ايلاينر", "eyeliner" ], [ "فاونديشن", "كريم أساس", "foundation" ], [ "ماسك", "قناع", "mask" ], [ "شامبو", "shampoo" ], [ "بلسم", "conditioner" ], [ "مجفف شعر", "سشوار", "hair dryer" ], [ "مكواة شعر", "فير", "straightener", "curler" ], [ "فستان", "فساتين", "دريس", "dress", "gown", "maxi" ], [ "عباية", "عبايات", "عباءة", "abaya", "kaftan", "قفطان" ], [ "حجاب", "شال", "طرحة", "ايشارب", "hijab", "scarf", "shawl" ], [ "جاكيت", "معطف", "سترة", "بالطو", "كوت", "jacket", "coat", "blazer", "parka", "trench" ], [ "هودي", "سويتشيرت", "بلوفر", "كنزة", "hoodie", "sweatshirt", "pullover", "sweater" ], [ "قميص", "شيميز", "بلوزة", "توب", "shirt", "blouse", "top" ], [ "تيشيرت", "تي شيرت", "بولو", "tshirt", "t-shirt", "tee", "polo" ], [ "بنطلون", "بنطال", "سروال", "جينز", "ليجنز", "pants", "trousers", "jeans", "denim", "leggings", "joggers" ], [ "تنورة", "جيبة", "skirt" ], [ "شورت", "shorts" ], [ "بيجاما", "بيجامة", "بجامة", "منامة", "نوم", "pajama", "pyjama", "sleepwear", "loungewear" ], [ "طقم", "بدلة", "كابلز", "مزدوج", "set", "suit", "outfit", "couple", "couples", "matching" ], [ "رياضي", "سبورت", "رياضة", "sport", "sports", "athletic", "gym", "fitness", "activewear" ], [ "حذاء", "أحذية", "احذية", "جزمة", "شوز", "بوت", "كعب", "صندل", "شبشب", "سليبر", "shoes", "shoe", "sneakers", "boots", "heels", "sandals", "slippers" ], [ "حقيبة", "حقائب", "شنطة", "شنط", "باك باك", "bag", "bags", "handbag", "backpack", "tote", "crossbody", "purse", "wallet", "محفظة", "جزدان" ], [ "نظارة", "نظارات", "شمسية", "glasses", "sunglasses", "eyewear" ], [ "خاتم", "اسوارة", "سوار", "عقد", "سلسال", "قلادة", "حلق", "قرط", "مجوهرات", "اكسسوار", "ring", "bracelet", "necklace", "earrings", "jewelry", "accessories" ], [ "حزام", "قشاط", "belt" ], [ "قبعة", "طاقية", "كاب", "hat", "cap", "beanie" ], [ "نسائي", "نساء", "حريمي", "بناتي", "ستاتي", "women", "woman", "ladies", "female", "girls" ], [ "رجالي", "رجال", "شبابي", "ولادي", "men", "man", "mens", "male", "boys" ], [ "أطفال", "اطفال", "طفل", "بيبي", "مواليد", "kids", "kid", "children", "baby", "toddler" ], [ "شتوي", "شتاء", "دافئ", "فرو", "صوف", "winter", "warm", "fleece", "wool", "fur", "thermal" ], [ "صيفي", "صيف", "خفيف", "قطن", "كتان", "summer", "lightweight", "cotton", "linen" ], [ "كاجوال", "يومي", "عملي", "casual", "daily" ], [ "رسمي", "سهرة", "مناسبات", "formal", "evening", "party", "elegant" ], [ "جلد", "جلدي", "leather" ], [ "مخمل", "قطيفة", "velvet" ], [ "حرير", "ساتان", "silk", "satin" ], [ "أسود", "اسود", "سوداء", "black" ], [ "أبيض", "ابيض", "بيضاء", "white" ], [ "أحمر", "احمر", "حمراء", "red" ], [ "أزرق", "ازرق", "زرقاء", "كحلي", "سماوي", "blue", "navy", "sky" ], [ "أخضر", "اخضر", "خضراء", "زيتي", "green", "olive" ], [ "أصفر", "اصفر", "صفراء", "yellow" ], [ "وردي", "زهري", "بينك", "pink", "rose" ], [ "بنفسجي", "موف", "purple", "violet", "lavender" ], [ "بني", "قهوة", "عسلي", "جملي", "brown", "camel", "coffee" ], [ "بيج", "سكري", "كريمي", "beige", "cream", "ivory" ], [ "رمادي", "رصاصي", "سكني", "فضي", "gray", "grey", "silver" ], [ "ذهبي", "دهبي", "gold", "golden" ], [ "برتقالي", "orange" ], [ "برو", "pro" ], [ "ماكس", "max" ], [ "ألترا", "الترا", "ultra" ], [ "بلس", "بلاس", "plus" ], [ "ميني", "mini" ], [ "لايت", "lite" ] ].forEach((function(grp) {
    var normGrp = grp.map((function(t) {
      return t.toLowerCase();
    }));
    normGrp.forEach((function(term) {
      map[term] || (map[term] = []), normGrp.forEach((function(other) {
        other !== term && -1 === map[term].indexOf(other) && map[term].push(other);
      }));
    }));
  })), [ "ملابس", "لبس", "ثياب", "تياب", "اواعي", "أواعي", "ازياء", "أزياء", "clothes", "clothing", "fashion", "wear", "outfit" ].forEach((function(bt) {
    map[bt] = map[bt] || [], [ "نسائي", "رجالي", "أطفال", "فستان", "جاكيت", "بلوزة", "بنطلون", "بيجاما", "هودي", "طقم", "عباية" ].forEach((function(x) {
      -1 === map[bt].indexOf(x) && map[bt].push(x);
    }));
  })), [ "الكترونيات", "إلكترونيات", "اجهزة", "أجهزة", "electronics", "tech", "gadgets" ].forEach((function(bt) {
    map[bt] = map[bt] || [], [ "ساعة", "سماعة", "شاحن", "باور بانك", "موبايل", "سبيكر", "كابل" ].forEach((function(x) {
      -1 === map[bt].indexOf(x) && map[bt].push(x);
    }));
  })), map);
  function normSimpleAr(s) {
    return String(s || "").toLowerCase().replace(/[\u064B-\u065F\u0670]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
  }
  function toPhoneticVariants(tok) {
    for (var map = {
      "أ": "a",
      "إ": "a",
      "آ": "a",
      "ا": "a",
      "ى": "i",
      "ة": "t",
      "ب": "b",
      "پ": "b",
      "ت": "t",
      "ث": "s",
      "ج": "j",
      "ح": "h",
      "خ": "k",
      "د": "d",
      "ذ": "z",
      "ر": "r",
      "ز": "z",
      "س": "s",
      "ش": "sh",
      "ص": "s",
      "ض": "d",
      "ط": "t",
      "ظ": "z",
      "ع": "a",
      "غ": "j",
      "ف": "f",
      "ڤ": "f",
      "ق": "k",
      "ك": "k",
      "گ": "j",
      "ل": "l",
      "م": "m",
      "ن": "n",
      "ه": "h",
      "و": "w",
      "ؤ": "w",
      "ي": "y",
      "ئ": "y"
    }, s = String(tok || "").toLowerCase().replace(/[\u064B-\u065F\u0670]/g, ""), out = "", i = 0; i < s.length; i++) {
      var ch = s[i];
      out += void 0 !== map[ch] ? map[ch] : ch;
    }
    function buildSkel(base) {
      return base.replace(/ph/g, "f").replace(/gh/g, "j").replace(/kh/g, "k").replace(/ch/g, "sh").replace(/zh/g, "j").replace(/th/g, "t").replace(/c([eiy])/g, "s$1").replace(/[cq]/g, "k").replace(/[p]/g, "b").replace(/[v]/g, "f").replace(/[g]/g, "j").replace(/([a-z0-9])\1+/g, "$1").replace(/([a-z])w(?=[aeiou]|$)/g, "$1w").replace(/[aeiouyw]/g, "").replace(/[^a-z0-9]/g, "");
    }
    var variants = [], v1 = buildSkel(out.replace(/^x/, "sh").replace(/x/g, "ks"));
    v1 && variants.push(v1);
    var v2 = buildSkel(out.replace(/x/g, "ks"));
    v2 && -1 === variants.indexOf(v2) && variants.push(v2);
    var v3 = out.replace(/ph/g, "f").replace(/gh/g, "j").replace(/kh/g, "k").replace(/ch/g, "sh").replace(/c([eiy])/g, "s$1").replace(/[cq]/g, "k").replace(/[p]/g, "b").replace(/[v]/g, "f").replace(/[g]/g, "j").replace(/^x/, "sh").replace(/x/g, "ks").replace(/[aeiouy]/g, "").replace(/[^a-z0-9]/g, "").replace(/(.)\1+/g, "$1");
    return v3 && -1 === variants.indexOf(v3) && variants.push(v3), variants;
  }
  function editDist1(a, b) {
    if (a === b) return !0;
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > 1) return !1;
    for (var i = 0, j = 0, diffs = 0; i < la && j < lb; ) if (a[i] === b[j]) i++, j++; else {
      if (++diffs > 1) return !1;
      la > lb ? i++ : (lb > la || i++, j++);
    }
    return (i < la || j < lb) && diffs++, diffs <= 1;
  }
  function phoneticWordMatch(qTok, hWords) {
    var qVars = toPhoneticVariants(qTok).filter((function(v) {
      return v.length >= 2;
    }));
    if (!qVars.length) return !1;
    for (var i = 0; i < hWords.length; i++) for (var hVars = toPhoneticVariants(hWords[i]).filter((function(v) {
      return v.length >= 2;
    })), qi = 0; qi < qVars.length; qi++) for (var qs = qVars[qi], hi = 0; hi < hVars.length; hi++) {
      var hs = hVars[hi];
      if (qs === hs) return !0;
      if (2 === qs.length) {
        if (hs.length <= 3 && 0 === hs.indexOf(qs)) return !0;
      } else {
        if (0 === hs.indexOf(qs) && qs.length >= Math.max(3, Math.ceil(.6 * hs.length))) return !0;
        if (hs.length >= Math.max(3, Math.ceil(.65 * qs.length)) && 0 === qs.indexOf(hs)) return !0;
        if (qs.length >= 4 && -1 !== hs.indexOf(qs)) return !0;
        if (qs.length >= 5 && hs.length >= 5 && editDist1(qs, hs)) return !0;
      }
    }
    return !1;
  }
  function bilingualScoreText(haystack, query) {
    var hRaw = String(haystack || "").toLowerCase(), hNorm = normSimpleAr(hRaw), qRaw = String(query || "").trim().toLowerCase(), qNorm = normSimpleAr(qRaw);
    if (!qNorm) return 1;
    if (-1 !== hRaw.indexOf(qRaw) || -1 !== hNorm.indexOf(qNorm)) return 100;
    var phraseAliases = BILINGUAL_ALIASES[qRaw] || BILINGUAL_ALIASES[qNorm];
    if (phraseAliases && phraseAliases.some((function(al) {
      return -1 !== hNorm.indexOf(normSimpleAr(al));
    }))) return 85;
    for (var qTokens = qRaw.split(/[\s\-_,/]+/).filter(Boolean), hWords = hRaw.split(/[\s\-_,/]+/).filter(Boolean), hCompounds = hWords.slice(), i = 0; i < hWords.length - 1; i++) hCompounds.push(hWords[i] + hWords[i + 1]);
    for (var totalScore = 0, t = 0; t < qTokens.length; t++) {
      var qt = qTokens[t], qtNorm = normSimpleAr(qt);
      if (-1 === hRaw.indexOf(qt) && -1 === hNorm.indexOf(qtNorm)) {
        var aliases = BILINGUAL_ALIASES[qt] || BILINGUAL_ALIASES[qtNorm];
        if (aliases && aliases.some((function(al) {
          var alN = normSimpleAr(al);
          return -1 !== hNorm.indexOf(alN);
        }))) totalScore += 22; else {
          if (!phoneticWordMatch(qt, hCompounds)) return 0;
          totalScore += 18;
        }
      } else totalScore += 30;
    }
    return totalScore || 1;
  }
  window.__bilingualMatchesText = function(haystack, query) {
    return bilingualScoreText(haystack, query) > 0;
  }, window.__bilingualScoreText = bilingualScoreText, window.__trendABRebuildSearchFromCatalog = function() {};
  var _prevBilingual = window.__bilingualMatchesText;
  function getSearchMatches(query) {
    var q = String(query || "").trim().toLowerCase(), prods = getProducts();
    return q ? prods.map((function(p) {
      if (!p) return null;
      var primary = [ p.name, p.brand, p.category, p.subCategory ].join(" "), secondary = [ p.desc, Array.isArray(p.specs) ? p.specs.join(" ") : p.specs, (p.colors || []).join(" ") ].join(" "), scPrimary = bilingualScoreText(primary, q), scAll = scPrimary > 0 ? 2 * scPrimary : bilingualScoreText(primary + " " + secondary, q);
      return scAll > 0 ? {
        p: p,
        score: scAll
      } : null;
    })).filter(Boolean).sort((function(a, b) {
      return b.score - a.score;
    })).map((function(x) {
      return x.p;
    })) : [];
  }
  function saveSearchTerm(term) {
    try {
      window.tdInterest && window.tdInterest.trackQuery(term);
    } catch (_) {}
    var t = String(term || "").trim();
    if (!(t.length < 2)) {
      var list = getLsJson(RECENT_SEARCH_KEY, []);
      list = [ t ].concat(list.filter((function(x) {
        return x !== t;
      }))).slice(0, 6), setLsJson(RECENT_SEARCH_KEY, list);
    }
  }
  function ensureSearchResultsModal() {
    var modal = $("trendabSearchResultsModal");
    if (modal) return modal;
    (modal = document.createElement("div")).id = "trendabSearchResultsModal", modal.className = "trendab-sr-modal hidden", 
    modal.setAttribute("dir", "rtl"), modal.innerHTML = '<div class="tsr-backdrop"></div><div class="tsr-sheet"><div class="tsr-header"><button type="button" id="tsrCloseBtn" class="tsr-back-btn" aria-label="رجوع">✕</button><div class="tsr-input-wrap"><input id="tsrInput" type="search" enterkeyhint="search" placeholder="ابحث في تريند أَب..." class="tsr-input" /><button type="button" id="tsrGoBtn" class="tsr-go-btn" aria-label="بحث">🔍</button></div></div><div class="tsr-meta-bar"><span id="tsrCountLabel" class="tsr-count"></span><div class="tsr-sort-pills no-scrollbar"><button type="button" class="tsr-pill active" data-srsort="relevance">الأكثر صلة</button><button type="button" class="tsr-pill" data-srsort="price_asc">الأقل سعراً</button><button type="button" class="tsr-pill" data-srsort="price_desc">الأعلى سعراً</button><button type="button" class="tsr-pill" data-srsort="sale">تخفيضات 🔥</button></div></div><div id="tsrGrid" class="tsr-grid"></div></div>', 
    document.body.appendChild(modal), $("tsrCloseBtn").addEventListener("click", closeSearchResultsModal), 
    modal.querySelector(".tsr-backdrop").addEventListener("click", closeSearchResultsModal);
    var tsrInput = $("tsrInput");
    return $("tsrGoBtn").addEventListener("click", (function() {
      var q = tsrInput.value || "";
      $("searchInput") && ($("searchInput").value = q), renderSearchResultsModal(q);
    })), tsrInput.addEventListener("keydown", (function(e) {
      if ("Enter" === e.key) {
        e.preventDefault();
        var q = tsrInput.value || "";
        $("searchInput") && ($("searchInput").value = q), saveSearchTerm(q), renderSearchResultsModal(q);
      }
    })), modal.querySelectorAll(".tsr-pill").forEach((function(btn) {
      btn.addEventListener("click", (function() {
        srSortMode = btn.getAttribute("data-srsort") || "relevance", modal.querySelectorAll(".tsr-pill").forEach((function(b) {
          b.classList.toggle("active", b === btn);
        })), window._tsrInFilterMode || !String(tsrInput.value || "").trim() && advFilter.active ? renderFilteredResultsModal() : renderSearchResultsModal(tsrInput.value || "");
      }));
    })), modal;
  }
  function closeSearchResultsModal() {
    var modal = $("trendabSearchResultsModal");
    modal && modal.classList.add("hidden");
    var si = $("searchInput");
    si && si.value && (si.value = ""), void 0 !== searchQuery && (searchQuery = ""), 
    "function" != typeof window.goHomeView || window._quickFilter && "all" !== window._quickFilter || void 0 !== activeCategory && "الكل" !== activeCategory ? "function" == typeof window.renderShop && window.renderShop() : window.goHomeView();
  }
  function renderSearchResultsModal(query) {
    var q0 = String(query || "").trim();
    if (q0 || !window._tsrInFilterMode && !advFilter.active) {
      window._tsrInFilterMode = !1;
      var modal = ensureSearchResultsModal(), q = q0;
      $("tsrInput") && ($("tsrInput").value = q);
      var matches = (q ? getSearchMatches(q) : getProducts().filter(Boolean)).slice();
      "sale" === srSortMode ? matches = matches.filter((function(p) {
        return Number(p.discount || 0) > 0;
      })) : "price_asc" === srSortMode ? matches.sort((function(a, b) {
        return getProductFinalUsd(a) - getProductFinalUsd(b);
      })) : "price_desc" === srSortMode && matches.sort((function(a, b) {
        return getProductFinalUsd(b) - getProductFinalUsd(a);
      })), $("tsrCountLabel").textContent = q ? "نتائج «" + q + "» (" + matches.length + " منتج)" : "كل المنتجات (" + matches.length + " منتج)";
      var grid = $("tsrGrid");
      matches.length ? (grid.innerHTML = '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:12px 14px 28px;align-items:stretch;">' + matches.map((function(p) {
        var disc = Number(p.discount || 0), fUsd = getProductFinalUsd(p);
        return '<div class="tsr-card" data-srpid="' + escHtml(p.id) + '"><div class="tsr-img-wrap"><img src="' + escHtml(p.image || "") + '" alt="' + escHtml(p.name) + '" loading="lazy" />' + (disc > 0 ? '<span class="trendab-disc-badge">-' + disc + "%</span>" : "") + '</div><div class="tsr-card-body"><div class="tsr-cat">' + escHtml(window.tdFormatCatSub(p) || p.category || "") + '</div><div class="tsr-name">' + escHtml(p.name) + '</div><div class="tsr-price-row"><span class="tsr-price">' + escHtml(tdIsGlobalProd(p) ? formatUsd(fUsd) : fmtPrimary(fUsd)) + "</span></div></div></div>";
      })).join("") + "</div>", grid.querySelectorAll(".tsr-card").forEach((function(card) {
        card.addEventListener("click", (function(e) {
          if (!e.target.closest("[data-sradd]")) {
            var pid = card.getAttribute("data-srpid");
            closeSearchResultsModal(), "function" == typeof openProductModal && openProductModal(pid);
          }
        }));
      })), grid.querySelectorAll("[data-sradd]").forEach((function(btn) {
        btn.addEventListener("click", (function(e) {
          e.stopPropagation();
          var pid = btn.getAttribute("data-sradd"), prod = getProducts().find((function(x) {
            return String(x.id) === String(pid);
          }));
          prod && "function" == typeof addToCart && (addToCart(prod, prod.sizes && prod.sizes[0] || "M"), 
          btn.textContent = "✓ أُضيف", setTimeout((function() {
            btn.textContent = "+ للسلة";
          }), 1200));
        }));
      }))) : (grid.innerHTML = '<div class="tsr-empty"><div class="tsr-empty-icon">🔍</div><div class="tsr-empty-title">لم نجد منتجات مطابقة لـ «' + escHtml(q) + '»</div><div class="tsr-empty-sub">جرّب البحث بإحدى الكلمات الشائعة:</div><div class="tsr-empty-chips">' + [ "جاكيت", "عباية", "ساعات", "بيجاما", "فستان" ].map((function(s) {
        return '<button type="button" class="ts-chip ts-chip-hot" data-tsrsug="' + escHtml(s) + '">' + escHtml(s) + "</button>";
      })).join("") + "</div></div>", grid.querySelectorAll("[data-tsrsug]").forEach((function(b) {
        b.addEventListener("click", (function() {
          var term = b.getAttribute("data-tsrsug");
          $("searchInput") && ($("searchInput").value = term), renderSearchResultsModal(term);
        }));
      }))), modal.classList.remove("hidden");
    } else renderFilteredResultsModal();
  }
  function renderFilteredResultsModal() {
    window._tsrInFilterMode = !0;
    var modal = ensureSearchResultsModal();
    $("tsrInput") && ($("tsrInput").value = "");
    var matches = getAdvFilteredProducts().slice(), activeSort = advFilter.sort || "newest";
    "sale" === srSortMode || "deals" === activeSort ? matches = matches.filter((function(p) {
      return Number(p.discount || 0) > 0;
    })) : "price_asc" === srSortMode || "price_asc" === activeSort ? matches.sort((function(a, b) {
      return getProductFinalUsd(a) - getProductFinalUsd(b);
    })) : "price_desc" !== srSortMode && "price_desc" !== activeSort || matches.sort((function(a, b) {
      return getProductFinalUsd(b) - getProductFinalUsd(a);
    }));
    var rangeTxt = fmtPrimary(advFilter.minUsd) + " – " + fmtPrimary(advFilter.maxUsd);
    $("tsrCountLabel").innerHTML = "<span>نتائج التصفية (" + matches.length + " منتج) · " + escHtml(rangeTxt) + '</span> <button type="button" id="tsrEditFilterBtn" style="margin-inline-start:8px;padding:3px 9px;border-radius:9999px;background:#ecfdf5;color:#0f766e;border:1px solid #0f766e;font-size:11px;font-weight:800;cursor:pointer;">🎛️ تعديل التصفية</button>';
    var editBtn = $("tsrEditFilterBtn");
    editBtn && editBtn.addEventListener("click", (function() {
      closeSearchResultsModal(), openFilterDrawer();
    }));
    var grid = $("tsrGrid");
    if (matches.length) grid.innerHTML = '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:12px 14px 28px;align-items:stretch;">' + matches.map((function(p) {
      var disc = Number(p.discount || 0), fUsd = getProductFinalUsd(p), oldSypHtml = tdIsGlobalProd(p) || "SYP" !== getCurrencyMode() ? "" : '<div style="font-size:10px;color:#78716c;font-weight:700;">' + escHtml(fmtOldSyp(fUsd)) + "</div>";
      return '<div class="tsr-card" style="display:flex;flex-direction:column;background:#ffffff;border:1px solid #e7e5e4;border-radius:16px;overflow:hidden;cursor:pointer;" data-srpid="' + escHtml(p.id) + '"><div class="tsr-img-wrap" style="width:100%;height:170px;position:relative;flex-shrink:0;background:#f5f5f4;overflow:hidden;"><img src="' + escHtml(p.image || "") + '" alt="' + escHtml(p.name) + '" loading="eager" style="width:100%;height:100%;object-fit:cover;display:block;" />' + (disc > 0 ? '<span class="trendab-disc-badge">-' + disc + "%</span>" : "") + '</div><div class="tsr-card-body" style="padding:9px 10px 11px;display:flex;flex-direction:column;gap:4px;flex:1;justify-content:space-between;background:#ffffff;"><div class="tsr-cat" style="font-size:10px;font-weight:800;color:#0f766e;">' + escHtml(window.tdFormatCatSub(p) || p.category || "") + '</div><div class="tsr-name" style="font-size:12px;font-weight:800;color:#1c1917;line-height:1.35;">' + escHtml(p.name) + '</div><div style="padding-top:2px;"><span class="tsr-price td-price-main">' + escHtml(tdIsGlobalProd(p) ? formatUsd(fUsd) : fmtPrimary(fUsd)) + "</span>" + oldSypHtml + "</div></div></div>";
    })).join("") + "</div>", grid.querySelectorAll(".tsr-card").forEach((function(card) {
      card.addEventListener("click", (function(e) {
        if (!e.target.closest("[data-sradd]")) {
          var pid = card.getAttribute("data-srpid");
          closeSearchResultsModal(), "function" == typeof openProductModal && openProductModal(pid);
        }
      }));
    })), grid.querySelectorAll("[data-sradd]").forEach((function(btn) {
      btn.addEventListener("click", (function(e) {
        e.stopPropagation();
        var pid = btn.getAttribute("data-sradd"), prod = getProducts().find((function(x) {
          return String(x.id) === String(pid);
        }));
        prod && "function" == typeof addToCart && (addToCart(prod, prod.sizes && prod.sizes[0] || "M"), 
        btn.textContent = "✓ أُضيف", setTimeout((function() {
          btn.textContent = "+ للسلة";
        }), 1200));
      }));
    })); else {
      grid.innerHTML = '<div class="tsr-empty"><div class="tsr-empty-icon">🎛️</div><div class="tsr-empty-title">لا توجد منتجات ضمن هذا النطاق</div><div class="tsr-empty-sub">جرّب توسيع نطاق السعر أو تغيير القسم</div><div class="tsr-empty-chips"><button type="button" id="tsrReopenFilter" class="ts-chip ts-chip-hot">تعديل التصفية</button></div></div>';
      var ro = $("tsrReopenFilter");
      ro && ro.addEventListener("click", (function() {
        closeSearchResultsModal(), openFilterDrawer();
      }));
    }
    modal.classList.remove("hidden");
  }
  function handleProSearchSubmit() {
    var input = $("searchInput"), q = input ? String(input.value || "").trim() : "", dd = $("trendabSearchDropdown");
    dd && dd.classList.add("hidden"), q ? (saveSearchTerm(q), renderSearchResultsModal(q)) : "function" == typeof goToStoreHome && goToStoreHome();
  }
  function computeSliderCeil() {
    var prods = getProducts(), maxP = 300;
    return prods.forEach((function(p) {
      var u = getProductFinalUsd(p);
      u > maxP && (maxP = u);
    })), maxP <= 300 ? 300 : maxP <= 500 ? 500 : maxP <= 1e3 ? 1e3 : 100 * Math.ceil(maxP / 100);
  }
  function getAdvFilteredProducts() {
    return getProducts().slice().filter((function(p) {
      if (!p) return !1;
      if ("الكل" !== advFilter.category) {
        var pcat = String(p.category || "");
        if (pcat !== advFilter.category && -1 === pcat.indexOf(advFilter.category) && ("إلكترونيات" !== advFilter.category && "ساعات وإلكترونيات" !== advFilter.category || !/ساع|إلكترون|الكترون/.test(pcat))) return !1;
      }
      if ("local" === advFilter.source && !0 !== p.isLocal && "local" !== p.origin) return !1;
      if ("global" === advFilter.source && (!0 === p.isLocal || "local" === p.origin)) return !1;
      if ("sale" === advFilter.source && Number(p.discount || 0) <= 0) return !1;
      if ("instock" === advFilter.source && !1 === p.inStock) return !1;
      var u = getProductFinalUsd(p);
      return !(u < advFilter.minUsd || u > advFilter.maxUsd);
    }));
  }
  function getCardProductId(card) {
    if (!card) return null;
    var m = (card.getAttribute("onclick") || "").match(/openProductModal\(['"]([^'"]+)['"]\)/);
    if (m) return m[1];
    var el = card.querySelector("[data-id]");
    return el ? el.getAttribute("data-id") : card.getAttribute("data-id") || null;
  }
  function updateFilterTriggerBadge() {
    var btn = $("trendabOpenFilterBtn");
    if (btn) {
      var cnt = function() {
        if (!advFilter.active) return 0;
        var n = 0;
        return (advFilter.minUsd > 0 || advFilter.maxUsd < advFilter.sliderCeilUsd) && n++, 
        "الكل" !== advFilter.category && n++, "all" !== advFilter.source && n++, "newest" !== advFilter.sort && n++, 
        n;
      }();
      btn.classList.toggle("has-filters", cnt > 0), btn.innerHTML = cnt > 0 ? '🎛️ تصفية <span class="tf-badge">' + cnt + "</span>" : "🎛️ تصفية";
    }
  }
  function initFilterButton() {
    if (getProSettings().filterEnabled) {
      var sortSel = $("sortSelect");
      if (sortSel && !$("trendabOpenFilterBtn")) {
        var bar = sortSel.parentElement;
        if (bar) {
          var btn = document.createElement("button");
          btn.id = "trendabOpenFilterBtn", btn.type = "button", btn.className = "trendab-filter-trigger", 
          btn.innerHTML = "🎛️ تصفية", btn.addEventListener("click", openFilterDrawer), bar.insertBefore(btn, sortSel);
        }
      }
    }
  }
  function syncDrawerUI() {
    var ceil = computeSliderCeil();
    advFilter.sliderCeilUsd = ceil;
    var minR = $("tfdMinRange"), maxR = $("tfdMaxRange");
    minR && maxR && (minR.max = ceil, maxR.max = ceil, (!advFilter.active || advFilter.maxUsd > ceil) && (advFilter.maxUsd = ceil, 
    maxR.value = ceil));
    var isUsd = "USD" === getCurrencyMode(), oldLine = $("tfdOldSypLine"), mainLine = $("tfdPriceLine"), bMin = $("tfdBoundMin"), bMax = $("tfdBoundMax"), fill = $("tfdTrackFill");
    if (isUsd ? (oldLine && (oldLine.textContent = "", oldLine.classList.add("hidden")), 
    mainLine && (mainLine.textContent = "من " + fmtPrimary(advFilter.minUsd) + " — إلى " + fmtPrimary(advFilter.maxUsd)), 
    bMin && (bMin.textContent = fmtPrimary(0)), bMax && (bMax.textContent = fmtPrimary(ceil))) : (oldLine && (oldLine.classList.remove("hidden"), 
    oldLine.textContent = "(من " + fmtOldSyp(advFilter.minUsd).replace(/[()]/g, "") + " — إلى " + fmtOldSyp(advFilter.maxUsd).replace(/[()]/g, "") + ")"), 
    mainLine && (mainLine.textContent = "من " + fmtPrimary(advFilter.minUsd) + " — إلى " + fmtPrimary(advFilter.maxUsd)), 
    bMin && (bMin.textContent = fmtPrimary(0)), bMax && (bMax.textContent = fmtPrimary(ceil))), 
    fill && ceil > 0) {
      var p1 = advFilter.minUsd / ceil * 100, p2 = advFilter.maxUsd / ceil * 100;
      fill.style.left = p1 + "%", fill.style.width = Math.max(0, p2 - p1) + "%";
    }
    var cnt = getAdvFilteredProducts().length, applyBtn = $("tfdApplyBtn");
    applyBtn && (applyBtn.textContent = "عرض النتائج (" + cnt + " منتج)");
  }
  function openFilterDrawer() {
    var d = function() {
      var drawer = $("trendabFilterDrawer");
      if (drawer) return drawer;
      advFilter.sliderCeilUsd = computeSliderCeil(), advFilter.active || (advFilter.maxUsd = advFilter.sliderCeilUsd), 
      (drawer = document.createElement("div")).id = "trendabFilterDrawer", drawer.className = "trendab-fd-modal hidden", 
      drawer.setAttribute("dir", "rtl"), drawer.innerHTML = '<div class="tfd-backdrop"></div><div class="tfd-sheet"><div class="tfd-hdr"><div class="tfd-title">🎛️ التصفية والمواصفات</div><button type="button" id="tfdCloseBtn" class="tfd-close" aria-label="إغلاق">✕</button></div><div class="tfd-body"><div class="tfd-sec"><div class="tfd-sec-title">نطاق السعر</div><div id="tfdOldSypLine" class="tfd-old-syp"></div><div id="tfdPriceLine" class="tfd-price-main"></div><div class="tfd-range-wrap" dir="ltr"><div class="tfd-track-bg"></div><div id="tfdTrackFill" class="tfd-track-fill"></div><input id="tfdMinRange" type="range" min="0" max="' + advFilter.sliderCeilUsd + '" step="1" value="' + advFilter.minUsd + '" class="tfd-range" /><input id="tfdMaxRange" type="range" min="0" max="' + advFilter.sliderCeilUsd + '" step="1" value="' + advFilter.maxUsd + '" class="tfd-range" /></div><div class="tfd-range-bounds" dir="ltr"><span id="tfdBoundMin">$0</span><span id="tfdBoundMax">$' + advFilter.sliderCeilUsd + '</span></div></div><div class="tfd-sec"><div class="tfd-sec-title">القسم والفئة</div><div class="tfd-chips" id="tfdCatChips">' + [ "الكل", "نسائي", "رجالي", "أطفال", "ساعات وإلكترونيات" ].map((function(c) {
        return '<button type="button" class="tfd-chip' + (advFilter.category === c ? " active" : "") + '" data-fcat="' + c + '">' + c + "</button>";
      })).join("") + '</div></div><div class="tfd-sec"><div class="tfd-sec-title">الماركة والمصدر والتوفّر</div><div class="tfd-chips" id="tfdSrcChips">' + [ {
        id: "all",
        lbl: "الكل"
      }, {
        id: "local",
        lbl: "🏠 محلي سريع"
      }, {
        id: "global",
        lbl: "🌍 عالمي مستورد"
      }, {
        id: "sale",
        lbl: "🔥 عروض وتخفيضات"
      }, {
        id: "instock",
        lbl: "✓ متوفر فقط"
      } ].map((function(o) {
        return '<button type="button" class="tfd-chip' + (advFilter.source === o.id ? " active" : "") + '" data-fsrc="' + o.id + '">' + o.lbl + "</button>";
      })).join("") + '</div></div><div class="tfd-sec"><div class="tfd-sec-title">الترتيب حسب</div><div class="tfd-chips" id="tfdSortChips">' + [ {
        id: "newest",
        lbl: "الأحدث"
      }, {
        id: "price_asc",
        lbl: "السعر: الأقل أولاً"
      }, {
        id: "price_desc",
        lbl: "السعر: الأعلى أولاً"
      }, {
        id: "deals",
        lbl: "أقوى العروض"
      } ].map((function(s) {
        return '<button type="button" class="tfd-chip' + (advFilter.sort === s.id ? " active" : "") + '" data-fsort="' + s.id + '">' + s.lbl + "</button>";
      })).join("") + '</div></div></div><div class="tfd-footer"><button type="button" id="tfdResetBtn" class="tfd-reset-btn">إعادة ضبط</button><button type="button" id="tfdApplyBtn" class="tfd-apply-btn">عرض النتائج</button></div></div>', 
      document.body.appendChild(drawer), $("tfdCloseBtn").addEventListener("click", closeFilterDrawer), 
      drawer.querySelector(".tfd-backdrop").addEventListener("click", closeFilterDrawer);
      var minR = $("tfdMinRange"), maxR = $("tfdMaxRange");
      function onSliderInput(changed) {
        var v1 = Number(minR.value), v2 = Number(maxR.value);
        v1 > v2 && ("min" === changed ? (v1 = v2, minR.value = v1) : (v2 = v1, maxR.value = v2)), 
        advFilter.minUsd = v1, advFilter.maxUsd = v2, advFilter.active = !0, syncDrawerUI();
      }
      return minR.addEventListener("input", (function() {
        onSliderInput("min");
      })), maxR.addEventListener("input", (function() {
        onSliderInput("max");
      })), drawer.querySelectorAll("[data-fcat]").forEach((function(b) {
        b.addEventListener("click", (function() {
          advFilter.category = b.getAttribute("data-fcat"), advFilter.active = !0, drawer.querySelectorAll("[data-fcat]").forEach((function(x) {
            x.classList.toggle("active", x === b);
          })), syncDrawerUI();
        }));
      })), drawer.querySelectorAll("[data-fsrc]").forEach((function(b) {
        b.addEventListener("click", (function() {
          advFilter.source = b.getAttribute("data-fsrc"), advFilter.active = !0, drawer.querySelectorAll("[data-fsrc]").forEach((function(x) {
            x.classList.toggle("active", x === b);
          })), syncDrawerUI();
        }));
      })), drawer.querySelectorAll("[data-fsort]").forEach((function(b) {
        b.addEventListener("click", (function() {
          advFilter.sort = b.getAttribute("data-fsort"), advFilter.active = !0, drawer.querySelectorAll("[data-fsort]").forEach((function(x) {
            x.classList.toggle("active", x === b);
          })), syncDrawerUI();
        }));
      })), $("tfdResetBtn").addEventListener("click", (function() {
        advFilter.sliderCeilUsd = computeSliderCeil(), advFilter.minUsd = 0, advFilter.maxUsd = advFilter.sliderCeilUsd, 
        advFilter.category = "الكل", advFilter.source = "all", advFilter.sort = "newest", 
        advFilter.active = !1, minR.max = advFilter.sliderCeilUsd, maxR.max = advFilter.sliderCeilUsd, 
        minR.value = 0, maxR.value = advFilter.sliderCeilUsd, drawer.querySelectorAll("[data-fcat]").forEach((function(x) {
          x.classList.toggle("active", "الكل" === x.getAttribute("data-fcat"));
        })), drawer.querySelectorAll("[data-fsrc]").forEach((function(x) {
          x.classList.toggle("active", "all" === x.getAttribute("data-fsrc"));
        })), drawer.querySelectorAll("[data-fsort]").forEach((function(x) {
          x.classList.toggle("active", "newest" === x.getAttribute("data-fsort"));
        })), syncDrawerUI();
      })), $("tfdApplyBtn").addEventListener("click", (function() {
        advFilter.active = !0, closeFilterDrawer(), renderFilteredResultsModal(), updateFilterTriggerBadge();
      })), drawer;
    }();
    try {
      !function(d) {
        var ac = void 0 !== activeCategory ? activeCategory : "الكل";
        advFilter.active || (advFilter.category = ac && "الكل" !== ac ? ac : "الكل");
        var cats = [ "الكل" ];
        getProducts().forEach((function(p) {
          var c = String(p && p.category || "").trim();
          c && "الكل" !== c && -1 === cats.indexOf(c) && cats.push(c);
        })), "الكل" !== advFilter.category && -1 === cats.indexOf(advFilter.category) && cats.push(advFilter.category);
        var box = d.querySelector("#tfdCatChips");
        box && (box.innerHTML = cats.map((function(c) {
          return '<button type="button" class="tfd-chip' + (advFilter.category === c ? " active" : "") + '" data-fcat="' + escHtml(c) + '">' + escHtml(c) + "</button>";
        })).join(""), box.querySelectorAll("[data-fcat]").forEach((function(b) {
          b.addEventListener("click", (function() {
            advFilter.category = b.getAttribute("data-fcat"), advFilter.active = !0, box.querySelectorAll("[data-fcat]").forEach((function(x) {
              x.classList.toggle("active", x === b);
            })), syncDrawerUI();
          }));
        })));
      }(d);
    } catch (_) {}
    syncDrawerUI(), d.classList.remove("hidden");
  }
  function closeFilterDrawer() {
    var d = $("trendabFilterDrawer");
    d && d.classList.add("hidden");
  }
  function initFlashCountdown() {
    var sec = $("noonDealsSection");
    if (sec) {
      var hdr = sec.querySelector("h2, h3, .noon-deals-hdr, div");
      if (hdr && !$("trendabFlashTimer")) {
        var timerBadge = document.createElement("span");
        timerBadge.id = "trendabFlashTimer", timerBadge.className = "trendab-flash-timer", 
        timerBadge.setAttribute("dir", "ltr"), hdr.appendChild(timerBadge), tick(), setInterval(tick, 1e3);
      }
    }
    function tick() {
      var now = new Date, end = new Date(now);
      end.setHours(23, 59, 59, 999);
      var diff = Math.max(0, Math.floor((end - now) / 1e3)), h = String(Math.floor(diff / 3600)).padStart(2, "0"), m = String(Math.floor(diff % 3600 / 60)).padStart(2, "0"), s = String(diff % 60).padStart(2, "0");
      timerBadge.textContent = "⏱ " + h + ":" + m + ":" + s;
    }
  }
  function enhanceProductCards() {
    var grid = $("productGrid"), prods = getProducts();
    grid && prods.length && (Array.prototype.forEach.call(grid.children, (function(card) {
      var pid = getCardProductId(card);
      if (pid) {
        var p = prods.find((function(x) {
          return String(x.id) === String(pid);
        }));
        if (p) {
          var imgWrap = card.querySelector(".product-open") || card.firstElementChild;
          if (imgWrap && Number(p.discount || 0) > 0 && !imgWrap.querySelector(".trendab-disc-badge")) {
            var b = document.createElement("span");
            b.className = "trendab-disc-badge", b.textContent = "-" + Number(p.discount) + "%", 
            imgWrap.appendChild(b);
          }
        }
      }
    })), function() {
      var grid = $("productGrid"), lbl = $("productsCountLabel");
      if (grid) {
        var prods = getProducts();
        if (prods.length) {
          var cards = Array.prototype.slice.call(grid.querySelectorAll(".pc[data-pid], article[data-pid], > div[onclick*=openProductModal]"));
          cards.length || (cards = Array.prototype.slice.call(grid.children));
          var visibleCount = 0;
          cards.forEach((function(card) {
            var pid = getCardProductId(card);
            if (pid) {
              var p = prods.find((function(x) {
                return String(x.id) === String(pid);
              }));
              if (p) {
                var show = !0;
                if (advFilter.active) {
                  "local" === advFilter.source && !0 !== p.isLocal && "local" !== p.origin ? show = !1 : "global" !== advFilter.source || !0 !== p.isLocal && "local" !== p.origin ? ("sale" === advFilter.source && Number(p.discount || 0) <= 0 || "instock" === advFilter.source && !1 === p.inStock) && (show = !1) : show = !1;
                  var u = getProductFinalUsd(p);
                  (u < advFilter.minUsd || u > advFilter.maxUsd) && (show = !1);
                }
                card.style.display = show ? "" : "none", show && visibleCount++;
              } else visibleCount++;
            }
          })), lbl && (lbl.textContent = "عرض " + visibleCount + " منتج"), updateFilterTriggerBadge();
        }
      }
    }());
  }
  function getRecentlyViewedItems() {
    var list = getLsJson(RECENT_VIEW_KEY, []), prods = getProducts();
    return list.map((function(id) {
      return prods.find((function(p) {
        return String(p.id) === String(id);
      }));
    })).filter(Boolean);
  }
  function renderRecentlyViewed() {
    var oldSec = $("trendabRecentSection");
    oldSec && oldSec.parentNode && oldSec.parentNode.removeChild(oldSec);
  }
  window.__bilingualMatchesText = function(haystack, query) {
    try {
      window.__trendABRebuildSearchFromCatalog();
    } catch (e) {}
    return _prevBilingual(haystack, query);
  }, window.openFilterDrawer = openFilterDrawer;
  var _upsellTimer = null;
  function getChatIdentity() {
    var cid = "";
    try {
      (cid = localStorage.getItem("trendab_chat_cid_v1") || (window.BUSHRA_CLIENT_ID ? 0 === window.BUSHRA_CLIENT_ID.indexOf("C-") ? window.BUSHRA_CLIENT_ID : "C-" + window.BUSHRA_CLIENT_ID.slice(-4) : "")) || (cid = "C-" + String(Math.floor(1e3 + 9e3 * Math.random()))), 
      localStorage.setItem("trendab_chat_cid_v1", cid);
    } catch (_) {
      cid = "C-1000";
    }
    var prof = getLsJson("bushra_customer_profile", {});
    return {
      clientId: cid,
      customerName: String(prof.name || localStorage.getItem("trendab_chat_name_v1") || "").trim(),
      customerPhone: String(prof.phone || localStorage.getItem("trendab_chat_phone_v1") || "").trim()
    };
  }
  function boot() {
    if (window.goToSearchResults = handleProSearchSubmit, function() {
      if (!window.__trendabDrawerSwipeBound) {
        window.__trendabDrawerSwipeBound = !0;
        var startX = 0, startY = 0, tracking = !1, drawerOpenAtStart = !1;
        document.addEventListener("touchstart", (function(e) {
          if (e.touches && 1 === e.touches.length) {
            var t = e.touches[0], drawer = $("noonMenuDrawer"), isOpen = drawer && "none" !== drawer.style.display;
            if (drawerOpenAtStart = isOpen, isOpen) startX = t.clientX, startY = t.clientY, 
            tracking = !0; else {
              var target = e.target;
              if ([ "productModal", "aiAssistModal", "chatProductModal", "cartModal", "checkoutModal" ].some((function(id) {
                var m = document.getElementById(id);
                return !!(m && !m.classList.contains("hidden") && "none" !== m.style.display && null !== m.offsetParent || m && "fixed" === getComputedStyle(m).position && "none" !== getComputedStyle(m).display && !m.classList.contains("hidden"));
              })) || target && target.closest && target.closest("#productModal, #heroSlidesBar, #heroSlidesTrack, .no-scrollbar, .h-scroll, input, textarea, select, .tfd-range-wrap, [data-gallery], .overflow-x-auto")) return void (tracking = !1);
              if (t.clientX < .82 * window.innerWidth) return void (tracking = !1);
              startX = t.clientX, startY = t.clientY, tracking = !0;
            }
          }
        }), {
          passive: !0
        }), document.addEventListener("touchend", (function(e) {
          if (tracking && e.changedTouches && e.changedTouches.length) {
            tracking = !1;
            var t = e.changedTouches[0], dx = t.clientX - startX, dy = t.clientY - startY;
            Math.abs(dx) < 55 || Math.abs(dx) < 1.35 * Math.abs(dy) || (!drawerOpenAtStart && dx < -55 ? "function" == typeof window.openNoonMenuDrawer && window.openNoonMenuDrawer() : drawerOpenAtStart && dx > 55 && "function" == typeof window.closeNoonMenuDrawer && window.closeNoonMenuDrawer());
          }
        }), {
          passive: !0
        });
      }
    }(), "function" == typeof window.openNoonMenuDrawer && !window.__trendabProDrawerHooked) {
      window.__trendabProDrawerHooked = !0;
      var origOpenDrawer = window.openNoonMenuDrawer;
      window.openNoonMenuDrawer = function() {
        var r = origOpenDrawer.apply(this, arguments);
        try {
          !function() {
            var body = $("noonMenuBody");
            if (body) {
              var old = $("trendabDrawerRecent");
              old && old.remove();
              var items = getRecentlyViewedItems();
              if (getProSettings().recentEnabled && items.length) {
                var wrap = document.createElement("div");
                wrap.id = "trendabDrawerRecent", wrap.style.cssText = "padding:12px 14px;border-top:1px solid rgba(148,163,184,0.18);margin-top:4px;", 
                wrap.innerHTML = '<div style="font-size:12px;font-weight:900;color:#44403c;margin-bottom:8px;">🕒 شاهدتَ مؤخراً</div><div class="no-scrollbar" style="display:flex;gap:8px;overflow-x:auto;padding-bottom:2px;">' + items.map((function(p) {
                  var fUsd = getProductFinalUsd(p);
                  return '<button type="button" data-drvid="' + escHtml(p.id) + '" style="width:86px;flex-shrink:0;text-align:right;background:#fafaf9;border:1px solid #e7e5e4;border-radius:10px;padding:4px;cursor:pointer;"><img src="' + escHtml(p.image || "") + '" alt="' + escHtml(p.name) + '" loading="lazy" style="width:100%;height:66px;object-fit:cover;border-radius:7px;" /><div style="font-size:10px;font-weight:800;color:#1c1917;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escHtml(p.name) + '</div><div class="td-price-main" style="font-size:11px;">' + escHtml(tdIsGlobalProd(p) ? formatUsd(fUsd) : fmtPrimary(fUsd)) + "</div></button>";
                })).join("") + "</div>", body.appendChild(wrap), wrap.querySelectorAll("[data-drvid]").forEach((function(btn) {
                  btn.addEventListener("click", (function() {
                    var pid = btn.getAttribute("data-drvid");
                    "function" == typeof window.closeNoonMenuDrawer && window.closeNoonMenuDrawer(), 
                    "function" == typeof openProductModal && openProductModal(pid);
                  }));
                }));
              }
            }
          }();
        } catch (_) {}
        return r;
      };
    }
    if (function() {
      var box = $("chatMessagesBox");
      if (box && box.parentElement && !$("trendabChatIdBar")) {
        var ident = getChatIdentity(), bar = document.createElement("div");
        bar.id = "trendabChatIdBar", bar.style.cssText = "padding:8px 10px;background:#ecfdf5;border-bottom:1px solid #a7f3d0;display:flex;flex-wrap:wrap;gap:6px;align-items:center;", 
        bar.innerHTML = '<span style="font-size:11px;font-weight:800;color:#065f46;">رقم المحادثة #' + escHtml(window.__tdCleanDigits ? window.__tdCleanDigits(ident.clientId) : ident.clientId) + ':</span><input id="tcidName" type="text" placeholder="اسمك (اختياري)" value="' + escHtml(ident.customerName) + '" style="flex:1;min-width:100px;background:#fff;border:1px solid #a7f3d0;border-radius:8px;padding:4px 8px;font-size:11px;" /><input id="tcidPhone" type="tel" placeholder="رقم هاتفك" value="' + escHtml(ident.customerPhone) + '" style="flex:1;min-width:100px;background:#fff;border:1px solid #a7f3d0;border-radius:8px;padding:4px 8px;font-size:11px;" />', 
        box.parentElement.insertBefore(bar, box);
        var saveId = function() {
          try {
            var n = ($("tcidName") || {}).value || "", p = ($("tcidPhone") || {}).value || "";
            localStorage.setItem("trendab_chat_name_v1", n.trim()), localStorage.setItem("trendab_chat_phone_v1", p.trim());
          } catch (_) {}
        };
        $("tcidName").addEventListener("input", saveId), $("tcidPhone").addEventListener("input", saveId);
      }
    }(), "function" == typeof window.pushMessageToCloud && !window.__trendabChatIdHooked) {
      window.__trendabChatIdHooked = !0;
      var origPushMsg = window.pushMessageToCloud;
      window.pushMessageToCloud = function(msg) {
        try {
          if (msg && "customer" === msg.sender) {
            var id = getChatIdentity();
            msg.clientId = msg.clientId || id.clientId, id.customerName && (msg.customerName = msg.customerName || id.customerName), 
            id.customerPhone && (msg.customerPhone = msg.customerPhone || id.customerPhone);
          }
        } catch (_) {}
        return origPushMsg.apply(this, arguments);
      };
    }
    !function() {
      var card = $("checkoutCard");
      if (card && !$("trendabStep1Box")) {
        var custName = $("custName"), formGrid = custName ? custName.closest(".grid") : null, inAppBtn = $("submitInAppOrderBtn"), btnGrid = inAppBtn ? inAppBtn.closest(".grid") : null;
        if (formGrid && btnGrid) {
          var step2 = document.createElement("div");
          step2.id = "trendabCheckoutStep2", step2.className = "hidden", step2.style.cssText = "space-y:12px;";
          var trustBanner = document.createElement("div");
          trustBanner.style.cssText = "background:#ecfdf5;border:1px solid #a7f3d0;color:#065f46;border-radius:12px;padding:8px 12px;font-size:11.5px;font-weight:800;margin-bottom:10px;display:flex;align-items:center;justify-content:space-between;gap:8px;", 
          trustBanner.innerHTML = '<span>🛡️ بياناتك محمية وتُستخدم لتأكيد الطلب والتوصيل فقط</span><button type="button" id="tckBackBtn" style="background:#fff;border:1px solid #a7f3d0;border-radius:8px;padding:3px 8px;font-size:11px;font-weight:800;color:#065f46;cursor:pointer;flex-shrink:0;">رجوع</button>';
          var step1 = document.createElement("div");
          step1.id = "trendabStep1Box", step1.style.cssText = "display:flex;flex-direction:column;gap:8px;padding-top:4px;", 
          step1.innerHTML = '<div style="font-size:11.5px;font-weight:700;color:#57534e;text-align:center;">🛡️ الدفع والتفاصيل تُحدَّد مع الإدارة عند تأكيد الطلب</div><button type="button" id="tckContinueBtn" style="width:100%;padding:13px 16px;border-radius:14px;background:#0f766e;color:#fff;font-size:13.5px;font-weight:900;border:0;cursor:pointer;box-shadow:0 4px 14px rgba(15,118,110,.26);">✨ متابعة لإتمام الطلب</button><button type="button" id="tckFastWaBtn" style="width:100%;padding:11px 16px;border-radius:14px;background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;font-size:12.5px;font-weight:800;cursor:pointer;">💬 اطلب مباشرةً عبر واتساب (بدون استمارة)</button>', 
          card.insertBefore(step1, formGrid), card.insertBefore(step2, formGrid), step2.appendChild(trustBanner), 
          step2.appendChild(formGrid), step2.appendChild(btnGrid), $("tckContinueBtn").addEventListener("click", (function() {
            step1.classList.add("hidden"), step2.classList.remove("hidden"), window.__tdSyncStickyCartBar && window.__tdSyncStickyCartBar(), 
            $("custName") && !$("custName").value && $("custName").focus();
          })), $("tckBackBtn").addEventListener("click", (function() {
            step2.classList.add("hidden"), step1.classList.remove("hidden"), window.__tdSyncStickyCartBar && window.__tdSyncStickyCartBar();
          })), $("tckFastWaBtn").addEventListener("click", (function() {
            var n = ($("custName") || {}).value || "", p = ($("custPhone") || {}).value || "";
            if (n.trim() && p.trim()) {
              var waBtn = $("submitWhatsappOrderBtn");
              if (waBtn) return void waBtn.click();
            }
            var cart = window.state && Array.isArray(window.state.cart) ? window.state.cart : [];
            if (cart.length) {
              var lines = cart.map((function(i) {
                return "• " + (i.name || "") + " (" + (i.size || "M") + ") × " + (i.qty || 1);
              })), totalUsd = cart.reduce((function(s, i) {
                return s + Number(i.priceUsd || 0) * Number(i.qty || 1);
              }), 0), msg = "🛍️ طلب جديد — TrendAB | تريند أَب\n" + lines.join("\n") + "\n💰 الإجمالي: " + fmtPrimary(totalUsd), waNum = window.state && window.state.whatsappNumber ? String(window.state.whatsappNumber).replace(/[^0-9]/g, "") : "", url = waNum ? "https://wa.me/" + waNum + "?text=" + encodeURIComponent(msg) : "https://wa.me/?text=" + encodeURIComponent(msg);
              window.open(url, "_blank", "noopener");
            }
          }));
        }
      }
    }();
    try {
      var dt = getProSettings().deliveryText;
      (sp = $("trendabDeliveryTrustSpan")) && dt && (sp.textContent = "🚚 " + dt);
    } catch (_) {}
    applyCustomGovEta(), $("govSelect") && !$("govSelect").__govEtaHooked && ($("govSelect").__govEtaHooked = !0, 
    $("govSelect").addEventListener("change", (function() {
      setTimeout(applyCustomGovEta, 20);
    }))), function() {
      var input = $("searchInput");
      if (input) {
        var wrap = input.parentElement;
        if (wrap) {
          wrap.style.position = "relative", input.setAttribute("placeholder", "");
          var oldPh = $("trendabAnimPlaceholder");
          oldPh && oldPh.remove();
          var phEl = document.createElement("span");
          phEl.id = "trendabAnimPlaceholder", phEl.className = "trendab-anim-ph", phEl.textContent = "ابحث في تريند أَب...", 
          wrap.appendChild(phEl);
          var idx = 0;
          input.addEventListener("focus", syncVisibility), input.addEventListener("blur", syncVisibility), 
          input.addEventListener("input", syncVisibility), syncVisibility(), window.__trendabPhTimer && clearInterval(window.__trendabPhTimer), 
          window.__trendabPhTimer = setInterval((function() {
            if (document.body.contains(input) && (input.setAttribute("placeholder", ""), !input.value && document.activeElement !== input)) {
              var list = function() {
                var base = [ "ابحث في تريند أَب...", "ابحث عن عباية أو فستان...", "ابحث عن جاكيت جلد...", "ابحث في التخفيضات 🔥...", "ابحث عن ساعات وإلكترونيات..." ], prods = getProducts();
                if (prods.length) {
                  var prodHints = prods.slice(0, 5).map((function(p) {
                    var nm = String(p.name || "").trim();
                    return nm.length > 22 && (nm = nm.slice(0, 22) + "…"), "ابحث عن: " + nm;
                  }));
                  return [ "ابحث في تريند أَب..." ].concat(prodHints).concat(base.slice(1));
                }
                return base;
              }();
              idx = (idx + 1) % list.length, phEl.classList.add("is-leaving"), setTimeout((function() {
                phEl.textContent = list[idx], phEl.classList.remove("is-leaving"), phEl.classList.add("is-entering"), 
                requestAnimationFrame((function() {
                  requestAnimationFrame((function() {
                    phEl.classList.remove("is-entering");
                  }));
                }));
              }), 220);
            }
          }), 3e3);
        }
      }
      function syncVisibility() {
        var hide = Boolean(input.value && input.value.length > 0) || document.activeElement === input;
        phEl.classList.toggle("is-hidden", hide);
      }
    }(), function() {
      var input = $("searchInput");
      if (input) {
        var wrap = input.parentElement;
        if (wrap) {
          wrap.style.position = "relative", input.setAttribute("enterkeyhint", "search");
          var oldDd = $("trendabSearchDropdown");
          oldDd && oldDd.remove();
          var dd = document.createElement("div");
          dd.id = "trendabSearchDropdown", dd.className = "trendab-search-dd hidden", wrap.appendChild(dd);
          var TRENDING = getProSettings().trendingWords;
          input.addEventListener("focus", (function() {
            renderDropdown(), dd.classList.remove("hidden");
          })), input.addEventListener("input", (function() {
            renderDropdown(), dd.classList.remove("hidden");
          })), input.addEventListener("keydown", (function(e) {
            "Enter" !== e.key && 13 !== e.keyCode || (e.preventDefault(), dd.classList.add("hidden"), 
            handleProSearchSubmit());
          }));
          var searchBtn = wrap.querySelector(".trendab-search-submit");
          searchBtn && (searchBtn.onclick = function(e) {
            e.preventDefault(), handleProSearchSubmit();
          }), document.addEventListener("click", (function(e) {
            wrap.contains(e.target) || dd.classList.add("hidden");
          }));
        }
      }
      function renderDropdown() {
        var q = String(input.value || "").trim().toLowerCase();
        if (q) {
          var matches = getSearchMatches(q);
          if (matches.length) {
            var rows = matches.slice(0, 5).map((function(p) {
              var disc = Number(p.discount || 0), finalUsd = getProductFinalUsd(p);
              return '<button type="button" class="ts-item" data-pid="' + escHtml(p.id) + '"><img src="' + escHtml(p.image || "") + '" alt="" class="ts-thumb" loading="lazy" /><div class="ts-meta"><div class="ts-title">' + escHtml(p.name) + '</div><div class="ts-sub">' + escHtml(p.category || "") + (disc > 0 ? " · خصم " + disc + "%" : "") + '</div></div><div class="ts-price">' + escHtml(fmtPrimary(finalUsd)) + "</div></button>";
            })).join("");
            rows += '<button type="button" id="tsShowAllBtn" class="ts-all-btn">عرض جميع النتائج (' + matches.length + ") ←</button>", 
            dd.innerHTML = rows;
          } else dd.innerHTML = '<div class="ts-empty">لا توجد نتائج مطابقة لـ «' + escHtml(input.value) + "» — اضغط بحث لعرض المقترحات</div>";
        } else {
          var recent = getLsJson(RECENT_SEARCH_KEY, []), html = "";
          recent.length && (html += '<div class="ts-sec"><div class="ts-sec-hdr"><span>عمليات البحث الأخيرة</span><button type="button" id="tsClearRecent" class="ts-clear-btn">مسح</button></div><div class="ts-chips">', 
          recent.forEach((function(term) {
            html += '<button type="button" class="ts-chip" data-term="' + escHtml(term) + '">🕒 ' + escHtml(term) + "</button>";
          })), html += "</div></div>");
          var rvItems = getRecentlyViewedItems();
          getProSettings().recentEnabled && rvItems.length && (html += '<div class="ts-sec"><div class="ts-sec-hdr"><span>🕒 شاهدتَ مؤخراً</span></div><div class="no-scrollbar" style="display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;">', 
          rvItems.slice(0, 6).forEach((function(p) {
            html += '<button type="button" class="ts-rv-chip" data-pid="' + escHtml(p.id) + '" style="width:74px;flex-shrink:0;text-align:right;background:#fafaf9;border:1px solid #e7e5e4;border-radius:10px;padding:4px;cursor:pointer;"><img src="' + escHtml(p.image || "") + '" alt="" style="width:100%;height:54px;object-fit:cover;border-radius:6px;" /><div style="font-size:9.5px;font-weight:800;color:#1c1917;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escHtml(p.name) + "</div></button>";
          })), html += "</div></div>"), html += '<div class="ts-sec"><div class="ts-sec-hdr"><span>🔥 الأكثر بحثاً الآن</span></div><div class="ts-chips">', 
          TRENDING.forEach((function(term) {
            html += '<button type="button" class="ts-chip ts-chip-hot" data-term="' + escHtml(term) + '">' + escHtml(term) + "</button>";
          })), html += "</div></div>", dd.innerHTML = html;
        }
        dd.querySelectorAll(".ts-chip").forEach((function(btn) {
          btn.addEventListener("click", (function() {
            var term = btn.getAttribute("data-term") || "";
            input.value = term, input.dispatchEvent(new Event("input", {
              bubbles: !0
            })), saveSearchTerm(term), dd.classList.add("hidden"), handleProSearchSubmit();
          }));
        }));
        var clr = $("tsClearRecent");
        clr && clr.addEventListener("click", (function(e) {
          e.stopPropagation(), setLsJson(RECENT_SEARCH_KEY, []), renderDropdown();
        })), dd.querySelectorAll(".ts-item, .ts-rv-chip").forEach((function(btn) {
          btn.addEventListener("click", (function() {
            var pid = btn.getAttribute("data-pid");
            saveSearchTerm(input.value), dd.classList.add("hidden"), "function" == typeof openProductModal && openProductModal(pid);
          }));
        }));
        var allBtn = $("tsShowAllBtn");
        allBtn && allBtn.addEventListener("click", (function() {
          dd.classList.add("hidden"), handleProSearchSubmit();
        }));
      }
    }();
    try {
      var sp;
      dt = getProSettings().deliveryText, (sp = $("trendabDeliveryTrustSpan")) && dt && (sp.textContent = "🚚 " + dt);
    } catch (_) {}
    if (applyCustomGovEta(), initFlashCountdown(), initFilterButton(), enhanceProductCards(), 
    renderRecentlyViewed(), "function" == typeof window.renderShop && !window.__trendabProRenderHooked) {
      window.__trendabProRenderHooked = !0;
      var origRenderShop = window.renderShop;
      window.renderShop = function() {
        var res = origRenderShop.apply(this, arguments);
        try {
          initFlashCountdown(), initFilterButton(), enhanceProductCards(), renderRecentlyViewed(), 
          $("trendabFilterDrawer") && !$("trendabFilterDrawer").classList.contains("hidden") && syncDrawerUI();
        } catch (_) {}
        return res;
      };
    }
    if ("function" == typeof window.openProductModal && !window.__trendabProOpenHooked) {
      window.__trendabProOpenHooked = !0;
      var origOpen = window.openProductModal;
      window.openProductModal = function(pid) {
        try {
          !function(productId) {
            if (productId) {
              var list = getLsJson(RECENT_VIEW_KEY, []);
              list = [ String(productId) ].concat(list.filter((function(x) {
                return String(x) !== String(productId);
              }))).slice(0, 8), setLsJson(RECENT_VIEW_KEY, list), renderRecentlyViewed();
            }
          }(pid);
        } catch (_) {}
        return origOpen.apply(this, arguments);
      };
    }
    if ("function" == typeof window.addToCart && !window.__trendabProAddHooked) {
      window.__trendabProAddHooked = !0;
      var origAddToCart = window.addToCart;
      window.addToCart = function(product, size) {
        var res = origAddToCart.apply(this, arguments);
        try {
          getProSettings().flyEnabled && function(product) {
            try {
              var cartNav = document.querySelector('[data-tab="cart"]');
              if (!cartNav) return;
              var targetRect = cartNav.getBoundingClientRect(), srcEl = $("modalAddToCartBtn"), modal = $("productModal");
              modal && !modal.classList.contains("hidden") && (srcEl = modal.querySelector("img") || $("modalAddToCartBtn"));
              var srcRect = srcEl ? srcEl.getBoundingClientRect() : {
                left: window.innerWidth / 2,
                top: window.innerHeight / 2,
                width: 40,
                height: 40
              }, flyer = document.createElement("img");
              flyer.src = product && product.image || "", flyer.className = "trendab-flyer";
              var startX = srcRect.left + srcRect.width / 2 - 26, startY = srcRect.top + srcRect.height / 2 - 26;
              flyer.style.left = startX + "px", flyer.style.top = startY + "px", document.body.appendChild(flyer);
              var endX = targetRect.left + targetRect.width / 2 - 14, endY = targetRect.top + targetRect.height / 2 - 14;
              requestAnimationFrame((function() {
                requestAnimationFrame((function() {
                  flyer.style.transform = "translate3d(" + (endX - startX) + "px," + (endY - startY) + "px,0) scale(0.32)", 
                  flyer.style.opacity = "0.25";
                }));
              })), setTimeout((function() {
                flyer.parentNode && flyer.parentNode.removeChild(flyer), cartNav.classList.remove("trendab-cart-pop"), 
                cartNav.offsetWidth, cartNav.classList.add("trendab-cart-pop"), setTimeout((function() {
                  cartNav.classList.remove("trendab-cart-pop");
                }), 450);
              }), 540);
            } catch (_) {}
          }(product), getProSettings().upsellEnabled && setTimeout((function() {
            !function(product) {
              if (product) {
                var old = $("trendabAddedUpsell");
                old && old.remove(), _upsellTimer && clearTimeout(_upsellTimer);
                var prods = getProducts(), baseTokens = String((product.name || "") + " " + (product.subCategory || "")).toLowerCase().split(/\s+/).filter((function(w) {
                  return w.length >= 3;
                })), candidates = prods.filter((function(p) {
                  return p && String(p.id) !== String(product.id) && !1 !== p.inStock;
                }));
                candidates.sort((function(a, b) {
                  return relevanceScore(b) - relevanceScore(a);
                }));
                var similar = candidates.slice(0, 6), totalQty = window.state && Array.isArray(window.state.cart) ? window.state.cart.reduce((function(s, i) {
                  return s + Number(i.qty || 1);
                }), 0) : 1, sheet = document.createElement("div");
                sheet.id = "trendabAddedUpsell", sheet.className = "trendab-upsell-toast", sheet.setAttribute("dir", "rtl"), 
                sheet.innerHTML = '<div class="tut-top"><img src="' + escHtml(product.image || "") + '" alt="" class="tut-img" /><div class="tut-info"><div class="tut-ok">✓ أُضيف للسلة · في السلة الآن: ' + totalQty + '</div><div class="tut-name">' + escHtml(product.name || "") + '</div></div><button type="button" id="tutGoCartBtn" class="tut-cart-btn">عرض السلة</button><button type="button" id="tutCloseBtn" class="tut-close" aria-label="إغلاق">✕</button></div>' + (similar.length ? '<div class="tut-sim-wrap"><div class="tut-sim-title">قد يعجبك أيضاً (مشابه لاختيارك)</div><div class="tut-sim-row no-scrollbar">' + similar.map((function(sp) {
                  var fUsd = getProductFinalUsd(sp);
                  return '<button type="button" class="tut-sim-card" data-spid="' + escHtml(sp.id) + '"><img src="' + escHtml(sp.image || "") + '" alt="' + escHtml(sp.name) + '" loading="lazy" /><div class="tut-sim-name">' + escHtml(sp.name) + '</div><div class="tut-sim-price">' + escHtml(tdIsGlobalProd(p) ? formatUsd(fUsd) : fmtPrimary(fUsd)) + "</div></button>";
                })).join("") + "</div></div>" : ""), document.body.appendChild(sheet), requestAnimationFrame((function() {
                  sheet.classList.add("show");
                })), $("tutCloseBtn").addEventListener("click", (function() {
                  sheet.remove();
                })), $("tutGoCartBtn").addEventListener("click", (function() {
                  sheet.remove(), "function" == typeof closeProductModal && closeProductModal(), "function" == typeof switchTab && switchTab("cart");
                })), sheet.querySelectorAll(".tut-sim-card").forEach((function(b) {
                  b.addEventListener("click", (function() {
                    var pid = b.getAttribute("data-spid");
                    sheet.remove(), "function" == typeof openProductModal && openProductModal(pid);
                  }));
                })), _upsellTimer = setTimeout((function() {
                  sheet.parentNode && (sheet.classList.remove("show"), setTimeout((function() {
                    sheet.parentNode && sheet.remove();
                  }), 250));
                }), 6500);
              }
              function relevanceScore(p) {
                var score = 0;
                p.category && product.category && p.category === product.category && (score += 100), 
                p.subCategory && product.subCategory && p.subCategory === product.subCategory && (score += 25);
                var txt = String((p.name || "") + " " + (p.desc || "")).toLowerCase();
                return baseTokens.forEach((function(tok) {
                  -1 !== txt.indexOf(tok) && (score += 15);
                })), score;
              }
            }(product);
          }), 380);
        } catch (_) {}
        return res;
      };
    }
  }
  "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", (function() {
    setTimeout(boot, 60);
  })) : setTimeout(boot, 60);
}(), window.toggleStoreTheme = function() {
  var next = "dark" == ("dark" === document.documentElement.getAttribute("data-theme") ? "dark" : "light") ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem("trendab_theme_v1", next);
  } catch (_) {}
  var lbl = document.getElementById("drawerThemeLbl");
  lbl && (lbl.textContent = "dark" === next ? "☀️ التبديل للمظهر الفاتح" : "🌙 التبديل للمظهر الداكن");
}, document.addEventListener("DOMContentLoaded", (function() {
  var panel = document.getElementById("noonMenuPanel"), body = document.getElementById("noonMenuBody");
  if (panel && body && !document.getElementById("drawerThemeBtn")) {
    var btn = document.createElement("button");
    btn.id = "drawerThemeBtn", btn.type = "button", btn.onclick = window.toggleStoreTheme, 
    btn.style.cssText = "width:100%;text-align:right;padding:12px 16px;background:transparent;border:none;border-bottom:1px solid rgba(148,163,184,0.16);display:flex;align-items:center;justify-content:space-between;cursor:pointer;color:inherit;font-size:13px;font-weight:800;";
    var isD = "dark" === document.documentElement.getAttribute("data-theme");
    btn.innerHTML = '<span id="drawerThemeLbl">' + (isD ? "☀️ التبديل للمظهر الفاتح" : "🌙 التبديل للمظهر الداكن") + "</span>", 
    body.parentNode.insertBefore(btn, body.nextSibling);
  }
})), window.getMyAccountProfile = function() {
  try {
    return JSON.parse(localStorage.getItem("trendab_profile_v1") || "{}");
  } catch (_) {
    return {};
  }
}, window.fillCheckoutFromProfile = function() {
  var pr = window.getMyAccountProfile(), setIfEmpty = function(id, val) {
    var el = document.getElementById(id);
    el && !el.value.trim() && val && (el.value = val);
  };
  setIfEmpty("custName", pr.name), setIfEmpty("custPhone", pr.phone), setIfEmpty("custAddress", pr.address);
}, window.saveMyAccountProfile = function() {
  var pr = {
    name: (document.getElementById("myAccName")?.value || "").trim(),
    phone: (document.getElementById("myAccPhone")?.value || "").trim(),
    address: (document.getElementById("myAccAddress")?.value || "").trim()
  };
  try {
    localStorage.setItem("trendab_profile_v1", JSON.stringify(pr));
  } catch (_) {}
  window.fillCheckoutFromProfile(), window.tdSaveProfileToCloud && window.tdSaveProfileToCloud(pr), 
  window.tdRenderAddressSummary && window.tdRenderAddressSummary(), "function" == typeof showToast && showToast("تم حفظ بيانات التوصيل بنجاح ✓");
}, window.clearMyAccountProfile = function() {
  try {
    localStorage.removeItem("trendab_profile_v1");
  } catch (_) {}
  [ "myAccName", "myAccPhone", "myAccAddress" ].forEach((function(id) {
    var el = document.getElementById(id);
    el && (el.value = "");
  })), window.tdSaveProfileToCloud && window.tdSaveProfileToCloud({
    name: "",
    phone: "",
    address: ""
  }), window.tdRenderAddressSummary && window.tdRenderAddressSummary(), "function" == typeof showToast && showToast("تم مسح بياناتك المحفوظة");
}, window.renderMyAccountOrders = function() {
  var box = document.getElementById("myAccOrdersList");
  if (box) {
    var orders = [];
    try {
      orders = JSON.parse(localStorage.getItem("trendab_my_orders_v1") || "[]");
    } catch (_) {}
    if (function() {
      var allEl = document.getElementById("tdOrdCntAll"), actEl = document.getElementById("tdOrdCntActive"), donEl = document.getElementById("tdOrdCntDone"), a = 0, d = 0;
      orders.forEach((function(o) {
        var s = String(o && o.status || "");
        /تم التسليم|تسليم|سُلّم|تم التوصيل|مكتمل|delivered/i.test(s) ? d++ : /ملغي|مرفوض|cancel/i.test(s) || a++;
      })), allEl && (allEl.textContent = String(orders.length), allEl.classList.toggle("hidden", !orders.length), 
      allEl.style.display = orders.length ? "inline-flex" : "none"), actEl && (actEl.textContent = String(a), 
      actEl.classList.toggle("hidden", !a), actEl.style.display = a ? "inline-flex" : "none"), 
      donEl && (donEl.textContent = String(d), donEl.classList.toggle("hidden", !d), donEl.style.display = d ? "inline-flex" : "none");
      var miniBar = document.getElementById("tdActiveOrderMiniBar");
      if (miniBar) {
        for (var activeOrd = null, oi = 0; oi < orders.length; oi++) {
          var stStr = String(orders[oi] && orders[oi].status || "");
          if (!/تم التسليم|تسليم|سُلّم|تم التوصيل|مكتمل|delivered|ملغي|مرفوض|cancel/i.test(stStr)) {
            activeOrd = orders[oi];
            break;
          }
        }
        if (activeOrd) {
          var stN = String(activeOrd.status || "تم الاستلام"), idxS = /مندوب|شحن|طريق|shipped/i.test(stN) ? 2 : /تأكيد|تجهيز|تحضير|معالجة|preparing|confirm/i.test(stN) ? 1 : 0, dotsHtml = [ "استُلم", "تجهيز", "بالطريق", "وصل" ].map((function(lb, i) {
            return '<div class="td-mtrack-step ' + (i < idxS ? "is-done" : i === idxS ? "is-cur" : "") + '"><span class="td-mtrack-dot"></span><span>' + lb + "</span></div>";
          })).join('<div class="td-mtrack-line"></div>');
          miniBar.innerHTML = '<button type="button" onclick="window.openMyOrdersWithFilter(\'active\')" class="td-mini-track"><div class="td-mtrack-top"><span>طلب نشط #' + String(activeOrd.id || "").slice(-6) + "</span><strong>" + stN + ' ‹</strong></div><div class="td-mtrack-bar">' + dotsHtml + "</div></button>", 
          miniBar.classList.remove("hidden"), miniBar.style.display = "block";
        } else miniBar.innerHTML = "", miniBar.classList.add("hidden"), miniBar.style.display = "none";
      }
    }(), orders.length) {
      var steps = [ "تم الاستلام", "قيد التجهيز", "مع المندوب", "تم التوصيل" ], seenOrdIds = {};
      orders = orders.filter((function(o) {
        return !(!o || !o.id || seenOrdIds[o.id] || (seenOrdIds[o.id] = 1, 0));
      }));
      var curFilter = window.__tdMyOrdFilter || "all", activeCnt = orders.filter((function(o) {
        var ix = stepIndex(o.status);
        return ix >= 0 && ix < 3;
      })).length, histCnt = orders.length - activeCnt, shown = orders.filter((function(o) {
        var ix = stepIndex(o.status);
        return "active" === curFilter ? ix >= 0 && ix < 3 : "history" !== curFilter || -1 === ix || 3 === ix;
      }));
      if (box.innerHTML = '<div style="display:flex;align-items:center;gap:6px;margin-bottom:8px;flex-wrap:wrap;"><button type="button" data-ord-flt="all" style="padding:4px 10px;border-radius:999px;font-size:11px;font-weight:800;border:1px solid ' + ("all" === curFilter ? "#0f766e" : "rgba(148,163,184,0.35)") + ";background:" + ("all" === curFilter ? "#0f766e" : "transparent") + ";color:" + ("all" === curFilter ? "#fff" : "inherit") + ';cursor:pointer;">الكل (' + orders.length + ')</button><button type="button" data-ord-flt="active" style="padding:4px 10px;border-radius:999px;font-size:11px;font-weight:800;border:1px solid ' + ("active" === curFilter ? "#0f766e" : "rgba(148,163,184,0.35)") + ";background:" + ("active" === curFilter ? "#0f766e" : "transparent") + ";color:" + ("active" === curFilter ? "#fff" : "inherit") + ';cursor:pointer;">النشطة (' + activeCnt + ')</button><button type="button" data-ord-flt="history" style="padding:4px 10px;border-radius:999px;font-size:11px;font-weight:800;border:1px solid ' + ("history" === curFilter ? "#0f766e" : "rgba(148,163,184,0.35)") + ";background:" + ("history" === curFilter ? "#0f766e" : "transparent") + ";color:" + ("history" === curFilter ? "#fff" : "inherit") + ';cursor:pointer;">السجل المكتمل/الملغي (' + histCnt + ")</button></div>", 
      box.querySelectorAll("[data-ord-flt]").forEach((function(fb) {
        fb.onclick = function() {
          window.__tdMyOrdFilter = fb.getAttribute("data-ord-flt") || "all", window.renderMyAccountOrders();
        };
      })), !shown.length) {
        var emp = document.createElement("div");
        return emp.className = "text-[11px] text-stone-500 bg-stone-50 border border-stone-200 rounded-xl p-3 text-center", 
        emp.textContent = "active" === curFilter ? "لا توجد طلبات نشطة حالياً." : "لا توجد طلبات في السجل بعد.", 
        void box.appendChild(emp);
      }
      shown.slice(0, 30).forEach((function(ord) {
        var card = document.createElement("div");
        card.className = "td-order-track-card bg-stone-50 border border-stone-200 rounded-xl p-3 space-y-2", 
        card.setAttribute("data-td-track", "1");
        var trackHtml, itemsTxt = (ord.items || []).map((function(it) {
          return it.name + " (" + (it.size || "M") + " × " + (it.qty || 1) + ")";
        })).join("، "), st = ord.status || "قيد المراجعة ⏳", idx = stepIndex(st);
        trackHtml = -1 === idx ? '<div class="text-[11px] font-extrabold text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-2.5 py-1">حالة الطلب: ' + st + "</div>" : '<div class="td-order-steps">' + steps.map((function(label, i) {
          var done = i <= idx;
          return '<div class="td-order-step ' + (done ? "is-done" : "") + '"><span class="td-step-dot">' + (done ? "✓" : i + 1) + '</span><span class="td-step-lbl">' + label + "</span></div>";
        })).join("") + "</div>", card.innerHTML = '<div class="flex items-center justify-between text-[11px] font-extrabold text-stone-900"><span>' + (ord.id || "طلب") + '</span><span class="text-stone-500 font-bold">' + (ord.date || "") + '</span></div><div class="text-[11px] text-stone-600">' + itemsTxt + '</div><div class="text-[11px] font-extrabold text-emerald-700">الحالة: ' + st + "</div>" + trackHtml;
        var btn = document.createElement("button");
        if (btn.type = "button", btn.textContent = "🔁 اطلب مجدداً", btn.style.cssText = "padding:5px 10px;border-radius:9px;background:#1c1917;color:#fff;font-size:11px;font-weight:800;border:none;cursor:pointer;", 
        btn.onclick = function() {
          if ("function" == typeof addToCart && window.state && Array.isArray(window.state.products)) {
            var added = 0;
            (ord.items || []).forEach((function(it) {
              var prod = window.state.products.find((function(p) {
                return p.id === it.id || p.name === it.name;
              }));
              prod && (addToCart(prod, it.size || prod.sizes && prod.sizes[0] || "M"), added++);
            })), window.closeMyAccountModal(), "function" == typeof showToast && showToast(added ? "تمت إضافة القطع للسلة ✓" : "القطع غير متوفرة حالياً");
          }
        }, card.appendChild(btn), -1 === idx) {
          var delBtn = document.createElement("button");
          delBtn.type = "button", delBtn.textContent = "🗑️ إزالة من السجل", delBtn.style.cssText = "margin-right:6px;padding:5px 10px;border-radius:9px;background:#fee2e2;color:#b91c1c;font-size:11px;font-weight:800;border:none;cursor:pointer;", 
          delBtn.onclick = function() {
            try {
              var cur = JSON.parse(localStorage.getItem("trendab_my_orders_v1") || "[]").filter((function(x) {
                return x && x.id !== ord.id;
              }));
              localStorage.setItem("trendab_my_orders_v1", JSON.stringify(cur)), window.state && Array.isArray(window.state.orders) && (window.state.orders = window.state.orders.filter((function(x) {
                return x && x.id !== ord.id;
              })), "function" == typeof window.saveState && window.saveState()), window.renderMyAccountOrders();
            } catch (_) {}
          }, card.appendChild(delBtn);
        }
        if (/تم التسليم|تم التوصيل|سُلّم|delivered/i.test(String(st || "")) && Array.isArray(ord.items) && ord.items.length) {
          var seenRateIds = {};
          ord.items.forEach((function(it) {
            var pid = it && (it.id || it.productId || "");
            if (!pid && it && it.name && window.state && Array.isArray(window.state.products)) {
              var mp = window.state.products.find((function(x) {
                return x && x.name === it.name;
              }));
              mp && (pid = mp.id);
            }
            if (pid && !seenRateIds[pid]) {
              seenRateIds[pid] = !0;
              var rBtn = document.createElement("button");
              rBtn.type = "button", rBtn.textContent = "⭐ قيّم: " + String(it.name || "المنتج").slice(0, 22), 
              rBtn.style.cssText = "margin-right:6px;margin-top:4px;padding:5px 10px;border-radius:9px;background:#fef3c7;color:#92400e;font-size:11px;font-weight:800;border:1px solid #fde68a;cursor:pointer;", 
              rBtn.onclick = function() {
                "function" == typeof window.closeMyAccountModal && window.closeMyAccountModal(), 
                "function" == typeof window.openProductModal && (window.openProductModal(pid), setTimeout((function() {
                  var rb = document.getElementById("tdReviewsBox");
                  rb && rb.scrollIntoView && rb.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                  });
                  var tb = document.getElementById("tdToggleRevFormBtn");
                  tb && "none" !== tb.style.display && tb.click();
                }), 450));
              }, card.appendChild(rBtn);
            }
          }));
        }
        box.appendChild(card);
      }));
    } else box.innerHTML = '<div class="td-orders-empty"><div class="td-orders-empty-ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2l-2 4v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6l-2-4z"/><path d="M4 6h16"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></div><div class="td-orders-empty-t">لا توجد طلبات مسجلة بعد</div><div class="td-orders-empty-s">ستظهر هنا جميع طلباتك لمتابعة حالتها بسهولة</div></div>';
  }
  function stepIndex(st) {
    var s = String(st || "").trim();
    return /ملغي|مرفوض|cancel/i.test(s) ? -1 : /تم التسليم|تسليم|سُلّم|تم التوصيل|مكتمل|delivered/i.test(s) ? 3 : /مندوب|شحن|طريق|shipped/i.test(s) ? 2 : /تأكيد|تجهيز|تحضير|معالجة|preparing|confirm/i.test(s) ? 1 : 0;
  }
}, window.openMyAccountModal = function(tab) {
  var m = document.getElementById("myAccountModal");
  if (m) {
    "function" == typeof window.switchMyAccountTab && window.switchMyAccountTab("orders" === tab ? "orders" : "profile");
    var pr = window.getMyAccountProfile();
    document.getElementById("myAccName") && (document.getElementById("myAccName").value = pr.name || ""), 
    document.getElementById("myAccPhone") && (document.getElementById("myAccPhone").value = pr.phone || ""), 
    document.getElementById("myAccAddress") && (document.getElementById("myAccAddress").value = pr.address || ""), 
    window.renderMyAccountOrders(), window.tdRenderAddressSummary && window.tdRenderAddressSummary(), 
    "orders" === tab && "function" == typeof window.tdSyncLiveOrders && window.tdSyncLiveOrders("", !1), 
    m.classList.remove("hidden"), m.classList.add("flex");
    var sb = document.getElementById("myAccScrollBody");
    sb && (sb.scrollTop = 0, requestAnimationFrame((function() {
      sb.scrollTop = 0;
    })), setTimeout((function() {
      sb.scrollTop = 0;
    }), 60));
  }
}, window.closeMyAccountModal = function() {
  var m = document.getElementById("myAccountModal");
  m && (m.classList.add("hidden"), m.classList.remove("flex"));
}, document.addEventListener("DOMContentLoaded", (function() {
  if (window.fillCheckoutFromProfile(), document.getElementById("noonMenuBody"), "function" == typeof window.submitOrder && !window.__trendabAccOrderHooked) {
    window.__trendabAccOrderHooked = !0;
    var origSubmit = window.submitOrder;
    window.submitOrder = function() {
      var n = "", ph = "", ad = "", cartSnap = [], prevTopId = "";
      try {
        n = (document.getElementById("custName")?.value || "").trim(), ph = (document.getElementById("custPhone")?.value || "").trim(), 
        ad = (document.getElementById("custAddress")?.value || "").trim(), cartSnap = window.state && Array.isArray(window.state.cart) ? window.state.cart.filter((function(c) {
          return c && !1 !== c.selected;
        })).map((function(c) {
          return {
            id: c.productId || c.id,
            productId: c.productId || c.id,
            name: c.name,
            size: c.size,
            qty: c.qty
          };
        })) : [], prevTopId = window.state && Array.isArray(window.state.orders) && window.state.orders[0] && window.state.orders[0].id || "";
      } catch (_) {}
      var res = origSubmit.apply(this, arguments);
      try {
        if (n && ph && ad && cartSnap.length) {
          localStorage.setItem("trendab_profile_v1", JSON.stringify({
            name: n,
            phone: ph,
            address: ad
          })), window.tdSaveProfileToCloud && window.tdSaveProfileToCloud({
            name: n,
            phone: ph,
            address: ad
          });
          var newTop = window.state && Array.isArray(window.state.orders) && window.state.orders[0] ? window.state.orders[0] : null, realId = newTop && newTop.id && newTop.id !== prevTopId ? newTop.id : "ORD-" + String(Date.now()).slice(-5), list = [];
          try {
            list = JSON.parse(localStorage.getItem("trendab_my_orders_v1") || "[]");
          } catch (_) {}
          (list = list.filter((function(x) {
            return x && x.id !== realId;
          }))).unshift({
            id: realId,
            status: newTop && newTop.status || "قيد المراجعة ⏳",
            date: (new Date).toLocaleDateString("ar-SY"),
            items: cartSnap
          }), localStorage.setItem("trendab_my_orders_v1", JSON.stringify(list.slice(0, 20)));
        }
      } catch (_) {}
      return res;
    };
  }
})), function() {
  try {
    if (localStorage.getItem("bushra_online_state_v3") || window.__TRENDAB_SSR_STORE__) return;
    state.products && state.products.length || (window.__trendabWaitingCloud = !0), 
    document.addEventListener("DOMContentLoaded", (function() {
      var g = document.getElementById("productGrid");
      g && window.__trendabWaitingCloud && (!state.products || !state.products.length) && (g.innerHTML = [ 1, 2, 3, 4, 5, 6 ].map((function() {
        return '<div class="trendab-skel-card"><div class="trendab-skel-img"></div><div class="trendab-skel-line" style="width:72%"></div><div class="trendab-skel-line" style="width:45%"></div></div>';
      })).join(""));
    })), setTimeout((function() {
      window.__trendabWaitingCloud && (window.__trendabWaitingCloud = !1, "function" == typeof renderHeroSlides && renderHeroSlides(), 
      "function" == typeof renderCircularStoryCategories && renderCircularStoryCategories(), 
      "function" == typeof renderShop && renderShop());
    }), 14e3);
  } catch (_) {}
}(), function() {
  var hdr = document.querySelector("header");
  function enhanceDrawer() {
    var body = document.getElementById("noonMenuBody");
    if (body) {
      if (!document.getElementById("tdDrawerHero")) {
        var hero = document.createElement("div");
        hero.id = "tdDrawerHero", hero.className = "td-drawer-hero";
        var _menuLogo = "img/a-7cc340a026.jpg?v=361";
        try {
          var _hdrLogo = document.querySelector('header img[alt="TrendAB"], .hdr-brand img, header img.w-10');
          _hdrLogo && _hdrLogo.getAttribute("src") && (_menuLogo = _hdrLogo.getAttribute("src"));
        } catch (e0) {}
        hero.innerHTML = '<div class="tdh-top" onclick="if(window.goToStoreHome)goToStoreHome();if(window.closeNoonMenuDrawer)closeNoonMenuDrawer();" style="cursor:pointer;"><img id="tdDrawerLogo" src="' + _menuLogo + '" alt="تريند أَب" style="width:48px;height:48px;border-radius:12px;object-fit:cover;background:#fff;border:1px solid rgba(255,255,255,0.35);" onerror="this.onerror=null;this.src=\'img/a-7cc340a026.jpg?v=361\';" /><div class="tdh-name"><div dir="rtl" style="font-weight:900;font-size:20px;">تريند <span style="color:#5eead4;">أَ</span><span style="color:#99f6e4;">ب</span></div><small>تسوق بسهولة • أناقة بأسعار تناسبك</small></div></div><button type="button" id="tdDrawerAccountBtn" class="tdh-login" onclick="window.closeNoonMenuDrawer&&window.closeNoonMenuDrawer();if(window.openMyAccountModal){window.openMyAccountModal(\'profile\');}"></button>';
        var cards = document.createElement("div");
        cards.className = "td-drawer-cards";
        var _ic = function(p) {
          return '<span class="tdc-ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + p + "</svg></span>";
        };
        cards.innerHTML = '<button type="button" class="td-drawer-card" onclick="window.closeNoonMenuDrawer&&window.closeNoonMenuDrawer();if(window.openMyAccountModal){window.openMyAccountModal(\'orders\');}">' + _ic('<path d="M6 2l-2 4v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6l-2-4z"/><path d="M4 6h16"/><path d="M16 10a4 4 0 0 1-8 0"/>') + '<span>طلباتي</span></button><button type="button" class="td-drawer-card" onclick="window.closeNoonMenuDrawer&&window.closeNoonMenuDrawer();var wb=document.getElementById(\'topWishlistBtn\');if(wb)wb.click();">' + _ic('<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>') + "<span>المفضلة</span></button>", 
        body.insertBefore(cards, body.firstChild), body.insertBefore(hero, body.firstChild), 
        window.tdSyncDrawerAccountUI && window.tdSyncDrawerAccountUI();
      }
      if (!document.getElementById("tdDrawerVer")) try {
        if (window.TrendABAndroid && "function" == typeof window.TrendABAndroid.getAppVersion) {
          var v = window.TrendABAndroid.getAppVersion();
          if (v) {
            var verEl = document.createElement("div");
            verEl.id = "tdDrawerVer", verEl.className = "td-drawer-ver", verEl.textContent = "الإصدار " + v, 
            body.appendChild(verEl);
          }
        }
      } catch (e) {}
    }
  }
  hdr && window.addEventListener("scroll", (function() {
    hdr.classList.toggle("hdr-scrolled", window.scrollY > 36);
  }), {
    passive: !0
  });
  var origOpen = window.openNoonMenuDrawer;
  "function" == typeof origOpen && (window.openNoonMenuDrawer = function() {
    origOpen.apply(this, arguments), enhanceDrawer();
  }), document.addEventListener("DOMContentLoaded", enhanceDrawer);
}(), function() {
  function normalizeDirectApkUrl(u) {
    var m = (u = String(u || "").trim()).match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([A-Za-z0-9_-]+)/i);
    return m && m[1] ? "https://drive.usercontent.google.com/download?id=" + m[1] + "&export=download&confirm=t" : u;
  }
  function syncSocialAndApkLinks() {
    var cfg = window.state && window.state.storeConfig || {}, tgUrl = (cfg.telegramUrl || "").trim() || "https://t.me/TrendAB_Store", apkUrl = normalizeDirectApkUrl(cfg.apkDownloadUrl) || tgUrl, inApk = !!window.TrendABAndroid, tgFoot = document.getElementById("tgFooterLink");
    tgFoot && (tgUrl ? (tgFoot.href = tgUrl, tgFoot.style.display = "inline-flex") : tgFoot.style.display = "none");
    var apkDirect = normalizeDirectApkUrl(cfg.apkDownloadUrl) || "https://trendab-push.trendab-store.workers.dev/TrendAB.apk", apkWrap = document.getElementById("apkDownloadFooterWrap"), apkBtn = document.getElementById("apkDownloadFooterBtn");
    apkWrap && apkBtn && (!inApk && apkUrl ? (apkBtn.href = apkUrl, apkWrap.style.display = "block") : apkWrap.style.display = "none");
    var appBan = document.getElementById("tdBrowserAppBanner"), appBanBtn = document.getElementById("tdBrowserAppDownloadBtn");
    if (appBan && appBanBtn) {
      var dismissed = !1;
      try {
        dismissed = "1" === sessionStorage.getItem("td_hide_app_banner");
      } catch (_) {}
      inApk || dismissed ? appBan.style.display = "none" : (appBanBtn.href = apkDirect, 
      appBan.style.display = "flex");
    }
    var body = document.getElementById("noonMenuBody");
    if (body) {
      var tgRow = document.getElementById("tdDrawerTgLink");
      if (tgUrl) {
        if (!tgRow) {
          (tgRow = document.createElement("a")).id = "tdDrawerTgLink", tgRow.target = "_blank", 
          tgRow.rel = "noopener noreferrer", tgRow.style.cssText = "display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:12px;border:1px solid rgba(148,163,184,0.2);margin-top:6px;text-decoration:none;font-size:13px;font-weight:700;color:inherit;", 
          tgRow.innerHTML = '<span style="display:inline-flex;align-items:center;gap:8px;"><svg viewBox="0 0 24 24" width="16" height="16" fill="#0284c7"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg><span>قناة التيلجرام</span></span><span style="opacity:.5;">‹</span>';
          var siteRow = document.getElementById("tdDrawerSiteLink");
          if (!siteRow) {
            (siteRow = document.createElement("a")).id = "tdDrawerSiteLink", siteRow.href = "https://trendab.web.app/?open_web=1", 
            siteRow.target = "_blank", siteRow.rel = "noopener noreferrer", siteRow.style.cssText = "display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-radius:12px;background:rgba(15,118,110,0.06);border:1px solid rgba(15,118,110,0.18);margin-top:8px;text-decoration:none;font-size:12px;font-weight:800;color:#0f766e;", 
            siteRow.innerHTML = '<span>🌐 الموقع الرسمي</span><span dir="ltr" style="font-size:11px;opacity:.85;">trendab.web.app</span>';
            var verEl0 = document.getElementById("tdDrawerVer");
            verEl0 ? body.insertBefore(siteRow, verEl0) : body.appendChild(siteRow);
          }
          var ver = document.getElementById("tdDrawerVer");
          ver ? body.insertBefore(tgRow, ver) : body.appendChild(tgRow);
        }
        tgRow.href = tgUrl;
      } else tgRow && tgRow.remove();
      var apkRow = document.getElementById("tdDrawerApkLink");
      if (!inApk && apkUrl) {
        if (!apkRow) {
          (apkRow = document.createElement("a")).id = "tdDrawerApkLink", apkRow.style.cssText = "display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:12px;background:rgba(15,118,110,0.08);border:1px solid rgba(15,118,110,0.25);margin-top:6px;text-decoration:none;font-size:13px;font-weight:800;color:#0f766e;", 
          apkRow.innerHTML = '<span>📲 تحميل تطبيق الأندرويد</span><span style="opacity:.7;">‹</span>';
          var ver2 = document.getElementById("tdDrawerVer");
          ver2 ? body.insertBefore(apkRow, ver2) : body.appendChild(apkRow);
        }
        apkRow.href = apkUrl;
      } else apkRow && apkRow.remove();
    }
  }
  function checkProductDeepLink() {
    if (!window._tdDeepLinkHandled) try {
      var sp = new URLSearchParams(location.search), pid = window._tdPendingDeepPid || sp.get("product") || sp.get("p") || sp.get("id");
      if (pid || -1 === location.pathname.indexOf("/product/") || (pid = (location.pathname.split("/product/")[1] || "").split("/")[0]), 
      !pid) return;
      (window.state && Array.isArray(window.state.products) ? window.state.products : []).some((function(p) {
        return p && String(p.id) === String(pid);
      })) && "function" == typeof window.openProductModal && (window._tdDeepLinkHandled = !0, 
      window._tdPendingDeepPid = "", setTimeout((function() {
        try {
          window.openProductModal(pid);
        } catch (_) {}
      }), 80));
    } catch (e) {}
  }
  window.tdCheckProductDeepLink = checkProductDeepLink;
  var origApply = window.applyStoreConfig;
  "function" == typeof origApply && (window.applyStoreConfig = function() {
    origApply.apply(this, arguments), syncSocialAndApkLinks(), checkProductDeepLink();
  });
  var origOpenDr = window.openNoonMenuDrawer;
  "function" == typeof origOpenDr && (window.openNoonMenuDrawer = function() {
    origOpenDr.apply(this, arguments), syncSocialAndApkLinks();
  }), document.addEventListener("DOMContentLoaded", (function() {
    syncSocialAndApkLinks(), setTimeout(checkProductDeepLink, 400), setTimeout(checkProductDeepLink, 1500);
  }));
}(), window.openChatLightbox = function(src) {
  var m = document.getElementById("trendabChatLightbox"), im = document.getElementById("trendabChatLightboxImg");
  m && im && src && (im.src = src, m.classList.remove("hidden"), m.classList.add("flex"));
}, window.__fireTrendabPush = function(payload) {
  try {
    var w = window.state && window.state.storeConfig && window.state.storeConfig.pushWorkerUrl || "https://trendab-push.trendab-store.workers.dev";
    if (!w || !/^https:\/\//i.test(w)) return;
    fetch(w, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload),
      keepalive: !0
    }).catch((function() {}));
  } catch (_) {}
}, function() {
  function __hasOpenOverlay(target) {
    var dr = document.getElementById("noonMenuDrawer");
    if (dr && "none" !== dr.style.display && "none" !== getComputedStyle(dr).display) return !0;
    if (target && target.closest && target.closest("#noonMenuDrawer, #noonMenuPanel")) return !0;
    for (var ids = [ "productModal", "cartModal", "aboutStoreModal", "myAccountModal", "orderModal", "aiAssistModal", "filterModal", "allCatsModal", "custNotifModal", "trendabChatLightbox", "chatProductModal" ], i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && !el.classList.contains("hidden") && "none" !== getComputedStyle(el).display) return !0;
    }
    return void 0 !== activeTab && "shop" !== activeTab;
  }
  var ptrStartY = 0, ptrPulling = !1;
  document.addEventListener("touchstart", (function(e) {
    !__hasOpenOverlay(e.target) && window.scrollY <= 4 && e.touches && 1 === e.touches.length ? (ptrStartY = e.touches[0].clientY, 
    ptrPulling = !0) : ptrPulling = !1;
  }), {
    passive: !0
  }), document.addEventListener("touchend", (function(e) {
    ptrPulling && e.changedTouches && e.changedTouches[0] && (ptrPulling = !1, __hasOpenOverlay(e.target) || e.changedTouches[0].clientY - ptrStartY > 95 && window.scrollY <= 4 && ("function" == typeof showToast && showToast("↻ جارٍ تحديث المتجر..."), 
    "function" == typeof window.syncFromCloud && window.syncFromCloud().then((function() {
      var b = document.getElementById("tdOfflineBar");
      b && navigator.onLine && (b.style.display = "none");
    })).catch((function() {}))));
  }), {
    passive: !0
  });
  var sx = 0, sDragging = !1;
  document.addEventListener("touchstart", (function(e) {
    e.target, sDragging = !1, sx = 0;
  }), {
    passive: !0
  }), document.addEventListener("touchmove", (function(e) {
    if (sx && e.touches && e.touches[0]) {
      var dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - 0;
      if (!sDragging && Math.abs(dx) > 26 && Math.abs(dx) > 1.8 * Math.abs(dy) && (sDragging = !0), 
      sDragging) {
        var g = document.getElementById("productGrid");
        if (g) {
          g.style.transition = "none";
          var shift = Math.max(-64, Math.min(64, .45 * dx));
          g.style.transform = "translate3d(" + shift + "px,0,0)", g.style.opacity = String(Math.max(.6, 1 - Math.abs(shift) / 160));
        }
      }
    }
  }), {
    passive: !0
  }), document.addEventListener("touchend", (function(e) {
    var g = document.getElementById("productGrid");
    if (!sx || !e.changedTouches || !e.changedTouches[0]) return g && (g.style.transition = "", 
    g.style.transform = "", g.style.opacity = ""), void (sDragging = !1);
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - 0;
    if (sx = 0, sDragging = !1, Math.abs(dx) > 65 && Math.abs(dx) > 1.7 * Math.abs(dy) && "function" == typeof renderShop) {
      var prods = window.state && Array.isArray(window.state.products) ? window.state.products : [], tabs = [ {
        type: "filter",
        id: "all"
      }, {
        type: "filter",
        id: "newest"
      }, {
        type: "filter",
        id: "deals"
      }, {
        type: "filter",
        id: "local"
      } ];
      if ([ "نسائي", "رجالي", "الأطفال", "إلكترونيات" ].forEach((function(cn) {
        prods.some((function(p) {
          return -1 !== String(p.category || "").indexOf(cn);
        })) && tabs.push({
          type: "cat",
          id: "cat:" + cn,
          cat: cn
        });
      })), tabs.length < 2) return void (g && (g.style.transition = "", g.style.transform = "", 
      g.style.opacity = ""));
      var activeBtn = document.querySelector("#quickFilterChips .td-shein-tab.active"), curId = activeBtn && activeBtn.getAttribute("data-shein-tab") || window._quickFilter || "all", idx = tabs.findIndex((function(x) {
        return x.id === curId;
      }));
      -1 === idx && (idx = 0);
      var isNext = dx < 0, nextIdx = isNext ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length, target = tabs[nextIdx], savedY = window.scrollY || 0;
      g && (g.style.transition = "transform 0.16s ease, opacity 0.16s ease", g.style.transform = "translate3d(" + (isNext ? "-48px" : "48px") + ",0,0)", 
      g.style.opacity = "0.25"), setTimeout((function() {
        if (g) {
          for (var skel = "", k = 0; k < 6; k++) skel += '<div class="td-skel-card"><div class="td-skel-box" style="height:175px;width:100%;"></div><div style="padding:10px;"><div class="td-skel-box" style="height:12px;width:85%;border-radius:6px;"></div><div class="td-skel-box" style="height:12px;width:55%;border-radius:6px;margin-top:8px;"></div></div></div>';
          g.style.transition = "none", g.style.transform = "translate3d(" + (isNext ? "36px" : "-36px") + ",0,0)", 
          g.style.opacity = "0.9", g.innerHTML = skel, g.offsetWidth, g.style.transition = "transform 0.2s cubic-bezier(0.22,1,0.36,1), opacity 0.2s ease", 
          g.style.transform = "translate3d(0,0,0)", g.style.opacity = "1";
        }
        setTimeout((function() {
          if ("cat" === target.type ? "function" == typeof window._applySheinCatTab && window._applySheinCatTab(target.cat) : "function" == typeof window._applyQuickChip && window._applyQuickChip(target.id), 
          savedY >= 120) {
            var gridTop = g ? Math.max(125, g.offsetTop - 135) : 125;
            window.scrollTo({
              top: Math.min(savedY, gridTop),
              behavior: "auto"
            });
          }
        }), 180);
      }), 150);
    } else g && (g.style.transition = "transform 0.2s ease, opacity 0.2s ease", g.style.transform = "translate3d(0,0,0)", 
    g.style.opacity = "1");
  }), {
    passive: !0
  });
}(), window.openAboutStoreModal = function(tab) {
  try {
    window.switchAboutTab && window.switchAboutTab(tab || "about");
  } catch (_) {}
  try {
    var wa = window.state && window.state.whatsappNumber ? String(window.state.whatsappNumber).replace(/[^0-9]/g, "") : "", fb = window.state && window.state.facebookUrl ? String(window.state.facebookUrl).trim() : "", tg = window.state && window.state.storeConfig && window.state.storeConfig.telegramUrl ? String(window.state.storeConfig.telegramUrl).trim() : "https://t.me/TrendAB_Store", waEl = document.getElementById("aboutWaLink"), fbEl = document.getElementById("aboutFbLink"), tgEl = document.getElementById("aboutTgLink");
    waEl && wa && (waEl.href = "https://wa.me/" + wa), fbEl && fb && (fbEl.href = fb), 
    tgEl && (tg ? (tgEl.href = tg, tgEl.style.display = "block") : tgEl.style.display = "none");
  } catch (_) {}
  var m = document.getElementById("aboutStoreModal");
  m && (m.classList.remove("hidden"), m.classList.add("flex"));
}, window.closeAboutStoreModal = function() {
  var m = document.getElementById("aboutStoreModal");
  m && (m.classList.add("hidden"), m.classList.remove("flex"));
}, window.__tdCleanDigits = function(raw) {
  var s = String(raw || "").replace(/^C-/i, "").trim();
  if (/^\d{4,6}$/.test(s)) return s.slice(-4);
  for (var h = 0, i = 0; i < s.length; i++) h = (31 * h + s.charCodeAt(i)) % 9e3;
  return String(1e3 + Math.abs(h));
}, window._applySheinCatTab = function(catName) {
  window._quickFilter = "all", void 0 !== activeCategory && (activeCategory = catName || "الكل"), 
  void 0 !== activeSubCategory && (activeSubCategory = "الكل"), "function" == typeof renderQuickFilterChips && renderQuickFilterChips(), 
  "function" == typeof renderShop && renderShop(), catName && "الكل" !== catName && !document.getElementById("tdFeedViewport") && window.scrollTo({
    top: 0,
    behavior: "auto"
  });
}, function() {
  function syncCategoryPageView() {
    var cat = void 0 !== activeCategory ? activeCategory : "الكل", qf = window._quickFilter || "all", isHome = "الكل" === cat && "all" === qf && !(void 0 !== searchQuery && searchQuery), rail = document.getElementById("tdCatRail");
    rail && (rail.style.display = isHome ? "" : "none");
    var heroSlides = document.getElementById("heroSlidesBar"), stories = document.getElementById("circularStoryRow"), deals = document.getElementById("noonDealsSection"), catHero = document.getElementById("tdCategoryHero");
    if (document.body.classList.toggle("td-in-cat", !isHome), heroSlides && (heroSlides.style.display = isHome ? "" : "none"), 
    stories && (stories.style.display = isHome ? "" : "none"), deals && !isHome && deals.classList.add("hidden"), 
    catHero) if (isHome) catHero.classList.add("hidden"); else {
      catHero.classList.remove("hidden");
      var tEl = document.getElementById("tdCatHeroTitle"), sEl = document.getElementById("tdCatHeroSub"), subsEl = document.getElementById("tdCatHeroSubs"), key = "الكل" !== cat ? cat : qf, _lbls = window.state && window.state.storeConfig && window.state.storeConfig.categoryLabels || {};
      tEl && (tEl.textContent = _lbls[key] || _lbls["cat:" + key] || {
        newest: "وصل حديثاً",
        deals: "أقوى التخفيضات",
        local: "التوصيل المحلي السريع",
        global: "تسوق عالمي مستورد",
        cheap: "الأقل سعراً",
        "نسائي": "الأزياء النسائية",
        "رجالي": "الأزياء الرجالية",
        "أطفال": "أزياء الأطفال",
        "الأطفال": "أزياء الأطفال",
        "إلكترونيات": "ساعات وإلكترونيات"
      }[key] || key);
      var cntEl = document.getElementById("productCount");
      if (sEl && (sEl.textContent = cntEl ? "متوفر الآن: " + cntEl.textContent : "تشكيلة مختارة بعناية"), 
      subsEl) {
        var match = ("function" == typeof window.getActiveStoryIcons ? window.getActiveStoryIcons() : []).find((function(x) {
          return x.label === cat || x.action && x.action === "cat:" + cat;
        })), subs = match && Array.isArray(match.subs) ? match.subs.filter(Boolean) : [];
        if (subs.length) {
          var curSub = void 0 !== activeSubCategory ? activeSubCategory : "الكل", btns = [ "الكل" ].concat(subs).map((function(sb) {
            var act = curSub === sb;
            return "<button type=\"button\" onclick=\"if(typeof activeSubCategory!=='undefined')activeSubCategory='" + String(sb).replace(/'/g, "\\'") + "';if(typeof renderShop==='function')renderShop();\" style=\"flex-shrink:0;padding:4px 11px;border-radius:999px;font-size:11px;font-weight:800;border:1px solid rgba(255,255,255,0.28);cursor:pointer;background:" + (act ? "#ffffff" : "rgba(255,255,255,0.12)") + ";color:" + (act ? "#0f766e" : "#ffffff") + ';">' + sb + "</button>";
          })).join("");
          subsEl.innerHTML = btns, subsEl.style.display = "flex";
        } else subsEl.innerHTML = "", subsEl.style.display = "none";
      }
    }
  }
  window.__syncCategoryPageView = syncCategoryPageView, document.addEventListener("DOMContentLoaded", (function() {
    if ("function" == typeof window.renderShop && !window.__tdWrappedRenderShopV43) {
      window.__tdWrappedRenderShopV43 = !0;
      var orig = window.renderShop;
      window.renderShop = function() {
        var r = orig.apply(this, arguments);
        return syncCategoryPageView(), r;
      };
    }
    setTimeout(syncCategoryPageView, 250);
  }));
}(), function() {
  function updateConnUI(isOnline) {
    !1 !== navigator.onLine && (isOnline = !0);
    var oldBar = document.getElementById("tdOfflineBar");
    oldBar && (oldBar.style.display = "none");
    var banner = function() {
      var el = document.getElementById("tdOfflineBanner");
      if (el) return el;
      (el = document.createElement("div")).id = "tdOfflineBanner", el.style.cssText = "display:none;width:100%;background:#f8fafc;color:#475569;padding:8px 14px;font-size:11.5px;font-weight:800;align-items:center;justify-content:space-between;gap:8px;border-bottom:1px solid #e2e8f0;", 
      el.innerHTML = '<div style="display:flex;align-items:center;gap:7px;min-width:0;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/><path d="M10.71 5.05A16 16 0 0 1 22.58 9"/><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">تعذر الاتصال بالشبكة، تحقق من الإنترنت</span></div><button type="button" id="tdOfflineRetryBtn" style="padding:4px 11px;border-radius:99px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;font-size:11px;font-weight:800;cursor:pointer;flex-shrink:0;">إعادة المحاولة</button>';
      var hdr = document.querySelector("header");
      return hdr && hdr.parentNode ? hdr.parentNode.insertBefore(el, hdr.nextSibling) : document.body.insertBefore(el, document.body.firstChild), 
      el.querySelector("#tdOfflineRetryBtn").onclick = function() {
        navigator.onLine ? (updateConnUI(!0), "function" == typeof window.syncFromCloud && window.syncFromCloud(), 
        "function" == typeof showToast && showToast("✓ جاري تحديث المتجر...")) : "function" == typeof showToast && showToast("تعذر الاتصال بالشبكة، تحقق من الإنترنت");
      }, el;
    }();
    banner && (banner.style.display = isOnline ? "none" : "flex");
    var dot = document.getElementById("tdAiStatusDot"), txt = document.getElementById("tdAiStatusText");
    dot && txt && (isOnline ? (dot.style.background = "#10b981", txt.textContent = "متصل الآن • اسأل عن أي منتج") : (dot.style.background = "#f59e0b", 
    txt.textContent = "وضع عدم الاتصال • تصفح المنتجات المتاحة"));
  }
  window.__tdUpdateConnUI = updateConnUI, window.addEventListener("online", (function() {
    updateConnUI(!0), setTimeout((function() {
      try {
        "function" == typeof window.syncFromCloud && window.syncFromCloud(!0);
      } catch (_) {}
    }), 250);
  })), window.addEventListener("offline", (function() {
    updateConnUI(!1);
  })), document.addEventListener("DOMContentLoaded", (function() {
    updateConnUI(!1 !== navigator.onLine);
  }));
}(), function() {
  function syncBar() {
    var isDark = "dark" === document.documentElement.getAttribute("data-theme");
    if (window.TrendABAndroid && "function" == typeof window.TrendABAndroid.setSystemTheme) try {
      window.TrendABAndroid.setSystemTheme(isDark);
    } catch (_) {}
  }
  document.addEventListener("DOMContentLoaded", (function() {
    if (syncBar(), "function" == typeof window.toggleStoreTheme && !window.__tdWrapThemeV47) {
      window.__tdWrapThemeV47 = !0;
      var orig = window.toggleStoreTheme;
      window.toggleStoreTheme = function() {
        var r = orig.apply(this, arguments);
        return syncBar(), r;
      };
    }
  })), document.addEventListener("click", (function(e) {
    if (e.target && e.target.closest && e.target.closest("button, .td-shein-tab") && window.TrendABAndroid && "function" == typeof window.TrendABAndroid.hapticTap) try {
      window.TrendABAndroid.hapticTap();
    } catch (_) {}
  }), {
    passive: !0
  });
}(), window.dismissAppUpdateModal = function() {
  var m = document.getElementById("tdAppUpdateModal");
  if (m && (m.classList.add("hidden"), m.classList.remove("flex")), window._tdLatestApkVer) try {
    sessionStorage.setItem("td_skip_apk_ver", window._tdLatestApkVer);
  } catch (_) {}
}, window.checkTrendabAppUpdate = function() {
  if (window.TrendABAndroid && "function" == typeof window.TrendABAndroid.getAppVersion) {
    var cfg = window.state && window.state.storeConfig || {}, latest = String(cfg.latestAppVersion || "").trim(), dlUrl = String(cfg.apkDownloadUrl || "").trim(), _gm = dlUrl.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([A-Za-z0-9_-]+)/i);
    if (_gm && _gm[1] && (dlUrl = "https://drive.usercontent.google.com/download?id=" + _gm[1] + "&export=download&confirm=t"), 
    latest && dlUrl) {
      var installed = "";
      try {
        installed = String(window.TrendABAndroid.getAppVersion() || "").trim();
      } catch (_) {}
      if (installed && !(function(a, b) {
        for (var pa = String(a || "").replace(/[^0-9.]/g, "").split(".").map(Number), pb = String(b || "").replace(/[^0-9.]/g, "").split(".").map(Number), i = 0; i < Math.max(pa.length, pb.length, 3); i++) {
          var x = pa[i] || 0, y = pb[i] || 0;
          if (x > y) return 1;
          if (x < y) return -1;
        }
        return 0;
      }(latest, installed) <= 0)) {
        try {
          if (sessionStorage.getItem("td_skip_apk_ver") === latest) return;
        } catch (_) {}
        window._tdLatestApkVer = latest;
        var card = document.getElementById("tdAppUpdateCard"), isDark = "dark" === document.documentElement.getAttribute("data-theme");
        card && (card.style.background = isDark ? "#141B23" : "#ffffff", card.style.color = isDark ? "#F3F4F6" : "#1c1917");
        var badge = document.getElementById("tdAppUpdateVerBadge");
        badge && (badge.textContent = "الإصدار " + latest + " متاح الآن");
        var btn = document.getElementById("tdAppUpdateDownloadBtn");
        if (btn) {
          var finalUrl = /\.apk(?:$|[?#])/i.test(dlUrl) || /^https?:\/\/(?!trendab\.web\.app|trendab-sy\.github\.io)/i.test(dlUrl) ? dlUrl : dlUrl + (-1 === dlUrl.indexOf("?") ? "?open_web=1" : "&open_web=1");
          btn.href = finalUrl;
        }
        var m = document.getElementById("tdAppUpdateModal");
        m && (m.classList.remove("hidden"), m.classList.add("flex"));
      }
    }
  }
}, document.addEventListener("DOMContentLoaded", (function() {
  if (setTimeout(window.checkTrendabAppUpdate, 2200), "function" == typeof window.syncFromCloud && !window.__tdWrapUpdSync) {
    window.__tdWrapUpdSync = !0;
    var orig = window.syncFromCloud;
    window.syncFromCloud = function() {
      return Promise.resolve(orig.apply(this, arguments)).then((function(r) {
        try {
          window.__tdCloudSyncedOk = !0, "function" == typeof window.__tdUpdateConnUI && window.__tdUpdateConnUI(!0);
        } catch (_) {}
        return setTimeout(window.checkTrendabAppUpdate, 300), r;
      }));
    };
  }
})), document.addEventListener("click", (function(e) {
  var t = e.target;
  if (t && t.closest && !t.closest(".quick-add-btn, [data-sradd], button, a")) {
    var card = t.closest('[data-pid], [onclick*="openProductModal"]');
    if (card) {
      var pid = card.getAttribute("data-pid") || "";
      if (!pid) {
        var m = (card.getAttribute("onclick") || "").match(/openProductModal\(['"]([^'"]+)['"]\)/);
        m && (pid = m[1]);
      }
      if (pid) {
        var mNow = document.getElementById("productModal");
        mNow && "none" === mNow.style.display && (mNow.style.display = ""), setTimeout((function() {
          var modal = document.getElementById("productModal");
          if (modal && (modal.classList.contains("hidden") || "none" === getComputedStyle(modal).display) && "function" == typeof window.openProductModal) {
            modal.style.display = "";
            try {
              window.openProductModal(pid);
            } catch (_) {}
          }
        }), 50);
      }
    }
  }
}), !1), document.addEventListener("DOMContentLoaded", (function() {
  if ("function" == typeof window.openProductModal && !window.__tdWrapDisplayV56) {
    window.__tdWrapDisplayV56 = !0;
    var orig = window.openProductModal;
    window.openProductModal = function() {
      var pm = document.getElementById("productModal");
      return pm && (pm.style.display = ""), orig.apply(this, arguments);
    };
  }
})), document.addEventListener("DOMContentLoaded", (function() {
  var grid = document.getElementById("productGrid");
  !grid || window.state && window.state.products && window.state.products.length || (grid.innerHTML = '<div class="td-skel"></div>'.repeat(4));
})), function() {
  var timerId = null;
  if (window.tdHandlePromoBarClick = function() {
    var cfg = window.state && window.state.storeConfig || {}, code = String(cfg.promoCouponCode || "").trim();
    code && navigator.clipboard && navigator.clipboard.writeText && (navigator.clipboard.writeText(code).catch((function() {})), 
    "function" == typeof showToast && showToast("🎟️ تم نسخ كود الخصم: " + code)), "function" == typeof window._applyQuickChip && window._applyQuickChip("deals");
  }, window.tdSyncPromoBar = function(overrideCfg) {
    try {
      var _b = document.getElementById("tdPromoMarqueeBar");
      _b && (_b.style.display = "none"), void 0 !== timerId && timerId && (clearInterval(timerId), 
      timerId = null);
    } catch (_) {}
  }, "function" == typeof window.applyStoreConfig && !window.__tdWrapApplyPromoV62) {
    window.__tdWrapApplyPromoV62 = !0;
    var origApply = window.applyStoreConfig;
    window.applyStoreConfig = function() {
      var r = origApply.apply(this, arguments);
      return window.tdSyncPromoBar(), r;
    };
  }
  window.tdSyncPromoBar();
}(), window.tdHandleNotifRoute = function(tab, pid, cat) {
  try {
    window.__tdOpenedFromNotif = !0, [ "productModal", "cartModal", "aiAssistModal", "allCatsModal", "chatProductModal" ].forEach((function(id) {
      var m = document.getElementById(id);
      m && (m.classList.add("hidden"), m.style.display = "");
    }));
    var dr = document.getElementById("noonMenuDrawer");
    dr && (dr.style.display = "none"), document.body.style.overflow = "";
  } catch (_) {}
  var t = String(tab || "").trim(), p = String(pid || "").trim(), c = String(cat || "").trim();
  if (!p) return "messages" === t || "chat" === c ? ("function" == typeof switchTab && switchTab("messages"), 
  void setTimeout((function() {
    try {
      "function" == typeof renderMessages && renderMessages();
      var box = document.getElementById("chatMessagesBox");
      box && (box.scrollTop = box.scrollHeight);
    } catch (_) {}
  }), 120)) : "offers" === t || "deals" === t || "offers" === c ? ("function" == typeof switchTab && switchTab("shop"), 
  void setTimeout((function() {
    "function" == typeof window._applyQuickChip ? window._applyQuickChip("deals") : "function" == typeof handleCustomButton && handleCustomButton("deals");
  }), 80)) : "posts" === t || "newest" === t || "posts" === c ? ("function" == typeof switchTab && switchTab("shop"), 
  void setTimeout((function() {
    "function" == typeof window._applyQuickChip ? window._applyQuickChip("newest") : "function" == typeof handleCustomButton && handleCustomButton("newest");
  }), 80)) : void (t && "function" == typeof switchTab && switchTab(t));
  "function" == typeof switchTab && switchTab("shop");
  var tries = 0;
  !function tryOpenProd() {
    (window.state && Array.isArray(window.state.products) ? window.state.products : []).find((function(x) {
      return String(x.id) === p;
    })) && "function" == typeof window.openProductModal ? window.openProductModal(p) : tries < 40 && (tries++, 
    setTimeout(tryOpenProd, 250));
  }();
}, window.tdOpenLightbox = function(src) {
  var m = document.getElementById("tdLightboxModal"), im = document.getElementById("tdLightboxImg");
  m && im && src && (im.classList.remove("td-zoomed"), im.src = src, m.classList.remove("hidden"));
}, window.tdCloseLightbox = function() {
  var m = document.getElementById("tdLightboxModal");
  m && m.classList.add("hidden");
}, window.tdGoCartFromToast = function() {
  var t = document.getElementById("tdMiniCartToast");
  t && t.classList.remove("show");
  var pm = document.getElementById("productModal");
  pm && (pm.classList.add("hidden"), pm.style.display = ""), document.body.style.overflow = "", 
  "function" == typeof switchTab && switchTab("cart");
}, function() {
  var wrap = document.getElementById("modalGalleryWrap");
  if (wrap && !wrap.__tdLbBound && (wrap.__tdLbBound = !0, wrap.addEventListener("touchstart", (function(e) {
    e.touches && e.touches[0] && (e.touches[0].clientX, e.touches[0].clientY);
  }), {
    passive: !0
  }), wrap.addEventListener("click", (function(e) {
    if (!(e.target && e.target.closest && e.target.closest("button"))) {
      var trk = document.getElementById("modalGalleryTrack");
      if (trk) {
        var imgs = trk.querySelectorAll("img");
        if (imgs.length) {
          var active = imgs[0], m = (trk.style.transform || "").match(/-?(\d+)%/);
          if (m) {
            var idx = Math.round(Number(m[1]) / 100);
            imgs[idx] && (active = imgs[idx]);
          }
          active && active.src && window.tdOpenLightbox(active.src);
        }
      }
    }
  }))), "function" == typeof window.addToCart && !window.__tdMiniCartHooked) {
    window.__tdMiniCartHooked = !0;
    var origAdd = window.addToCart, mcTimer = 0;
    window.addToCart = function() {
      var res = origAdd.apply(this, arguments);
      try {
        window.TrendABAndroid && "function" == typeof window.TrendABAndroid.hapticTap && window.TrendABAndroid.hapticTap();
        var t = document.getElementById("tdMiniCartToast");
        t && (t.classList.add("show"), mcTimer && clearTimeout(mcTimer), mcTimer = setTimeout((function() {
          t.classList.remove("show");
        }), 3200));
      } catch (_) {}
      return res;
    };
  }
}(), document.addEventListener("keydown", (function(e) {
  "Escape" === e.key && "function" == typeof window.tdCloseLightbox && window.tdCloseLightbox();
})), function() {
  var RV_KEY = "td_recently_viewed_v1";
  if (window.__esc, window.tdRenderRecentlyViewed = function() {}, "function" == typeof window.openProductModal && !window.__tdV75RvHooked) {
    window.__tdV75RvHooked = !0;
    var origOpen = window.openProductModal;
    window.openProductModal = function(pid) {
      return function(id) {
        if (id) {
          var list = function() {
            try {
              return JSON.parse(localStorage.getItem(RV_KEY) || "[]");
            } catch (_) {
              return [];
            }
          }().filter((function(x) {
            return String(x) !== String(id);
          }));
          list.unshift(String(id));
          try {
            localStorage.setItem(RV_KEY, JSON.stringify(list.slice(0, 14)));
          } catch (_) {}
        }
      }(pid), setTimeout(window.tdRenderRecentlyViewed, 120), origOpen.apply(this, arguments);
    };
  }
  var topBtn = document.getElementById("tdBackToTopBtn"), scrollTicking = !1;
  window.addEventListener("scroll", (function() {
    topBtn && !scrollTicking && (scrollTicking = !0, requestAnimationFrame((function() {
      scrollTicking = !1, topBtn.classList.toggle("show", window.scrollY > 520);
    })));
  }), {
    passive: !0
  }), document.addEventListener("keydown", (function(e) {
    "Escape" === e.key && "function" == typeof window.tdCloseLightbox && window.tdCloseLightbox();
  })), document.addEventListener("DOMContentLoaded", (function() {
    setTimeout(window.tdRenderRecentlyViewed, 400);
  }));
}(), function() {
  function dbBase() {
    return void 0 !== CLOUD_DB_URL && CLOUD_DB_URL ? CLOUD_DB_URL.replace(/\/$/, "") : "https://bushra-online-4f2d7-default-rtdb.firebaseio.com";
  }
  window.__esc, document.addEventListener("click", (function(e) {
    var btn = e.target && e.target.closest ? e.target.closest("#modalColors button") : null;
    if (btn && window.selectedModalProduct) {
      var p = window.selectedModalProduct, colorName = (btn.getAttribute("data-color") || btn.textContent || "").trim(), targetUrl = (p.colorImages || {})[colorName];
      if (!targetUrl && Array.isArray(p.colors)) {
        var found = p.colors.find((function(c) {
          return c && "object" == typeof c && (c.name === colorName || c.label === colorName) && c.image;
        }));
        found && (targetUrl = found.image);
      }
      if (targetUrl) {
        var trk = document.getElementById("modalGalleryTrack");
        if (trk) {
          var imgs = Array.from(trk.querySelectorAll("img")), idx = imgs.findIndex((function(im) {
            return im.getAttribute("src") === targetUrl || im.src === targetUrl;
          }));
          idx >= 0 && "function" == typeof window._modalSetImg ? window._modalSetImg(idx) : imgs[0] && (imgs[0].src = targetUrl, 
          "function" == typeof window._modalSetImg && window._modalSetImg(0));
        }
      }
    }
  }), !0);
  var revRating = 5;
  window.tdLoadProductReviews = async function(pid) {
    var box = function() {
      var specs = document.getElementById("modalSpecsBox") || document.getElementById("modalDesc") || document.getElementById("tdModalStickyActions");
      if (!specs || !specs.parentNode) return null;
      var b = document.getElementById("tdReviewsBox");
      return b ? b.previousElementSibling !== specs && specs.parentNode.insertBefore(b, specs.nextSibling) : ((b = document.createElement("div")).id = "tdReviewsBox", 
      specs.parentNode.insertBefore(b, specs.nextSibling)), b;
    }();
    if (box) {
      box.innerHTML = '<div class="text-xs font-extrabold text-stone-700">⭐ تقييمات العملاء</div><div class="text-[11px] text-stone-400">جارٍ تحميل التقييمات...</div>';
      var esc = function(s) {
        return String(s || "").replace(/[&<>"']/g, (function(m) {
          return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
          }[m];
        }));
      }, getMyIds = function() {
        try {
          var a = JSON.parse(localStorage.getItem("td_my_rev_ids_v1") || "[]");
          return Array.isArray(a) ? a : [];
        } catch (_) {
          return [];
        }
      }, prof = function() {
        try {
          return JSON.parse(localStorage.getItem("trendab_profile_v1") || "{}") || {};
        } catch (_) {
          return {};
        }
      }(), gu = function() {
        try {
          return JSON.parse(localStorage.getItem("td_google_user") || "null");
        } catch (_) {
          return null;
        }
      }(), myUid = gu && (gu.uid || gu.email) || "", myPhone = function(p) {
        var d = String(p || "").replace(/\D+/g, "");
        return d.length > 9 ? d.slice(-9) : d;
      }(prof.phone || ""), defaultName = String(prof.name || gu && gu.name || "").trim(), myAvatar = gu && gu.photo && (/^https?:\/\//i.test(gu.photo) || /^data:image\//i.test(gu.photo)) ? gu.photo : "", list = [];
      try {
        var res = await fetch(dbBase() + "/reviews/" + encodeURIComponent(pid) + ".json?t=" + Date.now(), {
          cache: "no-store"
        });
        if (res.ok) {
          var raw = await res.json();
          raw && "object" == typeof raw && (list = Object.keys(raw).map((function(k) {
            var v = raw[k] || {};
            return v.id = v.id || k, v;
          })).filter((function(r) {
            return r && Number(r.stars) >= 1;
          })).sort((function(a, b) {
            return Number(b.ts || 0) - Number(a.ts || 0);
          })));
        }
      } catch (_) {}
      var count = list.length, avg = count ? (list.reduce((function(s, r) {
        return s + Number(r.stars || 5);
      }), 0) / count).toFixed(1) : "5.0", myIds = getMyIds(), renderCards = function(filter) {
        var fl = list.filter((function(r) {
          return "photos" === filter ? (Array.isArray(r.photos) && r.photos.length ? r.photos : r.photo ? [ r.photo ] : []).some(Boolean) : "5" !== filter || Number(r.stars) >= 5;
        }));
        return fl.length ? fl.map((function(r) {
          var rName = String(r.name || "زبون TrendAB").trim() || "زبون TrendAB", initial = (rName.charAt(0) || "T").toUpperCase(), avUrl = r.avatarUrl && (/^https?:\/\//i.test(r.avatarUrl) || /^data:image\//i.test(r.avatarUrl)) ? r.avatarUrl : "", avHtml = avUrl ? '<img class="td-rev-av" src="' + esc(avUrl) + '" alt="" onerror="this.style.display=\'none\';if(this.nextElementSibling)this.nextElementSibling.style.display=\'flex\';"><span class="td-rev-av-mono" style="display:none;">' + esc(initial) + "</span>" : '<span class="td-rev-av-mono">' + esc(initial) + "</span>", starsStr = "★".repeat(Math.min(5, Math.max(1, Number(r.stars || 5)))) + "☆".repeat(Math.max(0, 5 - Math.min(5, Math.max(1, Number(r.stars || 5))))), dt = r.ts ? new Date(Number(r.ts)).toLocaleDateString("ar-SY") : "", photos = Array.isArray(r.photos) && r.photos.length ? r.photos : r.photo ? [ r.photo ] : [], photosHtml = (photos = photos.filter((function(u) {
            return u && (/^https?:\/\//i.test(u) || /^data:image\//i.test(u));
          })).slice(0, 4)).length ? '<div class="td-rev-photos">' + photos.map((function(u) {
            return '<img src="' + esc(u) + "\" alt=\"صورة تقييم\" onclick=\"var w=window.open('','_blank');if(w){w.document.write('<img src=\\'" + esc(u) + "\\' style=\\'max-width:100%;height:auto;display:block;margin:auto;\\'>');}\" />";
          })).join("") + "</div>" : "", mine = function(r) {
            return !(!r || !(myUid && r.userUid && r.userUid === myUid || myPhone && r.phoneKey && r.phoneKey === myPhone || r.id && -1 !== myIds.indexOf(r.id)));
          }(r), actHtml = mine ? '<div class="flex items-center gap-2 mt-1"><button type="button" class="td-rev-edit-btn text-[10px] font-extrabold text-teal-700 underline" data-rid="' + esc(r.id) + '">✏️ تعديل</button><button type="button" class="td-rev-del-btn text-[10px] font-extrabold text-rose-600 underline" data-rid="' + esc(r.id) + '">🗑️ حذف</button></div>' : "";
          return '<div class="td-rev-item" data-rid="' + esc(r.id) + '"><div class="td-rev-head"><div class="td-rev-author">' + avHtml + '<div class="min-w-0"><div class="flex items-center gap-1.5 flex-wrap"><span class="text-xs font-extrabold text-stone-800">' + esc(rName) + '</span><span class="td-rev-verified">✓ مشتري موثق</span></div><div class="text-[10px] text-stone-400">' + esc(dt) + '</div></div></div><div class="text-amber-500 text-xs font-extrabold shrink-0" dir="ltr">' + starsStr + "</div></div>" + (r.text ? '<div class="text-xs text-stone-700 leading-relaxed">' + esc(r.text) + "</div>" : "") + photosHtml + actHtml + "</div>";
        })).join("") : '<div class="text-[11px] text-stone-400 py-1.5">لا توجد تقييمات بعد</div>';
      }, photoCnt = list.filter((function(r) {
        return (Array.isArray(r.photos) && r.photos.length ? r.photos : r.photo ? [ r.photo ] : []).some(Boolean);
      })).length, fiveCnt = list.filter((function(r) {
        return Number(r.stars) >= 5;
      })).length, canRev = "function" == typeof window.tdHasDeliveredProduct && window.tdHasDeliveredProduct(pid), filtersHtml = count ? '<div class="flex items-center gap-1.5 flex-wrap" id="tdRevFilterRow"><button type="button" class="td-rev-fchip on" data-rf="all">الكل (' + count + ")</button>" + (photoCnt ? '<button type="button" class="td-rev-fchip" data-rf="photos">📷 بالصور (' + photoCnt + ")</button>" : "") + (fiveCnt ? '<button type="button" class="td-rev-fchip" data-rf="5">★ 5 نجوم (' + fiveCnt + ")</button>" : "") + "</div>" : "", hdrRight = count ? '<span class="text-sm font-black text-stone-900">' + avg + '</span><span class="text-amber-500 text-xs">★</span><span class="text-[11px] font-bold text-stone-500">(' + count + ")</span>" : '<span class="text-xs font-extrabold text-stone-800">التقييمات (0)</span>';
      box.innerHTML = '<div class="flex items-center justify-between gap-2 flex-wrap"><div class="flex items-center gap-1.5 flex-wrap">' + hdrRight + '<span class="text-[10px] font-bold text-emerald-700">✓ من مشتريات موثّقة</span></div><button type="button" id="tdToggleRevFormBtn" class="px-3 py-1 rounded-xl text-[11px] font-extrabold text-white" style="background:#0c635c;' + (canRev ? "" : "display:none;") + '">✍️ أضف تقييمك</button></div>' + filtersHtml + '<div id="tdRevFormWrap" class="hidden space-y-2 pt-2 border-t border-stone-100"></div><div id="tdRevListWrap" class="space-y-2 max-h-72 overflow-y-auto pr-0.5">' + renderCards("all") + "</div>";
      var fRow = document.getElementById("tdRevFilterRow");
      fRow && fRow.querySelectorAll(".td-rev-fchip").forEach((function(ch) {
        ch.onclick = function() {
          fRow.querySelectorAll(".td-rev-fchip").forEach((function(x) {
            x.classList.toggle("on", x === ch);
          }));
          var lw = document.getElementById("tdRevListWrap");
          lw && (lw.innerHTML = renderCards(ch.getAttribute("data-rf") || "all"));
        };
      }));
      var formWrap = document.getElementById("tdRevFormWrap"), toggleBtn = document.getElementById("tdToggleRevFormBtn"), selectedPhotos = [], editingRid = null, compressImg = function(file) {
        return new Promise((function(resolve) {
          try {
            var rd = new FileReader;
            rd.onload = function(ev) {
              var im = new Image;
              im.onload = function() {
                var w = im.width, h = im.height;
                (w > 720 || h > 720) && (w >= h ? (h = Math.round(720 * h / w), w = 720) : (w = Math.round(720 * w / h), 
                h = 720));
                var cv = document.createElement("canvas");
                cv.width = w, cv.height = h, cv.getContext("2d").drawImage(im, 0, 0, w, h), resolve(cv.toDataURL("image/jpeg", .72));
              }, im.onerror = function() {
                resolve("");
              }, im.src = ev.target.result;
            }, rd.onerror = function() {
              resolve("");
            }, rd.readAsDataURL(file);
          } catch (_) {
            resolve("");
          }
        }));
      }, renderForm = function(prefill) {
        revRating = prefill && prefill.stars ? Number(prefill.stars) : 5, editingRid = prefill && prefill.id ? prefill.id : null, 
        selectedPhotos = prefill && Array.isArray(prefill.photos) ? prefill.photos.slice(0, 4) : prefill && prefill.photo ? [ prefill.photo ] : [], 
        formWrap.classList.remove("hidden"), formWrap.innerHTML = '<div class="flex items-center justify-between"><div class="flex items-center gap-1" id="tdRevStars">' + [ 1, 2, 3, 4, 5 ].map((function(n) {
          return '<button type="button" class="td-star-btn ' + (n <= revRating ? "on" : "") + '" data-s="' + n + '">⭐</button>';
        })).join("") + '</div><span class="text-[10px] text-stone-400">' + (editingRid ? "تعديل تقييمك" : "اختر التقييم") + '</span></div><input id="tdRevName" class="w-full px-2.5 py-1.5 text-xs rounded-lg border border-stone-200 bg-white" placeholder="اسمك الظاهر بالتقييم (قابل للتعديل)" value="' + esc(prefill && prefill.name || defaultName) + '" /><textarea id="tdRevText" rows="2" class="w-full px-2.5 py-1.5 text-xs rounded-lg border border-stone-200 bg-white" placeholder="اكتب تعليقك (اختياري — يمكنك التقييم بالنجوم أو الصور فقط)...">' + esc(prefill && prefill.text || "") + '</textarea><div class="flex flex-wrap items-center gap-2"><label class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-stone-100 border border-stone-200 text-[11px] font-bold text-stone-700 cursor-pointer"><span>📷 أضف صور المنتج (حتى 4 صور)</span><input id="tdRevPhotosInput" type="file" accept="image/*" multiple class="hidden" /></label><span id="tdRevPhotosCount" class="text-[10px] font-bold text-emerald-700"></span></div><div id="tdRevPhotosPreview" class="flex flex-wrap gap-2"></div><button type="button" id="tdRevSubmitBtn" class="w-full py-2 rounded-xl text-xs font-extrabold text-white" style="background:#0F766E;">' + (editingRid ? "حفظ التعديل" : "إرسال التقييم") + "</button>";
        var refreshPreviews = function() {
          var pv = document.getElementById("tdRevPhotosPreview"), cnt = document.getElementById("tdRevPhotosCount");
          cnt && (cnt.textContent = selectedPhotos.length ? selectedPhotos.length + "/4 صور مختارة ✓" : ""), 
          pv && (pv.innerHTML = selectedPhotos.map((function(u, idx) {
            return '<div class="relative"><img src="' + esc(u) + '" style="width:52px;height:52px;object-fit:cover;border-radius:8px;border:1px solid #e7e5e4;"/><button type="button" class="td-rev-rm-ph" data-idx="' + idx + '" style="position:absolute;top:-5px;left:-5px;width:18px;height:18px;border-radius:9999px;background:#ef4444;color:#fff;font-size:10px;font-weight:800;border:none;cursor:pointer;">✕</button></div>';
          })).join(""), pv.querySelectorAll(".td-rev-rm-ph").forEach((function(b) {
            b.onclick = function() {
              selectedPhotos.splice(Number(b.getAttribute("data-idx")), 1), refreshPreviews();
            };
          })));
        };
        refreshPreviews(), formWrap.querySelectorAll(".td-star-btn").forEach((function(sb) {
          sb.onclick = function() {
            revRating = Number(sb.getAttribute("data-s") || 5), formWrap.querySelectorAll(".td-star-btn").forEach((function(x) {
              x.classList.toggle("on", Number(x.getAttribute("data-s")) <= revRating);
            }));
          };
        }));
        var pIn = document.getElementById("tdRevPhotosInput");
        pIn && (pIn.onchange = async function() {
          for (var files = Array.prototype.slice.call(pIn.files || [], 0, 4 - selectedPhotos.length), i = 0; i < files.length; i++) {
            var data = await compressImg(files[i]);
            data && selectedPhotos.length < 4 && selectedPhotos.push(data);
          }
          pIn.value = "", refreshPreviews();
        }), document.getElementById("tdRevSubmitBtn").onclick = async function() {
          var txt = (document.getElementById("tdRevText").value || "").trim(), nm = (document.getElementById("tdRevName").value || "").trim() || defaultName || "زبون TrendAB";
          this.disabled = !0, this.textContent = "جارٍ الإرسال...";
          try {
            var rid = editingRid || "r_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6), payload = {
              id: rid,
              productId: pid,
              name: nm.slice(0, 40),
              stars: revRating,
              text: txt.slice(0, 500),
              photos: selectedPhotos.slice(0, 4),
              photo: selectedPhotos[0] || "",
              avatarUrl: myAvatar,
              userUid: myUid,
              phoneKey: myPhone,
              verifiedBuyer: !0,
              ts: Date.now()
            };
            (await fetch(dbBase() + "/reviews/" + encodeURIComponent(pid) + "/" + encodeURIComponent(rid) + ".json", {
              method: "PUT",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify(payload)
            })).ok ? (function(id) {
              try {
                var a = getMyIds();
                -1 === a.indexOf(id) && (a.push(id), localStorage.setItem("td_my_rev_ids_v1", JSON.stringify(a.slice(-80))));
              } catch (_) {}
            }(rid), formWrap.innerHTML = '<div class="text-xs font-bold text-emerald-700 py-1">✅ ' + (editingRid ? "تم تحديث تقييمك بنجاح!" : "تم إرسال تقييمك بنجاح، شكراً لمشاركتنا تجربتك!") + "</div>", 
            setTimeout((function() {
              window.tdLoadProductReviews && window.tdLoadProductReviews(pid);
            }), 250)) : (this.disabled = !1, this.textContent = editingRid ? "حفظ التعديل" : "إرسال التقييم");
          } catch (_) {
            this.disabled = !1, this.textContent = editingRid ? "حفظ التعديل" : "إرسال التقييم";
          }
        };
      };
      toggleBtn && (toggleBtn.onclick = function() {
        formWrap.classList.contains("hidden") || editingRid ? renderForm(null) : formWrap.classList.add("hidden");
      }), box.onclick = async function(ev) {
        var eb = ev.target && ev.target.closest ? ev.target.closest(".td-rev-edit-btn") : null;
        if (eb) {
          var rid = eb.getAttribute("data-rid"), found = list.find((function(x) {
            return x.id === rid;
          }));
          found && renderForm(found);
        } else {
          var db = ev.target && ev.target.closest ? ev.target.closest(".td-rev-del-btn") : null;
          if (db) {
            var drid = db.getAttribute("data-rid");
            if (!drid) return;
            try {
              (await fetch(dbBase() + "/reviews/" + encodeURIComponent(pid) + "/" + encodeURIComponent(drid) + ".json", {
                method: "DELETE"
              })).ok && (function(id) {
                try {
                  var a = getMyIds().filter((function(x) {
                    return x !== id;
                  }));
                  localStorage.setItem("td_my_rev_ids_v1", JSON.stringify(a));
                } catch (_) {}
              }(drid), window.tdLoadProductReviews && window.tdLoadProductReviews(pid));
            } catch (_) {}
          }
        }
      };
    }
  }, window.tdSyncLiveOrderStatuses = async function() {
    try {
      var myOrders = [];
      try {
        myOrders = JSON.parse(localStorage.getItem("trendab_my_orders_v1") || "[]"), Array.isArray(myOrders) || (myOrders = []);
      } catch (_) {
        myOrders = [];
      }
      var stOrders = window.state && Array.isArray(window.state.orders) ? window.state.orders : [], ids = [];
      if (myOrders.concat(stOrders).forEach((function(o) {
        o && o.id && -1 === ids.indexOf(o.id) && ids.push(o.id);
      })), !ids.length) return;
      var changed = !1;
      if (await Promise.all(ids.slice(0, 15).map((async function(oid) {
        try {
          var r = await fetch(dbBase() + "/orderStatus/" + encodeURIComponent(oid) + ".json?t=" + Date.now(), {
            cache: "no-store"
          });
          if (r.ok) {
            var d = await r.json();
            d && d.status && (myOrders.forEach((function(o) {
              o && o.id === oid && o.status !== d.status && (o.status = d.status, changed = !0);
            })), stOrders.forEach((function(o) {
              o && o.id === oid && o.status !== d.status && (o.status = d.status, changed = !0);
            })));
          }
        } catch (_) {}
      }))), changed) {
        try {
          localStorage.setItem("trendab_my_orders_v1", JSON.stringify(myOrders));
        } catch (_) {}
        "function" == typeof saveState && saveState(), "function" == typeof window.renderMyAccountOrders && window.renderMyAccountOrders();
      }
    } catch (_) {}
  }, document.addEventListener("DOMContentLoaded", (function() {
    setTimeout((function() {
      window.tdSyncLiveOrderStatuses && window.tdSyncLiveOrderStatuses();
    }), 1200);
  })), document.addEventListener("click", (function(e) {
    e.target && e.target.closest && e.target.closest('[onclick*="myAccountModal"], #drawerAccountBtn, #btnMyAccount') && setTimeout(window.tdSyncLiveOrderStatuses, 180);
  }), !0);
}(), function() {
  if ("function" == typeof window.openProductModal && !window.__tdV80ColorHooked) {
    window.__tdV80ColorHooked = !0;
    var origOpen = window.openProductModal;
    window.openProductModal = function(pid) {
      var res = origOpen.apply(this, arguments);
      try {
        var p = window.selectedModalProduct, colorsWrap = document.getElementById("modalColorsWrap"), colorsBox = document.getElementById("modalColors"), imgs = [];
        if (p && (Array.isArray(p.images) && p.images.length ? imgs = p.images.filter(Boolean) : p.image && (imgs = [ p.image ])), 
        !(p && Array.isArray(p.colors) && p.colors.length > 0) && imgs.length > 1 && colorsWrap && colorsBox && (colorsWrap.classList.remove("hidden"), 
        window.selectedModalColor = "شكل 1", colorsBox.innerHTML = imgs.map((function(u, idx) {
          var lbl = "شكل " + (idx + 1);
          return '<button type="button" data-color="' + lbl + '" data-has-img="1" data-img-idx="' + idx + '" title="' + lbl + '" style="width:62px;padding:3px;border-radius:12px;border:2px solid #e7e5e4;background:#fff;display:inline-flex;flex-direction:column;align-items:center;gap:3px;transition:all .15s ease;flex-shrink:0;cursor:pointer;"><img src="' + u + '" alt="' + lbl + '" style="width:52px;height:52px;border-radius:8px;object-fit:cover;display:block;background:#f5f5f4;" /><span class="td-swatch-cap" style="font-size:10px;line-height:1.15;max-width:56px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#44403c;">' + lbl + "</span></button>";
        })).join(""), "function" == typeof window.tdUpdateModalColorLabel && window.tdUpdateModalColorLabel("شكل 1"), 
        "function" == typeof window.tdApplyColorSwatchUI && window.tdApplyColorSwatchUI(colorsBox, "شكل 1"), 
        colorsBox.querySelectorAll("[data-img-idx]").forEach((function(btn) {
          btn.addEventListener("click", (function() {
            var idx = Number(btn.getAttribute("data-img-idx") || 0), lbl = "شكل " + (idx + 1);
            window.selectedModalColor = lbl, "function" == typeof window.tdUpdateModalColorLabel && window.tdUpdateModalColorLabel(lbl), 
            "function" == typeof window.tdApplyColorSwatchUI && window.tdApplyColorSwatchUI(colorsBox, lbl), 
            "function" == typeof window._modalSetImg && window._modalSetImg(idx);
          }));
        })), !window.__tdV80StepHooked && "function" == typeof window._modalSetImg)) {
          window.__tdV80StepHooked = !0;
          var origSet = window._modalSetImg;
          window._modalSetImg = function(i) {
            var r = origSet.apply(this, arguments);
            try {
              var cp = window.selectedModalProduct, cbox = document.getElementById("modalColors");
              if (cp && cbox) if (Array.isArray(cp.colors) && cp.colors.length) {
                if (cp.colorImages) {
                  var trk = document.getElementById("modalGalleryTrack"), ims = trk ? trk.querySelectorAll("img") : [], activeIm = ims && ims.length ? ims[(i % ims.length + ims.length) % ims.length] : null, activeSrc = activeIm ? activeIm.getAttribute("src") || activeIm.src : "";
                  if (activeSrc) {
                    var matchedColor = Object.keys(cp.colorImages).find((function(k) {
                      return cp.colorImages[k] === activeSrc;
                    }));
                    matchedColor && (window.selectedModalColor = matchedColor, "function" == typeof window.tdUpdateModalColorLabel && window.tdUpdateModalColorLabel(matchedColor), 
                    "function" == typeof window.tdApplyColorSwatchUI && window.tdApplyColorSwatchUI(cbox, matchedColor));
                  }
                }
              } else if (cbox.querySelector("[data-img-idx]")) {
                var count = cbox.querySelectorAll("[data-img-idx]").length, lbl = "شكل " + ((i % count + count) % count + 1);
                window.selectedModalColor = lbl, "function" == typeof window.tdUpdateModalColorLabel && window.tdUpdateModalColorLabel(lbl), 
                "function" == typeof window.tdApplyColorSwatchUI && window.tdApplyColorSwatchUI(cbox, lbl);
              }
            } catch (_) {}
            return r;
          };
        }
      } catch (_) {}
      return res;
    };
  }
}(), function() {
  if ("function" == typeof window.openProductModal && !window.__tdV81SmartHooked) {
    window.__tdV81SmartHooked = !0;
    var prevOpen = window.openProductModal;
    window.openProductModal = function(pid) {
      var res = prevOpen.apply(this, arguments);
      try {
        var p = window.selectedModalProduct;
        if (!p) return res;
        var text = ((p.category || "") + " " + (p.subCategory || "") + " " + (p.name || "") + " " + (p.desc || "")).toLowerCase(), sizeLbl = document.getElementById("tdModalSizeLabel"), sizeBox = document.getElementById("modalSizes"), colorLbl = document.getElementById("tdModalColorLabel"), isHealthBeauty = /فيتامين|مكمل|كبسول|حبوب|أوميغا|اوميغا|omega|كولاجين|سيروم|كريم|شامبو|عطر|برفان|عناية|بشرة|تجميل|\b\d+\s*(ml|مل|g|غ|mg|كبسولة|حبة)\b/.test(text), isAccessoryTech = /ساعة|ساعات|سماعة|إلكترون|الكترون|شاحن|باور|حقيبة|شنطة|اكسسوار|إكسسوار|خاتم|عقد|سلسال|نظارة|محفظة|سوار|ديكور/.test(text), isShoe = /حذاء|أحذية|شوز|بوت|صندل|كوتشي/.test(text), origSizes = Array.isArray(p.sizes) ? p.sizes.filter(Boolean) : [], onlyGenericClothing = !origSizes.length || origSizes.every((function(s) {
          return /^(S|M|L|XL|XXL|XXXL|ستندر|قياس موحد)$/i.test(String(s).trim());
        }));
        if (isHealthBeauty) {
          if (sizeLbl && (sizeLbl.textContent = "الحجم / العبوة:"), onlyGenericClothing && sizeBox) {
            var m = text.match(/(\d+\s*(?:ml|مل|g|غرام|كبسولة|حبة|قرص|oz))/i), autoPack = m ? m[1] : "عبوة أصلية";
            window.selectedModalSize = autoPack, sizeBox.innerHTML = '<button type="button" aria-pressed="true" class="px-3.5 py-1.5 rounded-xl text-xs font-bold border theme-primary-bg bg-stone-900 text-white border-stone-900">' + autoPack + "</button>";
          }
        } else if (isAccessoryTech) sizeLbl && (sizeLbl.textContent = "المواصفة / القياس:"), 
        onlyGenericClothing && sizeBox && (window.selectedModalSize = "قياس قياسي", sizeBox.innerHTML = '<button type="button" aria-pressed="true" class="px-3.5 py-1.5 rounded-xl text-xs font-bold border theme-primary-bg bg-stone-900 text-white border-stone-900">قياس قياسي</button>'); else if (isShoe) {
          if (sizeLbl && (sizeLbl.textContent = "اختر المقاس:"), onlyGenericClothing && sizeBox) {
            var shoeSizes = [ "37", "38", "39", "40", "41" ];
            window.selectedModalSize = shoeSizes[1], sizeBox.innerHTML = shoeSizes.map((function(sz) {
              return '<button type="button" data-auto-sz="' + sz + '" aria-pressed="' + (sz === window.selectedModalSize ? "true" : "false") + '" class="px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ' + (sz === window.selectedModalSize ? "theme-primary-bg bg-stone-900 text-white border-stone-900" : "bg-stone-50 text-stone-700 border-stone-200") + '">' + sz + "</button>";
            })).join(""), sizeBox.querySelectorAll("[data-auto-sz]").forEach((function(b) {
              b.onclick = function() {
                window.selectedModalSize = b.getAttribute("data-auto-sz"), sizeBox.querySelectorAll("[data-auto-sz]").forEach((function(x) {
                  var a = x === b;
                  x.setAttribute("aria-pressed", a ? "true" : "false"), x.className = "px-3.5 py-1.5 rounded-xl text-xs font-bold border transition " + (a ? "theme-primary-bg bg-stone-900 text-white border-stone-900" : "bg-stone-50 text-stone-700 border-stone-200");
                }));
              };
            }));
          }
        } else sizeLbl && (sizeLbl.textContent = "اختر المقاس:");
        colorLbl && (colorLbl.textContent = isHealthBeauty || isAccessoryTech ? "اختر الشكل / النوع:" : "اختر اللون / الشكل:");
      } catch (_) {}
      return res;
    };
  }
}(), function() {
  if (window.tdExtractSmartSizes = function(text) {
    if (!text) return [];
    for (var m, t = String(text), tiered = [], reTier = /مقاس\s*(\d+)\s*[^\d\n]{0,18}?(\d{2}(?:\s*[-–/,]\s*\d{2}|\s+\d{2})+)/g; null !== (m = reTier.exec(t)); ) {
      var nums = m[2].match(/\d{2}/g) || [];
      nums.length >= 2 ? tiered.push("مقاس " + m[1] + " (" + nums[0] + "-" + nums[nums.length - 1] + ")") : tiered.push("مقاس " + m[1]);
    }
    if (tiered.length) return tiered;
    var rng = t.match(/من\s*(\d{2})\s*(?:الى|إلى|لـ?|حتى|-)\s*(\d{2})/);
    if (rng) {
      var a = parseInt(rng[1], 10), b = parseInt(rng[2], 10);
      if (a >= 26 && b <= 64 && b >= a && b - a <= 20) {
        for (var step = (b - a) % 2 == 0 && b - a >= 4 ? 2 : 1, out = [], x = a; x <= b; x += step) out.push(String(x));
        if (out.length) return out;
      }
    }
    var letterMatches = t.match(/\b(3XL|XXL|2XL|XL|XS|S|M|L)\b/gi);
    if (letterMatches && letterMatches.length >= 2) {
      var seen = {}, res = [];
      return letterMatches.forEach((function(s) {
        var u = s.toUpperCase();
        seen[u] || (seen[u] = 1, res.push(u));
      })), res;
    }
    return [];
  }, "function" == typeof window.openProductModal && !window.__tdV82WaSizeHooked) {
    window.__tdV82WaSizeHooked = !0;
    var prevOpen = window.openProductModal;
    window.openProductModal = function(pid) {
      var res = prevOpen.apply(this, arguments);
      try {
        var p = window.selectedModalProduct;
        if (!p) return res;
        var origSizes = Array.isArray(p.sizes) ? p.sizes.filter(Boolean) : [];
        if (!origSizes.length || origSizes.every((function(s) {
          return /^(S|M|L|XL|XXL|XXXL|ستندر|قياس موحد)$/i.test(String(s).trim());
        }))) {
          var extracted = window.tdExtractSmartSizes((p.name || "") + "\n" + (p.desc || ""));
          if (extracted.length) {
            var sizeBox = document.getElementById("modalSizes"), sizeLbl = document.getElementById("tdModalSizeLabel");
            sizeLbl && (sizeLbl.textContent = "اختر المقاس:"), sizeBox && (window.selectedModalSize = extracted[0], 
            sizeBox.innerHTML = extracted.map((function(sz) {
              return '<button type="button" data-wa-sz="' + sz + '" aria-pressed="' + (sz === window.selectedModalSize ? "true" : "false") + '" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ' + (sz === window.selectedModalSize ? "theme-primary-bg bg-stone-900 text-white border-stone-900" : "bg-stone-50 text-stone-700 border-stone-200") + '">' + sz + "</button>";
            })).join(""), sizeBox.querySelectorAll("[data-wa-sz]").forEach((function(b) {
              b.onclick = function() {
                window.selectedModalSize = b.getAttribute("data-wa-sz"), sizeBox.querySelectorAll("[data-wa-sz]").forEach((function(x) {
                  var a = x === b;
                  x.setAttribute("aria-pressed", a ? "true" : "false"), x.className = "px-3 py-1.5 rounded-xl text-xs font-bold border transition " + (a ? "theme-primary-bg bg-stone-900 text-white border-stone-900" : "bg-stone-50 text-stone-700 border-stone-200");
                }));
              };
            })));
          }
        }
      } catch (_) {}
      return res;
    };
  }
}(), function() {
  if ("function" == typeof window.openAboutStoreModal && !window.__tdV85AboutLock) {
    window.__tdV85AboutLock = !0;
    var origO = window.openAboutStoreModal, origC = window.closeAboutStoreModal;
    window.openAboutStoreModal = function(tab) {
      try {
        window.switchAboutTab && window.switchAboutTab(tab || "about");
      } catch (_) {}
      return document.body.style.overflow = "hidden", document.documentElement.style.overflow = "hidden", 
      origO.apply(this, arguments);
    }, "function" == typeof origC && (window.closeAboutStoreModal = function() {
      return document.body.style.overflow = "", document.documentElement.style.overflow = "", 
      origC.apply(this, arguments);
    });
  }
}(), function() {
  var esc = window.__esc || function(s) {
    return String(null == s ? "" : s).replace(/[&<>"']/g, (function(c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    }));
  };
  if (window.tdRenderModalSimilar = function(pid) {
    var revBox = document.getElementById("tdReviewsBox") || document.getElementById("modalSpecsBox") || document.getElementById("modalDesc") || document.getElementById("tdModalStickyActions");
    if (revBox && window.state && Array.isArray(window.state.products)) {
      var cur = window.state.products.find((function(x) {
        return String(x.id) === String(pid);
      }));
      if (cur) {
        var _nn = function(s) {
          return String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
        }, _cn = _nn(cur.name), same = window.state.products.filter((function(x) {
          return String(x.id) !== String(pid) && _nn(x.name) !== _cn && (x.category === cur.category || cur.subCategory && x.subCategory === cur.subCategory);
        })), seenIds = {};
        if (same.forEach((function(x) {
          seenIds[String(x.id)] = 1;
        })), same.length < 6) {
          var curOrig = cur.origin || "local";
          window.state.products.filter((function(x) {
            return !seenIds[String(x.id)] && String(x.id) !== String(pid) && _nn(x.name) !== _cn && !1 !== x.inStock && (x.origin || "local") === curOrig;
          })).forEach((function(x) {
            same.length < 8 && (seenIds[String(x.id)] = 1, same.push(x));
          }));
        }
        same.length < 6 && window.state.products.filter((function(x) {
          return !seenIds[String(x.id)] && String(x.id) !== String(pid) && _nn(x.name) !== _cn && !1 !== x.inStock;
        })).forEach((function(x) {
          same.length < 8 && (seenIds[String(x.id)] = 1, same.push(x));
        }));
        var picks = same.slice(0, 8), sec = document.getElementById("tdModalSimilarSection");
        picks.length ? (sec || ((sec = document.createElement("div")).id = "tdModalSimilarSection", 
        revBox.parentNode.insertBefore(sec, revBox.nextSibling), sec.addEventListener("click", (function(e) {
          var c = e.target && e.target.closest ? e.target.closest("[data-sim-pid]") : null;
          if (c && "function" == typeof window.openProductModal) {
            window.openProductModal(c.getAttribute("data-sim-pid"));
            var modalScroll = document.querySelector("#productModal .overflow-y-auto, #productModal > div");
            modalScroll && (modalScroll.scrollTop = 0);
          }
        }))), sec.style.display = "block", sec.innerHTML = '<div class="flex items-center justify-between mb-2.5"><span class="text-xs font-extrabold text-stone-800">✨ قد يعجبك أيضاً</span><span class="text-[11px] font-bold text-stone-400">' + picks.length + ' منتجات</span></div><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">' + picks.slice(0, 6).map((function(p) {
          var img = p.image || Array.isArray(p.images) && p.images[0] || "", disc = Number(p.discount || 0), usd = Number(p.priceUsd || 0) * (1 - disc / 100), priceTxt = "function" == typeof formatPrice ? formatPrice(usd, p) : "$" + usd.toFixed(0);
          return '<button type="button" class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right" data-sim-pid="' + esc(p.id) + '" style="width:100%;display:block;"><div class="pc-img-wrap"><img src="' + esc(window.tdThumbUrl(img, 400)) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" /></div><div style="padding:8px;"><div class="td-sim-title text-xs font-extrabold text-stone-800 truncate">' + esc(p.name) + '</div><div class="td-price-main mt-0.5">' + esc(priceTxt) + "</div></div></button>";
        })).join("") + "</div>") : sec && (sec.style.display = "none");
      }
    }
  }, "function" == typeof window.openProductModal && !window.__tdV88SimHooked) {
    window.__tdV88SimHooked = !0;
    var origO = window.openProductModal;
    window.openProductModal = function(pid) {
      var r = origO.apply(this, arguments);
      return "function" == typeof window.tdLoadProductReviews && window.tdLoadProductReviews(pid), 
      window.tdRenderModalSimilar(pid), r;
    };
  }
}(), function() {
  var HISTORY_KEY = "td_fs_search_hist_v1", esc = window.__esc || function(s) {
    return String(null == s ? "" : s).replace(/[&<>"']/g, (function(c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    }));
  }, POPULAR = [ "فساتين", "بيجاما", "طقم كابلز", "جاكيت", "عباية", "أحذية", "ساعات", "تخفيضات" ];
  function getHist() {
    try {
      return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    } catch (_) {
      return [];
    }
  }
  function addHist(q) {
    if (!((q = String(q || "").trim()).length < 2)) {
      var arr = getHist().filter((function(x) {
        return x !== q;
      }));
      arr.unshift(q);
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(arr.slice(0, 10)));
      } catch (_) {}
    }
  }
  function renderFullSearchBody(q) {
    var body = document.getElementById("tdFullSearchBody");
    if (body) {
      var query = String(q || "").trim(), prods = window.state && Array.isArray(window.state.products) ? window.state.products : [];
      if (query) {
        var ql = query.toLowerCase(), matched = prods.filter((function(p) {
          return -1 !== ((p.name || "") + " " + (p.category || "") + " " + (p.subCategory || "") + " " + (p.desc || "") + " " + (p.brand || "")).toLowerCase().indexOf(ql);
        }));
        if (matched.length || "function" != typeof window.__bilingualScoreText || (matched = prods.map((function(p) {
          var s = window.__bilingualScoreText([ p.name, p.brand, p.category, p.subCategory, p.desc, p.specs ].join(" "), query);
          return s > 0 ? {
            p: p,
            s: s
          } : null;
        })).filter(Boolean).sort((function(a, b) {
          return b.s - a.s;
        })).map((function(x) {
          return x.p;
        }))), !matched.length && "function" == typeof window.tdSmartSearchProducts) try {
          matched = window.tdSmartSearchProducts(query) || [];
        } catch (_) {}
        matched.length ? body.innerHTML = '<div class="text-xs font-extrabold text-stone-500 mb-2.5">النتائج (' + matched.length + ')</div><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">' + matched.slice(0, 30).map((function(p) {
          var img = p.image || Array.isArray(p.images) && p.images[0] || "", disc = Number(p.discount || 0), usd = Number(p.priceUsd || 0) * (1 - disc / 100), dp = "function" == typeof getDisplayPrice ? getDisplayPrice(usd, p) : {
            primary: "function" == typeof formatPrice ? formatPrice(usd, p) : "$" + usd.toFixed(0),
            secondary: ""
          };
          return '<button type="button" data-fs-pid="' + esc(p.id) + '" class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right"><div class="pc-img-wrap" style="height:155px;"><img src="' + esc(window.tdThumbUrl(img, 400)) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;" /></div><div style="padding:8px;"><div class="text-xs font-extrabold truncate">' + esc(p.name) + '</div><div class="td-price-main mt-0.5">' + esc(dp.primary) + (dp.secondary ? ' <span class="text-[10px] font-bold text-stone-400">' + esc(dp.secondary) + "</span>" : "") + "</div></div></button>";
        })).join("") + "</div>" : body.innerHTML = '<div class="text-center py-10 text-xs font-bold text-stone-400">لم نجد نتائج مطابقة لـ "' + esc(query) + '" — جرّب كلمة أخرى</div>';
      } else {
        var hist = getHist(), htmlOut = "";
        hist.length && (htmlOut += '<div class="flex items-center justify-between mb-2"><span class="text-xs font-extrabold">🕒 البحث الأخير</span><button type="button" id="tdFsClearHist" class="text-[11px] font-bold text-stone-400">مسح 🗑️</button></div>', 
        htmlOut += '<div class="flex flex-wrap gap-2 mb-4">' + hist.map((function(h) {
          return '<button type="button" data-fs-q="' + esc(h) + '" class="td-fs-chip px-3 py-1.5 rounded-full text-xs font-bold bg-stone-100 border border-stone-200">' + esc(h) + "</button>";
        })).join("") + "</div>");
        var catMap = {};
        prods.forEach((function(p) {
          var cat = String(p.category || "").trim();
          cat && "الكل" !== cat && (catMap[cat] || (catMap[cat] = {
            name: cat,
            count: 0,
            img: p.image || Array.isArray(p.images) && p.images[0] || ""
          }), catMap[cat].count++);
        }));
        var discoverList = Object.keys(catMap).map((function(k) {
          return catMap[k];
        })).slice(0, 6);
        POPULAR.forEach((function(t) {
          if (discoverList.length < 8 && !catMap[t]) {
            var hit = prods.find((function(p) {
              return -1 !== ((p.name || "") + " " + (p.category || "") + " " + (p.desc || "")).indexOf(t);
            }));
            hit && discoverList.push({
              name: t,
              count: prods.filter((function(p) {
                return -1 !== ((p.name || "") + " " + (p.category || "") + " " + (p.desc || "")).indexOf(t);
              })).length,
              img: hit.image || Array.isArray(hit.images) && hit.images[0] || ""
            });
          }
        })), discoverList.length && (htmlOut += '<div class="text-xs font-extrabold mb-2.5">✨ اكتشف المزيد</div>', 
        htmlOut += '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:18px;">' + discoverList.map((function(d) {
          return '<button type="button" data-fs-q="' + esc(d.name) + '" class="td-discover-tile"><div style="min-width:0;flex:1;"><div class="text-xs font-extrabold truncate">' + esc(d.name) + '</div><div class="text-[10.5px] font-bold text-stone-400 mt-0.5">' + d.count + " منتجات</div></div>" + (d.img ? '<img src="' + esc(d.img) + '" alt="' + esc(d.name) + '" loading="lazy" />' : "") + "</button>";
        })).join("") + "</div>");
        var picks = prods.slice(0, 6);
        picks.length && (htmlOut += '<div class="text-xs font-extrabold mb-2.5">✨ منتجات رائجة في TrendAB</div>', 
        htmlOut += '<div class="td-fs-picks-grid" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">' + picks.map((function(p) {
          var img = p.image || Array.isArray(p.images) && p.images[0] || "", disc = Number(p.discount || 0), usd = Number(p.priceUsd || 0) * (1 - disc / 100), dp = "function" == typeof getDisplayPrice ? getDisplayPrice(usd, p) : {
            primary: "function" == typeof formatPrice ? formatPrice(usd, p) : "$" + usd.toFixed(0),
            secondary: ""
          };
          return '<button type="button" data-fs-pid="' + esc(p.id) + '" class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right"><div class="pc-img-wrap"><img src="' + esc(window.tdThumbUrl(img, 400)) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 15%;" /></div><div style="padding:8px;"><div class="text-xs font-extrabold truncate">' + esc(p.name) + '</div><div class="td-price-main mt-0.5">' + esc(dp.primary) + (dp.secondary ? ' <span class="text-[10px] font-bold text-stone-400">' + esc(dp.secondary) + "</span>" : "") + "</div></div></button>";
        })).join("") + "</div>"), body.innerHTML = htmlOut;
        var clr = document.getElementById("tdFsClearHist");
        clr && (clr.onclick = function() {
          try {
            localStorage.removeItem(HISTORY_KEY);
          } catch (_) {}
          renderFullSearchBody("");
        });
      }
    }
  }
  window.tdOpenFullSearch = function() {
    var page = document.getElementById("tdFullSearchPage"), inp = document.getElementById("tdFullSearchInput");
    page && (page.classList.add("open"), document.body.style.overflow = "hidden", inp && (inp.value = document.getElementById("searchInput") && document.getElementById("searchInput").value || "", 
    renderFullSearchBody(inp.value), setTimeout((function() {
      try {
        inp.focus();
      } catch (_) {}
    }), 60)));
  }, window.tdCloseFullSearch = function() {
    var page = document.getElementById("tdFullSearchPage");
    page && page.classList.remove("open"), document.body.style.overflow = "";
  }, document.addEventListener("DOMContentLoaded", (function() {
    var mainInp = document.getElementById("searchInput");
    mainInp && mainInp.addEventListener("focus", (function(e) {
      window.innerWidth <= 900 && (e.preventDefault(), mainInp.blur(), window.tdOpenFullSearch());
    }));
    var backBtn = document.getElementById("tdFullSearchBack");
    backBtn && (backBtn.onclick = window.tdCloseFullSearch);
    var fsInp = document.getElementById("tdFullSearchInput"), fsGo = document.getElementById("tdFullSearchGo"), fsBody = document.getElementById("tdFullSearchBody");
    fsInp && (fsInp.addEventListener("input", (function() {
      renderFullSearchBody(fsInp.value);
    })), fsInp.addEventListener("keydown", (function(e) {
      "Enter" === e.key && (addHist(fsInp.value), renderFullSearchBody(fsInp.value));
    }))), fsGo && fsInp && (fsGo.onclick = function() {
      addHist(fsInp.value), renderFullSearchBody(fsInp.value);
    }), fsBody && fsBody.addEventListener("click", (function(e) {
      var qBtn = e.target && e.target.closest ? e.target.closest("[data-fs-q]") : null;
      if (qBtn && fsInp) {
        var qv = qBtn.getAttribute("data-fs-q");
        return fsInp.value = qv, addHist(qv), void renderFullSearchBody(qv);
      }
      var pBtn = e.target && e.target.closest ? e.target.closest("[data-fs-pid]") : null;
      pBtn && "function" == typeof window.openProductModal && (fsInp && fsInp.value.trim() && addHist(fsInp.value), 
      window.tdCloseFullSearch(), window.openProductModal(pBtn.getAttribute("data-fs-pid")));
    }));
  }));
}(), function() {
  if ("function" == typeof window.tdOpenFullSearch && !window.__tdV90BackHooked) {
    window.__tdV90BackHooked = !0;
    var origFS = window.tdOpenFullSearch;
    window.tdOpenFullSearch = function() {
      try {
        history.pushState({
          tdOverlay: "search"
        }, "");
      } catch (_) {}
      return origFS.apply(this, arguments);
    };
  }
  if ("function" == typeof window.openProductModal && !window.__tdV90ProdHooked) {
    window.__tdV90ProdHooked = !0;
    var origProd = window.openProductModal;
    window.openProductModal = function() {
      try {
        !function() {
          var modal = document.getElementById("productModal");
          if (modal) {
            var sheet = modal.firstElementChild;
            if (sheet && !document.getElementById("tdProdJumpTabs")) {
              var bar = document.createElement("div");
              bar.id = "tdProdJumpTabs", bar.innerHTML = '<button type="button" class="on" data-jump="top">المنتج</button><button type="button" data-jump="reviews">التقييمات</button><button type="button" data-jump="similar">قد يعجبك</button>', 
              sheet.insertBefore(bar, sheet.firstChild), bar.addEventListener("click", (function(e) {
                var btn = e.target && e.target.closest ? e.target.closest("[data-jump]") : null;
                if (btn) {
                  bar.querySelectorAll("button").forEach((function(b) {
                    b.classList.toggle("on", b === btn);
                  }));
                  var key = btn.getAttribute("data-jump");
                  if ("top" === key) sheet.scrollTo({
                    top: 0,
                    behavior: "smooth"
                  }); else if ("reviews" === key) {
                    var r = document.getElementById("tdReviewsBox");
                    r && r.scrollIntoView({
                      behavior: "smooth",
                      block: "start"
                    });
                  } else if ("similar" === key) {
                    var s = document.getElementById("tdModalSimilarSection");
                    s && s.scrollIntoView({
                      behavior: "smooth",
                      block: "start"
                    });
                  }
                }
              }));
            }
          }
        }();
      } catch (_) {}
      try {
        var pm = document.getElementById("productModal");
        pm && pm.classList.contains("hidden") && history.pushState({
          tdOverlay: "product"
        }, "");
      } catch (_) {}
      return origProd.apply(this, arguments);
    };
  }
  window.addEventListener("popstate", (function() {
    var fs = document.getElementById("tdFullSearchPage");
    if (fs && fs.classList.contains("open") && "function" == typeof window.tdCloseFullSearch) window.tdCloseFullSearch(); else {
      var pm = document.getElementById("productModal");
      pm && !pm.classList.contains("hidden") && "function" == typeof window.closeProductModal && window.closeProductModal();
    }
  }));
}(), function() {
  function syncModalCartPill() {
    var pill = document.getElementById("tdModalTopCartBtn");
    if (pill) {
      var qty = (window.state && Array.isArray(window.state.cart) ? window.state.cart : []).reduce((function(s, i) {
        return s + Number(i.qty || 1);
      }), 0), cnt = pill.querySelector(".td-mc-cnt");
      cnt && (cnt.textContent = String(qty), cnt.style.display = qty > 0 ? "flex" : "none");
    }
  }
  if ("function" == typeof window.openProductModal && !window.__tdV91Hooked) {
    window.__tdV91Hooked = !0;
    var prevO = window.openProductModal;
    window.openProductModal = function() {
      return function() {
        var shareBtn = document.getElementById("modalShareBtn");
        if (shareBtn && !document.getElementById("tdModalTopCartBtn")) {
          var btn = document.createElement("button");
          btn.id = "tdModalTopCartBtn", btn.type = "button", btn.setAttribute("aria-label", "السلة"), 
          btn.style.cssText = "position:relative;width:36px;height:36px;border-radius:99px;background:rgba(15,23,42,0.48);color:#fff;border:none;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;backdrop-filter:blur(4px);", 
          btn.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg><span class="td-mc-cnt" style="display:none;position:absolute;top:-4px;right:-4px;min-width:17px;height:17px;padding:0 4px;border-radius:99px;background:#DC2626;color:#fff;font-size:10px;font-weight:900;align-items:center;justify-content:center;">0</span>', 
          btn.onclick = function() {
            "function" == typeof window.closeProductModal && window.closeProductModal(), "function" == typeof switchTab && switchTab("cart");
          }, shareBtn.parentNode.insertBefore(btn, shareBtn), syncModalCartPill();
        }
      }(), syncModalCartPill(), prevO.apply(this, arguments);
    };
  }
  if ("function" == typeof window.updateBadges && !window.__tdV91BadgeHooked) {
    window.__tdV91BadgeHooked = !0;
    var prevB = window.updateBadges;
    window.updateBadges = function() {
      var r = prevB.apply(this, arguments);
      return syncModalCartPill(), r;
    };
  }
}(), function() {
  var TASTE_KEY = "td_taste_scores_v1";
  if (document.addEventListener("DOMContentLoaded", (function() {
    var homeInp = document.getElementById("searchInput");
    if (homeInp && homeInp.parentNode && !document.getElementById("tdHomeCamBtn")) {
      var cb = document.createElement("button");
      cb.id = "tdHomeCamBtn", cb.type = "button", cb.setAttribute("aria-label", "بحث بصورة من المعرض"), 
      cb.style.cssText = "position:absolute;left:14px;top:50%;transform:translateY(-50%);z-index:4;width:28px;height:28px;border-radius:99px;background:rgba(15,118,110,0.08);border:none;color:#0F766E;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;", 
      homeInp.style.paddingLeft = "48px", cb.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>', 
      cb.onclick = function(e) {
        e.stopPropagation(), "function" == typeof window.tdOpenVisualSearch && window.tdOpenVisualSearch();
      }, homeInp.parentNode.appendChild(cb);
    }
  })), "function" == typeof window.openProductModal && !window.__tdV92TasteHooked) {
    window.__tdV92TasteHooked = !0;
    var oOpen = window.openProductModal;
    window.openProductModal = function(pid) {
      try {
        var p = window.state && Array.isArray(window.state.products) ? window.state.products.find((function(x) {
          return String(x.id) === String(pid);
        })) : null;
        p && p.category && function(cat) {
          if (cat && "الكل" !== cat) {
            var t = function() {
              try {
                return JSON.parse(localStorage.getItem(TASTE_KEY) || "{}");
              } catch (_) {
                return {};
              }
            }();
            t[cat] = (Number(t[cat]) || 0) + 1;
            try {
              localStorage.setItem(TASTE_KEY, JSON.stringify(t));
            } catch (_) {}
          }
        }(p.category);
      } catch (_) {}
      return oOpen.apply(this, arguments);
    };
  }
  if ("function" == typeof window.tdHandlePromoBarClick && !window.__tdV92PromoHooked) {
    window.__tdV92PromoHooked = !0;
    var oPromo = window.tdHandlePromoBarClick;
    window.tdHandlePromoBarClick = function() {
      try {
        var cfg = window.state && window.state.storeConfig || {}, code = String(cfg.promoCouponCode || "").trim();
        code && navigator.clipboard && navigator.clipboard.writeText && (navigator.clipboard.writeText(code).catch((function() {})), 
        "function" == typeof showToast && showToast("✓ تم نسخ كود الخصم: " + code));
      } catch (_) {}
      return oPromo.apply(this, arguments);
    };
  }
}(), document.addEventListener("error", (function(e) {
  var el, rc, im = e.target;
  im && "IMG" === im.tagName && im.closest && im.closest(".pc-img-wrap, #modalGalleryWrap, #modalThumbsRow, .td-sim-card, .td-rv-card, .td-fs-card, .pc") && (!im.getAttribute("data-orig") || "2" === im.getAttribute("data-fb")) && (im.classList.add("td-img-hidden"), 
  im.setAttribute("data-td-retry-src", im.currentSrc || im.src || ""), im.closest("#modalGalleryWrap, #modalThumbsRow") && (el = im, 
  (rc = Number(el.getAttribute("data-td-rc") || 0)) < 2 && !1 !== navigator.onLine && (el.setAttribute("data-td-rc", String(rc + 1)), 
  setTimeout((function() {
    if (document.body.contains(el) && el.classList.contains("td-img-hidden")) {
      var rs = el.getAttribute("data-td-retry-src");
      rs && 0 !== rs.indexOf("data:") && (el.src = rs + (-1 === rs.indexOf("?") ? "?" : "&") + "_rt=" + Date.now());
    }
  }), 0 === rc ? 2800 : 7500))));
}), !0), document.addEventListener("load", (function(e) {
  var im = e.target;
  im && "IMG" === im.tagName && im.classList.contains("td-img-hidden") && im.classList.remove("td-img-hidden");
}), !0), window.addEventListener("online", (function() {
  document.querySelectorAll("img.td-img-hidden[data-td-retry-src]").forEach((function(im) {
    var s = im.getAttribute("data-td-retry-src");
    s && 0 !== s.indexOf("data:") && (im.src = s + (-1 === s.indexOf("?") ? "?" : "&") + "_r=" + Date.now());
  }));
})), window.tdOpenLightbox = function(src) {
  var m = document.getElementById("tdLightboxModal"), im = document.getElementById("tdLightboxImg"), sc = document.getElementById("tdLightboxScroll");
  m && im && src && (im.classList.remove("td-zoomed"), im.src = src, sc && (sc.scrollTop = 0, 
  sc.scrollLeft = 0), m.classList.remove("hidden"), m.style.display = "flex");
}, window.tdCloseLightbox = function() {
  var m = document.getElementById("tdLightboxModal");
  m && (m.classList.add("hidden"), m.style.display = "none");
}, window.tdToggleLightboxZoom = function() {
  var im = document.getElementById("tdLightboxImg"), sc = document.getElementById("tdLightboxScroll");
  if (im) {
    var zoomed = im.classList.toggle("td-zoomed");
    sc && (sc.style.alignItems = zoomed ? "flex-start" : "center");
  }
}, function() {
  var esc = window.__esc || function(s) {
    return String(null == s ? "" : s).replace(/[&<>"']/g, (function(c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    }));
  };
  if (window.tdRenderModalSimilar = function(pid) {
    var revBox = document.getElementById("tdReviewsBox") || document.getElementById("modalSpecsBox") || document.getElementById("modalDesc") || document.getElementById("tdModalStickyActions");
    if (revBox && window.state && Array.isArray(window.state.products)) {
      var cur = window.state.products.find((function(x) {
        return String(x.id) === String(pid);
      }));
      if (cur) {
        var _nn = function(s) {
          return String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
        }, _cn = _nn(cur.name), same = window.state.products.filter((function(x) {
          return String(x.id) !== String(pid) && _nn(x.name) !== _cn && (x.category === cur.category || cur.subCategory && x.subCategory === cur.subCategory);
        })), seenIds = {};
        if (same.forEach((function(x) {
          seenIds[String(x.id)] = 1;
        })), same.length < 6) {
          var curOrig = cur.origin || "local";
          window.state.products.filter((function(x) {
            return !seenIds[String(x.id)] && String(x.id) !== String(pid) && _nn(x.name) !== _cn && !1 !== x.inStock && (x.origin || "local") === curOrig;
          })).forEach((function(x) {
            same.length < 8 && (seenIds[String(x.id)] = 1, same.push(x));
          }));
        }
        same.length < 6 && window.state.products.filter((function(x) {
          return !seenIds[String(x.id)] && String(x.id) !== String(pid) && _nn(x.name) !== _cn && !1 !== x.inStock;
        })).forEach((function(x) {
          same.length < 8 && (seenIds[String(x.id)] = 1, same.push(x));
        }));
        var picks = same.slice(0, 8), sec = document.getElementById("tdModalSimilarSection");
        picks.length ? (sec || ((sec = document.createElement("div")).id = "tdModalSimilarSection", 
        revBox.parentNode.insertBefore(sec, revBox.nextSibling), sec.addEventListener("click", (function(e) {
          var c = e.target && e.target.closest ? e.target.closest("[data-sim-pid]") : null;
          if (c && "function" == typeof window.openProductModal) {
            window.openProductModal(c.getAttribute("data-sim-pid"));
            var modalScroll = document.querySelector("#productModal .overflow-y-auto, #productModal > div");
            modalScroll && (modalScroll.scrollTop = 0);
          }
        }))), sec.style.display = "block", sec.innerHTML = '<div class="flex items-center justify-between mb-2"><span class="text-xs font-extrabold text-stone-800">✨ قد يعجبك أيضاً</span><span class="text-[11px] font-bold text-stone-400">اسحب ←</span></div><div class="h-scroll pb-1" style="gap:8px;min-height:168px;transform:translateZ(0);-webkit-transform:translateZ(0);">' + picks.map((function(p) {
          var img = p.image || Array.isArray(p.images) && p.images[0] || "", disc = Number(p.discount || 0), usd = Number(p.priceUsd || 0) * (1 - disc / 100), priceTxt = "function" == typeof formatPrice ? formatPrice(usd, p) : "$" + usd.toFixed(0);
          return '<button type="button" class="td-sim-card" data-sim-pid="' + esc(p.id) + '"><img src="' + esc(window.tdThumbUrl(img, 240)) + '" alt="' + esc(p.name) + '" loading="eager" decoding="sync" /><div style="padding:6px 7px;"><div class="td-sim-title text-[11px] font-extrabold text-stone-800 truncate">' + esc(p.name) + '</div><div class="td-price-main mt-0.5">' + esc(priceTxt) + "</div></div></button>";
        })).join("") + "</div>") : sec && (sec.style.display = "none");
      }
    }
  }, "function" == typeof window.openProductModal && !window.__tdV88SimHooked) {
    window.__tdV88SimHooked = !0;
    var origO = window.openProductModal;
    window.openProductModal = function(pid) {
      var r = origO.apply(this, arguments);
      return window.tdRenderModalSimilar(pid), r;
    };
  }
}(), function() {
  var HISTORY_KEY = "td_fs_search_hist_v1", esc = window.__esc || function(s) {
    return String(null == s ? "" : s).replace(/[&<>"']/g, (function(c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    }));
  }, POPULAR = [ "فساتين", "بيجاما", "طقم كابلز", "جاكيت", "عباية", "أحذية", "ساعات", "تخفيضات" ];
  function getHist() {
    try {
      return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    } catch (_) {
      return [];
    }
  }
  function addHist(q) {
    if (!((q = String(q || "").trim()).length < 2)) {
      var arr = getHist().filter((function(x) {
        return x !== q;
      }));
      arr.unshift(q);
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(arr.slice(0, 10)));
      } catch (_) {}
    }
  }
  function renderFullSearchBody(q) {
    var body = document.getElementById("tdFullSearchBody");
    if (body) {
      var query = String(q || "").trim(), prods = window.state && Array.isArray(window.state.products) ? window.state.products : [];
      if (query) {
        var ql = query.toLowerCase(), matched = prods.filter((function(p) {
          return -1 !== ((p.name || "") + " " + (p.category || "") + " " + (p.subCategory || "") + " " + (p.desc || "") + " " + (p.brand || "")).toLowerCase().indexOf(ql);
        }));
        if (matched.length || "function" != typeof window.__bilingualScoreText || (matched = prods.map((function(p) {
          var s = window.__bilingualScoreText([ p.name, p.brand, p.category, p.subCategory, p.desc, p.specs ].join(" "), query);
          return s > 0 ? {
            p: p,
            s: s
          } : null;
        })).filter(Boolean).sort((function(a, b) {
          return b.s - a.s;
        })).map((function(x) {
          return x.p;
        }))), !matched.length && "function" == typeof window.tdSmartSearchProducts) try {
          matched = window.tdSmartSearchProducts(query) || [];
        } catch (_) {}
        matched.length ? body.innerHTML = '<div class="text-xs font-extrabold text-stone-500 mb-2.5">النتائج (' + matched.length + ')</div><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">' + matched.slice(0, 30).map((function(p) {
          var img = p.image || Array.isArray(p.images) && p.images[0] || "", disc = Number(p.discount || 0), usd = Number(p.priceUsd || 0) * (1 - disc / 100), dp = "function" == typeof getDisplayPrice ? getDisplayPrice(usd, p) : {
            primary: "function" == typeof formatPrice ? formatPrice(usd, p) : "$" + usd.toFixed(0),
            secondary: ""
          };
          return '<button type="button" data-fs-pid="' + esc(p.id) + '" class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right"><div class="pc-img-wrap" style="height:155px;"><img src="' + esc(window.tdThumbUrl(img, 400)) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;" /></div><div style="padding:8px;"><div class="text-xs font-extrabold truncate">' + esc(p.name) + '</div><div class="td-price-main mt-0.5">' + esc(dp.primary) + (dp.secondary ? ' <span class="text-[10px] font-bold text-stone-400">' + esc(dp.secondary) + "</span>" : "") + "</div></div></button>";
        })).join("") + "</div>" : body.innerHTML = '<div class="text-center py-10 text-xs font-bold text-stone-400">لم نجد نتائج مطابقة لـ "' + esc(query) + '" — جرّب كلمة أخرى</div>';
      } else {
        var hist = getHist(), htmlOut = "";
        hist.length && (htmlOut += '<div class="flex items-center justify-between mb-2"><span class="text-xs font-extrabold">🕒 البحث الأخير</span><button type="button" id="tdFsClearHist" class="text-[11px] font-bold text-stone-400">مسح 🗑️</button></div>', 
        htmlOut += '<div class="flex flex-wrap gap-2 mb-4">' + hist.map((function(h) {
          return '<button type="button" data-fs-q="' + esc(h) + '" class="td-fs-chip px-3 py-1.5 rounded-full text-xs font-bold bg-stone-100 border border-stone-200">' + esc(h) + "</button>";
        })).join("") + "</div>"), htmlOut += '<div class="text-xs font-extrabold mb-2">🔥 البحث الشائع</div>', 
        htmlOut += '<div class="flex flex-wrap gap-2 mb-5">' + POPULAR.map((function(t) {
          return '<button type="button" data-fs-q="' + esc(t) + '" class="td-fs-chip px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">' + esc(t) + "</button>";
        })).join("") + "</div>";
        var picks = prods.slice(0, 6);
        picks.length && (htmlOut += '<div class="text-xs font-extrabold mb-2.5">✨ منتجات رائجة في TrendAB</div>', 
        htmlOut += '<div class="td-fs-picks-grid" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">' + picks.map((function(p) {
          var img = p.image || Array.isArray(p.images) && p.images[0] || "", disc = Number(p.discount || 0), usd = Number(p.priceUsd || 0) * (1 - disc / 100), dp = "function" == typeof getDisplayPrice ? getDisplayPrice(usd, p) : {
            primary: "function" == typeof formatPrice ? formatPrice(usd, p) : "$" + usd.toFixed(0),
            secondary: ""
          };
          return '<button type="button" data-fs-pid="' + esc(p.id) + '" class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right"><div class="pc-img-wrap"><img src="' + esc(window.tdThumbUrl(img, 400)) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 15%;" /></div><div style="padding:8px;"><div class="text-xs font-extrabold truncate">' + esc(p.name) + '</div><div class="td-price-main mt-0.5">' + esc(dp.primary) + (dp.secondary ? ' <span class="text-[10px] font-bold text-stone-400">' + esc(dp.secondary) + "</span>" : "") + "</div></div></button>";
        })).join("") + "</div>"), body.innerHTML = htmlOut;
        var clr = document.getElementById("tdFsClearHist");
        clr && (clr.onclick = function() {
          try {
            localStorage.removeItem(HISTORY_KEY);
          } catch (_) {}
          renderFullSearchBody("");
        });
      }
    }
  }
  window.tdOpenFullSearch = function() {
    var page = document.getElementById("tdFullSearchPage"), inp = document.getElementById("tdFullSearchInput");
    page && (page.classList.add("open"), document.body.style.overflow = "hidden", inp && (inp.value = document.getElementById("searchInput") && document.getElementById("searchInput").value || "", 
    renderFullSearchBody(inp.value), setTimeout((function() {
      try {
        inp.focus();
      } catch (_) {}
    }), 60)));
  }, window.tdCloseFullSearch = function() {
    var page = document.getElementById("tdFullSearchPage");
    page && page.classList.remove("open"), document.body.style.overflow = "";
  }, document.addEventListener("DOMContentLoaded", (function() {
    var mainInp = document.getElementById("searchInput");
    mainInp && mainInp.addEventListener("focus", (function(e) {
      window.innerWidth <= 900 && (e.preventDefault(), mainInp.blur(), window.tdOpenFullSearch());
    }));
    var backBtn = document.getElementById("tdFullSearchBack");
    backBtn && (backBtn.onclick = window.tdCloseFullSearch);
    var fsInp = document.getElementById("tdFullSearchInput"), fsGo = document.getElementById("tdFullSearchGo"), fsBody = document.getElementById("tdFullSearchBody");
    fsInp && (fsInp.addEventListener("input", (function() {
      renderFullSearchBody(fsInp.value);
    })), fsInp.addEventListener("keydown", (function(e) {
      "Enter" === e.key && (addHist(fsInp.value), renderFullSearchBody(fsInp.value));
    }))), fsGo && fsInp && (fsGo.onclick = function() {
      addHist(fsInp.value), renderFullSearchBody(fsInp.value);
    }), fsBody && fsBody.addEventListener("click", (function(e) {
      var qBtn = e.target && e.target.closest ? e.target.closest("[data-fs-q]") : null;
      if (qBtn && fsInp) {
        var qv = qBtn.getAttribute("data-fs-q");
        return fsInp.value = qv, addHist(qv), void renderFullSearchBody(qv);
      }
      var pBtn = e.target && e.target.closest ? e.target.closest("[data-fs-pid]") : null;
      pBtn && "function" == typeof window.openProductModal && (fsInp && fsInp.value.trim() && addHist(fsInp.value), 
      window.tdCloseFullSearch(), window.openProductModal(pBtn.getAttribute("data-fs-pid")));
    }));
  }));
}(), function() {
  if ("function" == typeof window.tdOpenFullSearch && !window.__tdV90BackHooked) {
    window.__tdV90BackHooked = !0;
    var origFS = window.tdOpenFullSearch;
    window.tdOpenFullSearch = function() {
      try {
        history.pushState({
          tdOverlay: "search"
        }, "");
      } catch (_) {}
      return origFS.apply(this, arguments);
    };
  }
  if ("function" == typeof window.openProductModal && !window.__tdV90ProdHooked) {
    window.__tdV90ProdHooked = !0;
    var origProd = window.openProductModal;
    window.openProductModal = function() {
      try {
        !function() {
          var modal = document.getElementById("productModal");
          if (modal) {
            var sheet = modal.firstElementChild;
            if (sheet && !document.getElementById("tdProdJumpTabs")) {
              var bar = document.createElement("div");
              bar.id = "tdProdJumpTabs", bar.innerHTML = '<button type="button" class="on" data-jump="top">المنتج</button><button type="button" data-jump="reviews">التقييمات</button><button type="button" data-jump="similar">قد يعجبك</button>', 
              sheet.insertBefore(bar, sheet.firstChild), bar.addEventListener("click", (function(e) {
                var btn = e.target && e.target.closest ? e.target.closest("[data-jump]") : null;
                if (btn) {
                  bar.querySelectorAll("button").forEach((function(b) {
                    b.classList.toggle("on", b === btn);
                  }));
                  var key = btn.getAttribute("data-jump");
                  if ("top" === key) sheet.scrollTo({
                    top: 0,
                    behavior: "smooth"
                  }); else if ("reviews" === key) {
                    var r = document.getElementById("tdReviewsBox");
                    r && r.scrollIntoView({
                      behavior: "smooth",
                      block: "start"
                    });
                  } else if ("similar" === key) {
                    var s = document.getElementById("tdModalSimilarSection");
                    s && s.scrollIntoView({
                      behavior: "smooth",
                      block: "start"
                    });
                  }
                }
              }));
            }
          }
        }();
      } catch (_) {}
      try {
        var pm = document.getElementById("productModal");
        pm && pm.classList.contains("hidden") && history.pushState({
          tdOverlay: "product"
        }, "");
      } catch (_) {}
      return origProd.apply(this, arguments);
    };
  }
  window.addEventListener("popstate", (function() {
    var fs = document.getElementById("tdFullSearchPage");
    if (fs && fs.classList.contains("open") && "function" == typeof window.tdCloseFullSearch) window.tdCloseFullSearch(); else {
      var pm = document.getElementById("productModal");
      pm && !pm.classList.contains("hidden") && "function" == typeof window.closeProductModal && window.closeProductModal();
    }
  }));
}(), function() {
  function syncModalCartPill() {
    var pill = document.getElementById("tdModalTopCartBtn");
    if (pill) {
      var qty = (window.state && Array.isArray(window.state.cart) ? window.state.cart : []).reduce((function(s, i) {
        return s + Number(i.qty || 1);
      }), 0), cnt = pill.querySelector(".td-mc-cnt");
      cnt && (cnt.textContent = String(qty), cnt.style.display = qty > 0 ? "flex" : "none");
    }
  }
  if ("function" == typeof window.openProductModal && !window.__tdV91Hooked) {
    window.__tdV91Hooked = !0;
    var prevO = window.openProductModal;
    window.openProductModal = function() {
      return function() {
        var shareBtn = document.getElementById("modalShareBtn");
        if (shareBtn && !document.getElementById("tdModalTopCartBtn")) {
          var btn = document.createElement("button");
          btn.id = "tdModalTopCartBtn", btn.type = "button", btn.setAttribute("aria-label", "السلة"), 
          btn.style.cssText = "position:relative;width:36px;height:36px;border-radius:99px;background:rgba(15,23,42,0.48);color:#fff;border:none;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;backdrop-filter:blur(4px);", 
          btn.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg><span class="td-mc-cnt" style="display:none;position:absolute;top:-4px;right:-4px;min-width:17px;height:17px;padding:0 4px;border-radius:99px;background:#DC2626;color:#fff;font-size:10px;font-weight:900;align-items:center;justify-content:center;">0</span>', 
          btn.onclick = function() {
            "function" == typeof window.closeProductModal && window.closeProductModal(), "function" == typeof switchTab && switchTab("cart");
          }, shareBtn.parentNode.insertBefore(btn, shareBtn), syncModalCartPill();
        }
      }(), syncModalCartPill(), prevO.apply(this, arguments);
    };
  }
  if ("function" == typeof window.updateBadges && !window.__tdV91BadgeHooked) {
    window.__tdV91BadgeHooked = !0;
    var prevB = window.updateBadges;
    window.updateBadges = function() {
      var r = prevB.apply(this, arguments);
      return syncModalCartPill(), r;
    };
  }
}(), function() {
  var TASTE_KEY = "td_taste_scores_v1";
  if (document.addEventListener("DOMContentLoaded", (function() {
    var homeInp = document.getElementById("searchInput");
    if (homeInp && homeInp.parentNode && !document.getElementById("tdHomeCamBtn")) {
      var cb = document.createElement("button");
      cb.id = "tdHomeCamBtn", cb.type = "button", cb.setAttribute("aria-label", "بحث بصورة من المعرض"), 
      cb.style.cssText = "position:absolute;left:14px;top:50%;transform:translateY(-50%);z-index:4;width:28px;height:28px;border-radius:99px;background:rgba(15,118,110,0.08);border:none;color:#0F766E;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;", 
      homeInp.style.paddingLeft = "48px", cb.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>', 
      cb.onclick = function(e) {
        e.stopPropagation(), "function" == typeof window.tdOpenVisualSearch && window.tdOpenVisualSearch();
      }, homeInp.parentNode.appendChild(cb);
    }
  })), "function" == typeof window.openProductModal && !window.__tdV92TasteHooked) {
    window.__tdV92TasteHooked = !0;
    var oOpen = window.openProductModal;
    window.openProductModal = function(pid) {
      try {
        var p = window.state && Array.isArray(window.state.products) ? window.state.products.find((function(x) {
          return String(x.id) === String(pid);
        })) : null;
        p && p.category && function(cat) {
          if (cat && "الكل" !== cat) {
            var t = function() {
              try {
                return JSON.parse(localStorage.getItem(TASTE_KEY) || "{}");
              } catch (_) {
                return {};
              }
            }();
            t[cat] = (Number(t[cat]) || 0) + 1;
            try {
              localStorage.setItem(TASTE_KEY, JSON.stringify(t));
            } catch (_) {}
          }
        }(p.category);
      } catch (_) {}
      return oOpen.apply(this, arguments);
    };
  }
  if ("function" == typeof window.tdHandlePromoBarClick && !window.__tdV92PromoHooked) {
    window.__tdV92PromoHooked = !0;
    var oPromo = window.tdHandlePromoBarClick;
    window.tdHandlePromoBarClick = function() {
      try {
        var cfg = window.state && window.state.storeConfig || {}, code = String(cfg.promoCouponCode || "").trim();
        code && navigator.clipboard && navigator.clipboard.writeText && (navigator.clipboard.writeText(code).catch((function() {})), 
        "function" == typeof showToast && showToast("✓ تم نسخ كود الخصم: " + code));
      } catch (_) {}
      return oPromo.apply(this, arguments);
    };
  }
}(), document.addEventListener("error", (function(e) {
  var im = e.target;
  im && "IMG" === im.tagName && im.closest && im.closest(".pc-img-wrap, #modalGalleryWrap, .td-sim-card, .td-rv-card, .td-fs-card, .pc") && (im.classList.add("td-img-hidden"), 
  im.setAttribute("data-td-retry-src", im.currentSrc || im.src || ""));
}), !0), document.addEventListener("load", (function(e) {
  var im = e.target;
  im && "IMG" === im.tagName && im.classList.contains("td-img-hidden") && im.classList.remove("td-img-hidden");
}), !0), window.addEventListener("online", (function() {
  document.querySelectorAll("img.td-img-hidden[data-td-retry-src]").forEach((function(im) {
    var s = im.getAttribute("data-td-retry-src");
    s && 0 !== s.indexOf("data:") && (im.src = s + (-1 === s.indexOf("?") ? "?" : "&") + "_r=" + Date.now());
  }));
})), window.tdOpenLightbox = function(src) {
  var m = document.getElementById("tdLightboxModal"), im = document.getElementById("tdLightboxImg"), sc = document.getElementById("tdLightboxScroll");
  m && im && src && (im.classList.remove("td-zoomed"), im.src = src, sc && (sc.scrollTop = 0, 
  sc.scrollLeft = 0), m.classList.remove("hidden"), m.style.display = "flex");
}, window.tdCloseLightbox = function() {
  var m = document.getElementById("tdLightboxModal");
  m && (m.classList.add("hidden"), m.style.display = "none");
}, window.tdToggleLightboxZoom = function() {
  var im = document.getElementById("tdLightboxImg"), sc = document.getElementById("tdLightboxScroll");
  if (im) {
    var zoomed = im.classList.toggle("td-zoomed");
    sc && (sc.style.alignItems = zoomed ? "flex-start" : "center");
  }
}, window.__tdLegacyOpenVisualSearch = function() {
  var m = document.getElementById("tdVisualSearchModal");
  m && (m.style.display = "flex");
}, window.tdCloseVisualSearch = function() {
  var m = document.getElementById("tdVisualSearchModal");
  m && (m.style.display = "none");
}, document.addEventListener("DOMContentLoaded", (function() {
  var cb = document.getElementById("tdHomeCamBtn"), homeInp = document.getElementById("searchInput");
  cb && homeInp && (cb.style.cssText = "position:absolute;left:8px;top:50%;transform:translateY(-50%);z-index:4;width:30px;height:30px;border-radius:99px;background:rgba(15,118,110,0.09);border:none;color:#0F766E;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;", 
  homeInp.style.paddingLeft = "44px");
  var vsFile = null, vsCompressed = "", fInp = document.getElementById("tdVsFileInput");
  fInp && (fInp.__tdOldOnchange = function() {
    var file = fInp.files && fInp.files[0];
    if (file) {
      vsFile = file;
      var reader = new FileReader;
      reader.onload = function(ev) {
        !function(dataUrl, cb) {
          var img = new Image;
          img.onload = function() {
            var w = img.width, h = img.height;
            (w > 720 || h > 720) && (w >= h ? (h = Math.round(720 * h / w), w = 720) : (w = Math.round(720 * w / h), 
            h = 720));
            var c = document.createElement("canvas");
            c.width = w, c.height = h, c.getContext("2d").drawImage(img, 0, 0, w, h), cb(c.toDataURL("image/jpeg", .76));
          }, img.onerror = function() {
            cb(dataUrl);
          }, img.src = dataUrl;
        }(String(ev && ev.target && ev.target.result || ""), (function(out) {
          vsCompressed = out;
          var pw = document.getElementById("tdVsPreviewWrap"), pi = document.getElementById("tdVsPreviewImg");
          pi && (pi.src = vsCompressed), pw && (pw.style.display = "flex");
        }));
      }, reader.readAsDataURL(file);
    }
  });
  var chatBtn = document.getElementById("tdVsSendChatBtn");
  chatBtn && (chatBtn.onclick = function() {
    if (vsCompressed) {
      var note = (document.getElementById("tdVsNote") && document.getElementById("tdVsNote").value || "").trim(), msgTxt = "📷 طلب توفير / استفسار عن موديل بالصورة" + (note ? "\n📝 " + note : ""), newMsg = {
        id: "m_" + Date.now(),
        sender: "customer",
        text: msgTxt,
        image: vsCompressed,
        time: (new Date).toLocaleTimeString("ar-SY", {
          hour: "2-digit",
          minute: "2-digit"
        })
      };
      window.state && Array.isArray(window.state.messages) && (window.state.messages.push(newMsg), 
      "function" == typeof pushMessageToCloud && pushMessageToCloud(newMsg), "function" == typeof saveState && saveState(), 
      "function" == typeof updateBadges && updateBadges(), "function" == typeof renderMessages && renderMessages()), 
      window.tdCloseVisualSearch(), "function" == typeof switchTab && switchTab("messages"), 
      "function" == typeof showToast && showToast("✓ تم إرسال الصورة للإدارة في الدردشة");
    } else "function" == typeof showToast && showToast("اختر صورة أولاً");
  });
  var waBtn = document.getElementById("tdVsSendWaBtn");
  waBtn && (waBtn.onclick = async function() {
    var note = (document.getElementById("tdVsNote") && document.getElementById("tdVsNote").value || "").trim(), txt = "مرحباً TrendAB، أود الاستفسار عن توفر هذا الموديل بالصورة" + (note ? ": " + note : "");
    if (vsFile && navigator.canShare && navigator.canShare({
      files: [ vsFile ]
    })) try {
      return window.tdCloseVisualSearch(), void await navigator.share({
        files: [ vsFile ],
        title: "TrendAB",
        text: txt
      });
    } catch (_) {}
    var num = window.state && window.state.whatsappNumber ? String(window.state.whatsappNumber).replace(/\D/g, "").replace(/^09/, "9639") : "963900000000";
    window.tdCloseVisualSearch(), window.open("https://wa.me/" + num + "?text=" + encodeURIComponent(txt), "_blank");
  });
})), function() {
  var esc = window.__esc || function(s) {
    return String(null == s ? "" : s).replace(/[&<>"']/g, (function(c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    }));
  };
  function syncUniCart() {
    var b = document.getElementById("tdUniCartBadge");
    if (b) {
      var qty = (window.state && Array.isArray(window.state.cart) ? window.state.cart : []).reduce((function(s, i) {
        return s + Number(i.qty || 1);
      }), 0);
      b.textContent = String(qty), b.style.display = qty > 0 ? "flex" : "none";
    }
  }
  if ("function" == typeof window.openProductModal && !window.__tdV97ProdHook) {
    window.__tdV97ProdHook = !0;
    var oP = window.openProductModal;
    window.openProductModal = function() {
      var res = oP.apply(this, arguments);
      try {
        !function() {
          var modal = document.getElementById("productModal");
          if (modal) {
            var sheet = modal.firstElementChild;
            if (sheet) {
              modal.querySelectorAll(".td-hide-old-topbar").forEach((function(el) {
                el.style.display = "none";
              }));
              var oldClose = document.getElementById("closeModalBtn");
              oldClose && (oldClose.style.display = "none", oldClose.parentNode && oldClose.parentNode !== sheet && (oldClose.parentNode.style.display = "none"));
              var oldShare = document.getElementById("modalShareBtn");
              oldShare && (oldShare.style.display = "none");
              var oldCart = document.getElementById("tdModalTopCartBtn");
              oldCart && (oldCart.style.display = "none");
              var hdr = document.getElementById("tdProdTopHeader");
              if (!hdr) {
                function scrollSheetToEl(el) {
                  if (el) {
                    var sRect = sheet.getBoundingClientRect(), eRect = el.getBoundingClientRect(), targetTop = sheet.scrollTop + (eRect.top - sRect.top) - 56;
                    sheet.scrollTo({
                      top: Math.max(0, targetTop),
                      behavior: "smooth"
                    });
                  }
                }
                (hdr = document.createElement("div")).id = "tdProdTopHeader", hdr.innerHTML = '<button type="button" id="tdUniCloseBtn" aria-label="رجوع" style="width:34px;height:34px;border-radius:99px;background:rgba(148,163,184,0.14);border:none;font-size:17px;font-weight:900;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;">✕</button><div class="td-hdr-tabs"><button type="button" class="on" data-ujump="top">المنتج</button><button type="button" data-ujump="reviews">التقييمات</button><button type="button" data-ujump="similar">قد يعجبك</button></div><div style="display:flex;align-items:center;gap:6px;flex-shrink:0;"><button type="button" id="tdUniCartBtn" aria-label="السلة" style="position:relative;width:34px;height:34px;border-radius:99px;background:rgba(148,163,184,0.14);border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg><span id="tdUniCartBadge" style="display:none;position:absolute;top:-3px;right:-3px;min-width:16px;height:16px;padding:0 4px;border-radius:99px;background:#DC2626;color:#fff;font-size:10px;font-weight:900;align-items:center;justify-content:center;">0</span></button><button type="button" id="tdUniShareBtn" aria-label="مشاركة" style="width:34px;height:34px;border-radius:99px;background:rgba(148,163,184,0.14);border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg></button></div>', 
                sheet.insertBefore(hdr, sheet.firstChild), document.getElementById("tdUniCloseBtn").onclick = function() {
                  var c = document.getElementById("closeModalBtn");
                  c ? c.click() : "function" == typeof window.closeProductModal && window.closeProductModal();
                }, document.getElementById("tdUniCartBtn").onclick = function() {
                  "function" == typeof window.closeProductModal && window.closeProductModal(), "function" == typeof switchTab && switchTab("cart");
                }, document.getElementById("tdUniShareBtn").onclick = function() {
                  var sBtn = document.getElementById("modalShareBtn");
                  sBtn && "function" == typeof sBtn.onclick ? sBtn.onclick() : sBtn && sBtn.click();
                }, hdr.querySelectorAll("[data-ujump]").forEach((function(b) {
                  b.onclick = function() {
                    hdr.querySelectorAll("[data-ujump]").forEach((function(x) {
                      x.classList.toggle("on", x === b);
                    }));
                    var k = b.getAttribute("data-ujump");
                    "top" === k ? sheet.scrollTo({
                      top: 0,
                      behavior: "smooth"
                    }) : "reviews" === k ? scrollSheetToEl(document.getElementById("tdReviewsBox")) : "similar" === k && scrollSheetToEl(document.getElementById("tdModalSimilarSection"));
                  };
                })), sheet.__tdScrollTabSync || (sheet.__tdScrollTabSync = !0, sheet.addEventListener("scroll", (function() {
                  var sTop = sheet.scrollTop, sRect = sheet.getBoundingClientRect(), rv = document.getElementById("tdReviewsBox"), sm = document.getElementById("tdModalSimilarSection"), active = "top", atBottom = sheet.scrollTop + sheet.clientHeight >= sheet.scrollHeight - 36;
                  sm && "none" !== sm.style.display && (atBottom || sm.getBoundingClientRect().top - sRect.top <= 180) ? active = "similar" : rv && "none" !== rv.style.display && rv.getBoundingClientRect().top - sRect.top <= 180 ? active = "reviews" : sTop < 100 && (active = "top"), 
                  hdr.querySelectorAll("[data-ujump]").forEach((function(x) {
                    x.classList.toggle("on", x.getAttribute("data-ujump") === active);
                  }));
                }), {
                  passive: !0
                }));
              }
              hdr.querySelectorAll("[data-ujump]").forEach((function(x) {
                x.classList.toggle("on", "top" === x.getAttribute("data-ujump"));
              })), sheet.scrollTop = 0;
            }
          }
        }(), syncUniCart();
      } catch (_) {}
      return res;
    };
  }
  if ("function" == typeof window.updateBadges && !window.__tdV97BadgeHook) {
    window.__tdV97BadgeHook = !0;
    var oB = window.updateBadges;
    window.updateBadges = function() {
      var r = oB.apply(this, arguments);
      return syncUniCart(), r;
    };
  }
  !function() {
    var lb = document.getElementById("tdLightboxModal"), im = document.getElementById("tdLightboxImg");
    if (lb && im) {
      var scale = 1, tx = 0, ty = 0, startDist = 0, startScale = 1, panX = 0, panY = 0, isPan = !1, lastTap = 0;
      window.tdToggleLightboxZoom = function() {
        scale > 1.05 ? (scale = 1, tx = 0, ty = 0) : (scale = 2.2, tx = 0, ty = 0), applyTf(!0);
      };
      var oOpenLb = window.tdOpenLightbox;
      window.tdOpenLightbox = function(src) {
        return scale = 1, tx = 0, ty = 0, applyTf(!1), oOpenLb ? oOpenLb(src) : null;
      }, lb.addEventListener("touchstart", (function(e) {
        if (e.target === im) if (2 === e.touches.length) {
          isPan = !1;
          var dx = e.touches[0].clientX - e.touches[1].clientX, dy = e.touches[0].clientY - e.touches[1].clientY;
          startDist = Math.hypot(dx, dy) || 1, startScale = scale;
        } else if (1 === e.touches.length) {
          var now = Date.now();
          if (now - lastTap < 260) return window.tdToggleLightboxZoom(), void (lastTap = 0);
          lastTap = now, scale > 1.05 && (isPan = !0, panX = e.touches[0].clientX - tx, panY = e.touches[0].clientY - ty);
        }
      }), {
        passive: !0
      }), lb.addEventListener("touchmove", (function(e) {
        if (e.target === im) if (2 === e.touches.length) {
          e.cancelable && e.preventDefault();
          var dx = e.touches[0].clientX - e.touches[1].clientX, dy = e.touches[0].clientY - e.touches[1].clientY, dist = Math.hypot(dx, dy) || 1;
          (scale = Math.max(1, Math.min(3.5, startScale * (dist / startDist)))) <= 1.02 && (tx = 0, 
          ty = 0), applyTf(!1);
        } else 1 === e.touches.length && isPan && scale > 1.05 && (e.cancelable && e.preventDefault(), 
        tx = e.touches[0].clientX - panX, ty = e.touches[0].clientY - panY, applyTf(!1));
      }), {
        passive: !1
      }), lb.addEventListener("touchend", (function() {
        isPan = !1;
      }), {
        passive: !0
      });
    }
    function applyTf(smooth) {
      im.style.transition = smooth ? "transform .2s ease" : "none", im.style.transform = "translate3d(" + tx + "px," + ty + "px,0) scale(" + scale + ")";
    }
  }();
  var VS_HIST_KEY = "td_vs_history_v1", latestImgData = "", vsCompressed = "", vsActiveRegions = [], vsActiveRegionIdx = 0, vsActiveRanked = [], vsActiveSort = "best", vsSearchToken = 0;
  function getVsHistory() {
    try {
      return JSON.parse(localStorage.getItem(VS_HIST_KEY) || "[]");
    } catch (_) {
      return [];
    }
  }
  function renderVsHistory() {
    var wrap = document.getElementById("tdVsHistoryWrap"), row = document.getElementById("tdVsHistoryRow");
    if (wrap && row) {
      var list = getVsHistory();
      list.length ? (wrap.style.display = "flex", row.innerHTML = list.map((function(src, idx) {
        return '<button type="button" data-vs-hist="' + idx + '" style="width:52px;height:52px;border-radius:12px;overflow:hidden;border:1.5px solid rgba(255,255,255,0.22);flex-shrink:0;padding:0;background:#1f2937;cursor:pointer;"><img src="' + src + '" alt="" style="width:100%;height:100%;object-fit:cover;display:block;" /></button>';
      })).join("")) : wrap.style.display = "none";
    }
  }
  function resetVisualSearchInputs() {
    var f1 = document.getElementById("tdVsFileInput");
    f1 && (f1.value = "");
  }
  function compressImg(dataUrl, maxDim, cb) {
    var img = new Image;
    img.onload = function() {
      var w = img.width, h = img.height;
      (w > maxDim || h > maxDim) && (w >= h ? (h = Math.round(h * maxDim / w), w = maxDim) : (w = Math.round(w * maxDim / h), 
      h = maxDim));
      var c = document.createElement("canvas");
      c.width = w, c.height = h, c.getContext("2d").drawImage(img, 0, 0, w, h), cb(c.toDataURL("image/jpeg", .78), img);
    }, img.onerror = function() {
      cb(dataUrl, null);
    }, img.src = dataUrl;
  }
  function extractVisualSig(canvasOrImg, rx, ry, rw, rh) {
    var S = 36, c = document.createElement("canvas");
    c.width = S, c.height = S;
    var ctx = c.getContext("2d"), W = canvasOrImg.width || 36, H = canvasOrImg.height || 36, sx = Math.max(0, Math.round(W * rx)), sy = Math.max(0, Math.round(H * ry)), sw = Math.max(8, Math.min(W - sx, Math.round(W * rw))), sh = Math.max(8, Math.min(H - sy, Math.round(H * rh)));
    ctx.drawImage(canvasOrImg, sx, sy, sw, sh, 0, 0, S, S);
    for (var d = ctx.getImageData(0, 0, S, S).data, grid = new Array(48), gCnt = new Array(16), i = 0; i < 48; i++) grid[i] = 0;
    for (var i2 = 0; i2 < 16; i2++) gCnt[i2] = 0;
    for (var lumGrid = new Array(36), lCnt = new Array(36), i3 = 0; i3 < 36; i3++) lumGrid[i3] = 0, 
    lCnt[i3] = 0;
    for (var hist = new Array(24), i4 = 0; i4 < 24; i4++) hist[i4] = 0;
    for (var hTotal = 0, lumArr = new Float32Array(S * S), y = 0; y < S; y++) for (var gy4 = Math.min(3, Math.floor(y / 9)), gy6 = Math.min(5, Math.floor(y / 6)), x = 0; x < S; x++) {
      var gx4 = Math.min(3, Math.floor(x / 9)), gx6 = Math.min(5, Math.floor(x / 6)), p = 4 * (y * S + x), r = d[p], g = d[p + 1], b = d[p + 2], lum = (.299 * r + .587 * g + .114 * b) / 255;
      lumArr[y * S + x] = lum;
      var c4 = 4 * gy4 + gx4;
      grid[3 * c4] += r, grid[3 * c4 + 1] += g, grid[3 * c4 + 2] += b, gCnt[c4]++;
      var c6 = 6 * gy6 + gx6;
      if (lumGrid[c6] += lum, lCnt[c6]++, !(r > 240 && g > 240 && b > 240 || r < 16 && g < 16 && b < 16)) {
        hTotal++;
        var mx = Math.max(r, g, b), diff = mx - Math.min(r, g, b);
        if (diff < 20 || (mx > 0 ? diff / mx : 0) < .14) hist[18 + Math.min(5, Math.floor(6 * lum))]++; else {
          var hue = 0;
          hue = (60 * (hue = mx === r ? (g - b) / diff % 6 : mx === g ? (b - r) / diff + 2 : (r - g) / diff + 4) + 360) % 360, 
          hist[Math.min(17, Math.floor(hue / 20))]++;
        }
      }
    }
    for (var edgeGrid = new Array(36), i5 = 0; i5 < 36; i5++) edgeGrid[i5] = 0;
    for (var ey = 1; ey < 35; ey++) for (var egy = Math.min(5, Math.floor(ey / 6)), ex = 1; ex < 35; ex++) {
      var egx = Math.min(5, Math.floor(ex / 6)), idx = ey * S + ex, gxVal = Math.abs(lumArr[idx + 1] - lumArr[idx - 1]), gyVal = Math.abs(lumArr[idx + S] - lumArr[idx - S]);
      edgeGrid[6 * egy + egx] += gxVal + gyVal;
    }
    for (var k = 0; k < 16; k++) {
      var cnt = gCnt[k] || 1;
      grid[3 * k] /= 255 * cnt, grid[3 * k + 1] /= 255 * cnt, grid[3 * k + 2] /= 255 * cnt;
    }
    for (var k6 = 0; k6 < 36; k6++) {
      var cnt6 = lCnt[k6] || 1;
      lumGrid[k6] /= cnt6, edgeGrid[k6] = Math.min(1, edgeGrid[k6] / (.7 * cnt6));
    }
    if (hTotal > 0) for (var m = 0; m < 24; m++) hist[m] /= hTotal;
    return {
      grid: grid,
      hist: hist,
      lum: lumGrid,
      edge: edgeGrid
    };
  }
  function sigDistance(a, b) {
    if (!a || !b) return 999;
    for (var gDist = 0, i = 0; i < 48; i++) {
      var d1 = a.grid[i] - b.grid[i];
      gDist += d1 * d1;
    }
    gDist = Math.sqrt(gDist / 48);
    for (var hDist = 0, j = 0; j < 24; j++) hDist += Math.abs(a.hist[j] - b.hist[j]);
    hDist /= 2;
    for (var eDist = 0, e = 0; e < 36; e++) {
      var dl = a.lum[e] - b.lum[e], de = a.edge[e] - b.edge[e];
      eDist += dl * dl * .55 + de * de * .45;
    }
    return .36 * gDist + .42 * hDist + .22 * Math.sqrt(eDist / 36);
  }
  function loadUrlSig(url, cb) {
    if (!url) return cb(null);
    if (window.__tdImgSigCache[url]) return cb(window.__tdImgSigCache[url]);
    var done = !1, timer = setTimeout((function() {
      done || (done = !0, cb(null));
    }), 2400);
    function finish(sig) {
      done || (done = !0, clearTimeout(timer), sig && (window.__tdImgSigCache[url] = sig), 
      cb(sig));
    }
    var proxyUrl = "https://wsrv.nl/?url=" + encodeURIComponent(url.replace(/^https?:\/\//, "")) + "&w=64&h=64&fit=contain&output=webp", im = new Image;
    im.crossOrigin = "anonymous", im.onload = function() {
      try {
        finish(extractVisualSig(im, .04, .04, .92, .92));
      } catch (_) {
        finish(null);
      }
    }, im.onerror = function() {
      var im2 = new Image;
      im2.crossOrigin = "anonymous", im2.onload = function() {
        try {
          finish(extractVisualSig(im2, .04, .04, .92, .92));
        } catch (_) {
          finish(null);
        }
      }, im2.onerror = function() {
        finish(null);
      }, im2.src = url;
    }, im.src = proxyUrl;
  }
  function getProductImageUrls(p) {
    var urls = [];
    function pushU(u) {
      u && "string" == typeof u && -1 === urls.indexOf(u) && urls.push(u);
    }
    return pushU(p.image), Array.isArray(p.images) && p.images.forEach(pushU), Array.isArray(p.colors) && p.colors.forEach((function(c) {
      c && c.image && pushU(c.image);
    })), urls.slice(0, 4);
  }
  function rankByRegion(regionSig, prods, cb) {
    var scored = new Array(prods.length), idx = 0, active = 0;
    !function next() {
      if (idx >= prods.length && 0 === active) return scored.sort((function(a, b) {
        return a.dist - b.dist;
      })), cb(scored);
      for (;active < 6 && idx < prods.length; ) !function(i) {
        active++;
        var p = prods[i], urls = getProductImageUrls(p);
        if (!urls.length) return scored[i] = {
          prod: p,
          dist: .92,
          hasSig: !1,
          origIdx: i
        }, active--, next();
        var rem = urls.length, bestD = .92, gotAny = !1;
        urls.forEach((function(u) {
          loadUrlSig(u, (function(sig) {
            if (sig && regionSig) {
              gotAny = !0;
              var d = sigDistance(regionSig, sig);
              d < bestD && (bestD = d);
            }
            0 == --rem && (scored[i] = {
              prod: p,
              dist: bestD,
              hasSig: gotAny,
              origIdx: i
            }, active--, next());
          }));
        }));
      }(idx++);
    }();
  }
  function renderVsRegions() {
    var row = document.getElementById("tdVsRegionsRow");
    row && (row.innerHTML = vsActiveRegions.map((function(rg, i) {
      return '<button type="button" data-vs-reg="' + i + '" class="td-vs-region-btn' + (i === vsActiveRegionIdx ? " on" : "") + '" title="' + esc(rg.label) + '"><img src="' + rg.thumb + '" alt="' + esc(rg.label) + '" /></button>';
    })).join(""));
  }
  function renderVsResultsGrid() {
    var body = document.getElementById("tdVsPageBody");
    if (body) if (vsActiveRanked.length) {
      var sorted = vsActiveRanked.slice();
      "price_asc" === vsActiveSort ? sorted.sort((function(a, b) {
        return Number(a.prod.priceUsd || 0) * (1 - Number(a.prod.discount || 0) / 100) - Number(b.prod.priceUsd || 0) * (1 - Number(b.prod.discount || 0) / 100);
      })) : "price_desc" === vsActiveSort ? sorted.sort((function(a, b) {
        var pa = Number(a.prod.priceUsd || 0) * (1 - Number(a.prod.discount || 0) / 100);
        return Number(b.prod.priceUsd || 0) * (1 - Number(b.prod.discount || 0) / 100) - pa;
      })) : "new" === vsActiveSort && sorted.sort((function(a, b) {
        return a.origIdx - b.origIdx;
      }));
      var picks = sorted.slice(0, 16), bestDist = vsActiveRanked[0] ? vsActiveRanked[0].dist : 1, _lsWish = [];
      try {
        _lsWish = JSON.parse(localStorage.getItem("bushra_wishlist_v1") || "[]");
      } catch (_) {}
      var wishSet = new Set([].concat(Array.isArray(_lsWish) ? _lsWish : [], window.state && Array.isArray(window.state.wishlist) ? window.state.wishlist : []).map(String)), lowMatchNote = "best" === vsActiveSort && bestDist > .33 ? '<div style="margin-bottom:10px;padding:10px 12px;border-radius:14px;background:#fffbeb;border:1px solid #fde68a;color:#92400e;font-size:11.5px;font-weight:800;">💡 لم نجد تطابقاً قريباً في المتجر حالياً — إليك أقرب الموديلات، أو اضغط «طلب توفير الموديل» وسنوفّره لك!</div>' : "";
      body.innerHTML = lowMatchNote + '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding-bottom:68px;">' + picks.map((function(item, rankIdx) {
        var p = item.prod, img = p.image || Array.isArray(p.images) && p.images[0] || "", disc = Number(p.discount || 0), usd = Number(p.priceUsd || 0) * (1 - disc / 100), priceTxt = "function" == typeof formatPrice ? formatPrice(usd, p) : "$" + usd.toFixed(0), isTop = "best" === vsActiveSort && item.hasSig && (0 === rankIdx || item.dist <= bestDist + .04) && item.dist < .28, liked = wishSet.has(String(p.id)), badge = isTop ? '<span style="position:absolute;top:7px;right:7px;background:#0F766E;color:#fff;font-size:10px;font-weight:900;padding:2px 7px;border-radius:99px;z-index:2;box-shadow:0 2px 6px rgba(0,0,0,0.2);">أفضل تطابق</span>' : "", heartBtn = '<button type="button" data-vs-wish="' + esc(p.id) + '" aria-label="المفضلة" style="position:absolute;top:7px;left:7px;width:28px;height:28px;border-radius:99px;background:rgba(15,23,42,0.45);border:none;color:' + (liked ? "#f43f5e" : "#fff") + ';display:flex;align-items:center;justify-content:center;z-index:2;cursor:pointer;font-size:14px;">' + (liked ? "♥" : "♡") + "</button>";
        return '<div class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right relative" style="box-shadow:0 2px 8px rgba(0,0,0,0.04);"><div data-vsp-pid="' + esc(p.id) + '" class="pc-img-wrap" style="height:175px;position:relative;cursor:pointer;">' + badge + heartBtn + '<img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;" /></div><div data-vsp-pid="' + esc(p.id) + '" style="padding:8px 9px;cursor:pointer;"><div class="text-xs font-extrabold truncate">' + esc(p.name) + '</div><div class="td-price-main mt-0.5">' + esc(priceTxt) + "</div>" + (isTop ? '<div style="font-size:10px;font-weight:800;color:#b45309;margin-top:2px;">🔥 الأقرب لصورتك</div>' : "") + "</div></div>";
      })).join("") + "</div>";
    } else body.innerHTML = '<div class="text-center py-12 text-xs font-bold text-stone-400">لا توجد منتجات متاحة حالياً — اضغط «طلب توفير الموديل» لإرسال الصورة للإدارة.</div>';
  }
  function startVisualSearchFromDataUrl(dataUrl) {
    var myToken = ++vsSearchToken, page = document.getElementById("tdVisualSearchPage"), body = document.getElementById("tdVsPageBody"), regRow = document.getElementById("tdVsRegionsRow");
    page && body && (window.tdCloseVisualSearch(), page.classList.add("open"), vsActiveSort = "best", 
    document.querySelectorAll("#tdVsSortBar [data-vs-sort]").forEach((function(b) {
      b.classList.toggle("on", "best" === b.getAttribute("data-vs-sort"));
    })), regRow && (regRow.innerHTML = ""), body.innerHTML = '<div style="position:relative;min-height:74vh;border-radius:18px;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#0f172a;"><img src="' + dataUrl + '" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.32;filter:blur(3px);" /><div style="position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:14px;padding:24px;text-align:center;"><div style="display:flex;align-items:center;gap:8px;"><span style="width:12px;height:12px;border-radius:99px;background:#f59e0b;animation:tdScanPulse 0.9s ease-in-out infinite;"></span><span style="width:12px;height:12px;border-radius:99px;background:#ef4444;animation:tdScanPulse 0.9s ease-in-out 0.35s infinite;"></span></div><div style="font-size:13px;font-weight:900;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,0.5);">جارٍ تحليل الصورة ومطابقتها مع منتجات TrendAB...</div><button type="button" onclick="window.tdCloseVsPage && window.tdCloseVsPage()" style="margin-top:16px;width:44px;height:44px;border-radius:99px;border:1.5px solid rgba(255,255,255,0.65);background:rgba(0,0,0,0.35);color:#fff;font-size:18px;font-weight:900;cursor:pointer;">✕</button></div></div>', 
    compressImg(dataUrl, 720, (function(compUrl, loadedImg) {
      if (myToken === vsSearchToken) if (vsCompressed = latestImgData = compUrl || dataUrl, 
      loadedImg) {
        var scanStart = Date.now(), smart = function(img) {
          var w = img.width, h = img.height, isScreenshot = h > 1.38 * w, bounds = function(img) {
            var S = 64, c = document.createElement("canvas");
            c.width = S, c.height = S;
            var ctx = c.getContext("2d");
            ctx.drawImage(img, 0, 0, S, S);
            for (var d = ctx.getImageData(0, 0, S, S).data, rowActive = [], colActive = [], y = 0; y < S; y++) {
              for (var minL = 255, maxL = 0, mid = 0, x = 2; x < 62; x++) {
                var p = 4 * (y * S + x), l = (d[p] + d[p + 1] + d[p + 2]) / 3;
                l < minL && (minL = l), l > maxL && (maxL = l), l > 26 && l < 232 && mid++;
              }
              rowActive.push(maxL - minL > 32 && mid >= 10);
            }
            for (var x2 = 0; x2 < S; x2++) {
              for (var minL2 = 255, maxL2 = 0, mid2 = 0, y2 = 4; y2 < 60; y2++) {
                var p2 = 4 * (y2 * S + x2), l2 = (d[p2] + d[p2 + 1] + d[p2 + 2]) / 3;
                l2 < minL2 && (minL2 = l2), l2 > maxL2 && (maxL2 = l2), l2 > 26 && l2 < 232 && mid2++;
              }
              colActive.push(maxL2 - minL2 > 30 && mid2 >= 10);
            }
            for (var topY = 0, botY = 63, leftX = 0, rightX = 63; topY < 52 && !rowActive[topY]; ) topY++;
            for (;botY > topY + 12 && !rowActive[botY]; ) botY--;
            for (;leftX < 52 && !colActive[leftX]; ) leftX++;
            for (;rightX > leftX + 12 && !colActive[rightX]; ) rightX--;
            return {
              rx: Math.max(.03, leftX / S),
              rw: Math.max(.35, Math.min(.94, (rightX - leftX + 1) / S)),
              ry: Math.max(.03, topY / S),
              rh: Math.max(.28, Math.min(.94, (botY - topY + 1) / S))
            };
          }(img), specs = [];
          if (isScreenshot) {
            var photoH = Math.min(.56, .72 * bounds.rh), photoY = Math.max(.06, bounds.ry);
            specs.push({
              label: "المنتج",
              rx: .06,
              ry: photoY,
              rw: .88,
              rh: photoH
            }), specs.push({
              label: "اليمين",
              rx: .46,
              ry: photoY + .02,
              rw: .48,
              rh: .92 * photoH
            }), specs.push({
              label: "اليسار",
              rx: .06,
              ry: photoY + .02,
              rw: .48,
              rh: .92 * photoH
            }), specs.push({
              label: "الوسط",
              rx: .16,
              ry: photoY + .1 * photoH,
              rw: .68,
              rh: .8 * photoH
            });
          } else specs.push({
            label: "المنتج",
            rx: .05,
            ry: bounds.ry,
            rw: .9,
            rh: bounds.rh
          }), specs.push({
            label: "اليمين",
            rx: .45,
            ry: bounds.ry + .02,
            rw: .5,
            rh: .94 * bounds.rh
          }), specs.push({
            label: "اليسار",
            rx: .05,
            ry: bounds.ry + .02,
            rw: .5,
            rh: .94 * bounds.rh
          }), specs.push({
            label: "الوسط",
            rx: .18,
            ry: bounds.ry + .1 * bounds.rh,
            rw: .64,
            rh: .8 * bounds.rh
          });
          return {
            isScreenshot: isScreenshot,
            regions: specs.map((function(sp) {
              var tc = document.createElement("canvas");
              tc.width = 96, tc.height = 96;
              var sx = Math.round(w * sp.rx), sy = Math.round(h * sp.ry), sw = Math.max(12, Math.round(w * sp.rw)), sh = Math.max(12, Math.round(h * sp.rh));
              return tc.getContext("2d").drawImage(img, sx, sy, sw, sh, 0, 0, 96, 96), {
                label: sp.label,
                thumb: tc.toDataURL("image/jpeg", .8),
                sig: extractVisualSig(img, sp.rx, sp.ry, sp.rw, sp.rh)
              };
            }))
          };
        }(loadedImg);
        if (vsActiveRegions = smart.regions, vsActiveRegionIdx = 0, renderVsRegions(), vsActiveRegions[0] && function(thumbData) {
          if (thumbData) {
            var list = getVsHistory().filter((function(x) {
              return x !== thumbData;
            }));
            list.unshift(thumbData);
            try {
              localStorage.setItem(VS_HIST_KEY, JSON.stringify(list.slice(0, 6)));
            } catch (_) {}
          }
        }(vsActiveRegions[0].thumb), smart.isScreenshot) {
          var st = document.getElementById("tdVsScreenshotToast");
          st && (st.style.display = "block", setTimeout((function() {
            st.style.display = "none";
          }), 2600));
        }
        var prods = window.state && Array.isArray(window.state.products) ? window.state.products.slice() : [];
        rankByRegion(vsActiveRegions[0] ? vsActiveRegions[0].sig : null, prods, (function(ranked) {
          if (myToken === vsSearchToken) {
            var elapsed = Date.now() - scanStart, waitMs = Math.max(0, 680 - elapsed);
            setTimeout((function() {
              myToken === vsSearchToken && (vsActiveRanked = ranked, renderVsResultsGrid());
            }), waitMs);
          }
        }));
      } else body.innerHTML = '<div class="text-center py-12 text-xs font-bold text-stone-400">تعذر قراءة الصورة — جرّب صورة أخرى.</div>';
    })));
  }
  window.__tdLegacyOpenVisualSearch = function() {
    resetVisualSearchInputs(), renderVsHistory();
    var m = document.getElementById("tdVisualSearchModal");
    m && (m.classList.remove("hidden"), m.style.display = "flex");
  }, window.tdCloseVisualSearch = function() {
    var m = document.getElementById("tdVisualSearchModal");
    m && (m.classList.add("hidden"), m.style.display = "none"), resetVisualSearchInputs();
  }, window.tdCloseVsPage = function() {
    vsSearchToken++;
    var p = document.getElementById("tdVisualSearchPage");
    p && p.classList.remove("open"), resetVisualSearchInputs();
  }, window.__tdImgSigCache = window.__tdImgSigCache || {}, document.addEventListener("DOMContentLoaded", (function() {
    var inputEl, cb = document.getElementById("tdHomeCamBtn"), homeInp = document.getElementById("searchInput");
    cb && homeInp && (cb.style.cssText = "position:absolute;left:14px;top:50%;transform:translateY(-50%);z-index:4;width:28px;height:28px;border-radius:99px;background:rgba(15,118,110,0.08);border:none;color:#0F766E;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;", 
    homeInp.style.paddingLeft = "48px"), (inputEl = document.getElementById("tdVsFileInput")) && inputEl.addEventListener("change", (function() {
      var file = inputEl.files && inputEl.files[0];
      if (file) {
        var reader = new FileReader;
        reader.onload = function(ev) {
          var raw = String(ev && ev.target && ev.target.result || "");
          raw && startVisualSearchFromDataUrl(raw);
        }, reader.readAsDataURL(file);
      }
    }));
    var histRow = document.getElementById("tdVsHistoryRow");
    histRow && histRow.addEventListener("click", (function(e) {
      var b = e.target && e.target.closest ? e.target.closest("[data-vs-hist]") : null;
      if (b) {
        var src = getVsHistory()[Number(b.getAttribute("data-vs-hist"))];
        src && startVisualSearchFromDataUrl(src);
      }
    }));
    var clearHist = document.getElementById("tdVsClearHistBtn");
    clearHist && (clearHist.onclick = function() {
      try {
        localStorage.removeItem(VS_HIST_KEY);
      } catch (_) {}
      renderVsHistory();
    });
    var regRow = document.getElementById("tdVsRegionsRow");
    regRow && regRow.addEventListener("click", (function(e) {
      var b = e.target && e.target.closest ? e.target.closest("[data-vs-reg]") : null;
      if (b) {
        var idx = Number(b.getAttribute("data-vs-reg"));
        if (vsActiveRegions[idx]) {
          vsActiveRegionIdx = idx, renderVsRegions();
          var prods = window.state && Array.isArray(window.state.products) ? window.state.products.slice() : [];
          rankByRegion(vsActiveRegions[idx].sig, prods, (function(ranked) {
            vsActiveRanked = ranked, renderVsResultsGrid();
          }));
        }
      }
    }));
    var sortBar = document.getElementById("tdVsSortBar");
    sortBar && sortBar.addEventListener("click", (function(e) {
      var b = e.target && e.target.closest ? e.target.closest("[data-vs-sort]") : null;
      b && (vsActiveSort = b.getAttribute("data-vs-sort") || "best", sortBar.querySelectorAll("[data-vs-sort]").forEach((function(x) {
        x.classList.toggle("on", x === b);
      })), renderVsResultsGrid());
    }));
    var vsBody = document.getElementById("tdVsPageBody");
    vsBody && vsBody.addEventListener("click", (function(e) {
      var wBtn = e.target && e.target.closest ? e.target.closest("[data-vs-wish]") : null;
      if (wBtn) {
        e.stopPropagation();
        var pid = wBtn.getAttribute("data-vs-wish");
        if (window.state && Array.isArray(window.state.wishlist)) {
          var idx = window.state.wishlist.indexOf(pid);
          -1 === idx ? window.state.wishlist.push(pid) : window.state.wishlist.splice(idx, 1), 
          "function" == typeof saveState && saveState(), "function" == typeof updateBadges && updateBadges(), 
          renderVsResultsGrid();
        }
      } else {
        var c = e.target && e.target.closest ? e.target.closest("[data-vsp-pid]") : null;
        c && "function" == typeof window.openProductModal && (window.tdCloseVsPage(), window.openProductModal(c.getAttribute("data-vsp-pid")));
      }
    }));
    var askAdm = document.getElementById("tdVsPageAskAdmin");
    askAdm && (askAdm.onclick = function() {
      var imgToSend = vsActiveRegions[vsActiveRegionIdx] && vsActiveRegions[vsActiveRegionIdx].thumb || latestImgData || vsCompressed;
      imgToSend ? compressImg(latestImgData || imgToSend, 720, (function(comp) {
        var newMsg = {
          id: "m_" + Date.now(),
          sender: "customer",
          text: "📷 طلب توفير / استفسار عن موديل بالصورة",
          image: comp,
          time: (new Date).toLocaleTimeString("ar-SY", {
            hour: "2-digit",
            minute: "2-digit"
          })
        };
        window.state && Array.isArray(window.state.messages) && (window.state.messages.push(newMsg), 
        "function" == typeof pushMessageToCloud && pushMessageToCloud(newMsg), "function" == typeof saveState && saveState(), 
        "function" == typeof updateBadges && updateBadges(), "function" == typeof renderMessages && renderMessages()), 
        window.tdCloseVsPage(), "function" == typeof switchTab && switchTab("messages"), 
        "function" == typeof showToast && showToast("✓ تم إرسال الصورة للإدارة في الدردشة");
      })) : "function" == typeof showToast && showToast("اختر صورة أولاً");
    });
  }));
}(), function() {
  var esc = window.__esc || function(s) {
    return String(null == s ? "" : s).replace(/[&<>"']/g, (function(c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    }));
  };
  if ("function" == typeof window.renderCart && !window.__tdV101CartHooked) {
    window.__tdV101CartHooked = !0;
    var origRenderCart = window.renderCart;
    window.renderCart = function() {
      var r = origRenderCart.apply(this, arguments);
      try {
        !function() {
          var container = document.getElementById("cartItemsContainer");
          if (container && window.state && Array.isArray(window.state.cart)) {
            var cart = window.state.cart;
            if (cart.length) {
              cart.forEach((function(it) {
                "boolean" != typeof it.selected && (it.selected = !0);
              }));
              var selItems = cart.filter((function(it) {
                return !1 !== it.selected;
              })), allSel = selItems.length === cart.length;
              if ("function" == typeof tdFormatCartTotals) {
                var disp = tdFormatCartTotals(selItems, 0), pEl = document.getElementById("cartTotalPrimary"), sEl = document.getElementById("cartTotalSecondary");
                pEl && (pEl.textContent = disp.primary), sEl && (sEl.textContent = disp.secondary);
              }
              var selBar = document.createElement("div");
              selBar.id = "tdCartSelBar", selBar.className = "td-cart-selbar", selBar.style.cssText = "display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-radius:14px;background:#fff;border:1px solid rgba(28,25,23,0.08);margin-bottom:8px;", 
              selBar.innerHTML = '<button type="button" id="tdCartSelectAll" style="display:flex;align-items:center;gap:8px;background:none;border:none;cursor:pointer;font-size:12px;font-weight:900;"><span class="td-cart-chk ' + (allSel ? "on" : "") + '">' + (allSel ? "✓" : "") + "</span><span>تحديد الكل (" + selItems.length + "/" + cart.length + ')</span></button><span style="font-size:11px;font-weight:800;color:#0F766E;">شحن سريع داخل سوريا</span>';
              var cardsHtml = cart.map((function(item) {
                var dispItem = "function" == typeof getDisplayPrice ? getDisplayPrice(Number(item.priceUsd || 0) * Number(item.qty || 1), tdIsGlobalCartItem(item)) : {
                  primary: "$" + item.priceUsd,
                  secondary: ""
                }, isOn = !1 !== item.selected;
                return '<div class="bg-white border border-stone-200 rounded-2xl p-3 flex items-center gap-2.5 shadow-sm" style="margin-bottom:8px;"><button type="button" data-cart-chk="' + esc(item.id) + '" class="td-cart-chk ' + (isOn ? "on" : "") + '" aria-label="تحديد">' + (isOn ? "✓" : "") + '</button><img data-cart-open="' + esc(item.productId) + '" src="' + esc("function" == typeof window.tdResolveCartItemImage ? window.tdResolveCartItemImage(item) : item.image) + '" alt="' + esc(item.name) + '" class="w-16 h-16 rounded-xl object-cover bg-stone-100 shrink-0 cursor-pointer" /><div class="flex-1 min-w-0"><h4 data-cart-open="' + esc(item.productId) + '" class="text-xs font-extrabold text-stone-900 truncate cursor-pointer">' + esc(item.name) + '</h4><p class="text-[11px] text-stone-500 mt-0.5">المقاس: <span class="font-bold text-stone-700">' + esc(item.size) + '</span></p><p class="td-price-main mt-0.5">' + esc(dispItem.primary) + '</p></div><div class="flex flex-col items-end gap-1.5"><button type="button" data-cart-del="' + esc(item.id) + '" class="text-stone-400 hover:text-red-500 text-xs px-1" aria-label="حذف">🗑️</button><div class="flex items-center gap-1 bg-stone-100 rounded-full px-1.5 py-0.5"><button type="button" data-dec="' + esc(item.id) + '" class="w-6 h-6 rounded-full font-black text-stone-700">-</button><span class="text-xs font-extrabold w-4 text-center">' + Number(item.qty || 1) + '</span><button type="button" data-inc="' + esc(item.id) + '" class="w-6 h-6 rounded-full font-black text-stone-700">+</button></div></div></div>';
              })).join("");
              container.innerHTML = "", container.appendChild(selBar);
              var listWrap = document.createElement("div");
              listWrap.innerHTML = cardsHtml, container.appendChild(listWrap), selBar.querySelector("#tdCartSelectAll").onclick = function() {
                var next = !allSel;
                cart.forEach((function(it) {
                  it.selected = next;
                })), "function" == typeof saveState && saveState(), "function" == typeof window.renderCart && window.renderCart();
              }, listWrap.querySelectorAll("[data-cart-chk]").forEach((function(b) {
                b.onclick = function() {
                  var it = cart.find((function(x) {
                    return String(x.id) === String(b.getAttribute("data-cart-chk"));
                  }));
                  it && (it.selected = !(!1 !== it.selected)), "function" == typeof saveState && saveState(), 
                  "function" == typeof window.renderCart && window.renderCart();
                };
              })), listWrap.querySelectorAll("[data-cart-del]").forEach((function(b) {
                b.onclick = function() {
                  var idx = cart.findIndex((function(x) {
                    return String(x.id) === String(b.getAttribute("data-cart-del"));
                  }));
                  idx > -1 && cart.splice(idx, 1), "function" == typeof saveState && saveState(), 
                  "function" == typeof updateBadges && updateBadges(), "function" == typeof window.renderCart && window.renderCart();
                };
              })), listWrap.querySelectorAll("[data-inc]").forEach((function(b) {
                b.onclick = function() {
                  var it = cart.find((function(x) {
                    return String(x.id) === String(b.getAttribute("data-inc"));
                  }));
                  it && (it.qty = Number(it.qty || 1) + 1), "function" == typeof saveState && saveState(), 
                  "function" == typeof updateBadges && updateBadges(), "function" == typeof window.renderCart && window.renderCart();
                };
              })), listWrap.querySelectorAll("[data-dec]").forEach((function(b) {
                b.onclick = function() {
                  var idx = cart.findIndex((function(x) {
                    return String(x.id) === String(b.getAttribute("data-dec"));
                  }));
                  idx > -1 && (cart[idx].qty > 1 ? cart[idx].qty -= 1 : cart.splice(idx, 1)), "function" == typeof saveState && saveState(), 
                  "function" == typeof updateBadges && updateBadges(), "function" == typeof window.renderCart && window.renderCart();
                };
              })), listWrap.querySelectorAll("[data-cart-open]").forEach((function(el) {
                el.onclick = function() {
                  "function" == typeof window.openProductModal && window.openProductModal(el.getAttribute("data-cart-open"));
                };
              }));
            }
            var checkoutCard = document.getElementById("checkoutCard");
            checkoutCard && (checkoutCard.style.display = cart.length ? "" : "none");
            var tabCart = document.getElementById("tab-cart") || container.parentNode, oldRecSec = document.getElementById("tdCartRecsSection");
            oldRecSec && oldRecSec.parentNode && oldRecSec.parentNode.removeChild(oldRecSec);
            var prods = window.state && Array.isArray(window.state.products) ? window.state.products : [];
            if (prods.length && tabCart) {
              var cartIds = new Set(cart.map((function(i) {
                return String(i.productId);
              }))), recs = prods.filter((function(p) {
                return !cartIds.has(String(p.id));
              })).slice(0, 6);
              if (recs.length) {
                var recSec = document.createElement("div");
                recSec.id = "tdCartRecsSection", recSec.style.marginTop = "16px", recSec.innerHTML = '<div class="text-xs font-extrabold text-stone-800 mb-2.5">✨ أصناف ربما تعجبك أيضاً</div><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">' + recs.map((function(p) {
                  var img = p.image || Array.isArray(p.images) && p.images[0] || "", disc = Number(p.discount || 0), usd = Number(p.priceUsd || 0) * (1 - disc / 100), dp = "function" == typeof getDisplayPrice ? getDisplayPrice(usd, p) : {
                    primary: "function" == typeof formatPrice ? formatPrice(usd, p) : "$" + usd.toFixed(0),
                    secondary: ""
                  };
                  return '<button type="button" data-crec-pid="' + esc(p.id) + '" class="td-fs-card td-crec-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right" style="display:flex;flex-direction:column;align-items:stretch;padding:0;width:100%;"><div class="pc-img-wrap" style="width:100%;overflow:hidden;"><img src="' + esc(window.tdThumbUrl(img, 400)) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" /></div><div class="td-crec-info"><div class="td-crec-name">' + esc(p.name) + '</div><div class="td-crec-price">' + esc(dp.primary) + "</div>" + (dp.secondary ? '<div class="td-crec-old">' + esc(String(dp.secondary).replace(/^\(+|\)+$/g, "")) + "</div>" : "") + "</div></button>";
                })).join("") + "</div>", recSec.addEventListener("click", (function(e) {
                  var c = e.target && e.target.closest ? e.target.closest("[data-crec-pid]") : null;
                  c && "function" == typeof window.openProductModal && window.openProductModal(c.getAttribute("data-crec-pid"));
                })), tabCart.appendChild(recSec);
              }
            }
          }
        }();
      } catch (_) {}
      return r;
    };
  }
}(), function() {
  function syncStickyCartBar() {
    var bar = document.getElementById("tdCartStickyBar"), tabCart = document.getElementById("tab-cart"), isCartActive = tabCart && tabCart.classList.contains("active"), step2 = document.getElementById("trendabCheckoutStep2"), isCheckoutOpen = step2 && !step2.classList.contains("hidden"), cart = window.state && Array.isArray(window.state.cart) ? window.state.cart : [];
    if (isCartActive) {
      var mt = document.getElementById("tdMiniCartToast");
      mt && mt.classList.remove("show");
    }
    if (window.__tdSyncStickyCartBar = syncStickyCartBar, isCartActive && cart.length && !isCheckoutOpen) {
      bar || ((bar = document.createElement("div")).id = "tdCartStickyBar", bar.innerHTML = '<button type="button" id="tdStickyCartAll" style="display:flex;align-items:center;gap:6px;background:none;border:none;cursor:pointer;font-size:12px;font-weight:900;"><span id="tdStickyChk" class="td-cart-chk on">✓</span><span>الكل</span></button><div style="flex:1;text-align:center;font-size:13px;font-weight:900;" id="tdStickyTotal">0 ل.س</div><button type="button" id="tdStickyGoCheckout" style="padding:9px 16px;border-radius:99px;background:#0F766E;color:#fff;border:none;font-size:12px;font-weight:900;cursor:pointer;">إكمال طلب (0)</button>', 
      document.body.appendChild(bar), bar.querySelector("#tdStickyCartAll").onclick = function() {
        var b = document.getElementById("tdCartSelectAll");
        b && b.click();
      }, bar.querySelector("#tdStickyGoCheckout").onclick = function() {
        var card = document.getElementById("checkoutCard");
        card && card.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      });
      var selItems = cart.filter((function(it) {
        return !1 !== it.selected;
      })), allSel = selItems.length === cart.length, priceTxt = "function" == typeof window.tdFormatCartTotals ? window.tdFormatCartTotals(selItems, 0).primary : "$" + selItems.reduce((function(s, it) {
        return s + Number(it.priceUsd || 0) * Number(it.qty || 1);
      }), 0).toFixed(0), chk = document.getElementById("tdStickyChk");
      chk && (chk.classList.toggle("on", allSel), chk.textContent = allSel ? "✓" : "");
      var tot = document.getElementById("tdStickyTotal");
      tot && (tot.textContent = priceTxt);
      var go = document.getElementById("tdStickyGoCheckout");
      go && (go.textContent = "إكمال طلب (" + selItems.length + ")", go.style.opacity = selItems.length ? "1" : "0.5"), 
      bar.style.display = "flex";
    } else bar && (bar.style.display = "none");
  }
  function syncEmptyOfflineState() {
    var grid = document.getElementById("productsGrid"), prods = window.state && Array.isArray(window.state.products) ? window.state.products : [], existing = document.getElementById("tdSheinEmptyOffline");
    !1 === navigator.onLine && !prods.length && grid ? (existing || ((existing = document.createElement("div")).id = "tdSheinEmptyOffline", 
    existing.className = "td-shein-loader", existing.innerHTML = '<div class="td-shein-brand-pulse">TRENDAB</div><div class="td-two-dots"><span></span><span></span></div><div style="font-size:12.5px;font-weight:800;color:#64748b;">تعذر الاتصال بالشبكة — يرجى المحاولة مجدداً</div><button type="button" onclick="location.reload()" style="padding:8px 20px;border-radius:99px;background:#0F766E;color:#fff;border:none;font-size:12px;font-weight:900;cursor:pointer;">تحديث</button>', 
    grid.parentNode.insertBefore(existing, grid)), existing.style.display = "flex") : existing && (existing.style.display = "none");
  }
  if ("function" == typeof window.renderCart && !window.__tdV110CartHook) {
    window.__tdV110CartHook = !0;
    var oRC = window.renderCart;
    window.renderCart = function() {
      var r = oRC.apply(this, arguments);
      try {
        syncStickyCartBar();
      } catch (_) {}
      return r;
    };
  }
  if ("function" == typeof window.switchTab && !window.__tdV110TabHook) {
    window.__tdV110TabHook = !0;
    var oST = window.switchTab;
    window.switchTab = function() {
      var r = oST.apply(this, arguments);
      try {
        syncStickyCartBar();
      } catch (_) {}
      return r;
    };
  }
  window.addEventListener("online", syncEmptyOfflineState), window.addEventListener("offline", syncEmptyOfflineState), 
  document.addEventListener("DOMContentLoaded", (function() {
    syncStickyCartBar(), syncEmptyOfflineState();
  }));
}(), function() {
  var esc = window.__esc || function(s) {
    return String(null == s ? "" : s).replace(/[&<>"']/g, (function(c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    }));
  }, _tdActiveCatView = null;
  function renderAliCats() {
    _tdActiveCatView = null;
    var body = document.getElementById("allCatsModalBody");
    if (body) {
      body.scrollTop = 0;
      var st = window.state || {}, prods = Array.isArray(st.products) ? st.products : [], cfg = st.storeConfig || {}, photos = cfg.categoryPhotos && "object" == typeof cfg.categoryPhotos ? cfg.categoryPhotos : {}, labels = cfg.categoryLabels && "object" == typeof cfg.categoryLabels ? cfg.categoryLabels : {}, hiddenArr = Array.isArray(cfg.hiddenQuickTabs) ? cfg.hiddenQuickTabs : [], removedArr = Array.isArray(cfg.removedCategories) ? cfg.removedCategories : [], baseCats = "undefined" != typeof CAT_PHOTOS && Array.isArray(CAT_PHOTOS) ? CAT_PHOTOS : [ {
        id: "all",
        cat: "",
        label: "الكل",
        img: "img/cat-all.webp"
      }, {
        id: "women",
        cat: "نسائي",
        label: "نسائي",
        img: "img/cat-women.webp"
      }, {
        id: "men",
        cat: "رجالي",
        label: "رجالي",
        img: "img/cat-men.webp"
      }, {
        id: "kids",
        cat: "أطفال",
        label: "أطفال",
        img: "img/cat-kids.webp"
      }, {
        id: "watches",
        cat: "ساعات وإكسسوارات",
        label: "ساعات وإكسسوارات",
        img: "img/cat-watches.webp"
      }, {
        id: "accessories",
        cat: "إكسسوارات",
        label: "إكسسوارات",
        img: "img/cat-acc.webp"
      } ], seen = {}, items = [];
      baseCats.forEach((function(x) {
        if (!isSkipped(x.id, x.cat)) {
          var customImg = photos[x.id] || x.cat && photos["cat:" + x.cat] || x.img, customLbl = labels[x.id] || x.cat && labels["cat:" + x.cat] || x.label;
          seen[x.cat || x.id] = !0, items.push({
            id: x.id,
            cat: x.cat,
            label: customLbl,
            img: customImg
          });
        }
      })), (Array.isArray(cfg.dynamicCategories) ? cfg.dynamicCategories : []).forEach(addDyn), 
      (Array.isArray(cfg.categories) ? cfg.categories : []).forEach(addDyn), prods.forEach((function(p) {
        addDyn(p && p.category);
      })), items.forEach((function(it) {
        var cnt = it.cat ? prods.filter((function(p) {
          return _tdCatMatches(p, it.cat);
        })).length : prods.length;
        "deals" === it.id ? cnt = prods.filter((function(p) {
          return p && Number(p.discount || 0) > 0;
        })).length : "new" === it.id ? cnt = Math.min(prods.length, 12) : "local" === it.id && (cnt = prods.filter((function(p) {
          return p && !tdIsGlobalProd(p);
        })).length), it._cnt = cnt;
      }));
      var visibleItems = items;
      body.innerHTML = '<div class="td-cats-modal-inner"><div class="td-cats-modal-head"><div><div class="td-cats-modal-title">جميع الفئات والأقسام</div><div class="td-cats-modal-sub">اختر أي قسم لتصفح منتجاته في صفحة مستقلة</div></div><span class="td-cats-modal-badge">' + visibleItems.length + ' قسم</span></div><div class="td-allcat-vlist">' + visibleItems.map((function(it) {
        var cnt = it._cnt || 0;
        return '<button type="button" data-cat-pick="' + esc(it.id) + '" data-cat-name="' + esc(it.cat || "") + '" data-cat-label="' + esc(it.label || "") + '" class="td-allcat-vrow"><div class="td-allcat-vright"><div class="td-allcat-vthumb"><img src="' + esc(it.img) + '" alt="' + esc(it.label) + '" loading="lazy" /></div><div class="td-allcat-vmeta"><div class="td-allcat-vname">' + esc(it.label) + '</div><div class="td-allcat-vcnt">' + (cnt > 0 ? cnt + " منتج" : "تصفح القسم") + '</div></div></div><span class="td-allcat-vchev" aria-hidden="true">‹</span></button>';
      })).join("") + "</div></div>", body.querySelectorAll("[data-cat-pick]").forEach((function(btn) {
        btn.onclick = function() {
          var cid = btn.getAttribute("data-cat-pick") || "all", cname = btn.getAttribute("data-cat-name") || "";
          !function(catId, catName, label) {
            var body = document.getElementById("allCatsModalBody");
            if (body) {
              _tdActiveCatView = {
                id: catId,
                cat: catName,
                label: label
              };
              var st = window.state || {}, prods = Array.isArray(st.products) ? st.products : [], list = [];
              if ("all" === catId || !catName && "deals" !== catId && "new" !== catId && "local" !== catId) list = prods.slice(); else if ("deals" === catId) list = prods.filter((function(p) {
                return p && Number(p.discount || 0) > 0;
              })); else if ("new" === catId) list = prods.slice(0, 24); else if ("local" === catId) list = prods.filter((function(p) {
                return p && !tdIsGlobalProd(p);
              })); else {
                var target = String(catName || label || "").trim();
                list = prods.filter((function(p) {
                  return function(p, target) {
                    if (!p) return !1;
                    var pc = String(p.category || "").trim();
                    return !target || pc === target || -1 !== pc.indexOf(target) || !(!/ساع|إلكترون|الكترون/.test(target) || !/ساع|إلكترون|الكترون/.test(pc)) || !(!/طفل|أطفال|اطفال|بيبي/.test(target) || !/طفل|أطفال|اطفال|بيبي/.test(pc));
                  }(p, target);
                }));
              }
              body.scrollTop = 0;
              var _catModalPageSize = 24, _catModalShown = Math.min(_catModalPageSize, list.length), cardsHtml = list.length ? '<div id="tdCatsProdGrid" class="td-cats-prod-grid">' + list.slice(0, _catModalShown).map(_renderModalCard).join("") + (list.length > _catModalShown ? '<div id="tdCatsMoreWrap" class="td-load-more-wrap"><button type="button" id="tdCatsMoreBtn" class="td-load-more-btn">عرض المزيد (' + (list.length - _catModalShown) + ")</button></div>" : "") + "</div>" : '<div class="td-cats-empty"><div style="font-size:28px;margin-bottom:6px;">🛍️</div><div style="font-size:14px;font-weight:900;">لا توجد منتجات في قسم «' + esc(label) + '» حالياً</div><button type="button" id="tdCatsEmptyBack" class="td-cats-back-pill" style="margin-top:12px;">← الرجوع لجميع الفئات</button></div>';
              body.innerHTML = '<div class="td-cats-modal-inner"><div class="td-cats-modal-head"><div style="display:flex;align-items:center;gap:8px;min-width:0;"><button type="button" id="tdCatsBackToGrid" class="td-cats-back-pill">← الفئات</button><div class="td-cats-modal-title" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(label) + '</div></div><span class="td-cats-modal-badge">' + list.length + " منتج</span></div>" + cardsHtml + "</div>";
              var backBtn = document.getElementById("tdCatsBackToGrid");
              backBtn && (backBtn.onclick = function() {
                renderAliCats();
              });
              var emptyBack = document.getElementById("tdCatsEmptyBack");
              emptyBack && (emptyBack.onclick = function() {
                renderAliCats();
              });
              var cg = document.getElementById("tdCatsProdGrid");
              if (cg && list.length > _catModalShown) {
                var _catsObs = null;
                function _loadMoreModalCats() {
                  if (!(_catModalShown >= list.length)) {
                    var nextEnd = Math.min(_catModalShown + _catModalPageSize, list.length), wrap = document.getElementById("tdCatsMoreWrap"), html = list.slice(_catModalShown, nextEnd).map(_renderModalCard).join("");
                    _catModalShown = nextEnd, wrap ? wrap.insertAdjacentHTML("beforebegin", html) : cg.insertAdjacentHTML("beforeend", html);
                    var btn = document.getElementById("tdCatsMoreBtn");
                    _catModalShown >= list.length ? (wrap && wrap.remove(), _catsObs && _catsObs.disconnect()) : btn && (btn.textContent = "عرض المزيد (" + (list.length - _catModalShown) + ")");
                  }
                }
                var _mBtn = document.getElementById("tdCatsMoreBtn");
                _mBtn && (_mBtn.onclick = _loadMoreModalCats);
                var _mWrap = document.getElementById("tdCatsMoreWrap");
                _mWrap && "IntersectionObserver" in window && (_catsObs = new IntersectionObserver((function(es) {
                  es.some((function(e) {
                    return e.isIntersecting;
                  })) && _loadMoreModalCats();
                }), {
                  root: body,
                  rootMargin: "300px 0px"
                })).observe(_mWrap);
              }
              if (cg && "function" == typeof window.tdLayoutWaterfall) try {
                window.tdLayoutWaterfall(cg);
              } catch (_) {}
              body.querySelectorAll("[data-cat-pid]").forEach((function(btn) {
                btn.onclick = function() {
                  var pid = btn.getAttribute("data-cat-pid");
                  pid && "function" == typeof window.openProductModal && window.openProductModal(pid);
                };
              }));
            }
            function _renderModalCard(p) {
              var img = p.image || Array.isArray(p.images) && p.images[0] || "", disc = Number(p.discount || 0), usd = Number(p.priceUsd || 0) * (1 - disc / 100), dp = "function" == typeof getDisplayPrice ? getDisplayPrice(usd, p) : {
                primary: "function" == typeof formatPrice ? formatPrice(usd, p) : "$" + usd.toFixed(0),
                secondary: ""
              }, liked = void 0 !== wishlistIds && wishlistIds.has(String(p.id)) || Array.isArray(st.wishlist) && st.wishlist.map(String).indexOf(String(p.id)) >= 0;
              return '<article role="button" tabindex="0" data-cat-pid="' + esc(p.id) + '" class="td-cats-pcard"><div class="pc-img-wrap"><img src="' + esc(window.tdThumbUrl(img, 360)) + '" alt="' + esc(p.name) + '" loading="lazy" />' + (disc > 0 ? '<span class="td-cats-pdisc">-' + disc + "%</span>" : "") + '<button type="button" class="pc-heart ' + (liked ? "on" : "") + '" aria-label="المفضلة" onclick="toggleWishlist(\'' + esc(p.id) + '\', event)"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></button></div><div class="td-cats-pinfo"><div class="td-cats-pname">' + esc(p.name) + '</div><div class="td-cats-pprice">' + esc(dp.primary) + "</div>" + (dp.secondary ? '<div class="td-cats-pold">(' + esc(String(dp.secondary).replace(/^\(+|\)+$/g, "")) + ")</div>" : "") + "</div></article>";
            }
          }(cid, cname, btn.getAttribute("data-cat-label") || cname || "الكل");
        };
      }));
    }
    function isSkipped(id, cat) {
      return -1 !== hiddenArr.indexOf(id) || cat && -1 !== removedArr.indexOf(cat);
    }
    function addDyn(raw) {
      var nm = String(raw && (raw.name || raw.label || raw) || "").trim();
      if (nm && "الكل" !== nm && !seen[nm] && !isSkipped("cat:" + nm, nm)) {
        seen[nm] = !0;
        var defImg = "نسائي" === nm ? "img/cat-women.webp" : "رجالي" === nm ? "img/cat-men.webp" : "أطفال" === nm ? "img/cat-kids.webp" : /ساع|إلكترون|الكترون/.test(nm) ? "img/cat-watches.webp" : /إكسسوار|اكسسوار/.test(nm) ? "img/cat-acc.webp" : "img/cat-all.webp", firstProd = prods.find((function(p) {
          return p && String(p.category || "").trim() === nm && (p.image || Array.isArray(p.images) && p.images[0]);
        })), prodImg = firstProd ? firstProd.image || firstProd.images[0] : "";
        items.push({
          id: "cat:" + nm,
          cat: nm,
          label: labels["cat:" + nm] || nm,
          img: photos["cat:" + nm] || prodImg || defImg
        });
      }
    }
  }
  window.tdCatsBackAction = function() {
    _tdActiveCatView ? renderAliCats() : "function" == typeof window.closeAllCatsModal && window.closeAllCatsModal();
  }, window.renderSplitAllCats = renderAliCats, window.openAllCatsModal = function() {
    renderAliCats();
    var m = document.getElementById("allCatsModal");
    m && (m.style.display = "flex"), document.documentElement.classList.add("td-cats-lock"), 
    document.body.classList.add("td-cats-lock"), document.body.style.overflow = "hidden";
    try {
      history.pushState({
        tdOverlay: "cats"
      }, "");
    } catch (_) {}
  }, window.closeAllCatsModal = function() {
    var m = document.getElementById("allCatsModal");
    m && (m.style.display = "none"), document.documentElement.classList.remove("td-cats-lock"), 
    document.body.classList.remove("td-cats-lock"), document.body.style.overflow = "";
  }, window.addEventListener("popstate", (function() {
    var m = document.getElementById("allCatsModal");
    m && "flex" === m.style.display && window.closeAllCatsModal();
  }));
}(), function() {
  var docked = !1, rafPending = !1;
  function updateStickyCats() {
    rafPending = !1;
    var hdr = document.querySelector("header"), slot = document.getElementById("tdQuickChipsSlot"), chips = document.getElementById("quickFilterChips"), tabShop = document.getElementById("tab-shop");
    if (hdr && slot && chips) if (tabShop && tabShop.classList.contains("active")) {
      var sy = window.scrollY || document.documentElement.scrollTop || 0;
      !docked && sy >= 115 ? (docked = !0, slot.style.minHeight = (chips.offsetHeight || 40) + "px", 
      chips.style.marginTop = "6px", chips.style.paddingTop = "4px", chips.style.borderTop = "1px solid rgba(28,25,23,0.06)", 
      hdr.appendChild(chips)) : docked && sy <= 85 && (docked = !1, slot.appendChild(chips), 
      slot.style.minHeight = "", chips.style.marginTop = "", chips.style.paddingTop = "", 
      chips.style.borderTop = "");
    } else docked && (docked = !1, slot.appendChild(chips), slot.style.minHeight = "", 
    chips.style.marginTop = "");
  }
  if (window.addEventListener("scroll", (function() {
    rafPending || (rafPending = !0, requestAnimationFrame(updateStickyCats));
  }), {
    passive: !0
  }), "function" == typeof window.switchTab && !window.__tdV113TabHook) {
    window.__tdV113TabHook = !0;
    var oST = window.switchTab;
    window.switchTab = function() {
      var r = oST.apply(this, arguments);
      return setTimeout(updateStickyCats, 20), r;
    };
  }
}(), function() {
  var esc = window.__esc || function(s) {
    return String(null == s ? "" : s).replace(/[&<>"']/g, (function(c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    }));
  }, activeTabIdx = 0, panesBuiltSig = "", paneScrollMap = {};
  function getPagerTabs() {
    var chips = document.querySelectorAll("#quickFilterChips [data-shein-tab]"), isGl = function(p) {
      return "function" == typeof tdIsGlobalProd ? tdIsGlobalProd(p) : "global" === p.origin;
    };
    if (chips && chips.length) {
      var list = [];
      return chips.forEach((function(b) {
        var id = b.getAttribute("data-shein-tab") || "", lbl = (b.textContent || "").trim() || id;
        if ("all" === id || "newest" === id) list.push({
          id: id,
          label: lbl,
          filter: function() {
            return !0;
          }
        }); else if ("deals" === id) list.push({
          id: id,
          label: lbl,
          filter: function(p) {
            return p && (Number(p.discount || 0) > 0 || p.isDeal);
          }
        }); else if ("local" === id) list.push({
          id: id,
          label: lbl,
          filter: function(p) {
            return p && !isGl(p);
          }
        }); else if ("global" === id) list.push({
          id: id,
          label: lbl,
          filter: function(p) {
            return p && isGl(p);
          }
        }); else if (0 === id.indexOf("cat:")) {
          var cn = id.slice(4);
          list.push({
            id: id,
            label: lbl,
            cat: cn,
            filter: function(p) {
              return "function" == typeof window._tdCatMatches ? window._tdCatMatches(p, cn) : -1 !== String(p && p.category || "").indexOf(cn);
            }
          });
        }
      })), list.length ? list : [ {
        id: "all",
        label: "الكل",
        filter: function() {
          return !0;
        }
      } ];
    }
    return [ {
      id: "all",
      label: "الكل",
      filter: function() {
        return !0;
      }
    } ];
  }
  function renderPaneCards(prods) {
    if (!prods.length) return '<div style="padding:36px 16px;text-align:center;font-size:12.5px;font-weight:800;color:#94a3b8;">لا توجد منتجات في هذا القسم حالياً</div>';
    var wishSet = new Set(window.state && Array.isArray(window.state.wishlist) ? window.state.wishlist.map(String) : []);
    return '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:4px 0 18px;">' + prods.slice(0, 24).map((function(p) {
      var img = p.image || Array.isArray(p.images) && p.images[0] || "", disc = Number(p.discount || 0), rawUsd = Number(p.priceUsd || 0), usd = rawUsd * (1 - disc / 100), priceTxt = "function" == typeof window.formatPrice ? window.formatPrice(usd, p) : "$" + usd.toFixed(0), oldTxt = disc > 0 ? "function" == typeof window.formatPrice ? window.formatPrice(rawUsd, p) : "$" + rawUsd.toFixed(0) : "", liked = wishSet.has(String(p.id)), discBadge = disc > 0 ? '<span class="td-lux-badge-disc">-' + Math.round(disc) + "%</span>" : "", heartBtn = '<button type="button" data-vp-wish="' + esc(p.id) + '" class="td-lux-wish-btn' + (liked ? " liked" : "") + '" aria-label="المفضلة">' + (liked ? "♥" : "♡") + "</button>", originTag = p.isGlobal || p.imported ? '<span class="td-lux-origin">مستورد</span>' : '<span class="td-lux-origin">توصيل محلي سريع</span>';
      return '<div class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right relative" style="width:100%;box-shadow:0 2px 8px rgba(0,0,0,0.04);"><div data-vp-pid="' + esc(p.id) + '" class="pc-img-wrap" style="height:176px;position:relative;cursor:pointer;">' + discBadge + heartBtn + '<img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" /></div><div data-vp-pid="' + esc(p.id) + '" style="padding:8px 9px;cursor:pointer;"><div class="text-[10px] font-bold text-emerald-700 truncate mb-0.5">' + esc(window.tdFormatCatSub(p) || "TrendAB") + '</div><div class="text-xs font-extrabold truncate">' + esc(p.name) + '</div><div style="display:flex;align-items:baseline;gap:6px;margin-top:3px;flex-wrap:wrap;"><span class="td-price-main">' + esc(priceTxt) + "</span>" + (oldTxt ? '<span style="font-size:10px;color:#9ca3af;text-decoration:line-through;">' + esc(oldTxt) + "</span>" : "") + "</div>" + originTag + "</div></div>";
    })).join("") + "</div>";
  }
  function applyTrackX(px, smooth) {
    var trk = document.getElementById("tdFeedTrack");
    trk && (trk.style.willChange = "transform", trk.style.transition = smooth ? "transform 0.19s cubic-bezier(0.2, 0.9, 0.3, 1)" : "none", 
    trk.style.transform = "translate3d(" + px + "px,0,0)", smooth && (clearTimeout(trk.__wcTimer), 
    trk.__wcTimer = setTimeout((function() {
      trk.style.willChange = "auto";
    }), 220)));
  }
  function snapToIndex(idx, smooth, restoreScroll) {
    var vp = document.getElementById("tdFeedViewport"), trk = document.getElementById("tdFeedTrack");
    if (vp && trk) {
      var tabs = getPagerTabs(), prevIdx = activeTabIdx, nextIdx = Math.max(0, Math.min(idx, tabs.length - 1));
      nextIdx !== prevIdx && (paneScrollMap[prevIdx] = window.scrollY || 0), activeTabIdx = nextIdx;
      var w = vp.clientWidth || window.innerWidth || 360;
      applyTrackX(activeTabIdx * w, !1 !== smooth), vp.style.height = "auto", Array.from(trk.children).forEach((function(pane, pIdx) {
        pIdx === activeTabIdx ? (pane.style.height = "auto", pane.style.overflow = "visible") : setTimeout((function() {
          pIdx !== activeTabIdx && (pane.style.height = "0px", pane.style.overflow = "hidden");
        }), smooth ? 280 : 0);
      }));
      var target = tabs[activeTabIdx], chips = document.getElementById("quickFilterChips");
      if (chips && target && chips.querySelectorAll(".td-shein-tab").forEach((function(b) {
        var on = b.getAttribute("data-shein-tab") === target.id;
        if (b.classList.toggle("active", on), on && chips.scrollTo) try {
          chips.scrollTo({
            left: b.offsetLeft - chips.clientWidth / 2 + b.offsetWidth / 2,
            behavior: "smooth"
          });
        } catch (_) {}
      })), restoreScroll && nextIdx !== prevIdx && target) {
        target.cat ? (void 0 !== activeCategory && (activeCategory = target.cat), void 0 !== activeSubCategory && (activeSubCategory = "الكل"), 
        window._quickFilter = "all") : (void 0 !== activeCategory && (activeCategory = "الكل"), 
        void 0 !== activeSubCategory && (activeSubCategory = "الكل"), window._quickFilter = target.id || "all");
        try {
          var cnt = (window.state && Array.isArray(window.state.products) ? window.state.products : []).filter(target.filter).length, cntEl = document.getElementById("productCount");
          cntEl && (cntEl.textContent = cnt + " منتج");
        } catch (_) {}
        if ("function" == typeof window.__syncCategoryPageView) try {
          window.__syncCategoryPageView();
        } catch (_) {}
        if ("function" == typeof window.__tdMarkRailActive) try {
          window.__tdMarkRailActive();
        } catch (_) {}
        if (window.TrendABAndroid && "function" == typeof window.TrendABAndroid.hapticTap) try {
          window.TrendABAndroid.hapticTap();
        } catch (_) {}
        var savedPos = paneScrollMap[nextIdx];
        requestAnimationFrame((function() {
          window.scrollTo(0, "number" == typeof savedPos ? savedPos : 0);
        }));
      }
    }
  }
  function buildFeedPager() {
    var grid = document.getElementById("productGrid");
    if (grid && grid.parentNode) {
      var vp = document.getElementById("tdFeedViewport"), tabs = getPagerTabs(), prods = window.state && Array.isArray(window.state.products) ? window.state.products : [];
      if (!vp) {
        (vp = document.createElement("div")).id = "tdFeedViewport";
        var trk = document.createElement("div");
        trk.id = "tdFeedTrack", grid.parentNode.insertBefore(vp, grid), vp.appendChild(trk);
        var pane0 = document.createElement("div");
        pane0.className = "td-pager-pane", pane0.appendChild(grid), trk.appendChild(pane0), 
        vp.addEventListener("click", (function(e) {
          var w = e.target && e.target.closest ? e.target.closest("[data-vp-wish]") : null;
          if (w) {
            e.stopPropagation();
            var pid = w.getAttribute("data-vp-wish");
            if (window.state && Array.isArray(window.state.wishlist)) {
              var idx = window.state.wishlist.indexOf(pid);
              -1 === idx ? window.state.wishlist.push(pid) : window.state.wishlist.splice(idx, 1);
              var isNowLiked = -1 === idx;
              if (w.classList.toggle("liked", isNowLiked), w.textContent = isNowLiked ? "♥" : "♡", 
              window.TrendABAndroid && "function" == typeof window.TrendABAndroid.hapticTap) try {
                window.TrendABAndroid.hapticTap();
              } catch (_) {}
              "function" == typeof saveState && saveState(), "function" == typeof updateBadges && updateBadges();
            }
          } else {
            var c = e.target && e.target.closest ? e.target.closest("[data-vp-pid]") : null;
            c && "function" == typeof window.openProductModal && window.openProductModal(c.getAttribute("data-vp-pid"));
          }
        }));
        var swipeHost = document.getElementById("tab-shop") || vp, sx = 0, sy = 0, st = 0, mode = "", startX = 0, vpW = 360, adjShown = !1;
        swipeHost.addEventListener("touchstart", (function(e) {
          if (e.touches && 1 === e.touches.length) {
            var t = e.target;
            t && t.closest && t.closest(".h-scroll, .overflow-x-auto, #circularStoryRow, #quickFilterChips, #heroSlidesBar, #heroSliderTrack, #noonDealsSection, input, select") ? mode = "skip" : (sx = e.touches[0].clientX, 
            sy = e.touches[0].clientY, st = Date.now(), mode = "", adjShown = !1, vpW = vp.clientWidth || window.innerWidth || 360, 
            startX = activeTabIdx * vpW);
          }
        }), {
          passive: !0
        }), swipeHost.addEventListener("touchmove", (function(e) {
          if ("skip" !== mode && e.touches && 1 === e.touches.length) {
            var dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy;
            if (mode || (Math.abs(dx) > 8 && Math.abs(dx) > .9 * Math.abs(dy) ? mode = "x" : Math.abs(dy) > 10 && (mode = "y")), 
            "x" === mode) {
              if (!adjShown) {
                adjShown = !0;
                var trkD = document.getElementById("tdFeedTrack");
                if (trkD) {
                  var ch = trkD.children;
                  [ activeTabIdx - 1, activeTabIdx, activeTabIdx + 1 ].forEach((function(pi) {
                    ch[pi] && (ch[pi].style.height = "auto", ch[pi].style.overflow = "visible");
                  }));
                }
              }
              e.cancelable && e.preventDefault();
              var maxX = (getPagerTabs().length - 1) * vpW, nextX = startX + dx;
              nextX < 0 ? nextX *= .25 : nextX > maxX && (nextX = maxX + .25 * (nextX - maxX)), 
              applyTrackX(nextX, !1);
            }
          }
        }), {
          passive: !1
        }), swipeHost.addEventListener("touchend", (function(e) {
          if ("x" === mode && e.changedTouches && e.changedTouches[0]) {
            var dx = e.changedTouches[0].clientX - sx, dt = Date.now() - st, fast = Math.abs(dx) > 22 && dt < 260, nextIdx = activeTabIdx;
            dx > 50 || fast && dx > 0 ? nextIdx = activeTabIdx + 1 : (dx < -50 || fast && dx < 0) && (nextIdx = activeTabIdx - 1), 
            snapToIndex(nextIdx, !0, nextIdx !== activeTabIdx);
          }
        }), {
          passive: !0
        }), window.addEventListener("resize", (function() {
          snapToIndex(activeTabIdx, !1, !1);
        }), {
          passive: !0
        });
      }
      var trkEl = document.getElementById("tdFeedTrack"), sig = prods.length + ":" + tabs.map((function(t) {
        return t.id;
      })).join(",");
      if (trkEl && panesBuiltSig !== sig) {
        for (panesBuiltSig = sig; trkEl.children.length > 1; ) trkEl.removeChild(trkEl.lastChild);
        for (var i = 1; i < tabs.length; i++) {
          var pDiv = document.createElement("div");
          pDiv.className = "td-pager-pane", pDiv.innerHTML = renderPaneCards(prods.filter(tabs[i].filter)), 
          trkEl.appendChild(pDiv);
        }
        vp && (vp.style.height = "auto"), Array.from(trkEl.children).forEach((function(pane, pIdx) {
          pane.style.height = pIdx === activeTabIdx ? "auto" : "0px", pane.style.overflow = pIdx === activeTabIdx ? "visible" : "hidden";
        }));
      }
    }
  }
  function jumpPagerToTabId(tabId) {
    buildFeedPager();
    var idx = getPagerTabs().findIndex((function(t) {
      return t.id === tabId;
    }));
    -1 !== idx && snapToIndex(idx, !0, !0);
  }
  if (window.__tdJumpHomePane = function() {
    jumpPagerToTabId("all");
  }, "function" == typeof window.renderShop && !window.__tdV121PagerHook) {
    window.__tdV121PagerHook = !0;
    var oRS = window.renderShop;
    window.renderShop = function() {
      var r = oRS.apply(this, arguments);
      try {
        buildFeedPager();
      } catch (_) {}
      return r;
    };
  }
  if ("function" == typeof window._applyQuickChip && !window.__tdV121ChipHook) {
    window.__tdV121ChipHook = !0;
    var oQC = window._applyQuickChip;
    window._applyQuickChip = function(id) {
      var r = oQC.apply(this, arguments);
      try {
        jumpPagerToTabId(id);
      } catch (_) {}
      return r;
    };
  }
  if ("function" == typeof window._applySheinCatTab && !window.__tdV121CatHook) {
    window.__tdV121CatHook = !0;
    var oSC = window._applySheinCatTab;
    window._applySheinCatTab = function(catName) {
      var r = oSC.apply(this, arguments);
      try {
        jumpPagerToTabId("cat:" + catName);
      } catch (_) {}
      return r;
    };
  }
  document.addEventListener("DOMContentLoaded", (function() {
    setTimeout(buildFeedPager, 250);
  }));
}(), document.addEventListener("DOMContentLoaded", (function() {
  document.querySelectorAll("nav.souq-nav .nav-btn").forEach((function(btn) {
    btn.addEventListener("click", (function() {
      var tabShop = document.getElementById("tab-shop");
      "shop" === btn.getAttribute("data-tab") && tabShop && tabShop.classList.contains("active") && (window.scrollY || 0) > 120 && window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    }));
  }));
})), window.addEventListener("popstate", (function() {
  var lb = document.getElementById("tdLightboxModal");
  if (!lb || lb.classList.contains("hidden") || "function" != typeof window.tdCloseLightbox) {
    var vsp = document.getElementById("tdVisualSearchPage");
    if (vsp && vsp.classList.contains("open") && "function" == typeof window.tdCloseVsPage) window.tdCloseVsPage(); else {
      var vsm = document.getElementById("tdVisualSearchModal");
      vsm && "flex" === vsm.style.display && "function" == typeof window.tdCloseVisualSearch && window.tdCloseVisualSearch();
    }
  } else window.tdCloseLightbox();
})), function() {
  window._tdAppliedCoupon = null, window.tdApplyCartCoupon = function() {
    var inp = document.getElementById("tdCartCouponInput"), st = document.getElementById("tdCartCouponStatus"), code = (inp ? inp.value : "").trim().toUpperCase(), cfg = window.state && window.state.storeConfig || {}, validCode = String(cfg.promoCouponCode || "").trim().toUpperCase(), pct = Number(cfg.promoCouponPercent || 0);
    if (!code) return window._tdAppliedCoupon = null, st && (st.className = "hidden text-[11px] font-bold", 
    st.textContent = ""), void ("function" == typeof renderCart && renderCart());
    validCode && pct > 0 && code === validCode ? (window._tdAppliedCoupon = {
      code: validCode,
      pct: Math.min(90, pct)
    }, st && (st.className = "text-[11px] font-extrabold text-emerald-700", st.textContent = "✅ تم تطبيق كود الخصم " + validCode + " (خصم " + window._tdAppliedCoupon.pct + "%)"), 
    "function" == typeof showToast && showToast("🎟️ تم تطبيق خصم " + window._tdAppliedCoupon.pct + "%")) : (window._tdAppliedCoupon = null, 
    st && (st.className = "text-[11px] font-bold text-rose-600", st.textContent = "⚠️ كود الخصم غير صحيح أو غير مفعّل حالياً")), 
    "function" == typeof renderCart && renderCart();
  };
  var origRenderCart = window.renderCart;
  "function" == typeof origRenderCart && (window.renderCart = function() {
    origRenderCart.apply(this, arguments);
    try {
      var cp = window._tdAppliedCoupon;
      if (!cp || !cp.pct) return;
      var _selC = (window.state && window.state.cart || []).filter((function(it) {
        return it && !1 !== it.selected;
      }));
      if ("function" == typeof tdFormatCartTotals) {
        var d = tdFormatCartTotals(_selC, cp.pct), pEl = document.getElementById("cartTotalPrimary"), sEl = document.getElementById("cartTotalSecondary");
        pEl && (pEl.textContent = d.primary), sEl && (sEl.textContent = (d.secondary ? d.secondary + " " : "") + "(بعد خصم " + cp.pct + "%)");
      }
    } catch (_) {}
  });
}(), function() {
  var CAT_PHOTOS = [ {
    id: "cat:نسائي",
    cat: "نسائي",
    label: "نسائي",
    img: "img/cat-women.webp"
  }, {
    id: "cat:رجالي",
    cat: "رجالي",
    label: "رجالي",
    img: "img/cat-men.webp"
  }, {
    id: "cat:أطفال",
    cat: "أطفال",
    label: "أطفال",
    img: "img/cat-kids.webp"
  }, {
    id: "cat:ساعات وإلكترونيات",
    cat: "ساعات وإلكترونيات",
    label: "ساعات وإلكترونيات",
    img: "img/cat-watches.webp"
  }, {
    id: "cat:إكسسوارات",
    cat: "إكسسوارات",
    label: "إكسسوارات",
    img: "img/cat-acc.webp"
  }, {
    id: "deals",
    label: "التخفيضات",
    img: "img/cat-deals.webp"
  }, {
    id: "newest",
    label: "وصل حديثاً",
    img: "img/cat-newest.webp"
  }, {
    id: "local",
    label: "محلي سريع",
    img: "img/cat-local.webp"
  } ];
  window.openAllCatsPage = function() {
    if ("function" != typeof window.openAllCatsModal) {
      var pg = function() {
        var shop = document.getElementById("tab-shop");
        if (!shop) return null;
        var pg = document.getElementById("tdAllCatsPage");
        if (!pg) {
          (pg = document.createElement("div")).id = "tdAllCatsPage", pg.className = "hidden";
          var anchor = document.getElementById("tdCategoryHero") || shop.firstElementChild;
          anchor && anchor.parentNode ? anchor.parentNode.insertBefore(pg, anchor) : shop.appendChild(pg);
        }
        var st = window.state || {}, prods = Array.isArray(st.products) ? st.products : [], cfg = st.storeConfig || {}, photos = cfg.categoryPhotos && "object" == typeof cfg.categoryPhotos ? cfg.categoryPhotos : {}, labels = cfg.categoryLabels && "object" == typeof cfg.categoryLabels ? cfg.categoryLabels : {}, hiddenArr = Array.isArray(cfg.hiddenQuickTabs) ? cfg.hiddenQuickTabs : [], removedArr = Array.isArray(cfg.removedCategories) ? cfg.removedCategories : [], seen = {}, items = [];
        function isSkipped(id, cat) {
          return -1 !== hiddenArr.indexOf(id) || cat && -1 !== removedArr.indexOf(cat);
        }
        function addDyn(raw) {
          var nm = String(raw && (raw.name || raw.label || raw) || "").trim();
          if (nm && "الكل" !== nm && !seen[nm] && !isSkipped("cat:" + nm, nm)) {
            seen[nm] = !0;
            var defImg = "نسائي" === nm ? "img/cat-women.webp" : "رجالي" === nm ? "img/cat-men.webp" : "أطفال" === nm ? "img/cat-kids.webp" : /ساع|إلكترون|الكترون/.test(nm) ? "img/cat-watches.webp" : /إكسسوار|اكسسوار/.test(nm) ? "img/cat-acc.webp" : "img/cat-all.webp";
            items.push({
              id: "cat:" + nm,
              cat: nm,
              label: labels["cat:" + nm] || nm,
              img: photos["cat:" + nm] || defImg
            });
          }
        }
        return CAT_PHOTOS.forEach((function(x) {
          if (!isSkipped(x.id, x.cat)) {
            var customImg = photos[x.id] || x.cat && photos["cat:" + x.cat] || x.img, customLbl = labels[x.id] || x.cat && labels["cat:" + x.cat] || x.label;
            seen[x.cat || x.id] = !0, items.push({
              id: x.id,
              cat: x.cat,
              label: customLbl,
              img: customImg
            });
          }
        })), (Array.isArray(cfg.dynamicCategories) ? cfg.dynamicCategories : []).forEach(addDyn), 
        (Array.isArray(cfg.categories) ? cfg.categories : []).forEach(addDyn), prods.forEach((function(p) {
          addDyn(p && p.category);
        })), pg.innerHTML = '<div style="background:linear-gradient(135deg,#064E3B 0%,#0F766E 65%,#115E59 100%);color:#fff;border-radius:18px;padding:14px 16px;margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:10px;"><div><div style="font-size:17px;font-weight:900;">جميع الفئات والأقسام</div><div style="font-size:11.5px;opacity:0.86;margin-top:2px;">اختر القسم لتصفح منتجاته في صفحة مستقلة</div></div><button type="button" onclick="window.closeAllCatsPage()" style="background:rgba(255,255,255,0.18);color:#fff;border:1px solid rgba(255,255,255,0.3);border-radius:999px;padding:6px 13px;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;">← الرئيسية</button></div><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding-bottom:24px;">' + items.map((function(it) {
          var cnt = function(it) {
            return "deals" === it.id ? prods.filter((function(p) {
              return Number(p.discount || 0) > 0;
            })).length : "newest" === it.id ? prods.length : "local" === it.id ? prods.filter((function(p) {
              return !p.isGlobal && !p.imported;
            })).length : prods.filter((function(p) {
              var c = String(p.category || "");
              return -1 !== c.indexOf(it.cat) || "ساعات وإلكترونيات" === it.cat && /ساع|إلكترون|الكترون/.test(c);
            })).length;
          }(it);
          return '<button type="button" onclick="' + (it.cat ? "window.closeAllCatsPage(true);window._applySheinCatTab('" + it.cat.replace(/'/g, "'") + "');" : "window.closeAllCatsPage(true);window._applyQuickChip('" + it.id + "');") + '" class="td-allcat-tile"><div class="td-allcat-imgwrap"><img src="' + it.img + '" alt="' + it.label + '" /></div><div class="td-allcat-name">' + it.label + '</div><div class="td-allcat-cnt">' + (cnt > 0 ? cnt + " منتج" : "تصفح القسم") + "</div></button>";
        })).join("") + "</div>", pg;
      }();
      pg && (document.body.classList.add("td-allcats-open"), pg.classList.remove("hidden"), 
      window.scrollTo({
        top: 0,
        behavior: "auto"
      }));
    } else window.openAllCatsModal();
  }, window.closeAllCatsPage = function(keepScroll) {
    document.body.classList.remove("td-allcats-open");
    var pg = document.getElementById("tdAllCatsPage");
    pg && pg.classList.add("hidden"), keepScroll || window.scrollTo({
      top: 0,
      behavior: "auto"
    });
  }, window.goHomeView = function() {
    window.closeAllCatsPage(!0), window._quickFilter = "all", window._dealsOnlyFilter = !1, 
    window._originQuickFilter = "", void 0 !== wishlistFilterActive && (wishlistFilterActive = !1);
    var sInp = document.getElementById("searchInput");
    sInp && sInp.value && (sInp.value = "", void 0 !== searchQuery && (searchQuery = "")), 
    window.__setStoreFilter && window.__setStoreFilter("الكل", "الكل", {
      dealsOnly: !1,
      sort: "newest",
      wishlist: !1
    }), "function" == typeof renderQuickFilterChips && renderQuickFilterChips(), "function" == typeof renderNoonDealsStrip && renderNoonDealsStrip(), 
    "function" == typeof window.__syncCategoryPageView && window.__syncCategoryPageView(), 
    "function" == typeof window.__tdMarkRailActive && window.__tdMarkRailActive(), "function" == typeof window.__tdJumpHomePane && window.__tdJumpHomePane(), 
    window.scrollTo({
      top: 0,
      behavior: "auto"
    }), requestAnimationFrame((function() {
      window.scrollTo(0, 0);
    })), setTimeout((function() {
      window.scrollTo(0, 0);
    }), 80);
  };
  var origQuick = window._applyQuickChip;
  window._applyQuickChip = function(id) {
    if ("allcats" !== id || "function" != typeof window.openAllCatsPage) {
      if ("all" !== id) return window.closeAllCatsPage(!0), "function" == typeof origQuick ? origQuick.apply(this, arguments) : void 0;
      window.goHomeView();
    } else window.openAllCatsPage();
  };
  var origCat = window._applySheinCatTab;
  window._applySheinCatTab = function(catName) {
    if ("جميع الفئات" !== catName || "function" != typeof window.openAllCatsPage) return window.closeAllCatsPage(!0), 
    "function" == typeof origCat ? origCat.apply(this, arguments) : void 0;
    window.openAllCatsPage();
  };
}(), function() {
  var currentCatSort = "newest", _tdCatPageSig = "", _tdCatPageShown = 24, _tdCatPageObs = null;
  function renderIsolatedCategoryPage() {
    var shop = document.getElementById("tab-shop");
    if (shop) {
      var cat = void 0 !== activeCategory ? activeCategory : "الكل", qf = window._quickFilter || "all", sq = (document.getElementById("searchInput")?.value || "").trim(), isHome = "الكل" === cat && "all" === qf && !sq, pg = document.getElementById("tdCategoryPage");
      if (isHome) pg && pg.classList.add("hidden"); else {
        if (!pg) {
          (pg = document.createElement("div")).id = "tdCategoryPage";
          var heroEl = document.getElementById("tdCategoryHero");
          heroEl && heroEl.parentNode ? heroEl.parentNode.insertBefore(pg, heroEl.nextSibling) : shop.appendChild(pg);
        }
        pg.classList.remove("hidden");
        var arr, mode, copy, fin, filtered = (arr = function(prods, cat, qf, sq) {
          return prods.filter((function(p) {
            if (!p) return !1;
            if (sq) for (var normFn = window.tdNormAr || function(x) {
              return String(x || "").toLowerCase();
            }, hay = normFn(String(p.name || "") + " " + String(p.desc || "") + " " + String(p.category || "")), toks = normFn(sq).split(" ").filter(Boolean), ti = 0; ti < toks.length; ti++) if (-1 === hay.indexOf(toks[ti])) return !1;
            if (cat && "الكل" !== cat) {
              var pc = String(p.category || "");
              if ("ساعات وإلكترونيات" === cat) {
                if (-1 === pc.indexOf(cat) && !/ساع|إلكترون|الكترون/.test(pc)) return !1;
              } else if (-1 === pc.indexOf(cat)) return !1;
              var sub = void 0 !== activeSubCategory ? activeSubCategory : "الكل";
              if (sub && "الكل" !== sub && -1 === (String(p.subCategory || "") + " " + String(p.name || "") + " " + String(p.desc || "")).indexOf(sub)) return !1;
            } else if ("deals" === qf) {
              if (!(Number(p.discount || 0) > 0 || p.isDeal)) return !1;
            } else if ("local" === qf) {
              if (tdIsGlobalProd(p)) return !1;
            } else if ("global" === qf && !tdIsGlobalProd(p)) return !1;
            return !0;
          }));
        }(window.state && Array.isArray(window.state.products) ? window.state.products : [], cat, qf, sq), 
        mode = currentCatSort, copy = arr.slice(), fin = function(p) {
          return Number(p.priceUsd || 0) * (1 - Number(p.discount || 0) / 100);
        }, "deals" === mode ? copy.sort((function(a, b) {
          return Number(b.discount || 0) - Number(a.discount || 0);
        })) : "price_asc" === mode ? copy.sort((function(a, b) {
          return fin(a) - fin(b);
        })) : "price_desc" === mode && copy.sort((function(a, b) {
          return fin(b) - fin(a);
        })), copy), cntEl = document.getElementById("productCount");
        cntEl && (cntEl.textContent = filtered.length + " منتج");
        var sEl = document.getElementById("tdCatHeroSub");
        sEl && (sEl.textContent = "متوفر الآن: " + filtered.length + " منتج");
        var wishSet = new Set(window.state && Array.isArray(window.state.wishlist) ? window.state.wishlist.map(String) : []), esc = function(s) {
          return String(null == s ? "" : s).replace(/[&<>"']/g, (function(c) {
            return {
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;"
            }[c];
          }));
        }, _cSig = [ cat, qf, sq, currentCatSort, filtered.length ].join("|");
        if (_cSig !== _tdCatPageSig && (_tdCatPageSig = _cSig, _tdCatPageShown = 24), _tdCatPageObs && (_tdCatPageObs.disconnect(), 
        _tdCatPageObs = null), cardsHtml = filtered.length ? '<div id="tdCatPageGrid" class="td-cat-resp-grid">' + filtered.slice(0, _tdCatPageShown).map((function(p) {
          var img = p.image || Array.isArray(p.images) && p.images[0] || "", disc = Number(p.discount || 0), rawUsd = Number(p.priceUsd || 0), fUsd = rawUsd * (1 - disc / 100), dp = "function" == typeof window.getDisplayPrice ? window.getDisplayPrice(fUsd, p) : null, priceTxt = dp ? dp.primary : "function" == typeof window.formatPrice ? window.formatPrice(fUsd, p) : "$" + fUsd.toFixed(0), secTxt = dp ? dp.secondary : "", oldSypTxt = dp ? dp.oldSyp : "", oldTxt = disc > 0 ? "function" == typeof window.getDisplayPrice ? window.getDisplayPrice(rawUsd, p).primary : "$" + rawUsd.toFixed(0) : "", liked = wishSet.has(String(p.id));
          return tdIsGlobalProd(p), '<article data-cat-pid="' + esc(p.id) + '" class="product-card bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm cursor-pointer flex flex-col" style="text-align:right;"><div class="relative bg-stone-100 pc-img-wrap" style="overflow:hidden;"><img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="eager" decoding="async" style="width:100%;height:100%;display:block;" />' + (disc > 0 ? '<span class="absolute top-2 right-2 bg-rose-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full">-' + Math.round(disc) + "%</span>" : "") + '<button type="button" data-cat-wish="' + esc(p.id) + '" class="td-lux-wish-btn' + (liked ? " liked" : "") + '" aria-label="المفضلة">' + (liked ? "♥" : "♡") + '</button></div><div class="p-2.5 flex-1 flex flex-col justify-between gap-1.5"><div class="flex items-center justify-between gap-1.5"><span class="text-[10px] font-bold text-emerald-700 truncate">' + esc(window.tdFormatCatSub(p) || "TrendAB") + '</span><span class="td-origin-pill ' + (tdIsGlobalProd(p) ? "is-global" : "is-local") + '">' + (tdIsGlobalProd(p) ? "🌍 عالمي" : "محلي") + '</span></div><h3 class="text-xs font-extrabold text-stone-900 line-clamp-2 leading-snug">' + esc(p.name) + '</h3><div class="pt-0.5"><div class="td-price-main text-sm font-black text-stone-900">' + esc(priceTxt) + "</div>" + (secTxt && secTxt !== oldSypTxt ? '<div class="text-[10px] text-stone-500">' + esc(secTxt) + "</div>" : "") + (oldSypTxt ? '<div class="text-[10px] font-bold text-stone-400">' + esc(oldSypTxt) + "</div>" : "") + (oldTxt ? '<div class="text-[10px] text-stone-400 line-through">' + esc(oldTxt) + "</div>" : "") + "</div></div></article>";
        })).join("") + "</div>" : '<div class="td-cat-empty-card" style="padding:48px 18px;text-align:center;background:#fff;border-radius:18px;border:1px solid rgba(15,118,110,0.1);margin-top:8px;"><div style="font-size:14px;font-weight:900;color:#0f172a;margin-bottom:6px;">لا توجد منتجات في هذا القسم حالياً</div><div style="font-size:12px;color:#64748b;margin-bottom:14px;">سيتم إضافة منتجات جديدة قريباً</div><button type="button" onclick="window.goHomeView()" style="background:#0f766e;color:#fff;border:none;border-radius:999px;padding:8px 18px;font-size:12px;font-weight:800;cursor:pointer;">← العودة للرئيسية</button></div>', 
        pg.innerHTML = '<div class="h-scroll" style="display:flex;align-items:center;gap:8px;padding:8px 0 10px;"><button type="button" data-cat-filter="1" class="td-cat-sort-pill td-cat-filter-btn" style="flex-shrink:0;padding:6px 12px;border-radius:999px;font-size:11.5px;font-weight:700;border:1px solid #0f766e;background:#ecfdf5;color:#0f766e;cursor:pointer;display:inline-flex;align-items:center;gap:4px;">🎛️ تصفية</button>' + [ {
          id: "newest",
          label: "الأحدث"
        }, {
          id: "deals",
          label: "الأعلى خصماً"
        }, {
          id: "price_asc",
          label: "الأقل سعراً"
        }, {
          id: "price_desc",
          label: "الأعلى سعراً"
        } ].map((function(b) {
          var on = currentCatSort === b.id;
          return '<button type="button" class="td-cat-sort-pill' + (on ? " active" : "") + '" data-catsort="' + b.id + '" style="flex-shrink:0;padding:6px 13px;border-radius:999px;font-size:11.5px;font-weight:700;border:1px solid ' + (on ? "#0f766e" : "rgba(15,23,42,0.12)") + ";background:" + (on ? "#0f766e" : "#ffffff") + ";color:" + (on ? "#ffffff" : "#334155") + ';cursor:pointer;">' + b.label + "</button>";
        })).join("") + "</div>" + cardsHtml, pg.onclick = function(e) {
          if (e.target && e.target.closest && e.target.closest("[data-cat-filter]")) if (e.stopPropagation(), 
          "function" == typeof window.openFilterDrawer) window.openFilterDrawer(); else {
            var ob = document.querySelector("#tdOrigSortFilterBar button");
            ob && ob.click();
          } else {
            var wb = e.target && e.target.closest ? e.target.closest("[data-cat-wish]") : null;
            if (wb) return e.stopPropagation(), "function" == typeof window.toggleWishlist && window.toggleWishlist(wb.getAttribute("data-cat-wish")), 
            void (wishlistFilterActive && renderIsolatedCategoryPage());
            var card = e.target && e.target.closest ? e.target.closest("[data-cat-pid]") : null;
            card && "function" == typeof window.openProductModal && window.openProductModal(card.getAttribute("data-cat-pid"));
          }
        }, pg.querySelectorAll("[data-catsort]").forEach((function(btn) {
          btn.onclick = function() {
            currentCatSort = btn.getAttribute("data-catsort") || "newest", renderIsolatedCategoryPage();
          };
        })), filtered.length > _tdCatPageShown) {
          var _cpGrid = document.getElementById("tdCatPageGrid");
          if (_cpGrid) {
            var _sent = document.createElement("div");
            _sent.id = "tdCatPageMoreWrap", _sent.className = "td-load-more-wrap", _sent.innerHTML = '<button type="button" id="tdCatPageMoreBtn" class="td-load-more-btn">تحميل المزيد (' + (filtered.length - _tdCatPageShown) + ")</button>", 
            _cpGrid.appendChild(_sent);
            var _loadMoreCatPage = function() {
              _tdCatPageShown = Math.min(_tdCatPageShown + 24, filtered.length), renderIsolatedCategoryPage();
            }, _cpBtn = document.getElementById("tdCatPageMoreBtn");
            _cpBtn && (_cpBtn.onclick = _loadMoreCatPage), "IntersectionObserver" in window && (_tdCatPageObs = new IntersectionObserver((function(es) {
              es.some((function(e) {
                return e.isIntersecting;
              })) && _loadMoreCatPage();
            }), {
              rootMargin: "400px 0px"
            })).observe(_sent);
          }
        }
      }
    }
  }
  window.renderIsolatedCategoryPage = renderIsolatedCategoryPage, window.__renderIsolatedCategoryPage = renderIsolatedCategoryPage;
  var prevSync = window.__syncCategoryPageView;
  window.__syncCategoryPageView = function() {
    "function" == typeof prevSync && prevSync(), renderIsolatedCategoryPage();
  }, document.addEventListener("DOMContentLoaded", (function() {
    setTimeout((function() {
      if ("function" == typeof window.renderShop && !window.__tdV160IsoWrap) {
        window.__tdV160IsoWrap = !0;
        var orig = window.renderShop;
        window.renderShop = function() {
          var r = orig.apply(this, arguments);
          return renderIsolatedCategoryPage(), r;
        };
      }
      renderIsolatedCategoryPage();
    }), 300);
  }));
}(), function() {
  var isDraft = !1;
  try {
    isDraft = /[?&]preview=draft\b/.test(location.search);
  } catch (_) {}
  function applyFullThemeFromCfg(cfg) {
    if (cfg && "object" == typeof cfg) {
      if (!0 === cfg.isDefaultTheme || 0 === cfg.storePaletteVersion) {
        var _h = document.querySelector("header");
        _h && _h.style.removeProperty("background");
        var _n = document.querySelector("nav.souq-nav, nav.fixed.bottom-0, #bottomNavBar");
        _n && _n.style.removeProperty("background");
        var _ds = document.getElementById("tdDynamicThemeStyle");
        return _ds && _ds.remove(), void tdApplyDynamicPalette(cfg);
      }
      var root = document.documentElement;
      if (cfg.primaryColor && root.style.setProperty("--td-primary", cfg.primaryColor), 
      cfg.accentColor && root.style.setProperty("--td-accent", cfg.accentColor), cfg.headerBg && "#ffffff" !== cfg.headerBg.toLowerCase()) {
        var hdr = document.querySelector("header");
        hdr && hdr.style.setProperty("background", cfg.headerBg, "important");
      } else {
        var hdr2 = document.querySelector("header");
        hdr2 && hdr2.style.removeProperty("background");
      }
      if (cfg.navBg && "#ffffff" !== cfg.navBg.toLowerCase()) {
        var nav = document.querySelector("nav.souq-nav, nav.fixed.bottom-0, #bottomNavBar");
        nav && nav.style.setProperty("background", cfg.navBg, "important");
      } else {
        var nav2 = document.querySelector("nav.souq-nav, nav.fixed.bottom-0, #bottomNavBar");
        nav2 && nav2.style.removeProperty("background");
      }
      var priLight, priDark, _isDarkBrand = function(c) {
        return !c;
      }, pri = _isDarkBrand(cfg.primaryColor) ? "#0f766e" : cfg.primaryColor, drw = _isDarkBrand(cfg.drawerBg) ? pri : cfg.drawerBg, hro = _isDarkBrand(cfg.heroBg) ? pri : cfg.heroBg, stEl = document.getElementById("tdDynamicThemeStyle");
      if (stEl || ((stEl = document.createElement("style")).id = "tdDynamicThemeStyle", 
      document.head.appendChild(stEl)), tdApplyDynamicPalette(cfg), priLight = getComputedStyle(document.documentElement).getPropertyValue("--brand-primary-darktext").trim() || getComputedStyle(document.documentElement).getPropertyValue("--brand-primary-light").trim() || pri, 
      priDark = getComputedStyle(document.documentElement).getPropertyValue("--brand-primary-dark").trim() || pri, 
      stEl.textContent = "#tdCategoryHero{background:linear-gradient(135deg," + hro + " 0%," + priDark + " 100%) !important}.td-drawer-hero{background:linear-gradient(135deg," + drw + " 0%," + priDark + " 100%) !important}.td-shein-tab.active{color:" + pri + " !important;border-bottom-color:" + pri + " !important}html[data-theme='dark'] .td-shein-tab.active{color:" + priLight + " !important;border-bottom-color:" + priLight + " !important}.text-emerald-700,.text-emerald-600{color:" + pri + " !important}html[data-theme='dark'] .text-emerald-700,html[data-theme='dark'] .text-emerald-600{color:" + priLight + " !important}.bg-emerald-600,.bg-emerald-700,.theme-primary-bg,#modalAddToCartBtn:not(:disabled),.pc .td-add,#tdCartStickyBar .td-go-cart,#tdAiFloatBtn,.td-ai-send-btn{background-color:" + pri + " !important;border-color:" + pri + " !important}nav.souq-nav .nav-btn.active{color:" + pri + " !important}html[data-theme='dark'] nav.souq-nav .nav-btn.active{color:" + priLight + " !important}#modalSizes button.theme-primary-bg,#modalColors button.theme-primary-bg{background-color:" + pri + " !important;border-color:" + pri + " !important;color:#fff !important}html[data-theme='dark'] #modalSizes button.theme-primary-bg,html[data-theme='dark'] #modalColors button.theme-primary-bg{background-color:" + pri + " !important;border-color:" + priLight + " !important;color:#fff !important;box-shadow:0 0 0 2px var(--brand-primary-border-dark) !important}.td-trust-bar .td-tb-item svg{color:" + pri + " !important}html[data-theme='dark'] .td-trust-bar .td-tb-item svg{color:" + priLight + " !important}.td-stock-badge.in-stock{background:var(--brand-primary-soft) !important;color:" + pri + " !important;border-color:var(--brand-primary-border) !important}html[data-theme='dark'] .td-stock-badge.in-stock{background:var(--brand-primary-soft-dark) !important;color:" + priLight + " !important;border-color:var(--brand-primary-border-dark) !important}#tdHeroTrustStrip{color:" + pri + " !important;border-color:var(--brand-primary-border) !important;background:var(--brand-primary-soft) !important}html[data-theme='dark'] #tdHeroTrustStrip{color:" + priLight + " !important;border-color:var(--brand-primary-border-dark) !important;background:var(--brand-primary-soft-dark) !important}header #headerBrandSub,#headerBrandSub,#footerBrandSub,#footerTagline,#footerBrandMark{color:var(--brand-support," + pri + ") !important}html[data-theme='dark'] header #headerBrandSub,html[data-theme='dark'] #headerBrandSub{color:" + priLight + " !important}#tdBrowserAppBanner,.td-bab-banner{background:linear-gradient(135deg," + priDark + " 0%," + pri + " 100%) !important;border-color:var(--brand-primary-border) !important}.td-bab-btn{color:" + pri + " !important}.td-shein-tab.active::after{background:linear-gradient(90deg," + pri + ",var(--brand-accent," + priLight + ")) !important}#tdCatRail .td-rail-item[data-rail='allcats'] .td-rail-ico{background:var(--brand-primary-soft) !important;color:" + pri + " !important;border-color:var(--brand-primary-border) !important}html[data-theme='dark'] #tdCatRail .td-rail-item[data-rail='allcats'] .td-rail-ico{background:var(--brand-primary-soft-dark) !important;color:" + priLight + " !important;border-color:var(--brand-primary-border-dark) !important}#temuTrustBar{background:var(--brand-primary-soft) !important;border-color:var(--brand-primary-border) !important;color:" + pri + " !important}html[data-theme='dark'] #temuTrustBar{background:var(--brand-primary-soft-dark) !important;border-color:var(--brand-primary-border-dark) !important;color:" + priLight + " !important}nav.souq-nav .nav-btn.is-active,.td-stp-nav-btn.is-active,.td-stp-nav-btn.text-stone-900{color:" + pri + " !important}html[data-theme='dark'] nav.souq-nav .nav-btn.is-active,html[data-theme='dark'] .td-stp-nav-btn.is-active,html[data-theme='dark'] .td-stp-nav-btn.text-stone-900{color:" + priLight + " !important}.ai-prompt-bubble{border-bottom-color:var(--brand-extra,var(--brand-accent," + pri + ")) !important}html:not([data-theme='dark']) body{background-color:#F8F9FA !important;color:#1c1917 !important}html:not([data-theme='dark']) .pc,html:not([data-theme='dark']) .td-allcat-vrow{background-color:#ffffff !important}#tdDraftPreviewBar{background:linear-gradient(90deg," + pri + "," + priDark + ") !important}#tdDrawerHero .tdh-title span{color:rgba(255,255,255,0.92) !important}.tdc-ic,#noonMenuBody > div > button > span:first-child > span:first-child{background:var(--brand-primary-soft) !important;color:" + pri + " !important}html[data-theme='dark'] .tdc-ic,html[data-theme='dark'] #noonMenuBody > div > button > span:first-child > span:first-child{background:var(--brand-primary-soft-dark) !important;color:" + priLight + " !important}.td-cats-modal-badge,.td-allcat-vchev{background:var(--brand-primary-soft) !important;color:" + pri + " !important}.td-allcat-vcnt{color:" + pri + " !important}html[data-theme='dark'] .td-cats-modal-badge,html[data-theme='dark'] .td-allcat-vchev{background:var(--brand-primary-soft-dark) !important;color:" + priLight + " !important}html[data-theme='dark'] .td-allcat-vcnt{color:" + priLight + " !important}.td-cat-sort-pill.active{background:" + pri + " !important;border-color:" + pri + " !important;color:#ffffff !important}.td-cat-sort-pill.td-cat-filter-btn{background:var(--brand-primary-soft) !important;color:" + pri + " !important;border-color:var(--brand-primary-border) !important}html[data-theme='dark'] .td-cat-sort-pill.active{background:" + pri + " !important;border-color:" + priLight + " !important;color:#ffffff !important}html[data-theme='dark'] .td-cat-sort-pill.td-cat-filter-btn{background:var(--brand-primary-soft-dark) !important;color:" + priLight + " !important;border-color:var(--brand-primary-border-dark) !important}.bg-emerald-50{background-color:var(--brand-primary-soft) !important}.border-emerald-200,.border-emerald-300,.border-emerald-500{border-color:var(--brand-primary-border) !important}.text-emerald-800{color:" + pri + " !important}html[data-theme='dark'] .text-emerald-800,html[data-theme='dark'] #tdFullSearchBody .td-fs-chip.bg-emerald-50{color:" + priLight + " !important}html[data-theme='dark'] #tdFullSearchBody .td-fs-chip.bg-emerald-50{background:var(--brand-primary-soft-dark) !important;border-color:var(--brand-primary-border-dark) !important}#aiSendBtn{background:linear-gradient(135deg," + pri + "," + priDark + ") !important}footer span[style*='#0f766e'],footer span[style*='#15803d']{color:" + pri + " !important}html[data-theme='dark'] footer span[style*='#0f766e'],html[data-theme='dark'] footer span[style*='#15803d']{color:" + priLight + " !important}html[data-theme='dark'] .trendab-hdr-main{color:#f8fafc !important}#temuTrustBar .td-tb-item,#temuTrustBar .td-tb-item svg{color:" + pri + " !important}html[data-theme='dark'] #temuTrustBar .td-tb-item,html[data-theme='dark'] #temuTrustBar .td-tb-item svg{color:" + priLight + " !important}.tdh-login,#tdDrawerAccountBtn{color:" + pri + " !important}.tdh-login.is-signed,#tdDrawerAccountBtn.is-signed{color:#ffffff !important}#noonMenuPanel button[aria-label='إغلاق']{color:" + pri + " !important}html[data-theme='dark'] #noonMenuPanel button[aria-label='إغلاق']{color:#f8fafc !important}#tdFullSearchInputWrap{border-color:var(--brand-primary-border) !important}#tdFsCamBtn{color:" + pri + " !important}html[data-theme='dark'] #tdFsCamBtn{color:" + priLight + " !important}#tdFullSearchGo{background:" + pri + " !important;color:#ffffff !important}.td-rail-all{background:var(--brand-primary-soft) !important;color:" + pri + " !important}html[data-theme='dark'] .td-rail-all{background:var(--brand-primary-soft-dark) !important;color:" + priLight + " !important}.td-mini-bag{background:" + pri + " !important;color:#ffffff !important}.td-cats-back-pill{background:var(--brand-primary-soft) !important;color:" + pri + " !important;border-color:var(--brand-primary-border) !important}html[data-theme='dark'] .td-cats-back-pill{background:var(--brand-primary-soft-dark) !important;color:" + priLight + " !important;border-color:var(--brand-primary-border-dark) !important}.td-step-btn{border-color:" + pri + " !important;color:" + pri + " !important}.td-step-btn:active,.td-piece-tab.on,.td-crop-btn.on,.tsr-pill.active,.td-vs-pill.on{background:" + pri + " !important;border-color:" + pri + " !important;color:#ffffff !important}.td-vs-sort.on,#tdAliStatusBar{color:" + pri + " !important}html[data-theme='dark'] .tsr-pill.active{background:" + pri + " !important;border-color:" + priLight + " !important;color:#ffffff !important}html[data-theme='dark'] .trendab-hdr-ab{background:none !important;-webkit-text-fill-color:" + priLight + " !important;color:" + priLight + " !important}.trendab-hdr-ab{background:linear-gradient(135deg," + priLight + "," + pri + ") !important;-webkit-background-clip:text !important;-webkit-text-fill-color:transparent !important;color:" + pri + " !important}#tdDrawerHero .tdh-name span,#tdDrawerHero .tdh-title span{color:rgba(255,255,255,0.92) !important}html[data-theme='dark'] .tdh-login:not(.is-signed),html[data-theme='dark'] #tdDrawerAccountBtn:not(.is-signed){background:#181b22 !important;color:#ffffff !important;border-color:rgba(255,255,255,0.16) !important}html[data-theme='dark'] .tdh-login.is-signed,html[data-theme='dark'] #tdDrawerAccountBtn.is-signed{background:rgba(24,27,34,0.88) !important;color:#ffffff !important;border-color:rgba(255,255,255,0.28) !important}html[data-theme='dark'] .td-shein-tab.active::after{background:linear-gradient(90deg," + pri + "," + priLight + ") !important}html body #tdProdJumpTabs button.on{color:" + pri + " !important;border-bottom-color:" + pri + " !important}html[data-theme='dark'] body #tdProdJumpTabs button.on{color:" + priLight + " !important;border-bottom-color:" + priLight + " !important}html:not([data-theme='dark']) #tdCatsTopBar{background:linear-gradient(135deg," + priDark + " 0%," + pri + " 100%) !important}.td-perk-ico{background:var(--brand-primary-soft) !important;color:" + pri + " !important}html[data-theme='dark'] .td-perk-ico{background:var(--brand-primary-soft-dark) !important;color:" + priLight + " !important}html body .td-cats-back-pill,html body #tdCatsBackToGrid,html body #tdCatsEmptyBack{background:var(--brand-primary-soft) !important;color:" + pri + " !important;border-color:var(--brand-primary-border) !important}html[data-theme='dark'] body .td-cats-back-pill,html[data-theme='dark'] body #tdCatsBackToGrid,html[data-theme='dark'] body #tdCatsEmptyBack{background:var(--brand-primary-soft-dark) !important;color:" + priLight + " !important;border-color:var(--brand-primary-border-dark) !important}#allCatsModalBody .td-allcat-cnt{color:" + pri + " !important}html[data-theme='dark'] #allCatsModalBody .td-allcat-cnt{color:" + priLight + " !important}.td-acc-header,.td-auth-hero{background:linear-gradient(135deg," + priDark + " 0%," + pri + " 100%) !important;border-bottom-color:var(--brand-primary-border) !important}.td-stp-login-card{border-color:var(--brand-primary-border) !important}html[data-theme='dark'] .td-stp-login-card{border-color:var(--brand-primary-border-dark) !important}.td-stp-login-top{background:linear-gradient(145deg," + priDark + " 0%," + pri + " 100%) !important}.td-acc-tab.is-active{color:" + pri + " !important}html[data-theme='dark'] .td-acc-tab.is-active{background:linear-gradient(135deg," + pri + "," + priDark + ") !important;color:#ffffff !important;box-shadow:0 3px 10px var(--brand-primary-border-dark) !important}.td-acc-badge{background:var(--brand-primary-soft) !important;color:" + pri + " !important}.td-acc-save-btn{background:linear-gradient(135deg," + pri + " 0%," + priDark + " 100%) !important;box-shadow:0 6px 16px var(--brand-primary-border) !important}.td-acc-input:focus{border-color:" + pri + " !important;box-shadow:0 0 0 3px var(--brand-primary-soft) !important}.td-ostep-ic{color:" + pri + " !important}html[data-theme='dark'] .td-ostep-ic{background:var(--brand-primary-soft-dark) !important;color:" + priLight + " !important}.td-ostep-cnt,.td-avatar-cam{background:" + pri + " !important;color:#ffffff !important}.td-hub-more{color:" + pri + " !important}html[data-theme='dark'] .td-hub-more{color:" + priLight + " !important}.tfd-chip.active,.tfd-apply-btn,.tf-badge,.ts-all-btn,.tp-chip.active{background:" + pri + " !important;border-color:" + pri + " !important;color:#ffffff !important}.tfd-price-main,.tsr-cat{color:" + pri + " !important}html[data-theme='dark'] .tfd-price-main,html[data-theme='dark'] .tsr-cat{color:" + priLight + " !important}.tfd-fill{background:linear-gradient(90deg," + pri + "," + priLight + ") !important}.tfd-thumb{border-color:" + pri + " !important}.trendab-filter-trigger.has-filters,.ts-chip-hot{background:var(--brand-primary-soft) !important;border-color:var(--brand-primary-border) !important;color:" + pri + " !important}html[data-theme='dark'] .trendab-filter-trigger.has-filters,html[data-theme='dark'] .ts-chip-hot{background:var(--brand-primary-soft-dark) !important;border-color:var(--brand-primary-border-dark) !important;color:" + priLight + " !important}.td-ali-box.dragging{border-color:" + priLight + " !important}html body #tdAiPop{background:linear-gradient(135deg,#ffffff 0%,var(--brand-primary-soft) 100%) !important;box-shadow:0 6px 18px rgba(15,23,42,.16),0 0 0 1px var(--brand-primary-border) !important}html[data-theme='dark'] body #tdAiPop{color:#f8fafc !important;background:linear-gradient(135deg,#1e293b 0%," + priDark + " 100%) !important;box-shadow:0 6px 18px rgba(0,0,0,.5),0 0 0 1px var(--brand-primary-border-dark) !important}", 
      cfg.brandColor && document.querySelectorAll(".brand-title, .brand-sub, #footerBrandTitle").forEach((function(el) {
        el.style.setProperty("color", cfg.brandColor, "important");
      })), cfg.brandName && document.querySelectorAll(".brand-title, #footerBrandTitle").forEach((function(el) {
        el.textContent = cfg.brandName;
      })), cfg.brandSub && document.querySelectorAll(".brand-sub, #footerBrandSub").forEach((function(el) {
        el.textContent = cfg.brandSub;
      })), cfg.footerTagline) {
        var ft = document.getElementById("footerTagline");
        ft && (ft.textContent = cfg.footerTagline);
      }
    }
  }
  document.addEventListener("DOMContentLoaded", (function() {
    setTimeout((function() {
      window.state && window.state.storeConfig && applyFullThemeFromCfg(window.state.storeConfig), 
      async function() {
        if (isDraft) {
          !function() {
            if (!document.getElementById("tdDraftPreviewBar")) {
              var bar = document.createElement("div");
              bar.id = "tdDraftPreviewBar", bar.style.cssText = "position:sticky;top:0;z-index:9999;background:linear-gradient(90deg,#0f766e,#0d9488);color:#fff;padding:7px 12px;font-size:11.5px;font-weight:900;display:flex;align-items:center;justify-content:space-between;gap:8px;box-shadow:0 4px 12px rgba(0,0,0,0.2);", 
              bar.innerHTML = '<span>👁️ وضع المعاينة الخاصة — مسودة غير منشورة للزبائن</span><button type="button" onclick="location.href=location.pathname" style="background:rgba(255,255,255,0.22);color:#fff;border:1px solid rgba(255,255,255,0.35);border-radius:999px;padding:3px 10px;font-size:11px;font-weight:800;cursor:pointer;">خروج</button>', 
              document.body.insertBefore(bar, document.body.firstChild);
            }
          }();
          try {
            var res = await fetch("https://bushra-online-4f2d7-default-rtdb.firebaseio.com/storeConfigDraft.json?t=" + Date.now(), {
              cache: "no-store"
            });
            if (!res.ok) return;
            var draft = await res.json();
            if (draft && "object" == typeof draft) {
              if (window.state && (window.state.storeConfig = draft), "function" == typeof window.applyStoreConfig) try {
                window.applyStoreConfig();
              } catch (_) {}
              if ("function" == typeof window.applyStoreConfigToDom) try {
                window.applyStoreConfigToDom();
              } catch (_) {}
              if (applyFullThemeFromCfg(draft), "function" == typeof window.renderShop) try {
                window.renderShop();
              } catch (_) {}
            }
          } catch (_) {}
        }
      }();
    }), 350);
  }));
}(), "function" != typeof window.toggleWishlist && (window.toggleWishlist = function(pid) {
  if (pid && window.state) {
    Array.isArray(window.state.wishlist) || (window.state.wishlist = []);
    var s = String(pid), idx = window.state.wishlist.indexOf(s);
    -1 === idx ? window.state.wishlist.push(s) : window.state.wishlist.splice(idx, 1);
    var liked = -1 === idx;
    document.querySelectorAll('[data-cat-wish="' + s + '"], [data-vp-wish="' + s + '"]').forEach((function(b) {
      b.classList.toggle("liked", liked), b.textContent = liked ? "♥" : "♡";
    }));
    try {
      window.TrendABAndroid && window.TrendABAndroid.hapticTap && window.TrendABAndroid.hapticTap();
    } catch (_) {}
    try {
      "function" == typeof saveState && saveState();
    } catch (_) {}
    try {
      "function" == typeof updateBadges && updateBadges();
    } catch (_) {}
    "function" == typeof window.showToast && window.showToast(liked ? "أُضيف للمفضلة ♥" : "أُزيل من المفضلة");
  }
}), function() {
  if (!window.__tdV255Booted) {
    window.__tdV255Booted = !0, document.addEventListener("load", (function(e) {
      markImgLoaded(e.target);
    }), !0), document.addEventListener("error", (function(e) {
      var im = e.target;
      if (im && "IMG" === im.tagName) {
        var src = im.getAttribute("data-td-retry-src") || im.currentSrc || im.src || "";
        if (src && 0 !== src.indexOf("data:")) {
          var cnt = Number(im.dataset.tdRetryCnt || 0);
          cnt < 3 && (im.dataset.tdRetryCnt = String(cnt + 1), setTimeout((function() {
            try {
              var base = src.replace(/([?&])r=\d+/g, "").replace(/[?&]$/, "");
              im.src = base + (-1 === base.indexOf("?") ? "?" : "&") + "r=" + Date.now();
            } catch (_) {}
          }), 1600 * (cnt + 1)));
        }
      }
    }), !0), "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", scanLoadedImages) : scanLoadedImages(), 
    setInterval((function(){document.hidden||scanLoadedImages()}), 5000), window.addEventListener("online", (function() {
      document.querySelectorAll("img[data-td-retry-src],img.td-img-hidden").forEach((function(im) {
        var s = im.getAttribute("data-td-retry-src") || im.src;
        if (s && 0 !== s.indexOf("data:")) {
          im.dataset.tdRetryCnt = "0";
          var b = s.replace(/([?&])r=\d+/g, "").replace(/[?&]$/, "");
          try {
            im.src = b + (-1 === b.indexOf("?") ? "?" : "&") + "r=" + Date.now();
          } catch (_) {}
        }
      }));
    }));
    var origOpenAcc = window.openMyAccountModal;
    "function" == typeof origOpenAcc && (window.openMyAccountModal = function() {
      var res = origOpenAcc.apply(this, arguments);
      try {
        var list = JSON.parse(localStorage.getItem("trendab_my_orders_v1") || "[]");
        if (list.length) {
          var base = (void 0 !== CLOUD_DB_URL && CLOUD_DB_URL ? CLOUD_DB_URL : "https://bushra-online-4f2d7-default-rtdb.firebaseio.com").replace(/\/$/, "");
          Promise.all(list.slice(0, 15).map((function(o) {
            if (!o || !o.id) return Promise.resolve(!1);
            var oidEnc = encodeURIComponent(o.id), tsNow = Date.now();
            return fetch(base + "/orderStatus/" + oidEnc + ".json?t=" + tsNow, {
              cache: "no-store"
            }).then((function(r) {
              return r.ok ? r.json().then((function(d) {
                return {
                  ok: !0,
                  d: d
                };
              })) : {
                ok: !1,
                d: null
              };
            })).then((function(res1) {
              if (res1.ok && res1.d && res1.d.status) {
                if (res1.d.status !== o.status) {
                  if (o.status = res1.d.status, window.state && Array.isArray(window.state.orders)) {
                    var so = window.state.orders.find((function(x) {
                      return x && x.id === o.id;
                    }));
                    so && (so.status = res1.d.status);
                  }
                  return !0;
                }
                return !1;
              }
              return fetch(base + "/orders/" + oidEnc + ".json?t=" + tsNow, {
                cache: "no-store"
              }).then((function(r2) {
                return r2.ok ? r2.json().then((function(d2) {
                  return {
                    ok: !0,
                    d: d2
                  };
                })) : {
                  ok: !1,
                  d: null
                };
              })).then((function(res2) {
                if (!res2.ok) return !1;
                var nextSt = res2.d && res2.d.status ? res2.d.status : null === res2.d ? "ملغي / محذوف ❌" : "";
                if (nextSt && nextSt !== o.status) {
                  if (o.status = nextSt, window.state && Array.isArray(window.state.orders)) {
                    var so2 = window.state.orders.find((function(x) {
                      return x && x.id === o.id;
                    }));
                    so2 && (so2.status = nextSt);
                  }
                  return !0;
                }
                return !1;
              }));
            })).catch((function() {
              return !1;
            }));
          }))).then((function(flags) {
            flags.some(Boolean) && (localStorage.setItem("trendab_my_orders_v1", JSON.stringify(list)), 
            "function" == typeof window.saveState && window.saveState(), "function" == typeof window.renderMyAccountOrders && window.renderMyAccountOrders());
          }));
        }
        var inqList = JSON.parse(localStorage.getItem("trendab_my_inquiries_v1") || "[]");
        if (inqList.length) {
          var baseInq = (void 0 !== CLOUD_DB_URL && CLOUD_DB_URL ? CLOUD_DB_URL : "https://bushra-online-4f2d7-default-rtdb.firebaseio.com").replace(/\/$/, "");
          Promise.all(inqList.slice(0, 20).map((function(inq) {
            return inq && inq.id ? fetch(baseInq + "/orderStatus/" + encodeURIComponent(inq.id) + ".json?t=" + Date.now(), {
              cache: "no-store"
            }).then((function(r) {
              return r.ok ? r.json() : null;
            })).then((function(d) {
              return d ? d.deleted ? {
                act: "drop",
                inq: inq
              } : !d.status || /استفسار|inquiry/i.test(String(d.status)) || /ملغي/i.test(String(d.status)) ? d.status && /ملغي/i.test(String(d.status)) ? {
                act: "drop",
                inq: inq
              } : {
                act: "keep",
                inq: inq
              } : {
                act: "promote",
                inq: inq,
                status: d.status
              } : {
                act: "keep",
                inq: inq
              };
            })).catch((function() {
              return {
                act: "keep",
                inq: inq
              };
            })) : Promise.resolve({
              act: "keep",
              inq: inq
            });
          }))).then((function(results) {
            var promoted = results.filter((function(x) {
              return "promote" === x.act;
            })), kept = results.filter((function(x) {
              return "keep" === x.act;
            })).map((function(x) {
              return x.inq;
            })), droppedCnt = results.filter((function(x) {
              return "drop" === x.act;
            })).length;
            if ((promoted.length || droppedCnt) && localStorage.setItem("trendab_my_inquiries_v1", JSON.stringify(kept)), 
            promoted.length) {
              var curOrders = [];
              try {
                curOrders = JSON.parse(localStorage.getItem("trendab_my_orders_v1") || "[]");
              } catch (_) {}
              promoted.forEach((function(pItem) {
                (curOrders = curOrders.filter((function(x) {
                  return x && x.id !== pItem.inq.id;
                }))).unshift({
                  id: pItem.inq.id,
                  status: pItem.status,
                  date: pItem.inq.date || (new Date).toLocaleDateString("ar-SY"),
                  items: pItem.inq.items || []
                });
              })), localStorage.setItem("trendab_my_orders_v1", JSON.stringify(curOrders.slice(0, 30))), 
              "function" == typeof window.renderMyAccountOrders && window.renderMyAccountOrders();
            }
          }));
        }
      } catch (_) {}
      return res;
    });
  }
  function markImgLoaded(im) {
    if (im && "IMG" === im.tagName) {
      im.classList.remove("td-img-hidden");
      var wrap = im.closest(".pc-img-wrap,#modalGalleryWrap,.tsr-img-wrap,.td-fs-card>div:first-child,.td-sim-card,.td-v203-rec-img-wrap");
      wrap && wrap.classList.add("td-img-loaded");
    }
  }
  function scanLoadedImages() {
    document.querySelectorAll(".pc-img-wrap img,#modalGalleryWrap img,.tsr-img-wrap img,.td-fs-card img,.td-sim-card img,.td-v203-rec-img-wrap img").forEach((function(im) {
      im.complete && im.naturalWidth > 0 && markImgLoaded(im);
    }));
  }
}(), function() {
  if (!window.__tdShamCashV258) {
    window.__tdShamCashV258 = !0;
    var scCurrency = "USD", scReceiptDataUrl = "";
    if (window.tdRefreshShamCashBox = function() {
      if (document.getElementById("tdShamCashBox")) {
        var hasGlobal = cartHasGlobal();
        hasGlobal && (scCurrency = "USD");
        var curRow = document.getElementById("tdShamCashCurrencyRow"), lockEl = document.getElementById("tdShamCashGlobalLock");
        curRow && (curRow.style.display = hasGlobal ? "none" : "flex"), lockEl && lockEl.classList.toggle("hidden", !hasGlobal), 
        document.querySelectorAll(".td-sc-cur-btn").forEach((function(b) {
          var active = b.getAttribute("data-sc-cur") === scCurrency;
          b.classList.toggle("bg-stone-900", active), b.classList.toggle("text-white", active), 
          b.classList.toggle("bg-white", !active), b.classList.toggle("text-stone-700", !active);
        }));
        var totalUsd = function() {
          try {
            var raw = (window.state && Array.isArray(window.state.cart) ? window.state.cart : []).filter((function(it) {
              return it && !1 !== it.selected;
            })).reduce((function(s, it) {
              return s + Number(it.priceUsd || 0) * Number(it.qty || 1);
            }), 0), pct = Number(window.__tdActiveCouponPct || 0);
            return pct > 0 ? raw * Math.max(0, 1 - pct / 100) : raw;
          } catch (_) {
            return 0;
          }
        }(), badge = document.getElementById("tdShamCashTotalBadge"), amtTxt = function(usd, cur) {
          if ("SYP" === cur) {
            var rate = window.state && Number(window.state.exchangeRate) || 14500;
            return Math.round(usd * rate).toLocaleString("en-US") + " ل.س";
          }
          return "$" + Number(usd || 0).toFixed(2).replace(/\.00$/, "");
        }(totalUsd, scCurrency);
        badge && (badge.textContent = amtTxt);
        var cfg = window.state && window.state.storeConfig || {}, scName = String(cfg.shamCashName || "").trim() || "تريند أَب — TrendAB", scNum = String(cfg.shamCashNumber || "").trim() || "—", scQr = String(cfg.shamCashQr || "").trim(), nameEl = document.getElementById("tdShamCashNameVal"), numEl = document.getElementById("tdShamCashNumVal"), qrWrap = document.getElementById("tdShamCashQrWrap"), qrImg = document.getElementById("tdShamCashQrImg");
        nameEl && (nameEl.textContent = scName), numEl && (numEl.textContent = scNum);
        var copyBtn = document.getElementById("tdCopyShamCashBtn");
        copyBtn && copyBtn.classList.toggle("hidden", !scNum || "—" === scNum), qrWrap && qrImg && (scQr ? (qrImg.src = scQr, 
        qrWrap.classList.remove("hidden")) : qrWrap.classList.add("hidden")), window.__tdShamCashMeta = {
          currency: scCurrency,
          amountText: amtTxt
        };
      }
    }, window.tdToggleShamCashBox = function() {
      var box = document.getElementById("tdShamCashBox"), chev = document.getElementById("tdShamCashChevron");
      if (box) {
        var open = box.classList.contains("hidden");
        box.classList.toggle("hidden", !open), chev && (chev.textContent = open ? "إخفاء ▴" : "فتح التفاصيل ▾"), 
        open && window.tdRefreshShamCashBox();
      }
    }, document.addEventListener("click", (function(e) {
      var curBtn = e.target.closest(".td-sc-cur-btn");
      if (curBtn) {
        if (cartHasGlobal()) return;
        return scCurrency = curBtn.getAttribute("data-sc-cur") || "USD", void window.tdRefreshShamCashBox();
      }
      if (e.target.closest("#tdCopyShamCashBtn")) {
        var num = (document.getElementById("tdShamCashNumVal")?.textContent || "").trim();
        return num && "—" !== num ? void (navigator.clipboard && navigator.clipboard.writeText && navigator.clipboard.writeText(num).then((function() {
          "function" == typeof window.showToast && window.showToast("تم نسخ رقم شام كاش ✓");
        })).catch((function() {}))) : void ("function" == typeof window.showToast && window.showToast("يرجى إضافة رقم شام كاش من لوحة الإدارة أولاً"));
      }
      if (e.target.closest("#tdSaveShamCashQrBtn")) {
        var img = document.getElementById("tdShamCashQrImg");
        if (img && img.src) {
          var a = document.createElement("a");
          a.href = img.src, a.download = "TrendAB-ShamCash-QR.png", document.body.appendChild(a), 
          a.click(), a.remove(), "function" == typeof window.showToast && window.showToast("تم حفظ صورة الباركود ✓");
        }
      }
    })), document.addEventListener("change", (function(e) {
      if (e.target && "tdShamCashReceiptFile" === e.target.id) {
        var f = e.target.files && e.target.files[0], lbl = document.getElementById("tdShamCashReceiptName");
        if (!f) return scReceiptDataUrl = "", void (lbl && (lbl.textContent = ""));
        lbl && (lbl.textContent = "جاري تجهيز الإشعار...");
        var reader = new FileReader;
        reader.onload = function(ev) {
          var img = new Image;
          img.onload = function() {
            var scale = Math.min(1, 460 / (img.width || 460)), c = document.createElement("canvas");
            c.width = Math.round((img.width || 400) * scale), c.height = Math.round((img.height || 400) * scale), 
            c.getContext("2d").drawImage(img, 0, 0, c.width, c.height), scReceiptDataUrl = c.toDataURL("image/jpeg", .68), 
            window.__tdShamCashReceipt = scReceiptDataUrl, lbl && (lbl.textContent = "✓ تم إرفاق الإشعار");
          }, img.src = ev.target.result;
        }, reader.readAsDataURL(f);
      }
    })), "function" == typeof window.renderCart) {
      var origRC = window.renderCart;
      window.renderCart = function() {
        var r = origRC.apply(this, arguments);
        return setTimeout(window.tdRefreshShamCashBox, 40), r;
      };
    }
    if ("function" == typeof window.submitOrder) {
      var origSO = window.submitOrder;
      window.submitOrder = function(viaWa) {
        var box = document.getElementById("tdShamCashBox"), txEl = document.getElementById("tdShamCashTxId"), tx = (txEl && txEl.value || "").trim(), rc = window.__tdShamCashReceipt || scReceiptDataUrl || "";
        if (!viaWa && box && !box.classList.contains("hidden")) {
          if (!tx && !rc) return txEl && (txEl.style.borderColor = "#e11d48"), void ("function" == typeof window.showToast && window.showToast("يرجى إدخال رقم عملية شام كاش أو إرفاق صورة الإشعار"));
          txEl && (txEl.style.borderColor = "");
        }
        var prevId = window.state && window.state.orders && window.state.orders[0] && window.state.orders[0].id || "", res = origSO.apply(this, arguments);
        try {
          if (!viaWa && (tx || rc) && window.state && window.state.orders && window.state.orders[0] && window.state.orders[0].id !== prevId) {
            var ord = window.state.orders[0], meta = window.__tdShamCashMeta || {};
            ord.paymentMethod = "shamcash", ord.shamCashCurrency = meta.currency || "USD", ord.shamCashAmountText = meta.amountText || "", 
            tx && (ord.shamCashTxId = tx), rc && (ord.shamCashReceipt = rc), ord.notes = (ord.notes ? ord.notes + "\n" : "") + "💳 شام كاش (" + (ord.shamCashAmountText || "") + ")" + (tx ? " — رقم العملية: " + tx : ""), 
            "function" == typeof window.saveState && window.saveState(), "function" == typeof window.pushOrderToCloud && window.pushOrderToCloud(ord), 
            txEl && (txEl.value = ""), scReceiptDataUrl = "", window.__tdShamCashReceipt = "";
            var lbl = document.getElementById("tdShamCashReceiptName");
            lbl && (lbl.textContent = "");
          }
        } catch (_) {}
        return res;
      };
    }
  }
  function cartHasGlobal() {
    try {
      return (window.state && Array.isArray(window.state.cart) ? window.state.cart : []).filter((function(it) {
        return it && !1 !== it.selected;
      })).some((function(it) {
        return "function" == typeof window.tdIsGlobalCartItem && window.tdIsGlobalCartItem(it);
      }));
    } catch (_) {
      return !1;
    }
  }
}(), function() {
  if (!window.__tdV260RevUpgrade) {
    window.__tdV260RevUpgrade = !0, window.tdHasDeliveredProduct = function(pid) {
      try {
        var myOrders = JSON.parse(localStorage.getItem("trendab_my_orders_v1") || "[]"), stOrders = window.state && Array.isArray(window.state.orders) ? window.state.orders : [], orders = myOrders.concat(stOrders), prod = window.state && Array.isArray(window.state.products) ? window.state.products.find((function(x) {
          return String(x.id) === String(pid);
        })) : null, pname = prod ? String(prod.name || "").trim() : "";
        return orders.some((function(o) {
          if (!o) return !1;
          var st = String(o.status || "");
          return !!/تم التسليم|تم التوصيل|سُلّم|delivered/i.test(st) && Array.isArray(o.items) && o.items.some((function(it) {
            return String(it.id || "") === String(pid) || String(it.productId || "") === String(pid) || pname && String(it.name || "").trim() === pname;
          }));
        }));
      } catch (_) {
        return !1;
      }
    };
    var origLoadRev = window.tdLoadProductReviews;
    "function" == typeof origLoadRev && (window.tdLoadProductReviews = async function(pid) {
      var r = await origLoadRev.apply(this, arguments);
      try {
        var btn = document.getElementById("tdToggleRevFormBtn"), canRev = (document.getElementById("tdReviewsBox"), 
        window.tdHasDeliveredProduct(pid));
        btn && (btn.style.display = canRev ? "" : "none");
      } catch (_) {}
      return r;
    }), document.addEventListener("click", (function(e) {}));
    var origOrders = window.renderMyAccountOrders;
    "function" == typeof origOrders && (window.renderMyAccountOrders = function() {
      var res = origOrders.apply(this, arguments);
      try {
        var box = document.getElementById("myAccOrdersList"), orders = JSON.parse(localStorage.getItem("trendab_my_orders_v1") || "[]");
        box && Array.from(box.querySelectorAll(".td-order-track-card")).forEach((function(card) {
          var idEl = card.querySelector("span"), ordId = idEl ? String(idEl.textContent || "").trim() : "", ord = orders.find((function(x) {
            return x && String(x.id) === ordId;
          }));
          if (ord && /تم التسليم|تم التوصيل|سُلّم|delivered/i.test(String(ord.status || "")) && !card.querySelector(".td-ord-rate-btn")) {
            var it = ord.items && ord.items[0] || null;
            if (it) {
              var prod = window.state && Array.isArray(window.state.products) ? window.state.products.find((function(p) {
                return String(p.id) === String(it.id || it.productId) || p.name === it.name;
              })) : null;
              if (prod) {
                var rBtn = document.createElement("button");
                rBtn.type = "button", rBtn.className = "td-ord-rate-btn", rBtn.textContent = "⭐ قيّم المنتج", 
                rBtn.style.cssText = "margin-right:6px;padding:5px 10px;border-radius:9px;background:#0f766e;color:#fff;font-size:11px;font-weight:800;border:none;cursor:pointer;", 
                rBtn.onclick = function() {
                  "function" == typeof window.closeMyAccountModal && window.closeMyAccountModal(), 
                  "function" == typeof window.openProductModal && (window.openProductModal(prod.id), 
                  setTimeout((function() {
                    var rb = document.getElementById("tdReviewsBox");
                    rb && rb.scrollIntoView && rb.scrollIntoView({
                      behavior: "smooth",
                      block: "center"
                    });
                    var tb = document.getElementById("tdToggleRevFormBtn");
                    tb && "none" !== tb.style.display && tb.click();
                  }), 260));
                }, card.appendChild(rBtn);
              }
            }
          }
        }));
      } catch (_) {}
      return res;
    });
  }
}(), function() {
  if (!window.__tdV262Patch) {
    window.__tdV262Patch = !0, window.tdOpenShamCashPage = function() {
      var info = function() {
        var nameEl = document.getElementById("custName"), phoneEl = document.getElementById("custPhone"), addrEl = document.getElementById("custAddress");
        [ nameEl, phoneEl, addrEl ].forEach((function(el) {
          el && (el.style.borderColor = "");
        }));
        var name = (nameEl && nameEl.value || "").trim(), phone = (phoneEl && phoneEl.value || "").trim(), addr = (addrEl && addrEl.value || "").trim(), digits = phone.replace(/\D/g, ""), nameWords = name.split(/\s+/).filter((function(w) {
          return w.length >= 2;
        })), err = "";
        window.state && Array.isArray(window.state.cart) && window.state.cart.length ? nameWords.length < 2 || /(.)\1{3,}/.test(name) ? (nameEl && (nameEl.style.borderColor = "#e11d48"), 
        err = "يرجى كتابة الاسم الكامل مع الكنية بشكل صحيح (مثال: سارة الأحمد)") : digits.length < 9 || digits.length > 15 || /(.)\1{5,}/.test(digits) || /^(0912345678|123456789|0123456789)$/.test(digits) || /^09/.test(digits) && 10 !== digits.length ? (phoneEl && (phoneEl.style.borderColor = "#e11d48"), 
        err = "يرجى إدخال رقم واتساب/هاتف حقيقي وصحيح (مثال: 09xxxxxxxx)") : (addr.length < 6 || /(.)\1{4,}/.test(addr)) && (addrEl && (addrEl.style.borderColor = "#e11d48"), 
        err = "يرجى كتابة العنوان الكامل (المحافظة، الحي، نقطة علام واضحة)") : err = "السلة فارغة، أضف منتجاً أولاً";
        var errBox = document.getElementById("checkoutInlineErr");
        return err ? (errBox && (errBox.textContent = "⚠️ " + err, errBox.style.display = "block"), 
        "function" == typeof window.showToast && window.showToast(err), !1) : (errBox && (errBox.style.display = "none"), 
        {
          name: name,
          phone: phone,
          address: addr
        });
      }();
      if (info) {
        var modal = document.getElementById("tdShamCashModal");
        if (modal) {
          var sumEl = document.getElementById("tdShamCashCustSummary");
          sumEl && (sumEl.innerHTML = "<div>👤 " + info.name + ' • 📞 <span dir="ltr">' + info.phone + "</span></div><div>📍 " + info.address + "</div>"), 
          "function" == typeof window.tdRefreshShamCashBox && window.tdRefreshShamCashBox(), 
          modal.parentElement !== document.body && document.body.appendChild(modal), modal.classList.remove("hidden"), 
          modal.classList.add("flex"), document.documentElement.classList.add("td-modal-lock", "td-shamcash-open"), 
          document.body.classList.add("td-modal-lock");
          var sh = document.getElementById("tdShamCashSheet");
          sh && (sh.scrollTop = 0), "function" == typeof window.tdSyncModalScrollLock && window.tdSyncModalScrollLock();
        }
      }
    }, window.tdCloseShamCashPage = function() {
      var modal = document.getElementById("tdShamCashModal");
      modal && (modal.classList.add("hidden"), modal.classList.remove("flex")), document.documentElement.classList.remove("td-shamcash-open"), 
      "function" == typeof window.tdSyncModalScrollLock ? window.tdSyncModalScrollLock() : (document.documentElement.classList.remove("td-modal-lock"), 
      document.body.classList.remove("td-modal-lock"));
    }, document.addEventListener("click", (async function(e) {
      if (e.target && e.target.closest("#tdShareShamCashQrBtn")) {
        var img = document.getElementById("tdShamCashQrImg");
        if (!img || !img.src) return;
        try {
          var res = await fetch(img.src), blob = await res.blob(), file = new File([ blob ], "TrendAB-ShamCash-QR.png", {
            type: blob.type || "image/png"
          });
          if (navigator.canShare && navigator.canShare({
            files: [ file ]
          })) return void await navigator.share({
            files: [ file ],
            title: "باركود الدفع — TrendAB ShamCash"
          });
        } catch (_) {}
        var a = document.createElement("a");
        a.href = img.src, a.download = "TrendAB-ShamCash-QR.png", document.body.appendChild(a), 
        a.click(), a.remove(), "function" == typeof window.showToast && window.showToast("تم حفظ الباركود — افتحه داخل تطبيق شام كاش ✓");
      }
    }));
    var origSO = window.submitOrder;
    "function" == typeof origSO && (window.submitOrder = function(viaWa) {
      var prevId = window.state && window.state.orders && window.state.orders[0] && window.state.orders[0].id || "", r = origSO.apply(this, arguments);
      return setTimeout((function() {
        var newId = window.state && window.state.orders && window.state.orders[0] && window.state.orders[0].id || "";
        !viaWa && newId && newId !== prevId && window.tdCloseShamCashPage();
      }), 80), r;
    }), setInterval((function(){if(document.hidden)return;var pm=document.getElementById("productModal");pm&&!pm.classList.contains("hidden")&&syncActiveSlideWatermark()}), 450), document.addEventListener("load", (function(e) {
      e.target && e.target.closest && e.target.closest("#modalGalleryTrack") && syncActiveSlideWatermark();
    }), !0);
  }
  function syncActiveSlideWatermark() {
    var wrap = document.getElementById("modalGalleryWrap"), trk = document.getElementById("modalGalleryTrack"), cnt = document.getElementById("modalImgCounter");
    if (wrap && trk) {
      var imgs = trk.querySelectorAll("img");
      if (imgs.length) {
        var m = cnt ? (cnt.textContent || "").match(/(\d+)\s*\//) : null, activeImg = imgs[m ? Math.max(0, Math.min(imgs.length - 1, Number(m[1]) - 1)) : 0];
        activeImg && activeImg.complete && activeImg.naturalWidth > 0 ? wrap.classList.add("td-img-loaded") : wrap.classList.remove("td-img-loaded");
      }
    }
  }
}(), function() {
  if (!window.__tdV263ShamCash) {
    window.__tdV263ShamCash = !0;
    var activeAcct = 1, origRefresh = window.tdRefreshShamCashBox;
    window.tdRefreshShamCashBox = function() {
      "function" == typeof origRefresh && origRefresh.apply(this, arguments);
      try {
        var cfg = window.state && window.state.storeConfig || {}, has2 = Boolean(cfg.shamCashNumber2 && String(cfg.shamCashNumber2).trim() || cfg.shamCashQr2 && String(cfg.shamCashQr2).trim()), sw = document.getElementById("tdShamCashAcctSwitch");
        if (sw) {
          sw.classList.toggle("hidden", !has2);
          var b1 = sw.querySelector('[data-sc-acct="1"]'), b2 = sw.querySelector('[data-sc-acct="2"]');
          b1 && (b1.textContent = cfg.shamCashName && String(cfg.shamCashName).trim() || "الحساب الأول"), 
          b2 && (b2.textContent = cfg.shamCashName2 && String(cfg.shamCashName2).trim() || "الحساب الثاني"), 
          [ b1, b2 ].forEach((function(b, i) {
            if (b) {
              var on = i + 1 === activeAcct;
              b.classList.toggle("bg-teal-700", on), b.classList.toggle("text-white", on), b.classList.toggle("bg-white", !on), 
              b.classList.toggle("text-stone-700", !on);
            }
          }));
        }
        has2 || (activeAcct = 1);
        var scName = 2 === activeAcct ? String(cfg.shamCashName2 || "").trim() || "الحساب الثاني — TrendAB" : String(cfg.shamCashName || "").trim() || "تريند أَب — TrendAB", scNum = 2 === activeAcct ? String(cfg.shamCashNumber2 || "").trim() || "—" : String(cfg.shamCashNumber || "").trim() || "—", scQr = 2 === activeAcct ? String(cfg.shamCashQr2 || "").trim() : String(cfg.shamCashQr || "").trim(), nameEl = document.getElementById("tdShamCashNameVal"), numEl = document.getElementById("tdShamCashNumVal"), qrWrap = document.getElementById("tdShamCashQrWrap"), qrImg = document.getElementById("tdShamCashQrImg");
        nameEl && (nameEl.textContent = scName), numEl && (numEl.textContent = scNum);
        var copyBtn = document.getElementById("tdCopyShamCashBtn");
        copyBtn && copyBtn.classList.toggle("hidden", !scNum || "—" === scNum), qrWrap && qrImg && (scQr ? (qrImg.src = scQr, 
        qrWrap.classList.remove("hidden")) : qrWrap.classList.add("hidden")), window.__tdShamCashMeta && (window.__tdShamCashMeta.accountLabel = scName + (scNum && "—" !== scNum ? " (" + scNum + ")" : ""));
      } catch (_) {}
    }, document.addEventListener("click", (function(e) {
      var ab = e.target.closest(".td-sc-acct-btn");
      ab && (activeAcct = Number(ab.getAttribute("data-sc-acct") || 1), window.tdRefreshShamCashBox());
    }));
    var origSO2 = window.submitOrder;
    "function" == typeof origSO2 && (window.submitOrder = function(viaWa) {
      var modal = document.getElementById("tdShamCashModal"), modalOpen = modal && !modal.classList.contains("hidden");
      if (!viaWa && modalOpen && !window.__tdShamCashReceipt) {
        var lbl = document.getElementById("tdShamCashReceiptName");
        return lbl && (lbl.textContent = "⚠️ إرفاق صورة الإشعار إجباري", lbl.className = "text-[11px] text-rose-600 font-extrabold"), 
        void ("function" == typeof window.showToast && window.showToast("يرجى إرفاق صورة إشعار التحويل أولاً لتأكيد الدفع"));
      }
      var prevId = window.state && window.state.orders && window.state.orders[0] && window.state.orders[0].id || "", res = origSO2.apply(this, arguments);
      try {
        if (!viaWa && window.state && window.state.orders && window.state.orders[0] && window.state.orders[0].id !== prevId) {
          var ord = window.state.orders[0], meta = window.__tdShamCashMeta || {};
          meta.accountLabel && (ord.shamCashAccount = meta.accountLabel, ord.notes = (ord.notes ? ord.notes + "\n" : "") + "🏦 الحساب المحوّل إليه: " + meta.accountLabel, 
          "function" == typeof window.saveState && window.saveState(), "function" == typeof window.pushOrderToCloud && window.pushOrderToCloud(ord));
        }
      } catch (_) {}
      return res;
    });
  }
}(), "serviceWorker" in navigator && !window.__tdSwAutoV264 && (window.__tdSwAutoV264 = !0, 
navigator.serviceWorker.getRegistration().then((function(reg) {
  if (reg) try {
    reg.update();
  } catch (_) {}
})).catch((function() {}))), function() {
  if (window.tdResolveVariantImage = function(product, chosenColor) {
    if (!product) return "";
    var c = (chosenColor || (void 0 !== window.selectedModalColor ? window.selectedModalColor : "") || "").trim(), imgs = Array.isArray(product.images) && product.images.length ? product.images.filter(Boolean) : product.image ? [ product.image ] : [], pmOpen = document.getElementById("productModal");
    if (pmOpen && !pmOpen.classList.contains("hidden")) {
      var actSw = document.querySelector("#modalColors button.theme-primary-bg img");
      if (actSw && actSw.getAttribute("src")) return actSw.getAttribute("src");
      if (c) {
        var exactSw = document.querySelector('#modalColors button[data-color="' + c.replace(/"/g, '"') + '"] img');
        if (exactSw && exactSw.getAttribute("src")) return exactSw.getAttribute("src");
      }
    }
    if (c && product.colorImages && product.colorImages[c]) return product.colorImages[c];
    if (c && Array.isArray(product.colors)) {
      var cf = product.colors.find((function(x) {
        return x && "object" == typeof x && (x.name === c || x.label === c) && x.image;
      }));
      if (cf) return cf.image;
    }
    var m = c.match(/^شكل\s*(\d+)$/);
    if (m) {
      var idx = Math.max(0, parseInt(m[1], 10) - 1);
      if (imgs[idx]) return imgs[idx];
    }
    var pm = document.getElementById("productModal");
    if (pm && !pm.classList.contains("hidden")) {
      var actBtnImg = document.querySelector("#modalColors button.theme-primary-bg img");
      if (actBtnImg && actBtnImg.src) return actBtnImg.src;
      var cnt = document.getElementById("modalImgCounter"), trk = document.getElementById("modalGalleryTrack");
      if (cnt && trk) {
        var cm = (cnt.textContent || "").match(/(\d+)\s*\//), gIdx = cm ? Math.max(0, parseInt(cm[1], 10) - 1) : 0, ims = trk.querySelectorAll("img");
        if (ims[gIdx] && ims[gIdx].src) return ims[gIdx].src;
      }
    }
    return product.image || imgs[0] || "";
  }, window.tdSyncModalScrollLock = function() {
    try {
      var anyOpen = [ "tdShamCashModal", "productModal", "myAccountModal", "tdTrackModal", "tdVisualSearchModal", "tdAiModal", "tdReviewModal", "tdLightbox", "cartModal", "adminModal" ].some((function(id) {
        var el = document.getElementById(id);
        return el && !el.classList.contains("hidden") && "none" !== el.style.display;
      })), drawer = document.getElementById("menuDrawer");
      drawer && (drawer.classList.contains("open") || !drawer.classList.contains("hidden") && !drawer.classList.contains("translate-x-full") && drawer.getBoundingClientRect().width > 0 && drawer.getBoundingClientRect().left >= 0 && drawer.getBoundingClientRect().left < window.innerWidth) && (anyOpen = !0), 
      document.documentElement.classList.toggle("td-modal-lock", anyOpen), document.body.classList.toggle("td-modal-lock", anyOpen);
    } catch (_) {}
  }, "undefined" != typeof MutationObserver) {
    var _lockObs = new MutationObserver((function() {
      window.tdSyncModalScrollLock();
    }));
    document.addEventListener("DOMContentLoaded", (function() {
      [ "tdShamCashModal", "productModal", "myAccountModal", "tdTrackModal", "tdVisualSearchModal", "tdAiModal", "tdReviewModal", "tdLightbox", "menuDrawer" ].forEach((function(id) {
        var el = document.getElementById(id);
        el && _lockObs.observe(el, {
          attributes: !0,
          attributeFilter: [ "class", "style" ]
        });
      }));
    }));
  }
}(), window.tdResolveCartItemImage = function(item) {
  if (!item) return "";
  try {
    var parts = String(item.size || "").split("•"), variant = parts.length > 1 ? parts[parts.length - 1].trim() : "";
    if (!variant && item.color && (variant = String(item.color).trim()), variant && window.state && Array.isArray(window.state.products)) {
      var prod = window.state.products.find((function(p) {
        return p && p.id === item.productId;
      }));
      if (prod) {
        if (prod.colorImages && prod.colorImages[variant]) return prod.colorImages[variant];
        if (Array.isArray(prod.colors)) {
          var cf = prod.colors.find((function(x) {
            return x && "object" == typeof x && (x.name === variant || x.label === variant) && x.image;
          }));
          if (cf) return cf.image;
        }
        var m = variant.match(/^شكل\s*(\d+)$/);
        if (m) {
          var idx = Math.max(0, parseInt(m[1], 10) - 1), imgs = Array.isArray(prod.images) && prod.images.length ? prod.images.filter(Boolean) : prod.image ? [ prod.image ] : [];
          if (imgs[idx]) return imgs[idx];
        }
      }
    }
  } catch (_) {}
  return item.image || "";
}, function() {
  function syncGalleryWatermark() {
    var wrap = document.getElementById("modalGalleryWrap"), track = document.getElementById("modalGalleryTrack");
    if (wrap && track) {
      var imgs = track.querySelectorAll("img");
      if (imgs.length) {
        var cnt = document.getElementById("modalImgCounter"), idx = 0;
        if (cnt) {
          var m = (cnt.textContent || "").match(/(\d+)\s*\//);
          m && (idx = Math.max(0, parseInt(m[1], 10) - 1));
        }
        var cur = imgs[idx] || imgs[0];
        cur && cur.complete && cur.naturalWidth > 0 ? wrap.classList.add("td-img-loaded") : (wrap.classList.remove("td-img-loaded"), 
        cur && !cur.__tdLoadBound && (cur.__tdLoadBound = !0, cur.addEventListener("load", syncGalleryWatermark, {
          once: !0
        }), cur.addEventListener("error", (function() {
          cur.__tdRetried || !1 === navigator.onLine || (cur.__tdRetried = !0, setTimeout((function() {
            try {
              var u = new URL(cur.src, location.href);
              u.searchParams.set("_r", "1"), cur.src = u.toString();
            } catch (_) {}
          }), 900));
        }), {
          once: !0
        })));
      } else wrap.classList.remove("td-img-loaded");
    }
  }
  if (document.addEventListener("load", (function(e) {
    e.target && "IMG" === e.target.tagName && e.target.closest && e.target.closest("#modalGalleryTrack") && syncGalleryWatermark();
  }), !0), "function" == typeof window._modalSetImg && !window.__tdGalWmHooked) {
    window.__tdGalWmHooked = !0;
    var oSet = window._modalSetImg;
    window._modalSetImg = function() {
      var r = oSet.apply(this, arguments);
      return setTimeout(syncGalleryWatermark, 30), r;
    };
  }
  if ("function" == typeof window.openProductModal && !window.__tdGalOpenWmHooked) {
    window.__tdGalOpenWmHooked = !0;
    var oOpen = window.openProductModal;
    window.openProductModal = function() {
      var r = oOpen.apply(this, arguments);
      return setTimeout(syncGalleryWatermark, 30), r;
    };
  }
}(), function() {
  if (!window.__tdV302Installed) {
    if (window.__tdV302Installed = !0, window.tdCartIsAllGlobal = function() {
      try {
        var sel = (window.state && Array.isArray(window.state.cart) ? window.state.cart : []).filter((function(it) {
          return it && !1 !== it.selected;
        }));
        return !!sel.length && sel.every((function(it) {
          return "function" == typeof window.tdIsGlobalCartItem && window.tdIsGlobalCartItem(it);
        }));
      } catch (_) {
        return !1;
      }
    }, window.tdSyncShamCashAvailability = function() {
      var cart = window.state && Array.isArray(window.state.cart) ? window.state.cart : [], allGlobal = window.tdCartIsAllGlobal(), btn = document.getElementById("tdOpenShamCashPageBtn"), note = document.getElementById("tdLocalWaOnlyNote"), hint = document.getElementById("tdCartPayHint");
      btn && btn.classList.toggle("hidden", !allGlobal), note && note.classList.toggle("hidden", !(cart.length > 0 && !allGlobal)), 
      hint && (hint.innerHTML = allGlobal ? "🌍 <b>طلبك عالمي:</b> يمكنك الدفع الفوري عبر <b>شام كاش</b> أو التنسيق مباشرة عبر <b>واتساب</b>." : "🤝 اطلب عبر <b>واتساب</b> أو الدردشة للتنسيق المباشر وتأكيد توفر المقاس واللون والدفع والتوصيل بكل أمان.");
    }, "function" == typeof window.renderCart) {
      var _origRenderCartV302 = window.renderCart;
      window.renderCart = function() {
        var r = _origRenderCartV302.apply(this, arguments);
        try {
          window.tdSyncShamCashAvailability();
        } catch (_) {}
        return r;
      };
    }
    if ("function" == typeof window.tdOpenShamCashPage) {
      var _origOpenScV302 = window.tdOpenShamCashPage;
      window.tdOpenShamCashPage = function() {
        if (window.tdCartIsAllGlobal()) return _origOpenScV302.apply(this, arguments);
        "function" == typeof window.showToast && window.showToast("الدفع الفوري متاح للمنتجات العالمية فقط — اطلب عبر واتساب لتأكيد المقاس واللون");
      };
    }
    if ("function" == typeof window.tdRefreshShamCashBox) {
      var _origRefreshScV302 = window.tdRefreshShamCashBox;
      window.tdRefreshShamCashBox = function() {
        var r = _origRefreshScV302.apply(this, arguments);
        try {
          var curRow = document.getElementById("tdShamCashCurrencyRow"), lockEl = document.getElementById("tdShamCashGlobalLock");
          curRow && (curRow.style.display = "none"), lockEl && (lockEl.classList.remove("hidden"), 
          lockEl.textContent = "🌍 الدفع الفوري عبر شام كاش متاح للمنتجات العالمية فقط.");
        } catch (_) {}
        return r;
      };
    }
    var _wfRaf = 0;
    if (window.tdLayoutWaterfall = function(grid) {
      if (grid) {
        var cards = [], trailers = [];
        if (Array.prototype.forEach.call(grid.children, (function(ch) {
          ch && (ch.classList.contains("td-wf-col") ? Array.prototype.forEach.call(ch.children, (function(c) {
            c && (c.classList.contains("pc") || "ARTICLE" === c.tagName) && cards.push(c);
          })) : ch.classList.contains("pc") || "ARTICLE" === ch.tagName ? cards.push(ch) : "tdBootSkeleton" !== ch.id && trailers.push(ch));
        })), cards.length) {
          var colsCount = function(grid) {
            var w = window.innerWidth || 375;
            return grid && "productGrid" === grid.id && w >= 1280 ? 5 : w >= 1024 ? 4 : w >= 640 ? 3 : 2;
          }(grid), existingCols = grid.querySelectorAll(":scope > .td-wf-col");
          if (existingCols.length === colsCount && grid.classList.contains("td-wf-active")) {
            var existingTotal = 0;
            if (existingCols.forEach((function(col) {
              existingTotal += col.children.length;
            })), existingTotal === cards.length && !grid.querySelector(":scope > .pc, :scope > article")) return;
          }
          for (var cols = [], c = 0; c < colsCount; c++) {
            var colDiv = document.createElement("div");
            colDiv.className = "td-wf-col", cols.push(colDiv);
          }
          for (var i = 0; i < cards.length; i++) {
            var card = cards[i];
            card.style.gridColumn = "", card.style.gridRowStart = "", card.style.gridRowEnd = "";
            var img = card.querySelector("img");
            img && (img.complete && img.naturalWidth ? applyCardAspectFromImage(card, img) : img.dataset.tdWfBound || (img.dataset.tdWfBound = "1", 
            function(cd, im) {
              im.addEventListener("load", (function() {
                applyCardAspectFromImage(cd, im);
              }), {
                once: !0
              });
            }(card, img))), cols[i % colsCount].appendChild(card);
          }
          grid.innerHTML = "", grid.classList.add("td-wf-active");
          for (var k = 0; k < cols.length; k++) grid.appendChild(cols[k]);
          for (var t = 0; t < trailers.length; t++) grid.appendChild(trailers[t]);
        } else grid.classList.remove("td-wf-active");
      }
    }, window.tdScheduleWaterfall = scheduleWaterfall, "function" == typeof window.renderShop) {
      var _origRenderShopWf = window.renderShop;
      window.renderShop = function() {
        var r = _origRenderShopWf.apply(this, arguments);
        return scheduleWaterfall(), r;
      };
    }
    if ("function" == typeof window.__renderIsolatedCategoryPage) {
      var _origIsoWf = window.__renderIsolatedCategoryPage;
      window.__renderIsolatedCategoryPage = function() {
        var r = _origIsoWf.apply(this, arguments);
        return scheduleWaterfall(), r;
      };
    }
    window.addEventListener("resize", scheduleWaterfall, {
      passive: !0
    }), document.addEventListener("DOMContentLoaded", (function() {
      try {
        window.tdSyncShamCashAvailability();
      } catch (_) {}
      setTimeout(scheduleWaterfall, 80);
    }));
  }
  function applyCardAspectFromImage(card, img) {
    try {
      if (!img || !img.naturalWidth || !img.naturalHeight) return;
      var wrap = card.querySelector(".pc-img-wrap") || card.firstElementChild;
      if (!wrap) return;
      var ratio = img.naturalWidth / img.naturalHeight, clamped = Math.max(.62, Math.min(1.48, ratio));
      wrap.style.setProperty("--td-card-ar", clamped.toFixed(3)), img.classList.remove("td-img-contain"), 
      wrap.style.background = "";
    } catch (_) {}
  }
  function scheduleWaterfall() {
    _wfRaf && cancelAnimationFrame(_wfRaf), _wfRaf = requestAnimationFrame((function() {
      _wfRaf = 0;
      var g1 = document.getElementById("productGrid"), g2 = document.getElementById("tdCatPageGrid");
      g1 && window.tdLayoutWaterfall(g1), g2 && window.tdLayoutWaterfall(g2);
    }));
  }
}(), function() {
  if (!window.__tdV304ModalOrder && (window.__tdV304ModalOrder = !0, window.tdReorderModalSections = function() {
    try {
      var desc = document.getElementById("modalDesc"), specs = document.getElementById("modalSpecsBox"), specsList = document.getElementById("modalSpecsList");
      if (specs && specsList && specsList.children.length > 0 && (specs.classList.remove("hidden"), 
      specs.style.display = ""), !desc || !desc.parentElement) return;
      var parent = desc.parentElement, rev = document.getElementById("tdReviewsBox"), sim = document.getElementById("tdModalSimilarSection");
      sim || Array.prototype.forEach.call(parent.children, (function(ch) {
        ch && ch !== desc && ch !== specs && ch !== rev && -1 !== (ch.textContent || "").indexOf("قد يعجبك أيضاً") && (sim = ch);
      }));
      var anchor = specs && specs.parentElement === parent ? specs : desc;
      rev && rev.parentElement === parent && rev.previousElementSibling !== anchor && parent.insertBefore(rev, anchor.nextSibling), 
      rev && rev.parentElement === parent && (anchor = rev), sim && sim.parentElement === parent && sim.previousElementSibling !== anchor && parent.insertBefore(sim, anchor.nextSibling);
    } catch (_) {}
  }, "function" == typeof window.openProductModal)) {
    var _origOpenV304 = window.openProductModal;
    window.openProductModal = function() {
      var r = _origOpenV304.apply(this, arguments);
      return window.tdReorderModalSections(), setTimeout(window.tdReorderModalSections, 40), 
      setTimeout(window.tdReorderModalSections, 180), r;
    };
  }
}(), function() {
  if (!window.__tdV307Installed) {
    if (window.__tdV307Installed = !0, "function" == typeof window.__syncCategoryPageView) {
      var _origSyncCatV307 = window.__syncCategoryPageView;
      window.__syncCategoryPageView = function() {
        var r = _origSyncCatV307.apply(this, arguments);
        return "function" == typeof window.tdScheduleWaterfall && window.tdScheduleWaterfall(), 
        r;
      };
    }
    if ("function" == typeof window.tdRenderModalSimilar) {
      var _origSimV307 = window.tdRenderModalSimilar;
      window.tdRenderModalSimilar = function() {
        var r = _origSimV307.apply(this, arguments);
        return uncropSimilarImages(), r;
      };
    }
    if ("function" == typeof window.tdReorderModalSections) {
      var _origReordV307 = window.tdReorderModalSections;
      window.tdReorderModalSections = function() {
        var r = _origReordV307.apply(this, arguments);
        return uncropSimilarImages(), r;
      };
    }
  }
  function uncropSimilarImages() {
    try {
      var sec = document.getElementById("tdModalSimilarSection");
      if (!sec) return;
      sec.querySelectorAll("img").forEach((function(img) {
        function check() {
          img.naturalWidth && img.naturalHeight && img.classList.remove("td-img-contain");
        }
        img.complete && img.naturalWidth ? check() : img.dataset.tdSimUncrop || (img.dataset.tdSimUncrop = "1", 
        img.addEventListener("load", check, {
          once: !0
        }));
      }));
    } catch (_) {}
  }
}(), window.__tdV308Installed || (window.__tdV308Installed = !0, window.tdSyncShamCashAvailability, 
window.tdSyncShamCashAvailability = function() {
  var sel = (window.state && Array.isArray(window.state.cart) ? window.state.cart : []).filter((function(it) {
    return it && !1 !== it.selected;
  })), allGlobal = window.tdCartIsAllGlobal(), btn = document.getElementById("tdOpenShamCashPageBtn"), note = document.getElementById("tdLocalWaOnlyNote"), hint = document.getElementById("tdCartPayHint");
  btn && btn.classList.toggle("hidden", !allGlobal), note && note.classList.toggle("hidden", !(sel.length > 0 && !allGlobal)), 
  hint && (hint.innerHTML = allGlobal ? "🌍 <b>طلبك عالمي:</b> يمكنك الدفع الفوري عبر <b>شام كاش</b> أو التنسيق مباشرة عبر <b>واتساب</b>." : "🤝 اطلب عبر <b>واتساب</b> أو الدردشة للتنسيق المباشر وتأكيد توفر المقاس واللون والدفع والتوصيل بكل أمان."), 
  function() {
    try {
      var tc = document.getElementById("tab-cart");
      if (!tc) return;
      tc.querySelectorAll("img").forEach((function(img) {
        function chk() {
          img.naturalWidth && img.naturalHeight && img.classList.remove("td-img-contain");
        }
        img.complete && img.naturalWidth ? chk() : img.dataset.tdCartUncrop || (img.dataset.tdCartUncrop = "1", 
        img.addEventListener("load", chk, {
          once: !0
        }));
      }));
    } catch (_) {}
  }();
}, document.addEventListener("click", (function(e) {
  e.target && (e.target.closest("[data-cart-chk]") || e.target.closest("#tdCartSelectAll") || e.target.closest("#tdStickyCartAll")) && setTimeout((function() {
    "function" == typeof window.tdSyncShamCashAvailability && window.tdSyncShamCashAvailability();
  }), 30);
}))), function() {
  function openApkQrZoomModal(imgSrc) {
    var existing = document.getElementById("tdApkQrZoomOverlay");
    existing && existing.remove();
    var numEl = document.getElementById("tdShamCashNumberText"), nameEl = document.getElementById("tdShamCashAccName"), scNum = numEl ? String(numEl.textContent || "").trim() : "", scName = nameEl ? String(nameEl.textContent || "").trim() : "TrendAB", ov = document.createElement("div");
    ov.id = "tdApkQrZoomOverlay", ov.style.cssText = "position:fixed;inset:0;z-index:2147483600;background:rgba(15,23,42,0.92);display:flex;align-items:center;justify-content:center;padding:18px;", 
    ov.innerHTML = '<div style="width:100%;max-width:340px;background:#ffffff;color:#0f172a;border-radius:22px;padding:18px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,0.45);"><div style="font-size:15px;font-weight:900;color:#0f766e;margin-bottom:4px;">باركود شام كاش — ' + scName.replace(/</g, "&lt;") + '</div><div style="font-size:12px;font-weight:700;color:#475569;margin-bottom:12px;line-height:1.5;">التقط لقطة شاشة الآن لحفظ الباركود، أو انسخ رقم الحساب مباشرة</div><div style="background:#ffffff;border:2px solid #e2e8f0;border-radius:16px;padding:10px;display:inline-block;margin-bottom:12px;"><img src="' + imgSrc.replace(/"/g, "&quot;") + '" alt="ShamCash QR" style="width:230px;height:230px;max-width:100%;object-fit:contain;display:block;" /></div>' + (scNum ? '<div dir="ltr" style="font-size:13px;font-weight:900;color:#0f172a;background:#f1f5f9;border-radius:10px;padding:7px 10px;margin-bottom:12px;word-break:break-all;">' + scNum.replace(/</g, "&lt;") + "</div>" : "") + '<div style="display:flex;gap:8px;">' + (scNum ? '<button type="button" id="tdZoomCopyNumBtn" style="flex:1;padding:10px 12px;border-radius:12px;border:none;background:#0f766e;color:#ffffff;font-size:12.5px;font-weight:800;cursor:pointer;">📋 نسخ الرقم</button>' : "") + '<button type="button" id="tdZoomCloseBtn" style="flex:1;padding:10px 12px;border-radius:12px;border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;font-size:12.5px;font-weight:800;cursor:pointer;">إغلاق</button></div></div>', 
    document.body.appendChild(ov), ov.addEventListener("click", (function(ev) {
      ev.target === ov && ov.remove();
    }));
    var closeBtn = document.getElementById("tdZoomCloseBtn");
    closeBtn && (closeBtn.onclick = function() {
      ov.remove();
    });
    var copyBtn = document.getElementById("tdZoomCopyNumBtn");
    copyBtn && (copyBtn.onclick = function() {
      navigator.clipboard && navigator.clipboard.writeText && navigator.clipboard.writeText(scNum).then((function() {
        "function" == typeof window.showToast && window.showToast("تم نسخ رقم شام كاش ✓");
      })).catch((function() {}));
    });
  }
  async function toPngBlob(src) {
    try {
      var res = await fetch(src, {
        mode: "cors"
      });
      if (res.ok) {
        var b = await res.blob();
        if (b && b.size > 0) return b;
      }
    } catch (_) {}
    try {
      if (/^https?:\/\//i.test(src)) {
        var proxy = "https://wsrv.nl/?url=" + encodeURIComponent(src.replace(/^https?:\/\//i, "")) + "&output=png", pr = await fetch(proxy);
        if (pr.ok) {
          var pb = await pr.blob();
          if (pb && pb.size > 0) return pb;
        }
      }
    } catch (_) {}
    return await new Promise((function(resolve, reject) {
      var c = document.createElement("canvas"), im = new Image;
      im.crossOrigin = "anonymous", im.onload = function() {
        try {
          c.width = im.naturalWidth || 512, c.height = im.naturalHeight || 512, c.getContext("2d").drawImage(im, 0, 0, c.width, c.height), 
          c.toBlob((function(bl) {
            bl ? resolve(bl) : reject(new Error("no_blob"));
          }), "image/png");
        } catch (err) {
          reject(err);
        }
      }, im.onerror = function() {
        reject(new Error("img_err"));
      }, im.src = src;
    }));
  }
  window.__tdV311QrSave || (window.__tdV311QrSave = !0, document.addEventListener("click", (function(e) {
    if (e.target && e.target.closest && e.target.closest("#tdSaveShamCashQrBtn")) {
      e.preventDefault(), e.stopImmediatePropagation();
      var img = document.getElementById("tdShamCashQrImg");
      if (img && img.src) return window.TrendABAndroid ? "function" == typeof window.TrendABAndroid.saveImageToGallery ? void async function() {
        try {
          var blob = await toPngBlob(img.src), dataUrl = await new Promise((function(res, rej) {
            var fr = new FileReader;
            fr.onload = function() {
              res(fr.result);
            }, fr.onerror = function() {
              rej(new Error("fr_err"));
            }, fr.readAsDataURL(blob);
          }));
          window.TrendABAndroid.saveImageToGallery(String(dataUrl || img.src), "TrendAB-ShamCash-QR.png");
        } catch (_) {
          try {
            window.TrendABAndroid.saveImageToGallery(String(img.src), "TrendAB-ShamCash-QR.png");
          } catch (__) {
            openApkQrZoomModal(img.src), "function" == typeof window.showToast && window.showToast("التقط لقطة شاشة للباركود المكبّر لحفظه بالمعرض");
          }
        }
      }() : (openApkQrZoomModal(img.src), void ("function" == typeof window.showToast && window.showToast("التقط لقطة شاشة للباركود المكبّر لحفظه بالمعرض"))) : void async function() {
        try {
          var blob = await toPngBlob(img.src), file = "undefined" != typeof File ? new File([ blob ], "TrendAB-ShamCash-QR.png", {
            type: blob.type || "image/png"
          }) : null;
          if (file && navigator.canShare && navigator.canShare({
            files: [ file ]
          })) try {
            return void await navigator.share({
              files: [ file ],
              title: "باركود شام كاش — TrendAB"
            });
          } catch (shErr) {
            if (shErr && "AbortError" === shErr.name) return;
          }
          var url = URL.createObjectURL(blob), a = document.createElement("a");
          a.href = url, a.download = "TrendAB-ShamCash-QR.png", a.rel = "noopener", document.body.appendChild(a), 
          a.click(), a.remove(), setTimeout((function() {
            try {
              URL.revokeObjectURL(url);
            } catch (_) {}
          }), 4e3), "function" == typeof window.showToast && window.showToast("تم تنزيل صورة الباركود ✓");
        } catch (_) {
          openApkQrZoomModal(img.src), "function" == typeof window.showToast && window.showToast("التقط لقطة شاشة للباركود المكبّر");
        }
      }();
      "function" == typeof window.showToast && window.showToast("لا توجد صورة باركود لحفظها");
    }
  }), !0));
}(), function() {
  function escHtml(s) {
    return String(s || "").replace(/[&<>"']/g, (function(c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    }));
  }
  window.tdSyncDrawerAccountUI = function() {
    var btn = document.getElementById("tdDrawerAccountBtn");
    if (btn) {
      var u = null;
      try {
        u = JSON.parse(localStorage.getItem("td_google_user") || "null");
      } catch (_) {}
      if (u && u.email) {
        var fullName = (u.name || "مستخدم TrendAB").trim(), firstName = fullName.split(/\s+/)[0] || fullName, initial = (fullName.charAt(0) || "T").toUpperCase(), avHtml = u.photo && (/^https?:\/\//i.test(u.photo) || /^data:image\//i.test(u.photo)) ? '<img src="' + escHtml(u.photo) + '" referrerpolicy="no-referrer" alt="" class="tdh-av-img" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'inline-flex\';" /><span class="tdh-av-mono" style="display:none;">' + escHtml(initial) + "</span>" : '<span class="tdh-av-mono">' + escHtml(initial) + "</span>";
        btn.className = "tdh-login is-signed", btn.innerHTML = '<span class="tdh-user-row">' + avHtml + '<span class="tdh-user-meta"><strong>أهلاً، ' + escHtml(firstName) + '</strong><small>إدارة حسابي وبياناتي</small></span></span><span class="tdh-user-chev">‹</span>';
      } else btn.className = "tdh-login", btn.innerHTML = '<span style="display:inline-flex;align-items:center;gap:8px;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg><span>حسابي وتسجيل الدخول</span></span>';
    }
  }, "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", (function() {
    setTimeout(window.tdSyncDrawerAccountUI, 80);
  })) : setTimeout(window.tdSyncDrawerAccountUI, 80);
}(), function() {
  var _lastSyncAt = 0;
  function _setTrackMsg(txt, isErr) {
    var el = document.getElementById("tdLiveTrackStatus");
    el && (el.textContent = txt || "", el.style.color = isErr ? "#e11d48" : "");
  }
  window.tdSyncLiveOrders = async function(manualQuery, showFeedback) {
    var forceSync = "__FORCE__" === manualQuery;
    forceSync && (manualQuery = "");
    var now = Date.now();
    if (showFeedback || forceSync || !(now - _lastSyncAt < 5e3)) {
      _lastSyncAt = now;
      var baseUrl = void 0 !== CLOUD_DB_URL && CLOUD_DB_URL ? CLOUD_DB_URL.replace(/\/$/, "") : "https://bushra-online-4f2d7-default-rtdb.firebaseio.com", q = String(manualQuery || "").trim().toUpperCase(), isOrdId = /^ORD-[A-Z0-9_-]{3,}$/i.test(q), _gu = null;
      try {
        _gu = JSON.parse(localStorage.getItem("td_google_user") || "null");
      } catch (_) {}
      var authUser = window.tdAuthUser || (_gu && _gu.email ? _gu : null) || window.state && window.state.user || null, authEmail = authUser && authUser.email ? String(authUser.email).trim().toLowerCase() : "", localOrders = [];
      try {
        localOrders = JSON.parse(localStorage.getItem("trendab_my_orders_v1") || "[]"), 
        Array.isArray(localOrders) || (localOrders = []);
      } catch (_) {
        localOrders = [];
      }
      showFeedback && _setTrackMsg("جاري تحديث الحالة الحية...");
      try {
        var updated = !1, matchedCount = 0, byId = {};
        if (localOrders.forEach((function(o) {
          o && o.id && (byId[String(o.id)] = o);
        })), isOrdId) {
          var r1 = await fetch(baseUrl + "/orders/" + encodeURIComponent(q) + ".json?t=" + Date.now(), {
            cache: "no-store"
          });
          if (r1.ok) {
            var o1 = await r1.json();
            o1 && o1.id && (byId[String(o1.id)] = o1, updated = !0, matchedCount++);
          }
        } else if (localOrders.length && await Promise.all(localOrders.slice(0, 15).map((async function(o) {
          if (o && o.id) try {
            var r = await fetch(baseUrl + "/orders/" + encodeURIComponent(o.id) + ".json?t=" + Date.now(), {
              cache: "no-store"
            });
            if (r.ok) {
              var live = await r.json();
              live && live.status && live.status !== o.status && (byId[String(o.id)] = Object.assign({}, o, live), 
              updated = !0);
            }
          } catch (_) {}
        }))), authEmail) {
          var rAuth = await fetch(baseUrl + '/orders.json?orderBy="userEmail"&equalTo=' + encodeURIComponent(JSON.stringify(authEmail)) + "&t=" + Date.now(), {
            cache: "no-store"
          });
          if (rAuth.ok) {
            var allData = await rAuth.json();
            allData && "object" == typeof allData && Object.keys(allData).forEach((function(k) {
              var o = allData[k];
              if (o && o.id) {
                var oe = String(o.userEmail || o.email || "").trim().toLowerCase();
                oe && oe === authEmail && (byId[String(o.id)] = Object.assign({}, byId[String(o.id)] || {}, o), 
                updated = !0);
              }
            }));
          }
        }
        var merged = Object.keys(byId).map((function(k) {
          return byId[k];
        })).sort((function(a, b) {
          return Number(b.ts || 0) - Number(a.ts || 0);
        }));
        if (updated) {
          try {
            localStorage.setItem("trendab_my_orders_v1", JSON.stringify(merged.slice(0, 40)));
          } catch (_) {}
          "function" == typeof window.renderMyAccountOrders && window.renderMyAccountOrders();
        }
        showFeedback && (q && !isOrdId ? _setTrackMsg("أدخل رقم طلب صحيح يبدأ بـ ORD- للتتبع، أو اتركه فارغاً لتحديث طلباتك.", !0) : isOrdId ? _setTrackMsg(matchedCount ? "تم العثور على الطلب وتحديث حالته الحية ✓" : "لم يُعثر على طلب بهذا الرقم.", !matchedCount) : _setTrackMsg(merged.length ? "تم تحديث حالة طلباتك الحية ✓" : "لا توجد طلبات مسجلة على هذا الحساب بعد.", !1));
      } catch (_) {
        showFeedback && _setTrackMsg("تعذر الاتصال بالسيرفر، تأكد من الإنترنت وحاول مجدداً.", !0);
      }
    }
  };
}(), function() {
  "use strict";
  var ls = {
    get: function(k) {
      try {
        return localStorage.getItem(k);
      } catch (_) {
        return null;
      }
    },
    set: function(k, v) {
      try {
        localStorage.setItem(k, v);
      } catch (_) {}
    },
    del: function(k) {
      try {
        localStorage.removeItem(k);
      } catch (_) {}
    }
  }, esc = window.__esc || function(s) {
    return String(null == s ? "" : s).replace(/[&<>"']/g, (function(c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    }));
  }, $ = function(id) {
    return document.getElementById(id);
  };
  window.TrendABAndroid, function() {
    try {
      var cfg = function() {
        return window.state && window.state.storeConfig || window.__TRENDAB_SSR_STORE__ && window.__TRENDAB_SSR_STORE__.storeConfig || {};
      }, API_KEY = "AIzaSyCmePUxf2uB00U1v_z6eDKaWpMVwoWtqn8", DB = "https://bushra-online-4f2d7-default-rtdb.firebaseio.com", SKEY = "trendab_auth_v1";
      function sess() {
        try {
          return JSON.parse(ls.get(SKEY) || "null");
        } catch (_) {
          return null;
        }
      }
      function post(url, body) {
        return fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(body)
        }).then((function(r) {
          return r.json().then((function(j) {
            if (!r.ok) throw new Error(j.error && j.error.message || "ERR");
            return j;
          }));
        }));
      }
      function setSess(j) {
        ls.set(SKEY, JSON.stringify({
          uid: j.localId,
          email: j.email,
          idToken: j.idToken,
          refreshToken: j.refreshToken,
          exp: Date.now() + 1e3 * (parseInt(j.expiresIn || "3600", 10) - 60)
        }));
      }
      function token() {
        var s = sess();
        return s ? Date.now() < s.exp ? Promise.resolve(s) : post("https://securetoken.googleapis.com/v1/token?key=" + API_KEY, {
          grant_type: "refresh_token",
          refresh_token: s.refreshToken
        }).then((function(j) {
          var n = {
            uid: j.user_id,
            email: s.email,
            idToken: j.id_token,
            refreshToken: j.refresh_token,
            exp: Date.now() + 1e3 * (parseInt(j.expires_in || "3600", 10) - 60)
          };
          return ls.set(SKEY, JSON.stringify(n)), n;
        })) : Promise.reject(new Error("NO"));
      }
      function pushProfile() {
        return token().then((function(s) {
          var p = window.getMyAccountProfile ? window.getMyAccountProfile() : {};
          return fetch(DB + "/users/" + encodeURIComponent(s.uid) + "/profile.json?auth=" + encodeURIComponent(s.idToken), {
            method: "PUT",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              name: p.name || "",
              phone: p.phone || "",
              address: p.address || "",
              updatedAt: Date.now()
            })
          });
        }));
      }
      var MSG = {
        EMAIL_EXISTS: "هذا البريد مسجّل مسبقاً",
        INVALID_LOGIN_CREDENTIALS: "البريد أو كلمة المرور غير صحيحة",
        INVALID_PASSWORD: "كلمة المرور غير صحيحة",
        EMAIL_NOT_FOUND: "لا يوجد حساب بهذا البريد",
        INVALID_EMAIL: "البريد غير صالح",
        MISSING_PASSWORD: "أدخل كلمة المرور",
        OPERATION_NOT_ALLOWED: "تسجيل الدخول غير مفعّل بعد"
      };
      function say(t, ok) {
        var m = $("tdpAuthMsg");
        m && (m.textContent = t, m.style.color = ok ? "#0f766e" : "#e11d48");
      }
      function paint() {
        var host = $("tdpAuthBox");
        if (host) {
          var s = sess();
          host.innerHTML = s ? '<div style="font-size:12px;font-weight:800;color:#18181b">✅ مسجّل: ' + esc(s.email) + '</div><div style="font-size:11px;color:#57534e;margin:4px 0 8px">بيانات التوصيل تُزامَن تلقائياً بين أجهزتك.</div><div style="display:flex;gap:8px"><button type="button" id="tdpSync" style="flex:1;padding:8px;border-radius:10px;border:0;background:#0f766e;color:#fff;font-weight:800;font-size:12px;cursor:pointer">مزامنة الآن</button><button type="button" id="tdpOut" style="padding:8px 12px;border-radius:10px;border:1px solid #e7e5e4;background:#fff;font-weight:800;font-size:12px;cursor:pointer">خروج</button></div><div id="tdpAuthMsg" style="font-size:11px;margin-top:6px;font-weight:700"></div>' : '<div style="font-size:12px;font-weight:800;color:#18181b;margin-bottom:6px">🔐 دخول اختياري لمزامنة بياناتك</div><input id="tdpEmail" type="email" autocomplete="email" placeholder="البريد الإلكتروني" style="width:100%;border:1px solid #e7e5e4;border-radius:10px;padding:8px 10px;font-size:12px;margin-bottom:6px;direction:ltr" /><input id="tdpPass" type="password" autocomplete="current-password" placeholder="كلمة المرور (6 أحرف على الأقل)" style="width:100%;border:1px solid #e7e5e4;border-radius:10px;padding:8px 10px;font-size:12px;margin-bottom:8px;direction:ltr" /><div style="display:flex;gap:8px"><button type="button" id="tdpIn" style="flex:1;padding:8px;border-radius:10px;border:0;background:#18181b;color:#fff;font-weight:800;font-size:12px;cursor:pointer">دخول</button><button type="button" id="tdpUp" style="flex:1;padding:8px;border-radius:10px;border:1px solid #18181b;background:#fff;font-weight:800;font-size:12px;cursor:pointer">إنشاء حساب</button></div><div id="tdpAuthMsg" style="font-size:11px;margin-top:6px;font-weight:700"></div>';
          var go = function(mode) {
            var e = ($("tdpEmail").value || "").trim(), p = $("tdpPass").value || "";
            if (!e || p.length < 6) return say("أدخل بريداً صالحاً وكلمة مرور من 6 أحرف", !1);
            say("جارٍ المعالجة…", !0), post("https://identitytoolkit.googleapis.com/v1/accounts:" + ("up" === mode ? "signUp" : "signInWithPassword") + "?key=" + API_KEY, {
              email: e,
              password: p,
              returnSecureToken: !0
            }).then((function(j) {
              return setSess(j), paint(), token().then((function(s) {
                return fetch(DB + "/users/" + encodeURIComponent(s.uid) + "/profile.json?auth=" + encodeURIComponent(s.idToken)).then((function(r) {
                  return r.ok ? r.json() : null;
                }));
              })).then((function(p) {
                if (p && "object" == typeof p) {
                  var cur = window.getMyAccountProfile ? window.getMyAccountProfile() : {};
                  if (!cur.name && !cur.phone && !cur.address && (ls.set("trendab_profile_v1", JSON.stringify({
                    name: String(p.name || ""),
                    phone: String(p.phone || ""),
                    address: String(p.address || "")
                  })), window.openMyAccountModal)) try {
                    var n = $("myAccName"), t = $("myAccPhone"), a = $("myAccAddress");
                    n && (n.value = p.name || ""), t && (t.value = p.phone || ""), a && (a.value = p.address || "");
                  } catch (_) {}
                }
              })).then(pushProfile);
            })).then((function() {
              say("تم", !0);
            })).catch((function(er) {
              var k = String(er.message || "").split(" ")[0];
              say(MSG[k] || "تعذّر تسجيل الدخول، حاول لاحقاً", !1);
            }));
          };
          s ? ($("tdpSync").onclick = function() {
            say("جارٍ المزامنة…", !0), pushProfile().then((function(r) {
              say(r && r.ok ? "تمت المزامنة" : "تعذّرت المزامنة", !(!r || !r.ok));
            })).catch((function() {
              say("تعذّرت المزامنة", !1);
            }));
          }, $("tdpOut").onclick = function() {
            ls.del(SKEY), paint();
          }) : ($("tdpIn").onclick = function() {
            go("in");
          }, $("tdpUp").onclick = function() {
            go("up");
          });
        }
      }
      function mount() {
        if (!0 === cfg().enableAccounts) {
          var modal = $("myAccountModal");
          if (modal && !$("tdpAuthBox")) {
            var body = modal.querySelector(".overflow-y-auto");
            if (body) {
              var box = document.createElement("div");
              box.id = "tdpAuthBox", box.className = "bg-stone-50 border border-stone-200 rounded-2xl p-3", 
              body.insertBefore(box, body.firstChild), paint();
              try {
                var sub = modal.querySelector("h3 + p");
                sub && (sub.textContent = "يُحفظ على جهازك، ويمكنك تسجيل الدخول اختيارياً لمزامنته بين أجهزتك");
              } catch (_) {}
            }
          }
        }
      }
      var tries = 0, iv = setInterval((function() {
        tries++, mount(), ($("tdpAuthBox") || tries > 20) && clearInterval(iv);
      }), 700);
      document.addEventListener("click", (function() {
        !0 !== cfg().enableAccounts || $("tdpAuthBox") || setTimeout(mount, 50);
      }), !0);
    } catch (_) {}
  }();
}(), function() {
  try {
    window.tdSetAppBadge = function(n) {
      try {
        n = parseInt(n, 10) || 0, window.TrendABAndroid && window.TrendABAndroid.setBadgeCount && window.TrendABAndroid.setBadgeCount(n);
      } catch (e) {}
    }, window.tdClearAppBadge = function() {
      try {
        window.TrendABAndroid && window.TrendABAndroid.clearBadge ? window.TrendABAndroid.clearBadge() : window.TrendABAndroid && window.TrendABAndroid.setBadgeCount && window.TrendABAndroid.setBadgeCount(0);
      } catch (e) {}
    };
    var _st = window.switchTab;
    if ("function" != typeof _st || window.__tdBadgeHook || (window.__tdBadgeHook = 1, 
    window.switchTab = function(name) {
      var r = _st.apply(this, arguments);
      try {
        "messages" === name && window.tdClearAppBadge();
      } catch (e) {}
      return r;
    }), !window.__tdHapticCart && "function" == typeof window.addToCart) {
      window.__tdHapticCart = 1;
      var _ac = window.addToCart;
      window.addToCart = function() {
        try {
          window.TrendABAndroid && window.TrendABAndroid.hapticTap && window.TrendABAndroid.hapticTap();
        } catch (e) {}
        return _ac.apply(this, arguments);
      };
    }
  } catch (e) {}
}(), function() {
  "use strict";
  var esc = function(s) {
    return String(null == s ? "" : s).replace(/[&<>"']/g, (function(c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    }));
  }, $ = function(id) {
    return document.getElementById(id);
  }, SUB_KEYWORDS = {
    "تشكيلة الأسبوع": [ "" ],
    "الأكثر طلباً": [ "" ],
    "قطع محدودة": [ "" ],
    "خصومات حتى 50%": [ "__deals__" ],
    "تصفية الموسم": [ "__deals__" ],
    "عروض التوفير": [ "__deals__" ],
    "فساتين": [ "فستان", "فساتين", "سهرة", "عباية" ],
    "بلوزات": [ "بلوز", "قميص", "تيشيرت", "هودي", "بليزر", "كنزة" ],
    "تيشيرتات وقمصان": [ "تيشيرت", "قميص", "بلوز", "قطن" ],
    "بناطيل": [ "بنطلون", "بنطال", "بناطيل", "جينز" ],
    "بناطيل وشورتات": [ "بنطلون", "بنطال", "بناطيل", "جينز", "شورت" ],
    "بيجاما": [ "بيجاما", "منامة" ],
    "بيجامات أطفال": [ "بيجاما", "أطفال" ],
    "جاكيتات": [ "جاكيت", "معطف", "بليزر", "شتوي" ],
    "ملابس رياضية": [ "رياض", "هودي", "سنيكرز" ],
    "ملابس بنات": [ "بنات", "اطفال", "أطفال" ],
    "ملابس أولاد": [ "اولاد", "أولاد", "اطفال", "أطفال" ],
    "ساعات ذكية": [ "ساعة", "ساعات", "ذكية" ],
    "سماعات": [ "سماعة", "سماعات" ],
    "إكسسوارات موبايل": [ "موبايل", "شاحن" ],
    "حقائب يد": [ "حقيبة", "شنطة", "جلدية" ],
    "أحذية وحقائب": [ "حذاء", "احذية", "أحذية", "سنيكرز", "حقيبة", "حقائب", "شنطة" ],
    "عطور وتجميل": [ "عطر", "عطور", "تجميل", "مكياج", "بشرة" ],
    "المنزل والمطبخ": [ "منزل", "مطبخ", "ديكور", "منظم" ],
    "سنيكرز": [ "سنيكرز", "حذاء", "رياضي" ],
    "أحذية كلاسيك": [ "حذاء", "كلاسيك" ],
    "عطور": [ "عطر", "عطور" ],
    "عناية بالبشرة": [ "بشرة", "عناية", "كريم" ],
    "مكياج": [ "مكياج", "تجميل" ],
    "ديكور": [ "ديكور", "منزل" ],
    "مستلزمات المطبخ": [ "مطبخ" ],
    "منظمات": [ "منظم" ]
  };
  function norm(t) {
    return String(t || "").toLowerCase().replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
  }
  window.__subMatch = function(p, sub) {
    if (!sub || "الكل" === sub) return !0;
    if ((p.subCategory || "") === sub || (p.category || "") === sub) return !0;
    var kws = SUB_KEYWORDS[sub], hay = norm([ p.name, p.category, p.subCategory, p.desc, p.brand ].join(" "));
    return Array.isArray(kws) ? -1 !== kws.indexOf("") || (-1 !== kws.indexOf("__deals__") ? Number(p.discount || 0) > 0 : kws.some((function(k) {
      return -1 !== hay.indexOf(norm(k));
    }))) : -1 !== hay.indexOf(norm(sub));
  };
  var modalQty = 1;
  addToCart = function(product, size, colorOpt, qtyOpt) {
    if (product && !1 !== product.inStock) {
      var modal = $("productModal"), modalOpenForThis = modal && !modal.classList.contains("hidden") && selectedModalProduct && selectedModalProduct.id === product.id, color = void 0 !== colorOpt ? colorOpt : modalOpenForThis && selectedModalColor || "", qty = Math.max(1, Math.min(20, Number(qtyOpt || 1))), base = size || product.sizes && product.sizes[0] || "M", sizeLabel = color ? base + " • " + color : base, finalUsd = getDiscountedUsd(product), existing = state.cart.find((function(c) {
        return c.productId === product.id && c.size === sizeLabel;
      }));
      existing ? existing.qty = Math.min(50, existing.qty + qty) : state.cart.push({
        id: "c_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        productId: product.id,
        code: getProductCode(product),
        name: product.name,
        size: sizeLabel,
        priceUsd: finalUsd,
        image: product.image,
        qty: qty
      }), saveState(), updateBadges(), showToast('تمت إضافة "' + product.name + '" للسلة ✓');
    } else showToast("عذراً، هذا المنتج غير متوفر حالياً");
  };
  var _close = closeProductModal;
  closeProductModal = function() {
    selectedModalColor = "", _close.apply(this, arguments);
  };
  var _open = openProductModal;
  function ensureNotes() {
    var addr = $("custAddress");
    if (addr && !$("custNotes")) {
      var box = addr.parentElement, wrap = document.createElement("div");
      wrap.className = "sm:col-span-2", wrap.innerHTML = '<label class="block text-xs font-bold text-stone-600 mb-1">ملاحظات إضافية (اختياري)</label><input id="custNotes" type="text" maxlength="300" placeholder="مثال: لون بديل أو وقت مناسب للتوصيل" class="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-stone-900" />', 
      box.after(wrap);
    }
  }
  function loadProfile() {
    try {
      var p = JSON.parse(localStorage.getItem("bushra_cust_profile_v1") || "null");
      if (!p) return;
      [ [ "custName", p.name ], [ "custPhone", p.phone ], [ "custAddress", p.address ] ].forEach((function(x) {
        var el = $(x[0]);
        el && !el.value && x[1] && (el.value = x[1]);
      }));
      var g = $("govSelect");
      g && p.gov && (g.value = p.gov);
    } catch (e) {}
  }
  openProductModal = function(id) {
    _open.apply(this, arguments);
    var p = (state.products || []).find((function(x) {
      return x.id === id;
    }));
    if (p) {
      modalQty = 1;
      var disc = Number(p.discount || 0), fin = getDiscountedUsd(p), mp1 = $("modalPricePrimary"), cur = "USD" === state.currency || "function" == typeof window.tdIsGlobalProd && window.tdIsGlobalProd(p);
      if (mp1 && disc > 0) {
        var nowTxt = cur ? formatUsd(fin) : formatSyp(fin), oldTxt = cur ? formatUsd(p.priceUsd) : formatSyp(p.priceUsd), savedUsd = Math.max(0, Number(p.priceUsd || 0) - fin), savedTxt = cur ? formatUsd(savedUsd) : formatSyp(savedUsd);
        mp1.innerHTML = "<span>" + esc(nowTxt) + '</span> <s style="font-size:12px;color:#78716c;font-weight:700;margin-inline:4px">' + esc(oldTxt) + '</s> <span class="td-disc-pill">-' + disc + '%</span> <span class="td-save-pill">وفّرت ' + esc(savedTxt) + "</span>";
      }
      var isGlob = "global" === (p.origin || "local"), ob = $("modalOriginBadge");
      ob && (isGlob ? (ob.textContent = "🌍 عالمي مستورد", ob.style.color = "#b45309") : (ob.textContent = "محلي جاهز للشحن", 
      ob.style.color = ""));
      var dtEl = $("tdModalDeliveryText");
      if (dtEl) if (isGlob) dtEl.textContent = "توصيل دولي بالطلب"; else {
        var eta = "function" == typeof window.tdGetLiveDeliveryEta ? String(window.tdGetLiveDeliveryEta(!0) || "3–5 أيام") : "3–5 أيام";
        dtEl.textContent = /^(?:توصيل|شحن)/.test(eta) ? eta : "توصيل " + eta;
      }
      var btn = $("modalAddToCartBtn");
      if (btn) {
        var out = !1 === p.inStock, bar = $("modalQtyBar");
        bar || ((bar = document.createElement("div")).id = "modalQtyBar", bar.className = "flex items-center justify-between bg-stone-50 border border-stone-200 rounded-xl px-3 py-2", 
        bar.innerHTML = '<span class="text-xs font-bold text-stone-700">الكمية المطلوبة:</span><div class="flex items-center gap-2"><button type="button" id="mQtyDec" class="w-8 h-8 rounded-lg bg-white border border-stone-200 font-extrabold text-stone-800" aria-label="إنقاص">-</button><span id="mQtyVal" class="text-sm font-extrabold w-6 text-center">1</span><button type="button" id="mQtyInc" class="w-8 h-8 rounded-lg bg-white border border-stone-200 font-extrabold text-stone-800" aria-label="زيادة">+</button></div>', 
        btn.parentElement.before(bar), $("mQtyDec").onclick = function() {
          modalQty = Math.max(1, modalQty - 1), $("mQtyVal").textContent = modalQty;
        }, $("mQtyInc").onclick = function() {
          modalQty = Math.min(20, modalQty + 1), $("mQtyVal").textContent = modalQty;
        }), $("mQtyVal").textContent = "1", bar.style.display = out ? "none" : "";
        var fresh = btn.cloneNode(!0);
        btn.parentNode.replaceChild(fresh, btn), fresh.disabled = out, fresh.style.opacity = out ? "0.45" : "1", 
        fresh.addEventListener("click", (function() {
          selectedModalProduct && (addToCart(selectedModalProduct, selectedModalSize || "M", selectedModalColor || "", modalQty), 
          closeProductModal());
        }));
      }
    }
  };
  var _renderCart = renderCart;
  renderCart = function() {
    var r = _renderCart.apply(this, arguments);
    return ensureNotes(), loadProfile(), r;
  }, ensureNotes(), loadProfile();
  var track = $("heroSlidesTrack");
  track && track.addEventListener("scroll", (function() {
    var dots = $("heroSlidesDots");
    if (dots) {
      var tr = track.getBoundingClientRect(), c = tr.left + tr.width / 2, best = 0, bd = 1 / 0;
      Array.prototype.forEach.call(track.children, (function(ch, i) {
        var r = ch.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - c);
        d < bd && (bd = d, best = i);
      })), Array.prototype.forEach.call(dots.querySelectorAll("i"), (function(d, k) {
        d.classList.toggle("on", k === best);
      }));
    }
  }), {
    passive: !0
  });
  try {
    renderShop();
  } catch (e) {}
}(), function() {
  "use strict";
  var root = document.documentElement;
  function syncTheme() {
    var dark = "dark" === root.getAttribute("data-theme");
    try {
      var metas = document.querySelectorAll('meta[name="theme-color"]');
      Array.prototype.forEach.call(metas, (function(m) {
        m.setAttribute("content", dark ? "#0b0f14" : "#ffffff");
      }));
    } catch (_) {}
    try {
      window.TrendABAndroid && "function" == typeof window.TrendABAndroid.setSystemTheme && window.TrendABAndroid.setSystemTheme(dark);
    } catch (_) {}
  }
  syncTheme();
  try {
    new MutationObserver(syncTheme).observe(root, {
      attributes: !0,
      attributeFilter: [ "data-theme" ]
    });
  } catch (_) {}
  var ids = [ "productModal", "cartModal", "aiAssistModal", "myAccountModal", "orderModal", "chatProductModal", "filterModal", "custNotifModal", "aboutStoreModal", "allCatsModal", "tdLightboxModal", "tdFullSearchPage", "tdVisualSearchPage", "trendabSearchResultsModal" ];
  function visible(el) {
    if (!el) return !1;
    if (el.classList.contains("hidden") && !el.classList.contains("open")) return !1;
    var cs = getComputedStyle(el);
    return "none" !== cs.display && "hidden" !== cs.visibility;
  }
  var pending = !1;
  function check() {
    pending = !1;
    for (var open = !1, i = 0; i < ids.length; i++) if (visible(document.getElementById(ids[i]))) {
      open = !0;
      break;
    }
    document.body.classList.toggle("td-overlay-open", open);
  }
  try {
    new MutationObserver((function(muts) {
      for (var k = 0; k < muts.length; k++) {
        var t = muts[k].target;
        if (t && t.id && -1 !== ids.indexOf(t.id)) return void (pending || (pending = !0, 
        setTimeout(check, 80)));
      }
    })).observe(document.body, {
      subtree: !0,
      attributes: !0,
      attributeFilter: [ "class", "style" ]
    });
  } catch (_) {}
  check();
}(), function() {
  "use strict";
  var A = window.TrendABAndroid, root = document.documentElement;
  if (A) {
    root.classList.add("td-app");
    try {
      navigator.serviceWorker && navigator.serviceWorker.getRegistrations && navigator.serviceWorker.getRegistrations().then((function(rs) {
        rs.forEach((function(r) {
          r.unregister();
        }));
      })).catch((function() {}));
    } catch (_) {}
    var signalled = !1;
    function ready() {
      if (!signalled) {
        signalled = !0;
        try {
          "function" == typeof A.appReady && A.appReady();
        } catch (_) {}
      }
    }
    function check() {
      return !!document.querySelector("#productGrid .pc") && (ready(), !0);
    }
    if (!check()) {
      try {
        var mo = new MutationObserver((function() {
          check() && mo.disconnect();
        }));
        mo.observe(document.body, {
          childList: !0,
          subtree: !0
        });
      } catch (_) {}
      setTimeout(ready, 3200);
    }
    document.addEventListener("contextmenu", (function(e) {
      var t = e.target;
      t && /^(INPUT|TEXTAREA)$/.test(t.tagName) || e.preventDefault();
    }), !0), document.addEventListener("dragstart", (function(e) {
      e.preventDefault();
    }), !0);
  }
  function initPixel() {
    try {
      var id = window.state && window.state.storeConfig && window.state.storeConfig.fbPixelId;
      if (!id || window.__tdFbq || !/^\d{8,20}$/.test(String(id))) return;
      window.__tdFbq = !0, f = window, b = document, e = "script", f.fbq || (n = f.fbq = function() {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      }, f._fbq || (f._fbq = n), n.push = n, n.loaded = !0, n.version = "2.0", n.queue = [], 
      (t = b.createElement(e)).async = !0, t.src = "https://connect.facebook.net/en_US/fbevents.js", 
      (s = b.getElementsByTagName(e)[0]).parentNode.insertBefore(t, s)), window.fbq("init", String(id)), 
      window.fbq("track", "PageView");
    } catch (_) {}
    var f, b, e, n, t, s;
  }
  setTimeout(initPixel, 2500), setTimeout(initPixel, 8e3);
}(), function() {
  "use strict";
  var DB = "https://bushra-online-4f2d7-default-rtdb.firebaseio.com", $ = function(id) {
    return document.getElementById(id);
  }, ls = {
    get: function(k) {
      try {
        return localStorage.getItem(k);
      } catch (_) {
        return null;
      }
    },
    set: function(k, v) {
      try {
        localStorage.setItem(k, v);
      } catch (_) {}
    }
  }, esc = function(s) {
    return String(null == s ? "" : s).replace(/[&<>"']/g, (function(c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    }));
  };
  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }
  !function() {
    try {
      var timerEl = null;
      function ensure() {
        var sec = $("flashDealsSection");
        if (!sec) return !1;
        if (timerEl && sec.contains(timerEl)) return !0;
        var h3 = sec.querySelector("h3");
        return !!h3 && ((timerEl = document.createElement("span")).id = "tdFlashTimer", 
        timerEl.className = "td-flash-timer", timerEl.setAttribute("aria-label", "الوقت المتبقي للعروض"), 
        h3.appendChild(timerEl), !0);
      }
      function tick() {
        var sec = $("flashDealsSection");
        if (sec && !sec.classList.contains("hidden") && !document.hidden && ensure()) {
          var now = new Date, end = new Date(now);
          end.setHours(24, 0, 0, 0);
          var s = Math.max(0, Math.floor((end - now) / 1e3));
          timerEl.innerHTML = "<span>⏳</span><b>" + pad(Math.floor(s / 3600)) + "</b>:<b>" + pad(Math.floor(s % 3600 / 60)) + "</b>:<b>" + pad(s % 60) + "</b>";
        }
      }
      setInterval(tick, 1e3), tick();
    } catch (_) {}
  }(), function() {
    try {
      var KEY = "td_recent_v1", MAX = 12;
      function read() {
        try {
          var a = JSON.parse(ls.get(KEY) || "[]");
          return Array.isArray(a) ? a : [];
        } catch (_) {
          return [];
        }
      }
      function record(id) {
        if (null != id && "" !== id) {
          var a = read().filter((function(x) {
            return String(x) !== String(id);
          }));
          a.unshift(String(id)), ls.set(KEY, JSON.stringify(a.slice(0, MAX)));
        }
      }
      function priceText(p) {
        var usd, d = Number(p.discount || 0);
        try {
          usd = "function" == typeof getDiscountedUsd ? getDiscountedUsd(p) : null;
        } catch (_) {
          usd = null;
        }
        if (null == usd) {
          var base = Number(null != p.priceUsd ? p.priceUsd : p.price || 0);
          usd = d > 0 ? base * (1 - d / 100) : base;
        }
        try {
          if (("function" != typeof window.tdIsGlobalProd || !window.tdIsGlobalProd(p)) && "USD" !== (window.state && window.state.currency) && "function" == typeof formatSyp) return formatSyp(usd);
          if ("function" == typeof formatUsd) return formatUsd(usd);
        } catch (_) {}
        return "$" + Math.round(100 * usd) / 100;
      }
      function render() {
        var st = window.state;
        if (!st || !Array.isArray(st.products) || !st.products.length) return !1;
        var items = read().map((function(id) {
          return st.products.filter((function(p) {
            return String(p.id) === String(id) && !1 !== p.inStock;
          }))[0];
        })).filter(Boolean), sec = $("tdRecentSection");
        if (!items.length) return sec && sec.classList.add("hidden"), !0;
        if (!sec) {
          var anchor = $("categoriesGridSection");
          if (!anchor || !anchor.parentNode) return !1;
          (sec = document.createElement("div")).id = "tdRecentSection", sec.className = "space-y-2", 
          sec.innerHTML = '<div class="flex items-center justify-between px-1"><h3 class="text-sm font-extrabold text-stone-900">🕘 شوهد مؤخراً</h3><button type="button" id="tdRecentClear" class="text-[11px] font-bold text-stone-500">مسح</button></div><div id="tdRecentCarousel" class="h-scroll pb-3" style="padding-bottom:10px;"></div>', 
          anchor.parentNode.insertBefore(sec, anchor), $("tdRecentClear").onclick = function() {
            ls.set(KEY, "[]"), render();
          };
        }
        return sec.classList.remove("hidden"), $("tdRecentCarousel").innerHTML = items.map((function(p) {
          var d = Number(p.discount || 0);
          return "<div onclick=\"openProductModal('" + esc(p.id) + '\')" style="width:128px;min-width:128px;max-width:128px;" class="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm cursor-pointer flex flex-col"><div style="height:110px;width:100%;overflow:hidden;" class="relative bg-stone-100"><img loading="lazy" decoding="async" src="' + esc(p.image) + '" alt="' + esc(p.name) + '" class="w-full h-full object-cover" />' + (d > 0 ? '<span class="absolute top-1.5 left-1.5 bg-rose-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">-' + d + "%</span>" : "") + '</div><div class="p-2 space-y-1"><div class="text-[11px] font-extrabold text-stone-900 line-clamp-1">' + esc(p.name) + '</div><div class="text-xs font-extrabold text-stone-900" style="line-height:1.45;padding-bottom:2px;">' + esc(priceText(p)) + "</div></div></div>";
        })).join(""), !0;
      }
      function hook() {
        if ("function" == typeof window.openProductModal && !window.__tdRecentHooked) {
          window.__tdRecentHooked = !0;
          var orig = window.openProductModal;
          window.openProductModal = function(id) {
            var r = orig.apply(this, arguments);
            try {
              record(id), setTimeout(render, 900);
            } catch (_) {}
            return r;
          };
        }
      }
      hook(), setTimeout(hook, 1500);
      var tries = 0, iv = setInterval((function() {
        tries++, (render() || tries > 25) && clearInterval(iv);
      }), 800);
    } catch (_) {}
  }(), function() {
    try {
      var STEPS = [ "تم الطلب", "قيد التجهيز", "في الطريق", "تم التسليم" ];
      function stage(status) {
        var s = String(status || "");
        return /ملغ|الغ|رفض|مرتجع|فشل/.test(s) ? -1 : /تسليم|سُلّم|سلم|مكتمل|وصل|تم الاستلام/.test(s) ? 3 : /شحن|توصيل|طريق|خرج|مندوب/.test(s) ? 2 : /تجهيز|تحضير|تأكيد|مؤكد|موافق|قبول/.test(s) ? 1 : 0;
      }
      function timelineHtml(status) {
        var st = stage(status);
        return st < 0 ? '<div class="td-track-cancel">⛔ ' + esc(status) + "</div>" : '<div class="td-track" data-stage="' + st + '"><div class="td-track-label">حالة الطلب: <b>' + esc(status || "قيد المراجعة") + '</b></div><div class="td-track-steps">' + STEPS.map((function(t, i) {
          return '<div class="td-step' + (i <= st ? " on" : "") + (i === st ? " cur" : "") + '"><span class="dot">' + (i < st ? "✓" : i === st ? "●" : "") + '</span><span class="lbl">' + t + "</span></div>";
        })).join("") + "</div></div>";
      }
      function localStatus(id) {
        try {
          var o = (window.state.orders || []).filter((function(x) {
            return x && String(x.id) === String(id);
          }))[0];
          return o && o.status;
        } catch (_) {
          return "";
        }
      }
      function hook() {
        if ("function" == typeof window.renderMyAccountOrders && !window.__tdTrackHooked) {
          window.__tdTrackHooked = !0;
          var orig = window.renderMyAccountOrders;
          window.renderMyAccountOrders = function() {
            var box, r = orig.apply(this, arguments);
            try {
              (box = $("myAccOrdersList")) && Array.prototype.forEach.call(box.children, (function(card) {
                if (!card.getAttribute("data-td-track")) {
                  var first = card.querySelector("span"), id = first ? first.textContent.trim() : "";
                  if (id) {
                    card.setAttribute("data-td-track", id);
                    var holder = document.createElement("div");
                    holder.className = "td-track-wrap", holder.innerHTML = timelineHtml(localStatus(id) || "قيد المراجعة");
                    var btn = card.querySelector("button");
                    card.insertBefore(holder, btn || null);
                    try {
                      fetch(DB + "/orderStatus/" + encodeURIComponent(id) + ".json?t=" + Date.now()).then((function(r) {
                        return r.ok ? r.json() : null;
                      })).then((function(d) {
                        d && d.status && (holder.innerHTML = timelineHtml(d.status));
                      })).catch((function() {}));
                    } catch (_) {}
                  }
                }
              }));
            } catch (_) {}
            return r;
          };
        }
      }
      hook(), setTimeout(hook, 1500);
    } catch (_) {}
  }(), function() {
    try {
      var ICONS = {
        grid: '<polygon points="12 2 2 7 12 12 22 7 12 2" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.9"/><polyline points="2 12 12 17 22 12" stroke="currentColor" stroke-width="1.9"/><polyline points="2 17 12 22 22 17" stroke="currentColor" stroke-width="1.9"/>',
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
      }, PAL = [ [ "#0f766e", "#14b8a6" ], [ "#be185d", "#f472b6" ], [ "#1d4ed8", "#60a5fa" ], [ "#b45309", "#fbbf24" ], [ "#6d28d9", "#a78bfa" ], [ "#047857", "#34d399" ], [ "#be123c", "#fb7185" ], [ "#0e7490", "#22d3ee" ] ], PHOTO_ICONS = {
        all: "img/cat-all.webp",
        deals: "img/cat-deals.webp",
        newest: "img/cat-newest.webp",
        local: "img/cat-local.webp",
        dress: "img/cat-women.webp",
        shirt: "img/cat-men.webp",
        baby: "img/cat-kids.webp",
        watch: "img/cat-watches.webp",
        phones: "img/cat-watches.webp",
        gem: "img/cat-acc.webp"
      };
      function items() {
        var st = window.state || {}, sc = st.storeConfig || {}, photos = sc.categoryPhotos && "object" == typeof sc.categoryPhotos ? sc.categoryPhotos : {}, labels = sc.categoryLabels && "object" == typeof sc.categoryLabels ? sc.categoryLabels : {}, hiddenArr = Array.isArray(sc.hiddenQuickTabs) ? sc.hiddenQuickTabs : [], removedArr = Array.isArray(sc.removedCategories) ? sc.removedCategories : [], list = [], seen = {}, cfg = Array.isArray(sc.categories) ? sc.categories : [];
        function addCat(nm) {
          var label, t;
          (nm = String(nm || "").trim()) && "الكل" !== nm && !seen[nm] && -1 === removedArr.indexOf(nm) && -1 === hiddenArr.indexOf("cat:" + nm) && function(nm) {
            var prods = Array.isArray(st.products) ? st.products : [];
            return !prods.length || ("function" == typeof window._tdCatMatches ? prods.some((function(p) {
              return window._tdCatMatches(p, nm);
            })) : prods.some((function(p) {
              if (!p) return !1;
              var pc = String(p.category || "").trim();
              return pc === nm || -1 !== pc.indexOf(nm) || /ساع|إلكترون|الكترون/.test(nm) && /ساع|إلكترون|الكترون/.test(pc) || /طفل|أطفال|اطفال|بيبي/.test(nm) && /طفل|أطفال|اطفال|بيبي/.test(pc);
            })));
          }(nm) && (seen[nm] = 1, list.push({
            id: "cat:" + nm,
            label: labels["cat:" + nm] || nm,
            customImg: photos["cat:" + nm] || "",
            ico: (label = nm, t = String(label || ""), /بيجام|نوم|منزلي|مخمل|روب/.test(t) ? "moon" : /نسائ|نساء|فست|عباي|جلابي/.test(t) ? "dress" : /رجال|شباب|قميص|تيشرت/.test(t) ? "shirt" : /طفل|أطفال|اطفال|بيبي|رضع/.test(t) ? "baby" : /حذاء|أحذية|احذية|صندل|بوت|شحاط/.test(t) ? "shoe" : /حقيب|شنط|محفظ/.test(t) ? "bag" : /ساع/.test(t) ? "watch" : /إلكترون|الكترون|سماع|هاتف|جوال|تقنية/.test(t) ? "phones" : /ديكور|أثاث|اثاث|مطبخ|بيت|منزل/.test(t) ? "home" : /عطر|جمال|مكياج|عناية|تجميل/.test(t) ? "beauty" : /رياض|لياقة|جيم/.test(t) ? "sport" : /إكسسوار|اكسسوار|مجوهر|خاتم|سوار/.test(t) ? "gem" : "all"),
            cat: nm
          }));
        }
        return (Array.isArray(sc.dynamicCategories) && sc.dynamicCategories.length ? sc.dynamicCategories : [ "نسائي", "رجالي", "أطفال", "ساعات وإلكترونيات" ]).forEach(addCat), 
        cfg.forEach((function(c) {
          addCat(c && (c.name || c.label || c));
        })), (st.products || []).forEach((function(p) {
          addCat(p && p.category);
        })), list.push({
          id: "allcats",
          label: "جميع الفئات",
          ico: "grid",
          fn: "openAllCatsModal()"
        }), list;
      }
      var sig = "";
      function build() {
        var story = $("circularStoryRow");
        if (!story || !story.parentNode) return !1;
        var list = items(), nsig = list.map((function(x) {
          return x.id + ":" + x.label + ":" + (x.customImg || "").slice(-16);
        })).join("|"), rail = $("tdCatRail");
        return rail && nsig === sig || (sig = nsig, rail || ((rail = document.createElement("div")).id = "tdCatRail", 
        rail.className = "h-scroll td-rail", rail.setAttribute("role", "tablist"), story.parentNode.insertBefore(rail, story.nextSibling)), 
        rail.innerHTML = list.map((function(it, i) {
          var key, label, imgSrc, pal = PAL[i % PAL.length];
          return '<button type="button" role="tab" data-rail="' + esc(it.id) + '" style="--c1:' + pal[0] + ";--c2:" + pal[1] + ';" class="td-rail-item"><span class="td-rail-ico">' + (key = it.ico, 
          label = it.label, ((imgSrc = "all" === it.id ? "" : it.customImg || PHOTO_ICONS[key] || "") ? '<img src="' + esc(imgSrc) + '" alt="' + esc(label || "") + '" class="td-rail-img" loading="eager" decoding="sync" fetchpriority="high" />' : '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke-linecap="round" stroke-linejoin="round">' + ("all" === it.id && ICONS.grid ? ICONS.grid : ICONS[key] || ICONS.all) + "</svg>") + '</span><span class="td-rail-lbl">') + esc(it.label) + "</span></button>";
        })).join(""), rail.onclick = function(e) {
          var b = e.target.closest && e.target.closest(".td-rail-item");
          if (b) {
            var id = b.getAttribute("data-rail"), it = list.filter((function(x) {
              return x.id === id;
            }))[0];
            if (it) {
              try {
                window.TrendABAndroid && window.TrendABAndroid.hapticTap && window.TrendABAndroid.hapticTap();
              } catch (_) {}
              try {
                "allcats" === it.id && window.openAllCatsPage ? window.openAllCatsPage() : it.cat ? window._applySheinCatTab(it.cat) : window._applyQuickChip(it.id);
              } catch (_) {}
              markActive();
            }
          }
        }, document.body.classList.add("td-rail-on"), markActive(), mirror()), !0;
      }
      function markActive() {
        var rail = $("tdCatRail");
        if (rail) {
          var on = document.querySelector("#quickFilterChips .td-shein-tab.active"), id = void 0 !== activeCategory && activeCategory && "الكل" !== activeCategory ? "cat:" + activeCategory : on ? on.getAttribute("data-shein-tab") : "all";
          Array.prototype.forEach.call(rail.querySelectorAll(".td-rail-item"), (function(b) {
            var act = b.getAttribute("data-rail") === id;
            if (b.classList.toggle("active", act), b.setAttribute("aria-selected", act ? "true" : "false"), 
            act && rail.scrollTo) try {
              rail.scrollTo({
                left: b.offsetLeft - rail.clientWidth / 2 + b.offsetWidth / 2,
                behavior: "smooth"
              });
            } catch (_) {}
          }));
        }
      }
      function mirror() {
        var story = $("circularStoryRow"), rail = $("tdCatRail");
        story && rail && (rail.style.display = "none" === story.style.display ? "none" : "");
      }
      function boot() {
        if (build()) {
          try {
            new MutationObserver(mirror).observe($("circularStoryRow"), {
              attributes: !0,
              attributeFilter: [ "style" ]
            });
          } catch (_) {}
          var chips = $("quickFilterChips");
          if (chips) try {
            new MutationObserver((function() {
              markActive();
            })).observe(chips, {
              subtree: !0,
              attributes: !0,
              attributeFilter: [ "class" ],
              childList: !0
            });
          } catch (_) {}
        }
      }
      window.__tdMarkRailActive = markActive;
      var n = 0, iv = setInterval((function() {
        n++;
        var ok = !1;
        try {
          ok = build();
        } catch (_) {}
        ok && !window.__tdRailBooted && (window.__tdRailBooted = !0, boot()), n > 40 && clearInterval(iv);
      }), 600);
      setInterval((function() {
        try {
          !document.hidden && window.__tdRailBooted && (build(), markActive());
        } catch (_) {}
      }), 8e3);
    } catch (_) {}
  }();
}(), function() {
  "use strict";
  var $ = function(id) {
    return document.getElementById(id);
  };
  function syncQuickSortBar() {
    var slot = $("tdQuickChipsSlot");
    if (slot) {
      var bar = $("tdQuickSortBar"), sortSel = $("sortSelect");
      if (!bar) {
        (bar = document.createElement("div")).id = "tdQuickSortBar", bar.className = "td-v4-sort-bar h-scroll", 
        bar.innerHTML = [ {
          val: "featured",
          label: "الأنسب لك ✨"
        }, {
          val: "newest",
          label: "الأحدث"
        }, {
          val: "deals",
          label: "الأعلى خصماً"
        }, {
          val: "price_asc",
          label: "الأقل سعراً"
        }, {
          val: "price_desc",
          label: "الأعلى سعراً"
        } ].map((function(o) {
          return '<button type="button" class="td-v4-sort-pill" data-sort-val="' + o.val + '">' + o.label + "</button>";
        })).join("") + '<button type="button" id="tdV4ClearFilterBtn" class="td-v4-clear-pill" style="display:none;">مسح الكل ✕</button>', 
        slot.insertAdjacentElement("afterend", bar), bar.querySelectorAll(".td-v4-sort-pill").forEach((function(b) {
          b.onclick = function() {
            var v = b.dataset.sortVal;
            if (sortSel) {
              if (!Array.from(sortSel.options).some((function(o) {
                return o.value === v;
              }))) {
                var opt = document.createElement("option");
                opt.value = v, opt.textContent = b.textContent, sortSel.appendChild(opt);
              }
              sortSel.value = v, sortSel.dispatchEvent(new Event("change", {
                bubbles: !0
              }));
            }
            syncQuickSortBar();
          };
        }));
        var clr = $("tdV4ClearFilterBtn");
        clr && (clr.onclick = function() {
          "function" == typeof window.goToStoreHome ? window.goToStoreHome() : "function" == typeof window.__setStoreFilter && window.__setStoreFilter("الكل", "الكل", {
            dealsOnly: !1
          });
        });
      }
      var curSort = sortSel ? sortSel.value : "featured";
      bar.querySelectorAll(".td-v4-sort-pill").forEach((function(b) {
        b.classList.toggle("on", b.dataset.sortVal === curSort);
      }));
      var clrBtn = $("tdV4ClearFilterBtn");
      if (clrBtn) {
        var hasFilter = void 0 !== window.activeCategory && "الكل" !== window.activeCategory || void 0 !== window.searchQuery && !!window.searchQuery || !!window.wishlistFilterActive || window._quickFilter && "all" !== window._quickFilter;
        clrBtn.style.display = hasFilter ? "inline-flex" : "none";
      }
    }
  }
  function runAll() {
    try {
      syncQuickSortBar();
    } catch (_) {}
    try {
      document.querySelectorAll("#productGrid .pc[data-pid]").forEach((function(card) {
        if ("1" !== card.dataset.tdV4Done && function(pid) {
          for (var prods = window.state && Array.isArray(window.state.products) ? window.state.products : [], i = 0; i < prods.length; i++) if (String(prods[i].id) === String(pid)) return prods[i];
          return null;
        }(card.dataset.pid)) {
          card.dataset.tdV4Done = "1";
          var body = card.querySelector(".pc-body");
          if (body) {
            var oldDots = body.querySelector(".td-v4-colors");
            oldDots && oldDots.remove();
          }
        }
      }));
    } catch (_) {}
  }
  function init() {
    runAll();
    var grid = $("productGrid");
    if (grid && "MutationObserver" in window) {
      var t = null;
      new MutationObserver((function() {
        t && cancelAnimationFrame(t), t = requestAnimationFrame(runAll);
      })).observe(grid, {
        childList: !0
      });
    }
    setInterval((function(){document.hidden||runAll()}), 6000);
  }
  "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", init, {
    once: !0
  }) : init();
}(), function() {
  "use strict";
  var d = document;
  function ls(k, v) {
    try {
      if (void 0 === v) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (_) {}
    return null;
  }
  d.documentElement;
  var idle = window.requestIdleCallback ? function(f) {
    window.requestIdleCallback(f, {
      timeout: 1500
    });
  } : function(f) {
    setTimeout(f, 300);
  }, diag = {
    errors: [],
    vitals: {},
    started: Date.now()
  };
  try {
    diag.errors = JSON.parse(ls("td_err_log_v1") || "[]");
  } catch (_) {
    diag.errors = [];
  }
  function logErr(msg, src, line) {
    try {
      diag.errors.unshift({
        t: (new Date).toISOString(),
        m: String(msg || "").slice(0, 160),
        s: String(src || "").split("/").pop().slice(0, 40),
        l: line || 0
      }), diag.errors = diag.errors.slice(0, 25), ls("td_err_log_v1", JSON.stringify(diag.errors));
    } catch (_) {}
  }
  window.addEventListener("error", (function(e) {
    logErr(e && e.message, e && e.filename, e && e.lineno);
  })), window.addEventListener("unhandledrejection", (function(e) {
    logErr("promise: " + (e && e.reason && (e.reason.message || e.reason)), "", 0);
  }));
  try {
    new PerformanceObserver((function(l) {
      l.getEntries().forEach((function(e) {
        diag.vitals.lcp = Math.round(e.startTime);
      }));
    })).observe({
      type: "largest-contentful-paint",
      buffered: !0
    });
    var cls = 0;
    new PerformanceObserver((function(l) {
      l.getEntries().forEach((function(e) {
        e.hadRecentInput || (cls += e.value);
      })), diag.vitals.cls = Math.round(1e3 * cls) / 1e3;
    })).observe({
      type: "layout-shift",
      buffered: !0
    });
    var tbt = 0;
    new PerformanceObserver((function(l) {
      l.getEntries().forEach((function(e) {
        tbt += Math.max(0, e.duration - 50);
      })), diag.vitals.tbt = Math.round(tbt);
    })).observe({
      type: "longtask",
      buffered: !0
    });
  } catch (_) {}
  window.tdDiag = function() {
    var n = performance.getEntriesByType && performance.getEntriesByType("navigation")[0] || {};
    return {
      version: ls("td_app_ver"),
      vitals: diag.vitals,
      dcl: Math.round(n.domContentLoadedEventEnd || 0),
      load: Math.round(n.loadEventEnd || 0),
      dom: d.getElementsByTagName("*").length,
      errors: diag.errors
    };
  }, function() {
    var bar = null, hideT = 0;
    function show(msg, cls, ms) {
      var b = bar || ((bar = d.createElement("div")).id = "tdNetBar", bar.setAttribute("role", "status"), 
      bar.setAttribute("aria-live", "polite"), d.body.appendChild(bar), bar);
      b.className = "show " + cls, b.textContent = msg, clearTimeout(hideT), ms && (hideT = setTimeout((function() {
        b.className = "";
      }), ms));
    }
    var _offT = 0;
    window.addEventListener("offline", (function() {
      clearTimeout(_offT), _offT = setTimeout((function() {
        !1 === navigator.onLine && show("📡 لا يوجد اتصال — بيانات محفوظة", "off", 3500);
      }), 2500);
    })), window.addEventListener("online", (function() {
      clearTimeout(_offT), show("✓ عاد الاتصال", "on", 2200);
    })), !1 === navigator.onLine && setTimeout((function() {
      !1 === navigator.onLine && show("📡 لا يوجد اتصال — بيانات محفوظة", "off", 3500);
    }), 2500);
  }();
  var NAMES = {
    "✕": "إغلاق",
    "×": "إغلاق",
    "✖": "إغلاق",
    "↑": "العودة للأعلى",
    "♥": "المفضلة",
    "♡": "المفضلة",
    "‹": "السابق",
    "›": "التالي",
    "+": "زيادة",
    "−": "إنقاص",
    "-": "إنقاص"
  }, ICON_NAMES = {
    x: "إغلاق",
    "shopping-bag": "السلة",
    "shopping-cart": "السلة",
    heart: "المفضلة",
    search: "بحث",
    menu: "القائمة",
    bell: "الإشعارات",
    camera: "بحث بالصورة",
    "arrow-up": "العودة للأعلى",
    trash: "حذف",
    "trash-2": "حذف",
    plus: "زيادة",
    minus: "إنقاص",
    share: "مشاركة",
    "share-2": "مشاركة",
    "chevron-down": "توسيع",
    "chevron-left": "السابق",
    "chevron-right": "التالي",
    user: "حسابي",
    "message-circle": "الدردشة"
  }, pending = !1;
  function scheduleA11y() {
    pending || (pending = !0, idle((function() {
      pending = !1, function() {
        try {
          Array.prototype.forEach.call(d.querySelectorAll("img:not([alt])"), (function(im) {
            im.setAttribute("alt", "");
          })), Array.prototype.forEach.call(d.querySelectorAll('button:not([aria-label]), a[role="button"]:not([aria-label])'), (function(b) {
            if (b.getAttribute("title")) b.setAttribute("aria-label", b.getAttribute("title")); else {
              var t = (b.textContent || "").replace(/\s+/g, " ").trim();
              if (!t || NAMES[t]) {
                var name = NAMES[t];
                if (!name) {
                  var ic = b.querySelector("[data-lucide]");
                  ic && (name = ICON_NAMES[ic.getAttribute("data-lucide")]);
                }
                name && b.setAttribute("aria-label", name);
              }
            }
          })), Array.prototype.forEach.call(d.querySelectorAll('input:not([aria-label]):not([type="hidden"])'), (function(i) {
            var ph = i.getAttribute("placeholder");
            ph && !i.id || ph && i.setAttribute("aria-label", ph);
          }));
        } catch (_) {}
      }();
    })));
  }
  try {
    new MutationObserver(scheduleA11y).observe(d.body, {
      childList: !0,
      subtree: !0
    });
  } catch (_) {}
  scheduleA11y();
  var pend2 = !1;
  function scheduleImg() {
    pend2 || (pend2 = !0, idle((function() {
      pend2 = !1, function() {
        try {
          var grid = d.getElementById("productGrid"), i = 0;
          Array.prototype.forEach.call(d.querySelectorAll("img:not([data-td5])"), (function(im) {
            im.setAttribute("data-td5", "1"), im.hasAttribute("decoding") || im.setAttribute("decoding", "async"), 
            im.hasAttribute("loading") || grid && i++ < 4 && grid.contains(im) || im.setAttribute("loading", "lazy");
          }));
        } catch (_) {}
      }();
    })));
  }
  try {
    new MutationObserver(scheduleImg).observe(d.body, {
      childList: !0,
      subtree: !0
    });
  } catch (_) {}
  scheduleImg(), function() {
    try {
      var grid = d.getElementById("productGrid");
      if (grid && !grid.children.length) {
        var skel = '<div id="tdBootSkeleton" style="display:contents;">' + [ 1, 2, 3, 4 ].map((function() {
          return '<div class="td-skel-card"><div class="td-skel-img"></div><div class="td-skel-line" style="width:72%;"></div><div class="td-skel-line" style="width:45%;"></div></div>';
        })).join("") + "</div>";
        grid.innerHTML = skel, setTimeout((function() {
          var s = d.getElementById("tdBootSkeleton");
          s && grid.children.length > 1 && s.remove();
        }), 6e3);
      }
      window.openTrustGuide = function() {
        var m = d.getElementById("tdTrustGuideModal");
        m ? m.style.display = "flex" : ((m = d.createElement("div")).id = "tdTrustGuideModal", 
        m.setAttribute("dir", "rtl"), m.style.cssText = "position:fixed;inset:0;z-index:9995;display:flex;align-items:flex-end;justify-content:center;background:rgba(15,23,42,0.52);", 
        m.innerHTML = '<div style="width:100%;max-width:460px;background:#ffffff;border-radius:22px 22px 0 0;padding:18px 18px 24px;box-shadow:0 -8px 30px rgba(0,0,0,0.2);" onclick="event.stopPropagation()"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;"><div style="font-size:15px;font-weight:900;color:#0f766e;">🛡️ كيف تطلب من TrendAB بكل سهولة؟</div><button type="button" onclick="document.getElementById(\'tdTrustGuideModal\').style.display=\'none\'" style="width:32px;height:32px;border-radius:50%;border:0;background:#f1f5f9;color:#0f172a;font-weight:900;cursor:pointer;">✕</button></div><div style="display:flex;flex-direction:column;gap:10px;font-size:12.5px;color:#334155;line-height:1.6;"><div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;"><b style="color:#0f172a;">1. اختر ما يعجبك بدون تسجيل حساب:</b> تصفح الأقسام، اختر اللون أو المقاس المتوفر وأضف للسلة فوراً.</div><div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;"><b style="color:#0f172a;">2. معلومات بسيطة فقط:</b> اكتب اسمك، رقم هاتفك، ومحافظتك لإرسال الطلب وتأكيده معك مباشرة.</div><div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;"><b style="color:#0f172a;">3. توصيل ومتابعة واضحة:</b> تصل الشحنة (' + String(window.tdGetLiveDeliveryEta ? window.tdGetLiveDeliveryEta() : "3–4 أيام") + ') للمحافظات السورية حسب شركة الشحن، وتتابع حالتها من قسم «طلباتي».</div></div><button type="button" onclick="document.getElementById(\'tdTrustGuideModal\').style.display=\'none\'" style="margin-top:14px;width:100%;padding:11px;border-radius:14px;border:0;background:#0f766e;color:#fff;font-size:13px;font-weight:900;cursor:pointer;">فهمت، متابعة التسوق</button></div>', 
        m.onclick = function() {
          m.style.display = "none";
        }, d.body.appendChild(m));
      }, d.addEventListener("DOMContentLoaded", (function() {
        var tb = d.getElementById("temuTrustBar");
        tb && (tb.style.cursor = "pointer", tb.title = "اضغط لمعرفة طريقة الطلب والتوصيل", 
        tb.addEventListener("click", window.openTrustGuide));
      }));
    } catch (_) {}
  }();
}(), function() {
  "use strict";
  function normAr(s) {
    return String(s || "").toLowerCase().replace(/[\u064B-\u065F\u0670]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/\s+/g, " ").trim();
  }
  window.tdNormAr = normAr;
  var _idxSig = "", _idxMap = {};
  window.tdSmartSearch = function(query) {
    var prods = window.state && Array.isArray(window.state.products) ? window.state.products : [], nq = normAr(query);
    if (!nq) return prods;
    for (var tokens = nq.split(" ").filter(Boolean), map = function() {
      var prods = window.state && Array.isArray(window.state.products) ? window.state.products : [], sig = prods.length + ":" + (prods[0] ? prods[0].id : "") + ":" + (prods[prods.length - 1] ? prods[prods.length - 1].id : "");
      if (sig === _idxSig) return _idxMap;
      _idxSig = sig, _idxMap = {};
      for (var i = 0; i < prods.length; i++) {
        var p = prods[i];
        p && (_idxMap[p.id] = normAr([ p.name, p.category, p.subCategory, p.desc, p.brand ].filter(Boolean).join(" ")));
      }
      return _idxMap;
    }(), scored = [], i = 0; i < prods.length; i++) {
      var p = prods[i];
      if (p) {
        for (var hay = map[p.id] || "", allMatch = !0, t = 0; t < tokens.length; t++) if (-1 === hay.indexOf(tokens[t])) {
          allMatch = !1;
          break;
        }
        if (allMatch) {
          var score = -1 !== normAr(p.name).indexOf(nq) ? 100 : 50;
          !1 !== p.inStock && (score += 10), scored.push({
            p: p,
            s: score
          });
        }
      }
    }
    return scored.sort((function(a, b) {
      return b.s - a.s;
    })), scored.map((function(x) {
      return x.p;
    }));
  };
  var _prefetched = !1;
  function warmThumbnails() {
    if (!_prefetched) {
      var prods = window.state && Array.isArray(window.state.products) ? window.state.products : [];
      if (prods.length) {
        _prefetched = !0;
        for (var limit = Math.min(8, prods.length), i = 0; i < limit; i++) {
          var src = prods[i] && prods[i].image;
          if (src) {
            var opt = "function" == typeof window.tdThumbUrl ? window.tdThumbUrl(src) : src, img = new Image;
            img.decoding = "async", img.src = opt;
          }
        }
      }
    }
  }
  var idle = window.requestIdleCallback ? function(fn) {
    window.requestIdleCallback(fn, {
      timeout: 2500
    });
  } : function(fn) {
    setTimeout(fn, 900);
  };
  document.addEventListener("DOMContentLoaded", (function() {
    setTimeout((function() {
      idle(warmThumbnails);
    }), 1200);
  }));
}(), function() {
  "use strict";
  var d = document, lbIdx = 0, lbImgs = [];
  function attachFade(img) {
    img instanceof HTMLImageElement && "1" !== img.dataset.tdFade && (img.dataset.tdFade = "1", 
    img.style.opacity = "1");
  }
  d.addEventListener("click", (function(e) {
    var mImg = e.target && "modalMainImg" === e.target.id ? e.target : null;
    if (mImg) {
      var imgs = [];
      d.querySelectorAll("#modalThumbsRow img").forEach((function(t) {
        t.src && -1 === imgs.indexOf(t.src) && imgs.push(t.src);
      })), !imgs.length && mImg.src && imgs.push(mImg.src);
      var cur = imgs.indexOf(mImg.src);
      lbImgs = imgs;
      var lb = function() {
        var lb = d.getElementById("tdPhotoLightbox");
        if (lb) return lb;
        function showLb(i) {
          if (lbImgs.length) {
            lbIdx = (i + lbImgs.length) % lbImgs.length;
            var imgEl = d.getElementById("tdLbImg"), cntEl = d.getElementById("tdLbCount");
            imgEl && (imgEl.style.opacity = "0.4", imgEl.src = lbImgs[lbIdx], imgEl.onload = function() {
              imgEl.style.opacity = "1";
            }), cntEl && (cntEl.textContent = lbIdx + 1 + " / " + lbImgs.length);
          }
        }
        (lb = d.createElement("div")).id = "tdPhotoLightbox", lb.setAttribute("dir", "rtl"), 
        lb.style.cssText = "position:fixed;inset:0;z-index:10050;background:rgba(5,8,15,0.96);display:none;flex-direction:column;align-items:center;justify-content:center;touch-action:pan-y;", 
        lb.innerHTML = '<div style="position:absolute;top:calc(14px + env(safe-area-inset-top,0px));left:16px;right:16px;display:flex;align-items:center;justify-content:space-between;z-index:2;"><span id="tdLbCount" style="color:#fff;font-size:12.5px;font-weight:800;background:rgba(255,255,255,0.14);padding:5px 12px;border-radius:999px;">1 / 1</span><button type="button" id="tdLbClose" aria-label="إغلاق" style="width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,0.18);color:#fff;font-size:18px;font-weight:900;cursor:pointer;">✕</button></div><img id="tdLbImg" alt="معاينة الصورة" style="max-width:96vw;max-height:82vh;object-fit:contain;border-radius:12px;transition:opacity 0.18s ease;" /><div style="position:absolute;bottom:calc(18px + env(safe-area-inset-bottom,0px));display:flex;gap:14px;z-index:2;"><button type="button" id="tdLbPrev" style="padding:8px 18px;border-radius:999px;border:1px solid rgba(255,255,255,0.24);background:rgba(255,255,255,0.12);color:#fff;font-size:13px;font-weight:800;cursor:pointer;">السابق ›</button><button type="button" id="tdLbNext" style="padding:8px 18px;border-radius:999px;border:1px solid rgba(255,255,255,0.24);background:rgba(255,255,255,0.12);color:#fff;font-size:13px;font-weight:800;cursor:pointer;">‹ التالي</button></div>', 
        d.body.appendChild(lb), d.getElementById("tdLbClose").onclick = function() {
          lb.style.display = "none";
        }, d.getElementById("tdLbPrev").onclick = function(e) {
          e.stopPropagation(), showLb(lbIdx - 1);
        }, d.getElementById("tdLbNext").onclick = function(e) {
          e.stopPropagation(), showLb(lbIdx + 1);
        }, lb.onclick = function(e) {
          e.target === lb && (lb.style.display = "none");
        };
        var sx = 0;
        return lb.addEventListener("touchstart", (function(e) {
          e.touches && e.touches[0] && (sx = e.touches[0].clientX);
        }), {
          passive: !0
        }), lb.addEventListener("touchend", (function(e) {
          if (e.changedTouches && e.changedTouches[0]) {
            var dx = e.changedTouches[0].clientX - sx;
            Math.abs(dx) > 45 && showLb(dx > 0 ? lbIdx - 1 : lbIdx + 1);
          }
        }), {
          passive: !0
        }), lb.__show = showLb, lb;
      }();
      lb.style.display = "flex", lb.__show(cur >= 0 ? cur : 0);
    }
  })), d.addEventListener("DOMContentLoaded", (function() {
    d.querySelectorAll("#productGrid img, #tdCatPageGrid img").forEach(attachFade), 
    "MutationObserver" in window && new MutationObserver((function(recs) {
      recs.forEach((function(r) {
        r.addedNodes.forEach((function(n) {
          1 === n.nodeType && ("IMG" === n.tagName ? attachFade(n) : n.querySelectorAll && n.querySelectorAll("#productGrid img, #tdCatPageGrid img").forEach(attachFade));
        }));
      }));
    })).observe(d.documentElement, {
      childList: !0,
      subtree: !0
    });
  }));
  var origToast = window.showToast;
  "function" != typeof origToast || window.__tdV176ToastWrap || (window.__tdV176ToastWrap = !0, 
  window.showToast = function(msg) {
    var r = origToast.apply(this, arguments);
    if ("string" == typeof msg && -1 !== msg.indexOf("السلة") && -1 === msg.indexOf("فارغة")) {
      var b = d.getElementById("toastBanner");
      if (b && !b.querySelector(".td-toast-go")) {
        var go = d.createElement("button");
        go.type = "button", go.className = "td-toast-go", go.textContent = "عرض السلة ←", 
        go.style.cssText = "margin-inline-start:10px;background:#0f766e;color:#fff;border:0;border-radius:999px;padding:3px 10px;font-size:11px;font-weight:900;cursor:pointer;", 
        go.onclick = function(ev) {
          ev.stopPropagation(), "function" == typeof window.closeProductModal && window.closeProductModal(), 
          "function" == typeof window.switchTab && window.switchTab("cart");
        }, b.appendChild(go);
      }
    }
    return r;
  });
}(), function() {
  "use strict";
  var d = document, DB_URL = "https://bushra-online-4f2d7-default-rtdb.firebaseio.com";
  function startOrderWatcher() {
    setInterval((async function() {
      try {
        if (document.hidden || ("undefined" != typeof navigator && !1 === navigator.onLine)) return;
        var raw = localStorage.getItem("td_my_orders_v1");
        if (!raw) return;
        var orders = JSON.parse(raw);
        if (!Array.isArray(orders) || !orders.length) return;
        for (var changed = !1, i = 0; i < Math.min(orders.length, 5); i++) {
          var o = orders[i];
          if (o && o.id) {
            var r = await fetch(DB_URL + "/orders/" + encodeURIComponent(o.id) + "/status.json");
            if (r.ok) {
              var st = await r.json();
              if (st && "string" == typeof st && st !== o.status && (o.status = st, changed = !0, 
              "function" == typeof window.showToast)) {
                var lbl = "confirmed" === st ? "تم تأكيد طلبك ✅" : "shipped" === st ? "طلبك بالطريق إليك 🚚" : "تحديث على طلبك: " + st;
                window.showToast(lbl);
              }
            }
          }
        }
        changed && localStorage.setItem("td_my_orders_v1", JSON.stringify(orders));
      } catch (_) {}
    }), 6e4);
  }
  function setupCheckoutAutofill() {
    var KEY = "td_last_customer_v1";
    d.addEventListener("submit", (function() {
      try {
        var name = (d.getElementById("custName") || {}).value || "", phone = (d.getElementById("custPhone") || {}).value || "", gov = (d.getElementById("custGov") || {}).value || "", addr = (d.getElementById("custAddress") || {}).value || "";
        name && phone && localStorage.setItem(KEY, JSON.stringify({
          name: name,
          phone: phone,
          gov: gov,
          addr: addr
        }));
      } catch (_) {}
    }), !0);
    var fill = function() {
      try {
        var c = JSON.parse(localStorage.getItem(KEY) || "null");
        if (!c) return;
        var n = d.getElementById("custName"), p = d.getElementById("custPhone"), g = d.getElementById("custGov"), a = d.getElementById("custAddress");
        n && !n.value && c.name && (n.value = c.name), p && !p.value && c.phone && (p.value = c.phone), 
        g && !g.value && c.gov && (g.value = c.gov), a && !a.value && c.addr && (a.value = c.addr);
      } catch (_) {}
    };
    "loading" === d.readyState ? d.addEventListener("DOMContentLoaded", fill) : setTimeout(fill, 800);
  }
  window.tdCopyProductLink = function(id) {
    try {
      var u = "https://trendab.web.app/?product=" + encodeURIComponent(id);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u); else {
        var ta = d.createElement("textarea");
        ta.value = u, d.body.appendChild(ta), ta.select(), d.execCommand("copy"), ta.remove();
      }
      "function" == typeof window.showToast && window.showToast("تم نسخ رابط المنتج 🔗");
    } catch (_) {}
  }, "loading" === d.readyState ? d.addEventListener("DOMContentLoaded", (function() {
    startOrderWatcher(), setupCheckoutAutofill();
  })) : (startOrderWatcher(), setupCheckoutAutofill());
}(), function() {
  "use strict";
  var d = document, REC_KEY = "td_v193_recent_ids";
  function esc(s) {
    return "function" == typeof window.__esc ? window.__esc(s) : String(null == s ? "" : s).replace(/[&<>"']/g, (function(c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    }));
  }
  function normAr(s) {
    return "function" == typeof window.tdNormAr ? window.tdNormAr(s) : String(s || "").toLowerCase().replace(/[\u064B-\u065F\u0670]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").trim();
  }
  function renderRecommended() {
    var oldW = d.getElementById("tdV203RecommendedWrap");
    oldW && (oldW.hidden = !0);
  }
  function boot() {
    !function() {
      var input = d.getElementById("searchInput");
      if (input && !d.getElementById("tdV200SearchSuggestions")) {
        var host = input.closest(".relative") || input.parentElement;
        if (host) {
          host.classList.add("td-v200-search-host");
          var panel = d.createElement("div");
          panel.id = "tdV200SearchSuggestions", panel.className = "td-v200-search-suggestions", 
          panel.hidden = !0, panel.setAttribute("role", "listbox"), host.appendChild(panel), 
          input.addEventListener("input", draw), input.addEventListener("focus", (function() {
            (input.value || "").trim().length >= 2 && draw();
          })), input.addEventListener("keydown", (function(ev) {
            "Escape" === ev.key && hide();
          })), d.addEventListener("click", (function(ev) {
            var item = ev.target.closest("[data-td-suggest]");
            if (item) {
              var id = item.getAttribute("data-td-suggest");
              return hide(), void ("function" == typeof window.openProductModal && window.openProductModal(id));
            }
            host.contains(ev.target) || hide();
          }));
        }
      }
      function hide() {
        panel.hidden = !0;
      }
      function draw() {
        var q = normAr(input.value || "");
        if (q.length < 2) hide(); else {
          var matches = (window.state && Array.isArray(window.state.products) ? window.state.products.filter(Boolean) : []).filter((function(p) {
            return normAr([ p.name, p.nameAr, p.nameEn, p.brand, p.brandAr, p.category, p.subCategory, p.desc, p.description ].join(" ")).indexOf(q) >= 0;
          })).slice(0, 6);
          matches.length ? (panel.innerHTML = '<div class="td-v200-suggest-title">نتائج سريعة</div>' + matches.map((function(p) {
            var img = function(p) {
              return p && (p.image || Array.isArray(p.images) && p.images[0]) || "";
            }(p);
            return '<button type="button" role="option" class="td-v200-suggest-item" data-td-suggest="' + esc(p.id) + '">' + (img ? '<img src="' + esc(img) + '" alt="" loading="lazy">' : '<span class="td-v200-suggest-placeholder">✦</span>') + "<span><b>" + esc(p.name || "") + "</b><small>" + esc(p.category || "") + " · <i>" + esc(function(p) {
              var raw = Number(p && p.priceUsd || 0) * (1 - Number(p && p.discount || 0) / 100);
              try {
                return "function" == typeof window.getDisplayPrice ? window.getDisplayPrice(raw, p).primary : "function" == typeof window.formatPrice ? window.formatPrice(raw, p) : "$" + raw.toFixed(2);
              } catch (_) {
                return "$" + raw.toFixed(2);
              }
            }(p)) + "</i></small></span></button>";
          })).join(""), panel.hidden = !1) : hide();
        }
      }
    }(), function() {
      if ("function" == typeof window.openProductModal && !window.openProductModal.__tdV203Hooked) {
        var orig = window.openProductModal;
        window.openProductModal = function(id) {
          var key = id && "object" == typeof id ? id.id : id;
          return key && function(id) {
            if (id) {
              var key = String(id), a = function() {
                try {
                  var a = JSON.parse(localStorage.getItem(REC_KEY) || "[]");
                  return Array.isArray(a) ? a.map(String) : [];
                } catch (_) {
                  return [];
                }
              }().filter((function(x) {
                return x !== key;
              }));
              a.unshift(key);
              try {
                localStorage.setItem(REC_KEY, JSON.stringify(a.slice(0, 10)));
              } catch (_) {}
              renderRecommended();
            }
          }(key), orig.apply(this, arguments);
        }, window.openProductModal.__tdV203Hooked = !0;
      }
    }(), renderRecommended();
  }
  "loading" === d.readyState ? d.addEventListener("DOMContentLoaded", boot, {
    once: !0
  }) : boot();
  var tries = 0, t = setInterval((function() {
    boot(), ++tries >= 20 && clearInterval(t);
  }), 600);
}(), function() {
  var origShare = window._shareActiveProduct;
  window._shareActiveProduct = async function() {
    var p = null;
    try {
      if (window.selectedModalProduct && (p = window.selectedModalProduct), !p && window.state && Array.isArray(window.state.products)) {
        var pid = new URLSearchParams(location.search).get("p") || new URLSearchParams(location.search).get("product");
        pid && (p = window.state.products.find((function(x) {
          return String(x.id) === String(pid);
        })));
      }
    } catch (_) {}
    if (!p && "function" == typeof origShare) return origShare.apply(this, arguments);
    if (p) {
      var imgs = [];
      Array.isArray(p.images) && p.images.forEach((function(u) {
        u && -1 === imgs.indexOf(u) && imgs.push(u);
      })), p.image && -1 === imgs.indexOf(p.image) && imgs.unshift(p.image), imgs = imgs.slice(0, 6);
      var prodUrl = "https://trendab.web.app/?product=" + encodeURIComponent(p.id), rawDesc = String(p.desc || p.description || "").replace(/\s+/g, " ").trim(), shortDesc = rawDesc ? rawDesc.slice(0, 115) + (rawDesc.length > 115 ? "…" : "") : "", sizes = Array.isArray(p.sizes) && p.sizes.length ? p.sizes.join(" · ") : "", colors = Array.isArray(p.colors) && p.colors.length ? p.colors.join(" · ") : "", lines = [ "✨ " + p.name ];
      sizes && lines.push("📏 المقاسات: " + sizes), colors && lines.push("🎨 الألوان: " + colors), 
      shortDesc && lines.push("💎 " + shortDesc), lines.push("🔗 رابط المنتج المباشر:\n" + prodUrl);
      var postTxt = lines.join("\n");
      try {
        navigator.clipboard && navigator.clipboard.writeText && await navigator.clipboard.writeText(prodUrl), 
        "function" == typeof showToast && showToast("🔗 تم نسخ رابط المنتج المباشر");
      } catch (_) {}
      if (window.TrendABAndroid && "function" == typeof window.TrendABAndroid.shareMultipleImages && imgs.length) window.TrendABAndroid.shareMultipleImages(p.name || "TrendAB", postTxt, JSON.stringify(imgs)); else {
        if (navigator.share && navigator.canShare && imgs.length) try {
          for (var files = [], i = 0; i < Math.min(imgs.length, 4); i++) {
            var ac = "undefined" != typeof AbortController ? new AbortController : null, tm = ac ? setTimeout((function() {
              ac.abort();
            }), 3e3) : null, res = await fetch(imgs[i], ac ? {
              signal: ac.signal
            } : void 0).catch((function() {
              return null;
            }));
            if (tm && clearTimeout(tm), res && res.ok) {
              var blob = await res.blob(), ext = /png/i.test(blob.type) ? "png" : /webp/i.test(blob.type) ? "webp" : "jpg";
              files.push(new File([ blob ], "TrendAB-" + p.id + "-" + (i + 1) + "." + ext, {
                type: blob.type || "image/jpeg"
              }));
            }
          }
          if (files.length && navigator.canShare({
            files: files
          })) return void await navigator.share({
            title: p.name,
            text: postTxt,
            url: prodUrl,
            files: files
          });
        } catch (_) {}
        if (navigator.share) try {
          return void await navigator.share({
            title: p.name,
            text: postTxt,
            url: prodUrl
          });
        } catch (_) {}
        try {
          navigator.clipboard && navigator.clipboard.writeText && await navigator.clipboard.writeText(postTxt + "\n" + prodUrl), 
          "function" == typeof showToast && showToast("✓ تم نسخ النص والرابط للمشاركة");
        } catch (_) {}
      }
    }
  };
}(), function() {
  window.__tdPickVisualCandidates = async function(previewDataUrl, prods) {
    try {
      var img = new Image;
      await new Promise((function(res, rej) {
        img.onload = res, img.onerror = rej, img.src = previewDataUrl;
      }));
      var w = img.width, h = img.height, isShot = h > 1.38 * w, sx = isShot ? Math.round(.04 * w) : 0, sy = isShot ? Math.round(.14 * h) : 0, sw = isShot ? Math.round(.92 * w) : w, sh = isShot ? Math.round(.68 * h) : h, c = document.createElement("canvas");
      c.width = 36, c.height = 36;
      var ctx = c.getContext("2d");
      function histOf(d) {
        for (var hst = new Array(24).fill(0), tot = 0, i = 0; i < d.length; i += 4) {
          var r = d[i], g = d[i + 1], b = d[i + 2];
          if (!(r > 242 && g > 242 && b > 242 || r < 14 && g < 14 && b < 14)) {
            tot++;
            var mx = Math.max(r, g, b), df = mx - Math.min(r, g, b);
            if (df < 18) hst[18 + Math.min(5, Math.floor((r + g + b) / 3 / 43))]++; else {
              var hue = mx === r ? (g - b) / df % 6 : mx === g ? (b - r) / df + 2 : (r - g) / df + 4;
              hue = (60 * hue + 360) % 360, hst[Math.min(17, Math.floor(hue / 20))]++;
            }
          }
        }
        if (tot > 0) for (var k = 0; k < 24; k++) hst[k] /= tot;
        return hst;
      }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, 36, 36);
      var qH1 = histOf(ctx.getImageData(0, 0, 36, 36).data), c2 = document.createElement("canvas");
      c2.width = 36, c2.height = 36, c2.getContext("2d").drawImage(img, sx + .22 * sw, sy + .18 * sh, .56 * sw, .64 * sh, 0, 0, 36, 36);
      var qH2 = histOf(c2.getContext("2d").getImageData(0, 0, 36, 36).data), c3 = document.createElement("canvas");
      c3.width = 36, c3.height = 36, c3.getContext("2d").drawImage(img, sx + .05 * sw, sy + .22 * sh, .44 * sw, .56 * sh, 0, 0, 36, 36);
      var qH3 = histOf(c3.getContext("2d").getImageData(0, 0, 36, 36).data);
      function minDist(h2) {
        for (var d1 = 0, d2 = 0, d3 = 0, k = 0; k < 24; k++) d1 += Math.abs(qH1[k] - h2[k]), 
        d2 += Math.abs(qH2[k] - h2[k]), d3 += Math.abs(qH3[k] - h2[k]);
        return Math.min(d1, d2, d3);
      }
      var cache = window.__tdV217HistCache = window.__tdV217HistCache || {}, urlsToCheck = [];
      prods.filter((function(p) {
        return p && !1 !== p.inStock;
      })).slice(0, 200).forEach((function(p) {
        var imgs = [];
        p.image && imgs.push(p.image), Array.isArray(p.images) && p.images.forEach((function(u) {
          u && -1 === imgs.indexOf(u) && imgs.push(u);
        })), imgs.slice(0, 4).forEach((function(u) {
          urlsToCheck.push({
            p: p,
            url: u
          });
        }));
      }));
      var results = new Array(urlsToCheck.length), idx = 0, active = 0;
      await new Promise((function(done) {
        if (!urlsToCheck.length) return done();
        !function next() {
          if (idx >= urlsToCheck.length && 0 === active) return done();
          for (;active < 8 && idx < urlsToCheck.length; ) !function(i) {
            active++;
            var item = urlsToCheck[i], u = item.url;
            if (cache[u]) {
              var dist = minDist(cache[u]);
              return results[i] = {
                p: item.p,
                url: u,
                dist: dist
              }, active--, void next();
            }
            var im = new Image;
            im.crossOrigin = "anonymous";
            var tmr = setTimeout((function() {
              im.onload = im.onerror = null, results[i] = {
                p: item.p,
                url: u,
                dist: 9
              }, active--, next();
            }), 1200);
            im.onload = function() {
              clearTimeout(tmr);
              try {
                var cv = document.createElement("canvas");
                cv.width = 36, cv.height = 36, cv.getContext("2d").drawImage(im, 0, 0, 36, 36);
                var h2 = histOf(cv.getContext("2d").getImageData(0, 0, 36, 36).data);
                cache[u] = h2;
                var dist = minDist(h2);
                results[i] = {
                  p: item.p,
                  url: u,
                  dist: dist
                };
              } catch (_) {
                results[i] = {
                  p: item.p,
                  url: u,
                  dist: 9
                };
              }
              active--, next();
            }, im.onerror = function() {
              clearTimeout(tmr), results[i] = {
                p: item.p,
                url: u,
                dist: 9
              }, active--, next();
            }, im.src = u.indexOf("/image/upload/") >= 0 ? u.replace("/image/upload/", "/image/upload/w_64,h_64,c_fill,f_jpg/") : u;
          }(idx++);
        }();
      }));
      var bestByProd = {};
      return results.filter(Boolean).forEach((function(r) {
        var id = String(r.p.id);
        (!bestByProd[id] || r.dist < bestByProd[id].dist) && (bestByProd[id] = r);
      })), Object.values(bestByProd).sort((function(a, b) {
        return a.dist - b.dist;
      })).slice(0, 10).map((function(r) {
        return {
          id: r.p.id,
          name: r.p.name,
          imageUrl: r.url
        };
      }));
    } catch (_) {
      return [];
    }
  };
  var _origFetch = window.fetch;
  "function" != typeof _origFetch || window.__tdV217FetchHook || (window.__tdV217FetchHook = !0, 
  window.fetch = async function(u, opts) {
    try {
      if (String(u).indexOf("trendab-ai.trendab-store.workers.dev") >= 0 && opts && "string" == typeof opts.body) {
        var body = JSON.parse(opts.body);
        if (body && !0 === body.visualSearch && Array.isArray(body.catalog)) {
          for (var prods = window.state && Array.isArray(window.state.products) ? window.state.products : [], imgById = {}, pi = 0; pi < prods.length; pi++) prods[pi] && prods[pi].id && prods[pi].image && (imgById[String(prods[pi].id)] = prods[pi].image);
          opts = Object.assign({}, opts, {
            body: JSON.stringify(body)
          });
        }
      }
    } catch (_) {}
    return _origFetch.call(this, u, opts);
  });
}(), function() {
  "use strict";
  var d = document, taps = 0, last = 0;
  function safe(f) {
    try {
      return f();
    } catch (_) {
      return;
    }
  }
  function close() {
    var m = d.getElementById("tdDiagModal");
    m && m.remove();
  }
  function open() {
    close();
    var data = function() {
      var base = {};
      try {
        base = "function" == typeof window.tdDiag ? window.tdDiag() : {};
      } catch (_) {}
      var n = navigator, c = n.connection || {};
      return {
        time: (new Date).toISOString(),
        app: window.TrendABAndroid && "function" == typeof window.TrendABAndroid.getAppVersion ? "android " + safe((function() {
          return window.TrendABAndroid.getAppVersion();
        })) : "web",
        site: base.version || safe((function() {
          return localStorage.getItem("td_app_ver");
        })),
        vitals: base.vitals || {},
        dcl: base.dcl,
        load: base.load,
        dom: base.dom || d.getElementsByTagName("*").length,
        products: safe((function() {
          return (window.state && window.state.products || []).length;
        })),
        net: {
          online: n.onLine,
          type: c.effectiveType,
          downlink: c.downlink,
          rtt: c.rtt,
          saveData: c.saveData
        },
        device: {
          memGB: n.deviceMemory,
          cores: n.hardwareConcurrency,
          screen: screen.width + "x" + screen.height,
          dpr: window.devicePixelRatio,
          ua: String(n.userAgent).slice(0, 140)
        },
        errors: base.errors || []
      };
    }(), json = JSON.stringify(data, null, 2), v = data.vitals || {}, m = d.createElement("div");
    m.id = "tdDiagModal", m.setAttribute("role", "dialog"), m.setAttribute("aria-label", "تشخيص التطبيق"), 
    m.innerHTML = '<div class="tdg-card"><div class="tdg-head"><b>🔧 تشخيص TrendAB</b><button type="button" class="tdg-x" aria-label="إغلاق">✕</button></div><div class="tdg-grid">' + cell("الإصدار", data.site || "—") + cell("التطبيق", data.app) + cell("LCP", null != v.lcp ? v.lcp + " ms" : "—") + cell("CLS", null != v.cls ? v.cls : "—") + cell("TBT", null != v.tbt ? v.tbt + " ms" : "—") + cell("DOM", data.dom) + cell("الشبكة", (data.net.type || "—") + (!1 === data.net.online ? " (غير متصل)" : "")) + cell("الذاكرة", data.device.memGB ? data.device.memGB + " GB" : "—") + cell("المنتجات", null != data.products ? data.products : "—") + cell("أخطاء", (data.errors || []).length) + '</div><pre class="tdg-pre"></pre><div class="tdg-act"><button type="button" class="tdg-copy">نسخ التقرير</button></div></div>', 
    d.body.appendChild(m), m.querySelector(".tdg-pre").textContent = json, m.querySelector(".tdg-x").onclick = close, 
    m.addEventListener("click", (function(e) {
      e.target === m && close();
    })), m.querySelector(".tdg-copy").onclick = function(e) {
      var b = e.currentTarget;
      function done(ok) {
        b.textContent = ok ? "✓ تم النسخ — الصقه في واتساب" : "تعذّر النسخ: حدّد النص يدوياً";
      }
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) return void navigator.clipboard.writeText(json).then((function() {
          done(!0);
        }), (function() {
          done(!1);
        }));
      } catch (_) {}
      try {
        var r = d.createRange();
        r.selectNodeContents(m.querySelector(".tdg-pre"));
        var s = window.getSelection();
        s.removeAllRanges(), s.addRange(r), done(d.execCommand && d.execCommand("copy"));
      } catch (_) {
        done(!1);
      }
    };
  }
  function cell(k, v) {
    return '<div class="tdg-c"><span>' + k + "</span><b>" + String(null == v ? "—" : v).replace(/[<>&]/g, "") + "</b></div>";
  }
  d.addEventListener("click", (function(e) {
    if (e.target && e.target.closest && e.target.closest("header img, #headerBrandName")) {
      var now = Date.now();
      taps = now - last < 900 ? taps + 1 : 1, last = now, taps >= 5 && (taps = 0, open());
    }
  }), !0), window.tdOpenDiag = open;
}(), function() {
  "use strict";
  var d = document, seen = {}, io = null, batchN = 0, batchT = 0;
  function idOf(el) {
    var a = el.getAttribute("data-pid");
    if (a) return a;
    var m = /openProductModal\('([^']+)'\)/.exec(el.getAttribute("onclick") || "");
    return m ? m[1] : "";
  }
  function prep(card) {
    if (!card.__tdv211) {
      card.__tdv211 = 1;
      var id = idOf(card);
      id && !seen[id] && io && (seen[id] = 1);
    }
  }
  function scan(root) {
    try {
      if (1 !== root.nodeType) return;
      root.classList && root.classList.contains("pc") && prep(root);
      for (var list = root.querySelectorAll ? root.querySelectorAll(".pc") : [], i = 0; i < list.length; i++) prep(list[i]);
    } catch (_) {}
  }
  function bindBadge() {
    var badge = d.getElementById("cartBadge");
    if (badge && !badge.__tdv211) {
      badge.__tdv211 = 1;
      var last = badge.textContent;
      new MutationObserver((function() {
        var now = badge.textContent;
        now !== last && (last = now, badge.classList.remove("td-bump"), badge.offsetWidth, 
        badge.classList.add("td-bump"), setTimeout((function() {
          badge.classList.remove("td-bump");
        }), 600));
      })).observe(badge, {
        childList: !0,
        characterData: !0,
        subtree: !0
      });
    }
  }
  function start() {
    try {
      if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      "IntersectionObserver" in window && (io = new IntersectionObserver((function(es) {
        es.forEach((function(en) {
          en.isIntersecting && function(card, animate) {
            if (io) try {
              io.unobserve(card);
            } catch (_) {}
            var id = idOf(card);
            id && (seen[id] = 1), card.classList.remove("td-pre"), card.style.animationDelay = 55 * Math.min(batchN++, 7) + "ms", 
            clearTimeout(batchT), batchT = setTimeout((function() {
              batchN = 0;
            }), 160), card.classList.add("td-reveal"), setTimeout((function() {
              card.classList.remove("td-reveal"), card.style.animationDelay = "";
            }), 1e3);
          }(en.target);
        }));
      }), {
        threshold: .06,
        rootMargin: "0px 0px 6% 0px"
      })), scan(d.body), new MutationObserver((function(ms) {
        for (var i = 0; i < ms.length; i++) for (var a = ms[i].addedNodes, j = 0; j < a.length; j++) scan(a[j]);
      })).observe(d.body, {
        childList: !0,
        subtree: !0
      }), d.addEventListener("click", (function(e) {
        var b = e.target && e.target.closest && e.target.closest(".pc-heart, #modalWishBtn");
        b && (b.classList.remove("td-pop"), requestAnimationFrame((function() {
          b.classList.add("td-pop");
        })), setTimeout((function() {
          b.classList.remove("td-pop");
        }), 600));
      }), !0), d.addEventListener("pointerdown", (function(e) {
        var b = e.target && e.target.closest && e.target.closest("#modalAddToCartBtn");
        if (b) {
          var r = b.getBoundingClientRect(), s = 2 * Math.max(r.width, r.height), sp = d.createElement("span");
          sp.className = "td-ripple", sp.style.cssText = "width:" + s + "px;height:" + s + "px;left:" + (e.clientX - r.left - s / 2) + "px;top:" + (e.clientY - r.top - s / 2) + "px", 
          "static" === getComputedStyle(b).position && (b.style.position = "relative"), b.style.overflow = "hidden", 
          b.appendChild(sp), setTimeout((function() {
            sp.parentNode && sp.parentNode.removeChild(sp);
          }), 700);
        }
      }), !0), bindBadge();
      var n = 0, t = setInterval((function() {
        bindBadge(), ++n > 20 && clearInterval(t);
      }), 600);
    } catch (_) {}
  }
  "loading" === d.readyState ? d.addEventListener("DOMContentLoaded", start, {
    once: !0
  }) : start();
}(), function() {
  "use strict";
  var d = document;
  window.__tdSyncHeart = function(sid, liked) {
    try {
      for (var hs = d.querySelectorAll(".pc-heart, .pc-wishlist-btn"), key = "'" + sid + "'", i = 0; i < hs.length; i++) {
        var b = hs[i];
        (b.getAttribute("onclick") || "").indexOf(key) < 0 || (b.classList.toggle("on", !!liked), 
        b.setAttribute("aria-pressed", liked ? "true" : "false"), b.setAttribute("aria-label", liked ? "إزالة من المفضلة" : "إضافة للمفضلة"));
      }
      var n = window.state && Array.isArray(window.state.wishlist) ? window.state.wishlist.length : 0, h = d.getElementById("hdrWish"), c = h && h.querySelector("i");
      c && (c.hidden = !n, c.textContent = n);
      for (var bs = d.querySelectorAll("button"), j = 0; j < bs.length; j++) bs[j].firstChild, 
      0 === bs[j].childElementCount && /المفضلة \(\d+\)/.test(bs[j].textContent) && (bs[j].textContent = bs[j].textContent.replace(/\(\d+\)/, "(" + n + ")"));
      return !0;
    } catch (_) {
      return !1;
    }
  };
  var SEL = ".pc-img, .pc-img-wrap, #modalGalleryWrap, [data-cat-pid] > div:first-child";
  function mark(img) {
    try {
      var p = img.closest && img.closest(SEL);
      p && img.naturalWidth > 0 && p.classList.add("td-ld");
    } catch (_) {}
  }
  function sweep(root) {
    try {
      for (var im = (1 === root.nodeType ? root : d).querySelectorAll("img"), i = 0; i < im.length; i++) im[i].complete && mark(im[i]);
    } catch (_) {}
  }
  function start() {
    sweep(d);
    var q = 0, pend = [];
    new MutationObserver((function(ms) {
      for (var i = 0; i < ms.length; i++) for (var a = ms[i].addedNodes, j = 0; j < a.length; j++) 1 === a[j].nodeType && pend.push(a[j]);
      !q && pend.length && (q = setTimeout((function() {
        q = 0;
        var l = pend;
        pend = [];
        for (var k = 0; k < l.length; k++) {
          var n = l[k];
          "IMG" === n.tagName ? n.complete && mark(n) : n.querySelector && n.querySelector("img") && sweep(n);
        }
      }), 120));
    })).observe(d.body, {
      childList: !0,
      subtree: !0
    });
  }
  d.addEventListener("load", (function(e) {
    var t = e.target;
    t && "IMG" === t.tagName && mark(t);
  }), !0), "loading" === d.readyState ? d.addEventListener("DOMContentLoaded", start, {
    once: !0
  }) : start();
}(), function() {
  "use strict";
  var d = document;
  function init() {
    var lb = d.getElementById("tdLightboxModal"), im = d.getElementById("tdLightboxImg");
    if (lb && im && !lb.__tdZ) {
      lb.__tdZ = 1;
      var vp = im.parentNode;
      im.removeAttribute("onclick"), im.draggable = !1, im.classList.remove("td-zoomed"), 
      vp.style.overflow = "hidden", vp.style.touchAction = "none", vp.style.padding = "0", 
      vp.style.height = "82vh", vp.style.maxWidth = "720px", im.style.transition = "none", 
      im.style.willChange = "transform", im.style.touchAction = "none", im.style.userSelect = "none", 
      im.style.webkitUserDrag = "none", im.style.cursor = "zoom-in", im.style.borderRadius = "0";
      var hint = lb.lastElementChild;
      hint && "DIV" === hint.tagName && (hint.textContent = "قرّب بإصبعين • انقر مرتين • اسحب للأسفل للإغلاق");
      var S = 1, X = 0, Y = 0, MAX = 5, P = new Map, prevMid = null, prevDist = 0, raf = 0, drag = !1, moved = 0, t0 = 0, tap = {
        t: 0,
        x: 0,
        y: 0
      }, bg = lb.style.background || "rgba(0,0,0,0.95)", busy = 0;
      vp.addEventListener("pointerdown", (function(e) {
        if (!busy) {
          try {
            vp.setPointerCapture(e.pointerId);
          } catch (_) {}
          if (P.set(e.pointerId, {
            x: e.clientX,
            y: e.clientY
          }), 1 === P.size && (moved = 0, t0 = Date.now(), drag = !1), 2 === P.size) {
            var m = mid();
            prevMid = m, prevDist = m.d, drag = !1;
          }
        }
      })), vp.addEventListener("pointermove", (function(e) {
        var p = P.get(e.pointerId);
        if (p) {
          var dx = e.clientX - p.x, dy = e.clientY - p.y;
          if (p.x = e.clientX, p.y = e.clientY, moved += Math.abs(dx) + Math.abs(dy), P.size >= 2) {
            var m = mid(), ns = Math.max(.8, Math.min(1.1 * MAX, S * (m.d / prevDist))), c = center();
            return X = m.x - c.x - (prevMid.x - c.x - X) * (ns / S), Y = m.y - c.y - (prevMid.y - c.y - Y) * (ns / S), 
            S = ns, prevMid = m, prevDist = m.d, void sched();
          }
          if (S > 1.02) {
            var l = lim();
            X = soft(X + dx, l.x, dx), Y = soft(Y + dy, l.y, dy), sched();
          } else (drag || moved > 10 && Math.abs(Y + dy) > Math.abs(dx)) && (drag = !0, Y += dy, 
          X += .3 * dx, fade(Math.max(.15, 1 - Math.abs(Y) / 420)), sched());
        }
      })), vp.addEventListener("pointerup", up), vp.addEventListener("pointercancel", up), 
      vp.addEventListener("wheel", (function(e) {
        e.preventDefault(), zoomAt(e.clientX, e.clientY, S * Math.exp(.0018 * -e.deltaY)), 
        clampHard(), sched();
      }), {
        passive: !1
      }), [ "touchstart", "touchmove", "touchend" ].forEach((function(t) {
        lb.addEventListener(t, (function(e) {
          e.target !== im && e.target !== vp || e.stopPropagation();
        }), !0);
      }));
      var oOpen = window.tdOpenLightbox;
      window.tdOpenLightbox = function(src) {
        var r = oOpen ? oOpen.apply(this, arguments) : null;
        return reset(), im.classList.remove("td-zoomed"), r;
      };
      var oClose = window.tdCloseLightbox;
      window.tdCloseLightbox = function() {
        var r = oClose ? oClose.apply(this, arguments) : null;
        return S = 1, X = 0, Y = 0, lb.style.background = bg, im.style.transform = "", r;
      }, window.tdToggleLightboxZoom = function() {
        S > 1.05 ? (S = 1, X = 0, Y = 0) : (S = 2.6, X = 0, Y = 0), apply(!0);
      }, window.__tdLb = {
        get: function() {
          return {
            S: S,
            X: X,
            Y: Y
          };
        }
      };
    }
    function apply(anim) {
      im.style.transition = anim ? "transform .26s cubic-bezier(.22,1,.36,1)" : "none", 
      im.style.transform = "translate3d(" + X + "px," + Y + "px,0) scale(" + S + ")";
    }
    function sched() {
      raf || (raf = requestAnimationFrame((function() {
        raf = 0, apply(!1);
      })));
    }
    function lim() {
      var w = im.offsetWidth * S, h = im.offsetHeight * S;
      return {
        x: Math.max(0, (w - vp.clientWidth) / 2),
        y: Math.max(0, (h - vp.clientHeight) / 2)
      };
    }
    function clampHard() {
      var l = lim();
      X = Math.max(-l.x, Math.min(l.x, X)), Y = Math.max(-l.y, Math.min(l.y, Y));
    }
    function soft(v, l, dv) {
      var over = v > l ? v - l : v < -l ? v + l : 0;
      return v + (over && over > 0 == dv > 0 ? .65 * -dv : 0) + 0;
    }
    function fade(a) {
      lb.style.background = "rgba(0,0,0," + (.95 * a).toFixed(3) + ")";
    }
    function center() {
      var r = vp.getBoundingClientRect();
      return {
        x: r.left + r.width / 2,
        y: r.top + r.height / 2
      };
    }
    function zoomAt(px, py, ns) {
      var c = center();
      px -= c.x, py -= c.y, ns = Math.max(1, Math.min(MAX, ns)), X = px - ns / S * (px - X), 
      Y = py - ns / S * (py - Y), S = ns;
    }
    function reset() {
      S = 1, X = 0, Y = 0, P.clear(), drag = !1, busy = 0, apply(!1), lb.style.background = bg, 
      im.style.cursor = "zoom-in";
    }
    function closeNow() {
      reset(), window.tdCloseLightbox && window.tdCloseLightbox();
    }
    function mid() {
      var a = Array.from(P.values());
      return {
        x: (a[0].x + a[1].x) / 2,
        y: (a[0].y + a[1].y) / 2,
        d: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1
      };
    }
    function up(e) {
      if (P.has(e.pointerId)) if (P.delete(e.pointerId), 1 !== P.size) {
        if (!(P.size > 0)) {
          var now = Date.now();
          if (moved < 10 && now - t0 < 300) return now - tap.t < 320 && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 40 ? (tap.t = 0, 
          S > 1.05 ? (S = 1, X = 0, Y = 0) : zoomAt(e.clientX, e.clientY, 2.6), clampHard(), 
          apply(!0), void (im.style.cursor = S > 1 ? "zoom-out" : "zoom-in")) : void (tap = {
            t: now,
            x: e.clientX,
            y: e.clientY
          });
          if (drag && S <= 1.02) return Math.abs(Y) > 110 ? (busy = 1, Y = Y > 0 ? innerHeight : -innerHeight, 
          fade(0), apply(!0), void setTimeout(closeNow, 220)) : (X = 0, Y = 0, fade(1), apply(!0), 
          void (drag = !1));
          S < 1.05 ? (S = 1, X = 0, Y = 0) : S > MAX && (S = MAX), clampHard(), apply(!0), 
          im.style.cursor = S > 1 ? "zoom-out" : "zoom-in";
        }
      } else Array.from(P.values())[0], prevMid = null;
    }
  }
  "loading" === d.readyState ? d.addEventListener("DOMContentLoaded", init, {
    once: !0
  }) : init();
}(), function() {
  "use strict";
  var d = document, warmed = {}, CL = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?![^/]*(?:w_|c_|f_auto|q_auto))(.+)$/;
  function sized(u, w) {
    try {
      var m = CL.exec(u || "");
      return m ? m[1] + "f_auto,q_auto:eco,w_" + w + ",c_limit/" + m[2] : u;
    } catch (_) {
      return u;
    }
  }
  function warm(e) {
    try {
      var c = e.target && e.target.closest && e.target.closest("[data-pid],[data-cat-pid],[data-sim-pid],.pc");
      if (!c) return;
      var id = function(el) {
        var a = el.getAttribute("data-pid") || el.getAttribute("data-cat-pid") || el.getAttribute("data-sim-pid");
        if (a) return a;
        var m = /openProductModal\('([^']+)'\)/.exec(el.getAttribute("onclick") || "");
        return m ? m[1] : "";
      }(c);
      if (!id || warmed[id]) return;
      warmed[id] = 1;
      var p = (window.state && window.state.products || []).find((function(x) {
        return String(x.id) === String(id);
      }));
      if (!p) return;
      var u = sized(p.image || p.images && p.images[0], 1200);
      if (!u || /^data:/.test(u)) return;
      var im = new Image;
      im.decoding = "async", im.src = u, im.decode && im.decode().catch((function() {}));
    } catch (_) {}
  }
  function hookLb() {
    var o = window.tdOpenLightbox;
    if ("function" == typeof o && !o.__tdq) {
      var f = function(src) {
        var a = Array.prototype.slice.call(arguments);
        return a[0] = sized(String(src || "").replace(/\/image\/upload\/f_auto,q_auto:eco,w_720,c_limit\//, "/image/upload/"), 1080), 
        o.apply(this, a);
      };
      f.__tdq = 1, window.tdOpenLightbox = f;
    }
  }
  function start() {
    !function() {
      var t = d.getElementById("modalGalleryTrack");
      if (t) {
        var run = function() {
          for (var im = t.querySelectorAll("img"), i = 0; i < im.length; i++) {
            var x = im[i];
            if (!x.__tdq) {
              x.__tdq = 1, x.setAttribute("fetchpriority", 0 === i ? "high" : "low"), x.decoding = "async";
              var s = x.getAttribute("src"), n = sized(s, 1200);
              n && n !== s && x.setAttribute("src", n);
            }
          }
        };
        run(), new MutationObserver(run).observe(t, {
          childList: !0
        });
      }
    }(), setTimeout(hookLb, 0);
  }
  d.addEventListener("touchstart", warm, {
    passive: !0,
    capture: !0
  }), d.addEventListener("pointerdown", warm, {
    passive: !0,
    capture: !0
  }), "loading" === d.readyState ? d.addEventListener("DOMContentLoaded", start, {
    once: !0
  }) : start();
}(), function() {
  "use strict";
  function bindShimmerImg(img) {
    if (img && !img.dataset.tdShim && !(/logo|icon|td-rail-img/i.test((img.alt || "") + " " + (img.className || "")) || img.closest && img.closest("#tdCatRail, #circularStoryRow, #tdAllCatsPage, #categoriesGridSection, .td-rail-ico, .td-allcat-imgwrap"))) {
      var host = img.parentElement;
      if (host && (img.dataset.tdShim = "1", !(img.complete && img.naturalWidth > 0))) {
        img.classList.add("td-wait-img"), host.classList.add("td-shimmer-host");
        var done = function() {
          host.classList.add("td-img-ready");
        };
        img.addEventListener("load", done, {
          once: !0
        }), img.addEventListener("error", done, {
          once: !0
        }), setTimeout(done, 4e3);
      }
    }
  }
  function wrapModalSlides() {
    var track = document.getElementById("modalGalleryTrack");
    if (track) for (var directImgs = track.querySelectorAll(":scope > img"), i = 0; i < directImgs.length; i++) {
      var im = directImgs[i];
      im.setAttribute("loading", "eager"), im.setAttribute("decoding", "async");
      var wrap = document.createElement("div");
      wrap.className = "td-slide-wrap", track.insertBefore(wrap, im), wrap.appendChild(im), 
      delete im.dataset.tdShim, bindShimmerImg(im);
    }
  }
  function scanImages(root) {
    for (var list = (root || document).querySelectorAll("main img, .pc img, #modalGalleryTrack img, #productModal img"), i = 0; i < list.length; i++) {
      var im = list[i];
      im.getAttribute("decoding") || im.setAttribute("decoding", "async"), i < 4 ? im.getAttribute("fetchpriority") || im.setAttribute("fetchpriority", "high") : im.getAttribute("loading") || im.setAttribute("loading", "lazy"), 
      bindShimmerImg(im);
    }
  }
  function injectPriceSteppers() {
    var bounds = document.getElementById("tfdBoundMin");
    if (bounds && bounds.parentElement) {
      var sec = bounds.parentElement.parentElement;
      if (sec && !sec.querySelector(".td-price-steppers")) {
        var row = document.createElement("div");
        row.className = "td-price-steppers", row.innerHTML = '<div class="td-step-box"><button type="button" class="td-step-btn" data-td-step="min:-1" aria-label="إنقاص الأدنى">−</button><span>الأدنى</span><button type="button" class="td-step-btn" data-td-step="min:1" aria-label="زيادة الأدنى">+</button></div><div class="td-step-box"><button type="button" class="td-step-btn" data-td-step="max:-1" aria-label="إنقاص الأقصى">−</button><span>الأقصى</span><button type="button" class="td-step-btn" data-td-step="max:1" aria-label="زيادة الأقصى">+</button></div>', 
        row.addEventListener("click", (function(e) {
          var btn = e.target.closest("[data-td-step]");
          if (btn) {
            var parts = btn.getAttribute("data-td-step").split(":");
            !function(which, dir) {
              var minEl = document.getElementById("tfdMinRange"), maxEl = document.getElementById("tfdMaxRange");
              if (minEl && maxEl) {
                var maxLim = Number(maxEl.max || 100), step = Math.max(1, Math.round(maxLim / 40)), lo = Number(minEl.value || 0), hi = Number(maxEl.value || maxLim);
                "min" === which ? (lo = Math.max(0, Math.min(hi, lo + dir * step)), minEl.value = String(lo), 
                minEl.dispatchEvent(new Event("input", {
                  bubbles: !0
                }))) : (hi = Math.min(maxLim, Math.max(lo, hi + dir * step)), maxEl.value = String(hi), 
                maxEl.dispatchEvent(new Event("input", {
                  bubbles: !0
                })));
              }
            }(parts[0], Number(parts[1]));
          }
        })), sec.appendChild(row);
      }
    }
  }
  var mo = new MutationObserver((function() {
    wrapModalSlides(), scanImages(document), injectPriceSteppers();
  }));
  "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", (function() {
    scanImages(document), injectPriceSteppers(), mo.observe(document.body, {
      childList: !0,
      subtree: !0
    });
  })) : (wrapModalSlides(), scanImages(document), injectPriceSteppers(), mo.observe(document.body, {
    childList: !0,
    subtree: !0
  }));
}(), function() {
  "use strict";
  var d = document;
  function esc(s) {
    return String(null == s ? "" : s).replace(/[&<>"']/g, (function(c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    }));
  }
  function buildSpecRows(p) {
    var rows = [], seen = {};
    function addRow(k, v) {
      k = String(k || "").trim(), v = String(v || "").trim(), k && v && !seen[k] && (seen[k] = 1, 
      rows.push([ k, v ]));
    }
    String(p.specs || "").split(/\n|\|/).map((function(s) {
      return s.trim();
    })).filter(Boolean).forEach((function(line) {
      var idx = line.search(/[:：]/);
      idx > 0 && idx <= 32 ? addRow(line.slice(0, idx), line.slice(idx + 1)) : addRow("ميزة", line);
    })), String(p.desc || "").split(/\n|\|/).map((function(s) {
      return s.trim();
    })).filter(Boolean).forEach((function(line) {
      var idx = line.search(/[:：]/);
      idx > 0 && idx <= 26 && addRow(line.slice(0, idx), line.slice(idx + 1));
    })), p.brand && addRow("الماركة", p.brand), p.category && addRow("الفئة", p.subCategory && p.subCategory !== p.category ? p.category + " — " + p.subCategory : p.category);
    var code = "";
    try {
      code = "function" == typeof window.getProductCode ? window.getProductCode(p) : p.code || p.id || "";
    } catch (_) {
      code = p.code || p.id || "";
    }
    return code && addRow("الرمز", code), addRow("الأصل", "global" === p.origin ? "عالمي مستورد" : "محلي جاهز للشحن"), 
    Array.isArray(p.colors) && p.colors.length ? addRow("الألوان", p.colors.join("، ")) : "string" == typeof p.colors && p.colors.trim() && addRow("الألوان", p.colors.trim()), 
    Array.isArray(p.sizes) && p.sizes.length && addRow("المقاسات", p.sizes.join("، ")), 
    rows;
  }
  function hookProductModal() {
    if ("function" == typeof window.openProductModal && !window.__tdV234ModalHook) {
      window.__tdV234ModalHook = 1;
      var orig = window.openProductModal;
      window.openProductModal = function(id) {
        var res = orig.apply(this, arguments);
        try {
          var p = (window.state && Array.isArray(window.state.products) ? window.state.products : []).find((function(x) {
            return String(x.id) === String(id);
          }));
          p && function(p) {
            if (p) {
              var priceWrap = d.getElementById("modalPricePrimary");
              if (priceWrap && priceWrap.parentElement) {
                var badge = d.getElementById("tdModalStockBadge");
                badge || ((badge = d.createElement("div")).id = "tdModalStockBadge", priceWrap.parentElement.appendChild(badge));
                var inStock = !1 !== p.inStock;
                badge.className = "td-stock-badge " + (inStock ? "in" : "out"), badge.innerHTML = inStock ? "✓ متوفر" : "✕ غير متوفر";
              }
              var oldCrumbs = d.getElementById("tdModalBreadcrumbs");
              oldCrumbs && oldCrumbs.remove();
              var prod, cat, nm, techCat, techName, fashionCat, trustEl = d.getElementById("modalTrustStrip");
              if (trustEl && trustEl.parentElement) {
                var etaTxt = "function" == typeof window.tdGetLiveDeliveryEta ? window.tdGetLiveDeliveryEta() : "3–5 أيام", isGlobal = "function" == typeof window.tdIsGlobalProd ? window.tdIsGlobalProd(p) : "global" === (p.origin || "local") || !!p.isGlobal || !!p.imported;
                trustEl.className = "td-trust-rows", trustEl.removeAttribute("style"), trustEl.innerHTML = '<div class="td-trust-row"><span class="td-tr-ico">🚚</span><span><b>' + (gov ? "التوصيل إلى " + esc(gov) + ":" : "شحن لجميع المحافظات السورية:") + "</b> " + (isGlobal ? "طلب عالمي مستورد" : esc(etaTxt) + " حسب شركة الشحن") + '</span></div><div class="td-trust-row"><span class="td-tr-ico">🛡️</span><span>فحص دقيق للمقاس واللون قبل التثبيت (الطلب المثبّت نهائي بدون استبدال أو إرجاع)</span></div><div class="td-trust-row"><span class="td-tr-ico">💳</span><span>' + (isGlobal ? "التسعير والدفع بالدولار الأمريكي ($)" : "دفع آمن ومرن بالليرة السورية أو الدولار") + "</span></div>";
                var isElec = (prod = p, cat = String((prod.category || "") + " " + (prod.subCategory || "")).toLowerCase(), 
                nm = String(prod.name || "").toLowerCase(), techCat = /إلكترون|الكترون|ساعات|ساعة|سماعات|أجهزة|اجهزة|موبايل|تقنية|electronics|tech|gadgets|smartwatch/.test(cat), 
                techName = /ساعة ذكية|سماعة|ايربودز|شاحن|باور بانك|سبيكر|smartwatch|smart watch|earbuds|airpods|btalk|tws|power\s*bank|bluetooth/.test(nm), 
                fashionCat = /نسائي|رجالي|أطفال|اطفال|بيجاما|فستان|عباية|جاكيت|بنطلون|بلوز|طقم|حذاء|أحذية|حقيبة|شنطة/.test(cat), 
                techCat || !fashionCat && techName), perks = d.getElementById("tdModalBuyPerks");
                isElec ? (perks || ((perks = d.createElement("div")).id = "tdModalBuyPerks", perks.className = "td-buy-perks", 
                perks.innerHTML = '<div class="td-buy-perks-title">مميزات الشراء</div><div class="td-buy-perks-list"><div class="td-perk-row"><span class="td-perk-ico" style="background:#fff7ed;color:#ea580c;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></span><span>توصيل سريع لجميع المحافظات (3–4 أيام)</span></div><div class="td-perk-row"><span class="td-perk-ico" style="background:#ecfdf5;color:#059669;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/></svg></span><span>دفع آمن ومرن (شام كاش أو واتساب)</span></div><div class="td-perk-row"><span class="td-perk-ico" style="background:#fefce8;color:#ca8a04;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span><span>مختار ومضمون من متجر TrendAB</span></div></div>', 
                descEl && descEl.parentElement && descEl.parentElement.insertBefore(perks, descEl)), 
                perks.style.display = "") : perks && (perks.style.display = "none");
              }
              var specsBox = d.getElementById("modalSpecsBox"), specsList = d.getElementById("modalSpecsList");
              if (specsBox && specsList) {
                var isElecSpecs = function(prod) {
                  var cat = String((prod.category || "") + " " + (prod.subCategory || "")).toLowerCase(), nm = String(prod.name || "").toLowerCase(), techCat = /إلكترون|الكترون|ساعات|ساعة|سماعات|أجهزة|اجهزة|موبايل|تقنية|electronics|tech|gadgets|smartwatch/.test(cat), techName = /ساعة ذكية|سماعة|ايربودز|شاحن|باور بانك|سبيكر|smartwatch|smart watch|earbuds|airpods|btalk|tws|power\s*bank|bluetooth/.test(nm), fashionCat = /نسائي|رجالي|أطفال|اطفال|بيجاما|فستان|عباية|جاكيت|بنطلون|بلوز|طقم|حذاء|أحذية|حقيبة|شنطة/.test(cat);
                  return techCat || !fashionCat && techName;
                }(p);
                if (isElecSpecs) {
                  var rows = buildSpecRows(p);
                  rows.length && (specsBox.classList.remove("hidden"), specsBox.style.display = "", 
                  specsList.innerHTML = '<li style="list-style:none;padding:0;margin:0;"><table class="td-specs-table"><tbody>' + rows.map((function(r) {
                    return "<tr><th>" + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td></tr>";
                  })).join("") + "</tbody></table></li>");
                } else specsBox.classList.add("hidden"), specsBox.style.display = "none";
              }
            }
          }(p);
        } catch (_) {}
        return res;
      };
    }
  }
  function syncEmptyOfflineState() {
    var grid = d.getElementById("productGrid");
    if (grid) {
      var prods = window.state && Array.isArray(window.state.products) ? window.state.products : [], existing = d.getElementById("tdOfflineEmptyCard");
      if (!1 !== navigator.onLine || prods.length) existing && prods.length && existing.remove(); else if (!existing) {
        var card = d.createElement("div");
        card.id = "tdOfflineEmptyCard", card.innerHTML = '<div class="td-off-ico"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg></div><h4>لا يوجد اتصال بالإنترنت</h4><p>تحقق من اتصال الشبكة ثم اضغط إعادة المحاولة</p><button type="button" id="tdOfflineRetryBtn">إعادة المحاولة</button>', 
        grid.innerHTML = "", grid.appendChild(card);
        var rb = d.getElementById("tdOfflineRetryBtn");
        rb && (rb.onclick = function() {
          location.reload();
        });
      }
    }
  }
  window.__tdBuildSpecRows = buildSpecRows, hookProductModal(), setTimeout(hookProductModal, 600), 
  setTimeout(hookProductModal, 1800), window.addEventListener("offline", syncEmptyOfflineState), 
  window.addEventListener("online", syncEmptyOfflineState), setTimeout(syncEmptyOfflineState, 1600), 
  setInterval((function(){document.hidden||syncEmptyOfflineState()}), 8000);
}(), function() {
  "use strict";
  var d = document;
  function esc(s) {
    return "function" == typeof window.__esc ? window.__esc(s) : String(null == s ? "" : s).replace(/[&<>"']/g, (function(c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    }));
  }
  function cardHtml(p) {
    var img = "function" == typeof window.tdThumbUrl ? window.tdThumbUrl(p.image || "") : p.image || "", disc = Number(p.discount || 0);
    return '<article class="td-mini-card" data-mini-pid="' + esc(p.id) + '"><div class="td-mini-img"><img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async" />' + (disc > 0 ? '<span class="td-mini-disc">-' + Math.round(disc) + "%</span>" : "") + '</div><div class="td-mini-body"><div class="td-mini-title">' + esc(p.name) + '</div><div class="td-mini-foot">' + function(p) {
      var disc = Number(p.discount || 0), base = Number(null != p.priceUsd ? p.priceUsd : p.price || 0), fin = disc > 0 ? base * (1 - disc / 100) : base;
      try {
        if ("function" == typeof window.getDisplayPrice) {
          var dp = window.getDisplayPrice(fin, p), oldDp = disc > 0 ? window.getDisplayPrice(base, p) : null;
          return '<div class="td-mini-price">' + esc(dp.primary) + (oldDp ? '<span class="td-mini-old">' + esc(oldDp.primary) + "</span>" : "") + "</div>";
        }
      } catch (_) {}
      return '<div class="td-mini-price">$' + fin.toFixed(2) + "</div>";
    }(p) + "</div></div></article>";
  }
  var _lastRailSig = "";
  function tick() {
    try {
      (tb = d.getElementById("temuTrustBar")) && "1" !== tb.dataset.tdV239 && (tb.dataset.tdV239 = "1", 
      tb.innerHTML = '<div class="td-tb-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg><span>جودة مكفولة</span></div><div class="td-tb-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg><span id="tdTbDeliveryText">' + esc("function" == typeof window.tdGetLiveDeliveryEta ? window.tdGetLiveDeliveryEta() : "توصيل 3–4 أيام") + '</span></div><div class="td-tb-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/></svg><span>دفع آمن ومرن</span></div>');
    } catch (_) {}
    var tb;
    try {
      !function() {
        var st = window.state;
        if (st && Array.isArray(st.products) && st.products.length) {
          var isHome = !(window.activeCategory && "الكل" !== window.activeCategory || window.searchQuery || window.wishlistFilterActive), wrap = d.getElementById("tdCuratedRails");
          if (isHome) {
            var anchor = d.getElementById("temuTrustBar");
            if (anchor && anchor.parentNode) {
              wrap || ((wrap = d.createElement("div")).id = "tdCuratedRails", wrap.className = "td-curated-rails", 
              anchor.insertAdjacentElement("afterend", wrap), wrap.addEventListener("click", (function(e) {
                var addBtn = e.target.closest && e.target.closest("[data-mini-add]");
                if (addBtn) {
                  e.stopPropagation();
                  var pid = addBtn.getAttribute("data-mini-add"), prod = (window.state.products || []).find((function(x) {
                    return String(x.id) === String(pid);
                  }));
                  prod && "function" == typeof window.addToCart && window.addToCart(prod);
                } else {
                  var card = e.target.closest && e.target.closest("[data-mini-pid]");
                  if (card && "function" == typeof window.openProductModal) window.openProductModal(card.getAttribute("data-mini-pid")); else {
                    var allBtn = e.target.closest && e.target.closest("[data-rail-go]");
                    if (allBtn) {
                      var go = allBtn.getAttribute("data-rail-go");
                      "deals" === go || "newest" === go ? "function" == typeof window._applyQuickChip && window._applyQuickChip(go) : "function" == typeof window._applySheinCatTab && window._applySheinCatTab(go);
                    }
                  }
                }
              }))), wrap.style.display = "flex";
              var inStock = st.products.filter((function(p) {
                return p && !1 !== p.inStock;
              })), sig = inStock.length + ":" + (st.currency || "SYP") + ":" + (st.exchangeRate || "");
              if (sig !== _lastRailSig) {
                _lastRailSig = sig;
                var deals = inStock.filter((function(p) {
                  return Number(p.discount || 0) > 0;
                })).slice(0, 10), sections = [];
                if (deals.length >= 2) {
                  sections.push({
                    title: "🔥 عروض وتخفيضات اليوم",
                    go: "deals",
                    items: deals
                  });
                  var noonSec = d.getElementById("noonDealsSection");
                  noonSec && noonSec.classList.add("hidden");
                }
                wrap.innerHTML = sections.map((function(sec) {
                  return '<section class="td-rail-sec"><div class="td-rail-hdr"><h3>' + sec.title + '</h3><button type="button" class="td-rail-all" data-rail-go="' + esc(sec.go) + '">عرض الكل ‹</button></div><div class="td-rail-track">' + sec.items.map(cardHtml).join("") + "</div></section>";
                })).join("");
              }
            }
          } else wrap && (wrap.style.display = "none");
        }
      }();
    } catch (_) {}
  }
  "loading" === d.readyState ? d.addEventListener("DOMContentLoaded", tick, {
    once: !0
  }) : tick(), setTimeout(tick, 900), setInterval((function(){document.hidden||tick()}), 5000);
}();
// 06: البحث البصري بالصورة، الباركود واكتشاف اللوجو، والمساعد الذكي
!function(global) {
  "use strict";
  var IDB_NAME = "td-vm-v5", IDB_STORE = "sigs", memCache = Object.create(null), inflight = Object.create(null), dbPromise = null, idbPreloaded = !1, warmStarted = !1;
  function openDb() {
    return dbPromise || (dbPromise = "undefined" == typeof indexedDB ? Promise.resolve(null) : new Promise((function(resolve) {
      try {
        var req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = function() {
          var db = req.result;
          db.objectStoreNames.contains(IDB_STORE) || db.createObjectStore(IDB_STORE, {
            keyPath: "k"
          });
        }, req.onsuccess = function() {
          resolve(req.result);
        }, req.onerror = function() {
          resolve(null);
        };
      } catch (_) {
        resolve(null);
      }
    })));
  }
  function preloadAllFromIdb() {
    return idbPreloaded ? Promise.resolve() : (idbPreloaded = !0, openDb().then((function(db) {
      if (db) return new Promise((function(resolve) {
        try {
          var store = db.transaction(IDB_STORE, "readonly").objectStore(IDB_STORE);
          if ("function" == typeof store.getAll) {
            var req = store.getAll();
            req.onsuccess = function() {
              for (var rows = req.result || [], i = 0; i < rows.length; i++) {
                var r = rows[i];
                r && r.k && r.sig && 5 === r.sig.v && (memCache[r.k] = r.sig);
              }
              resolve();
            }, req.onerror = function() {
              resolve();
            };
          } else resolve();
        } catch (_) {
          resolve();
        }
      }));
    })));
  }
  function toFastCorsUrl(url) {
    var u = String(url || "").trim();
    if (!u) return "";
    if (/^(data:|blob:|\/|\.?\.\/|img\/)/i.test(u)) return u;
    if (/res\.cloudinary\.com\/[^/]+\/image\/upload\//i.test(u)) return /\/upload\/[^/]*w_\d+/i.test(u) ? u : u.replace("/image/upload/", "/image/upload/w_128,h_128,c_pad,b_auto,q_auto,f_auto/");
    var isPages = !1;
    try {
      isPages = "undefined" != typeof location && /\.pages\.dev$/i.test(location.hostname);
    } catch (_) {}
    if (isPages && /^https?:\/\/(i\.ibb\.co|res\.cloudinary\.com)\//i.test(u)) return "/img-opt?u=" + encodeURIComponent(u) + "&w=128&q=75";
    var clean = u.replace(/^https?:\/\//i, "");
    return "https://wsrv.nl/?url=" + encodeURIComponent(clean) + "&w=128&h=128&fit=contain&output=webp";
  }
  function rgbToHsv(r, g, b) {
    var rn = r / 255, gn = g / 255, bn = b / 255, max = Math.max(rn, gn, bn), d = max - Math.min(rn, gn, bn), h = 0;
    return 0 !== d && (h = (60 * (h = max === rn ? (gn - bn) / d % 6 : max === gn ? (bn - rn) / d + 2 : (rn - gn) / d + 4) + 360) % 360), 
    [ h, 0 === max ? 0 : d / max, max ];
  }
  function extractSigFromRgba(data, S) {
    for (var bg = function(data, S) {
      for (var rs = [], gs = [], bs = [], y = 0; y < S; y++) for (var x = 0; x < S; x++) if (x < 2 || x >= S - 2 || y < 2 || y >= S - 2) {
        var p = 4 * (y * S + x);
        rs.push(data[p]), gs.push(data[p + 1]), bs.push(data[p + 2]);
      }
      rs.sort((function(a, b) {
        return a - b;
      })), gs.sort((function(a, b) {
        return a - b;
      })), bs.sort((function(a, b) {
        return a - b;
      }));
      var mid = Math.floor(rs.length / 2), mr = rs[mid] || 245, mg = gs[mid] || 245, mb = bs[mid] || 245, q1 = Math.floor(.25 * rs.length), q3 = Math.floor(.75 * rs.length);
      return {
        r: mr,
        g: mg,
        b: mb,
        uniform: rs[q3] - rs[q1] + (gs[q3] - gs[q1]) + (bs[q3] - bs[q1]) < 75
      };
    }(data, S), grid = new Array(48), gridW = new Array(16), sil = new Array(16), cellCnt = new Array(16), i = 0; i < 48; i++) grid[i] = 0;
    for (var j = 0; j < 16; j++) gridW[j] = 0, sil[j] = 0, cellCnt[j] = 0;
    for (var zones = new Array(12), zoneW = [ 0, 0, 0 ], z = 0; z < 12; z++) zones[z] = 0;
    for (var hist = new Array(28), h = 0; h < 28; h++) hist[h] = 0;
    for (var histTotal = 0, hog = new Array(64), g = 0; g < 64; g++) hog[g] = 0;
    for (var lumArr = new Float32Array(S * S), fgMask = new Uint8Array(S * S), sumRg = 0, sumYb = 0, sumLum = 0, fgTotalW = 0, chromaW = 0, fgSamples = [], y = 0; y < S; y++) for (var gy = Math.min(3, Math.floor(4 * y / S)), zy = y < .4 * S ? 0 : y < .75 * S ? 1 : 2, dyCenter = y / (S - 1) - .5, x = 0; x < S; x++) {
      var gx = Math.min(3, Math.floor(4 * x / S)), dxCenter = x / (S - 1) - .5, p = 4 * (y * S + x), r = data[p], gr = data[p + 1], b = data[p + 2], lum = (.299 * r + .587 * gr + .114 * b) / 255;
      lumArr[y * S + x] = lum;
      var isStudioEdge = r > 242 && gr > 242 && b > 242 || r < 12 && gr < 12 && b < 12, bgDist = Math.abs(r - bg.r) + Math.abs(gr - bg.g) + Math.abs(b - bg.b), isBg = isStudioEdge || bg.uniform && bgDist < 42, centerDist = Math.sqrt(dxCenter * dxCenter + dyCenter * dyCenter), centerBoost = Math.max(.45, 1.25 - 1.1 * centerDist), w = isBg ? .08 : centerBoost, c4 = 4 * gy + gx;
      if (cellCnt[c4]++, isBg || (sil[c4]++, fgMask[y * S + x] = 1), grid[3 * c4] += r / 255 * w, 
      grid[3 * c4 + 1] += gr / 255 * w, grid[3 * c4 + 2] += b / 255 * w, gridW[c4] += w, 
      zones[4 * zy] += r / 255 * w, zones[4 * zy + 1] += gr / 255 * w, zones[4 * zy + 2] += b / 255 * w, 
      zones[4 * zy + 3] += lum * w, zoneW[zy] += w, !isBg) {
        var chroma = Math.max(r, gr, b) - Math.min(r, gr, b), hsv = rgbToHsv(r, gr, b), hue = hsv[0], sat = hsv[1], val = hsv[2], rg = (r - gr) / 255, yb = (.5 * (r + gr) - b) / 255;
        if (sumRg += rg * w, sumYb += yb * w, sumLum += lum * w, fgTotalW += w, fgSamples.push(rg, yb, w), 
        histTotal += w, chroma < 16 && sat < .13) hist[20 + Math.min(7, Math.floor(8 * val))] += w; else {
          chromaW += w;
          var fBin = hue / 360 * 20, b0 = Math.floor(fBin) % 20, bPrev = (b0 + 19) % 20, bNext = (b0 + 1) % 20;
          hist[b0] += .7 * w, hist[bPrev] += .15 * w, hist[bNext] += .15 * w;
        }
      }
    }
    if (histTotal < 1) for (var fy = 0; fy < S; fy++) for (var fx = 0; fx < S; fx++) {
      var fp = 4 * (fy * S + fx), fhsv = rgbToHsv(data[fp], data[fp + 1], data[fp + 2]);
      histTotal += 1, fhsv[1] < .13 ? hist[20 + Math.min(7, Math.floor(8 * fhsv[2]))] += 1 : hist[Math.floor(fhsv[0] / 360 * 20) % 20] += 1;
    }
    for (var ey = 1; ey < S - 1; ey++) for (var egy = Math.min(3, Math.floor(4 * ey / S)), ex = 1; ex < S - 1; ex++) {
      var egx = Math.min(3, Math.floor(4 * ex / S)), idx = ey * S + ex, gxv = lumArr[idx + 1] - lumArr[idx - 1], gyv = lumArr[idx + S] - lumArr[idx - S], mag = Math.sqrt(gxv * gxv + gyv * gyv);
      if (mag > .03) {
        var ang = Math.atan2(gyv, gxv);
        ang < 0 && (ang += Math.PI);
        var obin = Math.min(3, Math.floor(ang / Math.PI * 4)), fgBoost = fgMask[idx] ? 1 : .2;
        hog[4 * (4 * egy + egx) + obin] += mag * fgBoost;
      }
    }
    for (var k = 0; k < 16; k++) {
      var gw = gridW[k] || 1;
      grid[3 * k] = +(grid[3 * k] / gw).toFixed(4), grid[3 * k + 1] = +(grid[3 * k + 1] / gw).toFixed(4), 
      grid[3 * k + 2] = +(grid[3 * k + 2] / gw).toFixed(4), sil[k] = +(sil[k] / (cellCnt[k] || 1)).toFixed(4);
    }
    for (var zi = 0; zi < 3; zi++) {
      var zw = zoneW[zi] || 1;
      zones[4 * zi] = +(zones[4 * zi] / zw).toFixed(4), zones[4 * zi + 1] = +(zones[4 * zi + 1] / zw).toFixed(4), 
      zones[4 * zi + 2] = +(zones[4 * zi + 2] / zw).toFixed(4), zones[4 * zi + 3] = +(zones[4 * zi + 3] / zw).toFixed(4);
    }
    for (var hi = 0; hi < 28; hi++) hist[hi] = +(hist[hi] / (histTotal || 1)).toFixed(4);
    for (var hogNorm = 0, hg = 0; hg < 64; hg++) hogNorm += hog[hg] * hog[hg];
    hogNorm = Math.sqrt(hogNorm) || 1;
    for (var hg2 = 0; hg2 < 64; hg2++) hog[hg2] = +(hog[hg2] / hogNorm).toFixed(4);
    for (var meanRg = fgTotalW ? sumRg / fgTotalW : 0, meanYb = fgTotalW ? sumYb / fgTotalW : 0, meanLum = fgTotalW ? sumLum / fgTotalW : .5, varRg = 0, varYb = 0, si = 0; si < fgSamples.length; si += 3) {
      var drg = fgSamples[si] - meanRg, dyb = fgSamples[si + 1] - meanYb, sw = fgSamples[si + 2];
      varRg += drg * drg * sw, varYb += dyb * dyb * sw;
    }
    var stdRg = fgTotalW ? Math.sqrt(varRg / fgTotalW) : 0, stdYb = fgTotalW ? Math.sqrt(varYb / fgTotalW) : 0, chromaRatio = fgTotalW ? chromaW / fgTotalW : 0;
    return {
      v: 5,
      grid: grid,
      zones: zones,
      hist: hist,
      sil: sil,
      hog: hog,
      opp: [ +meanRg.toFixed(4), +meanYb.toFixed(4), +meanLum.toFixed(4), +stdRg.toFixed(4), +stdYb.toFixed(4), +chromaRatio.toFixed(4) ],
      domColor: detectDominantColor(hist, meanRg, meanYb, meanLum, chromaRatio)
    };
  }
  function detectDominantColor(hist, meanRg, meanYb, meanLum, chromaRatio) {
    if ("number" == typeof meanRg && chromaRatio > .25 && meanRg > .03 && meanYb > .04) {
      if (meanLum < .48) return "brown";
      if (meanLum > .62 && meanYb > .05) return "beige";
    }
    for (var bestIdx = 24, bestVal = 0, i = 0; i < 28; i++) hist[i] > bestVal && (bestVal = hist[i], 
    bestIdx = i);
    if (bestIdx >= 20) {
      var n = bestIdx - 20;
      return n <= 1 ? "black" : n >= 6 ? "white" : "gray";
    }
    var deg = 18 * (bestIdx + .5);
    return deg < 18 || deg >= 342 ? "red" : deg < 44 ? "brown" : deg < 66 ? "yellow" : deg < 165 ? "green" : deg < 252 ? "blue" : deg < 305 ? "purple" : "pink";
  }
  function extractFromImage(imgOrCanvas, cropRect) {
    var S = 64, c = document.createElement("canvas");
    c.width = S, c.height = S;
    var ctx = c.getContext("2d", {
      willReadFrequently: !0
    }), W = imgOrCanvas.naturalWidth || imgOrCanvas.width || 64, H = imgOrCanvas.naturalHeight || imgOrCanvas.height || 64, rx = cropRect && "number" == typeof cropRect.x ? cropRect.x : .03, ry = cropRect && "number" == typeof cropRect.y ? cropRect.y : .03, rw = cropRect && "number" == typeof cropRect.w ? cropRect.w : .94, rh = cropRect && "number" == typeof cropRect.h ? cropRect.h : .94, sx = Math.max(0, Math.round(W * rx)), sy = Math.max(0, Math.round(H * ry)), sw = Math.max(8, Math.min(W - sx, Math.round(W * rw))), sh = Math.max(8, Math.min(H - sy, Math.round(H * rh)));
    return ctx.drawImage(imgOrCanvas, sx, sy, sw, sh, 0, 0, S, S), extractSigFromRgba(ctx.getImageData(0, 0, S, S).data, S);
  }
  function distance(a, b) {
    if (!(a && b && a.hist && b.hist)) return .95;
    for (var hDist = 0, i = 0; i < 28; i++) hDist += Math.abs(a.hist[i] - b.hist[i]);
    hDist = Math.min(1, .5 * hDist);
    var zDist = 0;
    if (a.zones && b.zones) {
      for (var z = 0; z < 12; z++) {
        var dz = a.zones[z] - b.zones[z];
        zDist += dz * dz;
      }
      zDist = Math.min(1, 1.45 * Math.sqrt(zDist / 12));
    } else zDist = hDist;
    for (var gDist = 0, g = 0; g < 48; g++) {
      var dg = a.grid[g] - b.grid[g];
      gDist += dg * dg;
    }
    gDist = Math.min(1, 1.45 * Math.sqrt(gDist / 48));
    var dot = 0;
    if (a.hog && b.hog) for (var k = 0; k < 64; k++) dot += a.hog[k] * b.hog[k];
    var hogDist = Math.max(0, Math.min(1, 1 - dot)), sDist = 0;
    if (a.sil && b.sil) {
      for (var s = 0; s < 16; s++) {
        var ds = a.sil[s] - b.sil[s];
        sDist += ds * ds;
      }
      sDist = Math.min(1, 1.35 * Math.sqrt(sDist / 16));
    }
    var oppDist = 0;
    if (a.opp && b.opp) {
      var dRg = 3 * (a.opp[0] - b.opp[0]), dYb = 3 * (a.opp[1] - b.opp[1]), dLum = 1.2 * (a.opp[2] - b.opp[2]), dChr = 1.1 * (a.opp[5] - b.opp[5]);
      oppDist = Math.min(1, Math.sqrt((dRg * dRg + dYb * dYb + dLum * dLum + dChr * dChr) / 4));
    } else oppDist = hDist;
    var total = .28 * hDist + .2 * zDist + .16 * gDist + .14 * hogDist + .08 * sDist + .14 * oppDist;
    return a.domColor && b.domColor && (a.domColor === b.domColor ? total = Math.max(0, total - .03) : ("black" === a.domColor || "white" === a.domColor || "gray" === a.domColor) != ("black" === b.domColor || "white" === b.domColor || "gray" === b.domColor) && (total = Math.min(.99, total + .07))), 
    total;
  }
  function getProductImageUrls(p) {
    var urls = [];
    function add(u) {
      if (u && "string" == typeof u) {
        var clean = u.trim();
        clean && -1 === urls.indexOf(clean) && urls.push(clean);
      }
    }
    if (add(p.image), Array.isArray(p.images)) for (var i = 0; i < p.images.length; i++) add(p.images[i]);
    if (p.colorImages && "object" == typeof p.colorImages) for (var vals = Object.values(p.colorImages), j = 0; j < vals.length; j++) add(vals[j]);
    if (Array.isArray(p.colors)) for (var k = 0; k < p.colors.length; k++) {
      var c = p.colors[k];
      c && "object" == typeof c && c.image && add(c.image);
    }
    return urls;
  }
  function getSigForUrl(pid, url) {
    var key = String(pid || "") + "|" + String(url || "");
    return memCache[key] ? Promise.resolve(memCache[key]) : (inflight[key] || (inflight[key] = function(key) {
      return openDb().then((function(db) {
        return db ? new Promise((function(resolve) {
          try {
            var req = db.transaction(IDB_STORE, "readonly").objectStore(IDB_STORE).get(key);
            req.onsuccess = function() {
              resolve(req.result ? req.result.sig : null);
            }, req.onerror = function() {
              resolve(null);
            };
          } catch (_) {
            resolve(null);
          }
        })) : null;
      }));
    }(key).then((function(cached) {
      return cached && 5 === cached.v && Array.isArray(cached.opp) ? (memCache[key] = cached, 
      delete inflight[key], cached) : function(url, timeoutMs) {
        return new Promise((function(resolve) {
          var u1 = toFastCorsUrl(url);
          if (!u1) return resolve(null);
          var settled = !1, timer = setTimeout((function() {
            settled || (settled = !0, resolve(null));
          }), timeoutMs || 2300);
          function done(img) {
            settled || (settled = !0, clearTimeout(timer), resolve(img));
          }
          var im = new Image;
          im.crossOrigin = "anonymous", im.decoding = "async", im.onload = function() {
            im.naturalWidth > 4 && im.naturalHeight > 4 ? done(im) : done(null);
          }, im.onerror = function() {
            var u2 = function(url) {
              var u = String(url || "").trim();
              if (!u || /^(data:|blob:)/i.test(u)) return "";
              var clean = u.replace(/^https?:\/\//i, "");
              return "https://wsrv.nl/?url=" + encodeURIComponent(clean) + "&w=128&h=128&fit=contain&output=webp";
            }(url);
            if (!u2 || u2 === u1) return done(null);
            var im2 = new Image;
            im2.crossOrigin = "anonymous", im2.decoding = "async", im2.onload = function() {
              im2.naturalWidth > 4 && im2.naturalHeight > 4 ? done(im2) : done(null);
            }, im2.onerror = function() {
              done(null);
            }, im2.src = u2;
          }, im.src = u1;
        }));
      }(url, 2300).then((function(img) {
        if (!img) return delete inflight[key], null;
        try {
          var sig = extractFromImage(img, {
            x: .03,
            y: .03,
            w: .94,
            h: .94
          });
          return memCache[key] = sig, function(key, sig) {
            openDb().then((function(db) {
              if (db && sig) try {
                db.transaction(IDB_STORE, "readwrite").objectStore(IDB_STORE).put({
                  k: key,
                  sig: sig,
                  ts: Date.now()
                });
              } catch (_) {}
            }));
          }(key, sig), delete inflight[key], sig;
        } catch (_) {
          return delete inflight[key], null;
        }
      }));
    }))), inflight[key]);
  }
  function getCachedSigSync(pid, url) {
    var key = String(pid || "") + "|" + String(url || "");
    return memCache[key] || null;
  }
  function scoreProductWithPairs(querySig, prod, pairs, origIdx) {
    for (var bestD = .95, bestUrl = prod.image || "", hasSig = !1, i = 0; i < pairs.length; i++) {
      var pr = pairs[i];
      if (pr && pr.sig) {
        hasSig = !0;
        var d = distance(querySig, pr.sig);
        d < bestD && (bestD = d, bestUrl = pr.url);
      }
    }
    if (hasSig && querySig && querySig.domColor) {
      var text = ((prod.name || "") + " " + (Array.isArray(prod.colors) ? prod.colors.join(" ") : prod.colors || "")).toLowerCase(), rx = {
        black: /أسود|اسود|black/,
        white: /أبيض|ابيض|white|سكري|اوف وايت/,
        brown: /بني|كاكاو|قهوة|جملي|brown|camel/,
        beige: /بيج|سكري|كريمي|beige|cream/,
        blue: /أزرق|ازرق|كحلي|سماوي|جينز|blue|navy/,
        red: /أحمر|احمر|خمري|عنابي|red|maroon/,
        pink: /وردي|زهري|بينك|pink/,
        green: /أخضر|اخضر|زيتي|زمردي|green|olive/,
        gray: /رمادي|رصاصي|سكني|gray|grey/,
        yellow: /أصفر|اصفر|ذهبي|خردلي|yellow|gold/,
        purple: /بنفسجي|موف|purple/
      }[querySig.domColor];
      rx && rx.test(text) && (bestD = Math.max(0, bestD - .02));
    }
    return {
      prod: prod,
      dist: bestD,
      simPct: Math.max(1, Math.min(99, Math.round(100 * (1 - bestD)))),
      hasSig: hasSig,
      matchedUrl: bestUrl,
      origIdx: origIdx
    };
  }
  function rankCachedSync(querySig, products) {
    for (var list = Array.isArray(products) ? products : [], out = [], i = 0; i < list.length; i++) {
      var p = list[i];
      if (p) {
        var pairs = getProductImageUrls(p).map((function(u) {
          return {
            url: u,
            sig: getCachedSigSync(p.id, u)
          };
        }));
        out.push(scoreProductWithPairs(querySig, p, pairs, i));
      }
    }
    return out.sort((function(a, b) {
      return a.hasSig !== b.hasSig ? a.hasSig ? -1 : 1 : a.dist - b.dist;
    })), out;
  }
  function buildRoundRobinQueue(products) {
    for (var perProd = [], maxImgs = 0, i = 0; i < products.length; i++) {
      var p = products[i];
      if (p) {
        var urls = getProductImageUrls(p);
        urls.length > maxImgs && (maxImgs = urls.length), perProd.push({
          p: p,
          urls: urls,
          idx: i
        });
      }
    }
    for (var queue = [], layer = 0; layer < maxImgs; layer++) for (var k = 0; k < perProd.length; k++) {
      var entry = perProd[k];
      if (layer < entry.urls.length) {
        var u = entry.urls[layer];
        getCachedSigSync(entry.p.id, u) || queue.push({
          pid: entry.p.id,
          url: u
        });
      }
    }
    return queue;
  }
  function warmCatalog(products) {
    !warmStarted && Array.isArray(products) && products.length && (warmStarted = !0, 
    preloadAllFromIdb().then((function() {
      var queue = buildRoundRobinQueue(products), pos = 0;
      function step() {
        if (!(pos >= queue.length)) {
          var batch = queue.slice(pos, pos + 4);
          pos += 4, Promise.all(batch.map((function(item) {
            return getSigForUrl(item.pid, item.url);
          }))).then((function() {
            pos < queue.length && ("function" == typeof requestIdleCallback ? requestIdleCallback(step, {
              timeout: 1200
            }) : setTimeout(step, 140));
          }));
        }
      }
      "function" == typeof requestIdleCallback ? requestIdleCallback(step, {
        timeout: 1500
      }) : setTimeout(step, 700);
    })));
  }
  if ("undefined" != typeof document) var warmTries = 0, warmTimer = setInterval((function() {
    warmTries++;
    var prods = global.state && Array.isArray(global.state.products) ? global.state.products : null;
    prods && prods.length ? (clearInterval(warmTimer), warmCatalog(prods)) : warmTries > 25 && clearInterval(warmTimer);
  }), 800);
  global.TDVM = {
    extractFromImage: extractFromImage,
    extractSigFromRgba: extractSigFromRgba,
    distance: distance,
    rankProducts: function(querySig, products, options) {
      var list = Array.isArray(products) ? products : [], conc = options && options.concurrency || 10, maxWaitMs = options && options.maxWaitMs || 3600, onProgress = options && "function" == typeof options.onProgress ? options.onProgress : null;
      return preloadAllFromIdb().then((function() {
        var queue = buildRoundRobinQueue(list);
        return queue.length ? new Promise((function(resolve) {
          var resolved = !1, qIdx = 0, active = 0, doneCount = 0, totalQueue = queue.length;
          function finishNow(isFinal) {
            var ranked = rankCachedSync(querySig, list);
            resolved ? onProgress && onProgress(ranked, {
              done: doneCount,
              total: totalQueue,
              final: !!isFinal
            }) : (resolved = !0, resolve(ranked));
          }
          var hardTimer = setTimeout((function() {
            finishNow(!1);
          }), maxWaitMs), progTimer = onProgress ? setInterval((function() {
            resolved || onProgress(rankCachedSync(querySig, list), {
              done: doneCount,
              total: totalQueue,
              final: !1
            });
          }), 1100) : null;
          !function next() {
            if (qIdx >= totalQueue && 0 === active) return clearTimeout(hardTimer), progTimer && clearInterval(progTimer), 
            void finishNow(!0);
            for (;active < conc && qIdx < totalQueue; ) item = queue[qIdx++], active++, getSigForUrl(item.pid, item.url).then((function() {
              doneCount++, active--, next();
            }));
            var item;
          }();
        })) : rankCachedSync(querySig, list);
      }));
    },
    rankCachedSync: rankCachedSync,
    warmCatalog: warmCatalog,
    getProductImageUrls: getProductImageUrls,
    toFastCorsUrl: toFastCorsUrl,
    detectDominantColor: detectDominantColor
  };
}("undefined" != typeof window ? window : globalThis), function(global) {
  "use strict";
  var d = document, VS_HIST_KEY = "td_vs_history_v1", vsState = {
    dataUrl: "",
    imgEl: null,
    crop: {
      x: .05,
      y: .05,
      w: .9,
      h: .9
    },
    ranked: [],
    sort: "best",
    filter: "all",
    searchToken: 0
  };
  function esc(s) {
    return String(null == s ? "" : s).replace(/[&<>"']/g, (function(c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    }));
  }
  function ensureSheet() {
    var sheet = d.getElementById("tdAliVsSheet");
    if (sheet) return sheet;
    if ((sheet = d.createElement("div")).id = "tdAliVsSheet", sheet.setAttribute("dir", "rtl"), 
    sheet.style.cssText = "position:fixed;inset:0;z-index:10060;background:#0f172a;display:none;flex-direction:column;overflow:hidden;", 
    sheet.innerHTML = '<div id="tdAliTopStage" style="position:relative;flex-shrink:0;background:#0b1120;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 12px;display:flex;flex-direction:column;align-items:center;gap:10px;"><div style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;"><button type="button" id="tdAliCloseBtn" aria-label="إغلاق" style="width:36px;height:36px;border-radius:99px;background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.2);color:#fff;font-size:17px;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;">✕</button><div style="color:#fff;font-size:13px;font-weight:900;letter-spacing:.2px;">البحث بالصورة — اسحب الإطار لتحديد القطعة</div><label for="tdVisualFileInp" aria-label="صورة أخرى" title="اختر صورة أخرى" style="width:36px;height:36px;border-radius:99px;background:rgba(20,184,166,0.22);border:1px solid rgba(94,234,212,0.45);color:#5eead4;cursor:pointer;display:flex;align-items:center;justify-content:center;"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" style="pointer-events:none;"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></label></div><div id="tdAliImgFrame" style="position:relative;width:min(240px,62vw);height:min(230px,30vh);border-radius:16px;overflow:hidden;background:#1e293b;box-shadow:0 8px 28px rgba(0,0,0,0.45);touch-action:none;user-select:none;"><img id="tdAliPreviewImg" alt="" style="width:100%;height:100%;object-fit:contain;display:block;pointer-events:none;" /><div id="tdAliCropBox" style="position:absolute;left:5%;top:5%;width:90%;height:90%;border:2px solid #fff;border-radius:10px;box-shadow:0 0 0 999px rgba(0,0,0,0.42);cursor:move;touch-action:none;"><span data-handle="nw" style="position:absolute;top:-5px;left:-5px;width:14px;height:14px;border-top:3px solid #2dd4bf;border-left:3px solid #2dd4bf;border-radius:3px 0 0 0;"></span><span data-handle="ne" style="position:absolute;top:-5px;right:-5px;width:14px;height:14px;border-top:3px solid #2dd4bf;border-right:3px solid #2dd4bf;border-radius:0 3px 0 0;"></span><span data-handle="sw" style="position:absolute;bottom:-5px;left:-5px;width:14px;height:14px;border-bottom:3px solid #2dd4bf;border-left:3px solid #2dd4bf;border-radius:0 0 0 3px;"></span><span data-handle="se" style="position:absolute;bottom:-5px;right:-5px;width:14px;height:14px;border-bottom:3px solid #2dd4bf;border-right:3px solid #2dd4bf;border-radius:0 0 3px 0;"></span></div></div></div><div style="flex:1;background:#f8fafc;border-radius:22px 22px 0 0;display:flex;flex-direction:column;overflow:hidden;"><div style="padding:10px 14px 6px;background:#fff;border-bottom:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;"><div id="tdAliFilterPills" style="display:flex;align-items:center;gap:6px;"><button type="button" data-vsf="all" class="td-vs-pill on">الكل</button><button type="button" data-vsf="color" class="td-vs-pill">نفس اللون</button><button type="button" data-vsf="shape" class="td-vs-pill">نفس القصة</button></div><div id="tdAliSortPills" style="display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:800;"><button type="button" data-vss="best" class="td-vs-sort on">أفضل النتائج</button><button type="button" data-vss="price_asc" class="td-vs-sort">الأقل سعراً</button><button type="button" data-vss="price_desc" class="td-vs-sort">الأعلى سعراً</button></div></div><div id="tdAliStatusBar" style="padding:6px 14px;background:#f1f5f9;font-size:11.5px;font-weight:800;color:#0f766e;display:flex;align-items:center;justify-content:space-between;"><span id="tdAliStatusText">جارٍ مطابقة الصورة...</span><span id="tdAliCountText" style="color:#64748b;"></span></div><div id="tdAliResultsBody" style="flex:1;overflow-y:auto;padding:10px 12px 84px;-webkit-overflow-scrolling:touch;"></div></div><button type="button" id="tdAliAskAdminBtn" style="position:fixed;bottom:calc(16px + env(safe-area-inset-bottom,0px));left:14px;z-index:10065;padding:10px 16px;border-radius:99px;background:#0f172a;color:#fff;border:1px solid rgba(255,255,255,0.2);font-size:12px;font-weight:900;box-shadow:0 8px 22px rgba(0,0,0,0.28);cursor:pointer;display:flex;align-items:center;gap:6px;">💬 طلب توفير الموديل</button>', 
    !d.getElementById("tdAliVsStyle")) {
      var st = d.createElement("style");
      st.id = "tdAliVsStyle", st.textContent = ".td-vs-pill{padding:5px 11px;border-radius:99px;border:1px solid #cbd5e1;background:#fff;color:#334155;font-size:11.5px;font-weight:800;cursor:pointer;}.td-vs-pill.on{background:#0f766e;color:#fff;border-color:#0f766e;}.td-vs-sort{padding:4px 8px;border:none;background:transparent;color:#64748b;font-size:11.5px;font-weight:800;cursor:pointer;}.td-vs-sort.on{color:#0f766e;text-decoration:underline;text-underline-offset:4px;}", 
      d.head.appendChild(st);
    }
    return d.body.appendChild(sheet), function(sheet) {
      d.getElementById("tdAliCloseBtn").onclick = closeSheet, d.getElementById("tdAliFilterPills").addEventListener("click", (function(e) {
        var b = e.target.closest("[data-vsf]");
        b && (vsState.filter = b.getAttribute("data-vsf") || "all", sheet.querySelectorAll("[data-vsf]").forEach((function(x) {
          x.classList.toggle("on", x === b);
        })), renderResults());
      })), d.getElementById("tdAliSortPills").addEventListener("click", (function(e) {
        var b = e.target.closest("[data-vss]");
        b && (vsState.sort = b.getAttribute("data-vss") || "best", sheet.querySelectorAll("[data-vss]").forEach((function(x) {
          x.classList.toggle("on", x === b);
        })), renderResults());
      })), d.getElementById("tdAliResultsBody").addEventListener("click", (function(e) {
        var card = e.target.closest("[data-vs-pid]");
        if (card) {
          var pid = card.getAttribute("data-vs-pid"), mUrl = card.getAttribute("data-vs-url") || "";
          if (closeSheet(), "function" == typeof global.openProductModal && (global.openProductModal(pid), 
          mUrl && "function" == typeof global._modalSetImg && global.state && Array.isArray(global.state.products))) {
            var prod = global.state.products.find((function(x) {
              return String(x.id) === String(pid);
            }));
            if (prod && Array.isArray(prod.images)) {
              var idx = prod.images.indexOf(mUrl);
              idx > 0 && setTimeout((function() {
                global._modalSetImg(idx);
              }), 60);
            }
          }
        }
      })), d.getElementById("tdAliAskAdminBtn").onclick = function() {
        if (vsState.dataUrl) {
          var msg = {
            id: "m_" + Date.now(),
            sender: "customer",
            text: "📷 طلب توفير / استفسار عن هذا الموديل بالصورة",
            image: vsState.dataUrl,
            time: (new Date).toLocaleTimeString("ar-SY", {
              hour: "2-digit",
              minute: "2-digit"
            })
          };
          global.state && Array.isArray(global.state.messages) && (global.state.messages.push(msg), 
          "function" == typeof global.pushMessageToCloud && global.pushMessageToCloud(msg), 
          "function" == typeof global.saveState && global.saveState(), "function" == typeof global.updateBadges && global.updateBadges(), 
          "function" == typeof global.renderMessages && global.renderMessages()), closeSheet(), 
          "function" == typeof global.switchTab && global.switchTab("messages"), "function" == typeof global.showToast && global.showToast("✓ تم إرسال الصورة للإدارة في الدردشة");
        }
      }, function() {
        var frame = d.getElementById("tdAliImgFrame"), box = d.getElementById("tdAliCropBox");
        if (frame && box) {
          var mode = "", startX = 0, startY = 0, startCrop = null;
          box.addEventListener("touchstart", (function(e) {
            e.touches && e.touches[0] && (e.stopPropagation(), onStart(e.touches[0].clientX, e.touches[0].clientY, e.target));
          }), {
            passive: !0
          }), box.addEventListener("touchmove", (function(e) {
            mode && e.touches && e.touches[0] && (e.cancelable && e.preventDefault(), onMove(e.touches[0].clientX, e.touches[0].clientY));
          }), {
            passive: !1
          }), box.addEventListener("touchend", onEnd, {
            passive: !0
          }), box.addEventListener("mousedown", (function(e) {
            e.preventDefault(), onStart(e.clientX, e.clientY, e.target);
          })), d.addEventListener("mousemove", (function(e) {
            mode && onMove(e.clientX, e.clientY);
          })), d.addEventListener("mouseup", onEnd);
        }
        function onStart(cx, cy, target) {
          var h = target && target.getAttribute ? target.getAttribute("data-handle") : "";
          mode = h || "move", startX = cx, startY = cy, startCrop = {
            x: vsState.crop.x,
            y: vsState.crop.y,
            w: vsState.crop.w,
            h: vsState.crop.h
          };
        }
        function onMove(cx, cy) {
          if (mode && startCrop) {
            var rect = frame.getBoundingClientRect(), dx = (cx - startX) / (rect.width || 240), dy = (cy - startY) / (rect.height || 230), c = {
              x: startCrop.x,
              y: startCrop.y,
              w: startCrop.w,
              h: startCrop.h
            };
            if ("move" === mode) c.x = Math.max(0, Math.min(1 - c.w, startCrop.x + dx)), c.y = Math.max(0, Math.min(1 - c.h, startCrop.y + dy)); else {
              if (-1 !== mode.indexOf("e") && (c.w = Math.max(.22, Math.min(1 - c.x, startCrop.w + dx))), 
              -1 !== mode.indexOf("s") && (c.h = Math.max(.22, Math.min(1 - c.y, startCrop.h + dy))), 
              -1 !== mode.indexOf("w")) {
                var nx = Math.max(0, Math.min(startCrop.x + startCrop.w - .22, startCrop.x + dx));
                c.w = startCrop.w + (startCrop.x - nx), c.x = nx;
              }
              if (-1 !== mode.indexOf("n")) {
                var ny = Math.max(0, Math.min(startCrop.y + startCrop.h - .22, startCrop.y + dy));
                c.h = startCrop.h + (startCrop.y - ny), c.y = ny;
              }
            }
            vsState.crop = c, box.style.left = (100 * vsState.crop.x).toFixed(2) + "%", box.style.top = (100 * vsState.crop.y).toFixed(2) + "%", 
            box.style.width = (100 * vsState.crop.w).toFixed(2) + "%", box.style.height = (100 * vsState.crop.h).toFixed(2) + "%";
          }
        }
        function onEnd() {
          mode && (mode = "", runMatch(!0));
        }
      }();
    }(sheet), sheet;
  }
  function closeSheet() {
    vsState.searchToken++;
    var sheet = d.getElementById("tdAliVsSheet");
    sheet && (sheet.style.display = "none"), d.body.style.overflow = "";
  }
  function renderResults() {
    var body = d.getElementById("tdAliResultsBody"), countEl = d.getElementById("tdAliCountText");
    if (body) {
      var list = vsState.ranked.slice();
      "color" === vsState.filter ? (list = list.filter((function(x) {
        return x.hasSig && x.dist < .38;
      }))).length || (list = vsState.ranked.slice(0, 8)) : "shape" === vsState.filter && ((list = list.filter((function(x) {
        return x.hasSig && x.dist < .42;
      }))).length || (list = vsState.ranked.slice(0, 8))), "price_asc" === vsState.sort ? list.sort((function(a, b) {
        return Number(a.prod.priceUsd || 0) * (1 - Number(a.prod.discount || 0) / 100) - Number(b.prod.priceUsd || 0) * (1 - Number(b.prod.discount || 0) / 100);
      })) : "price_desc" === vsState.sort && list.sort((function(a, b) {
        var pa = Number(a.prod.priceUsd || 0) * (1 - Number(a.prod.discount || 0) / 100);
        return Number(b.prod.priceUsd || 0) * (1 - Number(b.prod.discount || 0) / 100) - pa;
      }));
      var picks = list.slice(0, 18);
      if (countEl && (countEl.textContent = picks.length + " نتيجة"), picks.length) {
        var bestDist = vsState.ranked[0] ? vsState.ranked[0].dist : 1, notice = "best" === vsState.sort && bestDist > .38 ? '<div style="margin-bottom:10px;padding:9px 12px;border-radius:12px;background:#fffbeb;border:1px solid #fde68a;color:#92400e;font-size:11.5px;font-weight:800;">💡 لم نجد نفس القطعة بالضبط — إليك أقرب الموديلات في المتجر، أو اطلب توفيرها عبر الدردشة.</div>' : "";
        body.innerHTML = notice + '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">' + picks.map((function(item, i) {
          var p = item.prod, img = item.matchedUrl || p.image || Array.isArray(p.images) && p.images[0] || "", badge = "best" === vsState.sort && item.hasSig && (0 === i || item.dist <= bestDist + .025) && item.dist < .26 ? '<span style="position:absolute;top:7px;right:7px;background:#0f766e;color:#fff;font-size:10px;font-weight:900;padding:2px 8px;border-radius:99px;z-index:2;">الأقرب لصورتك</span>' : "";
          return '<button type="button" data-vs-pid="' + esc(p.id) + '" data-vs-url="' + esc(img) + '" style="background:#fff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;text-align:right;cursor:pointer;display:flex;flex-direction:column;padding:0;box-shadow:0 2px 8px rgba(0,0,0,0.04);"><div style="position:relative;width:100%;height:170px;background:#f1f5f9;">' + badge + '<img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" /></div><div style="padding:8px 9px;width:100%;"><div style="font-size:12px;font-weight:800;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(p.name) + '</div><div class="td-price-main" style="font-size:12.5px;margin-top:3px;">' + esc(function(p) {
            var disc = Number(p.discount || 0), usd = Number(p.priceUsd || 0) * (1 - disc / 100);
            try {
              if ("function" == typeof global.getDisplayPrice) return global.getDisplayPrice(usd, p).primary;
              if ("function" == typeof global.formatPrice) return global.formatPrice(usd, p);
            } catch (_) {}
            return "$" + usd.toFixed(0);
          }(p)) + "</div></div></button>";
        })).join("") + "</div>";
      } else body.innerHTML = '<div style="text-align:center;padding:36px 16px;font-size:12.5px;font-weight:800;color:#64748b;">لا توجد منتجات مطابقة حالياً — اضغط «طلب توفير الموديل» لإرسال الصورة للإدارة.</div>';
    }
  }
  function runMatch(isRefine) {
    if (vsState.imgEl && global.TDVM) {
      var token = ++vsState.searchToken, statusEl = d.getElementById("tdAliStatusText"), prods = global.state && Array.isArray(global.state.products) ? global.state.products.filter(Boolean) : [], t0 = Date.now(), querySig = global.TDVM.extractFromImage(vsState.imgEl, vsState.crop), cachedRanked = global.TDVM.rankCachedSync(querySig, prods), cachedHits = cachedRanked.filter((function(x) {
        return x.hasSig;
      })).length;
      if (isRefine && cachedHits >= Math.min(8, prods.length)) return vsState.ranked = cachedRanked, 
      statusEl && (statusEl.textContent = "✓ تم تحديث النتائج حسب التحديد"), void renderResults();
      cachedHits > 0 && isRefine && (vsState.ranked = cachedRanked, renderResults()), 
      statusEl && (statusEl.textContent = isRefine ? "جارٍ مطابقة الجزء المحدّد..." : "جارٍ فحص اللون والشكل..."), 
      global.TDVM.rankProducts(querySig, prods, {
        concurrency: 10,
        maxWaitMs: 3600,
        onProgress: function(partialRanked, info) {
          if (token === vsState.searchToken && partialRanked && partialRanked.length && (vsState.ranked = partialRanked, 
          renderResults(), info && info.final && statusEl)) {
            var secF = ((Date.now() - t0) / 1e3).toFixed(1);
            statusEl.textContent = "✓ اكتمل فحص كل الألوان (" + secF + " ث)";
          }
        }
      }).then((function(ranked) {
        if (token === vsState.searchToken) {
          vsState.ranked = ranked;
          var sec = ((Date.now() - t0) / 1e3).toFixed(1);
          statusEl && (statusEl.textContent = "✓ النتائج جاهزة خلال " + sec + " ث"), renderResults();
        }
      }));
    }
  }
  function handleSelectedFile(file) {
    if (file) {
      "function" == typeof global.tdCloseFullSearch && global.tdCloseFullSearch(), ensureSheet().style.display = "flex", 
      d.body.style.overflow = "hidden";
      var body = d.getElementById("tdAliResultsBody"), statusEl = d.getElementById("tdAliStatusText");
      statusEl && (statusEl.textContent = "جارٍ تجهيز الصورة..."), body && (body.innerHTML = '<div style="text-align:center;padding:42px 16px;font-size:13px;font-weight:800;color:#0f766e;">⏳ جارٍ تحليل الألوان والقصّة...</div>');
      var reader = new FileReader;
      reader.onload = function(ev) {
        var dataUrl, cb, im, raw = String(ev && ev.target && ev.target.result || "");
        raw && (dataUrl = raw, 640, cb = function(compUrl, loadedImg) {
          vsState.dataUrl = compUrl || raw, vsState.imgEl = loadedImg, vsState.crop = {
            x: .05,
            y: .05,
            w: .9,
            h: .9
          }, vsState.sort = "best", vsState.filter = "all";
          var prevImg = d.getElementById("tdAliPreviewImg");
          prevImg && (prevImg.src = vsState.dataUrl);
          var box = d.getElementById("tdAliCropBox");
          box && (box.style.left = "5%", box.style.top = "5%", box.style.width = "90%", box.style.height = "90%"), 
          function(thumb) {
            if (thumb) {
              var arr = function() {
                try {
                  var a = JSON.parse(localStorage.getItem(VS_HIST_KEY) || "[]");
                  return Array.isArray(a) ? a : [];
                } catch (_) {
                  return [];
                }
              }().filter((function(x) {
                return x !== thumb;
              }));
              arr.unshift(thumb);
              try {
                localStorage.setItem(VS_HIST_KEY, JSON.stringify(arr.slice(0, 6)));
              } catch (_) {}
            }
          }(vsState.dataUrl), runMatch(!1);
        }, (im = new Image).onload = function() {
          var w = im.naturalWidth || im.width || 400, h = im.naturalHeight || im.height || 400;
          (w > 640 || h > 640) && (w >= h ? (h = Math.round(640 * h / w), w = 640) : (w = Math.round(640 * w / h), 
          h = 640));
          var c = d.createElement("canvas");
          c.width = w, c.height = h, c.getContext("2d").drawImage(im, 0, 0, w, h);
          var outUrl = c.toDataURL("image/jpeg", .82), readyImg = new Image;
          readyImg.onload = function() {
            cb(outUrl, readyImg);
          }, readyImg.onerror = function() {
            cb(outUrl, im);
          }, readyImg.src = outUrl;
        }, im.onerror = function() {
          cb(dataUrl, null);
        }, im.src = dataUrl);
      }, reader.readAsDataURL(file);
    }
  }
  function bindFileInput() {
    var inp = d.getElementById("tdVisualFileInp");
    inp && !inp.dataset.tdVsBound && (inp.dataset.tdVsBound = "1", inp.addEventListener("change", (function() {
      var file = inp.files && inp.files[0];
      try {
        inp.value = "";
      } catch (_) {}
      file && handleSelectedFile(file);
    })));
  }
  global.tdOpenVisualSearch = function() {
    bindFileInput();
    var inp = d.getElementById("tdVisualFileInp");
    if (inp) try {
      inp.click();
    } catch (_) {}
  }, global.tdCloseVisualSearch = closeSheet, global.tdCloseVsPage = closeSheet, "loading" === d.readyState ? d.addEventListener("DOMContentLoaded", bindFileInput, {
    once: !0
  }) : bindFileInput();
}("undefined" != typeof window ? window : globalThis), function() {
  "use strict";
  var PHRASES = [ "أساعدك؟ ✨", "تخفيضات جديدة 🏷️", "وصل حديثاً 🆕", "عروض اليوم 🔥", "أرخص المنتجات 💎", "اقترح لي إطلالة 👗" ], FIRST_MS = 6e3, SHOW_MS = 4200, GAP_MS = 24e3, MAX_PER_SESSION = 6, SKEY = "td_aipop_n", idx = 0, pop = null, tShow = 0, tHide = 0, visible = !1, stopped = !1;
  function getCount() {
    try {
      return Number(sessionStorage.getItem(SKEY) || 0);
    } catch (_) {
      return 0;
    }
  }
  function ensure() {
    var wrap = document.getElementById("floatingAiWrap");
    return !!wrap && (pop && wrap.contains(pop) || ((pop = document.createElement("button")).id = "tdAiPop", 
    pop.type = "button", pop.setAttribute("role", "status"), pop.setAttribute("aria-live", "polite"), 
    pop.addEventListener("click", (function(e) {
      e.stopPropagation(), stopAll();
      var txt = pop.getAttribute("data-q") || PHRASES[0];
      try {
        if ("function" == typeof window.openAiAssistModal && window.openAiAssistModal(), 
        txt !== PHRASES[0] && "function" == typeof window.askAiAssistant) {
          var q = txt.replace(/[^\u0600-\u06FF\s]/g, "").trim();
          setTimeout((function() {
            window.askAiAssistant(q);
          }), 150);
        }
      } catch (_) {}
    })), wrap.appendChild(pop)), !0);
  }
  function setWrapOn(on) {
    var w = document.getElementById("floatingAiWrap");
    w && w.classList.toggle("td-aipop-on", !!on);
  }
  function show() {
    if (clearTimeout(tHide), !(stopped || getCount() >= MAX_PER_SESSION)) if (document.hidden || document.body.classList.contains("td-overlay-open") || !ensure()) tHide = setTimeout(show, 5e3); else {
      var txt = PHRASES[idx];
      idx = (idx + 1) % PHRASES.length, pop.textContent = txt, pop.setAttribute("data-q", txt), 
      pop.offsetWidth, pop.classList.add("show"), setWrapOn(!0), visible = !0, function() {
        try {
          sessionStorage.setItem(SKEY, String(getCount() + 1));
        } catch (_) {}
      }(), tShow = setTimeout(hide, SHOW_MS);
    }
  }
  function hide() {
    clearTimeout(tShow), pop && pop.classList.remove("show"), setWrapOn(!1), visible = !1, 
    clearTimeout(tHide), !stopped && getCount() < MAX_PER_SESSION && (tHide = setTimeout(show, GAP_MS));
  }
  function stopAll() {
    stopped = !0, clearTimeout(tShow), clearTimeout(tHide), pop && pop.classList.remove("show"), 
    setWrapOn(!1), visible = !1;
  }
  function start() {
    try {
      !function() {
        if (!document.getElementById("tdAiPopCss")) {
          var s = document.createElement("style");
          s.id = "tdAiPopCss", s.textContent = 'html body #floatingAiWrap{position:fixed!important;left:10px!important;bottom:calc(104px + env(safe-area-inset-bottom,0px))!important;width:48px!important;height:48px!important;display:block!important;margin:0!important;padding:0!important;transform:none!important}html body #floatingAiWrap #openAiAssistBtn{position:absolute!important;left:0!important;bottom:0!important;margin:0!important;transform:none!important}html body #floatingAiWrap #aiPromptBubble{display:none!important}#tdAiPop{position:absolute;left:2px;bottom:calc(100% + 11px);margin:0;padding:6px 12px;border:0;border-radius:14px 14px 14px 4px;white-space:nowrap;max-width:min(190px,calc(100vw - 40px));overflow:hidden;text-overflow:ellipsis;font-family:inherit;font-size:11.5px;font-weight:800;line-height:1.4;letter-spacing:0;color:#0f172a;direction:rtl;cursor:pointer;-webkit-tap-highlight-color:transparent;background:linear-gradient(135deg,#ffffff 0%,#f0fdfa 100%);box-shadow:0 6px 18px rgba(15,23,42,.16),0 0 0 1px rgba(15,118,110,.20);opacity:0;transform:translateY(14px) scale(.82);transform-origin:left bottom;pointer-events:none;will-change:opacity,transform;transition:opacity .28s ease,transform .38s cubic-bezier(.2,1.25,.4,1)}#tdAiPop.show{opacity:1;transform:translateY(0) scale(1);pointer-events:auto;animation:tdAiPopBob 3.2s ease-in-out .45s infinite}#tdAiPop::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.75) 50%,transparent 70%);transform:translateX(-120%)}#tdAiPop.show::after{animation:tdAiPopShine 1.1s ease .5s 1 both}@keyframes tdAiPopBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}@keyframes tdAiPopShine{to{transform:translateX(120%)}}html body #floatingAiWrap.td-aipop-on #openAiAssistBtn{animation:tdAiBtnRing 1.8s ease-out 2}@keyframes tdAiBtnRing{0%{box-shadow:0 0 0 0 rgba(15,118,110,.38)}100%{box-shadow:0 0 0 14px rgba(15,118,110,0)}}html[data-theme="dark"] #tdAiPop{color:#f8fafc;background:linear-gradient(135deg,#1e293b 0%,#0f2f33 100%);box-shadow:0 6px 18px rgba(0,0,0,.5),0 0 0 1px rgba(45,212,191,.35)}body.td-overlay-open #tdAiPop{display:none!important}@media (prefers-reduced-motion:reduce){#tdAiPop,#tdAiPop.show{transition:opacity .15s ease;animation:none!important;transform:none!important}#tdAiPop::after{display:none}html body #floatingAiWrap.td-aipop-on #openAiAssistBtn{animation:none!important}}', 
          document.head.appendChild(s);
        }
      }(), ensure();
      var btn = document.getElementById("openAiAssistBtn");
      btn && btn.addEventListener("click", stopAll, !0);
    } catch (_) {}
    tHide = setTimeout(show, FIRST_MS), document.addEventListener("visibilitychange", (function() {
      document.hidden && visible && hide();
    }));
  }
  "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", start, {
    once: !0
  }) : start();
}();