(function(){
  try {
    if (!window.__TRENDAB_SSR_STORE__) {
      var _el = document.getElementById('trendab-ssr-store');
      if (_el && _el.textContent) window.__TRENDAB_SSR_STORE__ = JSON.parse(_el.textContent);
    }
  } catch (_) {}
})();
/* TrendAB Body Init (extracted from index.html for strict CSP v507) */
window.switchAboutTab = function(tab) {
  var t = tab || 'about';
  document.querySelectorAll('#aboutStoreTabs [data-about-tab]').forEach(function(b) {
    var active = b.getAttribute('data-about-tab') === t;
    b.className = active
      ? 'py-2 px-1 rounded-xl text-[11px] font-extrabold transition text-center bg-stone-900 text-white'
      : 'py-2 px-1 rounded-xl text-[11px] font-extrabold transition text-center bg-white text-stone-700 border border-stone-200';
  });
  document.querySelectorAll('#aboutStoreModal [data-about-panel]').forEach(function(p) {
    p.classList.toggle('hidden', p.getAttribute('data-about-panel') !== t);
  });
};
;
(function(){
    var loaded = false, waiters = [];
    function flush(){
      var w = waiters; waiters = [];
      for (var i = 0; i < w.length; i++) { try { w[i](); } catch (_) {} }
    }
    function loadExtras(cb){
      if (typeof cb === 'function') {
        if (loaded && window.__tdExtrasIn) { try { cb(); } catch (_) {} return; }
        waiters.push(cb);
      }
      if (loaded) return;
      loaded = true;
      var s = document.createElement('script');
      s.src = './trendab-extras.js?v=' + (window.TD_VERSION || '609');
      s.defer = true;
      s.onload = function(){ window.__tdExtrasIn = 1; flush(); };
      s.onerror = function(){ loaded = false; waiters = []; };
      document.body.appendChild(s);
    }
    window.tdLoadExtras = loadExtras;

    /* v625: كل أزرار الكاميرا بالصفحة (الرئيسية + صفحة البحث + الأقسام) + المساعد */
    var SEL = '#visualSearchBtn,#headerVisualSearchBtn,#floatingAiBtn,#aiAssistBtn,#openAiAssistBtn,#aiPromptBubble,#tdHomeCamBtn,#tdFsCamBtn,#tdCatsCamBtn,#tdVisualFileInp';
    function ready(){ return typeof window.tdOpenVisualSearch === 'function'; }
    function camOf(e){
      var t = e.target;
      if (!t || typeof t.closest !== 'function') return null;
      return t.closest(SEL);
    }

    /* نبدأ التنزيل من أول لمسة — قبل ما يفتح منتقي الصور */
    function warm(e){ if (camOf(e)) loadExtras(); }
    document.addEventListener('pointerdown', warm, true);
    document.addEventListener('touchstart', warm, true);

    document.addEventListener('click', function(e){
      var el = camOf(e);
      if (!el) return;
      /* زر كاميرا الأقسام ينادي دالة من الملف؛ ننتظره ثم نعيد الضغطة بدل ضغطة ميتة */
      if (el.id === 'tdCatsCamBtn' && !ready() && !el.__tdCamWait) {
        el.__tdCamWait = 1;
        e.preventDefault();
        e.stopPropagation();
        loadExtras(function(){ el.__tdCamWait = 0; try { el.click(); } catch (_) {} });
        return;
      }
      loadExtras();
    }, true);

    /* شبكة أمان: لو اختار صورة قبل ما يوصل الملف، نعيد إطلاق الحدث بعد التحميل */
    document.addEventListener('change', function(e){
      var inp = e.target;
      if (!inp || inp.id !== 'tdVisualFileInp' || ready()) return;
      loadExtras(function(){
        try { if (inp.files && inp.files[0]) inp.dispatchEvent(new Event('change', { bubbles: true })); } catch (_) {}
      });
    }, true);
  })();
