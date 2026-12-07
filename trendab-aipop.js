/* TrendAB — trendab-aipop.js (v210)
   فقاعات صغيرة وأنيقة تظهر فوق زر المساعد الذكي (تخفيضات / وصل حديثاً / اقترح لي ...).
   - تطلع لفوق من الزر مع حركة ناعمة، حجم صغير، وتختفي لوحدها؛ لا تغطي الشاشة ولا تحرّك الزر.
   - غير مزعجة: تأخير أول ظهور، فواصل طويلة، حد أقصى لكل جلسة، وتتوقف بعد استخدام المساعد أو إغلاقها.
   - إضافية بالكامل داخل try/catch؛ لا تلمس الطلبات أو السلة أو المزامنة أو Firebase. */
(function () {
  'use strict';
  var PHRASES = ['أساعدك؟ ✨', 'تخفيضات جديدة 🏷️', 'وصل حديثاً 🆕', 'عروض اليوم 🔥', 'أرخص المنتجات 💎', 'اقترح لي إطلالة 👗'];
  var FIRST_MS = 6000, SHOW_MS = 4200, GAP_MS = 24000, MAX_PER_SESSION = 6;
  var SKEY = 'td_aipop_n';
  var idx = 0, pop = null, tShow = 0, tHide = 0, visible = false, stopped = false;

  function getCount() { try { return Number(sessionStorage.getItem(SKEY) || 0); } catch (_) { return 0; } }
  function bumpCount() { try { sessionStorage.setItem(SKEY, String(getCount() + 1)); } catch (_) {} }

  function injectCss() {
    if (document.getElementById('tdAiPopCss')) return;
    var s = document.createElement('style'); s.id = 'tdAiPopCss';
    s.textContent =
      /* موضع الزر ثابت (قاعدة واحدة) */
      'html body #floatingAiWrap{position:fixed!important;left:10px!important;bottom:calc(104px + env(safe-area-inset-bottom,0px))!important;width:48px!important;height:48px!important;display:block!important;margin:0!important;padding:0!important;transform:none!important}' +
      'html body #floatingAiWrap #openAiAssistBtn{position:absolute!important;left:0!important;bottom:0!important;margin:0!important;transform:none!important}' +
      /* الفقاعة القديمة تُخفى بالـCSS فقط (الكود يبقى) */
      'html body #floatingAiWrap #aiPromptBubble{display:none!important}' +
      /* الفقاعة الجديدة: فوق الزر، صغيرة */
      '#tdAiPop{position:absolute;left:2px;bottom:calc(100% + 11px);margin:0;padding:6px 12px;border:0;border-radius:14px 14px 14px 4px;white-space:nowrap;max-width:min(190px,calc(100vw - 40px));overflow:hidden;text-overflow:ellipsis;' +
        'font-family:inherit;font-size:11.5px;font-weight:800;line-height:1.4;letter-spacing:0;color:#0f172a;direction:rtl;cursor:pointer;-webkit-tap-highlight-color:transparent;' +
        'background:linear-gradient(135deg,#ffffff 0%,#f0fdfa 100%);box-shadow:0 6px 18px rgba(15,23,42,.16),0 0 0 1px rgba(15,118,110,.20);' +
        'opacity:0;transform:translateY(14px) scale(.82);transform-origin:left bottom;pointer-events:none;will-change:opacity,transform;' +
        'transition:opacity .28s ease,transform .38s cubic-bezier(.2,1.25,.4,1)}' +
      '#tdAiPop.show{opacity:1;transform:translateY(0) scale(1);pointer-events:auto;animation:tdAiPopBob 3.2s ease-in-out .45s infinite}' +
      '#tdAiPop::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.75) 50%,transparent 70%);transform:translateX(-120%)}' +
      '#tdAiPop.show::after{animation:tdAiPopShine 1.1s ease .5s 1 both}' +
      '@keyframes tdAiPopBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}' +
      '@keyframes tdAiPopShine{to{transform:translateX(120%)}}' +
      /* نبضة ناعمة حول الزر أثناء ظهور الفقاعة */
      'html body #floatingAiWrap.td-aipop-on #openAiAssistBtn{animation:tdAiBtnRing 1.8s ease-out 2}' +
      '@keyframes tdAiBtnRing{0%{box-shadow:0 0 0 0 rgba(15,118,110,.38)}100%{box-shadow:0 0 0 14px rgba(15,118,110,0)}}' +
      'html[data-theme="dark"] #tdAiPop{color:#f8fafc;background:linear-gradient(135deg,#1e293b 0%,#0f2f33 100%);box-shadow:0 6px 18px rgba(0,0,0,.5),0 0 0 1px rgba(45,212,191,.35)}' +
      'body.td-overlay-open #tdAiPop{display:none!important}' +
      '@media (prefers-reduced-motion:reduce){#tdAiPop,#tdAiPop.show{transition:opacity .15s ease;animation:none!important;transform:none!important}#tdAiPop::after{display:none}html body #floatingAiWrap.td-aipop-on #openAiAssistBtn{animation:none!important}}';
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
      e.stopPropagation(); stopAll();
      var txt = pop.getAttribute('data-q') || PHRASES[0];
      try {
        if (typeof window.openAiAssistModal === 'function') window.openAiAssistModal();
        if (txt !== PHRASES[0] && typeof window.askAiAssistant === 'function') {
          var q = txt.replace(/[^\u0600-\u06FF\s]/g, '').trim();
          setTimeout(function () { window.askAiAssistant(q); }, 150);
        }
      } catch (_) {}
    });
    wrap.appendChild(pop);
    return true;
  }

  function setWrapOn(on) { var w = document.getElementById('floatingAiWrap'); if (w) w.classList.toggle('td-aipop-on', !!on); }

  function show() {
    clearTimeout(tHide);
    if (stopped || getCount() >= MAX_PER_SESSION) return;
    if (document.hidden || document.body.classList.contains('td-overlay-open') || !ensure()) { tHide = setTimeout(show, 5000); return; }
    var txt = PHRASES[idx]; idx = (idx + 1) % PHRASES.length;
    pop.textContent = txt; pop.setAttribute('data-q', txt);
    void pop.offsetWidth;
    pop.classList.add('show'); setWrapOn(true); visible = true; bumpCount();
    tShow = setTimeout(hide, SHOW_MS);
  }
  function hide() {
    clearTimeout(tShow);
    if (pop) pop.classList.remove('show');
    setWrapOn(false); visible = false;
    clearTimeout(tHide);
    if (!stopped && getCount() < MAX_PER_SESSION) tHide = setTimeout(show, GAP_MS);
  }
  function stopAll() { stopped = true; clearTimeout(tShow); clearTimeout(tHide); if (pop) pop.classList.remove('show'); setWrapOn(false); visible = false; }

  function start() {
    try {
      injectCss(); ensure();
      var btn = document.getElementById('openAiAssistBtn');
      if (btn) btn.addEventListener('click', stopAll, true);   /* المستخدم فتح المساعد: لا مزيد من الفقاعات */
    } catch (_) {}
    tHide = setTimeout(show, FIRST_MS);
    document.addEventListener('visibilitychange', function () { if (document.hidden && visible) hide(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})();
