/* TrendAB v826 — ترتيب الواجهة: «أقوى التخفيضات» أول شي فوق، لحالها، قبل الهيرو والأقسام.
   ملف مستقل: حذفه يرجّع الترتيب القديم. لا يلمس أي بيانات أو أسعار. */
(function () {
  "use strict";
  function move() {
    var deals = document.getElementById("noonDealsSection");
    if (!deals) return false;
    var panel = document.getElementById("tab-shop");
    if (!panel) return false;
    /* نقطة الإدراج: بعد شريط المحافظة والرقائق (الكل/وصل حديثاً/محلي/عالمي) وقبل الهيرو */
    /* أول عنصر بعد رقائق التصنيف (الكل/وصل حديثاً/محلي/عالمي) — يعني قبل الهيرو والأقسام */
    var chips = document.getElementById("tdQuickChipsSlot");
    var anchor = chips ? chips.nextElementSibling : panel.firstElementChild;
    if (deals === anchor) return true;
    if (anchor) panel.insertBefore(deals, anchor);
    else panel.appendChild(deals);
    return true;
  }
  /* الترتيب فقط: نقل القسم لأول الواجهة. لا تنسيق، لا تغيير بالشكل. */
  function layout() { return true; }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { if (!move()) setTimeout(move, 600); });
  else if (!move()) setTimeout(move, 600);
  setTimeout(move, 1500);
  setTimeout(move, 3200);
  /* البطاقات توصل من الشبكة بعد فترات متفاوتة: نعيد التنسيق لحد ما تثبت، وبعدها نوقف */
  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    layout();
    var row = document.getElementById("noonDealsRow");
    var card = row && row.querySelector(".td-deal-hero");
    if (card && card.getBoundingClientRect().width >= row.getBoundingClientRect().width * 0.9) {
      clearInterval(timer);
    }
    if (tries > 25) clearInterval(timer);
  }, 600);
  window.addEventListener("resize", layout, { passive: true });
})();
