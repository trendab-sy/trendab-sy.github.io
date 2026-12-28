/* TrendAB v830 — تحميل كسول مبكر لصور شبكة المنتجات المخفيّة لتخفيف أول فتحة.
   يعمل قبل app.js وui.js حتى لا يبدأ تحميل الصور المخفيّة قبل تعليمها.
   لا يغيّر التصميم ولا src ولا أي بيانات. */
(function () {
  "use strict";
  if (window.__td830Lite) return;
  window.__td830Lite = 1;

  function isPriority(im) {
    if (!im || !im.closest) return false;
    return !!im.closest("#heroSlidesBar,#heroSlidesTrack,.hero16x7,#singleHeroBannerBox,#noonDealsSection,#productModal,#modalThumbsRow,#modalColors");
  }

  function markImg(im) {
    if (!im || im.tagName !== "IMG") return;
    if (im.complete && im.naturalWidth > 0) return;
    if (!im.getAttribute("decoding")) im.setAttribute("decoding", "async");
    if (im.getAttribute("loading")) return;
    if (isPriority(im)) return;
    var inGrid = im.closest && im.closest("#productGrid");
    if (inGrid) {
      im.setAttribute("loading", "lazy");
      try { im.fetchPriority = "low"; } catch (_) {}
      return;
    }
    try {
      var r = im.getBoundingClientRect();
      if (r.width === 0 || r.top > window.innerHeight * 1.4) {
        im.setAttribute("loading", "lazy");
      }
    } catch (_) {}
  }

  function scan(root) {
    if (!root || root.nodeType !== 1) return;
    if (root.tagName === "IMG") { markImg(root); return; }
    if (!root.querySelectorAll) return;
    var imgs = root.querySelectorAll("img");
    for (var i = 0; i < imgs.length; i++) markImg(imgs[i]);
  }

  if (typeof MutationObserver !== "undefined") {
    var mo = new MutationObserver(function (recs) {
      for (var i = 0; i < recs.length; i++) {
        var added = recs[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          var n = added[j];
          if (n && n.nodeType === 1) scan(n);
        }
      }
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
    window.__td830StopLazy = function () { try { mo.disconnect(); } catch (_) {} };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { scan(document.body); });
  } else {
    scan(document.body);
  }
})();
