/* ===== TrendAB v629 — صفحة «الفئات»: فئات جوّا فئات، باتجاه التصميم «اللوحة» =====
   - كل شي من بيانات المتجر وقت التحميل: الفئات الرئيسية والفرعية وأعدادها وصورها.
   - أي فئة أو فئة فرعية عدد منتجاتها صفر ما بتنرسم أبداً.
   - ما في أي قائمة أسماء مكتوبة بالكود: بيضيف منتج بفئة جديدة، بتطلع الفئة لحالها.
   - الضغط على فئة رئيسية بيفتح فئاتها الفرعية، والضغط على فئة فرعية بيفتح منتجاتها.
   - بدون أسعار وبدون وعود توصيل، وبلا أي لمسة على الهيدر أو الكروت أو السلة أو صفحة المنتج.
   - v629: صورة الفئة تنقرأ أول شي من إعدادات الأدمن storeConfig.categoryImages
     (مفتاح الفئة الرئيسية اسمها، والفرعية «الفئة/الفئة الفرعية»)، وإذا ما في أو فشل
     تحميلها بترجع لصورة الفئة التلقائية متل v628، وبعدها للأيقونة الذهبية. */
(function () {
  'use strict';
  if (window.__tdV628Cats) return;
  window.__tdV628Cats = 1;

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

  /* اسم الفئة الفرعية: نحترم «إعادة التسمية» من إعدادات المتجر، والفارغ بيروح لـ«منوعات» */
  function subName(p) {
    var s = norm(p && p.subCategory);
    var map = cfg().renamedSubCategories;
    if (s && map && typeof map === 'object' && norm(map[s])) s = norm(map[s]);
    return s || 'منوعات';
  }

  /* نفس منطق الموقع بفلترة الفئات، حتى العدد المعروض يطابق اللي بيطلع للمستخدم */
  function catHit(p, cat) {
    if (typeof window.tdCatHit === 'function') {
      try { return !!window.tdCatHit(p, cat); } catch (e) {}
    }
    return norm(p && p.category) === cat;
  }

  function imgOf(p) {
    if (!p) return '';
    var u = norm(p.image) || norm(Array.isArray(p.images) ? p.images[0] : '');
    if (!u) return '';
    if (typeof window.__safeUrl === 'function') return window.__safeUrl(u, '') || u;
    return u;
  }
  /* أول صورة منتج حقيقية من نفس الفئة (+ بدائل إذا فشل التحميل) */
  function imgChain(items, max) {
    var out = [], i, u;
    for (i = 0; i < items.length && out.length < (max || 3); i++) {
      u = imgOf(items[i]);
      if (u && out.indexOf(u) === -1) out.push(u);
    }
    return out;
  }

  function prodWord(n) {
    if (n === 1) return 'منتج واحد';
    if (n === 2) return 'منتجان';
    if (n >= 3 && n <= 10) return n + ' منتجات';
    return n + ' منتجاً';
  }
  function subWord(n) {
    if (n === 1) return 'فئة فرعية واحدة';
    if (n === 2) return 'فئتان فرعيتان';
    if (n >= 3 && n <= 10) return n + ' فئات فرعية';
    return n + ' فئة فرعية';
  }
  function catWord(n) {
    if (n === 1) return 'فئة واحدة';
    if (n === 2) return 'فئتان';
    if (n >= 3 && n <= 10) return n + ' فئات';
    return n + ' فئة';
  }

  /* ---------- بناء الشجرة من البيانات ---------- */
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

  /* ---------- قطع الواجهة ---------- */
  function imgTag(srcs, alt) {
    if (!srcs.length) return '';
    return '<img src="' + esc(srcs[0]) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async"' +
      ' data-td628-fb="' + esc(srcs.slice(1).join('|')) + '" />';
  }

  function chipHTML(cats, active) {
    return cats.map(function (c) {
      return '<button type="button" class="td628-chip" data-td628-cat="' + esc(c.name) + '"' +
        (c.name === active ? ' aria-current="true"' : '') + '>' +
        '<span>' + esc(c.name) + '</span><b>' + c.count + '</b></button>';
    }).join('');
  }

  /* مقاسات البلاطات: نمط متكرّر بلا أي فراغ بالشبكة — بلاطة كبيرة + بلاطة طويلة جانبية + مربّعات + شريط عريض */
  function sizePlan(n) {
    var out = [], i = 0, r;
    while (i < n) {
      r = n - i;
      if (r >= 5) { out.push('a', 'b', 'c', 'c', 'w'); i += 5; }
      else if (r === 4) { out.push('c', 'c', 'c', 'c'); i += 4; }
      else if (r === 3) { out.push('w', 'c', 'c'); i += 3; }
      else if (r === 2) { out.push('c', 'c'); i += 2; }
      else { out.push('w'); i += 1; }
    }
    return out;
  }

  /* أغلفة البلاطات: صورة مختارة بعين لكل فئة/فئة فرعية — صورة منتج حقيقية بلا وجه،
     بلا نص/كولاج/ووترمارك، والمنتج واضح بالكادر. القيمة 0 = بلاطة بأيقونة ذهبية رفيعة
     (لما كل صور الفئة فيها وجه أو نص أو كولاج). أي فئة جديدة ما إلها مدخل هون بتاخد
     أول صورة منتج فيها تلقائياً، فما بتنكسر لما يضيف فئة. */
  var COVERS = {
    "نسائي": "https://i.ibb.co/0RM22kDr/item.webp",
    "إكسسوارات": "https://i.ibb.co/xtCN6V5t/item.webp",
    "رجالي": "https://i.ibb.co/nMk1YSBW/item.webp",
    "أطفال": "https://i.ibb.co/67s83yzn/item.webp",
    "ساعات وإلكترونيات": "img/crop/crop-67jNgwTg.webp",
    "نسائي/بيجاما": "https://i.ibb.co/QFT29CJ8/item.webp",
    "نسائي/جاكيتات ومعاطف": "https://i.ibb.co/PvdNVV9d/37e472b215a9.jpg",
    "نسائي/أطقم": "https://i.ibb.co/p7KZDZz/item.webp",
    "نسائي/بلوزات وقمصان": "https://i.ibb.co/G48QFfhY/item.webp",
    "نسائي/فساتين": "https://i.ibb.co/WvmQPZB6/item.webp",
    "نسائي/بناطيل وفيزونات": "https://i.ibb.co/wZdzvQWj/item.webp",
    "نسائي/أفرول": "https://i.ibb.co/xq17rH6y/item.webp",
    "نسائي/فيزون": 0,
    "نسائي/قميص": 0,
    "نسائي/نضارة": "https://i.ibb.co/93TW8G7J/item.webp",
    "إكسسوارات/حقيبة نسائية": "https://i.ibb.co/Qj6khh68/item.webp",
    "إكسسوارات/منوعات": "https://i.ibb.co/7xgdXBDr/item.webp",
    "إكسسوارات/خواتم": 0,
    "إكسسوارات/ساعات": "img/crop/crop-RpWBTDt9.webp",
    "إكسسوارات/أقراط": 0,
    "رجالي/بيجاما": "https://i.ibb.co/0jsSdGy1/item.webp",
    "رجالي/جاكيتات ومعاطف": "https://i.ibb.co/x83LQZPr/item.webp",
    "رجالي/بلوزات وقمصان": "https://i.ibb.co/nNs05YhJ/item.webp",
    "أطفال/جاكيتات ومعاطف": "https://i.ibb.co/67s83yzn/item.webp",
    "ساعات وإلكترونيات/ساعات": "img/crop/crop-VcrXk7Vd.webp",
    "نسائي/عباية": 0,
    "نسائي/منوعات": 0,
    "إكسسوارات/عدسات": 0,
    "أطفال/بيجاما": 0,
    "أطفال/أطقم": 0,
    "ساعات وإلكترونيات/ساعات ذكية": 0
  };

  var ICON = '<svg class="td628-tico" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M24 10.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z"/>' +
    '<path d="M24 19.5v3.2"/><path d="M7 31.5c0-3.3 7.6-5.8 17-5.8s17 2.5 17 5.8c0 3.3-7.6 5.8-17 5.8S7 34.8 7 31.5z"/>' +
    '<path d="M7 31.5v6c0 3.3 7.6 5.8 17 5.8s17-2.5 17-5.8v-6"/></svg>';

  function safeUrl(u) {
    if (!u) return '';
    return typeof window.__safeUrl === 'function' ? (window.__safeUrl(u, '') || u) : u;
  }

  /* صورة الفئة من إعدادات الأدمن: storeConfig.categoryImages — مفتاحها اسم الفئة الرئيسية
     أو «الفئة/الفئة الفرعية». بلا حساسية لزيادة المسافات. */
  /* مفتاح مقارنة متسامح: بلا تشكيل ولا تطويل، وكل أشكال الألف/الياء/التاء موحّدة،
     حتى لو كتب الأدمن اسم الفئة بشكل مختلف شوي بينطبق */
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

  /* صورة الغلاف: إعدادات الأدمن أولاً، وإذا ما في أو فشل تحميلها الصورة التلقائية،
     وإذا ما في ولا صورة أيقونة ذهبية رفيعة */
  function coverFor(key, items) {
    var pick = COVERS[key];
    var auto = [], i;
    if (typeof pick === 'string' && pick) {
      auto = [safeUrl(pick)];
    } else {
      auto = imgChain(items, 3).map(safeUrl).filter(Boolean);
    }
    var admin = safeUrl(adminCover(key));
    if (admin) {
      var list = [admin];
      for (i = 0; i < auto.length && list.length < 3; i++) {
        if (auto[i] && list.indexOf(auto[i]) === -1) list.push(auto[i]);
      }
      return { urls: list };
    }
    if (pick === 0) return { icon: true };
    if (auto.length) return { urls: auto };
    return { icon: true };
  }

  function tileHTML(kind, name, count, items, size, coverKey) {
    var cover = coverFor(coverKey, items);
    var pill = '<span class="td628-tile-count">' + count + '</span>';
    /* البلاطة بصور: الصورة، وتحتها أيقونة ذهبية جاهزة تنعرض بس إذا فشلت كل البدائل */
    var inner = cover.icon
      ? '<span class="td628-tile-img td628-tile-ico">' + ICON + pill + '</span>'
      : '<span class="td628-tile-img">' + imgTag(cover.urls, name) +
        '<span class="td628-ico-fb" aria-hidden="true">' + ICON + '</span>' + pill + '</span>';
    return '<button type="button" class="td628-tile td628-t-' + size + '"' +
      ' data-td628-' + kind + '="' + esc(name) + '" aria-label="' + esc(name + ' — ' + prodWord(count)) + '">' +
      '<span class="td628-tile-top"><span class="td628-tile-name">' + esc(name) + '</span></span>' +
      inner +
      '</button>';
  }

  function headHTML(opts) {
    var back = opts.back
      ? '<button type="button" class="td628-back" data-td628-back="1">← ' + esc(opts.back) + '</button>'
      : '';
    return '<div class="td628-top">' + back +
      '<h1 class="td628-h1">' + esc(opts.title) + '</h1>' +
      '<div class="td628-meta">' + esc(opts.meta) + '</div></div>';
  }

  function rootHTML() {
    var cats = buildTree();
    if (!cats.length) {
      return '<div class="td628" dir="rtl" data-level="0">' +
        (products().length
          ? '<div class="td628-empty">لا توجد فئات بعد.</div>'
          : '<div class="td628-empty">جارٍ تحميل الفئات…</div>') + '</div>';
    }
    var total = products().length;
    var plan = sizePlan(cats.length);
    return '<div class="td628" dir="rtl" data-level="0">' +
      headHTML({ title: 'تسوّق حسب الفئة', meta: catWord(cats.length) + ' · ' + prodWord(total) }) +
      '<div class="td628-chips" role="tablist" aria-label="الفئات الرئيسية">' + chipHTML(cats, '') + '</div>' +
      '<div class="td628-mosaic">' +
      cats.map(function (c, i) { return tileHTML('cat', c.name, c.count, c.items, plan[i], c.name); }).join('') +
      '</div></div>';
  }

  function catHTML(name) {
    var g = findCat(name);
    if (!g) return rootHTML();
    var meta = prodWord(g.count) + ' · ' + subWord(g.subs.length);
    var plan = sizePlan(g.subs.length);
    return '<div class="td628" dir="rtl" data-level="1">' +
      headHTML({ back: 'الفئات', title: g.name, meta: meta }) +
      '<div class="td628-chips" role="tablist" aria-label="الفئات الرئيسية">' +
      chipHTML(buildTree(), g.name) + '</div>' +
      '<div class="td628-mosaic">' +
      g.subs.map(function (s, i) { return tileHTML('sub', s.name, s.items.length, s.items, plan[i], g.name + '/' + s.name); }).join('') +
      '</div></div>';
  }

  function pcardHTML(p) {
    var chain = imgChain([p], 2);
    return '<button type="button" class="td628-pcard" data-td628-pid="' + esc(p.id) + '">' +
      '<span class="td628-pimg">' + imgTag(chain, p.name) + '</span>' +
      '<span class="td628-pname">' + esc(p.name) + '</span>' +
      '</button>';
  }

  function subHTML(cat, sub) {
    var g = findCat(cat);
    var s = findSub(cat, sub);
    if (!g || !s) return g ? catHTML(cat) : rootHTML();
    return '<div class="td628" dir="rtl" data-level="2">' +
      headHTML({ back: g.name, title: s.name, meta: prodWord(s.items.length) }) +
      '<div class="td628-grid">' + s.items.map(pcardHTML).join('') + '</div></div>';
  }

  /* ---------- ربط الأحداث ---------- */
  function bind(root) {
    var i;
    var cats = root.querySelectorAll('[data-td628-cat]');
    for (i = 0; i < cats.length; i++) {
      cats[i].addEventListener('click', function () {
        openCat(this.getAttribute('data-td628-cat'));
      });
    }
    var subs = root.querySelectorAll('[data-td628-sub]');
    for (i = 0; i < subs.length; i++) {
      subs[i].addEventListener('click', function () {
        openSub(this.getAttribute('data-td628-sub'));
      });
    }
    var backs = root.querySelectorAll('[data-td628-back]');
    for (i = 0; i < backs.length; i++) backs[i].addEventListener('click', function () { goBack(); });

    var cards = root.querySelectorAll('[data-td628-pid]');
    for (i = 0; i < cards.length; i++) {
      cards[i].addEventListener('click', function () {
        var id = this.getAttribute('data-td628-pid');
        if (!id || typeof window.openProductModal !== 'function') return;
        liftProductModal();
        window.openProductModal(id);
      });
    }

    wireCoverFallback();
  }

  /* صورة بلاطة فشلت؟ منجرّب البديل التالي (الصورة التلقائية للفئة)، وإذا خلصت البدائل
     منعرض الأيقونة الذهبية بدل صورة مكسورة أو شعار المتجر.
     مستمع واحد على حاوية الصفحة (مرحلة الالتقاط) حتى يضل شغّال مهما أعاد الموقع الرسم. */
  function wireCoverFallback() {
    var body = bodyEl();
    if (!body || body.__td628Fb) return;
    body.__td628Fb = 1;
    body.addEventListener('error', function (e) {
      var img = e.target;
      if (!img || img.tagName !== 'IMG') return;
      var rest = String(img.getAttribute('data-td628-fb') || '').split('|').filter(Boolean);
      if (rest.length) {
        img.setAttribute('data-td628-fb', rest.slice(1).join('|'));
        var next = rest[0];
        /* بعد ما يخلص معالج الموقع (اللي بيحط شعار المتجر)، منحط البديل تبعنا */
        setTimeout(function () {
          img.removeAttribute('data-td-fb');
          img.removeAttribute('data-td-orig-retry');
          try { img.style.objectFit = ''; img.style.padding = ''; img.style.background = ''; } catch (_) {}
          img.setAttribute('src', next);
        }, 0);
        return;
      }
      img.removeAttribute('data-td628-fb');
      var wrap = img.parentNode;
      setTimeout(function () {
        if (!wrap || !wrap.classList) return;
        var src = img.getAttribute('src') || '';
        if (src.indexOf('icon-192.png') > -1) { wrap.classList.add('td628-fell'); return; }
        if (img.complete && img.naturalWidth > 0) { wrap.classList.remove('td628-fell'); return; }
        wrap.classList.add('td628-fell');
      }, 2600);
    }, true);
    body.addEventListener('load', function (e) {
      var img = e.target;
      if (!img || img.tagName !== 'IMG') return;
      var src = img.getAttribute('src') || '';
      if (src.indexOf('icon-192.png') > -1) return;
      var wrap = img.parentNode;
      if (wrap && wrap.classList) wrap.classList.remove('td628-fell');
    }, true);
  }

  /* صفحة الفئات فوق كل شي (z-index 9998)، ونافذة المنتج تحتها — نرفعها وقت الفتح ونرجّعها لما تتسكّر */
  function liftProductModal() {
    var pm = document.getElementById('productModal');
    if (!pm) return;
    pm.style.setProperty('z-index', '100000', 'important');
    if (pm.__td628Watch) return;
    pm.__td628Watch = 1;
    var obs = new MutationObserver(function () {
      if (!pm.classList.contains('hidden')) return;
      pm.style.removeProperty('z-index');
      pm.__td628Watch = 0;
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
    var body = bodyEl();
    if (!body) return;
    if (view.level === 0) body.innerHTML = rootHTML();
    else if (view.level === 1) body.innerHTML = catHTML(view.cat);
    else body.innerHTML = subHTML(view.cat, view.sub);
    bind(body);
    body.scrollTop = 0;
    if (!products().length) startPoll(); else stopPoll();
  }

  function openCat(name) {
    var g = findCat(name);
    if (!g) return;
    view.level = 1;
    view.cat = g.name;
    view.sub = '';
    render();
  }

  function openSub(name) {
    var s = findSub(view.cat, name);
    if (!s) return;
    view.level = 2;
    view.sub = s.name;
    render();
  }

  function goBack() {
    if (view.level === 2) { view.level = 1; view.sub = ''; render(); return; }
    if (view.level === 1) { view.level = 0; view.cat = ''; render(); return; }
    if (typeof window.closeAllCatsModal === 'function') window.closeAllCatsModal();
  }

  /* ---------- انتظار البيانات إذا الصفحة انفتحت قبل التحميل ---------- */
  function stopPoll() {
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
  }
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

  /* ---------- الفتح والربط مع الموقع ---------- */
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

  /* سهم الرجوع بالمحرر: مستوى لفوق، وبالجذر بيسكّر الصفحة */
  window.tdCatsBackAction = function () { goBack(); };

  /* أي كود قديم بينادي renderSplitAllCats — بنعيد رسم صفحتنا بدل واجهته القديمة */
  window.renderSplitAllCats = function () { if (isOpen()) render(); };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      if (isOpen()) render();
    }, { once: true });
  }
})();
