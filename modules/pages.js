/* v732 theme */try{var __t=localStorage.getItem('trendab_theme_v1');if(__t==='dark'||(!__t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.setAttribute('data-theme','dark');}catch(e){}
/* TrendAB v662 — سكربت الصفحات الثابتة */

/* ==== modules/site-identity.js ==== */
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
          var hasEmoji = txt.indexOf("") !== -1;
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
      var cleanEta = String(eta).replace(/^\s*(للمحلي\s*:?|توصيل)\s*/i, "").replace(/\s*للمحافظات\s*$/i, "").trim();
      var etaRangeMatch = cleanEta.match(/^(?:من\s*)?(\d+)\s*(?:[–\-—]|إلى)\s*(\d+)\s*(أيام|يوم)(.*)$/);
      var etaLabel = etaRangeMatch ? ("محلي · \u200f" + etaRangeMatch[1] + "\u200f–\u200f" + etaRangeMatch[2] + "\u200f " + etaRangeMatch[3] + etaRangeMatch[4]) : ("للمحلي: " + cleanEta.replace(/من\s*(\d+)\s*إلى\s*(\d+)/, "\u200f$1\u200f–\u200f$2\u200f"));
      var tb = document.getElementById("tdTbDeliveryText");
      if (tb) tb.innerHTML = window.tdEtaHtml ? window.tdEtaHtml(etaLabel) : etaLabel;
      var ge = document.getElementById("govEtaLabel");
      if (ge) ge.innerHTML = window.tdEtaHtml ? window.tdEtaHtml(etaLabel) : etaLabel;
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
})();


/* ==== modules/v655-pages.js ==== */
/* TrendAB v655 — الصفحات الثابتة: مظهر داكن/فاتح متوافق مع المتجر + فوتر بسيط بهوية المتجر. */
(function () {
  'use strict';
  if (window.__td655pages) return;
  window.__td655pages = 1;

  function applyTheme() {
    var saved = '';
    try { saved = localStorage.getItem('trendab_theme_v1') || ''; } catch (_) {}
    var theme = saved;
    if (theme !== 'dark' && theme !== 'light') {
      var prefersDark = false;
      try { prefersDark = !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches); } catch (_) {}
      theme = prefersDark ? 'dark' : 'light';
    }
    try { document.documentElement.setAttribute('data-theme', theme); } catch (_) {}
    try {
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b0f14' : '#0f766e');
    } catch (_) {}
  }

  function addFooter() {
    if (document.querySelector('.td655-pfoot')) return;
    var wrap = document.querySelector('main.wrap') || document.querySelector('.wrap');
    if (!wrap) return;
    var foot = document.createElement('div');
    foot.className = 'td655-pfoot';
    foot.innerHTML = '© 2026 TrendAB · جميع الحقوق محفوظة — ' +
      '<a href="./">العودة للمتجر</a> · ' +
      '<a href="mailto:Trendab.store.help@outlook.com" dir="ltr">Trendab.store.help@outlook.com</a>';
    wrap.appendChild(foot);
  }

  function unifyBackLabel() {
    var back = document.querySelector('.wrap > .top .back');
    if (back && !String(back.textContent || '').trim()) back.textContent = 'العودة للمتجر';
  }

  function boot() {
    applyTheme();
    addFooter();
    unifyBackLabel();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();

