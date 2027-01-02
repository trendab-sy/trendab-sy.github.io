'use strict';
/* TrendAB v946 — إصلاح عيوب النسخة السابقة فقط بلا أي تغيير تصميم: السعر القديم مشطوب بكل صيغه، لا خانة تقييم فارغة تحت البطاقات، الأزرار العائمة والأسهم والقلب ترجع كالموقع الحيّ، حذف طبقة !important المتراكمة من app.css، ارتفاع البطاقة كما في الموقع، مهلة Firebase تغطي السكربت المحمّل سابقًا، والمصغرات المباشرة متسلسلة بلا انفجار طلبات. */
const VER='999';const tdHaptic=(ms=8)=>{try{if(navigator.vibrate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)navigator.vibrate(ms)}catch(e){}};try{localStorage.removeItem('td_compare_v1');localStorage.removeItem('td_seen_v1')}catch(e){}
/* الرجوع بيدنا وحدنا: منع استعادة المتصفح التلقائية التي كانت تنزّل الصفحة ثم تخرج */
try{if('scrollRestoration'in history)history.scrollRestoration='manual'}catch(e){}
/* هوية المتجر ونصوصه: كل اسم أو نص يراه الزبون يُقرأ من storeConfig/siteIdentity.
   ترتيب القراءة: siteIdentity ثم مفتاح الإعداد المسطّح ثم قيمة المتجر الحالية حرفيًا،
   فغياب الهوية لا يغيّر شيئًا مما هو معروض اليوم. */
const IDENT={
 brandName:'TrendAB',brandNameAr:'تريند أَب',brandSub:'عالم من الأناقة',
 footerBrandTag:'عالم من الأناقة',
 footerTagline:'أناقتك تبدأ من هنا — اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك',
 email:'Trendab.store.help@outlook.com',siteUrl:'trendab.web.app',place:'سوريا · حلب — توصيل لجميع المحافظات',
 pay1:'دفع مرن وآمن · اختيارات منتقاة بعناية',
 pay2:'الأسعار بالليرة السورية (ل.س) · الشحن الداخلي غير مجاني ويُؤكَّد قبل تثبيت الطلب',
 policyTitle:'تأكيد المقاس واللون والشحن قبل التنفيذ',
 policyBody:'المحلي بالليرة السورية حصرًا. أسعار العالمي والاستيراد بالليرة السورية (ل.س)، شاملة الوصول إلى سوريا (حلب) فقط، وأجور الشحن الداخلي غير مشمولة.',
 colShop:'التسوق',colAccount:'حسابي',colHelp:'المساعدة',
 copyrightText:'',copyrightStartYear:'2026',copyrightMode:'single',
 trustFooter1Title:'توصيل المحافظات',trustFooter1Sub:'محلي · {eta} أيام',
 trustFooter2Title:'اختيارات منتقاة بعناية',trustFooter2Sub:'تأكيد المقاس واللون',
 trustFooter3Title:'خدمة مباشرة',trustFooter3Sub:'نحن هنا لمساعدتك',
 globalChip:'تسوق عالمي وتواصي',globalTitle:'طلبك العالمي… بعنايتنا',
 globalBody:'اطلب من المتاجر العالمية وخلّي علينا الوصول إلى سوريا — تأكيد المقاس واللون قبل الشراء.',
 globalCta:'ابدأ طلبك العالمي',
 apkChip:'تطبيق أندرويد',apkTitle:'المتجر كله... بجيبك',
 apkBody:'تصفح أسرع · تتبع طلبك لحظة بلحظة · إشعارات الطلبات فورًا',
 apkCta:'تنزيل التطبيق (APK)',apkNote:'لأجهزة أندرويد · ملف APK مباشر',
 qqDelivery:'كم التوصيل؟',qqReturn:'الإرجاع والاستبدال؟',qqSize:'الخامة والمقاسات؟',
 emptySearchTitle:'لا نتائج مطابقة',emptySearchHint:'جرّب كلمة أقصر أو تصفّح الفئات',
 emptySearchPrompt:'اكتب كلمة للبحث',
 emptyFavTitle:'مفضلتك فارغة',emptyFavHint:'احفظ أي منتج يعجبك وسيظهر هنا.',
 emptyCartTitle:'سلتك فارغة',emptyCartHint:'أضف قطعك المفضلة وارجع هنا لإتمام الطلب.',
 emptyLoadTitle:'تعذّر تحميل المنتجات',emptyLoadHint:'تحقق من الاتصال ثم أعد المحاولة.',
 btnRetry:'إعادة المحاولة',btnBrowse:'تصفح المتجر',
 qqPrompt1:'أرخص المنتجات',qqPrompt2:'اقترح لي إطلالة',qqPrompt3:'بدي أرخص فستان',qqPrompt4:'شو عندكم ساعات؟',
 navHomeLabel:'الرئيسية',navCatsLabel:'الفئات',navFavLabel:'المفضلة',navCartLabel:'السلة',navAccLabel:'حسابي',
 drawerAboutLabel:'حول المتجر والخصوصية',
 deliveryEta:'3 إلى 5',shippingFrom:'150',shippingTo:'180',
 railDeals:'التخفيضات',railWomen:'نسائي',railMen:'رجالي',railKids:'أطفال',railAcc:'إكسسوارات',railWatches:'ساعات وإلكترونيات',
 railForYou:'مختارة لك',railAll:'الكل',
 assistantName:'مساعد تريند أَب',assistantTagline:'رفيقك بالتسوق · اختيار ومقاس وسعر',
 assistantGreeting:'أهلًا وسهلًا فيك بمتجر',
};
function ident(k,flat){
 const si=(state&&state.config&&state.config.siteIdentity)||null;
 let v=si?si[k]:undefined;
 if((v===undefined||v===null||v==='')&&flat)v=state.config[flat];
 if(v===undefined||v===null||v==='')v=IDENT[k];
 return v===undefined?'':String(v);
}
const identYear=()=>{const y=new Date().getFullYear();
 const mode=ident('copyrightMode'),start=+ident('copyrightStartYear')||y;
 if(mode==='custom')return ident('copyrightText');
 if(start<y)return start+'–'+y;
 return String(start||y)};
/* نصوص السياسات: تُقرأ من إعدادات المتجر إن وُجدت، وإلا فالنص الحالي حرفيًا. */
const LEGAL_DEFAULT=Object.freeze({version:'2026-12-30-v914',termsUrl:'https://trendab.web.app/terms.html',privacyUrl:'https://trendab.web.app/privacy.html',returnPolicy:'لا يوجد إرجاع أو استبدال لتغيير الرغبة بعد تثبيت الطلب، ولا يوجد إرجاع أو استبدال أو كفالة للمنتجات العالمية وطلبات الاستيراد بعد تثبيت الشراء. إن وصلت قطعة محلية خاطئة كليًا أو متضررة عن المتفق عليه، تواصل معنا خلال 24 ساعة من الاستلام مع صورة واضحة لمعالجة الخطأ.',assistantPrivacy:'توجد داخل المتجر دردشة مع مساعد ذكي «تريند» مخصص فقط لمساعدتك في منتجات TrendAB وسياساته وبحدود المتجر، ولا تُحفظ بياناتك من هذه الدردشة ولا تُباع ولا تُستخدم للإعلانات.',invoiceFooter:"لا يوجد إرجاع أو استبدال لتغيير الرغبة بعد تثبيت الطلب، ولا يوجد إرجاع أو استبدال أو كفالة للمنتجات العالمية وطلبات الاستيراد بعد تثبيت الشراء. إن وصلت قطعة محلية خاطئة كليًا أو متضررة عن المتفق عليه، تواصل معنا خلال 24 ساعة من الاستلام مع صورة واضحة لمعالجة الخطأ.\nالشروط والأحكام: https://trendab.web.app/terms.html\nسياسة الخصوصية: https://trendab.web.app/privacy.html"});
const LEGAL={version:LEGAL_DEFAULT.version,termsUrl:LEGAL_DEFAULT.termsUrl,privacyUrl:LEGAL_DEFAULT.privacyUrl,
 get returnPolicy(){return String(cfg().legalReturnPolicy||LEGAL_DEFAULT.returnPolicy)},
 get assistantPrivacy(){return String(cfg().legalAssistantPrivacy||LEGAL_DEFAULT.assistantPrivacy)},
 get invoiceFooter(){return String(cfg().legalInvoiceFooter||LEGAL_DEFAULT.invoiceFooter)}};
const RTDB='https://bushra-online-4f2d7-default-rtdb.firebaseio.com';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* عزل اتجاهي لكل رقم مركّب داخل نص عربي: مدى 3–5، تاريخ، هاتف، نسبة،
   سعر، رقم طلب أو رابط — حتى لا تنعكس أجزاؤه بصريًا في RTL. */
const latinDigits=s=>String(s??'').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c));
const bidiText=s=>esc(latinDigits(s)).replace(/(&#39;|&amp;|&lt;|&gt;|&quot;)|(https?:\/\/[^\s<]+)|([A-Za-z][A-Za-z0-9]*(?:[ -](?:[A-Za-z]+[0-9]*|[0-9]+[A-Za-z]*))*)/g,(m,ent,url,latin)=>ent||`<bdi dir="ltr">${url||latin}</bdi>`);
const sizeHtml=v=>`<bdi class="num" dir="ltr">${esc(latinDigits(v))}</bdi>`;
const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const fmt=n=>Math.round(n).toLocaleString('en-US');
/* سعر وعملة وحدة عربية واحدة: الرقم أولًا في القراءة ثم ل.س، بلا انكسار أو انعكاس */
const moneyHtml=n=>`<span class="money"><span class="num">${fmt(n)}</span><span>ل.س</span></span>`;
/* مدى رقمي باتجاه LTR صريح: يُعرض 3–5 دائمًا بلا انعكاس RTL */
const rangeHtml=(a,b)=>`${a} إلى ${b}`;
/* الشحن الداخلي ومدة التوصيل: من الهوية، وبغيابها القيم الحالية حرفيًا */
const shipRange=()=>rangeHtml(+ident('shippingFrom')||150,+ident('shippingTo')||180);
const etaRange=()=>String(ident('deliveryEta')||'3 إلى 5');
const pctHtml=n=>`<span class="num" dir="ltr">${n}%</span>`;
const safeUrl=u=>{const s=String(u||'').trim();if(!/^https:\/\//i.test(s))return'';
 try{return new URL(s).href}catch(e){return''}};
const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
/* v932: إعادة محاولة للقراءات فقط عند تعثّر شبكي عابر أو 5xx.
   POST/PUT لا تُعاد أبدًا حتى لا يتكرر طلب أو رسالة أو تقييم. */
async function fetchJsonOnce(url,opts,timeout){
 const ctl=new AbortController();const timer=setTimeout(()=>ctl.abort(),timeout);
 if(opts&&opts.signal){if(opts.signal.aborted)ctl.abort();
  else opts.signal.addEventListener('abort',()=>ctl.abort(),{once:true})}
 const{noRetry:_nr,...fetchOpts}=opts||{};
 try{const res=await fetch(url,{...fetchOpts,signal:ctl.signal});
  const data=await res.json().catch(()=>null);
  if(!res.ok||(data&&data.error)){const err=new Error(
   (data&&typeof data.error==='string'&&data.error)||
   (data&&data.error&&data.error.message)||('HTTP '+res.status));
   err.status=res.status;throw err}
  return data}finally{clearTimeout(timer)}}
async function fetchJson(url,opts={},timeout=8000){
 const method=String(opts.method||'GET').toUpperCase();
 const retryable=(method==='GET'||method==='HEAD')&&!(opts&&opts.noRetry);
 let lastErr;
 for(let attempt=0;attempt<(retryable?3:1);attempt++){
  try{return await fetchJsonOnce(url,opts,timeout)}catch(e){
   lastErr=e;
   const transient=!e.status||e.status>=500;
   if(!retryable||!transient||attempt>=2||navigator.onLine===false)throw e;
   await new Promise(r=>setTimeout(r,(attempt?800:400)+Math.random()*150))}}
 throw lastErr}
/* v932: سجل أخطاء صامت للتشخيص فقط — آخر 50 خطأ في الذاكرة، لا يُرسل لأي مكان. */
window.__tdErrors=[];
const logTdError=msg=>{try{window.__tdErrors.push({t:Date.now(),msg:String(msg||'').slice(0,300)});
 if(window.__tdErrors.length>50)window.__tdErrors.splice(0,window.__tdErrors.length-50)}catch(e){}};
addEventListener('error',e=>logTdError(e.message||'error'));
addEventListener('unhandledrejection',e=>logTdError(e.reason&&e.reason.message||e.reason||'rejection'));

/* تحقق عربي موحّد: رسالة inline، aria-invalid، وتركيز أول حقل ناقص —
   لا رسائل متصفح إنجليزية أبدًا (كل النماذج novalidate) */
function validateFields(checks,errEl){
 let firstBad=null,firstMsg='';const badEls=new Set();
 for(const c of checks){if(!c.el)continue;
  if(c.ok){if(!badEls.has(c.el))c.el.removeAttribute('aria-invalid')}
  else{badEls.add(c.el);c.el.setAttribute('aria-invalid','true');
   if(!firstBad){firstBad=c.el;firstMsg=c.msg}}}
 if(errEl){errEl.hidden=!firstBad;errEl.textContent=firstBad?firstMsg:''}
 if(firstBad){firstBad.scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'center'});
  setTimeout(()=>{try{firstBad.focus({preventScroll:true})}catch(e){}},60)}
 return !firstBad}

/* مفاتيح قديمة حرفيًا لحفظ سلة/مفضلة/حساب الزبائن عند التحديث بلا مسح */
const K={cart:'bushra_cart_v1',wish:'bushra_wishlist_v1',orders:'td_my_orders_v1',
 profile:'bushra_cust_profile_v1',theme:'trendab_theme_v1',cartEdited:'td_cart_edited_at',
 cartCleared:'td_cart_cleared_at',gov:'td_gov_v1',appDismissed:'td_app_card_dismissed_v1',
 draft:'td_checkout_draft_v1',user:'td_google_user',auth:'trendab_auth_v1',myRev:'td_my_rev_ids_v1'};

function applyTheme(dark,save=false){document.documentElement.dataset.theme=dark?'dark':'';
 /* v946: خلفية html المضمنة (يضعها theme.js قبل أول رسم) كانت تبقى داكنة بعد تبديل المظهر
    فيظهر نصف أسفل أسود في الصفحات القصيرة (سلة فارغة، 404). نحدّثها من نفس مصدر applyDesign
    وبنفس الخاصية background، فلا تتصارع الطريقتان على خلفية الجذر. */
 try{document.documentElement.style.background=designNow()[dark?'dark':'light'].bg}catch(e){}
 $$('meta[name="theme-color"]').forEach(m=>m.setAttribute('content',dark?designNow().dark.bg:designNow().light.brand));
 if(save){try{localStorage.setItem(K.theme,dark?'dark':'light')}catch(e){}
  lsSet('td_theme_edited_at',Date.now())}
 $$('[data-theme-label]').forEach(x=>x.textContent=dark?'الداكن مفعّل':'الفاتح مفعّل');
 $$('[data-theme-switch]').forEach(x=>x.classList.toggle('on',dark));
 $$('[data-act="theme"]').forEach(b=>b.setAttribute('aria-pressed',dark));
 try{window.TrendABAndroid?.setSystemTheme?.(dark)}catch(e){} if(_design)applyDesign(_design,{cache:false})}

/* ===== نظام تصميم الإدارة: افتراضي مطابق حرفيًا لشكل v937 الحالي ===== */
const DESIGN_DEFAULT={schema:1,revision:0,preset:'trendab-v933-default',light:{bg:'#f7f7f8',surface:'#ffffff',surface2:'#f1f2f3',text:'#17191a',muted:'#525a60',faint:'#5b646b',border:'#ececee',brand:'#0f766e',link:'#0f766e',brandAb:'#0f766e',brandInk:'#17191a',brand2:'#14b8a6',red:'#e11d48',old:'#525a60',mint:'#eef6f4',mintBorder:'#e2efec',mintText:'#3d5a55',localBg:'rgba(15,118,110,.09)',globalBg:'rgba(217,164,65,.14)',globalText:'#7c5508',hdr:'rgba(255,255,255,.98)',ph:'#f1f2f3',quietSurface:'#f1f2f3',quiet:'#525a60',quietStrong:'#4b5157',darkAccent:'#63d8c9',brandBright:'#1db3a0',brandMid:'#12836f',brandGlow:'#15998a',brandGlowDark:'#23b9a7',brandDeepAlt:'#0b5f56',drawerStart:'#083f39',drawerStartDark:'#062f2b',drawerAb:'#7ff0dd',appBarStart:'#0d3b34',appBarEnd:'#128372',promoStart:'#7f1d2d',promoMid:'#b91c3a',promoEnd:'#e11d48',promoText:'#ffffff',onBrand:'#ffffff',whiteSurface:'#ffffff',ink:'#17191a',scrim:'#000000',tabMuted:'#57534e',dot:'#d4d8da',heartStroke:'#374151',heartFill:'rgba(255,255,255,.55)',star:'#f59e0b',delBg:'#fff1f2',featWarm:'#f3ead9',dealSpan:'#8a4652',dealBgStart:'#2a151b',dealBgEnd:'#1d1116',dealBorder:'#5b2633',dealText:'#ffd7de',trustDarkStart:'#1c2225',trustDarkEnd:'#151a1d',switchOff:'#cbd5d1',phLogo:'#9aa3a9',chatRetry:'#ffb4c0',chatRetryMe:'#ffe1e7',cancelText:'#be123c',cancelBorder:'#fecdd3',warnBg:'#fff7ed',warnText:'#9a3412',warnBorder:'#fed7aa',dealCountBg:'#fff7ed',dealCountText:'#9a3412',dealCountBorder:'#fed7aa',cancelledBg:'#fef2f2',cancelledText:'#b91c1c',confirmBg:'#fdecec',confirmText:'#c62828',confirmBtn:'#c62828',aiWarnBg:'rgba(245,158,11,.10)',aiWarnBorder:'rgba(217,119,6,.22)',aiWarnDot:'#d97706',aiBadgeBg:'rgba(217,119,6,.11)',aiBadgeBorder:'rgba(217,119,6,.22)',aiBadgeText:'#92400e',svcOnline:'#4ade80',svcBusy:'#facc15',lightboxBg:'#050a09',visualStageBg:'#101514',apkPhone:'#101314',shadowTint:'rgba(23,25,26,.04)',previewBar:'#b45309'},dark:{bg:'#0f1214',surface:'#191e21',surface2:'#1e2428',text:'#f4f6f6',muted:'#b7bfc4',faint:'#8d979e',border:'rgba(255,255,255,.09)',brand:'#0f766e',link:'#2ec4b6',brandAb:'#23b9a7',brandInk:'#ffffff',brand2:'#2ec4b6',red:'#ff4d6d',old:'#9aa3a9',mint:'#191e21',mintBorder:'rgba(255,255,255,.09)',mintText:'#b7bfc4',localBg:'rgba(46,196,182,.11)',globalBg:'rgba(227,172,69,.13)',globalText:'#e3ac45',hdr:'rgba(15,18,20,.97)',ph:'#1e2428',quietSurface:'#1e2428',quiet:'#9aa3a9',quietStrong:'#c3c9cd',darkAccent:'#63d8c9',brandBright:'#1db3a0',brandMid:'#12836f',brandGlow:'#15998a',brandGlowDark:'#23b9a7',brandDeepAlt:'#0b5f56',drawerStart:'#083f39',drawerStartDark:'#062f2b',drawerAb:'#7ff0dd',appBarStart:'#0d3b34',appBarEnd:'#128372',promoStart:'#6d1220',promoMid:'#9f1239',promoEnd:'#e11d48',promoText:'#ffffff',onBrand:'#ffffff',whiteSurface:'#ffffff',ink:'#17191a',scrim:'#000000',tabMuted:'#b7bfc4',dot:'#d4d8da',heartStroke:'#ffffff',heartFill:'rgba(10,14,16,.42)',star:'#f59e0b',delBg:'rgba(225,29,72,.14)',featWarm:'#2c2618',dealSpan:'#ffb3c2',dealBgStart:'#2a151b',dealBgEnd:'#1d1116',dealBorder:'#5b2633',dealText:'#ffd7de',trustDarkStart:'#1c2225',trustDarkEnd:'#151a1d',switchOff:'#cbd5d1',phLogo:'#9aa3a9',chatRetry:'#ffb4c0',chatRetryMe:'#ffe1e7',cancelText:'#be123c',cancelBorder:'#fecdd3',warnBg:'#fff7ed',warnText:'#9a3412',warnBorder:'#fed7aa',dealCountBg:'#2b1a0d',dealCountText:'#fdba74',dealCountBorder:'#7c4a1e',cancelledBg:'#3b1111',cancelledText:'#fca5a5',confirmBg:'rgba(198,40,40,.18)',confirmText:'#ff8a80',confirmBtn:'#c62828',aiWarnBg:'rgba(245,158,11,.12)',aiWarnBorder:'rgba(251,191,36,.24)',aiWarnDot:'#d97706',aiBadgeBg:'rgba(245,158,11,.14)',aiBadgeBorder:'rgba(251,191,36,.26)',aiBadgeText:'#fbbf24',svcOnline:'#4ade80',svcBusy:'#facc15',lightboxBg:'#050a09',visualStageBg:'#101514',apkPhone:'#101314',shadowTint:'rgba(23,25,26,.04)',previewBar:'#b45309'},shared:{brandDeep:'#0c635c',brandDark:'#064e3b',radiusCard:'12px',glass1:'rgba(255,255,255,.28)',glass2:'rgba(255,255,255,.22)'}};
const DESIGN_VAR={bg:'--bg',surface:'--surface',surface2:'--surface2',text:'--text',muted:'--muted',faint:'--faint',border:'--border',brand:'--brand',link:'--link',brandAb:'--brand-ab',brandInk:'--brand-ink',brand2:'--brand2',red:'--red',old:'--old',mint:'--mint',mintBorder:'--mint-border',mintText:'--mint-text',localBg:'--local-bg',globalBg:'--global-bg',globalText:'--global-text',hdr:'--hdr',ph:'--ph',quietSurface:'--quiet-surface',quiet:'--quiet',quietStrong:'--quiet-strong',darkAccent:'--dark-accent',brandBright:'--brand-bright',brandMid:'--brand-mid',brandGlow:'--brand-glow',brandGlowDark:'--brand-glow-dark',brandDeepAlt:'--brand-deep-alt',drawerStart:'--drawer-start',drawerStartDark:'--drawer-start-dark',drawerAb:'--drawer-ab',appBarStart:'--appbar-start',appBarEnd:'--appbar-end',promoStart:'--promo-start',promoMid:'--promo-mid',promoEnd:'--promo-end',promoText:'--promo-text',onBrand:'--on-brand',whiteSurface:'--white-surface',ink:'--ink',scrim:'--scrim',tabMuted:'--tab-muted',dot:'--dot',heartStroke:'--heart-stroke',heartFill:'--heart-fill',star:'--star',delBg:'--del-bg',featWarm:'--feat-warm',dealSpan:'--deal-span',dealBgStart:'--deal-bg-start',dealBgEnd:'--deal-bg-end',dealBorder:'--deal-border',dealText:'--deal-text',trustDarkStart:'--trust-dark-start',trustDarkEnd:'--trust-dark-end',switchOff:'--switch-off',phLogo:'--ph-logo',chatRetry:'--chat-retry',chatRetryMe:'--chat-retry-me',cancelText:'--cancel-text',cancelBorder:'--cancel-border',warnBg:'--warn-bg',warnText:'--warn-text',warnBorder:'--warn-border',dealCountBg:'--deal-count-bg',dealCountText:'--deal-count-text',dealCountBorder:'--deal-count-border',cancelledBg:'--cancelled-bg',cancelledText:'--cancelled-text',confirmBg:'--confirm-bg',confirmText:'--confirm-text',confirmBtn:'--confirm-btn',aiWarnBg:'--ai-warn-bg',aiWarnBorder:'--ai-warn-border',aiWarnDot:'--ai-warn-dot',aiBadgeBg:'--ai-badge-bg',aiBadgeBorder:'--ai-badge-border',aiBadgeText:'--ai-badge-text',svcOnline:'--svc-online',svcBusy:'--svc-busy',lightboxBg:'--lightbox-bg',visualStageBg:'--visual-stage-bg',apkPhone:'--apk-phone',shadowTint:'--shadow-tint',previewBar:'--preview-bar',brandDeep:'--brand-deep',brandDark:'--brand-dark',radiusCard:'--radius'};
const designColorOk=v=>typeof v==='string'&&(/^(#[0-9a-f]{6}|#[0-9a-f]{3})$/i.test(v.trim())||/^rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*(,\s*(0|1|0?\.\d+)\s*)?\)$/i.test(v.trim()));
function sanitizeDesign(d){
 if(!d||typeof d!=='object'||Array.isArray(d))return null;
 const out={schema:1,revision:Math.max(0,+d.revision||0),preset:String(d.preset||'custom').slice(0,60),light:{},dark:{},shared:{}};
 for(const mode of['light','dark'])for(const k of Object.keys(DESIGN_DEFAULT.light)){
  const v=d[mode]&&d[mode][k];out[mode][k]=designColorOk(v)?v.trim():DESIGN_DEFAULT[mode][k]}
 for(const k of['brandDeep','brandDark']){const v=d.shared&&d.shared[k];out.shared[k]=designColorOk(v)?v.trim():DESIGN_DEFAULT.shared[k]}
 const r=d.shared&&String(d.shared.radiusCard||'');out.shared.radiusCard=/^(0|[1-9]\d?)(px)?$/.test(r)?r.replace(/px$/,'')+'px':DESIGN_DEFAULT.shared.radiusCard;
 for(const k of['glass1','glass2']){const v=d.shared&&d.shared[k];out.shared[k]=designColorOk(v)?v.trim():DESIGN_DEFAULT.shared[k]}
 return out}
let _design=null;
/* الخطوط: أربعة خيارات فقط، كل خيار مكدّس ثابت — لا تُحقن قيمة من الإعدادات في CSS.
   الافتراضي هو مكدّس اليوم نفسه، فغياب الإعداد لا يغيّر شكل النص. */
const FONT_STACKS={
 cairo:'Cairo,TrendLatin,Tajawal,"Noto Sans Arabic",system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif',
 tajawal:'Tajawal,TrendLatin,Cairo,"Noto Sans Arabic",system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif',
 noto:'"Noto Sans Arabic",TrendLatin,Cairo,Tajawal,system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif',
 system:'system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif'};
function fontChoice(raw){
 const v=String(raw||'').toLowerCase();
 if(/tajawal/.test(v))return'tajawal';
 if(/noto/.test(v))return'noto';
 if(/system/.test(v))return'system';
 return'cairo'}
/* القيمة القديمة fontFamily في الإعدادات تقول Tajawal بينما المتجر ظهر دائمًا بـ Cairo،
   لأن الموقع لم يقرأها يومًا. لا نكسر شكل اليوم: نقرأ اختيارًا جديدًا صريحًا fontChoice،
   وغيابه = Cairo، وهو ما يراه الزبون الآن. */
function applyFont(){document.documentElement.style.setProperty('--font',FONT_STACKS[fontChoice(cfg().fontChoice)])}
function applyDesign(d,{cache=true}={}){
 const clean=sanitizeDesign(d);if(!clean)return false;
 if(_design&&clean.revision<_design.revision&&!window.__tdPreviewDesign)return false;
 _design=clean;const dark=document.documentElement.dataset.theme==='dark';
 const vals={...clean[dark?'dark':'light'],...clean.shared};
 const root=document.documentElement;
 for(const[k,v]of Object.entries(vals)){const css=DESIGN_VAR[k];if(css)root.style.setProperty(css,v)}
 root.style.setProperty('--glass-lines',`radial-gradient(circle at calc(100% - 64px) 34px,transparent 0 97px,${clean.shared.glass1} 98px,transparent 99px),radial-gradient(circle at 14px 14px,transparent 0 65px,${clean.shared.glass2} 66px,transparent 67px)`);
 document.documentElement.style.background=vals.bg;
 $$('meta[name="theme-color"]').forEach(m=>m.setAttribute('content',dark?vals.bg:vals.brand));
 if(cache&&!window.__tdPreviewDesign)lsSet('td_design_v1',clean);
 applyFont();
 return true}
const designNow=()=>_design||sanitizeDesign(lsGet('td_design_v1',null))||DESIGN_DEFAULT;
/* معاينة الإدارة: أصل موثوق + preview=1 فقط، بالذاكرة بلا حفظ ولا نشر */
if(new URLSearchParams(location.search).get('preview')==='1'){
 window.__tdPreviewDesign=true;
 addEventListener('message',e=>{
  if(!['https://trendab-admin.web.app','http://localhost:8000','http://127.0.0.1:8000'].includes(e.origin))return;
  const m=e.data||{};
  if(m.type==='trendab-preview-design'){applyDesign(m.design,{cache:false});
   if(typeof m.dark==='boolean')applyTheme(m.dark,false);applyDesign(m.design,{cache:false})}
  if(m.type==='trendab-preview-config'&&m.config){state.config=transformConfig(m.config);applyDesign(state.config.design,{cache:false});render()}});
 document.addEventListener('DOMContentLoaded',()=>{const b=document.createElement('div');
  b.textContent='معاينة غير منشورة — لا يراها الزبائن';b.style.cssText='position:fixed;inset-inline:0;top:0;z-index:9999;background:var(--preview-bar);color:var(--on-brand);text-align:center;font:700 12px Cairo,sans-serif;padding:5px';document.body.appendChild(b)})}

function storedTheme(){try{const t=(localStorage.getItem(K.theme)||'').replace(/"/g,'');
 return t==='dark'?true:t==='light'?false:matchMedia('(prefers-color-scheme: dark)').matches}catch(e){return false}}
const CATS=[
 {key:'all',label:'الكل'},{key:'women',label:'نسائي',cat:'نسائي',img:'/img/cat-women.webp'},
 {key:'men',label:'رجالي',cat:'رجالي',img:'/img/cat-men.webp'},{key:'kids',label:'أطفال',cat:'أطفال',img:'/img/cat-kids.webp'},
 {key:'acc',label:'إكسسوارات',cat:'إكسسوارات',img:'/img/cat-acc.webp'},
 {key:'watches',label:'ساعات وإلكترونيات',cat:'ساعات وإلكترونيات',img:'/img/cat-watches.webp'},
 {key:'new',label:'وصل حديثًا'},{key:'deals',label:'التخفيضات',deals:true},
 {key:'local',label:'محلي بالطلب',bolt:true},{key:'global',label:'عالمي'}];
const GOVS=['حلب','دمشق','حمص','حماة','اللاذقية','طرطوس','إدلب','درعا','ريف دمشق','السويداء','دير الزور','الرقة','الحسكة','القنيطرة'];
const COLOR_HEX={'أسود':'#17191a','أبيض':'#ffffff','بيج':'#d8c3a5','أحمر':'#c81e3a','أزرق':'#2563eb','أخضر':'#15803d',
 'وردي':'#f2a7bb','رمادي':'#9aa3a9','بني':'#7c4a2d','ذهبي':'#c9a227','فضي':'#c7ccd1','كحلي':'#1e2a4a','خمري':'#6d1220',
 'موكا':'#8a6a52','جملي':'#c19a6b','تركوازي':'#14b8a6','موف':'#a78bca','زيتي':'#5b6236','أصفر':'#eab308','برتقالي':'#ea7a28',
 'برغندي':'#6d1220','عنابي':'#6d1220','سكري':'#f3ead9','زهري':'#f2a7bb','سماوي':'#7cc4e8','نيلي':'#2b3a8f',
 'عسلي':'#b07a3f','قهوي':'#5b3a24','فستقي':'#a8c686','ليلكي':'#c4a6d8','ترابي':'#a08a6a','شوكولاتة':'#4b2e20'};
/* نقطة لون واحدة واضحة: الاسم المركّب (رمادي غامق/موف غامق…) يأخذ درجته هو، لا لونًا افتراضيًا */
const colorHex=c=>{const s=String(c||'').trim();if(COLOR_HEX[s])return COLOR_HEX[s];
 if(/متعدد|ملوّن|ملون|مشكّل|مشكل/.test(s))return'linear-gradient(135deg,#c81e3a,#eab308 35%,#15803d 65%,#2563eb)';
 const dark=/غامق|داكن/.test(s),light=/فاتح/.test(s);
 const base=[['برغندي','#6d1220'],['عنابي','#6d1220'],['خمري','#6d1220'],['رمادي',dark?'#4b5563':light?'#c3c9ce':'#9aa3a9'],
  ['موف',dark?'#5e2a72':light?'#c9b3e0':'#a78bca'],['وردي',dark?'#d96b8c':'#f2a7bb'],['زهري',dark?'#d96b8c':'#f2a7bb'],
  ['أزرق',dark?'#1e3a8a':light?'#7cc4e8':'#2563eb'],['سماوي','#7cc4e8'],['كحلي','#1e2a4a'],['نيلي','#2b3a8f'],
  ['أخضر',dark?'#14532d':light?'#86c98f':'#15803d'],['زيتي','#5b6236'],['فستقي','#a8c686'],['تركوازي','#14b8a6'],
  ['أحمر',dark?'#8f1226':'#c81e3a'],['بني',dark?'#4b2e20':light?'#a97a52':'#7c4a2d'],['موكا','#8a6a52'],
  ['بيج',dark?'#b49b78':'#d8c3a5'],['جملي','#c19a6b'],['عسلي','#b07a3f'],['قهوي','#5b3a24'],['ترابي','#a08a6a'],
  ['أسود','#17191a'],['أبيض','#ffffff'],['سكري','#f3ead9'],['ذهبي','#c9a227'],['فضي','#c7ccd1'],
  ['أصفر','#eab308'],['برتقالي','#ea7a28'],['ليلكي','#c4a6d8']];
 for(const[k,v]of base)if(s.includes(k))return v;return''};

const state={
 route:{name:'home'},products:[],byId:new Map(),config:{},version:null,loaded:false,loadError:false,
 cart:migrateCart(lsGet(K.cart,[])),
 wish:new Set(Array.isArray(lsGet(K.wish,[]))?lsGet(K.wish,[]):[]),
 orders:Array.isArray(lsGet(K.orders,[]))?lsGet(K.orders,[]):[],
 profile:(()=>{const v=lsGet(K.profile,{});return v&&typeof v==='object'&&!Array.isArray(v)?v:{}})(),
 user:(()=>{const v=lsGet(K.user,null);return v&&typeof v==='object'?v:null})(),
 gov:typeof lsGet(K.gov,'حلب')==='string'?lsGet(K.gov,'حلب'):'حلب',
 sort:'best',sub:'',query:'',scrollPos:new Map(),overlay:null,searchFilters:{cat:'',origin:'',max:'',size:'',color:'',stock:false,deal:false},catFilters:{},filtersOpen:{},cartUndo:null,
 prod:{id:null,color:'',size:'',qty:1,img:0,tab:'product',reviews:null},
 draft:Object.assign({name:'',phone:'',gov:'',address:'',notes:'',coupon:'',consent:false,method:'direct',shamRef:'',intl:false,countryCode:'+963'},lsGet(K.draft,{})),
 couponApplied:null,tsToken:'',tsState:'idle',tsWidgetId:null,placing:false,more:{},pendingOrderId:null,lastRouteKey:null,
partial:false,missingCount:0,catalogComplete:false,navDepth:0,userMoved:false,configFresh:false,aiMsgs:[],aiBusy:false,aiFallback:'',aiDegraded:false,aiDraft:'',chatMsgs:[],chatBusy:false,chatStatus:'',chatDraft:'',notifs:lsGet('bushra_notifs_v1',[]),notifUnread:0,visual:{url:'',results:null,ranked:[],sim:{},busy:false,progress:'',pct:0,seq:0,phase:'idle',crop:null,sort:'best',ar:0,regions:[],regionIdx:-1},globalStore:'shein',catsOpen:'',heavyIdxs:[],heavyLoading:false,reviewSummaries:{},reviewDown:false,reviewLists:{},reviewLoading:new Set(),reviewForm:null,myReviewStatus:{}};

function migrateCart(items){ /* ترحيل صيغة قديمة size:"مقاس • لون" */
 if(!Array.isArray(items))return[];
 return items.filter(i=>i&&(i.id||i.productId)).map(i=>{
  let size=typeof i.size==='string'?i.size:String(i.size||''),color=typeof i.color==='string'?i.color:String(i.color||'');
  if(size.includes('•')){const[a,b]=size.split('•').map(s=>s.trim());size=a;if(!color)color=b}
  return{id:i.id||i.productId,name:i.name||'',image:(typeof i.image==='string'&&!i.image.startsWith('data:'))?i.image:'',size,color,
   qty:Math.min(20,Math.max(1,+i.qty||1)),selected:i.selected!==false,priceSyp:+i.priceSyp||0,origin:i.origin||''}})}
function saveCart(){lsSet(K.cart,state.cart);if(state.cart.length&&typeof reportCartInsight==='function')setTimeout(()=>reportCartInsight('cart_session'),0);lsSet(K.cartEdited,Date.now());
 if(!state.cart.length)lsSet(K.cartCleared,Date.now());scheduleAccountSync()}
function saveWish(){lsSet(K.wish,[...state.wish]);lsSet('td_wish_edited_at',Date.now());
 scheduleAccountSync()}

setInterval(()=>{$$('[data-promo-end]').forEach(el=>{const left=+el.dataset.promoEnd-Date.now();if(left<=0){el.closest('.promo-ticker')?.remove();return}el.textContent=String(Math.floor(left/3600000)).padStart(2,'0')+':'+String(Math.floor(left/60000)%60).padStart(2,'0')+':'+String(Math.floor(left/1000)%60).padStart(2,'0')})},1000);
/* ---------- تسعير: سعر نهائي بالليرة فقط في العميل ---------- */
const cfg=()=>state.config||{};
/* سعر الصرف: لا رقم مُخمَّن إطلاقًا. إذا لم يصل من الإعدادات نعيد 0،
   وكل عرض سعر يعتمد عليه يرجع إلى حالة «السعر عند التأكيد» الموجودة أصلًا. */
const rateGlobal=()=>{const r=+cfg().exchangeRate;return r>0?r:0}, rateLocal=()=>{const r=+cfg().localExchangeRate||+cfg().exchangeRate;return r>0?r:0};
const isGlobal=p=>p&&(p.origin==='global'||p.origin==='عالمي');
function roundSyp(n){if(!(n>0))return 0;const step=n<500?5:10;return Math.ceil(n/step)*step}
function baseSyp(p){
 if(!p)return 0;
 if(+p.fixedSyp>0)return +p.fixedSyp;
 if(+p.priceUsd>0)return +p.priceUsd*(isGlobal(p)?rateGlobal():rateLocal());
 return 0}
function priceOf(p){const base=baseSyp(p);const disc=Math.min(90,Math.max(0,+p.discount||0));
 const cur=roundSyp(base*(1-disc/100)),old=disc>0?roundSyp(base):0;
 return{cur,old:old>cur?old:0,disc:old>cur?Math.round(disc):0}}
const priceHtml=(p,cls='')=>{const{cur,old}=priceOf(p);if(!cur)return`<span class="price ${cls}">السعر عند التأكيد</span>`;
 return`<span class="price ${old?'sale':''} ${cls}">${moneyHtml(cur)}</span>`+
 (old?`<span class="old-price">${moneyHtml(old)}</span>`:'')};
const originChip=p=>`<span class="origin-chip ${isGlobal(p)?'global':'local'}">${isGlobal(p)?'عالمي بالطلب':'محلي بالطلب'}</span>`;

/* ---------- تقييمات حقيقية من شراء مؤكد فقط ---------- */
const starsHtml=(n,cls='')=>{const v=Math.max(0,Math.min(5,Number(n)||0));
 return`<span class="stars ${cls}" role="img" aria-label="${v.toFixed(1)} من 5">${[1,2,3,4,5].map(i=>
 `<span class="star ${v>=i-.25?'on':v>=i-.75?'half':''}">★</span>`).join('')}</span>`};
const reviewSummaryOf=id=>state.reviewSummaries[String(id)]||null;
function reviewBadgeHtml(p){const r=reviewSummaryOf(p.id);
 /* v946: الخانة تُحجز فقط ما دام التقييم سيصل؛ بعد فشل الشبكة لا شريط فارغ تحت البطاقات */
 if(!r)return state.reviewDown?'':'<div class="card-rating-slot" aria-hidden="true"></div>';
 if(r.error||!r.count)return'';
 return`<div class="card-rating">${starsHtml(r.average,'sm')}<b class="num">${Number(r.average).toFixed(1)}</b><span>(<span class="num">${r.count}</span>)</span></div>`}
let reviewSummaryTimer=0;const reviewSummaryQueue=new Set();
function queueReviewSummaries(ids){let added=false;
 for(const id of ids||[]){const k=String(id||'');const cur=state.reviewSummaries[k];if(k&&(!cur||cur.error)&&!reviewSummaryQueue.has(k)){reviewSummaryQueue.add(k);added=true}}
 if(!added||reviewSummaryTimer)return;
 reviewSummaryTimer=setTimeout(async()=>{reviewSummaryTimer=0;
  const batch=[...reviewSummaryQueue].slice(0,60);batch.forEach(x=>reviewSummaryQueue.delete(x));
  if(!batch.length)return;
  try{const d=await fetchJson(orderBase()+'/api/reviews?ids='+encodeURIComponent(batch.join(',')),{noRetry:true},7000);
   state.reviewDown=false;
   for(const id of batch)state.reviewSummaries[id]=(d.summaries&&d.summaries[id])||{count:0,average:0};
   /* تحديث النجوم بمكانها فقط: لا render كاملة ولا قفزة تمرير */
   for(const id of batch){const prod=state.byId.get(id);if(!prod)continue;
    /* v944: المعرف على .card-link لا البطاقة؛ الشارة تحل محل خانة محجوزة بنفس الارتفاع فلا قفزة،
       وبطاقة صفر التقييم تبقي الخانة حتى إعادة الرسم التالية حتى لا تنكمش تحت إصبع الزبون */
    document.querySelectorAll('.card-link[data-id="'+CSS.escape(id)+'"]').forEach(link=>{
     const bd=link.closest('.card')?.querySelector('.bd');if(!bd)return;
     const html=reviewBadgeHtml(prod);if(!html)return;
     const slot=bd.querySelector('.card-rating-slot,.card-rating');
     if(slot)slot.outerHTML=html;
     else{const row=bd.querySelector('.price-row'),card=bd.closest('.card'),
      cr=card?card.getBoundingClientRect():null;
      /* v946: بلا خانة محجوزة، الإدراج المتأخر يغيّر ارتفاع البطاقة تحت عين الزبون — يؤجَّل لإعادة الرسم التالية */
      if(row&&!(cr&&cr.bottom>0&&cr.top<innerHeight))row.insertAdjacentHTML('afterend',html)}})}
   if(state.route.name==='product'){const box=$('[data-review-summary]');const cur=state.byId.get(state.prod.id);
    if(box&&cur)box.innerHTML=productRatingHtml(cur)}
  }catch(e){/* فشل واضح بلا تعليق: حالة خطأ قابلة للضغط وإعادة المحاولة،
      لا «جارٍ التحميل» للأبد ولا صفر تقييمات مخترع */
   state.reviewDown=true;
   for(const id of batch)state.reviewSummaries[id]={count:0,average:0,error:true};
   document.querySelectorAll('.card-rating-slot').forEach(el=>el.remove());
   if(state.route.name==='product'){const box=$('[data-review-summary]');
    const cur=state.byId.get(state.prod.id);
    if(box&&cur)box.innerHTML=productRatingHtml(cur)}}
  if(reviewSummaryQueue.size)queueReviewSummaries([]);
 },1400)} /* v922: النجوم بعد استقرار أول شاشة، لا تنافس صور المنتجات على النت الضعيف */
async function ensureProductReviews(id){const k=String(id);
 if((state.reviewLists[k]&&state.reviewLists[k].length)||state.reviewLoading.has(k))return;
 state.reviewLoading.add(k);
 try{const d=await fetchJson(orderBase()+'/api/reviews?productId='+encodeURIComponent(k),{noRetry:true},8000);
  state.reviewLists[k]=Array.isArray(d.reviews)?d.reviews:[];
  state.reviewSummaries[k]=d.summary||{count:0,average:0};
 }catch(e){state.reviewLists[k]=null;state.reviewSummaries[k]={count:0,average:0,error:true}}
 finally{state.reviewLoading.delete(k);
  if(state.route.name==='product'&&String(state.prod.id)===k){
   const box=$('[data-reviews-box]');const cur=state.byId.get(k);
   if(box&&cur)box.innerHTML=reviewsSectionHtml(cur);
   const sb=$('[data-review-summary]');if(sb&&cur)sb.innerHTML=productRatingHtml(cur)}}}
function productRatingHtml(p){const r=reviewSummaryOf(p.id);
 if(!r)return`<button type="button" class="prod-rating muted" data-act="go-reviews">جارٍ تحميل التقييمات…</button>`;
 if(r.error)return`<button type="button" class="prod-rating muted" data-act="go-reviews">تعذّر تحميل التقييمات — اضغط للمحاولة</button>`;
 if(!r.count)return`<button type="button" class="prod-rating muted" data-act="go-reviews">${starsHtml(0)}<span>لا تقييمات بعد — كن أول من يقيّم بعد الشراء</span></button>`;
 return`<button type="button" class="prod-rating" data-act="go-reviews">${starsHtml(r.average)}
  <b class="num">${Number(r.average).toFixed(1)}</b><span class="muted">(<span class="num">${r.count}</span> تقييم شراء مؤكد)</span>${I.chevL}</button>`}
function reviewsSectionHtml(p){const list=state.reviewLists[String(p.id)];
 const r=reviewSummaryOf(p.id);
 if(list===undefined){ensureProductReviews(p.id);
  return`<section class="reviews-sec" id="reviews"><div class="sec-head"><h2>تقييمات الزبائن</h2></div>
  <div class="reviews-empty">جارٍ تحميل التقييمات الحقيقية…</div></section>`}
 if(list===null)return`<section class="reviews-sec" id="reviews"><div class="sec-head"><h2>تقييمات الزبائن</h2></div>
  <div class="reviews-empty"><b>تعذّر تحميل التقييمات</b>
  <span>تحقق من الاتصال ثم أعد المحاولة.</span>
  <button type="button" class="btn" data-act="reviews-retry">إعادة المحاولة</button></div></section>`;
 if(!list.length)return`<section class="reviews-sec" id="reviews"><div class="sec-head"><h2>تقييمات الزبائن</h2></div>
  <div class="reviews-empty">${starsHtml(0,'lg')}<b>لا تقييمات منشورة بعد</b>
  <span>التقييم عندنا من شراء مؤكد فقط، ويظهر هنا بعد مراجعته. اشترِ المنتج وبعد التسليم قيّمه من «طلباتي».</span></div></section>`;
 const dist=[5,4,3,2,1].map(n=>({n,c:list.filter(x=>Math.round(x.stars)===n).length}));
 const photos=list.filter(x=>x.image).slice(0,12);
 return`<section class="reviews-sec" id="reviews"><div class="sec-head"><h2>تقييمات الزبائن</h2>
  <span class="verified-note">شراء مؤكد فقط</span></div>
  <div class="reviews-overview"><div class="reviews-score"><b class="num">${Number(r?r.average:0).toFixed(1)}</b>
   ${starsHtml(r?r.average:0)}<span><span class="num">${r?r.count:list.length}</span> تقييم</span></div>
   <div class="reviews-bars">${dist.map(d=>`<div class="rbar"><span class="num">${d.n}</span><span class="star on">★</span>
    <i><em style="width:${list.length?Math.round(d.c/list.length*100):0}%"></em></i><span class="num">${d.c}</span></div>`).join('')}</div></div>
  ${photos.length?`<div class="review-photos">${photos.map(x=>`<img src="${esc(x.image)}" alt="صورة زبون" loading="lazy">`).join('')}</div>`:''}
  <div class="reviews-list">${list.slice(0,30).map(x=>`<article class="review-card">
   <div class="review-head"><span class="review-ava">${esc(String(x.name||'ز').trim().slice(0,1)||'ز')}</span>
    <span class="review-who"><b>${esc(x.name||'زبون TrendAB')}</b>
    <small><span class="verified-badge">✓ شراء مؤكد</span>${x.color||x.size?' · '+esc([x.color,x.size].filter(Boolean).join(' · ')):''}${x.ts?' · <span class="num" dir="ltr">'+fmtDate(x.ts).split(' · ')[0]+'</span>':''}</small></span>
    ${starsHtml(x.stars,'sm')}</div>
   ${x.text?`<p>${bidiText(x.text)}</p>`:''}
   ${x.image?`<img class="review-img" src="${esc(x.image)}" alt="صورة المنتج من الزبون" loading="lazy">`:''}
  </article>`).join('')}</div></section>`}
const reviewItemKey=(orderId,it)=>String(orderId)+'|'+String(it.id||it.productId||'')+'|'+String(it.color||'')+'|'+String(it.size||'');
function myReviewState(orderId,it){const k=reviewItemKey(orderId,it);
 const local=lsGet('td_my_reviews_v1',{});return state.myReviewStatus[k]||(local&&local[k])||''}
async function checkMyReviews(){const jobs=[];
 for(const o of state.orders){if(orderStage(o.status)<4||!Array.isArray(o.items))continue;
  const last4=String(o.phone||state.profile.phone||state.draft.phone||'').replace(/\D/g,'').slice(-4);
  if(last4.length<4)continue;
  for(const it of o.items){const pid=String(it.id||it.productId||'');if(!pid)continue;
   const k=reviewItemKey(o.id,it);if(state.myReviewStatus[k])continue;
   jobs.push({key:k,orderId:o.id,phoneLast4:last4,productId:pid,color:it.color||'',size:it.size||''})}}
 if(!jobs.length)return;
 try{const d=await fetchJson(orderBase()+'/api/reviews/check',{method:'POST',
  headers:{'Content-Type':'application/json'},body:JSON.stringify({items:jobs.slice(0,60)})},10000);
  let changed=false;for(const r of d.results||[]){if(r.key&&r.status&&state.myReviewStatus[r.key]!==r.status){state.myReviewStatus[r.key]=r.status;changed=true}}
  if(changed&&state.route.name==='track')render();
 }catch(e){}}

/* ---------- صور تدريجية: مقاس العرض فقط، قرب التمرير فقط، حد تزامن ----------
   الروابط السحابية تمر عبر wsrv بمقاسات مضغوطة وsrcset؛ الصورة data: لا تُنسخ
   في DOM إطلاقًا (مرجع بمفتاح قصير في الذاكرة) ولا تُفك إلا عند ظهورها. */
const imgHash=str=>{let h=5381;for(let i=0;i<str.length;i++)h=((h<<5)+h+str.charCodeAt(i))>>>0;
 return h.toString(36)};
const dataImgs=new Map();
/* صور حُمّلت مرة بهذه الجلسة: عند إعادة بناء الصفحة (رجوع للرئيسية/قلب أقسام)
   تظهر فورًا من الكاش بلا بديل رمادي ولا طابور ولا تأجيل — لا إعادة تحميل بالخلف */
const loadedImgUrls=new Set();
/* المقاسات الممررة أصلًا بمستوى كثافة ~2، فلا مضاعفة ثانية: عامل خفيف فقط،
   وينقص فعلًا مع توفير البيانات/الشبكة الضعيفة بدل البقاء عند 1 */
const imgDprFactor=()=>{const c=navigator.connection||{};
 if(c.saveData||/2g/.test(c.effectiveType||''))return .75;
 if(/3g/.test(c.effectiveType||''))return .9;
 return Math.min(1.12,Math.max(.9,(devicePixelRatio||1)/2.4))};
const imgEffW=w=>Math.round(w*imgDprFactor()/10)*10;
function imgUrlRaw(src,w,stamp){if(!src||typeof src!=='string')return'';
 src=src.trim().replace(/^http:\/\//i,'https://').replace(/ /g,'%20');
 if(src.startsWith('data:'))return src;
 const fp=imgHash(src+(stamp||''));
 if(src.startsWith('img/')||src.startsWith('/img/')||src.startsWith('icon-')||src.startsWith('/icon-')){
  const local=src.startsWith('/')?src:'/'+src;
  return local+(local.includes('?')?'&':'?')+'v='+fp}
 if(!/^https:\/\//i.test(src))return'';
 if(/\.(svg|gif|ico)(\?|$)/i.test(src))return src;
 w=Math.max(40,Math.round(w/10)*10);
 const q=w<=220?78:w<=560?82:85;
 if(/^https:\/\/ik\.imagekit\.io\//i.test(src)){
  if(/[?&]ik-s=/.test(src))return src;
  const[base,qs='']=src.split('?');
  const keep=qs.split('&').filter(x=>x&&!/^(tr|tdv)=/.test(x));
  return base+'?tr=w-'+w+',q-'+q+',f-webp&tdv='+fp+(keep.length?'&'+keep.join('&'):'')}
 if(/^https:\/\/([a-z0-9-]+\.)?(publit\.io|publitofiles\.com)\//i.test(src)){
  if(src.includes('?'))return src;
  const m=src.match(/^(https:\/\/[^/]+\/file\/)(?:[a-z]{1,3}_[^/]+(?:,[a-z]{1,3}_[^/]+)*\/)?(.+)$/i);
  if(!m)return src;
  const file=m[2].replace(/\.(jpe?g|png|webp|avif|heic|tiff?)$/i,'.webp');
  return m[1]+'c_limit,w_'+w+',q_'+q+'/'+file}
 /* ibb وغيره: نسخة wsrv الخفيفة أولًا لكنها لا تحبس الصورة — عند تعثّرها
    يبدأ الأصل فورًا بالتوازي (انظر startImg) فلا فراغ عشرات الثواني */
 return'https://wsrv.nl/?url='+encodeURIComponent(src.replace(/^https:\/\//,''))+
  '&w='+w+'&output=webp&q='+q+'&tdv='+fp}
const imgUrl=(src,w,stamp)=>imgUrlRaw(src,imgEffW(w),stamp);
function imgTag(src,w,alt='',stamp='',prio=false,opts={}){
 if(!src||typeof src!=='string')return'';
 const isData=src.startsWith('data:');
 let key='';if(isData){key='d'+imgHash(src)+'_'+src.length+'_'+imgHash(src.slice(-4096));if(!dataImgs.has(key))dataImgs.set(key,src)}
 const url=isData?'':imgUrl(src,w,stamp);if(!isData&&!url)return'';
 const warm=!isData&&loadedImgUrls.has(url);
 /* srcset حقيقي للصور المباشرة/الدافئة فقط: المتصفح يختار مقاس شاشته.
    صور الطابور تبقى رابطًا واحدًا بمقاس مخفّض، لأن سباق التحقق ينزّل
    الرابط الأوسط نفسه فلا تنزيل مزدوج بمقاسين لنفس الصورة. */
 const canSet=!isData&&/^https:\/\//.test(url)&&!/(^|\/)img\//.test(url);
 const midW=imgEffW(w);
 const srcset=canSet?[...new Set([Math.round(midW*.66/10)*10,midW,Math.round(midW*1.34/10)*10])]
  .map(x=>imgUrlRaw(src,x,stamp)+' '+x+'w').join(', '):'';
 const direct=opts.direct||warm;
 /* alt الممرر يصل كما هو مهربًا لقارئ الشاشة/الأتمتة، وCSS يمنع ظهوره
    نصًا مرئيًا أو أيقونة مكسورة داخل البطاقة عند فشل الصورة */
 return`<img ${isData?`data-imgkey="${key}"`:direct?`src="${esc(url)}" data-raw="${esc(src)}"${warm?' class="ld"':''}`:`data-src="${esc(url)}" data-raw="${esc(src)}"`}`+
  `${direct&&srcset?` srcset="${esc(srcset)}" sizes="${Math.max(40,Math.round(w/2))}px"`:''}`+
  ` data-w="${w}" alt="${esc(alt||'')}" decoding="async" loading="${prio?'eager':'lazy'}"`+
  `${prio?' fetchpriority="high" data-prio="1"':''}${opts.defer&&!warm?' data-defer="1"':''}>`}
let imgIO=null;const imgSeen=new WeakSet(),imgLoading=new WeakSet(),imgAgain=new WeakMap(),imgCancel=new WeakMap(),imgRetryT=new WeakMap(),imgFinish=new WeakMap();const imgActiveSet=new Set();
const imgQueue=[];let imgActive=0;
const imgConcurrency=()=>{const c=navigator.connection||{};
 return(c.saveData||/2g/.test(c.effectiveType||''))?2:/3g/.test(c.effectiveType||'')?3:4};
const imgDist=im=>{const r=im.getBoundingClientRect();
 const dy=r.bottom<0?-r.bottom:r.top>innerHeight?r.top-innerHeight:0;
 const dx=r.right<0?-r.right:r.left>innerWidth?r.left-innerWidth:0;
 return Math.hypot(dx,dy)};
function pumpImgs(){
 while(imgActive<imgConcurrency()&&imgQueue.length){
  let bi=-1,bd=1e18;
  imgQueue.forEach((q,i)=>{if(!q.isConnected)return;
   const d=q.dataset.prio?-1e9:imgDist(q);
   if(d<bd){bd=d;bi=i}});
  if(bi<0){imgQueue.length=0;break}
  const im=imgQueue.splice(bi,1)[0];
  if(!im.dataset.prio&&imgDist(im)>900){imgSeen.delete(im);imgLoading.delete(im);
   if(imgIO)imgIO.observe(im);continue}
  imgActive++;startImg(im,()=>{imgActive--;pumpImgs()})}}
/* عند التنقل: طابور الصفحة السابقة وسباقاتها لا تحجز خانات الصفحة الجديدة */
function cancelStaleImgs(){
 for(let i=imgQueue.length-1;i>=0;i--)if(!imgQueue[i].isConnected){
  imgLoading.delete(imgQueue[i]);imgSeen.delete(imgQueue[i]);imgQueue.splice(i,1)}
 for(const im of[...imgActiveSet])if(!im.isConnected){
  const f=imgFinish.get(im);if(f)f()}
 pumpImgs()}
function queueImg(im){if(imgLoading.has(im))return;imgLoading.add(im);
 if(im.dataset.prio)imgQueue.unshift(im);else imgQueue.push(im);pumpImgs()}
function observeImgs(root=document){
 if(!imgIO)imgIO=new IntersectionObserver(es=>{for(const e of es){
   if(e.isIntersecting){queueImg(e.target);imgIO.unobserve(e.target)}}},
  {rootMargin:((navigator.connection||{}).saveData||/2g/.test((navigator.connection||{}).effectiveType||''))?'180px 80px 320px 80px':'350px 220px 650px 220px'});
 $$('img.ld[src]',root).forEach(im=>{try{im.closest('.slide,.gallery')?.classList.add('img-ready')}catch(e){}});
 /* صورة مباشرة اكتملت قبل المراقبة: تُعلَّم جاهزة فلا تبقى شفافة */
 $$('img[src]:not(.ld):not([data-src])',root).forEach(im=>{
  if(im.complete&&im.naturalWidth)markReady(im);
  else if(!im.dataset.directWatch){im.dataset.directWatch='1';
   im.addEventListener('load',()=>{if(im.naturalWidth)markReady(im)},{once:true});
   im.addEventListener('error',()=>markFailed(im),{once:true})}});
 $$('img[data-src],img[data-imgkey]',root).forEach(im=>{
  if(imgSeen.has(im))return;imgSeen.add(im);
  if(im.dataset.prio)queueImg(im);
  /* المؤجلة (شرائح بانر) تخضع للتقاطع الفعلي، لا مؤقّت يطلبها خارج الشاشة */
  else imgIO.observe(im)});
 /* v981: شبكة أمان — إذا ما وصل تقاطع المراقب (متصفح بطيء أو تمرير سريع) تُحمَّل صور ما يقرب من الشاشة بعد ٣ ثوانٍ */
 setTimeout(()=>{try{$$('img[data-src]').forEach(im=>{if(im.getAttribute('src'))return;
   if(imgDist(im)<innerHeight*2){const u=im.getAttribute('data-src');if(u){im.setAttribute('src',u);im.removeAttribute('data-src');
     const rdy=()=>{if(im.naturalWidth)im.classList.add('ld')};
     if(im.complete&&im.naturalWidth)rdy();else im.addEventListener('load',rdy,{once:true})}}})}catch(e){}},3000);
 /* v983: صورة وصلت قبل ما يترصّد لها المراقب تضل opacity:0 — بطاقات رمادية وأشرطة بانر فاضية. كنسة تُعلّم الواصل جاهزاً */
 const sweepLoaded=()=>{try{$$('img[src]').forEach(im=>{if(!im.classList.contains('ld')&&im.complete&&im.naturalWidth)im.classList.add('ld')})}catch(e){}};
 setTimeout(sweepLoaded,900);setTimeout(sweepLoaded,2500);setTimeout(sweepLoaded,6000)}
 /* v983: زر واتساب العائم ما يغطي دوائر الفئات — يُخفى بعد ما يوقف التمرير إذا تلامس فعلاً */
 let floGuardT=0;
 /* v984: الأزرار العائمة ما تختفي أبداً — بتنزاح لأقرب فراغ فوق الدائرة المتلامسة */
 const floGuard=()=>{try{const fl=document.querySelector('[data-floaters],.floaters');if(!fl||!fl.style)return;
   fl.style.transform='';const fr=fl.getBoundingClientRect();if(!fr.width)return;
   let lift=0;
   document.querySelectorAll('.circle').forEach(c=>{const r=c.getBoundingClientRect();
     const hit=!(r.right<fr.left||r.left>fr.right||(r.bottom-lift)<fr.top||(r.top-lift)>fr.bottom);
     if(hit){const need=(fr.bottom-lift)-r.top;if(need>0&&need<120)lift=Math.max(lift,need+6)}});
   fl.style.transform=lift?'translateY('+(-lift)+'px)':''}catch(e){}};
 const floGuardSoon=()=>{clearTimeout(floGuardT);floGuardT=setTimeout(floGuard,250)};
 window.addEventListener('scroll',floGuardSoon,{passive:true});
 window.addEventListener('resize',floGuardSoon,{passive:true});
 setTimeout(floGuard,1500);
const markReady=im=>{im.classList.add('ld');delete im.dataset.failed;
 im.removeAttribute('title');
 try{im.closest('.img-failed')?.classList.remove('img-failed')}catch(e){}
 if(im.src)loadedImgUrls.add(im.src);if(im.currentSrc)loadedImgUrls.add(im.currentSrc);if(im.dataset.src)loadedImgUrls.add(im.dataset.src);
 try{im.closest('.slide,.gallery')?.classList.add('img-ready')}catch(e){}};
const markFailed=im=>{im.dataset.failed='1';im.title='اضغط لإعادة تحميل الصورة';
 try{im.closest('.im,.slide,.gallery,.thumb,.ss-thumb,.ai-thumb,.imgbox,.cat-sub-im,.notif-im,.maybe-row .im')?.classList.add('img-failed')}catch(e){}};
/* سباق مرشحين: الأول (مصغّر خفيف) يبدأ فورًا، وإن تعثّر أكثر من مهلة قصيرة
   أو أخطأ يبدأ البديل (الأصل) بالتوازي — أول نجاح يُعرض والباقي يُلغى.
   لا انتظار متسلسل 4.5ث × بدائل × جولات كما كان. */
function raceImg(cands,onOk,onFail,cors=false){
 let settled=false;const pres=[];
 const launch=i=>{
  if(settled||i>=cands.length)return;
  const pre=new Image();pres[i]=pre;let done=false;
  const fail=()=>{if(done||settled)return;done=true;clearTimeout(stall);clearTimeout(hedge);
   if(pres.every((p,j)=>!p||j===i||p._failed)&&i+1>=cands.length){settled=true;onFail()}
   else launch(i+1)};
  const stall=setTimeout(fail,cands[i].stall||7000);
  const hedge=i+1<cands.length&&cands[i].hedge>0?setTimeout(()=>launch(i+1),cands[i].hedge):null;
  pre.onload=()=>{if(done||settled)return;
   if(!pre.naturalWidth){fail();return}
   done=true;settled=true;clearTimeout(stall);clearTimeout(hedge);
   pres.forEach((p,j)=>{if(p&&j!==i){try{p.src=''}catch(e){}}});
   const show=()=>onOk(cands[i].url);
   if(pre.decode){let shown=false;const once=()=>{if(!shown){shown=true;show()}};
    setTimeout(once,120);pre.decode().then(once,once)}
   else show()};
  pre.onerror=()=>{pre._failed=true;fail()};
  if(cors)pre.crossOrigin='anonymous';
  pre.src=cands[i].url;
  if(pre.complete&&pre.naturalWidth)pre.onload()};
 launch(0);
 return()=>{settled=true;pres.forEach(p=>{if(p)try{p.src=''}catch(e){}})}}
function imgCandidates(src,raw,w){
 const rawAbs=/^https:\/\//i.test(raw||'')?raw:'';
 const c=navigator.connection||{};
 const weak=!!c.saveData||/2g|3g/.test(c.effectiveType||'')||(c.downlink>0&&c.downlink<1.5);
 /* الأصل الثقيل لا يبدأ بالتوازي على نت ضعيف أبدًا: يبدأ فقط عند خطأ
    المصغّر أو تجاوز مهلته، وعلى نت جيد بعد مهلة سخية لا 1.3 ثانية */
 const list=[{url:src,hedge:weak?0:3500,stall:8000}];
 if(rawAbs&&rawAbs!==src)list.push({url:rawAbs,hedge:0,stall:10000});
 return list}
function startImg(im,done){
 let finished=false;
 const finish=()=>{if(finished)return;finished=true;im.dataset.done='1';
  imgActiveSet.delete(im);imgFinish.delete(im);
  const cx=imgCancel.get(im);if(cx){imgCancel.delete(im);try{cx()}catch(e){}}
  const rt=imgRetryT.get(im);if(rt){clearTimeout(rt);imgRetryT.delete(im)}
  done()};
 imgActiveSet.add(im);imgFinish.set(im,finish);
 setTimeout(finish,10000);
 if(im.dataset.imgkey){const src=dataImgs.get(im.dataset.imgkey);
  im.onload=()=>{if(im.naturalWidth)markReady(im);finish()};
  im.onerror=()=>{markFailed(im);finish()}; /* لا حذف: البديل بمقاسه وقابل للضغط */
  if(src)im.src=src;else{markFailed(im);finish()}
  if(im.complete&&im.naturalWidth)markReady(im);
  return}
 const src=im.dataset.src;if(!src){finish();return}
 const cands=imgCandidates(src,im.dataset.raw||'',+im.dataset.w||400);
 const attempt=()=>{
  if(!im.isConnected){finish();return}
  const cancel=raceImg(cands,url=>{
   imgCancel.delete(im);
   if(!im.isConnected){finish();return}
   im.removeAttribute('srcset');im.src=url;markReady(im);finish()},
  ()=>{
   imgCancel.delete(im);
   if(!im.isConnected){finish();return}
   const round=imgAgain.get(im)||0;
   /* إعادة واحدة فقط وبشرط القرب من الشاشة: لا 3 جولات × سباقين لصورة واحدة */
   if(round<1&&imgDist(im)<=900){imgAgain.set(im,round+1);
    imgRetryT.set(im,setTimeout(()=>{imgRetryT.delete(im);
     if(im.isConnected&&!im.classList.contains('ld'))attempt()},2500));return}
   if(imgDist(im)>900){imgSeen.delete(im);imgLoading.delete(im);
    delete im.dataset.done;if(imgIO)imgIO.observe(im);finish();return}
   markFailed(im);finish()});
  imgCancel.set(im,cancel)};
 attempt()}
function loadImg(im){queueImg(im)}
/* أي صورة مباشرة خارج الطابور (دائرة/شعار/رسالة) تفشل: لا أيقونة مكسورة.
   صورة منتج مباشرة تُعاد عبر الطابور ببديلها، وغيرها تُخفى بهدوء بمقاسها. */
document.addEventListener('error',e=>{
 const im=e.target;if(!im||im.tagName!=='IMG')return;
 if(im.dataset.src||im.dataset.imgkey||im.classList.contains('lb-img')||im.classList.contains('visual-preview'))return;
 if(im.dataset.raw&&!im.dataset.directRetry){im.dataset.directRetry='1';
  im.classList.remove('ld');im.dataset.src=im.getAttribute('src')||'';
  im.removeAttribute('src');imgSeen.delete(im);imgLoading.delete(im);queueImg(im);return}
 im.classList.add('img-broken');markFailed(im)},true);
document.addEventListener('click',e=>{const im=e.target.closest?.('img[data-failed]');if(!im)return;
 e.preventDefault();e.stopPropagation();delete im.dataset.failed;im.removeAttribute('title');
 imgAgain.delete(im);imgLoading.delete(im);imgSeen.delete(im);queueImg(im)},true);
window.addEventListener('online',()=>{$$('img[data-failed]').forEach(im=>{
 delete im.dataset.failed;im.removeAttribute('title');imgAgain.delete(im);imgLoading.delete(im);imgSeen.delete(im);
 if(im.isConnected)queueImg(im)})});

/* ---------- أيقونات خطية ---------- */
const I={
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
 menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
 bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M18 9a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/></svg>',
 chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5Z"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
 expand:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/></svg>',
 gallery:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m5.5 17 4.2-4.2 3 3 2.5-2.5 3.3 3.7"/></svg>',
 phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>',
 mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.4"/><path d="m4 7 8 6 8-6"/></svg>',
 globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>',
 heart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.9-10-9.3C.4 8.6 2.2 4.9 5.6 4.2c2-.4 4.1.5 6.4 2.7 2.3-2.2 4.4-3.1 6.4-2.7 3.4.7 5.2 4.4 3.6 7.5C19.5 16.1 12 21 12 21Z"/></svg>',
 cart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 12.2a1.6 1.6 0 0 0 1.6 1.3h8.9a1.6 1.6 0 0 0 1.6-1.3L21 8H6"/><circle cx="10" cy="21" r="1.3"/><circle cx="18" cy="21" r="1.3"/></svg>',
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="m4 11 8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1Z"/></svg>',
 grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/></svg>',
 user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/></svg>',
 shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 3 5 5.6v5.2c0 4.6 3 8 7 9.7 4-1.7 7-5.1 7-9.7V5.6Z"/><path d="m9 11.6 2.2 2.2L15.4 9.6"/></svg>',
 truck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>',
 card:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="6" width="18" height="13" rx="2.4"/><path d="M3 10.5h18"/></svg>',
 layers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5"/></svg>',
 share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="6" cy="12" r="2.6"/><circle cx="17.5" cy="5.5" r="2.6"/><circle cx="17.5" cy="18.5" r="2.6"/><path d="m8.4 10.8 6.7-4M8.4 13.2l6.7 4"/></svg>',
 trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13"/></svg>',
 box:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/></svg>',
 tg:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.9 4.6 19 19.3c-.2 1-.8 1.2-1.6.8l-4.5-3.3-2.2 2.1c-.2.2-.4.4-.9.4l.3-4.6L18.5 7c.4-.3-.1-.5-.6-.2L7.6 13.3 3.2 11.9c-1-.3-1-1 .2-1.4l17.3-6.7c.8-.3 1.5.2 1.2.8Z"/></svg>',
 chevL:'<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.5 5-7 7 7 7"/></svg>',
 chevR:'<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.5 5 7 7-7 7"/></svg>',
 chevD:'<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 9.5 7 7 7-7"/></svg>',
 chevU:'<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 14.5 7-7 7 7"/></svg>',
 backR:'<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>',
 wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2Z"/></svg>'};
const waLink=text=>{let n=String(cfg().whatsappNumber||'').replace(/\D/g,'');
 if(n.startsWith('00'))n=n.slice(2);if(n.length<9||n.length>15)n='905352939405';
 return`https://wa.me/${n}?text=${encodeURIComponent(text)}`};

/* ---------- بيانات تدريجية ----------
   الكتالوج لا يُنزَّل دفعة واحدة أبدًا: إعدادات خفيفة + منتجات بدفعات صغيرة
   من RTDB. الدفعة الثقيلة (صور data: داخلها) تُكشف من ترويسة الحجم قبل
   تنزيل جسمها وتُؤجَّل لآخر الطابور، فتظهر أول شاشة من الدفعات الخفيفة.
   المهلة على توقف البايتات لا على الزمن الكلي، ورجوع الاتصال يعافي وحده. */
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open('trendab-v815',1);
 r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function idbGet(k){try{const db=await idb();return await new Promise(res=>{const q=db.transaction('kv').objectStore('kv').get(k);
 q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)})}catch(e){return null}}
async function idbSet(k,v){try{const db=await idb();db.transaction('kv','readwrite').objectStore('kv').put(v,k)}catch(e){}}
async function idbDel(k){try{const db=await idb();db.transaction('kv','readwrite').objectStore('kv').delete(k)}catch(e){}}
const boolish=v=>v===true||v==='true'||v===1;
const str=v=>typeof v==='string'?v:(v==null?'':String(v));
/* v914: مقاس واحد بصيغة واحدة في كل مكان. البيانات الحية فيها
   «ستاندر» و«ستندر» و«فري سايز» وXXL بجانب 2XL وXXXL بجانب 3XL،
   فكانت لوحة التصفية تعرض المقاس نفسه مكررًا ومبعثرًا بلا ترتيب
   وتقطع القائمة عند 24. التوحيد هنا من الأساس: تنظيف المنتج نفسه
   يوحّد صيغه ويرتّبها، والتصفية تقارن بالصيغة الموحدة نفسها،
   فاختيار شريحة واحدة يجمع منتجات كل الصيغ القديمة. */
function sizeCanon(v){
 const raw=str(v).trim().replace(/\s+/g,' ');if(!raw)return'';
 const n=raw.replace(/[٠-٩]/g,d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
  .replace(/[ً-ٰٟـ]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه')
  .replace(/ى/g,'ي').toLowerCase().trim();
 const compact=n.replace(/[\s\-_]+/g,'');
 if(['ستاندر','ستندر','ستاندرد','ستندرد','ستاندارت','standard','std',
  'قياسي','مقاسقياسي','مقاسواحد','قياسواحد','فريسايز','freesize',
  'free','onesize','موحد','مقاسموحد'].includes(compact))return'ستاندر';
 const letter={xxs:'XXS',xs:'XS',s:'S',m:'M',l:'L',xl:'XL',
  xxl:'2XL','2xl':'2XL','2x':'2XL',xxxl:'3XL','3xl':'3XL','3x':'3XL',
  xxxxl:'4XL','4xl':'4XL','4x':'4XL',xxxxxl:'5XL','5xl':'5XL','5x':'5XL',
  '6xl':'6XL','6x':'6XL'};
 if(letter[compact])return letter[compact];
 let m=n.match(/^(\d+(?:\.\d+)?)$/);
 if(m)return String(parseFloat(m[1]));
 m=n.match(/^(\d+(?:\.\d+)?)\s*[-–—/]\s*(\d+(?:\.\d+)?)$/);
 if(m)return parseFloat(m[1])+'-'+parseFloat(m[2]);
 m=n.match(/^(\d+(?:\.\d+)?)\s*(سنه|سنوات|عام|اعوام|years?|yrs?)$/);
 if(m){const a=parseFloat(m[1]);return a+' '+(a<=2?'سنة':'سنوات')}
 return raw}
function sizeSortRank(label){
 if(label==='ستاندر')return[5,0,''];
 let m=label.match(/^(\d+(?:\.\d+)?)$/);
 if(m)return[0,parseFloat(m[1]),''];
 m=label.match(/^(\d+(?:\.\d+)?)-(\d+(?:\.\d+)?)$/);
 if(m)return[0,parseFloat(m[1]),label];
 m=label.match(/^(\d+(?:\.\d+)?) (?:سنة|سنوات)$/);
 if(m)return[1,parseFloat(m[1]),''];
 const i=['XXS','XS','S','M','L','XL','2XL','3XL','4XL','5XL','6XL'].indexOf(label);
 if(i>=0)return[2,i,''];
 return[3,0,label]}
/* الترتيب المنطقي: أرقام تصاعديًا، أعمار الأطفال، XS حتى 6XL،
   أي نص آخر، و«ستاندر» أخيرًا دائمًا */
function sortSizes(list){return[...list].sort((a,b)=>{
 const ra=sizeSortRank(a),rb=sizeSortRank(b);
 return ra[0]-rb[0]||ra[1]-rb[1]||
  String(ra[2]).localeCompare(String(rb[2]),'ar')})}
function uniqSizes(values){
 return sortSizes([...new Set(values.map(sizeCanon).filter(Boolean))])}
function cleanSizes(p){let raw=p.sizes;
 if(typeof raw==='string')raw=raw.split(/[,،]/);
 if(raw&&typeof raw==='object'&&!Array.isArray(raw))raw=Object.values(raw);
 let sizes=uniqSizes(Array.isArray(raw)?raw:[]);
 if(!sizes.length)return sizes;
 const cats=(str(p.category)+' '+str(p.subCategory)+' '+[].concat(p.alsoIn||[],p.extraCategories||[],p.categories||[]).join(' ')).toLowerCase();
 const nonCloth=/ساعات وإلكترونيات|إلكترون|الكترون|هاتف|سماع|عطر|حقيب|شنط|محفظ|نظار/.test(cats)&&!/حزام|سوار/.test(cats);
 const letter=/^(xxs|xs|s|m|l|xl|xxl|xxxl|[2-6]xl|free|قياس واحد|صغير|وسط|كبير)$/i;
 if(nonCloth)sizes=sizes.filter(x=>!letter.test(x));
 return sizes}
const sarNum=(v,def,min,max)=>{if(v==null||v==='')return def;const n=+v;
 return Number.isFinite(n)&&n>=min&&n<=max?n:def};
const sarFee=()=>sarNum(cfg().sarFee,7.5,0,1000);
const sarRate=()=>sarNum(cfg().sarRate,41,0.01,10000);
function transformProduct(p,seenData){
 if(!p||typeof p!=='object'||!p.id||boolish(p.hidden)||boolish(p.isDraft))return null;
 const img=v=>{v=str(v);if(!v)return'';
  if(v.startsWith('data:')){ /* نفس الصورة مكررة ٣ مرات في البيانات: مرجع واحد */
   if(!seenData.has(v))seenData.set(v,v);return seenData.get(v)}
  return v};
 const ci={};if(p.colorImages&&typeof p.colorImages==='object')
  for(const[k,v]of Object.entries(p.colorImages))if(v)ci[String(k).trim()]=img(v);
 /* سعر نهائي واحد: حقول المصدر/الربح لا تدخل حالة العميل ولا تخزينه أبدًا.
    sarFee/sarRate من إعدادات المتجر، والافتراضي هو الحالي حرفيًا (7.5/41)
    فلا يتغير أي سعر ما لم يغيّرهما الأدمن فعلًا؛ نفس صيغة الووركر. */
 const sarFinal=(str(p.priceMode)==='SAR'&&+p.sourceSar>0)
  ?(+p.sourceSar+sarFee())*sarRate()+(+p.profitSyp||0):0;
 return{id:String(p.id),name:str(p.name),category:str(p.category),
  subCategory:str(p.subCategory),brand:str(p.brand),origin:str(p.origin)||'local',
  priceMode:sarFinal?'SYP':str(p.priceMode),
  fixedSyp:sarFinal||+p.fixedSyp||0,priceUsd:+p.priceUsd||0,
  discount:+p.discount||0,
  inStock:p.inStock!==false&&p.inStock!=='false',image:img(p.image),
  images:Array.isArray(p.images)?p.images.filter(Boolean).map(img):[],
  colors:Array.isArray(p.colors)?[...new Set(p.colors.filter(Boolean).map(x=>str(x).trim()).filter(Boolean))]:[],
  colorImages:ci,sizes:cleanSizes(p),
  desc:str(p.desc),specs:str(p.specs),material:str(p.material),occasion:str(p.occasion),season:str(p.season),care:str(p.care),sizeChart:str(p.sizeChart),dealEndAt:str(p.dealEndAt),updatedAt:+p.updatedAt||0,
  alsoIn:[...(Array.isArray(p.alsoIn)?p.alsoIn:[]),...(Array.isArray(p.extraCategories)?p.extraCategories:[]),...(Array.isArray(p.categories)?p.categories:[]),...(Array.isArray(p.extraCats)?p.extraCats:[])].filter(Boolean).map(str)}}
const CONFIG_KEEP=['whatsappNumber','telegramUrl','facebookUrl','apkDownloadUrl','latestAppVersion','aiProxyUrl',
 'pushWorkerUrl','heroSlides','heroTitle','heroSub','heroBadge','heroImage','categoryImages',
 'apiBase','dynamicCategories','dynamicSubCategories','customCategories','customSubCategories','removedCategories','removedSubCategories','renamedSubCategories','promoCouponCode','promoCouponPercent','promoEnabled','fontChoice','legalReturnPolicy','legalAssistantPrivacy','legalInvoiceFooter','shamCashName',
 'shamCashNumber','shamCashQr','shamCashName2','shamCashNumber2','shamCashQr2','payMethods',
 'exchangeRate','localExchangeRate','sarFee','sarRate','turnstileSiteKey','firebaseConfig','firebaseApiKey',
 'design','brandName','brandSub','footerTagline','footerCredit','trust1','trust2','trust3','logoImage','fontFamily','cardRadius','customButtons','categoryLabels','categoryPhotos','hiddenQuickTabs','promoBarEnabled','promoText','promoTickerEnabled','promoTickerText','promoTickerEnd','couponEnabled','proSettings','proCfg','siteIdentity','usdShip','story1Img','story2Img','story3Img','story4Img','story1Label','story2Label','story3Label','story4Label'];
const cleanBrand=v=>{v=str(v).trim();return /^(?:TrendAB(?:\s*\|\s*تريند أَب)?|تريند أَب)$/i.test(v)?v:'TrendAB'};
const cleanBrandText=v=>{v=str(v);return /online|أونلاين|اونلاين/i.test(v)&&!/TrendAB|تريند أَب/i.test(v)?'':v};
/* أزرار قديمة مزروعة من إعدادات سابقة (ملابس رجالية/إلكترونيات…) لا تظهر أبدًا
   مهما بقيت في السحابة أو كاش الجهاز؛ زر جديد ينشئه الأدمن فعلًا (btn_…) يبقى. */
/* تطبيع اسم قسم للمقارنة فقط: تشكيل وتطويل وأشكال الألف والياء لا تصنع
   قسمًا توأمًا («وصل حديثًا» و«وصل حديثاً» و«وصل حديثا» اسم واحد) */
const normCatName=v=>String(v||'').replace(/[\u064b-\u0652\u0670\u0640]/g,'')
 .replace(/[إأآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')
 .replace(/[^\u0600-\u06FF\s]/g,' ').replace(/\s+/g,' ').trim();
/* الأقسام الثابتة لا تُولَّد ديناميكيًا أبدًا مهما جاء اسمها من الإعدادات
   أو category/alsoIn لأي منتج، فلا توأم في التبويبات/الدرج/رفوف الرئيسية */
const FIXED_CAT_NORMS=new Set(['الكل','وصل حديثًا','التخفيضات','محلي بالطلب','عالمي'].map(normCatName));
const LEGACY_BTN_LABELS=new Set(['عروض اليوم','وصل حديثاً','وصل حديثا','ملابس نسائية','ملابس رجالية','ساعات وإلكترونيات','إلكترونيات','أطفال'].map(normCatName));
const cleanCustomButtons=list=>(Array.isArray(list)?list:[]).filter(b=>{
 if(!b||typeof b!=='object'||!b.label||!b.action)return false;
 const id=String(b.id||'');if(/^btn_\d+$/.test(id))return true;
 if(/^b[1-6]$/.test(id))return false;
 return !LEGACY_BTN_LABELS.has(normCatName(b.label))});
function transformConfig(c){
 c=c&&typeof c==='object'?c:{};const config={};
 for(const k of CONFIG_KEEP)if(c[k]!==undefined)config[k]=c[k];
 if(!Array.isArray(config.heroSlides))config.heroSlides=[];
 config.heroSlides=config.heroSlides.filter(x=>x&&typeof x==='object'&&x.image);
 if(!config.categoryImages||typeof config.categoryImages!=='object')config.categoryImages={};
 if(config.categoryPhotos&&typeof config.categoryPhotos==='object')
  for(const[k,v]of Object.entries(config.categoryPhotos))if(v&&!config.categoryImages[k])config.categoryImages[k]=v;
 config.promoEnabled=boolish(config.promoEnabled);
 config.couponEnabled=config.couponEnabled===undefined?config.promoEnabled:boolish(config.couponEnabled);
 config.promoBarEnabled=boolish(config.promoBarEnabled);
 config.promoTickerEnabled=boolish(config.promoTickerEnabled);
 config.design=sanitizeDesign(config.design);
 config.brandName=cleanBrand(config.brandName);
 if(config.siteIdentity&&typeof config.siteIdentity==='object'){config.siteIdentity={...config.siteIdentity,brandName:cleanBrand(config.siteIdentity.brandName),invoiceFooterThanks:cleanBrandText(config.siteIdentity.invoiceFooterThanks),footerTagline:cleanBrandText(config.siteIdentity.footerTagline)}}
 for(const k of['brandSub','footerTagline','footerCredit','trust1','trust2','trust3'])if(config[k])config[k]=cleanBrandText(config[k]);
 config.customButtons=cleanCustomButtons(config.customButtons);
 if(!Array.isArray(config.hiddenQuickTabs))config.hiddenQuickTabs=[];
 if(!config.categoryLabels||typeof config.categoryLabels!=='object')config.categoryLabels={};
 if(!config.proSettings||typeof config.proSettings!=='object')config.proSettings=config.proCfg&&typeof config.proCfg==='object'?config.proCfg:{};
 return config}
/* نسخة التخزين: بلا صور data: وبلا كود/نسبة كوبون على الجهاز */
const lightForStore=t=>({version:t.version,complete:t.complete!==undefined?!!t.complete:('missing' in t?(t.missing||0)===0:false),config:(()=>{const c={...t.config};
   delete c.promoCouponCode;delete c.promoCouponPercent;return c})(),
 products:sanitizePricing(t.products.filter(p=>!productHasData(p)))});
const productHasData=p=>p.image.startsWith('data:')||
 (p.images||[]).some(x=>x.startsWith('data:'))||
 Object.values(p.colorImages||{}).some(x=>x.startsWith('data:'));
function sanitizePricing(list){for(const p of list||[]){if(!p)continue;
  if(+p.sourceSar>0&&!(+p.fixedSyp>0))p.fixedSyp=(+p.sourceSar+sarFee())*sarRate()+(+p.profitSyp||0);
  delete p.sourceSar;delete p.profitSyp;if(p.priceMode==='SAR')p.priceMode='SYP'}return list}
function applyData(t){if(t.config&&t.config.design)applyDesign(t.config.design);state.catalogComplete=t.complete!==undefined?!!t.complete:('missing' in t?(t.missing||0)===0:false);state.config=transformConfig(t.config||{});applyFont(); /* كاش جهاز قديم يمر بنفس التنقية: لا اسم قديم ولا أزرار قديمة، قبل التسعير */
 sanitizePricing(t.products);t.products.forEach(p=>{p.sizes=cleanSizes(p)});state.products=t.products;
 if(state.route.name==='checkout')setTimeout(()=>mountTurnstile(),0);state.byId=new Map(t.products.map(p=>[p.id,p]));state.configFresh=!!t.freshConfig;state.version=t.version;state.loaded=true;
 if(!state.couponApplied&&state.draft.coupon&&state.config.couponEnabled){
  const _dc=state.draft.coupon.trim().toUpperCase();
  const _lc=String(state.config.promoCouponCode||'').toUpperCase();
  if(_lc&&_dc===_lc&&+state.config.promoCouponPercent>0)
   state.couponApplied={code:_dc,percent:Math.min(90,+state.config.promoCouponPercent)};
  else if(!_lc&&!state._couponRechecked){state._couponRechecked=true;
   fetchJson(orderBase()+'/api/coupon-check',{method:'POST',
    headers:{'Content-Type':'application/json'},body:JSON.stringify({code:_dc})},9000)
    .then(d=>{if(d&&d.valid&&+d.percent>0){state.couponApplied={code:_dc,percent:Math.min(90,+d.percent)};
     if(['cart','checkout'].includes(state.route.name))render()}}).catch(()=>{})}}
 state.loadError=false;rebuildCats()}
/* جلب بمهلة توقف: إن كانت البايتات تصل لا نقطع مهما طال التحميل */
async function fetchStall(url,{stallMs=15000,maxBytes=0}={}){
 const ctl=new AbortController();let timer=null;
 const arm=()=>{clearTimeout(timer);timer=setTimeout(()=>ctl.abort(),stallMs)};
 arm();
 try{
  const res=await fetch(url,{cache:'no-store',signal:ctl.signal});
  if(!res.ok)throw new Error('HTTP '+res.status);
  const len=+res.headers.get('content-length')||0;
  if(maxBytes&&len>maxBytes){ctl.abort();
   const e=new Error('heavy');e.heavy=true;e.bytes=len;throw e}
  if(!res.body||!res.body.getReader)return await res.json();
  const reader=res.body.getReader(),chunks=[];let total=0;
  for(;;){const{done,value}=await reader.read();if(done)break;
   arm();total+=value.length;chunks.push(value);
   if(maxBytes&&total>maxBytes){ctl.abort();
    const e=new Error('heavy');e.heavy=true;e.bytes=total;throw e}}
  const buf=new Uint8Array(total);let off=0;
  for(const c of chunks){buf.set(c,off);off+=c.length}
  return JSON.parse(new TextDecoder().decode(buf));
 }finally{clearTimeout(timer)}}
const CHUNK=24,HEAVY_BYTES=120000;
let loadGen=0,loadRunning=false,loadQueued=false;
/* إعدادات المتجر من المرآة store/storeConfig أولًا دائمًا؛ إن فشلت أو رجعت
   فارغة/ليست كائنًا نجرّب المسار القديم storeConfig، وإن فشل أيضًا نرجع
   null فيحتفظ المستدعي بإعداداته المحفوظة — فشل الإعدادات وحده لا يُسقط
   الكتالوج ولا يمسح إعدادات سليمة (apiBase/تحقق/واتساب) أبدًا. */
const configUsable=c=>!!(c&&typeof c==='object'&&!Array.isArray(c)&&
 CONFIG_KEEP.some(k=>c[k]!==undefined&&c[k]!==null&&c[k]!==''));
async function fetchStoreConfig(stallMs){
 for(const path of['/store/storeConfig.json','/storeConfig.json']){
  try{const c=await fetchStall(RTDB+path,{stallMs});
   if(configUsable(c))return c}catch(e){}}
 return null}
const chunkUrlOf=idxs=>RTDB+'/store/products.json?orderBy='+
 encodeURIComponent('"$key"')+'&startAt='+encodeURIComponent('"'+idxs[0]+'"')+
 '&endAt='+encodeURIComponent('"'+idxs[idxs.length-1]+'"');
async function fetchCatalog(gen,onFirst,knownVersion=null){
 /* v922: الإعدادات والمفاتيح وأول دفعة منتجات (0–5) تنطلق معًا بجولة
    شبكية واحدة بدل جولتين متتاليتين — أول منتج يظهر أسرع على النت
    الضعيف. الدفعة التخمينية تُستخدم فقط إن طابقت أول مفاتيح حقيقية،
    وتُجمع بعد ضبط الإعدادات حتى يبقى التسعير صحيحًا. */
 const firstGuess=[0,1,2,3,4,5];
 const firstPromise=fetchStall(chunkUrlOf(firstGuess),
  {stallMs:18000,maxBytes:HEAVY_BYTES}).then(obj=>({obj})).catch(e=>({err:e}));
 const[configRaw,keys,verRaw]=await Promise.all([
  fetchStoreConfig(20000),
  fetchStall(RTDB+'/store/products.json?shallow=true',{stallMs:20000}),
  knownVersion!=null?Promise.resolve({v:knownVersion}):fetchStall(RTDB+'/store_version.json',{stallMs:20000}).catch(()=>null)]);
 const config=transformConfig(configRaw||state.config||{});
 /* أسعار SAR تُشتق أثناء جمع المنتجات: الإعدادات الطازجة يجب أن تسبقها */
 state.config=config;
 const indices=keys&&typeof keys==='object'
  ?Object.keys(keys).map(Number).filter(n=>Number.isFinite(n)).sort((a,b)=>a-b):[];
 const version=verRaw?((verRaw.v??verRaw.version??verRaw.updatedAt)??null):null;
 if(!indices.length)throw new Error('كتالوج فارغ');
 const chunks=[];let at=0;
 for(const size of[6,12,24]){if(at<indices.length){
  chunks.push(indices.slice(at,at+size));at+=size}}
 for(;at<indices.length;at+=CHUNK)chunks.push(indices.slice(at,at+CHUNK));
 const byIndex=new Map(),seenData=new Map();let firstDone=false;
 const collect=(idxs,obj)=>{
  if(!obj||typeof obj!=='object')return;
  for(const ix of idxs){const raw=Array.isArray(obj)?obj[ix-idxs[0]]:obj[ix];
   const p=transformProduct(raw,seenData);if(p){p._ix=ix;byIndex.set(ix,p)}}
  if(!firstDone&&byIndex.size>=4){firstDone=true;
   onFirst({products:[...byIndex.entries()].sort((a,b)=>a[0]-b[0]).map(x=>x[1]),
    config,version,freshConfig:!!configRaw})}};
 const chunkUrl=chunkUrlOf;
 const queue=chunks.map(idxs=>({idxs,tries:0})),heavy=[];
 /* الدفعة التخمينية وصلت مع الإعدادات: إن طابقت أول دفعة حقيقية
    تُجمع فورًا وتخرج من الطابور، وإلا تُترك الدفعة لطريقها العادي */
 if(chunks.length&&chunks[0].every((v,i)=>v===firstGuess[i])){
  const first=await firstPromise;
  if(first.obj){collect(chunks[0],first.obj);queue.shift()}
  else if(first.err&&first.err.heavy){
   for(const ix of chunks[0])heavy.push({idxs:[ix],tries:0,single:true});
   queue.shift()}}
 let active=0,failed=0;
 await new Promise(resolve=>{
  const pump=()=>{
   if(gen!==loadGen)return resolve();
   while(active<3&&queue.length){
    const job=queue.shift();active++;
    fetchStall(chunkUrl(job.idxs),{stallMs:18000,maxBytes:HEAVY_BYTES})
     .then(obj=>collect(job.idxs,obj))
     .catch(e=>{
      if(e&&e.heavy){ /* دفعة ثقيلة: تُفكك لمنتجات مفردة آخر الطابور */
       for(const ix of job.idxs)heavy.push({idxs:[ix],tries:0,single:true})}
      else if(job.tries<2&&navigator.onLine!==false){
       job.tries++;setTimeout(()=>{queue.push(job);pump()},1200*job.tries)}
      else failed++})
     .finally(()=>{active--;pump()})}
   if(!queue.length&&!active)resolve()};
  pump()});
 /* الثقيل لا يُنزَّل مع أول شاشة أبدًا: ينتظر خمولًا واتصالًا جيدًا أو نية تصفح */
 const products=[...byIndex.entries()].sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 return{products,config,version,failed,freshConfig:!!configRaw,
  heavyIdxs:heavy.map(j=>j.idxs[0]),
  missing:indices.length-byIndex.size}}
function mergeCatalog(t,{renderIfIdle=true}={}){
 const before=state.products.length;
 applyData(t);try{clearSwipeCache()}catch(e){}
 state.partial=(t.missing||0)>0;state.missingCount=t.missing||0;
 idbSet('catalog',lightForStore(t));
 state.heavyIdxs=t.heavyIdxs||[];
 if(state.heavyIdxs.length)scheduleHeavy();
 const heavy=t.products.filter(productHasData);
 if(heavy.length)idbSet('catalog-heavy',{version:t.version,products:heavy});
 else idbDel('catalog-heavy');
 const form=$('form[data-form="checkout"]');
 const busy=form&&(form.contains(document.activeElement)||
  form.querySelector('[name=shamReceipt]')?.files?.length);
 /* لا قفزة تحت إصبع الزبون: التحديث الصامت يظهر عند التنقل التالي */
 if(renderIfIdle&&!busy&&!state.overlay){
  if(!userInteracting()&&scrollY<10&&!state.userMoved)render();
  else deferRender()}
 return before!==t.products.length}
/* لا إعادة رسم كاملة أثناء تفاعل الزبون (سحب/تقليب معرض/تمرير/كتابة):
   التحديث الصامت يُرحَّل لما بعد التوقف، بلا استثناء قسم/منتج/سعر صرف */
const userInteracting=()=>!!((typeof swipe!=='undefined'&&swipe)||
 (typeof galDrag!=='undefined'&&galDrag)||
 (typeof pageScrolling!=='undefined'&&pageScrolling)||state.overlay||
 /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||''));
let deferredRenderT=null;
function deferRender(preserveY=true){
 if(deferredRenderT)return;
 const y=scrollY,rk=routeKey(state.route);let tries=0;
 const tick=()=>{deferredRenderT=null;
  /* تنقّل الزبون بنفسه: الصفحة الجديدة رُسمت بالبيانات الجديدة أصلًا */
  if(routeKey(state.route)!==rk)return;
  if(['checkout','chat','ai'].includes(state.route.name))return;
  if(userInteracting()&&++tries<40){deferredRenderT=setTimeout(tick,800);return}
  render();if(preserveY&&y>10)window.scrollTo(0,y)};
 deferredRenderT=setTimeout(tick,800)}
const connGood=()=>{const c=navigator.connection||{};
 return!c.saveData&&(!c.effectiveType||c.effectiveType==='4g')};
let heavyTimer=null;
function scheduleHeavy(){
 clearTimeout(heavyTimer);
 heavyTimer=setTimeout(()=>{if(connGood())loadHeavy();else scheduleHeavy()},25000)}
async function loadHeavy(){
 if(state.heavyLoading||!state.heavyIdxs.length)return;
 state.heavyLoading=true;const idxs=[...state.heavyIdxs];state.heavyIdxs=[];
 const seenData=new Map();let added=0;
 for(const ix of idxs){
  try{const obj=await fetchStall(RTDB+'/store/products.json?orderBy='+
    encodeURIComponent('"$key"')+'&startAt='+encodeURIComponent('"'+ix+'"')+
    '&endAt='+encodeURIComponent('"'+ix+'"'),{stallMs:30000});
   const raw=obj&&typeof obj==='object'?obj[ix]:null;
   const p=transformProduct(raw,seenData);
   if(p&&!state.byId.has(p.id)){p._ix=ix;state.products.push(p);
    state.byId.set(p.id,p);added++}}
  catch(e){state.heavyIdxs.push(ix)}}
 state.products.sort((a,b)=>(a._ix??1e9)-(b._ix??1e9));
 state.partial=state.heavyIdxs.length>0;state.missingCount=state.heavyIdxs.length;
 state.heavyLoading=false;if(!state.partial){state.catalogComplete=true;rebuildCats()}
 if(added){const t={products:state.products,config:state.config,version:state.version,complete:state.catalogComplete};
  idbSet('catalog',lightForStore(t));
  const heavy=state.products.filter(productHasData);
  if(heavy.length)idbSet('catalog-heavy',{version:state.version,products:heavy});
  const form=$('form[data-form="checkout"]');
  const busy=form&&form.contains(document.activeElement);
  if(!busy&&!state.overlay){
   if(!userInteracting()&&scrollY<10&&!state.userMoved)render();
   else deferRender()}}}
async function loadData(force=false){
 if(loadRunning){loadQueued=true;return}
 loadRunning=true;const gen=++loadGen;
 try{
  const[cached,heavyCached]=await Promise.all([idbGet('catalog'),idbGet('catalog-heavy')]);
  const cachedOk=cached&&Array.isArray(cached.products)&&cached.products.length>0;
  if(cachedOk&&gen===loadGen){
   let products=cached.products;
   if(heavyCached&&Array.isArray(heavyCached.products)&&
      String(heavyCached.version)===String(cached.version)){
    const ids=new Set(products.map(p=>p.id));
    products=[...products,...heavyCached.products.filter(p=>!ids.has(p.id))]
     .sort((a,b)=>(a._ix??1e9)-(b._ix??1e9))}
   applyData({products,config:cached.config||{},version:cached.version,complete:!!cached.complete});
   render()}
  /* فحص نسخة رخيص أولًا للزائر العائد فقط؛ أول زيارة بلا كاش تبدأ
     الكتالوج فورًا ولا تنتظر مرحلة شبكية كاملة قبل أول منتج. */
  let ver=null;
  if(cachedOk){try{const v=await fetchStall(RTDB+'/store_version.json',{stallMs:12000});
   ver=v&&(v.v??v.version??v.updatedAt)}catch(e){ver=null}}
  if(!force&&cachedOk&&ver&&String(ver)===String(cached.version)){
   /* الكتالوج ثابت: إعدادات خفيفة فقط (كوبون/تحقق/دفع طازجة) */
   const rawCfg=await fetchStoreConfig(12000);
   if(rawCfg&&gen===loadGen){
    const prevFee=sarFee(),prevRate=sarRate();
    const _prevRates=[+state.config.exchangeRate||0,+state.config.localExchangeRate||0];const c=transformConfig(rawCfg);const _prevCfg=JSON.stringify([state.config.design,state.config.brandName,state.config.customButtons,state.config.brandSub,state.config.trust1,state.config.promoTickerEnabled,state.config.promoTickerText,state.config.promoTickerEnd]);state.config=c;state.configFresh=true;if(c.design)applyDesign(c.design);applyFont();/* سعر الصرف وصل متأخرًا: الأسعار المعروضة تُصحَّح في مكانها بلا إعادة تحميل،
   وموضع التمرير يبقى كما هو. لا يُترك سعر «عند التأكيد» عالقًا. */
const _rateChanged=(+c.exchangeRate||0)!==_prevRates[0]||(+c.localExchangeRate||0)!==_prevRates[1];if(_rateChanged){if(!userInteracting()){const _y=window.scrollY;setTimeout(()=>{render();window.scrollTo(0,_y)},0)}else deferRender()}else if(JSON.stringify([c.design,c.brandName,c.customButtons,c.brandSub,c.trust1,c.promoTickerEnabled,c.promoTickerText,c.promoTickerEnd])!==_prevCfg&&!state.overlay&&!userInteracting()&&scrollY<10&&!state.userMoved)setTimeout(()=>render(),0);
    scheduleAppUpdatePrompt();
    idbSet('catalog',lightForStore({products:state.products.filter(x=>!productHasData(x)),
     config:c,version:cached.version,complete:state.catalogComplete}));
    /* تغيّر sarFee/sarRate وحده: أسعار SAR المشتقة والمحفوظة صارت قديمة
       والووركر يحسب بالجديد — إعادة تحميل الكتالوج حتى لا يختلف السعر
       المعروض عن إجمالي الطلب الخادمي فيُرفض الشراء. */
    if(sarFee()===prevFee&&sarRate()===prevRate){
     /* كاش قديم بلا علم اكتمال: عدّ مفاتيح فقط يثبت أن الكتالوج المحفوظ كامل،
        فيُخفى القسم الفارغ بلا مسح بيانات وبلا تنزيل الكتالوج من جديد */
     if(!state.catalogComplete){try{
       const keys=await fetchStall(RTDB+'/store/products.json?shallow=true',{stallMs:12000});
       if(gen===loadGen&&keys&&typeof keys==='object'&&Object.keys(keys).length===state.products.length){
        state.catalogComplete=true;rebuildCats();
        idbSet('catalog',lightForStore({products:state.products.filter(x=>!productHasData(x)),
         config:c,version:cached.version,complete:true}));
        if(!state.overlay&&scrollY<10&&!state.userMoved)render()}}catch(e){}}
     return}}
   else return}
  if(!navigator.onLine&&cachedOk)return;
  const t=await fetchCatalog(gen,partial=>{
   if(gen!==loadGen||(cachedOk&&!force))return;
   applyData(partial);state.partial=true;render()},ver);
  if(gen!==loadGen)return;
  if(!t.products.length&&cachedOk)return;
  if(!t.products.length)throw new Error('لا منتجات');
  mergeCatalog(t);
 }catch(e){
  if(gen===loadGen&&!state.loaded){state.loadError=true;render()}
 }finally{
  loadRunning=false;
  if(loadQueued){loadQueued=false;loadData()}}}
/* رجوع الاتصال/التركيز يعافي شاشة الخطأ ويحدّث بصمت، بلا لمس الزبون */
window.addEventListener('online',()=>{
 if(state.user?.uid&&typeof pullAccountSync==='function')pullAccountSync(state.user,true).catch(()=>{});
 if(state.aiFallback==='offline')state.aiFallback='';
 if(state.route.name==='ai')render();
 if(state.loadError||!state.loaded)loadData();
 else if(state.heavyIdxs.length&&connGood())loadHeavy()});
window.addEventListener('offline',()=>{
 if(state.route.name==='ai')render()});
document.addEventListener('visibilitychange',()=>{
 if(document.visibilityState!=='visible')return;
 if(state.user?.uid&&typeof pullAccountSync==='function')pullAccountSync(state.user).catch(()=>{});
 if(state.loadError||state.partial)loadData()});

/* ---------- منتجات ---------- */
const catOf=key=>CATS.find(c=>c.key===key)||CATS[0];
const KNOWN_CATS={'نسائي':'women','رجالي':'men','أطفال':'kids','إكسسوارات':'acc','ساعات وإلكترونيات':'watches'};
const catKeyFor=label=>KNOWN_CATS[label]||('c-'+[...String(label)].reduce((h,ch)=>((h*33+ch.codePointAt(0))>>>0),5381).toString(36));
const cleanList=v=>(Array.isArray(v)?v:[]).map(x=>str(x).trim()).filter(Boolean);
const renamedSub=x=>{const m=cfg().renamedSubCategories||{};let y=str(x).trim();return m[y]||y};
function mainCatLabels(){const removed=new Set(cleanList(cfg().removedCategories).map(normCatName));
 const hidden=new Set(['نسائي+رجالي','نسائي + رجالي','رجالي+نسائي','رجالي + نسائي'].map(normCatName));
 const labels=[],seenNorm=new Set();
 const add=x=>{x=str(x).trim();const n=normCatName(x);
  if(x&&n&&!FIXED_CAT_NORMS.has(n)&&!removed.has(n)&&!hidden.has(n)&&!seenNorm.has(n)){
   seenNorm.add(n);labels.push(x)}};
 ['نسائي','رجالي','أطفال','إكسسوارات','ساعات وإلكترونيات'].forEach(add);
 cleanList(cfg().dynamicCategories).forEach(add);cleanList(cfg().customCategories).forEach(add);
 state.products.forEach(p=>{add(p.category);(p.alsoIn||[]).forEach(add)});
 /* قسم بلا منتجات (مكملات غذائية) لا يظهر تبويبًا فارغًا — فقط بعد اكتمال الكتالوج
    حتى لا تختفي الأقسام وتعود أثناء التحميل التدريجي */
 return state.catalogComplete?labels.filter(l=>state.products.some(p=>p.category===l||(p.alsoIn||[]).includes(l))):labels}
function rebuildCats(){const fixed={all:CATS[0],new:CATS.find(c=>c.key==='new'),deals:CATS.find(c=>c.key==='deals'),
  local:CATS.find(c=>c.key==='local'),global:CATS.find(c=>c.key==='global')};
 const old=new Map(CATS.map(c=>[c.key,c]));
 const mains=mainCatLabels().map(label=>{const key=catKeyFor(label);const prev=old.get(key);
  return prev&&prev.cat===label?prev:{key,label,cat:label,img:(cfg().categoryImages||{})[label]||'/img/cat-all.webp',dynamic:true}});
 CATS.splice(0,CATS.length,fixed.all,...mains,fixed.new,fixed.deals,fixed.local,fixed.global);
 const ren=cfg().renamedSubCategories||{};
 state.products.forEach(p=>{if(ren[p.subCategory])p.subCategory=ren[p.subCategory]})}
const mainCats=()=>CATS.filter(c=>c.cat).map(c=>({...c,label:(cfg().categoryLabels&&cfg().categoryLabels[c.cat])||c.label}));
function colorsOf(p){const list=[...(p.colors||[])];
 for(const k of Object.keys(p.colorImages||{}))if(!list.includes(k))list.push(k);return list}
function productsFor(key,sub=''){
 let list=state.products;const c=catOf(key);
 if(c.cat)list=list.filter(p=>p.category===c.cat||(p.alsoIn||[]).includes(c.cat));
 else if(key==='new')list=[...list].sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0));
 else if(key==='deals')list=list.filter(p=>priceOf(p).disc>0);
 else if(key==='local')list=list.filter(p=>!isGlobal(p));
 else if(key==='global')list=list.filter(p=>isGlobal(p));
 if(sub)list=list.filter(p=>renamedSub(p.subCategory)===renamedSub(sub));
 return list}
function subsOf(key){const c=catOf(key);if(!c.cat)return[];
 const removed=new Set(cleanList(cfg().removedSubCategories).map(renamedSub));
 const order=[...cleanList(cfg().dynamicSubCategories),...cleanList(cfg().customSubCategories)].map(renamedSub);
 const found=new Map();const add=x=>{x=renamedSub(x);if(x&&x!=='الكل'&&!removed.has(x)&&!found.has(x))found.set(x,found.size)};
 productsFor(key).forEach(p=>add(p.subCategory));
 Object.keys(cfg().categoryImages||{}).forEach(k=>{const i=k.indexOf('--');
  if(i>0&&k.slice(0,i)===c.cat)add(k.slice(i+2))});
 /* فرعيات الإدارة المسطّحة التي يدلّ اسمها على قسمها بوضوح */
 const inferred={'ساعات':'ساعات وإلكترونيات','نظارات':'إكسسوارات',
  'فيتامينات':'مكملات غذائية'};
 order.forEach(x=>{if(inferred[x]===c.cat)add(x)});
 const keys=state.catalogComplete?[...found.keys()].filter(x=>productsFor(key).some(p=>renamedSub(p.subCategory)===x)):[...found.keys()];
 return keys.sort((a,b)=>{
  const ia=order.indexOf(a),ib=order.indexOf(b);
  return(ia<0?999:ia)-(ib<0?999:ib)||found.get(a)-found.get(b)})}
function unassignedSubs(){const removed=new Set(cleanList(cfg().removedSubCategories).map(renamedSub));
 const assigned=new Set(mainCats().flatMap(c=>subsOf(c.key)));
 return[...new Set([...cleanList(cfg().dynamicSubCategories),...cleanList(cfg().customSubCategories)].map(renamedSub))]
  .filter(x=>x&&x!=='الكل'&&!removed.has(x)&&!assigned.has(x)&&
   (!state.catalogComplete||state.products.some(p=>renamedSub(p.subCategory)===x)))}
const subHash=(key,sub)=>'#/cat/'+key+(sub?'/'+encodeURIComponent(sub):'');
function sorted(list){const l=[...list];
 if(state.sort==='new')l.sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0));
 else if(state.sort==='deals')l.sort((a,b)=>priceOf(b).disc-priceOf(a).disc);
 else if(state.sort==='low')l.sort((a,b)=>priceOf(a).cur-priceOf(b).cur);
 else if(state.sort==='high')l.sort((a,b)=>priceOf(b).cur-priceOf(a).cur);
 else if(state.sort==='rating')l.sort((a,b)=>{const ra=reviewSummaryOf(a.id),rb=reviewSummaryOf(b.id);return((rb?rb.average:0)-(ra?ra.average:0))||((rb?rb.count:0)-(ra?ra.count:0))});
 else if(state.sort==='fav')l.sort((a,b)=>(state.wish.has(b.id)?1:0)-(state.wish.has(a.id)?1:0));
 else if(state.sort==='local')l.sort((a,b)=>(isGlobal(a)?1:0)-(isGlobal(b)?1:0));
 else if(state.sort==='global')l.sort((a,b)=>(isGlobal(b)?1:0)-(isGlobal(a)?1:0));
 return l}
const sortBar=()=>`<div class="sortbar"><span class="lbl">ترتيب:</span>
 <select data-act="sort" aria-label="ترتيب المنتجات">
 ${[['best','المقترح'],['new','الأحدث'],['deals','العروض والخصومات'],['low','السعر: الأقل أولاً'],
 ['high','السعر: الأعلى أولاً'],['rating','الأعلى تقييمًا'],['fav','المفضلة'],['local','المحلي أولاً'],['global','العالمي أولاً']]
 .map(([v,t])=>`<option value="${v}" ${state.sort===v?'selected':''}>${t}</option>`).join('')}</select></div>`;
let cardPrioLeft=0; /* أول بطاقة بالرئيسية/القسم: صورة مباشرة بأولوية، بلا طابور */
function cardHtml(p,match){queueReviewSummaries([p.id]);const{disc}=priceOf(p);const cols=colorsOf(p).slice(0,5);const oos=p.inStock===false;const cardImg=(match&&match.src)||p.image;
 const prio=cardPrioLeft>0;if(prio)cardPrioLeft--;
 return`<article class="card ${/ساعات|إلكترونيات/.test(p.category||'')?'contain-img':''}${oos?' oos':''}">
  <a class="card-link" href="/p/${esc(encodeURIComponent(p.id))}/" data-act="open-product" data-id="${esc(p.id)}" aria-label="${esc(p.name)}" draggable="false"></a>
  <div class="im">${imgTag(cardImg,320,p.name,p.updatedAt,prio,prio?{direct:true}:{})}${match&&match.color?`<span class="match-color">اللون المطابق: ${esc(match.color)}</span>`:match&&match.src&&match.src!==p.image?'<span class="match-color">نفس الصورة</span>':''}
   <button class="fav-btn ${state.wish.has(p.id)?'on':''}" data-act="fav" data-id="${esc(p.id)}" aria-label="حفظ في المفضلة" aria-pressed="${state.wish.has(p.id)}">${I.heart}</button>
   ${oos?`<span class="oos-badge">غير متاح للطلب</span>`:disc?`<span class="off-badge" dir="ltr">-${disc}%</span>`:''}</div>
  <div class="bd">${p.subCategory?`<div class="cat">${esc(p.subCategory)}</div>`:''}
   <div class="nm">${bidiText(p.name)}</div>
   <div class="price-row">${priceHtml(p)}${originChip(p)}</div>${reviewBadgeHtml(p)}
   <div class="color-dots" aria-label="الألوان: ${esc(colorsOf(p).join('، '))}">${cols.filter(c=>colorHex(c)).map(c=>`<i style="background:${colorHex(c)}" title="${esc(c)}"></i>`).join('')}${colorsOf(p).length>5?`<span class="dots-more num" dir="ltr">+${colorsOf(p).length-5}</span>`:''}</div>
  </div></article>`}
const gridHtml=list=>list.length?`<div class="grid">${list.map(cardHtml).join('')}</div>`
 :`<div class="empty"><div class="big">لا منتجات هنا حاليًا</div>جرّب فئة أخرى أو عد للرئيسية.</div>`;
const railHtml=(title,list,key)=>list.length?`<section><div class="sec-head"><h2>${esc(title)}</h2>
 <button class="all-link" data-act="go-cat" data-key="${key}">عرض الكل ${I.chevL}</button></div>
 ${key==='deals'&&list.length===1?`<div class="deal-one">${cardHtml(list[0])}<button class="deal-tile" data-act="go-cat" data-key="deals">
  <span class="deal-k">عرض مميز</span><strong>خصم ${pctHtml(priceOf(list[0]).disc)}</strong>
  <span>${esc(list[0].name)}<br>وفّر <span class="num">${(priceOf(list[0]).old-priceOf(list[0]).cur).toLocaleString('en-US')}</span> ل.س<br>والتوفر يُؤكَّد عند الطلب</span><i class="deal-ring"></i><b>عرض التخفيضات ${I.chevL}</b></button></div>`
 :`<div class="rail ${list.length<=2?'few':''}">${list.slice(0,10).map(cardHtml).join('')}</div>`}</section>`:'';

/* ---------- هيكل مشترك ---------- */
const cartCount=()=>state.cart.reduce((s,i)=>s+i.qty,0);
function headerHtml(){return`<header class="hdr"><div class="wrap hdr-row">
 <button class="icon-btn menu-btn" data-act="drawer" aria-label="القائمة">${I.menu}</button>
 <button class="brand" data-act="home" aria-label="TrendAB الرئيسية">
  ${safeUrl(cfg().logoImage)?`<img class="brand-logo" src="${esc(safeUrl(cfg().logoImage))}" alt="">`:''}<span><span class="brand-name" dir="ltr">${(()=>{const n=ident('brandName');return n==='TrendAB'?'Trend<b>AB</b>':esc(n)})()}</span><span class="brand-sub">${esc(ident('brandSub','brandSub'))}</span></span></button>
 <div class="hdr-actions">
  <button class="icon-btn round" data-act="go" data-hash="#/chat" aria-label="دردشة الإدارة">${I.chat}</button>
  <button class="icon-btn round bell" data-act="go" data-hash="#/notifications" aria-label="التنبيهات">${I.bell}${state.notifUnread?`<span class="count-badge num">${state.notifUnread}</span>`:''}</button>
  <button class="icon-btn round hdr-cart" data-act="go" data-hash="#/cart" aria-label="السلة">${I.cart}${cartCount()?`<span class="count-badge num">${cartCount()}</span>`:''}</button>
 </div></div></header>`}
const SEARCH_HINTS=['ابحث في تريند أَب…','ابحث عن عباية أو فستان…','ابحث عن جاكيت جلد...',
 'ابحث في التخفيضات…','ابحث عن ساعات وإلكترونيات...'];
const searchHintsHtml=()=>{const words=(cfg().proSettings&&Array.isArray(cfg().proSettings.trendingWords)&&cfg().proSettings.trendingWords.length)?cfg().proSettings.trendingWords.slice(0,5).map(w=>'ابحث عن '+w+'…'):SEARCH_HINTS;return`<span class="search-hints" aria-hidden="true">${words.map((h,i)=>
  `<span style="animation-delay:${i*3}s">${esc(h)}</span>`).join('')}</span>`};
const searchHtml=(mode='')=>{
 if(mode==='page')return`<form class="searchbar searchbar-page" data-form="search" role="search" novalidate>
  <span class="s-ico">${I.search}</span>
  <input name="q" type="search" placeholder=" " autocomplete="off" enterkeyhint="search"
   value="${esc(state.query||'')}" aria-label="ابحث عن المنتجات">
  ${searchHintsHtml()}
  <button type="button" class="photo-btn" data-act="photo-search" aria-label="بحث بصورة موجودة من المعرض" title="بحث بصورة موجودة">${I.gallery}</button>
  <input type="file" accept="image/*" hidden data-photo-input></form>`;
 if(mode!=='home')return'';
 return`<div class="searchbar search-trigger" role="search">
  <a class="search-open" href="#/search" data-act="open-search" aria-label="فتح صفحة البحث" draggable="false">
   <span class="s-ico">${I.search}</span>${searchHintsHtml()}</a>
  <button type="button" class="photo-btn" data-act="photo-search" aria-label="بحث بصورة موجودة من المعرض" title="بحث بصورة موجودة">${I.gallery}</button>
  <input type="file" accept="image/*" hidden data-photo-input></div>`};
const normSearch=s=>String(s||'').toLowerCase().replace(/[ً-ٰٟـ]/g,'')
 .replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي')
 .replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c))
 .replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).trim();
/* v928: بحث يفهم كلام الزبون — مرادفات ولهجات، خطأ إملائي بسيط،
   ولون ومقاس وخامة من بيانات المنتج الحقيقية، وترتيب بالأقرب.
   لا بيانات مخترعة: المرادف يوسّع السؤال فقط، والنتيجة من الكتالوج نفسه. */
const SEARCH_SYN={'جاكيت':['جاكيتات','معطف','كاب'],'معطف':['جاكيت','جاكيتات'],'كنزه':['كنزات','بلوزه'],'بلوزه':['بلوزات','كنزه','قميص'],
 'فستان':['فساتين'],'عبايه':['عبايات'],'بيجامه':['بيجامات','بيجاما'],'بنطلون':['بناطيل','فيزون'],'حذاء':['احذيه','شوز','كندره'],
 'شنطه':['حقيبه','حقائب'],'حقيبه':['شنطه','حقائب'],'ساعه':['ساعات'],'خاتم':['خواتم'],'حلق':['اقراط','حلقان'],
 'اسواره':['اساور','سوار'],'طقم':['اطقم'],'اطفال':['ولادي','بناتي','اطفالي'],'نسائي':['نسائيه','حريمي'],'رجالي':['رجاليه'],
 'شتوي':['شتويه','فرو','مبطن'],'صيفي':['صيفيه'],'سهره':['سهرات','مناسبات'],'عطر':['عطور','برفان'],'نضاره':['نظاره','نظارات']};
const editDist=(a,b)=>{if(Math.abs(a.length-b.length)>2)return 9;let prev=[...Array(b.length+1).keys()];
 for(let i=1;i<=a.length;i++){const cur=[i];for(let j=1;j<=b.length;j++)
  cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=cur}return prev[b.length]};
const searchHay=p=>normSearch(p.name+' '+p.category+' '+(p.subCategory||'')+' '+(p.brand||'')+' '+
 (p.desc||'')+' '+(p.specs||'')+' '+(p.material||'')+' '+(p.occasion||'')+' '+(p.season||'')+' '+(p.care||'')+' '+colorsOf(p).join(' ')+' '+(p.sizes||[]).join(' ')+' '+p.id);
/* v932: فهرس بحث يُبنى مرة واحدة لكل كتالوج بدل إعادة بناء نص كل منتج عند كل حرف. */
let _searchIdxRef=null,_searchIdx=[];
const searchIndex=()=>{if(_searchIdxRef!==state.products){_searchIdxRef=state.products;
 _searchIdx=state.products.map(p=>{const h=searchHay(p);
  return{p,h,words:h.split(/\s+/).filter(Boolean)}})}return _searchIdx};
const searchMatches=q=>{const toks=normSearch(q).split(/\s+/).filter(Boolean);
 if(!toks.length)return[];
 const scored=[];
 for(const {p,h,words} of searchIndex()){let score=0,ok=true;
  for(const t of toks){const alts=[t,...(SEARCH_SYN[t]||[])];
   if(alts.some(a=>h.includes(a))){score+=alts[0]&&h.includes(t)?3:2;continue}
   const tol=t.length>=7?2:t.length>=4?1:0;
   if(tol&&words.some(w=>Math.abs(w.length-t.length)<=tol&&editDist(t,w)<=tol)){score+=1;continue}
   ok=false;break}
  if(ok)scored.push({p,score})}
 return scored.sort((a,b)=>b.score-a.score).map(x=>x.p)};
const recentSearches=()=>{const r=lsGet('td_recent_searches_v1',[]);return Array.isArray(r)?r.filter(Boolean).slice(0,6):[]};
/* «مختارة لك» من المفضلة وآخر بحث فقط، بسبب واضح — بلا أي تتبع مشاهدة:
   لا قسم «شاهدتها مؤخرًا» ولا تسجيل فتح منتج، فالرجوع لا يغيّر تركيب الرئيسية.
   بلا مبيعات أو تقييمات مخترعة، وتستبعد بالسلة والمفضلة نفسها. */
const forYouRailHtml=()=>{const wish=[...state.wish];
 const cats=new Map();const bump=(p,w)=>{if(p&&p.category)cats.set(p.category,(cats.get(p.category)||0)+w);
  if(p&&p.subCategory)cats.set(p.subCategory,(cats.get(p.subCategory)||0)+w)};
 wish.forEach(id=>bump(state.byId.get(id),3));
 const lastQ=recentSearches()[0]||'';
 if(lastQ)searchMatches(lastQ).slice(0,6).forEach(p=>bump(p,2));
 if(!cats.size)return'';
 const inCart=new Set(state.cart.map(i=>i.id));
 const list=state.products.filter(p=>!state.wish.has(p.id)&&!inCart.has(p.id)&&
   p.inStock!==false&&priceOf(p).cur>0&&((cats.get(p.category)||0)+(cats.get(p.subCategory)||0))>0)
  .sort((a,b)=>((cats.get(b.category)||0)+(cats.get(b.subCategory)||0))-((cats.get(a.category)||0)+(cats.get(a.subCategory)||0)))
  .slice(0,10);
 if(list.length<2)return'';
 const why=lastQ?'لأنك بحثت عن «'+esc(lastQ)+'»':'من أقسام مفضلتك';
 return`<section><div class="sec-head"><h2>${esc(ident('railForYou'))}</h2><span class="rail-why">${why}</span></div>
  <div class="rail ${list.length<=2?'few':''}">${list.map(cardHtml).join('')}</div></section>`};

/* v929: قياس تجميعي فقط لتحسين المتجر — بحث ومشاهدة وسلة بلا اسم
   ولا رقم ولا معرّف جهاز ولا حساب. كل حدث مرة واحدة بالجلسة،
   ويُرسل بهدوء بلا انتظار وبلا إزعاج، والووركر يجمع عدّادات يومية. */
const insightSeen=new Set();
function trackInsight(type,data={}){
 try{
  if(navigator.connection&&navigator.connection.saveData)return;
  const key=type+'|'+(data.q||data.productId||'');
  if(insightSeen.has(key))return;insightSeen.add(key);
  const body=JSON.stringify({type,...data});
  /* الكاتب والقارئ على نفس الووركر: الإدارة تقرأ insights من trendab-ai
     حصرًا، فالكتابة على aiBase لا orderBase (apiBase قد يشير لووركر آخر). */
  const url=aiBase()+'/api/insights';
  if(navigator.sendBeacon&&navigator.sendBeacon(url,new Blob([body],{type:'text/plain'})))return;
  fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body,keepalive:true}).catch(()=>{});
 }catch(e){}}
const insightBucket=v=>v>=10000?'10000+':v>=5000?'5000-9999':v>=2000?'2000-4999':v>=1000?'1000-1999':'0-999';
function reportSearchInsight(q){q=String(q||'').trim();if(!q||!state.loaded)return;
 trackInsight('search',{q:q.slice(0,60),results:searchMatches(q).length})}
function reportCartInsight(type){
 if(!state.cart.length)return;
 let items=0,value=0;
 for(const i of state.cart){items+=i.qty;const p=state.byId.get(i.id);if(p)value+=priceOf(p).cur*i.qty}
 trackInsight(type,{items:Math.min(50,items),valueBucket:insightBucket(value)})}

function saveRecentSearch(q){q=String(q||'').trim();if(!q)return;
 lsSet('td_recent_searches_v1',[q,...recentSearches().filter(x=>normSearch(x)!==normSearch(q))].slice(0,6));
 if(state.user?.uid&&typeof scheduleAccountSync==='function')scheduleAccountSync()}
function suggestHtml(q){
 q=String(q||'').trim();
 if(q){const list=searchMatches(q);
  if(!list.length)return`<div class="ss-empty"><span class="empty-ico">${I.search}</span>${esc(ident('emptySearchTitle'))} لـ «${esc(q)}»<small>${esc(ident('emptySearchHint'))}</small></div>`;
  return list.slice(0,5).map(p=>{const{cur,disc}=priceOf(p);return`<a class="ss-item" href="/p/${esc(encodeURIComponent(p.id))}/"
   data-act="open-product" data-id="${esc(p.id)}" draggable="false"><span class="ss-thumb ${/ساعات|إلكترونيات/.test(p.category||'')?'contain':''}">${imgTag(p.image||(p.images||[])[0]||Object.values(p.colorImages||{})[0]||'',120,p.name,p.updatedAt)}</span>
   <span class="ss-meta"><span class="ss-title">${bidiText(p.name)}</span>
   <span class="ss-sub">${esc(p.category||'')}${disc?' · خصم '+pctHtml(disc):''}</span></span>
   <span class="ss-price">${cur?moneyHtml(cur):''}</span></a>`}).join('')+
   `<button type="button" class="ss-all" data-act="search-all" data-q="${esc(q)}">عرض جميع النتائج (<span class="num">${list.length}</span>) ${I.chevL}</button>`}
 const counts=new Map();
 for(const p of state.products)if(p.subCategory)counts.set(p.subCategory,(counts.get(p.subCategory)||0)+1);
 const trend=[...counts.entries()].sort((a,b)=>b[1]-a[1]).slice(0,8);
 const recent=recentSearches();let h='';
 if(recent.length)h+=`<div class="ss-sec"><div class="ss-head"><span>عمليات البحث الأخيرة</span>
  <button type="button" class="ss-clear" data-act="clear-recent">مسح</button></div>
  <div class="ss-chips">${recent.map(t=>`<button type="button" class="ss-chip" data-act="search-term" data-q="${esc(t)}">${esc(t)}</button>`).join('')}</div></div>`;
 if(trend.length)h+=`<div class="ss-sec"><div class="ss-head"><span>الأكثر توفرًا بالمتجر</span></div>
  <div class="ss-chips">${trend.map(([t,n])=>`<button type="button" class="ss-chip" data-act="search-term" data-q="${esc(t)}">${esc(t)} <b class="num">(${n})</b></button>`).join('')}</div></div>`;
 /* v961 — «الأكثر بحثاً» (قرار أنس): ماركات المتجر مرتّبة بعدد القطع، من الكتالوج الحقيقي بلا اختراع */
 const brands=new Map();
 for(const p of state.products){const b=String(p.brand||'').trim();if(b.length>1)brands.set(b,(brands.get(b)||0)+1)}
 const hot=[...brands.entries()].sort((a,b)=>b[1]-a[1]).slice(0,8);
 if(hot.length)h+=`<div class="ss-sec"><div class="ss-head"><span>الأكثر بحثاً</span></div>
  <div class="ss-chips">${hot.map(([t,n])=>`<button type="button" class="ss-chip" data-act="search-term" data-q="${esc(t)}">${esc(t)}${n>1?` <b class="num">(${n})</b>`:''}</button>`).join('')}</div></div>`;
 return h||`<div class="ss-empty">${esc(ident('emptySearchPrompt'))}</div>`}
function showSuggest(input){
 if(!state.route||state.route.name!=='search')return;
 const live=document.querySelector('[data-search-live]');if(!live)return;
 const q=String(input.value||'').trim();
 live.innerHTML=suggestHtml(q);observeImgs(live);
 const title=document.querySelector('[data-search-title]');
 if(title)title.textContent=q?'نتائج البحث عن «'+q+'»':'البحث';
 const count=document.querySelector('[data-search-count]');
 if(count)count.innerHTML=q?'(<span class="num">'+searchMatches(q).length+'</span>)':''}
/* شريط أقسام واحد بترتيب واحد بكل الصفحات، خارج المحتوى المنزلق:
   يبقى ثابتًا بمكانه وقت التقليب متل Shein/AliExpress، والمحتوى وحده يتحرك تحته */
function tabsHtml(active){
 return`<nav class="tabs" aria-label="الفئات">${CATS.map(c=>
 `<button class="tab ${c.key===active?'on':''} ${c.deals?'deals':''}" data-act="go-cat" data-key="${c.key}">
  ${esc(c.label)}</button>`).join('')}<i class="tab-ink" aria-hidden="true"></i></nav>`}
const tabEl=key=>document.querySelector(`.tabs .tab[data-key="${key}"]`);
/* خط التبويب: عنصر مطلق داخل شريط قابل للتمرير باتجاه RTL لا يتحرك مع
   تمرير الشريط بينما التبويبات تتحرك، فموضعه البصري الصحيح دائمًا
   offsetLeft - scrollLeft، ويُعاد لصقه بتبويبه عند تمرير الشريط يدويًا */
let inkAnim=0,inkTimer=0;
const inkX=(nav,tab)=>tab.offsetLeft-nav.scrollLeft;
function inkGlue(){const nav=document.querySelector('.tabs'),ink=nav?.querySelector('.tab-ink'),tab=nav?.querySelector('.tab.on');
 if(!nav||!ink||!tab)return;ink.style.transition='none';ink.style.width=tab.offsetWidth+'px';
 ink.style.transform=`translate3d(${inkX(nav,tab)}px,0,0)`}
function inkTo(tab,animate=true,dur=300){const nav=document.querySelector('.tabs'),ink=nav?.querySelector('.tab-ink');
 if(!nav||!ink||!tab)return;
 cancelAnimationFrame(inkAnim);inkAnim=0;clearTimeout(inkTimer);ink.style.transition='none';
 if(!animate||reducedMotion()){ink.style.width=tab.offsetWidth+'px';
  ink.style.transform=`translate3d(${inkX(nav,tab)}px,0,0)`;return}
 const nr=nav.getBoundingClientRect(),ir=ink.getBoundingClientRect();
 const fromX=ir.x-nr.x,fromW=ir.width||tab.offsetWidth,t0=performance.now();
 const step=now=>{const p=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-p,3);
  ink.style.width=(fromW+(tab.offsetWidth-fromW)*e)+'px';
  ink.style.transform=`translate3d(${fromX+(inkX(nav,tab)-fromX)*e}px,0,0)`;
  inkAnim=p<1?requestAnimationFrame(step):0};
 inkAnim=requestAnimationFrame(step);
 /* إن توقفت إطارات الحركة (خلفية/توفير) لا يبقى الخط عالقًا بنصف الطريق */
 inkTimer=setTimeout(()=>{if(inkAnim){cancelAnimationFrame(inkAnim);inkAnim=0;inkGlue()}},dur+300)}
document.addEventListener('scroll',e=>{if(e.target?.classList?.contains('tabs')&&!inkAnim&&!swipe)inkGlue()},{capture:true,passive:true});
function centerTab(tab,animate=true){const nav=document.querySelector('.tabs');if(!nav||!tab)return;
 const nr=nav.getBoundingClientRect(),tr=tab.getBoundingClientRect();
 /* ظاهر كاملًا؟ لا تمرير ولا إزاحة تقصّ جاره؛ التوسيط فقط لمن خرج عن الرؤية */
 if(tr.left>=nr.left+2&&tr.right<=nr.right-2)return;
 const target=nav.scrollLeft+(tr.left+tr.width/2)-(nr.left+nr.width/2);
 nav.scrollTo({left:target,behavior:animate&&!reducedMotion()?'smooth':'auto'})}
function syncTabs(key,animate=true){$$('.tabs .tab').forEach(t=>t.classList.toggle('on',t.dataset.key===key));
 const t=tabEl(key);inkTo(t,animate);centerTab(t,animate)}
const isApp=()=>{try{return !!(window.TrendABAndroid||window.TrendABNative)||matchMedia('(display-mode: standalone)').matches||navigator.standalone||/; wv\)|TrendABApp/i.test(navigator.userAgent)}catch(e){return false}};
/* رقم إصدار التطبيق داخل التطبيق فقط، ويُقرأ من النسخة المثبتة فعليًا */
const appVersion=()=>{if(!isApp())return'';try{const v=window.TrendABAndroid?.getAppVersion?.()||window.TrendABNative?.getAppVersion?.();
  if(v)return String(v)}catch(e){}return''};
/* تحديث التطبيق: الرقم المثبت من التطبيق نفسه، والأحدث من إعدادات الإدارة
   latestAppVersion. لا رقم ثابت هنا، فكل إصدار جديد يظهر وحده متى رُفع
   وحُدّثت الإعدادات. النافذة داخل التطبيق فقط وأول فتح، وX يؤجلها 3 أيام
   لنفس الإصدار؛ ويبقى سطر هادئ بالقائمة حتى لا يضيع التحديث. */
const versionParts=v=>{const m=String(v||'').trim().replace(/^v/i,'').match(/^\d+(?:\.\d+)*/);
 return m?m[0].split('.').map(Number):[]};
const compareVersions=(a,b)=>{const x=versionParts(a),y=versionParts(b);
 if(!x.length||!y.length)return 0;
 for(let i=0;i<Math.max(x.length,y.length);i++){const d=(x[i]||0)-(y[i]||0);if(d)return d>0?1:-1}
 return 0};
const appUpdateInfo=()=>{const installed=appVersion(),latest=String(cfg().latestAppVersion||'').trim();
 return{installed,latest,available:!!installed&&compareVersions(latest,installed)>0}};
let appUpdatePromptShown=false,appUpdateTimer=null;
function rememberAppUpdateDismissal(){const u=appUpdateInfo();if(u.available)
 lsSet('td_app_update_dismissed_v1',{version:u.latest,at:Date.now()})}
function scheduleAppUpdatePrompt(){
 if(appUpdatePromptShown||appUpdateTimer||!state.configFresh)return;
 const u=appUpdateInfo();if(!u.available)return;
 const dismissed=lsGet('td_app_update_dismissed_v1',null);
 if(dismissed&&String(dismissed.version)===u.latest&&
    Date.now()-(+dismissed.at||0)<3*24*60*60*1000)return;
 appUpdateTimer=setTimeout(()=>{appUpdateTimer=null;
  if(appUpdatePromptShown||state.overlay||state.route.name!=='home'||
     document.visibilityState!=='visible')return;
  if(!appUpdateInfo().available)return;
  appUpdatePromptShown=true;openOverlay('app-update')},900)}
const appUpdateHtml=()=>{const u=appUpdateInfo();return`<div class="scrim" data-act="close-overlay"></div>
 <section class="app-update" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="app-update-title">
  <button class="app-update-x" data-act="close-overlay" aria-label="إغلاق تنبيه التحديث">${I.x}</button>
  <div class="app-update-icon"><img src="/icon-96.png" alt=""></div>
  <div class="app-update-chip">تحديث جديد</div>
  <h2 id="app-update-title">يتوفر إصدار أحدث من التطبيق</h2>
  <p>حدّث الآن لتجربة أسرع وأسلس وميزات أحدث، وبياناتك وسلتك ومفضلتك تبقى كما هي.</p>
  <div class="app-update-vers" aria-label="من الإصدار ${esc(u.installed)} إلى الإصدار ${esc(u.latest)}">
   <span>الحالي <b class="num">${esc(u.installed)}</b></span><i aria-hidden="true">←</i>
   <span class="new">الجديد <b class="num">${esc(u.latest)}</b></span></div>
  <div class="app-update-actions">
   <a class="app-update-now" href="${esc(apkUrl())}" data-act="update-app" rel="noopener">تحديث الآن</a>
   <button class="app-update-later" data-act="close-overlay">لاحقًا</button>
  </div></section>`};
const deliverHtml=()=>`<div class="deliver-card"><span class="pin">${I.pin}</span>
 <span class="lbl">التوصيل:</span>
 <select class="gov-select" data-act="gov" aria-label="المحافظة">${GOVS.map(g=>
  `<option ${state.gov===g?'selected':''}>${g}</option>`).join('')}</select>
 <span class="ship-chip">محلي · من ${etaRange()} أيام</span></div>`;
function bannerHtml(){const seen=new Set();const slides=(cfg().heroSlides||[]).filter(s=>s&&s.image&&!seen.has(s.image)&&(seen.add(s.image),true));
 const list=slides.length?slides:(cfg().heroImage?[{image:cfg().heroImage,title:cfg().heroTitle||'',badge:cfg().heroBadge||'',sub:cfg().heroSub||''}]:[]); if(!list.length)return'';
 /* نسختا طرفين حتى تظهر أطراف الجارين يمينًا ويسارًا من أول لحظة */
 const ext=list.length>1?[{...list[list.length-1],clone:1,i:list.length-1},
  ...list.map((x,i)=>({...x,i})),{...list[0],clone:1,i:0}]:list.map((x,i)=>({...x,i}));
 return`<div class="banner"><div class="banner-track" data-banner data-n="${list.length}">${ext.map(s=>`
  <div class="slide ${s.i===0&&!s.clone?'active':''}" data-i="${s.i}" ${s.clone?'aria-hidden="true"':`data-act="banner" data-action="${esc(s.action||'')}" role="button" tabindex="0"`}>
   <span class="ph-logo">TrendAB</span>${s.image?imgTag(s.image,560,s.clone?'':(s.title||'TrendAB'),s.updatedAt||'',s.i===0&&!s.clone,s.i===0&&!s.clone?{direct:true}:{defer:true}):''}
  </div>`).join('')}</div>
  <div class="dots" data-dots>${list.map((_,i)=>`<i class="${i===0?'on':''}"></i>`).join('')}</div></div>`}

const promoTickerHtml=()=>{const c=cfg();const on=(c.promoTickerEnabled||c.promoBarEnabled)&&(!+c.promoTickerEnd||+c.promoTickerEnd>Date.now());
 const txt=String(c.promoTickerText||c.promoText||'').trim();if(!on||!txt)return'';
 const end=+c.promoTickerEnd||0;const left=end?Math.max(0,end-Date.now()):0;
 const cd=end?`<span class="promo-count num" dir="ltr" data-promo-end="${end}">${String(Math.floor(left/3600000)).padStart(2,'0')}:${String(Math.floor(left/60000)%60).padStart(2,'0')}:${String(Math.floor(left/1000)%60).padStart(2,'0')}</span>`:'';
 return`<div class="promo-ticker" role="region" aria-label="عرض خاص"><div class="promo-track"><span>${bidiText(txt)}</span><span aria-hidden="true">${bidiText(txt)}</span></div>${cd}</div>`};
const customButtonsHtml=()=>{const list=(cfg().customButtons||[]).filter(b=>b&&b.label&&b.action).slice(0,8);
 if(!list.length)return'';
 return`<nav class="custom-btns" aria-label="روابط سريعة">${list.map(b=>{const a=String(b.action);
  const attr=a==='deals'?'data-act="go-cat" data-key="deals"':a==='newest'?'data-act="go-cat" data-key="new"':a.startsWith('cat:')?`data-act="go-cat-name" data-name="${esc(a.slice(4))}"`:'data-act="home"';
  const bg=designColorOk(b.bg)?b.bg:'var(--brand)',col=designColorOk(b.color)?b.color:'var(--on-brand)';
  return`<button ${attr} style="background:${bg};color:${col}">${bidiText(b.label)}</button>`}).join('')}</nav>`};

const circlesHtml=()=>`<div class="circles">${mainCats().slice(0,5).map((c,i)=>`
 <button class="circle" data-act="go-cat" data-key="${c.key}"><span class="im">${imgTag(c.img,120,c.label,'',i===0,{direct:true})}</span>
 <span class="lb${((c.key==='watches'?'ساعات وإلكترونيات':c.label)||'').length>12?' lb-long':''}">${c.key==='watches'?'ساعات وإلكترونيات':esc(c.label)}</span></button>`).join('')}
 <button class="circle all" data-act="go" data-hash="#/cats"><span class="im">${I.layers}</span>
 <span class="lb">جميع الفئات</span></button></div>`;
const trustHtml=()=>`<div class="trust" role="list" aria-label="مزايا المتجر"><span class="trust-item">${I.shield}<b>${bidiText(ident('trust1','trust1')||'تأكيد المقاس واللون')}</b></span><span class="trust-item trust-center">${I.truck}<b>${esc(String(ident('trust3','trust3')||'').replace(/3\s*[-–—]\s*5/g,'3 إلى 5')||`توصيل محلي ${etaRange()} أيام`)}</b></span><span class="trust-item">${I.card}<b>${bidiText(ident('trust2','trust2')||'تأكيد قبل التنفيذ')}</b></span></div>`;
function footerHtml(){const tgUrl=(()=>{const u=safeUrl(cfg().telegramUrl);
  try{return u&&/^(t\.me|telegram\.me)$/i.test(new URL(u).hostname)?u:'https://t.me/TrendAB_Store'}catch(e){return'https://t.me/TrendAB_Store'}})();
 const col=(t,items)=>`<div><h3>${t}</h3>${items.map(([label,act,extra=''])=>
  `<button data-act="${act}" ${extra}>${label}</button>`).join('')}</div>`;
 return`<section class="global-card"><span class="chip">${esc(ident('globalChip'))}</span>
  <h2>${esc(ident('globalTitle'))}</h2>
  <p>${esc(ident('globalBody'))}</p>
  <div class="store-btns"><button class="btn-shein" data-act="global-store" data-store="SHEIN">SHEIN</button>
  <button class="btn-ali" data-act="global-store" data-store="AliExpress">AliExpress</button></div>
  <button class="btn-global-start" data-act="go" data-hash="#/global">${esc(ident('globalCta'))}</button></section>
 ${isApp()?'':`<section class="apk-card" aria-label="تنزيل تطبيق TrendAB">
  <div class="apk-phone" aria-hidden="true"><span class="apk-notch"></span>
   <img src="/icon-96.png" alt=""><b dir="ltr">Trend<span>AB</span></b>
   <small>عالم من الأناقة</small><span class="apk-dots"><i></i><i></i><i></i></span></div>
  <div class="apk-copy"><span class="chip">${esc(ident('apkChip'))}</span>
   <h2>${esc(ident('apkTitle'))}</h2>
   <p>${esc(ident('apkBody'))}</p>
   <a class="apk-dl" href="${esc(apkUrl())}" rel="noopener">${esc(ident('apkCta'))} <span aria-hidden="true">↓</span></a>
   <small>${esc(ident('apkNote'))}</small></div></section>`}
 <div class="trust3">
  <div><div class="t">${esc(ident('trustFooter1Title'))}</div><div class="s">${esc(String(ident('trustFooter1Sub')).replace('{eta}',etaRange()))}</div></div>
  <div><div class="t">${esc(ident('trustFooter2Title'))}</div><div class="s">${esc(ident('trustFooter2Sub'))}</div></div>
  <div><div class="t">${esc(ident('trustFooter3Title'))}</div><div class="s">${esc(ident('trustFooter3Sub'))}</div></div></div>
 <footer class="footer"><div class="wrap">
  <div class="brand-card">
  <div class="foot-brand"><span class="bn" dir="ltr">${(()=>{const n=ident('brandName');return n==='TrendAB'?'Trend<span class="ab">AB</span>':esc(n)})()}</span>${ident('footerBrandTag')?`<div class="tag">${esc(ident('footerBrandTag'))}</div>`:''}</div>
  <p class="foot-intro">${esc(ident('footerTagline'))}</p>
  <div class="socials">
   <a href="${esc(waLink('مرحبًا تريند أَب، أحتاج مساعدة'))}" rel="noopener" aria-label="واتساب">${I.wa}</a>
   ${tgUrl?`<a href="${esc(tgUrl)}" rel="noopener" aria-label="تيلجرام">${I.tg}</a>`:''}
   ${safeUrl(cfg().facebookUrl)?`<a href="${esc(safeUrl(cfg().facebookUrl))}" rel="noopener" aria-label="فيسبوك"><b>f</b></a>`:''}
  </div>
  <div class="foot-lines">
   <a href="${esc(waLink('مرحبًا تريند أَب، أحتاج مساعدة'))}" rel="noopener"><span aria-hidden="true">${I.phone}</span><b dir="ltr">+${esc(String(cfg().whatsappNumber||'905352939405').replace(/\D/g,''))}</b></a>
   <a href="mailto:${esc(ident('email'))}"><span aria-hidden="true">${I.mail}</span><b dir="ltr">${esc(ident('email'))}</b></a>
   <a href="https://${esc(ident('siteUrl').replace(/^https?:\/\//,''))}/" data-act="site-home"><span aria-hidden="true">${I.globe}</span><b dir="ltr">${esc(ident('siteUrl').replace(/^https?:\/\//,'').replace(/\/$/,''))}</b></a>
   <p class="foot-place"><span aria-hidden="true">${I.pin}</span> ${esc(ident('place'))}</p>
   <p class="foot-pay">${esc(ident('pay1'))}<br>
   ${esc(ident('pay2'))}</p></div>
  <div class="foot-policy"><b>${esc(ident('policyTitle'))}</b><span>${esc(ident('policyBody'))}</span></div></div>
  <div class="footer-cols">
   ${col(esc(ident('colShop')),mainCats().map(c=>[esc(c.label),'go-cat','data-key="'+c.key+'"']))}
   ${col(esc(ident('colAccount')),[['حسابي','go','data-hash="#/account"'],['السلة','go','data-hash="#/cart"'],
     ['المفضلة','go','data-hash="#/fav"'],['طلباتي','go','data-hash="#/track"']])}
   <div><h3>${esc(ident('colHelp'))}</h3><a href="/about.html">من نحن</a>${isApp()?"":'<a href="/app">تطبيق أندرويد</a>'}<a href="/terms.html">الشروط والأحكام</a>
   <a href="/privacy.html">سياسة الخصوصية</a><button data-act="go" data-hash="#/cats">جميع الفئات</button><button data-act="ask">مساعد تريند</button></div>
  </div>
  <div class="copy">جميع الحقوق محفوظة · © <span class="num">${identYear()}</span> <span dir="ltr">${esc(ident('brandName'))}</span></div>
 </div></footer>`}
const bottomNavHtml=active=>`<nav class="bottom-nav" aria-label="التنقل"><div class="in">
 ${[['home',esc(ident('navHomeLabel')),I.home,'#/'],['cats',esc(ident('navCatsLabel')),I.grid,'#/cats'],['fav',esc(ident('navFavLabel')),I.heart,'#/fav'],
 ['cart',esc(ident('navCartLabel')),I.cart,'#/cart'],['account',esc(ident('navAccLabel')),I.user,'#/account']]
 .map(([k,t,ic,h])=>`<button class="bn-item ${active===k?'on':''}" data-act="${k==='home'?'home':'go'}" data-hash="${h}">${ic}${t}
 ${k==='cart'&&cartCount()?`<span class="count-badge num">${cartCount()}</span>`:''}</button>`).join('')}
 </div></nav>`;
const floatersHtml=()=>`<button class="top-btn" data-act="top" aria-label="الصعود للأعلى" hidden data-top-btn>↑</button><div class="floaters" data-floaters>
 <div class="ask-tip" data-bubble role="status" aria-live="polite"><button class="ask-tip-x" data-act="ask-tip-close" aria-label="إغلاق التنبيه">${I.x}</button><span class="ask-tip-t" data-act="ask">بدك شي؟ اسأل تريند</span></div>
 <button class="float-btn" data-act="ask" aria-label="مساعد تريند"><img src="/img/ai-logo.png" alt=""></button>
 <a class="float-btn wa" href="${esc(waLink('مرحبًا تريند أَب، للطلب أو المساعدة'))}" rel="noopener" aria-label="واتساب">${I.wa}</a></div>`;
/* شريط البحث للرئيسية فقط، وحقل البحث داخل صفحة البحث نفسها؛ لا يُحقن في باقي الصفحات */
const appTopBarHtml=()=>isApp()||lsGet(K.appDismissed,false)?'':
 `<section class="app-topbar" aria-label="تنزيل تطبيق TrendAB">
  <span class="at-copy"><b>حمّل تطبيق TrendAB</b><small>تجربة أسرع على أندرويد</small></span>
  <a class="at-btn" href="/app">تنزيل</a>
  <button class="at-x" data-act="dismiss-app" aria-label="إغلاق شريط تنزيل التطبيق">${I.x}</button></section>`;
const shell=(inner,active,extra='',searchMode='',tabKey='')=>`<div class="topstack">${headerHtml()}${tabKey?tabsHtml(tabKey):''}</div><main class="wrap page${inner.includes('<footer class="footer">')?' has-footer':''}">${searchMode==='home'?appTopBarHtml():''}${searchHtml(searchMode)}${inner}</main>${extra}${active==='home'&&state.route.name==='home'?floatersHtml():''}${bottomNavHtml(active)}`;
const routeTabKey=()=>state.route.name==='home'?'all':state.route.name==='cat'?(state.route.key==='sub'?'all':state.route.key):'';
const loadingHtml=()=>shell(`<div class="sk card-sk"></div><div class="sk banner-sk"></div>
 <div class="grid"><div class="sk prod-sk"></div><div class="sk prod-sk"></div>
 <div class="sk prod-sk"></div><div class="sk prod-sk"></div></div>`,'home','',state.route.name==='search'?'page':state.route.name==='home'?'home':'',routeTabKey());
const errorHtml=()=>shell(`<div class="empty"><div class="big">${esc(ident('emptyLoadTitle'))}</div>
 ${esc(ident('emptyLoadHint'))}<br><br><button class="btn" data-act="retry-load">${esc(ident('btnRetry'))}</button></div>`,'home','',state.route.name==='search'?'page':state.route.name==='home'?'home':'',routeTabKey());

/* ---------- صفحات المتجر ---------- */
const moreBtn=(key,total,shown)=>total>shown?
 `<div class="more-wrap"><button class="btn ghost more-btn" data-act="more" data-key="${key}">
  عرض المزيد</button></div>`:'';
function homeHtml(){
 const deals=productsFor('deals'),women=productsFor('women'),men=productsFor('men'),
 kids=productsFor('kids'),acc=productsFor('acc'),watches=productsFor('watches'),all=sorted(state.products);
 return shell(`<h1 class="sr-only">TrendAB تريند أَب — عالم من الأناقة</h1>${promoTickerHtml()}${deliverHtml()}${bannerHtml()}${circlesHtml()}${customButtonsHtml()}${trustHtml()}
 ${railHtml(ident('railDeals'),deals,'deals')}${forYouRailHtml()}
 ${railHtml(ident('railWomen'),women,'women')}
 ${railHtml(ident('railMen'),men,'men')}${railHtml(ident('railKids'),kids,'kids')}
 ${railHtml(ident('railAcc'),acc,'acc')}${railHtml(ident('railWatches'),watches,'watches')}
 ${mainCats().filter(c=>!['women','men','kids','acc','watches'].includes(c.key)).map(c=>railHtml(c.key==='global'?'تواصي عالمية':c.label,productsFor(c.key),c.key)).join('')}
 ${footerHtml()}`,'home','','home','all')}
function catHtml(key,sub=''){
 const anySub=key==='sub',c=anySub?{key:'sub',label:sub}:catOf(key);
 const subs=anySub?[]:subsOf(key);
 const allList=anySub?productsFor('all',sub):productsFor(key,sub);
 const list=sorted(applyCatFilters(allList,key,sub));
 const title=sub||(key==='global'?'تواصي عالمية':c.label);
 const chips=anySub?'':`<div class="subchips" aria-label="الأقسام الفرعية">
  <button class="subchip ${!sub?'on':''}" data-act="go-cat" data-key="${key}">${esc(ident('railAll'))}</button>
  ${subs.map(x=>`<button class="subchip ${sub===x?'on':''}" data-act="go-cat" data-key="${key}" data-sub="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
 return shell(`${chips}
 <section><div class="sec-head"><div><h1 class="cat-h1">${esc(title)}</h1>
 <nav class="cat-crumb" aria-label="مسار التنقل"><button data-act="home">الرئيسية</button> <span aria-hidden="true">/</span> ${sub&&!anySub?`<button data-act="go-cat" data-key="${key}">${esc(c.label)}</button> <span aria-hidden="true">/</span> <span aria-current="page">${esc(sub)}</span>`:`<span aria-current="page">${esc(title)}</span>`}</nav></div>${anySub?'':`<button type="button" class="icon-btn round cat-share" data-act="share-cat" data-key="${esc(key)}" data-title="${esc(title)}" aria-label="مشاركة قسم ${esc(title)}">${I.share}</button>`}</div>${catFiltersHtml(allList,list.length)}${sortBar()}<div style="height:12px"></div>
 ${list.length?gridHtml(list.slice(0,24+(state.more['cat:'+key+':'+sub]||0)*24))+
  moreBtn('cat:'+key+':'+sub,list.length,24+(state.more['cat:'+key+':'+sub]||0)*24)
  :'<div class="empty"><div class="big">لا منتجات هنا بعد</div>هذا القسم موجود في المتجر، وستظهر منتجاته هنا فور إضافتها من الإدارة.</div>'}
 </section>`,'','','',anySub?'all':key)}
function catImg(c){const live=(cfg().categoryImages||{})[c.cat||c.label];
 return live||c.img||'/img/cat-all.webp'}
function subImg(c,sub){const ci=cfg().categoryImages||{};return ci[c.cat+'--'+sub]||ci[c.cat]||''}
function allCatsHtml(){
 const cats=mainCats(),quick=['new','deals','local','global'].map(catOf),orphans=unassignedSubs();
 const subBtn=(c,x)=>{const im=subImg(c,x);return`<button class="cat-sub" data-act="go-cat" data-key="${c.key}" data-sub="${esc(x)}" aria-label="${esc(c.label)} — ${esc(x)}">
   ${im?`<span class="cat-sub-im">${imgTag(im,80,x)}</span>`:''}<span>${esc(x)}</span>${I.chevL}</button>`};
 /* التصميم الأساسي كما كان: نسائي بلاطة عريضة وباقي الأقسام بلاطات ٢×٢ بصورها الكاملة،
    والضغط على البلاطة يفتح فرعياتها داخلها هي، بلا تغيير شكلها وهي مغلقة */
 const tile=(c,i,orphan=false)=>{
  const subs=orphan?orphans:subsOf(c.key),open=state.catsOpen===c.key,feat=i===0&&!orphan;
  const head=feat?`<span class="feat-txt"><span class="k">القسم الأكبر</span><span class="t">${esc(c.label)}</span>
    <span class="s">${esc(subs.join(' · '))}</span>
    <span class="cta" data-cta>${'تصفّحي الآن '+I.chevL}</span></span>
    <span class="im">${imgTag(catImg(c),320,c.label)}</span>`
   :`<span class="im">${imgTag(catImg(c),320,c.label)}</span>
    <span class="lb"><span class="t">${esc(c.label)}</span>
    <span class="s">${esc({men:'جاكيتات ومعاطف',kids:'بلوزات وقمصان',acc:'حقيبة نسائية',watches:'ساعات ذكية'}[c.key]||subs[0]||'تصفّح القسم كاملًا')}</span></span>
    <span class="go">${I.chevL}</span>`;
  return`<section class="allcat ${feat?'feat':'tile'} ${open?'open':''}" data-key="${esc(c.key)}" data-cat-group="${esc(c.key)}">
   <button class="allcat-head" data-act="${subs.length?'cat-toggle':'go-cat'}" data-key="${esc(c.key)}" aria-expanded="${open?'true':'false'}" aria-label="${esc(c.label)}">${head}</button>
   ${subs.length?`<div class="cat-body" ${open?'':'inert'}><div class="cat-body-in">
    ${orphan?'':`<button class="cat-all" data-act="go-cat" data-key="${esc(c.key)}">تصفّح ${esc(c.label)} كاملًا ${I.chevL}</button>`}
    <div class="cat-subs">${subs.map(x=>orphan
      ?`<button class="cat-sub" data-act="go-cat" data-key="sub" data-sub="${esc(x)}"><span>${esc(x)}</span>${I.chevL}</button>`
      :subBtn(c,x)).join('')}</div>
   </div></div>`:''}
  </section>`};
 return shell(`<div class="page-title cats-title"><h1>جميع <em>الفئات</em></h1><p>اختر قسمك وتصفّح بهدوء</p></div>
 <div class="allcats">
 ${cats.map((c,i)=>tile(c,i)).join('')}
 ${orphans.length?tile({key:'__orphans',label:'أقسام فرعية أخرى',cat:''},cats.length,true):''}
 </div>
 <nav class="cats-quick" aria-label="تصفح سريع">${quick.map(c=>
  `<button class="${c.deals?'deals':''}" data-act="go-cat" data-key="${c.key}">${esc(c.label)}</button>`).join('')}</nav>`,'cats')}
const SEARCH_FILTER_DEFAULT={cat:'',origin:'',max:'',size:'',color:'',stock:false,deal:false};
function applySearchFilters(list){const f=state.searchFilters||SEARCH_FILTER_DEFAULT;return list.filter(p=>{
 if(f.cat&&p.category!==f.cat&&!(p.alsoIn||[]).includes(f.cat))return false;
 if(f.origin&&((f.origin==='global')!==isGlobal(p)))return false;
 if(f.max&&!(priceOf(p).cur>0&&priceOf(p).cur<=+f.max))return false;
 if(f.size&&!(p.sizes||[]).some(x=>sizeCanon(x)===sizeCanon(f.size)))return false;
 if(f.color&&!colorsOf(p).some(x=>normSearch(x)===normSearch(f.color)))return false;
 if(f.stock&&p.inStock===false)return false;
 if(f.deal&&!(priceOf(p).disc>0))return false;return true})}

/* v904: الفلاتر مخفية وراء زر «تصفية» واحد مثل المتاجر العالمية،
   والخيارات شرائح داخل اللوحة — لا صفّ «الكل الكل» مفتوح دائمًا */
const FILTER_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/></svg>';
function filterGroup(kind,f,key,label,opts){
 if(!opts.length)return'';
 const chip=(v,txt)=>`<button type="button" class="f-chip ${String(f[key]||'')===String(v)?'on':''}" data-act="${kind}-filter-chip" data-k="${key}" data-v="${esc(v)}" aria-pressed="${String(f[key]||'')===String(v)}">${key==='size'?sizeHtml(txt):bidiText(txt)}</button>`;
 return`<div class="f-group"><div class="f-label">${label}</div><div class="f-chips">${chip('','الكل')}${opts.map(o=>chip(Array.isArray(o)?o[0]:o,Array.isArray(o)?o[1]:o)).join('')}</div></div>`}
/* v905: شريط سعر يتحرك من 0 حتى 25,000 ل.س كما طلب صاحب المتجر
   (نحو 161 دولارًا بسعر صرف المتجر 155)، ويكبر تلقائيًا إن نزل
   منتج أغلى من ذلك. توزيع الشريط تربيعي: نصف المسار الأول لأسعار
   الكتالوج الحالية (أغلاها 5,890) حتى لا تنضغط كلها في أول الشريط،
   والنصف الثاني للأسعار الأعلى مستقبلًا. القيمة المعروضة هي الحقيقية. */
function priceCap(all){
 const top=Math.max(0,...all.map(x=>priceOf(x).cur||0));
 return Math.max(25000,Math.ceil(top/500)*500)}
function priceFromPos(pos,cap){
 if(pos>=1000)return cap;
 if(pos<=0)return 0;
 return Math.round(cap*(pos/1000)*(pos/1000)/50)*50}
function priceSlider(kind,f,all){
 const cap=priceCap(all);
 const val=f.max!==''&&f.max!=null?Math.min(+f.max,cap):cap;
 const pos=Math.round(1000*Math.sqrt(Math.max(0,val)/cap));
 const allOn=val>=cap;
 return`<div class="f-group f-price"><div class="f-price-head"><span class="f-label">السعر</span>
  <span class="f-price-val" data-price-val>${allOn?'الكل حتى':'حتى'} <b class="num">${fmt(val)}</b> ل.س</span></div>
  <input type="range" class="price-range" dir="rtl" min="0" max="1000" step="1" value="${pos}"
   data-price-range data-act="${kind}-price-range" data-cap="${cap}"
   style="--fill:${pos/10}%" aria-label="الحد الأعلى للسعر بالليرة السورية"
   aria-valuetext="حتى ${fmt(val)} ليرة سورية">
  <div class="f-price-ends"><span><b class="num">0</b> ل.س</span><span><b class="num">${fmt(cap)}</b> ل.س</span></div></div>`}
function filterBar(kind,f,shown,groups){
 const active=Object.values(f).filter(v=>v===true||(typeof v==='string'&&v)).length;
 const open=!!state.filtersOpen[kind];
 return`<section class="filterbar" aria-label="تصفية المنتجات">
  <div class="filterbar-row">
   <button type="button" class="filter-btn ${active?'on':''}" data-act="filters-toggle" data-k="${kind}" aria-expanded="${open}">${FILTER_ICON}<span>تصفية</span>${active?`<span class="filter-badge num">${active}</span>`:''}<span class="filter-chev ${open?'up':''}" aria-hidden="true">⌄</span></button>
   <span class="filter-count"><span class="num">${shown}</span> منتج</span>
   ${active?`<button type="button" class="filter-clear" data-act="${kind}-filter-clear">مسح الفلاتر</button>`:''}
  </div>
  ${open?`<div class="filter-panel">${groups}
   <div class="f-group"><div class="f-label">خيارات</div><div class="f-chips">
    <button type="button" class="f-chip ${f.stock?'on':''}" data-act="${kind}-filter-toggle" data-k="stock" aria-pressed="${!!f.stock}">القابل للطلب فقط</button>
    <button type="button" class="f-chip ${f.deal?'on':''}" data-act="${kind}-filter-toggle" data-k="deal" aria-pressed="${!!f.deal}">التخفيضات</button>
   </div></div>
   <button type="button" class="filter-done" data-act="filters-toggle" data-k="${kind}">عرض <span class="num">${shown}</span> منتج</button>
  </div>`:''}
 </section>`}

function uniqFilterOptions(values){const by=new Map();
 for(const v of values){if(!v)continue;const k=normSearch(v),old=by.get(k);
  if(!old||(!COLOR_HEX[old]&&COLOR_HEX[v]))by.set(k,v)}
 return[...by.values()]}
function searchFiltersHtml(all,shown){const f=state.searchFilters||SEARCH_FILTER_DEFAULT;
 const uniq=a=>[...new Set(a.filter(Boolean))];
 const cats=uniqFilterOptions(all.map(p=>p.category)),sizes=uniqSizes(all.flatMap(p=>p.sizes||[])),
  colors=uniqFilterOptions(all.flatMap(p=>colorsOf(p))).slice(0,24);
 return filterBar('search',f,shown,
  filterGroup('search',f,'cat','القسم',cats)+
  filterGroup('search',f,'origin','المصدر',[['local','محلي'],['global','عالمي']])+
  priceSlider('search',f,all)+
  filterGroup('search',f,'size','المقاس',sizes)+
  filterGroup('search',f,'color','اللون',colors))}
function catFilterState(key,sub){const id=key+':'+(sub||'');
 if(!state.catFilters[id])state.catFilters[id]={origin:'',max:'',size:'',color:'',stock:false,deal:false};
 return state.catFilters[id]}
function applyCatFilters(list,key,sub){const f=catFilterState(key,sub);return list.filter(p=>{
 if(f.origin&&((f.origin==='global')!==isGlobal(p)))return false;
 if(f.max&&!(priceOf(p).cur>0&&priceOf(p).cur<=+f.max))return false;
 if(f.size&&!(p.sizes||[]).some(x=>sizeCanon(x)===sizeCanon(f.size)))return false;
 if(f.color&&!colorsOf(p).some(x=>normSearch(x)===normSearch(f.color)))return false;
 if(f.stock&&p.inStock===false)return false;
 if(f.deal&&!(priceOf(p).disc>0))return false;return true})}

function catFiltersHtml(all,shown){/* شريط التصفية في كل قسم وفرعي وقائمة منتجات، حتى لو منتج واحد أو اثنان */
 const r=state.route,f=catFilterState(r.key,r.sub||'');
 const uniq=a=>[...new Set(a.filter(Boolean))];
 const sizes=uniqSizes(all.flatMap(p=>p.sizes||[])),
  colors=uniqFilterOptions(all.flatMap(p=>colorsOf(p))).slice(0,24);
 return filterBar('cat',f,shown,
  filterGroup('cat',f,'origin','المصدر',[['local','محلي'],['global','عالمي']])+
  priceSlider('cat',f,all)+
  filterGroup('cat',f,'size','المقاس',sizes)+
  filterGroup('cat',f,'color','اللون',colors))}

function searchResultsHtml(q){
 const all=q?searchMatches(q):[],list=q?sorted(applySearchFilters(all)):[];
 if(!q){const picks=sorted(state.products.filter(x=>x.inStock!==false&&priceOf(x).cur>0)).slice(0,6);
  return`<section class="search-panel">${suggestHtml('')}</section>${picks.length?`<section class="search-picks"><div class="sec-head"><h2>قد يعجبك</h2></div>${gridHtml(picks)}</section>`:''}`}
 if(list.length)return`${searchFiltersHtml(all,list.length)}${sortBar()}${gridHtml(list.slice(0,24+(state.more.search||0)*24))+moreBtn('search',list.length,24+(state.more.search||0)*24)}`;
 /* لا نتائج: أقرب بدائل حقيقية من الكتالوج (كلمة واحدة من البحث أو
    نفس القسم المذكور) بدل صفحة فارغة، مع بقاء طلب التوفير */
 const toks=normSearch(q).split(/\s+/).filter(t=>t.length>2);
 const near=[...new Map(toks.flatMap(t=>searchMatches(t)).map(p=>[p.id,p])).values()]
  .filter(p=>p.inStock!==false&&priceOf(p).cur>0).slice(0,6);
 return`${searchFiltersHtml(all,0)}<div class="empty"><div class="big">لا نتائج مطابقة</div>
 جرّب كلمة أخرى، أو أرسل صورة الموديل وسنساعدك في توفيره.<br><br>
 <a class="btn" href="${esc(waLink('مرحبًا تريند أَب، أبحث عن موديل: '+q))}" rel="noopener">طلب توفير الموديل</a></div>
 ${near.length?`<section class="search-picks"><div class="sec-head"><h2>الأقرب لبحثك</h2></div>${gridHtml(near)}</section>`:''}`}
function searchHtmlPage(){
 const q=state.query.trim();const list=q?searchMatches(q):[];
 return shell(`<div class="result-card search-head"><button class="icon-btn round" data-act="back" aria-label="رجوع">${I.backR}</button>
  <div><h1 class="t search-h1" data-search-title>${q?'نتائج البحث عن «'+esc(q)+'»':'البحث'}</h1>
  </div>${q?`<button class="icon-btn round" data-act="share-search" data-q="${esc(q)}" aria-label="مشاركة رابط البحث">${I.share}</button>`:''}</div>
 <div data-search-live>${searchResultsHtml(q)}</div>`,'home','','page')}
function favHtml(){const list=state.products.filter(p=>state.wish.has(p.id));
 return shell(`<div class="page-title"><h1>المفضلة</h1></div>
 ${list.length?gridHtml(list):`<div class="empty"><div class="big">${esc(ident('emptyFavTitle'))}</div>
 ${esc(ident('emptyFavHint'))}<br><br><button class="btn" data-act="home">${esc(ident('btnBrowse'))}</button></div>`}`,'fav')}

/* ---------- صفحة المنتج المستقلة ---------- */
/* v998: كل صور المنتج والألوان داخل المعرض والعدّاد من أول لحظة (بلا تكرار)،
   حتى يقلّب الزبون بين كل الألوان بالسحب بلا ما يختار لونًا من تحت. */
function prodImages(p){const list=[];
 const ciMap=p.colorImages||{};
 for(const im of[p.image,...(p.images||[]),...Object.values(ciMap)])
  if(im&&!list.includes(im))list.push(im);
 return list.length?list:['']}
/* v906: أولويات الثقة — عدّاد فقط لموعد حقيقي من الإدارة،
   وجدول مقاسات/خامة فقط من بيانات حقيقية بلا اختراع قياسات. */
const dealLeft=p=>{const end=Date.parse(p&&p.dealEndAt||'');if(!end||end<=Date.now())return'';
 const ms=end-Date.now(),d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4);
 return d>0?`ينتهي العرض خلال ${d} ${d===1?'يوم':'أيام'} و${h} ساعة`
  :h>0?`ينتهي العرض خلال ${h} ساعة و${m} دقيقة`:`ينتهي العرض خلال ${Math.max(1,m)} دقيقة`};
const specRowsHtml=txt=>String(txt||'').split(/\n+/).map(x=>x.trim()).filter(Boolean).map(line=>{
 const i=line.search(/[:：]/);if(i<1)return`<div class="spec-row"><span>${esc(line)}</span></div>`;
 return`<div class="spec-row"><b>${esc(line.slice(0,i).trim())}</b><span>${esc(line.slice(i+1).trim())}</span></div>`}).join('');
const sizeGuideHtml=p=>{
 const chart=String(p.sizeChart||'').trim(),mat=String(p.material||'').trim();
 const specGuide=!chart&&/(سم|cm|الخامة|خامة|قماش|طول|عرض|محيط)/i.test(p.specs||'')?String(p.specs||'').trim():'';
 if(!chart&&!mat&&!specGuide)return'';
 return`<details class="acc" data-acc="size" open><summary>الخامة ودليل المقاسات</summary>
  ${mat?`<p><b>الخامة:</b> ${esc(mat)}</p>`:''}
  ${chart||specGuide?`<div class="spec-table">${specRowsHtml(chart||specGuide)}</div>`:''}
  <p class="guide-note">القياسات كما وردت من مصدر القطعة، ونؤكد المقاس واللون معك قبل التنفيذ.</p></details>`};
function productHtml(p){queueReviewSummaries([p.id]);if(state.prod.tab==='reviews')ensureProductReviews(p.id);
 const pr=state.prod,imgs=prodImages(p),idx=Math.min(pr.img,imgs.length-1),{cur,old,disc}=priceOf(p);
 const cols=colorsOf(p),sizes=p.sizes||[];
 const related=state.products.filter(x=>x.id!==p.id&&x.category===p.category&&
  x.inStock!==false&&priceOf(x).cur>0).slice(0,8);
 const oos=p.inStock===false,zeroPrice=!cur;
 const hint=oos?'غير متاح للطلب حاليًا':zeroPrice?'السعر يُؤكَّد مع الإدارة قبل الطلب':
  ((!pr.size&&sizes.length)||(!pr.color&&cols.length)?'اختر المقاس واللون أولاً':'جاهز للإضافة');
 let body='';
 if(pr.tab==='related')body=`<div class="wrap page" style="padding-top:16px">
   <div class="sec-head"><h2>قد يعجبك</h2></div>${gridHtml(related)}</div>`;
 else if(pr.tab==='reviews')body=`<div class="wrap page" style="padding-top:8px"><div data-reviews-box>${reviewsSectionHtml(p)}</div></div>`;
 else body=`<div class="prod-layout"><div class="prod-media">
  <div class="gallery contain-gallery" data-gallery><span class="ph-logo">TrendAB</span>
   ${imgs.length?`<div class="gal-track" data-gal-track>${imgs.map((im,i)=>`<div class="gal-slide">${imgTag(im,640,p.name+' — صورة '+(i+1),p.updatedAt,true,{direct:i===idx}).replace('<img ','<img class="main" data-act="zoom" role="button" aria-label="تكبير الصورة" ')}</div>`).join('')}</div>`:''}
   ${imgs[idx]?`<button class="gal-zoom" data-act="zoom" aria-label="تكبير الصورة">${I.expand}</button>`:''}
   ${oos?'<span class="oos-badge gal-oos">غير متاح للطلب</span>':''}
   <button class="fav-btn ${state.wish.has(p.id)?'on':''}" data-act="fav" data-id="${esc(p.id)}" aria-label="حفظ في المفضلة" aria-pressed="${state.wish.has(p.id)}">${I.heart}</button>
   <span class="gal-count" dir="ltr" role="img" aria-label="صورة ${idx+1} من ${imgs.length}"><span data-gal-count>${idx+1} / ${imgs.length}</span></span>
   ${imgs.length>1?`<button class="gal-nav gal-prev" data-act="gal" data-dir="-1" aria-label="الصورة السابقة">${I.chevR}</button>
   <button class="gal-nav gal-next" data-act="gal" data-dir="1" aria-label="الصورة التالية">${I.chevL}</button>
   <span class="gal-dots" data-gal-dots>${imgs.map((_,i)=>`<i class="${i===idx?'on':''}"></i>`).join('')}</span>`:''}</div>
  ${imgs.length>1?`<div class="thumbs">${imgs.map((im,i)=>`<button class="thumb ${i===idx?'on':''}" data-act="thumb" data-i="${i}" aria-label="صورة ${i+1}">${imgTag(im,120,p.name+' — صورة '+(i+1),p.updatedAt,false,{direct:i===idx})}</button>`).join('')}</div>`:''}</div>
  <div class="prod-body">
   <h1>${bidiText(p.name)}</h1>
   <div data-review-summary>${productRatingHtml(p)}</div>
   <div class="prod-price">${priceHtml(p)}${disc?`<span class="off-badge" dir="ltr" style="position:static">-${disc}%</span>`:''}
    <span style="margin-inline-start:auto">${originChip(p)}</span></div>
   ${cur?`<div class="old-equiv">(يعادل تقريبًا <span class="num">${fmt(cur*100)}</span> بالليرة القديمة)</div>`:''}
   <div class="prod-trust"><span>${I.truck}<span><b>${isGlobal(p)?'عالمي بالطلب':'محلي بالطلب · توصيل إلى '+esc(state.gov||'حلب')}</b><small>${isGlobal(p)?'مدة أطول تُؤكَّد عند التثبيت':etaRange()+' أيام عمل بعد التأكيد'}</small></span></span>
    <span>${I.shield}<span><b>${isGlobal(p)?'تأكيد المقاس واللون قبل الشراء':'تأكيد المقاس واللون قبل التنفيذ'}</b></span></span></div>
   ${sizes.length?`<div class="opt-title" data-opt="size">اختر المقاس:</div><div class="opt-row" data-opt-row="size">${sizes.map(s=>
    `<button class="size-btn ${pr.size===s?'on':''}" data-act="size" data-v="${esc(s)}" aria-pressed="${pr.size===s}">${sizeHtml(s)}</button>`).join('')}</div>`:''}
   ${cols.length?`<div class="opt-title" data-opt="color">اختر اللون / الشكل:</div><div class="opt-row" data-opt-row="color">${cols.map(c=>
    `<button class="color-opt ${pr.color===c?'on':''}" data-act="color" data-v="${esc(c)}" aria-pressed="${pr.color===c}" aria-label="اللون ${esc(c)}">
     <span class="sw ${p.colorImages&&p.colorImages[c]?'has-img':'no-img'}">${colorHex(c)?`<i style="background:${colorHex(c)}"></i>`:''}${p.colorImages&&p.colorImages[c]?imgTag(p.colorImages[c],96,'لون '+c,p.updatedAt):''}</span>
     <span class="cl">${esc(c)}</span></button>`).join('')}</div>`:''}
   <div class="opt-title">الكمية:</div>
   <span class="qty"><button data-act="qty" data-d="1" aria-label="زيادة">+</button><b class="num">${pr.qty}</b>
   <button data-act="qty" data-d="-1" aria-label="إنقاص">−</button></span>
     <div class="buy-bar in-flow"><div class="in">
   <div><div class="bp ${old?'sale':''}" data-buy-price>${cur?moneyHtml(cur*pr.qty):'السعر عند التأكيد'}</div>
   <div class="hint" data-buy-hint>${cur&&pr.qty>1?('سعر القطعة '+moneyHtml(cur)+' × <span class="num">'+pr.qty+'</span>'):hint}</div></div>
   <div class="buy-actions"><button class="btn" data-act="add-cart" ${oos||zeroPrice?'disabled':''}>أضف للسلة</button>
   <button class="btn now" data-act="buy-now" ${oos||zeroPrice?'disabled':''}>إتمام الطلب الآن</button></div>
  </div></div>
   ${dealLeft(p)?`<div class="deal-count">⏳ ${bidiText(dealLeft(p))}</div>`:''}
   <div class="quick-q" role="group" aria-label="أسئلة سريعة">
    <button type="button" data-act="quick-q" data-target="delivery">${esc(ident('qqDelivery'))}</button>
    <button type="button" data-act="quick-q" data-target="return">${esc(ident('qqReturn'))}</button>
    ${sizeGuideHtml(p)?`<button type="button" data-act="quick-q" data-target="size">${esc(ident('qqSize'))}</button>`:''}
   </div>
   ${p.desc?`<details class="acc" open><summary>الوصف</summary><p>${bidiText(p.desc)}</p></details>`:''}
   ${sizeGuideHtml(p)}
   ${(p.specs||p.occasion||p.season||p.care)?`<details class="acc"><summary>التفاصيل والمواصفات</summary>${p.specs?`<p>${bidiText(p.specs)}</p>`:''}${(p.occasion||p.season||p.care)?`<div class="spec-table">${[['المناسبة',p.occasion],['الموسم',p.season],['العناية',p.care]].filter(([,v])=>String(v||'').trim()).map(([k,v])=>`<div class="spec-row"><b>${k}</b><span>${esc(String(v).trim())}</span></div>`).join('')}</div>`:''}</details>`:''}
   <details class="acc" data-acc="delivery"><summary>التوصيل والشحن</summary>
    <p>${isGlobal(p)?'هذا المنتج عالمي بالطلب ويستغرق مدة أطول تُؤكَّد عند التثبيت، وسعره يشمل الوصول إلى حلب فقط ولا يشمل الشحن الداخلي.':'هذا المنتج محلي بالطلب. نؤكد معك المقاس واللون قبل التنفيذ، والتوصيل للمحافظات عادة '+etaRange()+' أيام عمل بعد التأكيد.'}
الشحن الداخلي: غير مجاني، يبدأ عادةً من ${shipRange()} ل.س للطرود الصغيرة عند الاستلام من المكتب، ويزيد بحسب الوزن والحجم أو التوصيل لباب البيت والمحافظة، ونثبّته معك بدقة قبل تأكيد الطلب.</p></details>
   <details class="acc" data-acc="return"><summary>سياسة الإرجاع والاستبدال</summary>
    <p>السياسة: ${LEGAL.returnPolicy} التفاصيل الكاملة في <a href="/terms.html" style="color:var(--brand);font-weight:800">الشروط والأحكام</a>.</p></details>
  </div></div>
  ${related.length?`<div class="wrap" style="padding-bottom:16px"><div class="sec-head"><h2>قد يعجبك</h2></div>
   <div class="rail">${related.map(cardHtml).join('')}</div></div>`:''}`;
 return`<div class="prod-page">
  <div class="prod-top"><div class="wrap prod-top-row">
   <button class="icon-btn round" data-act="back" aria-label="إغلاق">${I.x}</button>
   <div class="prod-tabs">${[['product','المنتج'],['reviews','التقييمات'],['related','قد يعجبك']]
    .map(([k,t])=>`<button class="${pr.tab===k?'on':''}" data-act="prod-tab" data-v="${k}">${t}</button>`).join('')}</div>
   <button class="icon-btn round" data-act="go" data-hash="#/cart" aria-label="السلة">${I.cart}${cartCount()?`<span class="count-badge num">${cartCount()}</span>`:''}</button>
   <button class="icon-btn round" data-act="share" aria-label="مشاركة">${I.share}</button>
  </div></div>${body}
</div>`}
/* ---------- سلة ودفع ---------- */
function cartLine(i){const p=state.byId.get(i.id);
 const missing=state.loaded&&!state.partial&&!state.heavyIdxs.length&&!p,oos=!!p&&p.inStock===false;
 const unit=p?priceOf(p).cur:0,zero=!!p&&!unit;
 const valid=!missing&&!oos&&!zero&&unit>0;
 return{p,unit,total:valid?unit*i.qty:0,missing,oos,zero,valid}}
const selItems=()=>state.cart.filter(i=>i.selected&&cartLine(i).valid);
const piecesText=n=>n===1?'قطعة واحدة':n===2?'قطعتان':`<span class="num">${n}</span> ${n<=10?'قطع':'قطعة'}`;
function cartTotals(){const sel=selItems();let sub=0;
 for(const i of sel)sub+=cartLine(i).total;
 let discount=0;const cp=state.couponApplied;
 if(cp&&cp.percent>0){discount=sel.reduce((s,i)=>{const u=cartLine(i).unit;
  return s+(u-roundSyp(u*(1-cp.percent/100)))*i.qty},0)}
 return{sub,discount,total:sub-discount,count:sel.reduce((s,i)=>s+i.qty,0),
  allGlobal:sel.length>0&&sel.every(i=>{const p=state.byId.get(i.id);return p?isGlobal(p):i.origin==='global'}),
  mixed:sel.some(i=>{const p=state.byId.get(i.id);return p?isGlobal(p):i.origin==='global'})&&
        sel.some(i=>{const p=state.byId.get(i.id);return p?!isGlobal(p):i.origin!=='global'})}}
function maybeHtml(excludeIds){const cats=new Set(state.cart.map(i=>state.byId.get(i.id)?.category).filter(Boolean));
 const imgOf=p=>p.image||(p.images||[])[0]||Object.values(p.colorImages||{})[0]||'';
 const pool=state.products.filter(p=>!excludeIds.has(p.id)&&p.inStock!==false&&priceOf(p).cur>0&&imgOf(p));
 const list=[...pool.filter(p=>cats.has(p.category)),...pool.filter(p=>!cats.has(p.category))].slice(0,4);
 if(!list.length)return'';
 return`<section><div class="sec-head"><h2 style="font-size:16px">أصناف ربما تعجبك أيضًا</h2></div>
 <div style="display:grid;gap:10px">${list.map(p=>`<div class="maybe-row" data-act="open-product" data-id="${esc(p.id)}" role="button" tabindex="0">
  <span class="im ${/ساعات|إلكترونيات/.test(p.category||'')?'contain':''}">${imgTag(imgOf(p),160,p.name,p.updatedAt)}</span>
  <div><div style="font-weight:800;font-size:13px">${bidiText(p.name)}</div>${priceHtml(p)}</div>
  <span class="go">${I.chevL}</span></div>`).join('')}</div></section>`}
function cartHtml(){
 const t=cartTotals(),allSel=state.cart.some(i=>cartLine(i).valid)&&state.cart.filter(i=>cartLine(i).valid).every(i=>i.selected);
 const inner=state.cart.length?`
  <div class="panel select-all"><button class="check ${allSel?'on':''}" data-act="select-all" aria-label="تحديد الكل">${allSel?'✓':''}</button>
   تحديد الكل · <span class="num">${state.cart.length}</span>
   ${t.mixed||t.allGlobal?`<span style="margin-inline-start:auto;color:var(--brand);font-size:12px">شحن دولي بالطلب (مدة أطول)</span>`:''}</div>
  ${state.couponApplied?`<div class="panel" style="padding:10px 14px;font-weight:800;font-size:13px;color:var(--brand)">كوبون مطبّق: خصم ${pctHtml(state.couponApplied.percent)} · وفّرت <span class="num">${fmt(t.discount)}</span> ل.س</div>`:''}
  <form class="panel cart-tools" data-form="cart-coupon"><label for="cart-coupon">كود الخصم</label><div class="coupon-row"><input id="cart-coupon" name="coupon" placeholder="كود الخصم (إن وُجد)" value="${esc(state.draft.coupon||'')}"><button type="button" data-act="coupon">تطبيق</button></div>
  <div class="cart-summary"><span>المجموع قبل الشحن <b><span class="num">${fmt(t.total)}</span> ل.س</b></span>${t.discount?`<span>وفّرت بالكوبون <b><span class="num">${fmt(t.discount)}</span> ل.س</b></span>`:''}<span>الشحن الداخلي غير مشمول؛ يبدأ عادةً من ${shipRange()} ل.س للطرود الصغيرة من المكتب ويُثبَّت قبل تأكيد الطلب.</span></div></form>
  ${state.cart.map((i,ix)=>{const{p,unit,missing,oos,zero,valid}=cartLine(i);
   const old=p?priceOf(p).old:0,disc=p?priceOf(p).disc:0;
   const flag=missing?'لم يعد مدرجًا في المتجر':(!p?'جارٍ تحميل بيانات هذا الصنف…':oos?'غير متاح للطلب حاليًا':zero?'السعر عند التأكيد':'');
   return`<div class="cart-item ${valid?'':'invalid'}">
    <button class="check ${i.selected&&valid?'on':''}" data-act="toggle-item" data-i="${ix}" aria-label="تحديد الصنف" aria-pressed="${!!(i.selected&&valid)}" ${valid?'':'disabled'}>${i.selected&&valid?'✓':''}</button>
    <span class="im" data-act="open-product" data-id="${esc(i.id)}" role="button" tabindex="0" aria-label="فتح المنتج">${imgTag((i.color&&p&&p.colorImages&&p.colorImages[i.color])||(p&&p.image)||i.image,160,i.name,p?p.updatedAt:'')}</span>
    <div class="cart-info" data-act="open-product" data-id="${esc(i.id)}" role="button" tabindex="0" aria-label="فتح المنتج"><div class="nm">${bidiText(i.name||(p&&p.name)||'منتج')}</div>
     <div class="meta">${[i.size&&('المقاس: '+sizeHtml(i.size)),i.color&&esc(i.color)].filter(Boolean).join(' • ')}</div>
     ${flag?`<div class="cart-flag">${flag} — لن يُحتسب في الطلب</div>`:''}
     <div class="price-row cart-price"><span class="price ${old?'sale':''}">${moneyHtml(unit*i.qty)}</span>${old?`<span class="old-price">${moneyHtml(old*i.qty)}</span><span class="off-badge" dir="ltr" style="position:static">-${disc}%</span>`:''}</div>
     ${i.qty>1?`<div class="unit-price">سعر القطعة ${moneyHtml(unit)} × <span class="num">${i.qty}</span></div>`:''}</div>
    <div class="side"><button class="del-btn" data-act="del-item" data-i="${ix}" aria-label="حذف">${I.trash}</button><button class="save-later" data-act="save-later" data-i="${ix}">حفظ لاحقًا</button>
     <span class="qty"><button data-act="cart-qty" data-i="${ix}" data-d="1" aria-label="زيادة الكمية">+</button><b class="num">${i.qty}</b>
     <button data-act="cart-qty" data-i="${ix}" data-d="-1" aria-label="إنقاص الكمية">−</button></span></div></div>`}).join('')}
  ${maybeHtml(new Set(state.cart.map(i=>i.id)))}
  <div class="cart-spacer" aria-hidden="true"></div>`
 :`<div class="empty cart-empty"><span class="empty-ico">${I.cart}</span><div class="big">${esc(ident('emptyCartTitle'))}</div><span>${esc(ident('emptyCartHint'))}</span>
   <button class="btn" data-act="home">تصفح المتجر</button></div>`;
 return shell(`<div class="page-title"><h1>سلة المشتريات</h1>
  ${state.cart.length?'<button class="clear" data-act="clear-cart">إفراغ السلة</button>':''}
  <button class="icon-btn round" data-act="back" aria-label="رجوع">${I.x}</button></div>
  <div><a class="track-chip" href="#/track">طلباتي ${I.chevL}</a></div>
  ${state.cart.length?`<div class="steps"><span><b class="num">1</b> مراجعة القطع</span><span class="step-sep" aria-hidden="true">${I.chevL}</span><span><b class="num">2</b> بيانات التوصيل</span><span class="step-sep" aria-hidden="true">${I.chevL}</span><span><b class="num">3</b> تثبيت الطلب</span></div>`:""}
  ${state.cartUndo?`<div class="panel cart-undo" role="status"><span>${esc(state.cartUndo.msg||'حُذف الصنف من السلة')}</span><button type="button" data-act="cart-undo">تراجع</button></div>`:''}
  ${inner}`,'cart',state.cart.length?`<div class="cart-bar"><div class="in">
   <button class="check ${allSel?'on':''}" data-act="select-all" aria-label="تحديد الكل" aria-pressed="${!!allSel}">${allSel?'✓':''}</button><b>الكل</b>
   <span class="total">${moneyHtml(t.total)}</span>
   <button class="btn" data-act="go" data-hash="#/checkout" ${t.count?'':'disabled'}><span>إتمام الطلب (${piecesText(t.count)})</span></button>
  </div></div>`:'' )}
const PHONE_COUNTRIES=[['سوريا','+963','SY'],['لبنان','+961','LB'],['الأردن','+962','JO'],['فلسطين','+970','PS'],['العراق','+964','IQ'],['السعودية','+966','SA'],['الإمارات','+971','AE'],['قطر','+974','QA'],['الكويت','+965','KW'],['البحرين','+973','BH'],['عُمان','+968','OM'],['اليمن','+967','YE'],['مصر','+20','EG'],['ليبيا','+218','LY'],['تونس','+216','TN'],['الجزائر','+213','DZ'],['المغرب','+212','MA'],['السودان','+249','SD'],['موريتانيا','+222','MR'],['جيبوتي','+253','DJ'],['الصومال','+252','SO'],['جزر القمر','+269','KM'],['تركيا','+90','TR'],['إيران','+98','IR'],['ألمانيا','+49','DE'],['فرنسا','+33','FR'],['إيطاليا','+39','IT'],['إسبانيا','+34','ES'],['هولندا','+31','NL'],['بلجيكا','+32','BE'],['النمسا','+43','AT'],['السويد','+46','SE'],['الدنمارك','+45','DK'],['فنلندا','+358','FI'],['إيرلندا','+353','IE'],['البرتغال','+351','PT'],['اليونان','+30','GR'],['بولندا','+48','PL'],['التشيك','+420','CZ'],['سلوفاكيا','+421','SK'],['المجر','+36','HU'],['رومانيا','+40','RO'],['بلغاريا','+359','BG'],['كرواتيا','+385','HR'],['سلوفينيا','+386','SI'],['إستونيا','+372','EE'],['لاتفيا','+371','LV'],['ليتوانيا','+370','LT'],['لوكسمبورغ','+352','LU'],['مالطا','+356','MT'],['قبرص','+357','CY'],['روسيا','+7','RU'],['بريطانيا','+44','GB'],['النرويج','+47','NO'],['سويسرا','+41','CH']];
const phoneCountryHtml=(sel,name='countryCode')=>{const cur=sel||'+963';return`<span class="country-wrap"><span class="sy-flag" data-sy-flag ${cur==='+963'?'':'hidden'}>${SY_FLAG}</span><select class="country-select${cur==='+963'?' has-sy':''}" name="${name}" aria-label="رمز الدولة">${PHONE_COUNTRIES.map(([n,c,iso])=>`<option value="${c}" ${cur===c?'selected':''}>${iso&&iso!=='SY'?String.fromCodePoint(...[...iso].map(ch=>127397+ch.charCodeAt(0)))+' ':''}‎${n} ‎${c}</option>`).join('')}</select></span>`};
document.addEventListener('change',e=>{const sel=e.target.closest&&e.target.closest('.country-select');if(!sel)return;const w=sel.closest('.country-wrap');if(!w)return;const sy=sel.value==='+963';const f=w.querySelector('[data-sy-flag]');if(f)f.hidden=!sy;sel.classList.toggle('has-sy',sy)});
const normalizePhone=(code,raw)=>{let d=String(raw||'')
  .replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c))
  .replace(/[^\d+]/g,'');
 if(d.startsWith('00'))d='+'+d.slice(2);
 const strip0=(cc,n)=>cc==='+39'?n:n.replace(/^0/,'');
 if(d.startsWith('+')){const hit=PHONE_COUNTRIES.map(x=>x[1]).sort((a,b)=>b.length-a.length).find(c=>d.startsWith(c));
  if(hit)return hit+strip0(hit,d.slice(hit.length));return d}
 d=d.replace(/\D/g,'');const cc=String(code||'+963'),bare=cc.slice(1);
 if(d.startsWith(bare)&&d.length-bare.length>=7&&d.length-bare.length<=12)d=d.slice(bare.length);
 return cc+strip0(cc,d)};
const SY_FLAG=`<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#fff"/><rect width="24" height="5.4" fill="#007a3d"/><rect y="10.6" width="24" height="5.4" fill="#000"/><g fill="#ce1126"><path d="M5 6.6l.55 1.15 1.25.15-.95.85.25 1.25L5 9.35 3.9 10l.25-1.25-.95-.85 1.25-.15Z"/><path d="M12 6.6l.55 1.15 1.25.15-.95.85.25 1.25L12 9.35 10.9 10l.25-1.25-.95-.85 1.25-.15Z"/><path d="M19 6.6l.55 1.15 1.25.15-.95.85.25 1.25L19 9.35 17.9 10l.25-1.25-.95-.85 1.25-.15Z"/></g></svg>`;
function checkoutHtml(){
 const t=cartTotals(),d=state.draft;
 if(!selItems().length)return shell(`<div class="empty"><div class="big">لا أصناف محددة</div>
  حدّد أصناف سلتك أولًا لإتمام الطلب.<br><br><button class="btn" data-act="go" data-hash="#/cart">العودة للسلة</button></div>`,'cart');
 const shamOk=t.allGlobal;
 return shell(`<div class="page-title"><h1>إتمام الطلب</h1>
  <button class="icon-btn round" data-act="back" aria-label="رجوع" style="margin-inline-start:auto">${I.x}</button></div>
 <div class="steps"><span><b class="num">1</b> مراجعة القطع</span><span class="step-sep" aria-hidden="true">${I.chevL}</span><span><b class="num">2</b> بيانات التوصيل</span><span class="step-sep" aria-hidden="true">${I.chevL}</span><span><b class="num">3</b> تثبيت الطلب</span></div>
 <form class="panel" data-form="checkout" novalidate style="border-radius:18px;padding:16px;position:relative">
  <input class="hp" name="company_website" tabindex="-1" autocomplete="off" aria-hidden="true">
  <div class="coupon-row"><input name="coupon" placeholder="كود الخصم (إن وُجد)" value="${esc(d.coupon)}">
   <button type="button" data-act="coupon">تطبيق</button></div>
  <div data-coupon-msg>${state.couponApplied?`<p style="color:var(--brand);font-weight:800;font-size:12.5px">طُبّق الكوبون: خصم ${pctHtml(state.couponApplied.percent)}</p>`:''}</div>
  <div class="total-row"><span>الإجمالي المطلوب</span><span>${moneyHtml(t.total)}</span></div>
  ${t.discount?`<p class="disc-line">قبل الخصم: <span class="old-price"><span class="num">${fmt(t.sub)}</span></span> ل.س · وفّرت <b class="num">${fmt(t.discount)}</b> ل.س</p>`:''}
  <div class="info-box" style="margin:13px 0">الأسعار بالليرة السورية (ل.س) فقط · التوصيل المحلي خلال 3 إلى 5 أيام عمل بعد التأكيد · الشحن الداخلي غير مجاني — يبدأ عادةً من ${shipRange()} ل.س للطرود الصغيرة عند الاستلام من المكتب (ويزيد بحسب الوزن والحجم أو التوصيل لباب البيت والمحافظة)، ونثبّته معك بدقة قبل تأكيد الطلب.</div>
  ${t.mixed?`<div class="info-box" style="margin-bottom:13px">طلبك فيه منتجات محلية وعالمية معًا؛ شام كاش متاح عندما تكون كل الأصناف المحددة عالمية. يمكنك تثبيت الطلب والتنسيق المباشر، أو فصل العالمي بطلب مستقل للدفع الفوري.</div>`:''}
  <div class="field"><label>الاسم الكامل</label>
   <input name="name" required autocomplete="name" placeholder="الاسم الكامل" value="${esc(d.name||state.profile.name||'')}"></div>
  <div class="field"><label>رقم الهاتف / واتساب</label>
   <div class="phone-row">${phoneCountryHtml(d.countryCode||(d.intl?'+90':'+963'))}
   <input name="phone" inputmode="tel" autocomplete="tel-national" dir="ltr" style="text-align:left" placeholder="الرقم بدون الرمز" value="${esc(d.phone||state.profile.phone||'')}"></div></div>
  <div class="field"><label>المحافظة</label>
   <select name="gov">${GOVS.map(g=>`<option ${((state.gov||d.gov)===g)?'selected':''}>${g}</option>`).join('')}</select></div>
  <div class="field"><label>العنوان والتفاصيل</label>
   <input name="address" required placeholder="المحافظة، الحي، أقرب نقطة علام" value="${esc(d.address||state.profile.address||'')}"></div>
  <div class="field"><label>ملاحظات إضافية (اختياري)</label>
   <textarea name="notes" placeholder="مثال: لون بديل أو وقت مناسب للتوصيل">${esc(d.notes)}</textarea></div>
  <div class="opt-title" style="margin-top:6px">طريقة إتمام الطلب</div>
  <button type="button" class="pay-opt ${d.method==='direct'?'on':''}" data-act="method" data-v="direct">
   <span class="check ${d.method==='direct'?'on':''}">${d.method==='direct'?'✓':''}</span>
   <span><span class="t">${shamOk?'الخيار الأسهل والمرن: ثبّت طلبك مباشرة داخل التطبيق':'تثبيت الطلب والتنسيق مع المتجر — المنتج المحلي بلا دفع مباشر'}</span>
   <span class="s" style="display:block">${shamOk?'نراجع المقاس واللون وأجور الشحن ونؤكدها معك قبل أي تنفيذ نهائي.':(t.mixed?'للمنتجات المحلية لا يوجد دفع مباشر داخل المتجر؛ نؤكد معك قبل التنفيذ، والدفع والتنسيق يتمّان مع فريق المتجر.':'المنتج المحلي بالطلب، ولا يوجد دفع مباشر داخل المتجر؛ نؤكد معك قبل التنفيذ، والدفع والتنسيق يتمّان مع فريق المتجر.')}</span></span></button>
  ${shamOk?`<button type="button" class="pay-opt ${d.method==='shamcash'?'on':''}" data-act="method" data-v="shamcash">
   <span class="check ${d.method==='shamcash'?'on':''}">${d.method==='shamcash'?'✓':''}</span>
   <img class="sham-pay-icon" src="/img/shamcash-logo.jpg" alt="شام كاش">
   <span><span class="t">الدفع الفوري عبر شام كاش (للمنتجات العالمية فقط)</span>
   <span class="s" style="display:block">طلبك عالمي: يمكنك الدفع الفوري عبر شام كاش أو تثبيت الطلب والتنسيق المباشر مع فريق المتجر.</span></span></button>
  ${d.method==='shamcash'?shamHtml(t):''}
  ${payMethodList().map(m=>{const mid=String(m.id);return`<button type="button" class="pay-opt ${d.method===mid?'on':''}" data-act="method" data-v="${esc(mid)}">
   <span class="check ${d.method===mid?'on':''}">${d.method===mid?'✓':''}</span>
   <span><span class="t">الدفع عبر ${esc(String(m.name))}</span>
   <span class="s" style="display:block">حوّل المبلغ إلى بيانات الحساب الظاهرة، ثم أرفق صورة الإشعار.</span></span></button>
   ${d.method===mid?methodBoxHtml(m,t):''}`}).join('')}`:''}
  <label class="consent"><input type="checkbox" name="consent" ${d.consent?'checked':''}>
   <span>قرأتُ وأوافق على <a href="/terms.html" style="color:var(--brand);font-weight:800">الشروط والأحكام</a> و<a href="/privacy.html" style="color:var(--brand);font-weight:800">سياسة الخصوصية</a> قبل تثبيت الطلب</span></label>
  <div class="ts-slot" data-ts></div>
  <p class="err" data-form-err hidden></p>
  <div class="confirm-bar"><button class="btn" type="submit" ${state.placing?'disabled':''}>
   ${I.shield} تأكيد الطلب • ${moneyHtml(t.total)}</button></div>
 </form>`,'cart')}
function shamAccount(name,num,qr){num=String(num||'').trim();name=String(name||'').trim();
 const isHex=/^[0-9a-fA-F]{16,64}$/.test(num);
 const isPhone=/^[+\d][\d\s-]{5,}$/.test(num)&&!isHex;
 if(!name&&!num&&!safeUrl(qr))return'';
 return`<div class="sham-acc">
  ${name?`<div style="font-weight:900">${esc(name)}</div>`:''}
  ${safeUrl(qr)?`<img class="qr" src="${esc(safeUrl(qr))}" alt="رمز شام كاش">`:''}
  ${isHex?`<div class="sham-id-label">معرّف حساب شام كاش</div>
   <div class="sham-id" dir="ltr">${esc(num)}</div>
   <button type="button" class="link-btn sham-copy" data-act="copy-sham" data-v="${esc(num)}">نسخ المعرّف</button>`
  :isPhone?`<div class="num" dir="ltr" style="font-weight:800">${esc(num)}</div>`:''}
 </div>`}
/* طرق دفع إضافية: تُعرض فقط إذا كانت مفعّلة، ومُعلَنة الإطلاق، وفيها بيانات حساب.
   أي طريقة بلا حساب = لا تظهر ولا تُقبل في الإرسال. */
const payMethodList=()=>{const l=cfg().payMethods;if(!Array.isArray(l))return[];
 return l.filter(m=>m&&m.enabled===true&&m.live!==false&&String(m.name||'').trim()&&String(m.account||'').trim())};
const payMethodById=id=>payMethodList().find(m=>String(m.id)===String(id))||null;
function methodBoxHtml(m,t){
 return`<div class="sham-box" style="margin-bottom:13px">
  <p style="font-weight:900;margin:0 0 8px">${esc(String(m.name))}</p>
  <div class="sham-acc">
   <div class="sham-id-label">بيانات الحساب</div>
   <div class="sham-id" dir="ltr">${esc(String(m.account))}</div>
   <button type="button" class="link-btn sham-copy" data-act="copy-sham" data-v="${esc(String(m.account))}">نسخ البيانات</button>
  </div>
  <p style="font-size:12.5px;color:var(--muted);line-height:1.8">حوّل <b><span class="num">${fmt(t.total)}</span> ل.س</b>، وتأكد من اسم المستلم قبل تأكيد التحويل، ثم أرفق صورة إشعار التحويل (إجبارية). رقم العملية اختياري إن توفر.</p>
  <div class="field" style="text-align:start"><label>رقم العملية (اختياري)</label>
   <input name="shamRef" inputmode="numeric" placeholder="رقم العملية (اختياري)" value="${esc(state.draft.shamRef)}"></div>
  <div class="field" style="text-align:start"><label>صورة إشعار التحويل</label>
   <label class="file-btn">اختر صورة إشعار موجودة<input type="file" name="shamReceipt" accept="image/*" class="file-input"></label></div>
 </div>`}
function shamHtml(t){
 const acc=shamAccount(cfg().shamCashName,cfg().shamCashNumber,cfg().shamCashQr)
  +shamAccount(cfg().shamCashName2,cfg().shamCashNumber2,cfg().shamCashQr2);
 return`<div class="sham-box" style="margin-bottom:13px">
  <img class="logo" src="/img/shamcash-logo.jpg" alt="شام كاش">
  ${acc||'<p style="font-weight:800">بيانات شام كاش غير مهيأة حاليًا؛ تواصل معنا قبل التحويل.</p>'}
  <p style="font-size:12.5px;color:var(--muted);line-height:1.8">حوّل <b><span class="num">${fmt(t.total)}</span> ل.س</b>، وتأكد داخل تطبيق شام كاش من اسم المستلم الظاهر لك قبل تأكيد التحويل، ثم أرفق صورة إشعار التحويل (إجبارية). رقم العملية اختياري إن توفر.</p>
  <div class="field" style="text-align:start"><label>رقم عملية شام كاش (اختياري)</label>
   <input name="shamRef" inputmode="numeric" placeholder="رقم العملية (اختياري)" value="${esc(state.draft.shamRef)}"></div>
  <div class="field" style="text-align:start"><label>صورة إشعار التحويل * (إجبارية)</label>
   <label class="file-btn">اختر صورة إشعار موجودة<input type="file" name="shamReceipt" accept="image/*" class="file-input"></label>
   <span class="file-name" data-file-name>لم تُختر صورة بعد</span></div></div>`}
/* ---------- حساب وتتبع ---------- */
function accountHtml(){const u=state.user,p=state.profile;
 return shell(`<div class="page-title"><h1>حسابي</h1></div>
 <div class="account-hero">
  <div><div class="t">${u?('أهلاً، '+esc(u.name||u.email||'')):'تسجيل الدخول'}</div>
  <div class="s">${u?esc(u.email||''):'تسجيل الدخول إلى حسابك في تريند أَب'}</div></div></div>
 <div class="panel">
  ${u?`<p data-sync-status style="font-weight:800;font-size:13px;color:var(--brand);margin-top:0">سلتك ومفضلتك وبياناتك وطلباتك محفوظة في حسابك وتتزامن بين أجهزتك</p>
   <button class="btn ghost" data-act="signout" style="width:100%">تسجيل الخروج</button>`
  :`<p style="font-weight:800;font-size:13.5px;margin-top:0">تسجيل الدخول عبر Google فقط</p>
   ${authConfigured()?'':'<div class="info-box" style="margin-bottom:12px">تسجيل الدخول غير مهيأ حاليًا في إعدادات المتجر. التسوق والطلب يعملان كاملًا دون حساب، وسنفعّله فور اكتمال الإعداد.</div>'}
   <label class="consent" style="margin-bottom:12px"><input type="checkbox" data-auth-consent>
    <span>أوافق على <a href="/terms.html" style="color:var(--brand);font-weight:800">الشروط والأحكام</a> و<a href="/privacy.html" style="color:var(--brand);font-weight:800">سياسة الخصوصية</a></span></label>
   <button class="google-btn" data-act="google" ${authConfigured()?"":"disabled"}><svg width="19" height="19" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg> المتابعة عبر Google</button>
   <p style="text-align:center;color:var(--muted);font-size:12px">الدخول اختياري تمامًا؛ التسوق والطلب يعملان كاملًا دون حساب. وإن دخلت، تُحفظ سلتك ومفضلتك وبياناتك وطلباتك في حسابك وتتزامن بين أجهزتك.</p>`}
 </div>
 <form class="panel" data-form="profile" novalidate>
  <div class="opt-title" style="margin-top:0">بياناتي للتوصيل</div>
  <div class="field"><label>الاسم الكامل</label><input name="name" value="${esc(p.name||'')}" placeholder="الاسم الكامل"></div>
  <div class="field"><label>رقم الهاتف / واتساب (للتوصيل فقط)</label><div class="phone-row">${phoneCountryHtml(p.countryCode||'+963','profileCountryCode')}<input name="phone" inputmode="tel" autocomplete="tel-national" dir="ltr" style="text-align:left" value="${esc(p.phone||'')}" placeholder="الرقم بدون الرمز"></div></div>
  <div class="field"><label>العنوان</label><input name="address" value="${esc(p.address||'')}" placeholder="المحافظة، الحي، أقرب نقطة علام"></div>
  <button class="btn" type="submit" style="width:100%">حفظ بياناتي</button></form>
 <div class="panel" style="display:grid;gap:4px">
  <button class="dlink" data-act="go" data-hash="#/track"><span class="ic">${I.box}</span>طلباتي<span class="arr">${I.chevL}</span></button>
  <button class="dlink" data-act="go" data-hash="#/fav"><span class="ic">${I.heart}</span>المفضلة<span class="arr">${I.chevL}</span></button>
  <button class="dlink" data-act="theme" aria-pressed="${document.documentElement.dataset.theme==='dark'}"><span class="ic">${I.shield}</span><span>تبديل المظهر <small data-theme-label>${document.documentElement.dataset.theme==='dark'?'الداكن مفعّل':'الفاتح مفعّل'}</small></span><span class="switch ${document.documentElement.dataset.theme==='dark'?'on':''}" data-theme-switch><i></i></span></button>
  <button class="dlink" data-act="clear-local"><span class="ic">${I.trash}</span>مسح بياناتي المحلية<span class="arr">${I.chevL}</span></button>
 </div>`,'account')}
function fmtDate(ts){const d=new Date(ts);if(isNaN(d))return'';
 const p=n=>String(n).padStart(2,'0');
 return p(d.getDate())+'/'+p(d.getMonth()+1)+'/'+d.getFullYear()+' · '+p(d.getHours())+':'+p(d.getMinutes())}
const orderStage=st=>{const x=String(st||'');
 if(/ملغي|إلغاء|cancel/i.test(x))return -1;
 if(/تم التسليم|مكتمل|delivered|completed/i.test(x))return 4;
 if(/مندوب|شحن|طريق|shipped/i.test(x))return 3;
 if(/تجهيز|تحضير|معالجة|preparing/i.test(x))return 2;
 if(/تم التأكيد|مؤكد|تأكيد|confirmed/i.test(x))return 1;
 return 0};
let lastOrderSync=0;
async function syncOrders(){if(Date.now()-lastOrderSync<30000||!state.orders.length)return;lastOrderSync=Date.now();
 let changed=false;
 for(const o of state.orders){if(orderStage(o.status)<0||orderStage(o.status)>=4)continue;
  const last4=String(o.phone||state.profile.phone||state.draft.phone||'').replace(/\D/g,'').slice(-4);
  if(last4.length<4)continue;
  try{const d=await fetchJson(orderBase()+'/api/order-status',{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({id:o.id,phoneLast4:last4,clientId:clientId()})},8000);
   const st=d&&(d.status||d.order?.status);
   if(st&&st!==o.status){o.status=st;changed=true;
    orderNotif(o,'status-'+st,'تحديث حالة طلبك','حالة الطلب '+o.id+' الآن: '+st)}
   const srvItems=d&&(d.items||d.order?.items);
   if(Array.isArray(srvItems)&&srvItems.length&&!o.items?.length){o.items=srvItems;changed=true}}catch(e){}}
 if(changed){lsSet(K.orders,state.orders);if(state.route.name==='track')render()}}
const ordersReasonText=r=>({'http-401':'الجلسة انتهت؛ سجّل الدخول من جديد.','http-403':'صلاحية حسابك ما بتسمح بقراءة الطلبات.','http-500':'صار خطأ في الخادم.','empty-response':'الخادم رجّع ردًا فاضيًا بلا طلبات.','network':'تعذّر الاتصال بالخادم.','direct-401':'القراءة المباشرة ممنوعة.','direct-403':'القراءة المباشرة ممنوعة.','direct-network':'تعذّر الاتصال.','no-email':'حسابك بلا بريد إلكتروني.'}[r]||'');

function reviewFormHtml(o){const f=state.reviewForm;if(!f)return'';
 const it=(o.items||[])[f.index];if(!it)return'';
 return`<form class="panel review-form" data-form="review" novalidate>
  <div class="review-form-head">${imgTag(it.image||'',120,it.name||'منتج')}
   <span><b>قيّم: ${esc(it.name||'منتج')}</b><small>${esc([it.color,it.size].filter(Boolean).join(' · '))} · شراء مؤكد من طلبك</small></span>
   <button type="button" class="icon-btn round" data-act="review-close" aria-label="إغلاق">${I.x}</button></div>
  <div class="review-stars" role="radiogroup" aria-label="عدد النجوم">
   ${[1,2,3,4,5].map(n=>`<button type="button" class="review-star ${f.stars>=n?'on':''}" data-act="review-star" data-v="${n}" aria-label="${n} نجوم" aria-pressed="${f.stars===n}">★</button>`).join('')}
   <span class="review-stars-label">${['اختر تقييمك','ضعيف','مقبول','جيد','جيد جدًا','ممتاز'][f.stars||0]}</span></div>
  <div class="field"><label>رأيك بالمنتج (اختياري)</label>
   <textarea name="text" rows="3" maxlength="1000" placeholder="كيف كانت الجودة والمقاس واللون على الحقيقة؟">${esc(f.text||'')}</textarea></div>
  <label class="review-photo-btn">📷 أضف صورة من عندك (اختياري)
   <input type="file" accept="image/*" hidden data-review-photo></label>
  ${f.image?`<div class="review-photo-prev"><img src="${esc(f.image)}" alt="صورتك">
   <button type="button" data-act="review-photo-del" aria-label="حذف الصورة">${I.x}</button></div>`:''}
  <p class="err" data-review-err hidden></p>
  <button class="btn review-submit" type="submit" ${f.busy?'disabled':''}>${f.busy?'جارٍ إرسال تقييمك…':'إرسال التقييم'}</button>
  <p class="review-note">يُنشر تقييمك بعد مراجعة سريعة، وبشارة «شراء مؤكد». اسمك يظهر كما في الطلب.</p>
 </form>`}
async function submitReview(form){const f=state.reviewForm;if(!f||f.busy)return;
 const o=state.orders.find(x=>String(x.id)===f.orderId);const it=o&&(o.items||[])[f.index];
 const err=$('[data-review-err]',form);
 if(!o||!it)return;
 if(!f.stars){if(err){err.hidden=false;err.textContent='اختر عدد النجوم أولًا.'}return}
 const last4=String(o.phone||state.profile.phone||state.draft.phone||'').replace(/\D/g,'').slice(-4);
 if(last4.length<4){if(err){err.hidden=false;err.textContent='ما قدرنا نتحقق من رقم هاتف الطلب؛ تواصل معنا من دردشة الإدارة.'}return}
 f.text=String(new FormData(form).get('text')||'').trim().slice(0,1000);f.busy=true;render();
 try{const hdrs={'Content-Type':'application/json'};
  try{if(state.user&&state.user.uid){const tok=await accountToken();if(tok)hdrs.Authorization='Bearer '+tok}}catch(e){}
  const d=await fetchJson(orderBase()+'/api/reviews/submit',{method:'POST',headers:hdrs,
   body:JSON.stringify({orderId:o.id,phoneLast4:last4,productId:String(it.id||it.productId||''),
    color:it.color||'',size:it.size||'',stars:f.stars,text:f.text,image:f.image||'',
    clientId:clientId(),name:state.profile.name||o.customer||''})},25000);
  const k=reviewItemKey(o.id,it);
  state.myReviewStatus[k]=d.status||'pending';
  const local=lsGet('td_my_reviews_v1',{});local[k]=state.myReviewStatus[k];lsSet('td_my_reviews_v1',local);
  state.reviewForm=null;render();
  toast('شكرًا! وصل تقييمك وسيظهر بعد المراجعة ⭐');
 }catch(e){f.busy=false;render();
  const msg=String(e&&e.message||'');
  toast(msg==='already_reviewed'?'قيّمت هذا المنتج من قبل، شكرًا لك':
   msg==='not_delivered'?'التقييم يفتح بعد تسليم الطلب':
   'تعذّر إرسال التقييم الآن؛ تحقق من الإنترنت وحاول مجددًا')}}
/* v910: المحلي والعالمي مساران مختلفان في التتبع، والمختلط يعرضهما منفصلين. */
const orderTimelineHtml=o=>{
 const stage=orderStage(o.status);
 if(stage<0)return`<div class="order-cancelled">هذا الطلب ملغي.</div>`;
 const items=Array.isArray(o.items)?o.items:[];
 const isGlobalItem=it=>it&&(it.origin==='global'||it.origin==='عالمي');
 const hasGlobal=items.some(isGlobalItem),hasLocal=items.some(it=>!isGlobalItem(it));
 const track=(kind,title)=>{
  const labels=kind==='global'?['تم الاستلام','تم التثبيت','الطلب من الخارج','الشحن الداخلي إليك','تم التسليم']
   :kind==='local'?['تم الاستلام','تم التأكيد','جاري التجهيز','في الطريق إليك','تم التسليم']
   :['تم الاستلام','تم التأكيد','جاري التجهيز','في الطريق إليك','تم التسليم'];
  const note=kind==='global'?(stage===0?'نراجع المقاس واللون والشحن ونؤكدها معك قبل التثبيت.':
    stage===1?'تم تثبيت طلبك، وبعده نطلب القطعة من الخارج ونحدّثك هنا عند كل مرحلة.':
    stage===2?'الطلب قيد التجهيز والطلب من الخارج والوصول إلى حلب.':
    stage===3?'وصل الطلب إلى مرحلة الشحن الداخلي لمحافظتك.':'تم تسليم طلبك، شكرًا لثقتك.')
   :kind==='local'?(stage===0?'طلبك قيد المراجعة، وسنؤكده معك قبل التنفيذ.':
    stage===1?'تم تأكيد طلبك، وسيبدأ تجهيزه.':
    stage===2?'طلبك قيد التجهيز للشحن.':
    stage===3?'القطعة في الطريق إليك داخل سوريا.':'تم تسليم طلبك، شكرًا لثقتك.')
   :(stage===0?'نراجع المقاس واللون والشحن ونؤكدها معك قبل التنفيذ.':
    stage===1?'تم تأكيد طلبك وسيبدأ تجهيزه.':stage===2?'طلبك قيد التجهيز.':
    stage===3?'طلبك في الطريق إليك.':'تم تسليم طلبك، شكرًا لثقتك.');
  return`<div class="ot-group">${title?`<div class="ot-kind">${title}</div>`:''}<div class="ot-track">
   ${labels.map((x,i)=>`<div class="ot-step ${i<stage?'done':i===stage?'now':''}">
    <span class="ot-dot">${i<stage?'✓':i+1}</span><span class="ot-label">${x}</span></div>`).join('')}
   </div><p class="ot-note">${note}</p></div>`};
 const groups=hasLocal&&hasGlobal?[track('local','المنتجات المحلية بالطلب'),track('global','المنتجات العالمية')]
  :hasGlobal?[track('global','')]:hasLocal?[track('local','')]:[track('neutral','')];
 return`<div class="order-timeline" aria-label="مراحل الطلب">${groups.join('')}</div>`};
function trackHtml(){setTimeout(syncOrders,0);setTimeout(checkMyReviews,80);const jo=state.justOrdered;const os_=state.ordersSync;
 return shell(`${jo?`<div class="success-hero">
  <span class="success-check"><svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M15 27l7.5 7.5L37 19"/></svg></span>
  <h1>تم استلام طلبك بنجاح</h1>
  <p>طلبك قيد المراجعة الآن؛ سنؤكد التوفر والمقاس واللون والشحن معك قبل التنفيذ</p>
  <div class="success-meta"><span dir="ltr">${esc(jo.id)}</span><i></i>
  <span>الإجمالي <b>${moneyHtml(jo.total||0)}</b></span><i></i><span>قيد المراجعة</span></div>
  <div class="success-btns"><button class="btn" data-act="home">متابعة التسوق</button>
  <button class="btn ghost" data-act="success-dismiss">حسنًا</button></div></div>`:''}
 <div class="page-title"><h1>طلباتي</h1></div>
 ${os_&&!os_.ok?`<div class="empty" style="text-align:start;padding:14px 16px"><div class="big" style="font-size:14px">تعذّر جلب طلباتك من الخادم الآن</div><span style="font-weight:700;font-size:12.5px;line-height:1.9">${esc(ordersReasonText(os_.reason)||'سبب غير معروف.')} المعروض تحت محفوظ على هذا الجهاز، وبتظهر كل طلباتك لما يرجع الاتصال.</span><button class="btn ghost" data-act="retry-orders" style="margin-top:10px">إعادة المحاولة</button></div>`:''}
 ${state.orders.length?state.orders.slice().reverse().map(o=>`<div class="order-card">
  <div class="order-head"><span class="order-id"><small>رقم الطلب</small><b dir="ltr">${esc(o.id)}</b></span>
  <span class="count-chip order-status">${esc(o.status||'قيد المراجعة')}</span></div>
  <div class="order-meta">${o.date?`<span><small>التاريخ</small><b class="num" dir="ltr">${fmtDate(o.date)}</b></span>`:''}
  <span><small>الإجمالي</small><b>${moneyHtml(o.total||0)}</b></span></div>${orderTimelineHtml(o)}
  ${Array.isArray(o.items)&&o.items.length?`<div class="order-items">${o.items.map((it,ix)=>{const rs=myReviewState(o.id,it);
   return`<div class="order-item-wrap"><button class="order-item" data-act="open-product" data-id="${esc(it.id||it.productId||'')}">
   ${imgTag(it.image||'',120,it.name||'منتج')}
   <span><b>${bidiText(it.name||'منتج')}</b>
   <small>${[it.color?'اللون: '+esc(it.color):'',it.size?'المقاس: '+sizeHtml(it.size):'','الكمية: <span class="num" dir="ltr">'+(it.qty||1)+'</span>',
    (it.origin==='global'||it.origin==='عالمي')?'عالمي بالطلب':'محلي بالطلب'].filter(Boolean).join(' · ')}</small>
   ${it.unit?`<small>سعر القطعة ${moneyHtml(it.unit)} · المجموع ${moneyHtml(it.unit*(it.qty||1))}</small>`:''}
   </span></button>
   ${orderStage(o.status)>=4?(rs==='published'?`<div class="review-done">✓ تم نشر تقييمك — شكرًا لك</div>`
     :rs==='pending'?`<div class="review-done pending">⭐ تقييمك وصل وهو بانتظار المراجعة</div>`
     :`<button class="btn review-cta" data-act="review-open" data-order="${esc(o.id)}" data-i="${ix}">⭐ قيّم هذا المنتج</button>`):''}
   </div>`}).join('')}</div>`:''}
  ${state.reviewForm&&state.reviewForm.orderId===String(o.id)?reviewFormHtml(o):''}
  <button class="btn ghost order-support" data-act="order-support" data-id="${esc(o.id)}">مساعدة بهذا الطلب</button>
  ${orderStage(o.status)===0?`<button class="btn ghost cancel-order" data-act="cancel-order" data-id="${esc(o.id)}">إلغاء الطلب</button>
  <p class="cancel-note">يمكنك الإلغاء فقط قبل تأكيد الإدارة، ما دام الطلب قيد المراجعة. بعد التأكيد لا يمكن إلغاؤه.</p>`
  :orderStage(o.status)>=1?'<p class="cancel-note">أكّدت الإدارة هذا الطلب، لذلك لا يمكن إلغاؤه.</p>':''}</div>`).join('')
 :`<div class="empty"><div class="big">لا طلبات محفوظة على هذا الجهاز</div>
   طلباتك القادمة ستظهر هنا لتتبعها.</div>`}
 <form class="panel" data-form="track" novalidate>
  <div class="opt-title" style="margin-top:0">تتبع طلب برقمه</div>
  <div class="field"><label>رقم الطلب</label><input name="id" required dir="ltr" style="text-align:left" placeholder="ORD-XXXXXXXXXX"></div>
  <div class="field"><label>آخر 4 أرقام من هاتفك</label><input name="phoneLast4" required inputmode="numeric" maxlength="4" dir="ltr" style="text-align:left" placeholder="آخر 4 أرقام"></div>
  <button class="btn" type="submit" style="width:100%">تتبع الطلب</button>
  <p data-track-result style="font-weight:800;font-size:13px;line-height:1.9"></p></form>`,'account')}


/* ---------- طلب عالمي / مساعد / دردشة / تنبيهات / بحث صور (عقود الملفات القديمة) ---------- */
const TD_CID_RE=/^c_[a-f0-9]{32,64}$/;
const tdNewCid=()=>{const b=new Uint8Array(16);crypto.getRandomValues(b);
 return 'c_'+[...b].map(x=>x.toString(16).padStart(2,'0')).join('')};
const clientId=()=>{try{
 let raw=String(localStorage.getItem('bushra_client_id_v1')||'').trim();
 let id=raw.toLowerCase();
 /* v956 (العيبان 1 و2): المعرّفات القديمة مثل C-0ede أو general لا تطابق قواعد
    قاعدة البيانات (^c_[a-f0-9]{32,64}$) فيُرفض رمز الإشعار بصمت. نولّد معرّفاً
    صحيحاً ونكتبه مكان القديم، فلا يبقى أي مسار يكتب تحت معرّف مرفوض. */
 if(!TD_CID_RE.test(id)){id=tdNewCid()}
 if(raw!==id){try{localStorage.setItem('bushra_client_id_v1',id)}catch(e){}}
 /* نسلّم المعرّف للتطبيق فوراً عبر الجسر، فيحفظه ويسجّل رمز إشعاره. */
 try{if(window.TrendABAndroid&&window.TrendABAndroid.setClientId)window.TrendABAndroid.setClientId(id)}catch(e){}
 return id
}catch(e){return tdNewCid()}};
const apiBase=()=>workerBase(cfg().pushWorkerUrl,'https://trendab-push.trendab-store.workers.dev');
const apkUrl=()=>safeUrl(cfg().apkDownloadUrl)||'https://trendab-push.trendab-store.workers.dev/TrendAB.apk';
const workerBase=(u,fallback,rejectHost)=>{try{const x=new URL(String(u||'').trim());
 if(x.protocol==='https:'&&x.hostname!==rejectHost&&
  (/\.workers\.dev$/i.test(x.hostname)||x.origin===location.origin))
  /* apiBase قد يُحفظ بذيل /api: نزعه حتى لا يصير المسار /api/api/chat */
  return x.href.replace(/\/+$/,'').replace(/\/api$/i,'')}catch(e){}
 return fallback};
/* ووركر push للإشعارات/APK فقط: لو أُسند apiBase/aiProxyUrl إليه خطأً
   لانكسرت الطلبات والدردشة — نرفضه ونرجع لووركر trendab-ai. */
const PUSH_HOST='trendab-push.trendab-store.workers.dev';
const aiBase=()=>workerBase(cfg().aiProxyUrl,'https://trendab-ai.trendab-store.workers.dev',PUSH_HOST);
/* ووركر v79 (trendab-ai): المساعد على الجذر، والطلبات على /api/create-order و/api/order-status.
   الدردشة والطلبات والمساعد على trendab-ai (v87)، وpush للإشعارات/APK فقط. */
const orderBase=()=>workerBase(cfg().apiBase,aiBase(),PUSH_HOST);
function pageHead(title,sub=''){return`<div class="page-title"><button class="icon-btn round" data-act="back" aria-label="رجوع">${I.backR}</button><div><h1>${title}</h1>${sub?`<p class="page-sub">${sub}</p>`:''}</div></div>`}
const svcHead=(img,title,sub,status='')=>`<div class="svc-head">
 <button class="svc-back" data-act="back" aria-label="رجوع">${I.backR}</button>
 <span class="svc-ava"><img src="${img}" alt=""></span>
 <span class="svc-txt"><b>${title}</b><small>${sub}</small>
 ${status?`<small class="svc-status ${/احتياطي|تعذّر|تعذر|كتالوج مؤقت/.test(status)?'warn':/جارٍ|جاري/.test(status)?'busy':''}" data-chat-status><i></i>${esc(status)}</small>`:''}</span></div>`;
/* أزرار المتاجر تفتح التطبيق مباشرة: داخل تطبيق TrendAB عبر جسره الأصلي
   (يُطلق الحزمة نفسها)، وفي متصفح أندرويد عبر MAIN/LAUNCHER للحزمة،
   والمتصفح احتياط فقط إن لم يكن التطبيق مثبّتًا */
/* رابط الموقع داخل التطبيق يفتح الموقع فعليًا خارجيًا عبر الجسر إن وُجد،
   وإلا عبر مخطط التطبيق نفسه، ولا يعيد تحميل الصفحة داخل التطبيق */
function openSiteExternal(){
 const url='https://trendab.web.app/';
 if(!isApp()){goHomeReset();return}
 const b=window.TrendABAndroid||window.TrendABNative;
 if(b){for(const m of['openExternal','openBrowser','openUrl','openExternalUrl']){
   if(typeof b[m]==='function'){try{b[m](url);return}catch(e){}}}}
 location.href='trendab-app://open-external?url='+encodeURIComponent(url)}
const openStoreApp=store=>{const ali=/ali/i.test(String(store||''));
 const web=ali?'https://ar.aliexpress.com':'https://ar.shein.com';
 state.globalStore=ali?'aliexpress':'shein';
 if(window.TrendABAndroid||window.TrendABNative){
  location.href='trendab-app://open-store?store='+(ali?'aliexpress':'shein');return}
 if(/Android/i.test(navigator.userAgent)){
  const pkg=ali?'com.alibaba.aliexpresshd':'com.zzkko';
  location.href='intent://#Intent;action=android.intent.action.MAIN;category=android.intent.category.LAUNCHER;package='+pkg+
   ';S.browser_fallback_url='+encodeURIComponent(web)+';end';return}
 location.href=web};
function globalHtml(){const st=state.globalStore||'shein';
 return shell(`${pageHead('تواصي عالمية','اختر المتجر، الصق الرابط، وعبّئ المقاس واللون والعدد')}
 <div class="global-stores">
  <button class="store-open shein" data-act="open-store" data-store="shein"><b>تصفّح <span dir="ltr">SHEIN</span></b></button>
  <button class="store-open ali" data-act="open-store" data-store="aliexpress"><b>تصفّح <span dir="ltr">AliExpress</span></b></button></div>
 <form class="panel feature-form" data-form="global-order" novalidate>
  <div class="seg">${[['shein','SHEIN'],['aliexpress','AliExpress'],['other','متجر آخر']].map(([k,t])=>`<button type="button" class="${st===k?'on':''}" data-act="global-select" data-store="${k}">${t}</button>`).join('')}</div>
  <input type="hidden" name="store" value="${st}">
  <div class="field"><label>رابط المنتج</label><div class="paste-row"><input name="url" required dir="ltr" style="text-align:left" placeholder="${st==='aliexpress'?'https://ar.aliexpress.com/item/...':'https://ar.shein.com/...'}"><button type="button" class="btn ghost" data-act="paste-url">لصق</button></div></div>
  <div class="form-grid"><div class="field"><label>المقاس</label><input name="size" placeholder="مثال: M"></div>
  <div class="field"><label>اللون / الموديل</label><input name="color" placeholder="مثال: أسود"></div>
  <div class="field"><label>العدد</label><input name="qty" type="number" min="1" max="99" value="1" inputmode="numeric"></div></div>
  <div class="field"><label>ملاحظات (اختياري)</label><textarea name="notes" placeholder="أي تفصيل يساعدنا بتأكيد الطلب"></textarea></div>
  <div class="form-grid"><div class="field" style="grid-column:1/-1"><label>اسمك</label><input name="name" value="${esc(state.profile.name||'')}" placeholder="الاسم الكامل"></div>
  <div class="field"><label>رقم الهاتف</label><input name="phone" dir="ltr" style="text-align:left" value="${esc(state.profile.phone||'')}" placeholder="مثال: 09xxxxxxxx"></div></div>
  <p class="err" data-global-err hidden></p>
  <button class="btn feature-submit" type="submit">إرسال الطلب للإدارة</button>
  <button class="btn ghost feature-submit" type="button" data-act="global-wa">إرسال عبر واتساب بدلًا من ذلك</button>
 </form>`,'home')}
/* عقل المتجر الحي: خريطة كاملة مختصرة + تفاصيل الأقرب للسؤال وذاكرة المحادثة.
   أي قسم أو منتج جديد يضيفه الأدمن يدخل تلقائيًا من الكتالوج نفسه، بلا قائمة ثابتة. */
const aiProductLite=p=>{const pr=priceOf(p);return{id:p.id,name:p.name,category:p.category,sub:p.subCategory,
 alsoIn:p.alsoIn||[],priceSyp:pr.cur,priceText:fmt(pr.cur)+' ل.س',
 oldPriceText:pr.old?fmt(pr.old)+' ل.س':'',discount:pr.disc,sizes:p.sizes||[],colors:colorsOf(p),
 origin:isGlobal(p)?'global':'local',brand:p.brand||'',desc:String(p.desc||'').slice(0,140),
 specs:String(p.specs||'').slice(0,140),material:p.material||'',occasion:p.occasion||'',season:p.season||'',care:p.care||'',inStock:p.inStock!==false,updatedAt:p.updatedAt||0,
 image:p.image||'',images:(p.images||[]).slice(0,8),colorImages:p.colorImages||{},
 rating:(()=>{const r=reviewSummaryOf(p.id);return r&&r.count?{average:Number(r.average)||0,count:r.count}:null})()}};
const aiStoreBrain=()=>{const cats={},brands={},origins={local:0,global:0};let min=0,max=0,deals=0,inStock=0;
 for(const p of state.products){const c=p.category||'غير مصنّف';cats[c]=cats[c]||{total:0,subs:{}};
  cats[c].total++;if(p.subCategory)cats[c].subs[p.subCategory]=(cats[c].subs[p.subCategory]||0)+1;
  if(p.brand)brands[p.brand]=(brands[p.brand]||0)+1;
  origins[isGlobal(p)?'global':'local']++;if(p.inStock!==false)inStock++;
  const pr=priceOf(p);if(pr.disc)deals++;if(pr.cur){min=min?Math.min(min,pr.cur):pr.cur;max=Math.max(max,pr.cur)}}
 return{version:state.version||'',total:state.products.length,inStock,outOfStock:state.products.length-inStock,
  partial:!!state.partial,missing:state.missingCount||0,categories:cats,origins,deals,
  priceRangeSyp:min?{min,max}:null,brands:Object.fromEntries(Object.entries(brands).sort((a,b)=>b[1]-a[1]).slice(0,40))}};
const aiCatalog=(q,ids=[])=>{const toks=normSearch(q).replace(/[؟?!.,،؛:()\[\]{}'"«»]/g,' ').split(/\s+/).filter(x=>x.length>1);
 const pool=state.products.filter(p=>p.inStock!==false);
 const scored=pool.map(p=>({p,score:toks.reduce((a,t)=>a+(normSearch(p.name+' '+p.category+' '+p.subCategory+' '+(p.alsoIn||[]).join(' ')+' '+p.brand+' '+p.desc+' '+p.specs+' '+(p.material||'')+' '+(p.occasion||'')+' '+(p.season||'')+' '+(p.care||'')+' '+colorsOf(p).join(' ')+' '+(p.sizes||[]).join(' ')).includes(t)?1:0),0)}))
  .sort((a,b)=>b.score-a.score||priceOf(a.p).cur-priceOf(b.p).cur).map(x=>x.p);
 const outfit=/اطلاله|تنسيق|طقم كامل|لبس/.test(normSearch(q))?aiOutfitProducts(q):[];
 const union=[...outfit,...ids.map(id=>state.byId.get(String(id))).filter(Boolean),...scored.slice(0,16),
  ...[...pool].sort((a,b)=>priceOf(a).cur-priceOf(b).cur).slice(0,6),
  ...pool.filter(p=>priceOf(p).disc).sort((a,b)=>priceOf(b).disc-priceOf(a).disc).slice(0,6),
  ...[...pool].sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0)).slice(0,6)];
 return[...new Map(union.map(p=>[p.id,p])).values()].slice(0,24).map(aiProductLite)};
/* منتجات محلية دائمًا مع رد المساعد، حتى لو الووركر ما رجّع أرقام منتجات */
const aiGenericSuggest=q=>/اقترح|تقترح|بتقترح|رشح|ارخص|رخيص|عرض|تخفيض|جديد|وصل حديثا|هديه|شي حلو|بدي شي|شو عندك|عندك شي|ورجيني|فرجيني|اعرض|اطلاله|منتجات/.test(normSearch(q));
const aiLocalProducts=q=>{const stop=new Set(['بدي','اريد','شو','عندكم','عندك','اقترح','تقترح','بتقترح','رشح','لي','علي','المنتجات','منتج','ارخص','رخيص','سعر','اسعار','في','من','على','هل','يوجد','عرض','عروض','تخفيضات','اطلاله','شي','حلو','هديه','ورجيني','فرجيني','اعرض']);
 const alias={'فستان':'فساتين','عبايه':'عبايه','جاكيت':'جاكيتات','بلوزه':'بلوزات','قميص':'قمصان','بيجامه':'بيجاما','حقيبه':'حقيبه','نظاره':'نظارات','ساعه':'ساعات','طقم':'اطقم','بنطلون':'بناطيل','قرط':'اقراط','خاتم':'خواتم','عدسه':'عدسات','نسائيه':'نسائي','رجاليه':'رجالي'};
 const toks=normSearch(q).replace(/[؟?!.,،؛:()[\]{}'"«»]/g,' ').split(/\s+/).filter(x=>x.length>1&&!stop.has(x));
 const expanded=[...new Set([...toks,...toks.map(t=>alias[t]).filter(Boolean)])];
 const pool=state.products.filter(p=>p.inStock!==false);
 const scored=pool.map(p=>({p,score:expanded.reduce((a,t)=>
  a+(normSearch(p.name+' '+p.category+' '+(p.subCategory||'')+' '+(p.brand||'')+' '+(p.desc||'')).includes(t)?1:0),0)}));
 const hits=scored.filter(x=>x.score>0).sort((a,b)=>b.score-a.score||priceOf(a.p).cur-priceOf(b.p).cur);
 if(hits.length)return hits.slice(0,4).map(x=>x.p);
 /* طلب اقتراح عام صريح: منتجات حقيقية من الكتالوج دائمًا، حتى لو الووركر
    ما اختار أرقامًا — تخفيضات أولًا ثم الأرخص، و«أرخص» بالأرخص مباشرة */
 if(aiGenericSuggest(q)){
  if(/اطلاله|تنسيق|طقم كامل|لبس/.test(normSearch(q)))return aiOutfitProducts(q);
  if(/ارخص|رخيص/.test(normSearch(q)))
   return[...pool].sort((a,b)=>priceOf(a).cur-priceOf(b).cur).slice(0,4);
  const deals=[...pool].filter(p=>priceOf(p).disc>0).sort((a,b)=>priceOf(b).disc-priceOf(a).disc);
  const cheap=[...pool].sort((a,b)=>priceOf(a).cur-priceOf(b).cur);
  return[...new Map([...deals,...cheap].map(p=>[p.id,p])).values()].slice(0,4)}
 return[]};
/* تحية وكلام ودود: رد قصير ودود فورًا، بلا منتجات وبلا أزرار تواصل وبلا ووركر.
   «مرحبا بدي فستان» ليست تحية فقط، فلا تُبتلع هنا ويكمل طلب المنتج طريقه. */
function aiSmallTalk(q){const t=normSearch(q).replace(/[^\p{L}\p{N} ]/gu,' ').replace(/\s+/g,' ').trim();
 if(!t||t.length>42)return'';
 if(/بدي|اريد|ابحث|عندكم|اقترح|سعر|ارخص|فستان|عبايه|جاكيت|ساعه|منتج|طلب|توصيل|دفع|ارجاع|مقاس|لون/.test(t))return'';
 const n=state.aiMsgs.filter(m=>m.role==='bot').length;
 if(/^(مرحبا|مرحب|هلا|اهلا|اهلين|السلام عليكم|وعليكم السلام|سلام|صباح الخير|مساء الخير|صباح النور|مساء النور|هاي|hi|hello|hey)( |$)/.test(t)&&t.split(' ').length<=6)
  return['أهلًا وسهلًا فيك، معك تريند. كيف بقدر ساعدك اليوم؟',
   'هلا فيك، نوّرت TrendAB. شو حابب تشوف اليوم؟',
   'أهلًا فيك من جديد. أنا جاهز، اسألني عن أي شي بالمتجر.'][n%3];
 if(/^(كيفك|كيف حالك|شلونك|شو اخبارك|اخبارك|كيف الحال)( يا تريند| تريند)?$/.test(t))
  return'تمام وبخير، شكرًا لسؤالك. وإنت كيفك؟ إذا بدك شي من المتجر أنا جاهز ساعدك.';
 if(/^(شكرا|مشكور|مشكوره|تسلم|تسلمي|يعطيك العافيه|الله يعطيك العافيه)( كتير| جزيلا| يا تريند| تريند)?$/.test(t))
  return'العفو، هاد واجبي. إذا احتجت أي شي تاني أنا هون.';
 if(/^(باي|مع السلامه|الى اللقاء|تصبح على خير|يلا سلام)$/.test(t))
  return'مع السلامة، نورتنا. منشوفك قريبًا إن شاء الله.';
 if(/^(مين انت|من انت|شو اسمك|عرفني عنك|عرف عن نفسك)$/.test(t))
  return'أنا تريند، مساعد التسوق بمتجر TrendAB. بساعدك تختار المنتج والمقاس والسعر المناسب.';
 if(/^(تمام|اوكي|ماشي|حاضر|طيب|اوك|ok|okay)$/.test(t))
  return'تمام، أنا معك. قلّي شو بتحتاج وبساعدك فورًا.';
 return''}
const aiProductIntent=q=>{const nq=normSearch(q);
 if(/ارجاع|استرجاع|استبدال|توصيل|شحن|شام كاش|خصوصيه|حذف بيانات|تتبع|حاله الطلب|كفاله|ضمان|تقييم|تسجيل|حساب|دخول/.test(nq)&&
  !/فستان|بيجاما|عبايه|جاكيت|ساعه|منتج|اقترح|تقترح|بتقترح|ارخص|عرض|تخفيض/.test(nq))return false;
 if(/بدي|اريد|ابحث|عندكم|عندك|اقترح|تقترح|بتقترح|رشح|ارخص|رخيص|سعر|اسعار|عرض|تخفيض|فستان|عبايه|بيجاما|بلوزه|قميص|جاكيت|ساعه|حقيبه|نظاره|عدسات|اقراط|خواتم|اطقم|بناطيل|افرول|منتج|اطلاله|مقاس|لون|جديد|وصل|نسائي|رجالي|اطفال|اكسسوار|هديه|شي حلو|ورجيني|فرجيني|اعرض/.test(nq))return true;
 /* أي كلمة من اسم قسم/فرع/ماركة بالكتالوج الحي هي طلب منتج، بلا قائمة ثابتة */
 const toks=nq.replace(/[؟?!.,،؛:()[\]{}'"«»]/g,' ').split(/\s+/).filter(x=>x.length>2);
 return toks.some(t=>state.products.some(p=>normSearch(p.category+' '+(p.subCategory||'')+' '+(p.brand||'')).includes(t)))};
/* أزرار التواصل بس عند الطلب: الزبون طلبها، أو طلب معيّن/عالمي، أو المساعد عجز عن طلب منتج */

const aiCleanReply=t=>String(t||'').replace(/\*\*([^*]+)\*\*/g,'$1').replace(/__([^_]+)__/g,'$1')
 .replace(/[*_`#]{1,3}/g,'').replace(/\n{3,}/g,'\n\n').trim();
const aiMentionedProducts=reply=>{const nr=' '+normSearch(reply)+' ';
 return state.products.filter(p=>p.inStock!==false).map(p=>({p,i:nr.indexOf(normSearch(p.name))}))
  .filter(x=>x.i>=0).sort((a,b)=>a.i-b.i).map(x=>x.p).slice(0,4)};
const aiOutfitProducts=q=>{const ctx=normSearch((q||'')+' '+state.aiMsgs.filter(m=>m.role==='user').map(m=>m.text).join(' '));
 const gender=/نسائي/.test(ctx)?'نسائي':/رجالي/.test(ctx)?'رجالي':/اطفال/.test(ctx)?'أطفال':'';
 const pool=state.products.filter(p=>p.inStock!==false&&(!gender||p.category===gender||(p.alsoIn||[]).includes(gender))&&
  !/ساعات|إلكترونيات|اكسسوار|إكسسوار/.test((p.category||'')+' '+(p.subCategory||''))&&
  /نسائي|رجالي|فساتين|عباي|جاكيت|بلوز|قميص|بنطلون|طقم|بيجاما|كنز|معطف|كاب/.test(normSearch((p.category||'')+' '+(p.subCategory||'')+' '+p.name)));
 const rank=p=>{const n=normSearch(p.name+' '+(p.subCategory||''));
  return /عباي|فستان|طقم/.test(n)?0:/جاكيت|معطف|كاب|كنز/.test(n)?1:2};
 return[...pool].sort((a,b)=>rank(a)-rank(b)||(priceOf(b).disc-priceOf(a).disc)||priceOf(a).cur-priceOf(b).cur).slice(0,4)};
const aiRelevantProducts=(q,reply,ids)=>{
 const mentioned=aiMentionedProducts(reply);
 if(/اطلاله|تنسيق|طقم كامل|لبس/.test(normSearch(q))){
  const outfit=aiOutfitProducts(q);
  return[...new Map([...mentioned.filter(p=>outfit.some(o=>o.id===p.id)),...outfit].map(p=>[p.id,p])).values()].slice(0,4)}
 if(mentioned.length)return mentioned;
 const fromWorker=(ids||[]).map(id=>state.byId.get(String(id))).filter(Boolean);
 const toks=normSearch(q+' '+reply).replace(/[؟?!.,،؛:()\[\]{}'"«»]/g,' ').split(/\s+/)
  .filter(x=>x.length>2&&!['اقترح','اطلاله','منتج','منتجات','عندي','عندك','سعر','ليره','سوريه'].includes(x));
 const score=p=>toks.reduce((a,t)=>a+(normSearch(p.name+' '+(p.category||'')+' '+(p.subCategory||'')).includes(t)?1:0),0);
 const relevant=fromWorker.filter(p=>score(p)>0);
 if(relevant.length)return relevant.slice(0,4);
 if(/اطلاله|تنسيق|طقم كامل|لبس/.test(normSearch(q)))return aiOutfitProducts(q);
 return aiLocalProducts(q)};
const aiWantsContact=q=>/واتساب|تواصل|اداره|الإدارة|موظف|بشري|انسان|إنسان|تواصي|عالمي|شي ان|shein|علي اكسبريس|aliexpress|رابط منتج|طلب خاص|اطلب لي|بدي اطلب|بدي أطلب|وفروا|توفير موديل/.test(normSearch(q));
/* الاحتياطي المحلي معلن دائمًا: لا يدّعي أنه المساعد الكامل ولا أن بياناته محدّثة */
const aiFallbackKind=()=>navigator.onLine===false?'offline':state.aiFallback;
function aiFallbackHtml(){const kind=aiFallbackKind();if(!kind)return'';
 const offline=kind==='offline';
 return`<div class="ai-fallback" role="status" aria-live="polite"><span class="ai-fallback-dot" aria-hidden="true"></span>
  <span><b>وضع احتياطي مؤقت</b>
  <small>${offline?'الاتصال مقطوع حاليًا، فأعرض لك نتائج من نسخة المتجر المحفوظة على جهازك. قد لا تكون الأسعار أو التوفر محدّثة، وسأعود للمساعد الكامل تلقائيًا عند رجوع الإنترنت.':'تعذّر الوصول للمساعد الكامل حاليًا، فأعرض لك نتائج من منتجات المتجر على جهازك. قد لا تكون الأسعار أو التوفر محدّثة، وسأعود للمساعد الكامل تلقائيًا عند توفره.'}</small></span></div>`}
/* v914: اسأل قبل ما تقترح — الطلب الغامض (إطلالة بلا جنس/مناسبة،
   ساعات بلا رجالي/نسائي، هدية بلا لمن) يأخذ سؤالًا قصيرًا واحدًا
   بخيارات سريعة بدل اقتراح فوري قد يغلط؛ والواضح يقترح مباشرة.
   نفس المنطق بالووركر v104، وهنا للاحتياطي المحلي عند تعذّره. */
function aiClarify(q){
 const nq=normSearch(q);
 const ctx=normSearch(state.aiMsgs.filter(m=>m.role==='user').map(m=>m.text).join(' ')+' '+q);
 const known=/نسائي|رجالي|اطفال|بناتي|ولادي|سهره|مناسبه|دوام|يومي|شتوي|صيفي|ميزانيه|حدود|ارخص|رخيص/.test(ctx);
 if(/اطلاله|تنسيق|طقم كامل/.test(nq)&&!known)
  return{text:'بكل سرور! حتى أظبط لك الإطلالة صح: لمين الإطلالة؟',options:['إطلالة نسائية','إطلالة رجالية','إطلالة أطفال','إطلالة لمناسبة']};
 if(/ساعات|ساعه/.test(nq)&&!/رجالي|نسائي|ذكيه|كلاسيك|ارخص|ميزانيه|حدود/.test(ctx))
  return{text:'عندنا خيارات حلوة. بتدوّر على ساعة رجالية ولا نسائية؟',options:['ساعات رجالية','ساعات نسائية','ساعات ذكية','أرخص ساعة']};
 if(/هديه/.test(nq)&&!/نسائي|رجالي|اطفال|ام|اب|زوجه|زوج|بنت|ابن|صديق|صديقه|اخ|اخت/.test(ctx))
  return{text:'أحلى هدية بنجهزها سوا. الهدية لمين؟',options:['هدية نسائية','هدية رجالية','هدية أطفال']};
 /* طلب عام بلا أي تفصيل: سؤال واحد بدل اقتراح عشوائي */
 if(/^(اقترح|تقترح|بتقترح|رشح|شو عندكم|شو عندك|عندكم شو|بدي شي|بدي شيء|ورجيني شي|فرجيني شي)( لي| علي| عليه)?[؟?!. ]*$/.test(nq.trim())&&!known)
  return{text:'بكل سرور! حتى أرشح لك الصح: لمين بتدوّر؟',options:['نسائي','رجالي','أطفال','أرخص المنتجات']};
 return null}
/* محادثة المساعد بجلسة واحدة: sessionStorage تبقى عند التنقل وإعادة التحميل
   داخل جلسة التطبيق، وتزول عند الخروج الكامل وإغلاق الجلسة. لا localStorage. */
const AI_SESSION_KEY='td_ai_session_v1';
function saveAiSession(){try{
 const data=state.aiMsgs.slice(-40).map(m=>({
  role:m.role,text:String(m.text||'').slice(0,1500),local:!!m.local,contact:!!m.contact,
  quickReplies:m.quickReplies||[],
  productIds:(m.products||[]).map(x=>x.id),
  productCards:(m.products||[]).map(x=>({id:x.id,matchedColor:x._aiColor||'',image:x._aiImage||''}))
 }));
 sessionStorage.setItem(AI_SESSION_KEY,JSON.stringify(data));
}catch(e){}}
function loadAiSession(){try{
 const raw=JSON.parse(sessionStorage.getItem(AI_SESSION_KEY)||'[]');
 if(Array.isArray(raw))state.aiMsgs=raw.filter(m=>m&&(m.role==='user'||m.role==='bot')&&m.text)
  .map(m=>({role:m.role,text:String(m.text),local:!!m.local,contact:!!m.contact,
   quickReplies:Array.isArray(m.quickReplies)?m.quickReplies:[],
   productIds:Array.isArray(m.productIds)?m.productIds:[],
   productCards:Array.isArray(m.productCards)?m.productCards:[],products:[]}));
}catch(e){}}
const aiImgOf=p=>p._aiImage||p.image||(p.images||[])[0]||Object.values(p.colorImages||{})[0]||'';
function aiHtml(){saveAiSession();
 /* منتجات الجلسة المستعادة تُربط بالكتالوج متى اكتمل، بلا اختفاء */
 for(const m of state.aiMsgs)if(m.productIds&&m.productIds.length&&!(m.products||[]).length)
  m.products=m.productIds.map((id,i)=>{const bp=state.byId.get(String(id));if(!bp)return null;
   const card=(m.productCards||[])[i];
   return card&&(card.image||card.matchedColor)?{...bp,_aiImage:card.image||'',_aiColor:card.matchedColor||''}:bp}).filter(Boolean);
 const msgs=state.aiMsgs.length?state.aiMsgs:[{role:'bot',text:'أهلًا وسهلًا فيك بمتجر TrendAB، معك تريند، رفيقك بالتسوق. كيف بقدر ساعدك اليوم؟',products:[],contact:false}];
 return shell(`${svcHead('/img/ai-logo.png',esc(ident('assistantName')),esc(ident('assistantTagline')),state.aiBusy?'تريند يفكّر الآن…':aiFallbackKind()?'وضع احتياطي مؤقت':state.aiDegraded?'متصل — عرض كتالوج مؤقت':'متصل مباشر')}
 ${aiFallbackHtml()}
 <div class="chat-box" data-ai-box>${msgs.map(m=>m.role==='user'
  ?`<div class="msg-row me"><div class="bubble me">${bidiText(m.text).replace(/\n/g,'<br>')}</div></div>`
  :`<div class="msg-row"><div class="bubble them">${m.local?'<span class="ai-local-badge">نتيجة احتياطية من جهازك</span>':''}${bidiText(m.text).replace(/\n/g,'<br>')}
 ${m.products?.length?`<div class="ai-products">${m.products.map(p=>`<button data-act="open-product" data-id="${esc(p.id)}"><span class="ai-thumb imgbox">${aiImgOf(p)?imgTag(aiImgOf(p),160,p.name,p.updatedAt):''}</span><span>${bidiText(p.name)}${p._aiColor?`<small>اللون المطابق: ${esc(p._aiColor)}</small>`:''}<b>${moneyHtml(priceOf(p).cur)}</b></span></button>`).join('')}</div>`:''}
 ${m.quickReplies?.length?`<div class="ai-quick">${m.quickReplies.map(o=>`<button type="button" data-act="ai-quick" data-q="${esc(o)}">${esc(o)}</button>`).join('')}</div>`:''}
 ${m.contact?`<div class="ai-actions">
  <button data-act="go" data-hash="#/chat">${I.chat} دردشة الإدارة</button>
  <a href="${esc(waLink('مرحبًا تريند أَب، أحتاج مساعدة'))}" rel="noopener">${I.wa} واتساب</a>
  <a href="https://t.me/TrendAB_Store" rel="noopener">${I.tg} تيلجرام</a>
  <button data-act="go" data-hash="#/global">طلب عالمي وتواصي</button></div>`:''}</div></div>`).join('')}
 ${state.aiBusy?'<div class="msg-row"><div class="bubble them typing" role="status" aria-live="polite"><span class="typing-dots" aria-hidden="true"><i></i><i></i><i></i></span> تريند يفكّر ويدوّر لك بالمتجر…</div></div>':''}</div>
 <p class="err" data-ai-err hidden style="margin:8px 2px 0"></p>
 <div class="ai-dock">
 <div class="quick-prompts">${[ident('qqPrompt1'),ident('qqPrompt2'),ident('qqPrompt3'),ident('qqPrompt4')].map(q=>`<button data-act="ai-quick" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>
 <form class="composer" data-form="ai" novalidate><input name="q" required placeholder="اسأل مساعد تريند أَب…" autocomplete="off" value="${esc(state.aiDraft||'')}"><button class="btn" type="submit" ${state.aiBusy?'disabled':''}>إرسال</button></form>
 </div>`,'ai')}
let lastAiQ='',lastAiAt=0;
function aiLocalReply(q,kind){const offline=kind==='offline',nq=normSearch(q);
 const small=aiSmallTalk(q);
 if(small){state.aiMsgs.push({role:'bot',text:small,products:[],contact:false});return}
 const clarify=aiClarify(q);
 if(clarify){state.aiMsgs.push({role:'bot',local:true,text:clarify.text,products:[],contact:false,quickReplies:clarify.options});return}
 state.aiFallback=kind;state.aiDegraded=false;
 /* سياسة ثابتة حتى بالاحتياطي: لا إرجاع ولا استبدال، والعالمي خصوصًا بعد تثبيت الشراء */
 if(/ارجاع|استرجاع|استبدال|ارجع|رجع|استبدل|بدل المقاس|تبديل المقاس|return|refund|exchange/.test(nq)){
  const global=/عالمي|تواصي|استيراد|شي ان|shein|علي اكسبريس|aliexpress|global/.test(nq);
  state.aiMsgs.push({role:'bot',local:true,products:[],contact:!offline,text:global
   ?LEGAL.returnPolicy
   :LEGAL.returnPolicy});
  return}
 if(/الغاء|الغي|إلغاء|cancel/.test(nq)){
  state.aiMsgs.push({role:'bot',local:true,products:[],contact:!offline,
   text:'الإلغاء ممكن فقط قبل تأكيد الإدارة، ما دام الطلب قيد المراجعة؛ وبعد التأكيد ما بينلغى الطلب. الأفضل تأكيد المقاس واللون والموديل قبل التثبيت.'});
  return}
 const policy=(text,contact=true)=>{state.aiMsgs.push({role:'bot',local:true,products:[],contact:!offline&&contact,text});return true};
 if(/شام كاش|دفع|payment|pay|cash/.test(nq)&&!/فستان|ساعه|منتج|بدي|عندكم/.test(nq))
  return policy('المنتج المحلي ما فيه دفع مباشر: بتثبّت الطلب بالمتجر ومننسّق معك. شام كاش بتظهر بس بالصفحة الأخيرة إذا كل المنتجات المختارة عالمية، وإذا الطلب مختلط محلي وعالمي الأفضل فصل العالمي بطلب مستقل للدفع الفوري.');
 if(/توصيل|شحن|delivery|shipping/.test(nq)&&!/فستان|ساعه|منتج|بدي|عندكم/.test(nq))
  return policy('المنتج المحلي بالطلب: بعد إرسال الطلب منأكّد معك المقاس واللون قبل التنفيذ. التوصيل بعد التأكيد للمحافظات السورية الـ14 ومدته عادة من 3 إلى 5 أيام عمل، والشحن الداخلي مو مجاني: بيبدأ عادة من 150 إلى 180 ل.س للطرود الصغيرة عند الاستلام من المكتب وبيزيد حسب الوزن والحجم والمحافظة والتوصيل لباب البيت، ومنأكّد الأجور قبل تثبيت الطلب. العالمي بالطلب ومدته أطول بلا مدة ثابتة، وسعره يشمل الوصول لحلب فقط ولا يشمل الشحن الداخلي.');
 if(/خصوصيه|بياناتي|حذف بيانات|privacy|delete my data/.test(nq))
  return policy(LEGAL.assistantPrivacy+' بيانات الطلب تُستخدم بس لتجهيز الطلب وتوصيله، وما منبيعها. لتعديل أو حذف بياناتك ابعت «طلب حذف بياناتي» للإدارة من نفس الرقم أو البريد، ومنعالج الطلب خلال 30 يوم عمل كحد أقصى.');
 if(/تسجيل|حساب|دخول|login|account/.test(nq)&&!/فستان|ساعه|منتج/.test(nq))
  return policy('الحساب اختياري وبتقدر تتسوق بلا حساب. تسجيل الدخول بجوجل فقط، وما في تسجيل برقم هاتف أو بريد إلكتروني.');
 if(/تتبع|حاله الطلب|وين طلبي|track/.test(nq))
  return policy('بتقدر تتابع حالة طلبك من «طلباتي» داخل المتجر. الإلغاء متاح فقط قبل تأكيد الإدارة، ما دام الطلب قيد المراجعة؛ وبعد التأكيد ما بينلغى الطلب.');
 if(/كفاله|ضمان|warranty|guarantee/.test(nq))
  return policy('ما في كفالة استخدام على الألبسة، والمنتجات العالمية وطلبات الاستيراد بلا كفالة بعد تثبيت الشراء. الاستثناء الوحيد منتج محلي وصل خاطئ كليًا أو متضرر عن المتفق عليه: تواصل مع الإدارة خلال 24 ساعة من الاستلام مع صورة واضحة.');
 if(/تقييم|نجوم|rating|review/.test(nq)){
  const rated=state.products.map(p=>({p,r:reviewSummaryOf(p.id)})).filter(x=>x.r&&x.r.count)
   .sort((a,b)=>b.r.average-a.r.average||b.r.count-a.r.count).slice(0,4);
  if(rated.length){state.aiMsgs.push({role:'bot',local:true,contact:false,
   text:'هي تقييمات شراء مؤكد منشورة فعليًا بالمتجر، وما رح اخترع أي رقم غيرها:',
   products:rated.map(x=>x.p)});return}
  queueReviewSummaries(state.products.slice(0,60).map(p=>p.id));
  return policy('التقييم عندنا من شراء مؤكد فقط ويظهر بصفحة المنتج بعد مراجعته. إذا ما شفت نجوم على منتج، معناها لسا ما في تقييم منشور إله، وما رح اخترع لك رقم.');}
 const _prevUser=state.aiMsgs.filter(m=>m.role==='user').slice(-3,-1).map(m=>m.text).join(' ');const hits=aiLocalProducts(q+(_prevUser?' '+_prevUser:''));
 state.aiMsgs.push({role:'bot',local:true,text:hits.length
  ?'وجدت لك هذه الخيارات من نسخة المتجر المحفوظة على جهازك:'
  :(offline?'لم أجد مطابقة واضحة في النسخة المحفوظة على جهازك. عند رجوع الإنترنت اسألني من جديد وسأبحث لك بالمساعد الكامل.'
           :'لم أجد مطابقة واضحة عندي. اسأل الإدارة مباشرة وهي بتساعدك بالطلب المعيّن:'),
  products:hits,contact:!offline&&(aiWantsContact(q)||(!hits.length&&aiProductIntent(q)))})}
async function askAi(q){q=String(q||'').trim();if(!q||state.aiBusy)return;state.aiDraft='';
 const _aiIn=document.querySelector('[data-form="ai"] input[name="q"]');if(_aiIn)_aiIn.value='';
 if(q===lastAiQ&&Date.now()-lastAiAt<2500)return;lastAiQ=q;lastAiAt=Date.now();
 if(!state.aiMsgs.length)state.aiMsgs.push({role:'bot',text:'أهلًا وسهلًا فيك بمتجر TrendAB، معك تريند، رفيقك بالتسوق. كيف بقدر ساعدك اليوم؟',products:[],contact:false});
 state.aiMsgs.push({role:'user',text:q});
 /* تحية ودودة: رد مختصر فوري، لا منتجات ولا أزرار تواصل ولا انتظار ووركر */
 const small=aiSmallTalk(q);
 if(small){state.aiMsgs.push({role:'bot',text:small,products:[],contact:false});
  saveAiSession();if(state.route.name==='ai')render();return}
 /* بلا إنترنت: احتياطي محلي فوري ومعلن، بلا انتظار وهمي للووركر */
 if(navigator.onLine===false){aiLocalReply(q,'offline');saveAiSession();
  if(state.route.name==='ai')render();return}
 state.aiBusy=true;render();
 const history=state.aiMsgs.slice(-31,-1).map(m=>({role:m.role==='user'?'user':'model',text:m.text,productIds:(m.products||[]).map(p=>p.id)}));
 const earlier=state.aiMsgs.slice(0,-31).filter(m=>m.role==='user').map(m=>m.text).join(' · ').slice(-600);
 const thinkFrom=Date.now();let workerMinTyping=0;
 const lastIds=[...new Set(history.flatMap(m=>m.productIds||[]))].slice(-12);
 try{const d=await fetchJson(aiBase(),{method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({message:q,history,catalog:aiCatalog(q+' '+state.aiMsgs.filter(m=>m.role==='user').slice(-4).map(m=>m.text).join(' '),lastIds),storeBrain:aiStoreBrain(),brand:'TrendAB',
   currency:'SYP',deliveryText:'المحلي من 3 إلى 5 أيام عمل للمحافظات الـ14، والعالمي بالطلب ومدة أطول بلا مدة ثابتة',govEta:{},memory:{lastProductIds:lastIds,earlierUserContext:earlier,catalogVersion:state.version||'',partial:!!state.partial}})},15000);
  let reply=aiCleanReply(d.reply||''),ids=Array.isArray(d.productIds)?d.productIds:[];
  if(reply.startsWith('{')){try{const j=JSON.parse(reply);reply=j.reply||reply;ids=j.productIds||ids}catch(e){}}
  if(!reply)throw new Error('empty');
  state.aiFallback='';state.aiDegraded=!!d.degraded;
  /* منتجات بس إذا الووركر اختارها أو السؤال عن منتج فعلًا؛ وزر تواصل بس عند الطلب
     أو إذا الرد نفسه وجّه للإدارة، فلا يظهرا مع كل رد ودود أو معلومة عامة */
  const quick=(Array.isArray(d.quickReplies)?d.quickReplies:[])
   .map(x=>String(x||'').trim().slice(0,40)).filter(Boolean).slice(0,4);
  workerMinTyping=Math.max(0,Math.min(5000,+d.minTypingMs||0));
  /* عقد الووركر: productCards/productIds بترتيبها حرفيًا، بلا إعادة ترتيب
     أو تصفية أو إضافة محلية فوقها، وصورة البطاقة صورة اللون المطابق */
  const cards=Array.isArray(d.productCards)?d.productCards.filter(c=>c&&c.id):[];
  const workerProds=cards.length?cards.map(c=>{const bp=state.byId.get(String(c.id));
     return bp?{...bp,_aiImage:c.image||'',_aiColor:c.matchedColor||''}:null}).filter(Boolean)
   :ids.length?ids.map(id=>state.byId.get(String(id))).filter(Boolean):null;
  const prods=quick.length?[]:(workerProds||(aiProductIntent(q)?aiRelevantProducts(q,reply,ids):[]));
  state.aiMsgs.push({role:'bot',text:reply.slice(0,1500),products:prods,quickReplies:quick,
   contact:aiWantsContact(q)||(!prods.length&&/تواصل مع الاداره|دردشه الاداره|عبر واتساب|راسل الاداره/.test(normSearch(reply)))});
 }catch(e){aiLocalReply(q,navigator.onLine===false?'offline':'service')}
 /* مؤشر التفكير يبقى لحظة كافية ليُرى، لا ومضة ثم نتيجة،
    ويحترم minTypingMs من الووركر إن طلب حدًا أطول */
 const thinkLeft=Math.max(850,workerMinTyping)-(Date.now()-thinkFrom);
 if(thinkLeft>0)await new Promise(r=>setTimeout(r,thinkLeft));
 state.aiBusy=false;saveAiSession();if(state.route.name==='ai')render()}
/* رموز تقنية من الخادم لا تظهر للزبون أبدًا */
const cleanChatText=t=>String(t||'')
 .replace(/\(?\badmin_auth_required\b\)?/g,'')
 .replace(/\s{2,}/g,' ').trim();
const chatImgOk=u=>typeof u==='string'&&u.length<=1600000&&
 (/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(u)||/^https:\/\//i.test(u));
function chatHtml(){if(!state.chatMsgs.length){try{const ob=lsGet('trendab_chat_outbox_v1',[]);if(Array.isArray(ob))state.chatMsgs=ob.filter(m=>m&&m.id)}catch(e){}}
 const msgs=state.chatMsgs.filter(m=>cleanChatText(m.text)||chatImgOk(m.image)||m.failed||m.pending);
 const imgHtml=m=>chatImgOk(m.image)?`<span class="chat-img-wrap"><img class="chat-img" loading="lazy" decoding="async" src="${esc(m.image)}" alt="صورة مرفقة في المحادثة" data-act="chat-img-open" data-id="${esc(m.id)}"></span>`:'';
 return shell(`${svcHead('/icon-96.png','رسائل المتجر','إدارة تريند أَب · الرد يصلك هنا',state.chatStatus||'جارٍ الاتصال…')}
 <div class="chat-box" data-chat-box>${msgs.length?msgs.map(m=>m.sender==='customer'
  ?`<div class="msg-row me"><div class="bubble me">
 ${imgHtml(m)}${bidiText(cleanChatText(m.text)).replace(/\n/g,'<br>')}
 <small class="num" dir="ltr">${m.ts?fmtDate(m.ts):esc(m.time||'')}</small>${m.failed?`<button type="button" class="chat-retry" data-act="chat-retry" data-id="${esc(m.id)}">لم تُرسل — اضغط لإعادة المحاولة</button>`:m.pending?'<small>جارٍ الإرسال…</small>':''}</div></div>`
  :`<div class="msg-row"><span class="msg-ava"><img src="/icon-96.png" alt=""></span><div class="bubble them">
 ${imgHtml(m)}${bidiText(cleanChatText(m.text)).replace(/\n/g,'<br>')}
 <small class="num" dir="ltr">${m.ts?fmtDate(m.ts):esc(m.time||'')}</small></div></div>`).join(''):'<div class="empty"><div class="big">ابدأ المحادثة</div>اكتب استفسارك وسيصل للإدارة مباشرة.</div>'}</div>
 <p class="err" data-chat-err hidden style="margin:8px 2px 0"></p>
 <form class="composer" data-form="admin-chat" novalidate>
  <label class="icon-btn round file-label" aria-label="إرفاق صورة موجودة من المعرض" title="صورة موجودة">${I.gallery}<input type="file" name="image" accept="image/*" hidden></label>
  <input name="text" placeholder="اكتب رسالتك للإدارة…" autocomplete="off" value="${esc(state.chatDraft||'')}">
  <button class="btn" type="submit" ${state.chatBusy?'disabled':''}>إرسال</button></form>`,'home')}
let chatSyncBusy=false,chatNextSync=0,chatUnchanged=0;
async function chatAuthHeaders(){try{if(!state.user?.uid)return{};
 const tok=await accountToken();return tok?{Authorization:'Bearer '+tok}:{}}catch(e){return{}}}
function chatAliases(){const a=lsGet('td_chat_aliases_v1',[]);
 return Array.isArray(a)?a.filter(x=>/^c_[a-f0-9]{32,64}$/i.test(String(x))).slice(0,5):[]}
function adoptCanonicalCid(canon){const c=String(canon||'').toLowerCase();
 if(!/^c_[a-f0-9]{32,64}$/.test(c))return;const cur=clientId();
 if(c===cur)return;
 const aliases=[...new Set([cur,...chatAliases()])].filter(x=>x!==c).slice(0,5);
 lsSet('td_chat_aliases_v1',aliases);
 try{localStorage.setItem('bushra_client_id_v1',c)}catch(e){}
 /* إبلاغ الجسر فورًا: وإلا بقي رمز الإشعار مسجلًا تحت المعرّف القديم
    حتى إقلاع/نداء clientId تالٍ قد لا يحدث قبل إغلاق التطبيق */
 try{if(window.TrendABAndroid&&window.TrendABAndroid.setClientId)window.TrendABAndroid.setClientId(c)}catch(e){}}
async function syncChat(force,background){if((state.route.name!=='chat'&&!background)||chatSyncBusy)return;
 if(!force&&Date.now()<chatNextSync)return;chatSyncBusy=true;let chatChanged=false;
 try{const cid=clientId();let data=null;
 /* مزامنة الإدارة عبر الووركر حصرًا (GET /api/chat): لا قراءة RTDB مباشرة
    من العميل. القائمة الخادمية هي المرجع (تعديل/حذف ينعكس)، ورسائلنا
    المعلّقة/الفاشلة وحدها تبقى فوقها حتى تصل فعلًا. */
 let fetchOk=false;let hdrs={};const al=chatAliases();
 try{hdrs=await chatAuthHeaders();
  data=await fetchJson(orderBase()+'/api/chat?clientId='+encodeURIComponent(cid)+
   (al.length?'&aliasClientIds='+encodeURIComponent(al.join(',')):''),
   {cache:'no-store',headers:hdrs},8000);fetchOk=true;
  if(data&&data.canonicalClientId)adoptCanonicalCid(data.canonicalClientId)}
 catch(e){if(hdrs.Authorization){try{data=await fetchJson(orderBase()+'/api/chat?clientId='+encodeURIComponent(cid)+
   (al.length?'&aliasClientIds='+encodeURIComponent(al.join(',')):''),
   {cache:'no-store'},8000);fetchOk=true;
  if(data&&data.canonicalClientId)adoptCanonicalCid(data.canonicalClientId)}catch(e2){}}}
 if(fetchOk&&data&&Array.isArray(data.messages)){
  const server=data.messages.filter(m=>m&&m.id&&
   (m.sender==='customer'||m.sender==='admin')).map(m=>({id:String(m.id),
    sender:m.sender,text:cleanChatText(String(m.text||'').slice(0,2000)),
    image:chatImgOk(m.image)?m.image:'',ts:+m.ts||0,time:m.time||''}))
   .filter(m=>m.text||m.image)
   .sort((a,b)=>(a.ts||0)-(b.ts||0)).slice(-200);
  const prevIds=new Set(state.chatMsgs.map(m=>m.id));
  const prevMaxTs=state.chatMsgs.reduce((a,m)=>Math.max(a,m.ts||0),0);
  const lastAdminTs=+lsGet('td_chat_last_admin_ts',0)||0;
  const adminMaxTs=server.filter(m=>m.sender==='admin')
   .reduce((a,m)=>Math.max(a,m.ts||0),0);
  if(state.route.name!=='chat')
   for(const m of server)
    if(m.sender==='admin'&&!prevIds.has(m.id)&&(m.ts||0)>prevMaxTs&&
       lastAdminTs&&(m.ts||0)>lastAdminTs)
     addLocalNotif({id:'chat-'+m.id,title:'رد من إدارة تريند أَب',
      body:(m.text||'وصلك رد جديد في المحادثة').slice(0,140),
      ts:m.ts||Date.now(),targetUrl:'#/chat'});
  if(adminMaxTs>lastAdminTs)lsSet('td_chat_last_admin_ts',adminMaxTs);
  const serverIds=new Set(server.map(m=>m.id));
  const localOnly=state.chatMsgs.filter(m=>(m.pending||m.failed||Date.now()-(m.ts||0)<120000)&&!serverIds.has(m.id));
  const arr=[...server,...localOnly].sort((a,b)=>(a.ts||0)-(b.ts||0));
  const sig=l=>JSON.stringify(l.map(m=>[m.id,m.text,(m.image||'').length,m.ts,!!m.failed,!!m.pending]));
  const changed=sig(arr)!==sig(state.chatMsgs);chatChanged=changed;
  state.chatMsgs=arr;
  if(!arr.some(m=>m.failed))state.chatStatus='متصل مباشر';
  if(changed&&state.route.name==='chat'){render();const b=$('[data-chat-box]');if(b)b.scrollTop=b.scrollHeight;return}}
 else if(!state.chatMsgs.some(m=>m.failed))state.chatStatus='تعذّر الاتصال — سنعيد المحاولة';
 const st=$('[data-chat-status]');
 if(st){st.className='svc-status '+(/احتياطي|تعذّر|تعذر|كتالوج مؤقت/.test(state.chatStatus)?'warn':/جارٍ|جاري/.test(state.chatStatus)?'busy':'');st.innerHTML='<i></i>'+esc(state.chatStatus)}}
 finally{chatSyncBusy=false;chatUnchanged=chatChanged?0:chatUnchanged+1;
  /* بلا تغيير: 20ث ثم 30ث كحد أقصى — المحادثة كاملة بصورها
     لا تُنزَّل كل 10 ثوانٍ للأبد؛ أي تغيير يعيد الإيقاع السريع فورًا */
  chatNextSync=Date.now()+(chatUnchanged>=3?15000:chatUnchanged>=1?12000:8000)}}
async function chatImageDataUrl(file){
 /* تصغير أولًا مهما كان حجم الأصل المعقول، لا رفض قبل المحاولة */
 if(file.size>15*1024*1024)throw new Error('big');
 const url=URL.createObjectURL(file);
 try{
  const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url});
  for(const[max,q]of[[1280,.82],[1024,.78],[800,.72],[640,.68],[480,.62]]){
   const sc=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
   const cv=document.createElement('canvas');
   cv.width=Math.max(1,Math.round(img.naturalWidth*sc));cv.height=Math.max(1,Math.round(img.naturalHeight*sc));
   cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
   const out=cv.toDataURL('image/jpeg',q);
   if(out.length<=1400000)return out}
  throw new Error('big');
 }finally{URL.revokeObjectURL(url)}}
const saveChatOutbox=()=>{try{lsSet('trendab_chat_outbox_v1',state.chatMsgs.filter(m=>m.failed).slice(-20).map(m=>({id:m.id,sender:'customer',text:m.text,image:m.image||'',orderData:m.orderData||null,ts:m.ts,failed:true})))}catch(e){}};
async function sendChat(text,image='',orderData=null,existing=null){const cid=clientId(),now=Date.now();
 const msg=existing||{id:'m_'+now+'_'+Math.random().toString(36).slice(2,8),sender:'customer',text:String(text||'رسالة').slice(0,2000),ts:now,clientId:cid};
 if(existing){msg.text=String(text||msg.text||'رسالة').slice(0,2000);if(image)msg.image=image;if(orderData)msg.orderData=orderData}
 if(image){if(image.length>1500000)throw new Error('chat-image-big');msg.image=image}if(orderData)msg.orderData=orderData;
 const chatName=String(state.profile.name||state.user?.name||'').trim();
 const rawChatPhone=String(state.profile.phone||'').trim();
 const chatPhone=rawChatPhone?(rawChatPhone.startsWith('+')?rawChatPhone:normalizePhone(state.profile.countryCode||'+963',rawChatPhone)):'';
 if(chatName)msg.customerName=chatName.slice(0,160); else delete msg.customerName;
 if(chatPhone)msg.customerPhone=chatPhone.slice(0,40); else delete msg.customerPhone;
 msg.pending=true;msg.failed=false;if(!state.chatMsgs.some(m=>m.id===msg.id))state.chatMsgs.push(msg);saveChatOutbox();state.chatStatus='جارٍ الإرسال…';if(state.route.name==='chat')render();
 /* إرسال عبر الووركر حصرًا (POST /api/chat): قائمة بيضاء على السلك —
    لا pending/failed ولا كتابة RTDB من العميل، والخادم يختم ويُشعر الإدارة.
    نفس id عند إعادة المحاولة = كتابة واحدة بلا تكرار. */
 const wire={id:msg.id,text:msg.text};
 if(msg.image)wire.image=msg.image;
 if(msg.orderData)wire.orderData=msg.orderData;else if(state.chatOrderId)wire.orderData={orderId:state.chatOrderId};
 if(msg.customerName)wire.customerName=msg.customerName;
 if(msg.customerPhone)wire.customerPhone=msg.customerPhone;
 let ok=false,srvTs=0;
 let chatHdrs=await chatAuthHeaders();
 for(let a=0;a<4&&!ok;a++){try{const d=await fetchJson(orderBase()+'/api/chat',
   {method:'POST',headers:{'Content-Type':'application/json',...chatHdrs},
    body:JSON.stringify({clientId:cid,aliasClientIds:chatAliases(),message:wire})},15000);
   ok=!!(d&&d.ok);srvTs=+(d&&d.message&&d.message.ts)||0;
   if(d&&d.canonicalClientId)adoptCanonicalCid(d.canonicalClientId);
   if(d&&d.ok===false)break}catch(e){
   /* ووركر قديم لا يسمح Authorization في CORS: إعادة بلا توكن (مسار زائر
      يدعمه الووركر) بنفس id فلا تكرار، بدل إعادة نفس الهيدر المسموم */
   if(chatHdrs.Authorization){chatHdrs={};continue}
   if(/rate_limited|bad_|image_too_large|origin_not_allowed/.test(String(e&&e.message||'')))break}
  if(!ok)await new Promise(r=>setTimeout(r,900*(a+1)))}
 if(!ok){msg.pending=false;msg.failed=true;
  state.chatStatus=navigator.onLine===false?'لا اتصال بالإنترنت — ستُرسل عند عودته':'خدمة الرسائل غير متاحة حاليًا — سنعيد المحاولة تلقائيًا';
  saveChatOutbox();if(state.route.name==='chat')render();throw new Error('chat-send')}
 msg.pending=false;msg.failed=false;saveChatOutbox();lsSet('td_has_chat_v1',true);if(srvTs)msg.ts=srvTs;
 chatUnchanged=0;chatNextSync=Date.now()+10000; /* نشاط: رد الإدارة يُرصد بإيقاع سريع */
 state.chatStatus='متصل مباشر';if(state.route.name==='chat')render();return msg}
/* تنبيهات محلية صادقة لما يعرفه هذا الجهاز: نجاح طلب/إلغاء/تغيّر حالة
   مرصود/رد إدارة مرصود تُكتب في قائمة التنبيهات نفسها بمعرّف ثابت
   فلا تتكرر، مع شارة فورية. ما حدث والجهاز مغلق يبقى مسار FCM/الاستطلاع. */
function updateNotifBadge(){
 $$('.bell').forEach(b=>{let badge=b.querySelector('.count-badge');
  if(state.notifUnread&&!badge){badge=document.createElement('span');
   badge.className='count-badge num';b.appendChild(badge)}
  if(badge){badge.textContent=state.notifUnread;badge.hidden=!state.notifUnread}})}
function addLocalNotif(n){
 if(!n||!n.id)return false;
 let list=Array.isArray(state.notifs)?state.notifs:[];
 if(list.some(x=>String(x.id)===String(n.id)))return false;
 const item={id:String(n.id),title:String(n.title||'TrendAB'),
  body:String(n.body||''),ts:n.ts||Date.now(),
  ...(n.image?{image:n.image}:{}),...(n.targetUrl?{targetUrl:n.targetUrl}:{}),
  ...(n.productId?{productId:n.productId}:{})};
 list=[item,...list].slice(0,30);
 state.notifs=list;lsSet('bushra_notifs_v1',list);
 if(state.route.name==='notifications')render();
 else{state.notifUnread++;updateNotifBadge()}
 return true}
const orderNotif=(o,kind,title,body)=>addLocalNotif({
 id:'order-'+o.id+'-'+kind,title,body,targetUrl:'#/track',
 image:(o.items&&o.items[0]&&o.items[0].image)||''});
function notifHtml(){const list=Array.isArray(state.notifs)?state.notifs:[];
 return shell(`${pageHead('التنبيهات','تنبيهات المتجر والطلبات')}
 ${list.length?`<div class="notif-list">${list.map(n=>`<button class="notif-card" data-act="notif-open" data-id="${esc(n.id)}">
 ${n.image?`<span class="notif-im">${imgTag(n.image,120,n.title||'TrendAB')}</span>`:''}<span><b>${bidiText(n.title||'TrendAB')}</b><small>${bidiText(n.body||'')}</small>
 <small class="num" dir="ltr">${n.ts?fmtDate(n.ts):esc(n.time||'')}</small></span></button>`).join('')}</div>
 <button class="btn ghost" data-act="notif-clear" style="width:100%">مسح التنبيهات</button>`
 :'<div class="empty"><div class="big">لا تنبيهات بعد</div>تنبيهات العروض والطلبات ستظهر هنا.</div>'}`,'home')}
/* تفضيلات إشعارات التطبيق: لا واجهة مخترعة هنا؛ إن وُجدت تفضيلات محفوظة
   فعلًا على الجهاز تُمرَّر للجسر عند البدء وعند تغيّرها، وإلا تبقى
   افتراضيات التطبيق كما هي بلا فرض قيم من الموقع */
function syncNotifPrefsToApp(){try{
 const raw=lsGet('td_notif_prefs_v1',null)||lsGet('trendab_notif_prefs',null);
 if(!raw||typeof raw!=='object')return;
 const oc=raw.ordersChat??raw.pref_orders_chat,of=raw.offers??raw.pref_offers;
 if(typeof oc!=='boolean'&&typeof of!=='boolean')return;
 window.TrendABAndroid?.setNotifPrefs?.(oc!==false,of!==false);
}catch(e){}}
window.tdSyncNotifPrefs=syncNotifPrefsToApp;
addEventListener('storage',e=>{if(e.key==='td_notif_prefs_v1'||e.key==='trendab_notif_prefs')syncNotifPrefsToApp()});
let pollTimer=null;
let chatRetryBusy=false;
async function retryFailedChat(){if(chatRetryBusy||navigator.onLine===false)return;
 const m=state.chatMsgs.find(x=>x.failed);if(!m)return;chatRetryBusy=true;
 try{await sendChat(m.text,m.image||'',m.orderData||null,m)}catch(e){}
 finally{chatRetryBusy=false}}
let pollTick=0;
function startPolling(){if(pollTimer)return;pollTimer=setInterval(()=>{if(document.hidden)return;
 syncNotifs(false);retryFailedChat();
 if(state.route.name==='chat')syncChat();
 /* رد إدارة يُرصد خارج صفحة الدردشة كل ~60ث، فقط لمن راسل فعلًا */
 else if(++pollTick%6===0&&lsGet('td_has_chat_v1',false))syncChat(false,true)},10000)}
let lastNotifSync=0;
async function syncNotifs(markSeen){
 /* فتح الصفحة لا يبتلعه خنق الاستطلاع، وأي تغيير فعلي يرسم/يحدّث الشارة
    فورًا — لا شرط «كانت الشارة غير صفر» الذي كان يجمّد الصفحة فارغة */
 if(!markSeen&&Date.now()-lastNotifSync<10000)return;
 lastNotifSync=Date.now();
 const beforeUnread=state.notifUnread;let changed=false;
 try{const n=await fetchJson(`${RTDB}/notifications/latest.json?t=${Date.now()}`,{cache:'no-store'},6000);
  if(n&&n.id){let list=Array.isArray(state.notifs)?[...state.notifs]:[];
   if(!list.some(x=>String(x.id)===String(n.id))){
    list.unshift(n);
    list=list.filter(x=>!x.ts||Date.now()-x.ts<30*864e5).slice(0,30);
    lsSet('bushra_notifs_v1',list);state.notifs=list;changed=true;
    if(localStorage.getItem('bushra_last_notif_id')!==String(n.id)&&!markSeen)state.notifUnread++}
   localStorage.setItem('bushra_last_notif_id',String(n.id))}}catch(e){}
 if(markSeen)state.notifUnread=0;
 if(state.route.name==='notifications'&&(changed||beforeUnread))render();
 else if(changed||beforeUnread!==state.notifUnread)updateNotifBadge()}
/* بحث بالصورة بأسلوب TrendAB وبسرعة المتاجر العالمية:
   من المعرض فقط (بلا كاميرا وبلا capture)، ثم مربع تحديد/قص قابل للسحب
   وتغيير الحجم من الزوايا والحواف أو برسم منطقة جديدة على الصورة،
   والبحث يكون بالمنطقة المحددة وحدها فتكون النتائج أدق.
   بصمات منتجات مجهّزة بالخمول ومحفوظة على الجهاز، والووركر الذكي
   بالتوازي على الصورة المقصوصة نفسها لا بوابة انتظار. */
let visualSource=null; /* {img,iw,ih} الصورة المفكوكة، تبقى لإعادة البحث بعد تعديل المربع */
const VISUAL_DEFAULT_CROP=()=>({x:.11,y:.09,w:.78,h:.82});
const clampCrop=c=>{const w=Math.min(1,Math.max(.14,c.w)),h=Math.min(1,Math.max(.14,c.h));
 return{x:Math.min(1-w,Math.max(0,c.x)),y:Math.min(1-h,Math.max(0,c.y)),w,h}};
const cropStyle=c=>`left:${(c.x*100).toFixed(2)}%;top:${(c.y*100).toFixed(2)}%;width:${(c.w*100).toFixed(2)}%;height:${(c.h*100).toFixed(2)}%`;
/* الصورة الطويلة (لقطة شاشة مثلًا) تُعرض بعرض كامل بنسبة 4/5 وcover،
   فلا أعمدة رمادية ولا إطار ضيق؛ المربع يبقى بإحداثيات الصورة الأصلية
   ويُحوَّل للعرض هنا فقط، والبحث يقص من الأصل نفسه. */
const visualView=ar=>{if(!ar||ar>=.8)return{x:0,y:0,w:1,h:1};const h=ar/.8;return{x:0,y:(1-h)*.32,w:1,h}};
const srcToDisp=(c,ar)=>{const v=visualView(ar);return clampCrop({x:(c.x-v.x)/v.w,y:(c.y-v.y)/v.h,w:c.w/v.w,h:c.h/v.h})};
const dispToSrc=(d,ar)=>{const v=visualView(ar);return clampCrop({x:v.x+d.x*v.w,y:v.y+d.y*v.h,w:d.w*v.w,h:d.h*v.h})};
/* تعتيم ما خارج المنطقة بأربع شرائح، أوضح من ظل ضخم قد تقصّه بعض المتصفحات */
const cropShadeHtml=c=>{const x=c.x*100,y=c.y*100,w=c.w*100,h=c.h*100;
 return`<i class="crop-shade" data-shade="t" style="left:0;top:0;width:100%;height:${y}%"></i>
 <i class="crop-shade" data-shade="b" style="left:0;top:${y+h}%;width:100%;height:${100-y-h}%"></i>
 <i class="crop-shade" data-shade="l" style="left:0;top:${y}%;width:${x}%;height:${h}%"></i>
 <i class="crop-shade" data-shade="r" style="left:${x+w}%;top:${y}%;width:${100-x-w}%;height:${h}%"></i>`};
function visualSorted(ranked){const v=state.visual,l=[...ranked];
 if(v.sort==='low')l.sort((a,b)=>(priceOf(a.p).cur||Infinity)-(priceOf(b.p).cur||Infinity)||a.d-b.d);
 else if(v.sort==='high')l.sort((a,b)=>(priceOf(b.p).cur||0)-(priceOf(a.p).cur||0)||a.d-b.d);
 else l.sort((a,b)=>a.d-b.d);
 return l}
function setVisualRanked(ranked){const v=state.visual;v.ranked=ranked;
 v.results=visualSorted(ranked);v.sim={};
 ranked.forEach(x=>v.sim[x.p.id]=x.ai&&x.d<=.45?'ai':
  Math.max(1,Math.min(99,Math.round((1-x.d)*100))))}
function visualResultsHtml(){const v=state.visual;
 if(v.results&&v.results.length){const enter=!v.busy&&v._enterSeq!==v.seq;
  if(enter)v._enterSeq=v.seq;
  return`<div class="grid${enter?' enter':''}">${v.results.map((x,i)=>{
  return`<div class="visual-card" data-vid="${esc(x.p.id)}" style="animation-delay:${Math.min(i*28,280)}ms">${cardHtml(x.p,x)}</div>`}).join('')}</div>`}
 if(v.busy)return`<div class="grid visual-skel" aria-hidden="true">${'<div class="skel-card"><i></i><b></b><span></span></div>'.repeat(6)}</div>`;
 if(v.phase==='results'&&v.results)return'<div class="empty">'+(v.note?'تعذّر إكمال البحث بهذه الصورة. اضغط «إعادة المحاولة» أو جرّب صورة أوضح.':'لا نتائج قريبة بما يكفي. جرّب صورة أوضح أو أرسلها للإدارة وسنساعدك.')+'</div>';
 return''}
const visualSortHtml=()=>{const v=state.visual;
 if(!(v.results&&v.results.length))return'';
 return`<div class="visual-sort" role="group" aria-label="فرز النتائج">${[['best','الأفضل مطابقة'],['low','السعر: الأقل'],['high','السعر: الأعلى']]
  .map(([k,t])=>`<button data-act="visual-sort" data-v="${k}" class="${v.sort===k?'on':''}" aria-pressed="${v.sort===k}">${t}</button>`).join('')}</div>`};
/* مربعات مقسّمة فوق الصورة مثل AliExpress: نكشف القطع البارزة محليًا من
   حدّة الحواف وتشبّع اللون، ونعرضها مربعات مصغّرة فوق الصورة وإطارات
   خفيفة عليها؛ لمسة واحدة تنقل المربع إليها وتبحث فورًا. */
/* التقسيمات الحقيقية تأتي من Gemini عبر الووركر فقط (قطع بأسمائها).
   محليًا لا نخترع مربعات هندسية («جهة اليمين»...) لأنها تظهر عملاقة
   متداخلة وتخدع الزبون؛ نعرض القطعة الرئيسية وكل الصورة فقط حتى
   تصل مناطق الذكاء الحقيقية فتستبدلهما بصمت. */
function detectVisualRegions(img){return[]}
const regionThumbStyle=(url,r)=>{const px=r.w>=1?0:(r.x/(1-r.w)*100),
  py=r.h>=1?0:(r.y/(1-r.h)*100);
 return`background-image:url(&quot;${esc(url)}&quot;);background-size:${(100/r.w).toFixed(1)}% ${(100/r.h).toFixed(1)}%;background-position:${px.toFixed(1)}% ${py.toFixed(1)}%`};
function visualRegionsHtml(){const v=state.visual;
 if(!v.url||!(v.regions||[]).some(r=>r.ai))return'';
 return`<div class="visual-regions"><div class="visual-regions-head">
  <b>${v.regions.some(r=>r.ai)?'قطع مكتشفة بالصورة':'منطقة البحث'}</b><span>${v.regions.some(r=>r.ai)?'المس قطعة للبحث عنها فورًا':'حرّك المربع فوق القطعة'}</span></div>
  <div class="visual-region-strip" role="group" aria-label="مناطق مقسمة من الصورة">
  ${v.regions.map((r,i)=>`<button class="visual-region${i===v.regionIdx?' on':''}"
    data-act="visual-region" data-i="${i}" aria-pressed="${i===v.regionIdx}"
    aria-label="بحث عن ${esc(r.label)}">
    <span class="visual-region-thumb" style="${regionThumbStyle(v.url,r)}"><i>${i+1}</i></span>
    <small>${esc(r.label)}</small></button>`).join('')}</div></div>`}
/* مربع تحديد واحد رفيع فقط فوق الصورة: القطع الحقيقية تظهر بأسمائها
   في الشريط أسفلها، بلا مربعات مرقّمة إضافية فوق الصورة */
const visualRegionBoxesHtml=()=>'';
function paintRegionActive(){const v=state.visual;
 $$('.visual-region').forEach((b,i)=>{const on=i===v.regionIdx;
  b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 const stage=$('[data-visual-stage]');
 if(stage){stage.querySelectorAll('[data-region-box]').forEach(n=>n.remove());
  const box=stage.querySelector('[data-crop-box]');
  if(box)box.insertAdjacentHTML('beforebegin',visualRegionBoxesHtml())}}
let cropAnimTimer=null;
function animateCropTo(c){const box=$('[data-crop-box]');
 state.visual.crop=clampCrop(c);
 if(box&&!reducedMotion()){box.classList.add('anim');
  clearTimeout(cropAnimTimer);
  cropAnimTimer=setTimeout(()=>box.classList.remove('anim'),320)}
 requestAnimationFrame(paintCropBox)}
function selectVisualRegion(i){const v=state.visual,r=(v.regions||[])[i];
 if(!r)return;v.regionIdx=i;paintRegionActive();animateCropTo(r);
 startVisualSearch()}
let visualAutoTimer=null;
const scheduleVisualAutoSearch=()=>{clearTimeout(visualAutoTimer);
 visualAutoTimer=setTimeout(()=>{if(state.route.name==='visual'&&visualSource)startVisualSearch()},160)};
function visualHtml(){const v=state.visual,c=v.crop||VISUAL_DEFAULT_CROP();
 return shell(`<div class="visual-head">${pageHead('بحث بالصورة')}</div>
 <div class="visual-panel">${v.url?`
  <div class="visual-stage${v.busy?' busy':''}${v.ar&&v.ar<.8?' tall':''}" data-visual-stage style="--ar:${(v.ar||1).toFixed(4)}">
   <img class="visual-preview" src="${esc(v.url)}" alt="الصورة المختارة من المعرض" draggable="false">
   ${visualRegionBoxesHtml()}
   <div class="crop-box" data-crop-box tabindex="0" role="slider" aria-label="مربع تحديد منطقة البحث: اسحبه أو غيّر حجمه من الزوايا والحواف" style="${cropStyle(srcToDisp(c,v.ar))}">
    ${v.busy?'<span class="visual-scan" aria-hidden="true"></span>':''}
    ${['nw','n','ne','e','se','s','sw','w'].map(h=>`<i class="crop-h ${h}" data-crop-handle="${h}" aria-hidden="true"></i>`).join('')}
   </div>
   <label class="visual-change" aria-label="تغيير الصورة" title="تغيير الصورة">${I.gallery}<input type="file" accept="image/*" hidden data-photo-input></label>
   <div class="visual-status" ${v.busy?'':'hidden'}><p class="sync-status">${esc(v.progress||'جارٍ البحث…')}</p>
    <span class="visual-bar"><i style="width:${Math.max(4,Math.min(100,v.pct||4))}%"></i></span></div>
  </div>
  ${visualRegionsHtml()}
`
  :`<div class="empty visual-empty"><span class="visual-empty-ico">${I.gallery}</span><div class="big">اختر صورة موديل</div><span>من معرض جهازك، وحدّد القطعة بالمربع</span>
   <label class="btn visual-pick">اختر من المعرض<input type="file" accept="image/*" hidden data-photo-input></label></div>
  <div class="visual-status" hidden><p class="sync-status"></p><span class="visual-bar"><i></i></span></div>`}
 </div>
 <section class="visual-results-sec"><div class="sec-head"><h2>الأقرب لصورتك</h2>
  <span class="visual-count">${v.results&&v.results.length?v.results.length+' نتيجة':''}</span></div>
  <div data-visual-note>${visualNoteHtml()}</div>
  <div data-visual-sort>${visualSortHtml()}</div>
  <div id="visual-results">${visualResultsHtml()}</div></section>`,'home')}
function paintVisual(seq){if(seq!==state.visual.seq||state.route.name!=='visual')return;
 const v=state.visual,st=$('.visual-status'),bar=$('.visual-bar i'),tx=$('.visual-status .sync-status'),
  box=$('#visual-results'),cnt=$('.visual-count'),sortBox=$('[data-visual-sort]');
 if(st)st.hidden=!v.busy;if(tx)tx.textContent=v.progress||'';
 const head=$('.visual-simple-copy b'),sub=$('.visual-simple-copy span');
 if(head)head.textContent=v.busy?'جارٍ البحث…':'الأقرب لصورتك';
 if(sub)sub.textContent=v.busy?(v.progress||'نطابق صورتك مع منتجات المتجر'):'غيّر الصورة متى شئت';
 if(bar)bar.style.width=Math.max(4,Math.min(100,v.pct||4))+'%';
 if(cnt)cnt.textContent=v.results&&v.results.length?v.results.length+' نتيجة':'';
 const noteBox=$('[data-visual-note]');
 if(noteBox&&noteBox.dataset.k!==String(v.note||'')+':'+v.busy){noteBox.dataset.k=String(v.note||'')+':'+v.busy;noteBox.innerHTML=visualNoteHtml()}
 if(sortBox&&sortBox.dataset.k!==(v.sort+':'+(v.results?.length||0))){
  sortBox.dataset.k=v.sort+':'+(v.results?.length||0);sortBox.innerHTML=visualSortHtml()}
 if(box){const key=(v.results||[]).map(x=>x.p.id+':'+(x.color||'')+':'+(v.sim?.[x.p.id]||'')).join(',')+'|'+v.sort+'|'+v.busy+'|'+v.phase+'|'+(v.note||'');
  if(box.dataset.paintKey!==key){box.dataset.paintKey=key;
   box.innerHTML=visualResultsHtml();observeImgs(box)}}}
/* تحديث واجهة البحث بلا إعادة رسم الصفحة: لا رمشة صورة ولا قفزة تمرير */
function paintVisualChrome(){const v=state.visual;
 const stage=$('[data-visual-stage]');if(stage)stage.classList.toggle('busy',!!v.busy);
 const go=$('[data-act="visual-search"]');
 if(go){go.disabled=!!v.busy;
  go.textContent=v.busy?'جارٍ البحث بالمنطقة…':v.phase==='results'?'ابحث بهذه المنطقة من جديد':'ابحث بالمنطقة المحددة'}
 const full=$('[data-act="visual-full"]');if(full)full.disabled=!!v.busy;
 const admin=$('[data-visual-admin]');
 if(admin)admin.hidden=!!v.busy||v.phase!=='results';
 const box=$('[data-crop-box]');
 if(box){const scan=box.querySelector('.visual-scan');
  if(v.busy&&!scan)box.insertAdjacentHTML('beforeend','<span class="visual-scan" aria-hidden="true"></span>');
  if(!v.busy&&scan)scan.remove()}}
/* بصمات متعددة المناطق لكل منتج: مركز، صورة كاملة، علوي، سفلي، أيمن، أيسر.
   المنطقة المقصوصة من صورة الزبون تُقارن بأقرب منطقة بالمنتج، فلا تضيع
   المطابقة إذا كانت القطعة أعلى الصورة أو بجانب الموديل. */
const VISUAL_SIG_KEY='td_visual_sigs_v4';
const sigCache=new Map();let sigStoreLoaded=false,sigSaveTimer=null;
/* كل صور المنتج: الرئيسية + المعرض + صورة كل لون، واللون يفوز عند تكرار الرابط */
function productImageEntries(p){const bySrc=new Map();
 const add=(src,color)=>{if(!src||typeof src!=='string')return;
  const old=bySrc.get(src);
  if(!old||(color&&!old.color))bySrc.set(src,{src,color:color||''})};
 add(p.image,'');(p.images||[]).forEach(im=>add(im,''));
 for(const[c,im]of Object.entries(p.colorImages||{}))add(im,c);
 return[...bySrc.values()]}
const sigStampOf=p=>String(p.updatedAt||0)+':'+imgHash(productImageEntries(p).map(e=>e.src+'|'+e.color).join(','));
function loadSigStore(){if(sigStoreLoaded)return;sigStoreLoaded=true;
 try{localStorage.removeItem('td_visual_sigs_v3')}catch(e){}
 try{const raw=JSON.parse(localStorage.getItem(VISUAL_SIG_KEY)||'{}');
  for(const[id,row]of Object.entries(raw||{}))
   if(row&&Array.isArray(row.e)&&row.e.length)
    sigCache.set(String(id),{u:row.u||'',entries:row.e.map(e=>({src:e.s||'',color:e.c||'',
     sigs:(e.g||[]).map(unpackSigB64)}))})}catch(e){}}
function saveSigStore(){clearTimeout(sigSaveTimer);sigSaveTimer=setTimeout(()=>{
 try{const out={};for(const[id,row]of sigCache)out[id]={u:row.u,
   e:row.entries.map(e=>({s:e.src,c:e.color,g:e.sigs.map(packSigB64)}))};
  localStorage.setItem(VISUAL_SIG_KEY,JSON.stringify(out))}catch(e){}},600)}
const packSig=s=>[...s.hist,...s.grid,...s.edge].map(x=>Math.round(Math.max(0,Math.min(1,x))*255));
const packSigB64=s=>btoa(String.fromCharCode(...packSig(s)));
const unpackSigB64=b=>{try{const bin=atob(b),a=[...bin].map(ch=>ch.charCodeAt(0)/255);
 return{hist:a.slice(0,28),grid:a.slice(28,76),edge:a.slice(76,84)}}catch(e){
 return{hist:new Array(28).fill(0),grid:new Array(48).fill(0),edge:new Array(8).fill(0)}}};
function imageSig(img,rect){const S=40,c=document.createElement('canvas');c.width=c.height=S;
 const x=c.getContext('2d',{willReadFrequently:true});
 const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height;
 let sx,sy,sw,sh;
 if(rect){sx=rect.x*iw;sy=rect.y*ih;sw=Math.max(1,rect.w*iw);sh=Math.max(1,rect.h*ih)}
 else{const side=Math.min(iw,ih)*.92;sx=(iw-side)/2;sy=(ih-side)/2;sw=sh=side}
 x.drawImage(img,sx,sy,sw,sh,0,0,S,S);
 const d=x.getImageData(0,0,S,S).data,hist=new Array(28).fill(0),
  grid=new Array(48).fill(0),cnt=new Array(16).fill(0),edge=new Array(8).fill(0),
  gray=new Float32Array(S*S);
 for(let i=0;i<S;i++)for(let j=0;j<S;j++){const k=4*(i*S+j),r=d[k],g=d[k+1],b=d[k+2],
   mx=Math.max(r,g,b),mn=Math.min(r,g,b);gray[i*S+j]=(r+g+b)/765;
  const cell=Math.min(3,Math.floor(i/10))*4+Math.min(3,Math.floor(j/10));cnt[cell]++;
  grid[cell*3]+=r/255;grid[cell*3+1]+=g/255;grid[cell*3+2]+=b/255;
  if(mx-mn<18)hist[20+Math.min(7,Math.floor(mx/32))]++;
  else{let hue=mx===r?((g-b)/(mx-mn))%6:mx===g?(b-r)/(mx-mn)+2:(r-g)/(mx-mn)+4;
   hue=(hue*60+360)%360;hist[Math.floor(hue/18)%20]++}}
 for(let i=1;i<S-1;i++)for(let j=1;j<S-1;j++){
  const gx=gray[i*S+j+1]-gray[i*S+j-1],gy=gray[(i+1)*S+j]-gray[(i-1)*S+j],
   mag=Math.hypot(gx,gy);if(mag<.04)continue;
  const ang=(Math.atan2(gy,gx)+Math.PI)%Math.PI;
  edge[Math.min(7,Math.floor(ang/(Math.PI/8)))]+=mag}
 const es=edge.reduce((a,b)=>a+b,0)||1;
 for(let i=0;i<16;i++)for(let j=0;j<3;j++)grid[i*3+j]/=(cnt[i]||1);
 return{hist:hist.map(v=>v/(S*S)),grid,edge:edge.map(v=>v/es)}}
const sigDist=(a,b)=>{let h=0,g=0,e=0;
 for(let i=0;i<28;i++)h+=Math.abs(a.hist[i]-b.hist[i]);
 for(let i=0;i<48;i++)g+=(a.grid[i]-b.grid[i])**2;
 for(let i=0;i<8;i++)e+=Math.abs(a.edge[i]-b.edge[i]);
 return .42*Math.min(1,h/2)+.38*Math.min(1,Math.sqrt(g/48)*1.6)+.20*Math.min(1,e/2)};
/* عقوبة صغيرة للمناطق غير المركزية حتى لا تتفوق مصادفة لونية على المطابقة الحقيقية */
const VISUAL_REGION_PENALTY=[0,.035,.025,.025,.025,.025];
const visualDist=(target,sigs)=>Math.min(...sigs.map((s,i)=>sigDist(target,s)+(VISUAL_REGION_PENALTY[i]||.03)));
const productRegions=()=>[{x:.04,y:.04,w:.92,h:.92,center:true},{x:0,y:0,w:1,h:1},
 {x:.08,y:0,w:.84,h:.58},{x:.08,y:.42,w:.84,h:.58},
 {x:0,y:.08,w:.58,h:.84},{x:.42,y:.08,w:.58,h:.84}];
const sigInflight=new Map();
async function productSigs(p){loadSigStore();
 const hit=sigCache.get(String(p.id));
 if(hit&&hit.u===sigStampOf(p))return hit.entries;
 const flying=sigInflight.get(String(p.id));if(flying)return flying;
 const job=productSigsFetch(p);sigInflight.set(String(p.id),job);
 try{return await job}finally{sigInflight.delete(String(p.id))}}
function sigImageLoad(raw){
 /* بصمة صغيرة 80px: wsrv أولًا (CORS للكانفس) والأصل بالتوازي عند التعثر */
 const cands=raw.startsWith('data:')?[{url:raw,stall:3000}]
  :[{url:'https://wsrv.nl/?url='+encodeURIComponent(raw.replace(/^https?:\/\//,''))+'&w=80&output=webp&q=70',hedge:1100,stall:5000},
    {url:raw.replace(/^http:\/\//i,'https://'),stall:6000}];
 return new Promise(res=>{
  raceImg(cands,url=>{const im=new Image();im.crossOrigin='anonymous';
   im.onload=()=>res(im);im.onerror=()=>res(null);im.src=url},
  ()=>res(null),true)})}
async function productSigsFetch(p){
 const entries=productImageEntries(p);if(!entries.length)return null;
 const out=[];
 for(const e of entries){
  const im=await sigImageLoad(e.src);
  if(!im)continue;
  try{out.push({src:e.src,color:e.color,
   sigs:productRegions().map(r=>r.center?imageSig(im):imageSig(im,r))})}catch(err){}}
 if(out.length){sigCache.set(String(p.id),{u:sigStampOf(p),entries:out});saveSigStore()}
 return out.length?out:null}
/* تجهيز بصمات المنتجات بالخمول فقط، فلا تنافس أول شاشة ولا تحرق نت ضعيف */
let visualPrewarmTimer=null,visualPrewarmGen=0;
async function decodePhoto(file){
 if('createImageBitmap'in window){
  try{return await createImageBitmap(file,{resizeWidth:1024,resizeQuality:'medium'})}catch(e){}
  try{return await createImageBitmap(file)}catch(e){}}
 const url=URL.createObjectURL(file);
 try{return await new Promise((res,rej)=>{const i=new Image();
   i.onload=()=>res(i);i.onerror=rej;i.src=url})}
 finally{setTimeout(()=>URL.revokeObjectURL(url),4000)}}
/* الصورة المقصوصة نفسها: للووركر الذكي ولإرسالها للإدارة عند طلب التوفير */
function cropDataUrl(max=512,quality=.8){if(!visualSource)return'';
 const{img,iw,ih}=visualSource,c=clampCrop(state.visual.crop||VISUAL_DEFAULT_CROP());
 const sw=Math.max(1,c.w*iw),sh=Math.max(1,c.h*ih),scale=Math.min(1,max/Math.max(sw,sh));
 const cv=document.createElement('canvas');
 cv.width=Math.max(1,Math.round(sw*scale));cv.height=Math.max(1,Math.round(sh*scale));
 cv.getContext('2d').drawImage(img,c.x*iw,c.y*ih,sw,sh,0,0,cv.width,cv.height);
 return cv.toDataURL('image/jpeg',quality)}
/* قصّ حواف لقطة الشاشة تلقائيًا: أشرطة واجهة وفراغات بيضاء حول المنتج
   لا تظهر إطارات حول الصورة ولا تدخل البحث. صف/عمود شبه موحّد اللون
   من الحافة يُقصّ، ويتوقف عند أول محتوى حقيقي، بحدود أمان صارمة. */
async function trimPhoto(img,iw,ih){
 try{
  const sw=Math.min(220,iw),sh=Math.max(1,Math.round(sw*ih/iw));
  const cv=document.createElement('canvas');cv.width=sw;cv.height=sh;
  const cx=cv.getContext('2d',{willReadFrequently:true});cx.drawImage(img,0,0,sw,sh);
  const d=cx.getImageData(0,0,sw,sh).data;
  let t=0,b=sh-1,l=0,r=sw-1;
  const lineVar=(fixed,horiz)=>{const a=horiz?l:t,z=horiz?r:b;let sr=0,sg=0,sb=0;
   for(let i=a;i<=z;i++){const o=((horiz?fixed*sw+i:i*sw+fixed))*4;sr+=d[o];sg+=d[o+1];sb+=d[o+2]}
   const n=z-a+1;sr/=n;sg/=n;sb/=n;let v=0;
   for(let i=a;i<=z;i++){const o=((horiz?fixed*sw+i:i*sw+fixed))*4;
    v+=Math.abs(d[o]-sr)+Math.abs(d[o+1]-sg)+Math.abs(d[o+2]-sb)}
   return v/n};
  const flat=(fixed,horiz)=>lineVar(fixed,horiz)<14;
  for(let pass=0;pass<2;pass++){
   while(t<sh*.45&&flat(t,true))t++;
   while(b>sh*.55&&flat(b,true))b--;
   while(l<sw*.4&&flat(l,false))l++;
   while(r>sw*.6&&flat(r,false))r--}
  if(b-t<sh*.35||r-l<sw*.4||(t<3&&b>sh-4&&l<3&&r>sw-4))return null;
  const padX=Math.round(sw*.015),padY=Math.round(sh*.015);
  l=Math.max(0,l-padX);r=Math.min(sw-1,r+padX);t=Math.max(0,t-padY);b=Math.min(sh-1,b+padY);
  const sx=l/sw*iw,sy=t/sh*ih,ww=(r-l+1)/sw*iw,hh=(b-t+1)/sh*ih;
  const out=document.createElement('canvas');
  out.width=Math.max(1,Math.round(ww));out.height=Math.max(1,Math.round(hh));
  out.getContext('2d').drawImage(img,sx,sy,ww,hh,0,0,out.width,out.height);
  const blob=await new Promise(res=>out.toBlob(res,'image/jpeg',.88));
  if(!blob)return null;
  const bmp=await createImageBitmap(blob);
  return{img:bmp,iw:out.width,ih:out.height,blob};
 }catch(e){return null}}
/* اختيار من المعرض فقط: لا بحث فوري، أولًا مربع التحديد ليضبطه الزبون على القطعة */
async function runVisual(file){try{
 const seq=(state.visual.seq||0)+1;
 let img=await decodePhoto(file);
 let iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height;
 if(!iw||!ih)throw new Error('bad-image');
 const trimmed=await trimPhoto(img,iw,ih);
 if(trimmed){img=trimmed.img;iw=trimmed.iw;ih=trimmed.ih}
 if(state.visual.objUrl)URL.revokeObjectURL(state.visual.objUrl);
 const objUrl=URL.createObjectURL(trimmed?trimmed.blob:file);
 visualSource={img,iw,ih};
 const regions=detectVisualRegions(img);
 state.visual={...state.visual,url:objUrl,objUrl,results:null,ranked:[],sim:{},
  busy:false,progress:'',pct:0,seq,phase:'results',regions,regionIdx:0,sort:'best',
  crop:dispToSrc({x:.07,y:.06,w:.86,h:.88},iw/ih),ar:iw/ih};
 if(state.route.name==='visual')render();else navigate('#/visual');
 /* مثل AliExpress: النتائج تبدأ فورًا للقطعة الرئيسية، والتعديل يجدّدها */
 startVisualSearch();
 }catch(e){toast('تعذّر قراءة الصورة؛ جرّب صورة أخرى من المعرض')}}
async function startVisualSearch(force=false){if(!visualSource)return;
 try{await startVisualSearchInner(force)}
 catch(e){state.visual={...state.visual,busy:false,progress:'',pct:100,phase:'results',
   note:state.visual.results&&state.visual.results.length?'degraded':'failed'};
  paintVisualChrome();paintVisual(state.visual.seq)}}
/* مهلة موحدة واحدة لبحث الصورة من الموقع: الووركر والانتظار والدوران
   كلها تنتهي عندها، فلا مربع يبحث للأبد ولا مهلتان متضاربتان. */
const VISUAL_DEADLINE_MS=15000;
const VISUAL_RESULT_KEY='td_visual_result_v1';
let visualAbort=null;
function visualCacheKey(crop){
 try{const{img,iw,ih}=visualSource;const cv=document.createElement('canvas');
  cv.width=cv.height=32;const cx=cv.getContext('2d',{willReadFrequently:true});
  cx.drawImage(img,crop.x*iw,crop.y*ih,Math.max(1,crop.w*iw),Math.max(1,crop.h*ih),0,0,32,32);
  const d=cx.getImageData(0,0,32,32).data;let h1=5381,h2=52711;
  for(let i=0;i<d.length;i+=4){const q=((d[i]>>4)<<8)|((d[i+1]>>4)<<4)|(d[i+2]>>4);
   h1=((h1*33)^q)>>>0;h2=((h2*31)+q)>>>0}
  const catStamp=state.products.length+':'+state.products.reduce((m,p)=>Math.max(m,+p.updatedAt||0),0);
  const cr=[crop.x,crop.y,crop.w,crop.h].map(v=>Math.round(v*50)).join('-');
  return h1.toString(36)+h2.toString(36)+':'+cr+':'+imgHash(catStamp)}catch(e){return''}}
function visualCacheGet(key){
 if(!key)return null;
 try{const all=JSON.parse(localStorage.getItem(VISUAL_RESULT_KEY)||'{}');
  const row=all&&all[key];
  if(!row||!Array.isArray(row.items)||Date.now()-(+row.ts||0)>7*864e5)return null;
  const items=row.items.map(x=>{const p=state.byId.get(String(x.id));
   return p?{p,d:+x.d||.3,color:String(x.color||''),src:x.src||p.image,ai:!!x.ai}:null}).filter(Boolean);
  return items.length?{items,note:row.note||'',regions:Array.isArray(row.regions)?row.regions:[]}:null
 }catch(e){return null}}
function visualCacheSet(key,ranked,note,regions){
 if(!key||!ranked||!ranked.length)return;
 try{let all={};try{all=JSON.parse(localStorage.getItem(VISUAL_RESULT_KEY)||'{}')||{}}catch(e){}
  all[key]={ts:Date.now(),note:note||'',
   items:ranked.slice(0,12).map(x=>({id:String(x.p.id),d:x.d,color:x.color||'',src:x.src||'',ai:!!x.ai})),
   regions:(regions||[]).filter(r=>r&&r.ai).slice(0,4)};
  const keys=Object.keys(all).sort((a,b)=>(all[a].ts||0)-(all[b].ts||0));
  while(keys.length>30)delete all[keys.shift()];
  localStorage.setItem(VISUAL_RESULT_KEY,JSON.stringify(all))}catch(e){}}
const visualNoteHtml=()=>{const v=state.visual;
 if(v.busy||!v.note)return'';
 return`<div class="visual-note" role="status"><span>${v.note==='failed'
  ?'تعذّر إكمال البحث الذكي، وهذه أقرب النتائج المتاحة.'
  :'تعذّر التحسين الذكي هذه المرة، وهذه أقرب النتائج.'}</span><button type="button" data-act="visual-retry">إعادة المحاولة</button></div>`};
async function startVisualSearchInner(force=false){
 const seq=(state.visual.seq||0)+1,t0=performance.now();
 const crop=clampCrop(state.visual.crop||VISUAL_DEFAULT_CROP());
 if(visualAbort){try{visualAbort.abort()}catch(e){}}
 const abortCtl=('AbortController'in window)?new AbortController():null;
 visualAbort=abortCtl;
 state.visual={...state.visual,busy:true,progress:'جارٍ البحث…',pct:6,seq,
  phase:'results',crop,note:'',fromCache:false};
 paintVisualChrome();paintVisual(seq);
 const{img}=visualSource;
 /* نفس الصورة ونفس المربع = نفس النتيجة فورًا من الكاش، بلا ووركر
    وبلا إعادة بصمات، فلا «مرة صح ومرة لا» عند التكرار */
 const cacheKey=visualCacheKey(crop);
 if(!force){
  const hit=visualCacheGet(cacheKey);
  if(hit){state.visual.busy=false;state.visual.progress='';state.visual.pct=100;
   state.visual.note=hit.note;state.visual.fromCache=true;
   if(hit.regions.length){state.visual.regions=[...hit.regions,{x:0,y:0,w:1,h:1,label:'كل الصورة'}];
    state.visual.regionIdx=-1}
   setVisualRanked(hit.items);
   paintVisualChrome();paintVisual(seq);
   const strip=$('.visual-regions');
   if(strip&&hit.regions.length)strip.outerHTML=visualRegionsHtml();
   else if(hit.regions.length&&state.route.name==='visual')render();
   state.visual.elapsedMs=Math.round(performance.now()-t0);return}}
 const small=cropDataUrl(384,.72),
  targets=[imageSig(img,crop),imageSig(img,{x:0,y:0,w:1,h:1}),imageSig(img)];
 const distTo=sigs=>Math.min(...targets.map(tg=>visualDist(tg,sigs)));
 const pool=state.products.filter(p=>productImageEntries(p).length);
 const scored=new Map();
 let localDone=false,workerDone=false,workerFailed=false,paintAt=0;
 let workerItems=null,finalized=false;
 const localClose=()=>{
  const rankedAll=[...scored.values()].sort((a,b)=>a.d-b.d||String(a.p.id).localeCompare(String(b.p.id)));
  let close=rankedAll.filter(x=>x.d<.42);
  if(!close.length&&rankedAll.length&&rankedAll[0].d<.52)
   close=rankedAll.filter(x=>x.d<=rankedAll[0].d+.10);
  return close.slice(0,12)};
 /* دمج ثابت بلا مسح أبدًا: نتائج الووركر تتقدّم بترتيبها، والمحلي القريب
    يبقى ويملأ بعدها حتى 12، وكسر التعادل بمسافة المحلي ثم المعرّف —
    نفس المدخلات تعطي نفس الترتيب كل مرة. لون/صورة الووركر يفوزان
    للمنتج المشترك، ومسافته المحلية تبقى للفرز بالسعر. */
 const mergedRanked=()=>{
  if(!workerItems||!workerItems.length)return localClose();
  const byId=new Map();
  workerItems.slice(0,8).forEach((m,i)=>{
   const old=scored.get(String(m.p.id));
   byId.set(String(m.p.id),{p:m.p,color:m.color||(old?old.color:''),
    src:m.src||(old?old.src:m.p.image),ai:true,
    d:old?.08+i*.035+Math.min(old.d,1)*.25:.16+i*.035})});
  for(const x of localClose()){
   if(byId.has(String(x.p.id)))continue;
   byId.set(String(x.p.id),{...x,d:.30+Math.min(x.d,1)*.6})}
  return[...byId.values()]
   .sort((a,b)=>a.d-b.d||String(a.p.id).localeCompare(String(b.p.id))).slice(0,12)};
 const publish=(forcePaint=false)=>{
  if(seq!==state.visual.seq)return;
  setVisualRanked(mergedRanked());
  const now=performance.now();
  if(forcePaint||now-paintAt>90){paintAt=now;paintVisual(seq)}};
 const finalize=()=>{
  if(finalized||seq!==state.visual.seq)return;
  if(!localDone||!workerDone)return;
  finalized=true;
  state.visual.busy=false;state.visual.progress='';state.visual.pct=100;
  state.visual.note=workerFailed
   ?(state.visual.results&&state.visual.results.length?'degraded':'failed'):'';
  publish(true);
  visualCacheSet(cacheKey,state.visual.ranked,state.visual.note,state.visual.regions);
  paintVisualChrome();paintVisual(seq);
  state.visual.elapsedMs=Math.round(performance.now()-t0)};
 /* حارس أخير: الدوران لا يعيش بعد المهلة الموحدة مهما علق جلب بصمة؛
    المحلي يكمل بالخلفية ويحدّث النتائج بصمت دون إعادة الدوران */
 const watchdog=setTimeout(()=>{
  if(seq!==state.visual.seq||finalized)return;
  if(!workerDone){workerDone=true;workerFailed=true;
   if(abortCtl){try{abortCtl.abort()}catch(e){}}}
  if(!localDone){state.visual.busy=false;state.visual.progress='';
   state.visual.note=state.visual.results&&state.visual.results.length?'degraded':'failed';
   publish(true);paintVisualChrome();paintVisual(seq)}
  finalize()},VISUAL_DEADLINE_MS+1000);
 const workerJob=(async()=>{try{
   const d=await fetchJson(aiBase(),{method:'POST',
    headers:{'Content-Type':'application/json'},
    signal:abortCtl?abortCtl.signal:undefined,
    body:JSON.stringify({visualSearch:true,skipRegions:false,imageBase64:small,
     imageMime:'image/jpeg',
     catalog:state.products.filter(p=>p.inStock!==false).slice(0,250).map(p=>({id:p.id,name:p.name,
      category:p.category,sub:p.subCategory,colors:colorsOf(p)}))})},VISUAL_DEADLINE_MS);
   if(seq!==state.visual.seq)return;
   const matches=(Array.isArray(d.matches)?d.matches:[])
    .map(m=>{const p=m&&state.byId.get(String(m.id));return p?{p,
     color:String(m.color||''),src:m.image||p.image,ai:true}:null}).filter(Boolean);
   const fromIds=matches.length?[]:(Array.isArray(d.productIds)?d.productIds:[])
    .map(id=>state.byId.get(String(id))).filter(Boolean)
    .map(p=>({p,color:'',src:p.image,ai:true}));
   workerItems=matches.length?matches:fromIds;
   if(Array.isArray(d.regions)&&d.regions.length&&state.route.name==='visual'){
    const aiRegs=d.regions.map(rg=>{const b=rg&&rg.box_2d;
     if(!Array.isArray(b)||b.length!==4)return null;
     return {...clampCrop({x:crop.x+(b[1]/1000)*crop.w,y:crop.y+(b[0]/1000)*crop.h,
       w:((b[3]-b[1])/1000)*crop.w,h:((b[2]-b[0])/1000)*crop.h}),
       label:String(rg.label||'قطعة').slice(0,40),ai:true}}).filter(r=>r&&r.w>=.06&&r.h>=.06&&r.w*r.h<=.85)
       .filter((r,i,a)=>a.findIndex(q=>{const x1=Math.max(r.x,q.x),y1=Math.max(r.y,q.y),
        x2=Math.min(r.x+r.w,q.x+q.w),y2=Math.min(r.y+r.h,q.y+q.h);
        if(x2<=x1||y2<=y1)return false;const inter=(x2-x1)*(y2-y1);
        return inter/(r.w*r.h+q.w*q.h-inter)>.6})===i).slice(0,4);
    if(aiRegs.length){state.visual.regions=[...aiRegs,{x:0,y:0,w:1,h:1,label:'كل الصورة'}];
     state.visual.regionIdx=-1;
     const strip=$('.visual-regions');
     if(strip)strip.outerHTML=visualRegionsHtml();
     paintRegionActive()}}
   publish(true);
  }catch(e){if(seq===state.visual.seq)workerFailed=true}
  finally{workerDone=true;
   if(seq===state.visual.seq){publish(true);finalize()}}})();
 loadSigStore();let done=0;
 const bestEntry=(p,entries)=>{let best=null;
  for(const e of entries||[]){const d=distTo(e.sigs);
   if(!best||d<best.d)best={p,d,color:e.color,src:e.src}}
  return best};
 for(const p of pool){const hit=sigCache.get(String(p.id));
  if(hit&&hit.u===sigStampOf(p)){const b=bestEntry(p,hit.entries);
   if(b)scored.set(String(p.id),b);done++}}
 if(done){state.visual.pct=Math.round(10+80*done/Math.max(1,pool.length));
  state.visual.progress='جارٍ إكمال المطابقة…';publish(true)}
 const missing=pool.filter(p=>!scored.has(String(p.id)));
 let idx=0;const conn=navigator.connection||{};
 const lanes=conn.saveData?3:/2g|3g/.test(conn.effectiveType||'')?5:14;
 const lane=async()=>{while(idx<missing.length&&seq===state.visual.seq){
   const p=missing[idx++],entries=await productSigs(p);
   const b=bestEntry(p,entries);if(b)scored.set(String(p.id),b);
   done++;if(!finalized){
    state.visual.pct=Math.round(10+80*done/Math.max(1,pool.length));
    state.visual.progress=scored.size?'جارٍ إكمال المطابقة…':'جارٍ البحث…'}
   publish()}};
 await Promise.all(Array.from({length:Math.min(lanes,missing.length||1)},lane));
 const retry=pool.filter(p=>!scored.has(String(p.id)));
 if(retry.length&&seq===state.visual.seq&&performance.now()-t0<VISUAL_DEADLINE_MS){
  let ri=0;
  const rlane=async()=>{while(ri<retry.length&&seq===state.visual.seq){
   const p=retry[ri++];
   const b=bestEntry(p,await productSigs(p));if(b)scored.set(String(p.id),b);publish()}};
  await Promise.all(Array.from({length:Math.min(6,retry.length)},rlane))}
 if(seq!==state.visual.seq){clearTimeout(watchdog);return}
 localDone=true;
 if(!finalized){state.visual.pct=100;publish(true)}
 finalize();
 await workerJob;
 clearTimeout(watchdog);
 if(seq===state.visual.seq&&!finalized){workerDone=true;finalize()}
}
/* سحب مربع التحديد وتغيير حجمه: لمس وفأرة، بلا إعادة رسم أثناء الحركة فلا رمشة.
   داخل المربع = نقل، الزوايا والحواف = تحجيم، وخارج المربع = رسم منطقة جديدة
   (ونقرة واحدة خارجًا تنقل المربع بحجمه نفسه إلى مكانها). */
let cropDrag=null;
const paintCropBox=()=>{const box=$('[data-crop-box]'),c=state.visual.crop;
 if(box&&c)box.style.cssText=cropStyle(srcToDisp(c,state.visual.ar))};
document.addEventListener('pointerdown',e=>{
 if(state.route.name!=='visual'||!state.visual.url)return;
 const stage=e.target.closest?.('[data-visual-stage]');if(!stage)return;
 const box=stage.querySelector('[data-crop-box]');if(!box)return;
 const r=stage.getBoundingClientRect();if(!r.width||!r.height)return;
 const handle=e.target.closest?.('[data-crop-handle]')?.dataset.cropHandle||'';
 const inside=!!e.target.closest?.('[data-crop-box]');
 const fx=(e.clientX-r.left)/r.width,fy=(e.clientY-r.top)/r.height;
 cropDrag={mode:handle||(inside?'move':'draw'),id:e.pointerId,
  startX:e.clientX,startY:e.clientY,rect:r,
  start:srcToDisp(state.visual.crop||VISUAL_DEFAULT_CROP(),state.visual.ar),anchor:{x:fx,y:fy},moved:false};
 try{box.setPointerCapture(e.pointerId)}catch(err){}
 box.classList.add('dragging');e.preventDefault()});
document.addEventListener('pointermove',e=>{
 if(!cropDrag||e.pointerId!==cropDrag.id)return;
 const{mode,rect,start,anchor}=cropDrag;
 const dx=(e.clientX-cropDrag.startX)/rect.width,
  dy=(e.clientY-cropDrag.startY)/rect.height;
 if(Math.abs(e.clientX-cropDrag.startX)+Math.abs(e.clientY-cropDrag.startY)>4)cropDrag.moved=true;
 let c={...start};
 if(mode==='move'){c.x=start.x+dx;c.y=start.y+dy}
 else if(mode==='draw'){
  const fx=Math.min(1,Math.max(0,(e.clientX-rect.left)/rect.width)),
   fy=Math.min(1,Math.max(0,(e.clientY-rect.top)/rect.height));
  c={x:Math.min(anchor.x,fx),y:Math.min(anchor.y,fy),
   w:Math.abs(fx-anchor.x),h:Math.abs(fy-anchor.y)}}
 else{let x1=start.x,y1=start.y,x2=start.x+start.w,y2=start.y+start.h;
  if(mode.includes('w'))x1=start.x+dx;
  if(mode.includes('e'))x2=start.x+start.w+dx;
  if(mode.includes('n'))y1=start.y+dy;
  if(mode.includes('s'))y2=start.y+start.h+dy;
  x1=Math.min(Math.max(0,x1),x2-.14);x2=Math.max(Math.min(1,x2),x1+.14);
  y1=Math.min(Math.max(0,y1),y2-.14);y2=Math.max(Math.min(1,y2),y1+.14);
  c={x:x1,y:y1,w:x2-x1,h:y2-y1}}
 state.visual.crop=dispToSrc(clampCrop(c),state.visual.ar);paintCropBox();e.preventDefault()},{passive:false});
const endCropDrag=e=>{if(!cropDrag||e.pointerId!==cropDrag.id)return;
 const{mode,moved,anchor,start}=cropDrag;cropDrag=null;
 /* نقرة خارج المربع بلا سحب: انقل المربع بحجمه إلى مكان النقرة */
 if(mode==='draw'&&!moved)
  state.visual.crop=dispToSrc(clampCrop({...start,x:anchor.x-start.w/2,y:anchor.y-start.h/2}),state.visual.ar);
 state.visual.crop=clampCrop(state.visual.crop||VISUAL_DEFAULT_CROP());
 paintCropBox();
 const box=$('[data-crop-box]');if(box)box.classList.remove('dragging');
 const c=srcToDisp(state.visual.crop,state.visual.ar);
 if(moved&&Math.abs(c.x-start.x)+Math.abs(c.y-start.y)+Math.abs(c.w-start.w)+Math.abs(c.h-start.h)>.015){
  state.visual.regionIdx=-1;paintRegionActive();scheduleVisualAutoSearch()}};
document.addEventListener('pointerup',endCropDrag);
document.addEventListener('pointercancel',e=>{if(cropDrag&&e.pointerId===cropDrag.id){cropDrag=null;const box=$('[data-crop-box]');if(box)box.classList.remove('dragging');paintCropBox()}});
document.addEventListener('keydown',e=>{
 if(state.route.name!=='visual'||!e.target.matches?.('[data-crop-box]'))return;
 const step=e.altKey?.01:.03,c={...srcToDisp(state.visual.crop||VISUAL_DEFAULT_CROP(),state.visual.ar)};
 const k=e.key;
 if(!k.startsWith('Arrow'))return;
 e.preventDefault();
 if(e.shiftKey){if(k==='ArrowLeft')c.w-=step;if(k==='ArrowRight')c.w+=step;
  if(k==='ArrowUp')c.h-=step;if(k==='ArrowDown')c.h+=step}
 else{if(k==='ArrowLeft')c.x-=step;if(k==='ArrowRight')c.x+=step;
  if(k==='ArrowUp')c.y-=step;if(k==='ArrowDown')c.y+=step}
 state.visual.crop=dispToSrc(clampCrop(c),state.visual.ar);paintCropBox();
 state.visual.regionIdx=-1;paintRegionActive();scheduleVisualAutoSearch()});

/* ---------- درج وورقة ---------- */
const CAT_ICON={
 women:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M9 3h6l-1 5 3.5 11h-11L10 8Z"/><path d="M9.5 8h5"/></svg>',
 men:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M8 4 3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0Z"/></svg>',
 kids:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5"/></svg>',
 acc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 3h12l3 6-9 12L3 9Z"/><path d="M3 9h18M12 21 8.5 9 12 3l3.5 6Z"/></svg>',
 watches:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="6"/><path d="M12 9v3l2 1.6M9.5 3.5h5l-.7 3H10.2ZM9.5 20.5h5l-.7-3H10.2Z"/></svg>'};
const drawerLinks=()=>mainCats().map(c=>[c.key,c.label]);
function drawerHtml(){const u=state.user;const dark=document.documentElement.dataset.theme==='dark';
 return`<div class="scrim" data-act="close-overlay"></div><aside class="drawer" role="dialog" aria-label="القائمة"><div class="drawer-inner">
 <div class="drawer-head"><span class="drawer-logo"><img src="/icon-192.png" alt=""></span><span class="drawer-brand"><span class="brand-ar" dir="rtl">${(()=>{const n=ident('brandNameAr')||'تريند أَب';const i=n.lastIndexOf(' ');return i>0?esc(n.slice(0,i))+' <span class="ab">'+esc(n.slice(i+1))+'</span>':esc(n)})()}</span><small>${esc(ident('brandSub','brandSub'))}</small></span>
  <button class="icon-btn round x" data-act="close-overlay" aria-label="إغلاق">${I.x}</button></div>
 <div class="drawer-account">${u?`<div class="hello">${esc(u.name||u.email||'حسابي')}</div>
   <button class="white-btn" data-act="drawer-go" data-hash="#/account">إدارة حسابي</button>`
  :`<div class="sub">تسوق أسرع وتابع طلباتك</div>
   <button class="white-btn" data-act="drawer-go" data-hash="#/account">حسابي وتسجيل الدخول</button>`}</div>
 <div class="drawer-tiles">
  <button data-act="drawer-go" data-hash="#/track">${I.box} طلباتي</button>
  <button data-act="drawer-go" data-hash="#/fav">${I.heart} المفضلة</button></div>
 <nav><div class="group-t">الفئات</div>
 ${drawerLinks().map(([k,t])=>{const subs=subsOf(k);return`<button class="dlink" data-act="drawer-cat" data-key="${k}">
   <span class="ic">${CAT_ICON[k]||I.layers}</span>${t}<span class="arr">${I.chevL}</span></button>
  ${subs.length?`<div class="dsub">${subs.map(s=>
   `<button data-act="drawer-sub" data-key="${k}" data-sub="${esc(s)}">${esc(s)}</button>`).join('')}</div>`:''}`}).join('')}
 <div class="drawer-chips">
  <button data-act="drawer-cat" data-key="new">وصل حديثًا</button>
  <button data-act="drawer-cat" data-key="deals">التخفيضات</button>
  <button data-act="drawer-cat" data-key="local">محلي بالطلب</button>
  <button data-act="drawer-go" data-hash="#/cats">جميع الفئات</button></div>
 </nav>
 <button class="drawer-dark-btn" data-act="drawer-go" data-hash="#/global">تسوق عالمي وتواصي — <bdi>SHEIN</bdi> · <bdi>AliExpress</bdi> ${I.chevL}</button>
 <nav><button class="dlink" data-act="drawer-go" data-hash="#/ai"><span class="ic">${I.chat}</span>مساعد تريند<span class="arr">${I.chevL}</span></button>
<button class="dlink" data-act="drawer-go" data-hash="#/chat"><span class="ic">${I.chat}</span>دردشة الإدارة<span class="arr">${I.chevL}</span></button>
<button class="dlink" data-act="drawer-go" data-hash="#/notifications"><span class="ic">${I.bell}</span>التنبيهات<span class="arr">${I.chevL}</span></button></nav>
 <div class="drawer-foot">
  ${isApp()?'':`<a class="row drawer-dl" href="/app"><span>تنزيل تطبيق TrendAB <small>أندرويد · APK مباشر</small></span><span>${I.chevL}</span></a>`}
  ${appUpdateInfo().available?`<a class="row drawer-update" href="${esc(apkUrl())}" data-act="update-app" rel="noopener"><span>يتوفر تحديث للتطبيق <small>الإصدار <span class="num">${esc(appUpdateInfo().latest)}</span> جاهز للتنزيل</small></span><span class="drawer-update-badge">جديد</span></a>`:''}
  <button class="row drawer-site" data-act="site-home"><span>الموقع الرسمي <small dir="ltr">${esc(ident('siteUrl').replace(/^https?:\/\//,'').replace(/\/$/,''))}</small></span><span>${I.chevL}</span></button>
  <button class="row" data-act="drawer-about">${esc(ident('drawerAboutLabel'))} <span>${I.chevL}</span></button>
  <button class="row" data-act="theme" aria-pressed="${dark}"><span>تبديل المظهر <small data-theme-label>${dark?'الداكن مفعّل':'الفاتح مفعّل'}</small></span><span class="switch ${dark?'on':''}" data-theme-switch><i></i></span></button>
  ${appVersion()?`<div class="drawer-ver">إصدار التطبيق <span class="num">${esc(appVersion())}</span></div>`:''}
 </div></div></aside>`}
let pendingConfirm=null;
const confirmHtml=()=>{const c=pendingConfirm||{};return`<div class="scrim" data-act="confirm-no"></div>
 <section class="confirm-sheet" tabindex="-1" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-msg">
  <div class="confirm-icon" aria-hidden="true">${I.trash}</div>
  <h2 id="confirm-title">${esc(c.title||'هل أنت متأكد؟')}</h2>
  <p id="confirm-msg">${esc(c.msg||'')}</p>
  <div class="confirm-actions">
   <button class="confirm-yes" data-act="confirm-yes">${esc(c.yes||'تأكيد')}</button>
   <button class="confirm-no" data-act="confirm-no">${esc(c.no||'إلغاء')}</button>
  </div></section>`};
function askConfirm(opts){pendingConfirm=opts;openOverlay('confirm')}

/* سحب القائمة الجانبية بالإصبع لتسكيرها: تتبع الإصبع 1:1 لليمين (جهة حافتها في RTL)،
   التمرير العمودي داخلها يبقى كما هو، والترك بعد حد أو بسرعة يسكّرها وإلا ترجع مكانها. */
function bindDrawerSwipe(box){
 const drawer=$('.drawer',box),scrim=$('.scrim',box);if(!drawer)return;
 let drag=null,suppressClick=false;
 box.addEventListener('click',e=>{if(suppressClick){suppressClick=false;e.preventDefault();e.stopPropagation()}},true);
 const start=e=>{
  if(drag||(e.pointerType==='mouse'&&e.button!==0))return;
  drag={id:e.pointerId,x0:e.clientX,y0:e.clientY,t0:performance.now(),dx:0,active:false,dead:false,w:drawer.offsetWidth||320};
 };
 const move=e=>{
  if(!drag||e.pointerId!==drag.id||drag.dead)return;
  const dx=e.clientX-drag.x0,dy=e.clientY-drag.y0;
  if(!drag.active){
   if(Math.abs(dy)>10&&Math.abs(dy)>=Math.abs(dx)){drag.dead=true;return}
   if(dx>8&&dx>Math.abs(dy)*1.15){drag.active=true;drawer.classList.add('dragging');
    try{e.currentTarget.setPointerCapture(e.pointerId)}catch(_){}}
   else return;
  }
  e.preventDefault();
  drag.dx=Math.max(0,Math.min(drag.w,dx));
  drawer.style.transform=`translateX(${drag.dx}px)`;
  if(scrim)scrim.style.opacity=String(Math.max(0,1-drag.dx/drag.w));
 };
 const end=e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const d=drag;drag=null;
  if(!d.active)return;
  suppressClick=true;setTimeout(()=>{suppressClick=false},350);
  drawer.classList.remove('dragging');
  const vel=d.dx/Math.max(1,performance.now()-d.t0);
  if(d.dx>70||(d.dx>28&&vel>.45)){
   drawer.style.transform='translateX(105%)';
   if(scrim)scrim.style.opacity='0';
   closeOverlay();
  }else{
   drawer.style.transform='';if(scrim)scrim.style.opacity='';
  }
 };
 [drawer,scrim].filter(Boolean).forEach(el=>{
  el.addEventListener('pointerdown',start);
  el.addEventListener('pointermove',move);
  el.addEventListener('pointerup',end);
  el.addEventListener('pointercancel',end);
 });
}
function openOverlay(kind,html){state.overlay=kind;document.documentElement.classList.add('overlay-open');syncFloaters();
 const box=$('#overlay');box.innerHTML=kind==='drawer'?drawerHtml():kind==='app-update'?appUpdateHtml():kind==='confirm'?confirmHtml():(html||'');
 if(kind==='drawer')bindDrawerSwipe(box);
 if(kind==='lightbox')bindLightbox(box);
 requestAnimationFrame(()=>{$$('.scrim,.drawer,.sheet,.app-update,.confirm-sheet,.lightbox',box).forEach(el=>el.classList.add('show'));
  if(kind==='app-update')$('.app-update',box)?.focus({preventScroll:true});
  if(kind==='confirm')$('.confirm-sheet',box)?.focus({preventScroll:true})});
 history.pushState({overlay:kind,td:state.navDepth},'',location.href)}
function closeOverlay(fromPop){if(!state.overlay)return;if(state.overlay==='lightbox'){lb=null;lbGen++;if(lbRaceCancel){try{lbRaceCancel()}catch(e){}lbRaceCancel=null}}if(state.overlay==='app-update')rememberAppUpdateDismissal();
 if(state.overlay==='confirm')pendingConfirm=null;
 state.overlay=null;document.documentElement.classList.remove('overlay-open');
 const box=$('#overlay');$$('.scrim,.drawer,.sheet,.app-update,.confirm-sheet,.lightbox',box).forEach(el=>el.classList.remove('show'));
 setTimeout(()=>{if(!state.overlay)box.innerHTML=''},350);
 /* إغلاق برمجي: نستهلك مدخل الدرج نفسه بـhistory.back مع كتم popstate
    واحد بهاشه، فلا render ولا إعادة تحميل بانر، ولا مدخل مكرر يبتلع
    أول رجوع بعده */
 if(!fromPop&&history.state&&history.state.overlay){
  suppressPopHash=location.hash;history.back()}
 syncFloaters()}
let suppressPopHash=null;

/* ---------- عارض الصورة المكبّرة: قرص وضغطة مزدوجة وسحب ---------- */
let lb=null;
function lightboxHtml(p,idx){const imgs=prodImages(p);
 /* تبدأ بنسخة المعرض نفسها (640) فتظهر فورًا، ثم تُرقّى بالخلفية */
 return`<div class="lightbox" role="dialog" aria-label="صورة المنتج مكبّرة">
  <div class="lb-stage" data-lb-stage>
   <img class="lb-img" src="${esc(imgUrl(imgs[idx],640,p.updatedAt))}" alt="${esc(p.name)}" draggable="false">
   <button class="lb-retry" data-act="zoom-retry" hidden>تعذّر تحميل الصورة — اضغط لإعادة المحاولة</button>
  </div>
  <button class="lb-x" data-act="zoom-close" aria-label="إغلاق">${I.x}</button>
  ${imgs.length>1?`<span class="lb-count num" dir="ltr" data-lb-count>${idx+1} / ${imgs.length}</span>
  <button class="lb-nav lb-prev" data-act="zoom-nav" data-dir="-1" aria-label="الصورة السابقة">${I.chevR}</button>
  <button class="lb-nav lb-next" data-act="zoom-nav" data-dir="1" aria-label="الصورة التالية">${I.chevL}</button>`:''}
  <span class="lb-hint">قرّب بأصبعين أو اضغط مرتين للتكبير</span></div>`}
let lbGen=0,lbRaceCancel=null;
function lbLoad(i){const p=state.byId.get(state.prod.id);if(!p||!lb)return;
 const imgs=prodImages(p);lb.idx=(i+imgs.length)%imgs.length;
 lb.scale=1;lb.tx=0;lb.ty=0;state.prod.img=lb.idx;
 const gen=++lbGen,myIdx=lb.idx;
 if(lbRaceCancel){try{lbRaceCancel()}catch(e){}lbRaceCancel=null}
 const img=$('.lb-img'),retry=$('.lb-retry'),raw=imgs[lb.idx];if(img)img.alt=p.name||'';
 const base=imgUrl(raw,640,p.updatedAt),hi=imgUrl(raw,1200,p.updatedAt);
 if(retry)retry.hidden=true;
 const c=$('[data-lb-count]');if(c)c.textContent=(lb.idx+1)+' / '+imgs.length;
 updateGallery(p,0);
 if(img){img.style.opacity='1';
  /* الأساس (نسخة المعرض نفسها غالبًا دافئة) ثم ترقية واحدة، وكل رد
     مربوط بجيله ومؤشره فلا صورة سابقة بعدّاد لاحق */
  lbRaceCancel=raceImg(imgCandidates(base,raw),url=>{
    if(gen!==lbGen||!lb||lb.idx!==myIdx||!img.isConnected)return;
    img.src=url;loadedImgUrls.add(url);lbPaint(true);
    if(hi&&hi!==url)lbRaceCancel=raceImg(imgCandidates(hi,raw),u2=>{
     if(gen===lbGen&&lb&&lb.idx===myIdx&&img.isConnected)img.src=u2},()=>{})},
   ()=>{if(gen===lbGen&&retry)retry.hidden=false})}}
function lbPaint(anim){if(!lb)return;const img=$('.lb-img');if(!img)return;
 img.style.transition=anim&&!reducedMotion()?'transform .28s cubic-bezier(.22,1,.36,1)':'none';
 img.style.transform=`translate(${lb.tx}px,${lb.ty}px) scale(${lb.scale})`;
 const hint=$('.lb-hint');if(hint)hint.style.opacity=lb.scale>1?'0':'1'}
function lbClamp(){if(!lb)return;const st=$('[data-lb-stage]');if(!st)return;
 const mx=Math.max(0,(lb.scale-1)*st.clientWidth/2),my=Math.max(0,(lb.scale-1)*st.clientHeight/2);
 lb.tx=Math.max(-mx,Math.min(mx,lb.tx));lb.ty=Math.max(-my,Math.min(my,lb.ty))}
function lbShow(i){lbLoad(i)}
function bindLightbox(box){const st=box.querySelector('[data-lb-stage]');if(!st)return;
 const pts=new Map();let start=null,lastTap=0,moved=0;
 st.addEventListener('pointerdown',e=>{st.setPointerCapture(e.pointerId);
  pts.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=0;
  if(pts.size===1)start={x:e.clientX,y:e.clientY,tx:lb.tx,ty:lb.ty,t:Date.now()};
  if(pts.size===2){const a=[...pts.values()];
   start={d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),scale:lb.scale,
    cx:(a[0].x+a[1].x)/2,cy:(a[0].y+a[1].y)/2,tx:lb.tx,ty:lb.ty}}});
 st.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId)||!start)return;
  pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pts.size===2&&start.d){const a=[...pts.values()];
   const d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);
   lb.scale=Math.max(1,Math.min(4,start.scale*d/start.d));
   if(lb.scale===1){lb.tx=0;lb.ty=0}else{lb.tx=start.tx;lb.ty=start.ty;lbClamp()}
   moved=99;lbPaint(false);return}
  if(pts.size===1){const dx=e.clientX-start.x,dy=e.clientY-start.y;
   moved=Math.max(moved,Math.abs(dx),Math.abs(dy));
   if(lb.scale>1){lb.tx=start.tx+dx;lb.ty=start.ty+dy;lbClamp();lbPaint(false)}}});
 const end=e=>{const wasSwipe=pts.size===1&&start&&lb.scale===1&&moved>56&&
   Math.abs(e.clientX-start.x)>Math.abs(e.clientY-start.y)*1.4;
  const dx=start?e.clientX-start.x:0;
  pts.delete(e.pointerId);
  if(wasSwipe){lbShow(lb.idx+(dx<0?1:-1));start=null;return}
  if(pts.size===0){const now=Date.now();
   if(moved<12&&now-lastTap<320){lastTap=0;
    if(lb.scale>1){lb.scale=1;lb.tx=0;lb.ty=0}
    else{lb.scale=2.5;const r=st.getBoundingClientRect();
     lb.tx=(r.left+r.width/2-e.clientX)*(lb.scale-1)/lb.scale*1.6;
     lb.ty=(r.top+r.height/2-e.clientY)*(lb.scale-1)/lb.scale*1.6;lbClamp()}
    lbPaint(true)}
   else if(moved<12)lastTap=now;
   if(lb.scale<=1.02){lb.scale=1;lb.tx=0;lb.ty=0;lbPaint(true)}
   start=null}};
 st.addEventListener('pointerup',end);st.addEventListener('pointercancel',end);
 st.addEventListener('wheel',e=>{e.preventDefault();
  lb.scale=Math.max(1,Math.min(4,lb.scale*(e.deltaY<0?1.15:0.87)));
  if(lb.scale===1){lb.tx=0;lb.ty=0}else lbClamp();lbPaint(false)},{passive:false});
 lbPaint(false)}

/* ---------- راوتر ---------- */
const safeDecode=s=>{try{return decodeURIComponent(s||'')}catch(e){return String(s||'')}};
/* رابط فيسبوك القديم /?product=<id>: يُفتح المنتج ويُستبدل العنوان بـ/p/<id>/
   بلا إعادة تحميل، مع حفظ باقي معلمات التتبع. معرّف خاطئ => «المنتج غير موجود». */
(function(){try{
 const pp=location.pathname.split('/').filter(Boolean);
 if(pp.length&&!(pp.length===1&&pp[0]==='index.html'))return;
 const q=new URLSearchParams(location.search),pid=q.get('product');
 if(!pid)return;
 q.delete('product');const rest=q.toString();
 history.replaceState(history.state,'','/p/'+encodeURIComponent(pid)+'/'+(rest?'?'+rest:'')+location.hash);
}catch(e){}})();
/* أسماء إنجليزية شائعة من روابط خارجية/إعلانات: كانت تسقط notfound */
const CAT_ALIASES={accessories:'acc',sale:'deals',electronics:'watches'};
function parseRoute(){const h=location.hash.replace(/^#\/?/,'');
 const[path,qs]=h.split('?');const parts=path.split('/').filter(Boolean);
 const q=new URLSearchParams(qs||'');
 if(parts.length){
  if(parts[0]==='cat'){if(parts[1]==='sub'&&parts[2])return{name:'cat',key:'sub',sub:safeDecode(parts[2])};
   const raw=safeDecode(parts[1]||''),key=CATS.some(c=>c.key===raw)?raw:(CAT_ALIASES[raw.toLowerCase()]||KNOWN_CATS[raw]||CATS.find(c=>c.label===raw)?.key);
   return key?{name:'cat',key,sub:safeDecode(parts[2]||'')}:{name:'notfound'}}
  if(parts[0]==='cats')return{name:'cats'};
  if(parts[0]==='search')return{name:'search',q:q.get('q')||''};
  if(parts[0]==='p')return{name:'product',id:safeDecode(parts[1])};
  if(parts[0]==='compare')return{name:'home'}; /* رابط مقارنة قديم: الميزة ملغية */
  if(['cart','checkout','fav','account','track','global','ai','chat','notifications','visual'].includes(parts[0]))return{name:parts[0]};
  return{name:'notfound'}}
 /* روابط مباشرة /p/<id> و/c/<key> من المشاركة/الإعلانات */
 const pp=location.pathname.split('/').filter(Boolean);
 if(pp[0]==='search'&&pp.length===1)return{name:'search',q:new URLSearchParams(location.search).get('q')||''};
 if(pp[0]==='p'&&pp[1])return{name:'product',id:safeDecode(pp[1])};
 if(pp[0]==='c'&&pp[1]){const raw=safeDecode(pp[1]);
  const legacy={'cat-bd994c59':'women','cat-fa2c3647':'men',
   'cat-babe43c8':'kids','cat-339b3ca7':'acc','cat-8c237eeb':'watches'}[raw];
  const key=legacy||(CATS.some(c=>c.key===raw)?raw:(CAT_ALIASES[raw.toLowerCase()]||KNOWN_CATS[raw]||CATS.find(c=>c.label===raw)?.key));
  if(key)return{name:'cat',key};
  return{name:'notfound'}}
 if(pp.length&&!(pp.length===1&&pp[0]==='index.html'))return{name:'notfound'};
 return{name:'home'}}
function syncMeta(r){const origin='https://trendab.web.app';
 let ogType='website',twCard='summary';
 let title='TrendAB | تريند أَب — عالم من الأناقة',path='/',robots='index,follow',
 desc='TrendAB تريند أَب: أزياء وإكسسوارات محلية وعالمية بالطلب، توصيل لجميع المحافظات السورية، أسعار بالليرة السورية.',
 img=origin+'/icon-512.png',ld=null;
 if(r.name==='cat'){const c=catOf(r.key),label=r.sub||c.label;title=label+' | TrendAB | تريند أَب';path=r.key==='sub'?'/':('/c/'+r.key+'/');
  desc='تسوق '+label+' في TrendAB تريند أَب — توصيل لجميع المحافظات السورية وأسعار بالليرة السورية.';
  ld={'@context':'https://schema.org','@type':'CollectionPage',name:label,
   url:origin+path,inLanguage:'ar',
   breadcrumb:{'@type':'BreadcrumbList',itemListElement:[
    {'@type':'ListItem',position:1,name:'الرئيسية',item:origin+'/'},
    {'@type':'ListItem',position:2,name:c.label,item:origin+'/c/'+r.key+'/'},
    ...(r.sub?[{'@type':'ListItem',position:3,name:r.sub,item:origin+path}]:[])]}}}
 else if(r.name==='notfound'){title='الصفحة غير موجودة | TrendAB | تريند أَب';path=location.pathname;robots='noindex,follow';
  desc='هذه الصفحة غير موجودة في TrendAB تريند أَب.'}
 else if(r.name==='product'){const p=state.byId.get(r.id);
  if(p){ogType='product';twCard='summary_large_image';
   title=p.name+' | TrendAB | تريند أَب';path='/p/'+encodeURIComponent(p.id)+'/';
   desc=(p.desc||p.name).replace(/\s+/g,' ').slice(0,160);
   if(p.image&&/^https:\/\//.test(p.image))img=p.image;
   else if(p.image&&!p.image.startsWith('data:'))
    img=origin+'/'+String(p.image).replace(/^\//,'');
   const{cur}=priceOf(p);
   ld={'@context':'https://schema.org','@type':'Product',name:p.name,
    description:desc,image:img,category:p.category,url:origin+path,
    ...(cur?{offers:{'@type':'Offer',priceCurrency:'SYP',price:cur,
     availability:p.inStock===false?'https://schema.org/OutOfStock'
      :'https://schema.org/PreOrder',url:origin+path}}:{})}}
  else{title='المنتج غير موجود | TrendAB | تريند أَب';robots='noindex,follow';
   path='/p/'+encodeURIComponent(r.id||'')+'/';
   desc='هذا المنتج غير متاح للطلب حاليًا في TrendAB تريند أَب.'}}
 else if(r.name==='cats'){title='جميع الفئات | TrendAB | تريند أَب';path='/';robots='noindex,follow';
  desc='جميع فئات TrendAB تريند أَب: نسائي، رجالي، أطفال، إكسسوارات، ساعات وإلكترونيات.'}
 else if(['cart','checkout','account','track','fav','search','global','ai','chat','notifications','visual'].includes(r.name)){
  robots='noindex,nofollow';path='/';
  title=({cart:'سلة المشتريات',checkout:'إتمام الطلب',account:'حسابي',
   track:'طلباتي',fav:'المفضلة',search:'البحث',global:'طلب عالمي',ai:'مساعد تريند أَب',chat:'دردشة الإدارة',notifications:'التنبيهات',visual:'بحث بالصورة'}[r.name])+' | TrendAB | تريند أَب'}
 document.title=title;
 const set=(sel,attr,val)=>{const el=document.querySelector(sel);if(el)el.setAttribute(attr,val)};
 set('link[rel="canonical"]','href',origin+path);
 set('meta[name="description"]','content',desc);
 set('meta[name="robots"]','content',robots);
 set('meta[property="og:title"]','content',title);
 set('meta[property="og:description"]','content',desc);
 set('meta[property="og:url"]','content',origin+path);
 set('meta[property="og:type"]','content',ogType);
 set('meta[name="twitter:card"]','content',twCard);
 set('meta[property="og:image"]','content',img);
 /* أبعاد og:image معروفة فقط لأيقونة 512؛ صورة منتج بلا أبعاد مخترعة */
 const setDim=(prop,val)=>{let el=document.querySelector('meta[property="'+prop+'"]');
  if(val){if(!el){el=document.createElement('meta');el.setAttribute('property',prop);
    document.head.appendChild(el)}el.setAttribute('content',val)}
  else if(el)el.remove()};
 const dim=img===origin+'/icon-512.png'?'512':'';
 setDim('og:image:width',dim);setDim('og:image:height',dim);
 set('meta[name="twitter:title"]','content',title);
 set('meta[name="twitter:description"]','content',desc);
 set('meta[name="twitter:image"]','content',img);
 let ldEl=document.querySelector('#ld-page');
 if(ld){if(!ldEl){ldEl=document.createElement('script');
   ldEl.type='application/ld+json';ldEl.id='ld-page';document.head.appendChild(ldEl)}
  ldEl.textContent=JSON.stringify(ld)}
 else if(ldEl)ldEl.remove()}
let toastTimer=null;
/* موضع الرجوع بهوية نسخة كاملة: المنتج نفسه مكرر عبر رفوف/أقسام،
   فالمرساة تحمل {routeKey, section, occurrence, secOccurrence, top, rail}
   والاستعادة تبحث بنفس النسخة لا بأول بطاقة بنفس المعرّف. النقر على بطاقة
   يلتقط نسختها هي قبل التنقل، لا أقرب بطاقة لقمة الشاشة. */
const scrollStore=()=>{try{return JSON.parse(sessionStorage.getItem('td_scroll_v1')||'{}')}catch(e){return{}}};
let pendingCardAnchor=null;
function cardAnchorOf(el){
 if(!el||!el.dataset||!el.dataset.id)return null;
 const id=String(el.dataset.id);
 const all=$$('.card-link[data-id]');
 const same=all.filter(c=>String(c.dataset.id)===id);
 const sec=el.closest('section');
 const head=sec?sec.querySelector('h1,h2'):null;
 const section=head?head.textContent.trim().replace(/\s+/g,' ')
  :(sec?'sec:'+$$('section').indexOf(sec):'');
 const secSame=sec?[...sec.querySelectorAll('.card-link[data-id]')]
  .filter(c=>String(c.dataset.id)===id):[];
 const rail=el.closest('.rail');
 const r=el.getBoundingClientRect();
 return{id,section,occurrence:same.indexOf(el),
  secOccurrence:secSame.indexOf(el),top:Math.round(r.top),
  rail:rail?Math.round(rail.scrollLeft):null}}
function saveScrollPos(rk){
 rk=rk||routeKey(state.route);
 if(rk!=='home'&&!rk.startsWith('cat:')&&rk!=='search'&&!rk.startsWith('search'))return;
 let anchor=null;
 if(pendingCardAnchor&&pendingCardAnchor.rk===rk){
  anchor=pendingCardAnchor.anchor;pendingCardAnchor=null}
 else{
  let best=null,bd=1e18;
  for(const c of $$('.card-link[data-id]')){
   const r=c.getBoundingClientRect();
   if(r.bottom<90||r.top>innerHeight)continue;
   const d=Math.abs(r.top-110);
   if(d<bd){bd=d;best=c}}
  anchor=best?cardAnchorOf(best):null}
 const entry={y:Math.round(scrollY),anchor,more:{...state.more}};
 state.scrollPos.set(rk,entry);
 try{const all=scrollStore();all[rk]=entry;
  const keys=Object.keys(all);if(keys.length>24)delete all[keys[0]];
  sessionStorage.setItem('td_scroll_v1',JSON.stringify(all))}catch(e){}}
function scrollEntry(rk){
 let e=state.scrollPos.get(rk);
 if(!e){e=scrollStore()[rk];if(e)state.scrollPos.set(rk,e)}
 if(typeof e==='number')e={y:e};
 return e||{y:0}}
const scrollYOf=rk=>scrollEntry(rk).y||0;
let restoreGen=0;
const cancelRestore=()=>{restoreGen++;state.restoringScroll=false};
addEventListener('touchstart',cancelRestore,{passive:true});
addEventListener('wheel',cancelRestore,{passive:true});
function findAnchorEl(a){
 if(!a||!a.id)return null;
 const same=$$(`.card-link[data-id="${CSS.escape(String(a.id))}"]`);
 if(!same.length)return null;
 const score=el=>{
  const cur=cardAnchorOf(el);let sc=0;
  if(a.section&&cur.section===a.section)sc+=4;
  if(a.secOccurrence!=null&&cur.secOccurrence===a.secOccurrence)sc+=2;
  if(a.occurrence!=null&&cur.occurrence===a.occurrence)sc+=1;
  return sc};
 return same.map(el=>[score(el),el]).sort((x,y)=>y[0]-x[0])[0][1]}
function restoreScroll(rk){
 const e=scrollEntry(rk),gen=++restoreGen;
 state.restoringScroll=true;
 const place=()=>{
  if(gen!==restoreGen||routeKey(state.route)!==rk)return;
  let done=false;
  const el=findAnchorEl(e.anchor);
  if(el){const r=el.getBoundingClientRect(),dy=r.top-(e.anchor.top||110);
   if(Math.abs(dy)>2)window.scrollTo(0,Math.max(0,scrollY+dy));
   const rail=el.closest('.rail');
   if(rail&&e.anchor.rail!=null&&Math.abs(rail.scrollLeft-e.anchor.rail)>2)
    rail.scrollLeft=e.anchor.rail;
   done=true}
  if(!done&&Math.abs(scrollY-(e.y||0))>2)window.scrollTo(0,e.y||0)};
 place();requestAnimationFrame(place);setTimeout(place,140);
 setTimeout(()=>{if(gen===restoreGen)state.restoringScroll=false},300)}
const routeKey=r=>r.name+(r.key?':'+r.key:'')+(r.sub?':'+r.sub:'')+(r.id?':'+r.id:'')+(r.ids?':'+r.ids:'');
/* v985: تمرير الصفحة داخل #app — المستند كان يقصّ التمرير على الموبايل عند ١٨٣٥px رغم أن المحتوى ٥١٨٧ */
function adoptInnerScroll(){try{
 const host=document.getElementById('app');if(!host)return;
 document.documentElement.classList.add('td-inner');
 document.documentElement.style.overflow='hidden';
 document.body.style.overflow='hidden';
 document.body.style.height='100vh';
 /* 100vh أولًا ثم 100dvh: أي محرك WebView قديم ما بيدعم dvh بيتجاهل السطر التاني فيبقى 100vh */
 host.style.height='100vh';
 host.style.height='100dvh';
 host.style.minHeight='0';
 host.style.overflowY='auto';host.style.overflowX='hidden';
 host.style.webkitOverflowScrolling='touch';host.style.overscrollBehavior='contain';
 Object.defineProperty(window,'scrollY',{configurable:true,get:()=>host.scrollTop});
 Object.defineProperty(window,'pageYOffset',{configurable:true,get:()=>host.scrollTop});
 window.scrollTo=function(a,b){const y=(a&&typeof a==='object')?(+a.top||0):(+b||0);host.scrollTop=y};
 window.scroll=window.scrollTo;
 window.scrollBy=function(a,b){const y=(a&&typeof a==='object')?(+a.top||0):(+b||0);host.scrollTop+=y};
 host.addEventListener('scroll',()=>{try{window.dispatchEvent(new Event('scroll'))}catch(e){}},{passive:true});
}catch(e){}}
adoptInnerScroll();
function render(){
 /* كاش معاينات السحب لا يُفرَّغ مع كل رسم (كان يبني الجار داخل touchmove)؛
    يُفرَّغ عند تغيّر بيانات فعلي في mergeCatalog/المفضلة فقط */
 const r=state.route=parseRoute();const app=$('#app');
 /* v985: إعادة الرسم على نفس المسار ما تحرّك الصفحة — نحفظ الموضع الحي قبل استبدال المحتوى */
 try{const _rkNow=routeKey(r);if(state.lastRouteKey===_rkNow){const _eNow=scrollEntry(_rkNow);_eNow.y=Math.round(scrollY);_eNow.anchor=null;state.scrollPos.set(_rkNow,_eNow)}}catch(e){}
 if(r.name!=='track')state.justOrdered=null; /* نجاح الطلب مرة واحدة، لا يعود فوق طلباتي */
 const _se=scrollEntry(routeKey(r));if(_se.more)state.more={..._se.more,...state.more};
 if(state.lastRouteKey&&state.lastRouteKey!==routeKey(r)){
  const t=$('#toast');if(t)t.classList.remove('show');clearTimeout(toastTimer)}
 if(!state.loaded){app.innerHTML=state.loadError?errorHtml():loadingHtml();observeImgs(app);return}
 cardPrioLeft=(r.name==='home'||r.name==='cat')?1:0;
 let html='';
 if(r.name==='home')html=homeHtml();
 else if(r.name==='cat')html=catHtml(r.key,r.sub||'');
 else if(r.name==='cats')html=allCatsHtml();
 else if(r.name==='search'){if(r.q!==state.query){state.searchFilters={...SEARCH_FILTER_DEFAULT};state.more.search=0}state.query=r.q;html=searchHtmlPage()}
 else if(r.name==='fav')html=favHtml();
 else if(r.name==='cart')html=cartHtml();
 else if(r.name==='checkout')html=checkoutHtml();
 else if(r.name==='account')html=accountHtml();
 else if(r.name==='track')html=trackHtml();
 else if(r.name==='global')html=globalHtml();
 else if(r.name==='ai')html=aiHtml();
 else if(r.name==='chat'){html=chatHtml();setTimeout(()=>syncChat(true),0)}
 else if(r.name==='notifications'){html=notifHtml();setTimeout(()=>syncNotifs(true),0)}
 else if(r.name==='visual')html=visualHtml();
 else if(r.name==='notfound')html=shell(`<div class="empty"><div class="big">الصفحة غير موجودة</div>
   ربما تغيّر الرابط أو حُذفت الصفحة.<br><br><button class="btn" data-act="home">العودة للمتجر</button></div>`,'home');
 else if(r.name==='product'){const p=state.byId.get(r.id);
  if(!p&&(state.partial||state.heavyIdxs.length)){loadHeavy();html=loadingHtml()}
  else if(!p){html=shell(`<div class="empty"><div class="big">المنتج غير موجود</div>
   ربما نفد أو تغيّر رابطه.<br><br><button class="btn" data-act="home">العودة للمتجر</button></div>`,'home')}
  else{if(state.prod.id!==p.id)state.prod={id:p.id,color:'',size:'',qty:1,img:0,tab:'product',reviews:null};
   html=productHtml(p);setTimeout(()=>{try{galPreload(p)}catch(e){}},0)}}
 cardPrioLeft=0; /* بناء المعاينات بالخمول لا يستهلك أولوية أول شاشة */
 const rk=routeKey(r),prevKey=state.lastRouteKey;
 const navAnim=prevKey!==null&&prevKey!==rk&&!reducedMotion()&&!state.skipPageAnim&&!state.fromHistory;
 state.skipPageAnim=false;state.fromHistory=false;
 /* لا حركة دخول للكروت عند كل تنقّل: كانت ترمش. الحركة للمحتوى وحده */
 app.classList.remove('anim-in');
 /* بين صفحات الأقسام يبقى الهيدر وشريط الأقسام بنفس العقدة بلا إعادة رسم،
    فلا رمشة ولا قفزة شريط؛ يُستبدل المحتوى فقط وينزلق خط التبويب */
 const tabKeyOf=k=>k==='home'?'all':k&&k.startsWith('cat:')?k.slice(4):'';
 const fromTab=tabKeyOf(prevKey),toTab=routeTabKey();
 if(fromTab&&toTab&&app.querySelector('.tabs')&&app.querySelector('main.page')){
  const doc=new DOMParser().parseFromString(html,'text/html');
  const newMain=doc.querySelector('main.page'),oldMain=app.querySelector('main.page');
  if(newMain&&oldMain){
   oldMain.replaceWith(document.importNode(newMain,true));
   const main=app.querySelector('main.page');observeImgs(main);syncMeta(r);
   /* تغيّرت الأقسام نفسها (اكتمل الكتالوج فاختفى قسم فارغ): الشريط المحفوظ
      يصير قديمًا، فيُستبدل وحده بلا مساس بباقي الحفاظ على العقد */
   const oldTabs=app.querySelector('.tabs'),newTabs=doc.querySelector('.tabs');
   if(oldTabs&&newTabs&&[...oldTabs.querySelectorAll('.tab')].map(t=>t.dataset.key).join()!==CATS.map(c=>c.key).join())
    oldTabs.replaceWith(document.importNode(newTabs,true));
   syncTabs(toTab,true);
   $$('.bn-item').forEach(b=>b.classList.toggle('on',
    b.dataset.hash===(r.name==='home'?'#/':'#/cats')));
   const fl=app.querySelector('[data-floaters]'),topBtn=app.querySelector('[data-top-btn]');
   if(r.name==='home'&&!fl){const nf=doc.querySelector('[data-floaters]'),nt=doc.querySelector('[data-top-btn]');
    const bn=app.querySelector('.bottom-nav');
    if(nt)app.insertBefore(document.importNode(nt,true),bn);
    if(nf)app.insertBefore(document.importNode(nf,true),bn)}
   else if(r.name!=='home'){fl?.remove();topBtn?.remove()}
   if(navAnim&&main.animate){const order=CATS.map(c=>c.key);
    const dir=order.indexOf(toTab)>order.indexOf(fromTab)?-1:1;
    main.animate([{transform:`translate3d(${dir*26}px,0,0)`},{transform:'none'}],
     {duration:240,easing:'cubic-bezier(.22,1,.36,1)'})}
   state.lastRouteKey=rk;
   cancelStaleImgs();restoreScroll(rk);
   bindBanner();try{bindGalTrack()}catch(_){}scheduleSwipePrewarm();scheduleAppUpdatePrompt();syncFloaters();return}}
 app.innerHTML=html;try{fitGovSelect();setTimeout(fitGovSelect,80)}catch(e){}cancelStaleImgs();observeImgs(app);syncMeta(r);try{bindGalTrack()}catch(_){}
 /* v914: الزر العائم للرئيسية فقط — يُزال نهائيًا من صفحة المساعد
    والدردشة مهما كان مصدره (هيكل قديم بالكاش أو تنقّل) */
 if(r.name==='ai'||r.name==='chat'){app.querySelector('[data-floaters]')?.remove();
  app.querySelector('[data-top-btn]')?.remove()}
 if(toTab)syncTabs(toTab,false);
 if(navAnim&&r.name==='product'){
  /* حركة واحدة للصفحة كلها: لا ثلاث حركات متداخلة ترمش */
  const pp=app.querySelector('.prod-page');
  if(pp&&pp.animate)pp.animate(
   [{transform:'translateY(-6px) scale(.998)',opacity:.92},{transform:'none',opacity:1}],
   {duration:280,easing:'cubic-bezier(.22,1,.36,1)'})}
 else if(navAnim){
  const order=['home',...CATS.map(c=>'cat:'+c.key)];
  const from=order.indexOf(prevKey),to=order.indexOf(rk);
  const dir=(from>=0&&to>=0)?(to>from?-1:1):1;
  const pageEl=app.querySelector('main.page');
  if(pageEl&&pageEl.animate)pageEl.animate(
   [{transform:`translate3d(${dir*14}px,0,0)`},{transform:'none'}],
   {duration:220,easing:'cubic-bezier(.22,1,.36,1)'})}
 state.lastRouteKey=rk;
 const chatRoute=r.name==='ai'||r.name==='chat';
 if(chatRoute){state.restoringScroll=true;window.scrollTo(0,0);
  setTimeout(()=>{state.restoringScroll=false},60)}
 else restoreScroll(rk);
 if(r.name==='search'&&state.focusSearch){state.focusSearch=false;
  const inp=app.querySelector('.searchbar-page input[name="q"]');
  if(inp){inp.focus({preventScroll:true});try{inp.setSelectionRange(inp.value.length,inp.value.length)}catch(e){}}}
 if(chatRoute){const placeChat=()=>{if(routeKey(state.route)!==rk)return;
   const box=app.querySelector('[data-ai-box],[data-chat-box]');if(!box)return;
   /* المساعد يُقرأ من فوق لتحت: نبدأ من أول آخر رد، لا من أسفل المحادثة.
      دردشة الإدارة تبقى على آخر رسالة كالمعتاد. */
   if(r.name==='ai'&&state.aiMsgs.length>1){
    const rows=box.querySelectorAll('.msg-row');const target=rows[rows.length-1];
    if(target){box.scrollTop=Math.max(0,box.scrollTop+target.getBoundingClientRect().top-box.getBoundingClientRect().top-8);return}}
   box.scrollTop=box.scrollHeight};
  requestAnimationFrame(placeChat);setTimeout(placeChat,80);setTimeout(placeChat,320)}

 if(r.name==='search'&&r.q)reportSearchInsight(r.q);
 if(r.name==='checkout'){if(prevKey!=='checkout'||!state.checkoutAt)state.checkoutAt=Date.now();mountTurnstile();reportCartInsight('checkout_session')}
 if(r.name==='account'&&authConfigured()&&!fbApp)loadFirebase().catch(()=>{});
 if(state.user?.uid&&['account','cart','fav','track','chat'].includes(r.name)&&
  typeof pullAccountSync==='function')setTimeout(()=>pullAccountSync(state.user).catch(()=>{}),0);
 bindBanner();scheduleSwipePrewarm();scheduleAppUpdatePrompt();syncFloaters()}
/* عمق التنقّل الداخلي: كل صفحة برقمها في سجل المتصفح، حتى زر الرئيسية
   يفكّ السجل كله ويرجع لنقطة البداية بدل ما يضيف صفحة فوق القديمات،
   فالرجوع بعد الرئيسية ما يمرّ بالفئات والصفحات السابقة وحدة وحدة */
const navStore=()=>{try{sessionStorage.setItem('td_nav_depth',String(state.navDepth))}catch(e){}};
/* حاجز الرئيسية (v930): بس ترجع للرئيسية خلاص، الرجوع (زر أندرويد أو سحب
   أو متصفح أو تطبيق) ما بيرجع للصفحات اللي كانت مفتوحة قبلها. أي محاولة
   رجوع أو تقدّم بالسجل لصفحة قديمة بتنرد فورًا للرئيسية، والتنقل المقصود
   الجديد من الرئيسية بيفك الحاجز. */
let homeBarrierDepth=null;
const armHomeBarrier=()=>{homeBarrierDepth=state.navDepth};
function navigate(hash,replace){const _t=$('#toast');if(_t)_t.classList.remove('show');saveScrollPos();state.userMoved=false;
 if(state.heavyIdxs.length&&/#\/(cat|search|ai|p\b)/.test(hash))loadHeavy();
 if(location.hash===hash&&!replace){lastNavHash=hash;lastNavAt=Date.now();if(hash==='#/'||hash==='#')armHomeBarrier();render();return}
 if(replace)history.replaceState({td:state.navDepth},'',hash);
 else{state.navDepth++;history.pushState({td:state.navDepth},'',hash)}
 lastNavHash=hash;lastNavAt=Date.now();
 if(hash==='#/'||hash==='#')armHomeBarrier();else homeBarrierDepth=null;
 navStore();render()}
let homeResetPending=false;
function goHomeReset(){state.query='';state.sort='best';state.sub='';state.more={};
 state.scrollPos.delete('home');state.prod.tab='product';state.userMoved=false;
 /* تصفير كامل: نسخة الجلسة أيضًا، وإلا بُعث الموضع/المزيد القديم من جديد */
 try{const all=scrollStore();delete all.home;
  sessionStorage.setItem('td_scroll_v1',JSON.stringify(all))}catch(e){}
 const extra=state.overlay?1:0;
 if(state.overlay){state.overlay=null;document.documentElement.classList.remove('overlay-open');
  const box=$('#overlay');if(box)box.innerHTML=''}
 const dist=state.navDepth+extra;
 if(dist>0){homeResetPending=true;history.go(-dist);return}
 history.replaceState({td:0},'',location.pathname+location.search+'#/');
 state.navDepth=0;armHomeBarrier();navStore();render()}
function toast(msg){const t=$('#toast');t.innerHTML=`<span>${esc(msg)}</span>`;t.classList.add('show');
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2600)}
/* v970 — البانر: سحب أصلي من المتصفح (scroll-snap) بدل سحب JS، والصور كاملة بلا أي قص.
   السبب: السحب اليدوي (touchmove + preventDefault + transform من JS) كان يقطع اللمس عن
   الـcompositor فيطلع تعليق. هلق المتصفح نفسه هو اللي بيسحب، وما في أي preventDefault.
   الـscale: من view-timeline إذا المتصفح بيدعمها (بلا JS إطلاقًا)، وإلا من scroll listener
   passive + rAF واحد لكل إطار يتوقف لما يهدى السحب.
   الصور الطبيعية (1280×611 · 1280×609 · 1280×720 · 1280×549) مختلفة، فكل شريحة بتاخد
   ارتفاع صورتها من naturalWidth/Height والحاوية بارتفاع أطول شريحة: بلا قص وبلا قفزة. */
function bindBanner(){const track=$('[data-banner]');if(!track)return;
 const slides=$$('.slide',track),n=+track.dataset.n||slides.length;
 if(n<2){track.style.justifyContent='center';return}
 const SIDE=.90,mqM=matchMedia('(max-width:899px)'),mqH=matchMedia('(hover:hover)');
 const M={cw:0,step:1,c:[],rtl:false};
 let raf=null,settleT=null,autoT=null,wheelT=null,cur=1,paused=false,ro=null,autoRAF=0;
 /* المقاسات تُقاس مرة واحدة هنا فقط (تحميل/ريزايز/تغيّر ارتفاع الصور) وبإحداثيات
    نسبية لا تعتمد على اتجاه الصفحة: لا offsetLeft ولا scrollLeft داخل حلقة الرسم */
 const measure=()=>{const cs=getComputedStyle(track),tr=track.getBoundingClientRect();
  M.rtl=cs.direction==='rtl';M.dir=M.rtl?-1:1;M.cw=tr.width||1;
  const cx=tr.left+M.cw/2;
  const W=slides[0].offsetWidth||1,g=parseFloat(cs.columnGap||cs.gap);
  M.step=W+(isNaN(g)?0:g);
  M.sl0=track.scrollLeft;
  /* M.c[k] = بُعد مركز الشريحة عن مركز الشاشة وقت القياس. مع تغيّر التمرير يتحرك
     المحتوى بمقدار ‎-dir*(sl-sl0)‎ فيصير البُعد ‎M.c[k]+dir*(sl-sl0)‎ */
  M.c=slides.map(s=>{const r=s.getBoundingClientRect();return r.left+r.width/2-cx})};
 const dist=k=>Math.abs(M.c[k]+M.dir*(track.scrollLeft-M.sl0));
 const targetOf=k=>M.sl0-M.dir*M.c[k];
 const nearest=()=>{let b=0,bd=1e18;for(let k=0;k<slides.length;k++){const d=dist(k);if(d<bd){bd=d;b=k}}return b};
 
 /* v991 — تصغير موحّد على الشريحة كلها: scale(0.88) عند الطرف و1.000 عند المركز، محسوب من بعد الشريحة عن المركز.
   بلا perspective وبلا translateZ وبلا rotateY وبلا brightness، وبلا أي تغيير بالعرض أو الارتفاع أو object-fit. */
 const SCALE=.88;
 const paint=()=>{
  for(let k=0;k<slides.length;k++){const d=dist(k),t=M.step>0?Math.min(1,d/M.step):0;
   const v=t<.0015?'none':'scale('+(1-(1-SCALE)*t).toFixed(4)+')';
   const s=slides[k];
   if(s.__sc!==v){s.__sc=v;s.style.transform=v}
   if(s.__fl){s.__fl='';s.style.filter=''}}};
 const setActive=k=>{const i=+slides[k].dataset.i||0;
  $$('[data-dots] i').forEach((d,ix)=>d.classList.toggle('on',ix===i));
  slides.forEach(s=>{if(s.hasAttribute('aria-hidden'))s.classList.remove('active');
   else s.classList.toggle('active',(+s.dataset.i||0)===i)})};
 /* التمرير البرمجي بالإحداثيات المحسوبة نفسها: لا scrollIntoView ولا حساب اتجاه هنا */
 const scrollTo=(k,smooth)=>{const i=Math.max(0,Math.min(slides.length-1,k));if(!slides[i])return;
  const to=targetOf(i);
  try{track.scrollTo({left:to,behavior:smooth&&!reducedMotion()?'smooth':'auto'})}catch(e){track.scrollLeft=to}};
 const goTo=k=>scrollTo(k,true),snapTo=k=>scrollTo(k,false);
 /* v991: التقليب التلقائي بزمن ثابت 350ms (متل digishi) بدل smooth الافتراضي اللي بيتغير بالمسافة */
 const animTo=(k,ms)=>{const i=Math.max(0,Math.min(slides.length-1,k));if(!slides[i])return;
  const to=targetOf(i),from=track.scrollLeft;
  if(reducedMotion()){track.scrollLeft=to;return}
  /* snap لازم يتوقف أثناء الحركة اليدوية وإلا المتصفح يقفز للشريحة فورًا */
  track.style.scrollSnapType='none';
  const t0=performance.now();
  cancelAnimationFrame(autoRAF);
  const step=t=>{const p=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-p,3);
   track.scrollLeft=from+(to-from)*e;
   if(p<1)autoRAF=requestAnimationFrame(step);
   else track.style.scrollSnapType=''};
  autoRAF=requestAnimationFrame(step)};
 const kick=()=>{clearTimeout(autoT);if(paused||document.hidden||!track.isConnected||reducedMotion())return;
  autoT=setTimeout(()=>{if(!track.isConnected||paused||document.hidden)return;animTo(nearest()+1,350)},10000)};
 const pause=()=>{paused=true;clearTimeout(autoT);cancelAnimationFrame(autoRAF);track.style.scrollSnapType=''};
 const resume=()=>{paused=false;kick()};
 /* نهاية الحركة: النسختان الطرفيتان تقفزان إلى أصلهما بلا أي فرق مرئي (نفس البكسلات) */
 const onSettle=()=>{const b=nearest();
  if(b===0)snapTo(slides.length-2);
  else if(b===slides.length-1)snapTo(1);
  else{cur=b;setActive(b);window.__tdBannerIdx=Math.max(1,Math.min(n,b))}
  kick()};
 const onScroll=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=null;paint()});
  clearTimeout(settleT);settleT=setTimeout(onSettle,150)};
 const remeasure=()=>{if(!track.isConnected){if(ro)ro.disconnect();return}measure();snapTo(cur);paint()};
 /* ارتفاع الشريحة = نسبة صورتها الطبيعية: لا قص ولا شرائط */
 const arCache=new Map();
 const applyAr=(key,w,h,force)=>{if(!w||!h)return;arCache.set(key,[w,h]);
  const r=w/h;
  slides.forEach(sl=>{const im=sl.querySelector('img');if(!im)return;
   if((im.dataset.raw||im.currentSrc||im.src||'')!==key)return;
   if(!force&&sl.__ar===r)return;sl.__ar=r;
   sl.style.aspectRatio=mqM.matches?w+' / '+h:''})};
 const arOf=im=>{if(!im||!im.naturalWidth||!im.naturalHeight)return;
  const key=im.dataset.raw||im.currentSrc||im.src||'';if(!key)return;
  const wh=arCache.get(key)||[im.naturalWidth,im.naturalHeight];
  applyAr(key,wh[0],wh[1])};
 slides.forEach(sl=>{const im=sl.querySelector('img');if(!im)return;
  im.draggable=false;
  if(im.complete&&im.naturalWidth)arOf(im);
  im.addEventListener('load',()=>arOf(im),{passive:true})});
 measure();snapTo(1);cur=1;setActive(1);paint();window.__tdBannerIdx=1;
 if(window.ResizeObserver){ro=new ResizeObserver(remeasure);ro.observe(track)}
 addEventListener('resize',remeasure,{passive:true});
 if(mqM.addEventListener)mqM.addEventListener('change',()=>{arCache.forEach((wh,key)=>applyAr(key,wh[0],wh[1],true));remeasure()});
 track.addEventListener('scroll',onScroll,{passive:true});
 if('onscrollend' in window)track.addEventListener('scrollend',onSettle,{passive:true});
 track.addEventListener('pointerdown',pause,{passive:true});
 track.addEventListener('pointerup',resume,{passive:true});
 track.addEventListener('pointercancel',resume,{passive:true});
 track.addEventListener('wheel',()=>{pause();clearTimeout(wheelT);wheelT=setTimeout(resume,700)},{passive:true});
 track.addEventListener('focusin',pause,{passive:true});
 track.addEventListener('focusout',resume,{passive:true});
 if(mqH.matches){track.addEventListener('mouseenter',pause,{passive:true});track.addEventListener('mouseleave',resume,{passive:true})}
 track.addEventListener('keydown',e=>{if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  e.preventDefault();goTo(nearest()+(e.key==='ArrowLeft'?1:-1))});
 document.addEventListener('visibilitychange',()=>{if(!track.isConnected){clearTimeout(autoT);clearTimeout(settleT);return}
  if(document.hidden){clearTimeout(autoT);cancelAnimationFrame(raf);raf=null;cancelAnimationFrame(autoRAF);track.style.scrollSnapType=''}else kick()});
 kick()}
/* ---------- سلة: إضافة ودمج ---------- */
function addToCart(p,color,size,qty){
 const raw=(color&&p.colorImages&&p.colorImages[color])||p.image;
 const image=(raw&&!raw.startsWith('data:'))?raw:''; /* لا data: في localStorage */
 const found=state.cart.find(i=>i.id===p.id&&i.color===color&&i.size===size);
 if(found)found.qty=Math.min(20,found.qty+qty);
 else state.cart.push({id:p.id,name:p.name,image,size,color,qty,selected:true,
  priceSyp:priceOf(p).cur,origin:p.origin});
 saveCart()}
function updateCartBadges(pop){
 const n=cartCount();
 $$('.hdr-cart,.bn-item[data-hash="#/cart"],.prod-top [data-hash="#/cart"]').forEach(btn=>{
  let b=btn.querySelector('.count-badge');
  if(n&&!b){b=document.createElement('span');b.className='count-badge num';btn.appendChild(b)}
  if(b){b.textContent=n;b.hidden=!n;
   if(pop&&!reducedMotion()&&b.animate)b.animate([{transform:'scale(.6)'},{transform:'scale(1.3)',offset:.55},{transform:'scale(1)'}],{duration:340,easing:'cubic-bezier(.22,1,.36,1)'})}});
 if(pop&&!reducedMotion()){const bn=$('.bn-item[data-hash="#/cart"] svg');
  if(bn&&bn.animate)bn.animate([{transform:'none'},{transform:'translateY(-3px) scale(1.1)',offset:.4},{transform:'none'}],{duration:380,easing:'cubic-bezier(.22,1,.36,1)'})}}
/* نية اللمس/الاقتراب: صورة المنتج الكبيرة تُطلب عند أول لمس للكرت
   (أو وقوف الفأرة عليه) فتصل قبل فتح الصفحة، والضغطة تُرى بنفس الإطار.
   لا تحميل مسبق مع توفير البيانات أو 2G، وكل صورة مرة واحدة. */
const intentSeen=new Set();let pressEl=null,pressXY=null;
const intentWarm=id=>{const p=state.byId?.get(id);if(!p||!p.image)return;
 const c=navigator.connection||{};if(c.saveData||/2g/.test(c.effectiveType||''))return;
 const url=imgUrl(p.image,640,p.updatedAt);if(!url||intentSeen.has(url))return;
 intentSeen.add(url);const pre=new Image();pre.decoding='async';
 pre.onload=()=>loadedImgUrls.add(url);pre.src=url};
document.addEventListener('pointerdown',e=>{
 /* ضغط القلب أو أي زر داخل البطاقة يحرّكه وحده، لا البطاقة كلها */
 if(e.target.closest?.('button,input,select,textarea,[data-act="fav"]'))return;
 if(e.target.closest?.('a:not(.card-link)'))return;
 const hit=e.target.closest?.('[data-act="open-product"]');
 const card=hit?.closest?.('.card');
 if(hit){intentWarm(hit.dataset.id);
  if(card){pressEl=card;pressXY=[e.clientX,e.clientY];
   card.classList.add('pressing')}}},{passive:true});
document.addEventListener('pointermove',e=>{
 if(pressEl&&pressXY&&Math.abs(e.clientX-pressXY[0])+Math.abs(e.clientY-pressXY[1])>10){
  pressEl.classList.remove('pressing');pressEl=null}},{passive:true});
['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,()=>{
 if(pressEl){pressEl.classList.remove('pressing');pressEl=null}},{passive:true}));
let hoverTimer=0;
document.addEventListener('pointerover',e=>{
 if(e.pointerType!=='mouse')return;
 const card=e.target.closest?.('[data-act="open-product"]');
 clearTimeout(hoverTimer);
 if(card)hoverTimer=setTimeout(()=>intentWarm(card.dataset.id),110)},{passive:true});
function flyToCart(){
 if(reducedMotion()){updateCartBadges(true);return}
 const img=$('.gallery img.main.ld')||$('.gallery img.main');
 const target=$('.hdr-cart')?.offsetParent?$('.hdr-cart'):($('.bn-item[data-hash="#/cart"]')||$('.prod-top [data-hash="#/cart"]'));
 if(!img||!target||!img.animate){updateCartBadges(true);return}
 const a=img.getBoundingClientRect(),b=target.getBoundingClientRect();
 if(!a.width||!b.width){updateCartBadges(true);return}
 const clone=img.cloneNode();clone.removeAttribute('data-src');
 clone.className='fly-clone';
 clone.style.cssText=`left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
 document.body.appendChild(clone);
 const dx=(b.left+b.width/2)-(a.left+a.width/2),dy=(b.top+b.height/2)-(a.top+a.height/2);
 const anim=clone.animate([
  {transform:'translate(0,0) scale(1)',opacity:.96},
  {transform:`translate(${dx*.55}px,${dy*.72-46}px) scale(.42)`,opacity:.92,offset:.58},
  {transform:`translate(${dx}px,${dy}px) scale(.07)`,opacity:.25}],
  {duration:540,easing:'cubic-bezier(.3,.7,.3,1)'});
 anim.onfinish=()=>{clone.remove();updateCartBadges(true)};
 anim.oncancel=()=>clone.remove();
 setTimeout(()=>clone.remove(),760)}
function validateSelection(p){const cols=colorsOf(p),sizes=p.sizes||[];
 if(p.inStock===false){toast('نفدت كمية هذا المنتج حاليًا');return false}
 if(!priceOf(p).cur){toast('سعر هذا المنتج يُؤكَّد مع الإدارة قبل الطلب');return false}
 const need=k=>{toast(k==='size'?'اختر المقاس أولاً':'اختر اللون أولاً');
  const t=document.querySelector(`[data-opt="${k}"]`),r=document.querySelector(`[data-opt-row="${k}"]`);
  document.querySelectorAll('.opt-title.need,.opt-row.need').forEach(e=>e.classList.remove('need'));
  if(t)t.classList.add('need');if(r)r.classList.add('need');
  if(t)t.scrollIntoView({behavior:'smooth',block:'center'});return false};
 if(sizes.length&&!state.prod.size)return need('size');
 if(cols.length&&!state.prod.color)return need('color')
 return true}
function saveDraftFromForm(form){if(!form)return;const fd=new FormData(form);const d=state.draft;
 for(const k of['name','phone','countryCode','gov','address','notes','coupon','shamRef'])
  if(fd.get(k)!==null)d[k]=String(fd.get(k));
 d.consent=!!form.querySelector('[name=consent]')?.checked;
 lsSet(K.draft,{...d,consent:false})}

/* ---------- Turnstile: لا تجاوز صامت، لا إعادة توكن مستهلك، لا حلقة خطأ ---------- */
const tsConfigured=()=>{const k=String(cfg().turnstileSiteKey||'').trim();
 return/^[A-Za-z0-9_-]{10,}$/.test(k)&&!k.includes('placeholder')};
let tsErrors=0,tsScriptPromise=null,tsWatchdog=null;
let tsTried=false;
function tsMsg(text){if(!tsTried)return;const slot=$('[data-ts]');if(!slot)return;
 let m=slot.parentElement.querySelector('[data-ts-msg]');
 if(!text){m?.remove();return}
 if(!m){m=document.createElement('p');m.dataset.tsMsg='1';
  m.style.cssText='color:var(--muted);font-size:12px;font-weight:700;line-height:1.8';
  slot.after(m)}
 m.textContent=text}
function resetTurnstile(){
 state.tsToken='';state.tsState='idle';
 try{if(window.turnstile&&state.tsWidgetId!=null)
  window.turnstile.reset(state.tsWidgetId)}catch(e){}}
function loadTurnstileScript(){
 if(window.turnstile)return Promise.resolve();
 if(tsScriptPromise)return tsScriptPromise;
 tsScriptPromise=new Promise((res,rej)=>{
  const sc=document.createElement('script');sc.dataset.tsScript='1';
  sc.async=true;sc.defer=true;
  sc.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  /* مهلة صريحة: سكربت محجوب/عالق لا يعلّق تأكيد الطلب للأبد */
  const timer=setTimeout(()=>{sc.remove();tsScriptPromise=null;rej(new Error('ts-timeout'))},12000);
  sc.onload=()=>{clearTimeout(timer);res()};
  sc.onerror=()=>{clearTimeout(timer);sc.remove();tsScriptPromise=null;rej(new Error('ts-load'))};
  document.head.appendChild(sc)});
 return tsScriptPromise}
function mountTurnstile(force){
 const slot=$('[data-ts]');if(!slot)return;
 if(!tsConfigured()){state.tsState='unconfigured';
  slot.innerHTML='';return}
 if(!force&&state.tsToken&&slot.dataset.mounted)return;
 if(slot.dataset.mounting)return;slot.dataset.mounting='1';
 loadTurnstileScript().then(()=>{
  delete slot.dataset.mounting;
  if(!document.body.contains(slot)||!window.turnstile)return;
  /* إزالة الويدجت القديم قبل أي إعادة: لا ويدجتات يتيمة ولا توكن من عقدة ميتة */
  try{if(state.tsWidgetId!=null&&window.turnstile.remove)
   window.turnstile.remove(state.tsWidgetId)}catch(e){}
  slot.innerHTML='';state.tsToken='';state.tsState='loading';state.tsFailed=false;tsMsg('');
  clearTimeout(tsWatchdog);tsWatchdog=setTimeout(()=>{if(!state.tsToken){state.tsFailed=true;state.tsState='timeout';
   tsMsg('التحقق الأمني تأخر؛ يمكنك تأكيد الطلب الآن وسنتحقق بطريقة بديلة آمنة.')}},9000);
  state.tsWidgetId=window.turnstile.render(slot,{
   sitekey:String(cfg().turnstileSiteKey).trim(),appearance:'interaction-only',
   theme:document.documentElement.dataset.theme==='dark'?'dark':'light',
   language:'ar',retry:'auto','retry-interval':4000,
   callback:t=>{state.tsToken=t;state.tsState='ready';state.tsFailed=false;clearTimeout(tsWatchdog);tsErrors=0;tsMsg('')},
   'expired-callback':()=>{state.tsToken='';state.tsState='expired';
    try{window.turnstile.reset(state.tsWidgetId)}catch(e){}},
   'error-callback':()=>{state.tsToken='';state.tsState='error';tsErrors++;
    /* لا تدمير لعقدة الويدجت ولا إعادة تركيب فورية: كانت حلقة كل ٢٫٥ ثانية.
       إعادة واحدة هادئة، وبعدها رسالة ثابتة والمحاولة عند ضغط التأكيد. */
    if(tsErrors<=1){tsMsg('تعذّر إكمال التحقق الأمني؛ جارٍ إعادة المحاولة…');
     setTimeout(()=>{if(document.body.contains(slot))resetTurnstile()},4000)}
    else tsMsg('تعذّر إكمال التحقق الأمني؛ تحقق من الاتصال ثم اضغط تأكيد الطلب للمحاولة من جديد.')}});
  slot.dataset.mounted='1';
 }).catch(()=>{delete slot.dataset.mounting;state.tsState='error';state.tsFailed=true;
  tsMsg('تعذّر تحميل التحقق الأمني؛ يمكنك تأكيد الطلب الآن وسنتحقق بطريقة بديلة آمنة.')})}

/* ---------- طلب: عقد v814 ---------- */
function orderId(){const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';
 const buf=new Uint32Array(10);crypto.getRandomValues(buf);
 for(const n of buf)s+=chars[n%chars.length];return'ORD-'+s}
async function fileToDataUrl(file){if(!file||!file.size)return'';
 if(file.size>3*1024*1024)throw new Error('صورة الإشعار كبيرة؛ اختر صورة أصغر من 3MB.');
 return await new Promise((res,rej)=>{const r=new FileReader();
  r.onload=()=>res(String(r.result));r.onerror=rej;r.readAsDataURL(file)})}
async function placeOrder(form){
 if(state.placing)return;saveDraftFromForm(form);
 const err=$('[data-form-err]');const fail=m=>{err.hidden=false;err.textContent=m;err.scrollIntoView({behavior:'smooth',block:'center'})};
 err.hidden=true;
 if(form.querySelector('[name=company_website]').value)
  return fail('تعذّر إرسال الطلب؛ تحقق من البيانات وحاول مجددًا.');
 const d=state.draft,t=cartTotals(),sel=selItems();
 if(!sel.length)return fail('لا أصناف متاحة محددة في السلة.');
 if(state.partial&&state.cart.some(i=>i.selected&&!state.byId.get(i.id)))return fail('الكتالوج لم يكتمل تحميله بعد؛ انتظر لحظة ثم أعد التأكيد حتى لا يسقط أي صنف من طلبك.');
 const phone=normalizePhone(d.countryCode||'+963',d.phone);
 const extra=payMethodById(d.method);
 const method=(t.allGlobal&&d.method==='shamcash')?'shamcash':(t.allGlobal&&extra?String(extra.id):'direct');
 const needsReceipt=method==='shamcash'||!!extra;
 const receiptFile=needsReceipt?form.querySelector('[name=shamReceipt]')?.files?.[0]:null;
 const fName=form.querySelector('[name=name]'),fPhone=form.querySelector('[name=phone]'),
  fAddr=form.querySelector('[name=address]'),fConsent=form.querySelector('[name=consent]'),
  fSham=form.querySelector('[name=shamRef]'),fReceipt=form.querySelector('[name=shamReceipt]');
 if(!validateFields([
  {el:fName,ok:!!d.name.trim(),msg:'أدخل الاسم الكامل.'},
  {el:fName,ok:d.name.trim().length<=80,msg:'الاسم طويل جدًا؛ اختصره وحاول مجددًا.'},
  {el:fPhone,ok:!!d.phone.trim(),msg:'أدخل رقم الهاتف / واتساب.'},
  {el:fPhone,ok:!d.phone.trim()||((d.countryCode||'+963')==='+963'?/^\+9639\d{8}$/.test(phone):(phone.startsWith(d.countryCode)&&/^\+\d{8,15}$/.test(phone))),
   msg:(d.countryCode||'+963')==='+963'?'رقم الهاتف السوري يجب أن يبدأ بـ 09 ويتكون من 10 أرقام.':'أدخل رقم هاتف صحيحًا للدولة المختارة من القائمة.'},
  {el:fAddr,ok:!!d.address.trim(),msg:'أدخل العنوان والتفاصيل.'},
  {el:fAddr,ok:d.address.trim().length<=300,msg:'العنوان طويل جدًا؛ اختصره وحاول مجددًا.'},
  {el:fConsent,ok:!!d.consent,msg:'وافق على الشروط والأحكام وسياسة الخصوصية قبل تثبيت الطلب.'},
  ...(needsReceipt?[
   {el:fReceipt,ok:!!receiptFile,msg:'صورة إشعار التحويل إجبارية — أرفقها لإتمام الطلب.'}]:[])
 ],err))return;
 if(d.notes.trim().length>600)
  return fail('الملاحظات طويلة جدًا؛ اختصرها وحاول مجددًا.');
 let fillMs=Math.max(0,Date.now()-(state.checkoutAt||Date.now()));
 tsTried=true;
 if(tsConfigured()&&!state.tsToken&&!state.tsFailed&&fillMs<6500){
  mountTurnstile();
  const waitBtn=form.querySelector('[type=submit]');
  if(waitBtn){waitBtn.disabled=true;waitBtn.textContent='جارٍ إكمال التحقق الأمني…'}
  const deadline=(state.checkoutAt||Date.now())+9000;
  while(!state.tsToken&&!state.tsFailed&&Date.now()<deadline)
   await new Promise(r=>setTimeout(r,250));
  if(waitBtn){waitBtn.disabled=false;
   waitBtn.innerHTML=`${I.shield} تأكيد الطلب • ${moneyHtml(cartTotals().total)}`}
  fillMs=Math.max(0,Date.now()-(state.checkoutAt||Date.now()))}
 /* v998: لما الويدجت يفشل كان الإرسال يمشي فورًا بالمسار الاحتياطي ولو fillMs<6000،
    والووركر يرفضه form_too_fast فيظهر للزبون «تعذّر إرسال الطلب». ننتظر لحد ٦٥٠٠ms
    قبل الإرسال بالمسار الاحتياطي، وكذلك لو ما في مفتاح Turnstile مضبوط أصلًا. */
 if(!state.tsToken&&(!tsConfigured()||state.tsFailed)&&fillMs<6500){
  const waitBtn=form.querySelector('[type=submit]');
  if(waitBtn){waitBtn.disabled=true;waitBtn.textContent='جارٍ تأكيد الطلب…'}
  await new Promise(r=>setTimeout(r,6500-fillMs));
  if(waitBtn){waitBtn.disabled=false;
   waitBtn.innerHTML=`${I.shield} تأكيد الطلب • ${moneyHtml(cartTotals().total)}`}
  fillMs=Math.max(0,Date.now()-(state.checkoutAt||Date.now()))}
 const tsFallback=!state.tsToken&&(!tsConfigured()||state.tsFailed||fillMs>=6500);
  if(tsFallback)tsMsg('تحققنا بطريقة بديلة آمنة — طلبك بيمشي عادي.');
 if(receiptFile&&receiptFile.type&&!receiptFile.type.startsWith('image/'))
  return fail(extra?'صورة إشعار التحويل يجب أن تكون ملف صورة.':'صورة إشعار شام كاش يجب أن تكون ملف صورة.');
 if(receiptFile&&receiptFile.size>3*1024*1024)
  return fail('صورة الإشعار كبيرة؛ اختر صورة أصغر من 3MB.');
 state.placing=true;
 const submitBtn=form.querySelector('[type=submit]');if(submitBtn){submitBtn.disabled=true;submitBtn.textContent='جارٍ تثبيت الطلب…'}
 try{
  const receipt=needsReceipt?await fileToDataUrl(receiptFile):'';
  const items=sel.map(i=>{const p=state.byId.get(i.id),unit=cartLine(i).unit;
   const unitFinal=state.couponApplied?roundSyp(unit*(1-state.couponApplied.percent/100)):unit;
   const img=(i.color&&p&&p.colorImages&&p.colorImages[i.color])||(p?p.image:i.image);
   return{id:i.id,productId:i.id,name:p?p.name:i.name,
    image:(img&&!img.startsWith('data:'))?img:'',size:i.size,color:i.color,qty:i.qty,
    origin:p?p.origin:i.origin,unitSyp:unit,unitSypFinal:unitFinal,lineSyp:unitFinal*i.qty,
    priceSyp:unitFinal,price:unitFinal}});
  if(!state.pendingOrderId)state.pendingOrderId=orderId();
  const payload={id:state.pendingOrderId,createdAt:Date.now(),source:'web-v'+VER,status:'قيد المراجعة',
   priceLock:'v661',
   /* عقد الووركر: customer اسم نصي (كائن كان يصل الإدارة «[object Object]»)،
      والتفاصيل الكاملة في customerDetails لمن يقرأها */
   customer:d.name.trim(),
   customerDetails:{name:d.name.trim(),phone,gov:state.gov||d.gov,address:d.address.trim()},
   name:d.name.trim(),phone,gov:state.gov||d.gov,address:d.address.trim(),notes:d.notes.trim(),
   items,subtotalSyp:t.sub,discountSyp:t.discount,totalSyp:t.total,totalUsd:(rateGlobal()>0?+(t.total/rateGlobal()).toFixed(2):0),
   coupon:state.couponApplied?{code:state.couponApplied.code,percent:state.couponApplied.percent}:null,
   couponCode:state.couponApplied?state.couponApplied.code:'',
   legal:LEGAL,invoiceLegalText:LEGAL.invoiceFooter,
   termsUrl:LEGAL.termsUrl,privacyUrl:LEGAL.privacyUrl,
   paymentMethod:method,turnstileToken:state.tsToken||'',verify:state.tsToken?{mode:'turnstile',fillMs}:(tsFallback?{mode:'fallback',fillMs,reason:'ts-timeout',honeypot:form.querySelector('[name=company_website]').value||''}:{mode:'turnstile',fillMs}),
   /* clientId نفسه الخاص بالدردشة: به يصل إشعار حالة الطلب لهذا الجهاز؛
      الووركر يتحقق من صيغته ويحفظه بالطلب وorderStatus. */
   clientId:clientId(),
   /* الهوية تُرسل فقط مع جلسة حقيقية وتوكنها؛ الووركر يتحقق ويختم */
   userEmail:state.user?.uid?(state.user.email||''):'',uid:state.user?.uid||'',userUid:state.user?.uid||'',
   apiBase:orderBase(),aiProxyUrl:aiBase(),
   tracking:{id:null,phoneLast4:phone.slice(-4)}};
  payload.tracking.id=payload.id;
  if(extra){payload.paymentMethod=String(extra.id);payload.payMethodLabel=String(extra.name);
   payload.payMethodAccount=String(extra.account);
   if(d.shamRef.trim())payload.payRef=d.shamRef.trim();
   if(receipt)payload.payReceipt=receipt;
   payload.notes=(payload.notes?payload.notes+'\n':'')+'دفع '+String(extra.name)+(d.shamRef.trim()?' — رقم العملية: '+d.shamRef.trim():' — صورة الإشعار مرفقة')}
  else if(method==='shamcash'){if(d.shamRef.trim())payload.shamCashTxId=d.shamRef.trim();
   payload.shamCashAccount=cfg().shamCashName||cfg().shamCashNumber||'';
   payload.shamCashCurrency='SYP';payload.shamCashAmountText=fmt(t.total)+' ل.س';
   if(receipt)payload.shamCashReceipt=receipt;
   payload.notes=(payload.notes?payload.notes+'\n':'')+'دفع شام كاش'+(d.shamRef.trim()?' — رقم العملية: '+d.shamRef.trim():' — صورة الإشعار مرفقة')}
  const base=orderBase();
  const ctl=new AbortController();const timer=setTimeout(()=>ctl.abort(),25000);
  const ordHdrs={'Content-Type':'application/json'};
  if(state.user?.uid){try{const tok=await accountToken();
   if(tok)ordHdrs.Authorization='Bearer '+tok}catch(e){}}
  let res;try{try{res=await fetch(base+'/api/create-order',{method:'POST',signal:ctl.signal,
   headers:ordHdrs,body:JSON.stringify(payload)})}
  catch(netErr){if(!ordHdrs.Authorization)throw netErr;
   /* ووركر قديم يرفض Authorization في preflight: نفس رقم الطلب بلا توكن */
   delete ordHdrs.Authorization;
   res=await fetch(base+'/api/create-order',{method:'POST',signal:ctl.signal,
    headers:ordHdrs,body:JSON.stringify(payload)})}}
  finally{clearTimeout(timer)}
  const out=await res.json().catch(()=>({}));
  if(!res.ok||out.ok===false){const code=String(out.error||'');
   throw new Error({turnstile_failed:'التحقق الأمني لم يكتمل؛ انتظر لحظة ثم أعد التأكيد.',bot_detected:'تعذّر إرسال الطلب؛ تحقق من البيانات وحاول مجددًا.',
    rate_limited:'محاولات كثيرة خلال وقت قصير؛ انتظر دقيقة ثم أعد المحاولة.',
    origin_not_allowed:'تعذّر إرسال الطلب من هذا الرابط؛ افتح المتجر من رابطه الرسمي.',
    missing_fields:'أكمل الاسم ورقم الهاتف والعنوان.',
    empty_items:'لا أصناف متاحة محددة في السلة.',
    bad_total:'تعذّر حساب إجمالي الطلب؛ حدّث السلة وحاول مجددًا.'}[code]
    ||out.message||'تعذّر إرسال الطلب؛ حاول مجددًا.')}
  const finalId=out.id||out.orderId||payload.id;
  state.orders=[...state.orders,{id:finalId,status:'قيد المراجعة',total:t.total,date:Date.now(),
   phone:d.phone||state.profile.phone||'',
   items:sel.map(i=>{const{unit}=cartLine(i),pr=state.byId.get(i.id);
    return{id:i.id,name:pr?.name||i.name||'',image:(i.color&&pr&&pr.colorImages&&pr.colorImages[i.color])||pr?.image||i.image||'',color:i.color||'',size:i.size||'',
     qty:i.qty,unit:state.couponApplied?roundSyp(unit*(1-state.couponApplied.percent/100)):unit,origin:pr?.origin||i.origin||'local'}})}].slice(-50);
  lsSet(K.orders,state.orders);scheduleAccountSync(true);
  const ordered=new Set(sel.map(i=>i.id+'|'+i.size+'|'+i.color));
  state.cart=state.cart.filter(i=>!ordered.has(i.id+'|'+i.size+'|'+i.color));saveCart();
  state.couponApplied=null;state.tsToken='';state.tsState='idle';state.pendingOrderId=null;
  state.draft={...state.draft,notes:'',coupon:'',shamRef:'',consent:false,method:'direct'};
  lsSet(K.draft,state.draft);
  orderNotif({id:finalId,items:sel.map(i=>({image:(state.byId.get(i.id)||{}).image||i.image||''}))},
   'placed','تم استلام طلبك','طلبك '+finalId+' قيد المراجعة، وسنؤكد معك المقاس واللون قبل التنفيذ.');
  state.placing=false;state.justOrdered={id:finalId,total:t.total};try{sessionStorage.setItem('td_ins_order','1')}catch(e){}trackInsight('order_placed',{});navigate('#/track');
 }catch(e){state.placing=false;resetTurnstile(); /* التوكن أحادي: لا يُعاد بعد فشل */
  /* بلا إعادة رسم: تبقى صورة الإشعار والحقول كما هي لإعادة المحاولة بنفس رقم الطلب */
  const btn=form.querySelector('[type=submit]');
  if(btn){btn.disabled=false;btn.innerHTML=`${I.shield} تأكيد الطلب • ${moneyHtml(cartTotals().total)}`}
  const err2=$('[data-form-err]');if(err2){err2.hidden=false;
   err2.textContent=((e&&e.name==='AbortError')?'انقطع الاتصال أثناء الإرسال؛ أعد المحاولة وسيُستخدم رقم الطلب نفسه.':
    (e.message||'تعذّر إرسال الطلب.'))+' لم يُرسل طلبك ولم تُفرغ سلتك.';
   err2.scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'center'})}}}

/* ---------- Auth: Google وبريد فقط، اختياري دائمًا ----------
   إعدادات المتجر الحية لا تحمل firebaseConfig أصلًا (سبب «غير مهيأ»)،
   فالأساس هو إعداد مشروع Firebase العلني نفسه الذي كان مدمجًا في الموقع
   القديم؛ أي firebaseConfig/firebaseApiKey يصل من الإدارة يعلو عليه. */
const FB_FALLBACK={apiKey:'AIzaSyAx_wnozJ5s8H1hfjV6VwTM7Ikhc3pJTfo',authDomain:'bushra-online-4f2d7.firebaseapp.com',
 projectId:'bushra-online-4f2d7',databaseURL:RTDB};
function firebaseConfig(){let c=cfg().firebaseConfig;
 if(typeof c==='string'){try{c=JSON.parse(c)}catch(e){c=null}}
 let out=(c&&typeof c==='object'&&c.apiKey)?{...FB_FALLBACK,...c}
  :(()=>{const k=String(cfg().firebaseApiKey||'').trim();
   return k?{...FB_FALLBACK,apiKey:k}:FB_FALLBACK})();
 /* v903: نطاق الدخول = نطاق الموقع نفسه (نفس مشروع Firebase وصفحة
    المعالج تُخدم عليه) فلا يفتح رابطًا غريبًا ولا تحجبه حماية الطرف
    الثالث في المتصفحات — سبب «The requested action is invalid». */
 try{const h=location.hostname;
  if(/(^|\.)(web\.app|firebaseapp\.com)$/.test(h))out={...out,authDomain:h}}catch(e){}
 return out}
const authConfigured=()=>!!firebaseConfig().apiKey;
let fbApp=null,fbPromise=null;
const scriptReady=src=>/firebase-app-compat/.test(src)?!!window.firebase
 :/firebase-auth-compat/.test(src)?!!(window.firebase&&window.firebase.auth):false;
function loadScriptOnce(src){return new Promise((res,rej)=>{
 /* v944: مهلة 8 ثوانٍ — سكربت محجوب/عالق بلا load/error كان يعلّق تسجيل الخروج بلا نهاية */
 let settled=false;
 const done=()=>{if(!settled){settled=true;clearTimeout(timer);res()}},
  fail=()=>{if(!settled){settled=true;clearTimeout(timer);
   rej(new Error('تعذّر تحميل خدمة تسجيل الدخول؛ تحقق من الاتصال وحاول مجددًا.'))}},
  timer=setTimeout(fail,8000);
 let s=document.querySelector('script[src="'+src+'"]');
 if(s){
  /* v946: وسم موجود أطلق load قبل ربط المستمع — لا حدث يصل، فلا ننتظر المهلة ونفشل الخروج:
     وجود كائن المكتبة نفسه يعني أنه نُفِّذ، والمهلة تبقى شبكة أمان للسكربت العالق */
  if(s.dataset.loaded||scriptReady(src))return done();
  s.addEventListener('load',()=>{s.dataset.loaded='1';done()},{once:true});
  s.addEventListener('error',fail,{once:true});return}
 s=document.createElement('script');s.src=src;
 s.onload=()=>{s.dataset.loaded='1';done()};s.onerror=fail;
 document.head.appendChild(s)})}
async function loadFirebase(){if(fbApp)return fbApp;
 if(!authConfigured())
  throw new Error('تسجيل الدخول غير مهيأ حاليًا في إعدادات المتجر؛ يمكنك التسوق والطلب كاملًا دون حساب.');
 if(fbPromise)return fbPromise;
 fbPromise=(async()=>{
  await loadScriptOnce('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
  await loadScriptOnce('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js');
  fbApp=window.firebase.apps&&window.firebase.apps.length
   ?window.firebase.app():window.firebase.initializeApp(firebaseConfig());
  /* جلسة دائمة على الجهاز: لا يُطلب الدخول من جديد كل مرة */
  try{await window.firebase.auth().setPersistence(
   window.firebase.auth.Auth.Persistence.LOCAL)}catch(e){}
  /* حالة الدخول الحقيقية من Firebase لا من التخزين المحلي وحده */
  window.firebase.auth().onAuthStateChanged(u=>{
   if(!u&&nativeAuthToken())return; /* جلسة التطبيق الأصلية لا تُمسح */
   const had=!!state.user;setUser(u);
   if(u)pullAccountSync(u);
   if(had!==!!u&&state.route.name==='account')render()});
  try{const rr=await window.firebase.auth().getRedirectResult();
   if(rr&&rr.user){sessionStorage.removeItem('td_google_redirect');
    setUser(rr.user);toast('أهلاً بك — بياناتك تُحفظ وتتزامن في حسابك');
    if(state.route.name==='account')render()}}catch(e){}
  return fbApp})();
 try{return await fbPromise}catch(e){fbPromise=null;throw e}}
function setUser(u){state.user=u?{uid:u.uid,name:u.displayName||u.name||'',email:u.email||'',photo:u.photoURL||u.photo||'',emailVerified:u.emailVerified===true,provider:(u.providerData&&u.providerData[0]&&u.providerData[0].providerId)||u.provider||''}:null;
 if(state.user)lsSet(K.user,state.user);
 else{localStorage.removeItem(K.user);syncPulledFor='';syncHash='';
  syncPullDoneFor='';syncPullAt=0}}
/* ---------- مزامنة الحساب: كل شيء على البريد، لسنين ----------
   نفس عقد الموقع القديم /users/{uid}/profile بتوكن Firebase، بلا حذف:
   السلة/المفضلة الفارغة لا تُرسل null (كان يمسح سحابة الزبون)، بل
   طوابع زمنية تقرر الأحدث، فلا يضيع شيء ولا تعود سلة مُفرغة عمدًا. */
let syncTimer=null,syncHash='',syncPulledFor='',syncPullDoneFor='',syncPullAt=0,syncPullBusy=false;
const syncStatus=t=>{const el=$('[data-sync-status]');if(el)el.textContent=t};
async function accountToken(){const nt=nativeAuthToken();if(nt)return nt;
 const rt=await refreshNativeToken();if(rt)return rt;
 if(isApp())return '';
 try{await loadFirebase();
 const u=window.firebase.auth().currentUser;
 return u?await u.getIdToken():''}catch(e){return''}}
/* حارس تبديل الحساب على نفس الجهاز: بيانات حساب سابق لا تتسرب
   لحساب جديد (سلة/مفضلة/طلبات/بروفايل/محادثة)، وبيانات الزائر
   قبل أول دخول تندمج في حسابه كما يتوقع. */
function guardAccountOwner(uid){
 const owner=String(lsGet('td_account_owner_uid','')||'');
 if(owner&&owner!==uid){
  state.cart=[];state.wish=new Set();state.orders=[];state.profile={};state.chatMsgs=[];
  for(const k of[K.cart,K.wish,K.orders,K.profile,'td_chat_aliases_v1',
   'td_cloud_order_ids_v1','trendab_chat_outbox_v1','bushra_client_id_v1',
   'td_cart_edited_at','td_cart_cleared_at','td_wish_edited_at','td_profile_edited_at'])
   try{localStorage.removeItem(k)}catch(e){}
  clientId(); /* معرّف محادثة جديد: خيط الحساب السابق لا يُربط بالجديد */
 }
 lsSet('td_account_owner_uid',uid)}
function accountPayload(){const prof=state.profile||{};
 const profAt=+lsGet('td_profile_edited_at',0)||0;
 const cartAt=+lsGet(K.cartEdited,0)||0,cartClearedAt=+lsGet(K.cartCleared,0)||0;
 const wishAt=+lsGet('td_wish_edited_at',0)||0;
 const cloudOrderIds=lsGet('td_cloud_order_ids_v1',[]);
 const payload={updatedAt:Date.now(),email:state.user?.email||'',
  clientId:clientId(),
  profileUpdatedAt:profAt,cartUpdatedAt:cartAt,cartClearedAt,
  wishlistUpdatedAt:wishAt,
  orderIds:[...new Set([...(Array.isArray(cloudOrderIds)?cloudOrderIds:[]),
   ...state.orders.map(o=>String(o.id)).filter(Boolean)])].slice(-100),
  theme:document.documentElement.dataset.theme==='dark'?'dark':'light',
  themeUpdatedAt:+lsGet('td_theme_edited_at',0)||0,
  gov:state.gov||'',govUpdatedAt:+lsGet('td_gov_edited_at',0)||0,
  recentSearches:recentSearches()};
 /* حقل فارغ بلا تعديل مقصود لا يُرسل أصلًا: جهاز جديد لا يمسح سحابة
    الحساب قبل اكتمال الدمج، والتفريغ المقصود له طابعه الزمني. */
 if(profAt>0||prof.name)payload.name=String(prof.name||state.user?.name||'').slice(0,120);
 if(profAt>0||prof.phone){payload.phone=String(prof.phone||'').slice(0,40);
  payload.countryCode=String(prof.countryCode||'+963').slice(0,6)}
 if(profAt>0||prof.address)payload.address=String(prof.address||'').slice(0,300);
 if(state.cart.length)payload.cart=state.cart.slice(0,80).map(i=>({id:i.id,productId:i.id,
   name:String(i.name||'').slice(0,140),
   image:(i.image&&!i.image.startsWith('data:'))?i.image.slice(0,500):'',
   size:String(i.size||'').slice(0,60),color:String(i.color||'').slice(0,60),
   qty:Math.min(20,Math.max(1,+i.qty||1)),selected:i.selected!==false,
   origin:i.origin==='global'?'global':'local',priceSyp:+i.priceSyp||0}));
 else if(cartClearedAt>0)payload.cart=null; /* إفراغ مقصود: عقد النيتف نفسه */
 if(state.wish.size)payload.wishlist=[...state.wish].slice(0,200);
 else if(wishAt>0)payload.wishlist=null;
 return payload}
function scheduleAccountSync(immediate){if(!state.user?.uid)return;
 /* لا دفع قبل سحب ودمج أول: وإلا مسح جهازٌ جديد سحابةَ الحساب */
 if(syncPullDoneFor!==state.user.uid){pullAccountSync(state.user,true).catch(()=>{});return}
 clearTimeout(syncTimer);
 const run=async()=>{if(!state.user?.uid)return;
  const payload=accountPayload();
  const hash=JSON.stringify({...payload,updatedAt:0});
  if(!immediate&&hash===syncHash)return;
  const tok=await accountToken();if(!tok)return;
  try{const res=await fetch(RTDB+'/users/'+encodeURIComponent(state.user.uid)+
    '/profile.json?auth='+encodeURIComponent(tok),
    {method:'PATCH',headers:{'Content-Type':'application/json'},
     body:JSON.stringify(payload)});
   if(res.ok){syncHash=hash;syncStatus('محفوظ ومتزامن في حسابك ✓')}
   else syncStatus('تعذّرت المزامنة الآن؛ بياناتك محفوظة على الجهاز وستتزامن لاحقًا')}
  catch(e){syncStatus('تعذّرت المزامنة الآن؛ بياناتك محفوظة على الجهاز وستتزامن لاحقًا')}};
 if(immediate)run();else syncTimer=setTimeout(run,1800)}
function mergeCloudOrders(list){
 if(!Array.isArray(list)||!list.length)return;
 const map=new Map(state.orders.map(o=>[String(o.id),o]));
 for(const e of list){if(!e||!e.id)continue;
  const prev=map.get(String(e.id))||{};
  map.set(String(e.id),{...prev,id:String(e.id),
   status:e.status||prev.status||'قيد المراجعة',
   total:+e.totalSyp||+e.total||prev.total||0,
   date:+e.ts||+e.date||prev.date||Date.now(),
   phone:e.phone||prev.phone||'',
   items:Array.isArray(e.items)&&e.items.length?e.items.map(it=>({id:it.id||it.productId||'',
    name:it.name||'',image:it.image||'',color:it.color||'',size:it.size||'',
    qty:it.qty||1,unit:+it.unit||+it.unitSypFinal||+it.unitSyp||0,
    origin:it.origin||'local'})):(prev.items||[])})}
 state.orders=[...map.values()].sort((a,b)=>(+a.date||0)-(+b.date||0)).slice(-100);
 lsSet(K.orders,state.orders)}
async function pullAccountSync(u,force){
 if(!u?.uid||syncPullBusy)return;
 if(!force&&syncPullDoneFor===u.uid&&Date.now()-syncPullAt<60000)return;
 syncPullBusy=true;syncPulledFor=u.uid;
 try{guardAccountOwner(u.uid);
  const tok=u.getIdToken?await u.getIdToken():await accountToken();
  if(!tok){syncPulledFor='';return}
  const res=await fetch(RTDB+'/users/'+encodeURIComponent(u.uid)+
   '/profile.json?auth='+encodeURIComponent(tok)+'&t='+Date.now(),{cache:'no-store'});
  if(res.ok){const p=await res.json();
   if(p&&typeof p==='object'){
    /* محادثة موحّدة: معرّف الحساب يُتبنّى كما في التطبيق، والقديم
       يبقى alias يُربط ويُنسخ تاريخه عند أول فتح للدردشة */
    if(typeof p.clientId==='string')adoptCanonicalCid(p.clientId);
    /* البروفايل حقلًا حقلًا: الأحدث يفوز، والفراغ يُملأ من الطرف الآخر */
    const localProfAt=+lsGet('td_profile_edited_at',0)||0;
    const cloudProfAt=+p.profileUpdatedAt||+p.updatedAt||0;
    const cloudNewer=cloudProfAt>=localProfAt;
    const pick=(local,cloud)=>cloudNewer?(cloud||local||''):(local||cloud||'');
    state.profile={name:pick(state.profile.name,p.name),
     phone:pick(state.profile.phone,p.phone),
     countryCode:pick(state.profile.countryCode,p.countryCode)||'+963',
     address:pick(state.profile.address,p.address)};
    lsSet(K.profile,state.profile);
    if(cloudNewer&&cloudProfAt>localProfAt)lsSet('td_profile_edited_at',cloudProfAt);
    /* المفضلة: اتحاد — لا يضيع محفوظ من أي جهاز */
    if(Array.isArray(p.wishlist)&&p.wishlist.length){
     const before=state.wish.size;
     p.wishlist.forEach(id=>state.wish.add(String(id)));
     if(state.wish.size!==before){lsSet(K.wish,[...state.wish]);
      if(!(+lsGet('td_wish_edited_at',0)>0))lsSet('td_wish_edited_at',+p.wishlistUpdatedAt||Date.now())}}
    /* السلة: اتحاد بلا مسح، إلا إفراغ مقصود أحدث من تعديل الطرف الآخر */
    const cloudCart=migrateCart(Array.isArray(p.cart)?p.cart:[]);
    const cloudCartAt=+p.cartUpdatedAt||+p.updatedAt||0;
    const cloudClearedAt=+p.cartClearedAt||0;
    const localCartAt=+lsGet(K.cartEdited,0)||0;
    const localClearedAt=+lsGet(K.cartCleared,0)||0;
    if(cloudClearedAt>localCartAt&&cloudClearedAt>=cloudCartAt&&!cloudCart.length){
     if(state.cart.length){state.cart=[];lsSet(K.cart,state.cart)}
     lsSet(K.cartCleared,cloudClearedAt);lsSet(K.cartEdited,Math.max(localCartAt,cloudClearedAt))}
    else if(localClearedAt>cloudCartAt&&!state.cart.length){
     /* إفراغنا المحلي الأحدث يبقى، والدفع التالي يعمّمه */
    }else if(cloudCart.length){
     const key=i=>String(i.id)+'|'+(i.size||'')+'|'+(i.color||'');
     const map=new Map(state.cart.map(i=>[key(i),i]));
     for(const ci of cloudCart){const ex=map.get(key(ci));
      if(ex){ex.qty=Math.max(+ex.qty||1,+ci.qty||1);
       if(!ex.name)ex.name=ci.name;if(!ex.image)ex.image=ci.image;
       ex.selected=ex.selected!==false||ci.selected!==false}
      else map.set(key(ci),ci)}
     state.cart=[...map.values()].slice(0,80);lsSet(K.cart,state.cart);
     lsSet(K.cartEdited,Math.max(localCartAt,cloudCartAt,Date.now()))}
    /* المظهر: الأحدث بطابعه؛ جهاز جديد بلا طابع يأخذ مظهر الحساب */
    if(p.theme&&(+p.themeUpdatedAt||0)>(+lsGet('td_theme_edited_at',0)||0)){
     applyTheme(p.theme==='dark');try{localStorage.setItem(K.theme,p.theme)}catch(e){}
     lsSet('td_theme_edited_at',+p.themeUpdatedAt||Date.now())}
    if(p.gov&&GOVS.includes(p.gov)&&
     ((+p.govUpdatedAt||0)>(+lsGet('td_gov_edited_at',0)||0)||!lsGet(K.gov,null))){
     state.gov=p.gov;lsSet(K.gov,p.gov);
     if(+p.govUpdatedAt>0)lsSet('td_gov_edited_at',+p.govUpdatedAt)}
    if(Array.isArray(p.recentSearches)&&p.recentSearches.length){
     const merged=[...recentSearches(),...p.recentSearches.map(String)]
      .filter((v,i,a)=>v&&a.findIndex(x=>normSearch(x)===normSearch(v))===i).slice(0,6);
     lsSet('td_recent_searches_v1',merged)}
    if(Array.isArray(p.orderIds)&&p.orderIds.length){
     const prev=lsGet('td_cloud_order_ids_v1',[]);
     lsSet('td_cloud_order_ids_v1',[...new Set([...(Array.isArray(prev)?prev:[]),
      ...p.orderIds.map(String)])].slice(-100))}}}
  /* الطلبات عبر الووركر بتوكن موثّق (uid + إيميل قديم)، لا استعلام
     RTDB مباشر يفتح /orders. الاحتياط المباشر فقط إن كان الووركر قديمًا. */
  let ordersOk=false,ordersReason='';
  try{const r2=await fetch(orderBase()+'/api/account-orders',{method:'POST',
    headers:{'Content-Type':'application/json',Authorization:'Bearer '+tok},
    body:'{}',cache:'no-store'});
   if(r2.ok){const d2=await r2.json().catch(()=>null);
    if(d2&&Array.isArray(d2.orders)){mergeCloudOrders(d2.orders);ordersOk=true}
    else ordersReason='empty-response'}
   else ordersReason='http-'+r2.status;
  }catch(e){ordersReason='network'}
  /* لا احتياط RTDB مباشر للطلبات: /orders ليست للعميل أبدًا،
     والووركر بتوكن موثّق هو العقد الوحيد. */
  state.ordersSync={ok:ordersOk,reason:ordersReason,at:Date.now()};
  syncPullDoneFor=u.uid;syncPullAt=Date.now();syncHash='';
  scheduleAccountSync(true);
  if(['account','cart','fav','track'].includes(state.route.name))render();
  if(state.route.name==='chat')syncChat(true)}
 catch(e){syncPulledFor=''}
 finally{syncPullBusy=false}}


function authErr(err){const code=(err&&err.code)||'';
 if(code.includes('popup-closed')||code.includes('cancelled'))return'أُلغي تسجيل الدخول.';
 if(code.includes('network'))return'تعذّر الاتصال؛ تحقق من الإنترنت وحاول مجددًا.';
 if(code.includes('unauthorized-domain'))return'تسجيل Google غير مفعّل على نطاق الموقع بعد؛ تواصل معنا.';
 if(code.includes('operation-not-allowed'))return'تسجيل الدخول غير مفعّل بعد؛ تواصل معنا.';
 if(code.includes('popup-blocked'))return'المتصفح حجب نافذة Google؛ اسمح بالنوافذ المنبثقة لهذا الموقع ثم حاول مجددًا.';
 if(code.includes('too-many-requests'))return'محاولات كثيرة؛ انتظر قليلًا ثم حاول مجددًا.';
 if(code.includes('disallowed-useragent'))return'تسجيل Google لا يعمل داخل هذا المتصفح؛ افتح الموقع بالمتصفح.';
 if(code.includes('account-exists'))return'هذا الحساب مسجل بطريقة أخرى؛ تواصل معنا.';
 if(code.includes('internal-error'))return'تعذّر إتمام تسجيل الدخول حاليًا؛ حاول مجددًا.';
 return(err&&/[\u0600-\u06FF]/.test(err.message||''))?err.message:'تعذّر تسجيل الدخول حاليًا؛ حاول مجددًا.'}
/* v903: داخل التطبيق الدخول أصلي داخلي عبر الجسر، ممنوع فتح المتصفح
   أو رابط Firebase. التطبيق يرد على tdCompleteGoogleFromApp. */
let nativeGooglePending=null;
function nativeBridge(){try{const b=window.TrendABAndroid||window.TrendABNative;
 return b&&typeof b.startNativeGoogleSignIn==='function'?b:null}catch(e){return null}}
function nativeAuthToken(){try{const o=lsGet('td_native_auth',null);
 if(o&&o.idToken&&o.exp&&o.exp>Date.now()+60000&&(!state.user?.uid||o.uid===state.user.uid))return o.idToken}catch(e){}
 return ''}
let nativeTokenPending=null;
function refreshNativeToken(){const b=nativeBridge();
 if(!b||typeof b.refreshNativeAuthToken!=='function')return Promise.resolve('');
 if(nativeTokenPending)return nativeTokenPending;
 nativeTokenPending=new Promise(resolve=>{const done=v=>{nativeTokenPending=null;resolve(v||'')};
  window.__tdNativeTokenDone=done;setTimeout(()=>done(nativeAuthToken()),12000);
  try{b.refreshNativeAuthToken()}catch(e){done('')}});
 return nativeTokenPending}
window.showToast=m=>{toast(String(m||''));
 if(nativeGooglePending){const r=nativeGooglePending;nativeGooglePending=null;
  r.reject(new Error(String(m||'تعذّر تسجيل دخول Google')))}};
window.tdCompleteGoogleFromApp=obj=>{
 try{obj=typeof obj==='string'?JSON.parse(obj):obj}catch(e){obj=null}
 let pl=null;try{pl=obj&&obj.idToken?JSON.parse(atob(String(obj.idToken).split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))):null}catch(e){}
 if(!obj||!obj.email||!obj.uid||!obj.idToken||!pl||String(pl.sub||pl.user_id||'')!==String(obj.uid)||
   (pl.email&&String(pl.email).toLowerCase()!==String(obj.email).toLowerCase())||(pl.exp&&pl.exp*1000<Date.now()+30000)){
  if(nativeGooglePending){const r=nativeGooglePending;nativeGooglePending=null;
   r.reject(new Error('تعذّر تسجيل دخول Google داخل التطبيق؛ حاول مجددًا.'))}
  return}
 if(obj.idToken){let exp=Date.now()+50*60000;
  try{const pl=JSON.parse(atob(obj.idToken.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));
   if(pl.exp)exp=pl.exp*1000}catch(e){}
  lsSet('td_native_auth',{uid:String(obj.uid),idToken:String(obj.idToken),exp})}
 if(window.__tdNativeTokenDone){const d=window.__tdNativeTokenDone;window.__tdNativeTokenDone=null;d(String(obj.idToken))}
 const u={uid:String(obj.uid),name:String(obj.name||state.user?.name||''),email:String(obj.email),
  photo:String(obj.photo||state.user?.photo||'')};
 state.user=u;lsSet(K.user,u);
 toast('أهلاً بك — بياناتك تُحفظ وتتزامن في حسابك');render();
 pullAccountSync(u,true);
 if(nativeGooglePending){const r=nativeGooglePending;nativeGooglePending=null;r.resolve(u)}};
async function googleSignIn(){
 const bridge=nativeBridge();
 if(bridge)return new Promise((resolve,reject)=>{
  nativeGooglePending={resolve,reject};
  setTimeout(()=>{if(nativeGooglePending){nativeGooglePending=null;
   reject(new Error('أُلغي تسجيل الدخول.'))}},180000);
  try{bridge.startNativeGoogleSignIn()}
  catch(e){nativeGooglePending=null;
   reject(new Error('تعذّر فتح تسجيل دخول Google داخل التطبيق؛ حاول مجددًا.'))}});
 if(isApp())throw new Error('تسجيل Google داخل هذا الإصدار من التطبيق غير متاح؛ حدّث التطبيق، ولن نفتح المتصفح.');
 await loadFirebase();
 const provider=new window.firebase.auth.GoogleAuthProvider();
 provider.setCustomParameters({prompt:'select_account'});
 try{const cred=await window.firebase.auth().signInWithPopup(provider);
  setUser(cred.user);toast('أهلاً بك — بياناتك تُحفظ وتتزامن في حسابك');render()}
 catch(e){const code=(e&&e.code)||'';
  if(/popup-blocked|operation-not-supported|web-storage-unsupported/.test(code)){
   sessionStorage.setItem('td_google_redirect','1');
   await window.firebase.auth().signInWithRedirect(provider);return}
  throw e}}
/* تحديث موضعي للمنتج: لا إعادة رسم كاملة ترمش عند لون/مقاس/كمية/صورة */
function updateHint(p){const h=$('.buy-bar .hint'),bp=$('[data-buy-price]');if(!h&&!bp)return;
 const cols=colorsOf(p),sizes=p.sizes||[],cur=priceOf(p).cur,qty=state.prod.qty||1;
 if(bp&&cur)bp.innerHTML=moneyHtml(cur*qty);
 if(h)h.innerHTML=p.inStock===false?'غير متاح للطلب حاليًا':!cur?'السعر يُؤكَّد مع الإدارة قبل الطلب':
  (qty>1?('سعر القطعة '+moneyHtml(cur)+' × <span class="num">'+qty+'</span>'):
  ((!state.prod.size&&sizes.length)||(!state.prod.color&&cols.length)?'اختر المقاس واللون أولاً':'جاهز للإضافة'))}
/* معرض الصور: نقطة التزام واحدة — الصورة والعدّاد (نصًا وaria) والنقاط
   والمصغرات تتحدث معًا في كل مسار، جاهزة كانت الصورة أم لا، بلا خروج مبكر.
   كل طلب صورة يحمل رمز جيل: رد متأخر لصورة سابقة لا يُعرض أبدًا.
   التحميل المسبق للتالية والسابقة فقط، بمقاس المعرض الموحّد نفسه الذي
   تعرضه الصفحة وintentWarm، فلا إعادة تنزيل بمقاس آخر. */
const galReady=new Map();      /* url -> صورة مفكوكة الشفرة */
let galPreloadToken=0,galGen=0,galRaceCancel=null;
const galPreloadImgs=new Set();
function galTargetW(){return 640}
function galPreload(p){
 if(!p)return;
 const token=++galPreloadToken;
 for(const im of galPreloadImgs){try{im.src=''}catch(e){}}
 galPreloadImgs.clear();
 const imgs=prodImages(p);if(imgs.length<2)return;
 const idx=Math.min(state.prod.img,imgs.length-1);
 /* التالية والسابقة فقط — لا كل صور المنتج */
 const want=[imgs[(idx+1)%imgs.length],imgs[(idx-1+imgs.length)%imgs.length],...imgs.slice(0,6)];
 const urls=[...new Set(want.filter(u=>u&&typeof u==='string'&&!u.startsWith('data:'))
  .map(u=>imgUrl(u,galTargetW(),p.updatedAt)).filter(Boolean))]
  .filter(u=>!galReady.has(u)&&!loadedImgUrls.has(u));
 if(!urls.length)return;
 const run=()=>{
  if(token!==galPreloadToken)return;
  for(const url of urls){
   const im=new Image();im.decoding='async';galPreloadImgs.add(im);
   const done=ok=>{galPreloadImgs.delete(im);
    if(ok&&token===galPreloadToken){galReady.set(url,im);loadedImgUrls.add(url);
     if(galReady.size>24)galReady.delete(galReady.keys().next().value)}};
   im.onload=()=>{if(im.decode)im.decode().then(()=>done(true),()=>done(true));else done(true)};
   im.onerror=()=>done(false);
   im.src=url}};
 /* لا ننافس الصورة الحالية: الجيران بعد جاهزيتها أو مهلة قصيرة */
 const main=$('.gallery img.main');
 if(main&&!main.classList.contains('ld')){
  const go=()=>{clearInterval(iv);clearTimeout(tm);run()};
  const iv=setInterval(()=>{if(!main.isConnected||main.classList.contains('ld'))go()},120);
  const tm=setTimeout(go,2500);
  return}
 run()}
/* v976: معرض المنتج شريط أفقي أصلي (scroll-snap) — سحب المتصفح نفسه، بلا معالجة لمس */
function galUi(i,n){
 const cnt=$('[data-gal-count]');
 if(cnt){cnt.textContent=(i+1)+' / '+n;const w=cnt.closest('.gal-count');if(w)w.setAttribute('aria-label','صورة '+(i+1)+' من '+n)}
 $$('[data-gal-dots] i').forEach((d,k)=>d.classList.toggle('on',k===i));
 $$('.thumb').forEach((t,k)=>t.classList.toggle('on',k===i))}
const galRtl=el=>getComputedStyle(el).direction==='rtl';
function galLeft(tr,k){const w=tr.clientWidth||1;return galRtl(tr)?-k*w:k*w}
function galIdx(tr,n){const w=tr.clientWidth||1;const x=Math.abs(tr.scrollLeft);return Math.max(0,Math.min(n-1,Math.round(x/w)))}
function galGoTo(i,smooth=true){
 const tr=$('[data-gal-track]');if(!tr)return;
 const n=tr.children.length;if(!n)return;
 const k=((i%n)+n)%n;
 state.prod.img=k;galUi(k,n);
 try{tr.scrollTo({left:galLeft(tr,k),behavior:(smooth&&!reducedMotion())?'smooth':'auto'})}
 catch(e){tr.scrollLeft=galLeft(tr,k)}}
function bindGalTrack(){
 const tr=$('[data-gal-track]');if(!tr||tr.__bound)return;
 tr.__bound=true;
 const n=tr.children.length;if(!n)return;
 const start=Math.max(0,Math.min(state.prod.img||0,n-1));
 requestAnimationFrame(()=>{try{tr.scrollLeft=galLeft(tr,start)}catch(e){}});
 let raf=null;
 tr.addEventListener('scroll',()=>{
  if(raf)return;
  raf=requestAnimationFrame(()=>{raf=null;
   const i=galIdx(tr,n);
   if(i!==state.prod.img){state.prod.img=i;galUi(i,n)}});
 },{passive:true});
}
function updateGallery(p,dir,rebuildThumbs){
 const imgs=prodImages(p);
 const idx=Math.max(0,Math.min(state.prod.img,imgs.length-1));
 state.prod.img=idx;
 const src=imgs[idx],gen=++galGen;
 if(galRaceCancel){try{galRaceCancel()}catch(e){}galRaceCancel=null}
 /* الالتزام البصري أولًا ودائمًا: عدّاد ونقاط ومصغرات تطابق المؤشر الآن */
 const cnt=$('[data-gal-count]');
 if(cnt){cnt.textContent=(idx+1)+' / '+imgs.length;
  cnt.closest('.gal-count')?.setAttribute('aria-label','صورة '+(idx+1)+' من '+imgs.length)}
 $$('[data-gal-dots] i').forEach((d,i)=>d.classList.toggle('on',i===idx));
 const thumbs=$('.thumbs');
 if(thumbs&&(rebuildThumbs||thumbs.children.length!==imgs.length)){
  thumbs.innerHTML=imgs.map((im,i)=>
   `<button class="thumb ${i===idx?'on':''}" data-act="thumb" data-i="${i}" aria-label="صورة ${i+1}">${imgTag(im,120,p.name+' — صورة '+(i+1),p.updatedAt,false,{direct:i===idx})}</button>`).join('');
  observeImgs(thumbs)}
 else $$('.thumb').forEach((t,i)=>t.classList.toggle('on',i===idx));
 const tr=$('[data-gal-track]');
 if(tr){tr.innerHTML=imgs.map((im,i)=>`<div class="gal-slide">${imgTag(im,640,p.name+' — صورة '+(i+1),p.updatedAt,true,{direct:i===idx}).replace('<img ','<img class="main" data-act="zoom" role="button" aria-label="تكبير الصورة" ')}</div>`).join('');
  requestAnimationFrame(()=>{try{tr.scrollLeft=galLeft(tr,idx)}catch(e){}});galPreload(p);return}
 const main=$('.gallery img.main');
 if(!main||!src)return;
 const paint=()=>{if(dir&&!reducedMotion()&&main.animate)main.animate(
   [{transform:`translateX(${dir>0?-16:16}px)`,opacity:.55},{transform:'none',opacity:1}],
   {duration:230,easing:'cubic-bezier(.22,1,.36,1)'})};
 if(src.startsWith('data:')){
  if(main.src!==src){main.removeAttribute('srcset');main.onload=()=>markReady(main);
   main.src=src;markReady(main);paint()}
  galPreload(p);return}
 const url=imgUrl(src,galTargetW(),p.updatedAt);
 main.dataset.src=url;main.dataset.raw=src;
 if(main.currentSrc===url||main.src===url){markReady(main);galPreload(p);return}
 if(galReady.has(url)||loadedImgUrls.has(url)){
  main.removeAttribute('srcset');main.src=url;markReady(main);paint();galPreload(p);return}
 /* غير جاهزة: تبقى الصورة السابقة معروضة حتى يصل الرد بنفس الجيل */
 galRaceCancel=raceImg(imgCandidates(url,src),u=>{
   if(gen!==galGen||!main.isConnected)return;
   galRaceCancel=null;main.removeAttribute('srcset');main.src=u;
   markReady(main);paint();galPreload(p)},
  ()=>{if(gen!==galGen||!main.isConnected)return;galRaceCancel=null;
   imgLoading.delete(main);imgSeen.delete(main);delete main.dataset.done;
   main.classList.remove('ld');main.removeAttribute('src');queueImg(main)})}
const globalOrderText=fd=>{const store=fd.get('store'),label=store==='aliexpress'?'AliExpress':store==='shein'?'SHEIN':'متجر آخر';
 return['طلب منتج من الخارج ('+label+')','الرابط: '+String(fd.get('url')||'').trim(),
 'الكمية: '+(fd.get('qty')||1),fd.get('color')?'اللون / الموديل: '+fd.get('color'):'',
 fd.get('size')?'المقاس: '+fd.get('size'):'',fd.get('notes')?'ملاحظات: '+fd.get('notes'):'',
 fd.get('name')?'الاسم: '+fd.get('name'):'',fd.get('phone')?'الهاتف: '+fd.get('phone'):'',
 'ممكن السعر النهائي بالليرة السورية؟'].filter(Boolean).join('\n')};
async function compressReviewPhoto(file){const url=URL.createObjectURL(file);
 try{const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url});
  const max=1100,sc=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
  const c=document.createElement('canvas');
  c.width=Math.max(1,Math.round(img.naturalWidth*sc));c.height=Math.max(1,Math.round(img.naturalHeight*sc));
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  let out=c.toDataURL('image/jpeg',.82);
  if(out.length>900000)out=c.toDataURL('image/jpeg',.62);
  if(out.length>1200000)throw new Error('big');return out;
 }finally{URL.revokeObjectURL(url)}}
/* ---------- أحداث مفوّضة واحدة ---------- */
document.addEventListener('click',async e=>{
 if(state.suppressClickUntil&&Date.now()<state.suppressClickUntil){e.preventDefault();e.stopPropagation();return}
 const el=e.target.closest('[data-act]');if(!el)return;
 /* روابط حقيقية (منتج/بحث): النقر العادي SPA بلا إعادة تحميل،
    وctrl/cmd/shift/وسط الفأرة يفتح تبويبًا جديدًا كما هو بلا ابتلاع */
 if(el.tagName==='A'&&(el.dataset.act==='open-product'||el.dataset.act==='open-search')){
  if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault()}
 const act=el.dataset.act;
 if(act==='ask-tip-close'){e.preventDefault();e.stopPropagation();const b=el.closest('[data-bubble]');if(b){b.classList.remove('on');b.classList.add('out')}try{sessionStorage.setItem('td_ask_tip','1')}catch(_){}askTipStop(true);return}
 if(act==='fav'){e.stopPropagation();const id=el.dataset.id;
  state.wish.has(id)?state.wish.delete(id):state.wish.add(id);saveWish();
  if(state.wish.has(id)&&!reducedMotion()){const sv=el.querySelector('svg');
   if(sv&&sv.animate)sv.animate([{transform:'scale(1)'},{transform:'scale(1.22)',offset:.4},{transform:'scale(1)'}],{duration:260,easing:'cubic-bezier(.22,1,.36,1)'})}
  $$(`[data-act="fav"][data-id="${CSS.escape(id)}"]`).forEach(b=>{
   b.classList.toggle('on',state.wish.has(id));b.setAttribute('aria-pressed',state.wish.has(id))});
  clearSwipeCache();scheduleSwipePrewarm();
  if(state.route.name==='fav')render();return}
 if(act==='open-search'){state.focusSearch=true;navigate('#/search');return}
 if(act==='open-product'){const oid=String(el.dataset.id||'');
  const cardEl=el.classList.contains('card-link')?el:el.closest('.card')?.querySelector('.card-link');
  if(cardEl)pendingCardAnchor={rk:routeKey(state.route),anchor:cardAnchorOf(cardEl)};
  if(!(state.route.name==='product'&&String(state.route.id)===oid))state.prod={id:null,color:'',size:'',qty:1,img:0,tab:'product',reviews:null};
  navigate('#/p/'+encodeURIComponent(oid));return}
 if(act==='search-term'||act==='search-all'){const q=el.dataset.q||'';saveRecentSearch(q);state.focusSearch=false;
  state.query=q;navigate('#/search?q='+encodeURIComponent(q));return}
 if(act==='clear-recent'){lsSet('td_recent_searches_v1',[]);
  const inp=document.querySelector('.searchbar-page input[name="q"]');if(inp)showSuggest(inp);return}
 if(act==='go'){navigate(el.dataset.hash);return}
 if(act==='home'){state.justOrdered=null;goHomeReset();return}
 if(act==='site-home'){e.preventDefault();if(state.overlay)closeOverlay();openSiteExternal();return}
 if(act==='success-dismiss'){state.justOrdered=null;render();return}
 if(act==='back'){if(state.overlay)closeOverlay();
  /* خروج فوري بلا حركة إغلاق تنزّل الصفحة أو تؤخر الرجوع */
  else if(state.navDepth>0){state.skipPageAnim=true;history.back()}
  else goHomeReset();return}
 if(act==='update-app'){e.preventDefault();const url=el.href||apkUrl();
  rememberAppUpdateDismissal();if(state.overlay)closeOverlay();
  setTimeout(()=>{location.href=url},state.overlay?0:180);return}
 if(act==='apk-missing'){e.preventDefault();toast('رابط تنزيل التطبيق يُجهَّز حاليًا — تابعنا قريبًا');return}
 if(act==='more'){const k=el.dataset.key;state.more[k]=(state.more[k]||0)+1;render();return}
 if(act==='top'){window.scrollTo({top:0,behavior:'smooth'});return}
 if(act==='drawer'){openOverlay('drawer');return}
 if(act==='close-overlay'){closeOverlay();return}
 if(act==='confirm-no'){closeOverlay();return}
 if(act==='confirm-yes'){const cb=pendingConfirm?.onConfirm;
  closeOverlay();const box=$('#overlay');box.innerHTML='';
  if(cb)await cb();return}
 if(act==='drawer-go'){if(el.dataset.hash==='#/'){state.justOrdered=null;goHomeReset();return}closeOverlay(true);state.navDepth++;navigate(el.dataset.hash,true);return}
 if(act==='drawer-about'){closeOverlay(true);history.replaceState({td:state.navDepth},'',location.href);location.href='/about.html';return}
 if(e.target.closest('[data-toggle]')){const d=el.nextElementSibling;if(d&&d.classList.contains('dsub')){const open=d.classList.toggle('open');el.querySelector('.arr').innerHTML=open?I.chevU:I.chevD}return}
 if(act==='cat-toggle'){const key=el.dataset.key,grp=el.closest('[data-cat-group]');
  const willOpen=state.catsOpen!==key;state.catsOpen=willOpen?key:'';
  $$('.allcat.open').forEach(g=>{if(g!==grp){g.classList.remove('open');
   g.querySelector('.cat-body')?.setAttribute('inert','');
   const h=g.querySelector('.allcat-head');h?.setAttribute('aria-expanded','false');
   const c=h?.querySelector('[data-cta]');if(c)c.innerHTML='تصفّحي الآن '+I.chevL}});
  grp?.classList.toggle('open',willOpen);el.setAttribute('aria-expanded',willOpen);
  const bd=grp?.querySelector('.cat-body');if(bd){if(willOpen)bd.removeAttribute('inert');else bd.setAttribute('inert','')}
  const cta=el.querySelector('[data-cta]');if(cta)cta.innerHTML=willOpen?'إغلاق '+I.chevU:'تصفّحي الآن '+I.chevL;
  /* صور الفرعيات تبدأ فور الفتح، لا تنتظر دورة المراقب وهي داخل قسم كان مغلقًا */
  if(willOpen&&grp)grp.querySelectorAll('.cat-sub-im img').forEach(im=>loadImg(im));
  if(willOpen&&grp)setTimeout(()=>grp.scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'nearest'}),60);
  return}
 if(act==='go-cat-name'){const nm=el.dataset.name||'';const c=mainCats().find(x=>x.label===nm||x.key===nm);navigate(subHash(c?c.key:nm,''));return}
 if(act==='go-cat'||act==='drawer-cat'){state.sub=el.dataset.sub||'';state.sort=state.sort||'best';
  if(el.dataset.key==='all'){state.justOrdered=null;
  /* تبويب «الكل» يكمل محل ما وقفت بالرئيسية؛ التصفير لزر الرئيسية السفلي وحده */
  if(state.route.name==='home'){goHomeReset();return}
  navigate('#/');return}
  if(act==='drawer-cat'){closeOverlay(true);state.navDepth++;navigate(subHash(el.dataset.key,el.dataset.sub||''),true);return}
  navigate(subHash(el.dataset.key,el.dataset.sub||''));return}
 if(act==='drawer-sub'){state.sub=el.dataset.sub;closeOverlay(true);
  state.navDepth++;navigate(subHash(el.dataset.key,el.dataset.sub),true);return}
 if(act==='dismiss-app'){lsSet(K.appDismissed,true);render();return}
 if(act==='photo-search'){const inp=$('[data-photo-input]');if(inp)inp.click();return}
 if(act==='ask'){try{if(el.closest('[data-bubble]')){sessionStorage.setItem('td_ask_tip','1');askTipStop(true)}}catch(_){}navigate('#/ai');return}
 if(act==='track'){navigate('#/track');return}
 if(act==='global-store'||act==='open-store'){openStoreApp(el.dataset.store);return}
 if(act==='global-select'){state.globalStore=el.dataset.store;render();return}
 if(act==='paste-url'){try{const t=await navigator.clipboard.readText();const inp=$('[data-form="global-order"] [name="url"]');
   if(inp&&t){inp.value=t.trim();inp.dispatchEvent(new Event('input',{bubbles:true}))}}catch(e){toast('الصق الرابط يدويًا داخل الحقل')}return}
 if(act==='global-wa'){const form=el.closest('form'),fd=new FormData(form);
  const store=fd.get('store'),url=String(fd.get('url')||'').trim();
  let hostW='';try{hostW=new URL(url).hostname}catch(e){}
  if(!/^https?:\/\//i.test(url)||!hostW){validateFields([{el:form.querySelector('[name=url]'),ok:false,
   msg:'الصق رابط منتج صحيحًا أولاً.'}],$('[data-global-err]'));return}
  location.href=waLink(globalOrderText(fd));return}
 if(act==='cancel-order'){const o=state.orders.find(x=>String(x.id)===el.dataset.id);if(!o)return;
  if(orderStage(o.status)!==0){toast('لا يمكن إلغاء الطلب بعد تأكيد الإدارة.');render();return}
  askConfirm({title:'إلغاء الطلب؟',msg:'هل أنت متأكد من إلغاء الطلب '+o.id+'؟',yes:'إلغاء الطلب',no:'تراجع',
   onConfirm:async()=>{const btn=$(`[data-act="cancel-order"][data-id="${CSS.escape(String(o.id))}"]`)||el;
  btn.disabled=true;btn.textContent='جارٍ إلغاء الطلب…';
  const last4=String(o.phone||state.profile.phone||state.draft.phone||'').replace(/\D/g,'').slice(-4);
  try{const base=orderBase();
   const d=await fetchJson(base+'/api/order-status',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({action:'cancel',id:o.id,phoneLast4:last4,clientId:clientId()})},12000);
   if(!d||d.ok===false)throw new Error(d?.error||'cancel');
   o.status='ملغي';lsSet(K.orders,state.orders);
   orderNotif(o,'cancelled','تم إلغاء طلبك','أُلغي الطلب '+o.id+' بنجاح.');
   render();toast('تم إلغاء طلبك '+o.id+' بنجاح.')}
  catch(e){btn.disabled=false;btn.textContent='إلغاء الطلب';
   toast(String(e&&e.message||'')==='too_late_to_cancel'?'أكّدت الإدارة هذا الطلب، لذلك لا يمكن إلغاؤه.':'تعذّر إلغاء الطلب الآن؛ حدّث التتبع أو تواصل معنا.');lastOrderSync=0;syncOrders()}
  }});return}
 if(act==='go-reviews'){state.prod.tab='reviews';delete state.reviewLists[String(state.prod.id)];render();window.scrollTo(0,0);return}
 if(act==='reviews-retry'){delete state.reviewLists[String(state.prod.id)];ensureProductReviews(state.prod.id);render();return}
 if(act==='review-open'){state.reviewForm={orderId:el.dataset.order,index:+el.dataset.i,stars:0,text:'',image:'',busy:false};
  render();setTimeout(()=>$('.review-form')?.scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'center'}),60);return}
 if(act==='review-close'){state.reviewForm=null;render();return}
 if(act==='review-star'&&state.reviewForm){const ta=$('[data-form="review"] textarea');
  if(ta)state.reviewForm.text=ta.value;state.reviewForm.stars=+el.dataset.v;render();
  setTimeout(()=>$('.review-form')?.scrollIntoView({block:'center'}),0);return}
 if(act==='review-photo-del'&&state.reviewForm){state.reviewForm.image='';render();return}
 if(act==='ai-quick'){askAi(el.dataset.q);return}
 if(act==='chat-retry'){const m=state.chatMsgs.find(x=>x.id===el.dataset.id);
  if(m&&m.failed){try{await sendChat(m.text,m.image||'',m.orderData||null,m)}catch(e){}}
  return}
 if(act==='chat-img-open'){const m=state.chatMsgs.find(x=>x.id===el.dataset.id);
  if(m&&chatImgOk(m.image))openOverlay('lightbox',
   `<div class="lightbox" role="dialog" aria-label="صورة الرسالة"><div class="lb-stage"><img class="lb-img" src="${esc(m.image)}" alt="صورة مرفقة في المحادثة"></div><button class="lb-x" data-act="zoom-close" aria-label="إغلاق">${I.x}</button></div>`);
  return}
 if(act==='notif-clear'){state.notifs=[];lsSet('bushra_notifs_v1',[]);render();return}
 if(act==='notif-open'){const n=(state.notifs||[]).find(x=>String(x.id)===el.dataset.id);
  if(n?.productId&&state.byId.has(String(n.productId)))navigate('#/p/'+encodeURIComponent(n.productId));
  else if(n?.targetUrl&&String(n.targetUrl).startsWith('#/'))navigate(n.targetUrl);return}
 if(act==='visual-search'){startVisualSearch();return}
 if(act==='visual-retry'){startVisualSearch(true);return}
 if(act==='visual-region'){selectVisualRegion(+el.dataset.i);return}
 if(act==='visual-full'){const fi=(state.visual.regions||[]).findIndex(r=>r.w>=1&&r.h>=1);
  if(fi>=0)selectVisualRegion(fi);
  else{state.visual.regionIdx=-1;paintRegionActive();animateCropTo({x:0,y:0,w:1,h:1});startVisualSearch()}
  return}
 if(act==='visual-sort'){state.visual.sort=el.dataset.v||'best';
  /* إعادة ترتيب العقد نفسها بلا إعادة بناء، فلا ترمش الصور ولا يقفز التمرير */
  setVisualRanked(state.visual.ranked||[]);
  $$('.visual-sort button').forEach(b=>{const on=b.dataset.v===state.visual.sort;
   b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  const grid=$('#visual-results .grid');if(grid)grid.classList.remove('enter');
  if(grid){const byVid=new Map([...grid.children].map(n=>[n.dataset.vid,n]));
   (state.visual.results||[]).forEach(x=>{const n=byVid.get(String(x.p.id));if(n)grid.appendChild(n)})}
  else paintVisual(state.visual.seq);
  return}
 if(act==='visual-admin'){if(!state.visual.url)return;
  const img=cropDataUrl(768,.82);if(!img||!img.startsWith('data:')){toast('تعذّر تجهيز الصورة؛ اخترها من جديد');return}
  try{await sendChat('طلب توفير / استفسار عن هذا الموديل بالصورة',img);
   navigate('#/chat');toast('أُرسلت الصورة للإدارة')}catch(e){toast('تعذّر إرسال الصورة؛ تحقق من الإنترنت')}return}
 if(act==='banner'){const a=el.dataset.action||'';
  if(a.startsWith('cat:')){const name=a.slice(4).trim();
   const alias={'إلكترونيات':'watches','ساعات':'watches','ساعات وإلكترونيات':'watches',
    'نساء':'women','رجال':'men','اطفال':'kids','أطفال':'kids','اكسسوارات':'acc','إكسسوارات':'acc'};
   const c=CATS.find(x=>x.key===name||x.cat===name||x.label===name);
   const key=c?c.key:alias[name];
   navigate(key&&key!=='all'?'#/cat/'+key:'#/')}return}
 if(act==='theme'){applyTheme(document.documentElement.dataset.theme!=='dark',true);scheduleAccountSync(true);return}
 if(act==='retry-load'){state.loadError=false;
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!sessionStorage.getItem('td_ins_order'))reportCartInsight('cart_abandoned')});
addEventListener('pagehide',()=>{if(!sessionStorage.getItem('td_ins_order'))reportCartInsight('cart_abandoned')});
render();loadData();setTimeout(()=>syncNotifs(false),2500);startPolling();return}
 if(act==='retry-orders'){state.ordersSync=null;syncPullDoneFor='';render();
  if(state.user?.uid)setTimeout(()=>pullAccountSync(state.user,true).catch(()=>{}),0);
  else toast('سجّل الدخول ليظهر لك كل طلباتك');return}
 /* منتج */
 const p=state.byId.get(state.prod.id);
 if(act==='prod-tab'){state.prod.tab=el.dataset.v;render();return}
 if(act==='zoom'&&p){lb={idx:Math.min(state.prod.img,prodImages(p).length-1),scale:1,tx:0,ty:0};
  openOverlay('lightbox',lightboxHtml(p,lb.idx));lbLoad(lb.idx);return}
 if(act==='zoom-close'){lb=null;closeOverlay();return}
 if(act==='zoom-nav'&&lb){lbShow(lb.idx+(+el.dataset.dir));return}
 if(act==='zoom-retry'&&lb){lbLoad(lb.idx);return}
 if(act==='thumb'&&p){galGoTo(+el.dataset.i);return}
 if(act==='gal'&&p){const n=prodImages(p).length;if(n<2)return;galGoTo((state.prod.img||0)+(+el.dataset.dir||1));return}
 if(act==='size'&&p){state.prod.size=el.dataset.v;
  $$('.size-btn').forEach(b=>{const on=b.dataset.v===state.prod.size;
   b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});document.querySelectorAll('[data-opt="size"].need,[data-opt-row="size"].need').forEach(e=>e.classList.remove('need'));updateHint(p);return}
 if(act==='color'&&p){state.prod.color=el.dataset.v;
  const _ci=(p.colorImages||{})[state.prod.color];
  const _imgs=prodImages(p);
  const _ix=_ci?_imgs.indexOf(_ci):-1;
  state.prod.img=_ix>=0?_ix:0;
  $$('.color-opt').forEach(b=>{const on=b.dataset.v===state.prod.color;
   b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});document.querySelectorAll('[data-opt="color"].need,[data-opt-row="color"].need').forEach(e=>e.classList.remove('need'));
  updateGallery(p,1,false);updateHint(p);return}
 if(act==='qty'){state.prod.qty=Math.min(20,Math.max(1,state.prod.qty+(+el.dataset.d)));
  const qb=$('.prod-body .qty b');if(qb){qb.textContent=state.prod.qty;
   if(!reducedMotion()&&qb.animate)qb.animate([{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:240})}
  const pp=state.byId.get(state.prod.id);if(pp)updateHint(pp);return}
 if(act==='add-cart'&&p){if(!validateSelection(p))return;
  /* صنف بلا سعر محسوب لا يدخل السلة: لا سعر مُخمَّن ولا إجمالي خاطئ */
  if(!priceOf(p).cur){toast('تعذّر تحديد سعر الصرف الآن — أعد المحاولة بعد لحظات');return}
  addToCart(p,state.prod.color,state.prod.size,state.prod.qty);
  state.pendingOrderId=null;flyToCart();toast('✓ تمت الإضافة');return}
 if(act==='buy-now'&&p){if(!validateSelection(p))return; /* للدفع داخل الموقع، لا واتساب أبدًا */
  const _ex=state.cart.find(i=>i.id===p.id&&i.color===state.prod.color&&i.size===state.prod.size);
  if(_ex)_ex.qty=state.prod.qty;else addToCart(p,state.prod.color,state.prod.size,state.prod.qty);
  state.pendingOrderId=null;
  /* «الآن» يعني هذا المنتج فقط: إلغاء تحديد أي أصناف سابقة */
  state.cart.forEach(i=>{i.selected=
   i.id===p.id&&i.color===state.prod.color&&i.size===state.prod.size});
  saveCart();navigate('#/checkout');return}
 if(act==='share-search'){const q=el.dataset.q||state.query||'';
  const url=location.origin+'/#/search?q='+encodeURIComponent(q);
  const title='بحث «'+q+'» — تريند أَب';
  if(navigator.share)navigator.share({title,text:title,url}).catch(()=>{});
  else if(navigator.clipboard)navigator.clipboard.writeText(url).then(()=>toast('تم نسخ رابط البحث')).catch(()=>toast(url));
  else toast(url);return}
 if(act==='quick-q'){const d=document.querySelector('[data-acc="'+el.dataset.target+'"]');
  if(d){d.open=true;d.scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'center'})}return}
 if(act==='order-support'){state.chatDraft='مرحبًا، أحتاج مساعدة بخصوص طلبي رقم '+(el.dataset.id||'');
  state.chatOrderId=el.dataset.id||'';location.hash='#/chat';return}
 if(act==='share-cat'){const url=location.origin+'/c/'+encodeURIComponent(el.dataset.key)+'/';const title=(el.dataset.title||'قسم')+' — تريند أَب';
  if(navigator.share)navigator.share({title,text:title,url}).catch(()=>{});
  else if(navigator.clipboard){navigator.clipboard.writeText(url);toast('نُسخ رابط القسم')}return}
 if(act==='share'&&p){const url=location.origin+'/p/'+encodeURIComponent(p.id)+'/';
  if(navigator.share)navigator.share({title:p.name,text:p.name+' — تريند أَب',url}).catch(()=>{});
  else if(navigator.clipboard){navigator.clipboard.writeText(url);toast('نُسخ رابط المنتج')}return}
 /* سلة */
 if(act==='select-all'){const valid=state.cart.filter(i=>cartLine(i).valid);
  const all=valid.length&&valid.every(i=>i.selected);
  state.cart.forEach(i=>i.selected=cartLine(i).valid?!all:false);saveCart();state.pendingOrderId=null;render();return}
 if(act==='toggle-item'){const i=state.cart[+el.dataset.i];
  if(!cartLine(i).valid){toast('هذا الصنف غير متاح للطلب حاليًا');return}
  i.selected=!i.selected;saveCart();state.pendingOrderId=null;render();return}
 const armCartUndo=(item,index,msg)=>{state.cartUndo={item,index,msg,until:Date.now()+10000};clearTimeout(window.__cartUndoTimer);window.__cartUndoTimer=setTimeout(()=>{if(state.cartUndo&&Date.now()>=state.cartUndo.until){state.cartUndo=null;if(state.route.name==='cart')render()}},10100)};
 if(act==='del-item'){const ix=+el.dataset.i,item=state.cart[ix];if(!item)return;
  state.cart.splice(ix,1);armCartUndo(item,ix,'حُذف «'+(item.name||'الصنف')+'» من السلة');
  saveCart();state.pendingOrderId=null;render();return}
 if(act==='cart-undo'){const u=state.cartUndo;if(u){state.cart.splice(Math.min(u.index,state.cart.length),0,u.item);state.cartUndo=null;saveCart();state.pendingOrderId=null;render();toast('رجع الصنف إلى السلة')}return}
 if(act==='save-later'){const ix=+el.dataset.i,item=state.cart[ix];if(!item)return;
  state.wish.add(item.id);saveWish();state.cart.splice(ix,1);
  armCartUndo(item,ix,'حُفظ «'+(item.name||'الصنف')+'» في المفضلة لاحقًا');
  saveCart();state.pendingOrderId=null;render();toast('حُفظ في المفضلة');return}
 if(act==='filters-toggle'){const k=el.dataset.k;state.filtersOpen[k]=!state.filtersOpen[k];render();return}
 if(act==='search-filter-chip'){state.searchFilters[el.dataset.k]=el.dataset.v;state.more.search=0;render();return}
 if(act==='cat-filter-chip'){const r=state.route;
  catFilterState(r.key,r.sub||'')[el.dataset.k]=el.dataset.v;
  state.more['cat:'+r.key+':'+(r.sub||'')]=0;render();return}
 if(act==='search-filter-toggle'){const k=el.dataset.k;state.searchFilters[k]=!state.searchFilters[k];state.more.search=0;render();return}
 if(act==='search-filter-clear'){state.searchFilters={...SEARCH_FILTER_DEFAULT};state.more.search=0;render();return}
 if(act==='cat-filter-toggle'){const r=state.route,f=catFilterState(r.key,r.sub||'');
  f[el.dataset.k]=!f[el.dataset.k];state.more['cat:'+r.key+':'+(r.sub||'')]=0;render();return}
 if(act==='cat-filter-clear'){const r=state.route;
  state.catFilters[r.key+':'+(r.sub||'')]={origin:'',max:'',size:'',color:'',stock:false,deal:false};
  state.more['cat:'+r.key+':'+(r.sub||'')]=0;render();return}
 if(act==='cart-qty'){const i=state.cart[+el.dataset.i];
  i.qty=Math.min(20,Math.max(1,i.qty+(+el.dataset.d)));saveCart();state.pendingOrderId=null;render();
  const tot=$('.cart-bar .total');if(tot&&!reducedMotion())tot.classList.add('num-pop');return}
 if(act==='clear-cart'){askConfirm({title:'إفراغ السلة؟',msg:'سيتم حذف كل الأصناف من سلة المشتريات.',yes:'إفراغ السلة',no:'إلغاء',
  onConfirm:()=>{state.cart=[];state.cartUndo=null;clearTimeout(window.__cartUndoTimer);saveCart();state.pendingOrderId=null;state.couponApplied=null;render();toast('أُفرغت السلة')}});return}
 /* دفع */
 if(act==='coupon'){const form=el.closest('form');saveDraftFromForm(form);
  const code=state.draft.coupon.trim().toUpperCase();
  /* الكوبون لا يعيش في الإعدادات العامة: التحقق عند الووركر حصرًا.
     الاحتياط المحلي فقط إن بقي كود قديم منشورًا قبل حفظ إدارة v374. */
  let valid=false,pct=0;
  if(code&&cfg().couponEnabled){
   try{const d=await fetchJson(orderBase()+'/api/coupon-check',{method:'POST',
     headers:{'Content-Type':'application/json'},body:JSON.stringify({code})},9000);
    valid=!!(d&&d.valid&&+d.percent>0);pct=valid?Math.min(90,+d.percent):0}
   catch(e){const lc=String(cfg().promoCouponCode||'').toUpperCase();
    valid=!!(lc&&code===lc&&+cfg().promoCouponPercent>0);
    pct=valid?Math.min(90,+cfg().promoCouponPercent):0}}
  state.couponApplied=valid?{code,percent:pct}:null;
  state.pendingOrderId=null;
  render();if(!valid&&code)toast('الكوبون غير صالح');return}
 if(act==='method'){saveDraftFromForm(el.closest('form'));state.draft.method=el.dataset.v;state.pendingOrderId=null;
  lsSet(K.draft,{...state.draft,consent:false});render();return}
 if(act==='copy-sham'){try{await navigator.clipboard.writeText(el.dataset.v||'');toast('نُسخ معرّف شام كاش')}
  catch(e){toast('انسخ المعرّف يدويًا من الشاشة')}return}
 if(act==='intl-phone'){saveDraftFromForm(el.closest('form'));state.draft.intl=!state.draft.intl;
  lsSet(K.draft,{...state.draft,consent:false});render();return}
 /* حساب */
 if(act==='google'){if(!$('[data-auth-consent]')?.checked){toast('وافق على الشروط والخصوصية أولاً');return}
  try{await googleSignIn()}catch(err){toast(authErr(err))}return}
 if(act==='signout'){try{const b=window.TrendABAndroid||window.TrendABNative;
    if(b&&typeof b.signOutGoogle==='function')b.signOutGoogle()}catch(e){}
  try{localStorage.removeItem('td_native_auth')}catch(e){}
  /* v944: مسح الجلسة المحلية دائمًا في finally ولو تعذّر Firebase — الخروج لا يعلّق */
  try{if(authConfigured()&&!isApp()){await loadFirebase();
    await window.firebase.auth().signOut()}}catch(e){}
  finally{setUser(null);render()}return}
 if(act==='clear-local'){
  try{if(authConfigured()){await loadFirebase();
    await window.firebase.auth().signOut()}}catch(e){}
  const keepTheme=localStorage.getItem(K.theme),keepThemeAt=localStorage.getItem('td_theme_edited_at');
  for(const k of Object.values(K))localStorage.removeItem(k);
  if(keepTheme)localStorage.setItem(K.theme,keepTheme);if(keepThemeAt)localStorage.setItem('td_theme_edited_at',keepThemeAt);
  localStorage.removeItem('trendab_app');
  for(const k of['td_recent_searches_v1','bushra_client_id_v1','bushra_notifs_v1',
   'bushra_last_notif_id','td_visual_sigs_v2','td_visual_sigs_v3','td_visual_sigs_v4','td_wish_edited_at',
   'td_cart_edited_at','td_profile_edited_at','td_account_owner_uid','td_chat_aliases_v1',
   'td_cloud_order_ids_v1','td_gov_edited_at','trendab_chat_outbox_v1'])localStorage.removeItem(k);
  state.notifs=[];state.notifUnread=0;state.chatMsgs=[];state.aiMsgs=[];try{sessionStorage.removeItem(AI_SESSION_KEY)}catch(e){}
  state.cart=[];state.wish=new Set();state.orders=[];state.profile={};state.user=null;
  state.gov='حلب';state.couponApplied=null;state.pendingOrderId=null;
  state.draft={name:'',phone:'',gov:'',address:'',notes:'',coupon:'',consent:false,method:'direct',shamRef:'',intl:false};
  applyTheme(storedTheme());
  lsSet(K.cartCleared,Date.now()); /* شاهد زمني فقط حتى لا تعود سلة قديمة */
  await idbDel('catalog');await idbDel('catalog-heavy');
  try{if(window.caches){const keys=await caches.keys();
   await Promise.all(keys.filter(k=>k.startsWith('trendab-')).map(k=>caches.delete(k)))}}catch(e){}
  render();toast('مُسحت بياناتك المحلية من هذا الجهاز');return}
});
document.addEventListener('change',async e=>{
 if(e.target.matches?.('[data-review-photo]')){const file=e.target.files&&e.target.files[0];
  if(file&&state.reviewForm){try{state.reviewForm.image=await compressReviewPhoto(file);
   const ta=$('[data-form="review"] textarea');if(ta)state.reviewForm.text=ta.value;
   render();toast('أُضيفت صورتك')}catch(err){toast('تعذّر قراءة الصورة؛ جرّب صورة أخرى')}}return}
 const el=e.target.closest('[data-act]');if(!el)return;
 if(el.dataset.act==='sort'){state.sort=el.value;state.more={};clearSwipeCache();if(state.sort==='rating')queueReviewSummaries(state.products.map(p=>p.id));render()}
 if(el.dataset.act==='search-price-range'||el.dataset.act==='cat-price-range'){
  const cap=+el.dataset.cap||0,val=priceFromPos(+el.value,cap);
  const next=val>=cap?'':String(val);
  if(el.dataset.act==='search-price-range'){state.searchFilters.max=next;state.more.search=0}
  else{const r=state.route;catFilterState(r.key,r.sub||'').max=next;
   state.more['cat:'+r.key+':'+(r.sub||'')]=0}
  render();return}
 if(el.dataset.act==='search-filter'){state.searchFilters[el.dataset.k]=el.value;state.more.search=0;render()}
 if(el.dataset.act==='cat-filter'){clearSwipeCache();const r=state.route;
  catFilterState(r.key,r.sub||'')[el.dataset.k]=el.value;
  state.more['cat:'+r.key+':'+(r.sub||'')]=0;render()}
 if(el.dataset.act==='gov'){state.gov=el.value;lsSet(K.gov,state.gov);clearSwipeCache();
  lsSet('td_gov_edited_at',Date.now());scheduleAccountSync(true);
  toast('التوصيل إلى: '+state.gov)}});
document.addEventListener('input',e=>{
 if(e.target.matches?.('[data-price-range]')){const el=e.target,cap=+el.dataset.cap||0;
  const val=priceFromPos(+el.value,cap);
  el.style.setProperty('--fill',(+el.value/10)+'%');
  el.setAttribute('aria-valuetext','حتى '+fmt(val)+' ليرة سورية');
  const lab=el.closest('.f-price')?.querySelector('[data-price-val]');
  if(lab)lab.innerHTML=(val>=cap?'الكل حتى':'حتى')+' <b class="num">'+fmt(val)+'</b> ل.س';
  return}
 if(e.target.removeAttribute&&e.target.value)e.target.removeAttribute('aria-invalid');
 if(e.target.matches?.('[data-form="admin-chat"] input[name="text"]'))state.chatDraft=e.target.value;
 if(e.target.matches?.('[data-form="ai"] input[name="q"]'))state.aiDraft=e.target.value;
 const form=e.target.closest('form[data-form="checkout"]');
 if(form){saveDraftFromForm(form);state.pendingOrderId=null}
 if(e.target.matches?.('.searchbar-page input[name="q"]'))showSuggest(e.target)});
document.addEventListener('submit',async e=>{const form=e.target.closest('[data-form]');if(!form)return;
 e.preventDefault();const kind=form.dataset.form,fd=new FormData(form);
 if(kind==='search'){const q=String(fd.get('q')||'').trim();state.query=q;saveRecentSearch(q);state.focusSearch=false;
  navigate('#/search?q='+encodeURIComponent(q));return}
 if(kind==='checkout'){placeOrder(form);return}
 if(kind==='review'){submitReview(form);return}
 if(kind==='global-order'){const url=String(fd.get('url')||'').trim(),err=$('[data-global-err]');
  let host='';try{host=new URL(url).hostname}catch(e){}
  if(!validateFields([{el:form.querySelector('[name=url]'),
   ok:/^https?:\/\//i.test(url)&&!!host,msg:'الصق رابط منتج صحيحًا أولاً.'}],err))return;
  state.profile={...state.profile,name:String(fd.get('name')||state.profile.name||''),phone:String(fd.get('phone')||state.profile.phone||'')};lsSet(K.profile,state.profile);
  const btn=form.querySelector('[type=submit]');btn.disabled=true;btn.textContent='جارٍ إرسال الطلب…';
  try{await sendChat(globalOrderText(fd),'',{type:'global-order',store:fd.get('store'),url,size:fd.get('size'),color:fd.get('color'),qty:+fd.get('qty')||1,notes:fd.get('notes')});
   navigate('#/chat');toast('أُرسل طلبك العالمي للإدارة')}catch(e){err.hidden=false;err.textContent='تعذّر إرسال الطلب؛ تحقق من الإنترنت أو أرسله عبر واتساب.';
   btn.disabled=false;btn.textContent='إرسال الطلب للإدارة'}return}
 if(kind==='ai'){const q=String(fd.get('q')||'').trim();
  if(!validateFields([{el:form.querySelector('[name=q]'),ok:!!q,
   msg:'اكتب سؤالك أولاً.'}],$('[data-ai-err]')))return;
  askAi(q);return}
 if(kind==='admin-chat'){const text=String(fd.get('text')||'').trim(),file=form.querySelector('[name=image]')?.files?.[0];
  if(!validateFields([{el:form.querySelector('[name=text]'),ok:!!text||!!file,
   msg:'اكتب رسالتك أو أرفق صورة أولاً.'}],$('[data-chat-err]')))return;
  state.chatDraft='';state.chatBusy=true;render();
   try{let image='';if(file){if(file.type&&!file.type.startsWith('image/'))throw new Error('big');image=await chatImageDataUrl(file)}
   await sendChat(text||'صورة موديل',image)}catch(e){toast(e.message==='big'?'الصورة كبيرة جدًا؛ اختر صورة أصغر':'لم تُرسل الرسالة بعد؛ سنعيد المحاولة تلقائيًا')}
  state.chatBusy=false;if(state.route.name==='chat')render();return}
 if(kind==='profile'){const _cc=String(fd.get('profileCountryCode')||'+963');
  const _name=String(fd.get('name')||'').trim();
  const _addr=String(fd.get('address')||'').trim();
  const _phone=String(fd.get('phone')||'').trim()?normalizePhone(_cc,fd.get('phone')):'';
  if(_phone&&!_phone.startsWith(_cc)){toast('اختر دولة الرقم من القائمة أولًا');return}
  if(!_name&&!_phone&&!_addr){toast('أدخل اسمك أو رقمك أو عنوانك قبل الحفظ');return}
  state.profile={name:_name,countryCode:_cc,phone:_phone,address:_addr};
  lsSet(K.profile,state.profile);lsSet('td_profile_edited_at',Date.now());
  scheduleAccountSync(true);
  toast(state.user?'حُفظت بياناتك وتزامنت في حسابك':'حُفظت بياناتك');return}
 if(kind==='track'){const out=$('[data-track-result]');
  const tid=String(fd.get('id')||'').trim(),tp4=String(fd.get('phoneLast4')||'').replace(/\D/g,'');
  if(!validateFields([
   {el:form.querySelector('[name=id]'),ok:!!tid,msg:'أدخل رقم الطلب.'},
   {el:form.querySelector('[name=phoneLast4]'),ok:/^\d{4}$/.test(tp4),
    msg:'أدخل آخر 4 أرقام من هاتفك.'}],out))return;
  if(out)out.hidden=false;
  out.textContent='جارٍ البحث…';
  const base=orderBase();
  try{const ctl=new AbortController();const timer=setTimeout(()=>ctl.abort(),15000);
   const res=await fetch(base+'/api/order-status',{method:'POST',signal:ctl.signal,
   headers:{'Content-Type':'application/json'},
   body:JSON.stringify({id:String(fd.get('id')).trim(),phoneLast4:String(fd.get('phoneLast4')).trim(),clientId:clientId()})});
   clearTimeout(timer);
   const d=await res.json().catch(()=>({}));
   out.textContent=res.ok?(d.status?('حالة طلبك: '+d.status):'وجدنا طلبك وهو قيد المراجعة.')
    :res.status===404||res.status===403?'لم نجد طلبًا بهذا الرقم وأرقام الهاتف؛ تحقق منهما أو تواصل معنا.'
    :res.status===429?'محاولات كثيرة خلال وقت قصير؛ انتظر دقيقة ثم أعد المحاولة.'
    :'تعذّر التتبع حاليًا بسبب خطأ بالخدمة؛ حاول لاحقًا أو تواصل معنا عبر واتساب.';
  }catch(ex){if(out)out.hidden=false;out.textContent='تعذّر التتبع حاليًا؛ حاول لاحقًا أو تواصل معنا عبر واتساب.'}return}
});
document.addEventListener('change',e=>{if(e.target.matches('[name="shamReceipt"]')){
  const n=$('[data-file-name]');if(n)n.textContent=e.target.files[0]?e.target.files[0].name:'لم تُختر صورة بعد';return}
 if(e.target.matches('[data-photo-input]')&&e.target.files[0]){const f=e.target.files[0];e.target.value='';runVisual(f)}});
let scrollTick=false;
const footerOverlaps=el=>{const f=$('.footer');if(!f||!el)return false;
 const fr=f.getBoundingClientRect(),r=el.getBoundingClientRect();
 return fr.top<r.bottom&&fr.bottom>r.top};
let _headingCache=null,_headingCacheAt=0;
const headingUnder=(el,wide=false)=>{if(!el)return false;const r=el.getBoundingClientRect();
 /* قائمة العناصر تُبنى مرة وتُعاد كل ثانيتين/عند انفصالها، لا مسح محدد
    واسع على المستند عند كل توقف تمرير */
 if(!_headingCache||Date.now()-_headingCacheAt>2000||!_headingCache[0]?.isConnected){
  _headingCacheAt=Date.now();
  _headingCache=$$(wide?'h1,h2,.sec-head,.cat-h1,.fav-btn,.trust,.circle,.custom-btns,.banner,.app-topbar,.app-card,.apk-card,.deliver-card,.global-card,.trust3>div,.footer .brand-card,.footer a,.footer button,.footer p,.footer h3,.searchbar,.promo-ticker,.card,.card .media,.card img,.card .nm,.card .price,.card .old-price,.card .price-row,.deal-tile':
   'h1,h2,.sec-head,.cat-h1,.fav-btn,.trust,.circle,.custom-btns,.app-topbar,.app-card,.apk-card,.deliver-card,.global-card,.searchbar,.promo-ticker,.card .nm,.card .price,.card .old-price,.card .price-row,.deal-tile')}
 return _headingCache.some(h=>{if(!h.isConnected)return false;const hr=h.getBoundingClientRect();
  return hr.bottom>0&&hr.top<innerHeight&&hr.left<r.right&&hr.right>r.left&&
   hr.top<r.bottom&&hr.bottom>r.top})};
let pageScrolling=false,scrollStopTimer=null;
/* سهم الصعود يختفي فورًا أثناء التمرير، ولا يعود إلا بعد توقفه
   وفي مكان فارغ لا يغطي منتجًا أو اسمًا أو سعرًا أو عنوانًا أو شريط ثقة. */
/* عرض مربوط المحافظة على قد الكلمة المختارة + السهم، بلا فراغ ميت (طلب المالك) */
const fitGovSelect=()=>{const sel=$('.gov-select');if(!sel)return;
 try{const cs=getComputedStyle(sel);const sp=document.createElement('span');
  sp.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;left:-9999px;font-family:'+cs.fontFamily+';font-size:'+cs.fontSize+';font-weight:'+cs.fontWeight;
  sp.textContent=(sel.options[sel.selectedIndex]||{}).textContent||sel.value||'';
  document.body.appendChild(sp);const w=sp.getBoundingClientRect().width;sp.remove();
  sel.style.width=Math.max(54,Math.ceil(w)+34)+'px'}catch(e){}};
document.addEventListener('change',e=>{try{if(e.target&&e.target.classList&&e.target.classList.contains('gov-select'))fitGovSelect()}catch(e){}});
document.addEventListener('visibilitychange',()=>{try{if(document.hidden){askTipStop(false);askTipHide()}else if(_askTipStarted&&!_askTipDone)askTipLater(1500)}catch(_){}});
/* أي إعادة رسم تُنشئ المربوط من جديد: نعيد ضبط عرضه بعد استقرار الـDOM */
let _govFitT=null;
try{new MutationObserver(()=>{clearTimeout(_govFitT);_govFitT=setTimeout(fitGovSelect,120)}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
/* v973: فقاعة زر تريند — تطلع لحالها كل ~10 ثواني: ظهور ناعم، تبقى 5 ثواني، تختفي، وترجع بعد 5 ثواني بكلمة تانية.
   × تسكّرها للمحبس، فتح المساعد بيوقّفها، وتتوقف لما التبويب يكون مخفي. */
const ASK_TIPS=['أساعدك؟','بدك شي؟','اسألني','بدك تلاقي شي؟','أنا هون','جرب تسألني'];
let _askTipT=null,_askTipI=0,_askTipOn=false,_askTipStarted=false,_askTipDone=false;
const askTipStop=(hard)=>{if(_askTipT){clearTimeout(_askTipT);_askTipT=null}if(hard){_askTipStarted=false;_askTipDone=true;_askTipOn=false}};
const askTipHide=()=>{_askTipOn=false;const el=document.querySelector('[data-bubble]');if(!el)return;
 el.classList.remove('on');el.classList.add('out');setTimeout(()=>el.classList.remove('out'),260)};
const askTipShow=()=>{_askTipT=null;
 if(_askTipDone||document.hidden||state.overlay||state.route.name!=='home'){askTipLater(3000);return}
 const el=document.querySelector('[data-bubble]');if(!el){askTipLater(3000);return}
 const t=el.querySelector('.ask-tip-t');if(t)t.textContent=ASK_TIPS[_askTipI++%ASK_TIPS.length];
 el.classList.remove('out');el.classList.add('on');_askTipOn=true;
 _askTipT=setTimeout(()=>{_askTipT=null;askTipHide();askTipLater(5200)},5000)};
const askTipLater=(ms)=>{if(_askTipT)return;if(_askTipDone||document.hidden)return;
 if(!document.querySelector('[data-bubble]'))return;_askTipT=setTimeout(askTipShow,ms)};
const askTipStart=()=>{if(_askTipStarted||_askTipDone||document.hidden)return;
 try{if(sessionStorage.getItem('td_ask_tip')){_askTipDone=true;return}}catch(_){}
 if(!document.querySelector('[data-bubble]'))return;_askTipStarted=true;askTipLater(4000)};
const syncFloaters=()=>requestAnimationFrame(()=>{
 const f=$('[data-floaters]'),top=$('[data-top-btn]');
 /* v959: انشال منطق الانزياح (dodge) من أصله — كان يزحزح العائمات فوق البانر
    ودوائر الفئات ويتحرك كل إطار فيسبّب الرجفة. العائمات الآن بموضعها الثابت
    وحدها، تختفي أثناء التمرير وأثناء أي عارض، وترجع بعد وقوف التمرير. */
 if(f)f.classList.toggle('hide',!!state.overlay); /* v972: العائمات ثابتة بالرئيسية — ما تختفي أثناء التمرير */
 try{askTipStart()}catch(_){}
 if(top){top.hidden=false;const hideTop=pageScrolling||scrollY<700||!!state.overlay||headingUnder(top,true);
  top.classList.toggle('hide',hideTop);top.setAttribute('aria-hidden',hideTop?'true':'false');top.tabIndex=hideTop?-1:0}});
window.addEventListener('scroll',()=>{if(state.restoringScroll)return;
 pageScrolling=true;const top=$('[data-top-btn]');if(top)top.classList.add('hide');
 clearTimeout(scrollStopTimer);scrollStopTimer=setTimeout(()=>{pageScrolling=false;syncFloaters()},220);
 if(scrollTick)return;scrollTick=true;
 requestAnimationFrame(()=>{scrollTick=false;const y=scrollY;if(y>10)state.userMoved=true;
  const _rk=routeKey(state.route),_e=scrollEntry(_rk);_e.y=y;_e.anchor=null;state.scrollPos.set(_rk,_e);
  syncFloaters()})},{passive:true});
addEventListener('resize',()=>syncFloaters(),{passive:true});
let lastNavAt=0,lastNavHash=null;
const onNav=e=>{const now=Date.now();
 if(suppressPopHash!==null&&location.hash===suppressPopHash){
  suppressPopHash=null;lastNavHash=location.hash;lastNavAt=now;syncFloaters();return}
 suppressPopHash=null;
 if(homeResetPending){homeResetPending=false;state.navDepth=0;armHomeBarrier();navStore();
  history.replaceState({td:0},'',location.pathname+location.search+'#/');
  lastNavHash='#/';lastNavAt=now;render();return}
 const _td0=e&&e.state&&typeof e.state.td==='number'?e.state.td:
  (history.state&&typeof history.state.td==='number'?history.state.td:null);
 if(e&&e.type==='popstate'&&homeBarrierDepth!==null&&_td0!==null&&
    _td0!==homeBarrierDepth&&!(history.state&&history.state.overlay)){
  /* رجوع/سحب لصفحة قبل الرئيسية: انرد للرئيسية فورًا بلا ما تنفتح */
  history.go(homeBarrierDepth-_td0);return}
 const td=e&&e.state&&typeof e.state.td==='number'?e.state.td:
  (history.state&&typeof history.state.td==='number'?history.state.td:null);
 if(td!==null&&!(history.state&&history.state.overlay)){state.navDepth=td;navStore()}
 else if(e&&e.type==='hashchange'&&location.hash!==lastNavHash){
  /* رابط hash مباشر بلا navigate: مدخل جديد في السجل فيُحسب ويُختم */
  state.navDepth++;history.replaceState({td:state.navDepth},'',location.href);navStore()}
 const sameHash=location.hash===lastNavHash&&routeKey(parseRoute())===routeKey(state.route);
 if(sameHash&&now-lastNavAt<80&&!state.overlay)return;
 lastNavHash=location.hash;lastNavAt=now;
 /* رجوع أندرويد أثناء درج/عارض: يغلقه فقط، بلا render للصفحة خلفه */
 if(state.overlay){closeOverlay(true);return}
 if(location.hash==='#/'||location.hash===''||location.hash==='#')armHomeBarrier();
 state.fromHistory=true;state.userMoved=false;
 /* نفس الصفحة (مدخل سجل مكرر/حاجز رئيسية): لا إعادة رسم ولا وميض */
 if(sameHash&&e&&e.type==='popstate'){
  if(isApp()&&(location.hash==='#/'||location.hash===''||location.hash==='#'))
   history.pushState({td:state.navDepth},'',location.href);
  syncFloaters();return}
 render()};
window.addEventListener('hashchange',onNav);
window.addEventListener('popstate',onNav);
/* سحب بين صفحات الأقسام متل Shein/AliExpress:
   - الصفحتان المجاورتان تُبنيان في الخمول قبل اللمس، فلا بناء DOM ثقيل
     عند أول حركة إصبع (كان سبب التقطيع الأول).
   - الرسم مجمّع على requestAnimationFrame وتحويلات فقط: لا scrollLeft
     ولا قراءة تخطيط مع كل touchmove.
   - المعاينة محاذية لأسفل الشريط الثابت، فالوصول لا يقفز ولو كنت
     نازلًا بالصفحة، وعكس الاتجاه أثناء السحب يبدّل الجار فورًا،
     وعند الطرف مقاومة مطاطية بدل صفحة جامدة.
   - الإفلات بسرعة الإصبع نفسها (إسقاط فيزيائي)، وعند الوصول تصبح
     المعاينة هي الصفحة نفسها بلا إعادة رسم فلا رمشة. */
let swipe=null,swipeSettling=false;
const catOrder=()=>CATS.map(c=>c.key);
const curCatKey=()=>state.route.name==='home'?'all':state.route.name==='cat'&&!state.route.sub?state.route.key:null;
const swipeCache=new Map();let prewarmTimer=null,prewarmGen=0;
function buildCatMain(key){
 const html=key==='all'?homeHtml():catHtml(key);
 const doc=new DOMParser().parseFromString(html,'text/html'),pm=doc.querySelector('main.page');
 if(!pm)return null;
 const pv=document.createElement('main');pv.className='page wrap';pv.innerHTML=pm.innerHTML;
 /* أول صور الجار تُجهّز مبكرًا بمقاسها المحجوز، فلا فراغ ثم نطّة */
 return pv}
function clearSwipeCache(){prewarmGen++;swipeCache.clear();
 if(prewarmTimer){clearTimeout(prewarmTimer);prewarmTimer=null}}
function scheduleSwipePrewarm(){
 if(!state.loaded||swipe)return;const cur=curCatKey();if(!cur)return;
 const gen=++prewarmGen,order=catOrder(),i=order.indexOf(cur);
 const want=[order[i+1],order[i-1]].filter(Boolean);
 if(prewarmTimer)clearTimeout(prewarmTimer);
 const step=()=>{
  if(gen!==prewarmGen||swipe||document.hidden)return;
  const key=want.find(k=>!swipeCache.has(k));if(!key)return;
  const node=buildCatMain(key);if(node)swipeCache.set(key,node);
  if(want.some(k=>!swipeCache.has(k)))prewarmTimer=setTimeout(step,90)};
 /* خمول حقيقي بعد استقرار الصفحة، لا منافسة للتمرير أو الصور الأولى */
 if('requestIdleCallback'in window)requestIdleCallback(()=>{prewarmTimer=setTimeout(step,60)},{timeout:6000});
 else prewarmTimer=setTimeout(step,400)}
function takePreview(key){
 /* كاش الخمول فقط: لا بناء DOM متزامن داخل touchmove أبدًا. إن غابت
    المعاينة يتحرك الحالي وحده ويُبدَّل عند الإفلات بتنقّل عادي */
 const pv=swipeCache.get(key)||null;swipeCache.delete(key);
 return pv}
function stashPreview(key,pv){
 if(!key||!pv)return;pv.remove();pv.classList.remove('page-preview');
 pv.style.cssText='';pv.removeAttribute('data-side');
 if(!swipeCache.has(key))swipeCache.set(key,pv)}
function swipePaint(){
 if(!swipe)return;swipe.raf=0;
 const{main,preview,dx,side,width}=swipe;
 main.style.transform=`translate3d(${dx}px,0,0)`;
 if(preview)preview.style.transform=`translate3d(${dx+side*width}px,0,0)`;
 main.style.setProperty('--swipe-dim',String(Math.min(.10,Math.abs(dx)/width*.10)));
 const ink=swipe.ink;
 if(ink&&swipe.inkFrom&&swipe.inkTo){
  const p=Math.min(1,Math.abs(dx)/width),a=swipe.inkFrom,b=swipe.inkTo;
  const sl=swipe.tabFrom!=null?swipe.tabFrom+(swipe.tabTo-swipe.tabFrom)*p:0;
  if(swipe.tabsEl&&swipe.tabFrom!=null)swipe.tabsEl.scrollLeft=sl;
  ink.style.transform=`translate3d(${a.x+(b.x-a.x)*p-sl}px,0,0) scaleX(${1+(b.w/a.w-1)*p})`;
  const onKey=p>.5?swipe.next:swipe.cur;
  if(onKey!==swipe.onKey){swipe.onKey=onKey;
   $$('.tabs .tab').forEach(t=>t.classList.toggle('on',t.dataset.key===onKey))}}}
function queueSwipePaint(){if(swipe&&!swipe.raf)swipe.raf=requestAnimationFrame(swipePaint)}
function attachPreview(dir){
 /* dir=+1: السحب لليمين يكشف التالي من اليسار. dir=-1: لليسار يكشف السابق من اليمين */
 const order=catOrder(),i=order.indexOf(swipe.cur),next=order[i+dir]||null;
 if(swipe.preview&&swipe.next!==next)stashPreview(swipe.next,swipe.preview);
 swipe.next=next;swipe.side=dir>0?-1:1;swipe.preview=null;
 swipe.fromTab=tabEl(swipe.cur);swipe.toTab=next?tabEl(next):null;swipe.onKey=swipe.cur;
 swipe.inkFrom=swipe.fromTab?{x:swipe.fromTab.offsetLeft,w:swipe.fromTab.offsetWidth}:null;
 swipe.inkTo=swipe.toTab?{x:swipe.toTab.offsetLeft,w:swipe.toTab.offsetWidth}:null;
 const tabsEl=document.querySelector('.tabs');swipe.tabsEl=tabsEl;
 const targetOf=t=>{if(!t||!tabsEl)return tabsEl?tabsEl.scrollLeft:0;
  const nr=tabsEl.getBoundingClientRect(),tr=t.getBoundingClientRect();
  return tabsEl.scrollLeft+(tr.left+tr.width/2)-(nr.left+nr.width/2)};
 swipe.tabFrom=tabsEl?tabsEl.scrollLeft:0;swipe.tabTo=targetOf(swipe.toTab);
 const ink=document.querySelector('.tabs .tab-ink');swipe.ink=ink||null;
 if(ink&&swipe.fromTab){ink.style.transition='none';
  ink.style.width=swipe.fromTab.offsetWidth+'px';ink.style.transformOrigin='left center';
  if(tabsEl)ink.style.transform=`translate3d(${inkX(tabsEl,swipe.fromTab)}px,0,0)`}
 if(!next)return false;
 swipe.destKey=next==='all'?'home':'cat:'+next;
 swipe.destY=scrollYOf(swipe.destKey);
 const pv=takePreview(next);
 if(!pv){swipe.preview=null;return true}
 pv.classList.add('page-preview');pv.dataset.side=swipe.side;
 const app=$('#app'),tabs=document.querySelector('.tabs');
 app.style.position='relative';
 /* محاذاة لأسفل الشريط الثابت داخل الشاشة، لا لقمة الصفحة الحالية */
 const tabsBottom=tabs?tabs.getBoundingClientRect().bottom:64;
 pv.style.top=(scrollY+tabsBottom-(app.offsetTop||0)-(swipe.destY||0))+'px';
 pv.style.left=swipe.main.offsetLeft+'px';pv.style.width=swipe.width+'px';
 pv.style.height=(Math.max(320,innerHeight-tabsBottom)+(swipe.destY||0))+'px';pv.style.overflow='hidden';
 pv.style.transform=`translate3d(${swipe.dx+swipe.side*swipe.width}px,0,0)`;
 app.appendChild(pv);swipe.preview=pv; /* لا تحميل صور أثناء الحركة: المحفوظة تظهر، والباقي بعد الاستقرار */
 return true}
function settleSwipe(go){
 if(!swipe||swipeSettling)return;const sw=swipe;swipe=null;
 /* قفل إدخال أثناء حركة الاستقرار: لمسة جديدة لا تبدأ سحبًا ثانيًا
    فوق صفحة تُستبدل، فلا صفحتان ولا معاينة يتيمة */
 swipeSettling=true;
 if(sw.raf)cancelAnimationFrame(sw.raf);
 if(sw.locked)state.suppressClickUntil=Date.now()+400;
 const{main,preview,next,side,width,dx,vx}=sw;
 const app=$('#app');
 const cleanup=()=>{main.style.transform='';main.style.willChange='';main.classList.remove('swiping');main.style.removeProperty('--swipe-dim');
  if(app)app.style.position=''};
 const finish=()=>{
  swipeSettling=false;
  /* لا معاينة يتيمة تبقى منزاحة بعد الاستقرار مهما كان الطريق */
  $$('#app .page-preview').forEach(el=>{if(el!==preview)el.remove()});
  if(go&&next){
   /* حفظ موضع المغادرة قبل أي استبدال DOM، من بطاقات الصفحة المغادرة نفسها */
   saveScrollPos(sw.cur==='all'?'home':'cat:'+sw.cur);
   const hash=next==='all'?'#/':'#/cat/'+next;
   if(!preview){cleanup();navigate(hash);return}
   preview.classList.remove('page-preview');preview.style.cssText='';
   preview.removeAttribute('data-side');main.replaceWith(preview);
   cleanup();stashPreview(sw.cur,main);
   state.navDepth++;history.pushState({td:state.navDepth},'',hash);lastNavHash=hash;lastNavAt=Date.now();
   if(next==='all')armHomeBarrier();else homeBarrierDepth=null;navStore();
   state.route=parseRoute();state.lastRouteKey=routeKey(state.route);
   /* الوصول بنفس مرساة الرجوع، لا y وحده */
   window.scrollTo(0,scrollYOf(state.lastRouteKey));
   restoreScroll(state.lastRouteKey);
   cancelStaleImgs();
   syncTabs(next,false);centerTab(tabEl(next),true);syncMeta(state.route);
   $$('.bn-item').forEach(b=>b.classList.toggle('on',b.dataset.hash===(next==='all'?'#/':'#/cats')));
   const fl=app.querySelector('[data-floaters]'),topBtn=app.querySelector('[data-top-btn]');
   if(next==='all'&&!fl){const doc=new DOMParser().parseFromString(homeHtml(),'text/html');
    const bn=app.querySelector('.bottom-nav');
    const nt=doc.querySelector('[data-top-btn]'),nf=doc.querySelector('[data-floaters]');
    if(nt)app.insertBefore(document.importNode(nt,true),bn);
    if(nf)app.insertBefore(document.importNode(nf,true),bn)}
   else if(next!=='all'){fl?.remove();topBtn?.remove()}
   if(preview)observeImgs(preview);
   bindBanner();scheduleSwipePrewarm();syncFloaters();
  }else{
   stashPreview(next,preview);cleanup();syncTabs(sw.cur,true);scheduleSwipePrewarm();syncFloaters()}};
 if(reducedMotion()||!main.animate){finish();return}
 const target=go?(dx>0?width:-width):0;
 const remain=Math.abs(target-dx);
 const dur=Math.round(Math.max(150,Math.min(270,remain/Math.max(1.15,Math.abs(vx)))));
 const ease='cubic-bezier(.22,1,.36,1)';
 const a=main.animate([{transform:`translate3d(${dx}px,0,0)`},
  {transform:`translate3d(${target}px,0,0)`}],{duration:dur,easing:ease,fill:'forwards'});
 if(preview)preview.animate([{transform:`translate3d(${dx+side*width}px,0,0)`},
  {transform:`translate3d(${target+side*width}px,0,0)`}],{duration:dur,easing:ease,fill:'forwards'});
 if(sw.ink&&sw.fromTab)inkTo(go&&sw.toTab?sw.toTab:sw.fromTab,true,dur);
 let done=false;const once=()=>{if(!done){done=true;finish()}};
 a.onfinish=once;a.oncancel=once;setTimeout(once,dur+60)}
document.addEventListener('touchstart',e=>{
 if(state.overlay||swipe||swipeSettling||!curCatKey()||e.touches.length!==1)return;
 /* السحب يبدأ من أي مكان بالمحتوى بما فيه الرفوف: الرف يستهلك الحركة
    حتى حافته ثم تُسلَّم لقلب القسم (منطق touchmove أدناه) */
 if(e.target.closest('.tabs,.banner-track,.thumbs,.gallery,.swatches,.prod-media,input,textarea,select'))return;
 const main=document.querySelector('main.page:not(.page-preview)');if(!main)return;
 const t=e.touches[0],now=performance.now();
 const railEl=e.target.closest('.rail,.circles,.subchips');
 swipe={cur:curCatKey(),x:t.clientX,y:t.clientY,dx:0,rawDx:0,main,preview:null,next:null,side:0,
  width:main.getBoundingClientRect().width||innerWidth,dir:0,locked:false,raf:0,onKey:null,
  railEl:railEl||null,railScroll:railEl?railEl.scrollLeft:0,shift:0,
  lastX:t.clientX,lastT:now,vx:0};
 state.userMoved=true},{passive:true});
document.addEventListener('touchmove',e=>{
 if(!swipe||e.touches.length!==1)return;
 const t=e.touches[0],now=performance.now();
 let rawDx=t.clientX-swipe.x;const dy=t.clientY-swipe.y;
 const dt=Math.max(1,now-swipe.lastT),inst=(t.clientX-swipe.lastX)/dt;
 const decay=Math.exp(-dt/90);swipe.vx=swipe.vx*decay+inst*(1-decay);
 swipe.lastX=t.clientX;swipe.lastT=now;
 if(!swipe.locked){
  /* حكم الاتجاه قبل القفل: السحبة القطرية العادية (عمودي غالب أو قريب
     منه) تمريرٌ عمودي ولا تقلب قسمًا أبدًا — القفل السابق عند 8px كان
     يحكم قبل أن تظهر الزاوية. الأفقي الواضح وحده يقفل: مبكرًا إن كان
     أفقيًا صِرفًا، وإلا بعد 18px بنسبة أفقية غالبة، وإزاحة البداية
     تُعوَّض بـshift فلا تقفز الصفحة لحظة القفل وتبقى 1:1 مع الإصبع. */
  const adx=Math.abs(rawDx),ady=Math.abs(dy);
  if(ady>=16&&ady>=adx*.8){swipe=null;return}
  if(!((adx>=8&&adx>ady*2)||(adx>=18&&adx>ady*1.35)))return;
  /* فوق رف أفقي: الرف يتحرك أولًا، وعند حافته يتحول السحب لقلب قسم
     فلا منطقة ميتة فوق الرفوف. نموذج scrollLeft السالب في RTL عند
     Chrome: البداية 0 والنهاية ‎-max، والإصبع لليمين يمرّر الرف للأمام
     (يكشف بقية الرف) ولليسار يعيده لبدايته */
  if(swipe.railEl){const rl=swipe.railEl,max=Math.max(0,rl.scrollWidth-rl.clientWidth);
   const atStart=rl.scrollLeft>=-2,atEnd=rl.scrollLeft<=-max+2||rl.scrollLeft>=max-2;
   const railCan=(rawDx>0&&!atEnd)||(rawDx<0&&!atStart);
   if(railCan&&Math.abs(rawDx)<26)return;
   if(railCan){swipe=null;return}
   /* الرف استهلك جزءًا من السحبة حتى حافته: الباقي يقلب القسم من موضعه
      بلا قفزة وبلا إعادة الرف للخلف */
   if(rl.scrollLeft!==swipe.railScroll){swipe.x=t.clientX-Math.sign(rawDx)*8;
    rawDx=t.clientX-swipe.x}
   else rl.scrollLeft=swipe.railScroll}
  swipe.locked=true;swipe.dir=rawDx>0?1:-1;
  swipe.shift=rawDx-Math.sign(rawDx)*8;
  swipe.main.style.willChange='transform';swipe.main.classList.add('swiping');
  attachPreview(swipe.dir);
 }else if(Math.abs(rawDx)>26&&Math.sign(rawDx)!==swipe.dir){
  /* عكس الاتجاه والإصبع عليها: الجار الآخر فورًا بلا قفزة */
  swipe.dir=Math.sign(rawDx);attachPreview(swipe.dir)}
 if(swipe.locked&&e.cancelable)e.preventDefault();
 swipe.rawDx=rawDx;
 /* عند الطرف بلا جار: مقاومة مطاطية خفيفة بدل الجمود */
 swipe.dx=swipe.next?rawDx-(swipe.shift||0):0;
 queueSwipePaint()},{passive:false});
document.addEventListener('touchcancel',()=>{if(swipe)settleSwipe(false)},{passive:true});
document.addEventListener('touchend',e=>{
 if(!swipe)return;
 if(!swipe.locked){swipe=null;return}
 /* إصبع ثانية ما تزال على الشاشة: إلغاء واستقرار، لا قلب قسم */
 if(e.touches&&e.touches.length){settleSwipe(false);return}
 const{dx,rawDx,vx,next,width,lastT}=swipe;
 const freshVx=performance.now()-lastT>90?0:vx;
 swipe.vx=freshVx;
 /* إسقاط فيزيائي: المسافة + زخم الإصبع يقرران، لا عتبة جامدة وحدها */
 const projected=rawDx+freshVx*170;
 const flick=Math.abs(freshVx)>.35&&Math.abs(rawDx)>24&&
  Math.sign(freshVx)===Math.sign(rawDx);
 const go=!!next&&(flick||Math.abs(rawDx)>width*.16||
  (Math.abs(projected)>width*.30&&Math.sign(projected)===Math.sign(rawDx)));
 settleSwipe(go)},{passive:true});
/* سحب صورة المنتج بالإصبع: يسارًا التالية، يمينًا السابقة، مع نقاط */
let galX=null,galY=null;
let galImg=null,galDrag=false;
document.addEventListener('touchstart',e=>{
 const g=e.target.closest('[data-gallery]');
 if(!g||g.querySelector('[data-gal-track]')||state.route.name!=='product'||e.touches.length!==1){galX=null;galImg=null;galDrag=false;return}
 galX=e.touches[0].clientX;galY=e.touches[0].clientY;galImg=g.querySelector('img.main');galDrag=false;
 if(galImg)galImg.style.transition='none';
 state.userMoved=true},{passive:true});
document.addEventListener('touchmove',e=>{
 if(galX===null||!galImg||state.route.name!=='product'||e.touches.length!==1)return;
 const dx=e.touches[0].clientX-galX,dy=e.touches[0].clientY-galY;
 if(!galDrag){if(Math.abs(dx)<6)return;if(Math.abs(dy)>Math.abs(dx)*1.3){galImg.style.transition='';galX=null;galImg=null;return}galDrag=true}
 const p=state.byId.get(state.prod.id);const n=p?prodImages(p).length:1;
 if(n<2)return;
 galImg.style.transform=`translate3d(${dx*0.85}px,0,0)`;
 galImg.style.opacity=String(Math.max(0.55,1-Math.abs(dx)/420))},{passive:true});
document.addEventListener('touchend',e=>{
 if(galX===null||state.route.name!=='product')return;
 const dx=e.changedTouches[0].clientX-galX,dy=e.changedTouches[0].clientY-galY;
 const im=galImg;galX=null;galImg=null;galDrag=false;
 if(im){im.style.transition='transform .22s cubic-bezier(.22,1,.36,1),opacity .22s';im.style.transform='';im.style.opacity=''}
 if(Math.abs(dx)<26||Math.abs(dy)>Math.abs(dx)*1.4)return;
 state.suppressClickUntil=Date.now()+400;
 const p=state.byId.get(state.prod.id);if(!p)return;
 const n=prodImages(p).length;if(n<2)return;
 const dir=dx<0?1:-1;
 state.prod.img=(state.prod.img+dir+n)%n;updateGallery(p,dir)},{passive:true});
document.addEventListener('touchcancel',e=>{
 const im=galImg;galX=null;galImg=null;galDrag=false;
 if(im){im.style.transition='transform .2s ease,opacity .2s';im.style.transform='';im.style.opacity=''}},{passive:true});
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'||e.key===' '){
  if(e.target.matches?.('.card,.maybe-row,.slide,.cart-item .im,.cart-info')){e.preventDefault();e.target.click()}}
 if(e.key==='Escape'&&state.overlay)closeOverlay()});
addEventListener('resize',()=>{const k=curCatKey();if(k)syncTabs(k,false)},{passive:true});
if(document.fonts?.ready)document.fonts.ready.then(()=>{const k=curCatKey();if(k)inkTo(tabEl(k),false)});
/* إقلاع */
/* الثيم من التخزين مباشرة هنا أيضًا: لا يعتمد بقاؤه على سكربت inline وحده */
applyTheme(storedTheme());
/* v932: مزامنة السلة والمفضلة والثيم بين تبويبات المتصفح حتى لا يكتب تبويب فوق آخر.
   لا إعادة رسم أثناء الكتابة في نموذج أو فتح نافذة، حتى لا يقفز شيء بوجه الزبون. */
addEventListener('storage',e=>{
 if(e.key===K.theme){applyTheme(storedTheme());return}
 const busy=state.overlay||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'');
 try{
  if(e.key===K.cart){state.cart=migrateCart(JSON.parse(e.newValue||'[]'));updateCartBadges();
   if(!busy&&['cart','checkout'].includes(state.route.name))render()}
  else if(e.key===K.wish){state.wish=new Set(JSON.parse(e.newValue||'[]'));
   $$('[data-act="fav"]').forEach(b=>{const on=state.wish.has(b.dataset.id);
    b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
   if(!busy&&state.route.name==='fav')render()}
 }catch(err){logTdError(err&&err.message||err)}});
addEventListener('pageshow',()=>applyTheme(storedTheme()));
/* سحب التحديث: الرئيسية فقط، من أعلى الصفحة، بلا تعارض مع التقليب الأفقي */
(()=>{let startY=0,startX=0,pull=0,active=false,refreshing=false,el=null;
 const ensure=()=>{if(el&&el.isConnected)return el;
  el=document.createElement('div');el.className='ptr';el.setAttribute('aria-hidden','true');
  el.innerHTML='<span class="ptr-ring"></span>';
  document.body.appendChild(el);return el};
 const paint=()=>{const e=ensure(),ready=pull>=72;
  e.style.transform=`translate(-50%,${Math.min(pull,118)-58}px)`;
  e.style.opacity=pull>4||refreshing?'1':'0';
  e.classList.toggle('ready',ready);e.classList.toggle('spin',refreshing);
  e.querySelector('.ptr-ring').style.transform=`rotate(${Math.min(pull,120)*.35}deg)`};
 const reset=()=>{pull=0;active=false;if(el){el.style.transition='transform .32s cubic-bezier(.22,1,.36,1),opacity .25s';paint();
   setTimeout(()=>{if(el&&!refreshing)el.style.transition=''},340)}};
 document.addEventListener('touchstart',e=>{if(refreshing||state.route.name!=='home'||state.overlay||scrollY>0||e.touches.length!==1)return;
  if(e.target.closest('input,textarea,select,.drawer'))return;
  startY=e.touches[0].clientY;startX=e.touches[0].clientX;pull=0;active=true;
  if(el)el.style.transition=''},{passive:true});
 document.addEventListener('touchmove',e=>{if(!active||refreshing)return;
  const dy=e.touches[0].clientY-startY,dx=e.touches[0].clientX-startX;
  if(dy<=0||Math.abs(dx)>dy*.75){if(pull>0)reset();else active=false;return}
  if(scrollY>0){reset();return}
  pull=Math.min(128,dy*.55);paint();if(pull>6)e.preventDefault()},{passive:false});
 const end=async()=>{if(!active)return;active=false;
  if(pull<72){reset();return}
  refreshing=true;pull=76;ensure().style.transition='transform .25s cubic-bezier(.22,1,.36,1),opacity .2s';paint();
  try{await loadData(true);if(state.route.name==='home'&&scrollY<10)render();toast('تم تحديث المتجر')}
  catch(e){toast('تعذّر التحديث، تحقق من الاتصال')}
  refreshing=false;reset()};
 document.addEventListener('touchend',end,{passive:true});
 document.addEventListener('touchcancel',()=>{if(!refreshing)reset()},{passive:true})})();
/* v891 توافق ويب فيو: --vv-gap فرق نافذة التخطيط عن المرئية فلا يهبط الشريط السفلي تحت شريط المتصفح، وكشف gap داخل flex للنسخ القديمة */
let lastVP='';
function syncViewport(){try{const vv=window.visualViewport,de=document.documentElement;
 const kb=vv?Math.max(0,Math.round(window.innerHeight-vv.height-(vv.offsetTop||0))):0;
 const kbOpen=kb>120;
 de.classList.toggle('kb-open',kbOpen);
 de.style.setProperty('--kb',(kbOpen?kb:0)+'px');
 /* v959: --vv-gap انشالت من الجذر — ارتفاع المرئي على --vh والكيبورد على --kb فقط */
 const h=(vv&&vv.height)||window.innerHeight||de.clientHeight||0,sig=h+':'+kb;
 if(sig===lastVP)return;lastVP=sig;
 de.style.setProperty('--vh',(h/100).toFixed(3)+'px')}catch(e){}}
document.addEventListener('focusin',e=>{
 if(!e.target.matches?.('.composer input,.composer textarea'))return;
 setTimeout(()=>{syncViewport();
  const box=document.querySelector('[data-chat-box],[data-ai-box]');
  if(box)box.scrollTop=box.scrollHeight;
  e.target.closest('.composer')?.scrollIntoView({block:'nearest'})},280)});
function detectFlexGap(){try{const d=document.createElement('div');d.setAttribute('aria-hidden','true');
 d.style.cssText='position:absolute;left:-9999px;top:0;display:flex;gap:9px;width:auto;height:0;overflow:hidden';
 d.innerHTML='<i style="width:1px;height:1px;flex:none;display:block"></i><i style="width:1px;height:1px;flex:none;display:block"></i>';
 document.body.appendChild(d);const ok=d.scrollWidth>=10;d.parentNode.removeChild(d);
 document.documentElement.classList.toggle('no-flexgap',!ok)}catch(e){}}
syncViewport();detectFlexGap();
addEventListener('resize',syncViewport,{passive:true});
addEventListener('orientationchange',()=>setTimeout(syncViewport,240));
try{if(window.visualViewport){visualViewport.addEventListener('resize',syncViewport,{passive:true});visualViewport.addEventListener('scroll',syncViewport,{passive:true})}}catch(e){}(()=>{const st=history.state&&typeof history.state.td==='number'?history.state.td:null;
 let saved=null;try{saved=parseInt(sessionStorage.getItem('td_nav_depth'),10)}catch(e){}
 state.navDepth=st!==null?st:(Number.isFinite(saved)&&saved>0?saved:0);
 if(!history.state||history.state.td!==state.navDepth)
  history.replaceState({td:state.navDepth},'',location.href);navStore()})();
/* رابط بحث حقيقي /search?q=... يفتح صفحة البحث نفسها ثم يُستبدل
   العنوان إلى #/search?q=... بلا إعادة تحميل وبلا مدخل تاريخ إضافي */
(()=>{if(/^\/search\/?$/.test(location.pathname)&&!location.hash){
 const q=new URLSearchParams(location.search).get('q')||'';
 history.replaceState({td:state.navDepth},'','/#/search'+(q?'?q='+encodeURIComponent(q):''))}})();
loadAiSession();
syncNotifPrefsToApp();
lastNavHash=location.hash;
if(isApp()&&state.route.name==='home'&&!location.hash.replace(/^#\/?/,'')){
 armHomeBarrier();history.pushState({td:state.navDepth},'',location.href)}
render();loadData();
/* مستخدم عائد: استعادة الجلسة والمزامنة بالخلفية، بلا إزعاج ولا انتظار */
/* سعر الصرف قد يتأخر عن أول رسم (شبكة بطيئة أو نسخة مخبأة بلا إعدادات).
   نعيد المحاولة بهدوء، وعند وصوله نصحّح الأسعار في مكانها بلا إعادة تحميل. */
let _rateTries=0;
function ensureRate(){
 if(rateGlobal()>0||_rateTries>=6)return;
 const d=[4000,8000,15000,30000,60000,120000][_rateTries++]||60000;
 setTimeout(async()=>{
  try{const raw=await fetchStoreConfig(12000);
   if(raw){const c=transformConfig(raw);const y=window.scrollY;
    state.config=c;state.configFresh=true;if(c.design)applyDesign(c.design);applyFont();
    if(userInteracting())deferRender();else{render();window.scrollTo(0,y)}
    if(rateGlobal()>0){_rateTries=0;return}}}
  catch(e){}
  ensureRate();
 },d);
}
if(state.user?.uid||sessionStorage.getItem('td_google_redirect'))
 setTimeout(()=>loadFirebase().catch(()=>{}),1200);setTimeout(()=>syncNotifs(false),2500);startPolling();setTimeout(()=>{try{window.TrendABAndroid&&window.TrendABAndroid.appReady&&window.TrendABAndroid.appReady()}catch(e){}},900);
/* v953 (العيبان 1 و2): المعرّف كان يُنشأ فقط عند فتح الدردشة أو الطلب، فلا يصل
   للتطبيق أبداً ولا يُحفظ رمز إشعاره. إنشاؤه عند الإقلاع يصلح المسار كاملاً. */
try{clientId()}catch(e){}
setTimeout(ensureRate,3000);
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))
 window.addEventListener('load',async()=>{try{
  const reg=await navigator.serviceWorker.register('/sw.js?v='+VER,{scope:'/'});
  reg.update().catch(()=>{});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)reg.update().catch(()=>{})});
  /* الاختياريات بعد استقرار أول شاشة: لا تنافس المنتجات على النت الضعيف */
  const ask=()=>{const w=reg&&(reg.active||reg.waiting||reg.installing);
   if(w)w.postMessage({type:'precache-optional'})};
  if('requestIdleCallback'in window)requestIdleCallback(ask,{timeout:6000});
  else setTimeout(ask,4000)}catch(e){}});

/* اهتزاز خفيف عند لمس أزرار القلب/الإضافة/الشراء فقط؛ تجهيز صورة المنتج
   عند نية اللمس موجود مرة واحدة في intentWarm مع احترام توفير البيانات */
document.addEventListener('pointerdown',e=>{
 const fav=e.target.closest?.('[data-act="fav"],[data-act="buy-now"]');
 if(fav)tdHaptic(7);
},{passive:true,capture:true});

/* ===== تحديث فوري عند رجوع الصفحة للواجهة (بلا أي تعديل على تطبيق أندرويد) =====
   التطبيق WebView: لما يرجع من الخلفية أو ينفتح من إشعار، الصفحة بتسحب الجديد فورًا
   بدل ما تنتظر دورة الاستطلاع. */
(function () {
  function tdRefreshAll() {
    try { if (typeof syncChat === 'function') syncChat(true); } catch (e) {}
    try {
      if (typeof state !== 'undefined' && state.user && typeof pullAccountSync === 'function') {
        pullAccountSync(state.user, true);
      }
    } catch (e) {}
    try { if (typeof syncOrders === 'function') syncOrders(); } catch (e) {}
    try { if (typeof syncNotifs === 'function') syncNotifs(false); } catch (e) {}
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) tdRefreshAll(); });
  window.addEventListener('focus', tdRefreshAll);
  window.addEventListener('td-push', tdRefreshAll);
  try {
    if (navigator.serviceWorker) {
      navigator.serviceWorker.addEventListener('message', function (ev) {
        if (ev && ev.data && ev.data.type === 'td_store_push') tdRefreshAll();
      });
    }
  } catch (e) {}
  window.tdRefreshAll = tdRefreshAll;
})();
