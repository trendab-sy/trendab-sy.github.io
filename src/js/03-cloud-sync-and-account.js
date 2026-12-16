// 03: المزامنة السحابية مع Firebase، الحساب، والتقييمات
const CLOUD_DB_URL = "https://bushra-online-4f2d7-default-rtdb.firebaseio.com";

// لا نسمح بوصول مفاتيح AI/أسرار من إعدادات عامة إلى المتصفح أو التخزين المحلي.
function tdSanitizeStoreConfig(input) {
  if (!input || "object" != typeof input || Array.isArray(input)) return {};
  var blocked = /^(aiPublicKey|allowClientAiKey|geminiApiKey|googleApiKey|apiKey|secret|secretKey|privateKey|accessToken|refreshToken|password)$/i;
  var out = {};
  Object.keys(input).forEach(function (k) {
    if (blocked.test(k)) return;
    var v = input[k];
    if (v && "object" == typeof v && !Array.isArray(v)) out[k] = tdSanitizeStoreConfig(v);
    else if (Array.isArray(v)) out[k] = v.map(function (x) { return x && "object" == typeof x && !Array.isArray(x) ? tdSanitizeStoreConfig(x) : x; });
    else out[k] = v;
  });
  out.allowClientAiKey = !1;
  return out;
}
window.tdSanitizeStoreConfig = tdSanitizeStoreConfig;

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
          ...tdSanitizeStoreConfig(data.storeConfig)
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
    if (er) {
      var payload = null;
      try { payload = await er.clone().json(); } catch (_) {}
      if (er.ok && payload && payload.ok) return;
      // أي رفض صريح من Worker نهائي: لا نتجاوزه بكتابة مباشرة بسعر العميل.
      if (payload && payload.ok === !1) return;
    }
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
}(), function() {
  try {
    var _cid = window.BUSHRA_CLIENT_ID;
    if (_cid && /^c_[a-f0-9]{32,64}$/.test(_cid)) {
      if (window.TrendABAndroid && typeof window.TrendABAndroid.setClientId === "function") window.TrendABAndroid.setClientId(_cid);
      else if (window.TrendABNative && typeof window.TrendABNative.setClientId === "function") window.TrendABNative.setClientId(_cid);
    }
  } catch (_) {}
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
  window.state && (window.state.wishlist = [ ...wishlistIds ]), window.tdSaveWishlistToCloud && window.tdSaveWishlistToCloud([ ...wishlistIds ]), window.tdSyncWatchedAndCart && window.tdSyncWatchedAndCart();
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
    return `\n              <div onclick="openProductModal('${window.__safeId(p.id)}')" style="width:146px; min-width:146px; max-width:146px;" class="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm cursor-pointer flex flex-col">\n                <div style="height:126px; width:100%; overflow:hidden;" class="relative bg-stone-100">\n                  <img loading="lazy" decoding="async" src="${window.__esc(window.__safeUrl(p.image))}" alt="${window.__esc(p.name)}" class="w-full h-full object-cover" />\n                  <span class="absolute top-1.5 left-1.5 bg-rose-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">-${disc}%</span>\n                </div>\n                <div class="p-2 space-y-1">\n                  <div class="text-[11px] font-extrabold text-stone-900 line-clamp-1">${window.__esc(p.name)}</div>\n                  <div class="flex items-center justify-between gap-2 mt-1"><div class="text-xs font-extrabold text-stone-900">${"USD" === state.currency || tdIsGlobalProd(p) ? formatUsd(finalUsd) : formatSyp(finalUsd)}</div></div>\n                </div>\n              </div>\n            `;
  })).join("")) : fdSec.classList.add("hidden"));
  const featBox = document.getElementById("featuredProductsCarousel");
  if (featBox) {
    const items = state.products.filter((p => !1 !== p.inStock)).slice(0, 12);
    featBox.innerHTML = items.map((p => {
      const disc = Number(p.discount || 0), finalUsd = getDiscountedUsd(p);
      return `\n            <div onclick="openProductModal('${window.__safeId(p.id)}')" style="width:146px; min-width:146px; max-width:146px;" class="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm cursor-pointer flex flex-col">\n              <div style="position:relative;height:126px;width:100%;overflow:hidden;background:#f5f5f4;flex:none;">\n                <img loading="lazy" decoding="async" src="${window.__esc(window.__safeUrl(p.image))}" alt="${window.__esc(p.name)}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" />\n                ${disc > 0 ? `<span style="position:absolute;top:6px;left:6px;background:#e11d48;color:#fff;font-size:10px;font-weight:800;padding:2px 7px;border-radius:9999px;">-${disc}%</span>` : ""}\n              </div>\n              <div class="p-2 space-y-1">\n                <div style="font-size:9.5px;font-weight:800;color:${"global" === p.origin ? "#1d4ed8" : "#047857"};">${"global" === p.origin ? "🌍 عالمي" : "🏪 محلي"}</div>\n                <div class="text-[11px] font-extrabold text-stone-900 line-clamp-1">${window.__esc(p.name)}</div>\n                <div class="flex items-center justify-between gap-2 mt-1"><div class="text-xs font-extrabold text-stone-900">${"USD" === state.currency || tdIsGlobalProd(p) ? formatUsd(finalUsd) : formatSyp(finalUsd)}</div></div>\n              </div>\n            </div>\n          `;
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
      return `\n              <div onclick="openProductModal('${window.__safeId(p.id)}')" class="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer flex flex-col">\n                <div class="relative aspect-[3/4] bg-stone-100 overflow-hidden" style="position:relative;width:100%;height:215px;overflow:hidden;flex:none;">\n                  <img loading="lazy" decoding="async" src="${window.__esc(window.__safeUrl(p.image))}" alt="${window.__esc(p.name)}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" class="w-full h-full object-cover ${isOut ? "opacity-60" : ""}" />\n                  <span class="absolute top-2 right-2 text-[10px] font-bold bg-stone-900/80 text-white px-2 py-0.5 rounded-full">${p.subCategory || p.category}</span>\n                  ${disc > 0 && !isOut ? `<span class="absolute top-2 left-2 text-[10px] font-extrabold bg-rose-600 text-white px-2 py-0.5 rounded-full shadow">-${disc}%</span>` : ""}\n                  <button type="button" onclick="toggleWishlist('${window.__safeId(p.id)}', event)" class="pc-wishlist-btn absolute top-2 left-2 z-20 rounded-full flex items-center justify-center" aria-label="${liked ? "إزالة من المفضلة" : "إضافة للمفضلة"}" aria-pressed="${liked ? "true" : "false"}"><svg class="pc-wishlist-heart-svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></button>\n                  <div class="absolute bottom-2 right-2">${getOriginBadgeHtml(p, !0)}</div>\n                  ${isOut ? '<div class="absolute inset-0 bg-stone-900/50 flex items-center justify-center"><span class="bg-red-600 text-white text-xs font-extrabold px-3 py-1 rounded-full shadow">نفذت الكمية</span></div>' : ""}\n                </div>\n                <div class="p-3 flex-1 flex flex-col justify-between space-y-2">\n                  <div>\n                    <div class="text-[10px] font-bold theme-accent-text text-amber-700">${window.__esc(p.brand ? p.brand : p.category || "")}</div>\n                    <h3 class="text-xs sm:text-sm font-extrabold text-stone-900 line-clamp-1 mt-0.5">${window.__esc(p.name)}</h3>\n                  </div>\n                  <div>\n                    <div class="flex items-baseline flex-wrap gap-1">\n                      <span class="text-sm font-extrabold text-stone-900 whitespace-nowrap">${primaryPrice}</span>\n                      ${oldPriceHtml}\n                    </div>\n                    <div class="text-[11px] font-bold text-stone-500">${secondaryPrice}</div>\n                  </div>\n                </div>\n              </div>\n            `;
    })).join(""));
  } else {
    grid && (delete grid.dataset.tdGridSig, grid.innerHTML = ""), empty?.classList.remove("hidden");
    try {
      const sw = document.getElementById("emptySuggestionsWrap"), sg = document.getElementById("emptySuggestionsGrid"), pool = (state.products || []).filter((p => p && !1 !== p.inStock));
      if (sw && sg && pool.length) {
        const picks = [ ...pool ].sort((() => Math.random() - .5)).slice(0, 6);
        sg.innerHTML = picks.map((p => {
          const fUsd = "function" == typeof getDiscountedUsd ? getDiscountedUsd(p) : Number(p.priceUsd || 0), pr = "USD" === state.currency || tdIsGlobalProd(p) ? "function" == typeof formatUsd ? formatUsd(fUsd) : "$" + fUsd : "function" == typeof formatSyp ? formatSyp(fUsd) : fUsd + " ل.س";
          return `<div role="button" tabindex="0" onclick="openProductModal('${window.__safeId(p.id)}')" class="td-empty-sug-card" style="width:108px;flex-shrink:0;border-radius:12px;padding:5px;display:flex;flex-direction:column;gap:4px;cursor:pointer;text-align:right;box-shadow:0 1px 4px rgba(0,0,0,0.04);">\n                <div class="td-empty-sug-img" style="height:86px;width:100%;border-radius:8px;overflow:hidden;"><img src="${window.__esc(window.__safeUrl(p.image))}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" loading="lazy"></div>\n                <div class="td-empty-sug-title" style="font-size:10.5px;line-height:1.25;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${String(p.name || "").replace(/[&<>"]/g, (c => ({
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
      var act = ("string" == typeof active && 0 === active.indexOf("__imgidx__")) ? b.getAttribute("data-img-idx") === active.slice(10) : b.getAttribute("data-color") === active;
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
  if ("كما بالصورة" === chosenColor || /^شكل\s*\d+$/.test(chosenColor)) chosenColor = "";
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
    ...tdSanitizeStoreConfig(data.storeConfig)
  }), saveState(), applyStoreConfig(), syncHeaderLinks(), window.__tdSafeRenderShop(renderShop), 
  "cart" === activeTab && renderCart());
}

function applyCloudConfigData(cfg) {
  /[?&]preview=draft\b/.test(location.search) || cfg && "object" == typeof cfg && (window._cloudStoreLoaded = !0, 
  cfg.exchangeRate && (state.exchangeRate = Number(cfg.exchangeRate) || state.exchangeRate), 
  cfg.whatsappNumber && (state.whatsappNumber = cfg.whatsappNumber), cfg.facebookUrl && (state.facebookUrl = cfg.facebookUrl), 
  state.storeConfig = {
    ...state.storeConfig || {},
    ...tdSanitizeStoreConfig(cfg)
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
  list && (custNotifications.length ? list.innerHTML = custNotifications.map((n => `\n        <div onclick="document.getElementById('custNotifModal').classList.add('hidden'); document.getElementById('custNotifModal').classList.remove('flex'); if('${String(n.productId || "").replace(/[^\w-]/g, "")}') openProductModal('${window.__safeId(n.productId || "")}');" class="flex items-center gap-2.5 p-2.5 rounded-2xl border border-stone-200 bg-stone-50 cursor-pointer">\n          ${n.image ? `<img src="${__esc(window.__safeUrl(n.image))}" alt="" class="w-11 h-11 rounded-xl object-cover shrink-0" />` : '<div class="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">🔔</div>'}\n          <div class="min-w-0 flex-1">\n            <div class="text-xs font-extrabold text-stone-900 truncate">${__esc(n.title || "إشعار المتجر")}</div>\n            <div class="text-[11px] text-stone-600 line-clamp-2">${__esc(n.body || "")}</div>\n            <div class="text-[10px] text-stone-400 mt-0.5">${__esc(n.time || "")}</div>\n          </div>\n        </div>\n      `)).join("") : list.innerHTML = '<div class="text-center text-xs text-stone-400 py-6">لا توجد إشعارات حالياً</div>');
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
  document.getElementById("custNotifDot")?.classList.remove("hidden"); if (window.__tdNotifPrefs && window.__tdNotifPrefs.offers === false) return; document.getElementById("pushNotifBanner"), 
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
      return `\n            <div onclick="window.closeAiAssistModal(); openProductModal('${String(p.id).replace(/[^\w-]/g, "")}');" class="mt-2 flex items-center gap-2 p-2 rounded-xl bg-stone-50 border border-stone-200 cursor-pointer">\n              <img src="${__esc(window.__safeUrl(p.image))}" alt="" class="w-11 h-11 rounded-lg object-cover shrink-0" />\n              <div class="min-w-0 flex-1">\n                <div class="text-xs font-extrabold text-stone-900 truncate">${__esc(p.name)}</div>\n                <div class="text-[10px] text-stone-500">${tdIsGlobalProd(p) ? "🌍 عالمي" : "🏪 محلي"} • ${tdIsGlobalProd(p) ? formatUsd(finalUsd) : `${formatSyp(finalUsd)} (${formatUsd(finalUsd)})`}</div>\n              </div>\n              <span class="text-[10px] font-extrabold text-amber-700">عرض ←</span>\n            </div>\n          `;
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
  BUSHRA_CLIENT_ID = localStorage.getItem("bushra_client_id_v1") || ckCid || "";
  // المعرفات القديمة C-#### قابلة للتخمين؛ نستبدلها بمعرف عشوائي قوي ونحتفظ برقم العرض القصير فقط.
  if (!/^c_[a-f0-9]{32,}$/i.test(BUSHRA_CLIENT_ID)) {
    if (BUSHRA_CLIENT_ID) localStorage.setItem("trendab_legacy_chat_id_v1", BUSHRA_CLIENT_ID);
    var _cidBytes = new Uint8Array(16);
    crypto.getRandomValues(_cidBytes);
    BUSHRA_CLIENT_ID = "c_" + Array.from(_cidBytes, function (b) { return b.toString(16).padStart(2, "0"); }).join("");
  }
  localStorage.setItem("bushra_client_id_v1", BUSHRA_CLIENT_ID), localStorage.getItem("trendab_chat_cid_v1") || localStorage.setItem("trendab_chat_cid_v1", "C-" + BUSHRA_CLIENT_ID.slice(-4).toUpperCase()),
  document.cookie = "trendab_cid=" + encodeURIComponent(BUSHRA_CLIENT_ID) + "; max-age=31536000; path=/; SameSite=Lax; Secure";
} catch (e) {
  BUSHRA_CLIENT_ID = "c_" + Date.now().toString(16) + Math.random().toString(16).slice(2) + Math.random().toString(16).slice(2);
}

window.BUSHRA_CLIENT_ID = BUSHRA_CLIENT_ID, pushMessageToCloud = async function(msgObj) {
  if (!CLOUD_DB_URL || !msgObj || !msgObj.id) return;
  const baseUrl = CLOUD_DB_URL.replace(/\/+$/, ""), cleanMsg = {
    ...msgObj,
    sender: "customer",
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
}, "serviceWorker" in navigator && location.protocol.startsWith("http") && !window.TrendABAndroid && navigator.serviceWorker.register("./sw.js?v=409", {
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
  const mb = document.getElementById("msgBadge"), hb = document.getElementById("hdrChatBadge");
  if (!mb && !hb) return;
  if ("messages" === activeTab) return markAllMessagesSeen(), mb && (mb.classList.add("hidden"), mb.textContent = "0"), hb && (hb.classList.add("hidden"), hb.style.display = "none", hb.textContent = "0"), void 0;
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
  mb && (mb.textContent = unread, mb.classList.toggle("hidden", 0 === unread)), hb && (hb.textContent = unread > 99 ? "99+" : String(unread), hb.classList.toggle("hidden", 0 === unread), hb.style.display = 0 === unread ? "none" : "inline-flex"), window.tdSyncWatchedAndCart && window.tdSyncWatchedAndCart();
})(), (window.tdSyncWatchedAndCart = function() {
  try {
    var br = window.TrendABAndroid || window.TrendABNative;
    if (!br) return;
    var idsSet = new Set();
    var cart = (window.state && Array.isArray(window.state.cart)) ? window.state.cart : [];
    cart.forEach(function(it) { if (it && (it.productId || it.id)) idsSet.add(String(it.productId || it.id)); });
    if (typeof wishlistIds !== "undefined" && wishlistIds) wishlistIds.forEach(function(id) { if (id) idsSet.add(String(id)); });
    var csv = Array.from(idsSet).sort().join(",");
    if (typeof br.syncWatchedProducts === "function" && window._tdLastWatchedCsv !== csv) {
      window._tdLastWatchedCsv = csv;
      br.syncWatchedProducts(csv);
    }
    var cnt = cart.reduce(function(a, it) { return a + (Number(it && it.qty) || 1); }, 0);
    var firstIt = cart[0] || null;
    var firstPid = firstIt ? String(firstIt.productId || firstIt.id || "") : "";
    var prod = (firstPid && window.state && Array.isArray(window.state.products)) ? window.state.products.find(function(x) { return x && String(x.id) === firstPid; }) : null;
    var pName = (prod && prod.name) || (firstIt && firstIt.name) || "منتجاتك المختارة";
    var pImg = (prod && (prod.image || (Array.isArray(prod.images) && prod.images[0]))) || (firstIt && firstIt.image) || "";
    if (!/^https:\/\//i.test(pImg)) pImg = "";
    var sig = cnt + "|" + firstPid;
    if (typeof br.syncCartReminder === "function" && window._tdLastCartSig !== sig) {
      window._tdLastCartSig = sig;
      if (cnt <= 0) br.syncCartReminder("", "", "", "", 0);
      else br.syncCartReminder("🛍️ سلتك في TrendAB بانتظارك!", pName + (cnt > 1 ? " و" + (cnt - 1) + " منتجات أخرى — لا تدع غيرك يسبقك إليها!" : " لا يزال متوفراً — أكمل طلبك الآن!"), pImg, firstPid, cnt);
    }
  } catch (_) {}
}), renderShop(), window.setStoreCurrency = function(curr) {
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



;(function(){
  try {
    var prefs = JSON.parse(localStorage.getItem('td_notif_prefs_v1') || '{}');
    var oc = prefs.ordersChat !== false;
    var of = prefs.offers !== false;
    window.__tdNotifPrefs = { ordersChat: oc, offers: of };
    function syncPrefs() {
      var p = {
        ordersChat: document.getElementById('tdPrefOrdersChat') ? !!document.getElementById('tdPrefOrdersChat').checked : true,
        offers: document.getElementById('tdPrefOffers') ? !!document.getElementById('tdPrefOffers').checked : true
      };
      window.__tdNotifPrefs = p;
      try { localStorage.setItem('td_notif_prefs_v1', JSON.stringify(p)); } catch(_) {}
      try {
        if (window.TrendABAndroid && typeof window.TrendABAndroid.setNotifPrefs === 'function') {
          window.TrendABAndroid.setNotifPrefs(p.ordersChat, p.offers);
        }
      } catch(_) {}
    }
    document.addEventListener('DOMContentLoaded', function() {
      var e1 = document.getElementById('tdPrefOrdersChat');
      var e2 = document.getElementById('tdPrefOffers');
      if (e1) { e1.checked = oc; e1.addEventListener('change', syncPrefs); }
      if (e2) { e2.checked = of; e2.addEventListener('change', syncPrefs); }
      try {
        if (window.TrendABAndroid && typeof window.TrendABAndroid.setNotifPrefs === 'function') {
          window.TrendABAndroid.setNotifPrefs(oc, of);
        }
      } catch(_) {}
    });
  } catch(_) {}
})();
