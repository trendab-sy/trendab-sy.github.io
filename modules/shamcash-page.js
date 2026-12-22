(function () {
  "use strict";
  if (window.__tdShamCashPageV558) return;
  window.__tdShamCashPageV558 = true;

  function isOffline() {
    return typeof navigator !== "undefined" && navigator.onLine === false;
  }

  function showOfflineMsg() {
    var msg = "تحقق من اتصالك بالإنترنت أولاً لإتمام الدفع";
    if (typeof window.showToast === "function") window.showToast(msg);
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

  // Guard tdOpenShamCashPage when offline
  var origOpen = window.tdOpenShamCashPage;
  if (typeof origOpen === "function") {
    window.tdOpenShamCashPage = function () {
      if (isOffline()) {
        showOfflineMsg();
        return;
      }
      var res = origOpen.apply(this, arguments);
      setTimeout(syncReceiptPreview, 30);
      return res;
    };
  }

  // Guard submitInAppOrderBtn when offline (capture phase)
  document.addEventListener("click", function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    if (t.closest("#submitInAppOrderBtn")) {
      if (isOffline()) {
        ev.preventDefault();
        ev.stopPropagation();
        ev.stopImmediatePropagation();
        showOfflineMsg();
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
})();
