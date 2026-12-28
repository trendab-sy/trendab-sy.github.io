/* TrendAB Clean v800 — Event-Driven Storefront (0 MutationObservers, 0 setInterval) */
(function () {
  "use strict";

  var CONFIG = {
    RTDB_STORE: "https://bushra-online-4f2d7-default-rtdb.firebaseio.com/store.json",
    API_BASE: "https://trendab-ai.trendab-store.workers.dev",
    PUSH_BASE: "https://trendab-push.trendab-store.workers.dev",
    WA_NUMBER: "905352939405",
    TURNSTILE_SITEKEY: "0x4AAAAAAG7C_qszMmZpC3ip",
    PLACEHOLDER: "./img/td-ph.svg",
    BANNER_PH: "./img/td-ph-banner.svg",
    KEYS: {
      CACHE: "bushra_cached_cfg_v1",
      CART: "bushra_cart_v1",
      WISH: "bushra_wishlist_v1",
      ORDERS: "td_my_orders_v1",
      CART_EDITED: "td_cart_edited_at",
      CART_CLEARED: "td_cart_cleared_at",
      THEME: "trendab_theme_v1",
      PROFILE: "bushra_cust_profile_v1",
    },
    GOVERNORATES: [
      { name: "حلب", eta: "1-2 يوم" },
      { name: "دمشق", eta: "2-3 أيام" },
      { name: "ريف دمشق", eta: "2-4 أيام" },
      { name: "حمص", eta: "2-3 أيام" },
      { name: "حماة", eta: "2-3 أيام" },
      { name: "اللاذقية", eta: "2-4 أيام" },
      { name: "طرطوس", eta: "2-4 أيام" },
      { name: "إدلب", eta: "1-3 أيام" },
      { name: "درعا", eta: "3-5 أيام" },
      { name: "السويداء", eta: "3-5 أيام" },
      { name: "دير الزور", eta: "3-5 أيام" },
      { name: "الحسكة", eta: "3-5 أيام" },
      { name: "الرقة", eta: "3-5 أيام" },
      { name: "القنيطرة", eta: "3-5 أيام" },
    ],
    CAT_CIRCLES: [
      { id: "all", label: "الكل", img: "./img/cat-all.webp" },
      { id: "deals", label: "التخفيضات", img: "./img/cat-deals.webp" },
      { id: "local", label: "محلي سريع", img: "./img/cat-local.webp" },
      { id: "women", label: "نسائي", img: "./img/cat-women.webp" },
      { id: "men", label: "رجالي", img: "./img/cat-men.webp" },
      { id: "kids", label: "أطفال", img: "./img/cat-kids.webp" },
      { id: "acc", label: "إكسسوارات", img: "./img/cat-acc.webp" },
      { id: "watches", label: "ساعات", img: "./img/cat-watches.webp" },
      { id: "newest", label: "الأحدث", img: "./img/cat-newest.webp" },
    ],
  };

  var COLOR_HEX = {
    "أسود": "#111827", "اسود": "#111827", "أبيض": "#f8fafc", "ابيض": "#f8fafc",
    "أحمر": "#dc2626", "احمر": "#dc2626", "أزرق": "#2563eb", "ازرق": "#2563eb",
    "أخضر": "#16a34a", "اخضر": "#16a34a", "أصفر": "#eab308", "اصفر": "#eab308",
    "برتقالي": "#ea580c", "وردي": "#ec4899", "بنفسجي": "#9333ea", "بني": "#78350f",
    "بيج": "#e7d5b8", "رمادي": "#6b7280", "كحلي": "#1e3a8a", "سماوي": "#38bdf8",
    "خمري": "#881337", "زيتي": "#4d5d2b", "ذهبي": "#d4af37", "فضي": "#cbd5e1",
    "جملي": "#b47c4b",
  };

  var state = {
    store: { products: [], storeConfig: {}, exchangeRate: 155, localExchangeRate: 155 },
    view: "home",
    catFilter: "all",
    sort: "newest",
    searchQ: "",
    gov: "حلب",
    heroIdx: 0,
    heroTimer: null,
    cart: [],
    wish: [],
    orders: [],
    activeProd: null,
    selSize: "",
    selColor: "",
    selQty: 1,
    selImg: "",
    aiMsgs: [
      { role: "bot", text: "أهلاً بك في TrendAB. اسألني عن أي منتج أو مقاس أو توصيل داخل سوريا، وسأرد عليك بالليرة السورية مباشرة." },
    ],
    loading: true,
    error: "",
    tsToken: "",
    tsWidgetId: null,
  };

  /* ---------- Utilities ---------- */
  function $(id) { return document.getElementById(id); }

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function loadJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) { return fallback; }
  }

  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  function toast(msg) {
    var old = $("tdToast");
    if (old) old.remove();
    var el = document.createElement("div");
    el.id = "tdToast";
    el.className = "toast";
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.remove(); }, 2200);
  }

  function normalizeProducts(raw) {
    if (!raw) return [];
    var list = Array.isArray(raw)
      ? raw
      : Object.keys(raw).map(function (k) {
          var item = raw[k];
          if (item && typeof item === "object" && !item.id) item = Object.assign({ id: k }, item);
          return item;
        });
    return list.filter(function (p) { return p && typeof p === "object" && p.inStock !== false && p.hidden !== true; });
  }

  function prodImages(p) {
    var arr = [];
    if (Array.isArray(p.images)) arr = p.images.filter(Boolean);
    if (p.image && arr.indexOf(p.image) === -1) arr.unshift(p.image);
    if (p.img && arr.indexOf(p.img) === -1) arr.unshift(p.img);
    return arr.length ? arr : [CONFIG.PLACEHOLDER];
  }

  function prodTitle(p) { return String(p.name || p.title || "منتج"); }
  function prodCat(p) { return String(p.category || p.cat || ""); }

  function matchCat(p, filter) {
    if (!filter || filter === "all") return true;
    var pr = window.TDPricing.computePrice(p, state.store);
    var cat = prodCat(p).toLowerCase();
    var extra = Array.isArray(p.categories) ? p.categories.join(" ").toLowerCase() : "";
    var all = cat + " " + extra;
    if (filter === "deals") return pr.discPct > 0;
    if (filter === "local") return !pr.isGlobal;
    if (filter === "global") return pr.isGlobal;
    if (filter === "newest") return true;
    if (filter === "women") return /نسائ|فستان|بنات|حريم|women/.test(all);
    if (filter === "men") return /رجال|شباب|قميص رجال|men/.test(all);
    if (filter === "kids") return /أطفال|اطفال|ولاد|بنوت|صبي|kids/.test(all);
    if (filter === "acc") return /إكسسوار|اكسسوار|حقيب|شنط|نظار|مجوه|عطر|acc/.test(all);
    if (filter === "watches") return /ساع|إلكترون|الكترون|سماع|شاحن|watch|tech/.test(all);
    return all.indexOf(filter.toLowerCase()) !== -1;
  }

  function sortProducts(list, mode) {
    var copy = list.slice();
    if (mode === "price_asc") {
      copy.sort(function (a, b) { return window.TDPricing.computePrice(a, state.store).nowSyp - window.TDPricing.computePrice(b, state.store).nowSyp; });
    } else if (mode === "price_desc") {
      copy.sort(function (a, b) { return window.TDPricing.computePrice(b, state.store).nowSyp - window.TDPricing.computePrice(a, state.store).nowSyp; });
    } else if (mode === "discount") {
      copy.sort(function (a, b) { return window.TDPricing.computePrice(b, state.store).discPct - window.TDPricing.computePrice(a, state.store).discPct; });
    } else {
      copy.sort(function (a, b) { return Number(b.createdAt || b.updatedAt || 0) - Number(a.createdAt || a.updatedAt || 0); });
    }
    return copy;
  }

  /* ---------- Cart & Wishlist ---------- */
  function saveCart() {
    saveJson(CONFIG.KEYS.CART, state.cart);
    try { localStorage.setItem(CONFIG.KEYS.CART_EDITED, String(Date.now())); } catch (_) {}
    updateBadges();
  }

  function addToCart(prod, size, color, qty) {
    var q = Math.max(1, Number(qty) || 1);
    var sz = String(size || "").trim();
    var cl = String(color || "").trim();
    var id = String(prod.id || prod.code || prodTitle(prod));
    var pr = window.TDPricing.computePrice(prod, state.store);
    var img = (prod.colorImages && cl && prod.colorImages[cl]) || prodImages(prod)[0];

    var found = state.cart.find(function (it) {
      return String(it.id) === id && String(it.size || "") === sz && String(it.color || "") === cl;
    });
    if (found) {
      found.qty = (Number(found.qty) || 1) + q;
      found.priceSyp = pr.nowSyp;
      found.oldSyp = pr.oldSyp;
      found.discPct = pr.discPct;
    } else {
      state.cart.push({
        id: id,
        code: prod.code || "",
        name: prodTitle(prod),
        image: img,
        size: sz,
        color: cl,
        qty: q,
        isGlobal: pr.isGlobal,
        priceSyp: pr.nowSyp,
        oldSyp: pr.oldSyp,
        discPct: pr.discPct,
      });
    }
    saveCart();
    toast("أُضيف إلى السلة (" + q + ")");
  }

  function toggleWish(prodId) {
    var id = String(prodId);
    var i = state.wish.indexOf(id);
    if (i === -1) { state.wish.push(id); toast("أُضيف إلى المفضلة"); }
    else { state.wish.splice(i, 1); toast("أُزيل من المفضلة"); }
    saveJson(CONFIG.KEYS.WISH, state.wish);
    updateBadges();
  }

  function updateBadges() {
    var totalQty = state.cart.reduce(function (s, it) { return s + (Number(it.qty) || 1); }, 0);
    document.querySelectorAll("[data-cart-badge]").forEach(function (el) {
      el.textContent = totalQty > 0 ? String(totalQty) : "";
      el.classList.toggle("hidden", totalQty <= 0);
    });
    document.querySelectorAll("[data-wish-badge]").forEach(function (el) {
      el.textContent = state.wish.length > 0 ? String(state.wish.length) : "";
      el.classList.toggle("hidden", state.wish.length <= 0);
    });
  }

  /* ---------- Rendering Helpers ---------- */
  function renderCard(p) {
    var pr = window.TDPricing.computePrice(p, state.store);
    var id = esc(p.id || "");
    var isFav = state.wish.indexOf(String(p.id || "")) !== -1;
    var img = esc(prodImages(p)[0]);
    var discHtml = pr.discPct > 0 ? '<span class="p-disc-badge">-' + pr.discPct + "%</span>" : "";
    var oldHtml = pr.oldSyp > 0 ? '<span class="p-price-old">' + esc(window.TDPricing.formatSyp(pr.oldSyp)) + "</span>" : "";
    var pillCls = pr.isGlobal ? "global" : "local";
    var pillTxt = pr.isGlobal ? "عالمي" : "محلي";
    return (
      '<article class="p-card" data-open-prod="' + id + '">' +
        '<div class="p-card-img">' +
          '<img src="' + img + '" alt="' + esc(prodTitle(p)) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + CONFIG.PLACEHOLDER + '\'">' +
          discHtml +
          '<button type="button" class="p-fav-btn' + (isFav ? " active" : "") + '" data-wish="' + id + '" aria-label="مفضلة">' + (isFav ? "♥" : "♡") + "</button>" +
        "</div>" +
        '<div class="p-card-body">' +
          '<h3 class="p-title">' + esc(prodTitle(p)) + "</h3>" +
          '<div class="p-price-row">' +
            '<span class="p-price-now' + (pr.discPct > 0 ? " disc" : "") + '">' + esc(window.TDPricing.formatSyp(pr.nowSyp)) + "</span>" +
            oldHtml +
          "</div>" +
          '<span class="origin-pill ' + pillCls + '">' + pillTxt + "</span>" +
        "</div>" +
      "</article>"
    );
  }

  function renderSection(title, list, filterKey, isDeals) {
    if (!list.length) return "";
    return (
      '<section class="sec-block">' +
        '<div class="sec-head">' +
          "<h2>" + (isDeals ? '<span class="dot-red"></span>' : "") + esc(title) + "</h2>" +
          '<button type="button" class="sec-more" data-go-cat="' + esc(filterKey) + '">عرض الكل ›</button>' +
        "</div>" +
        '<div class="prod-rail">' + list.slice(0, 12).map(renderCard).join("") + "</div>" +
      "</section>"
    );
  }

  function getBanners() {
    var sc = state.store.storeConfig || {};
    var arr = Array.isArray(sc.banners) ? sc.banners : Array.isArray(sc.heroSlides) ? sc.heroSlides : [];
    var clean = arr.filter(function (b) { return b && (b.image || b.img || b.url); });
    if (clean.length) return clean;
    return [
      { title: "أناقتك تبدأ من تريند أب", sub: "أزياء محلية وتواصي عالمية بأسعار الليرة السورية", image: "" },
    ];
  }

  /* ---------- Views ---------- */
  function renderHome() {
    var products = state.store.products || [];
    var govObj = CONFIG.GOVERNORATES.find(function (g) { return g.name === state.gov; }) || CONFIG.GOVERNORATES[0];
    var banners = getBanners();

    var heroHtml =
      '<div class="hero" id="tdHero">' +
        banners.map(function (b, i) {
          var imgUrl = b.image || b.img || "";
          return (
            '<div class="hero-slide' + (i === state.heroIdx % banners.length ? " active" : "") + '">' +
              (imgUrl ? '<img src="' + esc(imgUrl) + '" alt="' + esc(b.title || "TrendAB") + '" onerror="this.onerror=null;this.src=\'' + CONFIG.BANNER_PH + '\'">' : "") +
              '<div class="hero-overlay"><h2>' + esc(b.title || "TrendAB") + "</h2><p>" + esc(b.sub || b.subtitle || "توصيل لجميع المحافظات السورية") + "</p></div>" +
            "</div>"
          );
        }).join("") +
        (banners.length > 1
          ? '<div class="hero-dots">' + banners.map(function (_, i) { return '<button type="button" class="hero-dot' + (i === state.heroIdx % banners.length ? " active" : "") + '" data-hero-dot="' + i + '" aria-label="شريحة ' + (i + 1) + '"></button>'; }).join("") + "</div>"
          : "") +
      "</div>";

    var appBanner =
      '<div class="app-banner">' +
        '<div><strong>حمّل تطبيق TrendAB</strong><span>تصفح أسرع وإشعارات العروض الفورية</span></div>' +
        '<a class="apk-link" href="' + CONFIG.PUSH_BASE + '/TrendAB.apk" target="_blank" rel="noopener">تحميل</a>' +
      "</div>";

    var etaBar =
      '<div class="eta-bar">' +
        '<label>التوصيل إلى: <select id="tdGovSel">' +
          CONFIG.GOVERNORATES.map(function (g) { return '<option value="' + esc(g.name) + '"' + (g.name === state.gov ? " selected" : "") + ">" + esc(g.name) + "</option>"; }).join("") +
        "</select></label>" +
        '<span class="eta-label">محلي: ' + esc(govObj.eta) + "</span>" +
      "</div>";

    var circlesHtml =
      '<div class="cat-circles">' +
        CONFIG.CAT_CIRCLES.map(function (c) {
          return '<button type="button" class="cat-circle" data-go-cat="' + c.id + '"><img src="' + c.img + '" alt="' + c.label + '" loading="lazy"><span>' + c.label + "</span></button>";
        }).join("") +
      "</div>";

    if (state.loading && !products.length) {
      return appBanner + etaBar + heroHtml + circlesHtml +
        '<div class="skel-grid">' + '<div class="skel-card"></div>'.repeat(6) + "</div>";
    }

    if (!products.length) {
      return appBanner + etaBar + heroHtml + circlesHtml +
        '<div class="empty-box"><h3>تعذّر تحميل المنتجات حالياً</h3><p>' + esc(state.error || "تأكد من الاتصال بالإنترنت وحاول مرة أخرى.") + '</p><button type="button" class="btn-primary" id="tdRetryBtn">إعادة المحاولة</button></div>';
    }

    var deals = sortProducts(products.filter(function (p) { return matchCat(p, "deals"); }), "discount");
    var local = products.filter(function (p) { return matchCat(p, "local"); });
    var global = products.filter(function (p) { return matchCat(p, "global"); });
    var women = products.filter(function (p) { return matchCat(p, "women"); });
    var men = products.filter(function (p) { return matchCat(p, "men"); });
    var kids = products.filter(function (p) { return matchCat(p, "kids"); });
    var acc = products.filter(function (p) { return matchCat(p, "acc"); });
    var watches = products.filter(function (p) { return matchCat(p, "watches"); });

    return (
      appBanner + etaBar + heroHtml + circlesHtml +
      renderSection("أقوى التخفيضات", deals, "deals", true) +
      renderSection("محلي سريع", local, "local", false) +
      renderSection("نسائي", women, "women", false) +
      renderSection("رجالي", men, "men", false) +
      renderSection("أطفال", kids, "kids", false) +
      renderSection("إكسسوارات", acc, "acc", false) +
      renderSection("ساعات وإلكترونيات", watches, "watches", false) +
      renderSection("عالمي وتواصي", global, "global", false)
    );
  }

  function renderCatalog() {
    var products = state.store.products || [];
    var q = state.searchQ.trim().toLowerCase();
    var filtered = products.filter(function (p) {
      if (!matchCat(p, state.catFilter)) return false;
      if (!q) return true;
      var hay = (prodTitle(p) + " " + prodCat(p) + " " + (p.code || "") + " " + (p.id || "") + " " + (p.description || "")).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    filtered = sortProducts(filtered, state.sort);

    var chips = CONFIG.CAT_CIRCLES.map(function (c) {
      return '<button type="button" class="chip' + (state.catFilter === c.id ? " active" : "") + '" data-cat-chip="' + c.id + '">' + c.label + "</button>";
    }).join("") + '<button type="button" class="chip' + (state.catFilter === "global" ? " active" : "") + '" data-cat-chip="global">عالمي وتواصي</button>';

    return (
      '<div class="chips-row">' + chips + "</div>" +
      '<div class="toolbar">' +
        '<span style="font-size:12.5px;font-weight:800;color:var(--muted)">' + filtered.length + " منتج</span>" +
        '<select id="tdSortSel">' +
          '<option value="newest"' + (state.sort === "newest" ? " selected" : "") + ">الأحدث</option>" +
          '<option value="discount"' + (state.sort === "discount" ? " selected" : "") + ">أعلى خصم</option>" +
          '<option value="price_asc"' + (state.sort === "price_asc" ? " selected" : "") + ">الأقل سعراً</option>" +
          '<option value="price_desc"' + (state.sort === "price_desc" ? " selected" : "") + ">الأعلى سعراً</option>" +
        "</select>" +
      "</div>" +
      (filtered.length
        ? '<div class="prod-grid">' + filtered.map(renderCard).join("") + "</div>"
        : '<div class="empty-box"><h3>لا توجد منتجات مطابقة</h3><p>جرّب قسماً آخر أو كلمة بحث أبسط.</p></div>')
    );
  }

  function renderWishlist() {
    var favs = (state.store.products || []).filter(function (p) { return state.wish.indexOf(String(p.id || "")) !== -1; });
    if (!favs.length) {
      return '<div class="empty-box"><h3>قائمة المفضلة فارغة</h3><p>اضغط على أيقونة القلب لحفظ القطع التي تعجبك.</p><button type="button" class="btn-primary" data-nav="home">تصفّح المتجر</button></div>';
    }
    return '<h2 style="margin:4px 0 12px;font-size:17px;font-weight:900">المفضلة (' + favs.length + ')</h2><div class="prod-grid">' + favs.map(renderCard).join("") + "</div>";
  }

  function renderCart() {
    if (!state.cart.length) {
      return '<div class="empty-box"><h3>سلتك فارغة</h3><p>أضف منتجات من المتجر للبدء بإتمام الطلب.</p><button type="button" class="btn-primary" data-nav="home">ابدأ التسوق</button></div>';
    }
    var localTotal = 0;
    var globalTotal = 0;
    var rows = state.cart.map(function (it, idx) {
      var q = Number(it.qty) || 1;
      var lineNow = (Number(it.priceSyp) || 0) * q;
      if (it.isGlobal) globalTotal += lineNow;
      else localTotal += lineNow;
      var meta = [it.size ? "المقاس: " + it.size : "", it.color ? "اللون: " + it.color : "", it.isGlobal ? "عالمي" : "محلي"].filter(Boolean).join(" · ");
      return (
        '<div class="cart-item">' +
          '<img src="' + esc(it.image || CONFIG.PLACEHOLDER) + '" alt="' + esc(it.name) + '" onerror="this.onerror=null;this.src=\'' + CONFIG.PLACEHOLDER + '\'">' +
          '<div class="cart-item-info">' +
            "<h4>" + esc(it.name) + "</h4>" +
            '<div class="cart-meta">' + esc(meta) + "</div>" +
            '<div class="p-price-row">' +
              '<span class="p-price-now' + (it.discPct > 0 ? " disc" : "") + '">' + esc(window.TDPricing.formatSyp(lineNow)) + "</span>" +
              (it.oldSyp > 0 ? '<span class="p-price-old">' + esc(window.TDPricing.formatSyp(it.oldSyp * q)) + "</span>" : "") +
              (it.discPct > 0 ? '<span class="pm-disc-pill">-' + it.discPct + "%</span>" : "") +
            "</div>" +
            '<div class="qty-row" style="margin-top:8px">' +
              '<button type="button" class="qty-btn" data-cart-dec="' + idx + '">-</button>' +
              '<span class="qty-val">' + q + "</span>" +
              '<button type="button" class="qty-btn" data-cart-inc="' + idx + '">+</button>' +
              '<button type="button" class="btn-secondary" style="margin-inline-start:auto;min-height:34px;padding:0 10px;font-size:12px" data-cart-del="' + idx + '">حذف</button>' +
            "</div>" +
          "</div>" +
        "</div>"
      );
    }).join("");

    var grand = localTotal + globalTotal;
    var prof = loadJson(CONFIG.KEYS.PROFILE, {});

    return (
      '<h2 style="margin:4px 0 12px;font-size:17px;font-weight:900">السلة</h2>' +
      rows +
      '<div class="cart-summary">' +
        (localTotal > 0 ? '<div class="sum-row"><span>المنتجات المحلية</span><strong>' + esc(window.TDPricing.formatSyp(localTotal)) + "</strong></div>" : "") +
        (globalTotal > 0 ? '<div class="sum-row"><span>العالمي والتواصي (واصل حلب)</span><strong>' + esc(window.TDPricing.formatSyp(globalTotal)) + "</strong></div>" : "") +
        '<div class="sum-row total"><span>الإجمالي</span><span>' + esc(window.TDPricing.formatSyp(grand)) + "</span></div>" +
        '<p style="margin:8px 0 0;font-size:11.5px;color:var(--muted)">الأسعار بالليرة السورية (ل.س) حصراً · أجور الشحن الداخلي تُحدَّد حسب المحافظة قبل التثبيت · لا يوجد استبدال أو إرجاع لتغيير الرغبة.</p>' +
      "</div>" +
      '<form id="tdCheckoutForm" class="cart-summary" style="margin-top:14px">' +
        '<h3 style="margin:0 0 12px;font-size:15px;font-weight:900">بيانات المستلم وإرسال الطلب</h3>' +
        '<div class="field"><label>الاسم الكامل</label><input id="coName" required value="' + esc(prof.name || "") + '" placeholder="الاسم والكنية"></div>' +
        '<div class="field"><label>رقم الهاتف (واتساب)</label><input id="coPhone" required type="tel" value="' + esc(prof.phone || "") + '" placeholder="09xxxxxxxx"></div>' +
        '<div class="field"><label>المحافظة</label><select id="coGov">' +
          CONFIG.GOVERNORATES.map(function (g) { return '<option value="' + esc(g.name) + '"' + (g.name === (prof.gov || state.gov) ? " selected" : "") + ">" + esc(g.name) + "</option>"; }).join("") +
        "</select></div>" +
        '<div class="field"><label>العنوان التفصيلي</label><textarea id="coAddr" rows="2" required placeholder="المنطقة / الشارع / علامة مميزة">' + esc(prof.address || "") + "</textarea></div>" +
        '<div class="field"><label>ملاحظات (اختياري)</label><input id="coNotes" placeholder="أي تفاصيل إضافية"></div>' +
        '<div id="tdTurnstileSlot" style="margin:8px 0"></div>' +
        '<div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;font-size:12px;color:var(--muted)"><img src="./img/shamcash-logo.jpg" alt="ShamCash" style="width:28px;height:28px;border-radius:6px;object-fit:cover"><span>دفع آمن ومرن (التفاصيل تُثبّت عند تأكيد الطلب)</span></div>' +
        '<button type="submit" class="btn-primary" style="width:100%" id="coSubmitBtn">تأكيد وإرسال الطلب</button>' +
      "</form>"
    );
  }

  function renderAccount() {
    var list = state.orders || [];
    return (
      '<h2 style="margin:4px 0 12px;font-size:17px;font-weight:900">حسابي وطلباتي</h2>' +
      '<form id="tdTrackForm" class="cart-summary" style="margin-bottom:14px">' +
        '<h3 style="margin:0 0 8px;font-size:14.5px;font-weight:900">تتبّع طلب برقم الطلب</h3>' +
        '<div style="display:flex;gap:8px"><input id="trOrderId" placeholder="ORD-..." style="flex:1;padding:9px 12px;border-radius:10px;border:1px solid var(--line);background:var(--surface-2)"><button type="submit" class="btn-secondary">فحص</button></div>' +
        '<div id="trResult" style="margin-top:8px;font-size:12.5px"></div>' +
      "</form>" +
      (list.length
        ? list.map(function (o) {
            return '<div class="order-card"><h4>طلب: ' + esc(o.id || o.orderId || "—") + "</h4><p>الإجمالي: " + esc(window.TDPricing.formatSyp(o.totalSyp || 0)) + "</p><p>الحالة: " + esc(o.status || "قيد المراجعة") + "</p></div>";
          }).join("")
        : '<div class="empty-box"><h3>لا توجد طلبات محفوظة</h3><p>عند إرسال أي طلب سيظهر رقمه وحالته هنا.</p></div>') +
      '<div class="cart-summary" style="margin-top:14px">' +
        '<a class="btn-secondary" style="width:100%;margin-bottom:8px" href="https://wa.me/' + CONFIG.WA_NUMBER + '" target="_blank" rel="noopener">تواصل عبر واتساب (+90 535 293 9405)</a>' +
        '<button type="button" class="btn-primary" style="width:100%" data-open-ai="1">اسأل تريند (المساعد الذكي)</button>' +
      "</div>"
    );
  }

  /* ---------- Main Render ---------- */
  function render() {
    var root = $("appMain");
    if (!root) return;
    if (state.view === "home") root.innerHTML = renderHome();
    else if (state.view === "catalog" || state.view === "search") root.innerHTML = renderCatalog();
    else if (state.view === "wishlist") root.innerHTML = renderWishlist();
    else if (state.view === "cart") { root.innerHTML = renderCart(); mountTurnstile(); }
    else if (state.view === "account") root.innerHTML = renderAccount();

    document.querySelectorAll(".nav-item").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-nav") === (state.view === "search" ? "catalog" : state.view));
    });
    updateBadges();
  }

  /* ---------- Product Modal ---------- */
  function openProduct(id) {
    var p = (state.store.products || []).find(function (x) { return String(x.id) === String(id); });
    if (!p) return;
    state.activeProd = p;
    var imgs = prodImages(p);
    var sizes = Array.isArray(p.sizes) ? p.sizes.filter(Boolean) : [];
    var colors = Array.isArray(p.colors) ? p.colors.filter(Boolean) : [];
    state.selImg = imgs[0];
    state.selSize = sizes.length === 1 ? sizes[0] : "";
    state.selColor = colors.length === 1 ? colors[0] : "";
    state.selQty = 1;
    renderProductModal();
    $("productModal").classList.remove("hidden");
    try { history.replaceState(null, "", "?p=" + encodeURIComponent(String(p.id))); } catch (_) {}
  }

  function closeProduct() {
    $("productModal").classList.add("hidden");
    state.activeProd = null;
    try { history.replaceState(null, "", location.pathname); } catch (_) {}
  }

  function renderProductModal() {
    var p = state.activeProd;
    if (!p) return;
    var pr = window.TDPricing.computePrice(p, state.store);
    var imgs = prodImages(p);
    var sizes = Array.isArray(p.sizes) ? p.sizes.filter(Boolean) : [];
    var colors = Array.isArray(p.colors) ? p.colors.filter(Boolean) : [];

    $("pmTitle").textContent = prodTitle(p);
    $("pmBody").innerHTML =
      '<img id="pmMainImg" class="gallery-main" src="' + esc(state.selImg) + '" alt="' + esc(prodTitle(p)) + '" onerror="this.onerror=null;this.src=\'' + CONFIG.PLACEHOLDER + '\'">' +
      (imgs.length > 1
        ? '<div class="gallery-thumbs">' + imgs.map(function (u) { return '<button type="button" class="' + (u === state.selImg ? "active" : "") + '" data-pm-img="' + esc(u) + '"><img src="' + esc(u) + '" alt=""></button>'; }).join("") + "</div>"
        : "") +
      '<div class="pm-price-box">' +
        '<span class="pm-price-now' + (pr.discPct > 0 ? " disc" : "") + '">' + esc(window.TDPricing.formatSyp(pr.nowSyp)) + "</span>" +
        (pr.discPct > 0 ? '<span class="pm-disc-pill">-' + pr.discPct + "%</span>" : "") +
        (pr.oldSyp > 0 ? '<span class="pm-price-old">' + esc(window.TDPricing.formatSyp(pr.oldSyp)) + "</span>" : "") +
      "</div>" +
      '<div class="pm-old-lira">' + esc(window.TDPricing.formatOldLira(pr.nowSyp)) + "</div>" +
      '<div class="pm-info-strip">' +
        '<span class="origin-pill ' + (pr.isGlobal ? "global" : "local") + '">' + (pr.isGlobal ? "عالمي وتواصي" : "محلي سريع") + "</span>" +
        "<span>دفع آمن ومرن</span>" +
        "<span>توصيل لجميع المحافظات</span>" +
      "</div>" +
      (sizes.length
        ? '<span class="pm-label">اختر المقاس:</span><div class="size-chips">' +
          sizes.map(function (s) { return '<button type="button" class="size-chip' + (state.selSize === s ? " active" : "") + '" data-pm-size="' + esc(s) + '">' + esc(s) + "</button>"; }).join("") +
          "</div>"
        : "") +
      (colors.length
        ? '<span class="pm-label">اختر اللون:</span><div class="color-swatches">' +
          colors.map(function (c) {
            var ci = p.colorImages && p.colorImages[c];
            var hex = COLOR_HEX[c] || "#94a3b8";
            return '<button type="button" class="color-swatch' + (state.selColor === c ? " active" : "") + '" data-pm-color="' + esc(c) + '" aria-label="' + esc(c) + '">' +
              (ci ? '<img src="' + esc(ci) + '" alt="' + esc(c) + '">' : '<div class="sw-dot" style="background:' + hex + '"></div>') +
              "<span>" + esc(c) + "</span></button>";
          }).join("") +
          "</div>"
        : "") +
      '<div class="qty-row">' +
        '<span class="pm-label" style="margin:0">الكمية:</span>' +
        '<button type="button" class="qty-btn" id="pmQtyDec">-</button>' +
        '<span class="qty-val" id="pmQtyVal">' + state.selQty + "</span>" +
        '<button type="button" class="qty-btn" id="pmQtyInc">+</button>' +
      "</div>" +
      (p.description ? '<div class="pm-desc">' + esc(p.description) + "</div>" : "");

    $("pmPriceFooter").textContent = window.TDPricing.formatSyp(pr.nowSyp * state.selQty);
  }

  /* ---------- AI Modal ---------- */
  function openAi() {
    renderAi();
    $("aiModal").classList.remove("hidden");
  }

  function renderAi() {
    var box = $("aiMessages");
    if (!box) return;
    box.innerHTML = state.aiMsgs.map(function (m) {
      return '<div class="ai-msg ' + m.role + '">' + esc(m.text) + "</div>";
    }).join("");
    box.scrollTop = box.scrollHeight;
  }

  function sendAi(text) {
    var msg = String(text || "").trim();
    if (!msg) return;
    state.aiMsgs.push({ role: "user", text: msg });
    state.aiMsgs.push({ role: "bot", text: "جارٍ التفكير..." });
    renderAi();
    fetch(CONFIG.API_BASE + "/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg, history: state.aiMsgs.slice(-6) }),
    })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        state.aiMsgs.pop();
        state.aiMsgs.push({ role: "bot", text: d.reply || d.message || "تواصل معنا عبر واتساب +90 535 293 9405 للمساعدة الفورية." });
        renderAi();
      })
      .catch(function () {
        state.aiMsgs.pop();
        state.aiMsgs.push({ role: "bot", text: "تعذّر الاتصال بالمساعد الآن. يمكنك مراسلتنا مباشرة على واتساب +90 535 293 9405." });
        renderAi();
      });
  }

  /* ---------- Turnstile & Checkout ---------- */
  function mountTurnstile() {
    var slot = $("tdTurnstileSlot");
    if (!slot || !window.turnstile) return;
    slot.innerHTML = "";
    state.tsToken = "";
    try {
      state.tsWidgetId = window.turnstile.render(slot, {
        sitekey: CONFIG.TURNSTILE_SITEKEY,
        callback: function (tok) { state.tsToken = tok; },
      });
    } catch (_) {}
  }

  function submitOrder(e) {
    e.preventDefault();
    var btn = $("coSubmitBtn");
    var name = $("coName").value.trim();
    var phone = $("coPhone").value.trim();
    var gov = $("coGov").value;
    var address = $("coAddr").value.trim();
    var notes = $("coNotes").value.trim();
    if (!name || !phone || !address) { toast("أكمل الاسم والهاتف والعنوان"); return; }

    saveJson(CONFIG.KEYS.PROFILE, { name: name, phone: phone, gov: gov, address: address });
    var totalSyp = state.cart.reduce(function (s, it) { return s + (Number(it.priceSyp) || 0) * (Number(it.qty) || 1); }, 0);
    var payload = {
      name: name,
      phone: phone,
      governorate: gov,
      address: address,
      notes: notes,
      items: state.cart,
      totalSyp: totalSyp,
      turnstileToken: state.tsToken || "",
    };

    if (btn) { btn.disabled = true; btn.textContent = "جارٍ الإرسال..."; }

    fetch(CONFIG.API_BASE + "/api/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); })
      .then(function (res) {
        if (!res.ok) throw new Error((res.data && res.data.error) || "فشل إرسال الطلب");
        var orderId = (res.data && (res.data.orderId || res.data.id)) || ("ORD-" + Date.now().toString(36).toUpperCase());
        state.orders.unshift({ id: orderId, totalSyp: totalSyp, status: "قيد المراجعة", createdAt: Date.now(), phone: phone });
        saveJson(CONFIG.KEYS.ORDERS, state.orders);
        state.cart = [];
        try { localStorage.setItem(CONFIG.KEYS.CART_CLEARED, String(Date.now())); } catch (_) {}
        saveCart();
        toast("تم استلام طلبك بنجاح: " + orderId);
        state.view = "account";
        render();
      })
      .catch(function () {
        var waLines = ["طلب جديد من TrendAB:", "الاسم: " + name, "الهاتف: " + phone, "المحافظة: " + gov, "العنوان: " + address];
        state.cart.forEach(function (it) {
          waLines.push("- " + it.name + " ×" + it.qty + (it.size ? " | مقاس " + it.size : "") + (it.color ? " | لون " + it.color : "") + " = " + window.TDPricing.formatSyp(it.priceSyp * it.qty));
        });
        waLines.push("الإجمالي: " + window.TDPricing.formatSyp(totalSyp));
        window.open("https://wa.me/" + CONFIG.WA_NUMBER + "?text=" + encodeURIComponent(waLines.join("\n")), "_blank", "noopener");
        toast("تم تجهيز الطلب عبر واتساب");
        if (btn) { btn.disabled = false; btn.textContent = "تأكيد وإرسال الطلب"; }
      });
  }

  function trackOrder(e) {
    e.preventDefault();
    var id = ($("trOrderId").value || "").trim().toUpperCase();
    var out = $("trResult");
    if (!id) return;
    out.textContent = "جارٍ البحث...";
    fetch(CONFIG.API_BASE + "/api/order-status", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId: id }),
    })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        out.textContent = d && d.status ? ("حالة الطلب " + id + ": " + d.status) : "لم يتم العثور على الطلب.";
      })
      .catch(function () { out.textContent = "تعذّر فحص الحالة حالياً."; });
  }

  /* ---------- Store Data Loader ---------- */
  function fetchStore() {
    state.loading = true;
    state.error = "";
    render();
    fetch(CONFIG.RTDB_STORE, { cache: "no-store" })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (data) {
        if (!data || typeof data !== "object") throw new Error("بيانات غير صالحة");
        state.store = {
          products: normalizeProducts(data.products),
          storeConfig: data.storeConfig || {},
          exchangeRate: Number(data.exchangeRate) || 155,
          localExchangeRate: Number(data.localExchangeRate) || Number(data.exchangeRate) || 155,
          whatsappNumber: data.whatsappNumber || CONFIG.WA_NUMBER,
          facebookUrl: data.facebookUrl || "",
          updatedAt: data.updatedAt || Date.now(),
        };
        saveJson(CONFIG.KEYS.CACHE, state.store);
        state.loading = false;
        render();
        handleDeepLink();
      })
      .catch(function (err) {
        state.loading = false;
        state.error = "خطأ في جلب البيانات (" + err.message + ")";
        render();
      });
  }

  function handleDeepLink() {
    var sp = new URLSearchParams(location.search);
    var pId = sp.get("p");
    if (!pId && location.pathname.indexOf("/p/") === 0) pId = decodeURIComponent(location.pathname.slice(3).split("/")[0]);
    if (!pId && location.hash.indexOf("#/product/") === 0) pId = decodeURIComponent(location.hash.slice(10));
    if (pId) { openProduct(pId); return; }

    var q = sp.get("q");
    if (q) { state.searchQ = q; state.view = "search"; $("tdSearchInput").value = q; render(); }
  }

  /* ---------- Event Delegation (Single Listener!) ---------- */
  function bindEvents() {
    document.addEventListener("click", function (e) {
      var t = e.target;

      var wishBtn = t.closest("[data-wish]");
      if (wishBtn) {
        e.stopPropagation();
        toggleWish(wishBtn.getAttribute("data-wish"));
        var id = wishBtn.getAttribute("data-wish");
        var active = state.wish.indexOf(String(id)) !== -1;
        wishBtn.classList.toggle("active", active);
        wishBtn.textContent = active ? "♥" : "♡";
        return;
      }

      var prodCard = t.closest("[data-open-prod]");
      if (prodCard) { openProduct(prodCard.getAttribute("data-open-prod")); return; }

      var navBtn = t.closest("[data-nav]");
      if (navBtn) {
        var next = navBtn.getAttribute("data-nav");
        state.view = next;
        render();
        window.scrollTo({ top: 0, behavior: "auto" });
        return;
      }

      var goCat = t.closest("[data-go-cat]");
      if (goCat) {
        state.catFilter = goCat.getAttribute("data-go-cat");
        state.view = "catalog";
        render();
        window.scrollTo({ top: 0, behavior: "auto" });
        return;
      }

      var catChip = t.closest("[data-cat-chip]");
      if (catChip) { state.catFilter = catChip.getAttribute("data-cat-chip"); render(); return; }

      var heroDot = t.closest("[data-hero-dot]");
      if (heroDot) { state.heroIdx = Number(heroDot.getAttribute("data-hero-dot")) || 0; render(); return; }

      var pmImg = t.closest("[data-pm-img]");
      if (pmImg) { state.selImg = pmImg.getAttribute("data-pm-img"); renderProductModal(); return; }

      var pmSize = t.closest("[data-pm-size]");
      if (pmSize) { state.selSize = pmSize.getAttribute("data-pm-size"); renderProductModal(); return; }

      var pmColor = t.closest("[data-pm-color]");
      if (pmColor) {
        state.selColor = pmColor.getAttribute("data-pm-color");
        if (state.activeProd && state.activeProd.colorImages && state.activeProd.colorImages[state.selColor]) {
          state.selImg = state.activeProd.colorImages[state.selColor];
        }
        renderProductModal();
        return;
      }

      if (t.id === "pmQtyDec") { state.selQty = Math.max(1, state.selQty - 1); renderProductModal(); return; }
      if (t.id === "pmQtyInc") { state.selQty = state.selQty + 1; renderProductModal(); return; }
      if (t.id === "pmAddBtn" && state.activeProd) {
        var sizes = Array.isArray(state.activeProd.sizes) ? state.activeProd.sizes.filter(Boolean) : [];
        var colors = Array.isArray(state.activeProd.colors) ? state.activeProd.colors.filter(Boolean) : [];
        if (sizes.length && !state.selSize) { toast("اختر المقاس أولاً"); return; }
        if (colors.length && !state.selColor) { toast("اختر اللون أولاً"); return; }
        addToCart(state.activeProd, state.selSize, state.selColor, state.selQty);
        closeProduct();
        return;
      }

      if (t.id === "pmCloseBtn" || t.id === "productModal") { closeProduct(); return; }
      if (t.id === "aiCloseBtn" || t.id === "aiModal") { $("aiModal").classList.add("hidden"); return; }
      if (t.closest("[data-open-ai]")) { openAi(); return; }

      if (t.id === "tdThemeBtn") {
        var dark = document.documentElement.getAttribute("data-theme") === "dark";
        var nextTheme = dark ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", nextTheme);
        try { localStorage.setItem(CONFIG.KEYS.THEME, nextTheme); } catch (_) {}
        return;
      }

      if (t.id === "tdRetryBtn") { fetchStore(); return; }

      var cInc = t.closest("[data-cart-inc]");
      if (cInc) { var i1 = Number(cInc.getAttribute("data-cart-inc")); state.cart[i1].qty++; saveCart(); render(); return; }
      var cDec = t.closest("[data-cart-dec]");
      if (cDec) { var i2 = Number(cDec.getAttribute("data-cart-dec")); state.cart[i2].qty = Math.max(1, state.cart[i2].qty - 1); saveCart(); render(); return; }
      var cDel = t.closest("[data-cart-del]");
      if (cDel) { state.cart.splice(Number(cDel.getAttribute("data-cart-del")), 1); saveCart(); render(); return; }
    });

    document.addEventListener("change", function (e) {
      if (e.target.id === "tdGovSel") { state.gov = e.target.value; render(); }
      if (e.target.id === "tdSortSel") { state.sort = e.target.value; render(); }
    });

    document.addEventListener("input", function (e) {
      if (e.target.id === "tdSearchInput") {
        state.searchQ = e.target.value;
        state.view = state.searchQ.trim() ? "search" : (state.view === "search" ? "home" : state.view);
        render();
      }
    });

    document.addEventListener("submit", function (e) {
      if (e.target.id === "tdCheckoutForm") submitOrder(e);
      if (e.target.id === "tdTrackForm") trackOrder(e);
      if (e.target.id === "aiForm") {
        e.preventDefault();
        var inp = $("aiInput");
        sendAi(inp.value);
        inp.value = "";
      }
    });
  }

  /* ---------- Init ---------- */
  function init() {
    state.cart = loadJson(CONFIG.KEYS.CART, []);
    state.wish = loadJson(CONFIG.KEYS.WISH, []);
    state.orders = loadJson(CONFIG.KEYS.ORDERS, []);
    var cached = loadJson(CONFIG.KEYS.CACHE, null);
    if (cached && cached.products) {
      state.store = cached;
      state.loading = false;
    }
    bindEvents();
    render();
    fetchStore();

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
