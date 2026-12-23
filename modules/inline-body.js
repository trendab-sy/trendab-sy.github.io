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
    var loaded = false;
    function loadExtras(){
      if(loaded) return; loaded = true;
      var s = document.createElement('script');
      s.src = './trendab-extras.js?v=' + (window.TD_VERSION || '595');
      s.defer = true;
      document.body.appendChild(s);
    }
    window.tdLoadExtras = loadExtras;
    // تحميل عند الحاجة فقط: أول ضغطة على المساعد أو البحث البصري (بدل التحميل بعد 700 مللي ثانية)
    document.addEventListener('click', function(e){
      if(e.target && e.target.closest && e.target.closest('#visualSearchBtn,#headerVisualSearchBtn,#floatingAiBtn,#aiAssistBtn,#openAiAssistBtn,#aiPromptBubble')) loadExtras();
    }, true);
  })();
