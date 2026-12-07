/* TrendAB — trendab-v211.js
   حركات احترافية خفيفة: ظهور البطاقات مرة واحدة لكل منتج، نبضة المفضلة، قفزة عدّاد السلة، موجة زر الإضافة.
   إضافي بالكامل داخل try/catch؛ لا يلمس الطلبات ولا السلة ولا المزامنة ولا Firebase ولا الفهرسة. */
(function () {
  'use strict';
  var d = document;
  var seen = {};                       /* منتجات ظهرت مسبقاً في هذه الجلسة: لا تُعاد حركتها */
  var io = null, batchN = 0, batchT = 0;

  function idOf(el) {
    var a = el.getAttribute('data-pid'); if (a) return a;
    var m = /openProductModal\('([^']+)'\)/.exec(el.getAttribute('onclick') || '');
    return m ? m[1] : '';
  }
  function reveal(card, animate) {
    if (io) { try { io.unobserve(card); } catch (_) {} }
    var id = idOf(card); if (id) seen[id] = 1;
    card.classList.remove('td-pre');
    if (!animate) return;
    card.style.animationDelay = (Math.min(batchN++, 7) * 55) + 'ms';
    clearTimeout(batchT); batchT = setTimeout(function () { batchN = 0; }, 160);
    card.classList.add('td-reveal');
    setTimeout(function () { card.classList.remove('td-reveal'); card.style.animationDelay = ''; }, 1000);
  }
  function prep(card) {
    if (card.__tdv211) return; card.__tdv211 = 1;
    var id = idOf(card);
    if (!id || seen[id] || !io) return;                 /* معروف سابقاً = يبقى ظاهراً بلا أي حركة */
    card.classList.add('td-pre');
    io.observe(card);
    setTimeout(function () { if (card.classList.contains('td-pre')) reveal(card, false); }, 3000);   /* صمام أمان */
  }
  function scan(root) {
    try {
      if (root.nodeType !== 1) return;
      if (root.classList && root.classList.contains('pc')) prep(root);
      var list = root.querySelectorAll ? root.querySelectorAll('.pc') : [];
      for (var i = 0; i < list.length; i++) prep(list[i]);
    } catch (_) {}
  }

  function bindHeart() {
    d.addEventListener('click', function (e) {
      var b = e.target && e.target.closest && e.target.closest('.pc-heart, #modalWishBtn');
      if (!b) return;
      b.classList.remove('td-pop'); void b.offsetWidth; b.classList.add('td-pop');
      setTimeout(function () { b.classList.remove('td-pop'); }, 600);
    }, true);
  }
  function bindBadge() {
    var badge = d.getElementById('cartBadge'); if (!badge || badge.__tdv211) return; badge.__tdv211 = 1;
    var last = badge.textContent;
    new MutationObserver(function () {
      var now = badge.textContent; if (now === last) return; last = now;
      badge.classList.remove('td-bump'); void badge.offsetWidth; badge.classList.add('td-bump');
      setTimeout(function () { badge.classList.remove('td-bump'); }, 600);
    }).observe(badge, { childList: true, characterData: true, subtree: true });
  }
  function bindRipple() {
    d.addEventListener('pointerdown', function (e) {
      var b = e.target && e.target.closest && e.target.closest('#modalAddToCartBtn'); if (!b) return;
      var r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2;
      var sp = d.createElement('span'); sp.className = 'td-ripple';
      sp.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (e.clientX - r.left - s / 2) + 'px;top:' + (e.clientY - r.top - s / 2) + 'px';
      if (getComputedStyle(b).position === 'static') b.style.position = 'relative';
      b.style.overflow = 'hidden'; b.appendChild(sp);
      setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 700);
    }, true);
  }

  function start() {
    try {
      if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if ('IntersectionObserver' in window) {
        io = new IntersectionObserver(function (es) {
          es.forEach(function (en) { if (en.isIntersecting) reveal(en.target, true); });
        }, { threshold: 0.06, rootMargin: '0px 0px 6% 0px' });
      }
      scan(d.body);
      new MutationObserver(function (ms) {
        for (var i = 0; i < ms.length; i++) { var a = ms[i].addedNodes; for (var j = 0; j < a.length; j++) scan(a[j]); }
      }).observe(d.body, { childList: true, subtree: true });
      bindHeart(); bindRipple(); bindBadge();
      var n = 0, t = setInterval(function () { bindBadge(); if (++n > 20) clearInterval(t); }, 600);
    } catch (_) {}
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})();
