/* TrendAB v815 — navigation stack, swipe between category pages, local hero,
   image skeletons, product-page fixes, cart persistence. Design untouched. */
(function () {
  "use strict";
  if (window.__td815) return;
  window.__td815 = 1;

  /* ------------------------------------------------------------------ */
  /* 0a. Cart thumbnails: resolve from the catalog (data-URI images too)  */
  /* ------------------------------------------------------------------ */
  window.tdResolveCartItemImage = function (item) {
    try {
      var ps = (window.state && window.state.products) || [];
      var pid = item && (item.productId || item.id);
      for (var i = 0; i < ps.length; i++) {
        if (String(ps[i].id) === String(pid)) {
          var arr = [ps[i].image].concat(Array.isArray(ps[i].images) ? ps[i].images : []);
          for (var k = 0; k < arr.length; k++) if (arr[k] && /^(https?:|data:image)/i.test(arr[k])) return arr[k];
        }
      }
      var own = item && (item.image || "");
      return /^(https?:|data:image)/i.test(own) ? own : "";
    } catch (e) { return (item && item.image) || ""; }
  };

  /* ------------------------------------------------------------------ */
  /* 0. Category order — the one order used everywhere                   */
  /* ------------------------------------------------------------------ */
  var ORDER = [
    { label: "نسائي", key: "نسائي" },
    { label: "رجالي", key: "رجالي" },
    { label: "أطفال", key: "أطفال" },
    { label: "إكسسوارات", key: "إكسسوارات" },
    { label: "ساعات وإلكترونيات", key: "ساعات وإلكترونيات" }
  ];

  /* cache key that changes with the data, never with the build */
  function storeVer() {
    try {
      if (window.state && (window.state.updatedAt || window.state.storeUpdatedAt)) return String(window.state.updatedAt || window.state.storeUpdatedAt);
      var v = localStorage.getItem("bushra_store_ver");
      if (v) return String(v).replace(/\D/g, "").slice(0, 12) || "1";
    } catch (e) {}
    return "1";
  }
  function bust(u) {
    u = String(u || "");
    if (!u || /^data:/i.test(u) || /^blob:/i.test(u)) return u;
    if (/[?&]v=/.test(u)) return u;
    return u + (u.indexOf("?") > -1 ? "&" : "?") + "v=" + encodeURIComponent(storeVer());
  }

  function q(sel, root) { return (root || document).querySelector(sel); }
  function qa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function txt(el) { return el ? String(el.textContent || "").replace(/\s+/g, " ").trim() : ""; }

  /* ------------------------------------------------------------------ */
  /* 1. Router helpers                                                   */
  /* ------------------------------------------------------------------ */
  function currentIndex() {
    var h = location.hash || "";
    try { h = decodeURIComponent(h); } catch (e) {}
    var m = /^#\/category\/([^?]+)/.exec(h);
    if (!m) return -1;                      // home = before the first category
    var name = String(m[1] || "").trim();
    for (var i = 0; i < ORDER.length; i++) {
      if (ORDER[i].key === name || ORDER[i].label === name) return i;
    }
    if (name === "الكل" || name === "all") return -1;
    return -1;
  }

  function goRoute(route) {
    try {
      if (typeof window.navigate === "function") { window.navigate(route); return; }
    } catch (e) {}
    if (location.hash !== route) location.hash = route;
  }

  function goIndex(i) {
    if (i < 0) { goRoute("#/"); return; }
    if (i >= ORDER.length) i = ORDER.length - 1;
    goRoute("#/category/" + encodeURIComponent(ORDER[i].key));
  }

  function goCategory(key) { goRoute("#/category/" + encodeURIComponent(key)); }

  /* reset everything, as if the app had just been opened on the home page */
  function goHomeReset() {
    try { goRoute("#/"); } catch (e) {}
    try {
      window.activeCategory = "الكل";
      window.activeSubCategory = "الكل";
      window._quickFilter = "all";
      window._dealsOnlyFilter = false;
      window.wishlistFilterActive = false;
      if (typeof window.searchQuery !== "undefined") window.searchQuery = "";
      var si = document.getElementById("searchInput");
      if (si) si.value = "";
      if (typeof window.renderShop === "function") window.renderShop();
    } catch (e) {}
    setTimeout(function () {
      try { window.scrollTo({ top: 0, behavior: "auto" }); } catch (e) { window.scrollTo(0, 0); }
    }, 60);
  }

  /* ------------------------------------------------------------------ */
  /* 2. Swipe between standalone category pages                          */
  /* ------------------------------------------------------------------ */
  var NO_SWIPE = ".h-scroll, .td725-rail, [data-rail], #heroSlidesBar, #singleHeroBannerBox, " +
    "#quickFilterChips, #circularStoryRow, #tdCatRail, #modalGalleryWrap, #modalThumbsRow, " +
    ".td-deals-row, #flashDealsCarousel, #featuredProductsCarousel, #modalColors, #modalSizes, " +
    "input, textarea, select, [contenteditable='true'], #allCatsModal, #noonMenuDrawer, " +
    "#myAccountModal, #tdShamCashModal, #tdExtOrderModal, #productModal, #aboutStoreModal";

  function visible(el) {
    if (!el) return false;
    var cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return false;
    if (parseFloat(cs.opacity || "1") < 0.05) return false;
    if (cs.pointerEvents === "none") return false;
    var r = el.getBoundingClientRect();
    return r.height > 8 && r.width > 8;
  }

  function modalOpen() {
    var ids = ["#productModal", "#allCatsModal", "#noonMenuDrawer", "#myAccountModal",
      "#tdShamCashModal", "#tdExtOrderModal", "#aboutStoreModal", "#custNotifModal",
      "#aiAssistModal", "#chatProductModal", "#tdFullSearchPage"];
    for (var i = 0; i < ids.length; i++) {
      if (visible(q(ids[i]))) return true;
    }
    return false;
  }

  var t0 = 0, sx = 0, sy = 0, tracking = false, locked = false;

  document.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1) { tracking = false; return; }
    var t = e.target;
    if (t && t.closest && t.closest(NO_SWIPE)) { tracking = false; return; }
    tracking = true; locked = false;
    t0 = Date.now(); sx = e.touches[0].clientX; sy = e.touches[0].clientY;
  }, { passive: true });

  document.addEventListener("touchmove", function (e) {
    if (!tracking || locked || e.touches.length !== 1) return;
    var dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy;
    if (Math.abs(dy) > 26 && Math.abs(dy) > Math.abs(dx)) { locked = true; return; }  // vertical scroll wins
  }, { passive: true });

  document.addEventListener("touchend", function (e) {
    window.__td815why = window.__td815why || [];
    if (!tracking) { window.__td815why.push("notracking"); return; }
    tracking = false;
    if (locked) { window.__td815why.push("locked"); return; }
    if (modalOpen()) {
      var openIds = ["#productModal","#allCatsModal","#noonMenuDrawer","#myAccountModal","#tdShamCashModal","#tdExtOrderModal","#aboutStoreModal","#custNotifModal","#aiAssistModal","#chatProductModal","#tdFullSearchPage"].filter(function(id){return visible(q(id));});
      window.__td815why.push("modal:" + openIds.join(","));
      return;
    }
    var t = e.changedTouches && e.changedTouches[0];
    if (!t) return;
    var dx = t.clientX - sx, dy = t.clientY - sy;
    var dt = Date.now() - t0;
    if (Math.abs(dx) < 55) return;
    if (Math.abs(dx) < Math.abs(dy) * 1.6) return;
    var idx = currentIndex();
    if (dx < 0) goIndex(idx + 1);          // finger left  -> next category page
    else goIndex(idx - 1);                 // finger right -> previous page (ends on home)
  }, { passive: true });

  /* ------------------------------------------------------------------ */
  /* 3. Bottom nav: home button = full reset                             */
  /* ------------------------------------------------------------------ */
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var homeBtn = t.closest('.td-stp-nav-btn[data-td-arg="home"], .td-stp-nav-btn[data-tab="home"]');
    if (!homeBtn) {
      var nav = t.closest(".td-stp-nav-btn");
      if (nav && /الرئيسية/.test(txt(nav))) homeBtn = nav;
    }
    if (homeBtn) { goHomeReset(); }
  }, true);

  /* ------------------------------------------------------------------ */
  /* 4. Category chips: one canonical set, one order                     */
  /* ------------------------------------------------------------------ */
  var CANON = ["الكل", "نسائي", "رجالي", "أطفال", "إكسسوارات", "ساعات وإلكترونيات"];
  var ALIAS = { "إلكترونيات": "ساعات وإلكترونيات", "منوعات وإلكترونيات": "ساعات وإلكترونيات", "اكسسوارات": "إكسسوارات", "ساعات": "ساعات وإلكترونيات" };
  var chipBusy = false;
  function canonLabel(t) {
    t = String(t || "").replace(/\s*\(\d+\)\s*$/, "").trim();
    return ALIAS[t] || t;
  }
  function fixChips() {
    if (chipBusy) return;
    var box = q("#categoryChips");
    if (!box) return;
    var btns = qa("button", box);
    if (!btns.length) return;
    var seen = {};
    var missing = [];
    btns.forEach(function (b) {
      if (/toggleWishlistFilter/.test(b.getAttribute("data-td-click") || "")) { b.style.order = "9"; return; }
      var c = canonLabel(txt(b));
      if (CANON.indexOf(c) < 0) { b.style.display = "none"; return; }
      if (seen[c]) { b.style.display = "none"; return; }
      seen[c] = 1;
      if (txt(b) !== c) b.textContent = c;
      var arg = c === "الكل" ? "all" : "cat:" + c;
      if (b.getAttribute("data-td-arg") !== arg) b.setAttribute("data-td-arg", arg);
      b.style.display = "";
      b.style.order = String(CANON.indexOf(c));
    });
    CANON.forEach(function (c) { if (!seen[c]) missing.push(c); });
    if (missing.length) {
      chipBusy = true;
      var tpl = btns.filter(function (b) { return canonLabel(txt(b)) === "أطفال"; })[0] || btns[btns.length - 1];
      missing.forEach(function (c) {
        var nb = tpl.cloneNode(true);
        nb.textContent = c;
        nb.setAttribute("data-td-click", "selectCategory");
        nb.setAttribute("data-td-arg", c === "الكل" ? "all" : "cat:" + c);
        nb.style.display = "";
        nb.style.order = String(CANON.indexOf(c));
        box.appendChild(nb);
      });
      setTimeout(function () { chipBusy = false; }, 400);
    }
  }

  /* ------------------------------------------------------------------ */
  /* 5. Local hero images (database URL still wins if the file is absent)*/
  /* ------------------------------------------------------------------ */
  function localHero(img) { /* hero images come straight from the database */ }

  /* ------------------------------------------------------------------ */
  /* 6. Every image: size hints so the page never jumps                  */
  /* ------------------------------------------------------------------ */
  function sizeImages(root) {
    qa("img", root).forEach(function (img) {
      if (img.__td815sz) return;
      img.__td815sz = 1;
      if (img.closest("#heroSlidesBar, #singleHeroBannerBox")) {
        localHero(img);
        return;
      }
      if (img.closest("#circularStoryRow")) {
        if (!img.getAttribute("width")) { img.setAttribute("width", "64"); img.setAttribute("height", "64"); }
        return;
      }
      if (!img.getAttribute("width")) img.setAttribute("width", "300");
      if (!img.getAttribute("height")) img.setAttribute("height", "400");

    });
  }

  /* ------------------------------------------------------------------ */
  /* 6b. Wishlist heart: instant, correct colour, no animation            */
  /* ------------------------------------------------------------------ */
  function wishIds() {
    try {
      var a = JSON.parse(localStorage.getItem("bushra_wishlist_v1") || "[]");
      return Array.isArray(a) ? a.map(String) : [];
    } catch (e) { return []; }
  }
  function paintHeart(btn, on) {
    if (!btn) return;
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    var svg = btn.querySelector("svg");
    if (svg) {
      svg.setAttribute("fill", on ? "#e11d48" : "none");
      svg.setAttribute("stroke", on ? "#e11d48" : "#ffffff");
      svg.style.transition = "none";
      svg.style.animation = "none";
    }
    btn.style.transition = "none";
    btn.style.animation = "none";
  }
  function syncWishes() {
    var ids = wishIds();
    qa('[data-td-click="toggleWishlistItem"][data-td-arg]').forEach(function (b) {
      paintHeart(b, ids.indexOf(String(b.getAttribute("data-td-arg"))) > -1);
    });
    var mw = q("#modalWishBtn");
    if (mw) {
      var pid = "";
      try { pid = String((window.selectedModalProduct && window.selectedModalProduct.id) || ""); } catch (e) {}
      if (pid) paintHeart(mw, ids.indexOf(pid) > -1);
    }
  }
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var b = t.closest('[data-td-click="toggleWishlistItem"], #modalWishBtn');
    if (!b) return;
    var wasOn = b.getAttribute("aria-pressed") === "true";
    paintHeart(b, !wasOn);            // instant colour, same frame
    setTimeout(syncWishes, 0);
    setTimeout(syncWishes, 120);
  }, true);

  /* ------------------------------------------------------------------ */
  /* 7. Product page: title above gallery, no duplicate price line       */
  /* ------------------------------------------------------------------ */
  function fixModal() {
    var m = q("#productModal");
    if (!m || m.getBoundingClientRect().height < 40) return;
    var head = q("#modalHeaderRow", m), gal = q("#modalGalleryWrap", m);
    if (head && gal && head.previousElementSibling !== gal && gal.compareDocumentPosition(head) & Node.DOCUMENT_POSITION_FOLLOWING) {
      // header comes after gallery in the DOM -> move it before
      gal.parentNode.insertBefore(head, gal);
    }
    // option chips must never be blank
    qa("#modalSizes button, #modalColors button", m).forEach(function (b) {
      if (!txt(b)) {
        var v = b.getAttribute("data-color") || b.getAttribute("data-size") || b.getAttribute("title") || "";
        if (v) b.textContent = v;
      }
    });
    // a duplicated "price line" right under itself
    var priceText = txt(q("#modalPricePrimary", m));
    if (priceText) {
      var dups = qa("#modalPriceWrap > *", m).filter(function (el, i, arr) {
        return txt(el) === priceText && arr.filter(function (o) { return txt(o) === priceText; }).length > 1;
      });
      if (dups.length > 1) dups.slice(1).forEach(function (el) { el.style.display = "none"; });
    }
  }

  /* ------------------------------------------------------------------ */
  /* 8. Cart must survive a reload / a slow cloud sync                   */
  /* ------------------------------------------------------------------ */
  var CART_KEY = "bushra_cart_v1";
  var cartSnap = null, clearClicked = false, restored = false;
  try { cartSnap = localStorage.getItem(CART_KEY); } catch (e) {}

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t && t.closest && t.closest("#clearCartBtn")) clearClicked = true;
  }, true);

  function cartCount() {
    try {
      var raw = localStorage.getItem(CART_KEY);
      if (!raw) return 0;
      var v = JSON.parse(raw);
      if (Array.isArray(v)) return v.length;
      if (v && Array.isArray(v.items)) return v.items.length;
      return 0;
    } catch (e) { return 0; }
  }

  function keepCart() {
    if (restored || clearClicked) return;
    var snapCount = 0;
    try {
      var s = JSON.parse(cartSnap || "null");
      snapCount = Array.isArray(s) ? s.length : (s && Array.isArray(s.items) ? s.items.length : 0);
    } catch (e) {}
    if (snapCount < 1) return;
    if (cartCount() > 0) return;
    // the app wiped a non-empty cart on its own -> put it back
    restored = true;
    try {
      localStorage.setItem(CART_KEY, cartSnap);
      localStorage.setItem("td_cart_edited_at", String(Date.now()));
      var st = window.state;
      if (st && Array.isArray(st.cart) && !st.cart.length) {
        var parsed = JSON.parse(cartSnap);
        st.cart = Array.isArray(parsed) ? parsed : (parsed.items || []);
      }
      if (typeof window.renderCart === "function") window.renderCart();
      if (typeof window.updateCartBadge === "function") window.updateCartBadge();
    } catch (e) {}
  }

  /* ------------------------------------------------------------------ */
  /* 7b. List cards (.pc) that fell back to a placeholder get their image */
  /* ------------------------------------------------------------------ */
  function prodById(id) {
    try {
      var ps = (window.state && window.state.products) || [];
      for (var i = 0; i < ps.length; i++) if (String(ps[i].id) === String(id)) return ps[i];
    } catch (e) {}
    return null;
  }
  function imgOf(p) {
    if (!p) return "";
    var c = [p.image].concat(Array.isArray(p.images) ? p.images : []);
    for (var i = 0; i < c.length; i++) if (c[i] && /^(https?:|data:)/.test(String(c[i]))) return String(c[i]);
    return "";
  }
  function fixListImages() {
    qa("img").forEach(function (img) {
      var cur = img.getAttribute("src") || "";
      var isPh = !cur || cur.indexOf("td-ph.svg") > -1;
      var nw = img.naturalWidth || 0;
      if (!isPh && nw > 8) {
        if (img.classList.contains("td-img-hidden") || img.classList.contains("td-img-broken")) {
          img.classList.remove("td-img-hidden", "td-img-broken", "td686-broken-img");
          img.style.setProperty("opacity", "1", "important");
          img.style.setProperty("visibility", "visible", "important");
        }
        return;
      }
      if (!isPh) return;
      var real = img.getAttribute("data-v686-src") || img.getAttribute("data-orig") || "";
      if (!/^(https?:|data:image)/i.test(real)) {
        var card = img.closest("[data-pid]");
        real = card ? imgOf(prodById(card.getAttribute("data-pid"))) : "";
      }
      if (!/^(https?:|data:image)/i.test(real)) {
        var alt = String(img.getAttribute("alt") || "").trim();
        if (alt) {
          var ps = (window.state && window.state.products) || [];
          for (var i = 0; i < ps.length; i++) {
            if (String(ps[i].name || "").trim() === alt) { real = imgOf(ps[i]); break; }
          }
        }
      }
      if (!/^(https?:|data:image)/i.test(real)) return;
      img.__td815fix = 1;
      img.setAttribute("data-v686-src", real);
      img.removeAttribute("data-td-retry-src");
      img.classList.remove("td686-broken-img", "td-img-hidden", "td-img-broken", "td-wait-img");
      img.style.setProperty("opacity", "1", "important");
      img.style.setProperty("visibility", "visible", "important");
      img.style.setProperty("display", "block", "important");
      img.setAttribute("src", real);
      var host = img.closest(".pc-img, .pc-img-wrap, .td725-card-img");
      if (host) {
        host.classList.remove("td686-img-failed", "td-shimmer-host");
        var ph = host.querySelector(".td631-ph");
        if (ph) ph.style.setProperty("display", "none", "important");
        var sh = host.querySelector(".td-shimmer, .td-shimmer-el");
        if (sh) sh.style.setProperty("display", "none", "important");
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* 6c. Hero carousel: never leave the banner out of view               */
  /* ------------------------------------------------------------------ */
  function fixHero() {
    var bar = q("#heroSlidesBar");
    if (!bar) return;
    var tr = q("#heroSlidesTrack", bar);
    if (!tr) return;
    var slides = Array.prototype.filter.call(tr.children, function (el) { return el.querySelector && el.querySelector("img"); });
    if (!slides.length) return;
    if (slides.length === 1) {
      if (!/translate3d\(0px, 0px, 0px\)|translate\(0px/.test(tr.style.transform || "") && (tr.style.transform || "") !== "") {
        tr.style.setProperty("transform", "translate3d(0px, 0px, 0px)", "important");
      }
      return;
    }
    var active = tr.querySelector(".is-active") || slides[0];
    var br = bar.getBoundingClientRect(), ar = active.getBoundingClientRect();
    if (ar.right < br.left + 40 || ar.left > br.right - 40) {
      var idx = slides.indexOf(active);
      tr.style.setProperty("transform", "translate3d(" + (-idx * br.width) + "px, 0px, 0px)", "important");
    }
  }

  /* ------------------------------------------------------------------ */
  /* 7c. Cart row thumbnails                                             */
  /* ------------------------------------------------------------------ */
  function fixCartImages() {
    var box = q("#cartItemsContainer");
    if (!box) return;
    var items = (window.state && Array.isArray(window.state.cart)) ? window.state.cart : [];
    if (!items.length) return;
    qa("img", box).forEach(function (img) {
      var src = img.getAttribute("src") || "";
      if (src.indexOf("td-ph.svg") < 0) return;
      var row = img.closest("div");
      var t = row ? row.innerText.replace(/\s+/g, " ") : "";
      for (var i = 0; i < items.length; i++) {
        var nm = String(items[i].name || "");
        if (nm && t.indexOf(nm.slice(0, 12)) > -1) {
          var url = window.tdResolveCartItemImage(items[i]);
          if (url) {
            img.setAttribute("src", url);
            img.classList.remove("td686-broken-img");
          }
          return;
        }
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* 8b. Drawer must cover the screen (inline styles, !important)        */
  /* ------------------------------------------------------------------ */
  function fixDrawer() {
    var d = q("#noonMenuDrawer");
    if (!d) return;
    var cs = getComputedStyle(d);
    if (cs.display === "none" || d.getBoundingClientRect().width < 10) return;
    d.style.setProperty("background", "rgba(8,10,14,0.94)", "important");
    var pn = q("#noonMenuPanel", d) || q("#noonMenuPanel");
    if (pn) {
      pn.style.setProperty("width", "100vw", "important");
      pn.style.setProperty("max-width", "100vw", "important");
      pn.style.setProperty("left", "0", "important");
      pn.style.setProperty("right", "0", "important");
      pn.style.setProperty("border-radius", "0", "important");
    }
  }

  /* ------------------------------------------------------------------ */
  /* 9. One observer for all of the above                                */
  /* ------------------------------------------------------------------ */
  var pending = false, lastPassAt = 0;
  function pass() {
    pending = false;
    lastPassAt = Date.now();
    try { fixChips(); } catch (e) {}
    try { syncWishes(); } catch (e) {}
    try { fixDrawer(); } catch (e) {}
    try { fixListImages(); } catch (e) {}
    try { fixCartImages(); } catch (e) {}
    try { fixHero(); } catch (e) {}
    try { sizeImages(document); } catch (e) {}
    try { fixModal(); } catch (e) {}
    try { keepCart(); } catch (e) {}
  }
  function schedule() {
    if (pending) return;
    pending = true;
    setTimeout(pass, 120);
  }

  function boot() {
    schedule();
    var mo = new MutationObserver(function (muts) {
      if (Date.now() - lastPassAt < 500) return;   // ignore our own edits
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === "attributes" || m.addedNodes.length) { schedule(); return; }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
    window.addEventListener("hashchange", function () {
      setTimeout(function () { sizeImages(document); fixChips(); }, 60);
    });
    document.addEventListener("click", function (e) {
      var t = e.target;
      if (t && t.closest && t.closest("[data-pid], #productGrid, .td725-card, .pc")) setTimeout(pass, 90);
    }, true);
    setInterval(pass, 3000);
    setInterval(function(){ try { fixChips(); } catch (e) {} }, 600);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

/* v816: إصلاح صور السلة وأصناف "ربما تعجبك" — كانت تبقى رمادية */
(function(){
  if(window.__tdCartImgFix)return; window.__tdCartImgFix=1;
  function prods(){try{return (window.state&&window.state.products)||[]}catch(e){return []}}
  function imgOf(p){if(!p)return"";var a=[p.image].concat(Array.isArray(p.images)?p.images:[]);for(var i=0;i<a.length;i++){if(a[i]&&/^(https?:|data:image\/)/i.test(a[i]))return a[i]}return""}
  function byPid(id){var P=prods();for(var i=0;i<P.length;i++){if(P[i]&&String(P[i].id)===String(id))return P[i]}return null}
  function byName(n){n=String(n||"").trim();if(!n)return null;var P=prods();for(var i=0;i<P.length;i++){if(P[i]&&String(P[i].name||"").trim()===n)return P[i]}return null}
  function isPh(s){return !s||/td-ph\.svg|icon-192\.png/.test(s)}
  function fixOne(img){
    if(!img||img.__tdFixed)return;
    if(!isPh(img.getAttribute("src")||""))return;
    var row=img.closest("[data-crec-pid],[data-pid]")||img.closest("#cartItemsContainer .bg-white")||img.parentElement;
    var pid=row&&row.getAttribute?(row.getAttribute("data-crec-pid")||row.getAttribute("data-pid")||""):"";
    var p=pid?byPid(pid):null;
    if(!p){var t=row?row.querySelector("h4,.td-crec-title"):null;p=byName(t?t.textContent:"")}
    var u=imgOf(p); if(!u)return;
    img.__tdFixed=1;
    img.classList.remove("td686-broken-img");
    var h=img.parentElement; if(h)h.classList.remove("td686-img-failed");
    img.setAttribute("data-pid",p.id); img.setAttribute("data-src",u);
    try{img.src=u}catch(e){}
  }
  function sweep(){try{document.querySelectorAll("#tdCartRecsSection img,#cartItemsContainer img").forEach(fixOne)}catch(e){}}
  if(document.readyState!=="loading")sweep();else document.addEventListener("DOMContentLoaded",sweep);
  try{new MutationObserver(function(){if(window.__tdImgT)return;window.__tdImgT=setTimeout(function(){window.__tdImgT=0;sweep()},100)}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
  setInterval(sweep,1500);
})();

/* v817: إزالة علامة "الصورة مكسورة" عن أي صورة تحمّلت فعلاً — كانت تخفي صور السلة والمقترحات */
(function(){
  if(window.__tdImgHeal)return; window.__tdImgHeal=1;
  function heal(img){try{if(!img||img.tagName!=="IMG")return;if(img.naturalWidth>0&&img.classList&&img.classList.contains("td686-broken-img")){img.classList.remove("td686-broken-img");var h=img.parentElement;if(h)h.classList.remove("td686-img-failed")}}catch(e){}}
  function sweep(){try{document.querySelectorAll("img.td686-broken-img").forEach(heal)}catch(e){}}
  document.addEventListener("load",function(e){var t=e.target;if(t&&t.tagName==="IMG")heal(t)},true);
  if(document.readyState!=="loading")sweep();else document.addEventListener("DOMContentLoaded",sweep);
  setInterval(sweep,700);
})();
