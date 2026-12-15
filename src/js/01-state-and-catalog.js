// 01: الأداء، الإعدادات، الحالة، العملات، وشبكة المنتجات
// TrendAB v410: أدوات أمان مشتركة لعرض بيانات التاجر والزبون دون حقن HTML/JS
window.__esc = window.__esc || function (v) {
  return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
};
window.__safeId = window.__safeId || function (v) {
  return String(v == null ? "" : v).replace(/[^\w-]/g, "");
};
window.__safeUrl = window.__safeUrl || function (v, fallback) {
  var raw = String(v == null ? "" : v).trim();
  if (!raw) return fallback || "";
  if (/^(?:\.\/|\/|\?|#|img\/|modules\/)/.test(raw) && !/^\/\//.test(raw)) return raw;
  if (/^data:image\/(?:png|jpe?g|webp|gif);base64,/i.test(raw)) return raw;
  try {
    var u = new URL(raw, location.href);
    return ("https:" === u.protocol || "http:" === u.protocol || "blob:" === u.protocol) ? u.href : (fallback || "");
  } catch (_) { return fallback || ""; }
};
window.tdCategoryHasProducts = window.tdCategoryHasProducts || function (cat) {
  var c = String(cat || "").trim();
  if (!c || "الكل" === c) return true;
  var prods = window.state && Array.isArray(window.state.products) ? window.state.products : [];
  // قبل وصول الكتالوج لا نعرض قسمين ثبت فراغهما؛ يظهران تلقائياً عند وصول منتجات مطابقة.
  if (!prods.length) return "رجالي" !== c && "أطفال" !== c && "الأطفال" !== c;
  return prods.some(function (p) {
    if (!p) return false;
    var pc = String(p.category || ""), sub = String(p.subCategory || "");
    if (pc === c || pc.indexOf(c) !== -1) return true;
    if ("إلكترونيات" === c && /إلكترون|الكترون|ساعات/.test(pc + " " + sub)) return true;
    if (("أطفال" === c || "الأطفال" === c) && /أطفال|اطفال|طفل|بناتي|صبياني/.test(pc + " " + sub)) return true;
    return false;
  });
};
window.tdVisibleCategories = window.tdVisibleCategories || function (cats) {
  return (Array.isArray(cats) ? cats : []).filter(function (c) { return window.tdCategoryHasProducts(c); });
};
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
    trust1Sub: "للمحافظات حسب شركة الشحن",
    trust2Title: "سعر نهائي واضح",
    trust2Sub: "والعالمي شامل الجمرك",
    trust3Title: "خدمة مباشرة",
    trust3Sub: "نحن هنا لمساعدتك",
    primaryColor: "#0f766e",
    accentColor: "#0d9488",
    bgColor: "#faf8f5",
    firebaseApiKey: "",
    enableAccounts: true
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
  chipsEl.innerHTML = window.tdVisibleCategories([ "الكل", "نسائي", "رجالي", "أطفال", "ساعات وإلكترونيات" ]).map((c => `<button type="button" data-cat="${window.__esc(c)}" class="cat-chip shrink-0 px-4 py-1.5 rounded-full text-xs font-bold transition ${c === activeCategory ? "bg-stone-900 text-white" : "bg-white border border-stone-200 text-stone-600 hover:bg-stone-100"}">${window.__esc(c)}</button>`)).join(""), 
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
    return `\n          <article class="bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">\n            <div class="relative cursor-pointer product-open" data-id="${window.__esc(p.id)}">\n              <img loading="lazy" decoding="async" src="${window.__esc(window.__safeUrl(p.image))}" alt="${window.__esc(p.name)}" onerror="this.onerror=null;this.src=DEFAULT_PRODUCTS[0].image;" class="w-full aspect-square object-cover bg-stone-100 ${!1 === p.inStock ? "opacity-50" : ""}" />\n              <span class="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-white/90 text-[10px] font-bold text-stone-800 shadow-sm">${window.__esc(p.category)}</span>\n              ${!1 === p.inStock ? '<span class="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[10px] font-extrabold shadow-sm">نفذت الكمية</span>' : ""}\n            </div>\n            <div class="p-3 flex-1 flex flex-col justify-between gap-2">\n              <div>\n                <h3 class="text-xs sm:text-sm font-extrabold text-stone-900 line-clamp-1 cursor-pointer product-open" data-id="${window.__esc(p.id)}">${window.__esc(p.name)}</h3>\n                <div class="mt-1 flex items-end justify-between gap-2">\n                  <div class="leading-tight">\n                    <span class="td-price-main text-sm font-extrabold text-stone-900">${price.primary}</span>\n                    ${price.secondary && price.secondary !== price.oldSyp ? `<span class="block text-[10px] text-stone-500">${price.secondary}</span>` : ""}\n                    ${price.oldSyp ? `<span class="block text-[10px] text-stone-400">${price.oldSyp}</span>` : ""}\n                  </div>\n                </div>\n              </div>\n            </div>\n          </article>\n        `;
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

