/* TrendAB v557 — Dedicated 2-step Cart -> Checkout Page + International Phone Picker */
(function () {
  var COUNTRIES = [
    // سوريا وتركيا
    { name: "سوريا", code: "+963", flag: "🇸🇾", ph: "09xxxxxxxx" },
    { name: "تركيا", code: "+90", flag: "🇹🇷", ph: "5xxxxxxxxx" },
    // الدول العربية والشرق الأوسط
    { name: "لبنان", code: "+961", flag: "🇱🇧", ph: "7xxxxxxx" },
    { name: "الأردن", code: "+962", flag: "🇯🇴", ph: "79xxxxxxx" },
    { name: "العراق", code: "+964", flag: "🇮🇶", ph: "77xxxxxxxx" },
    { name: "فلسطين", code: "+970", flag: "🇵🇸", ph: "59xxxxxxx" },
    { name: "السعودية", code: "+966", flag: "🇸🇦", ph: "5xxxxxxxx" },
    { name: "الإمارات", code: "+971", flag: "🇦🇪", ph: "5xxxxxxxx" },
    { name: "قطر", code: "+974", flag: "🇶🇦", ph: "5xxxxxxx" },
    { name: "الكويت", code: "+965", flag: "🇰🇼", ph: "5xxxxxxx" },
    { name: "البحرين", code: "+973", flag: "🇧🇭", ph: "3xxxxxxx" },
    { name: "عُمان", code: "+968", flag: "🇴🇲", ph: "9xxxxxxx" },
    { name: "اليمن", code: "+967", flag: "🇾🇪", ph: "7xxxxxxxx" },
    { name: "مصر", code: "+20", flag: "🇪🇬", ph: "10xxxxxxxx" },
    { name: "ليبيا", code: "+218", flag: "🇱🇾", ph: "9xxxxxxxx" },
    { name: "تونس", code: "+216", flag: "🇹🇳", ph: "2xxxxxxx" },
    { name: "الجزائر", code: "+213", flag: "🇩🇿", ph: "5xxxxxxxx" },
    { name: "المغرب", code: "+212", flag: "🇲🇦", ph: "6xxxxxxxx" },
    { name: "السودان", code: "+249", flag: "🇸🇩", ph: "9xxxxxxxx" },
    { name: "موريتانيا", code: "+222", flag: "🇲🇷", ph: "2xxxxxxx" },
    { name: "الصومال", code: "+252", flag: "🇸🇴", ph: "6xxxxxxxx" },
    { name: "جيبوتي", code: "+253", flag: "🇩🇯", ph: "77xxxxxx" },
    { name: "جزر القمر", code: "+269", flag: "🇰🇲", ph: "3xxxxxx" },
    // دول الاتحاد الأوروبي (27 دولة)
    { name: "ألمانيا", code: "+49", flag: "🇩🇪", ph: "15xxxxxxxx" },
    { name: "فرنسا", code: "+33", flag: "🇫🇷", ph: "6xxxxxxxx" },
    { name: "هولندا", code: "+31", flag: "🇳🇱", ph: "6xxxxxxxx" },
    { name: "السويد", code: "+46", flag: "🇸🇪", ph: "7xxxxxxxx" },
    { name: "إيطاليا", code: "+39", flag: "🇮🇹", ph: "3xxxxxxxxx" },
    { name: "إسبانيا", code: "+34", flag: "🇪🇸", ph: "6xxxxxxxx" },
    { name: "بلجيكا", code: "+32", flag: "🇧🇪", ph: "4xxxxxxxx" },
    { name: "النمسا", code: "+43", flag: "🇦🇹", ph: "6xxxxxxxxx" },
    { name: "الدنمارك", code: "+45", flag: "🇩🇰", ph: "2xxxxxxx" },
    { name: "فنلندا", code: "+358", flag: "🇫🇮", ph: "4xxxxxxxx" },
    { name: "أيرلندا", code: "+353", flag: "🇮🇪", ph: "8xxxxxxxx" },
    { name: "البرتغال", code: "+351", flag: "🇵🇹", ph: "9xxxxxxxx" },
    { name: "اليونان", code: "+30", flag: "🇬🇷", ph: "69xxxxxxxx" },
    { name: "بولندا", code: "+48", flag: "🇵🇱", ph: "5xxxxxxxx" },
    { name: "التشيك", code: "+420", flag: "🇨🇿", ph: "6xxxxxxxx" },
    { name: "المجر", code: "+36", flag: "🇭🇺", ph: "20xxxxxxx" },
    { name: "رومانيا", code: "+40", flag: "🇷🇴", ph: "7xxxxxxxx" },
    { name: "بلغاريا", code: "+359", flag: "🇧🇬", ph: "8xxxxxxxx" },
    { name: "كرواتيا", code: "+385", flag: "🇭🇷", ph: "9xxxxxxxx" },
    { name: "سلوفاكيا", code: "+421", flag: "🇸🇰", ph: "9xxxxxxxx" },
    { name: "سلوفينيا", code: "+386", flag: "🇸🇮", ph: "3xxxxxxx" },
    { name: "إستونيا", code: "+372", flag: "🇪🇪", ph: "5xxxxxxx" },
    { name: "لاتفيا", code: "+371", flag: "🇱🇻", ph: "2xxxxxxx" },
    { name: "ليتوانيا", code: "+370", flag: "🇱🇹", ph: "6xxxxxxx" },
    { name: "لوكسمبورغ", code: "+352", flag: "🇱🇺", ph: "6xxxxxxxx" },
    { name: "مالطا", code: "+356", flag: "🇲🇹", ph: "9xxxxxxx" },
    { name: "قبرص", code: "+357", flag: "🇨🇾", ph: "9xxxxxxx" }
  ];
  var selectedCountry = COUNTRIES[0];
  var TD_SY_FLAG = '<svg class="td-sy-flag" viewBox="0 0 30 20" width="20" height="14" aria-label="علم سوريا" role="img" style="display:inline-block;vertical-align:-2px;border-radius:3px;box-shadow:0 0 0 1px rgba(0,0,0,.18)"><rect width="30" height="6.67" fill="#007a3d"/><rect y="6.67" width="30" height="6.67" fill="#ffffff"/><rect y="13.33" width="30" height="6.67" fill="#000000"/><g fill="#ce1126"><path d="M8 8.2l.62 1.28 1.38.2-1 .97.24 1.37L8 11.37l-1.24.65.24-1.37-1-.97 1.38-.2z"/><path d="M15 8.2l.62 1.28 1.38.2-1 .97.24 1.37L15 11.37l-1.24.65.24-1.37-1-.97 1.38-.2z"/><path d="M22 8.2l.62 1.28 1.38.2-1 .97.24 1.37L22 11.37l-1.24.65.24-1.37-1-.97 1.38-.2z"/></g></svg>';
  function tdFlagHtml(c){ return (c && c.code === "+963") ? TD_SY_FLAG : (c ? c.flag : ""); }
  var checkoutOpen = false;
  var pushedState = false;

  function getCartCountAndTotals() {
    var cart = (typeof state !== "undefined" && state && Array.isArray(state.cart)) ? state.cart : [];
    var sel = cart.filter(function (x) { return x && x.selected !== false; });
    var active = sel.length ? sel : cart;
    var hasG = false, hasL = false, qty = 0;
    active.forEach(function (it) {
      qty += Math.max(1, Number(it.qty || 1));
      var g = (typeof tdIsGlobalCartItem === "function") ? tdIsGlobalCartItem(it) : ("global" === it.origin || !!it.isGlobal || !!it.imported);
      if (g) hasG = true; else hasL = true;
    });
    var totEl = document.getElementById("cartTotalPrimary");
    var totalTxt = totEl ? String(totEl.textContent || "0 ل.س").trim() : "0 ل.س";
    return { count: cart.length, activeQty: qty, hasG: hasG, hasL: hasL, totalTxt: totalTxt };
  }

  function syncUI() {
    var info = getCartCountAndTotals();
    document.body.classList.toggle("td-cart-has-items", info.count > 0);
    syncCartMetaBar();
    if (info.count === 0 && checkoutOpen) {
      setCheckoutOpen(false, true);
    }

    var pTot = document.getElementById("tdCartProceedTotal");
    var pBtn = document.getElementById("tdCartProceedBtn");
    if (pTot) pTot.textContent = info.totalTxt;
    if (pBtn) pBtn.textContent = "إتمام الطلب" + (info.activeQty ? (" (" + info.activeQty + ")") : "");

    var coProd = document.getElementById("tdCoProdTotal");
    var coGrand = document.getElementById("tdCoGrandTotal");
    var coShip = document.getElementById("tdCoShipBadge");
    if (coProd) coProd.textContent = info.totalTxt;
    if (coGrand) coGrand.textContent = info.totalTxt;
    if (coShip) {
      if (info.hasG && !info.hasL) {
        coShip.textContent = "طلب عالمي: يُشترى بالطلب من المصدر الخارجي (بدون إرجاع أو استبدال بعد التثبيت). الشحن الداخلي غير مجاني ويُثبّت معك بدقة قبل التأكيد.";
      } else if (info.hasG && info.hasL) {
        coShip.textContent = "محلي (3–5 أيام عمل) + عالمي (بالطلب من المصدر الخارجي). الشحن الداخلي غير مجاني ويُثبّت معك بدقة قبل التأكيد.";
      } else {
        coShip.textContent = "طلب محلي (3–5 أيام عمل للمحافظات). الشحن الداخلي غير مجاني: يبدأ عادةً من 150–180 ل.س للطرود الصغيرة عند الاستلام من المكتب، ونثبّته معك بدقة قبل التأكيد.";
      }
    }

    var subBtn = document.getElementById("submitWhatsappOrderBtn");
    if (subBtn) {
      var span = subBtn.querySelector("span");
      if (span) {
        var wantTxt = (info.count > 0 && info.totalTxt && info.totalTxt !== "0 ل.س")
          ? ("تأكيد الطلب • " + info.totalTxt)
          : "تأكيد الطلب";
        if (span.textContent !== wantTxt) span.textContent = wantTxt;
      }
    }

    var scOpt = document.getElementById("tdCoPayShamCash");
    if (scOpt) {
      scOpt.style.display = (info.hasG && !info.hasL) ? "flex" : "none";
    }
  }

  function setCheckoutOpen(open, skipHistory) {
    checkoutOpen = !!open;
    document.body.classList.toggle("td-co-open", checkoutOpen);
    if (checkoutOpen) {
      mountCartSelectAllBar();
    syncCartMetaBar();
    syncUI();
      try { window.scrollTo({ top: 0, behavior: "auto" }); } catch (_) {}
      if (!skipHistory && !pushedState) {
        try { history.pushState({ tdCheckout: 1 }, ""); pushedState = true; } catch (_) {}
      }
    } else {
      if (!skipHistory && pushedState) {
        pushedState = false;
      }
      try { window.scrollTo({ top: 0, behavior: "auto" }); } catch (_) {}
    }
  }

  var _tdNetCache = { ok: null, ts: 0, inflight: null };
  var NET_PING_URL = "https://bushra-online-4f2d7-default-rtdb.firebaseio.com/store_version.json";
  var OFFLINE_MSG = "لا يوجد اتصال بالإنترنت — تحقق من اتصالك بالشبكة لإتمام الطلب والدفع.";

  function tdToastOffline(msg) {
    if (typeof window.showToast === "function") {
      window.showToast(msg || OFFLINE_MSG);
    }
  }

  function ensureTurnstileOfflineBox() {
    var wrap = document.getElementById("tdTurnstileWrap");
    if (!wrap || !wrap.parentNode) return null;
    var box = document.getElementById("tdTurnstileOfflineBox");
    if (!box) {
      box = document.createElement("div");
      box.id = "tdTurnstileOfflineBox";
      box.className = "td-ts-offline hidden";
      box.innerHTML =
        '<div class="td-ts-off-msg">لا يوجد اتصال بالإنترنت — تحقق من اتصالك بالشبكة لإتمام التحقق والطلب.</div>' +
        '<button type="button" id="tdTurnstileRetryBtn" class="td-ts-off-btn">إعادة المحاولة</button>';
      wrap.parentNode.insertBefore(box, wrap.nextSibling);
      var rBtn = box.querySelector("#tdTurnstileRetryBtn");
      if (rBtn) {
        rBtn.addEventListener("click", function () {
          rBtn.disabled = true;
          rBtn.textContent = "جاري الفحص...";
          window.tdCheckRealOnline(true).then(function (ok) {
            rBtn.disabled = false;
            rBtn.textContent = "إعادة المحاولة";
            if (ok) {
              tdSyncTurnstileOfflineUI(true);
              if (typeof window.tdRenderTurnstile === "function") {
                try { window.tdRenderTurnstile(); } catch (_) {}
              }
            } else {
              tdToastOffline(OFFLINE_MSG);
            }
          });
        });
      }
    }
    return box;
  }

  function tdSyncTurnstileOfflineUI(isOnline) {
    var wrap = document.getElementById("tdTurnstileWrap");
    var box = ensureTurnstileOfflineBox();
    if (!isOnline) {
      if (wrap) wrap.classList.add("td-ts-hidden");
      if (box) box.classList.remove("hidden");
    } else {
      if (wrap) wrap.classList.remove("td-ts-hidden");
      if (box) box.classList.add("hidden");
    }
  }
  window.tdSyncTurnstileOfflineUI = tdSyncTurnstileOfflineUI;

  window.tdCheckRealOnline = function (force) {
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      _tdNetCache.ok = false;
      _tdNetCache.ts = Date.now();
      tdSyncTurnstileOfflineUI(false);
      return Promise.resolve(false);
    }
    var now = Date.now();
    if (!force && _tdNetCache.ok !== null && (now - _tdNetCache.ts) < 5000) {
      return Promise.resolve(_tdNetCache.ok);
    }
    if (_tdNetCache.inflight) return _tdNetCache.inflight;
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 2500) : null;
    _tdNetCache.inflight = fetch(NET_PING_URL + "?t=" + now, {
      method: "GET",
      cache: "no-store",
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      if (timer) clearTimeout(timer);
      var ok = !!(res && res.ok);
      _tdNetCache.ok = ok;
      _tdNetCache.ts = Date.now();
      _tdNetCache.inflight = null;
      tdSyncTurnstileOfflineUI(ok);
      return ok;
    }).catch(function () {
      if (timer) clearTimeout(timer);
      _tdNetCache.ok = false;
      _tdNetCache.ts = Date.now();
      _tdNetCache.inflight = null;
      tdSyncTurnstileOfflineUI(false);
      return false;
    });
    return _tdNetCache.inflight;
  };

  window.addEventListener("offline", function () {
    _tdNetCache.ok = false;
    _tdNetCache.ts = Date.now();
    tdSyncTurnstileOfflineUI(false);
  });
  window.addEventListener("online", function () {
    _tdNetCache.ok = null;
    _tdNetCache.ts = 0;
    window.tdCheckRealOnline(true).then(function (ok) {
      if (ok && typeof window.tdRenderTurnstile === "function") {
        try { window.tdRenderTurnstile(); } catch (_) {}
      }
    });
  });

  function wrapTurnstileRender() {
    if (typeof window.tdRenderTurnstile !== "function" || window.__tdTurnstileGuarded) return;
    window.__tdTurnstileGuarded = true;
    var origRender = window.tdRenderTurnstile;
    window.tdRenderTurnstile = function () {
      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        tdSyncTurnstileOfflineUI(false);
        return;
      }
      if (_tdNetCache.ok === false && (Date.now() - _tdNetCache.ts) < 5000) {
        tdSyncTurnstileOfflineUI(false);
        return;
      }
      var res = origRender.apply(this, arguments);
      window.tdCheckRealOnline(false).then(function (ok) {
        tdSyncTurnstileOfflineUI(ok);
      });
      return res;
    };
  }
  wrapTurnstileRender();
  document.addEventListener("DOMContentLoaded", function () {
    wrapTurnstileRender();
    ensureTurnstileOfflineBox();
    var tabCart = document.getElementById("tab-cart");
    if (tabCart && tabCart.classList.contains("active")) {
      window.tdCheckRealOnline(false);
    }
  });

  function tdRequireOnline() {
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      tdSyncTurnstileOfflineUI(false);
      tdToastOffline(OFFLINE_MSG);
      return false;
    }
    return true;
  }

  window.tdOpenCheckoutPage = function () {
    if (!tdRequireOnline()) return;
    var info = getCartCountAndTotals();
    if (!info.count) return;
    window.tdCheckRealOnline(true).then(function (ok) {
      // Never block opening checkout on slow/flaky network ping — proceed and verify silently
      setCheckoutOpen(true, false);
      if (typeof window.tdRenderTurnstile === "function") {
        try { window.tdRenderTurnstile(); } catch (_) {}
      }
    });
  };
  window.tdCloseCheckoutPage = function () {
    setCheckoutOpen(false, false);
  };

  function updateCountryChip() {
    var chip = document.getElementById("tdPhoneCodeChip");
    var toggle = document.getElementById("tdNonSyrianBtn");
    var inp = document.getElementById("custPhone");
    if (chip) chip.innerHTML = tdFlagHtml(selectedCountry) + " " + selectedCountry.code + " ▾";
    if (toggle) {
      toggle.textContent = (selectedCountry.code === "+963") ? "رقمي غير سوري" : "رجوع لرقم سوري (+963)";
    }
    if (inp) inp.placeholder = selectedCountry.ph || "أدخل رقمك";
  }

  function renderCountryList(q) {
    var list = document.getElementById("tdCsList");
    if (!list) return;
    var term = String(q || "").trim().toLowerCase();
    var items = COUNTRIES.filter(function (c) {
      return !term || c.name.indexOf(term) !== -1 || c.code.indexOf(term) !== -1;
    });
    list.innerHTML = items.map(function (c) {
      var act = c.code === selectedCountry.code && c.name === selectedCountry.name ? " is-active" : "";
      return '<button type="button" class="td-cs-item' + act + '" data-cc="' + c.code + '" data-cn="' + c.name + '">' +
        '<span>' + tdFlagHtml(c) + " " + c.name + '</span>' +
        '<span dir="ltr" style="font-weight:900;opacity:.85;">' + c.code + '</span>' +
      '</button>';
    }).join("");
    list.querySelectorAll(".td-cs-item").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cc = btn.getAttribute("data-cc");
        var cn = btn.getAttribute("data-cn");
        var found = COUNTRIES.find(function (x) { return x.code === cc && x.name === cn; });
        if (found) selectedCountry = found;
        updateCountryChip();
        closeCountrySheet();
        var ph = document.getElementById("custPhone");
        if (ph) ph.focus();
      });
    });
  }

  function openCountrySheet() {
    var sh = document.getElementById("tdCountrySheet");
    if (!sh) return;
    renderCountryList("");
    var sInp = document.getElementById("tdCsSearch");
    if (sInp) sInp.value = "";
    sh.classList.add("td-open");
  }
  function closeCountrySheet() {
    var sh = document.getElementById("tdCountrySheet");
    if (sh) sh.classList.remove("td-open");
  }


  function mountCartSelectAllBar() {
    var cartItems = document.getElementById("cartItemsContainer");
    if (!cartItems || document.getElementById("tdCartTopMetaBar")) return;
    var bar = document.createElement("div");
    bar.id = "tdCartTopMetaBar";
    bar.style.cssText = "display:none;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;padding:6px 10px;border-radius:12px;background:rgba(15,118,110,0.06);border:1px solid rgba(15,118,110,0.16);";
    bar.innerHTML =
      '<button type="button" id="tdCartSelectAllBtn" style="border:0;background:transparent;color:#0f766e;font-size:11.5px;font-weight:800;cursor:pointer;padding:2px 0;">إلغاء تحديد الكل</button>' +
      '<span id="tdCartOriginChip" style="font-size:10.5px;font-weight:800;color:#475579;"></span>';
    cartItems.parentNode.insertBefore(bar, cartItems);

    document.getElementById("tdCartSelectAllBtn").addEventListener("click", function () {
      var cart = (typeof state !== "undefined" && state && Array.isArray(state.cart)) ? state.cart : [];
      if (!cart.length) return;
      var allSelected = cart.every(function (x) { return x && x.selected !== false; });
      cart.forEach(function (x) { if (x) x.selected = !allSelected; });
      if (typeof saveState === "function") try { saveState(); } catch (_) {}
      if (typeof renderCart === "function") try { renderCart(); } catch (_) {}
      syncCartMetaBar();
    });
  }

  function syncCartMetaBar() {
    var bar = document.getElementById("tdCartTopMetaBar");
    if (!bar) return;
    var cart = (typeof state !== "undefined" && state && Array.isArray(state.cart)) ? state.cart : [];
    var isCo = document.body.classList.contains("td-co-open");
    if (!cart.length || isCo) {
      bar.style.display = "none";
      return;
    }
    bar.style.display = "flex";
    var allSel = cart.every(function (x) { return x && x.selected !== false; });
    var btn = document.getElementById("tdCartSelectAllBtn");
    if (btn) btn.textContent = allSel ? "إلغاء تحديد الكل" : "تحديد الكل (" + cart.length + ")";
    var chip = document.getElementById("tdCartOriginChip");
    if (chip) {
      var info = getCartCountAndTotals();
      if (info.hasG && info.hasL) chip.textContent = "محلي + عالمي بالسلة";
      else if (info.hasG) chip.textContent = "منتجات عالمية (بالطلب من المصدر الخارجي)";
      else chip.textContent = "منتجات محلية (3–5 أيام عمل)";
    }
  }

  function mountCheckoutEnhancements() {
    var tabCart = document.getElementById("tab-cart");
    var card = document.getElementById("checkoutCard");
    if (!tabCart || !card || document.getElementById("tdCoHeader")) return;

    // 1. Dedicated Checkout sticky header
    var header = document.createElement("div");
    header.id = "tdCoHeader";
    header.innerHTML =
      '<button id="tdCoBackBtn" type="button" aria-label="العودة للسلة">→</button>' +
      '<div id="tdCoTitle">إتمام الطلب</div>' +
      '<div style="width:38px;"></div>';
    tabCart.insertBefore(header, tabCart.firstChild);
    document.getElementById("tdCoBackBtn").addEventListener("click", function () {
      window.tdCloseCheckoutPage();
    });

    // 2. Cart Step 1 sticky bottom Proceed bar
    var cartItems = document.getElementById("cartItemsContainer");
    if (cartItems) {
      var bar = document.createElement("div");
      bar.id = "tdCartProceedBar";
      bar.innerHTML =
        '<div style="display:flex;flex-direction:column;line-height:1.25;">' +
          '<span style="font-size:10.5px;opacity:.7;font-weight:700;">الإجمالي</span>' +
          '<span id="tdCartProceedTotal" style="font-size:15px;font-weight:900;color:#0f766e;">0 ل.س</span>' +
        '</div>' +
        '<button id="tdCartProceedBtn" type="button">إتمام الطلب</button>';
      cartItems.parentNode.insertBefore(bar, cartItems.nextSibling);
      document.getElementById("tdCartProceedBtn").addEventListener("click", function () {
        window.tdOpenCheckoutPage();
      });
    }

    // 3. International Phone Country Picker around #custPhone
    var phoneInput = document.getElementById("custPhone");
    if (phoneInput && !document.getElementById("tdPhoneCodeChip")) {
      var wrap = document.createElement("div");
      wrap.className = "td-ph-wrap";
      phoneInput.parentNode.insertBefore(wrap, phoneInput);
      var chip = document.createElement("button");
      chip.id = "tdPhoneCodeChip";
      chip.type = "button";
      chip.addEventListener("click", openCountrySheet);
      wrap.appendChild(chip);
      wrap.appendChild(phoneInput);

      var toggle = document.createElement("button");
      toggle.id = "tdNonSyrianBtn";
      toggle.type = "button";
      toggle.addEventListener("click", function () {
        if (selectedCountry.code === "+963") {
          openCountrySheet();
        } else {
          selectedCountry = COUNTRIES[0];
          updateCountryChip();
        }
      });
      wrap.parentNode.appendChild(toggle);
      updateCountryChip();

      // Sheet modal
      var sh = document.createElement("div");
      sh.id = "tdCountrySheet";
      sh.innerHTML =
        '<div class="td-cs-panel">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;">' +
            '<strong style="font-size:15px;font-weight:900;">اختر رمز الدولة</strong>' +
            '<button id="tdCsClose" type="button" style="border:0;background:transparent;font-size:20px;cursor:pointer;color:inherit;">✕</button>' +
          '</div>' +
          '<input id="tdCsSearch" type="search" placeholder="ابحث باسم الدولة أو الرمز (مثال: تركيا أو 90)" style="width:100%;padding:10px 12px;border-radius:12px;border:1px solid rgba(15,23,42,.18);font-size:13px;background:transparent;color:inherit;" />' +
          '<div id="tdCsList" class="td-cs-list"></div>' +
          '<div style="display:flex;gap:6px;align-items:center;padding-top:6px;border-top:1px solid rgba(15,23,42,.1);">' +
            '<input id="tdCsCustomCode" type="tel" dir="ltr" placeholder="رمز آخر مثل +33" style="flex:1;padding:9px 10px;border-radius:11px;border:1px solid rgba(15,23,42,.16);font-size:12.5px;background:transparent;color:inherit;" />' +
            '<button id="tdCsCustomApply" type="button" style="padding:9px 14px;border:0;border-radius:11px;background:#0f766e;color:#fff;font-size:12px;font-weight:800;cursor:pointer;">تطبيق</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(sh);
      sh.addEventListener("click", function (ev) { if (ev.target === sh) closeCountrySheet(); });
      document.getElementById("tdCsClose").addEventListener("click", closeCountrySheet);
      document.getElementById("tdCsSearch").addEventListener("input", function (ev) {
        renderCountryList(ev.target.value);
      });
      document.getElementById("tdCsCustomApply").addEventListener("click", function () {
        var raw = String(document.getElementById("tdCsCustomCode").value || "").replace(/\D/g, "");
        if (!raw || raw.length > 4) return;
        selectedCountry = { name: "دولي", code: "+" + raw, flag: "", ph: "أدخل رقمك الدولي" };
        updateCountryChip();
        closeCountrySheet();
      });
    }

    // 4. Clean Order Summary Card inside Checkout (above terms)
    var termsWrap = document.getElementById("tdCartTermsWrap");
    if (termsWrap && !document.getElementById("tdCoSummaryCard")) {
      var payBox = document.createElement("div");
      payBox.id = "tdCoPayMethods";
      var shamCashSvg =
        '<span style="width:38px;height:38px;border-radius:10px;background:#ffffff;border:1px solid rgba(15,23,42,0.1);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;overflow:hidden;box-shadow:0 2px 6px rgba(15,23,42,0.06);">' +
          '<img src="./img/shamcash-logo.jpg" alt="شام كاش" style="width:32px;height:32px;object-fit:contain;" />' +
        '</span>';
      var directSvg =
        '<span style="width:36px;height:36px;border-radius:10px;background:rgba(15,118,110,0.12);border:1px solid rgba(15,118,110,0.22);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0f766e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
            '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>' +
            '<path d="m9 12 2 2 4-4"/>' +
          '</svg>' +
        '</span>';
      payBox.innerHTML =
        '<div style="font-size:12.5px;font-weight:900;margin-bottom:2px;">طريقة إتمام الطلب</div>' +
        '<button type="button" id="tdCoPayDirect" class="td-co-pay-opt is-selected">' +
          '<span class="td-co-pay-dot">✓</span>' +
          '<span style="flex:1;line-height:1.45;">' +
            '<strong style="display:block;font-size:12.5px;">تثبيت الطلب والتنسيق المباشر</strong>' +
            '<span style="font-size:11px;opacity:.75;">يتواصل معك فريق المتجر لتأكيد المقاس واللون والدفع والتوصيل.</span>' +
          '</span>' +
          directSvg +
        '</button>' +
        '<button type="button" id="tdCoPayShamCash" class="td-co-pay-opt" style="display:none;">' +
          '<span class="td-co-pay-dot"></span>' +
          '<span style="flex:1;line-height:1.45;">' +
            '<strong style="display:block;font-size:12.5px;">شام كاش (تحويل من المحفظة)</strong>' +
            '<span style="font-size:11px;opacity:.75;">للمنتجات العالمية — تُفتح لك صفحة التحويل الفوري وتأكيد الإشعار.</span>' +
          '</span>' +
          shamCashSvg +
        '</button>';
      termsWrap.parentNode.insertBefore(payBox, termsWrap);
      document.getElementById("tdCoPayShamCash").addEventListener("click", function () {
        if (!tdRequireOnline()) return;
        var scBtn = document.getElementById("tdOpenShamCashPageBtn");
        if (scBtn) scBtn.click();
      });

      var sum = document.createElement("div");
      sum.id = "tdCoSummaryCard";
      sum.innerHTML =
        '<div style="font-size:13px;font-weight:900;margin-bottom:5px;">ملخص الطلب</div>' +
        '<div class="td-co-sum-row"><span>مجموع المنتجات</span><strong id="tdCoProdTotal">0 ل.س</strong></div>' +
        '<div class="td-co-sum-row"><span>الشحن الداخلي</span><strong style="color:#0f766e;">يُثبّت قبل التأكيد</strong></div>' +
        '<div class="td-co-sum-row td-co-sum-total"><span>الإجمالي</span><span id="tdCoGrandTotal" style="color:#0f766e;">0 ل.س</span></div>' +
        '<div id="tdCoShipBadge"></div>';
      termsWrap.parentNode.insertBefore(sum, payBox);
    }

    // 5. Prepend selected non-Syrian country code cleanly right before submitOrder reads #custPhone
    var subBtn = document.getElementById("submitWhatsappOrderBtn");
    if (subBtn) {
      subBtn.addEventListener("click", function (ev) {
        if (!tdRequireOnline()) { ev.preventDefault(); ev.stopPropagation(); return; }
        var inp = document.getElementById("custPhone");
        if (!inp || selectedCountry.code === "+963") return;
        var val = String(inp.value || "").trim();
        var digits = val.replace(/\D/g, "");
        var ccDigits = selectedCountry.code.replace(/\D/g, "");
        if (digits && val.charAt(0) !== "+" && digits.indexOf("00") !== 0 && digits.indexOf(ccDigits) !== 0) {
          inp.value = "+" + ccDigits + digits.replace(/^0+/, "");
        }
      }, true);
    }

    // 6. Observe #cartTotalPrimary to keep sticky buttons & summary live
    var totEl = document.getElementById("cartTotalPrimary");
    if (totEl && window.MutationObserver) {
      new MutationObserver(syncUI).observe(totEl, { childList: true, characterData: true, subtree: true });
    }
    var ci = document.getElementById("cartItemsContainer");
    if (ci && window.MutationObserver) {
      new MutationObserver(syncUI).observe(ci, { childList: true, subtree: false });
    }

    // 7. Handle browser/Android back button from Checkout page
    window.addEventListener("popstate", function () {
      if (checkoutOpen) {
        pushedState = false;
        setCheckoutOpen(false, true);
      }
    });

    // 8. Exit checkout mode when leaving cart tab
    document.querySelectorAll(".nav-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        if (b.dataset.tab !== "cart" && checkoutOpen) setCheckoutOpen(false, true);
      });
    });

    syncUI();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountCheckoutEnhancements);
  } else {
    mountCheckoutEnhancements();
  }
})();
