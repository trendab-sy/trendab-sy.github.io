/* TrendAB v768 — keep the app banner's green background so its light text stays readable. */
(function () {
  "use strict";
  function fix() {
    var el = document.getElementById("tdBrowserAppBanner");
    if (!el) return false;
    el.style.setProperty("background", "linear-gradient(135deg,#0c635c 0,#115e59 100%)", "important");
    el.style.setProperty("color", "#fff", "important");
    el.style.setProperty("border-radius", "14px", "important");
    var t = el.querySelector(".td-bab-text strong");
    var s = el.querySelector(".td-bab-text span");
    var btn = el.querySelector(".td-bab-btn");
    if (t) t.style.setProperty("color", "#fff", "important");
    if (s) s.style.setProperty("color", "#ccfbf1", "important");
    if (btn) { btn.style.setProperty("background", "#fff", "important"); btn.style.setProperty("color", "#0c635c", "important"); btn.style.setProperty("padding", "6px 10px", "important"); btn.style.setProperty("font-size", "11px", "important"); }
    var close = el.querySelector(".td-bab-close");
    if (close) {
      close.style.setProperty("position", "absolute", "important");
      close.style.setProperty("top", "-6px", "important");
      close.style.setProperty("left", "-6px", "important");
      close.style.setProperty("width", "20px", "important");
      close.style.setProperty("height", "20px", "important");
      close.style.setProperty("font-size", "11px", "important");
      el.style.setProperty("position", "relative", "important");
    }
    if (t) t.style.setProperty("font-size", "11.5px", "important");
    if (s) s.style.setProperty("font-size", "10px", "important");
    return true;
  }
  if (fix()) return;
  var n = 0, iv = setInterval(function () { if (fix() || ++n > 40) clearInterval(iv); }, 200);
})();
