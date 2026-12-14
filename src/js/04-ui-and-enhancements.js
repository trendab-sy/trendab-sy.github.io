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

