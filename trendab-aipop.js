/* TrendAB — trendab-aipop.js (v209)
   نوافذ منبثقة تظهر «من» زر المساعد الذكي (أساعدك؟ / تخفيضات / عروض ...) دون أن يتحرك الزر نهائياً.
   - الفقاعة عنصر مستقل position:absolute داخل غلاف الزر، فلا تؤثر في تخطيط الصفحة ولا في موضع الزر.
   - موضع الزر مثبّت بقاعدة واحدة نهائية (كان فيه عدة قواعد متضاربة).
   - الفقاعة القديمة (#aiPromptBubble) تُخفى بالـCSS فقط ولا يُحذف أي كود قديم.
   إضافية بالكامل، داخل try/catch، ولا تمسّ الطلبات أو السلة أو المزامنة. */
(function () {
  'use strict';
  var PHRASES = ['أساعدك؟ ✨', 'منتجات جديدة 🆕', 'التخفيضات 🏷️', 'عروض اليوم 🔥', 'أرخص المنتجات 💎', 'اقترح لي إطلالة 👗'];
  var SHOW_MS = 4500, GAP_MS = 6500, FIRST_MS = 2200;
  var idx = 0, pop = null, tShow = 0, tHide = 0, visible = false;

  function injectCss() {
    if (document.getElementById('tdAiPopCss')) return;
    var s = document.createElement('style'); s.id = 'tdAiPopCss';
    s.textContent =
      /* الغلاف = الزر فقط؛ موضع ثابت لا يتأثر بأي فقاعة */
      'html body #floatingAiWrap{position:fixed!important;left:10px!important;bottom:calc(104px + env(safe-area-inset-bottom,0px))!important;width:48px!important;height:48px!important;display:block!important;margin:0!important;padding:0!important;transform:none!important}' +
      'html body #floatingAiWrap #openAiAssistBtn{position:absolute!important;left:0!important;bottom:0!important;margin:0!important;transform:none!important}' +
      /* الفقاعة القديمة مخفية (الكود يبقى) */
      'html body #floatingAiWrap #aiPromptBubble{display:none!important}' +
      /* الفقاعة الجديدة: بجانب الزر، خارج التدفق */
      '#tdAiPop{position:absolute;left:calc(100% + 10px);top:50%;margin:0;padding:7px 13px;border:0;border-radius:16px;white-space:nowrap;max-width:calc(100vw - 86px);' +
        'font:800 12px/1.35 inherit;font-family:inherit;color:#0f172a;background:#fff;box-shadow:0 8px 22px rgba(15,23,42,.18),0 0 0 1px rgba(15,118,110,.22);' +
        'opacity:0;transform:translateY(-50%) translateX(-10px) scale(.6);transform-origin:left center;pointer-events:none;transition:opacity .22s ease,transform .26s cubic-bezier(.22,1.2,.36,1);will-change:opacity,transform;direction:rtl;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
      '#tdAiPop.show{opacity:1;transform:translateY(-50%) translateX(0) scale(1);pointer-events:auto}' +
      '#tdAiPop::before{content:"";position:absolute;left:-5px;top:50%;width:10px;height:10px;background:inherit;transform:translateY(-50%) rotate(45deg);box-shadow:-1px 1px 0 rgba(15,118,110,.18);border-radius:2px}' +
      'html[data-theme="dark"] #tdAiPop{color:#f8fafc;background:#1e293b;box-shadow:0 8px 22px rgba(0,0,0,.5),0 0 0 1px rgba(45,212,191,.35)}' +
      'body.td-overlay-open #tdAiPop{display:none!important}' +
      '@media (prefers-reduced-motion:reduce){#tdAiPop{transition:opacity .15s ease;transform:translateY(-50%)!important}}';
    document.head.appendChild(s);
  }

  function ensure() {
    var wrap = document.getElementById('floatingAiWrap');
    if (!wrap) return false;
    if (pop && wrap.contains(pop)) return true;
    pop = document.createElement('button');
    pop.id = 'tdAiPop'; pop.type = 'button';
    pop.setAttribute('role', 'status'); pop.setAttribute('aria-live', 'polite');
    pop.addEventListener('click', function (e) {
      e.stopPropagation(); hide();
      var txt = pop.getAttribute('data-q') || PHRASES[0];
      try {
        if (typeof window.openAiAssistModal === 'function') window.openAiAssistModal();
        if (txt !== PHRASES[0] && typeof window.askAiAssistant === 'function') setTimeout(function () { window.askAiAssistant(txt); }, 150);
      } catch (_) {}
    });
    wrap.appendChild(pop);
    return true;
  }

  function show() {
    clearTimeout(tHide);
    if (document.hidden || document.body.classList.contains('td-overlay-open') || !ensure()) { tHide = setTimeout(show, 3000); return; }
    var txt = PHRASES[idx]; idx = (idx + 1) % PHRASES.length;
    pop.textContent = txt; pop.setAttribute('data-q', txt);
    void pop.offsetWidth;                         /* إعادة تشغيل الحركة */
    pop.classList.add('show'); visible = true;
    tShow = setTimeout(hide, SHOW_MS);
  }
  function hide() {
    clearTimeout(tShow);
    if (pop) pop.classList.remove('show');
    visible = false;
    clearTimeout(tHide); tHide = setTimeout(show, GAP_MS);
  }

  function start() {
    try { injectCss(); ensure(); } catch (_) {}
    tHide = setTimeout(show, FIRST_MS);
    document.addEventListener('visibilitychange', function () { if (document.hidden && visible) hide(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})();
