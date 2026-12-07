/* TrendAB — trendab-diag.js (v184)
   شاشة تشخيص للدعم الفني: اضغط 5 مرات متتابعة على شعار المتجر في الأعلى فتظهر معلومات الجهاز وسرعة الصفحة وآخر الأخطاء.
   للقراءة فقط: لا تعدّل أي بيانات ولا تتصل بأي خادم. إضافية بالكامل. */
(function () {
  'use strict';
  var d = document, taps = 0, last = 0;
  function info() {
    var base = {};
    try { base = (typeof window.tdDiag === 'function') ? window.tdDiag() : {}; } catch (_) {}
    var n = navigator, c = n.connection || {};
    return {
      time: new Date().toISOString(),
      app: (window.TrendABAndroid && typeof window.TrendABAndroid.getAppVersion === 'function') ? ('android ' + safe(function () { return window.TrendABAndroid.getAppVersion(); })) : 'web',
      site: base.version || safe(function () { return localStorage.getItem('td_app_ver'); }),
      vitals: base.vitals || {}, dcl: base.dcl, load: base.load, dom: base.dom || d.getElementsByTagName('*').length,
      products: safe(function () { return (window.state && window.state.products || []).length; }),
      net: { online: n.onLine, type: c.effectiveType, downlink: c.downlink, rtt: c.rtt, saveData: c.saveData },
      device: { memGB: n.deviceMemory, cores: n.hardwareConcurrency, screen: screen.width + 'x' + screen.height, dpr: window.devicePixelRatio, ua: String(n.userAgent).slice(0, 140) },
      errors: base.errors || []
    };
  }
  function safe(f) { try { return f(); } catch (_) { return undefined; } }
  function close() { var m = d.getElementById('tdDiagModal'); if (m) m.remove(); }
  function open() {
    close();
    var data = info(), json = JSON.stringify(data, null, 2);
    var v = data.vitals || {};
    var m = d.createElement('div'); m.id = 'tdDiagModal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', 'تشخيص التطبيق');
    m.innerHTML = '<div class="tdg-card"><div class="tdg-head"><b>🔧 تشخيص TrendAB</b><button type="button" class="tdg-x" aria-label="إغلاق">✕</button></div>' +
      '<div class="tdg-grid">' +
      cell('الإصدار', data.site || '—') + cell('التطبيق', data.app) +
      cell('LCP', v.lcp != null ? v.lcp + ' ms' : '—') + cell('CLS', v.cls != null ? v.cls : '—') +
      cell('TBT', v.tbt != null ? v.tbt + ' ms' : '—') + cell('DOM', data.dom) +
      cell('الشبكة', (data.net.type || '—') + (data.net.online === false ? ' (غير متصل)' : '')) + cell('الذاكرة', data.device.memGB ? data.device.memGB + ' GB' : '—') +
      cell('المنتجات', data.products != null ? data.products : '—') + cell('أخطاء', (data.errors || []).length) +
      '</div><pre class="tdg-pre"></pre><div class="tdg-act"><button type="button" class="tdg-copy">نسخ التقرير</button></div></div>';
    d.body.appendChild(m);
    m.querySelector('.tdg-pre').textContent = json;
    m.querySelector('.tdg-x').onclick = close;
    m.addEventListener('click', function (e) { if (e.target === m) close(); });
    m.querySelector('.tdg-copy').onclick = function (e) {
      var b = e.currentTarget;
      function done(ok) { b.textContent = ok ? '✓ تم النسخ — الصقه في واتساب' : 'تعذّر النسخ: حدّد النص يدوياً'; }
      try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(json).then(function () { done(true); }, function () { done(false); }); return; } } catch (_) {}
      try { var r = d.createRange(); r.selectNodeContents(m.querySelector('.tdg-pre')); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); done(d.execCommand && d.execCommand('copy')); } catch (_) { done(false); }
    };
  }
  function cell(k, v) { return '<div class="tdg-c"><span>' + k + '</span><b>' + String(v == null ? '—' : v).replace(/[<>&]/g, '') + '</b></div>'; }

  d.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('header img, #headerBrandName') : null;
    if (!t) return;
    var now = Date.now();
    taps = (now - last < 900) ? taps + 1 : 1; last = now;
    if (taps >= 5) { taps = 0; open(); }
  }, true);
  window.tdOpenDiag = open;
})();
