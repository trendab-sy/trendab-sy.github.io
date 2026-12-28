/* TrendAB v829 — تخفيف أول فتحة: صور شبكة المنتجات المخفيّة ما تنزل قبل ما تنعرض.
   طريقة واحدة فقط: تعليم الصور الجديدة loading="lazy" لحظة إضافتها (قبل ما يبدأ التنزيل).
   الملف مستقل: حذفه يرجّع السلوك القديم. لا يلمس src ولا أي بيانات. */
(function () {
  "use strict";
  function mark(root) {
    if (!root || root.nodeType !== 1) return;
    var imgs = root.tagName === "IMG" ? [root] : root.querySelectorAll ? root.querySelectorAll("img") : [];
    for (var i = 0; i < imgs.length; i++) {
      var im = imgs[i];
      if (im.getAttribute("loading")) continue;
      var g = im.closest ? im.closest("#productGrid") : null;
      var r = im.getBoundingClientRect();
      var near = r.width > 0 && r.top < window.innerHeight * 1.5 && r.bottom > -200;
      if (g || !near) im.setAttribute("loading", "lazy");
    }
  }
  var mo = new MutationObserver(function (recs) {
    for (var i = 0; i < recs.length; i++) {
      var added = recs[i].addedNodes;
      for (var j = 0; j < added.length; j++) mark(added[j]);
    }
  });
  mo.observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { mark(document.body); });
  else mark(document.body);
  setTimeout(function () { mo.disconnect(); }, 20000);
})();
/* جزء ثانٍ: حجز رسم البطاقات البعيدة — المتصفح ما ينزّل صورها إلا لما تقرّب */
(function () {
  "use strict";
  var css = "#productGrid .pc,#tdFeedTrack > *,#td725HomeSections section{content-visibility:auto;contain-intrinsic-size:auto 330px;}";
  var s = document.createElement("style");
  s.textContent = css;
  (document.head || document.documentElement).appendChild(s);
})();
