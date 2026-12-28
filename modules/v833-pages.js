/* TrendAB v833 — True independent pages for sections AND categories,
   progressive SHEIN/Taswouk-style shimmer skeletons + lazy images,
   no stray scroll bar line, heart/badge micro-pops, modal image/color sync. */
(function () {
  "use strict";
  if (window.__td833Pages) return;
  window.__td833Pages = 1;

  var SEC_TITLES = {
    newest: "وصل حديثاً",
    deals: "أقوى التخفيضات",
    local: "التوصيل المحلي السريع",
    global: "تسوق عالمي مستورد"
  };
  var activeSort = "default";
  var lastCartCount = -1;

  function getProducts() {
    try {
      var ps = (window.state && window.state.products) || [];
      return Array.isArray(ps) ? ps : [];
    } catch (_) { return []; }
  }

  function parseRouteInfo(hash) {
    var h = "";
    try { h = decodeURIComponent(String(hash || location.hash || "")); } catch (_) { h = String(hash || location.hash || ""); }
    var ms = /^#\/section\/(newest|deals|local|global)/.exec(h);
    if (ms) return { type: "section", key: ms[1], title: SEC_TITLES[ms[1]] || ms[1] };
    var mc = /^#\/category\/([^?]+)(?:\?sub=([^&]+))?/.exec(h);
    if (mc) return { type: "category", key: mc[1].trim(), sub: mc[2] ? mc[2].trim() : "", title: mc[1].trim() };
    if (/^#\/(?:search|favorites)(?:\/|\?|$)/.test(h)) return { type: "other", key: "", title: "" };
    return null;
  }

  function numPrice(p) {
    var n = Number(p.price || p.priceSyp || 0);
    if (!n && p.priceUsd) {
      var rate = (window.state && Number(window.state.usdRate)) || 155;
      n = Math.round(Number(p.priceUsd) * rate);
    }
    return n;
  }

  function fmtPrice(p) {
    if (typeof window.formatPrice === "function") {
      try { return window.formatPrice(p); } catch (_) {}
    }
    var n = numPrice(p);
    return n > 0 ? n.toLocaleString("en-US") + " ل.س" : "";
  }

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function filterItems(info, list) {
    var out = list;
    if (info.type === "section") {
      var k = info.key;
      if (k === "deals") {
        out = list.filter(function (p) {
          return (Number(p.oldPrice) > Number(p.price) && Number(p.price) > 0) || Number(p.discount) > 0;
        });
      } else if (k === "local") {
        out = list.filter(function (p) { return (p.origin || "local") === "local" && !p.isGlobal && !p.imported; });
      } else if (k === "global") {
        out = list.filter(function (p) { return p.origin === "global" || !!p.isGlobal || !!p.imported; });
      } else {
        out = list.slice().sort(function (a, b) {
          return (Number(b.createdAt || b.ts || 0) - Number(a.createdAt || a.ts || 0)) || String(b.id || "").localeCompare(String(a.id || ""));
        });
      }
    } else if (info.type === "category") {
      var cat = info.key;
      out = list.filter(function (p) {
        if (!p) return false;
        var pc = String(p.category || "").trim();
        var matchCat = pc === cat
          || (cat === "الأزياء النسائية" && pc === "نسائي")
          || (cat === "الأزياء الرجالية" && pc === "رجالي")
          || (cat === "ملابس الأطفال" && pc === "أطفال")
          || (cat === "الإكسسوارات" && pc === "إكسسوارات");
        if (!matchCat) return false;
        if (info.sub && info.sub !== "الكل") {
          return String(p.subCategory || p.sub || "").trim() === info.sub;
        }
        return true;
      });
    }
    if (activeSort === "low") out = out.slice().sort(function (a, b) { return numPrice(a) - numPrice(b); });
    else if (activeSort === "high") out = out.slice().sort(function (a, b) { return numPrice(b) - numPrice(a); });
    else if (activeSort === "disc") {
      out = out.slice().sort(function (a, b) {
        var da = Number(a.oldPrice) > Number(a.price) ? (a.oldPrice - a.price) / a.oldPrice : Number(a.discount || 0);
        var db = Number(b.oldPrice) > Number(b.price) ? (b.oldPrice - b.price) / b.oldPrice : Number(b.discount || 0);
        return db - da;
      });
    }
    return out;
  }

  function ensureSecPage() {
    var box = document.getElementById("td831SecPage");
    if (box) return box;
    box = document.createElement("section");
    box.id = "td831SecPage";
    box.setAttribute("dir", "rtl");
    var bar = document.getElementById("td702GreenBar") || document.getElementById("v686PageHead");
    var shop = document.getElementById("tab-shop");
    if (bar && bar.parentNode) bar.parentNode.insertBefore(box, bar.nextSibling);
    else if (shop) shop.appendChild(box);
    else document.body.appendChild(box);
    return box;
  }

  function renderSkeleton() {
    var sk = '<div class="td831-sec-grid">';
    for (var i = 0; i < 6; i++) {
      sk += '<div class="td833-skel-card"><div class="td833-skel-img"></div><div class="td833-skel-line"></div><div class="td833-skel-line short"></div></div>';
    }
    return sk + '</div>';
  }

  function renderIndependent(info) {
    var box = ensureSecPage();
    var all = getProducts();
    var pills = '<div class="td832-sort-strip">'
      + [['default', 'المقترح'], ['low', 'الأقل سعراً'], ['high', 'الأعلى سعراً'], ['disc', 'أعلى خصم']].map(function (it) {
        return '<button type="button" class="td832-sort-pill' + (activeSort === it[0] ? ' is-active' : '') + '" data-td832-sort="' + it[0] + '">' + it[1] + '</button>';
      }).join('')
      + '</div>';
    if (!all.length) {
      box.innerHTML = pills + renderSkeleton();
      return;
    }
    var items = filterItems(info, all);
    var html;
    if (!items.length) {
      html = pills + '<div style="text-align:center;padding:44px 16px;opacity:.75;font-weight:700">لا توجد منتجات في «' + esc(info.title) + '» حالياً</div>';
    } else {
      html = pills + '<div class="td831-sec-grid">';
      for (var i = 0; i < items.length; i++) {
        var p = items[i];
        var img = p.image || (Array.isArray(p.images) && p.images[0]) || "";
        var price = fmtPrice(p);
        var isGlobal = p.origin === "global" || !!p.isGlobal || !!p.imported;
        var hasDisc = (Number(p.oldPrice) > Number(p.price) && Number(p.price) > 0) || Number(p.discount) > 0;
        var badge = hasDisc ? '<span class="td831-badge disc">تخفيض</span>' : (isGlobal ? '<span class="td831-badge">عالمي</span>' : '<span class="td831-badge">محلي</span>');
        var oldHtml = (Number(p.oldPrice) > Number(p.price) && Number(p.price) > 0) ? '<span class="td831-card-old">' + Number(p.oldPrice).toLocaleString("en-US") + '</span>' : '';
        var loadMode = i < 4 ? 'eager' : 'lazy';
        html += '<div class="td831-card" data-td831-pid="' + esc(p.id) + '">'
          + '<div class="td831-card-img">' + (img ? '<img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="' + loadMode + '" decoding="async">' : '') + badge + '</div>'
          + '<div class="td831-card-body"><div class="td831-card-title">' + esc(p.name) + '</div>'
          + '<div class="td831-card-price">' + esc(price) + oldHtml + '</div></div></div>';
      }
      html += '</div>';
    }
    if (box.innerHTML !== html) box.innerHTML = html;
    var cnt = document.querySelector("#td702GreenBar .cnt span");
    if (cnt) cnt.textContent = String(items.length);
  }

  function syncRoute() {
    var info = parseRouteInfo(location.hash);
    var b = document.body;
    if (!b) return;
    // Remove stray scroll line if somehow present
    var oldSb = document.getElementById("td832ScrollBar");
    if (oldSb && oldSb.parentNode) oldSb.parentNode.removeChild(oldSb);

    if (info) {
      b.classList.add("td831-subpage", "td686-page");
      b.classList.remove("td686-home");
      // Directly hide #td725HomeSections as extra guarantee against inline style overrides
      var hs = document.getElementById("td725HomeSections");
      if (hs) hs.style.setProperty("display", "none", "important");
      if (info.type === "section" || info.type === "category") {
        b.classList.add("td831-sec-on");
        renderIndependent(info);
      } else {
        b.classList.remove("td831-sec-on");
      }
    } else {
      b.classList.remove("td831-subpage", "td831-sec-on");
      activeSort = "default";
      var hs2 = document.getElementById("td725HomeSections");
      if (hs2 && hs2.style.getPropertyValue("display") === "none") hs2.style.removeProperty("display");
    }
  }

  document.addEventListener("click", function (ev) {
    var sp = ev.target && ev.target.closest ? ev.target.closest("[data-td832-sort]") : null;
    if (sp) {
      activeSort = sp.getAttribute("data-td832-sort") || "default";
      var info = parseRouteInfo(location.hash);
      if (info && (info.type === "section" || info.type === "category")) renderIndependent(info);
      return;
    }

    var card = ev.target && ev.target.closest ? ev.target.closest("[data-td831-pid]") : null;
    if (card) {
      var pid = card.getAttribute("data-td831-pid");
      if (pid && typeof window.openProductModal === "function") {
        ev.preventDefault();
        window.openProductModal(pid);
      }
      return;
    }

    var hb = ev.target && ev.target.closest ? ev.target.closest('.td725-wish, [data-td-click="toggleWish"], [aria-label*="المفضلة"], [aria-label*="wishlist" i]') : null;
    if (hb) {
      hb.classList.remove("td832-heart-pop");
      void hb.offsetWidth;
      hb.classList.add("td832-heart-pop");
    }

    var cb = ev.target && ev.target.closest ? ev.target.closest("#modalColors button") : null;
    if (cb) {
      var wrap = cb.closest("#modalColors");
      if (wrap) {
        var all = wrap.querySelectorAll("button");
        for (var i = 0; i < all.length; i++) {
          all[i].setAttribute("aria-pressed", all[i] === cb ? "true" : "false");
          if (all[i] !== cb) all[i].classList.remove("theme-primary-bg");
        }
        var col = (cb.getAttribute("data-color") || "").trim();
        if (col) {
          window.selectedModalColor = col;
          try { if (typeof window.tdUpdateModalColorLabel === "function") window.tdUpdateModalColorLabel(col); } catch (_) {}
        }
      }
      setTimeout(healModalImgs, 40);
    }
  }, true);

  function healModalImgs() {
    var m = document.getElementById("productModal");
    if (!m || m.classList.contains("hidden")) return;
    var imgs = m.querySelectorAll("#modalGalleryTrack img, #modalThumbsRow img, #modalColors img");
    for (var i = 0; i < imgs.length; i++) {
      var im = imgs[i];
      im.setAttribute("loading", "eager");
      im.setAttribute("decoding", "sync");
      var src = im.getAttribute("data-v686-src") || im.getAttribute("data-src") || im.getAttribute("src") || "";
      if (src && (!im.getAttribute("src") || im.getAttribute("src").indexOf("data:image/svg") === 0)) im.setAttribute("src", src);
      if (im.classList) im.classList.remove("td686-broken-img", "td-img-hidden", "td-img-broken");
      var host = im.parentElement;
      if (host && host.classList) host.classList.remove("td686-img-failed");
      im.style.opacity = "1";
      im.style.visibility = "visible";
    }
  }

  function syncBadgePop() {
    var b = document.getElementById("cartBadge");
    if (!b) return;
    var cnt = parseInt((b.textContent || "").trim(), 10) || 0;
    if (lastCartCount >= 0 && cnt > lastCartCount) {
      b.classList.remove("td832-badge-pop");
      void b.offsetWidth;
      b.classList.add("td832-badge-pop");
    }
    lastCartCount = cnt;
  }

  function syncToast() {
    var up = document.getElementById("trendabAddedUpsell");
    var vis = !!(up && up.offsetParent !== null);
    document.body && document.body.classList.toggle("td831-has-upsell", vis);
  }

  window.addEventListener("hashchange", function () { syncRoute(); setTimeout(syncRoute, 80); });
  window.addEventListener("popstate", function () { syncRoute(); setTimeout(syncRoute, 80); });
  setInterval(function () {
    syncToast();
    syncBadgePop();
    var m = document.getElementById("productModal");
    if (m && !m.classList.contains("hidden")) healModalImgs();
    var info = parseRouteInfo(location.hash);
    if (info && (info.type === "section" || info.type === "category")) {
      var hs = document.getElementById("td725HomeSections");
      if (hs && hs.style.getPropertyValue("display") !== "none") hs.style.setProperty("display", "none", "important");
      if (!document.body.classList.contains("td831-sec-on")) syncRoute();
      else if (document.querySelector("#td831SecPage .td833-skel-card") && getProducts().length) renderIndependent(info);
    }
  }, 450);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { syncRoute(); setTimeout(syncRoute, 400); });
  } else {
    syncRoute();
    setTimeout(syncRoute, 400);
  }
})();
