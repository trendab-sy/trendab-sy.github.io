// === DIAGNOSTICS & VITALS (from trendab-diag.js) ===
;!function(){"use strict";var d=document,taps=0,last=0;function safe(f){try{return f()}catch(_){return}}function close(){var m=d.getElementById("tdDiagModal");m&&m.remove()}function open(){close();var data=function(){var base={};try{base="function"==typeof window.tdDiag?window.tdDiag():{}}catch(_){}var n=navigator,c=n.connection||{};return{time:(new Date).toISOString(),app:window.TrendABAndroid&&"function"==typeof window.TrendABAndroid.getAppVersion?"android "+safe((function(){return window.TrendABAndroid.getAppVersion()})):"web",site:base.version||safe((function(){return localStorage.getItem("td_app_ver")})),vitals:base.vitals||{},dcl:base.dcl,load:base.load,dom:base.dom||d.getElementsByTagName("*").length,products:safe((function(){return(window.state&&window.state.products||[]).length})),net:{online:n.onLine,type:c.effectiveType,downlink:c.downlink,rtt:c.rtt,saveData:c.saveData},device:{memGB:n.deviceMemory,cores:n.hardwareConcurrency,screen:screen.width+"x"+screen.height,dpr:window.devicePixelRatio,ua:String(n.userAgent).slice(0,140)},errors:base.errors||[]}}(),json=JSON.stringify(data,null,2),v=data.vitals||{},m=d.createElement("div");m.id="tdDiagModal",m.setAttribute("role","dialog"),m.setAttribute("aria-label","تشخيص التطبيق"),m.innerHTML='<div class="tdg-card"><div class="tdg-head"><b>🔧 تشخيص TrendAB</b><button type="button" class="tdg-x" aria-label="إغلاق">✕</button></div><div class="tdg-grid">'+cell("الإصدار",data.site||"—")+cell("التطبيق",data.app)+cell("LCP",null!=v.lcp?v.lcp+" ms":"—")+cell("CLS",null!=v.cls?v.cls:"—")+cell("TBT",null!=v.tbt?v.tbt+" ms":"—")+cell("DOM",data.dom)+cell("الشبكة",(data.net.type||"—")+(!1===data.net.online?" (غير متصل)":""))+cell("الذاكرة",data.device.memGB?data.device.memGB+" GB":"—")+cell("المنتجات",null!=data.products?data.products:"—")+cell("أخطاء",(data.errors||[]).length)+'</div><pre class="tdg-pre"></pre><div class="tdg-act"><button type="button" class="tdg-copy">نسخ التقرير</button></div></div>',d.body.appendChild(m),m.querySelector(".tdg-pre").textContent=json,m.querySelector(".tdg-x").onclick=close,m.addEventListener("click",(function(e){e.target===m&&close()})),m.querySelector(".tdg-copy").onclick=function(e){var b=e.currentTarget;function done(ok){b.textContent=ok?"✓ تم النسخ — الصقه في واتساب":"تعذّر النسخ: حدّد النص يدوياً"}try{if(navigator.clipboard&&navigator.clipboard.writeText)return void navigator.clipboard.writeText(json).then((function(){done(!0)}),(function(){done(!1)}))}catch(_){}try{var r=d.createRange();r.selectNodeContents(m.querySelector(".tdg-pre"));var s=window.getSelection();s.removeAllRanges(),s.addRange(r),done(d.execCommand&&d.execCommand("copy"))}catch(_){done(!1)}}}function cell(k,v){return'<div class="tdg-c"><span>'+k+"</span><b>"+String(null==v?"—":v).replace(/[<>&]/g,"")+"</b></div>"}d.addEventListener("click",(function(e){if(e.target&&e.target.closest?e.target.closest("header img, #headerBrandName"):null){var now=Date.now();taps=now-last<900?taps+1:1,last=now,taps>=5&&(taps=0,open())}}),!0),window.tdOpenDiag=open}();;

// === SCROLL REVEAL & HAPTICS (from trendab-v211.js) ===
;/* TrendAB — trendab-v211.js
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
    seen[id] = 1;   /* صمام أمان */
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
})();;

// === IMAGE LOAD STATE (from trendab-v212.js) ===
;/* TrendAB v212 — إضافي فقط داخل try/catch. لا يلمس السلة ولا الطلبات ولا Firebase ولا الفهرسة.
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
  function sized(u, w) { try { var m = CL.exec(u || ''); return m ? m[1] + 'f_auto,q_auto:eco,w_' + w + ',c_limit/' + m[2] : u; } catch (_) { return u; } }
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
    var f = function (src) { var a = Array.prototype.slice.call(arguments); a[0] = sized(String(src || '').replace(/\/image\/upload\/f_auto,q_auto:eco,w_720,c_limit\//, '/image/upload/'), 1080); return o.apply(this, a); };
    f.__tdq = 1; window.tdOpenLightbox = f;
  }
  function start() { tuneTrack(); setTimeout(hookLb, 0); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})();;

// === GALLERY SLIDE WRAPPERS (from trendab-v214.js) ===
;(function () {
  'use strict';
  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol) && !window.TrendABAndroid) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js?v=292', { updateViaCache: 'none' }).catch(function () {});
    });
  }

  function bindShimmerImg(img) {
    if (!img || img.dataset.tdShim) return;
    if (/logo|icon|td-rail-img/i.test((img.alt || '') + ' ' + (img.className || ''))) return;
    if (img.closest && img.closest('#tdCatRail, #circularStoryRow, #tdAllCatsPage, #categoriesGridSection, .td-rail-ico, .td-allcat-imgwrap')) return;
    var host = img.parentElement;
    if (!host) return;
    img.dataset.tdShim = '1';
    if (img.complete && img.naturalWidth > 0) return;
    img.classList.add('td-wait-img');
    host.classList.add('td-shimmer-host');
    var done = function () { host.classList.add('td-img-ready'); };
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
    setTimeout(done, 4000);
  }

  function wrapModalSlides() {
    var track = document.getElementById('modalGalleryTrack');
    if (!track) return;
    var directImgs = track.querySelectorAll(':scope > img');
    for (var i = 0; i < directImgs.length; i++) {
      var im = directImgs[i];
      im.setAttribute('loading', 'eager');
      im.setAttribute('decoding', 'async');
      var wrap = document.createElement('div');
      wrap.className = 'td-slide-wrap';
      track.insertBefore(wrap, im);
      wrap.appendChild(im);
      delete im.dataset.tdShim;
      bindShimmerImg(im);
    }
  }

  function scanImages(root) {
    var list = (root || document).querySelectorAll('main img, .pc img, #modalGalleryTrack img, #productModal img');
    for (var i = 0; i < list.length; i++) {
      var im = list[i];
      if (!im.getAttribute('decoding')) im.setAttribute('decoding', 'async');
      if (i < 4) {
        if (!im.getAttribute('fetchpriority')) im.setAttribute('fetchpriority', 'high');
      } else if (!im.getAttribute('loading')) {
        im.setAttribute('loading', 'lazy');
      }
      bindShimmerImg(im);
    }
  }

  function stepRange(which, dir) {
    var minEl = document.getElementById('tfdMinRange');
    var maxEl = document.getElementById('tfdMaxRange');
    if (!minEl || !maxEl) return;
    var maxLim = Number(maxEl.max || 100);
    var step = Math.max(1, Math.round(maxLim / 40));
    var lo = Number(minEl.value || 0);
    var hi = Number(maxEl.value || maxLim);
    if (which === 'min') {
      lo = Math.max(0, Math.min(hi, lo + dir * step));
      minEl.value = String(lo);
      minEl.dispatchEvent(new Event('input', { bubbles: true }));
    } else {
      hi = Math.min(maxLim, Math.max(lo, hi + dir * step));
      maxEl.value = String(hi);
      maxEl.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }

  function injectPriceSteppers() {
    var bounds = document.getElementById('tfdBoundMin');
    if (!bounds || !bounds.parentElement) return;
    var sec = bounds.parentElement.parentElement;
    if (!sec || sec.querySelector('.td-price-steppers')) return;
    var row = document.createElement('div');
    row.className = 'td-price-steppers';
    row.innerHTML =
      '<div class="td-step-box"><button type="button" class="td-step-btn" data-td-step="min:-1" aria-label="إنقاص الأدنى">−</button><span>الأدنى</span><button type="button" class="td-step-btn" data-td-step="min:1" aria-label="زيادة الأدنى">+</button></div>' +
      '<div class="td-step-box"><button type="button" class="td-step-btn" data-td-step="max:-1" aria-label="إنقاص الأقصى">−</button><span>الأقصى</span><button type="button" class="td-step-btn" data-td-step="max:1" aria-label="زيادة الأقصى">+</button></div>';
    row.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-td-step]');
      if (!btn) return;
      var parts = btn.getAttribute('data-td-step').split(':');
      stepRange(parts[0], Number(parts[1]));
    });
    sec.appendChild(row);
  }

  var mo = new MutationObserver(function () {
    wrapModalSlides();
    scanImages(document);
    injectPriceSteppers();
  });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      scanImages(document);
      injectPriceSteppers();
      mo.observe(document.body, { childList: true, subtree: true });
    });
  } else {
    wrapModalSlides();
    scanImages(document);
    injectPriceSteppers();
    mo.observe(document.body, { childList: true, subtree: true });
  }
})();;


// === v234: Product Detail Pro Layout & Offline Empty Card ===
;(function () {
  'use strict';
  var d = document;
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function buildSpecRows(p) {
    var rows = [], seen = {};
    function addRow(k, v) {
      k = String(k || '').trim();
      v = String(v || '').trim();
      if (!k || !v || seen[k]) return;
      seen[k] = 1;
      rows.push([k, v]);
    }
    var rawSpecs = String(p.specs || '').split(/\n|\|/).map(function (s) { return s.trim(); }).filter(Boolean);
    rawSpecs.forEach(function (line) {
      var idx = line.search(/[:：]/);
      if (idx > 0 && idx <= 32) addRow(line.slice(0, idx), line.slice(idx + 1));
      else addRow('ميزة', line);
    });
    var descLines = String(p.desc || '').split(/\n|\|/).map(function (s) { return s.trim(); }).filter(Boolean);
    descLines.forEach(function (line) {
      var idx = line.search(/[:：]/);
      if (idx > 0 && idx <= 26) addRow(line.slice(0, idx), line.slice(idx + 1));
    });
    if (p.brand) addRow('الماركة', p.brand);
    if (p.category) addRow('الفئة', p.subCategory && p.subCategory !== p.category ? (p.category + ' — ' + p.subCategory) : p.category);
    var code = '';
    try { code = typeof window.getProductCode === 'function' ? window.getProductCode(p) : (p.code || p.id || ''); } catch (_) { code = p.code || p.id || ''; }
    if (code) addRow('الرمز', code);
    addRow('الأصل', p.origin === 'global' ? 'عالمي مستورد' : 'محلي جاهز للشحن');
    if (Array.isArray(p.colors) && p.colors.length) addRow('الألوان', p.colors.join('، '));
    else if (typeof p.colors === 'string' && p.colors.trim()) addRow('الألوان', p.colors.trim());
    if (Array.isArray(p.sizes) && p.sizes.length) addRow('المقاسات', p.sizes.join('، '));
    return rows;
  }

  window.__tdBuildSpecRows = buildSpecRows;

  function enhanceModalForProduct(p) {
    if (!p) return;
    // 1) Stock Badge
    var priceWrap = d.getElementById('modalPricePrimary');
    if (priceWrap && priceWrap.parentElement) {
      var badge = d.getElementById('tdModalStockBadge');
      if (!badge) {
        badge = d.createElement('div');
        badge.id = 'tdModalStockBadge';
        priceWrap.parentElement.appendChild(badge);
      }
      var inStock = p.inStock !== false;
      badge.className = 'td-stock-badge ' + (inStock ? 'in' : 'out');
      badge.innerHTML = inStock ? '✓ متوفر' : '✕ غير متوفر';
    }

    // 2) Clean 3-row TrendAB Trust & Delivery Rows (no breadcrumbs)
    var oldCrumbs = d.getElementById('tdModalBreadcrumbs');
    if (oldCrumbs) oldCrumbs.remove();
    var trustEl = d.getElementById('modalTrustStrip');
    if (trustEl && trustEl.parentElement) {
      var govEl = d.getElementById('govSelect');
      var govName = govEl && govEl.value ? govEl.value : 'محافظتك';
      var etaTxt = (typeof window.tdGetLiveDeliveryEta === 'function' ? window.tdGetLiveDeliveryEta() : '3–5 أيام');
      var isGlobal = (p.origin || 'local') === 'global';
      trustEl.className = 'td-trust-rows';
      trustEl.removeAttribute('style');
      trustEl.innerHTML =
        '<div class="td-trust-row"><span class="td-tr-ico">🚚</span><span><b>التوصيل إلى ' + esc(govName) + ':</b> ' + (isGlobal ? 'طلب عالمي مستورد' : esc(etaTxt) + ' حسب شركة الشحن') + '</span></div>' +
        '<div class="td-trust-row"><span class="td-tr-ico">🛡️</span><span>فحص وجودة مضمونة مع متابعة مباشرة مع الإدارة</span></div>' +
        '<div class="td-trust-row"><span class="td-tr-ico">💳</span><span>دفع آمن ومرن بالليرة السورية أو الدولار</span></div>';

      // 3) Buy Perks Card — Electronics / Smartwatches ONLY
      var isElec = (function (prod) {
        var cat = String((prod.category || '') + ' ' + (prod.subCategory || '')).toLowerCase();
        var nm = String(prod.name || '').toLowerCase();
        var techCat = /إلكترون|الكترون|ساعات|ساعة|سماعات|أجهزة|اجهزة|موبايل|تقنية|electronics|tech|gadgets|smartwatch/.test(cat);
        var techName = /ساعة ذكية|سماعة|ايربودز|شاحن|باور بانك|سبيكر|smartwatch|smart watch|earbuds|airpods|btalk|tws|power\s*bank|bluetooth/.test(nm);
        var fashionCat = /نسائي|رجالي|أطفال|اطفال|بيجاما|فستان|عباية|جاكيت|بنطلون|بلوز|طقم|حذاء|أحذية|حقيبة|شنطة/.test(cat);
        return techCat || (!fashionCat && techName);
      })(p);

      var perks = d.getElementById('tdModalBuyPerks');
      if (isElec) {
        if (!perks) {
          perks = d.createElement('div');
          perks.id = 'tdModalBuyPerks';
          perks.className = 'td-buy-perks';
          perks.innerHTML =
            '<div class="td-buy-perks-title">مميزات الشراء</div>' +
            '<div class="td-buy-perks-list">' +
              '<div class="td-perk-row"><span class="td-perk-ico" style="background:#fff7ed;color:#ea580c;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></span><span>توصيل سريع لجميع المحافظات (3–4 أيام)</span></div>' +
              '<div class="td-perk-row"><span class="td-perk-ico" style="background:#ecfdf5;color:#059669;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/></svg></span><span>دفع آمن ومرن (شام كاش أو واتساب)</span></div>' +
              '<div class="td-perk-row"><span class="td-perk-ico" style="background:#fefce8;color:#ca8a04;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span><span>مختار ومضمون من متجر TrendAB</span></div>' +
            '</div>';
          if (descEl && descEl.parentElement) descEl.parentElement.insertBefore(perks, descEl);
        }
        perks.style.display = '';
      } else if (perks) {
        perks.style.display = 'none';
      }
    }

    // 4) Striped Specs Table — Electronics / Smartwatches ONLY
    var specsBox = d.getElementById('modalSpecsBox');
    var specsList = d.getElementById('modalSpecsList');
    if (specsBox && specsList) {
      var isElecSpecs = (function (prod) {
        var cat = String((prod.category || '') + ' ' + (prod.subCategory || '')).toLowerCase();
        var nm = String(prod.name || '').toLowerCase();
        var techCat = /إلكترون|الكترون|ساعات|ساعة|سماعات|أجهزة|اجهزة|موبايل|تقنية|electronics|tech|gadgets|smartwatch/.test(cat);
        var techName = /ساعة ذكية|سماعة|ايربودز|شاحن|باور بانك|سبيكر|smartwatch|smart watch|earbuds|airpods|btalk|tws|power\s*bank|bluetooth/.test(nm);
        var fashionCat = /نسائي|رجالي|أطفال|اطفال|بيجاما|فستان|عباية|جاكيت|بنطلون|بلوز|طقم|حذاء|أحذية|حقيبة|شنطة/.test(cat);
        return techCat || (!fashionCat && techName);
      })(p);
      if (isElecSpecs) {
        var rows = buildSpecRows(p);
        if (rows.length) {
          specsBox.classList.remove('hidden');
          specsBox.style.display = '';
          specsList.innerHTML = '<li style="list-style:none;padding:0;margin:0;"><table class="td-specs-table"><tbody>' +
            rows.map(function (r) {
              return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>';
            }).join('') +
            '</tbody></table></li>';
        }
      } else {
        specsBox.classList.add('hidden');
        specsBox.style.display = 'none';
      }
    }
  }

  function hookProductModal() {
    if (typeof window.openProductModal !== 'function' || window.__tdV234ModalHook) return;
    window.__tdV234ModalHook = 1;
    var orig = window.openProductModal;
    window.openProductModal = function (id) {
      var res = orig.apply(this, arguments);
      try {
        var prods = window.state && Array.isArray(window.state.products) ? window.state.products : [];
        var p = prods.find(function (x) { return String(x.id) === String(id); });
        if (p) enhanceModalForProduct(p);
      } catch (_) {}
      return res;
    };
  }
  hookProductModal();
  setTimeout(hookProductModal, 600);
  setTimeout(hookProductModal, 1800);

  // 5) Offline Empty State on #productGrid
  function syncEmptyOfflineState() {
    var grid = d.getElementById('productGrid');
    if (!grid) return;
    var prods = window.state && Array.isArray(window.state.products) ? window.state.products : [];
    var existing = d.getElementById('tdOfflineEmptyCard');
    var isOfflineEmpty = (navigator.onLine === false) && !prods.length;
    if (isOfflineEmpty) {
      if (!existing) {
        var card = d.createElement('div');
        card.id = 'tdOfflineEmptyCard';
        card.innerHTML =
          '<div class="td-off-ico"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg></div>' +
          '<h4>لا يوجد اتصال بالإنترنت</h4>' +
          '<p>تحقق من اتصال الشبكة ثم اضغط إعادة المحاولة</p>' +
          '<button type="button" id="tdOfflineRetryBtn">إعادة المحاولة</button>';
        grid.innerHTML = '';
        grid.appendChild(card);
        var rb = d.getElementById('tdOfflineRetryBtn');
        if (rb) rb.onclick = function () { location.reload(); };
      }
    } else if (existing && prods.length) {
      existing.remove();
    }
  }
  window.addEventListener('offline', syncEmptyOfflineState);
  window.addEventListener('online', syncEmptyOfflineState);
  setTimeout(syncEmptyOfflineState, 1600);
  setInterval(syncEmptyOfflineState, 3500);
})();


// === v239: DiGiShi-Inspired Curated Horizontal Rails & Crisp Trust Strip ===
;(function () {
  'use strict';
  var d = document;
  function esc(s) {
    return 'function' == typeof window.__esc ? window.__esc(s) : String(null == s ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function upgradeTrustBar() {
    var tb = d.getElementById('temuTrustBar');
    if (!tb || tb.dataset.tdV239 === '1') return;
    tb.dataset.tdV239 = '1';
    tb.innerHTML =
      '<div class="td-tb-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg><span>جودة مكفولة</span></div>' +
      '<div class="td-tb-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg><span id="tdTbDeliveryText">' + esc(typeof window.tdGetLiveDeliveryEta === 'function' ? window.tdGetLiveDeliveryEta() : 'توصيل 3–4 أيام') + '</span></div>' +
      '<div class="td-tb-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/></svg><span>دفع آمن ومرن</span></div>';
  }

  function priceHtml(p) {
    var disc = Number(p.discount || 0);
    var base = Number(null != p.priceUsd ? p.priceUsd : (p.price || 0));
    var fin = disc > 0 ? base * (1 - disc / 100) : base;
    try {
      if ('function' == typeof window.getDisplayPrice) {
        var dp = window.getDisplayPrice(fin, p);
        var oldDp = disc > 0 ? window.getDisplayPrice(base, p) : null;
        return '<div class="td-mini-price">' + esc(dp.primary) + (oldDp ? '<span class="td-mini-old">' + esc(oldDp.primary) + '</span>' : '') + '</div>';
      }
    } catch (_) {}
    return '<div class="td-mini-price">$' + fin.toFixed(2) + '</div>';
  }

  function cardHtml(p) {
    var img = 'function' == typeof window.tdThumbUrl ? window.tdThumbUrl(p.image || '') : (p.image || '');
    var disc = Number(p.discount || 0);
    return '<article class="td-mini-card" data-mini-pid="' + esc(p.id) + '">' +
      '<div class="td-mini-img">' +
        '<img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async" />' +
        (disc > 0 ? '<span class="td-mini-disc">-' + Math.round(disc) + '%</span>' : '') +
      '</div>' +
      '<div class="td-mini-body">' +
        '<div class="td-mini-title">' + esc(p.name) + '</div>' +
        '<div class="td-mini-foot">' +
          priceHtml(p) +
        '</div>' +
      '</div>' +
    '</article>';
  }

  var _lastRailSig = '';
  function buildCuratedRails() {
    var st = window.state;
    if (!st || !Array.isArray(st.products) || !st.products.length) return;
    var isHome = (!window.activeCategory || window.activeCategory === 'الكل') && !window.searchQuery && !window.wishlistFilterActive;
    var wrap = d.getElementById('tdCuratedRails');
    if (!isHome) {
      if (wrap) wrap.style.display = 'none';
      return;
    }
    var anchor = d.getElementById('temuTrustBar');
    if (!anchor || !anchor.parentNode) return;
    if (!wrap) {
      wrap = d.createElement('div');
      wrap.id = 'tdCuratedRails';
      wrap.className = 'td-curated-rails';
      anchor.insertAdjacentElement('afterend', wrap);
      wrap.addEventListener('click', function (e) {
        var addBtn = e.target.closest && e.target.closest('[data-mini-add]');
        if (addBtn) {
          e.stopPropagation();
          var pid = addBtn.getAttribute('data-mini-add');
          var prod = (window.state.products || []).find(function (x) { return String(x.id) === String(pid); });
          if (prod && typeof window.addToCart === 'function') window.addToCart(prod);
          return;
        }
        var card = e.target.closest && e.target.closest('[data-mini-pid]');
        if (card && typeof window.openProductModal === 'function') {
          window.openProductModal(card.getAttribute('data-mini-pid'));
          return;
        }
        var allBtn = e.target.closest && e.target.closest('[data-rail-go]');
        if (allBtn) {
          var go = allBtn.getAttribute('data-rail-go');
          if (go === 'deals' || go === 'newest') {
            if (typeof window._applyQuickChip === 'function') window._applyQuickChip(go);
          } else if (typeof window._applySheinCatTab === 'function') {
            window._applySheinCatTab(go);
          }
        }
      });
    }
    wrap.style.display = 'flex';
    var inStock = st.products.filter(function (p) { return p && p.inStock !== false; });
    var sig = inStock.length + ':' + (st.currency || 'SYP');
    if (sig === _lastRailSig) return;
    _lastRailSig = sig;

    var deals = inStock.filter(function (p) { return Number(p.discount || 0) > 0; }).slice(0, 10);
    var sections = [];
    if (deals.length >= 2) {
      sections.push({ title: '🔥 عروض وتخفيضات اليوم', go: 'deals', items: deals });
      var noonSec = d.getElementById('noonDealsSection');
      if (noonSec) noonSec.classList.add('hidden');
    }

    wrap.innerHTML = sections.map(function (sec) {
      return '<section class="td-rail-sec">' +
        '<div class="td-rail-hdr"><h3>' + sec.title + '</h3><button type="button" class="td-rail-all" data-rail-go="' + esc(sec.go) + '">عرض الكل ‹</button></div>' +
        '<div class="td-rail-track">' + sec.items.map(cardHtml).join('') + '</div>' +
      '</section>';
    }).join('');
  }

  function tick() {
    try { upgradeTrustBar(); } catch (_) {}
    try { buildCuratedRails(); } catch (_) {}
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', tick, { once: true });
  else tick();
  setTimeout(tick, 900);
  setInterval(tick, 2200);
})();

;(function () {
  var peekTimer = 0, rafPending = false;
  function setPeek(on) {
    var els = document.querySelectorAll('#floatingAiWrap, .floating-wa-btn, #floatingWaBtn');
    for (var i = 0; i < els.length; i++) {
      els[i].classList.toggle('td-scroll-peek', !!on);
    }
  }
  window.addEventListener('scroll', function () {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(function () {
        rafPending = false;
        setPeek(true);
      });
    }
    clearTimeout(peekTimer);
    peekTimer = setTimeout(function () { setPeek(false); }, 650);
  }, { passive: true });
})();
