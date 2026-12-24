/* TrendAB v611 — المنتج الواحد يظهر بأكثر من قسم رئيسي.
   p.category = القسم الأساسي (كما هو)، p.extraCats = أقسام إضافية (مصفوفة نصية).
   كل فلترة أو عدّ للأقسام تمر من tdCatHit، فيظهر منتج «نسائي + رجالي» بالقسمين
   مرة واحدة في كل قسم، ومرة واحدة فقط في «الكل». متوافق مع كل منتج قديم لا يملك extraCats. */
(function () {
  "use strict";
  var MAIN = ["نسائي", "رجالي", "أطفال", "إكسسوارات", "ساعات وإلكترونيات"];
  var MERGE = {
    "نسائي": ["نسائي", "عبايات"],
    "إكسسوارات": ["إكسسوارات", "حقيبة"],
    "أطفال": ["أطفال", "أطفال صبياني"]
  };

  function norm(v) {
    return String(v == null ? "" : v).replace(/\s+/g, " ").trim();
  }

  function split(v) {
    var out = [];
    if (Array.isArray(v)) {
      for (var i = 0; i < v.length; i++) out = out.concat(split(v[i]));
      return out;
    }
    norm(v)
      .split(/\+|,|،|\s+و\s+|\s*\|\s*/)
      .forEach(function (c) {
        c = norm(c);
        if (c && c !== "الكل" && out.indexOf(c) === -1) out.push(c);
      });
    return out;
  }

  function prodCats(p) {
    if (p == null) return [];
    if (typeof p === "string") return split(p);
    var out = split(p.category);
    split(p.extraCats).forEach(function (c) {
      if (out.indexOf(c) === -1) out.push(c);
    });
    return out;
  }

  function catHit(p, sel) {
    var s = norm(sel);
    if (!s || s === "الكل") return true;
    if (!p) return false;
    var cats = prodCats(p);
    if (!cats.length) return false;
    var i;
    for (i = 0; i < cats.length; i++) if (cats[i] === s) return true;
    for (i = 0; i < cats.length; i++) if (cats[i].indexOf(s) > -1) return true;
    if (/ساع|إلكترون|الكترون/.test(s)) {
      for (i = 0; i < cats.length; i++)
        if (/ساع|إلكترون|الكترون/.test(cats[i])) return true;
    }
    if (/طفل|أطفال|اطفال|بيبي/.test(s)) {
      var sub = norm(p.subCategory);
      if (/طفل|أطفال|اطفال|بيبي|بناتي|صبياني|ولادي/.test(sub)) return true;
    }
    var mg = (window.tdCatMerge || {})[s] || (window.__td610Merge || {})[s];
    if (mg && mg.length) {
      for (i = 0; i < cats.length; i++) if (mg.indexOf(cats[i]) > -1) return true;
    }
    if (/نسائي|حريمي|بناتي/.test(s) || /رجالي|رجال|شباب/.test(s)) {
      var prim = norm(p.category);
      if (
        /نسائي[\s\S]{0,14}رجال|رجال[\s\S]{0,14}نسائي|كابلز|كبلز|كوبلز|مشترك|للجنسين|unisex/i.test(
          prim
        )
      )
        return true;
    }
    return false;
  }

  function catLabel(p) {
    return prodCats(p).join(" + ");
  }

  function hasMulti(p) {
    return prodCats(p).length > 1;
  }

  window.tdMainCats = window.tdMainCats || function () {
    return MAIN.slice();
  };
  window.tdCatMerge = window.tdCatMerge || MERGE;
  window.tdProdCats = prodCats;
  window.tdCatHit = catHit;
  window.tdCatLabel = catLabel;
  window.tdIsMultiCat = hasMulti;
})();
