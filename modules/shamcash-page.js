(function () {
  "use strict";
  if (window.__tdShamCashPageV559) return;
  window.__tdShamCashPageV559 = true;

  function isOfflineSync() {
    return typeof navigator !== "undefined" && navigator.onLine === false;
  }

  function checkOnlineAsync() {
    if (isOfflineSync()) return Promise.resolve(false);
    if (typeof window.tdCheckRealOnline === "function") {
      return window.tdCheckRealOnline(false);
    }
    return Promise.resolve(true);
  }

  function showOfflineMsg() {
    var msg = "تحقق من اتصالك بالإنترنت أولاً لإتمام الدفع";
    if (typeof window.showToast === "function") window.showToast(msg);
  }

  function ensureQrFallback() {
    var frame = document.querySelector("#tdShamCashQrWrap .td-sc-qr-frame");
    var img = document.getElementById("tdShamCashQrImg");
    if (!frame || !img) return null;
    var fb = document.getElementById("tdShamCashQrFallback");
    if (!fb) {
      fb = document.createElement("div");
      fb.id = "tdShamCashQrFallback";
      fb.className = "td-sc-qr-fallback hidden";
      fb.innerHTML =
        '<div class="td-sc-qr-fb-title">تعذر تحميل صورة الباركود</div>' +
        '<div class="td-sc-qr-fb-sub">تحقق من الإنترنت أو انسخ رقم الحساب أعلاه</div>' +
        '<button type="button" id="tdShamCashQrRetryBtn" class="td-sc-qr-fb-btn">إعادة تحميل الباركود</button>';
      frame.appendChild(fb);
      var rBtn = fb.querySelector("#tdShamCashQrRetryBtn");
      if (rBtn) {
        rBtn.addEventListener("click", function () {
          var rawSrc = img.getAttribute("data-raw-src") || img.getAttribute("src") || "";
          if (!rawSrc || rawSrc.indexOf("data:image/gif") === 0) return;
          fb.classList.add("hidden");
          img.classList.remove("hidden");
          var sep = rawSrc.indexOf("?") === -1 ? "?" : "&";
          img.src = rawSrc.replace(/([?&])_qr_t=\d+/g, "").replace(/[?&]$/, "") + sep + "_qr_t=" + Date.now();
        });
      }
    }
    if (!img.__tdQrErrBound) {
      img.__tdQrErrBound = true;
      img.addEventListener("error", function () {
        var cur = img.getAttribute("src") || "";
        if (!cur || cur.indexOf("data:image/gif") === 0) return;
        img.setAttribute("data-raw-src", cur);
        img.classList.add("hidden");
        fb.classList.remove("hidden");
      });
      img.addEventListener("load", function () {
        var cur = img.getAttribute("src") || "";
        if (cur && cur.indexOf("data:image/gif") !== 0 && img.naturalWidth > 0) {
          img.setAttribute("data-raw-src", cur);
          img.classList.remove("hidden");
          fb.classList.add("hidden");
        }
      });
    }
    return fb;
  }

  function syncQrState() {
    var img = document.getElementById("tdShamCashQrImg");
    var fb = ensureQrFallback();
    if (!img || !fb) return;
    var cur = img.getAttribute("src") || "";
    if (!cur || cur.indexOf("data:image/gif") === 0) {
      fb.classList.add("hidden");
      return;
    }
    if (img.complete && img.naturalWidth === 0) {
      img.setAttribute("data-raw-src", cur);
      img.classList.add("hidden");
      fb.classList.remove("hidden");
    } else if (img.complete && img.naturalWidth > 0) {
      img.classList.remove("hidden");
      fb.classList.add("hidden");
    }
  }

  function syncReceiptPreview() {
    var wrap = document.getElementById("tdShamCashReceiptPreviewWrap");
    var img = document.getElementById("tdShamCashReceiptPreviewImg");
    var drop = document.getElementById("tdShamCashDropzone");
    var nameEl = document.getElementById("tdShamCashReceiptName");
    var src = String(window.__tdShamCashReceipt || "").trim();
    if (!wrap || !img) return;
    if (src && (src.indexOf("data:image/") === 0 || /^https?:\/\//i.test(src))) {
      img.src = src;
      wrap.classList.add("is-visible");
      if (drop) drop.style.display = "none";
      if (nameEl) {
        nameEl.textContent = "";
        nameEl.className = "text-[11px] font-bold";
      }
    } else {
      img.removeAttribute("src");
      wrap.classList.remove("is-visible");
      if (drop) drop.style.display = "flex";
    }
  }

  window.tdSyncShamCashReceiptPreview = syncReceiptPreview;

  // Guard tdOpenShamCashPage with real connectivity check
  var origOpen = window.tdOpenShamCashPage;
  if (typeof origOpen === "function") {
    window.tdOpenShamCashPage = function () {
      var self = this;
      var args = arguments;
      if (isOfflineSync()) {
        showOfflineMsg();
        return;
      }
      checkOnlineAsync().then(function (ok) {
        if (!ok) {
          showOfflineMsg();
          return;
        }
        origOpen.apply(self, args);
        setTimeout(function () {
          syncReceiptPreview();
          ensureQrFallback();
          syncQrState();
        }, 40);
      });
    };
  }

  // Also ensure QR fallback when refresh runs
  var origRefresh = window.tdRefreshShamCashBox;
  if (typeof origRefresh === "function") {
    window.tdRefreshShamCashBox = function () {
      var r = origRefresh.apply(this, arguments);
      setTimeout(function () {
        ensureQrFallback();
        syncQrState();
      }, 60);
      return r;
    };
  }

  // Guard submitInAppOrderBtn when offline (capture phase)
  var _bypassSubmitGuard = false;
  document.addEventListener("click", function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var submitBtn = t.closest("#submitInAppOrderBtn");
    if (submitBtn && !_bypassSubmitGuard) {
      if (isOfflineSync()) {
        ev.preventDefault();
        ev.stopPropagation();
        ev.stopImmediatePropagation();
        showOfflineMsg();
        return;
      }
      if (typeof window.tdCheckRealOnline === "function") {
        ev.preventDefault();
        ev.stopPropagation();
        ev.stopImmediatePropagation();
        window.tdCheckRealOnline(true).then(function (ok) {
          if (!ok) {
            showOfflineMsg();
            return;
          }
          _bypassSubmitGuard = true;
          try { submitBtn.click(); } finally { _bypassSubmitGuard = false; }
        });
        return;
      }
    }

    // Visual copy feedback
    var copyBtn = t.closest("#tdCopyShamCashBtn");
    if (copyBtn) {
      var origHtml = copyBtn.getAttribute("data-orig-html") || copyBtn.innerHTML;
      if (!copyBtn.getAttribute("data-orig-html")) {
        copyBtn.setAttribute("data-orig-html", origHtml);
      }
      var num = (document.getElementById("tdShamCashNumVal")?.textContent || "").trim();
      if (num && num !== "—") {
        copyBtn.innerHTML = "تم النسخ ✓";
        clearTimeout(copyBtn.__tdCopyTimer);
        copyBtn.__tdCopyTimer = setTimeout(function () {
          copyBtn.innerHTML = origHtml;
        }, 1800);
      }
    }

    // Remove / clear attached receipt
    if (t.closest("#tdShamCashReceiptClearBtn")) {
      ev.preventDefault();
      window.__tdShamCashReceipt = "";
      var inp = document.getElementById("tdShamCashReceiptFile");
      if (inp) inp.value = "";
      var nameEl = document.getElementById("tdShamCashReceiptName");
      if (nameEl) {
        nameEl.textContent = "";
        nameEl.className = "text-[11px] font-bold";
      }
      syncReceiptPreview();
    }
  }, true);

  // When a receipt file is chosen, wait briefly for core-04 FileReader+canvas compression and show preview
  document.addEventListener("change", function (ev) {
    if (ev.target && ev.target.id === "tdShamCashReceiptFile") {
      var file = ev.target.files && ev.target.files[0];
      if (!file) {
        window.__tdShamCashReceipt = "";
        syncReceiptPreview();
        return;
      }
      var tries = 0;
      var poll = setInterval(function () {
        tries++;
        if (window.__tdShamCashReceipt || tries >= 25) {
          clearInterval(poll);
          syncReceiptPreview();
        }
      }, 120);
    }
  });

  // Also clear preview after successful order close
  var origClose = window.tdCloseShamCashPage;
  if (typeof origClose === "function") {
    window.tdCloseShamCashPage = function () {
      var r = origClose.apply(this, arguments);
      setTimeout(syncReceiptPreview, 60);
      return r;
    };
  }

  document.addEventListener("DOMContentLoaded", ensureQrFallback);
})();
