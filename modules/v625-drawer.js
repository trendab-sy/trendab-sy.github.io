/* ===== TrendAB v625 — صف «المظهر الداكن»: أيقونة + سويتش + تزامن مع الثيم ===== */
(function () {
  'use strict';
  if (window.__tdV625Drawer) return;
  window.__tdV625Drawer = 1;

  var MOON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  var SUN = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.2v2M12 19.8v2M2.2 12h2M19.8 12h2M5 5l1.4 1.4M17.6 17.6L19 19M19 5l-1.4 1.4M6.4 17.6L5 19"/></svg>';

  function isDark() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function sync() {
    var row = document.getElementById('tdDrawerThemeRow');
    if (!row) return;
    var d = isDark();
    var ic = row.querySelector('.tdd-ic');
    if (ic) {
      var want = d ? 'd' : 'l';
      if (ic.getAttribute('data-s') !== want) {
        ic.setAttribute('data-s', want);
        ic.innerHTML = d ? SUN : MOON;
      }
    }
    var lbl = row.querySelector('.tdd-lbl');
    if (lbl) lbl.textContent = d ? 'التبديل للمظهر الفاتح' : 'التبديل للمظهر الداكن';
    row.setAttribute('aria-checked', d ? 'true' : 'false');
    row.setAttribute('aria-label', d ? 'التبديل للمظهر الفاتح' : 'التبديل للمظهر الداكن');
  }

  /* الزر القديم بلا أيقونة كان يُنشأ في core-02 عند DOMContentLoaded — نشيله */
  function killOld() {
    var old = document.getElementById('drawerThemeBtn');
    if (old && old.parentNode) old.parentNode.removeChild(old);
  }

  function bind() {
    killOld();
    var row = document.getElementById('tdDrawerThemeRow');
    if (row && !row.__tdV625) {
      row.__tdV625 = 1;
      row.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        try {
          if (typeof window.toggleStoreTheme === 'function') window.toggleStoreTheme();
          else document.documentElement.setAttribute('data-theme', isDark() ? 'light' : 'dark');
        } catch (_) {}
        sync();
      });
    }
    sync();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();

  /* أي تغيير للثيم من أي مكان يحدّث الصف */
  try {
    new MutationObserver(sync).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });
  } catch (_) {}

  setTimeout(killOld, 400);
  setTimeout(killOld, 1600);
})();
