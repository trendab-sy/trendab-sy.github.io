/* ===== TrendAB v636 — «عرض الكل» بترويسة كل قسم · زر «عرض المزيد» ما يطلع غلط · صور الأقسام كاملة داخل الكرت =====
   إضافي فقط: ما بيمسّ أي كود قديم. بيشتغل على الـ DOM اللي بيرسمه الموقع. */
(function () {
  'use strict';
  if (window.__tdV636) return;
  window.__tdV636 = 1;

  /* ================= ١) «عرض المزيد» ما يطلع إلا لما يكون في منتجات مخفية فعلاً =================
     زر شبكة المتجر (v634) كان يطلع بالرئيسية مع إنّ الشبكة نفسها مخفية كلياً تحت
     الأقسام — فكان يبين كأنه زر القسم يلي فوقه. القاعدة:
       - الشبكة مخفية أو ما إلها ظل بالصفحة  ⇒  الزر مخفي.
       - الشبكة ١٢ منتج أو أقل  ⇒  الزر مخفي.
     وإذا الشبكة ظاهرة وفيها أكثر من ١٢، الزر بيضل متل ما هو. */
  function fixPager() {
    var wraps = document.querySelectorAll('.td634-more-wrap');
    for (var i = 0; i < wraps.length; i++) {
      var w = wraps[i];
      var grid = w.previousElementSibling;
      var hide = true;
      if (grid && grid.querySelectorAll) {
        var cards = grid.querySelectorAll('.pc, article, .product-card');
        var shown = grid.offsetParent !== null && grid.getBoundingClientRect().height > 2;
        hide = !shown || cards.length <= 12;
      }
      if (hide) w.classList.add('td636-hide');
      else w.classList.remove('td636-hide');
    }
  }

  /* ================= ٢) «عرض الكل» بترويسة كل قسم =================
     نفس زر السهم الموجود أصلاً بالقسم (نفس السلوك بالحرف): منضيف زر نصّي
     «عرض الكل» بترويسة القسم، ومنخفّي السهم حتى ما يصير زرّين لنفس الشي. */
  function openSection(sec) {
    var arrow = sec.querySelector('.td610-more');
    if (arrow) { try { arrow.click(); return true; } catch (_) {} }
    try {
      var pidEl = sec.querySelector('[data-pid]');
      var pid = pidEl ? pidEl.getAttribute('data-pid') : '';
      var ps = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
      var p = null;
      for (var i = 0; i < ps.length; i++) if (String(ps[i].id) === String(pid)) { p = ps[i]; break; }
      var cat = p && p.category ? String(p.category) : '';
      if (cat && typeof window.handleCustomButton === 'function') { window.handleCustomButton('cat:' + cat); return true; }
    } catch (_) {}
    return false;
  }

  function addShowAll() {
    var secs = document.querySelectorAll('.td610-sec');
    for (var i = 0; i < secs.length; i++) {
      var sec = secs[i];
      if (sec.querySelector('.td636-all')) continue;
      var head = sec.querySelector('.td610-headmain') || sec.querySelector('.td610-head');
      if (!head) continue;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'td636-all';
      b.textContent = 'عرض الكل';
      b.setAttribute('aria-label', 'عرض كل منتجات القسم');
      /* v645: كل زر لازم يقفل على قسمه — var sec كان بيخلي كلهم على آخر قسم */
      (function (s2, btn) {
        btn.addEventListener('click', function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          openSection(s2);
        });
      })(sec, b);
      head.appendChild(b);
      var arrow = sec.querySelector('.td610-more');
      if (arrow) arrow.classList.add('td636-arrow-off');
    }
  }

  /* ================= ٣) ولا منتج يختفي من الأقسام =================
     v634 كان بيعلّم كروت الأقسام بـ td634-card-off (يعني مخفية) لأنها حسب
     عدّاد شبكة تانية. الأقسام إلها عدّادها الخاص، فمنشيل العلامة عن كروتها. */
  function freeSectionCards() {
    var off = document.querySelectorAll('.td610-sec .td634-card-off');
    for (var i = 0; i < off.length; i++) off[i].classList.remove('td634-card-off');
  }

  /* ================= ٤) الصور يلي وقّفت: إعادة محاولة =================
     لما صورة تفشل مرة (نت بطيء أو قصّ الاتصال)، الموقع بيحطّ علامة td631-broken
     وبيبين شعار TrendAB مكانها — وما بيعيد المحاولة أبداً. هون منعيد التحميل
     من نفس الرابط (عبر نفس البروكسي يلي بيستعمله الموقع)، مرتين كحد أقصى. */
  function proxyUrl(u) {
    if (!u) return '';
    if (!/^https?:\/\//i.test(u)) return u;
    if (/wsrv\.nl/i.test(u)) return u;
    var m = u.match(/^https?:\/\/i\.ibb\.co\/(.+)$/i);
    if (m) return 'https://wsrv.nl/?url=' + encodeURIComponent('i.ibb.co/' + m[1]) + '&w=1040&we&output=webp&q=80';
    return u;
  }

  function markLoaded(img) {
    var w = img.parentElement;
    if (!w) return;
    w.classList.remove('td631-broken');
    w.classList.add('td-img-loaded');
    img.style.opacity = '1';
    img.classList.remove('td-wait-img');
  }

  function retryImages() {
    var wraps = document.querySelectorAll('.td631-broken');
    for (var i = 0; i < wraps.length; i++) {
      var w = wraps[i];
      var img = w.querySelector('img');
      if (!img) { w.classList.remove('td631-broken'); continue; }
      if (img.complete && img.naturalWidth > 0) { markLoaded(img); continue; }
      var tries = parseInt(img.getAttribute('data-td636try') || '0', 10);
      if (tries >= 2) continue;
      var ds = img.getAttribute('data-src') || img.getAttribute('data-data-orig') || '';
      var target = ds || img.getAttribute('src') || '';
      if (!target) { w.classList.remove('td631-broken'); continue; }
      img.setAttribute('data-td636try', String(tries + 1));
      img.loading = 'eager';
      img.onload = function () { markLoaded(this); };
      img.onerror = function () {
        if (this.parentElement) this.parentElement.classList.add('td631-broken');
      };
      img.src = proxyUrl(target);
      w.classList.remove('td631-broken');
      img.style.opacity = '1';
    }
  }

  /* ================= ٥) تسجيل الـservice worker برقم النسخة الجديد =================
     كان مسجّل ثابت على sw.js?v=409، فملف الـSW بيضل قديم والكاش بيخلط نسخ.
     منسجّله مرة تانية برقم v636 — نفس الـscope، فبيستبدل التسجيل القديم. */
  function bumpSW() {
    try {
      if (!('serviceWorker' in navigator) || !/^https?:/i.test(location.protocol)) return;
      navigator.serviceWorker.register('./sw.js?v=649', { updateViaCache: 'none' }).then(function (r) {
        try { if (r && r.update) r.update(); } catch (_) {}
      }).catch(function () {});
    } catch (_) {}
  }

  /* ================= التشغيل ================= */
  var t = null, busy = false;
  function run() {
    if (busy) return;
    busy = true;
    try {
      freeSectionCards();
      addShowAll();
      fixPager();
      retryImages();
    } catch (_) {} finally { busy = false; }
  }
  function soon() { if (t) clearTimeout(t); t = setTimeout(run, 180); }

  function boot() {
    run();
    try {
      new MutationObserver(soon).observe(document.body, { childList: true, subtree: true });
    } catch (_) {}
    document.addEventListener('click', function () { setTimeout(run, 140); setTimeout(run, 600); }, true);
    window.addEventListener('resize', soon);
    window.addEventListener('popstate', function () { setTimeout(run, 200); });
    bumpSW();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  setTimeout(run, 600);
  setTimeout(run, 1600);
  setTimeout(run, 3200);
})();
