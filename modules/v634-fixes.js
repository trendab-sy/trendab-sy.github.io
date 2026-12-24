/* ===== TrendAB v634 — إصلاحات: بلا أعداد · تحميل ١٢ + «عرض المزيد» · بلا تراكب · صور كاملة =====
   إضافي فقط: ما بيمسّ أي كود قديم. بيشتغل على الـ DOM اللي بيرسمه الموقع. */
(function () {
  'use strict';
  if (window.__tdV634) return;
  window.__tdV634 = 1;

  var STEP = 12;
  var LIM = { cat: STEP, home: STEP };
  var busy = false;

  function id(x) { return document.getElementById(x); }
  function on(el) { return !!el && !el.classList.contains('hidden'); }

  /* ---------- ١) شيل كل أعداد المنتجات ---------- */
  var PURE = /^[\s]*(?:[\u0660-\u0669\d][\u0660-\u0669\d,،.]*\s*منتج(?:اً|ات|ين|ان|ا)?|منتج واحد|منتجان|منتجات|عرض منتج واحد|عرض منتجين|عرض منتجات)[\s]*$/;
  var NUM = /[\u0660-\u0669\d][\u0660-\u0669\d,،.]*\s*منتج(?:اً|ات|ين|ان|ا)?/g;
  var PAREN = /[\s]*[\(（]\s*[\u0660-\u0669\d][\u0660-\u0669\d,،.]*\s*[\)）]/g;

  function pillish(el) {
    if (!el || el.nodeType !== 1) return false;
    var cs = getComputedStyle(el);
    return (cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent') ||
      parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderRadius) >= 6;
  }

  function stripCounts(root) {
    if (!root || !root.ownerDocument) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        var tag = p.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'INPUT' || tag === 'TEXTAREA') return NodeFilter.FILTER_REJECT;
        return /منتج/.test(n.nodeValue || '') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [], n;
    while ((n = w.nextNode())) nodes.push(n);
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i], t = node.nodeValue || '', p = node.parentElement;
      if (PURE.test(t)) {
        node.nodeValue = '';
        if (p && !p.textContent.trim() && pillish(p)) p.classList.add('td634-num-pill');
        continue;
      }
      var s = t.replace(NUM, '').replace(PAREN, '').replace(/\s{2,}/g, ' ').trim();
      if (s !== t.trim()) {
        node.nodeValue = s ? ' ' + s + ' ' : '';
        if (!s && p && pillish(p) && !p.textContent.trim()) p.classList.add('td634-num-pill');
      }
    }
  }

  /* ---------- ٢) الرئيسية ولا لأ ---------- */
  function markHome() {
    var inCat = document.body.classList.contains('td-in-cat');
    var catPage = id('tdCategoryPage');
    var catOpen = on(catPage) && catPage.getBoundingClientRect().height > 0;
    var active = String(window.activeCategory || 'الكل');
    var quick = String(window._quickFilter || 'all');
    var search = String(window.searchQuery || '').trim();
    var notHome = inCat || catOpen || active !== 'الكل' || quick !== 'all' || !!search;
    document.body.classList.toggle('td634-not-home', notHome);
  }

  /* ---------- ٣) صور الساعات والإلكترونيات: contain بلا قص ---------- */
  var WATCH = /ساع|إلكترون|الكترون|smart|watch|blackview|zeblaze|btalk|amazfit|tws|airpods|سماع/i;
  function productOf(card) {
    var pid = card.getAttribute('data-vp-pid') || card.getAttribute('data-pid') || card.getAttribute('data-id');
    var ps = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    if (pid) for (var i = 0; i < ps.length; i++) if (String(ps[i].id) === String(pid)) return ps[i];
    var nm = (card.textContent || '');
    return WATCH.test(nm) ? { name: nm } : null;
  }
  function markContain(root) {
    var cards = root.querySelectorAll ? root.querySelectorAll('.pc, .product-card, article') : [];
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      if (c.dataset.td634c === '1') continue;
      c.dataset.td634c = '1';
      var p = productOf(c);
      if (!p) continue;
      var txt = String((p.category || '') + ' ' + (p.subCategory || '') + ' ' + (p.name || ''));
      if (!WATCH.test(txt)) continue;
      var wrap = c.querySelector('.pc-img-wrap') || (c.querySelector('img') && c.querySelector('img').parentElement);
      if (wrap) wrap.classList.add('td634-contain');
    }
  }

  /* ---------- ٤) تحميل ١٢ + «عرض المزيد» ---------- */
  function cardsOf(grid) {
    if (!grid) return [];
    return Array.prototype.slice.call(grid.querySelectorAll('.pc, .product-card, article'));
  }

  function applyLimit(grid, limit, wrapHost) {
    var cards = cardsOf(grid);
    for (var i = 0; i < cards.length; i++) {
      cards[i].classList.toggle('td634-card-off', i >= limit);
    }
    try {
      var cols = grid.querySelectorAll('.td-wf-col');
      for (var k = 0; k < cols.length; k++) {
        cols[k].style.height = '';
        cols[k].style.minHeight = '';
      }
      if (typeof window.tdLayoutWaterfall === 'function') window.tdLayoutWaterfall(grid);
    } catch (e) {}
    return cards.length;
  }

  function moreBtn(host, key, grid, underBtn) {
    var wrap = host.querySelector('.td634-more-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'td634-more-wrap';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'td634-more';
      b.textContent = 'عرض المزيد';
      b.addEventListener('click', function () {
        LIM[key] += STEP;
        var rendered = cardsOf(grid).length;
        if (LIM[key] > rendered && underBtn && underBtn.isConnected) {
          underBtn.click();
          setTimeout(function () { sync(key); }, 260);
          setTimeout(function () { sync(key); }, 700);
        }
        sync(key);
      });
      wrap.appendChild(b);
      host.appendChild(wrap);
    }
    return wrap;
  }

  function sync(key) {
    var grid, host, underBtn = null;
    if (key === 'cat') {
      grid = id('tdCatPageGrid');
      if (!grid) return;
      host = grid.parentElement || grid;
      underBtn = id('tdCatPageMoreBtn');
      if (underBtn) underBtn.style.display = 'none';
      var sent = id('tdCatPageMoreWrap');
      if (sent) sent.style.display = 'none';
    } else {
      grid = id('productGrid');
      if (!grid) return;
      host = grid.parentElement || grid;
      var sb = id('shopLoadMoreBtn'), ss = id('shopLoadMoreSentinel');
      if (sb) sb.style.display = 'none';
      if (ss) ss.style.display = 'none';
    }
    var total = cardsOf(grid).length;
    var limit = Math.min(LIM[key], total);
    applyLimit(grid, limit, host);
    var wrap = moreBtn(host, key, grid, underBtn);
    var hasMore = (limit < total) || (underBtn && underBtn.isConnected && /تحميل|المزيد/.test(underBtn.textContent || ''));
    wrap.style.display = (total > STEP && hasMore) ? 'flex' : 'none';
    if (wrap.firstChild) wrap.firstChild.textContent = 'عرض المزيد';
  }

  /* ---------- التشغيل ---------- */
  var t = null;
  function run() {
    if (busy) return;
    busy = true;
    try {
      markHome();
      stripCounts(document.body);
      markContain(document.body);
      sync('cat');
      sync('home');
    } catch (e) {
    } finally {
      busy = false;
    }
  }
  function soon() { if (t) clearTimeout(t); t = setTimeout(run, 60); }

  function boot() {
    run();
    try {
      new MutationObserver(soon).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
    } catch (e) {}
    document.addEventListener('click', function () { setTimeout(run, 120); setTimeout(run, 500); }, true);
    window.addEventListener('resize', soon);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  setTimeout(run, 500);
  setTimeout(run, 1500);
  setTimeout(run, 3000);
})();
