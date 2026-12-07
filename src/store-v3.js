/* TrendAB — store-v3.js
   ميزات واجهة مستقلة (للقراءة والعرض فقط): لا تعدّل الطلبات ولا السلة ولا المزامنة ولا قواعد Firebase.
   1) عدّاد تنازلي لعروض اليوم   2) شوهد مؤخراً   3) خط تتبّع الطلب داخل «حسابي»
   كل جزء داخل try/catch؛ إن فشل أي جزء لا يتأثر المتجر. */
(function () {
  'use strict';
  var DB = 'https://bushra-online-4f2d7-default-rtdb.firebaseio.com';
  var $ = function (id) { return document.getElementById(id); };
  var ls = {
    get: function (k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (_) {} }
  };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------- 1) عدّاد عروض اليوم: يتجدد كل يوم عند منتصف الليل ---------- */
  (function flashTimer() {
    try {
      var timerEl = null;
      function ensure() {
        var sec = $('flashDealsSection');
        if (!sec) return false;
        if (timerEl && sec.contains(timerEl)) return true;
        var h3 = sec.querySelector('h3');
        if (!h3) return false;
        timerEl = document.createElement('span');
        timerEl.id = 'tdFlashTimer';
        timerEl.className = 'td-flash-timer';
        timerEl.setAttribute('aria-label', 'الوقت المتبقي للعروض');
        h3.appendChild(timerEl);
        return true;
      }
      function tick() {
        var sec = $('flashDealsSection');
        if (!sec || sec.classList.contains('hidden') || document.hidden) return;
        if (!ensure()) return;
        var now = new Date();
        var end = new Date(now); end.setHours(24, 0, 0, 0);
        var s = Math.max(0, Math.floor((end - now) / 1000));
        timerEl.innerHTML = '<span>⏳</span><b>' + pad(Math.floor(s / 3600)) + '</b>:<b>' + pad(Math.floor(s % 3600 / 60)) + '</b>:<b>' + pad(s % 60) + '</b>';
      }
      setInterval(tick, 1000); tick();
    } catch (_) {}
  })();

  /* ---------- 2) شوهد مؤخراً ---------- */
  (function recent() {
    try {
      var KEY = 'td_recent_v1', MAX = 12;
      function read() { try { var a = JSON.parse(ls.get(KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (_) { return []; } }
      function record(id) {
        if (id == null || id === '') return;
        var a = read().filter(function (x) { return String(x) !== String(id); });
        a.unshift(String(id)); ls.set(KEY, JSON.stringify(a.slice(0, MAX)));
      }
      function priceText(p) {
        var d = Number(p.discount || 0), usd;
        try { usd = (typeof getDiscountedUsd === 'function') ? getDiscountedUsd(p) : null; } catch (_) { usd = null; }
        if (usd == null) { var base = Number(p.priceUsd != null ? p.priceUsd : (p.price || 0)); usd = d > 0 ? base * (1 - d / 100) : base; }
        try {
          var cur = window.state && window.state.currency;
          if (cur !== 'USD' && typeof formatSyp === 'function') return formatSyp(usd);
          if (typeof formatUsd === 'function') return formatUsd(usd);
        } catch (_) {}
        return '$' + (Math.round(usd * 100) / 100);
      }
      function render() {
        var st = window.state; if (!st || !Array.isArray(st.products) || !st.products.length) return false;
        var ids = read();
        var items = ids.map(function (id) { return st.products.filter(function (p) { return String(p.id) === String(id) && p.inStock !== false; })[0]; }).filter(Boolean);
        var sec = $('tdRecentSection');
        if (!items.length) { if (sec) sec.classList.add('hidden'); return true; }
        if (!sec) {
          var anchor = $('categoriesGridSection'); if (!anchor || !anchor.parentNode) return false;
          sec = document.createElement('div'); sec.id = 'tdRecentSection'; sec.className = 'space-y-2';
          sec.innerHTML = '<div class="flex items-center justify-between px-1"><h3 class="text-sm font-extrabold text-stone-900">🕘 شوهد مؤخراً</h3><button type="button" id="tdRecentClear" class="text-[11px] font-bold text-stone-500">مسح</button></div><div id="tdRecentCarousel" class="h-scroll pb-1"></div>';
          anchor.parentNode.insertBefore(sec, anchor);
          $('tdRecentClear').onclick = function () { ls.set(KEY, '[]'); render(); };
        }
        sec.classList.remove('hidden');
        $('tdRecentCarousel').innerHTML = items.map(function (p) {
          var d = Number(p.discount || 0);
          return '<div onclick="openProductModal(\'' + esc(p.id) + '\')" style="width:128px;min-width:128px;max-width:128px;" class="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm cursor-pointer flex flex-col">' +
            '<div style="height:110px;width:100%;overflow:hidden;" class="relative bg-stone-100"><img loading="lazy" decoding="async" src="' + esc(p.image) + '" alt="' + esc(p.name) + '" class="w-full h-full object-cover" />' +
            (d > 0 ? '<span class="absolute top-1.5 left-1.5 bg-rose-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">-' + d + '%</span>' : '') + '</div>' +
            '<div class="p-2 space-y-1"><div class="text-[11px] font-extrabold text-stone-900 line-clamp-1">' + esc(p.name) + '</div><div class="text-xs font-extrabold text-rose-600">' + esc(priceText(p)) + '</div></div></div>';
        }).join('');
        return true;
      }
      // سجّل المنتج عند فتحه (لفّ خفيف، لا يغيّر سلوك الدالة الأصلية)
      function hook() {
        if (typeof window.openProductModal !== 'function' || window.__tdRecentHooked) return;
        window.__tdRecentHooked = true;
        var orig = window.openProductModal;
        window.openProductModal = function (id) {
          var r = orig.apply(this, arguments);
          try { record(id); setTimeout(render, 900); } catch (_) {}
          return r;
        };
      }
      hook(); setTimeout(hook, 1500);
      var tries = 0, iv = setInterval(function () { tries++; if (render() || tries > 25) clearInterval(iv); }, 800);
    } catch (_) {}
  })();

  /* ---------- 3) تتبّع الطلب داخل «حسابي» (عرض فقط) ---------- */
  (function tracking() {
    try {
      var STEPS = ['تم الطلب', 'قيد التجهيز', 'في الطريق', 'تم التسليم'];
      function stage(status) {
        var s = String(status || '');
        if (/ملغ|الغ|رفض|مرتجع|فشل/.test(s)) return -1;
        if (/تسليم|سُلّم|سلم|مكتمل|وصل|تم الاستلام/.test(s)) return 3;
        if (/شحن|توصيل|طريق|خرج|مندوب/.test(s)) return 2;
        if (/تجهيز|تحضير|تأكيد|مؤكد|موافق|قبول/.test(s)) return 1;
        return 0;
      }
      function timelineHtml(status) {
        var st = stage(status);
        if (st < 0) return '<div class="td-track-cancel">⛔ ' + esc(status) + '</div>';
        return '<div class="td-track" data-stage="' + st + '"><div class="td-track-label">حالة الطلب: <b>' + esc(status || 'قيد المراجعة') + '</b></div><div class="td-track-steps">' +
          STEPS.map(function (t, i) { return '<div class="td-step' + (i <= st ? ' on' : '') + (i === st ? ' cur' : '') + '"><span class="dot">' + (i < st ? '✓' : (i === st ? '●' : '')) + '</span><span class="lbl">' + t + '</span></div>'; }).join('') + '</div></div>';
      }
      function localStatus(id) {
        try { var o = (window.state.orders || []).filter(function (x) { return x && String(x.id) === String(id); })[0]; return o && o.status; } catch (_) { return ''; }
      }
      function decorate() {
        var box = $('myAccOrdersList'); if (!box) return;
        Array.prototype.forEach.call(box.children, function (card) {
          if (card.getAttribute('data-td-track')) return;
          var first = card.querySelector('span'); var id = first ? first.textContent.trim() : '';
          if (!id) return;
          card.setAttribute('data-td-track', id);
          var holder = document.createElement('div'); holder.className = 'td-track-wrap';
          holder.innerHTML = timelineHtml(localStatus(id) || 'قيد المراجعة');
          var btn = card.querySelector('button');
          card.insertBefore(holder, btn || null);
          // تحديث الحالة الحيّة (قراءة فقط من نفس المسار الذي يستخدمه المتجر)
          try {
            fetch(DB + '/orderStatus/' + encodeURIComponent(id) + '.json?t=' + Date.now())
              .then(function (r) { return r.ok ? r.json() : null; })
              .then(function (d) { if (d && d.status) holder.innerHTML = timelineHtml(d.status); })
              .catch(function () {});
          } catch (_) {}
        });
      }
      function hook() {
        if (typeof window.renderMyAccountOrders !== 'function' || window.__tdTrackHooked) return;
        window.__tdTrackHooked = true;
        var orig = window.renderMyAccountOrders;
        window.renderMyAccountOrders = function () { var r = orig.apply(this, arguments); try { decorate(); } catch (_) {} return r; };
      }
      hook(); setTimeout(hook, 1500);
    } catch (_) {}
  })();

  /* ---------- 4) صف أيقونات الأقسام (Premium Category Rail) ----------
     يستخدم دوال المتجر الموجودة (_applySheinCatTab / _applyQuickChip) فيتزامن مع التمرير بين الصفحات والتبويبات.
     الصف القديم (circularStoryRow) لا يُحذف: يُخفى بصرياً فقط، ويعود فوراً إن تعذّر بناء الصف الجديد. */
  (function categoryRail() {
    try {
      var ICONS = {
        grid: '<rect x="3" y="3" width="8" height="8" rx="2.5" fill="#0f766e" fill-opacity="0.22" stroke="#0f766e" stroke-width="1.8"/><rect x="13" y="3" width="8" height="8" rx="2.5" fill="#14b8a6" fill-opacity="0.3" stroke="#0f766e" stroke-width="1.8"/><rect x="3" y="13" width="8" height="8" rx="2.5" fill="#14b8a6" fill-opacity="0.3" stroke="#0f766e" stroke-width="1.8"/><rect x="13" y="13" width="8" height="8" rx="2.5" fill="#fbbf24" fill-opacity="0.38" stroke="#d97706" stroke-width="1.8"/>',
        all: '<rect x="3" y="3" width="8" height="8" rx="2.5" fill="var(--c1)" fill-opacity="0.22" stroke="var(--c2)" stroke-width="1.8"/><rect x="13" y="3" width="8" height="8" rx="2.5" fill="var(--c2)" fill-opacity="0.35" stroke="var(--c1)" stroke-width="1.8"/><rect x="3" y="13" width="8" height="8" rx="2.5" fill="var(--c2)" fill-opacity="0.35" stroke="var(--c1)" stroke-width="1.8"/><rect x="13" y="13" width="8" height="8" rx="2.5" fill="#fbbf24" fill-opacity="0.35" stroke="#d97706" stroke-width="1.8"/>',
        deals: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" fill="var(--c2)" fill-opacity="0.26" stroke="var(--c2)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="7.5" cy="7.5" r="1.6" fill="#fbbf24"/><path d="M10.5 14.5l4-4" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/>',
        newest: '<path d="M12 2.5l2.2 5.6 5.8 2.1-5.8 2.1L12 18l-2.2-5.7L4 10.2l5.8-2.1z" fill="var(--c2)" fill-opacity="0.3" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><path d="M19 15l.9 2.3L22 18.2l-2.1.9L19 21.5l-.9-2.4-2.1-.9 2.1-.9z" fill="#fbbf24" stroke="#f59e0b" stroke-width="1.2" stroke-linejoin="round"/>',
        local: '<polygon points="13 2 3 14 11.5 14 10.5 22 21 10 12.5 10 13 2" fill="#fbbf24" fill-opacity="0.35" stroke="#f59e0b" stroke-width="1.8" stroke-linejoin="round"/>',
        global: '<circle cx="12" cy="12" r="9.5" fill="var(--c2)" fill-opacity="0.22" stroke="var(--c2)" stroke-width="1.7"/><path d="M2.5 12h19" stroke="var(--c2)" stroke-width="1.5"/><path d="M12 2.5a14 14 0 0 1 3.8 9.5A14 14 0 0 1 12 21.5 14 14 0 0 1 8.2 12 14 14 0 0 1 12 2.5z" fill="var(--c1)" fill-opacity="0.18" stroke="var(--c2)" stroke-width="1.5"/><circle cx="17.5" cy="6.5" r="1.8" fill="#fbbf24"/>',
        shirt: '<path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" fill="var(--c2)" fill-opacity="0.26" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><path d="M9.5 2.5L12 6l2.5-3.5" stroke="#fbbf24" stroke-width="1.5" stroke-linecap="round"/>',
        dress: '<path d="M9 2l3 3.5L15 2l1.6 7.2L20 21.5H4L7.4 9.2z" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><path d="M7.4 9.5h9.2" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/><path d="M10 13.5l2 2 2-2" stroke="var(--c2)" stroke-width="1.4" stroke-linecap="round" opacity="0.75"/>',
        moon: '<path d="M20.5 13.2A8.8 8.8 0 1 1 10.8 3.5a7 7 0 0 0 9.7 9.7z" fill="var(--c2)" fill-opacity="0.3" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><circle cx="17.5" cy="5.5" r="1.4" fill="#fbbf24"/><circle cx="20" cy="9" r="0.9" fill="#fbbf24"/>',
        baby: '<circle cx="12" cy="8" r="4" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7"/><path d="M5 21c0-4.2 3-6.5 7-6.5s7 2.3 7 6.5z" fill="var(--c2)" fill-opacity="0.22" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="17.5" r="1.2" fill="#fbbf24"/>',
        shoe: '<path d="M2.5 17h19v3h-19z" fill="var(--c1)" fill-opacity="0.3" stroke="var(--c2)" stroke-width="1.6" stroke-linejoin="round"/><path d="M4 17c0-5 2.5-8 5.5-8l2.5 2.5c2 1.8 5 2 8 2.5V17z" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/>',
        bag: '<path d="M6 7h12l1.5 13a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 20L6 7z" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 7V5a3 3 0 0 1 6 0v2" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/><rect x="10.5" y="11" width="3" height="2.2" rx="0.8" fill="#fbbf24"/>',
        watch: '<rect x="8.5" y="2" width="7" height="4" rx="1" fill="var(--c2)" fill-opacity="0.25" stroke="var(--c2)" stroke-width="1.5"/><rect x="8.5" y="18" width="7" height="4" rx="1" fill="var(--c2)" fill-opacity="0.25" stroke="var(--c2)" stroke-width="1.5"/><circle cx="12" cy="12" r="6" fill="var(--c2)" fill-opacity="0.22" stroke="var(--c2)" stroke-width="1.8"/><polyline points="12 9 12 12 14.2 13.5" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/>',
        phones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2" stroke="var(--c2)" stroke-width="2" stroke-linecap="round"/><rect x="3" y="13" width="4" height="6.5" rx="2" fill="var(--c2)" fill-opacity="0.35" stroke="var(--c2)" stroke-width="1.6"/><rect x="17" y="13" width="4" height="6.5" rx="2" fill="var(--c2)" fill-opacity="0.35" stroke="var(--c2)" stroke-width="1.6"/>',
        home: '<path d="M3 10.5l9-7.5 9 7.5V20a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 20z" fill="var(--c2)" fill-opacity="0.25" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><rect x="9.5" y="13" width="5" height="8.5" rx="1" fill="#fbbf24" fill-opacity="0.4" stroke="#f59e0b" stroke-width="1.5"/>',
        beauty: '<rect x="7" y="9" width="10" height="12" rx="3" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7"/><rect x="9.5" y="4" width="5" height="5" rx="1" fill="#fbbf24" fill-opacity="0.45" stroke="#f59e0b" stroke-width="1.5"/><path d="M12 2v2" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/>',
        sport: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6" stroke="var(--c2)" stroke-width="2.2" stroke-linecap="round"/><path d="M6.5 12h11" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/>',
        gem: '<polygon points="6 3 18 3 22 9 12 21 2 9" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><path d="M2 9h20M8.5 3l3.5 6 3.5-6M12 9v12" stroke="#fbbf24" stroke-width="1.3" opacity="0.85"/>'
      };
      var PAL = [['#0f766e', '#14b8a6'], ['#be185d', '#f472b6'], ['#1d4ed8', '#60a5fa'], ['#b45309', '#fbbf24'], ['#6d28d9', '#a78bfa'], ['#047857', '#34d399'], ['#be123c', '#fb7185'], ['#0e7490', '#22d3ee']];
      function pick(label) {
        var t = String(label || '');
        if (/بيجام|نوم|منزلي|مخمل|روب/.test(t)) return 'moon';
        if (/نسائ|نساء|فست|عباي|جلابي/.test(t)) return 'dress';
        if (/رجال|شباب|قميص|تيشرت/.test(t)) return 'shirt';
        if (/طفل|أطفال|اطفال|بيبي|رضع/.test(t)) return 'baby';
        if (/حذاء|أحذية|احذية|صندل|بوت|شحاط/.test(t)) return 'shoe';
        if (/حقيب|شنط|محفظ/.test(t)) return 'bag';
        if (/ساع/.test(t)) return 'watch';
        if (/إلكترون|الكترون|سماع|هاتف|جوال|تقنية/.test(t)) return 'phones';
        if (/ديكور|أثاث|اثاث|مطبخ|بيت|منزل/.test(t)) return 'home';
        if (/عطر|جمال|مكياج|عناية|تجميل/.test(t)) return 'beauty';
        if (/رياض|لياقة|جيم/.test(t)) return 'sport';
        if (/إكسسوار|اكسسوار|مجوهر|خاتم|سوار/.test(t)) return 'gem';
        return 'all';
      }
      var PHOTO_ICONS = {
        all: 'img/cat-all.webp',
        deals: 'img/cat-deals.webp',
        newest: 'img/cat-newest.webp',
        local: 'img/cat-local.webp',
        dress: 'img/cat-women.webp',
        shirt: 'img/cat-men.webp',
        baby: 'img/cat-kids.webp',
        watch: 'img/cat-watches.webp',
        phones: 'img/cat-watches.webp',
        gem: 'img/cat-acc.webp'
      };
      function svg(key, label) {
        if (PHOTO_ICONS[key]) {
          return '<img src="' + PHOTO_ICONS[key] + '" alt="' + esc(label || '') + '" class="td-rail-img" loading="eager" decoding="async" />';
        }
        return '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[key] || ICONS.all) + '</svg>';
      }
      function items() {
        var st = window.state || {};
        var list = [
          { id: 'all', label: 'الكل', ico: 'all', fn: "_applyQuickChip('all')" },
          { id: 'deals', label: 'التخفيضات', ico: 'deals', fn: "_applyQuickChip('deals')" },
          { id: 'newest', label: 'وصل حديثاً', ico: 'newest', fn: "_applyQuickChip('newest')" },
          { id: 'local', label: 'محلي سريع', ico: 'local', fn: "_applyQuickChip('local')" }
        ];
        var seen = {};
        var cfg = (st.storeConfig && Array.isArray(st.storeConfig.categories)) ? st.storeConfig.categories : [];
        function addCat(nm) {
          nm = String(nm || '').trim(); if (!nm || nm === 'الكل' || seen[nm]) return; seen[nm] = 1;
          list.push({ id: 'cat:' + nm, label: nm, ico: pick(nm), cat: nm });
        }
        ['نسائي', 'رجالي', 'أطفال', 'ساعات وإلكترونيات'].forEach(addCat);
        cfg.forEach(function (c) { addCat(c && (c.name || c.label || c)); });
        (st.products || []).forEach(function (p) { addCat(p && p.category); });
        list.push({ id: 'global', label: 'عالمي', ico: 'global', fn: "_applyQuickChip('global')" });
        list.push({ id: 'allcats', label: 'جميع الفئات', ico: 'grid', fn: "openAllCatsPage()" });
        return list;
      }
      var sig = '';
      function build() {
        var story = $('circularStoryRow'); if (!story || !story.parentNode) return false;
        var list = items(); var nsig = list.map(function (x) { return x.id; }).join('|');
        var rail = $('tdCatRail');
        if (rail && nsig === sig) return true;
        sig = nsig;
        if (!rail) { rail = document.createElement('div'); rail.id = 'tdCatRail'; rail.className = 'h-scroll td-rail'; rail.setAttribute('role', 'tablist'); story.parentNode.insertBefore(rail, story.nextSibling); }
        rail.innerHTML = list.map(function (it, i) {
          var pal = PAL[i % PAL.length];
          return '<button type="button" role="tab" data-rail="' + esc(it.id) + '" style="--c1:' + pal[0] + ';--c2:' + pal[1] + ';" class="td-rail-item"><span class="td-rail-ico">' + svg(it.ico, it.label) + '</span><span class="td-rail-lbl">' + esc(it.label) + '</span></button>';
        }).join('');
        rail.onclick = function (e) {
          var b = e.target.closest && e.target.closest('.td-rail-item'); if (!b) return;
          var id = b.getAttribute('data-rail'), it = list.filter(function (x) { return x.id === id; })[0]; if (!it) return;
          try { if (window.TrendABAndroid && window.TrendABAndroid.hapticTap) window.TrendABAndroid.hapticTap(); } catch (_) {}
          try {
            if (it.id === 'allcats' && window.openAllCatsPage) window.openAllCatsPage(); else if (it.cat) window._applySheinCatTab(it.cat); else window._applyQuickChip(it.id);
          } catch (_) {}
          markActive();
        };
        document.body.classList.add('td-rail-on');
        markActive(); mirror();
        return true;
      }
      window.__tdMarkRailActive = markActive;
      function markActive() {
        var rail = $('tdCatRail'); if (!rail) return;
        var on = document.querySelector('#quickFilterChips .td-shein-tab.active');
        var id = on ? on.getAttribute('data-shein-tab') : 'all';
        Array.prototype.forEach.call(rail.querySelectorAll('.td-rail-item'), function (b) {
          var act = b.getAttribute('data-rail') === id; b.classList.toggle('active', act); b.setAttribute('aria-selected', act ? 'true' : 'false');
          if (act && rail.scrollTo) { try { rail.scrollTo({ left: b.offsetLeft - rail.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' }); } catch (_) {} }
        });
      }
      // الصف يظهر فقط في الصفحة الرئيسية (مثل الصف القديم) ويتبع تحويل المتجر لصفحة قسم
      function mirror() {
        var story = $('circularStoryRow'), rail = $('tdCatRail'); if (!story || !rail) return;
        rail.style.display = (story.style.display === 'none') ? 'none' : '';
      }
      function boot() {
        if (!build()) return;
        try { new MutationObserver(mirror).observe($('circularStoryRow'), { attributes: true, attributeFilter: ['style'] }); } catch (_) {}
        var chips = $('quickFilterChips');
        if (chips) { try { new MutationObserver(function () { markActive(); }).observe(chips, { subtree: true, attributes: true, attributeFilter: ['class'], childList: true }); } catch (_) {} }
      }
      var n = 0, iv = setInterval(function () {
        n++;
        var ok = false; try { ok = build(); } catch (_) {}
        if (ok && !window.__tdRailBooted) { window.__tdRailBooted = true; boot(); }
        if (n > 40) clearInterval(iv);
      }, 600);
      // إعادة البناء عند تغيّر قائمة الأقسام (مزامنة السحابة)
      setInterval(function () { try { if (window.__tdRailBooted) { build(); markActive(); } } catch (_) {} }, 4000);
    } catch (_) {}
  })();
})();
