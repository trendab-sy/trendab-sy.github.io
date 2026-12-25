/* TrendAB v655 — الصفحات الثابتة: مظهر داكن/فاتح متوافق مع المتجر + فوتر بسيط بهوية المتجر. */
(function () {
  'use strict';
  if (window.__td655pages) return;
  window.__td655pages = 1;

  function applyTheme() {
    var saved = '';
    try { saved = localStorage.getItem('trendab_theme_v1') || ''; } catch (_) {}
    var theme = saved;
    if (theme !== 'dark' && theme !== 'light') {
      var prefersDark = false;
      try { prefersDark = !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches); } catch (_) {}
      theme = prefersDark ? 'dark' : 'light';
    }
    try { document.documentElement.setAttribute('data-theme', theme); } catch (_) {}
    try {
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b0f14' : '#0f766e');
    } catch (_) {}
  }

  function addFooter() {
    if (document.querySelector('.td655-pfoot')) return;
    var wrap = document.querySelector('main.wrap') || document.querySelector('.wrap');
    if (!wrap) return;
    var foot = document.createElement('div');
    foot.className = 'td655-pfoot';
    foot.innerHTML = '© 2026 TrendAB · جميع الحقوق محفوظة — ' +
      '<a href="./">العودة للمتجر</a> · ' +
      '<a href="mailto:Trendab.store.help@outlook.com" dir="ltr">Trendab.store.help@outlook.com</a>';
    wrap.appendChild(foot);
  }

  function unifyBackLabel() {
    var back = document.querySelector('.wrap > .top .back');
    if (back && !String(back.textContent || '').trim()) back.textContent = 'العودة للمتجر';
  }

  function boot() {
    applyTheme();
    addFooter();
    unifyBackLabel();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
