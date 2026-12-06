/* TrendAB — store-v4.js
   ترقية تجربة التسوق بأسلوب TrendAB الخاص (يجمع أفضل ما في SHEIN / Trendyol / Noon / SouqAZ / Digishi):
   1) شريط الفرز السريع + مسح الفلاتر النشطة (#tdQuickSortBar)
   2) دوائر الألوان الحقيقية + زر «+ أضف للسلة» السريع على البطاقة
   3) شبكة الفئات الملوّنة مع عدد المنتجات (#tdVisualCatGrid)
*/
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  var COLOR_MAP = [
    [/أسود|اسود|black/i, '#18181b'],
    [/أبيض|ابيض|white|أوف وايت|اوف وايت/i, '#f8fafc'],
    [/كحلي|نيفي|navy/i, '#1e3a8a'],
    [/أزرق|ازرق|سماوي|blue|jeans|جينز/i, '#2563eb'],
    [/أحمر|احمر|red/i, '#dc2626'],
    [/خمري|عنابي|برغندي|burgundy|maroon/i, '#881337'],
    [/زمردي|أخضر|اخضر|زيتي|green|olive/i, '#0f766e'],
    [/بيج|كريمي|رملي|سكري|beige|cream/i, '#d6c7b2'],
    [/بني|جملي|كاكاو|شوكولا|brown|camel/i, '#92400e'],
    [/وردي|زهري|بينك|pink|rose/i, '#f472b6'],
    [/رمادي|رصاصي|فضي|grey|gray|silver/i, '#71717a'],
    [/بنفسجي|موف|ليلكي|purple|violet/i, '#7e22ce'],
    [/أصفر|اصفر|ذهبي|خردلي|yellow|gold/i, '#eab308'],
    [/برتقالي|orange|coral/i, '#ea580c']
  ];

  function mapColorHex(name) {
    var n = String(name || '').trim();
    for (var i = 0; i < COLOR_MAP.length; i++) {
      if (COLOR_MAP[i][0].test(n)) return COLOR_MAP[i][1];
    }
    return '#94a3b8';
  }

  function findProduct(pid) {
    var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    for (var i = 0; i < prods.length; i++) {
      if (String(prods[i].id) === String(pid)) return prods[i];
    }
    return null;
  }

  /* 1) دوائر الألوان + زر + أضف للسلة على كل بطاقة */
  function enhanceProductCards() {
    var cards = document.querySelectorAll('#productGrid .pc[data-pid]');
    cards.forEach(function (card) {
      if (card.dataset.tdV4Done === '1') return;
      var pid = card.dataset.pid;
      var p = findProduct(pid);
      if (!p) return;
      card.dataset.tdV4Done = '1';

      var body = card.querySelector('.pc-body');
      if (!body) return;

      // Color dots
      var colors = Array.isArray(p.colors) ? p.colors.filter(Boolean) : [];
      if (colors.length && !body.querySelector('.td-v4-colors')) {
        var row = document.createElement('div');
        row.className = 'td-v4-colors';
        var show = colors.slice(0, 4);
        row.innerHTML = show.map(function (c) {
          var hex = mapColorHex(c);
          return '<span class="td-v4-dot" title="' + esc(c) + '" style="background:' + hex + ';"></span>';
        }).join('') + (colors.length > 4 ? '<span class="td-v4-more">+' + (colors.length - 4) + '</span>' : '');
        var priceEl = body.querySelector('.pc-price');
        if (priceEl) body.insertBefore(row, priceEl.nextSibling);
        else body.appendChild(row);
      }

      // Quick Add-to-Cart button
      if (!body.querySelector('.td-v4-atc')) {
        var out = (p.inStock === false) || Number(p.stock) === 0 || !!p.soldOut;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'td-v4-atc' + (out ? ' out' : '');
        btn.disabled = out;
        btn.innerHTML = out
          ? '<span>نفذت الكمية</span>'
          : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg><span>أضف للسلة</span>';
        btn.onclick = function (e) {
          e.stopPropagation();
          if (out) return;
          var sizes = Array.isArray(p.sizes) ? p.sizes.filter(Boolean) : [];
          var cols = Array.isArray(p.colors) ? p.colors.filter(Boolean) : [];
          // If product has multiple sizes or multiple colors, open modal so user picks accurately
          if (sizes.length > 1 || cols.length > 1) {
            if (typeof window.openProductModal === 'function') window.openProductModal(p.id);
            return;
          }
          try {
            if (window.state && Array.isArray(window.state.cart)) {
              var sz = sizes[0] || 'فري سايز';
              var cl = cols[0] || '';
              var unit = typeof window.getDiscountedUsd === 'function' ? window.getDiscountedUsd(p) : Number(p.priceUsd || 0);
              var existing = window.state.cart.find(function (it) {
                return String(it.id) === String(p.id) && (it.size || '') === sz && (it.color || '') === cl;
              });
              if (existing) existing.qty = Number(existing.qty || 1) + 1;
              else window.state.cart.push({ id: p.id, name: p.name, priceUsd: unit, image: p.image, size: sz, color: cl, qty: 1, selected: true });
              if (typeof window.saveState === 'function') window.saveState();
              if (typeof window.updateBadges === 'function') window.updateBadges();
              if (window.TrendABAndroid && typeof window.TrendABAndroid.hapticTap === 'function') window.TrendABAndroid.hapticTap();
              if (typeof window.showToast === 'function') window.showToast('✅ تمت إضافة "' + p.name + '" للسلة');
              return;
            }
          } catch (_) {}
          if (typeof window.openProductModal === 'function') window.openProductModal(p.id);
        };
        body.appendChild(btn);
      }
    });
  }

  /* 2) شريط الفرز السريع + مسح الفلتر النشط */
  function syncQuickSortBar() {
    var slot = $('tdQuickChipsSlot');
    if (!slot) return;
    var bar = $('tdQuickSortBar');
    var sortSel = $('sortSelect');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'tdQuickSortBar';
      bar.className = 'td-v4-sort-bar h-scroll';
      var opts = [
        { val: 'featured', label: 'الأنسب' },
        { val: 'newest', label: 'الأحدث' },
        { val: 'discount', label: 'الأعلى خصماً' },
        { val: 'price_asc', label: 'الأقل سعراً' },
        { val: 'price_desc', label: 'الأعلى سعراً' }
      ];
      bar.innerHTML = opts.map(function (o) {
        return '<button type="button" class="td-v4-sort-pill" data-sort-val="' + o.val + '">' + o.label + '</button>';
      }).join('') + '<button type="button" id="tdV4ClearFilterBtn" class="td-v4-clear-pill" style="display:none;">مسح الكل ✕</button>';
      slot.insertAdjacentElement('afterend', bar);
      bar.querySelectorAll('.td-v4-sort-pill').forEach(function (b) {
        b.onclick = function () {
          var v = b.dataset.sortVal;
          if (sortSel) {
            // Add missing option safely if needed
            if (!Array.from(sortSel.options).some(function (o) { return o.value === v; })) {
              var opt = document.createElement('option');
              opt.value = v; opt.textContent = b.textContent;
              sortSel.appendChild(opt);
            }
            sortSel.value = v;
            sortSel.dispatchEvent(new Event('change', { bubbles: true }));
          }
          syncQuickSortBar();
        };
      });
      var clr = $('tdV4ClearFilterBtn');
      if (clr) {
        clr.onclick = function () {
          if (typeof window.goToStoreHome === 'function') window.goToStoreHome();
          else if (typeof window.__setStoreFilter === 'function') window.__setStoreFilter('الكل', 'الكل', { dealsOnly: false });
        };
      }
    }
    var curSort = sortSel ? sortSel.value : 'featured';
    bar.querySelectorAll('.td-v4-sort-pill').forEach(function (b) {
      b.classList.toggle('on', b.dataset.sortVal === curSort);
    });
    var clrBtn = $('tdV4ClearFilterBtn');
    if (clrBtn) {
      var hasFilter = (typeof window.activeCategory !== 'undefined' && window.activeCategory !== 'الكل')
        || (typeof window.searchQuery !== 'undefined' && !!window.searchQuery)
        || !!window.wishlistFilterActive
        || (window._quickFilter && window._quickFilter !== 'all');
      clrBtn.style.display = hasFilter ? 'inline-flex' : 'none';
    }
  }

  /* 3) شبكة الفئات الملوّنة بعدد المنتجات */
  var CAT_PASTELS = [
    { bg: 'rgba(15, 118, 110, 0.09)', fg: '#0f766e' },
    { bg: 'rgba(217, 119, 6, 0.10)', fg: '#b45309' },
    { bg: 'rgba(225, 29, 72, 0.08)', fg: '#be123c' },
    { bg: 'rgba(37, 99, 235, 0.09)', fg: '#1d4ed8' },
    { bg: 'rgba(124, 58, 237, 0.09)', fg: '#6d28d9' },
    { bg: 'rgba(5, 150, 105, 0.09)', fg: '#047857' }
  ];

  function renderVisualCatGrid() {
    var grid = $('productGrid');
    if (!grid || !grid.parentNode) return;
    var wrap = $('tdVisualCatGrid');
    var showGrid = (typeof window.activeCategory === 'undefined' || window.activeCategory === 'الكل')
      && (typeof window.searchQuery === 'undefined' || !window.searchQuery)
      && !window.wishlistFilterActive;

    var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    if (!prods.length) {
      if (wrap) wrap.style.display = 'none';
      return;
    }

    var counts = {};
    prods.forEach(function (p) {
      var c = (p && p.category) ? String(p.category).trim() : '';
      if (c) counts[c] = (counts[c] || 0) + 1;
    });
    var cats = Object.keys(counts).slice(0, 6);
    if (cats.length < 2) {
      if (wrap) wrap.style.display = 'none';
      return;
    }

    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'tdVisualCatGrid';
      grid.parentNode.insertBefore(wrap, grid);
    }
    wrap.style.display = showGrid ? 'block' : 'none';
    if (!showGrid) return;

    var sig = cats.map(function (c) { return c + ':' + counts[c]; }).join('|');
    if (wrap.dataset.sig === sig) return;
    wrap.dataset.sig = sig;

    wrap.innerHTML =
      '<div class="td-v4-cat-head"><span>تصفح حسب القسم</span><button type="button" onclick="window.openAllCatsModal && window.openAllCatsModal()">عرض الكل ‹</button></div>' +
      '<div class="td-v4-cat-tiles">' +
      cats.map(function (c, i) {
        var pal = CAT_PASTELS[i % CAT_PASTELS.length];
        var sample = prods.find(function (p) { return p.category === c && p.image; });
        var imgHtml = sample ? '<img src="' + esc(sample.image) + '" alt="' + esc(c) + '" loading="lazy" decoding="async" />' : '';
        return '<button type="button" class="td-v4-cat-tile" data-cat-pick="' + esc(c) + '" style="--tile-bg:' + pal.bg + ';--tile-fg:' + pal.fg + ';">' +
          '<div class="td-v4-tile-top"><strong>' + esc(c) + '</strong><span>+' + counts[c] + '</span></div>' +
          '<div class="td-v4-tile-img">' + imgHtml + '</div>' +
        '</button>';
      }).join('') +
      '</div>';

    wrap.querySelectorAll('.td-v4-cat-tile').forEach(function (b) {
      b.onclick = function () {
        var cat = b.dataset.catPick;
        if (typeof window.__setStoreFilter === 'function') window.__setStoreFilter(cat, 'الكل', { dealsOnly: false });
        else if (typeof window._applySheinCatTab === 'function') window._applySheinCatTab(cat);
      };
    });
  }

  function runAll() {
    try { syncQuickSortBar(); } catch (_) {}
    /* Category icons handled cleanly by #tdV3CatBar */
    try { enhanceProductCards(); } catch (_) {}
  }

  function init() {
    runAll();
    var grid = $('productGrid');
    if (grid && 'MutationObserver' in window) {
      var t = null;
      var mo = new MutationObserver(function () {
        if (t) cancelAnimationFrame(t);
        t = requestAnimationFrame(runAll);
      });
      mo.observe(grid, { childList: true });
    }
    setInterval(runAll, 1800);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
