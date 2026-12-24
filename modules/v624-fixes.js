/* ===== TrendAB v623 — أهداف لمس 44px + صيغة العدّادات. بلا أي تغيير على صف الدوائر أو شريط الثقة. ===== */
(function () {
  'use strict';
  if (window.__tdV623) return;
  window.__tdV623 = 1;

  function arCount(n) {
    n = Number(n);
    if (!isFinite(n) || n < 0) return null;
    if (n === 0) return '0 منتج';
    if (n === 1) return 'منتج واحد';
    if (n === 2) return 'منتجان';
    var r = n % 100;
    if (n >= 100) {
      if (r === 0 || r === 1) return n + ' منتج';
      if (r === 2) return n + ' منتجان';
    }
    if (r >= 3 && r <= 10) return n + ' منتجات';
    return n + ' منتجاً';
  }
  window.tdArCount = arCount;

  var COUNT_RE = /^(\d[\d,]*)\s*منتج\s*$/;
  function fixCounts(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), node;
    while ((node = w.nextNode())) {
      var t = node.nodeValue;
      if (!t || t.indexOf('منتج') === -1) continue;
      var m = COUNT_RE.exec(t.trim());
      if (!m) continue;
      var rep = arCount(parseInt(m[1].replace(/,/g, ''), 10));
      if (rep && t.trim() !== rep) node.nodeValue = t.replace(t.trim(), rep);
    }
  }

  var HIT = ['#hdrChatBtn', '#tdHomeCamBtn', '.td-bab-close', '.td-deals-all'];
  function hitAreas() {
    for (var i = 0; i < HIT.length; i++) {
      var list = document.querySelectorAll(HIT[i]);
      for (var j = 0; j < list.length; j++) {
        var e = list[j];
        if (e.dataset.tdHitA) continue;
        e.dataset.tdHitA = '1';
        e.classList.add('td-hit-a');
        if (getComputedStyle(e).position === 'static') e.style.setProperty('position', 'relative', 'important');
      }
    }
    var menus = document.querySelectorAll('header button[aria-label="القائمة"], header button[aria-label="القائمة الرئيسية"]');
    for (var k = 0; k < menus.length; k++) {
      if (menus[k].dataset.tdHitA) continue;
      menus[k].dataset.tdHitA = '1';
      menus[k].classList.add('td-hit-a');
      if (getComputedStyle(menus[k]).position === 'static') menus[k].style.setProperty('position', 'relative', 'important');
    }
  }

  function searchGrid() {
    if (window.innerWidth > 639) return;
    var body = document.getElementById('tdFullSearchBody');
    if (!body) return;
    var divs = body.querySelectorAll('div');
    for (var i = 0; i < divs.length; i++) {
      var g = divs[i];
      if (getComputedStyle(g).display !== 'grid') continue;
      if (getComputedStyle(g).gridTemplateColumns.split(' ').length < 3) continue;
      g.style.setProperty('grid-template-columns', 'repeat(2, minmax(0, 1fr))', 'important');
    }
  }


  /* السهم «←» قبل «عرض الكل»: هو حرف جوّا نص الزر نفسه، منشيله ومنخلّي التسمية */
  function stripArrows() {
    var els = document.querySelectorAll('.td-deals-all, .td-hub-more, [data-td-click="sortDeals"]');
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      var t = (e.textContent || '').replace(/[\u2190-\u2199\u2039\u203a]/g, '').replace(/\s+/g, ' ').trim();
      if (t && t !== e.textContent.trim()) e.textContent = t;
    }
  }


  /* v624: لما يفتح شيت «أُضيف للسلة» السفلي، الشريط الغامق ما يظهر إطلاقاً */
  var lastSheetState = null;
  function suppressToastWithSheet() {
    var toast = document.getElementById('toastBanner');
    var sheet = document.getElementById('trendabAddedUpsell');
    if (!toast) return;
    var open = false;
    if (sheet) {
      var cs = getComputedStyle(sheet);
      open = cs.display !== 'none' && cs.visibility !== 'hidden' && sheet.getBoundingClientRect().height > 0;
    }
    if (open === lastSheetState) return;   // ما نلمس شي إذا الحالة نفسها (يمنع أي حلقة)
    lastSheetState = open;
    if (open) {
      toast.classList.add('hidden');
      toast.style.setProperty('display', 'none', 'important');
    } else {
      toast.style.removeProperty('display');
    }
  }

  function run() {
    try { fixCounts(document.body); } catch (e) {}
    try { hitAreas(); } catch (e) {}
    try { searchGrid(); } catch (e) {}
    try { stripArrows(); } catch (e) {}
    try { suppressToastWithSheet(); } catch (e) {}
  }
  var t = null;
  function schedule() { if (t) return; t = setTimeout(function () { t = null; run(); }, 120); }

  function boot() {
    run();
    if ('MutationObserver' in window) {
      var tb = document.getElementById('toastBanner');
      if (tb) new MutationObserver(function () { try { suppressToastWithSheet(); } catch (e) {} })
        .observe(tb, { attributes: true, attributeFilter: ['class', 'style'] });
    }
    if ('MutationObserver' in window) new MutationObserver(function (m) {
      for (var i = 0; i < m.length; i++) if (m[i].addedNodes.length) { schedule(); return; }
    }).observe(document.body, { childList: true, subtree: true });
    setTimeout(run, 1200); setTimeout(run, 3500); setTimeout(run, 7000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
