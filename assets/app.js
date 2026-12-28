/* TrendAB v815 — معمارية واحدة: حالة واحدة، كاتب واحد لكل عقدة، راوتر صفحات مستقلة.
   بلا مراقبين، بلا مؤقتات إعادة كتابة، وبلا reload عند أي ضغطة. */
(function () {
  "use strict";
  var VERSION = "821";
  window.TD_VER = VERSION; window.TD_VERSION = VERSION;

  var RTDB = "https://bushra-online-4f2d7-default-rtdb.firebaseio.com";
  var API = "https://trendab-ai.trendab-store.workers.dev";
  var PUSH = "https://trendab-push.trendab-store.workers.dev";
  var TURNSTILE_KEY = "0x4AAAAAAG7C_qszMmZpC3ip";
  var KEYS = {
    CART: "bushra_cart_v1", WISH: "bushra_wishlist_v1", ORDERS: "td_my_orders_v1",
    PROFILE: "bushra_cust_profile_v1", THEME: "trendab_theme_v1",
    CART_EDITED: "td_cart_edited_at", CART_CLEARED: "td_cart_cleared_at", GOV: "td_gov_v1"
  };
  /* الترتيب الموحد بكل مكان */
  var CATS = [
    { id: "all", label: "الكل", img: "./img/cat-all.webp" },
    { id: "women", label: "نسائي", img: "./img/cat-women.webp", kw: ["نسائي", "نسائية", "فستان", "عباية", "بنات"] },
    { id: "men", label: "رجالي", img: "./img/cat-men.webp", kw: ["رجالي", "رجالية", "شباب"] },
    { id: "kids", label: "أطفال", img: "./img/cat-kids.webp", kw: ["أطفال", "اطفال", "ولادي", "بناتي"] },
    { id: "acc", label: "إكسسوارات", img: "./img/cat-acc.webp", kw: ["إكسسوار", "اكسسوار", "حقيبة", "شنط", "مجوهرات", "نظارات", "عطور"] },
    { id: "watches", label: "ساعات وإلكترونيات", img: "./img/cat-watches.webp", kw: ["ساعات", "ساعة", "إلكترونيات", "الكترونيات", "سماعات"] },
    { id: "newest", label: "وصل حديثًا", img: "./img/cat-newest.webp" },
    { id: "deals", label: "التخفيضات", img: "./img/cat-deals.webp" },
    { id: "local", label: "محلي سريع", img: "./img/cat-local.webp" },
    { id: "global", label: "عالمي", img: "./img/cat-all.webp" }
  ];
  var GOVS = ["حلب","دمشق","ريف دمشق","حمص","حماة","اللاذقية","طرطوس","إدلب","درعا","السويداء","دير الزور","الحسكة","الرقة","القنيطرة"];
  var COLOR_HEX = {"أسود":"#111827","اسود":"#111827","أبيض":"#f8fafc","ابيض":"#f8fafc","أحمر":"#dc2626","احمر":"#dc2626","أزرق":"#2563eb","ازرق":"#2563eb","أخضر":"#16a34a","اخضر":"#16a34a","أصفر":"#eab308","اصفر":"#eab308","برتقالي":"#ea580c","وردي":"#ec4899","بنفسجي":"#9333ea","بني":"#78350f","بيج":"#e7d5b8","رمادي":"#6b7280","كحلي":"#1e3a8a","سماوي":"#38bdf8","خمري":"#881337","زيتي":"#4d5d2b","ذهبي":"#d4af37","فضي":"#cbd5e1","جملي":"#b47c4b"};

  var state = {
    ready: false, loading: true, error: "",
    cfg: {}, exchangeRate: 156, localExchangeRate: 156, wa: "905352939405",
    cards: [], byId: {}, details: {},
    cart: [], wish: [], orders: [], profile: {},
    route: { name: "home" }, sort: "newest", searchQ: "", gov: "حلب",
    heroIdx: 0, prod: null, selSize: "", selColor: "", selQty: 1, selImg: 0,
    coupon: null, payMethod: "cod", consent: false, tsToken: "", tsWidget: null, submitting: false,
    aiMsgs: [{ role: "bot", text: "أهلاً بك في TrendAB. اسألني عن أي منتج أو مقاس أو توصيل داخل سوريا، وسأرد عليك بالليرة السورية مباشرة." }],
    catShown: 24, searchShown: 24, scrollPos: {}
  };

  function $(id) { return document.getElementById(id); }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>\"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function loadJson(k, fb) { try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; } }
  function saveJson(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ===== التسعير: نفس منطق tdSypUnit في v814 حرفيًا ===== */
  function roundSyp(v) { var x = num(v); if (x <= 0) return 0; var st = x >= 500 ? 10 : 5; return Math.ceil(x / st) * st; }
  function isGlobal(p) { return !!p && (p.origin === "global" || p.isGlobal === true || p.imported === true); }
  function discPct(p) { return Math.min(90, Math.max(0, Math.round(num(p && (p.discount != null ? p.discount : p.discountPct))))); }
  function priceOf(p) {
    if (!p) return { now: 0, old: 0, disc: 0, global: false };
    var sc = state.cfg || {}, disc = discPct(p), mul = 1 - disc / 100, g = isGlobal(p), base = 0;
    if (p.priceMode === "SYP" && num(p.fixedSyp) > 0) base = num(p.fixedSyp);
    else if (p.priceMode === "SAR" && num(p.sourceSar) > 0) {
      var sr = num(sc.sarRate) || 41, sf = sc.sarFee != null && isFinite(num(sc.sarFee)) ? num(sc.sarFee) : 7.5;
      base = (num(p.sourceSar) + sf) * sr + num(p.profitSyp);
    } else if (num(p.fixedSyp) > 0 && !p.priceMode) base = num(p.fixedSyp);
    else {
      var rate = g ? (num(state.exchangeRate) || 156) : (num(state.localExchangeRate) || num(state.exchangeRate) || 156);
      base = num(p.priceUsd) * rate;
      if (!base && num(p.price) > 0) base = num(p.price) < 500 && !p.isSyp ? num(p.price) * rate : num(p.price);
    }
    var now = roundSyp(base * mul), old = disc > 0 ? roundSyp(base) : 0;
    if (old <= now) { old = 0; disc = 0; }
    return { now: now, old: old, disc: disc, global: g };
  }
  function fmt(v) { return roundSyp(v).toLocaleString("en-US") + " ل.س"; }
  window.tdSypUnit = function (it) {
    var p = it && state.byId[String(it.productId || it.id || "")];
    if (p) return priceOf(p).now;
    return Math.round(num(it && it.unitSyp) || num(it && it.priceSyp));
  };

  /* ===== الصور: بديل رمادي محجوز + رابط يتغير بتغير الصورة ===== */
  function hashStr(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); }
  function imgUrl(raw, w, ver) {
    if (!raw) return "";
    var u = String(raw);
    if (u.indexOf("data:") === 0 || u.indexOf("blob:") === 0) return u;
    var fp = hashStr(u + "|" + (ver || ""));
    /* رابط مباشر من المصدر: بلا بروكسي خارجي، فأي فشل بالبروكسي ما بيكسر الصورة */
    return u + (u.indexOf("?") === -1 ? "?" : "&") + "tdv=" + fp;
  }
  /* large=true: لوغو رفيع على البديل. فئات/مصغرات: بلا لوغو نهائيًا */
  function imgBox(raw, w, large, alt, ver, eager, cls) {
    var u = imgUrl(raw, w, ver);
    var attr = eager ? ' src="' + esc(u) + '"' : ' data-src="' + esc(u) + '"';
    return '<div class="ph">' + (large ? '<span class="ph-logo">TrendAB</span>' : "") + "</div>" +
      (u ? '<img' + attr + (cls ? ' class="' + cls + '"' : '') + ' alt="' + esc(alt || "") + '" decoding="async"' +
        (eager ? "" : ' loading="lazy"') + '>' : "");
  }
  var imgIO = null;
  function hidePh(im) {
    var ph = im && im.previousElementSibling;
    if (ph && ph.classList && ph.classList.contains("ph")) ph.style.display = "none";
  }
  function wireImgs(root) {
    root.querySelectorAll("img").forEach(function (im) {
      if (im.dataset.tdw) return;
      im.dataset.tdw = "1";
      im.onload = function () { im.classList.add("ld"); hidePh(im); };
      im.onerror = function () {
        if (im.dataset.fb) { im.classList.add("ld"); hidePh(im); return; }
        im.dataset.fb = "1"; im.src = "./img/td-ph.svg"; im.classList.add("ld"); hidePh(im);
      };
      if (im.complete && im.naturalWidth > 0) { im.classList.add("ld"); hidePh(im); }
    });
  }
  function observeImgs(root) {
    if (!("IntersectionObserver" in window)) {
      root.querySelectorAll("img[data-src]").forEach(function (im) { im.src = im.dataset.src; im.removeAttribute("data-src"); });
      return;
    }
    if (!imgIO) imgIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var im = e.target; imgIO.unobserve(im);
        if (im.dataset.src) { im.src = im.dataset.src; im.removeAttribute("data-src"); }
      });
    }, { rootMargin: "420px 0px" });
    root.querySelectorAll("img[data-src]").forEach(function (im) {
      im.onload = function () { im.classList.add("ld"); hidePh(im); };
      im.onerror = function () {
        if (im.dataset.fb) { im.classList.add("ld"); hidePh(im); return; }
        im.dataset.fb = "1"; im.src = "./img/td-ph.svg"; im.classList.add("ld"); hidePh(im);
      };
      imgIO.observe(im);
    });
  }

  /* ===== IndexedDB للكتالوج (لا localStorage) ===== */
  function idb() {
    return new Promise(function (res, rej) {
      var r = indexedDB.open("trendab-v815", 1);
      r.onupgradeneeded = function () { r.result.createObjectStore("kv"); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
  }
  function idbGet(k) {
    return idb().then(function (db) { return new Promise(function (res) {
      var q = db.transaction("kv").objectStore("kv").get(k);
      q.onsuccess = function () { res(q.result || null); }; q.onerror = function () { res(null); };
    }); }).catch(function () { return null; });
  }
  function idbSet(k, v) {
    return idb().then(function (db) { return new Promise(function (res) {
      var q = db.transaction("kv", "readwrite").objectStore("kv").put(v, k);
      q.onsuccess = function () { res(true); }; q.onerror = function () { res(false); };
    }); }).catch(function () { return false; });
  }

  /* ===== طبقة البيانات: بطاقات خفيفة + تفاصيل منفصلة ===== */
  function prodImages(p) {
    var a = [];
    if (Array.isArray(p.images)) a = p.images.filter(Boolean);
    if (p.image && a.indexOf(p.image) === -1) a.unshift(p.image);
    if (p.img && a.indexOf(p.img) === -1) a.unshift(p.img);
    return a;
  }
  function transformStore(raw) {
    var list = [];
    var prods = raw && raw.products;
    if (Array.isArray(prods)) list = prods;
    else if (prods && typeof prods === "object") list = Object.keys(prods).map(function (k) {
      var it = prods[k]; if (it && typeof it === "object" && !it.id) it = Object.assign({ id: k }, it); return it;
    });
    var cards = [], details = {};
    list.forEach(function (p) {
      if (!p || typeof p !== "object" || p.hidden === true || p.isDraft === true) return;
      var id = String(p.id || p.code || "");
      if (!id) return;
      var imgs = prodImages(p);
      var thumb = "";
      for (var i = 0; i < imgs.length; i++) { if (String(imgs[i]).indexOf("data:") !== 0) { thumb = imgs[i]; break; } }
      cards.push({
        id: id, name: String(p.name || p.title || "منتج"), category: String(p.category || p.cat || ""),
        subCategory: String(p.subCategory || ""), brand: String(p.brand || ""), code: String(p.code || ""),
        origin: p.origin || (p.isGlobal || p.imported ? "global" : "local"),
        priceMode: p.priceMode || "", fixedSyp: p.fixedSyp, sourceSar: p.sourceSar, profitSyp: p.profitSyp,
        priceUsd: p.priceUsd, price: p.price, discount: p.discount, inStock: p.inStock !== false,
        createdAt: num(p.createdAt || p.updatedAt || p.draftAt), updatedAt: num(p.updatedAt || p.draftAt),
        thumb: thumb, sizes: Array.isArray(p.sizes) ? p.sizes : [], colors: Array.isArray(p.colors) ? p.colors : []
      });
      details[id] = {
        desc: String(p.desc || p.description || ""), specs: String(p.specs || ""),
        images: imgs, colorImages: p.colorImages || {}
      };
    });
    return {
      cards: cards, details: details,
      cfg: (raw && raw.storeConfig) || {},
      exchangeRate: num(raw && raw.exchangeRate) || 155,
      localExchangeRate: num(raw && raw.localExchangeRate) || num(raw && raw.exchangeRate) || 155,
      wa: String((raw && raw.whatsappNumber) || "").replace(/\D/g, "") || "905352939405",
      updatedAt: num(raw && raw.updatedAt)
    };
  }
  function applyData(d) {
    state.cards = d.cards || []; state.details = d.details || {};
    state.cfg = d.cfg || {}; state.exchangeRate = d.exchangeRate; state.localExchangeRate = d.localExchangeRate;
    if (d.wa) state.wa = d.wa;
    state.byId = {};
    state.cards.forEach(function (c) { state.byId[c.id] = c; });
    var fw = $("floatWa"); if (fw) fw.href = "https://wa.me/" + state.wa;
    state.ready = true; state.loading = false;
  }
  function fetchJson(url, ms) {
    var ctl = ("AbortController" in window) ? new AbortController() : null;
    var t = ctl ? setTimeout(function () { ctl.abort(); }, ms || 12000) : null;
    return fetch(url, { cache: "no-store", signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (t) clearTimeout(t); if (!r.ok) throw new Error("http " + r.status); return r.json(); })
      .catch(function (e) { if (t) clearTimeout(t); throw e; });
  }
  var dataPromise = null;
  function loadData(force) {
    if (dataPromise && !force) return dataPromise;
    dataPromise = (async function () {
      var cached = await idbGet("catalog");
      if (cached && cached.cards && cached.cards.length) { applyData(cached); render(); }
      try {
        var ver = null;
        try { var v = await fetchJson(RTDB + "/store_version.json", 6000); ver = v && v.v; } catch (e) {}
        if (cached && ver != null && String(cached.version) === String(ver)) return; /* لا جلب كامل بلا تغيّر */
        var raw = await fetchJson(RTDB + "/store.json", 25000);
        var d = transformStore(raw); d.version = ver;
        var changed = !cached || JSON.stringify(cached.cards) !== JSON.stringify(d.cards) ||
          JSON.stringify(cached.cfg) !== JSON.stringify(d.cfg);
        applyData(d);
        idbSet("catalog", d);
        if (changed) render(); /* استبدال واحد عند تغيّر فعلي فقط */
      } catch (e) {
        state.loading = false;
        if (!state.ready) { state.error = "تعذّر تحميل المنتجات حالياً. تأكد من الاتصال وحاول مرة أخرى."; render(); }
      }
    })();
    return dataPromise;
  }

  function matchCat(c, catId) {
    if (!catId || catId === "all") return true;
    if (catId === "deals") return priceOf(c).disc > 0;
    if (catId === "local") return !isGlobal(c);
    if (catId === "global") return isGlobal(c);
    if (catId === "newest") return true;
    var cat = CATS.filter(function (x) { return x.id === catId; })[0];
    if (!cat || !cat.kw) return true;
    var hay = (c.category + " " + c.subCategory).toLowerCase();
    return cat.kw.some(function (k) { return hay.indexOf(k.toLowerCase()) !== -1; });
  }
  function sorted(list) {
    var a = list.slice();
    if (state.sort === "price_asc") a.sort(function (x, y) { return priceOf(x).now - priceOf(y).now; });
    else if (state.sort === "price_desc") a.sort(function (x, y) { return priceOf(y).now - priceOf(x).now; });
    else if (state.sort === "discount") a.sort(function (x, y) { return priceOf(y).disc - priceOf(x).disc; });
    else a.sort(function (x, y) { return y.createdAt - x.createdAt; });
    return a;
  }
  function catList(catId) { return sorted(state.cards.filter(function (c) { return matchCat(c, catId); })); }

  /* ===== بطاقة وقسم: كاتب واحد، بلا إعادة كتابة ===== */
  function cardHtml(c) {
    var pr = priceOf(c), fav = state.wish.indexOf(c.id) !== -1;
    return '<article class="card" data-open-prod="' + esc(c.id) + '" role="button" tabindex="0">' +
      '<div class="card-img">' + imgBox(c.thumb, 420, true, c.name, c.updatedAt) +
      (pr.disc > 0 ? '<span class="disc-badge">-' + pr.disc + '%</span>' : "") +
      '<button type="button" class="fav-btn' + (fav ? " on" : "") + '" data-wish="' + esc(c.id) + '" aria-label="المفضلة">' + (fav ? "♥" : "♡") + "</button>" +
      (c.inStock ? "" : '<div class="soldout">نفذت الكمية</div>') + "</div>" +
      '<div class="card-body"><h3 class="card-title">' + esc(c.name) + "</h3>" +
      '<div class="price-row"><span class="price-now' + (pr.disc > 0 ? " disc" : "") + '">' + esc(fmt(pr.now)) + "</span>" +
      (pr.old > 0 ? '<span class="price-old">' + esc(fmt(pr.old)) + "</span>" : "") + "</div>" +
      '<div class="origin-row"><span class="origin-chip ' + (pr.global ? "global" : "local") + '">' +
      (pr.global ? "عالمي" : "محلي") + "</span></div></div></article>";
  }
  function sectionHtml(cat) {
    var list = catList(cat.id).slice(0, 10);
    if (!list.length) return "";
    return '<section class="sec"><div class="sec-head"><h2>' +
      (cat.id === "deals" ? '<span class="dot-red"></span>' : "") + esc(cat.label === "التخفيضات" ? "أقوى التخفيضات" : cat.label) +
      '</h2><button type="button" class="sec-more" data-go-cat="' + cat.id + '">عرض الكل ‹</button></div>' +
      '<div class="rail">' + list.map(cardHtml).join("") + "</div></section>";
  }
  function banners() {
    var sc = state.cfg || {};
    var arr = Array.isArray(sc.heroSlides) ? sc.heroSlides : (Array.isArray(sc.banners) ? sc.banners : []);
    var clean = arr.filter(function (b) { return b && (b.image || b.img); });
    if (clean.length) return clean;
    if (sc.heroImage) return [{ image: sc.heroImage, title: sc.heroTitle || "TrendAB", sub: sc.heroSub || "" }];
    return [{ image: "", title: "أناقتك تبدأ من تريند أَب", sub: "أزياء محلية وتواصي عالمية بأسعار الليرة السورية" }];
  }
  function heroHtml() {
    var bs = banners();
    if (state.heroIdx >= bs.length) state.heroIdx = 0;
    return '<div class="hero-wrap"><div class="hero" id="hero"><div class="hero-track" id="heroTrack" style="transform:translateX(' +
      (state.heroIdx * 100) + '%)">' +
      bs.map(function (b) {
        return '<div class="hero-slide">' + imgBox(b.image || b.img, 900, true, b.title || "TrendAB", state.cfg.updatedAt) +
          '<div class="hero-cap"><h2>' + esc(b.title || "") + "</h2>" +
          (b.sub || b.subtitle ? "<p>" + esc(b.sub || b.subtitle) + "</p>" : "") + "</div></div>";
      }).join("") + "</div></div>" +
      '<div class="hero-dots">' + bs.map(function (_, i) {
        return '<button type="button" class="dot' + (i === state.heroIdx ? " on" : "") + '" data-hero-dot="' + i + '" aria-label="شريحة ' + (i + 1) + '"></button>';
      }).join("") + "</div></div>";
  }
  function circlesHtml() {
    var extra = [{ id: "categories", label: "جميع الفئات", img: "./img/cat-all.webp" }];
    return '<div class="circles">' + CATS.slice(1).concat(extra).map(function (c) {
      return '<button type="button" class="circle" data-go-cat="' + c.id + '">' +
        '<span class="cimg">' + imgBox(c.img, 160, false, c.label, VERSION) + "</span><span>" + esc(c.label) + "</span></button>";
    }).join("") + "</div>";
  }
  function trustHtml() {
    return '<div class="trust-row"><span>محلي · <span class="eta-range"><bdi>3</bdi>–<bdi>5</bdi></span> أيام</span>' +
      "<span><b>تأكيد المقاس واللون</b></span><span>دفع مرن وآمن</span></div>";
  }
  function appBannerHtml() {
    var apk = (state.cfg && state.cfg.apkDownloadUrl) || (PUSH + "/TrendAB.apk");
    return '<div class="app-banner"><div><strong>حمّل تطبيق TrendAB</strong>' +
      "<span>تصفح أسرع وتجربة أكمل على أندرويد</span></div>" +
      '<a class="apk-btn" href="' + esc(apk) + '" rel="noopener">تحميل التطبيق</a></div>';
  }
  function footerHtml() {
    var wa = state.wa;
    return '<footer class="site-footer">' +
      '<div class="global-card"><h3>طلبك العالمي… بعنايتنا</h3>' +
      "<p>تسوق عالمي وتواصي من SHEIN وAliExpress عبر TrendAB</p>" +
      '<div class="brand-btns"><button type="button" class="btn-shein" data-global-order="SHEIN">SHEIN</button>' +
      '<button type="button" class="btn-ali" data-global-order="AliExpress">AliExpress</button></div></div>' +
      '<div class="apk-card"><img src="./icon-96.png?v=821" alt="" width="46" height="46">' +
      "<div><strong>تريند أَب… أقرب إليك</strong><span>حمّل تطبيق أندرويد مباشرة</span></div>" +
      '<a class="apk-btn" href="' + esc((state.cfg && state.cfg.apkDownloadUrl) || (PUSH + "/TrendAB.apk")) + '" rel="noopener">تحميل APK</a></div>' +
      '<div class="trust-cards">' +
      '<div class="trust-card"><b>توصيل محلي</b>محلي · <span class="eta-range"><bdi>3</bdi>–<bdi>5</bdi></span> أيام لجميع المحافظات</div>' +
      '<div class="trust-card"><b>تأكيد المقاس واللون</b>نؤكد طلبك قبل التثبيت</div>' +
      '<div class="trust-card"><b>دفع مرن وآمن</b>اختيارات منتقاة بعناية</div>' +
      '<div class="trust-card"><b>شحن دولي بالطلب</b>للمنتجات العالمية والتواصي</div></div>' +
      '<div class="lira-box">المحلي حصراً بالليرة السورية (ل.س). أسعار العالمي والاستيراد بالليرة السورية شاملة الوصول إلى سوريا (حلب) فقط — أجور الشحن الداخلي غير مشمولة.</div>' +
      '<div class="ft-cols"><div><h4>التسوق</h4>' +
      CATS.map(function (c) { return '<button type="button" data-go-cat="' + c.id + '">' + esc(c.id === "global" ? "عالمي وتواصي" : c.label) + "</button>"; }).join("") +
      '<button type="button" data-go-cat="categories">جميع الفئات</button></div>' +
      "<div><h4>حسابي</h4>" +
      '<button type="button" data-nav="cart">السلة</button>' +
      '<button type="button" data-nav="account">طلباتي وتتبع الطلب</button>' +
      '<button type="button" data-nav="wishlist">المفضلة</button>' +
      "<h4 style=\"margin-top:14px\">المساعدة</h4>" +
      '<a href="./about.html">من نحن</a><a href="./terms.html">الشروط والأحكام</a>' +
      '<a href="./privacy.html">سياسة الخصوصية</a>' +
      '<a href="https://wa.me/' + esc(wa) + '" target="_blank" rel="noopener">واتساب</a>' +
      '<a href="mailto:Trendab.store.help@outlook.com">البريد</a></div></div>' +
      '<div class="ft-copy">سوريا · حلب — دفع مرن وآمن<br>© TrendAB 2026</div></footer>';
  }

  /* ===== الصفحات ===== */
  function homeHtml() {
    if (!state.ready) return $("skeleton") ? "" : skeletonHtml();
    if (!state.cards.length) return heroHtml() + circlesHtml() + trustHtml() +
      '<div class="empty-box"><h3>تعذّر تحميل المنتجات حالياً</h3><p>' + esc(state.error || "تأكد من الاتصال بالإنترنت وحاول مرة أخرى.") +
      '</p><button type="button" class="btn-primary" data-retry="1">إعادة المحاولة</button></div>' + footerHtml();
    return heroHtml() + circlesHtml() + trustHtml() + appBannerHtml() +
      CATS.slice(1).map(sectionHtml).join("") + footerHtml();
  }
  function skeletonHtml() {
    return '<div class="hero-wrap"><div class="hero skel"></div><div class="hero-dots"><span class="dot on"></span><span class="dot"></span><span class="dot"></span></div></div>' +
      '<div class="circles">' + CATS.slice(1).map(function (c) {
        return '<span class="circle"><span class="cimg"></span><span>' + esc(c.label) + "</span></span>"; }).join("") + "</div>" +
      '<div class="trust-row skel-line"></div>' +
      '<section class="sec"><div class="sec-head"><span class="skel-title"></span></div><div class="rail">' +
      '<div class="card skel-card"></div><div class="card skel-card"></div><div class="card skel-card"></div></div></section>';
  }
  function toolbarHtml(count) {
    return '<div class="toolbar"><span style="font-size:12.5px;font-weight:800;color:var(--muted)">متوفر الآن: ' + count + ' منتج</span>' +
      '<span class="spacer"></span><select id="sortSel" aria-label="الترتيب">' +
      [["newest","الأحدث"],["discount","أعلى خصم"],["price_asc","الأقل سعراً"],["price_desc","الأعلى سعراً"]].map(function (o) {
        return '<option value="' + o[0] + '"' + (state.sort === o[0] ? " selected" : "") + ">" + o[1] + "</option>";
      }).join("") + "</select></div>";
  }
  function gridHtml(list, shown) {
    if (!list.length) return '<div class="empty-box"><h3>لا توجد منتجات مطابقة</h3><p>جرّب قسماً آخر أو كلمة بحث أبسط.</p></div>';
    var h = '<div class="grid">' + list.slice(0, shown).map(cardHtml).join("") + "</div>";
    if (list.length > shown) h += '<button type="button" class="load-more" data-load-more="1">عرض المزيد</button>';
    return h;
  }
  function catHtml(catId) {
    var cat = CATS.filter(function (c) { return c.id === catId; })[0] || CATS[0];
    var list = catList(catId);
    return '<div class="cat-strip"><h1>' + esc(cat.label) + '</h1><span class="cnt">' + list.length + ' منتج</span>' +
      '<button type="button" class="home-mini" data-nav="home">الرئيسية</button></div>' +
      toolbarHtml(list.length) + gridHtml(list, state.catShown);
  }
  function categoriesHtml() {
    return '<div class="cat-strip"><h1>جميع الفئات</h1><button type="button" class="home-mini" data-nav="home">الرئيسية</button></div>' +
      '<div class="grid">' + CATS.slice(1).map(function (c) {
        return '<button type="button" class="card" data-go-cat="' + c.id + '"><div class="card-img">' +
          imgBox(c.img, 420, false, c.label, VERSION) + '</div><div class="card-body"><h3 class="card-title">' +
          esc(c.label) + "</h3></div></button>";
      }).join("") + "</div>";
  }
  function searchHtml() {
    var q = state.searchQ.trim().toLowerCase();
    var list = sorted(state.cards.filter(function (c) {
      if (!q) return false;
      return (c.name + " " + c.category + " " + c.subCategory + " " + c.code + " " + c.id + " " + c.brand)
        .toLowerCase().indexOf(q) !== -1;
    }));
    return '<div class="cat-strip"><h1>نتائج البحث</h1><span class="cnt">' + esc(state.searchQ) + "</span></div>" +
      (q ? toolbarHtml(list.length) + gridHtml(list, state.searchShown)
         : '<div class="empty-box"><h3>ابحث عن منتج</h3><p>اكتب اسم المنتج أو القسم أو الكود في خانة البحث بالأعلى.</p></div>');
  }
  function wishlistHtml() {
    var favs = state.cards.filter(function (c) { return state.wish.indexOf(c.id) !== -1; });
    if (!favs.length) return '<div class="empty-box"><h3>قائمة المفضلة فارغة</h3><p>اضغط على أيقونة القلب لحفظ القطع التي تعجبك.</p>' +
      '<button type="button" class="btn-primary" data-nav="home">تصفّح المتجر</button></div>';
    return '<div class="cat-strip"><h1>المفضلة</h1></div><div class="grid">' + favs.map(cardHtml).join("") + "</div>";
  }

  /* اختيار اللون بيبدّل صورة الغلاف لصورة نفس اللون (نفس مصدر صورة السلة) */
  function pickColorImage() {
    var c = state.byId[state.route.id];
    if (!c) return;
    var d = state.details[c.id] || {};
    var ci = d.colorImages || {};
    var src = ci[state.selColor];
    if (!src) return;
    var imgs = (d.images && d.images.length ? d.images : [c.thumb]).filter(Boolean);
    var norm = function (x) { return String(x || "").replace(/^https?:\/\//i, "").split("?")[0].toLowerCase(); };
    var idx = -1;
    for (var i = 0; i < imgs.length; i++) { if (norm(imgs[i]) === norm(src)) { idx = i; break; } }
    if (idx >= 0) state.selImg = idx;
  }
  function productHtml(c) {
    var d = state.details[c.id] || { images: [], colorImages: {}, desc: "", specs: "" };
    var imgs = (d.images && d.images.length ? d.images : [c.thumb]).filter(Boolean);
    if (state.selImg >= imgs.length) state.selImg = 0;
    var pr = priceOf(c), fav = state.wish.indexOf(c.id) !== -1;
    var total = pr.now * state.selQty;
    var sizes = c.sizes || [], colors = c.colors || [];
    var needSize = sizes.length && !state.selSize, needColor = colors.length && !state.selColor;
    return '<div class="prod-gallery">' + imgBox(imgs[state.selImg], 900, true, c.name, c.updatedAt, true, "main") +
      (pr.disc > 0 ? '<span class="disc-badge">-' + pr.disc + '%</span>' : "") +
      '<button type="button" class="fav-btn' + (fav ? " on" : "") + '" data-wish="' + esc(c.id) + '" aria-label="المفضلة">' + (fav ? "♥" : "♡") + "</button>" +
      '<span class="gallery-count">' + (state.selImg + 1) + " / " + imgs.length + "</span></div>" +
      (imgs.length > 1 ? '<div class="thumbs">' + imgs.map(function (im, i) {
        return '<button type="button" class="thumb' + (i === state.selImg ? " on" : "") + '" data-thumb="' + i + '">' +
          imgBox(im, 160, false, c.name, c.updatedAt) + "</button>";
      }).join("") + "</div>" : "") +
      '<div class="prod-info"><h1>' + esc(c.name) + "</h1>" +
      '<div class="prod-price"><span class="price-now' + (pr.disc > 0 ? " disc" : "") + '">' + esc(fmt(pr.now)) + "</span>" +
      (pr.old > 0 ? '<span class="price-old">' + esc(fmt(pr.old)) + '</span><span class="disc-badge" style="position:static">-' + pr.disc + "%</span>" : "") +
      '<span class="origin-chip ' + (pr.global ? "global" : "local") + '">' + (pr.global ? "عالمي" : "محلي") + "</span>" +
      '<span class="old-lira">(يعادل ' + (pr.now * 100).toLocaleString("en-US") + ' ل.س قديمة)</span></div>' +
      '<div class="prod-strip"><div>' + (pr.global ? "شحن دولي بالطلب" : 'محلي · <span class="eta-range"><bdi>3</bdi>–<bdi>5</bdi></span> أيام') +
      "</div><div>دفع آمن ومرن</div><div>" + (c.inStock ? "✓ متوفر" : "نفذت الكمية") + "</div></div>" +
      (colors.length ? '<div class="opt-label" id="colorLabel">اللون' + (needColor ? ' <span class="need">اختر اللون أولاً</span>' : "") +
        '</div><div class="opt-row" id="colorRow">' + colors.map(function (col) {
          return '<button type="button" class="opt' + (state.selColor === col ? " on" : "") + '" data-color="' + esc(col) + '">' +
            '<span class="cdot" style="background:' + esc(COLOR_HEX[col] || "#d6d3d1") + '"></span>' + esc(col) + "</button>";
        }).join("") + "</div>" : "") +
      (sizes.length ? '<div class="opt-label" id="sizeLabel">المقاس' + (needSize ? ' <span class="need">اختر المقاس أولاً</span>' : "") +
        '</div><div class="opt-row" id="sizeRow">' + sizes.map(function (s) {
          return '<button type="button" class="opt' + (state.selSize === s ? " on" : "") + '" data-size="' + esc(s) + '">' + esc(s) + "</button>";
        }).join("") + "</div>" : "") +
      '<div class="opt-label">الكمية</div><div class="qty-row"><div class="qty-ctl">' +
      '<button type="button" data-qty="-1" aria-label="إنقاص">−</button><span class="qv" id="qtyVal">' + state.selQty + "</span>" +
      '<button type="button" data-qty="1" aria-label="زيادة">+</button></div>' +
      '<span style="font-size:12.5px;font-weight:800;color:var(--muted)">المجموع: <b id="prodTotal" style="color:' +
      (pr.disc > 0 ? "var(--red)" : "var(--ink)") + '">' + esc(fmt(total)) + "</b></span></div>" +
      (d.desc ? '<div class="prod-desc">' + esc(d.desc) + "</div>" : "") +
      (d.specs ? '<div class="prod-desc">' + esc(d.specs) + "</div>" : "") +
      '<div style="margin-top:16px"><button type="button" class="btn-ghost" data-contact-wa="1">استفسر عبر واتساب</button></div>' +
      "</div>" +
      '<div class="sticky-buy"><div class="sb-price"><span class="sb-total' + (pr.disc > 0 ? " disc" : "") + '" id="sbTotal">' +
      esc(fmt(total)) + '</span><span class="sb-sub" id="sbSub">' + esc([state.selSize, state.selColor].filter(Boolean).join(" • ")) + "</span></div>" +
      '<button type="button" class="btn-ghost" data-add-cart="1">أضف للسلة</button>' +
      '<button type="button" class="btn-primary" data-buy-now="1">إتمام الطلب الآن</button></div>';
  }

  /* ===== سلة ودفع وحساب ===== */
  function apiBase() { var b = (state.cfg || {}).apiBase; return (typeof b === "string" && /^https:\/\//.test(b)) ? b.replace(/\/$/, "") : API; }
  function selItems() { return state.cart.filter(function (it) { return it.selected !== false; }); }
  function cartTotals() {
    var sub = 0, local = 0, global = 0, total = 0;
    var pct = state.coupon ? Math.min(90, num(state.coupon.percent)) : 0;
    selItems().forEach(function (it) {
      var q = num(it.qty) || 1, unit = num(it.priceSyp) || 0, line = unit * q;
      sub += line; if (it.isGlobal || it.origin === "global") global += line; else local += line;
      total += (pct > 0 ? roundSyp(unit * (1 - pct / 100)) : unit) * q;
    });
    return { sub: sub, local: local, global: global, disc: sub - total, total: total,
      allGlobal: global > 0 && local === 0 };
  }
  function cartHtml() {
    var head = '<button type="button" class="track-top" data-nav="account">طلباتي وتتبع الطلب</button>';
    if (!state.cart.length) return head + '<div class="empty-box"><h3>سلتك فارغة</h3><p>أضف منتجات من المتجر للبدء بإتمام الطلب.</p>' +
      '<button type="button" class="btn-primary" data-nav="home">ابدأ التسوق</button></div>';
    var t = cartTotals();
    var rows = state.cart.map(function (it, i) {
      var q = num(it.qty) || 1, line = num(it.priceSyp) * q;
      var meta = [it.size, it.color].filter(Boolean).join(" • ");
      return '<div class="cart-item"><div class="ci-img">' + imgBox(it.image, 240, false, it.name, it.updatedAt) + "</div>" +
        '<div style="flex:1;min-width:0"><h4>' + esc(it.name) + "</h4>" +
        '<div class="cart-meta">' + esc(meta) + (meta ? " · " : "") + (it.isGlobal ? "عالمي" : "محلي") + "</div>" +
        '<div class="cart-line"><span class="price-now' + (it.discPct > 0 ? " disc" : "") + '">' + esc(fmt(line)) + "</span>" +
        (it.oldSyp > 0 ? '<span class="price-old">' + esc(fmt(it.oldSyp * q)) + "</span>" : "") +
        '<span class="mini-qty"><button type="button" data-cart-qty="' + i + ':-1" aria-label="إنقاص">−</button>' +
        '<span class="qv">' + q + '</span><button type="button" data-cart-qty="' + i + ':1" aria-label="زيادة">+</button></span>' +
        '<button type="button" class="del-btn" data-cart-del="' + i + '">حذف</button></div></div></div>';
    }).join("");
    return head + rows +
      '<div class="summary"><div class="sum-row"><span>المجموع الفرعي</span><span>' + esc(fmt(t.sub)) + "</span></div>" +
      (t.local ? '<div class="sum-row"><span>محلي</span><span>' + esc(fmt(t.local)) + "</span></div>" : "") +
      (t.global ? '<div class="sum-row"><span>عالمي</span><span>' + esc(fmt(t.global)) + "</span></div>" : "") +
      (t.disc ? '<div class="sum-row"><span>خصم الكوبون</span><span>−' + esc(fmt(t.disc)) + "</span></div>" : "") +
      '<div class="sum-row total"><span>المجموع</span><span>' + esc(fmt(t.total)) + "</span></div>" +
      '<p style="font-size:11.5px;color:var(--muted);font-weight:700;margin:8px 0 0">أجور التوصيل تُحدَّد قبل تثبيت الطلب.</p></div>' +
      '<div style="display:flex;gap:9px;margin-top:12px"><button type="button" class="btn-ghost" data-cart-clear="1" style="flex:1">إفراغ السلة</button>' +
      '<button type="button" class="btn-primary" data-nav="checkout" style="flex:2">إكمال طلب</button></div>';
  }
  function checkoutHtml() {
    if (!state.cart.length) return '<div class="empty-box"><h3>سلتك فارغة</h3><p>أضف منتجات أولاً لإتمام الطلب.</p>' +
      '<button type="button" class="btn-primary" data-nav="home">ابدأ التسوق</button></div>';
    var t = cartTotals(), p = state.profile || {}, sc = state.cfg || {};
    var hasGlobal = t.allGlobal;
    var shamNum = sc.shamCashNumber || "", shamName = sc.shamCashName || "", shamQr = sc.shamCashQr || "";
    return '<div class="cat-strip"><h1>إتمام الطلب</h1><span class="cnt">الدفع والتوصيل</span></div>' +
      '<div class="summary" style="margin-top:0">' +
      state.cart.map(function (it) {
        return '<div class="sum-row"><span>' + esc(it.name) + " × " + (num(it.qty) || 1) +
          ([it.size, it.color].filter(Boolean).length ? " (" + esc([it.size, it.color].filter(Boolean).join(" • ")) + ")" : "") +
          "</span><span>" + esc(fmt(num(it.priceSyp) * (num(it.qty) || 1))) + "</span></div>";
      }).join("") +
      (t.disc ? '<div class="sum-row"><span>خصم الكوبون</span><span>−' + esc(fmt(t.disc)) + "</span></div>" : "") +
      '<div class="sum-row total"><span>المجموع</span><span>' + esc(fmt(t.total)) + "</span></div></div>" +
      '<form id="checkoutForm" novalidate><div class="form-card"><h3>بيانات التوصيل</h3>' +
      '<div class="field"><label for="coName">الاسم الكامل</label><input id="coName" autocomplete="name" value="' + esc(p.name || "") + '"></div>' +
      '<div class="field"><label for="coPhone">رقم الهاتف</label><div class="phone-wrap">' +
      '<span class="cc"><svg width="22" height="15" viewBox="0 0 22 15" aria-hidden="true" style="border-radius:2px;flex:none"><rect width="22" height="5" fill="#007A3D"/><rect y="5" width="22" height="5" fill="#fff"/><rect y="10" width="22" height="5" fill="#000"/><g fill="#CE1126"><path d="M5.5 6.2l.45 1.1 1.15.05-.9.7.3 1.1-1-.65-1 .65.3-1.1-.9-.7 1.15-.05z"/><path d="M11 6.2l.45 1.1 1.15.05-.9.7.3 1.1-1-.65-1 .65.3-1.1-.9-.7 1.15-.05z"/><path d="M16.5 6.2l.45 1.1 1.15.05-.9.7.3 1.1-1-.65-1 .65.3-1.1-.9-.7 1.15-.05z"/></g></svg> +963</span><input id="coPhone" inputmode="tel" autocomplete="tel" placeholder="9xxxxxxxx" value="' + esc(p.phone || "") + '"></div></div>' +
      '<div class="field"><label for="coGov">المحافظة</label><select id="coGov">' +
      GOVS.map(function (g) { return '<option' + (g === (p.gov || state.gov) ? " selected" : "") + ">" + g + "</option>"; }).join("") +
      "</select></div>" +
      '<div class="field"><label for="coAddr">العنوان بالتفصيل</label><input id="coAddr" autocomplete="street-address" value="' + esc(p.address || "") + '"></div>' +
      '<div class="field"><label for="coNotes">ملاحظات (اختياري)</label><textarea id="coNotes" rows="2"></textarea></div></div>' +
      '<div class="form-card"><h3>كوبون الخصم</h3><div class="coupon-row">' +
      '<input id="couponInput" placeholder="أدخل الكوبون" value="' + esc(state.coupon ? state.coupon.code : "") + '">' +
      '<button type="button" class="btn-ghost" data-coupon="1">تطبيق</button></div>' +
      '<div class="coupon-msg" id="couponMsg"></div></div>' +
      '<div class="form-card"><h3>طريقة الدفع</h3><div class="pay-opts">' +
      '<button type="button" class="pay-opt' + (state.payMethod === "cod" ? " on" : "") + '" data-pay="cod"><span>تثبيت الطلب والتنسيق المباشر<small>للمحلي داخل سوريا</small></span></button>' +
      (hasGlobal ? '<button type="button" class="pay-opt' + (state.payMethod === "sham" ? " on" : "") + '" data-pay="sham">' +
        '<img src="./img/shamcash-logo.jpg" alt=""><span>شام كاش<small>للمنتجات العالمية والتواصي</small></span></button>' : "") +
      "</div>" +
      (hasGlobal && state.payMethod === "sham" ? '<div class="sham-box">حوّل المبلغ إلى شام كاش' +
        (shamName ? " باسم: <b>" + esc(shamName) + "</b>" : "") +
        (shamNum ? "<br>الرقم: <b dir=\"ltr\">" + esc(shamNum) + "</b>" : "") +
        (shamQr ? '<img class="qr" src="' + esc(imgUrl(shamQr, 360, sc.updatedAt)) + '" alt="QR شام كاش">' : "") +
        '<div class="field" style="margin-top:8px"><label for="shamRef">رقم عملية التحويل / الإيصال</label>' +
        '<input id="shamRef" placeholder="أدخل رقم العملية"></div></div>' : "") +
      "</div>" +
      '<div class="form-card"><label class="consent"><input type="checkbox" id="consentChk"' + (state.consent ? " checked" : "") + ">" +
      "<span>قرأت وأوافق على <a href=\"./terms.html\" style=\"text-decoration:underline\">الشروط والأحكام</a> و" +
      "<a href=\"./privacy.html\" style=\"text-decoration:underline\">سياسة الخصوصية</a> قبل تثبيت الطلب " +
      "(يُحمى الإرسال تلقائياً عبر Cloudflare Turnstile)</span></label>" +
      '<input type="text" id="coTrap" name="company_website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">' +
      '<div class="turnstile-box" id="turnstileBox"></div></div>' +
      '<div class="confirm-bar"><button type="submit" class="btn-primary" id="confirmBtn"' + (state.submitting ? " disabled" : "") + ">" +
      (state.submitting ? "جارٍ تأكيد الطلب…" : "تأكيد الطلب · " + esc(fmt(t.total))) + "</button></div></form>";
  }
  function accountHtml() {
    var p = state.profile || {};
    var orders = state.orders || [];
    return '<div class="cat-strip"><h1>حسابي</h1></div>' +
      '<div class="acct-card"><h3>بياناتي</h3>' +
      '<div class="field"><label for="pfName">الاسم</label><input id="pfName" value="' + esc(p.name || "") + '"></div>' +
      '<div class="field"><label for="pfPhone">الهاتف</label><input id="pfPhone" inputmode="tel" value="' + esc(p.phone || "") + '"></div>' +
      '<div class="field"><label for="pfGov">المحافظة</label><select id="pfGov">' +
      GOVS.map(function (g) { return "<option" + (g === (p.gov || state.gov) ? " selected" : "") + ">" + g + "</option>"; }).join("") +
      '</select></div><button type="button" class="btn-primary" data-save-profile="1">حفظ البيانات</button></div>' +
      '<div class="acct-card"><h3>تتبع طلب</h3><div class="coupon-row">' +
      '<input id="trackInput" placeholder="رقم الطلب ORD-..."><button type="button" class="btn-ghost" data-track="1">تتبع</button></div>' +
      '<div class="coupon-msg" id="trackMsg"></div></div>' +
      '<div class="acct-card"><h3>طلباتي</h3>' +
      (orders.length ? orders.map(function (o) {
        return '<div class="order-row"><b dir="ltr">' + esc(o.id || "") + '</b> <span class="status-chip">' + esc(o.status || "قيد المعالجة") + "</span><br>" +
          esc(o.date || "") + " · " + esc(fmt(num(o.totalSyp))) +
          (o.items && o.items.length ? "<br>" + o.items.map(function (it) { return esc(it.name) + " × " + (num(it.qty) || 1); }).join("، ") : "") + "</div>";
      }).join("") : '<p style="color:var(--muted);font-weight:700;font-size:13px;margin:0">لا توجد طلبات محفوظة بعد على هذا الجهاز.</p>') +
      "</div>" +
      '<div class="acct-card"><h3>روابط سريعة</h3>' +
      '<button type="button" class="d-link" data-nav="wishlist" style="display:flex;width:100%;padding:11px 4px;font-weight:800;border-bottom:1px solid var(--line)">المفضلة</button>' +
      '<button type="button" class="d-link" data-nav="cart" style="display:flex;width:100%;padding:11px 4px;font-weight:800;border-bottom:1px solid var(--line)">السلة</button>' +
      '<a class="d-link" href="https://wa.me/' + esc(state.wa) + '" target="_blank" rel="noopener" style="display:flex;padding:11px 4px;font-weight:800">تواصل واتساب</a></div>';
  }

  /* ===== الراوتر: صفحة مستقلة لكل مكان، رجوع خطوة خطوة ===== */
  function parseRoute() {
    var h = location.hash.replace(/^#/, "") || "/";
    var parts = h.split("?"), path = parts[0], qs = new URLSearchParams(parts[1] || "");
    var seg = path.split("/").filter(Boolean);
    if (!seg.length) return { name: "home", key: "home" };
    if (seg[0] === "cat" && seg[1]) {
      var id = decodeURIComponent(seg[1]);
      if (id === "categories") return { name: "categories", key: "categories" };
      var known = CATS.some(function (c) { return c.id === id; });
      if (!known) { /* اسم عربي مباشر */
        var byLabel = CATS.filter(function (c) { return c.label === id || c.label.indexOf(id) !== -1; })[0];
        id = byLabel ? byLabel.id : "all";
      }
      return id === "all" ? { name: "home", key: "home" } : { name: "cat", cat: id, key: "cat:" + id };
    }
    if (seg[0] === "categories") return { name: "categories", key: "categories" };
    if (seg[0] === "search") return { name: "search", q: qs.get("q") || "", key: "search" };
    if (seg[0] === "product" && seg[1]) return { name: "product", id: decodeURIComponent(seg[1]), key: "product:" + seg[1] };
    if (["cart", "checkout", "wishlist", "account"].indexOf(seg[0]) !== -1) return { name: seg[0], key: seg[0] };
    return { name: "home", key: "home" };
  }
  function navigate(hash, replace) {
    if (location.hash === hash) { render(); return; }
    if (replace) history.replaceState(null, "", hash); else history.pushState(null, "", hash);
    onRoute();
  }
  function goCat(id) {
    state.catShown = 24;
    if (id === "all") { resetHome(); return; }
    if (id === "categories") { navigate("#/categories"); return; }
    navigate("#/cat/" + id);
  }
  function resetHome() {
    state.sort = "newest"; state.searchQ = ""; state.catShown = 24; state.searchShown = 24;
    var si = $("searchInput"); if (si) si.value = "";
    delete state.scrollPos.home;
    navigate("#/");
    window.scrollTo(0, 0);
  }
  function onRoute() {
    var prev = state.route;
    if (prev && prev.key) state.scrollPos[prev.key] = window.scrollY;
    state.route = parseRoute();
    if (state.route.name === "search") state.searchQ = state.route.q || state.searchQ;
    if (state.route.name === "product") {
      var c = state.byId[state.route.id];
      if (!state.prod || state.prod.id !== state.route.id) {
        state.prod = c || null; state.selSize = ""; state.selColor = ""; state.selQty = 1; state.selImg = 0;
      }
    }
    render();
    var y = state.scrollPos[state.route.key];
    window.scrollTo(0, typeof y === "number" ? y : 0);
  }
  function renderTabs() {
    var r = state.route, active = r.name === "home" ? "all" : (r.name === "cat" ? r.cat : "");
    $("catTabs").innerHTML = CATS.map(function (c) {
      return '<button type="button" class="cat-tab' + (c.id === "deals" ? " deals" : "") +
        (active === c.id ? " on" : "") + '" data-go-cat="' + c.id + '">' + esc(c.label) + "</button>";
    }).join("");
    var on = $("catTabs").querySelector(".cat-tab.on");
    if (on) on.scrollIntoView({ block: "nearest", inline: "center" });
    document.querySelectorAll(".bottom-nav .nav-item").forEach(function (b) {
      var n = b.dataset.nav;
      b.classList.toggle("on", n === r.name || (n === "categories" && (r.name === "cat" || r.name === "categories")));
    });
  }
  function updateBadges() {
    var tq = selItems().reduce(function (s, it) { return s + (num(it.qty) || 1); }, 0);
    [["cartBadge", tq], ["cartBadge2", tq], ["wishBadge", state.wish.length]].forEach(function (pair) {
      var el = $(pair[0]); if (!el) return;
      el.textContent = pair[1] > 0 ? String(pair[1]) : ""; el.hidden = pair[1] <= 0;
    });
  }
  var toastTimer = null;
  function toast(msg) {
    var el = $("toast"); el.textContent = msg; el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2200);
  }
  function render() {
    renderTabs(); updateBadges();
    var r = state.route, app = $("app"), html = "";
    document.body.classList.toggle("has-sticky", r.name === "product");
    document.body.classList.toggle("has-confirm", r.name === "checkout");
    if (!state.ready && r.name !== "cart" && r.name !== "account" && r.name !== "wishlist") {
      app.innerHTML = '<div class="page">' + skeletonHtml() + "</div>";
      observeImgs(app); wireImgs(app); return;
    }
    if (r.name === "home") html = homeHtml();
    else if (r.name === "cat") html = catHtml(r.cat);
    else if (r.name === "categories") html = categoriesHtml();
    else if (r.name === "search") html = searchHtml();
    else if (r.name === "wishlist") html = wishlistHtml();
    else if (r.name === "cart") html = cartHtml();
    else if (r.name === "checkout") html = checkoutHtml();
    else if (r.name === "account") html = accountHtml();
    else if (r.name === "product") {
      var c = state.byId[r.id] || state.prod;
      html = c ? productHtml(c) : '<div class="empty-box"><h3>المنتج غير موجود</h3><p>ربما حُذف أو تغيّر رابطه.</p>' +
        '<button type="button" class="btn-primary" data-nav="home">تصفّح المتجر</button></div>';
    }
    app.innerHTML = '<div class="page">' + html + "</div>";
    observeImgs(app); wireImgs(app);
    if (r.name === "checkout") mountTurnstile();
    updateFloaters();
  }
  function updateFloaters() {
    var r = state.route;
    $("floaters").classList.toggle("hide", r.name === "product" || r.name === "checkout" || r.name === "cart");
  }

  /* ===== أفعال السلة والمفضلة ===== */
  function saveCart() {
    saveJson(KEYS.CART, state.cart);
    try { localStorage.setItem(KEYS.CART_EDITED, String(Date.now())); } catch (e) {}
    updateBadges();
  }
  function addToCart(c, size, color, qty) {
    var pr = priceOf(c), d = state.details[c.id] || {};
    var img = (d.colorImages && color && d.colorImages[color]) || c.thumb || "";
    var found = state.cart.filter(function (it) {
      return String(it.id) === c.id && String(it.size || "") === size && String(it.color || "") === color;
    })[0];
    if (found) { found.qty = (num(found.qty) || 1) + qty; found.priceSyp = pr.now; found.oldSyp = pr.old; found.discPct = pr.disc; }
    else state.cart.push({ id: "c_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      productId: c.id, code: c.code || "", name: c.name, image: img,
      size: size || "", color: color || "",
      qty: qty, selected: true, origin: pr.global ? "global" : "local",
      priceUsd: num(c.priceUsd), isGlobal: pr.global, priceSyp: pr.now, unitSyp: pr.now,
      oldSyp: pr.old, discPct: pr.disc, updatedAt: c.updatedAt });
    saveCart();
    return true;
  }
  function validateSelection(c) {
    var sizes = c.sizes || [], colors = c.colors || [];
    if (colors.length && !state.selColor) return "color";
    if (sizes.length && !state.selSize) return "size";
    return "";
  }
  function flagMissing(kind) {
    var label = $(kind === "color" ? "colorLabel" : "sizeLabel");
    var row = $(kind === "color" ? "colorRow" : "sizeRow");
    if (row) row.querySelectorAll(".opt").forEach(function (b) { b.classList.add("attn"); });
    if (label) label.scrollIntoView({ block: "center", behavior: "smooth" });
    toast(kind === "color" ? "اختر اللون أولاً" : "اختر المقاس أولاً");
  }
  function toggleWish(id, btn) {
    var i = state.wish.indexOf(id);
    if (i === -1) state.wish.push(id); else state.wish.splice(i, 1);
    saveJson(KEYS.WISH, state.wish); updateBadges();
    /* تحديث موضعي فقط: لا إعادة رسم، لا رفرفة */
    document.querySelectorAll('[data-wish="' + CSS.escape(id) + '"]').forEach(function (b) {
      var on = state.wish.indexOf(id) !== -1;
      b.classList.toggle("on", on); b.textContent = on ? "♥" : "♡";
    });
    if (state.route.name === "wishlist") render();
  }

  /* ===== درج وورقة ===== */
  function openDrawer() {
    $("drawer").innerHTML = "<h3>TrendAB</h3>" +
      '<div class="d-tiles"><button type="button" class="d-tile" data-nav="account">طلباتي<br>وتتبع الطلب</button>' +
      '<button type="button" class="d-tile" data-nav="wishlist">المفضلة</button></div>' +
      CATS.map(function (c) {
        return '<button type="button" class="d-link" data-go-cat="' + c.id + '">' + esc(c.label) + '<span class="arr">‹</span></button>';
      }).join("") +
      '<button type="button" class="d-global" data-global-order="SHEIN">تسوق عالمي وتواصي — SHEIN · AliExpress</button>' +
      '<button type="button" class="d-link" data-nav="account">حسابي<span class="arr">‹</span></button>' +
      '<a class="d-link" href="./about.html">من نحن<span class="arr">‹</span></a>' +
      '<a class="d-link" href="./terms.html">الشروط والأحكام<span class="arr">‹</span></a>' +
      '<a class="d-link" href="./privacy.html">سياسة الخصوصية<span class="arr">‹</span></a>' +
      '<div class="d-foot">محلي · <span class="eta-range"><bdi>3</bdi>–<bdi>5</bdi></span> أيام<br>' +
      'الموقع الرسمي: trendab.web.app<br>الإصدار ' + VERSION + "</div>";
    $("drawerWrap").hidden = false;
  }
  function closeDrawer() { $("drawerWrap").hidden = true; }
  function openSheet(html) { $("sheet").innerHTML = html; $("sheetWrap").hidden = false; observeImgs($("sheet")); }
  function closeSheet() { $("sheetWrap").hidden = true; $("sheet").innerHTML = ""; }
  function openAi() {
    openSheet("<h3>اسأل تريند</h3>" + '<div class="ai-msgs" id="aiMsgs">' +
      state.aiMsgs.map(function (m) { return '<div class="ai-msg ' + m.role + '">' + esc(m.text) + "</div>"; }).join("") +
      '</div><form class="ai-form" id="aiForm"><input id="aiInput" placeholder="اكتب سؤالك هنا..." autocomplete="off">' +
      '<button type="submit" class="btn-primary">إرسال</button></form>');
  }
  function openGlobal(brand) {
    openSheet("<h3>طلب عالمي من " + esc(brand) + "</h3>" +
      '<p style="font-size:13px;font-weight:700;color:var(--muted);line-height:1.9">الصق رابط المنتج من ' + esc(brand) +
      " وسنتواصل معك لتأكيد السعر والشحن إلى سوريا قبل أي دفع.</p>" +
      '<form id="globalForm"><div class="field"><label for="gLink">رابط المنتج</label>' +
      '<input id="gLink" inputmode="url" placeholder="https://..."></div>' +
      '<div class="field"><label for="gNote">المقاس / اللون / ملاحظات</label><input id="gNote"></div>' +
      '<button type="submit" class="btn-primary" style="width:100%">إرسال طلب التواصي عبر واتساب</button></form>');
    $("globalForm").dataset.brand = brand;
  }

  /* ===== Turnstile والدفع ===== */
  var tsScriptPromise = null;
  function loadTurnstile() {
    if (window.turnstile) return Promise.resolve();
    if (!tsScriptPromise) tsScriptPromise = new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true; s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
    return tsScriptPromise;
  }
  function mountTurnstile() {
    var box = $("turnstileBox"); if (!box) return;
    state.tsToken = "";
    loadTurnstile().then(function () {
      if (!$("turnstileBox") || !window.turnstile) return;
      box.innerHTML = "";
      try {
        state.tsWidget = window.turnstile.render(box, {
          sitekey: TURNSTILE_KEY,
          appearance: "interaction-only",
          retry: "auto",
          "retry-interval": 4000,
          callback: function (tok) { state.tsToken = tok || ""; },
          "expired-callback": function () {
            state.tsToken = "";
            try { window.turnstile.reset(state.tsWidget); } catch (e) {}
          },
          "error-callback": function () {
            state.tsToken = "";
            box.innerHTML = '<span class="ts-note">ضعف في الاتصال بالتحقق الأمني — سيحاول الخادم قبول طلبك مباشرة إن أمكن.</span>';
          }
        });
      } catch (e) {
        state.tsToken = "";
      }
    }).catch(function () {
      state.tsToken = "";
    });
  }
  function applyCoupon(code) {
    var sc = state.cfg || {}, msg = $("couponMsg");
    var want = String(sc.promoCouponCode || "").trim().toUpperCase();
    var pct = num(sc.promoCouponPercent);
    if (code && want && code.toUpperCase() === want && pct > 0) {
      state.coupon = { code: code.toUpperCase(), percent: pct };
      render();
      var m = $("couponMsg"); if (m) { m.className = "coupon-msg ok"; m.textContent = "تم تطبيق خصم " + pct + "%"; }
    } else {
      state.coupon = null;
      if (msg) { msg.className = "coupon-msg bad"; msg.textContent = code ? "الكوبون غير صالح" : ""; }
    }
  }
  function submitOrder(ev) {
    ev.preventDefault();
    if (state.submitting) return;
    if ($("coTrap") && $("coTrap").value) { return; }
    var name = ($("coName").value || "").trim();
    var phoneRaw = ($("coPhone").value || "").replace(/\D/g, "");
    var gov = $("coGov").value, addr = ($("coAddr").value || "").trim(), notes = ($("coNotes").value || "").trim();
    if (!name) { toast("أدخل الاسم الكامل قبل تأكيد الطلب"); $("coName").focus(); return; }
    if (phoneRaw.length < 7) { toast("أدخل رقم هاتف صحيح (7 أرقام على الأقل) قبل تأكيد الطلب"); $("coPhone").focus(); return; }
    if (!addr) { toast("أدخل العنوان بالتفصيل قبل تأكيد الطلب"); $("coAddr").focus(); return; }
    if (!$("consentChk").checked) { toast("وافق على الشروط والأحكام وسياسة الخصوصية أولاً"); return; }
    var t = cartTotals();
    if (t.allGlobal && state.payMethod === "sham") {
      var ref = $("shamRef") ? $("shamRef").value.trim() : "";
      if (!ref) { toast("أدخل رقم عملية تحويل شام كاش"); if ($("shamRef")) $("shamRef").focus(); return; }
    }
    state.profile = { name: name, phone: phoneRaw, gov: gov, address: addr };
    saveJson(KEYS.PROFILE, state.profile);
    var items = selItems();
    if (!items.length) { toast("اختر منتجًا واحدًا على الأقل من السلة"); return; }
    var phone = "+963" + phoneRaw.replace(/^963/, "").replace(/^0/, "");
    var sig = [name, phone, gov + " " + addr, t.total, state.coupon ? state.coupon.code : "",
      items.map(function (it) { return (it.productId || it.id) + ":" + (num(it.qty) || 1) + ":" + (it.size || "") + ":" + (it.color || ""); }).join(",")].join("|");
    if (state.pendingSig !== sig) {
      var alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", oid0 = "ORD-";
      var buf = new Uint8Array(10); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(buf) : buf.forEach(function (_, i) { buf[i] = Math.random() * 256; });
      buf.forEach(function (b) { oid0 += alphabet[b % alphabet.length]; });
      state.pendingSig = sig; state.pendingId = oid0;
    }
    var now = new Date();
    var payload = {
      id: state.pendingId, customer: name, phone: phone, governorate: gov,
      address: gov + " — " + addr,
      items: items.map(function (it) {
        var unit = num(it.priceSyp) || 0, q = num(it.qty) || 1;
        var pct = state.coupon ? Math.min(90, num(state.coupon.percent)) : 0;
        var unitFinal = pct > 0 ? roundSyp(unit * (1 - pct / 100)) : unit;
        return { id: it.id, productId: it.productId || it.id, code: it.code || "", name: it.name,
          size: it.size || "", color: it.color || "", qty: q, priceUsd: num(it.priceUsd),
          origin: it.isGlobal || it.origin === "global" ? "global" : "local", selected: true,
          image: (it.image && it.image.indexOf("data:") !== 0) ? it.image : "",
          unitSyp: unit, unitSypFinal: unitFinal, lineSyp: unitFinal * q };
      }),
      totalUsd: Math.round(items.reduce(function (a, it) { return a + num(it.priceUsd) * (num(it.qty) || 1); }, 0) *
        (state.coupon ? (1 - Math.min(90, num(state.coupon.percent)) / 100) : 1) * 100) / 100,
      couponCode: state.coupon ? state.coupon.code : "",
      notes: notes, status: "قيد المراجعة",
      createdAt: now.toLocaleTimeString("ar-SY", { hour: "2-digit", minute: "2-digit" }),
      ts: now.getTime(), date: now.toISOString().slice(0, 10),
      subtotalSyp: t.sub, discountSyp: t.disc, totalSyp: t.total,
      rateGlobal: num(state.exchangeRate) || 156, rateLocal: num(state.localExchangeRate) || 156,
      priceLock: "v661", turnstileToken: state.tsToken || "", source: "web-v819"
    };
    if (t.allGlobal && state.payMethod === "sham") {
      payload.paymentMethod = "shamcash"; payload.shamCashCurrency = "SYP";
      payload.shamCashAmountText = fmt(t.total);
      payload.shamCashTxId = $("shamRef") ? $("shamRef").value.trim() : "";
      payload.shamCashAccount = (state.cfg || {}).shamCashNumber || "";
    }
    state.submitting = true; render();
    fetch(apiBase() + "/api/create-order", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
    .then(function (res) {
      state.submitting = false;
      if (!res.ok || (res.j && res.j.error)) {
        toast("تعذّر إرسال الطلب الآن. تحقق من الاتصال وحاول مرة أخرى، أو تواصل معنا واتساب.");
        render(); return;
      }
      var oid = String((res.j && (res.j.orderId || (res.j.order && res.j.order.id) || res.j.id)) || state.pendingId);
      state.pendingSig = ""; state.pendingId = "";
      state.orders.unshift({ id: oid, status: "قيد المراجعة", totalSyp: t.total, phone: phone,
        date: new Date().toLocaleDateString("ar-SY"), items: payload.items });
      saveJson(KEYS.ORDERS, state.orders);
      state.cart = state.cart.filter(function (it) { return it.selected === false; }); state.coupon = null;
      if (!state.cart.length) { try { localStorage.setItem(KEYS.CART_CLEARED, String(Date.now())); } catch (e) {} }
      saveCart();
      navigate("#/account", true);
      toast("تم استلام طلبك بنجاح · " + oid);
    }).catch(function () {
      state.submitting = false;
      toast("تعذّر إرسال الطلب الآن. تحقق من الاتصال وحاول مرة أخرى، أو تواصل معنا واتساب.");
      render();
    });
  }
  function trackOrder() {
    var inp = $("trackInput"), msg = $("trackMsg"), id = (inp.value || "").trim().toUpperCase();
    if (!id) { msg.className = "coupon-msg bad"; msg.textContent = "أدخل رقم الطلب أولاً"; return; }
    msg.className = "coupon-msg"; msg.textContent = "جارٍ البحث عن الطلب…";
    fetch(apiBase() + "/api/order-status", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: id, phoneLast4: String((state.profile || {}).phone || "").replace(/\D/g, "").slice(-4) }) })
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (j) {
        var st = j && (j.status || (j.order && j.order.status));
        msg.className = "coupon-msg " + (st ? "ok" : "bad");
        msg.textContent = st ? ("حالة الطلب " + id + ": " + st) : "لم نجد طلبًا بهذا الرقم. تأكد من الرقم وحاول مرة أخرى.";
      }).catch(function () {
        msg.className = "coupon-msg bad"; msg.textContent = "تعذّر التتبع الآن. تحقق من الاتصال وحاول مرة أخرى.";
      });
  }

  /* ===== الأحداث: تفويض واحد ===== */
  function bindEvents() {
    document.addEventListener("click", function (e) {
      var t = e.target;
      var wish = t.closest("[data-wish]");
      if (wish) { e.preventDefault(); e.stopPropagation(); toggleWish(wish.dataset.wish, wish); return; }
      var gcEl = t.closest("[data-go-cat]");
      if (gcEl) { closeDrawer(); goCat(gcEl.dataset.goCat); return; }
      var nav = t.closest("[data-nav]");
      if (nav) {
        closeDrawer();
        var n = nav.dataset.nav;
        if (n === "home") resetHome();
        else if (n === "categories") navigate("#/categories");
        else navigate("#/" + n);
        return;
      }
      var open = t.closest("[data-open-prod]");
      if (open && !t.closest("button,a")) { navigate("#/product/" + encodeURIComponent(open.dataset.openProd)); return; }
      var dot = t.closest("[data-hero-dot]");
      if (dot) { setHero(num(dot.dataset.heroDot)); return; }
      var thumb = t.closest("[data-thumb]");
      if (thumb) { state.selImg = num(thumb.dataset.thumb); render(); return; }
      var col = t.closest("[data-color]");
      if (col) { state.selColor = col.dataset.color; pickColorImage(); render(); return; }
      var siz = t.closest("[data-size]");
      if (siz) { state.selSize = siz.dataset.size; render(); return; }
      var qty = t.closest("[data-qty]");
      if (qty) {
        state.selQty = Math.max(1, Math.min(99, state.selQty + num(qty.dataset.qty)));
        var c = state.byId[state.route.id], pr = priceOf(c);
        $("qtyVal").textContent = state.selQty;
        $("prodTotal").textContent = fmt(pr.now * state.selQty);
        $("sbTotal").textContent = fmt(pr.now * state.selQty);
        return;
      }
      if (t.closest("[data-add-cart]") || t.closest("[data-buy-now]")) {
        var buy = !!t.closest("[data-buy-now]");
        var pc = state.byId[state.route.id]; if (!pc) return;
        if (!pc.inStock) { toast("نفذت كمية هذا المنتج"); return; }
        var missing = validateSelection(pc);
        if (missing) { flagMissing(missing); return; }
        addToCart(pc, state.selSize, state.selColor, state.selQty);
        if (buy) navigate("#/checkout"); /* إتمام الطلب الآن: دفع داخل الموقع، بلا واتساب أصلًا */
        else toast("✓ تمت الإضافة");
        return;
      }
      if (t.closest("[data-contact-wa]")) {
        var cc = state.byId[state.route.id];
        var txt = cc ? ("مرحبًا TrendAB، أستفسر عن: " + cc.name) : "مرحبًا TrendAB";
        window.open("https://wa.me/" + state.wa + "?text=" + encodeURIComponent(txt), "_blank", "noopener");
        return;
      }
      var cq = t.closest("[data-cart-qty]");
      if (cq) {
        var parts = cq.dataset.cartQty.split(":"), idx = num(parts[0]), d = num(parts[1]);
        if (state.cart[idx]) {
          state.cart[idx].qty = Math.max(1, (num(state.cart[idx].qty) || 1) + d);
          saveCart(); render();
        }
        return;
      }
      var cd = t.closest("[data-cart-del]");
      if (cd) { state.cart.splice(num(cd.dataset.cartDel), 1); saveCart(); render(); return; }
      if (t.closest("[data-cart-clear]")) {
        state.cart = [];
        try { localStorage.setItem(KEYS.CART_CLEARED, String(Date.now())); } catch (err) {}
        saveCart(); render(); return;
      }
      if (t.closest("[data-load-more]")) {
        if (state.route.name === "cat") state.catShown += 24;
        if (state.route.name === "search") state.searchShown += 24;
        render(); return;
      }
      var pay = t.closest("[data-pay]");
      if (pay) {
        /* حفظ ما كتبه الزبون قبل إعادة الرسم */
        preserveCheckout();
        state.payMethod = pay.dataset.pay; render(); restoreCheckout(); return;
      }
      if (t.closest("[data-coupon]")) { preserveCheckout(); applyCoupon(($("couponInput").value || "").trim()); restoreCheckout(); return; }
      if (t.closest("[data-track]")) { trackOrder(); return; }
      if (t.closest("[data-save-profile]")) {
        state.profile = { name: $("pfName").value.trim(), phone: $("pfPhone").value.trim(), gov: $("pfGov").value };
        state.gov = state.profile.gov; saveJson(KEYS.PROFILE, state.profile);
        try { localStorage.setItem(KEYS.GOV, state.gov); } catch (err) {}
        toast("تم حفظ البيانات"); return;
      }
      if (t.closest("[data-retry]")) { state.loading = true; render(); loadData(true); return; }
      var glob = t.closest("[data-global-order]");
      if (glob) { closeDrawer(); openGlobal(glob.dataset.globalOrder); return; }
    });
    document.addEventListener("submit", function (e) {
      if (e.target.id === "checkoutForm") { submitOrder(e); return; }
      if (e.target.id === "aiForm") {
        e.preventDefault();
        var v = $("aiInput").value.trim(); if (!v) return;
        state.aiMsgs.push({ role: "me", text: v }); openAi();
        fetch(((state.cfg || {}).aiProxyUrl && /^https:\/\//.test(state.cfg.aiProxyUrl)) ? state.cfg.aiProxyUrl : apiBase() + "/api/chat", { method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: v }) })
          .then(function (r) { return r.json().catch(function () { return {}; }); })
          .then(function (j) {
            state.aiMsgs.push({ role: "bot", text: String((j && (j.reply || j.answer || j.text)) ||
              "شكرًا لرسالتك. يمكنك أيضًا التواصل معنا عبر واتساب للمساعدة المباشرة.") });
            if (!$("sheetWrap").hidden) openAi();
          }).catch(function () {
            state.aiMsgs.push({ role: "bot", text: "تعذّر الرد الآن. جرّب مرة أخرى أو تواصل معنا عبر واتساب." });
            if (!$("sheetWrap").hidden) openAi();
          });
        return;
      }
      if (e.target.id === "globalForm") {
        e.preventDefault();
        var link = $("gLink").value.trim(), note = $("gNote").value.trim(), brand = e.target.dataset.brand || "";
        if (!link) { toast("الصق رابط المنتج أولاً"); return; }
        var txt = "طلب تواصي من " + brand + "\nالرابط: " + link + (note ? "\nملاحظات: " + note : "");
        window.open("https://wa.me/" + state.wa + "?text=" + encodeURIComponent(txt), "_blank", "noopener");
        closeSheet(); return;
      }
    });
    document.addEventListener("change", function (e) {
      if (e.target.id === "sortSel") { state.sort = e.target.value; render(); }
      if (e.target.id === "consentChk") state.consent = e.target.checked;
    });
    var searchTimer = null;
    $("searchInput").addEventListener("input", function (e) {
      var v = e.target.value;
      if (searchTimer) clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        state.searchQ = v; state.searchShown = 24;
        if (v.trim()) navigate("#/search?q=" + encodeURIComponent(v.trim()), state.route.name === "search");
        else if (state.route.name === "search") render();
      }, 280);
    });
    $("drawerBtn").addEventListener("click", openDrawer);
    $("drawerScrim").addEventListener("click", closeDrawer);
    $("sheetScrim").addEventListener("click", closeSheet);
    $("brandBtn").addEventListener("click", resetHome);
    $("cartBtn").addEventListener("click", function () { navigate("#/cart"); });
    $("aiBtn").addEventListener("click", openAi);
    $("floatAi").addEventListener("click", openAi);
    $("themeBtn").addEventListener("click", function () {
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      if (dark) document.documentElement.removeAttribute("data-theme");
      else document.documentElement.setAttribute("data-theme", "dark");
      try { localStorage.setItem(KEYS.THEME, dark ? "light" : "dark"); } catch (e) {}
    });
    window.addEventListener("popstate", onRoute);
    window.addEventListener("online", function () { setOffline(false); loadData(true); });
    window.addEventListener("offline", function () { setOffline(true); });
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && navigator.onLine) loadData(false);
    });
    window.addEventListener("storage", function (e) {
      if (e.key === KEYS.CART) { state.cart = loadJson(KEYS.CART, []); updateBadges(); if (state.route.name === "cart") render(); }
      if (e.key === KEYS.WISH) { state.wish = loadJson(KEYS.WISH, []); updateBadges(); }
    });
    /* سحب بين صفحات الفئات + سحب البانر */
    var tsX = 0, tsY = 0, tsT = 0;
    document.addEventListener("touchstart", function (e) {
      var t = e.touches[0]; tsX = t.clientX; tsY = t.clientY; tsT = Date.now();
    }, { passive: true });
    document.addEventListener("touchend", function (e) {
      var t = e.changedTouches[0], dx = t.clientX - tsX, dy = t.clientY - tsY;
      if (Date.now() - tsT > 650 || Math.abs(dx) < 72 || Math.abs(dy) > 56) return;
      if (e.target.closest(".rail,.circles,.cat-tabs,.thumbs,.drawer,.sheet")) return;
      if (e.target.closest("#hero")) { setHero(state.heroIdx + (dx > 0 ? -1 : 1)); return; }
      var r = state.route;
      if (r.name !== "cat" && r.name !== "home") return;
      var idx = CATS.map(function (c) { return c.id; }).indexOf(r.name === "home" ? "all" : r.cat);
      /* سحب لليمين: نحو «الكل». سحب لليسار: الفئة التالية */
      var next = dx > 0 ? idx - 1 : idx + 1;
      if (next < 0 || next >= CATS.length) return;
      goCat(CATS[next].id);
    }, { passive: true });
    /* عائمات تختفي أثناء التمرير وترجع عند الوقوف، بلا قفز */
    var floatTimer = null;
    window.addEventListener("scroll", function () {
      $("floaters").classList.add("hide");
      if (floatTimer) clearTimeout(floatTimer);
      floatTimer = setTimeout(updateFloaters, 650);
    }, { passive: true });
  }
  var checkoutDraft = null;
  function preserveCheckout() {
    if (!$("checkoutForm")) return;
    checkoutDraft = { name: $("coName").value, phone: $("coPhone").value, gov: $("coGov").value,
      addr: $("coAddr").value, notes: $("coNotes").value, consent: $("consentChk").checked,
      shamRef: $("shamRef") ? $("shamRef").value : "" };
  }
  function restoreCheckout() {
    if (!checkoutDraft || !$("checkoutForm")) return;
    $("coName").value = checkoutDraft.name; $("coPhone").value = checkoutDraft.phone;
    $("coGov").value = checkoutDraft.gov; $("coAddr").value = checkoutDraft.addr;
    $("coNotes").value = checkoutDraft.notes; $("consentChk").checked = checkoutDraft.consent;
    state.consent = checkoutDraft.consent;
    if ($("shamRef")) $("shamRef").value = checkoutDraft.shamRef;
  }
  function setHero(i) {
    var bs = banners(); if (!bs.length) return;
    state.heroIdx = ((i % bs.length) + bs.length) % bs.length;
    var track = $("heroTrack");
    if (track) { var sl = track.querySelector(".hero-slide"); var step = sl ? sl.offsetWidth + 10 : 0; track.style.transform = "translateX(" + (state.heroIdx * step) + "px)"; }
    document.querySelectorAll(".hero-dots .dot").forEach(function (d, di) {
      d.classList.toggle("on", di === state.heroIdx);
    });
  }
  function setOffline(off) {
    document.body.classList.toggle("offline", !!off);
    $("netBar").hidden = !off;
  }

  /* ===== إقلاع ===== */
  function init() {
    state.cart = loadJson(KEYS.CART, []);
    /* ترحيل: السلة القديمة كانت تخزّن اللون داخل حقل المقاس فيطلع مكرر */
    state.cart = (state.cart || []).map(function (it) {
      try {
        if (it && it.color && it.size && String(it.size).indexOf(String(it.color)) !== -1) {
          var parts = String(it.size).split("•").map(function (x) { return x.trim(); })
            .filter(function (x) { return x && x !== it.color; });
          it.size = parts.join(" • ");
        }
      } catch (e) {}
      return it;
    });
    state.wish = loadJson(KEYS.WISH, []);
    state.orders = loadJson(KEYS.ORDERS, []);
    state.profile = loadJson(KEYS.PROFILE, {});
    try { state.gov = localStorage.getItem(KEYS.GOV) || state.profile.gov || "حلب"; } catch (e) {}
    state.route = parseRoute();
    if (state.route.name === "search") { state.searchQ = state.route.q || ""; $("searchInput").value = state.searchQ; }
    bindEvents();
    setOffline(!navigator.onLine);
    render();
    loadData(false);
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", function () {
        navigator.serviceWorker.register("./sw.js?v=821").catch(function () {});
      });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
