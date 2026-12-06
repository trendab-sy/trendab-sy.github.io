/* TrendAB — store-v5.js (v171)
   طبقة استقرار ووصولية وتشخيص. إضافية بالكامل: لا تعدّل الطلبات ولا السلة ولا المزامنة ولا قواعد Firebase.
   كل جزء داخل try/catch؛ فشل أي جزء لا يؤثر على المتجر. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (_) {} return null; }
  var idle = window.requestIdleCallback ? function (f) { window.requestIdleCallback(f, { timeout: 1500 }); } : function (f) { setTimeout(f, 300); };

  /* ---------- 1) سجل أخطاء خفيف + تشخيص (للدعم الفني): window.tdDiag() ---------- */
  var diag = { errors: [], vitals: {}, started: Date.now() };
  try { diag.errors = JSON.parse(ls('td_err_log_v1') || '[]'); } catch (_) { diag.errors = []; }
  function logErr(msg, src, line) {
    try {
      diag.errors.unshift({ t: new Date().toISOString(), m: String(msg || '').slice(0, 160), s: String(src || '').split('/').pop().slice(0, 40), l: line || 0 });
      diag.errors = diag.errors.slice(0, 25); ls('td_err_log_v1', JSON.stringify(diag.errors));
    } catch (_) {}
  }
  window.addEventListener('error', function (e) { logErr(e && e.message, e && e.filename, e && e.lineno); });
  window.addEventListener('unhandledrejection', function (e) { logErr('promise: ' + (e && e.reason && (e.reason.message || e.reason)), '', 0); });
  try {
    new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { diag.vitals.lcp = Math.round(e.startTime); }); }).observe({ type: 'largest-contentful-paint', buffered: true });
    var cls = 0;
    new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { if (!e.hadRecentInput) cls += e.value; }); diag.vitals.cls = Math.round(cls * 1000) / 1000; }).observe({ type: 'layout-shift', buffered: true });
    var tbt = 0;
    new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { tbt += Math.max(0, e.duration - 50); }); diag.vitals.tbt = Math.round(tbt); }).observe({ type: 'longtask', buffered: true });
  } catch (_) {}
  window.tdDiag = function () {
    var n = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
    return { version: ls('td_app_ver'), vitals: diag.vitals, dcl: Math.round(n.domContentLoadedEventEnd || 0), load: Math.round(n.loadEventEnd || 0), dom: d.getElementsByTagName('*').length, errors: diag.errors };
  };

  /* ---------- 2) شريط حالة الاتصال ---------- */
  (function connectivity() {
    var bar = null, hideT = 0;
    function ensure() {
      if (bar) return bar;
      bar = d.createElement('div'); bar.id = 'tdNetBar'; bar.setAttribute('role', 'status'); bar.setAttribute('aria-live', 'polite');
      d.body.appendChild(bar); return bar;
    }
    function show(msg, cls, ms) {
      var b = ensure(); b.className = 'show ' + cls; b.textContent = msg;
      clearTimeout(hideT); if (ms) hideT = setTimeout(function () { b.className = ''; }, ms);
    }
    window.addEventListener('offline', function () { show('📡 لا يوجد اتصال — بيانات محفوظة', 'off', 0); });
    window.addEventListener('online', function () { show('✓ عاد الاتصال', 'on', 2200); });
    if (navigator.onLine === false) setTimeout(function () { show('📡 لا يوجد اتصال — بيانات محفوظة', 'off', 0); }, 800);
  })();

  /* ---------- 3) وصولية: أسماء للأزرار الأيقونية + alt للصور ---------- */
  var NAMES = { '✕': 'إغلاق', '×': 'إغلاق', '✖': 'إغلاق', '↑': 'العودة للأعلى', '♥': 'المفضلة', '♡': 'المفضلة', '‹': 'السابق', '›': 'التالي', '+': 'زيادة', '−': 'إنقاص', '-': 'إنقاص' };
  var ICON_NAMES = { x: 'إغلاق', 'shopping-bag': 'السلة', 'shopping-cart': 'السلة', heart: 'المفضلة', search: 'بحث', menu: 'القائمة', bell: 'الإشعارات', camera: 'بحث بالصورة', 'arrow-up': 'العودة للأعلى', trash: 'حذف', 'trash-2': 'حذف', plus: 'زيادة', minus: 'إنقاص', share: 'مشاركة', 'share-2': 'مشاركة', 'chevron-down': 'توسيع', 'chevron-left': 'السابق', 'chevron-right': 'التالي', user: 'حسابي', 'message-circle': 'الدردشة' };
  function fixA11y() {
    try {
      Array.prototype.forEach.call(d.querySelectorAll('img:not([alt])'), function (im) { im.setAttribute('alt', ''); });
      Array.prototype.forEach.call(d.querySelectorAll('button:not([aria-label]), a[role="button"]:not([aria-label])'), function (b) {
        if (b.getAttribute('title')) { b.setAttribute('aria-label', b.getAttribute('title')); return; }
        var t = (b.textContent || '').replace(/\s+/g, ' ').trim();
        if (t && !NAMES[t]) return;                       // له نص مقروء
        var name = NAMES[t];
        if (!name) { var ic = b.querySelector('[data-lucide]'); if (ic) name = ICON_NAMES[ic.getAttribute('data-lucide')]; }
        if (name) b.setAttribute('aria-label', name);
      });
      Array.prototype.forEach.call(d.querySelectorAll('input:not([aria-label]):not([type="hidden"])'), function (i) {
        var ph = i.getAttribute('placeholder'); if (ph && !i.id) return; if (ph) i.setAttribute('aria-label', ph);
      });
    } catch (_) {}
  }
  var pending = false;
  function scheduleA11y() { if (pending) return; pending = true; idle(function () { pending = false; fixA11y(); }); }
  try { new MutationObserver(scheduleA11y).observe(d.body, { childList: true, subtree: true }); } catch (_) {}
  scheduleA11y();

  /* ---------- 4) صور: تحميل كسول وفك ترميز غير متزامن لأي صورة بلا إعداد ---------- */
  function tuneImages() {
    try {
      var grid = d.getElementById('productGrid'); var i = 0;
      Array.prototype.forEach.call(d.querySelectorAll('img:not([data-td5])'), function (im) {
        im.setAttribute('data-td5', '1');
        if (!im.hasAttribute('decoding')) im.setAttribute('decoding', 'async');
        if (!im.hasAttribute('loading') && !(grid && i++ < 4 && grid.contains(im))) im.setAttribute('loading', 'lazy');
      });
    } catch (_) {}
  }
  var pend2 = false;
  function scheduleImg() { if (pend2) return; pend2 = true; idle(function () { pend2 = false; tuneImages(); }); }
  try { new MutationObserver(scheduleImg).observe(d.body, { childList: true, subtree: true }); } catch (_) {}
  scheduleImg();


  /* ---------- 4) هيكل تحميل سريع + دليل الطلب البسيط للزبون السوري ---------- */
  (function bootSkeletonAndGuide() {
    try {
      var grid = d.getElementById('productGrid');
      if (grid && !grid.children.length) {
        var skel = '<div id="tdBootSkeleton" style="display:contents;">' +
          [1,2,3,4].map(function() {
            return '<div class="td-skel-card"><div class="td-skel-img"></div><div class="td-skel-line" style="width:72%;"></div><div class="td-skel-line" style="width:45%;"></div></div>';
          }).join('') + '</div>';
        grid.innerHTML = skel;
        setTimeout(function() { var s = d.getElementById('tdBootSkeleton'); if (s && grid.children.length > 1) s.remove(); }, 6000);
      }

      window.openTrustGuide = function() {
        var m = d.getElementById('tdTrustGuideModal');
        if (!m) {
          m = d.createElement('div');
          m.id = 'tdTrustGuideModal';
          m.setAttribute('dir', 'rtl');
          m.style.cssText = 'position:fixed;inset:0;z-index:9995;display:flex;align-items:flex-end;justify-content:center;background:rgba(15,23,42,0.52);';
          m.innerHTML =
            '<div style="width:100%;max-width:460px;background:#ffffff;border-radius:22px 22px 0 0;padding:18px 18px 24px;box-shadow:0 -8px 30px rgba(0,0,0,0.2);" onclick="event.stopPropagation()">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">' +
                '<div style="font-size:15px;font-weight:900;color:#0f766e;">🛡️ كيف تطلب من TrendAB بكل سهولة؟</div>' +
                '<button type="button" onclick="document.getElementById(\'tdTrustGuideModal\').style.display=\'none\'" style="width:32px;height:32px;border-radius:50%;border:0;background:#f1f5f9;color:#0f172a;font-weight:900;cursor:pointer;">✕</button>' +
              '</div>' +
              '<div style="display:flex;flex-direction:column;gap:10px;font-size:12.5px;color:#334155;line-height:1.6;">' +
                '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;"><b style="color:#0f172a;">1. اختر ما يعجبك بدون تسجيل حساب:</b> تصفح الأقسام، اختر اللون أو المقاس المتوفر وأضف للسلة فوراً.</div>' +
                '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;"><b style="color:#0f172a;">2. معلومات بسيطة فقط:</b> اكتب اسمك، رقم هاتفك، ومحافظتك لإرسال الطلب وتأكيده معك مباشرة.</div>' +
                '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;"><b style="color:#0f172a;">3. توصيل ومتابعة واضحة:</b> تصل الشحنة خلال 3–4 أيام للمحافظات السورية حسب شركة الشحن، وتتابع حالتها من قسم «طلباتي».</div>' +
              '</div>' +
              '<button type="button" onclick="document.getElementById(\'tdTrustGuideModal\').style.display=\'none\'" style="margin-top:14px;width:100%;padding:11px;border-radius:14px;border:0;background:#0f766e;color:#fff;font-size:13px;font-weight:900;cursor:pointer;">فهمت، متابعة التسوق</button>' +
            '</div>';
          m.onclick = function() { m.style.display = 'none'; };
          d.body.appendChild(m);
        } else {
          m.style.display = 'flex';
        }
      };

      d.addEventListener('DOMContentLoaded', function() {
        var tb = d.getElementById('temuTrustBar');
        if (tb) { tb.style.cursor = 'pointer'; tb.title = 'اضغط لمعرفة طريقة الطلب والتوصيل'; tb.addEventListener('click', window.openTrustGuide); }
      });
    } catch (_) {}
  })();

})();
