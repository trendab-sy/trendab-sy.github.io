/* TrendAB v825 — محرّك الحركة. مراقب واحد فقط، بلا حلقات، بلا MutationObserver دائم.
   آمن: إذا انحذف الملف أو فشل، الصفحة تبقى تعمل وتظهر كاملة. */
(function () {
  "use strict";
  if (!("IntersectionObserver" in window)) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;
  root.classList.add("tdm");
  if (reduce) return;

  var io = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      var e = entries[i];
      if (!e.isIntersecting) continue;
      var el = e.target;
      el.classList.add("tdm-in");
      io.unobserve(el);
      setTimeout(function (n) { return function () { n.classList.add("tdm-done"); }; }(el), 900);
    }
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });

  var seen = 0;
  function prep() {
    /* الكروت: تأخير متتالٍ خفيف داخل كل صف (٦٠ مللي لكل كرت، بحد أقصى ٢٤٠) */
    var grids = document.querySelectorAll("#productGrid, .td-deals-row, [data-tdm-grid]");
    for (var g = 0; g < grids.length; g++) {
      var kids = grids[g].children;
      for (var k = 0; k < kids.length; k++) {
        var c = kids[k];
        if (c.nodeType !== 1 || c.classList.contains("tdm-rv")) continue;
        c.classList.add("tdm-rv");
        c.style.setProperty("--tdm-delay", Math.min(k, 4) * 60 + "ms");
        io.observe(c); seen++;
      }
    }
    /* الأقسام والعناوين */
    var secs = document.querySelectorAll("section, .td-section, h2, .sec-title");
    for (var s = 0; s < secs.length; s++) {
      var el = secs[s];
      if (el.classList.contains("tdm-rv")) continue;
      if (el.closest && el.closest("#productGrid, .td-deals-row")) continue;
      el.classList.add("tdm-rv");
      if (el.tagName === "H2" || el.classList.contains("sec-title")) el.classList.add("tdm-sec");
      io.observe(el); seen++;
    }
  }

  function boot() {
    prep();
    /* دفعة ثانية بعد ما توصل بيانات المتجر من الشبكة */
    setTimeout(prep, 900);
    setTimeout(prep, 2200);
  }

  /* ضغطة زر الإضافة: نبضة صغيرة على الزر نفسه */
  document.addEventListener("click", function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest("button, [role=button]") : null;
    if (!t) return;
    t.classList.remove("tdm-pop");
    void t.offsetWidth;
    t.classList.add("tdm-pop");
    setTimeout(function () { t.classList.remove("tdm-pop"); }, 520);
  }, { passive: true });

  /* الشريط السفلي: تتبّع الزر النشط */
  function navSync() {
    var btns = document.querySelectorAll(".nav-btn");
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      var on = b.classList.contains("active") || b.getAttribute("aria-current") === "page" || b.classList.contains("is-active");
      if (on && !b.classList.contains("tdm-on")) {
        b.classList.add("tdm-on");
        (function (n) { setTimeout(function () { n.classList.remove("tdm-on"); }, 500); })(b);
      } else if (!on) { b.classList.remove("tdm-on"); }
    }
  }

  /* الهيرو: تأكيد ظهور الشريحة الأولى بعد التحميل وبعد أي تغيير مقاس */
  /* صور الهيرو كلها: تحميل مسبق حتى ما تطلع شريحة فاضية وقت التبديل */
  function heroPreload() {
    var imgs = document.querySelectorAll("#heroSlidesTrack img");
    for (var i = 0; i < imgs.length; i++) {
      var im = imgs[i];
      try { im.loading = "eager"; } catch (e) {}
      var u = im.getAttribute("data-orig") || im.getAttribute("src");
      if (u && !im.dataset.tdmPre) { im.dataset.tdmPre = "1"; var pre = new Image(); pre.src = u; }
    }
  }

  function heroFix() {
    heroPreload();
    var h = document.querySelector(".hero16x7");
    if (!h) return;
    var im = h.querySelector("img");
    if (!im) return;
    var r = im.getBoundingClientRect(), hr = h.getBoundingClientRect();
    if (r.width && (r.right < hr.left + 20 || r.left > hr.right - 20)) {
      var el = im.parentElement, i = 0;
      while (el && el !== h && i < 3) { el.style.transform = "none"; el = el.parentElement; i++; }
    }
  }

  /* شبكة أمان: أي عنصر صار داخل الشاشة وما انكشف، ينكشف فوراً — ما في شي يضل مخفي */
  function failsafe() {
    var els = document.querySelectorAll(".tdm-rv:not(.tdm-in)");
    var h = window.innerHeight * 1.25;
    for (var i = 0; i < els.length; i++) {
      var r = els[i].getBoundingClientRect();
      if (r.height === 0 || r.top < h) { els[i].classList.add("tdm-in"); io.unobserve(els[i]); }
    }
  }

  function tick() { navSync(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  window.addEventListener("load", function () { heroFix(); tick(); setTimeout(prep, 400); setTimeout(heroPreload, 1200); setTimeout(heroPreload, 3000); });
  window.addEventListener("resize", function () { heroFix(); }, { passive: true });
  setInterval(tick, 700);
  /* الهيرو يعيد بناء شرائحه: نعيد التحميل المسبق كل فترة قصيرة أول ٢٤ ثانية، وبعدها نتوقف */
  var hp = 0;
  var hpi = setInterval(function () { hp++; heroPreload(); if (hp > 16) clearInterval(hpi); }, 1500);
  setTimeout(failsafe, 2600);
  setTimeout(failsafe, 5000);
  window.addEventListener("scroll", function () { if (failsafe._t) return; failsafe._t = setTimeout(function () { failsafe._t = 0; failsafe(); }, 400); }, { passive: true });
})();
