/* TrendAB Live Site Identity Sync (powered by Admin protected settings) */
(function () {
  var CACHE_KEY = "td_site_identity_v1";
  var ENDPOINT = "https://bushra-online-4f2d7-default-rtdb.firebaseio.com/storeConfig/siteIdentity.json";

  function applyIdentity(cfg) {
    if (!cfg || typeof cfg !== "object") return;
    var waDigits = String(cfg.whatsappDigits || "").replace(/\D/g, "");
    var waDisplay = String(cfg.whatsappDisplay || "").trim();
    var email = String(cfg.email || "").trim();
    var fb = String(cfg.facebookUrl || "").trim();
    var tg = String(cfg.telegramUrl || "").trim();
    var siteUrl = String(cfg.siteUrl || "").trim();
    var brandName = String(cfg.brandName || "").trim();
    var brandSub = String(cfg.brandSub || "").trim();
    var founder = String(cfg.founderCredit || "").trim();
    var founderRole = String(cfg.founderRole || "").trim();
    var eta = String(cfg.deliveryEta || "").trim();
    var sla = String(cfg.supportSla || "").trim();

    if (waDigits) {
      document.querySelectorAll('a[href*="wa.me/"]').forEach(function (a) {
        try {
          var u = new URL(a.getAttribute("href"), location.href);
          var qs = u.search || "";
          a.setAttribute("href", "https://wa.me/" + waDigits + qs);
        } catch (e) {
          a.setAttribute("href", "https://wa.me/" + waDigits);
        }
        var txt = (a.textContent || "").trim();
        if (waDisplay && /^\+?[\d\s\-()]{7,}$/.test(txt)) {
          a.textContent = waDisplay;
          a.setAttribute("dir", "ltr");
          a.style.direction = "ltr";
          a.style.unicodeBidi = "isolate";
        }
      });
    }

    if (email) {
      document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
        a.setAttribute("href", "mailto:" + email);
        var txt = (a.textContent || "").trim();
        if (txt.indexOf("@") !== -1) {
          var hasEmoji = txt.indexOf("✉️") !== -1;
          if (hasEmoji) {
            var sp = a.querySelectorAll("span");
            if (sp.length >= 2) sp[1].textContent = email;
          } else {
            a.textContent = email;
            a.setAttribute("dir", "ltr");
            a.style.direction = "ltr";
            a.style.unicodeBidi = "isolate";
          }
        }
      });
    }

    if (fb && /^https?:\/\//i.test(fb)) {
      document.querySelectorAll('a[href*="facebook.com"]').forEach(function (a) {
        a.setAttribute("href", fb);
      });
      if (window.state) window.state.facebookUrl = fb;
    }

    if (tg && /^https?:\/\//i.test(tg)) {
      document.querySelectorAll('a[href*="t.me/"]').forEach(function (a) {
        a.setAttribute("href", tg);
      });
      if (window.state && window.state.storeConfig) window.state.storeConfig.telegramUrl = tg;
    }

    if (waDigits && window.state) window.state.whatsappNumber = waDigits;

    if (siteUrl && /^https?:\/\//i.test(siteUrl)) {
      var cleanHost = siteUrl.replace(/^https?:\/\//i, "").replace(/\/$/, "");
      document.querySelectorAll('a[href="https://trendab.web.app/"], a[href="https://trendab.web.app/?open_web=1"]').forEach(function (a) {
        var href = a.getAttribute("href") || "";
        a.setAttribute("href", href.indexOf("open_web=1") !== -1 ? (siteUrl.replace(/\/?$/, "/") + "?open_web=1") : siteUrl);
        var txt = (a.textContent || "").trim();
        if (txt.indexOf("http") === 0) {
          a.textContent = siteUrl;
        } else if (txt.indexOf("trendab.web.app") !== -1 && a.querySelectorAll("span").length >= 2) {
          a.querySelectorAll("span")[1].textContent = cleanHost;
        } else if (txt === "trendab.web.app") {
          a.textContent = cleanHost;
        }
      });
    }

    if (brandSub) {
      var hb = document.getElementById("headerBrandSub");
      if (hb) hb.textContent = brandSub;
      var fbSub = document.getElementById("footerBrandSub");
      if (fbSub) fbSub.textContent = brandSub;
    }

    if (brandName) {
      document.querySelectorAll("[data-td-brand-name]").forEach(function (el) {
        el.textContent = brandName;
      });
    }

    if (founder) {
      document.querySelectorAll("[data-td-founder-name]").forEach(function (el) {
        el.textContent = founder;
      });
    }
    if (founderRole) {
      document.querySelectorAll("[data-td-founder-role]").forEach(function (el) {
        el.textContent = founderRole;
      });
    }

    if (eta) {
      var tb = document.getElementById("tdTbDeliveryText");
      if (tb) tb.textContent = "توصيل " + eta;
      var ge = document.getElementById("govEtaLabel");
      if (ge) ge.textContent = "توصيل " + eta + " للمحافظات";
    }

    if (sla) {
      document.querySelectorAll("[data-td-support-sla]").forEach(function (el) {
        el.textContent = sla;
      });
    }

    // Optional UI / nav tab labels (only applied if non-empty)
    var navBtns = document.querySelectorAll("nav.souq-nav .td-stp-nav-btn span:last-child");
    if (navBtns.length >= 5) {
      if (cfg.navHomeLabel) navBtns[0].textContent = cfg.navHomeLabel;
      if (cfg.navCatsLabel) navBtns[1].textContent = cfg.navCatsLabel;
      if (cfg.navFavLabel) navBtns[2].textContent = cfg.navFavLabel;
      if (cfg.navCartLabel) navBtns[3].textContent = cfg.navCartLabel;
      if (cfg.navAccLabel) navBtns[4].textContent = cfg.navAccLabel;
    }
    if (cfg.drawerAboutLabel) {
      var dab = document.querySelector("#tdDrawerAboutBtn span");
      if (dab) dab.textContent = cfg.drawerAboutLabel;
    }

    applyCopyrightAndDates(cfg);
    window.__tdSiteIdentity = cfg;
  }


  function buildCopyrightText(cfg) {
    var mode = (cfg && cfg.copyrightMode) || "range";
    var custom = (cfg && cfg.copyrightCustomText) ? String(cfg.copyrightCustomText).trim() : "";
    if (mode === "custom" && custom) return custom;
    var startY = parseInt((cfg && cfg.copyrightStartYear) || "2026", 10);
    if (isNaN(startY) || startY < 2020 || startY > 2099) startY = 2026;
    var nowY = new Date().getFullYear();
    var yrStr = (mode === "current" || nowY <= startY) ? String(nowY > startY ? nowY : startY) : (startY + "–" + nowY);
    var shortBrand = "TrendAB";
    if (cfg && cfg.brandName) {
      var left = String(cfg.brandName).split("|")[0].trim();
      if (left) shortBrand = left;
    }
    return "© " + yrStr + " " + shortBrand + " · جميع الحقوق محفوظة";
  }

  function applyCopyrightAndDates(cfg) {
    var cpText = buildCopyrightText(cfg);
    document.querySelectorAll("[data-td-copyright]").forEach(function (el) {
      el.textContent = cpText;
    });
    if (cfg && cfg.policyLastUpdated) {
      var dt = String(cfg.policyLastUpdated).trim();
      if (dt) {
        document.querySelectorAll("[data-td-last-updated]").forEach(function (el) {
          el.textContent = "آخر تحديث: " + dt;
        });
      }
    }
    if (cfg && cfg.footerTagline) {
      var ft = document.getElementById("footerTagline");
      if (ft) ft.textContent = String(cfg.footerTagline).trim();
    }
  }

  // 0) Always apply automatic copyright year immediately even offline
  try { applyCopyrightAndDates({}); } catch (e) {}

  // 1) Apply cached identity instantly to minimize flicker
  try {
    var raw = localStorage.getItem(CACHE_KEY);
    if (raw) applyIdentity(JSON.parse(raw));
  } catch (e) {}

  // 2) Fetch live updates from Firebase RTDB in background
  function fetchLive() {
    try {
      var ctrl = (typeof AbortController !== "undefined") ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 3500) : null;
      fetch(ENDPOINT + "?_t=" + Date.now(), { cache: "no-store", signal: ctrl ? ctrl.signal : undefined })
        .then(function (r) { if (timer) clearTimeout(timer); return r && r.ok ? r.json() : null; })
        .then(function (data) {
          if (data && typeof data === "object") {
            try { localStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch (e) {}
            applyIdentity(data);
          }
        })
        .catch(function () { if (timer) clearTimeout(timer); });
    } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", fetchLive);
  } else {
    fetchLive();
  }
})();

/* v482: (1) instant siteIdentity -> AI Worker v69 (0ms), (2) lightweight privacy-clean analytics (views/carts/missed searches) */
(function () {
  'use strict';
  var RTDB = 'https://bushra-online-4f2d7-default-rtdb.firebaseio.com';
  // --- Privacy-clean 3-counter analytics (no cookies, no PII, silent fail-safe) ---
  var isPreview = /[?&]preview=1/.test(location.search);
  if (isPreview) return;

  function safeKey(s) {
    return String(s || '').trim().toLowerCase()
      .replace(/[.#$\[\]\/\\]/g, '_')
      .replace(/\s+/g, '_')
      .slice(0, 64);
  }
  function inc(path) {
    try {
      if (navigator.onLine === false) return;
      var payload = JSON.stringify({ '.sv': { increment: 1 } });
      fetch(RTDB + path + '.json', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: payload, keepalive: true }).catch(function () {});
    } catch (_) {}
  }
  function incSearch(q) {
    try {
      if (navigator.onLine === false) return;
      var clean = String(q || '').trim().slice(0, 60);
      var k = safeKey(clean);
      if (!k || k.length < 2) return;
      var payload = JSON.stringify({ q: clean, count: { '.sv': { increment: 1 } }, lastAt: Date.now() });
      fetch(RTDB + '/analytics/missedSearches/' + encodeURIComponent(k) + '.json', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: payload, keepalive: true }).catch(function () {});
    } catch (_) {}
  }

  function hookViewsAndCarts() {
    try {
      if (typeof window.openProductModal === 'function' && !window.openProductModal.__tdStatHook) {
        var origOpen = window.openProductModal;
        var wrappedOpen = function (pid) {
          try {
            var id = (pid && typeof pid === 'object') ? pid.id : pid;
            var k = safeKey(id);
            if (k) {
              var sk = 'td_sv_' + k;
              if (!sessionStorage.getItem(sk)) {
                sessionStorage.setItem(sk, '1');
                inc('/analytics/views/' + encodeURIComponent(k));
              }
            }
          } catch (_) {}
          return origOpen.apply(this, arguments);
        };
        wrappedOpen.__tdStatHook = true;
        window.openProductModal = wrappedOpen;
      }
      if (typeof window.addToCart === 'function' && !window.addToCart.__tdStatHook) {
        var origCart = window.addToCart;
        var wrappedCart = function () {
          try {
            var p = window.selectedModalProduct;
            var k = p && safeKey(p.id);
            if (k) inc('/analytics/carts/' + encodeURIComponent(k));
          } catch (_) {}
          return origCart.apply(this, arguments);
        };
        wrappedCart.__tdStatHook = true;
        window.addToCart = wrappedCart;
      }
    } catch (_) {}
  }

  var searchTimer = null;
  var lastMissed = '';
  function bindSearchMiss() {
    ['searchInput', 'tdFullSearchInput'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || el.__tdMissBound) return;
      el.__tdMissBound = true;
      el.addEventListener('input', function () {
        clearTimeout(searchTimer);
        var val = String(el.value || '').trim();
        if (val.length < 2) return;
        searchTimer = setTimeout(function () {
          try {
            var list = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
            if (!list.length) return;
            var q = val.toLowerCase();
            var found = list.some(function (p) {
              if (!p) return false;
              var hay = [p.name, p.brand, p.category, p.subCategory, p.desc].join(' ').toLowerCase();
              return hay.indexOf(q) >= 0;
            });
            if (!found && val.toLowerCase() !== lastMissed) {
              lastMissed = val.toLowerCase();
              incSearch(val);
            }
          } catch (_) {}
        }, 1600);
      }, { passive: true });
    });
  }

  function init() { hookViewsAndCarts(); bindSearchMiss(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  setTimeout(init, 1200);
  setTimeout(init, 3000);
})();
