/* TrendAB v767 — ?cat=<cat-hash> opens that category inside the store. */
(function () {
  "use strict";
  var MAP = {
    "cat-bd994c59": "نسائي",
    "cat-fa2c3647": "رجالي",
    "cat-babe43c8": "أطفال",
    "cat-339b3ca7": "اكسسوارات",
    "cat-8c237eeb": "ساعات وإلكترونيات"
  };
  var key;
  try { key = new URLSearchParams(location.search).get("cat"); } catch (e) { return; }
  if (!key) return;
  var name = MAP[key] || key, tries = 0;

  function apply() {
    try {
      if (typeof handleCustomButton !== "function") return false;
      if (!window.state || !Array.isArray(state.products) || !state.products.length) return false;
      handleCustomButton("cat:" + name);
      return true;
    } catch (e) { return false; }
  }

  if (apply()) return;
  var iv = setInterval(function () { if (apply() || ++tries > 40) clearInterval(iv); }, 200);
})();
