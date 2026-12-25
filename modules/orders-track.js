/* TrendAB v557 — Tasawok-style Order Tracking, Cancel-only-while-Pending, Stale Test Cleanup */
(function () {
  var CLOUD_URL = "https://bushra-online-4f2d7-default-rtdb.firebaseio.com";
  var LS_KEY = "trendab_my_orders_v1";
  var STEPS = [
    "تم تقديم الطلب",
    "تم تأكيد الطلب",
    "قيد التجهيز",
    "في الطريق",
    "تم التسليم"
  ];

  function loadOrders() {
    try {
      var arr = JSON.parse(localStorage.getItem(LS_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (_) { return []; }
  }
  function saveOrders(arr) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(arr)); } catch (_) {}
  }

  function statusStage(st) {
    var s = String(st || "");
    if (/ملغي|مرفوض|إلغاء|الغاء|cancel/i.test(s)) return -1;
    if (/تم التسليم|تسليم|سُلّم|تم التوصيل|مكتمل|delivered/i.test(s)) return 4;
    if (/مندوب|شحن|طريق|shipped|way/i.test(s)) return 3;
    if (/تجهيز|تحضير|معالجة|preparing/i.test(s)) return 2;
    if (/تم التأكيد|مؤكد|تأكيد|confirmed/i.test(s)) return 1;
    return 0;
  }

  function canCustomerCancel(st) {
    // STRICT: customer may ONLY cancel while order is still pending review (stage 0)
    return statusStage(st) === 0;
  }

  function pillClass(stage) {
    if (stage === -1) return "is-cancel";
    if (stage === 4) return "is-done";
    if (stage >= 1) return "is-active";
    return "is-pending";
  }

  function esc(v) {
    return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function resolveProd(it) {
    var pid = String((it && (it.productId || it.id)) || "");
    var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    if (!pid) return null;
    return prods.find(function (p) { return p && String(p.id) === pid; }) || null;
  }

  function resolveItemImg(it, prod) {
    if (it && it.image) return String(it.image);
    if (prod && prod.image) return String(prod.image);
    if (prod && Array.isArray(prod.images) && prod.images[0]) return String(prod.images[0]);
    return "icon-192.png";
  }

  function formatLineSyp(it, prod) {
    var qty = Math.max(1, Number((it && it.qty) || 1));
    var unitUsd = Number((it && it.priceUsd) || (prod && prod.priceUsd) || 0);
    if (unitUsd <= 0) return "";
    var isGlob = (typeof tdIsGlobalProd === "function" && prod) ? tdIsGlobalProd(prod) : ("global" === (it && it.origin) || !!(it && it.isGlobal) || !!(prod && (prod.origin === "global" || prod.isGlobal)));
    var rate = (typeof tdResolveRate === "function") ? tdResolveRate(isGlob) : (isGlob ? 155 : 156);
    var v = (typeof tdRoundSyp === "function") ? tdRoundSyp(unitUsd * qty * rate) : Math.round(unitUsd * qty * rate);
    return v.toLocaleString("en-US") + " ل.س";
  }

  function showNiceToast(msg) {
    if (typeof window.showToast === "function") {
      window.showToast(msg);
      return;
    }
    var t = document.createElement("div");
    t.textContent = msg;
    t.style.cssText = "position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:9999;background:#0f172a;color:#fff;padding:10px 16px;border-radius:14px;font-size:12.5px;font-weight:800;box-shadow:0 12px 30px rgba(0,0,0,0.3);";
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2800);
  }


  function tdAskConfirm(title, message, okLabel, cancelLabel, isDanger) {
    return new Promise(function (resolve) {
      var prev = document.getElementById("tdInAppConfirm");
      if (prev) prev.remove();
      var dark = document.documentElement.classList.contains("dark") || document.documentElement.getAttribute("data-theme") === "dark";
      var overlay = document.createElement("div");
      overlay.id = "tdInAppConfirm";
      overlay.style.cssText = "position:fixed;inset:0;z-index:999999;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(12,10,9,0.62);backdrop-filter:blur(2px);";
      var cardBg = dark ? "#161e29" : "#ffffff";
      var txtCol = dark ? "#f8fafc" : "#0f172a";
      var subCol = dark ? "#cbd5e1" : "#475579";
      var okBg = isDanger ? "#e11d48" : "#0f766e";
      overlay.innerHTML =
        '<div style="width:100%;max-width:340px;background:' + cardBg + ';color:' + txtCol + ';border-radius:20px;padding:18px 16px;border:1px solid rgba(148,163,184,0.22);box-shadow:0 18px 40px rgba(0,0,0,0.4);text-align:center;">' +
          '<div style="font-size:15.5px;font-weight:900;margin-bottom:6px;">' + esc(title) + '</div>' +
          '<div style="font-size:12.5px;line-height:1.6;color:' + subCol + ';margin-bottom:16px;">' + esc(message) + '</div>' +
          '<div style="display:flex;gap:8px;">' +
            '<button type="button" id="tdCfCancel" style="flex:1;padding:10px 12px;border-radius:12px;border:1px solid rgba(148,163,184,0.35);background:transparent;color:' + txtCol + ';font-size:12.5px;font-weight:800;cursor:pointer;">' + esc(cancelLabel || "رجوع") + '</button>' +
            '<button type="button" id="tdCfOk" style="flex:1;padding:10px 12px;border-radius:12px;border:0;background:' + okBg + ';color:#fff;font-size:12.5px;font-weight:900;cursor:pointer;">' + esc(okLabel || "تأكيد") + '</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(overlay);
      function done(val) { overlay.remove(); resolve(val); }
      overlay.addEventListener("click", function (ev) { if (ev.target === overlay) done(false); });
      document.getElementById("tdCfCancel").addEventListener("click", function () { done(false); });
      document.getElementById("tdCfOk").addEventListener("click", function () { done(true); });
    });
  }

  window.tdCancelCustomerOrder = async function (orderId) {
    var list = loadOrders();
    var ord = list.find(function (x) { return x && String(x.id) === String(orderId); });
    if (!ord) return;
    if (!canCustomerCancel(ord.status)) {
      showNiceToast("لا يمكن إلغاء الطلب بعد تأكيده أو بدء تجهيزه من المتجر.");
      return;
    }
    var ok = await tdAskConfirm("إلغاء الطلب", "هل أنت متأكد من إلغاء الطلب " + ord.id + "؟", "نعم، إلغاء الطلب", "تراجع", true);
    if (!ok) return;

    // الإلغاء يمر عبر العامل: يتحقق من صاحب الطلب ويكتب الحالة على السيرفر
    var apiBase = (typeof window.TD_API_BASE === "string" && window.TD_API_BASE) ? window.TD_API_BASE : "https://trendab-ai.trendab-store.workers.dev";
    var phoneSrc = String(ord.phone || "");
    if (!phoneSrc) {
      try {
        var pf = JSON.parse(localStorage.getItem("trendab_profile_v1") || "{}");
        phoneSrc = String((pf && pf.phone) || "");
      } catch (_) {}
    }
    var last4 = phoneSrc.replace(/\D/g, "").slice(-4);
    var idTok = "";
    try {
      if (typeof window.tdGetGoogleIdToken === "function") idTok = (await window.tdGetGoogleIdToken()) || "";
      if (!idTok && window.__tdLastIdTok) idTok = String(window.__tdLastIdTok);
    } catch (_) {}
    var cancelOk = false;
    var cancelErr = "";
    try {
      var cRes = await fetch(apiBase + "/api/order-status", {
        method: "POST",
        headers: Object.assign({ "Content-Type": "application/json" }, idTok ? { "Authorization": "Bearer " + idTok } : {}),
        body: JSON.stringify({ action: "cancel", id: ord.id, phoneLast4: last4 })
      });
      var cJson = null;
      try { cJson = await cRes.json(); } catch (_) {}
      if (cRes.ok && cJson && cJson.ok) cancelOk = true;
      else cancelErr = (cJson && cJson.error) ? String(cJson.error) : ("HTTP " + cRes.status);
    } catch (e) { cancelErr = "network"; }

    if (!cancelOk) {
      if (cancelErr === "too_late_to_cancel") {
        showNiceToast("الطلب صار قيد التجهيز عند المتجر، ما عاد ينلغي من هنا. تواصل معنا.");
      } else if (cancelErr === "verification_failed" || cancelErr === "phone_verification_required") {
        showNiceToast("ما قدرنا نتحقق من صاحب الطلب. تواصل مع المتجر على واتساب.");
      } else {
        showNiceToast("تعذر إلغاء الطلب (" + cancelErr + "). تحقق من اتصالك وأعد المحاولة.");
      }
      window.renderMyAccountOrders();
      return;
    }

    ord.status = "ملغي";
    ord.cancelledByCustomer = true;
    ord.cancelledAt = Date.now();
    saveOrders(list);
    try { if (typeof window.tdPlayOrderTone === "function") window.tdPlayOrderTone(); } catch (_) {}

    showNiceToast("تم إلغاء طلبك " + ord.id + " بنجاح.");
    window.renderMyAccountOrders();
  };

  window.tdDeleteOrderFromHistory = function (orderId) {
    var list = loadOrders().filter(function (x) { return x && String(x.id) !== String(orderId); });
    saveOrders(list);
    showNiceToast("تم حذف الطلب من السجل.");
    window.renderMyAccountOrders();
  };

  window.tdClearCancelledOrOldOrders = async function () {
    var list = loadOrders();
    var kept = list.filter(function (x) {
      var st = statusStage(x && x.status);
      return st >= 0 && st < 4;
    });
    if (kept.length === list.length) {
      var ok = await tdAskConfirm("مسح السجل", "هل تريد مسح جميع الطلبات المحفوظة على هذا الجهاز؟", "نعم، مسح الكل", "تراجع", true);
      if (!ok) return;
      saveOrders([]);
      showNiceToast("تم مسح سجل الطلبات المحلي.");
    } else {
      saveOrders(kept);
      showNiceToast("تم مسح الطلبات الملغاة والمكتملة من السجل.");
    }
    window.renderMyAccountOrders();
  };

  // Save rich item snapshot (image, color, priceUsd, origin) on every new order
  var _origHooked = false;
  function hookSubmitForRichHistory() {
    if (_origHooked || typeof window.submitOrder !== "function") return;
    _origHooked = true;
    var orig = window.submitOrder;
    window.submitOrder = function () {
      var snap = [];
      try {
        var cart = (window.state && Array.isArray(window.state.cart)) ? window.state.cart : [];
        snap = cart.filter(function (c) { return c && c.selected !== false; }).map(function (c) {
          var p = resolveProd(c);
          return {
            id: c.productId || c.id,
            productId: c.productId || c.id,
            name: c.name,
            size: c.size || "",
            color: c.color || "",
            qty: c.qty || 1,
            priceUsd: c.priceUsd || (p && p.priceUsd) || 0,
            image: c.image || (p && p.image) || "",
            origin: c.origin || (p && p.origin) || "local"
          };
        });
      } catch (_) {}
      var res = orig.apply(this, arguments);
      setTimeout(function () {
        try {
          if (!snap.length) return;
          var list = loadOrders();
          if (list.length && list[0]) {
            list[0].items = snap;
            saveOrders(list);
          }
        } catch (_) {}
      }, 80);
      return res;
    };
  }

  // Upgrade window.renderMyAccountOrders to Tasawok-style cards
  window.renderMyAccountOrders = function () {
    var box = document.getElementById("myAccOrdersList");
    if (!box) return;
    var raw = loadOrders();
    var seen = {};
    var orders = raw.filter(function (o) {
      if (!o || !o.id || seen[o.id]) return false;
      seen[o.id] = 1;
      return true;
    });

    // Update header counters if present
    var cntAll = document.getElementById("tdOrdCntAll");
    var cntAct = document.getElementById("tdOrdCntActive");
    var cntDone = document.getElementById("tdOrdCntDone");
    var activeCount = 0, doneCount = 0;
    orders.forEach(function (o) {
      var st = statusStage(o.status);
      if (st === 4) doneCount++;
      else if (st >= 0) activeCount++;
    });
    if (cntAll) { cntAll.textContent = String(orders.length); cntAll.style.display = orders.length ? "inline-flex" : "none"; }
    if (cntAct) { cntAct.textContent = String(activeCount); cntAct.style.display = activeCount ? "inline-flex" : "none"; }
    if (cntDone) { cntDone.textContent = String(doneCount); cntDone.style.display = doneCount ? "inline-flex" : "none"; }

    // Update mini bar on Home if present
    var mini = document.getElementById("tdActiveOrderMiniBar");
    if (mini) {
      var firstActive = orders.find(function (o) { var s = statusStage(o.status); return s >= 0 && s < 4; });
      if (firstActive) {
        var stLbl = String(firstActive.status || "قيد المراجعة");
        var stage = statusStage(stLbl);
        var dots = ["استُلم", "تأكيد", "تجهيز", "بالطريق", "وصل"].map(function (lbl, i) {
          return '<div class="td-mtrack-step ' + (i < stage ? "is-done" : (i === stage ? "is-cur" : "")) + '"><span class="td-mtrack-dot"></span><span>' + lbl + '</span></div>';
        }).join('<div class="td-mtrack-line"></div>');
        mini.innerHTML = '<button type="button" data-td-click="openOrdersFilter" data-td-arg="active" class="td-mini-track"><div class="td-mtrack-top"><span>طلب نشط #' + esc(String(firstActive.id).slice(-6)) + '</span><strong>' + esc(stLbl) + ' ‹</strong></div><div class="td-mtrack-bar">' + dots + '</div></button>';
        mini.classList.remove("hidden");
        mini.style.display = "block";
      } else {
        mini.innerHTML = "";
        mini.classList.add("hidden");
        mini.style.display = "none";
      }
    }

    if (!orders.length) {
      box.innerHTML = '<div style="text-align:center;padding:24px 12px;border:1px dashed rgba(148,163,184,0.4);border-radius:16px;font-size:12.5px;opacity:.78;">لا توجد طلبات محفوظة حالياً.</div>';
      return;
    }

    var flt = window.__tdMyOrdFilter || "all";
    var histCount = orders.length - activeCount;
    var shown = orders.filter(function (o) {
      var st = statusStage(o.status);
      if (flt === "active") return st >= 0 && st < 4;
      if (flt === "history") return st === -1 || st === 4;
      return true;
    });

    var filtersHtml =
      '<div class="td-ord-filters">' +
        '<button type="button" class="td-ord-flt-btn ' + (flt === "all" ? "is-active" : "") + '" data-ord-flt="all">الكل (' + orders.length + ')</button>' +
        '<button type="button" class="td-ord-flt-btn ' + (flt === "active" ? "is-active" : "") + '" data-ord-flt="active">النشطة (' + activeCount + ')</button>' +
        '<button type="button" class="td-ord-flt-btn ' + (flt === "history" ? "is-active" : "") + '" data-ord-flt="history">المكتملة/الملغاة (' + histCount + ')</button>' +
        '<button type="button" class="td-ord-clear-btn" id="tdOrdClearBtn">مسح السجل</button>' +
      '</div>';

    var cardsHtml = shown.length ? shown.slice(0, 30).map(function (ord, idx) {
      var st = String(ord.status || "قيد المراجعة");
      var stage = statusStage(st);
      var items = Array.isArray(ord.items) ? ord.items : [];
      var firstProd = items.length ? resolveProd(items[0]) : null;
      var headImg = items.length ? resolveItemImg(items[0], firstProd) : "icon-192.png";
      var collapsed = idx > 0 ? " is-collapsed" : "";

      var vtHtml = (stage === -1)
        ? '<div style="margin-bottom:10px;padding:8px 10px;border-radius:12px;background:rgba(225,29,72,0.1);border:1px solid rgba(225,29,72,0.28);color:#be123c;font-size:11.5px;font-weight:800;">تم إلغاء هذا الطلب.</div>'
        : '<div class="td-vt-list">' + STEPS.map(function (lbl, si) {
            var cls = si < stage ? "is-done" : (si === stage ? "is-cur" : "");
            var line = si < STEPS.length - 1 ? '<span class="td-vt-line"></span>' : '';
            return '<div class="td-vt-row ' + cls + '"><div class="td-vt-rail"><span class="td-vt-dot">' + (si <= stage ? "✓" : "") + '</span>' + line + '</div><div class="td-vt-lbl">' + lbl + '</div></div>';
          }).join("") + '</div>';

      var itemsHtml = items.map(function (it) {
        var prod = resolveProd(it);
        var img = resolveItemImg(it, prod);
        var lineSyp = formatLineSyp(it, prod);
        var meta = [it.color || "", (it.size && it.size !== "قياس قياسي") ? ("مقاس " + it.size) : "", "الكمية " + (it.qty || 1)].filter(Boolean).join(" · ");
        return '<div class="td-ot-item">' +
          '<img class="td-ot-ithumb" src="' + esc(img) + '" loading="lazy" alt="" />' +
          '<div class="td-ot-imeta">' +
            '<div class="td-ot-iname">' + esc(it.name || (prod && prod.name) || "منتج") + '</div>' +
            '<div class="td-ot-isub">' + esc(meta) + '</div>' +
          '</div>' +
          (lineSyp ? '<div class="td-ot-iprice">' + esc(lineSyp) + '</div>' : '') +
        '</div>';
      }).join("");

      var allowCancel = canCustomerCancel(st);
      var allowDelete = !allowCancel || stage === -1 || stage === 4;
      var actionsHtml =
        '<div class="td-ot-actions">' +
          (allowCancel ? '<button type="button" class="td-ot-btn td-ot-btn-cancel" data-td-cancel="' + esc(ord.id) + '">إلغاء الطلب</button>' : '') +
          '<button type="button" class="td-ot-btn td-ot-btn-reorder" data-td-reorder="' + esc(ord.id) + '">كرّر الطلب</button>' +
          '<button type="button" class="td-ot-btn td-ot-btn-del" data-td-del="' + esc(ord.id) + '" title="حذف من السجل">حذف</button>' +
        '</div>';

      return '<div class="td-ot-card' + collapsed + '" data-td-ord-card="1">' +
        '<div class="td-ot-head" data-td-toggle="1">' +
          '<img class="td-ot-hthumb" src="' + esc(headImg) + '" loading="lazy" alt="" />' +
          '<div class="td-ot-hmeta">' +
            '<div class="td-ot-id"><span>' + esc(ord.id) + '</span><span class="td-ot-pill ' + pillClass(stage) + '">' + esc(st) + '</span></div>' +
            '<div class="td-ot-sub">' + esc(ord.date || "") + (items.length ? (" · " + items.length + " منتج") : "") + '</div>' +
          '</div>' +
          '<span class="td-ot-chev">▾</span>' +
        '</div>' +
        '<div class="td-ot-body">' +
          vtHtml +
          '<div class="td-ot-items-title">عناصر الطلب (' + items.length + ')</div>' +
          '<div class="td-ot-items">' + (itemsHtml || '<div style="font-size:11px;opacity:.7;">لا توجد تفاصيل إضافية.</div>') + '</div>' +
          actionsHtml +
        '</div>' +
      '</div>';
    }).join("") : '<div style="text-align:center;padding:18px;border-radius:14px;border:1px dashed rgba(148,163,184,0.35);font-size:12px;opacity:.78;">لا توجد طلبات ضمن هذا الفلتر.</div>';

    box.innerHTML = filtersHtml + cardsHtml;

    box.querySelectorAll("[data-ord-flt]").forEach(function (b) {
      b.addEventListener("click", function () {
        window.__tdMyOrdFilter = b.getAttribute("data-ord-flt") || "all";
        window.renderMyAccountOrders();
      });
    });
    var clr = document.getElementById("tdOrdClearBtn");
    if (clr) clr.addEventListener("click", window.tdClearCancelledOrOldOrders);

    box.querySelectorAll("[data-td-toggle]").forEach(function (h) {
      h.addEventListener("click", function () {
        var card = h.closest(".td-ot-card");
        if (card) card.classList.toggle("is-collapsed");
      });
    });
    box.querySelectorAll("[data-td-cancel]").forEach(function (b) {
      b.addEventListener("click", function () {
        window.tdCancelCustomerOrder(b.getAttribute("data-td-cancel"));
      });
    });
    box.querySelectorAll("[data-td-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        window.tdDeleteOrderFromHistory(b.getAttribute("data-td-del"));
      });
    });
    box.querySelectorAll("[data-td-reorder]").forEach(function (b) {
      b.addEventListener("click", function () {
        var oid = b.getAttribute("data-td-reorder");
        var ord = orders.find(function (x) { return String(x.id) === String(oid); });
        if (!ord || typeof window.addToCart !== "function") return;
        var added = 0;
        (ord.items || []).forEach(function (it) {
          var p = resolveProd(it);
          if (p) {
            window.addToCart(p, it.size || "M", it.qty || 1);
            added++;
          }
        });
        showNiceToast(added ? "تمت إضافة المنتجات إلى السلة ✓" : "المنتج غير متوفر حالياً.");
      });
    });
  };

  // Add shortcut pill inside Cart page ("طلباتي وتتبع الطلب ←")
  function mountCartTrackShortcut() {
    var tabCart = document.getElementById("tab-cart");
    var steps = document.getElementById("tdCartStepsBar");
    if (!tabCart || !steps || document.getElementById("tdCartTrackLink")) return;
    var btn = document.createElement("button");
    btn.id = "tdCartTrackLink";
    btn.type = "button";
    btn.textContent = "طلباتي وتتبع الطلب ←";
    btn.addEventListener("click", function () {
      if (typeof window.openMyAccountModal === "function") {
        window.openMyAccountModal("orders");
      }
      if (typeof window.openMyOrdersWithFilter === "function") {
        try { window.openMyOrdersWithFilter("all"); } catch (_) {}
      }
    });
    steps.parentNode.insertBefore(btn, steps);
  }

  function init() {
    hookSubmitForRichHistory();
    mountCartTrackShortcut();
    try { window.renderMyAccountOrders(); } catch (_) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
