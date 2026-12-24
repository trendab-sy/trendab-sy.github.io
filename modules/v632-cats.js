/* ===== TrendAB v632 — صفحة «الفئات»: سكة أقسام عريضة + شبكة مربّعات كبيرة =====
   - كل شي من بيانات المتجر وقت التشغيل: الأقسام والفئات الفرعية والأعداد والصور.
   - أي فئة أو فئة فرعية عددها صفر ما بتنرسم.
   - صورة كل فئة = لقطة جوّ من منتجات نفس الفئة: اختيار محرَّر بالأسفل (AMB)،
     وإذا اختفى المنتج أو ما كان في اختيار بترجع لأول صورة منتج حقيقية بنفس الفئة.
     صورة الأدمن storeConfig.categoryImages إلها الأولوية إذا كانت موجودة.
   - بلوك تحميل ملوّن ناعم والصورة تدوب فيه (تلاشي)، بلا أي أيقونة.
   - بلا أسعار، بلا وعود توصيل، وبلا أي لمسة على الهيدر أو الكروت أو السلة.
   - بلا مكتبات وبلا صور إضافية: نفس أداء الموقع. */
(function () {
  'use strict';
  if (window.__td632Cats) return;
  window.__td632Cats = 1;

  var view = { level: 0, cat: '', sub: '' };
  var pollTimer = null;
  var pollTries = 0;

  /* ---------- أدوات ---------- */
  function esc(t) {
    if (typeof window.__esc === 'function') return window.__esc(t);
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); }
  function store() { return window.state && typeof window.state === 'object' ? window.state : {}; }
  function products() { var s = store(); return Array.isArray(s.products) ? s.products : []; }
  function cfg() { var s = store(); return s.storeConfig && typeof s.storeConfig === 'object' ? s.storeConfig : {}; }
  function bodyEl() { return document.getElementById('allCatsModalBody'); }
  function modalEl() { return document.getElementById('allCatsModal'); }
  function isOpen() { var m = modalEl(); return !!m && m.style.display === 'flex'; }

  function subName(p) {
    var s = norm(p && p.subCategory);
    var map = cfg().renamedSubCategories;
    if (s && map && typeof map === 'object' && norm(map[s])) s = norm(map[s]);
    return s || 'منوعات';
  }

  function catHit(p, cat) {
    if (typeof window.tdCatHit === 'function') {
      try { return !!window.tdCatHit(p, cat); } catch (e) {}
    }
    return norm(p && p.category) === cat;
  }

  function safeUrl(u) {
    if (!u) return '';
    return typeof window.__safeUrl === 'function' ? (window.__safeUrl(u, '') || u) : u;
  }
  function imgOf(p) {
    if (!p) return '';
    var u = norm(p.image) || norm(Array.isArray(p.images) ? p.images[0] : '');
    if (!u) return '';
    if (typeof window.__safeUrl === 'function') return window.__safeUrl(u, '') || u;
    return u;
  }
  function imgChain(items, max) {
    var out = [], i, u;
    for (i = 0; i < items.length && out.length < (max || 3); i++) {
      u = imgOf(items[i]);
      if (u && out.indexOf(u) === -1) out.push(u);
    }
    return out;
  }

  /* ---------- الشجرة من البيانات ---------- */
  function buildTree() {
    var ps = products(), seen = {}, names = [], i, p, c;
    for (i = 0; i < ps.length; i++) {
      p = ps[i];
      if (!p) continue;
      c = norm(p.category);
      if (!c || seen[c]) continue;
      seen[c] = 1;
      names.push(c);
    }
    var cats = [];
    names.forEach(function (name) {
      var items = ps.filter(function (x) { return x && catHit(x, name); });
      if (!items.length) return;
      var subs = [], map = {}, order = [];
      items.forEach(function (x) {
        var s = subName(x);
        if (!map[s]) { map[s] = { name: s, items: [] }; order.push(s); }
        map[s].items.push(x);
      });
      order.forEach(function (s) { if (map[s].items.length) subs.push(map[s]); });
      subs.sort(function (a, b) {
        return b.items.length - a.items.length || a.name.localeCompare(b.name, 'ar');
      });
      cats.push({ name: name, items: items, subs: subs, count: items.length });
    });
    cats.sort(function (a, b) {
      return b.count - a.count || a.name.localeCompare(b.name, 'ar');
    });
    return cats;
  }
  function findCat(name) {
    var cats = buildTree(), i;
    for (i = 0; i < cats.length; i++) if (cats[i].name === name) return cats[i];
    return null;
  }
  function findSub(cat, name) {
    var g = findCat(cat), i;
    if (!g) return null;
    for (i = 0; i < g.subs.length; i++) if (g.subs[i].name === name) return g.subs[i];
    return null;
  }

  /* ---------- صور الجوّ: اختيار محرَّر من كتالوج المتجر نفسه ----------
     المفتاح «الفئة/الفئة الفرعية»، والقيمة معرّف منتج من نفس الفئة صورته لقطة جوّ
     (منتج واضح بالكادر، إضاءة حلوة، بلا كولاج). أي فئة جديدة ما إلها مدخل
     بتاخد أول صورة منتج فيها تلقائياً، فما بتنكسر لما يضيف قسم. */
  var AMB = {
    'نسائي/بيجاما': 'p_1797966576302',
    'نسائي/جاكيتات ومعاطف': 'p_1796730905541',
    'نسائي/بلوزات وقمصان': 'p_1797531992507',
    'نسائي/أطقم': 'p_1796664786171',
    'نسائي/فساتين': 'p_1797641707730',
    'نسائي/بناطيل وفيزونات': 'p_1797531810129',
    'نسائي/عباية': 'p_1798052670992',
    'نسائي/نضارة': 'p_1798049976140',
    'نسائي/أفرول': 'p_1797708374178',
    'نسائي/منوعات': 'p_1795956601394',
    'إكسسوارات/ساعة نسائية': 'p_1797878256015',
    'إكسسوارات/عدسات': 'p_1798025473151',
    'إكسسوارات/منوعات': 'p_1797881287675',
    'إكسسوارات/خواتم': 'p_1797880230062',
    'إكسسوارات/حقيبة نسائية': 'p_1798047316471',
    'إكسسوارات/أقراط': 'p_1797881004596',
    'رجالي/بيجاما': 'p_1797786423207',
    'رجالي/جاكيتات ومعاطف': 'p_1797784274462',
    'رجالي/بلوزات وقمصان': 'p_1797534977718',
    'أطفال/بيجاما': 'p_1797875356062',
    'أطفال/جاكيتات ومعاطف': 'p_1797886733416',
    'أطفال/أطقم': 'p_1797538467857',
    'ساعات وإلكترونيات/ساعات ذكية': 'p_1797536737736'
  };
  var RAILCOVER = {
    'نسائي': 'p_1796731585274',
    'إكسسوارات': 'p_1797878256015',
    'رجالي': 'p_1797784274462',
    'أطفال': 'p_1797875356062',
    'ساعات وإلكترونيات': 'p_1797536737736'
  };

  function byId(id) {
    if (!id) return null;
    var ps = products(), i;
    for (i = 0; i < ps.length; i++) if (ps[i] && norm(ps[i].id) === id) return ps[i];
    return null;
  }

  /* مفتاح مقارنة متسامح لصور الأدمن */
  function keyNorm(v) {
    return norm(v)
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[\u0623\u0625\u0622]/g, '\u0627')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647');
  }
  function adminCover(key) {
    var map = cfg().categoryImages;
    if (!map || typeof map !== 'object') return '';
    var direct = map[key];
    if (typeof direct === 'string' && norm(direct)) return norm(direct);
    var want = keyNorm(key), k, v;
    for (k in map) {
      if (!Object.prototype.hasOwnProperty.call(map, k)) continue;
      v = map[k];
      if (typeof v === 'string' && norm(v) && keyNorm(k) === want) return norm(v);
    }
    return '';
  }

  /* سلسلة الصور: صورة الأدمن، بعدها لقطة الجوّ، وبعدها أول صور المنتجات */
  function coverFor(key, items, coverId) {
    var list = [], i, u;
    u = safeUrl(adminCover(key));
    if (u) list.push(u);
    var pick = byId(coverId);
    u = pick ? safeUrl(imgOf(pick)) : '';
    if (u && list.indexOf(u) === -1) list.push(u);
    var auto = imgChain(items, 4);
    for (i = 0; i < auto.length && list.length < 4; i++) {
      u = safeUrl(auto[i]);
      if (u && list.indexOf(u) === -1) list.push(u);
    }
    return list;
  }

  /* ---------- قطع الواجهة ---------- */
  function imgHTML(urls, alt) {
    if (!urls || !urls.length) return '';
    return '<img src="' + esc(urls[0]) + '" alt="' + esc(alt || '') + '" loading="lazy" decoding="async"' +
      ' data-td632-img="1" data-td632-fb="' + esc(urls.slice(1).join('|')) + '">';
  }

  function tileHTML(name, count, items, coverId, kind, key) {
    var urls = coverFor(key, items, coverId);
    return '<button type="button" class="td632-t" data-td632-' + kind + '="' + esc(name) + '"' +
      ' aria-label="' + esc(name) + '">' +
      '<span class="td632-ph">' + imgHTML(urls, name) + '</span>' +
      '<span class="td632-n">' + esc(name) + '</span></button>';
  }

  function railHTML(cats, active) {
    var out = cats.map(function (c) {
      var urls = coverFor(c.name, c.items, RAILCOVER[c.name]);
      return '<button type="button" class="td632-r" data-td632-cat="' + esc(c.name) + '"' +
        (c.name === active ? ' aria-current="true"' : '') + '>' +
        '<span class="td632-rimg">' + imgHTML(urls, '') + '</span>' +
        '<b>' + esc(c.name) + '</b></button>';
    }).join('');
    return '<div class="td632-rail" role="tablist" aria-label="الأقسام">' + out + '</div>';
  }

  function headHTML(title) {
    return '<div class="td632-h"><h1>' + esc(title) + '</h1></div>';
  }

  function rootHTML() {
    var cats = buildTree();
    if (!cats.length) {
      return '<div class="td632" dir="rtl"><div class="td632-empty">' +
        (products().length ? 'لا توجد أقسام بعد.' : 'جارٍ تحميل الأقسام…') + '</div></div>';
    }
    return '<div class="td632" dir="rtl">' + railHTML(cats, '') +
      '<div class="td632-main">' +
      headHTML('الفئات') +
      '<div class="td632-grid">' +
      cats.map(function (c) {
        return tileHTML(c.name, c.count, c.items, RAILCOVER[c.name], 'cat', c.name);
      }).join('') +
      '</div></div></div>';
  }

  function catHTML(name) {
    var g = findCat(name);
    if (!g) return rootHTML();
    return '<div class="td632" dir="rtl">' + railHTML(buildTree(), g.name) +
      '<div class="td632-main">' +
      headHTML(g.name) +
      '<div class="td632-grid">' +
      g.subs.map(function (s) {
        return tileHTML(s.name, s.items.length, s.items, AMB[g.name + '/' + s.name], 'sub', g.name + '/' + s.name);
      }).join('') +
      '</div>' +
      '<button type="button" class="td632-cta" data-td632-all="' + esc(g.name) + '">' +
      'عرض كل منتجات ' + esc(g.name) + '</button>' +
      '</div></div>';
  }

  function pcardHTML(p) {
    var urls = imgChain([p], 2);
    return '<button type="button" class="td632-p" data-td632-pid="' + esc(p.id) + '">' +
      '<span class="td632-pi">' + imgHTML(urls, p.name) + '</span>' +
      '<span class="td632-pn">' + esc(p.name) + '</span></button>';
  }

  function prodHTML(cat, sub) {
    var g = findCat(cat);
    if (!g) return rootHTML();
    var s = sub ? findSub(cat, sub) : null;
    var items = s ? s.items : g.items;
    var title = s ? s.name : ('كل ' + g.name);
    return '<div class="td632" dir="rtl">' + railHTML(buildTree(), g.name) +
      '<div class="td632-main">' +
      headHTML(title) +
      '<div class="td632-pgrid">' + items.map(pcardHTML).join('') + '</div>' +
      '</div></div>';
  }

  /* ---------- الصور: تلاشي عند الجاهزية، وبديل عند الفشل، وبلا أيقونة ---------- */
  function markOn(img) {
    if (img && img.classList) img.classList.add('td632-on');
  }
  function hydrate() {
    var b = bodyEl();
    if (!b) return;
    var imgs = b.querySelectorAll('img[data-td632-img]'), i;
    for (i = 0; i < imgs.length; i++) {
      if (imgs[i].complete && imgs[i].naturalWidth > 0) markOn(imgs[i]);
    }
  }
  function wireImages() {
    var b = bodyEl();
    if (!b || b.__td632Img) return;
    b.__td632Img = 1;
    b.addEventListener('load', function (e) {
      var t = e.target;
      if (!t || t.tagName !== 'IMG' || !t.getAttribute('data-td632-img')) return;
      markOn(t);
    }, true);
    b.addEventListener('error', function (e) {
      var t = e.target;
      if (!t || t.tagName !== 'IMG' || !t.getAttribute('data-td632-img')) return;
      var rest = String(t.getAttribute('data-td632-fb') || '').split('|').filter(Boolean);
      if (rest.length) {
        t.setAttribute('data-td632-fb', rest.slice(1).join('|'));
        var next = rest[0];
        setTimeout(function () {
          /* منسبق معالج الموقع العام حتى ما يحط شعار المتجر مكان الصورة */
          t.removeAttribute('data-td-fb');
          t.removeAttribute('data-td-orig-retry');
          try { t.style.objectFit = ''; t.style.padding = ''; t.style.background = ''; } catch (_) {}
          t.setAttribute('src', next);
        }, 0);
        return;
      }
      /* خلصت البدائل: منخلي البلوك الملوّن ناعم بلا أي أيقونة أو شعار */
      t.removeAttribute('data-td632-fb');
      setTimeout(function () {
        if (!(t.complete && t.naturalWidth > 0)) { try { t.style.visibility = 'hidden'; } catch (_) {} }
      }, 2200);
    }, true);
  }

  /* ---------- ربط الأحداث ---------- */
  function wireClicks() {
    var b = bodyEl();
    if (!b || b.__td632Click) return;
    b.__td632Click = 1;
    b.addEventListener('click', function (e) {
      var el = e.target;
      var hit = el && el.closest ? el.closest('[data-td632-cat],[data-td632-sub],[data-td632-all],[data-td632-pid]') : null;
      if (!hit) return;
      if (hit.hasAttribute('data-td632-pid')) {
        var id = hit.getAttribute('data-td632-pid');
        if (!id || typeof window.openProductModal !== 'function') return;
        liftProductModal();
        window.openProductModal(id);
        return;
      }
      if (hit.hasAttribute('data-td632-all')) {
        openCatAll(hit.getAttribute('data-td632-all'));
        return;
      }
      if (hit.hasAttribute('data-td632-sub')) {
        openSub(hit.getAttribute('data-td632-sub'));
        return;
      }
      openCat(hit.getAttribute('data-td632-cat'));
    });
  }

  function liftProductModal() {
    var pm = document.getElementById('productModal');
    if (!pm) return;
    pm.style.setProperty('z-index', '100000', 'important');
    if (pm.__td632Watch) return;
    pm.__td632Watch = 1;
    var obs = new MutationObserver(function () {
      if (!pm.classList.contains('hidden')) return;
      pm.style.removeProperty('z-index');
      pm.__td632Watch = 0;
      obs.disconnect();
    });
    obs.observe(pm, { attributes: true, attributeFilter: ['class'] });
  }
  function dropProductLift() {
    var pm = document.getElementById('productModal');
    if (pm && pm.classList.contains('hidden')) pm.style.removeProperty('z-index');
  }

  /* ---------- التنقل ---------- */
  function render() {
    var b = bodyEl();
    if (!b) return;
    if (view.level === 0) b.innerHTML = rootHTML();
    else if (view.level === 1) b.innerHTML = catHTML(view.cat);
    else b.innerHTML = prodHTML(view.cat, view.sub);
    wireImages();
    wireClicks();
    hydrate();
    b.scrollTop = 0;
    fillGap();
    if (!products().length) startPoll(); else stopPoll();
  }

  /* ---------- تعبئة الفراغ: «أحدث ما وصل في القسم» ----------
     بينعرض بس لما يبقى تحت الشبكة فراغ كبير. نفس كرت المنتج، بلا سعر،
     وبلا أي صورة أو ملف جديد. */
  function tsOf(p) {
    var m = String((p && p.id) || '').match(/(\d{10,})/);
    return m ? Number(m[1]) : 0;
  }
  function latestItems(g, n) {
    var arr = g.items.slice().sort(function (a, b) { return tsOf(b) - tsOf(a); });
    return arr.slice(0, Math.min(n || 8, arr.length));
  }
  function fillGap() {
    var b = bodyEl();
    if (!b) return;
    var old = b.querySelector('.td632-recent');
    if (old) old.remove();
    if (view.level !== 1) return;
    var g = findCat(view.cat);
    if (!g) return;
    var anchor = b.querySelector('.td632-cta');
    if (!anchor) return;
    var space = b.getBoundingClientRect().bottom - anchor.getBoundingClientRect().bottom - 26;
    if (space < 160) return;
    var items = latestItems(g, 8);
    if (!items.length) return;
    /* قدّ الشريط على قدّ الفراغ بالضبط: ارتفاع الكرت محسوب، فما بيطلع سكرول
       وما بيضل فراغ كبير. نفس كرت المنتج، بلا سعر. */
    var h = Math.max(110, Math.min(230, space - 49));
    var w = Math.round(h * 0.75);
    var wrap = document.createElement('div');
    wrap.className = 'td632-recent';
    wrap.innerHTML = '<h2>أحدث ما وصل في ' + esc(g.name) + '</h2>' +
      '<div class="td632-rev" style="--td632-w:' + w + 'px;--td632-h:' + h + 'px">' +
      items.map(pcardHTML).join('') + '</div>';
    anchor.parentNode.insertBefore(wrap, anchor.nextSibling);
    hydrate();
    fitShelf();
    /* الخط العربي بيوصل متأخّر فبيكبر الهيدر والزر: نعيد الضبط بعد ما يجهز */
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(function () { if (view.level === 1) fitShelf(); });
    }
  }

  /* يقصّ ارتفاع الشريط كرمال الفراغ الحقيقي، فما بيطلع سكرول وما بيضل فراغ */
  function fitShelf() {
    var b = bodyEl();
    if (!b) return;
    var wrap = b.querySelector('.td632-recent');
    if (!wrap) return;
    var rev = wrap.querySelector('.td632-rev');
    if (!rev) return;
    var k, over, h, bottom;
    for (k = 0; k < 4; k++) {
      bottom = Math.min(b.getBoundingClientRect().bottom, window.innerHeight || 1e9);
      over = wrap.getBoundingClientRect().bottom + 10 - bottom;
      if (over <= 0) break;
      h = parseFloat(rev.style.getPropertyValue('--td632-h')) || 150;
      h = Math.max(88, Math.round(h - over));
      rev.style.setProperty('--td632-h', h + 'px');
      rev.style.setProperty('--td632-w', Math.round(h * 0.75) + 'px');
    }
  }

  function openCat(name) {
    var g = findCat(name);
    if (!g) return;
    view.level = 1; view.cat = g.name; view.sub = '';
    render();
  }
  function openSub(name) {
    var s = findSub(view.cat, name);
    if (!s) return;
    view.level = 2; view.sub = s.name;
    render();
  }
  function openCatAll(name) {
    var g = findCat(name);
    if (!g) return;
    view.level = 2; view.cat = g.name; view.sub = '';
    render();
  }

  function goBack() {
    if (view.level === 2) {
      if (view.sub) { view.level = 1; view.sub = ''; render(); return; }
      view.level = 1; view.cat = view.cat; view.sub = ''; render(); return;
    }
    if (view.level === 1) { view.level = 0; view.cat = ''; render(); return; }
    if (typeof window.closeAllCatsModal === 'function') window.closeAllCatsModal();
    else hide();
  }

  function hide() {
    var m = modalEl();
    if (m) m.style.display = 'none';
    document.documentElement.classList.remove('td-cats-lock');
    document.body.classList.remove('td-cats-lock');
    document.body.style.overflow = '';
  }

  /* ---------- انتظار البيانات ---------- */
  function stopPoll() { if (pollTimer) { clearInterval(pollTimer); pollTimer = null; } }
  function startPoll() {
    stopPoll();
    pollTries = 0;
    pollTimer = setInterval(function () {
      pollTries++;
      if (!isOpen()) { stopPoll(); return; }
      if (products().length) { stopPoll(); render(); return; }
      if (pollTries > 60) stopPoll();
    }, 400);
  }

  /* ---------- الفتح ---------- */
  window.openAllCatsModal = function () {
    var wasOpen = isOpen();
    dropProductLift();
    view.level = 0; view.cat = ''; view.sub = '';
    render();
    var m = modalEl();
    if (m) m.style.display = 'flex';
    document.documentElement.classList.add('td-cats-lock');
    document.body.classList.add('td-cats-lock');
    document.body.style.overflow = 'hidden';
    if (!wasOpen) { try { history.pushState({ tdOverlay: 'cats' }, ''); } catch (e) {} }
  };

  window.tdCatsBackAction = function () { goBack(); };
  window.renderSplitAllCats = function () { if (isOpen()) render(); };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      if (isOpen()) render();
    }, { once: true });
  }
})();
