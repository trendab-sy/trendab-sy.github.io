/* === TrendAB v639 — sub-category chips completeness (additive only) === */
(function () {
  'use strict';

  /* The category page chips row was missing subs that do have products
     (أطقم / عباية / أفرول under نسائي), so those products had no chip to reach them.
     Append any missing sub that actually has products in the active category. */

  function findRow() {
    var rows = document.querySelectorAll('.h-scroll');
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      var btns = r.querySelectorAll('button,a');
      if (btns.length < 2 || btns.length > 14) continue;
      var texts = [];
      for (var j = 0; j < btns.length; j++) texts.push(btns[j].textContent.trim());
      if (texts.indexOf('الكل') === -1) continue;
      if (r.getBoundingClientRect().width < 100) continue;
      var blocked = ['وصل حديثاً', 'التخفيضات', 'محلي سريع', 'عالمي', 'الأحدث', 'الأعلى خصماً',
                     'الأقل سعراً', 'الأعلى سعراً', 'تصفية', 'كل الأنواع'];
      var bad = false;
      for (var bb = 0; bb < texts.length; bb++) {
        if (blocked.indexOf(texts[bb]) !== -1) { bad = true; break; }
      }
      if (bad) continue;
      return r;
    }
    return null;
  }

  function chips() {
    var cat = window.activeCategory;
    if (!cat || cat === 'الكل') return;
    var row = findRow();
    if (!row) return;
    var ps = (window.state && window.state.products) || [];
    var subs = [];
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i];
      if (!p || p.hidden || p.isDraft) continue;
      if (String(p.category || '') !== String(cat)) continue;
      var s = String(p.subCategory || '').trim();
      if (!s || s === 'منوعات') continue;
      if (subs.indexOf(s) === -1) subs.push(s);
    }
    var have = {};
    var btns = row.querySelectorAll('button,a');
    for (var k = 0; k < btns.length; k++) have[btns[k].textContent.trim()] = 1;
    var added = 0;
    for (var m = 0; m < subs.length; m++) {
      var name = subs[m];
      if (have[name]) continue;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'td-v4-sort-pill td639-added';
      b.textContent = name;
      (function (sub) {
        b.addEventListener('click', function () {
          if (typeof window.__setStoreFilter === 'function') {
            window.__setStoreFilter(cat, sub, { dealsOnly: false });
          }
        });
      })(name);
      row.appendChild(b);
      have[name] = 1;
      added++;
    }
    window.__td639Added = added;
  }

  function boot() {
    var n = 0;
    var iv = setInterval(function () {
      try { chips(); } catch (_) {}
      if (++n > 24) clearInterval(iv);
    }, 650);
    document.addEventListener('click', function () { setTimeout(function () { try { chips(); } catch (_) {} }, 400); }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
