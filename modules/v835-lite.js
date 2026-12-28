/* TrendAB v835 — أول فتحة خفيفة: كل صف منتجات يعرض أول ٨ بطاقات بس،
   والباقي يتخزّن بلا صور (display:none + src محفوظ) لحد ما تقرّب منه.
   ملف مستقل: حذفه يرجّع السلوك القديم. لا يغيّر تصميماً ولا بيانات. */
(function () {
  "use strict";
  var FIRST = 8, NEAR = 900;
  var rows = [];

  function park(card) {
    card.style.display = "none";
    var imgs = card.querySelectorAll("img");
    for (var i = 0; i < imgs.length; i++) {
      var im = imgs[i], u = im.getAttribute("src");
      if (!u || u.indexOf("data:") === 0) continue;
      im.dataset.tdheld = u;
      im.removeAttribute("src");
    }
    card.dataset.tdheld = "1";
  }

  function unpark(card) {
    if (card.dataset.tdheld !== "1") return;
    delete card.dataset.tdheld;
    card.style.display = "";
    var imgs = card.querySelectorAll("img[data-tdheld]");
    for (var i = 0; i < imgs.length; i++) {
      if (!imgs[i].getAttribute("src")) imgs[i].setAttribute("src", imgs[i].dataset.tdheld);
      delete imgs[i].dataset.tdheld;
    }
  }

  function collect() {
    var list = document.querySelectorAll("#tdFeedTrack, #productGrid, #td725HomeSections section, .td-deals-row");
    for (var i = 0; i < list.length; i++) {
      if (list[i].dataset.tdtrim === "1") continue;
      list[i].dataset.tdtrim = "1";
      rows.push(list[i]);
      var kids = list[i].children;
      for (var k = FIRST; k < kids.length; k++) {
        var c = kids[k];
        if (c.nodeType === 1 && !c.dataset.tdheld) park(c);
      }
    }
  }

  function revealNear() {
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i].getBoundingClientRect();
      if (r.top > window.innerHeight + NEAR) continue;
      var kids = rows[i].children;
      for (var k = 0; k < kids.length; k++) unpark(kids[k]);
    }
  }

  var n = 0;
  function tick() { n++; collect(); revealNear(); if (n > 30) clearInterval(t); }
  var t;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { tick(); t = setInterval(tick, 900); });
  else { tick(); t = setInterval(tick, 900); }
  window.addEventListener("scroll", function () {
    if (revealNear._t) return;
    revealNear._t = setTimeout(function () { revealNear._t = 0; revealNear(); collect(); }, 300);
  }, { passive: true });
})();
