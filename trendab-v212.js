/* TrendAB v212 — إضافي فقط داخل try/catch. لا يلمس السلة ولا الطلبات ولا Firebase ولا الفهرسة.
   1) __tdSyncHeart: تحديث القلب في مكانه بدل إعادة رسم كل المنتجات (سبب الرمشة)
   2) وسم الصور المحمّلة لإيقاف نبض TrendAB */
(function () {
  'use strict';
  var d = document;
  window.__tdSyncHeart = function (sid, liked) {
    try {
      var hs = d.querySelectorAll('.pc-heart, .pc-wishlist-btn'), key = "'" + sid + "'";
      for (var i = 0; i < hs.length; i++) {
        var b = hs[i];
        if ((b.getAttribute('onclick') || '').indexOf(key) < 0) continue;
        b.classList.toggle('on', !!liked); b.setAttribute('aria-pressed', liked ? 'true' : 'false');
        b.setAttribute('aria-label', liked ? 'إزالة من المفضلة' : 'إضافة للمفضلة');
      }
      var n = (window.state && Array.isArray(window.state.wishlist)) ? window.state.wishlist.length : 0;
      var h = d.getElementById('hdrWish'), c = h && h.querySelector('i');
      if (c) { c.hidden = !n; c.textContent = n; }
      var bs = d.querySelectorAll('button');
      for (var j = 0; j < bs.length; j++) { var t = bs[j].firstChild; if (bs[j].childElementCount === 0 && /المفضلة \(\d+\)/.test(bs[j].textContent)) bs[j].textContent = bs[j].textContent.replace(/\(\d+\)/, '(' + n + ')'); }
      return true;
    } catch (_) { return false; }
  };
  var SEL = '.pc-img, .pc-img-wrap, #modalGalleryWrap, [data-cat-pid] > div:first-child';
  function mark(img) {
    try { var p = img.closest && img.closest(SEL); if (p && img.naturalWidth > 0) p.classList.add('td-ld'); } catch (_) {}
  }
  d.addEventListener('load', function (e) { var t = e.target; if (t && t.tagName === 'IMG') mark(t); }, true);
  function sweep(root) {
    try { var im = (root.nodeType === 1 ? root : d).querySelectorAll('img'); for (var i = 0; i < im.length; i++) if (im[i].complete) mark(im[i]); } catch (_) {}
  }
  function start() {
    sweep(d);
    var q = 0, pend = [];
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) { var a = ms[i].addedNodes; for (var j = 0; j < a.length; j++) if (a[j].nodeType === 1) pend.push(a[j]); }
      if (q || !pend.length) return;
      q = setTimeout(function () { q = 0; var l = pend; pend = []; for (var k = 0; k < l.length; k++) { var n = l[k]; if (n.tagName === 'IMG') { if (n.complete) mark(n); } else if (n.querySelector && n.querySelector('img')) sweep(n); } }, 120);
    }).observe(d.body, { childList: true, subtree: true });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})();

/* ===== v212: عارض الصور (الزوم) — pinch + سحب + نقر مزدوج + سحب للأسفل للإغلاق، بـ transform فقط على الـ GPU ===== */
(function () {
  'use strict';
  var d = document;
  function init() {
    var lb = d.getElementById('tdLightboxModal'), im = d.getElementById('tdLightboxImg');
    if (!lb || !im || lb.__tdZ) return; lb.__tdZ = 1;
    var vp = im.parentNode;
    im.removeAttribute('onclick'); im.draggable = false; im.classList.remove('td-zoomed');
    vp.style.overflow = 'hidden'; vp.style.touchAction = 'none'; vp.style.padding = '0'; vp.style.height = '82vh'; vp.style.maxWidth = '720px';
    im.style.transition = 'none'; im.style.willChange = 'transform'; im.style.touchAction = 'none'; im.style.userSelect = 'none'; im.style.webkitUserDrag = 'none'; im.style.cursor = 'zoom-in'; im.style.borderRadius = '0';
    var hint = lb.lastElementChild; if (hint && hint.tagName === 'DIV') hint.textContent = 'قرّب بإصبعين • انقر مرتين • اسحب للأسفل للإغلاق';
    var S = 1, X = 0, Y = 0, MAX = 5, P = new Map(), prevMid = null, prevDist = 0, raf = 0, drag = false, moved = 0, t0 = 0, tap = { t: 0, x: 0, y: 0 }, bg = lb.style.background || 'rgba(0,0,0,0.95)', busy = 0;
    function apply(anim) { im.style.transition = anim ? 'transform .26s cubic-bezier(.22,1,.36,1)' : 'none'; im.style.transform = 'translate3d(' + X + 'px,' + Y + 'px,0) scale(' + S + ')'; }
    function sched() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; apply(false); }); }
    function lim() { var w = im.offsetWidth * S, h = im.offsetHeight * S; return { x: Math.max(0, (w - vp.clientWidth) / 2), y: Math.max(0, (h - vp.clientHeight) / 2) }; }
    function clampHard() { var l = lim(); X = Math.max(-l.x, Math.min(l.x, X)); Y = Math.max(-l.y, Math.min(l.y, Y)); }
    function soft(v, l, dv) { var over = v > l ? v - l : (v < -l ? v + l : 0); return v + (over && (over > 0) === (dv > 0) ? -dv * .65 : 0) + 0; }
    function fade(a) { lb.style.background = 'rgba(0,0,0,' + (0.95 * a).toFixed(3) + ')'; }
    function center() { var r = vp.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
    function zoomAt(px, py, ns) { var c = center(); px -= c.x; py -= c.y; ns = Math.max(1, Math.min(MAX, ns)); X = px - (px - X) * (ns / S); Y = py - (py - Y) * (ns / S); S = ns; }
    function reset() { S = 1; X = 0; Y = 0; P.clear(); drag = false; busy = 0; apply(false); lb.style.background = bg; im.style.cursor = 'zoom-in'; }
    function closeNow() { reset(); if (window.tdCloseLightbox) window.tdCloseLightbox(); }
    function mid() { var a = Array.from(P.values()); return { x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2, d: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1 }; }
    vp.addEventListener('pointerdown', function (e) {
      if (busy) return;
      try { vp.setPointerCapture(e.pointerId); } catch (_) {}
      P.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (P.size === 1) { moved = 0; t0 = Date.now(); drag = false; }
      if (P.size === 2) { var m = mid(); prevMid = m; prevDist = m.d; drag = false; }
    });
    vp.addEventListener('pointermove', function (e) {
      var p = P.get(e.pointerId); if (!p) return;
      var dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
      if (P.size >= 2) {
        var m = mid(), ns = Math.max(.8, Math.min(MAX * 1.1, S * (m.d / prevDist))), c = center();
        X = (m.x - c.x) - ((prevMid.x - c.x) - X) * (ns / S); Y = (m.y - c.y) - ((prevMid.y - c.y) - Y) * (ns / S); S = ns; prevMid = m; prevDist = m.d; sched(); return;
      }
      if (S > 1.02) { var l = lim(); X = soft(X + dx, l.x, dx); Y = soft(Y + dy, l.y, dy); sched(); }
      else if (drag || (moved > 10 && Math.abs(Y + dy) > Math.abs(dx))) { drag = true; Y += dy; X += dx * .3; fade(Math.max(.15, 1 - Math.abs(Y) / 420)); sched(); }
    });
    function up(e) {
      if (!P.has(e.pointerId)) return;
      P.delete(e.pointerId);
      if (P.size === 1) { var r = Array.from(P.values())[0]; prevMid = null; return; }
      if (P.size > 0) return;
      var now = Date.now(), isTap = moved < 10 && now - t0 < 300;
      if (isTap) {
        if (now - tap.t < 320 && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 40) { tap.t = 0; if (S > 1.05) { S = 1; X = 0; Y = 0; } else zoomAt(e.clientX, e.clientY, 2.6); clampHard(); apply(true); im.style.cursor = S > 1 ? 'zoom-out' : 'zoom-in'; return; }
        tap = { t: now, x: e.clientX, y: e.clientY }; return;
      }
      if (drag && S <= 1.02) {
        if (Math.abs(Y) > 110) { busy = 1; Y = Y > 0 ? innerHeight : -innerHeight; fade(0); apply(true); setTimeout(closeNow, 220); return; }
        X = 0; Y = 0; fade(1); apply(true); drag = false; return;
      }
      if (S < 1.05) { S = 1; X = 0; Y = 0; } else if (S > MAX) S = MAX;
      clampHard(); apply(true); im.style.cursor = S > 1 ? 'zoom-out' : 'zoom-in';
    }
    vp.addEventListener('pointerup', up); vp.addEventListener('pointercancel', up);
    vp.addEventListener('wheel', function (e) { e.preventDefault(); zoomAt(e.clientX, e.clientY, S * Math.exp(-e.deltaY * .0018)); clampHard(); sched(); }, { passive: false });
    /* عطّل معالجات اللمس القديمة (كانت تتعارض مع onclick و CSS scale) */
    ['touchstart', 'touchmove', 'touchend'].forEach(function (t) { lb.addEventListener(t, function (e) { if (e.target === im || e.target === vp) e.stopPropagation(); }, true); });
    var oOpen = window.tdOpenLightbox;
    window.tdOpenLightbox = function (src) { var r = oOpen ? oOpen.apply(this, arguments) : null; reset(); im.classList.remove('td-zoomed'); return r; };
    var oClose = window.tdCloseLightbox; window.tdCloseLightbox = function () { var r = oClose ? oClose.apply(this, arguments) : null; S = 1; X = 0; Y = 0; lb.style.background = bg; im.style.transform = ''; return r; };
    window.tdToggleLightboxZoom = function () { if (S > 1.05) { S = 1; X = 0; Y = 0; } else { S = 2.6; X = 0; Y = 0; } apply(true); };
    window.__tdLb = { get: function () { return { S: S, X: X, Y: Y }; } };
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init, { once: true }); else init();
})();

/* ===== v212: سرعة فتح المنتج — تسخين الصورة قبل النقر + أولوية صور المعرض + مقاس Cloudinary المناسب للشاشة ===== */
(function () {
  'use strict';
  var d = document, warmed = {};
  var CL = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?![^/]*(?:w_|c_|f_auto|q_auto))(.+)$/;
  function sized(u, w) { try { var m = CL.exec(u || ''); return m ? m[1] + 'f_auto,q_auto:good,w_' + w + ',c_limit/' + m[2] : u; } catch (_) { return u; } }
  function pidOf(el) {
    var a = el.getAttribute('data-pid') || el.getAttribute('data-cat-pid') || el.getAttribute('data-sim-pid'); if (a) return a;
    var m = /openProductModal\('([^']+)'\)/.exec(el.getAttribute('onclick') || ''); return m ? m[1] : '';
  }
  function warm(e) {
    try {
      var c = e.target && e.target.closest && e.target.closest('[data-pid],[data-cat-pid],[data-sim-pid],.pc'); if (!c) return;
      var id = pidOf(c); if (!id || warmed[id]) return; warmed[id] = 1;
      var p = (window.state && window.state.products || []).find(function (x) { return String(x.id) === String(id); }); if (!p) return;
      var u = sized(p.image || (p.images && p.images[0]), 1200); if (!u || /^data:/.test(u)) return;
      var im = new Image(); im.decoding = 'async'; im.src = u; if (im.decode) im.decode().catch(function () {});
    } catch (_) {}
  }
  d.addEventListener('touchstart', warm, { passive: true, capture: true });
  d.addEventListener('pointerdown', warm, { passive: true, capture: true });

  function tuneTrack() {
    var t = d.getElementById('modalGalleryTrack'); if (!t) return;
    var run = function () {
      var im = t.querySelectorAll('img');
      for (var i = 0; i < im.length; i++) {
        var x = im[i]; if (x.__tdq) continue; x.__tdq = 1;
        x.setAttribute('fetchpriority', i === 0 ? 'high' : 'low'); x.decoding = 'async';
        var s = x.getAttribute('src'), n = sized(s, 1200); if (n && n !== s) x.setAttribute('src', n);
      }
    };
    run(); new MutationObserver(run).observe(t, { childList: true });
  }
  /* الزوم يحتاج دقة أعلى: نرفع المقاس عند فتح العارض فقط */
  function hookLb() {
    var o = window.tdOpenLightbox; if (typeof o !== 'function' || o.__tdq) return;
    var f = function (src) { var a = Array.prototype.slice.call(arguments); a[0] = sized(String(src || '').replace(/\/image\/upload\/f_auto,q_auto:good,w_1200,c_limit\//, '/image/upload/'), 2200); return o.apply(this, a); };
    f.__tdq = 1; window.tdOpenLightbox = f;
  }
  function start() { tuneTrack(); setTimeout(hookLb, 0); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})();
