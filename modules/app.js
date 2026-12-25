/* TrendAB v662 — حزمة التطبيق (defer) */

/* ==== modules/core-01-base.js ==== */

window.tdPlayOrderTone = function () {
  try {
    if (window.TrendABAndroid && typeof window.TrendABAndroid.playNotifTone === "function") {
      window.TrendABAndroid.playNotifTone();
      return;
    }
  } catch (_) {}
  try {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    var ctx = new AC();
    var now = ctx.currentTime;
    var notes = [523.25, 659.25];
    notes.forEach(function (freq, idx) {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);
      gain.gain.setValueAtTime(0.001, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.14 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.72);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 0.75);
    });
  } catch (_) {}
};

window.tdColorHex=function(n){var s=String(n||"").replace(/\([^)]*\)/g," ").replace(/\s+/g," ").trim().toLowerCase().replace(/[أإآ]/g,"ا");var m={"اسود":"#111827","black":"#111827","ابيض":"#ffffff","white":"#ffffff","سكري":"#f5f5dc","اوف وايت":"#f8f5ec","بيج غامق":"#c8a97e","بيج":"#e3d2b4","beige":"#e3d2b4","خمري":"#7f1d1d","برغندي":"#6b1829","جملي":"#b08968","عسلي":"#b7791f","كريمي":"#f5efe0","عنابي":"#7c2d12","احمر":"#dc2626","red":"#dc2626","وردي":"#f472b6","زهري":"#f9a8d4","pink":"#f472b6","فوشيا":"#db2777","بنفسجي":"#7c3aed","موف":"#a855f7","purple":"#7c3aed","ازرق فاتح":"#60a5fa","ازرق ثلجي":"#7dd3fc","سماوي":"#38bdf8","ازرق":"#2563eb","blue":"#2563eb","كحلي":"#1e3a8a","نيلي":"#312e81","navy":"#1e3a8a","تركواز":"#14b8a6","تركوازي":"#14b8a6","اخضر":"#16a34a","green":"#16a34a","زيتي":"#4d5d2b","olive":"#4d5d2b","بني":"#6b4423","جملي":"#b07d4f","brown":"#6b4423","رمادي":"#6b7280","سكني":"#9ca3af","رصاصي":"#6b7280","gray":"#6b7280","grey":"#6b7280","اصفر":"#eab308","yellow":"#eab308","برتقالي":"#f97316","orange":"#f97316","ذهبي":"#d4af37","gold":"#d4af37","فضي":"#cbd5e1","silver":"#cbd5e1"};if(m[s])return m[s];for(var k in m){if(s.indexOf(k)!==-1)return m[k]}return""};window.tdCardColorDotsHtml=function(p){try{var arr=Array.isArray(p&&p.colors)?p.colors.flatMap(function(x){return String(x&&"object"==typeof x?(x.name||x.label||""):(x||"")).split(/[,،]+/).map(function(v){return v.trim()}).filter(Boolean)}):[];if(arr.length<2)return"";var dots=arr.slice(0,4).map(function(c){var h=window.tdColorHex(c);var bg=h||"#cbd5e1";var bd=(h==="#ffffff"||h==="#f8f5ec"||h==="#f5f5dc")?"border:1px solid #cbd5e1;":"border:1px solid rgba(15,23,42,.12);";return'<span class="pc-cdot" style="background:'+bg+';'+bd+'" title="'+c.replace(/"/g,"")+'"></span>'}).join("");var extra=arr.length>4?'<span class="pc-cdot-more">+'+(arr.length-4)+"</span>":"";return'<div class="pc-cdots">'+dots+extra+"</div>"}catch(e){return""}};try{if(!window.__TRENDAB_SSR_STORE__){var _tdSsrEl=document.getElementById("trendab-ssr-store");if(_tdSsrEl&&_tdSsrEl.textContent)window.__TRENDAB_SSR_STORE__=JSON.parse(_tdSsrEl.textContent)}}catch(_){};
/* TrendAB Storefront Module: modules/core-01-base.js (v503) */
window.tdHeartSvg=function(l){return '<svg width="17" height="17" viewBox="0 0 24 24" fill="'+(l?"#e11d48":"none")+'" stroke="'+(l?"#e11d48":"#ffffff")+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>'};window.tdOpenTrackOrder=function(){try{window.closeNoonMenuDrawer&&window.closeNoonMenuDrawer()}catch(e){}try{window.openMyAccountModal&&window.openMyAccountModal()}catch(e){}setTimeout(function(){var el=document.getElementById("tdLiveTrackInput");if(el){try{el.scrollIntoView({behavior:"smooth",block:"center"})}catch(e){}try{el.focus()}catch(e){}}},260);};
window.__esc=window.__esc||function(t){return String(null==t?"":t).replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))},window.__safeId=window.__safeId||function(t){return String(null==t?"":t).replace(/[^\w-]/g,"")},window.__safeUrl=window.__safeUrl||function(t,e){var n=String(null==t?"":t).trim();if(!n)return e||"";if(/^(?:\.\/|\/|\?|#|img\/|modules\/)/.test(n)&&!/^\/\//.test(n))return n;if(/^data:image\/(?:png|jpe?g|webp|gif);base64,/i.test(n))return n;try{var o=new URL(n,location.href);return"https:"===o.protocol||"http:"===o.protocol||"blob:"===o.protocol?o.href:e||""}catch(t){return e||""}},function(){"use strict";function t(t){if(!t||"string"!=typeof t)return t;if(-1===t.indexOf("res.cloudinary.com/")||-1===t.indexOf("/image/upload/"))return t;var e=t.split("/image/upload/");if(2!==e.length)return t;var n=e[1];return/^(?:[^/]*,)?(?:w_|c_|f_auto|q_auto)/.test(n)?t:e[0]+"/image/upload/f_auto,q_auto:good,w_540,c_limit/"+n}function e(e){if(e instanceof HTMLImageElement&&"1"!==e.dataset.tdPerfReady){if(e.dataset.tdPerfReady="1",e.decoding="async",e.hasAttribute("data-eager")||e.closest("#heroSlidesBar, #singleHeroBannerBox, .brand-logo, .logo, #productModal, #modalThumbsRow, #aiAssistModal"))return e.loading="eager",void(e.decoding="sync");var n=e.getAttribute("src")||"",o=t(n);o&&o!==n&&e.setAttribute("src",o),e.loading="lazy"}}function n(t){t&&(1===t.nodeType&&"IMG"===t.tagName&&e(t),t.querySelectorAll&&t.querySelectorAll("img").forEach(e))}function o(){n(document),"MutationObserver"in window&&new MutationObserver((function(t){t.forEach((function(t){t.addedNodes.forEach((function(t){1===t.nodeType&&n(t)}))}))})).observe(document.documentElement,{childList:!0,subtree:!0})}window.tdThumbUrl=t,"loading"===document.readyState?document.addEventListener("DOMContentLoaded",o,{once:!0}):o()}(),window.tdFormatCatSub=function(t){if(!t)return"";var e=String(t.category||"").trim(),n=String(t.subCategory||"").trim();return n&&"منوعات"!==n?n:e||""},window.tdThumbUrl=function(t,e){try{var n=String(t||"").trim();if(!n||/^data:/i.test(n))return n;var o=Number(e)||540;return-1===n.indexOf("res.cloudinary.com/")||-1===n.indexOf("/image/upload/")||/\/image\/upload\/[^/]*(?:w_|c_|q_auto|f_auto)/.test(n)?n:n.replace("/image/upload/","/image/upload/c_limit,w_"+o+",q_auto:good,f_auto/")}catch(e){return t}};const STORAGE_KEY="bushra_online_state_v3",DEFAULT_PRODUCTS=[{id:"p1",name:"فستان سهرة حرير زمردي",category:"نسائي",subCategory:"فساتين",priceUsd:48,sizes:["S","M","L","XL"],desc:"فستان طويل بقصة انسيابية وقماش حرير فاخر مناسب للمناسبات والسهرات.",image:"img/td-ph.svg"},{id:"p2",name:"بليزر كتان بيج مع قميص",category:"رجالي",subCategory:"بلوزات",priceUsd:55,sizes:["M","L","XL","XXL"],desc:"طقم رسمي أنيق من الكتان الطبيعي مع قميص قطني أبيض عالي الجودة.",image:"img/td-ph.svg"},{id:"p3",name:"هودي قطن ثقيل + جاكيت جينز",category:"رجالي",subCategory:"بلوزات",priceUsd:38,sizes:["S","M","L","XL"],desc:"طقم كاجوال شتوي دافئ بتفاصيل عصرية وخياطة متينة للاستخدام اليومي.",image:"img/td-ph.svg"},{id:"p4",name:"حقيبة جلدية مع سنيكرز أبيض",category:"منوعات وإلكترونيات",subCategory:"منوعات",priceUsd:42,sizes:["38","39","40","41","42"],desc:"حقيبة كتف من الجلد المحبب مع حذاء رياضي أبيض مريح بتصميم مينيمال.",image:"img/td-ph.svg"}],DEFAULT_STATE={currency:"SYP",exchangeRate:156,localExchangeRate:156,whatsappNumber:"905352939405",facebookUrl:"https://www.facebook.com/share/19Ey9SWjTm",products:DEFAULT_PRODUCTS,cart:[],orders:[],messages:[{id:"m_welcome",ts:0,sender:"admin",text:"أهلاً بك في متجرنا! يمكنك تصفح التشكيلة أو إرسال استفسارك هنا.",time:"الآن"}],storeConfig:{brandName:"TrendAB",brandSub:"عالم من الأناقة",promoEnabled:!1,promoText:"توصيل سريع لجميع المحافظات السورية",heroBadge:"اكتشف تشكيلة الموسم",heroTitle:"أناقتك تبدأ من تريند أَب",heroSub:"اطلب مباشرة داخل التطبيق بأمان — الأسعار بالليرة السورية",heroImage:"",footerTagline:"أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.",trust1Title:"توصيل المحافظات",trust1Sub:"شحن سريع ومضمون",trust2Title:"خامات فاخرة وموثوقة",trust2Sub:"اختيارات عصرية وأنيقة",trust3Title:"خدمة مباشرة",trust3Sub:"نحن هنا لمساعدتك",primaryColor:"#0f766e",accentColor:"#0d9488",bgColor:"#faf8f5",firebaseApiKey:"AIzaSyAx_wnozJ5s8H1hfjV6VwTM7Ikhc3pJTfo",enableAccounts:!0}};let state=loadState(),activeCategory="الكل",activeSubCategory="الكل",searchQuery="",shopVisibleCount=24,shopFilterSignature="",shopLoadObserver=null,activeTab="shop",chatSenderMode="customer",adminUnlocked=!1,selectedModalProduct=null,selectedModalSize="",uploadedImageDataUrl="";function loadState(){var _sc="SYP";try{localStorage.setItem("trendab_currency_v1","SYP")}catch(e){}try{const t=localStorage.getItem(STORAGE_KEY);if(t){const e=JSON.parse(t);return{...DEFAULT_STATE,...e,currency:_sc||e.currency||DEFAULT_STATE.currency,products:Array.isArray(e.products)&&e.products.length?e.products:[],cart:Array.isArray(e.cart)?e.cart:[],orders:Array.isArray(e.orders)?e.orders:[],messages:Array.isArray(e.messages)&&e.messages.length?e.messages:DEFAULT_STATE.messages}}}catch(t){}const t=window.__TRENDAB_SSR_STORE__&&"object"==typeof window.__TRENDAB_SSR_STORE__?window.__TRENDAB_SSR_STORE__:null;if(t){const e=JSON.parse(JSON.stringify(DEFAULT_STATE));return Array.isArray(t.products)&&t.products.length&&(e.products=t.products),t.storeConfig&&(e.storeConfig=t.storeConfig),t.exchangeRate&&(e.exchangeRate=t.exchangeRate),t.localExchangeRate&&(e.localExchangeRate=t.localExchangeRate),t.whatsappNumber&&(e.whatsappNumber=t.whatsappNumber),t.facebookUrl&&(e.facebookUrl=t.facebookUrl),t.deliveryNote&&(e.deliveryNote=t.deliveryNote),e}window.__trendabWaitingCloud=!0;const e=JSON.parse(JSON.stringify(DEFAULT_STATE));return e.products=[],e}const IDB_NAME="bushra_online_db_v3",IDB_STORE="store_state";function idbSaveState(t){try{if(!("indexedDB"in window))return;const e=indexedDB.open(IDB_NAME,1);e.onupgradeneeded=()=>{e.result.objectStoreNames.contains(IDB_STORE)||e.result.createObjectStore(IDB_STORE)},e.onsuccess=()=>{e.result.transaction(IDB_STORE,"readwrite").objectStore(IDB_STORE).put(t,STORAGE_KEY)}}catch(t){}}function idbHydrateState(){try{if(!("indexedDB"in window))return;const t=indexedDB.open(IDB_NAME,1);t.onupgradeneeded=()=>{t.result.objectStoreNames.contains(IDB_STORE)||t.result.createObjectStore(IDB_STORE)},t.onsuccess=()=>{const e=t.result.transaction(IDB_STORE,"readonly").objectStore(IDB_STORE).get(STORAGE_KEY);e.onsuccess=()=>{const t=e.result;t&&Array.isArray(t.products)&&t.products.length&&(state={...DEFAULT_STATE,...t},"function"==typeof applyStoreConfig&&applyStoreConfig(),syncHeaderLinks(),window.__tdSafeRenderShop?window.__tdSafeRenderShop(renderShop):renderShop(),renderCart(),renderMessages(),adminUnlocked&&renderAdmin())}}}catch(t){}}function normalizeWhatsapp(t){let e=(t||"905352939405").replace(/\D/g,"");return e.startsWith("09")&&10===e.length?e="963"+e.slice(1):e.startsWith("00")&&(e=e.slice(2)),e||"905352939405"}function normalizeFacebookUrl(t){let e=(t||"https://facebook.com").trim();return e?(/^https?:\/\//i.test(e)||(e="https://"+e),e):"https://facebook.com"}function syncHeaderLinks(){const t=document.getElementById("fbHeaderLink"),e=document.getElementById("waHeaderLink");t&&(t.href=normalizeFacebookUrl(state.facebookUrl)),e&&(e.href=`https://wa.me/${normalizeWhatsapp(state.whatsappNumber)}`)}function saveCfgCache(t){if(t)try{const e={brandName:t.brandName,brandSub:t.brandSub,promoEnabled:t.promoEnabled,promoText:t.promoText,heroBadge:t.heroBadge,heroTitle:t.heroTitle,heroSub:t.heroSub,primaryColor:t.primaryColor,accentColor:t.accentColor,bgColor:t.bgColor,cardRadius:t.cardRadius,fontFamily:t.fontFamily,story1Label:t.story1Label,story2Label:t.story2Label,story3Label:t.story3Label,story4Label:t.story4Label,updatedAt:t.updatedAt};localStorage.setItem("bushra_cfg_cache_v1",JSON.stringify(e))}catch(t){}}function saveState(){try{if("USD"===state.currency||"SYP"===state.currency)localStorage.setItem("trendab_currency_v1",state.currency)}catch(e){}idbSaveState(state),saveCfgCache(state.storeConfig);try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state))}catch(t){}try{!window.__tdRestoringSync&&"function"==typeof window.tdPushGoogleSyncState&&window.tdPushGoogleSyncState(!1)}catch(t){}}function showToast(t){const e=document.getElementById("toastBanner");e.textContent=t,e.classList.remove("hidden"),clearTimeout(window._toastTimer),window._toastTimer=setTimeout((()=>e.classList.add("hidden")),2600)}function tdGetGlobalRate(){var n=Number(state.exchangeRate||156);return(!isFinite(n)||n<=0)&&(n=156),n}function tdRoundSyp(v){var x=Number(v);if(!isFinite(x)||x<=0)return 0;var step=x>=500?10:5;return Math.ceil(x/step)*step}window.tdRoundSyp=tdRoundSyp;function tdGetLocalRate(){var n=Number(state.localExchangeRate||156);return(!isFinite(n)||n<=0)&&(n=156),n}function tdResolveRate(e){return(!0===e||tdIsGlobalProd(e))?tdGetGlobalRate():tdGetLocalRate()}function formatUsd(t){return formatSyp(t,!0)}function formatSyp(t,e){var r=Number(t);isFinite(r)||(r=0);var n=tdResolveRate(e);return tdRoundSyp(r*n).toLocaleString("en-US")+" ل.س"}function formatSypOld(t,e){var r=Number(t);isFinite(r)||(r=0);var n=tdResolveRate(e);return"("+(100*tdRoundSyp(r*n)).toLocaleString("en-US")+" ل.س قديمة)"}function tdIsGlobalProd(t){return!(!t||"global"!==t.origin&&!t.isGlobal&&!t.imported)}function tdIsGlobalCartItem(t){if(!t)return!1;if("global"===t.origin||t.isGlobal||t.imported)return!0;try{return tdIsGlobalProd((state.products||[]).find((function(e){return String(e.id)===String(t.productId||t.id)})))}catch(t){return!1}}function tdFormatCartTotals(t,e){var r=e>0?Math.max(0,1-Number(e)/100):1,lS=0,gS=0;(t||[]).forEach((function(i){var u=Number(i.priceUsd||0)*Number(i.qty||1),g=tdIsGlobalCartItem(i),rt=g?tdGetGlobalRate():tdGetLocalRate(),ln=tdRoundSyp(u*rt),ef=e>0?tdRoundSyp(ln*r):ln;g?gS+=ef:lS+=ef}));var tot=lS+gS;return{primary:tot.toLocaleString("en-US")+" ل.س",secondary:"",oldSyp:""}}function getDisplayPrice(t,e){return{primary:formatSyp(t,e),secondary:formatSypOld(t,e),oldSyp:formatSypOld(t,e)}}function goToStoreHome(){activeCategory="الكل",activeSubCategory="الكل",searchQuery="";try{wishlistFilterActive=!1}catch(_){}try{window._dealsOnlyFilter=!1,window._quickChipFilter="all"}catch(_){}const t=document.getElementById("searchInput");t&&(t.value=""),switchTab("shop"),renderShop();try{"function"==typeof renderNoonDealsStrip&&renderNoonDealsStrip()}catch(_){}const e=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;window.scrollTo({top:0,behavior:e?"auto":"smooth"})}function goToSearchResults(){const t=document.getElementById("searchInput");if(t&&(searchQuery=t.value||""),!String(searchQuery||"").trim())return void goToStoreHome();activeCategory="الكل",activeSubCategory="الكل",void 0!==wishlistFilterActive&&(wishlistFilterActive=!1),switchTab("shop"),renderShop();const e=document.getElementById("productGrid");if(e&&"function"==typeof e.scrollIntoView){const t=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;e.scrollIntoView({behavior:t?"auto":"smooth",block:"start"})}}function switchTab(t,_fromPop){var _prevTab=typeof activeTab!=="undefined"?activeTab:"shop";activeTab=t;if(!_fromPop&&t!==_prevTab&&"undefined"!=typeof history&&history.pushState){try{var _st=history.state||{};if(_st.tdTab!==t)history.pushState({tdTab:t},"","#"+t)}catch(t){}}try{window.scrollTo({top:0,behavior:"auto"})}catch(t){}document.querySelectorAll(".tab-panel").forEach((t=>t.classList.remove("active")));const e=document.getElementById("tab-"+t);e&&e.classList.add("active"),document.querySelectorAll(".nav-btn").forEach((e=>{const n=e.dataset.tab===t;e.classList.toggle("text-stone-900",n),e.classList.toggle("font-bold",n),e.classList.toggle("text-stone-400",!n)})),"cart"===t&&(renderCart(),"function"==typeof tdRenderTurnstile&&setTimeout(tdRenderTurnstile,80));const n="shop"===t;try{document.body.classList.toggle("td-tab-shop","shop"===t),document.body.classList.toggle("td-tab-cart","cart"===t),document.body.classList.toggle("td-tab-messages","messages"===t),document.body.classList.toggle("td-tab-orders","orders"===t)}catch(t){}const o=document.getElementById("floatingAiWrap");o&&(o.style.display=n?"flex":"none",o.style.pointerEvents=n?"auto":"none",o.style.visibility=n?"visible":"hidden");const r=document.getElementById("floatingWaBtn");r&&(r.style.display=n?"inline-flex":"none");const a=document.getElementById("scrollTopBtn");!n&&a&&(a.style.display="none"),"messages"===t&&(renderMessages(),"function"==typeof syncMessagesFromCloud&&syncMessagesFromCloud()),lucide.createIcons()}function renderShop(){try{"function"==typeof renderQuickFilterChips&&renderQuickFilterChips()}catch(t){}if(setTimeout((function(){window.tdCheckProductDeepLink&&window.tdCheckProductDeepLink()}),30),window.__trendabWaitingCloud&&(!state.products||!state.products.length)){const t=document.getElementById("productGrid"),e=document.getElementById("emptyProducts"),n=document.getElementById("productCountText");return e&&e.classList.add("hidden"),n&&(n.textContent="جاري تحميل التشكيلة..."),void(t&&(t.innerHTML=[1,2,3,4,5,6].map((()=>'<div class="trendab-skel-card"><div class="trendab-skel-img"></div><div class="trendab-skel-line" style="width:72%"></div><div class="trendab-skel-line" style="width:45%"></div></div>')).join("")))}try{"function"==typeof renderNoonDealsStrip&&renderNoonDealsStrip()}catch(t){}const t=document.getElementById("categoryChips");t.innerHTML=["الكل","نسائي","رجالي","أطفال","إكسسوارات","ساعات وإلكترونيات"].map((t=>`<button type="button" data-cat="${window.__esc(t)}" class="cat-chip shrink-0 px-4 py-1.5 rounded-full text-xs font-bold transition ${t===activeCategory?"bg-stone-900 text-white":"bg-white border border-stone-200 text-stone-600 hover:bg-stone-100"}">${window.__esc(t)}</button>`)).join(""),t.querySelectorAll(".cat-chip").forEach((t=>{t.addEventListener("click",(()=>{activeCategory=t.dataset.cat,renderShop()}))}));const e=document.getElementById("subCategoryChips");e.innerHTML=["الكل","بلوزات","بناطيل","بيجاما","فساتين","منوعات","إلكترونيات"].map((t=>`<button type="button" data-subcat="${t}" class="subcat-chip shrink-0 px-3 py-1 rounded-lg text-[11px] font-bold transition ${t===activeSubCategory?"bg-amber-600 text-white":"bg-stone-100 text-stone-600 hover:bg-stone-200"}">${"الكل"===t?"كل الأنواع":t}</button>`)).join(""),e.querySelectorAll(".subcat-chip").forEach((t=>{t.addEventListener("click",(()=>{activeSubCategory=t.dataset.subcat,renderShop()}))}));const n=[...state.products].sort((a,b)=>(!1===a.inStock?1:0)-(!1===b.inStock?1:0)).filter((t=>{const e="function"==typeof window.tdCatHit?window.tdCatHit(t,activeCategory):"الكل"===activeCategory||t.category===activeCategory||"إلكترونيات"===activeCategory&&(t.category||"").includes("إلكترونيات"),n=t.subCategory||"منوعات",o="الكل"===activeSubCategory||n===activeSubCategory,r=searchQuery.trim().toLowerCase(),a=!r||(window.__bilingualMatchesText?window.__bilingualMatchesText([t.name,t.desc,t.brand,t.category,n,t.specs].join(" "),r):t.name.toLowerCase().includes(r));return e&&o&&a&&(!window.__td662Pass||window.__td662Pass(t))})),o=[activeCategory,activeSubCategory,searchQuery.trim().toLowerCase()].join("|");o!==shopFilterSignature&&(shopFilterSignature=o,shopVisibleCount=24),shopLoadObserver&&(shopLoadObserver.disconnect(),shopLoadObserver=null);const r=document.getElementById("productGrid");if(!n.length)return void(r.innerHTML='<div class="col-span-full text-center py-12 text-stone-400 text-sm">لا توجد منتجات مطابقة لبحثك حالياً.</div>');function a(t){const e=getDisplayPrice(t.priceUsd,t);return`<article class="bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-sm transition flex flex-col"><div class="relative cursor-pointer product-open" data-id="${window.__esc(t.id)}"><img loading="lazy" decoding="async" src="${window.__esc(window.__safeUrl(t.image))}" alt="${window.__esc(t.name)}" data-td-error="imgDefaultFallback" class="w-full aspect-square object-cover bg-stone-100 ${!1===t.inStock?"opacity-50":""}" /><span class="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-white/90 text-[10px] font-bold text-stone-800 shadow-sm">${window.__esc(t.category)}</span>${!1===t.inStock?'<span class="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[10px] font-extrabold shadow-sm">نفذت الكمية</span>':""}</div><div class="p-3 flex-1 flex flex-col justify-between gap-2"><div><h3 class="text-xs sm:text-sm font-extrabold text-stone-900 line-clamp-1 cursor-pointer product-open" data-id="${window.__esc(t.id)}">${window.__esc(t.name)}</h3><div class="mt-1 flex items-end justify-between gap-2"><div class="leading-tight"><span class="td-price-main text-sm font-extrabold text-stone-900">${e.primary}</span>${e.secondary&&e.secondary!==e.oldSyp?`<span class="block text-[10px] text-stone-500">${e.secondary}</span>`:""}${e.oldSyp?`<span class="block text-[10px] text-stone-400">${e.oldSyp}</span>`:""}</div></div></div></div></article>`}function i(t){t.querySelectorAll(".product-open:not([data-bound])").forEach((t=>{t.setAttribute("data-bound","1"),t.addEventListener("click",(()=>openProductModal(t.dataset.id)))})),t.querySelectorAll(".quick-add-btn:not([data-bound])").forEach((t=>{t.setAttribute("data-bound","1"),t.addEventListener("click",(()=>{const e=state.products.find((e=>e.id===t.dataset.add));e&&addToCart(e,(Array.isArray(e.sizes)&&e.sizes[0])||"")}))}))}r.innerHTML=n.slice(0,shopVisibleCount).map(a).join(""),n.length>shopVisibleCount&&r.insertAdjacentHTML("beforeend",'<div id="shopLoadMoreSentinel" class="col-span-full flex justify-center py-4"><button type="button" id="shopLoadMoreBtn" class="px-6 py-3 rounded-full border border-stone-300 bg-white text-stone-700 text-xs font-extrabold shadow-sm">تحميل المزيد</button></div>'),i(r);const d=function(){if(shopVisibleCount>=n.length)return;const t=shopVisibleCount;shopVisibleCount=Math.min(shopVisibleCount+24,n.length);const e=document.getElementById("shopLoadMoreSentinel"),o=n.slice(t,shopVisibleCount).map(a).join("");e?(e.insertAdjacentHTML("beforebegin",o),i(r),shopVisibleCount>=n.length&&(shopLoadObserver&&(shopLoadObserver.disconnect(),shopLoadObserver=null),e.remove())):(r.insertAdjacentHTML("beforeend",o),i(r))},s=document.getElementById("shopLoadMoreBtn");s&&s.addEventListener("click",d);const c=document.getElementById("shopLoadMoreSentinel");c&&"IntersectionObserver"in window&&(shopLoadObserver=new IntersectionObserver((function(t){t.some((t=>t.isIntersecting))&&d()}),{rootMargin:"500px 0px"}),shopLoadObserver.observe(c)),lucide.createIcons()}function openProductModal(t){const e=state.products.find((e=>String(e.id)===String(t)));if(!e)return;try{var n=document.getElementById("productModal");n&&n.classList.contains("hidden")&&(window._tdSavedScrollY=window.scrollY||window.pageYOffset||0,window.history&&window.history.pushState&&!window._tdModalPopLock&&(window.history.pushState({tdModal:"product",pid:t},""),window._tdModalHistoryPushed=!0))}catch(t){}var o,r,a;selectedModalProduct=e,selectedModalSize=(Array.isArray(e.sizes)&&e.sizes[0])||"",document.getElementById("modalImg").src=window.__safeUrl?window.__safeUrl(e.image):e.image,function(t){if(t){var n=String(e.brand||"").trim();n?(t.textContent=n,t.classList.remove("hidden"),t.style.display="inline-flex"):(t.textContent="",t.classList.add("hidden"),t.style.display="none")}}(document.getElementById("modalCategory")),document.getElementById("modalTitle").textContent=e.name,o=document.getElementById("modalDesc"),r=String(e.desc||"").trim(),a=/ساعة|ساعات|سماعة|إلكترون|الكترون|شاحن|إكسسوار|اكسسوار|عناية|عطر|فيتامين|مكمل/i.test((e.category||"")+" "+(e.subCategory||"")+" "+(e.name||"")),o&&("قطعة أزياء عصرية عالية الجودة."===r&&a?(o.textContent="",o.classList.add("hidden")):(o.textContent=r,o.classList.remove("hidden")));const i=getDisplayPrice("function"==typeof getDiscountedUsd?getDiscountedUsd(e):e.priceUsd,e);document.getElementById("modalPricePrimary").textContent=i.primary,document.getElementById("modalPriceSecondary").textContent=i.secondary,document.getElementById("modalPriceOldSyp").textContent="",renderModalSizes();const d=document.getElementById("productModal");d.classList.remove("hidden"),d.classList.add("flex"),window.lucide&&lucide.createIcons&&lucide.createIcons()}function renderModalSizes(){if(!selectedModalProduct)return;const t=document.getElementById("modalSizes");t.innerHTML=(Array.isArray(selectedModalProduct.sizes)?selectedModalProduct.sizes:[]).map((t=>`<button type="button" data-sz="${window.__esc(t)}" aria-pressed="${t===selectedModalSize?"true":"false"}" class="modal-sz-btn px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ${t===selectedModalSize?"theme-primary-bg bg-stone-900 text-white border-stone-900":"bg-stone-50 text-stone-700 border-stone-200"}">${window.__esc(t)}</button>`)).join(""),t.querySelectorAll(".modal-sz-btn").forEach((t=>{t.addEventListener("click",(()=>{selectedModalSize=t.dataset.sz,renderModalSizes()}))}))}function closeProductModal(){const t=document.getElementById("productModal");t.classList.add("hidden"),t.classList.remove("flex");try{var e=Number(window._tdSavedScrollY||0);e>0&&(requestAnimationFrame((function(){window.scrollTo({top:e,behavior:"auto"})})),setTimeout((function(){window.scrollTo({top:e,behavior:"auto"})}),50))}catch(t){}}window._tdNormColor=window._tdNormColor||function(v){return String(v||"").trim().replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/\s+/g," ").toLowerCase()};function addToCart(t,e){var n=void 0!==selectedModalColor&&selectedModalColor?String(selectedModalColor).trim():"",o=t.image;try{if(n&&t.colorImages&&t.colorImages[n])o=t.colorImages[n];else if(n&&Array.isArray(t.colors)){var r=t.colors.find((function(t){return t&&"object"==typeof t&&(t.name===n||t.label===n)&&t.image}));r&&(o=r.image)}var a=document.getElementById("productModal");if(a&&!a.classList.contains("hidden")&&o===t.image){var i=document.getElementById("modalGalleryTrack"),d=document.getElementById("modalImgCounter");if(i&&d){var s=(d.textContent||"").match(/(\d+)\s*\//),c=s?Math.max(0,Number(s[1])-1):0,l=i.querySelectorAll("img");l[c]&&l[c].getAttribute("src")&&(o=l[c].getAttribute("src"))}}}catch(t){}const _nc=window._tdNormColor,u=state.cart.find((r=>r.productId===t.id&&r.size===e&&_nc(r.color)===_nc(n)&&r.image===o));u?(u.qty+=1,u.selected=!0,u.origin=u.origin||t.origin||(t.isGlobal||t.imported?"global":"local")):state.cart.push({id:"c_"+Date.now()+"_"+Math.random().toString(36).slice(2,6),productId:t.id,name:t.name,priceUsd:"function"==typeof getDiscountedUsd?getDiscountedUsd(t):t.priceUsd,image:o,color:n,size:e,qty:1,selected:!0,origin:t.origin||(t.isGlobal||t.imported?"global":"local")}),saveState(),updateBadges(),"cart"===activeTab&&"function"==typeof renderCart&&renderCart(),showToast('تمت إضافة "'+t.name+'" للسلة')}function updateBadges(){const t=state.cart.filter((t=>t&&!1!==t.selected)).reduce(((t,e)=>t+Number(e.qty||1)),0),e=document.getElementById("cartBadge");e&&(t>0?(e.textContent=String(t),e.classList.remove("hidden"),e.style.display="inline-flex"):(e.textContent="",e.classList.add("hidden"),e.style.display="none"));const n=document.getElementById("msgBadge");state.messages.length>0&&(n.textContent=state.messages.length,n.classList.remove("hidden"))}function renderCart(){const t=document.getElementById("cartItemsContainer"),e=tdFormatCartTotals(state.cart,0);if(document.getElementById("cartTotalPrimary").textContent=e.primary,document.getElementById("cartTotalSecondary").textContent=e.secondary,!state.cart.length)return t.innerHTML='\n          <div class="bg-white border border-stone-200 rounded-2xl p-8 text-center space-y-2">\n            <i data-lucide="shopping-bag" class="w-8 h-8 text-stone-300 mx-auto"></i>\n            <p class="text-sm font-bold text-stone-600">سلة المشتريات فارغة</p>\n            <p class="text-xs text-stone-400">تصفح المتجر وأضف الملابس التي تعجبك</p>\n          </div>\n        ',void lucide.createIcons();t.innerHTML=state.cart.map((t=>{const e={primary:formatSyp(t.priceUsd*t.qty,tdIsGlobalCartItem(t)),secondary:"",oldSyp:""};return`\n          <div class="bg-white border border-stone-200 rounded-2xl p-3 flex items-center gap-3 shadow-sm">\n            <img src="${window.__esc(window.__safeUrl("function"==typeof window.tdResolveCartItemImage?window.tdResolveCartItemImage(t):t.image))}" alt="${window.__esc(t.name)}" class="w-16 h-16 rounded-xl object-cover bg-stone-100 shrink-0" />\n            <div class="flex-1 min-w-0">\n              <h4 class="text-sm font-extrabold text-stone-900 truncate">${window.__esc(t.name)}</h4>\n              ${t.size&&"قياس قياسي"!==t.size?`<p class="text-xs text-stone-500">المقاس: <span class="font-bold text-stone-700">${window.__esc(t.size)}</span></p>`:""}\n              <p class="td-price-main mt-0.5">${e.primary}${e.secondary?' <span class="text-stone-400 font-normal text-[11px]">'+e.secondary+"</span>":""}</p>\n            </div>\n            <div class="flex items-center gap-1.5">\n              <button type="button" data-dec="${window.__esc(t.id)}" class="cart-dec w-7 h-7 rounded-lg bg-stone-100 font-bold text-stone-700">-</button>\n              <span class="text-xs font-extrabold w-5 text-center">${window.__esc(t.qty)}</span>\n              <button type="button" data-inc="${window.__esc(t.id)}" class="cart-inc w-7 h-7 rounded-lg bg-stone-100 font-bold text-stone-700">+</button>\n            </div>\n          </div>\n        `})).join(""),t.querySelectorAll(".cart-inc").forEach((t=>{t.addEventListener("click",(()=>{const e=state.cart.find((e=>e.id===t.dataset.inc));e&&(e.qty+=1),saveState(),updateBadges(),renderCart()}))})),t.querySelectorAll(".cart-dec").forEach((t=>{t.addEventListener("click",(()=>{const e=state.cart.findIndex((e=>e.id===t.dataset.dec));e>-1&&(state.cart[e].qty>1?state.cart[e].qty-=1:state.cart.splice(e,1)),saveState(),updateBadges(),renderCart()}))})),lucide.createIcons()}function getProductCode(t){return t?t.code?t.code:"#"+(String(t.id||t.productId||"100").replace(/[^a-zA-Z0-9]/g,"").slice(-4).toUpperCase()||"100"):"#000"}function buildOrderSummaryText(t,e,n,o,r,a){return` طلب جديد — TrendAB\n رقم الطلب: ${t}\n الاسم: ${e}\n الهاتف: ${n}\n العنوان: ${o}\n──────────\n${r.map(((t,e)=>{const n=getProductCode(state.products.find((e=>e.id===t.productId))||t),o=t.priceUsd*t.qty,r=tdIsGlobalCartItem(t)?formatUsd(o):formatSyp(o);return`${e+1}) ${t.name} [${n}]\n   • ${t.size&&"قياس قياسي"!==t.size?`المقاس: ${t.size} | `:""}الكمية: ${t.qty}\n   • السعر: ${r}`})).join("\n")}\n──────────\n الإجمالي (المنتجات فقط): ${tdFormatCartTotals(r,0).primary}\n ملاحظة: الشحن الداخلي غير مجاني (يبدأ عادةً من 150–180 ل.س للطرود الصغيرة للمكتب، ويزيد حسب الوزن والحجم والمحافظة أو التوصيل لباب البيت، ونثبّته معك قبل التأكيد).\n السياسة: لا يوجد إرجاع أو استبدال بعد التثبيت (إلا خطأ شحن محلي من طرفنا) — الشروط والخصوصية (بما فيها Cloudflare Turnstile): https://trendab.web.app/privacy.html`}async function submitOrder(t){if(window.__tdOrderInFlight)return;if(!state.cart.length)return void showToast("السلة فارغة، أضف منتجاً أولاً");const e=state.cart.filter((t=>t&&!1!==t.selected));if(!e.length)return void showToast("يرجى تحديد منتج واحد على الأقل من السلة");const n=document.getElementById("custName"),o=document.getElementById("custPhone"),r=document.getElementById("custAddress"),a=(n?.value||"").trim(),i=(o?.value||"").trim(),d=(r?.value||"").trim();[n,o,r].forEach((t=>{t&&(t.style.borderColor="")}));let s="";!a||a.length<2?(n&&(n.style.borderColor="#e11d48"),s="يرجى كتابة الاسم الكامل"):!(function(raw){var s=String(raw||"").replace(/[\u0660-\u0669]/g,function(d){return String.fromCharCode(d.charCodeAt(0)-1584);}).replace(/[\u06F0-\u06F9]/g,function(d){return String.fromCharCode(d.charCodeAt(0)-1728);});var d=s.replace(/\D/g,"");if(!d)return !1;var n=0===d.indexOf("00")?d.slice(2):d;if(/^96309\d{8}$/.test(n))n="963"+n.slice(4);if(n.length<8||n.length>15)return !1;if(/^(\d)\1+$/.test(n))return !1;if(/^(123456789|0123456789|1234567890|9876543210|0987654321)$/.test(n))return !1;if(/^09/.test(d))return 10===d.length;if(/^963/.test(n))return /^9639\d{8}$/.test(n)||/^963\d{8,9}$/.test(n);return !0;})(i)?(o&&(o.style.borderColor="#e11d48"),s="يرجى كتابة رقم هاتف صحيح (8 أرقام على الأقل)"):(!d||d.length<3)&&(r&&(r.style.borderColor="#e11d48"),s="يرجى كتابة العنوان والتفاصيل");let c=document.getElementById("checkoutInlineErr");if(!c&&r&&r.closest(".grid")&&(c=document.createElement("div"),c.id="checkoutInlineErr",c.style.cssText="display:none;background:#fff1f2;border:1px solid #fecdd3;color:#be123c;border-radius:12px;padding:8px 12px;font-size:12px;font-weight:800;margin-top:8px;text-align:center;",r.closest(".grid").insertAdjacentElement("afterend",c)),s)return[n,o,r].forEach((t=>{t&&t.style.borderColor&&(t.classList.remove("trendab-shake"),t.offsetWidth,t.classList.add("trendab-shake"))})),void(c?(c.textContent=""+s,c.style.display="block"):showToast(s));if(c&&(c.style.display="none"),window.__orderBusy)return;window.__orderBusy=!0,setTimeout((()=>{window.__orderBusy=!1}),4e3);const l=(document.getElementById("custNotes")?.value||"").trim().slice(0,300);try{localStorage.removeItem("bushra_cust_profile_v1")}catch(t){}const u=e.reduce(((t,e)=>t+Number(e.priceUsd||0)*Number(e.qty||1)),0),p=Number(window.__tdActiveCouponPct||window._tdAppliedCoupon&&window._tdAppliedCoupon.pct||0),f=p>0&&window._tdAppliedCoupon&&window._tdAppliedCoupon.code?String(window._tdAppliedCoupon.code).trim().toUpperCase():"",m=p>0?Number((u*Math.max(0,1-p/100)).toFixed(2)):u,g="ORD-"+(function(){var a="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",b=new Uint8Array(10),o="";if(window.crypto&&crypto.getRandomValues)crypto.getRandomValues(b);else for(var k=0;k<10;k++)b[k]=Math.floor(256*Math.random());for(var i=0;i<10;i++)o+=a[b[i]%a.length];return o})(),h=e.map((t=>{const e=state.products.find((e=>e.id===t.productId)),n=("function"==typeof window.tdResolveCartItemImage?window.tdResolveCartItemImage(t):"")||t.image||(e?e.image:"");return{...t,code:getProductCode(e||t),image:n&&0===n.indexOf("data:")?"":n}})),w=document.getElementById("tdShamCashTxId"),y=(w&&w.value||"").trim(),b=window.__tdShamCashReceipt||"",v=window.__tdShamCashMeta||{},x=document.getElementById("tdShamCashModal"),S=!t&&(x&&!x.classList.contains("hidden")||!!b||!!y),C=[];S&&C.push("شام كاش ("+(v.amountText||"")+")"+(y?" — رقم العملية: "+y:"")),S&&v.accountLabel&&C.push("الحساب المحوّل إليه: "+v.accountLabel);var _=null;try{_=JSON.parse(localStorage.getItem("td_google_user")||"null")}catch(t){}const A=[l].concat(C).filter(Boolean).join("\n"),k=buildOrderSummaryText(g,a,i,d+(A?"\n ملاحظات: "+A:""),h,m),g_sig=[a,i,d,m,f,h.map(x=>x.productId+":"+x.qty+":"+(x.size||"")+":"+(x.color||"")).join(",")].join("|"),E={id:g,customer:a,phone:i,address:d,items:JSON.parse(JSON.stringify(h)),totalUsd:m,couponCode:f,notes:A,status:"قيد المراجعة",createdAt:(new Date).toLocaleTimeString("ar-SY",{hour:"2-digit",minute:"2-digit"}),ts:Date.now(),date:(new Date).toISOString().slice(0,10)};_&&_.email&&(E.userEmail=String(_.email).trim().toLowerCase(),_.uid&&(E.userUid=String(_.uid))),S&&(E.paymentMethod="shamcash",E.shamCashCurrency="SYP",E.shamCashAmountText=v.amountText||"",y&&(E.shamCashTxId=y),b&&(E.shamCashReceipt=b),v.accountLabel&&(E.shamCashAccount=v.accountLabel));if(window.__tdPendingOrderSig&&window.__tdPendingOrderSig===g_sig&&window.__tdPendingOrderId)E.id=window.__tdPendingOrderId;else{window.__tdPendingOrderSig=g_sig;window.__tdPendingOrderId=E.id}window.__tdOrderInFlight=!0;var _subBtns=document.querySelectorAll("#submitOrderBtn,#tdConfirmOrderBtn,[data-td-click=submitOrder]");_subBtns.forEach(function(b){try{b.disabled=!0;b.dataset.tdOldTxt=b.textContent;b.textContent="جاري تثبيت الطلب..."}catch(t){}});var _okSend=!1;try{_okSend=await pushOrderToCloud(E)}finally{window.__tdOrderInFlight=!1;_subBtns.forEach(function(b){try{b.disabled=!1;if(b.dataset.tdOldTxt){b.textContent=b.dataset.tdOldTxt;delete b.dataset.tdOldTxt}}catch(t){}})}if(!_okSend)return;window.__tdPendingOrderSig="";window.__tdPendingOrderId="";state.orders.unshift(E);const B=JSON.parse(JSON.stringify(E));delete B.shamCashReceipt;const I={id:"m_"+Date.now(),sender:"customer",text:`طلب جديد (${E.id})`,orderData:B,time:E.createdAt};state.messages.push(I),pushMessageToCloud(I),state.messages.push({id:"m_"+(Date.now()+1),sender:"admin",text:`شكراً ${a}! استلمنا طلبك (${E.id}) بنجاح وسيتم التواصل معك على الرقم ${i} لتأكيد التوصيل.`,time:E.createdAt}),state.cart=state.cart.filter((t=>t&&!1===t.selected)),saveState(),updateBadges(),renderCart();try{const t=document.getElementById("custNotes");t&&(t.value="")}catch(t){}if("function"==typeof window.showOrderSuccessModal)window.showOrderSuccessModal(E);else showToast("تم إرسال الطلب بنجاح إلى لوحة الإدارة والرسائل!"),switchTab("messages")}function renderMessages(){const t=document.getElementById("chatMessagesBox");t.innerHTML=state.messages.map((t=>{const e="customer"===t.sender;let n="";if(t.orderData){const o=t.orderData,r=(o.items||[]).map((t=>{const n=state.products.find((e=>e.id===t.productId)),o=t.image||(n?n.image:""),r=t.code||getProductCode(n||t);return`\n              <div class="flex items-center gap-2 p-1.5 rounded-lg ${e?"bg-stone-800 border border-stone-700":"bg-stone-50 border border-stone-200"}">\n                ${o?`<img src="${__esc(window.__safeUrl(o))}" alt="${__esc(t.name)}" class="w-10 h-10 rounded-md object-cover shrink-0" />`:""}\n                <div class="min-w-0 flex-1">\n                  <div class="text-[11px] font-bold truncate">${__esc(t.name)} <span class="text-amber-300">(${__esc(r)})</span></div>\n                  <div class="text-[10px] opacity-80">${t.size&&"قياس قياسي"!==t.size?"مقاس "+__esc(t.size)+" × ":"الكمية: "}${__esc(t.qty)} — ${formatSyp(t.priceUsd*t.qty,t)}</div>\n                </div>\n              </div>\n            `})).join("");n+=`\n            <div class="mt-2 space-y-1.5">\n              <div class="text-[11px] font-extrabold text-amber-300">رقم الطلب: ${__esc(o.id)}</div>\n              <div class="text-[11px] opacity-90">${__esc(o.customer)} | ${__esc(o.phone)}</div>\n              <div class="text-[11px] opacity-90">${__esc(o.address)}</div>\n              <div class="space-y-1 pt-1">${r}</div>\n              <div class="text-xs font-extrabold pt-1 border-t border-stone-700">الإجمالي: ${(Number(o.totalSyp)>0?Number(o.totalSyp).toLocaleString("en-US")+" ل.س":formatSyp(o.totalUsd))}</div>\n            </div>\n          `}if(t.productCard){const o=t.productCard;n+=`\n            <div data-td-click="openProduct" data-td-arg="${String(o.id).replace(/[^\w-]/g,"")}" class="mt-2 flex items-center gap-2 p-2 rounded-xl cursor-pointer hover:opacity-90 active:scale-[0.99] transition ${e?"bg-stone-800 border border-stone-700":"bg-stone-50 border border-stone-200"}">\n              ${o.image?`<img src="${__esc(window.__safeUrl(o.image))}" alt="${__esc(o.name)}" class="w-12 h-12 rounded-lg object-cover shrink-0" />`:""}\n              <div class="min-w-0 flex-1">\n                <div class="text-xs font-extrabold truncate">${__esc(o.name)}</div>\n                <div class="text-[10px] opacity-80">${__esc(o.code)} • ${__esc(o.category||"")}</div>\n                <div class="text-[11px] font-bold text-amber-300">${tdIsGlobalProd(o)?formatUsd(o.priceUsd):formatSyp(o.priceUsd)}</div>\n              </div>\n            </div>\n          `}return t.image&&(n+=`<img src="${__esc(window.__safeUrl(t.image))}" data-td-click="openChatLightbox" alt="صورة مرفقة" class="mt-2 rounded-xl max-h-48 object-cover border border-stone-300 cursor-zoom-in" />`),`\n          <div class="flex ${e?"justify-start":"justify-end"}">\n            <div class="max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm shadow-sm ${e?"bg-stone-900 text-white rounded-tr-sm":"bg-white border border-stone-200 text-stone-800 rounded-tl-sm"}">\n              <div class="text-[10px] font-bold mb-0.5 ${e?"text-amber-300":"text-emerald-700"}">${e?"رسالتك":"خدمة عملاء TrendAB"}</div>\n              ${t.text?`<p class="leading-relaxed whitespace-pre-line">${__esc(t.text)}</p>`:""}\n              ${n}\n              <div class="text-[10px] opacity-60 mt-1 text-left">${__esc(t.time)}</div>\n            </div>\n          </div>\n        `})).join(""),t.scrollTop=t.scrollHeight}window.tdIsGlobalProd=tdIsGlobalProd,window.tdIsGlobalCartItem=tdIsGlobalCartItem,window.tdFormatCartTotals=tdFormatCartTotals,window.formatPrice=function(t,e){try{return getDisplayPrice(t,e).primary}catch(e){return formatSyp(t)}},window.getDisplayPrice=getDisplayPrice,document.getElementById("currencyToggleBtn")?.addEventListener("click",(()=>{state.currency="SYP";try{localStorage.setItem("trendab_currency_v1",state.currency)}catch(e){}document.getElementById("currencyLabel")&&(document.getElementById("currencyLabel").textContent="SYP ل.س"),saveState(),renderShop(),"cart"===activeTab&&renderCart()})),document.getElementById("searchInput").addEventListener("input",(t=>{searchQuery=t.target.value,renderShop()})),document.getElementById("searchInput").addEventListener("keydown",(t=>{"Enter"===t.key&&(t.preventDefault(),goToSearchResults())})),document.querySelectorAll(".nav-btn").forEach((t=>{t.addEventListener("click",(()=>{"shop"===t.dataset.tab?goToStoreHome():switchTab(t.dataset.tab)}))})),document.getElementById("closeModalBtn").addEventListener("click",closeProductModal),document.getElementById("productModal").addEventListener("click",(t=>{"productModal"===t.target.id&&closeProductModal()})),document.getElementById("modalAddToCartBtn").addEventListener("click",(()=>{selectedModalProduct&&(addToCart(selectedModalProduct,selectedModalSize),closeProductModal())})),document.getElementById("clearCartBtn").addEventListener("click",(()=>{state.cart=[],saveState(),updateBadges(),renderCart(),showToast("تم إفراغ السلة")})),document.getElementById("submitInAppOrderBtn").addEventListener("click",(()=>submitOrder(!1))),document.getElementById("submitWhatsappOrderBtn").addEventListener("click",(()=>submitOrder(!0))),document.getElementById("chatForm").addEventListener("submit",(t=>{t.preventDefault();const e=document.getElementById("chatInput"),n=e.value.trim();if(!n)return;const o={id:"m_"+Date.now(),sender:chatSenderMode,text:n,time:(new Date).toLocaleTimeString("ar-SY",{hour:"2-digit",minute:"2-digit"})};state.messages.push(o),pushMessageToCloud(o),e.value="",saveState(),updateBadges(),renderMessages()}));const chatProductModal=document.getElementById("chatProductModal");function getBrandName(){return"TrendAB"}function escSafe(t){return String(t||"").replace(/[&<>"']/g,(t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t])))}function tdGetLiveDeliveryEta(t){try{const e=window.state&&window.state.storeConfig||{},n=e.proCfg&&"object"==typeof e.proCfg?e.proCfg:{},o=e.proSettings&&"object"==typeof e.proSettings?e.proSettings:{},r=t||(document.getElementById("govSelect")?document.getElementById("govSelect").value:""),a=Object.assign({},o.govEtas&&"object"==typeof o.govEtas?o.govEtas:{},n.govEta&&"object"==typeof n.govEta?n.govEta:{});return r&&a[r]&&String(a[r]).trim()?String(a[r]).trim():String(n.deliveryText||o.deliveryText||"").trim()||"للمحلي: 3–5 أيام"}catch(t){return"للمحلي: 3–5 أيام"}}function tdGetShortEta(t){try{const e=tdGetLiveDeliveryEta(t),n=e.match(/\d+\s*[-–—إلى]+\s*\d+\s*(?:أيام|يوم|ساعات|ساعة)|\d+\s*(?:أيام|يوم|ساعات|ساعة)/);return n?n[0].trim():e.replace(/^(?:توصيل|شحن)\s+/,"").trim()}catch(t){return"3–5 أيام عمل"}}function tdSyncAllDeliveryEtas(){try{const t=tdGetLiveDeliveryEta(),e=tdGetShortEta(),n=document.getElementById("govEtaLabel");if(n){const e=document.getElementById("govSelect"),o=e?e.value:"",r=o?tdGetLiveDeliveryEta(o):t;n.textContent=r+""}const o=document.getElementById("trendabDeliveryTrustSpan");o&&(o.textContent=""+t);const r=document.getElementById("tdTbDeliveryText");r&&(r.textContent=/^(?:توصيل|شحن)/.test(t)?t:"توصيل "+t);const a=document.getElementById("tdModalDeliveryText");a&&(a.textContent=/^(?:توصيل|شحن)/.test(e)?e:"توصيل "+e),"undefined"!=typeof StoreConfig&&StoreConfig&&(StoreConfig.shippingSummary="التوصيل متوفر لجميع المحافظات السورية (دمشق، ريف دمشق، حلب، حمص، حماة، اللاذقية، طرطوس، إدلب، درعا، السويداء): "+t+" حسب المحافظة وشركة الشحن.")}catch(t){}}function tdHexToRgb(t){try{let e=String(t||"").trim().replace(/^#/,"");if(3===e.length&&(e=e.split("").map((t=>t+t)).join("")),!/^[0-9a-f]{6}$/i.test(e))return null;const n=parseInt(e,16);return[n>>16&255,n>>8&255,255&n]}catch(t){return null}}function tdMixRgb(t,e,n){return t.map(((t,o)=>Math.round(t+(e[o]-t)*n)))}function tdRgbToHex(t){return"#"+t.map((t=>Math.max(0,Math.min(255,t)).toString(16).padStart(2,"0"))).join("")}function tdApplyDynamicPalette(t){try{t=t||{};const n=document.documentElement.style;if(!0===t.isDefaultTheme||0===t.storePaletteVersion){["--brand-primary","--td-primary","--brand-primary-rgb","--brand-primary-light","--brand-primary-darktext","--brand-primary-dark","--brand-primary-soft","--brand-primary-soft-dark","--brand-primary-border","--brand-primary-border-dark","--brand-accent","--td-brand","--td-accent","--brand-accent-rgb","--brand-accent-soft","--brand-bg","--brand-text","--brand-card","--brand-support","--brand-extra","--trendab-trend","--trendab-a","--trendab-b"].forEach((function(t){n.removeProperty(t)}));var e=document.getElementById("tdDynamicThemeStyle");return void(e&&e.remove())}isLegacyDark=t=>!t,pri=isLegacyDark(t.primaryColor)?"#0f766e":String(t.primaryColor).trim(),acc=t.accentColor&&tdHexToRgb(t.accentColor)?String(t.accentColor).trim():"#0d9488",rgb=tdHexToRgb(pri)||[15,118,110],argb=tdHexToRgb(acc)||[217,119,6],_hslShift=function(t,e,n){var o=t[0]/255,r=t[1]/255,a=t[2]/255,i=Math.max(o,r,a),d=Math.min(o,r,a),s=0,c=0,l=(i+d)/2;if(i!==d){var u=i-d;c=l>.5?u/(2-i-d):u/(i+d),s=i===o?(r-a)/u+(r<a?6:0):i===r?(a-o)/u+2:(o-r)/u+4,s/=6}c=c>.08?Math.max(c,n):c;var p=(l=e)<.5?l*(1+c):l+c-l*c,f=2*l-p,m=function(t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?f+6*(p-f)*t:t<.5?p:t<2/3?f+(p-f)*(2/3-t)*6:f};return[Math.round(255*m(s+1/3)),Math.round(255*m(s)),Math.round(255*m(s-1/3))]},lightRgb=_hslShift(rgb,.4,.76),darkTextRgb=_hslShift(rgb,.64,.74),darkRgb=tdMixRgb(rgb,[0,0,0],.26),n.setProperty("--brand-primary",pri),n.setProperty("--td-primary",pri),n.setProperty("--td-brand",pri),n.setProperty("--brand-primary-rgb",rgb.join(",")),n.setProperty("--brand-primary-light",tdRgbToHex(lightRgb)),n.setProperty("--brand-primary-darktext",tdRgbToHex(darkTextRgb)),n.setProperty("--brand-primary-dark",tdRgbToHex(darkRgb)),n.setProperty("--brand-primary-soft",`rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.10)`),n.setProperty("--brand-primary-soft-dark",`rgba(${lightRgb[0]},${lightRgb[1]},${lightRgb[2]},0.16)`),n.setProperty("--brand-primary-border",`rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.24)`),n.setProperty("--brand-primary-border-dark",`rgba(${lightRgb[0]},${lightRgb[1]},${lightRgb[2]},0.32)`),n.setProperty("--brand-accent",acc),n.setProperty("--td-accent",acc),n.setProperty("--brand-accent-rgb",argb.join(",")),n.setProperty("--brand-accent-soft",`rgba(${argb[0]},${argb[1]},${argb[2]},0.12)`)}catch(t){}}function applyStoreConfig(){try{state.storeConfig&&localStorage.setItem("bushra_cached_cfg_v1",JSON.stringify(state.storeConfig))}catch(t){}tdApplyDynamicPalette(state.storeConfig||{});const t=state.storeConfig||{};t.primaryColor&&document.documentElement.style.setProperty("--brand-primary",t.primaryColor),t.accentColor&&document.documentElement.style.setProperty("--brand-accent",t.accentColor),t.bgColor&&document.documentElement.style.setProperty("--brand-bg",/^#eef7f5$/i.test(String(t.bgColor||"").trim())?"#F8F9FA":t.bgColor),Object.entries({textColor:"--brand-text",cardColor:"--brand-card",supportColor:"--brand-support",extraColor:"--brand-extra",trendColor:"--trendab-trend",trendAColor:"--trendab-a",trendBColor:"--trendab-b"}).forEach((([e,n])=>{t[e]&&document.documentElement.style.setProperty(n,t[e])})),document.documentElement.style.setProperty("--trendab-trend","#111111"),t.fontFamily&&(document.documentElement.style.fontFamily=t.fontFamily,document.body.style.fontFamily=t.fontFamily);const e=document.getElementById("headerBrandName"),n=document.getElementById("headerBrandSub");t.brandName&&/bushra|بشرى/i.test(String(t.brandName))&&(t.brandName="TrendAB"),e&&(e.innerHTML='<span class="trendab-hdr-main" style="color:var(--trendab-trend,#18181B);">Trend</span><span class="trendab-hdr-ab" style="background:linear-gradient(135deg,var(--brand-primary-light,#14B8A6),var(--brand-primary,#0F766E));-webkit-background-clip:text;-webkit-text-fill-color:transparent;color:var(--brand-primary,#0F766E);">AB</span>'),t.brandName&&/bushra|بشرى/i.test(String(t.brandName))&&(t.brandName="TrendAB");const o=getBrandName();document.title="TrendAB | تريند أَب — عالم من الأناقة";const r=document.getElementById("footerBrandName");r&&(r.textContent=o);const a=document.getElementById("footerBrandTitle");a&&!/^trendab$/i.test(o)&&(a.textContent=o);const i=document.getElementById("footerBrandSub");if(i){const e=(t.brandSub||"").trim();i.textContent=!e||/^(ال[أا]زياء العصرية|بوتيك الأزياء العصري)$/.test(e)?"عالم من الأناقة":e}const d=document.getElementById("footerBrandMark");d&&(d.textContent=o.charAt(0).toUpperCase());const s=document.getElementById("footerTagline");s&&(s.textContent=t.footerTagline||"أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.");const c=(t,e)=>{const n=document.getElementById(t);n&&e&&(n.textContent=e)},l=(t,e)=>{const n=String(t||"").trim();return e[n]||n};t.trust2Sub&&(t.trust2Sub=l(t.trust2Sub,{"أحدث صيحات الأناقة":"اختيارات عصرية وأنيقة","أحدث صيحات الأناقه":"اختيارات عصرية وأنيقة"})||"اختيارات عصرية وأنيقة"),t.trust3Sub&&(t.trust3Sub=l(t.trust3Sub,{"نرد عليك فوراً":"نحن هنا لمساعدتك","نرد عليك فورا":"نحن هنا لمساعدتك"})||"نحن هنا لمساعدتك"),t.footerTagline&&(t.footerTagline=l(t.footerTagline,{"إطلالات عصرية مختارة لتناسب ذوقك كل يوم.":"أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.","إطلالات عصرية مختارة لتناسب ذوقك كل يوم":"أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.","أناقتك تبدأ من تريند أَب — اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.":"أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.","أناقتك تبدأ من تريند أَب — اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك":"أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.","أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك":"أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.","أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.":"أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك."})),s&&(s.textContent=t.footerTagline||"أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك."),"تشكيلة الموسم الجديد"===t.heroBadge&&(t.heroBadge="اكتشف تشكيلة الموسم"),"أناقة يومية بتفاصيل فاخرة"!==t.heroTitle&&"أناقة بتفاصيل فاخرة"!==t.heroTitle||(t.heroTitle="أناقتك تبدأ من تريند أَب"),c("trust1Title",t.trust1Title||"توصيل المحافظات"),c("trust1Sub",t.trust1Sub||"شحن سريع ومضمون"),c("trust2Title",t.trust2Title||"خامات فاخرة وموثوقة"),c("trust2Sub",t.trust2Sub||"اختيارات عصرية وأنيقة"),c("trust3Title",t.trust3Title||"خدمة مباشرة"),c("trust3Sub",t.trust3Sub||"نحن هنا لمساعدتك"),c("footerCreditLabel",t.footerCreditLabel),c("footerCreditName",t.footerCreditName);const u=document.getElementById("aiModalBrandTitle");u&&(u.textContent="تريند · رفيقك بالتسوق");try{void 0!==aiHistory&&Array.isArray(aiHistory)&&aiHistory[0]&&"bot"===aiHistory[0].role&&(aiHistory[0].text="أهلاً بك بمتجر TrendAB! أنا تريند، رفيقك بالتسوق شو عبالك اليوم؟ اسألني عن أي قطعة، مقاس، أو سعر وبفرجيك أحلى الخيارات!")}catch(t){}Array.isArray(state.messages)&&state.messages[0]&&"m1"===state.messages[0].id&&(state.messages[0].text=`أهلاً بك في متجر ${o}! يمكنك تصفح التشكيلة أو إرسال استفسارك هنا.`),n&&t.brandSub&&(n.textContent=/^(ال[أا]زياء العصرية|بوتيك الأزياء العصري)$/.test(t.brandSub.trim())?"عالم من الأناقة":t.brandSub);const p=document.getElementById("promoBannerBar"),f=document.getElementById("promoBannerText");p&&f&&(f.textContent=t.promoText||"",p.classList.toggle("hidden",!t.promoEnabled||!t.promoText));const m=document.getElementById("heroBadgeText"),g=document.getElementById("heroTitleText"),h=document.getElementById("heroSubText"),w=document.getElementById("heroBannerImg");m&&t.heroBadge&&(m.textContent=t.heroBadge),g&&t.heroTitle&&(g.textContent=t.heroTitle),h&&t.heroSub&&(h.textContent=t.heroSub),w&&t.heroImage&&(w.src=t.heroImage)}window.tdGetLiveDeliveryEta=tdGetLiveDeliveryEta,window.tdGetShortEta=tdGetShortEta,window.tdSyncAllDeliveryEtas=tdSyncAllDeliveryEtas,document.getElementById("attachProductBtn")?.addEventListener("click",(()=>{const t=document.getElementById("chatProductPickerList");t.innerHTML=state.products.map((t=>`\n        <button type="button" data-pick-prod="${window.__esc(t.id)}" class="w-full flex items-center gap-3 p-2.5 rounded-xl border border-stone-200 hover:bg-stone-100 text-right transition">\n          <img loading="lazy" decoding="async" src="${window.__esc(window.__safeUrl(t.image))}" alt="${window.__esc(t.name)}" class="w-12 h-12 rounded-lg object-cover shrink-0 bg-stone-100" />\n          <div class="min-w-0 flex-1">\n            <div class="text-xs font-extrabold text-stone-900 truncate">${window.__esc(t.name)} <span class="text-amber-700">(${window.__esc(getProductCode(t))})</span></div>\n            <div class="text-[11px] text-stone-500">${window.__esc(t.category)} • ${tdIsGlobalProd(t)?formatUsd(t.priceUsd):formatSyp(t.priceUsd)}</div>\n          </div>\n        </button>\n      `)).join(""),t.querySelectorAll("[data-pick-prod]").forEach((t=>{t.addEventListener("click",(()=>{const e=state.products.find((e=>e.id===t.dataset.pickProd));if(!e)return;const n={id:"m_"+Date.now(),sender:chatSenderMode,text:`استفسار عن المنتج: ${e.name} (${getProductCode(e)})`,productCard:{id:e.id,name:e.name,code:getProductCode(e),category:e.category,priceUsd:e.priceUsd,image:e.image},time:(new Date).toLocaleTimeString("ar-SY",{hour:"2-digit",minute:"2-digit"})};state.messages.push(n),pushMessageToCloud(n),saveState(),updateBadges(),renderMessages(),chatProductModal.classList.add("hidden"),chatProductModal.classList.remove("flex")}))})),chatProductModal.classList.remove("hidden"),chatProductModal.classList.add("flex")})),document.getElementById("closeChatProductModalBtn")?.addEventListener("click",(()=>{chatProductModal.classList.add("hidden"),chatProductModal.classList.remove("flex")})),document.getElementById("chatImageInput")?.addEventListener("change",(async t=>{const e=t.target.files?.[0];if(e){try{const t=await compressImageFile(e),n={id:"m_"+Date.now(),sender:chatSenderMode,text:"صورة مرفقة",image:t,time:(new Date).toLocaleTimeString("ar-SY",{hour:"2-digit",minute:"2-digit"})};state.messages.push(n),pushMessageToCloud(n),saveState(),updateBadges(),renderMessages()}catch(t){showToast("تعذر إرفاق الصورة")}t.target.value=""}})),document.getElementById("modalShareWaBtn")?.addEventListener("click",(()=>{const t=selectedModalProduct;if(!t)return;const e="function"==typeof getDiscountedUsd?getDiscountedUsd(t):t.priceUsd,n=selectedModalSize||t.sizes&&t.sizes[0]||"M";let o="";try{const t=document.querySelector("#modalColors button.theme-primary-bg");t&&(o=(t.getAttribute("data-color")||"").trim())}catch(t){}o||(o=String(void 0!==window.selectedModalColor&&window.selectedModalColor||selectedModalColor||"").trim());const r=("function"==typeof window.tdResolveVariantImage?window.tdResolveVariantImage(t,o):t.image)||t.image||"",a="INQ-"+Date.now().toString(36).toUpperCase().slice(-5)+Math.floor(100+900*Math.random()),i=o?`${n} • ${o}`:n;try{const n="function"==typeof window.getMyAccountProfile?window.getMyAccountProfile():{},d={id:t.id,productId:t.id,code:getProductCode(t),name:t.name,size:i,color:o,priceUsd:e,image:r&&0===r.indexOf("data:")?"":r,qty:1},s={id:a,isInquiry:!0,status:"استفسار واتساب",customer:(n.name||"").trim()||"زائر واتساب",phone:(n.phone||"").trim()||"عبر الواتساب",address:(n.address||"").trim()||"استفسار مباشر من صفحة المنتج",items:[d],totalUsd:e,notes:"استفسار / طلب مبدئي عبر واتساب من صفحة المنتج",createdAt:(new Date).toLocaleTimeString("ar-SY",{hour:"2-digit",minute:"2-digit"}),ts:Date.now(),date:(new Date).toISOString().slice(0,10)};pushOrderToCloud(s);const c=JSON.parse(localStorage.getItem("trendab_my_inquiries_v1")||"[]").filter((t=>t&&t.id!==a));c.unshift({id:a,status:s.status,date:(new Date).toLocaleDateString("ar-SY"),items:[d]}),localStorage.setItem("trendab_my_inquiries_v1",JSON.stringify(c.slice(0,25)))}catch(t){}const d=o?`\n اللون: ${o}`:"",s=r&&/^https?:\/\//i.test(r)?`\n صورة القطعة: ${r}`:"",c=` طلب / استفسار عبر واتساب — ${"function"==typeof getBrandName?getBrandName():"TrendAB"}\n المرجع: ${a}\n القطعة: ${t.name} (${getProductCode(t)})\n السعر: ${formatSyp(e,t)}\n المقاس: ${n}${d}${s}`,l=normalizeWhatsapp(state.whatsappNumber);window.open(`https://wa.me/${l}?text=${encodeURIComponent(c)}`,"_blank","noopener,noreferrer")}));try{const t=JSON.parse(localStorage.getItem("bushra_cfg_cache_v1")||"null");t&&"object"==typeof t&&(state.storeConfig={...state.storeConfig||{},...t})}catch(t){}applyStoreConfig();const CLOUD_DB_URL="https://bushra-online-4f2d7-default-rtdb.firebaseio.com";const TD_API_BASE=(function(){try{var c=window.state&&window.state.storeConfig&&window.state.storeConfig.apiBase;if(c&&/^https:\/\//i.test(String(c).trim()))return String(c).trim().replace(/\/$/,"");}catch(_){}return "https://trendab-ai.trendab-store.workers.dev";})();window.TD_API_BASE=TD_API_BASE;function tdSanitizeStoreConfig(t){if(!t||"object"!=typeof t||Array.isArray(t))return{};var e=/^(aiPublicKey|allowClientAiKey|geminiApiKey|googleApiKey|apiKey|secret|secretKey|privateKey|accessToken|refreshToken|password)$/i,n={};return Object.keys(t).forEach((function(o){if(!e.test(o)){var r=t[o];r&&"object"==typeof r&&!Array.isArray(r)?n[o]=tdSanitizeStoreConfig(r):Array.isArray(r)?n[o]=r.map((function(t){return t&&"object"==typeof t&&!Array.isArray(t)?tdSanitizeStoreConfig(t):t})):n[o]=r}})),n.allowClientAiKey=!1,n}async function syncFromCloud(){if(!CLOUD_DB_URL)return;const t=CLOUD_DB_URL.replace(/\/$/,"");try{let e=null;if(window.__earlyStoreData){try{e=await window.__earlyStoreData}catch(t){}window.__earlyStoreData=null}else if(window.__earlyStoreVer){try{var _ev=await window.__earlyStoreVer}catch(t){_ev=null}window.__earlyStoreVer=null;if("UNCHANGED"===_ev&&state.products&&state.products.length>0)return;if(_ev&&"object"==typeof _ev)e=_ev}if(!e){const n=await fetch(`${t}/store.json`,{cache:"default"});n.ok&&(e=await n.json())}if(e&&e&&"object"==typeof e){const t=JSON.stringify({p:(state.products||[]).map((t=>[t.id,t.name,t.priceUsd,t.discount,t.category,t.image,!1!==t.inStock])),r:state.exchangeRate,u:state.storeConfig?.updatedAt||0,t:state.storeConfig?.promoBannerText||""});if(!0===e.productsCleared?state.products=[]:Array.isArray(e.products)&&(e.products.length||Number(e.updatedAt||0)>0)&&(state.products=e.products),e.exchangeRate&&(state.exchangeRate=Number(e.exchangeRate)||state.exchangeRate),(e.localExchangeRate||e.storeConfig&&e.storeConfig.localExchangeRate)&&(state.localExchangeRate=Number(e.localExchangeRate||e.storeConfig.localExchangeRate)||state.localExchangeRate),e.whatsappNumber&&(state.whatsappNumber=e.whatsappNumber),e.facebookUrl&&(state.facebookUrl=e.facebookUrl),e.storeConfig&&!/[?&]preview=draft\b/.test(location.search)){const t=Number(state.storeConfig?.updatedAt||0),n=Number(e.storeConfig?.updatedAt||0);(!t||n>=t)&&(state.storeConfig={...state.storeConfig||{},...tdSanitizeStoreConfig(e.storeConfig)})}const n=JSON.stringify({p:(state.products||[]).map((t=>[t.id,t.name,t.priceUsd,t.discount,t.category,t.image,!1!==t.inStock])),r:state.exchangeRate,u:state.storeConfig?.updatedAt||0,t:state.storeConfig?.promoBannerText||""}),o=!!document.querySelector("#productGrid .pc");window.__trendabWaitingCloud=!1,await saveState(),o&&t===n||(applyStoreConfig(),syncHeaderLinks(),"function"==typeof renderHeroSlides&&renderHeroSlides(),"function"==typeof renderCircularStoryCategories&&renderCircularStoryCategories(),renderShop())}}catch(t){}finally{window.__trendabWaitingCloud&&state.products&&state.products.length&&(window.__trendabWaitingCloud=!1,renderShop())}}window.__tdTurnstileSiteKey="0x4AAAAAAG7C_qszMmZpC3ip";window.__tdTurnstileToken="";window.__tdTurnstileWidgetId=null;window.__tdTurnstileLoading=!1;window.__tdTurnstileError=!1;function tdResetTurnstile(){window.__tdTurnstileToken="";window.__tdTurnstileError=!1;try{window.turnstile&&null!==window.__tdTurnstileWidgetId&&window.turnstile.reset(window.__tdTurnstileWidgetId)}catch(t){}}function tdRenderTurnstile(){var t=document.getElementById("tdTurnstileWrap");if(!t)return;if(!window.turnstile||"function"!=typeof window.turnstile.render){if(window.__tdTurnstileLoading)return;window.__tdTurnstileLoading=!0;var n=document.createElement("script");return n.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",n.async=!0,n.defer=!0,n.onload=function(){window.__tdTurnstileLoading=!1,window.__tdTurnstileError=!1,setTimeout(tdRenderTurnstile,60)},n.onerror=function(){window.__tdTurnstileLoading=!1,window.__tdTurnstileError=!0},void document.head.appendChild(n)}if(null===window.__tdTurnstileWidgetId||!t.childNodes.length){try{window.__tdTurnstileError=!1,window.__tdTurnstileWidgetId=window.turnstile.render(t,{sitekey:window.__tdTurnstileSiteKey,theme:"dark"===document.documentElement.getAttribute("data-theme")?"dark":"light",language:"ar",callback:function(t){window.__tdTurnstileToken=String(t||""),window.__tdTurnstileError=!1},"expired-callback":function(){window.__tdTurnstileToken="";setTimeout(function(){try{tdResetTurnstile();tdRenderTurnstile()}catch(t){}},400)},"error-callback":function(){window.__tdTurnstileToken="",window.__tdTurnstileError=!0}})}catch(t){window.__tdTurnstileError=!0}}}function tdEnsureTurnstileToken(ms){return new Promise((function(res){if(window.__tdTurnstileToken)return res(window.__tdTurnstileToken);window.__tdTurnstileError=!1;tdRenderTurnstile();try{window.turnstile&&null!==window.__tdTurnstileWidgetId&&"function"==typeof window.turnstile.execute&&window.turnstile.execute(window.__tdTurnstileWidgetId)}catch(t){}var end=Date.now()+(ms||7000);(function poll(){if(window.__tdTurnstileToken)return res(window.__tdTurnstileToken);if(window.__tdTurnstileError||Date.now()>=end)return res(window.__tdTurnstileToken||"");setTimeout(poll,150)})()}))}window.tdRenderTurnstile=tdRenderTurnstile;window.tdResetTurnstile=tdResetTurnstile;window.tdEnsureTurnstileToken=tdEnsureTurnstileToken;document.addEventListener("DOMContentLoaded",(function(){var t=document.getElementById("tab-cart");if(t){new MutationObserver((function(){t.classList.contains("active")&&tdRenderTurnstile()})).observe(t,{attributes:!0,attributeFilter:["class"]});t.classList.contains("active")&&tdRenderTurnstile()}}));async function pushOrderToCloud(t){var o=TD_API_BASE+"/api/create-order";var tok=await tdEnsureTurnstileToken(12000);async function sendOnce(tk){var s=Object.assign({},t,{turnstileToken:tk||""});return await fetch(o,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s),cache:"no-store"})}var tsRetried=!1,netRetried=!1;while(!0){try{const n=await sendOnce(tok);if(n){var e=null;try{e=await n.clone().json()}catch(t){}if(n.ok&&e&&e.ok){if(e.order&&e.order.id&&t)t.id=e.order.id;return tdResetTurnstile(),!0}if(e&&!1===e.ok){if("turnstile_failed"===e.error&&!tsRetried){tsRetried=!0;tdResetTurnstile();tok=await tdEnsureTurnstileToken(5000);continue}var r="turnstile_failed"===e.error?(tdResetTurnstile(),"جاري إعادة المحاولة تلقائياً — اضغط مرة واحدة بعد لحظة"):"rate_limited"===e.error?"تم إرسال عدة طلبات بسرعة — انتظر دقيقة ثم حاول مجدداً":"db_write_failed"===e.error?"ما قدرنا نسجّل طلبك — حفظ الطلب فشل ("+(e.fbStatus||n.status)+")":"ما قدرنا نسجّل طلبك — "+(e.error||n.status)+")";return"function"==typeof showToast&&showToast(r),!1}return"function"==typeof showToast&&showToast("ما قدرنا نسجّل طلبك — رمز الخادم "+n.status),!1}return!1}catch(err){if(!netRetried){netRetried=!0;await new Promise((function(r){setTimeout(r,900)}));continue}return"function"==typeof showToast&&showToast("فشل إرسال الطلب — ما وصل للسيرفر. جرّب بعد لحظة (لن يتكرر طلبك)"),!1}}}async function pushMessageToCloud(t){if(!CLOUD_DB_URL||!t||!t.id)return;const e=CLOUD_DB_URL.replace(/\/$/,"");try{await fetch(location.hostname.endsWith(".pages.dev")?"/api/send-message":"https://trendab.pages.dev/api/send-message",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.assign({},t,{turnstileToken:window.__tdTurnstileToken||""}))})}catch(t){}}async function syncMessagesFromCloud(){}function readLocalArraySafe005(t){try{const e=JSON.parse(localStorage.getItem(t)||"[]");return Array.isArray(e)?e:[]}catch(t){return[]}}window.tdSanitizeStoreConfig=tdSanitizeStoreConfig,document.getElementById("currencyLabel")&&(document.getElementById("currencyLabel").textContent="SYP ل.س"),syncHeaderLinks(),idbHydrateState(),updateBadges(),window.BUSHRA_CLIENT_ID=function(){try{let t=localStorage.getItem("bushra_client_id_v1");if(t||(t="c_"+function(){try{var t=new Uint8Array(16);return crypto.getRandomValues(t),Array.from(t,(function(t){return t.toString(16).padStart(2,"0")})).join("")}catch(t){return Array.from({length:32},function(){return Math.floor(Math.random()*16).toString(16)}).join("")}}(),localStorage.setItem("bushra_client_id_v1",t)),!localStorage.getItem("bushra_chat_v15_clean")){window._justMigratedV15=!0,localStorage.setItem("bushra_chat_v15_clean","1"),state.messages=[{id:"m_welcome",sender:"admin",text:"أهلاً بك في متجرنا! يمكنك تصفح التشكيلة أو إرسال استفسارك هنا.",time:"الآن",ts:0}];try{const t=localStorage.getItem(STORAGE_KEY);if(t){const e=JSON.parse(t);e.messages=state.messages,localStorage.setItem(STORAGE_KEY,JSON.stringify(e))}}catch(t){}}return t}catch(t){return"c_"+Date.now().toString(36)}}(),function(){try{var t=window.BUSHRA_CLIENT_ID;t&&/^c_[a-f0-9]{32,64}$/.test(t)&&(window.TrendABAndroid&&"function"==typeof window.TrendABAndroid.setClientId?window.TrendABAndroid.setClientId(t):window.TrendABNative&&"function"==typeof window.TrendABNative.setClientId&&window.TrendABNative.setClientId(t))}catch(t){}}(),window._cloudStoreLoaded=!1,window.tdInterest=function(){var t="trendab_interest_v1";function e(){try{var e=JSON.parse(localStorage.getItem(t)||"{}");return e&&"object"==typeof e?e:{}}catch(t){return{}}}function n(e){try{localStorage.setItem(t,JSON.stringify(e))}catch(t){}}function o(t){return String(t||"").toLowerCase().replace(/[\u064B-\u065F\u0670]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").trim()}function r(t){var e=Date.now(),n=Number(t.updatedAt||e),o=Math.max(0,(e-n)/864e5);if(o>=.5){var r=Math.pow(.86,o);["cats","subs","kws"].forEach((function(e){t[e]&&Object.keys(t[e]).forEach((function(n){t[e][n]=Number((t[e][n]*r).toFixed(3)),t[e][n]<.15&&delete t[e][n]}))}))}return t.updatedAt=e,t}function a(t,e,n){if(e){var r=o(e);r&&r.length>=2&&(t[r]=Math.min(120,Number(((t[r]||0)+n).toFixed(2))))}}return{trackProd:function(t,o){if(t){var i=r(e());i.cats=i.cats||{},i.subs=i.subs||{},i.kws=i.kws||{},i.count=(i.count||0)+1,a(i.cats,t.category,o),a(i.subs,t.subCategory,.85*o),a(i.kws,t.brand,.7*o),String(t.name||"").split(/[\s\-_/]+/).filter((function(t){return t.length>=3})).slice(0,5).forEach((function(t){a(i.kws,t,.35*o)})),n(i)}},trackCat:function(t,o){var i=r(e());i.cats=i.cats||{},i.subs=i.subs||{},t&&"الكل"!==t&&(a(i.cats,t,2),i.count=(i.count||0)+1),o&&"الكل"!==o&&(a(i.subs,o,2),i.count=(i.count||0)+1),n(i)},trackQuery:function(t){var i=o(t);if(!(i.length<2)){var d=r(e());d.kws=d.kws||{},d.count=(d.count||0)+1,i.split(/\s+/).filter((function(t){return t.length>=2})).slice(0,5).forEach((function(t){a(d.kws,t,2.2)})),n(d)}},getCount:function(){return Number(e().count||0)},score:function(t,n,r){if(!t)return-999;var a=e(),i=!1===t.inStock?-100:25,d=a.cats||{},s=a.subs||{},c=a.kws||{},l=o(t.category),u=o(t.subCategory),p=o(t.brand);l&&d[l]&&(i+=1.6*d[l]),u&&s[u]&&(i+=1.4*s[u]),p&&c[p]&&(i+=1.1*c[p]);var f=o([t.name,t.category,t.subCategory,t.brand,t.desc].join(" "));return Object.keys(c).forEach((function(t){t.length>=2&&-1!==f.indexOf(t)&&(i+=.65*c[t])})),i+Math.max(0,.04*(r-n))}}}();let wishlistIds=new Set(readLocalArraySafe005("bushra_wishlist_v1")),currentSortMode=window.tdInterest&&window.tdInterest.getCount()>=2?"featured":"newest",selectedModalColor="",wishlistFilterActive=!1;setTimeout((function(){var t=document.getElementById("sortSelect");t&&(t.value=currentSortMode)}),0);const DEFAULT_CUSTOM_BUTTONS=[{id:"b1",label:"التخفيضات",bg:"#e11d48",color:"#ffffff",action:"deals"},{id:"b2",label:"وصل حديثاً",bg:"#1c1917",color:"#fcd34d",action:"newest"},{id:"b3",label:"ملابس نسائية",bg:"#ffffff",color:"#1c1917",action:"cat:نسائي"},{id:"b4",label:"ملابس رجالية",bg:"#ffffff",color:"#1c1917",action:"cat:رجالي"},{id:"b5",label:"إلكترونيات",bg:"#ffffff",color:"#1c1917",action:"cat:إلكترونيات"},{id:"b6",label:"أطفال",bg:"#ffffff",color:"#1c1917",action:"cat:أطفال"}];function compressImageFile(t,e=760,n=.7){return new Promise(((o,r)=>{if(!t)return r(new Error("no file"));const a=new FileReader;a.onerror=()=>r(new Error("read error")),a.onload=t=>{const r=t.target.result,a=new Image;a.onerror=()=>o(r),a.onload=()=>{try{let t=a.width,r=a.height;(t>e||r>e)&&(t>r?(r=Math.round(r*e/t),t=e):(t=Math.round(t*e/r),r=e));const i=document.createElement("canvas");i.width=t,i.height=r,i.getContext("2d").drawImage(a,0,0,t,r),o(i.toDataURL("image/jpeg",n))}catch(t){o(r)}},a.src=r},a.readAsDataURL(t)}))}function getDiscountedUsd(t){if(!t)return 0;const e=Math.min(90,Math.max(0,Number(t.discount||0))),n="global"===t.origin||Number(t.sourceBaseUsd)>0;if(e>0){const r=Number(t.priceUsd||0)*(1-e/100);return n?Math.round(r):Number(r.toFixed(2))}return Number(t.priceUsd||0)}function toggleWishlist(t,e){e&&(e.preventDefault&&e.preventDefault(),e.stopPropagation&&e.stopPropagation());var n=String(t);wishlistIds.has(n)?wishlistIds.delete(n):wishlistIds.add(n);try{localStorage.setItem("bushra_wishlist_v1",JSON.stringify([...wishlistIds]))}catch(t){}window.state&&(window.state.wishlist=[...wishlistIds]),window.tdSaveWishlistToCloud&&window.tdSaveWishlistToCloud([...wishlistIds]),window.tdSyncWatchedAndCart&&window.tdSyncWatchedAndCart();var o=wishlistIds.has(n);if(o&&window.tdInterest){var r=(state.products||[]).find((function(t){return String(t.id)===n}));r&&window.tdInterest.trackProd(r,4)}document.querySelectorAll('[data-cat-wish="'+n+'"], [data-vp-wish="'+n+'"]').forEach((function(t){t.classList.toggle("liked",o),t.innerHTML=window.tdHeartSvg(o)})),"function"==typeof window.__tdSyncHeart?window.__tdSyncHeart(n,o):document.querySelectorAll(".pc-heart, .pc-wishlist-btn").forEach((function(t){((t.getAttribute("onclick")||"").indexOf("'"+n+"'")>=0||String(t.getAttribute("data-td-arg")||"")===String(n))&&(t.classList.toggle("on",!!o),t.setAttribute("aria-pressed",o?"true":"false"))})),(wishlistFilterActive||"wishlist"===currentSortMode)&&(renderShop(),document.body.classList.contains("td-in-cat")&&"function"==typeof window.renderIsolatedCategoryPage&&window.renderIsolatedCategoryPage())}function getOriginBadgeHtml(t,e){return"global"===t.origin?`<span class="inline-flex items-center gap-0.5 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">${e?"عالمي":"منتج عالمي مستورد"}</span>`:`<span class="inline-flex items-center gap-0.5 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">${e?"محلي":"منتج محلي داخل سوريا ("+tdGetShortEta()+")"}</span>`}function updateGovEta(){tdSyncAllDeliveryEtas()}window.toggleWishlist=toggleWishlist,document.getElementById("govSelect")?.addEventListener("change",updateGovEta),updateGovEta(),document.getElementById("sortSelect")?.addEventListener("change",(t=>{currentSortMode=t.target.value,renderShop()}));let heroAutoSlideTimer=null,heroCurrentSlide=0;function renderHeroSlides(){const t=state.storeConfig||{},e=Array.isArray(t.heroSlides)?t.heroSlides.filter((t=>t&&t.image)):[],n=document.getElementById("heroSlidesBar"),o=document.getElementById("heroSlidesTrack"),r=document.getElementById("heroSlidesDots"),a=document.getElementById("singleHeroBannerBox")||document.getElementById("heroBannerImg")?.closest("div.relative");if(window.__trendabWaitingCloud&&!e.length&&!localStorage.getItem("bushra_cached_cfg_v1"))return a&&a.classList.add("hidden"),n&&n.classList.remove("hidden"),o&&(o.innerHTML='<div class="trendab-skel-hero" style="min-width:100%;width:100%;"></div>'),void(r&&(r.innerHTML=""));n&&o&&r&&(e.length>=1?(a&&a.classList.add("hidden"),n.classList.remove("hidden"),o.innerHTML=e.map((t=>`\n          <div data-td-click="handleCustomButtonScroll" data-td-arg="${window.__tdSafeEscape(t.action||"all")}" style="min-width:100%; width:100%; cursor:pointer;" class="relative h-44 sm:h-52 bg-stone-900">\n            <img src="${t.image}" alt="${t.title||"إعلان"}" class="w-full h-full object-cover" />\n            ${t.title||t.badge?`\n              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-4 text-white">\n                ${t.badge?`<span style="display:inline-block;width:fit-content;font-size:10.5px;font-weight:900;background:#fbbf24;color:#1c1917;padding:3px 10px;border-radius:9999px;margin-bottom:4px;box-shadow:0 2px 8px rgba(0,0,0,0.25);">${t.badge}</span>`:""}\n                ${t.title?`<div class="text-sm sm:text-base font-extrabold">${t.title}</div>`:""}\n              </div>\n            `:""}\n          </div>\n        `)).join(""),r.innerHTML=e.length>=2?e.map(((t,e)=>`<span data-dot="${e}" class="w-2 h-2 rounded-full ${0===e?"bg-amber-400":"bg-white/50"}"></span>`)).join(""):"",clearInterval(heroAutoSlideTimer)):(n.classList.add("hidden"),a&&a.classList.remove("hidden"),clearInterval(heroAutoSlideTimer)))}const _baseApplyStoreConfig=applyStoreConfig;function renderCustomButtonsAndSections(){const t=state.storeConfig||{},e=Array.isArray(t.customButtons)&&t.customButtons.length?t.customButtons:DEFAULT_CUSTOM_BUTTONS,n=document.getElementById("customButtonsStrip");n&&(n.innerHTML=e.map((t=>`\n          <button type="button" data-td-click="handleCustomButton" data-td-arg="${window.__tdSafeEscape(t.action)}" style="background:${t.bg||"#fff"}; color:${t.color||"#1c1917"};" class="px-4 py-2 rounded-2xl border border-stone-200 text-xs font-extrabold shadow-sm whitespace-nowrap transition">${t.label}</button>\n        `)).join(""));const o=state.products.filter((t=>Number(t.discount||0)>0&&!1!==t.inStock)),r=document.getElementById("flashDealsSection"),a=document.getElementById("flashDealsCarousel");r&&a&&(o.length?(r.classList.remove("hidden"),a.innerHTML=o.map((t=>{const e=Number(t.discount||0),n=getDiscountedUsd(t);return`\n              <div data-td-click="openProduct" data-td-arg="${window.__safeId(t.id)}" style="width:146px; min-width:146px; max-width:146px;" class="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm cursor-pointer flex flex-col">\n                <div style="height:126px; width:100%; overflow:hidden;" class="relative bg-stone-100">\n                  <img loading="lazy" decoding="async" src="${window.__esc(window.__safeUrl(t.image))}" alt="${window.__esc(t.name)}" class="w-full h-full object-cover" />\n                  <span class="absolute top-1.5 left-1.5 bg-rose-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">-${e}%</span>\n                </div>\n                <div class="p-2 space-y-1">\n                  <div class="text-[11px] font-extrabold text-stone-900 line-clamp-1">${window.__esc(t.name)}</div>\n                  <div class="flex items-center justify-between gap-2 mt-1"><div class="text-xs font-extrabold text-stone-900">${tdIsGlobalProd(t)?formatUsd(n):formatSyp(n)}</div></div>\n                </div>\n              </div>\n            `})).join("")):r.classList.add("hidden"));const i=document.getElementById("featuredProductsCarousel");if(i){const t=state.products.filter((t=>!1!==t.inStock)).slice(0,12);i.innerHTML=t.map((t=>{const e=Number(t.discount||0),n=getDiscountedUsd(t);return`\n            <div data-td-click="openProduct" data-td-arg="${window.__safeId(t.id)}" style="width:146px; min-width:146px; max-width:146px;" class="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm cursor-pointer flex flex-col">\n              <div style="position:relative;height:126px;width:100%;overflow:hidden;background:#f5f5f4;flex:none;">\n                <img loading="lazy" decoding="async" src="${window.__esc(window.__safeUrl(t.image))}" alt="${window.__esc(t.name)}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" />\n                ${e>0?`<span style="position:absolute;top:6px;left:6px;background:#e11d48;color:#fff;font-size:10px;font-weight:800;padding:2px 7px;border-radius:9999px;">-${e}%</span>`:""}\n              </div>\n              <div class="p-2 space-y-1">\n                <div style="font-size:9.5px;font-weight:800;color:${"global"===t.origin?"#1d4ed8":"#047857"};">${"global"===t.origin?"عالمي":"محلي"}</div>\n                <div class="text-[11px] font-extrabold text-stone-900 line-clamp-1">${window.__esc(t.name)}</div>\n                <div class="flex items-center justify-between gap-2 mt-1"><div class="text-xs font-extrabold text-stone-900">${tdIsGlobalProd(t)?formatUsd(n):formatSyp(n)}</div></div>\n              </div>\n            </div>\n          `})).join("")}const d=document.getElementById("categoriesOverviewGrid");if(d){const t=[...new Set(state.products.map((t=>t.category)).filter(Boolean))];d.innerHTML=t.map((t=>{const e=state.products.filter((e=>e.category===t)),n=e[0]?.image||"";return`\n            <button type="button" data-td-click="selectCategoryScroll" data-td-arg="${window.__tdSafeEscape(t)}" class="bg-white border border-stone-200 rounded-2xl p-2.5 flex items-center justify-between gap-2 shadow-sm text-right hover:shadow transition">\n              <div class="min-w-0">\n                <div class="text-xs font-extrabold text-stone-900 truncate">${t}</div>\n                <div class="text-[10px] text-stone-500 font-bold">${e.length} منتج</div>\n              </div>\n              ${n?`<img src="${n}" alt="${t}" class="w-11 h-11 rounded-xl object-cover shrink-0 bg-stone-100" />`:""}\n            </button>\n          `})).join("")}const s=document.getElementById("floatingWaBtn");s&&(s.href=`https://wa.me/${normalizeWhatsapp(state.whatsappNumber)}`)}applyStoreConfig=function(){_baseApplyStoreConfig(),renderHeroSlides(),tdSyncAllDeliveryEtas()},window.__setStoreFilter=function(t,e,n){try{window.tdInterest&&window.tdInterest.trackCat(t,e)}catch(t){}if(n=n||{},window._dealsOnlyFilter=Boolean(n.dealsOnly),wishlistFilterActive=Boolean(n.wishlist),activeCategory=t||"الكل",activeSubCategory=e||"الكل",n.sort){currentSortMode=n.sort;const t=document.getElementById("sortSelect");t&&(t.value=n.sort)}renderShop(),"function"==typeof renderNoonDealsStrip&&renderNoonDealsStrip(),document.getElementById("tdFeedViewport")||window.scrollTo({top:0,behavior:"auto"})},handleCustomButton=function(t){if(t){if("deals"===t){window._dealsOnlyFilter=!0,window._quickFilter="deals",wishlistFilterActive=!1,activeCategory="الكل",activeSubCategory="الكل";const t=document.getElementById("sortSelect");t&&(t.value="deals",currentSortMode="deals"),renderShop()}else if("newest"===t){window._dealsOnlyFilter=!1,window._quickFilter="newest",wishlistFilterActive=!1,activeCategory="الكل",activeSubCategory="الكل";const t=document.getElementById("sortSelect");t&&(t.value="newest",currentSortMode="newest"),renderShop()}else if("all"===t||"الكل"===t){window._dealsOnlyFilter=!1,window._quickFilter="all",wishlistFilterActive=!1,activeCategory="الكل",activeSubCategory="الكل",void 0!==searchQuery&&(searchQuery="");const t=document.getElementById("searchInput");t&&(t.value="");const e=document.getElementById("sortSelect");e&&(e.value="newest",currentSortMode="newest"),renderShop()}else t.startsWith("cat:")&&(window._dealsOnlyFilter=!1,window._quickFilter="all",wishlistFilterActive=!1,activeCategory=t.slice(4),activeSubCategory="الكل",renderShop());document.getElementById("productGrid")?.scrollIntoView({behavior:"smooth"})}},renderShop=function(){if(window.__trendabWaitingCloud&&(!state.products||!state.products.length)){const t=document.getElementById("productGrid"),e=document.getElementById("emptyProducts"),n=document.getElementById("productCountText");return e&&e.classList.add("hidden"),n&&(n.textContent="جاري تحميل التشكيلة..."),void(t&&(t.innerHTML=[1,2,3,4,5,6].map((()=>'<div class="trendab-skel-card"><div class="trendab-skel-img"></div><div class="trendab-skel-line" style="width:72%"></div><div class="trendab-skel-line" style="width:45%"></div></div>')).join("")))}const t=document.getElementById("categoryChips");t&&(t.innerHTML=["الكل","نسائي","رجالي","أطفال","إلكترونيات","منوعات وإلكترونيات"].map((t=>`\n          <button type="button" data-td-click="selectCategory" data-td-arg="${window.__tdSafeEscape(t)}" class="px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${activeCategory!==t||wishlistFilterActive?"bg-white border border-stone-200 text-stone-700":"theme-primary-bg bg-stone-900 text-white shadow-sm"}">${t}</button>\n        `)).join("")+`<button type="button" data-td-click="toggleWishlistFilter" class="px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${wishlistFilterActive?"bg-rose-600 text-white shadow-sm":"bg-white border border-stone-200 text-stone-700"}">المفضلة (${wishlistIds.size})</button>`);const e=document.getElementById("subCategoryChips");e&&(e.innerHTML=["الكل","بلوزات","بناطيل","بيجاما","فساتين","ساعات وإكسسوارات","منوعات"].map((t=>`\n          <button type="button" data-td-click="selectSubCategory" data-td-arg="${window.__tdSafeEscape(t)}" class="px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition ${activeSubCategory===t?"theme-accent-bg bg-amber-600 text-white":"bg-white border border-stone-200 text-stone-600"}">${"الكل"===t?"كل الأنواع":t}</button>\n        `)).join(""));const n=document.getElementById("productGrid"),o=document.getElementById("emptyProducts"),r=(searchQuery||"").trim().toLowerCase();let a=state.products.filter((t=>{const e=((t.name||"")+" "+(t.subCategory||"")+" "+(t.desc||"")).toLowerCase(),n="function"==typeof window.tdCatHit?window.tdCatHit(t,activeCategory):"الكل"===activeCategory||t.category===activeCategory||"إلكترونيات"===activeCategory&&("إلكترونيات"===t.subCategory||"ساعات وإلكترونيات"===t.subCategory||/(ساع|إلكترون|الكترون|سماع|موبايل|شاحن)/.test(e)),o="الكل"===activeSubCategory||t.subCategory===activeSubCategory||"أحذية وحقائب"===activeSubCategory&&/(حقيب|شنط|حذاء|أحذي|سنيكرز|بوط|شوز)/.test(e)||"عطور وتجميل"===activeSubCategory&&/(عطر|عطور|تجميل|مكياج|بشر|كريم|سيروم)/.test(e)||window.__subMatch&&window.__subMatch(t,activeSubCategory),a=!wishlistFilterActive&&"wishlist"!==currentSortMode||wishlistIds.has(t.id),i="global"===t.origin?"عالمي مستورد شي ان علي اكسبريس global":"محلي سوري local",d=`${Math.round(t.priceUsd*(state.exchangeRate||156))} ل.س`,s=!r||(t.name||"").toLowerCase().includes(r)||(t.brand||"").toLowerCase().includes(r)||(t.category||"").toLowerCase().includes(r)||(Array.isArray(t.extraCats)?t.extraCats.join(" ").toLowerCase():"").includes(r)||(t.subCategory||"").toLowerCase().includes(r)||(t.desc||"").toLowerCase().includes(r)||(Array.isArray(t.colors)?t.colors.join(" ").toLowerCase():"").includes(r)||i.includes(r)||d.includes(r)||getProductCode(t).toLowerCase().includes(r),c="instock"!==currentSortMode||!1!==t.inStock,l="deals"!==currentSortMode&&"discount"!==currentSortMode||Number(t.discount||0)>0,u="local"!==currentSortMode&&"global"!==currentSortMode||"local"===currentSortMode&&"global"!==t.origin||"global"===currentSortMode&&"global"===t.origin;return n&&o&&a&&s&&c&&u&&l}));"price_asc"===currentSortMode?a.sort(((t,e)=>getDiscountedUsd(t)-getDiscountedUsd(e))):"price_desc"===currentSortMode?a.sort(((t,e)=>getDiscountedUsd(e)-getDiscountedUsd(t))):"deals"===currentSortMode||"discount"===currentSortMode?a.sort(((t,e)=>Number(e.discount||0)-Number(t.discount||0))):"featured"===currentSortMode&&window.tdInterest&&window.tdInterest.getCount()>=2&&(a=a.map(((t,e)=>({p:t,sc:window.tdInterest.score(t,e,a.length)}))).sort(((t,e)=>e.sc-t.sc)).map((t=>t.p)));const i=document.getElementById("productsCountLabel");if(i){const t=a.length;i.textContent=0===t?"لا توجد منتجات":1===t?"عرض منتج واحد":2===t?"عرض منتجين":t<=10?`عرض ${t} منتجات`:`عرض ${t} منتجاً`}if(a.length){o?.classList.add("hidden");const t=JSON.stringify([activeCategory,activeSubCategory,r,currentSortMode,wishlistFilterActive,state.currency,state.exchangeRate,a.map((t=>[t.id,t.name,t.priceUsd,t.discount,t.inStock,t.image,wishlistIds.has(t.id)]))]);!n||n.dataset.tdGridSig===t&&n.querySelector(".pc")||(n.dataset.tdGridSig=t,n.innerHTML=a.map((t=>{const e=!1===t.inStock,n=Number(t.discount||0),o=getDiscountedUsd(t),r=wishlistIds.has(t.id),a=getDisplayPrice(o,t),i=a.primary,d=a.secondary?`<span class="text-[10px] text-stone-400 font-bold">${a.secondary}</span>`:"",s=n>0?`<span class="text-[11px] font-bold text-stone-500 line-through whitespace-nowrap">${tdIsGlobalProd(t)?formatUsd(t.priceUsd):formatSyp(t.priceUsd)}</span>`:"";return`\n              <div data-td-click="openProduct" data-td-arg="${window.__safeId(t.id)}" class="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer flex flex-col">\n                <div class="relative aspect-[3/4] bg-stone-100 overflow-hidden" style="position:relative;width:100%;height:215px;overflow:hidden;flex:none;">\n                  <img loading="lazy" decoding="async" src="${window.__esc(window.__safeUrl(t.image))}" alt="${window.__esc(t.name)}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" class="w-full h-full object-cover ${e?"opacity-60":""}" />\n                  <span class="absolute top-2 right-2 text-[10px] font-bold bg-stone-900/80 text-white px-2 py-0.5 rounded-full">${t.subCategory||t.category}</span>\n                  ${n>0&&!e?`<span class="absolute top-2 left-2 text-[10px] font-extrabold bg-rose-600 text-white px-2 py-0.5 rounded-full shadow">-${n}%</span>`:""}\n                  <button type="button" data-td-click="toggleWishlistItem" data-td-arg="${window.__safeId(t.id)}" class="pc-wishlist-btn absolute top-2 left-2 z-20 rounded-full flex items-center justify-center" aria-label="${r?"إزالة من المفضلة":"إضافة للمفضلة"}" aria-pressed="${r?"true":"false"}"><svg class="pc-wishlist-heart-svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></button>\n                  <div class="absolute bottom-2 right-2">${getOriginBadgeHtml(t,!0)}</div>\n                  ${e?'<div class="absolute inset-0 bg-stone-900/50 flex items-center justify-center"><span class="bg-red-600 text-white text-xs font-extrabold px-3 py-1 rounded-full shadow">نفذت الكمية</span></div>':""}\n                </div>\n                <div class="p-3 flex-1 flex flex-col justify-between space-y-2">\n                  <div>\n                    <div class="text-[10px] font-bold theme-accent-text text-amber-700">${window.__esc(t.brand?t.brand:t.category||"")}</div>\n                    <h3 class="text-xs sm:text-sm font-extrabold text-stone-900 line-clamp-1 mt-0.5">${window.__esc(t.name)}</h3>\n                  </div>\n                  <div>\n                    <div class="flex items-baseline flex-wrap gap-1">\n                      <span class="text-sm font-extrabold text-stone-900 whitespace-nowrap">${i}</span>\n                      ${s}\n                    </div>\n                    <div class="text-[11px] font-bold text-stone-500">${d}</div>\n                  </div>\n                </div>\n              </div>\n            `})).join(""))}else{n&&(delete n.dataset.tdGridSig,n.innerHTML=""),o?.classList.remove("hidden");try{const t=document.getElementById("emptySuggestionsWrap"),e=document.getElementById("emptySuggestionsGrid"),n=(state.products||[]).filter((t=>t&&!1!==t.inStock));if(t&&e&&n.length){const o=[...n].sort((()=>Math.random()-.5)).slice(0,6);e.innerHTML=o.map((t=>{const e="function"==typeof getDiscountedUsd?getDiscountedUsd(t):Number(t.priceUsd||0),n=tdIsGlobalProd(t)?"function"==typeof formatUsd?formatUsd(e):"$"+e:"function"==typeof formatSyp?formatSyp(e):e+" ل.س";return`<div role="button" tabindex="0" data-td-click="openProduct" data-td-arg="${window.__safeId(t.id)}" class="td-empty-sug-card" style="width:108px;flex-shrink:0;border-radius:12px;padding:5px;display:flex;flex-direction:column;gap:4px;cursor:pointer;text-align:right;box-shadow:0 1px 4px rgba(0,0,0,0.04);">\n                <div class="td-empty-sug-img" style="height:86px;width:100%;border-radius:8px;overflow:hidden;"><img src="${window.__esc(window.__safeUrl(t.image))}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" loading="lazy"></div>\n                <div class="td-empty-sug-title" style="font-size:10.5px;line-height:1.25;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${String(t.name||"").replace(/[&<>"]/g,(t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[t])))}</div>\n                <div class="td-price-main td-empty-sug-price">${n}</div>\n              </div>`})).join(""),t.classList.remove("hidden")}else t&&t.classList.add("hidden")}catch(t){}}renderCustomButtonsAndSections(),renderHeroSlides();try{lucide.createIcons()}catch(t){}};const _baseOpenModal=openProductModal;function getMsgTs(t){if(!t)return 1;if("m_welcome"===t.id)return 0;if(t.ts)return Number(t.ts)||1;if("string"==typeof t.id&&t.id.startsWith("m_")){const e=Number(t.id.slice(2));if(!Number.isNaN(e)&&e>0)return e}return 1}openProductModal=function(t){_baseOpenModal(t);const e=state.products.find((e=>String(e.id)===String(t)));if(!e)return;const n=getDisplayPrice(getDiscountedUsd(e),e),o=document.getElementById("modalPricePrimary"),r=document.getElementById("modalPriceSecondary"),a=document.getElementById("modalPriceOldSyp");o&&(o.textContent=n.primary),r&&(r.textContent=n.secondary||""),a&&(a.textContent="");const i=document.getElementById("modalCategory");if(i){const t=String(e.brand||"").trim();t?(i.textContent=t,i.classList.remove("hidden"),i.style.display="inline-flex"):(i.textContent="",i.classList.add("hidden"),i.style.display="none")}tdSyncAllDeliveryEtas();const d=document.getElementById("modalColorsWrap"),s=document.getElementById("modalColors"),c=Array.isArray(e.colors)&&e.colors.length?e.colors.flatMap((t=>String(t||"").split(/[,،]+/).map((t=>t.trim())).filter(Boolean))):[],l=function(t){let n=document.getElementById("tdVariantStockBadge");const o=e&&e.variantStock&&"object"==typeof e.variantStock?e.variantStock:null,r=document.getElementById("modalAddToCartBtn");if(!o||!(t in o))return n&&(n.classList.add("hidden"),n.textContent=""),void(r&&!1!==e.inStock&&(r.disabled=!1));const a=Math.max(0,parseInt(o[t],10)||0);!n&&d&&(n=document.createElement("div"),n.id="tdVariantStockBadge",n.style.cssText="margin-top:6px;font-size:11.5px;font-weight:800;",d.appendChild(n)),n&&(n.classList.remove("hidden"),n.style.color=a>0?"var(--brand-primary,#047857)":"#dc2626",n.textContent=a>0?"✓ متوفر "+a+" قطعة من هذا اللون":"✕ نفد هذا اللون حالياً"),r&&(r.disabled=!1===e.inStock||a<=0)};window.tdUpdateModalColorLabel=function(t){var e=document.getElementById("tdModalColorLabel");if(e)if(t){var n=String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");e.innerHTML='اللون / الشكل: <span style="color:var(--brand-primary,#0f766e);font-weight:800;">'+n+"</span>"}else e.textContent="اختر اللون / الشكل:"},window.tdApplyColorSwatchUI=function(t,e){t&&t.querySelectorAll("[data-color]").forEach((function(t){var n="string"==typeof e&&0===e.indexOf("__imgidx__")?t.getAttribute("data-img-idx")===e.slice(10):t.getAttribute("data-color")===e;if("1"===t.getAttribute("data-has-img")){t.style.borderColor=n?"var(--brand-primary,#0f766e)":"#e7e5e4",t.style.background=n?"var(--brand-primary-soft,#f0fdfa)":"#ffffff",t.style.boxShadow=n?"0 0 0 2px var(--brand-primary-border,rgba(15,118,110,0.22))":"none";var o=t.querySelector(".td-swatch-cap");o&&(o.classList.toggle("is-active",!!n),o.style.color="",o.style.fontWeight=n?"800":"600")}else t.className="px-3 py-1.5 rounded-xl text-xs font-bold border transition "+(n?"theme-primary-bg bg-stone-900 text-white border-stone-900":"bg-stone-50 text-stone-700 border-stone-200")}))},window.tdSwitchGalleryToColor=function(t,e){if(!t||!e)return;var norm=function(u){try{u=String(u||"").trim();if(/wsrv\.nl|weserv\.nl/i.test(u)){var m=u.match(/[?&]url=([^&]+)/);if(m)u=decodeURIComponent(m[1]);}return u.replace(/^https?:\/\//i,"").split("?")[0].split("#")[0].toLowerCase();}catch(_){return String(u||"").toLowerCase();}};var n=(t.colorImages||{})[e]||"";if(!n&&Array.isArray(t.colors)){var o=t.colors.find((function(x){return x&&"object"==typeof x&&(x.name===e||x.label===e)&&x.image}));o&&(n=o.image)}if(!n)return;var nn=norm(n);var imgsArr=(Array.isArray(t.images)?t.images:[]).filter(Boolean);var idxInData=imgsArr.findIndex((function(u){return norm(u)===nn}));if(idxInData>=0&&"function"==typeof window._modalSetImg){window._modalSetImg(idxInData);return;}var r=document.getElementById("modalGalleryTrack");if(r){var a=Array.from(r.querySelectorAll("img")),i=a.findIndex((function(im){return norm(im.getAttribute("data-orig-src")||im.getAttribute("src")||im.src)===nn}));if(i>=0&&"function"==typeof window._modalSetImg){window._modalSetImg(i);return;}}var mi=document.getElementById("modalImg");if(mi){if(!mi.dataset.tdOrigSrc)mi.dataset.tdOrigSrc=mi.getAttribute("src")||"";mi.src=n;}},d&&s&&c.length?(d.classList.remove("hidden"),selectedModalColor=window.selectedModalColor="",s.innerHTML=c.map((t=>{const n=e.colorImages&&e.colorImages[t]||"",o=String(t).replace(/"/g,"&quot;");return n?`\n          <button type="button" data-color="${o}" data-has-img="1" title="${o}" style="width:62px;padding:3px;border-radius:12px;border:2px solid #e7e5e4;background:#fff;display:inline-flex;flex-direction:column;align-items:center;gap:3px;transition:all .15s ease;flex-shrink:0;cursor:pointer;"><img src="${n}" alt="${o}" style="width:52px;height:52px;border-radius:8px;object-fit:cover;display:block;background:#f5f5f4;" /><span class="td-swatch-cap" style="font-size:10px;line-height:1.15;max-width:56px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${t}</span></button>\n        `:`\n          <button type="button" data-color="${o}" data-has-img="0" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition bg-stone-50 text-stone-700 border-stone-200 inline-flex items-center gap-1.5">${window.tdColorHex(t)?`<span style="width:12px;height:12px;border-radius:999px;display:inline-block;flex-shrink:0;background:${window.tdColorHex(t)};border:1px solid rgba(15,23,42,.2);"></span>`:""}<span>${t}</span></button>\n        `})).join(""),window.tdUpdateModalColorLabel(selectedModalColor),window.tdApplyColorSwatchUI(s,selectedModalColor),l(selectedModalColor),setTimeout((function(){window.tdSwitchGalleryToColor(e,selectedModalColor)}),30),s.querySelectorAll("[data-color]").forEach((t=>{t.addEventListener("click",(()=>{selectedModalColor=window.selectedModalColor=t.dataset.color,l(selectedModalColor),window.tdUpdateModalColorLabel(selectedModalColor),window.tdApplyColorSwatchUI(s,selectedModalColor),window.tdSwitchGalleryToColor(e,selectedModalColor)}))}))):d&&(d.classList.add("hidden"),selectedModalColor=window.selectedModalColor="",window.tdUpdateModalColorLabel(""))},addToCart=function(t,e){if(!t||!1===t.inStock)return void showToast("عذراً، هذا المنتج غير متوفر حالياً");try{window.tdInterest&&window.tdInterest.trackProd(t,6)}catch(t){}let n="";try{const t=document.getElementById("productModal");if(t&&!t.classList.contains("hidden")){const t=document.querySelector("#modalColors button.theme-primary-bg");t&&(n=(t.getAttribute("data-color")||"").trim())}}catch(t){}n||(n=String(void 0!==window.selectedModalColor&&window.selectedModalColor||void 0!==selectedModalColor&&selectedModalColor||"").trim()),("كما بالصورة"===n||/^شكل\s*\d+$/.test(n))&&(n="");const o=("function"==typeof window.tdResolveVariantImage?window.tdResolveVariantImage(t,n):t.image)||t.image,r=n?`${e} • ${n}`:e,a=getDiscountedUsd(t),i=state.cart.find((e=>e.productId===t.id&&e.size===r&&(e.image||"")===(o||"")&&(!n||window._tdNormColor(e.color)===window._tdNormColor(n))));i?(i.qty+=1,o&&(i.image=o),n&&(i.color=n)):state.cart.push({id:"c_"+Date.now()+"_"+Math.random().toString(36).slice(2,6),productId:t.id,code:getProductCode(t),name:t.name,size:r,color:n,priceUsd:a,image:o,qty:1,selected:!0,origin:t.origin||(t.isGlobal||t.imported?"global":"local")}),saveState(),updateBadges(),showToast("تمت الإضافة إلى السلة")},pushMessageToCloud=async function(t){if(!CLOUD_DB_URL||!t||!t.id)return;const e=CLOUD_DB_URL.replace(/\/+$/,""),n={...t,ts:t.ts||Date.now()};n.productCard&&n.productCard.image&&n.productCard.image.startsWith("data:")&&(n.productCard={...n.productCard,image:""}),n.orderData&&Array.isArray(n.orderData.items)&&(n.orderData={...n.orderData,items:n.orderData.items.map((t=>({...t,image:t.image&&t.image.startsWith("data:")?"":t.image||""})))});try{await fetch(e+"/chats/"+encodeURIComponent(window.BUSHRA_CLIENT_ID||"c_temp")+"/messages/"+encodeURIComponent(n.id)+".json",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)})}catch(t){}};const _baseRenderMessages=renderMessages;function applyCloudMessagesData(t){if(!t||"object"!=typeof t)return;const e=Object.values(t).filter(Boolean),n=new Set(state.messages.map((t=>t.id)));let o=!1;e.forEach((t=>{t&&t.id&&!n.has(t.id)&&(state.messages.push(t),n.add(t.id),o=!0)})),o&&(saveState(),updateBadges(),"messages"===activeTab&&renderMessages())}function applyCloudStoreData(t){t&&"object"==typeof t&&(window._cloudStoreLoaded=!0,Array.isArray(t.products)&&t.products.length&&(state.products=t.products),t.exchangeRate&&(state.exchangeRate=Number(t.exchangeRate)||state.exchangeRate),t.whatsappNumber&&(state.whatsappNumber=t.whatsappNumber),t.facebookUrl&&(state.facebookUrl=t.facebookUrl),t.localExchangeRate&&(state.localExchangeRate=Number(t.localExchangeRate)||state.localExchangeRate),t.storeConfig&&(t.storeConfig.localExchangeRate&&(state.localExchangeRate=Number(t.storeConfig.localExchangeRate)||state.localExchangeRate),state.storeConfig={...state.storeConfig||{},...tdSanitizeStoreConfig(t.storeConfig)}),saveState(),applyStoreConfig(),syncHeaderLinks(),window.__tdSafeRenderShop(renderShop),"cart"===activeTab&&renderCart())}function applyCloudConfigData(t){/[?&]preview=draft\b/.test(location.search)||t&&"object"==typeof t&&(window._cloudStoreLoaded=!0,t.exchangeRate&&(state.exchangeRate=Number(t.exchangeRate)||state.exchangeRate),t.whatsappNumber&&(state.whatsappNumber=t.whatsappNumber),t.facebookUrl&&(state.facebookUrl=t.facebookUrl),t.localExchangeRate&&(state.localExchangeRate=Number(t.localExchangeRate)||state.localExchangeRate),state.storeConfig={...state.storeConfig||{},...tdSanitizeStoreConfig(t)},saveState(),applyStoreConfig(),syncHeaderLinks(),window.__tdSafeRenderShop(renderShop),"cart"===activeTab&&renderCart())}async function syncStoreConfigFromCloud(){if(!CLOUD_DB_URL)return;const t=CLOUD_DB_URL.replace(/\/+$/,"");try{const e=await fetch(`${t}/storeConfig.json?t=${Date.now()}`,{cache:"no-store"});e.ok&&applyCloudConfigData(await e.json())}catch(t){}}renderMessages=function(){let t=!1;state.messages=state.messages.filter((e=>{if(!e)return!1;if("m_welcome"===e.id){if(t)return!1;t=!0,e.ts=0}return!0})),state.messages.forEach((t=>{if(t.productCard&&!t.productCard.image){const e=state.products.find((e=>e.id===t.productCard.id));e&&(t.productCard.image=e.image)}t.orderData&&Array.isArray(t.orderData.items)&&t.orderData.items.forEach((t=>{if(!t.image){const e=state.products.find((e=>e.id===t.productId));e&&(t.image=e.image)}}))})),state.messages.sort(((t,e)=>getMsgTs(t)-getMsgTs(e))),_baseRenderMessages()},window.__tdSafeRenderShop=function(t){try{var e=window.state||state,n=JSON.stringify([(e.products||[]).map((function(t){return[t.id,t.name,t.priceUsd,t.discount,t.category,t.image,t.soldOut,t.stock]})),e.exchangeRate,e.currency]),o=!!document.querySelector("#productGrid .pc");if(o&&n===window.__tdLastShopSig)return;window.__tdLastShopSig=n;var r=window.pageYOffset||document.documentElement.scrollTop||0;t(),o&&r>0&&requestAnimationFrame((function(){try{window.scrollTo(0,r)}catch(t){}}))}catch(e){try{t()}catch(t){}}},syncFromCloud=async function(){if(!CLOUD_DB_URL)return;const t=CLOUD_DB_URL.replace(/\/+$/,"");try{const e=await fetch(`${t}/store.json`,{cache:"default"});e.ok&&applyCloudStoreData(await e.json())}catch(t){}};let _isSyncingMsgs=!1;syncMessagesFromCloud=async function(){if(!CLOUD_DB_URL||_isSyncingMsgs)return;_isSyncingMsgs=!0;const t=CLOUD_DB_URL.replace(/\/+$/,""),e=document.getElementById("chatLiveStatus");try{const n="undefined"!=typeof AbortController?new AbortController:null,o=n?setTimeout((()=>n.abort()),6e3):null,r=await fetch(`${t}/chats/${encodeURIComponent(window.BUSHRA_CLIENT_ID||"c_temp")}/messages.json?t=${Date.now()}`,{cache:"no-store",signal:n?n.signal:void 0});o&&clearTimeout(o),r.ok&&(applyCloudMessagesData(await r.json()),e&&(e.textContent=` متصل (${state.messages.length})`))}catch(t){e&&(e.textContent="بانتظار الشبكة...")}finally{_isSyncingMsgs=!1}};let custNotifications=readLocalArraySafe005("bushra_notifs_v1"),lastNotifId=localStorage.getItem("bushra_last_notif_id")||"",activePushNotifProductId="";function renderNotifList(){const t=document.getElementById("custNotifList");t&&(custNotifications.length?t.innerHTML=custNotifications.map((t=>`\n        <div data-td-click="closeCustNotif" data-td-arg="${String(t.productId||"").replace(/[^\w-]/g,"")}" class="flex items-center gap-2.5 p-2.5 rounded-2xl border border-stone-200 bg-stone-50 cursor-pointer">\n          ${t.image?`<img src="${__esc(window.__safeUrl(t.image))}" alt="" class="w-11 h-11 rounded-xl object-cover shrink-0" />`:'<div class="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center shrink-0"></div>'}\n          <div class="min-w-0 flex-1">\n            <div class="text-xs font-extrabold text-stone-900 truncate">${__esc(t.title||"إشعار المتجر")}</div>\n            <div class="text-[11px] text-stone-600 line-clamp-2">${__esc(t.body||"")}</div>\n            <div class="text-[10px] text-stone-400 mt-0.5">${__esc(t.time||"")}</div>\n          </div>\n        </div>\n      `)).join(""):t.innerHTML='<div class="text-center text-xs text-stone-400 py-6">لا توجد إشعارات حالياً</div>')}function showInAppPushNotif(t){window.__lastPushNotif=t;if(!t||!t.id||t.id===lastNotifId)return;lastNotifId=t.id;try{localStorage.setItem("bushra_last_notif_id",lastNotifId)}catch(t){}let e=t.image||"";if(!e&&t.productId){const n=state.products.find((e=>e.id===t.productId));n&&(e=n.image||"")}const n=String(t.title||"TrendAB").replace(/bushra\s*online|بشرى\s*أون\s*لاين/gi,"TrendAB").trim(),o=String(t.body||"").replace(/bushra\s*online|بشرى\s*أون\s*لاين/gi,"TrendAB").trim(),r={...t,title:n,body:o,image:e};if(!custNotifications.some((t=>t.id===r.id))){custNotifications.unshift(r);const t=Date.now()-12096e5;custNotifications=custNotifications.filter((e=>!e.ts||Number(e.ts)>=t)).slice(0,10);try{localStorage.setItem("bushra_notifs_v1",JSON.stringify(custNotifications))}catch(t){}}if(document.getElementById("custNotifDot")?.classList.remove("hidden"),!window.__tdNotifPrefs||!1!==window.__tdNotifPrefs.offers){document.getElementById("pushNotifBanner"),document.getElementById("pushNotifImg");try{window.TrendABAndroid?"function"==typeof window.TrendABAndroid.markNotifSeen&&window.TrendABAndroid.markNotifSeen(String(r.id||"")):"Notification"in window&&"granted"===Notification.permission&&new Notification(r.title||"TrendAB",{body:r.body||""})}catch(t){}}}async function syncLatestNotifFromCloud(){if(!CLOUD_DB_URL)return;const t=CLOUD_DB_URL.replace(/\/+$/,"");try{const e=await fetch(`${t}/notifications/latest.json?t=${Date.now()}`,{cache:"no-store"});if(e.ok){const t=await e.json();t&&t.id&&showInAppPushNotif(t)}}catch(t){}}document.getElementById("pushNotifCloseBtn")?.addEventListener("click",(()=>document.getElementById("pushNotifBanner")?.classList.add("hidden"))),document.getElementById("pushNotifOpenBtn")?.addEventListener("click",(()=>{if(window.__lastPushNotif&&window.__lastPushNotif.targetUrl&&"function"==typeof window.__tdNavigateTargetUrl){document.getElementById("pushNotifBanner")?.classList.add("hidden");window.__tdNavigateTargetUrl(window.__lastPushNotif.targetUrl);return}document.getElementById("pushNotifBanner")?.classList.add("hidden"),activePushNotifProductId&&openProductModal(activePushNotifProductId)})),document.getElementById("custNotifBellBtn")?.addEventListener("click",(()=>{document.getElementById("custNotifDot")?.classList.add("hidden"),renderNotifList();const t=document.getElementById("custNotifModal");t?.classList.remove("hidden"),t?.classList.add("flex")})),document.getElementById("clearCustNotifsBtn")?.addEventListener("click",(()=>{custNotifications=[];try{localStorage.removeItem("bushra_notifs_v1")}catch(t){}document.getElementById("custNotifDot")?.classList.add("hidden"),renderNotifList(),"function"==typeof showToast&&showToast("تم مسح الإشعارات")})),document.getElementById("closeCustNotifModal")?.addEventListener("click",(()=>{const t=document.getElementById("custNotifModal");t?.classList.add("hidden"),t?.classList.remove("flex")})),document.getElementById("enableNativeNotifBtn")?.addEventListener("click",(async()=>{window.TrendABAndroid&&"function"==typeof window.TrendABAndroid.openNotificationSettings?window.TrendABAndroid.openNotificationSettings():"Notification"in window?showToast("granted"===await Notification.requestPermission()?"تم تفعيل إشعارات الهاتف بنجاح!":"تم تفعيل التنبيهات داخل التطبيق"):showToast("التنبيهات تعمل داخل التطبيق مباشرة")}));let aiHistory=[{role:"bot",text:"أهلاً بك! أنا تريند من TrendAB، رفيقك بالتسوق شو عبالك اليوم؟ خبرني عن أي قطعة ببالك أو الميزانية وبفرجيك أحلى الخيارات!",actions:[{label:"دردشة المتجر",fn:"window.closeAiAssistModal(); switchTab('messages');"},{label:"واتساب",fn:"window.open('https://wa.me/' + normalizeWhatsapp(state.whatsappNumber), '_blank', 'noopener,noreferrer');"}]}];function normAr(t){return String(t||"").toLowerCase().replace(/[\u064B-\u065F\u0670]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[؟?!.,،:؛]/g," ").replace(/\s+/g," ").trim()}function renderAiChat(){const t=document.getElementById("aiChatBox");t&&(t.innerHTML=aiHistory.map((t=>{if(t.isThinking)return'\n            <div class="flex justify-end">\n              <div class="rounded-2xl px-4 py-3 bg-white border border-stone-200 shadow-sm flex items-center gap-1.5">\n                <span class="ai-dot"></span><span class="ai-dot"></span><span class="ai-dot"></span>\n              </div>\n            </div>\n          ';const e="user"===t.role,n=(t.products||[]).map((t=>{const e=getDiscountedUsd(t);return`\n            <div data-td-click="openProductCloseAi" data-td-arg="${String(t.id).replace(/[^\w-]/g,"")}" class="mt-2 flex items-center gap-2 p-2 rounded-xl bg-stone-50 border border-stone-200 cursor-pointer">\n              <img src="${__esc(window.__safeUrl(t.image))}" alt="" class="w-11 h-11 rounded-lg object-cover shrink-0" />\n              <div class="min-w-0 flex-1">\n                <div class="text-xs font-extrabold text-stone-900 truncate">${__esc(t.name)}</div>\n                <div class="text-[10px] text-stone-500">${tdIsGlobalProd(t)?"عالمي":"محلي"} • ${formatSyp(e,t)}</div>\n              </div>\n              <span class="text-[10px] font-extrabold text-amber-700">عرض ←</span>\n            </div>\n          `})).join(""),o=(t.actions||[]).length?`\n          <div class="mt-2 flex flex-wrap gap-1.5">\n            ${t.actions.map((t=>`<button type="button" data-td-click="execAiFn" data-td-arg="${window.__tdSafeEscape(t.fn)}" class="px-2.5 py-1.5 rounded-xl bg-stone-900 text-amber-300 text-[11px] font-extrabold shadow-sm">${t.label}</button>`)).join("")}\n          </div>\n        `:"";return`\n          <div class="flex ${e?"justify-start":"justify-end"}">\n            <div class="max-w-[88%] rounded-2xl px-3 py-2 text-xs shadow-sm ${e?"theme-primary-bg bg-stone-900 text-white":"bg-white border border-stone-200 text-stone-800"}">\n              <p class="leading-relaxed whitespace-pre-line">${__esc(t.text||"").replace(/\*\*(.*?)\*\*/g,"<b>$1</b>").replace(/\*\*/g,"")}</p>\n              ${n}\n              ${o}\n            </div>\n          </div>\n        `})).join(""),t.scrollTop=t.scrollHeight)}window._lastAiProducts=[],window.openAiAssistModal=function(){renderAiChat();const t=document.getElementById("aiAssistModal");t&&(t.style.display="flex")},window.closeAiAssistModal=function(){const t=document.getElementById("aiAssistModal");t&&(t.style.display="none")},window.askAiAssistant=async function(t){const e=(t||"").trim();if(!e)return;aiHistory=aiHistory.filter((t=>!t.isThinking)),aiHistory.push({role:"user",text:e}),aiHistory.push({role:"bot",isThinking:!0}),renderAiChat();try{const t=((state.storeConfig||{}).aiProxyUrl||"https://trendab-ai.trendab-store.workers.dev").trim();if(t&&!1!==navigator.onLine){const n=(state.products||[]).filter((t=>t&&!1!==t.inStock)),o=(/ارخص|أرخص|رخيص|اقل سعر|أقل سعر/.test(e)?n.slice().sort(((t,e)=>getDiscountedUsd(t)-getDiscountedUsd(e))):n).slice(0,35).map((t=>({id:t.id,name:t.name,category:t.category,sub:t.subCategory,priceSyp:Math.round(getDiscountedUsd(t)*tdResolveRate(t)),priceText:formatSyp(getDiscountedUsd(t),t),discount:t.discount||0,sizes:t.sizes||[],colors:t.colors||[],origin:t.origin||"local",brand:t.brand||"",desc:(t.desc||"").slice(0,70)}))),r=aiHistory.filter((t=>!t.isThinking&&t.text)).slice(-9,-1).map((t=>({role:"user"===t.role?"user":"model",text:t.text}))),a=new AbortController,i=setTimeout((()=>a.abort()),22e3);try{const n=await fetch(t,{method:"POST",headers:{"Content-Type":"application/json"},signal:a.signal,body:JSON.stringify((()=>{const t=tdGetLocalRate();let n=e,a="SYP (ل.س جديدة — ممنوع ذكر أي عملة أخرى أو دولار)";{const r=e.replace(/[٠-٩]/g,(t=>"٠١٢٣٤٥٦٧٨٩".indexOf(t))).replace(/,/g,""),i=r.match(/(\d+(?:\.\d+)?)\s*(?:الف|ألف|الاف|آلاف|k\b)/i),d=[...r.matchAll(/\b(\d{5,9})\b/g)].map((t=>Number(t[1])));let s=0;if(i?s=Math.round(1e3*Number(i[1])):d.length&&(s=d[0]),s>=1e4){const e=Math.round(s/100);n+=`\n[تحويل تلقائي للعملة: الزبون ذكر ${s} ل.س قديمة = ${e} ل.س جديدة (كل 100 قديم = 1 جديد). رشّح له منتجات تناسب ${e} ل.س جديدة واذكر السعر بالليرة السورية (ل.س) فقط]`}}n+="\n[تعليمة عملة صارمة جداً: اعرض جميع الأسعار بالليرة السورية الجديدة (ل.س) فقط باستخدام priceText أو priceSyp من الكتالوج، ويُمنع منعاً باتاً ذكر الدولار أو USD أو رمز $ أو أي عملة أجنبية أو الدفع بالدولار أو الدفع عند الاستلام في أي رد.]";const i=state.storeConfig&&state.storeConfig.proCfg||{},d=state.storeConfig&&state.storeConfig.proSettings||{},s=tdGetLiveDeliveryEta(),c=Object.assign({},d.govEtas&&"object"==typeof d.govEtas?d.govEtas:{},i.govEta&&"object"==typeof i.govEta?i.govEta:{}),l=Object.entries(c).filter((([t,e])=>e&&String(e).trim())).map((([t,e])=>t+": "+e)).join("، ");return n+=`\n[إعدادات التوصيل الحية الحالية للمتجر: ${s}${l?" | تفصيل المحافظات: "+l:""}. اعتمد هذه المدة بالضبط عند الإجابة عن أي سؤال حول الشحن أو التوصيل]`,{message:n,history:r,catalog:o,brand:"TrendAB",rate:state.exchangeRate,currency:a,deliveryText:s,govEta:c,memory:{}}})())});if(clearTimeout(i),n.ok){const t=await n.json();if(t&&t.reply){let n=String(t.reply).trim(),o=Array.isArray(t.productIds)?t.productIds:[];if(n.startsWith("{")&&/"reply"\s*:/.test(n))try{const t=JSON.parse(n);t&&t.reply&&(n=String(t.reply),Array.isArray(t.productIds)&&(o=t.productIds))}catch(t){const e=n.match(/"reply"\s*:\s*"([\s\S]*?)"\s*(?:,\s*"productIds"|\}\s*$)/),r=n.match(/"productIds"\s*:\s*\[([\s\S]*?)\]/);e&&(n=e[1].replace(/\\n/g,"\n").replace(/\\"/g,'"').replace(/\\\\/g,"\\"),r&&!o.length&&(o=[...r[1].matchAll(/"([^"]+)"/g)].map((t=>t[1]))))}const r=o.map((t=>(state.products||[]).find((e=>String(e.id)===String(t))))).filter(Boolean).slice(0,4);aiHistory=aiHistory.filter((t=>!t.isThinking));const a=n.slice(0,1500),i=/(تواصل|واتس|فيس|دردش|ادار|إدار|حكيني|اكلم|رسائل|شكوى|استفسار|صفح|رقم|اتصال)/.test(e+" "+a)?[{label:"دردشة المتجر",fn:"window.closeAiAssistModal(); switchTab('messages');"},{label:"واتساب المتجر",fn:"window.open('https://wa.me/' + normalizeWhatsapp(state.whatsappNumber), '_blank', 'noopener,noreferrer');"},{label:"صفحة فيسبوك",fn:"window.open(state.facebookUrl || 'https://facebook.com', '_blank', 'noopener,noreferrer');"}]:[];return aiHistory.push({role:"bot",text:a,products:r,actions:i}),r.length&&(window._lastAiProducts=r),void renderAiChat()}}}finally{clearTimeout(i)}}}catch(t){console.warn("AI proxy fallback:",t)}const n=normAr(e);let o="",r=[],a=[];const i=[...e.matchAll(/(\d+(?:\.\d+)?)/g)].map((t=>Number(t[1]))),d=i.length?[null,i[0]]:null,s=(state.products||[]).filter((t=>t&&!1!==t.inStock)),c=t=>{const e=getDiscountedUsd(t),n=Array.isArray(t.sizes)&&t.sizes.length?t.sizes.join("، "):"مقاس موحد",o=Array.isArray(t.colors)&&t.colors.length?t.colors.join("، "):"حسب الصورة",r="global"===t.origin?"عالمي مستورد":"محلي جاهز للشحن",a=Number(t.discount||0)>0?` (خصم ${t.discount}%)`:"",i=!1===t.inStock?" [نفذت الكمية]":"";return`• ${t.name}${i}: ${tdIsGlobalProd(t)?`${formatSyp(e,t)} (يُثبَّت عند التأكيد)`:formatSyp(e,t)}${a}\n  المقاسات: ${n} | الألوان: ${o} | ${r}`},l=new Set(["بدي","ابغى","اريد","في","من","على","عن","شو","عندكم","هل","ممكن","ايش","قديش","كم","سعر","سعرو","سعره","مقاس","مقاسو","مقاسات","الوان","الوانو","لون","تفاصيل","مواصفات","متوفر","عندي","لي","لو","سمحت","موجود","بكم","وريني","فرجيني","اعطيني","ابعتلي"]),u=n.split(/\s+/).filter((t=>t.length>1&&!l.has(t))).map((t=>t.replace(/^ال/,""))),p=(state.products||[]).map((t=>{if(!t)return{p:t,score:0};const e=normAr(`${t.name||""} ${t.category||""} ${t.subCategory||""} ${t.brand||""} ${t.desc||""} ${(t.colors||[]).join(" ")} ${(t.sizes||[]).join(" ")} ${Array.isArray(t.specs)?t.specs.join(" "):t.specs||""} ${getProductCode(t)}`);let n=0;return u.forEach((o=>{normAr(t.name).includes(o)||window.__bilingualMatchesText&&window.__bilingualMatchesText(t.name+" "+(t.brand||""),o)?n+=5:normAr(t.category+" "+t.subCategory).includes(o)?n+=3:e.includes(o)?n+=2:o.length>3&&e.includes(o.slice(0,-1))&&(n+=1)})),{p:t,score:n}})).filter((t=>t.score>0)).sort(((t,e)=>e.score-t.score)),f=/(اسمك الحقيقي|عمرك|متزوج|عازب|وين ساكن|من وين انت|بتحب|تحبني|حبيبي|نكته|قصه|شعر|اغنيه|سياسه|انتخابات|رئيس|دين|فتوى|طقس|درجه الحراره|مباراه|كره قدم|برشلونه|ريال مدريد|برمجه|كود برمجي|واجب مدرسي|امتحان|تاريخ ميلاد|جنسيتك|راتبك|من صممك|من برمجك)/.test(n),m=/^(قديش سعرو|قديش سعره|كم سعرو|كم سعره|شو مقاساتو|شو مقاسو|شو الوانو|شو لونو|متوفر|موجود|تفاصيلو|مواصفاتو|شو نوعو)/.test(n)||0===u.length&&/(سعرو|سعره|مقاسو|مقاسات|الوانو|لونو|متوفر|تفاصيل)/.test(n);if(f&&0===p.length)o="أعتذر منك بلطف، أنا المساعد الذكي الخاص بمتجر TrendAB فقط لا أجيب عن الأسئلة الشخصية أو الخارجة عن نطاق المتجر.\nيسعدني جداً مساعدتك في المنتجات، الأسعار، المقاسات، العروض، أو طريقة الطلب!",a=[{label:"تصفح المنتجات",fn:"window.closeAiAssistModal(); activeCategory='الكل'; renderShop();"},{label:"عروض اليوم",fn:"askAiAssistant('التخفيضات')"}];else if(m&&window._lastAiProducts&&window._lastAiProducts.length>0)r=window._lastAiProducts.slice(0,2),o=`إليك التفاصيل الكاملة للمنتج:\n${r.map(c).join("\n")}`;else if(n.includes("فيس")||n.includes("facebook")||n.includes("صفحه")){const t=state.facebookUrl||"https://facebook.com";o=`بكل سرور! يمكنك زيارة صفحة متجر ${state.storeConfig?.brandName||"TrendAB"} على فيسبوك مباشرة من الزر أدناه:`,a=[{label:"فتح صفحة الفيسبوك",fn:`window.open('${t}', '_blank', 'noopener,noreferrer');`},{label:"دردشة المتجر",fn:"window.closeAiAssistModal(); switchTab('messages');"}]}else if(n.includes("واتس")||n.includes("whatsapp")||n.includes("رقم")||n.includes("هاتف")||n.includes("تلفون")){const t=normalizeWhatsapp(state.whatsappNumber);o=`رقم الواتساب الرسمي للمتجر هو: +${t}\nاضغط الزر أدناه للانتقال فوراً إلى محادثة الواتساب:`,a=[{label:"مراسلة واتساب الآن",fn:`window.open('https://wa.me/${t}', '_blank', 'noopener,noreferrer');`},{label:"دردشة التطبيق",fn:"window.closeAiAssistModal(); switchTab('messages');"}]}else if(n.includes("توصيل")||n.includes("شحن")||n.includes("وصول")||n.includes("مده")||n.includes("متى")){const t=state.storeConfig&&state.storeConfig.proCfg||{},e=state.storeConfig&&state.storeConfig.proSettings||{},r=tdGetLiveDeliveryEta(),i=Object.assign({},e.govEtas&&"object"==typeof e.govEtas?e.govEtas:{},t.govEta&&"object"==typeof t.govEta?t.govEta:{}),d=Object.keys(i).find((t=>i[t]&&n.includes(normAr(t))));o=d?` مدة التوصيل إلى ${d}: ${i[d]} (السياسة العامة: ${r}).`:` مدة التوصيل المعتمدة حالياً: ${r}.`,a=[{label:"افتح السلة",fn:"window.closeAiAssistModal(); switchTab('cart');"},{label:"اسأل الإدارة",fn:"window.closeAiAssistModal(); switchTab('messages');"}]}else if(n.includes("كيف اطلب")||n.includes("طريقه الطلب")||n.includes("خطوات الطلب")||n.includes("شراء")||n.includes("دفع")||n.includes("كاش")||n.includes("استلام"))o="طريقة الطلب سهلة جداً في 3 خطوات:\n1) اختر المنتج واضغط «أضف إلى السلة» مع تحديد المقاس واللون.\n2) افتح تبويب السلة واختر محافظتك لتحديد التوصيل.\n3) أرسل الطلب مباشرة عبر التطبيق أو الواتساب، وتُحدَّد طريقة الدفع المناسبة مباشرةً مع الإدارة عند تأكيد الطلب.",a=[{label:"افتح السلة",fn:"window.closeAiAssistModal(); switchTab('cart');"},{label:"اسأل الإدارة",fn:"window.closeAiAssistModal(); switchTab('messages');"}];else if(n.includes("تواصل")||n.includes("دردش")||n.includes("رسايل")||n.includes("رساله")||n.includes("محادث")||n.includes("ادار")||n.includes("بايع")||n.includes("اكلم")||n.includes("مساعده")||n.includes("شكو")){const t=normalizeWhatsapp(state.whatsappNumber),e=state.facebookUrl||"https://facebook.com";o="يمكنك التواصل مع إدارة المتجر مباشرة عبر دردشة التطبيق الفورية، أو عبر الواتساب والفيسبوك:",a=[{label:"الانتقال إلى الدردشة",fn:"window.closeAiAssistModal(); switchTab('messages');"},{label:"واتساب المتجر",fn:`window.open('https://wa.me/${t}', '_blank', 'noopener,noreferrer');`},{label:"صفحة فيسبوك",fn:`window.open('${e}', '_blank', 'noopener,noreferrer');`}]}else if(n.includes("سله")||n.includes("سلتي")){const t=(state.cart||[]).reduce(((t,e)=>t+Number(e.qty||1)),0),e=(state.cart||[]).reduce(((t,e)=>t+Number(e.priceUsd||0)*Number(e.qty||1)),0);o=t?`لديك حالياً ${t} قطع في السلة بإجمالي ${formatSyp(e)}.`:"سلتك فارغة حالياً — تصفح المنتجات وأضف ما يعجبك!",a=[{label:"عرض السلة",fn:"window.closeAiAssistModal(); switchTab('cart');"}]}else if(n.includes("مفضل"))o=`لديك ${wishlistIds.size} منتجات في قائمة المفضلة .`,a=[{label:"عرض المفضلة",fn:"window.closeAiAssistModal(); wishlistFilterActive=true; renderShop();"}];else if(n.includes("عمله")||n.includes("صرف")||n.includes("دولار")||n.includes("ليره"))o="جميع الأسعار في متجر تريند أَب معروضة ومعتمدة بالليرة السورية الجديدة (ل.س) فقط.",a=[];else if(n.includes("كم منتج")||n.includes("اقسام")||n.includes("تصنيف")||n.includes("اصناف")||n.includes("فئات")){const t={};s.forEach((e=>{const n=e.category||"منوعات";t[n]=(t[n]||0)+1}));const e=Object.entries(t).map((([t,e])=>`• ${t}: ${e} منتج`)).join("\n");o=`يضم المتجر حالياً ${s.length} منتجاً متوفراً موزعة على الأقسام التالية:\n${e}`,a=[{label:"عرض كل الفئات",fn:"window.closeAiAssistModal(); window.openAllCatsModal && window.openAllCatsModal();"}]}else if(i.length>=2&&(n.includes("بين")||n.includes("من"))){const a=Math.min(i[0],i[1]),d=Math.max(i[0],i[1]);r=s.filter((t=>{const e=Math.round(getDiscountedUsd(t)*tdResolveRate(t));return e>=a&&e<=d})).slice(0,4),o=r.length?"إليك المنتجات المتوفرة ضمن الميزانية المحددة بالليرة السورية:":"لا توجد منتجات حالياً ضمن هذا النطاق السعري."}else if(d&&(n.includes("تحت")||n.includes("اقل")||n.includes("بحدود")||n.includes("ميزاني"))){const t=d[1];r=s.filter((e=>Math.round(getDiscountedUsd(e)*tdResolveRate(e))<=t)).slice(0,4),o=r.length?`إليك المنتجات المتوفرة بسعر أقل من ${Math.round(t).toLocaleString("en-US")} ل.س:`:`بكل شفافية، لا يوجد حالياً منتج بسعر أقل من ${Math.round(t).toLocaleString("en-US")} ل.س.`}else if(n.includes("توصيل")||n.includes("شحن")||n.includes("بطول")||n.includes("مده")||n.includes("محافظ")||n.includes("حلب")||n.includes("دمشق")||n.includes("حمص")||n.includes("لاذقي")||n.includes("طرطوس")||n.includes("حماه"))o=`التوصيل لجميع المحافظات السورية (حلب، دمشق، حمص، حماة، اللاذقية، طرطوس وغيرها) للمنتجات المحلية: ${tdGetLiveDeliveryEta()} حسب شركة الشحن. أما المنتجات العالمية/المستوردة فتُشحن من الخارج بالطلب وتحتاج مدة أطول من المحلي بدون مدة ثابتة (تُؤكَّد معك عند تثبيت الطلب).`;else if(n.includes("استبدال")||n.includes("ترجيع")||n.includes("تبديل")||n.includes("ضمان")||n.includes("كفاله"))o="الطلب المثبّت يُعتمد وفق الموديل والمقاس المؤكد مع الإدارة، ولأي استفسار قبل التثبيت تواصل مباشرة مع الإدارة وسنخدمك بكل سرور:",a=[{label:"مراسلة الإدارة",fn:"window.closeAiAssistModal(); switchTab('messages');"}];else if(n.includes("عالمي")||n.includes("مستورد"))r=s.filter((t=>"global"===t.origin)).slice(0,4),o=r.length?"إليك المنتجات العالمية المستوردة () المتوفرة حالياً:":"لا توجد منتجات عالمية مضافة حالياً.";else if(n.includes("محلي")||n.includes("سوري"))r=s.filter((t=>"global"!==t.origin)).slice(0,4),o=r.length?"إليك المنتجات المحلية داخل سوريا الجاهزة للشحن ():":"جاري تحديث المنتجات المحلية.";else if(n.includes("عرض")||n.includes("عروض")||n.includes("خصم")||n.includes("تخفيض"))r=s.filter((t=>Number(t.discount||0)>0)).slice(0,4),o=r.length?`إليك أقوى العروض والتخفيضات الحالية :\n${r.slice(0,2).map(c).join("\n")}`:"لا توجد تخفيضات مفعلة حالياً.";else if(n.includes("ارخص")||n.includes("رخيص")){let t=s;p.length&&(t=p.map((t=>t.p)).filter((t=>!1!==t.inStock))),r=[...t].sort(((t,e)=>getDiscountedUsd(t)-getDiscountedUsd(e))).slice(0,4),o=r.length?`إليك أفضل الخيارات المتوفرة بأقل سعر:\n${r.slice(0,2).map(c).join("\n")}`:"لا توجد منتجات متوفرة حالياً."}else if(n.includes("اغل")||n.includes("افخم"))r=[...s].sort(((t,e)=>getDiscountedUsd(e)-getDiscountedUsd(t))).slice(0,4),o=r.length?`إليك أفخم القطع المتوفرة لدينا:\n${r.slice(0,2).map(c).join("\n")}`:"لا توجد منتجات متوفرة حالياً.";else if(/^(مرحبا|اهلا|هلا|هلو|السلام|صباح|مساء|كيفك|شلونك|هاي|hi|hello)/.test(n))o=`أهلاً وسهلاً بك في متجر TrendAB! لدينا حالياً ${s.length} منتجاً متوفراً. اسألني عن أي منتج، سعر، مقاس، لون أو طريقة الطلب!`,a=[{label:"الدردشة المباشرة",fn:"window.closeAiAssistModal(); switchTab('messages');"},{label:"عرض كل المنتجات",fn:"window.closeAiAssistModal(); activeCategory='الكل'; activeSubCategory='الكل'; renderShop();"}];else if(/^(شكرا|يسلمو|يعطيك|تمام|ماشي|اوك|ok)/.test(n))o=`العفو! يسعدنا دائماً خدمتك في متجر ${getBrandName()} `;else if(n.includes("شو عندك")||n.includes("كل المنتجات")||n.includes("بتبيع")||n.includes("تشكيله"))r=s.slice(0,4),o="إليك أبرز المنتجات المتوفرة لدينا حالياً — اضغط على أي قطعة لفتحها:";else if(/تطبيق|برنامج|apk|تنزيل|تحميل|تيلجرام|تيليجرام|تلغرام|قناه/.test(n)&&!/فستان|بيجاما|هودي|ساعه|ساعات|حقيبه|شنطه|بنطلون|جاكيت/.test(n)){var g=window.state&&window.state.storeConfig||{},h=(g.apkDownloadUrl||"").trim()||"https://trendab-push.trendab-store.workers.dev/TrendAB.apk",w=(g.telegramUrl||"").trim()||"https://t.me/TrendAB_Store";o="أكيد! لدينا تطبيق رسمي خفيف وسريع لمتجر **TrendAB** على أندرويد (بدون VPN)، ويمكنك تنزيله مباشرة أو عبر قناتنا على تيلجرام",a=[{label:"تنزيل تطبيق TrendAB",fn:`window.open('${h}', '_blank', 'noopener,noreferrer');`},{label:"قناة التيلجرام",fn:`window.open('${w}', '_blank', 'noopener,noreferrer');`}]}else if(/صممك|برمجك|طورك|مين عملك|صاحب المتجر/.test(n))o="أنا **تريند**، مساعد التسوق الذكي الخاص بمتجر **TrendAB** \nتم تصميمي وتطويري خصيصاً لمتجر TrendAB بإدارة **أنس باقي** لمساعدتك في العثور على أفضل المنتجات والعروض بسرعة وسهولة.",a=[{label:"دردشة المتجر",fn:"window.closeAiAssistModal(); switchTab('messages');"},{label:"واتساب المتجر",fn:`window.open('https://wa.me/${normalizeWhatsapp(state.whatsappNumber)}', '_blank', 'noopener,noreferrer');`}];else if(/كيفك|شخبارك|شو اخبارك|عامل ايه/.test(n))o="أهلاً بك! أنا بخير والحمد لله وجاهز أساعدك تلاقي أحلى القطع والعروض اليوم في **TrendAB**. شو عم تدور؟",a=[{label:"عرض التخفيضات",fn:"window.closeAiAssistModal(); if(window._applyQuickChip) window._applyQuickChip('deals');"},{label:"وصل حديثاً",fn:"window.closeAiAssistModal(); if(window._applyQuickChip) window._applyQuickChip('newest');"}];else if(p.length>0)r=p.slice(0,4).map((t=>t.p)),o=`إليك أدق النتائج المتوفرة لطلبك:\n${r.slice(0,2).map(c).join("\n")}`;else{const t=String(e||"").toLowerCase();o=/اسمك|مين انت|من انت|عرفني|تعارف/.test(t)?"أهلاً بك! أنا **تريند**، مساعدك الذكي للتسوق في متجر **TrendAB** \nأقدر أساعدك تلاقي أي قطعة، تعرف الأسعار والمقاسات، أو توصلك بأقوى العروض!":/شكر|يسلمو|ممنون|يعطيك/.test(t)?"على الرحب والسعة! دائماً بالخدمة في **TrendAB** — خبرني إذا بدك تبحث عن أي قطعة أو مقاس.":"أنا **تريند**، مساعدك في متجر TrendAB \nاكتب لي نوع القطعة أو اللون أو الميزانية (مثلاً: بيجاما، فستان، هودي، ساعات) أو تواصل مع الإدارة مباشرة:",a=[{label:"اسأل الإدارة مباشرة",fn:"window.closeAiAssistModal(); switchTab('messages');"},{label:"واتساب المتجر",fn:`window.open('https://wa.me/${normalizeWhatsapp(state.whatsappNumber)}', '_blank', 'noopener,noreferrer');`}]}r.length>0&&(window._lastAiProducts=r);const y=300+Math.floor(200*Math.random());setTimeout((()=>{aiHistory=aiHistory.filter((t=>!t.isThinking)),aiHistory.push({role:"bot",text:o,products:r,actions:a}),renderAiChat()}),y)},document.getElementById("aiChatForm")?.addEventListener("submit",(t=>{t.preventDefault();const e=document.getElementById("aiChatInput"),n=e?.value.trim();n&&(e.value="",askAiAssistant(n))}));const _origPushMsg=pushMessageToCloud;pushMessageToCloud=async function(t){if(!CLOUD_DB_URL||!t||!t.id)return;const e=CLOUD_DB_URL.replace(/\/+$/,""),n={...t,ts:t.ts||Date.now()};n.productCard&&n.productCard.image&&n.productCard.image.startsWith("data:")&&(n.productCard={...n.productCard,image:""}),n.orderData&&Array.isArray(n.orderData.items)&&(n.orderData={...n.orderData,items:n.orderData.items.map((t=>({...t,image:t.image&&t.image.startsWith("data:")?"":t.image||""})))});const o=document.getElementById("chatLiveStatus");o&&(o.textContent="جاري الإرسال...");for(let t=0;t<3;t++){try{if((await fetch(e+"/chats/"+encodeURIComponent(window.BUSHRA_CLIENT_ID||"c_temp")+"/messages/"+encodeURIComponent(n.id)+".json",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)})).ok)return void(o&&(o.textContent="متصل مباشر"))}catch(t){}await new Promise((e=>setTimeout(e,1200*(t+1))))}o&&(o.textContent="تعذر الإرسال — تحقق من الإنترنت")};let _lastStoreVer=localStorage.getItem("bushra_store_ver")||"";async function checkStoreVersionAndSync(){if(/[?&]preview=draft\b/.test(location.search))return;if(!CLOUD_DB_URL)return;const t=CLOUD_DB_URL.replace(/\/+$/,"");try{const e=await fetch(`${t}/store_version.json?t=${Date.now()}`,{cache:"no-store"});if(e.ok){const t=String((await e.json())?.v||"");if(t&&t!==_lastStoreVer){_lastStoreVer=t;try{localStorage.setItem("bushra_store_ver",t)}catch(t){}await syncFromCloud(),await syncStoreConfigFromCloud()}}}catch(t){}}Promise.allSettled([syncFromCloud(),syncStoreConfigFromCloud()]),syncMessagesFromCloud(),syncLatestNotifFromCloud(),setInterval((()=>{document.hidden||syncMessagesFromCloud()}),45e3),setInterval((()=>{document.hidden||(!1!==navigator.onLine&&(checkStoreVersionAndSync(),syncLatestNotifFromCloud()))}),6e4);let BUSHRA_CLIENT_ID=window.BUSHRA_CLIENT_ID;try{var ckMatch=document.cookie.match(/(?:^|;\s*)trendab_cid=([^;]+)/),ckCid=ckMatch?decodeURIComponent(ckMatch[1]):"";if(BUSHRA_CLIENT_ID=localStorage.getItem("bushra_client_id_v1")||ckCid||"",!/^c_[a-f0-9]{32,}$/i.test(BUSHRA_CLIENT_ID)){BUSHRA_CLIENT_ID&&localStorage.setItem("trendab_legacy_chat_id_v1",BUSHRA_CLIENT_ID);var _cidBytes=new Uint8Array(16);crypto.getRandomValues(_cidBytes),BUSHRA_CLIENT_ID="c_"+Array.from(_cidBytes,(function(t){return t.toString(16).padStart(2,"0")})).join("")}localStorage.setItem("bushra_client_id_v1",BUSHRA_CLIENT_ID),localStorage.getItem("trendab_chat_cid_v1")||localStorage.setItem("trendab_chat_cid_v1","C-"+BUSHRA_CLIENT_ID.slice(-4).toUpperCase()),document.cookie="trendab_cid="+encodeURIComponent(BUSHRA_CLIENT_ID)+"; max-age=31536000; path=/; SameSite=Lax; Secure"}catch(t){BUSHRA_CLIENT_ID="c_"+Date.now().toString(16)+Math.random().toString(16).slice(2)+Math.random().toString(16).slice(2)}window.BUSHRA_CLIENT_ID=BUSHRA_CLIENT_ID,window.tdGetActiveClientId=function(){try{var c=String(localStorage.getItem("bushra_client_id_v1")||"").trim().toLowerCase();if(/^c_[a-f0-9]{32,64}$/.test(c)){window.BUSHRA_CLIENT_ID=c;BUSHRA_CLIENT_ID=c;return c}}catch(t){}if(/^c_[a-f0-9]{32,64}$/i.test(String(window.BUSHRA_CLIENT_ID||""))){BUSHRA_CLIENT_ID=String(window.BUSHRA_CLIENT_ID);return BUSHRA_CLIENT_ID}return BUSHRA_CLIENT_ID},window.tdSetActiveClientId=function(c){c=String(c||"").trim().toLowerCase();if(!/^c_[a-f0-9]{32,64}$/.test(c))return!1;BUSHRA_CLIENT_ID=c;window.BUSHRA_CLIENT_ID=c;try{localStorage.setItem("bushra_client_id_v1",c);localStorage.setItem("trendab_chat_cid_v1",c);document.cookie="trendab_cid="+encodeURIComponent(c)+"; max-age=31536000; path=/; SameSite=Lax; Secure"}catch(t){}try{var lbl=document.querySelector("#trendabChatIdBar span");if(lbl&&window.__tdCleanDigits)lbl.textContent="رقم المحادثة #"+window.__tdCleanDigits(c)+":"}catch(t){}return!0},pushMessageToCloud=async function(t){if(!CLOUD_DB_URL||!t||!t.id)return;const e=CLOUD_DB_URL.replace(/\/+$/,""),cid=window.tdGetActiveClientId(),nowMs=Date.now(),rawTs=Number(t.ts||nowMs),safeTs=(rawTs>=nowMs-604800000&&rawTs<=nowMs+3600000)?rawTs:nowMs,n={id:String(t.id).slice(0,128),sender:"customer",text:String(t.text||" ").slice(0,2000),ts:safeTs,clientId:cid};t.time&&(n.time=String(t.time).slice(0,40));t.image&&"string"==typeof t.image&&t.image.length<=1500000&&(n.image=t.image);if(t.productCard&&"object"==typeof t.productCard){const pc={...t.productCard};pc.image&&"string"==typeof pc.image&&pc.image.startsWith("data:")&&(pc.image="");n.productCard=pc}if(t.orderData&&"object"==typeof t.orderData){const od={...t.orderData};Array.isArray(od.items)&&(od.items=od.items.map((x=>({...x,image:x&&x.image&&"string"==typeof x.image&&x.image.startsWith("data:")?"":x&&x.image||""}))));n.orderData=od}const o=document.getElementById("chatLiveStatus");o&&(o.textContent="جاري الإرسال...");const r=function(){try{var p1=JSON.parse(localStorage.getItem("trendab_profile_v1")||"{}")||{},p2=JSON.parse(localStorage.getItem("bushra_cust_profile_v1")||"{}")||{};return{name:p1.name||p2.name||"",phone:p1.phone||p2.phone||"",address:p1.address||p2.address||""}}catch(t){return{}}}(),a=window.__tdCleanDigits?window.__tdCleanDigits(cid):"1000",i=(document.getElementById("tcidName")?.value||document.getElementById("custName")?.value||r.name||localStorage.getItem("trendab_chat_name_v1")||n.orderData?.customer||"").trim(),d=(document.getElementById("tcidPhone")?.value||document.getElementById("custPhone")?.value||r.phone||localStorage.getItem("trendab_chat_phone_v1")||"").trim(),s=(i?d?i+" · "+d:i:"عميل #"+a+(d?" · "+d:"")).slice(0,160);i&&(n.customerName=i.slice(0,160));d&&(n.customerPhone=d.slice(0,40));let authTok="";try{if("function"==typeof window.tdGetGoogleIdToken)authTok=await window.tdGetGoogleIdToken();if(!authTok&&window.__tdLastIdTok)authTok=String(window.__tdLastIdTok);if(!authTok){const _ta=JSON.parse(localStorage.getItem("trendab_auth_v1")||"null");if(_ta&&_ta.idToken)authTok=String(_ta.idToken)}if(!authTok){const _tg=JSON.parse(localStorage.getItem("td_google_user")||"null");if(_tg&&_tg.idToken)authTok=String(_tg.idToken)}}catch(t){}const authQ=authTok?("?auth="+encodeURIComponent(authTok)):"";let lastStatus=0;for(let attempt=0;attempt<3;attempt++){try{const resp=await fetch(e+"/chats/"+encodeURIComponent(cid)+"/messages/"+encodeURIComponent(n.id)+".json"+authQ,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});lastStatus=resp.status;if(resp.ok)return fetch(e+"/chats/"+encodeURIComponent(cid)+"/meta.json"+authQ,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:cid,name:s,lastText:String(n.text||"رسالة").slice(0,500),updatedAt:Date.now()})}).catch((()=>{})),(function(){var _p={action:"notify_admin",category:n.orderData?"order":"chat",targetTab:n.orderData?"orders":"messages",title:n.orderData?"طلب جديد في TrendAB":"رسالة جديدة من "+s,body:n.text||"رسالة جديدة"};var _f=function(){try{"function"==typeof window.__fireTrendabPush&&window.__fireTrendabPush(_p)}catch(_){}};try{fetch(TD_API_BASE+"/api/chat-notify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({clientId:cid,id:n.id,category:_p.category,title:_p.title,body:_p.body}),keepalive:!0}).then((function(r){if(!r||!r.ok)throw 0})).catch(_f)}catch(_){_f()}})(),void(o&&(o.textContent="متصل مباشر"));if(401===resp.status||403===resp.status)break}catch(t){}await new Promise((res=>setTimeout(res,1200*(attempt+1))))}o&&(o.textContent=lastStatus?("تعذر حفظ الرسالة ("+lastStatus+")"):"تعذر الإرسال — تحقق من الإنترنت");try{"function"==typeof showToast&&showToast(lastStatus?("تعذر إرسال الرسالة للسحابة ("+lastStatus+")"):"تعذر إرسال الرسالة — تحقق من الإنترنت")}catch(t){}},syncMessagesFromCloud=async function(){if(!CLOUD_DB_URL)return;if(_isSyncingMsgs){window.__tdResyncMsgsQueued=!0;return}_isSyncingMsgs=!0;const t=CLOUD_DB_URL.replace(/\/+$/,""),e=document.getElementById("chatLiveStatus"),cid=window.tdGetActiveClientId();try{let data=null;try{const ar="undefined"!=typeof AbortController?new AbortController:null,ao=ar?setTimeout((()=>ar.abort()),8e3):null,api=await fetch(TD_API_BASE+"/api/chat-read?clientId="+encodeURIComponent(cid)+"&t="+Date.now(),{cache:"no-store",signal:ar?ar.signal:void 0});ao&&clearTimeout(ao);if(api&&api.ok){const j=await api.json();j&&j.ok&&j.messages&&"object"==typeof j.messages&&(data=j.messages)}}catch(_){}if(!data){const n="undefined"!=typeof AbortController?new AbortController:null,o=n?setTimeout((()=>n.abort()),6e3):null,r=await fetch(`${t}/chats/${encodeURIComponent(cid)}/messages.json?t=${Date.now()}`,{cache:"no-store",signal:n?n.signal:void 0});o&&clearTimeout(o),r.ok&&(data=await r.json())}data&&"object"==typeof data&&applyCloudMessagesData(data),e&&(e.textContent=` متصل (${state.messages.length})`)}catch(t){e&&(e.textContent="بانتظار الشبكة...")}finally{_isSyncingMsgs=!1;if(window.__tdResyncMsgsQueued){window.__tdResyncMsgsQueued=!1;setTimeout((()=>syncMessagesFromCloud()),120)}}},"serviceWorker"in navigator&&location.protocol.startsWith("http")&&!window.TrendABAndroid&&navigator.serviceWorker.register("./sw.js?v=649",{updateViaCache:"none"}).then((t=>{try{t.update()}catch(t){}})).catch((()=>{})),navigator.serviceWorker.addEventListener("message",(t=>{if(t.data&&"SW_UPDATED"===t.data.type)try{sessionStorage.setItem("td_sw_rel_"+t.data.v,"1")}catch(t){}}));let _seenMsgIds=new Set(JSON.parse(localStorage.getItem("bushra_seen_msgs_v1")||"[]"));function markAllMessagesSeen(){(state.messages||[]).forEach((t=>{t&&t.id&&_seenMsgIds.add(t.id)}));try{localStorage.setItem("bushra_seen_msgs_v1",JSON.stringify([..._seenMsgIds].slice(-200)))}catch(t){}}_seenMsgIds.add("m_welcome"),_seenMsgIds.add("m1");const _baseUpdateBadgesV18=updateBadges,_baseSwitchTabV18=switchTab;function updateCurrencyButtonsUI(){const t=document.getElementById("currBtnSyp"),e=document.getElementById("currBtnUsd"),n="USD"===state.currency;t&&(t.className="px-2.5 py-1 rounded-full text-[11px] font-extrabold transition "+(n?"text-stone-600":"theme-primary-bg bg-stone-900 text-white shadow-sm")),e&&(e.className="px-2.5 py-1 rounded-full text-[11px] font-extrabold transition "+(n?"theme-primary-bg bg-stone-900 text-white shadow-sm":"text-stone-600"))}switchTab=function(t){_baseSwitchTabV18(t),"messages"===t&&(markAllMessagesSeen(),updateBadges())},(updateBadges=function(){_baseUpdateBadgesV18();const t=document.getElementById("msgBadge"),e=document.getElementById("hdrChatBadge");if(!t&&!e)return;if("messages"===activeTab)return markAllMessagesSeen(),t&&(t.classList.add("hidden"),t.textContent="0"),void(e&&(e.classList.add("hidden"),e.style.display="none",e.textContent="0"));const n=(state.messages||[]).filter((t=>t&&t.id&&!_seenMsgIds.has(t.id))),o=n.length;if(o>0){if(!window._notifiedChatIds)try{window._notifiedChatIds=new Set(JSON.parse(localStorage.getItem("trendab_notified_chat_ids_v1")||"[]"))}catch(t){window._notifiedChatIds=new Set}let t=!1;if(n.forEach((e=>{"customer"===e.sender||window._notifiedChatIds.has(e.id)||(window._notifiedChatIds.add(e.id),t=!0)})),t)try{localStorage.setItem("trendab_notified_chat_ids_v1",JSON.stringify([...window._notifiedChatIds].slice(-200)))}catch(t){}}t&&(t.textContent=o,t.classList.toggle("hidden",0===o)),e&&(e.textContent=o>99?"99+":String(o),e.classList.toggle("hidden",0===o),e.style.display=0===o?"none":"inline-flex"),window.tdSyncWatchedAndCart&&window.tdSyncWatchedAndCart()})(),window.tdSyncWatchedAndCart=function(){try{var t=window.TrendABAndroid||window.TrendABNative;if(!t)return;var e=new Set,n=window.state&&Array.isArray(window.state.cart)?window.state.cart:[];n.forEach((function(t){t&&(t.productId||t.id)&&e.add(String(t.productId||t.id))})),void 0!==wishlistIds&&wishlistIds&&wishlistIds.forEach((function(t){t&&e.add(String(t))}));var o=Array.from(e).sort().join(",");"function"==typeof t.syncWatchedProducts&&window._tdLastWatchedCsv!==o&&(window._tdLastWatchedCsv=o,t.syncWatchedProducts(o));var r=n.reduce((function(t,e){return t+(Number(e&&e.qty)||1)}),0),a=n[0]||null,i=a?String(a.productId||a.id||""):"",d=i&&window.state&&Array.isArray(window.state.products)?window.state.products.find((function(t){return t&&String(t.id)===i})):null,s=d&&d.name||a&&a.name||"منتجاتك المختارة",c=d&&(d.image||Array.isArray(d.images)&&d.images[0])||a&&a.image||"";/^https:\/\//i.test(c)||(c="");var l=r+"|"+i;"function"==typeof t.syncCartReminder&&window._tdLastCartSig!==l&&(window._tdLastCartSig=l,r<=0?t.syncCartReminder("","","","",0):t.syncCartReminder("سلتك في TrendAB بانتظارك!",s+(r>1?" و"+(r-1)+" منتجات أخرى — لا تدع غيرك يسبقك إليها!":" لا يزال متوفراً — أكمل طلبك الآن!"),c,i,r))}catch(t){}},renderShop(),window.setStoreCurrency=function(t){state.currency="SYP";try{localStorage.setItem("trendab_currency_v1",state.currency)}catch(e){}saveState(),updateCurrencyButtonsUI(),renderShop(),"cart"===activeTab&&renderCart(),selectedModalProduct&&document.getElementById("productModal")&&!document.getElementById("productModal").classList.contains("hidden")&&openProductModal(selectedModalProduct.id)};const _baseRenderShopV19=renderShop;renderShop=function(){updateCurrencyButtonsUI(),_baseRenderShopV19();const t=document.getElementById("productGrid");t&&t.querySelectorAll('[onclick^="openProductModal"],[data-td-click="openProduct"]').forEach((t=>{const _pid=t.getAttribute("data-pid")||("openProduct"===t.getAttribute("data-td-click")?t.getAttribute("data-td-arg"):"")||((t.getAttribute("onclick")||"").match(/openProductModal\('([^']+)'\)/)||[])[1];if(!_pid)return;const n=state.products.find((t=>t.id===_pid));if(!n)return;const o=getDiscountedUsd(n),r=Number(n.discount||0),a=t.querySelector(".p-3 > div:last-child");if(a)if(tdIsGlobalProd(n)){const t=r>0?`<span class="text-[11px] font-bold text-stone-500 line-through whitespace-nowrap">${formatUsd(n.priceUsd)}</span>`:"";a.innerHTML=`<div class="flex items-baseline flex-wrap gap-1.5"><span class="text-sm font-extrabold text-stone-900 whitespace-nowrap">${formatUsd(o)}</span>${t}</div>`}else{const t=r>0?`<span class="text-[11px] font-bold text-stone-500 line-through whitespace-nowrap">${formatSyp(n.priceUsd,n)}</span>`:"";a.innerHTML=`<div class="flex items-baseline flex-wrap gap-1.5"><span class="text-sm font-extrabold text-stone-900 whitespace-nowrap">${formatSyp(o,n)}</span>${t}</div><div class="text-[10px] font-bold text-stone-400">${formatSypOld(o)}</div>`}}))};const _baseOpenModalV19=openProductModal;openProductModal=function(t){_baseOpenModalV19(t);const e=state.products.find((e=>String(e.id)===String(t)));if(!e)return;const n=getDiscountedUsd(e),o=document.getElementById("modalPricePrimary"),r=document.getElementById("modalPriceSecondary"),a=document.getElementById("modalPriceOldSyp");tdIsGlobalProd(e)?(o&&(o.textContent=formatSyp(n,!0)),r&&(r.textContent=formatSypOld(n,!0)),a&&(a.textContent="")):(o&&(o.textContent=formatSyp(n)),r&&(r.textContent=""),a&&(a.textContent=formatSypOld(n)))},updateCurrencyButtonsUI(),renderShop();let _heroIdx=0,_heroTimer=null;function getActiveHeroSlides(){const t=state.storeConfig||{},e=Array.isArray(t.heroSlides)?t.heroSlides.filter((t=>t&&t.image)):[];if(e.length>=1)return e;if(!t.heroImage&&(!Array.isArray(t.heroSlides)||!t.heroSlides.length)){if(!window.__tdHeroWaitTimer){window.__tdHeroWaitTimer=setTimeout(()=>{window.__tdStoreConfigLoaded=!0,"function"==typeof renderHeroSlides&&renderHeroSlides()},4500)}if(!window.__tdStoreConfigLoaded)return[]}const n=document.getElementById("heroBannerImg")?.src||t.heroImage||state.products[0]?.image||"",o=state.products.find((t=>Number(t.discount||0)>0))||state.products[1]||state.products[0],r=state.products[2]||state.products[0],a=[{image:n,badge:t.heroBadge||"اكتشف تشكيلة الموسم",title:t.heroTitle||"أناقتك تبدأ من تريند أَب",sub:t.heroSub||"اطلب مباشرة داخل التطبيق بأمان",action:"newest"},{image:o?.image||n,badge:"تخفيضات الموسم",title:o?`${o.name} — خصم خاص`:"أقوى العروض والخصومات",sub:"اضغط لمشاهدة العروض والقطع المخفضة الآن",action:"deals"},{image:r?.image||n,badge:"وصل حديثاً",title:r?r.name:"أحدث منتجات TrendAB",sub:"تصفح أحدث الأزياء والإلكترونيات المتوفرة",action:"newest"}];return 1===e.length?[e[0],a[1],a[2]]:a}!function(){try{var t=JSON.parse(localStorage.getItem("td_notif_prefs_v1")||"{}"),e=!1!==t.ordersChat,n=!1!==t.offers;function o(){var t={ordersChat:!document.getElementById("tdPrefOrdersChat")||!!document.getElementById("tdPrefOrdersChat").checked,offers:!document.getElementById("tdPrefOffers")||!!document.getElementById("tdPrefOffers").checked};window.__tdNotifPrefs=t;try{localStorage.setItem("td_notif_prefs_v1",JSON.stringify(t))}catch(t){}try{window.TrendABAndroid&&"function"==typeof window.TrendABAndroid.setNotifPrefs&&window.TrendABAndroid.setNotifPrefs(t.ordersChat,t.offers)}catch(t){}}window.__tdNotifPrefs={ordersChat:e,offers:n},document.addEventListener("DOMContentLoaded",(function(){var t=document.getElementById("tdPrefOrdersChat"),r=document.getElementById("tdPrefOffers");t&&(t.checked=e,t.addEventListener("change",o)),r&&(r.checked=n,r.addEventListener("change",o));try{window.TrendABAndroid&&"function"==typeof window.TrendABAndroid.setNotifPrefs&&window.TrendABAndroid.setNotifPrefs(e,n)}catch(t){}}))}catch(r){}}(),window.goHeroSlide=function(t){const e=getActiveHeroSlides();if(!e.length)return;_heroIdx=(t%e.length+e.length)%e.length;const n=document.getElementById("heroSlidesTrack");n&&(n.style.transform=`translate3d(-${100*_heroIdx}%, 0, 0)`);const o=document.getElementById("heroSlidesDots");o&&o.querySelectorAll("[data-dot]").forEach(((t,e)=>{t.className="w-2.5 h-2 rounded-full transition "+(e===_heroIdx?"bg-amber-400":"bg-white/50")}))},(renderHeroSlides=function(){const t=getActiveHeroSlides(),e=document.getElementById("heroSlidesBar"),n=document.getElementById("heroSlidesTrack"),o=document.getElementById("heroSlidesDots"),r=document.getElementById("singleHeroBannerBox")||document.getElementById("heroBannerImg")?.closest("div.relative");if(e&&n&&o){if(r&&r.classList.add("hidden"),e.classList.remove("hidden"),n.innerHTML=t.map((t=>`\n        <div data-td-click="handleCustomButton" data-td-arg="${window.__tdSafeEscape(t.action||"newest")}" style="min-width:100%; width:100%; height:175px; max-height:175px; overflow:hidden;" class="relative bg-stone-900 cursor-pointer select-none">\n          <img src="${_esc(window.__safeUrl(t.image))}" alt="${_esc(t.title||"إعلان")}" style="width:100%; height:175px; object-fit:cover;object-position:center 20%; display:block;" class="opacity-85" />\n          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex flex-col justify-end p-4 text-white">\n            ${t.badge?`<span style="display:inline-block;width:fit-content;font-size:10.5px;font-weight:900;background:#fbbf24;color:#1c1917;padding:3px 10px;border-radius:9999px;margin-bottom:4px;box-shadow:0 2px 8px rgba(0,0,0,0.25);">${_esc(t.badge)}</span>`:""}\n            ${t.title?`<div class="text-sm sm:text-base font-extrabold">${_esc(t.title)}</div>`:""}\n            ${t.sub?`<div class="text-[11px] text-stone-200 mt-0.5 line-clamp-1">${_esc(t.sub)}</div>`:""}\n          </div>\n        </div>\n      `)).join(""),o.innerHTML=t.map(((t,e)=>`<button type="button" data-td-click="heroSlide" data-td-arg="${e}" data-dot="${e}" class="w-2.5 h-2 rounded-full transition ${e===_heroIdx?"bg-amber-400":"bg-white/50"}"></button>`)).join(""),!e.querySelector("[data-hero-arrows]")){const t=document.createElement("div");if(t.setAttribute("data-hero-arrows","1"),t.innerHTML="\n\n        ",!n.dataset.infiniteSwipe){n.dataset.infiniteSwipe="1";let t=0,e=0;n.addEventListener("touchstart",(n=>{n.touches&&n.touches[0]&&(t=n.touches[0].clientX,e=n.touches[0].clientY)}),{passive:!0})}}clearInterval(_heroTimer)}})();const PRO_HD_BANNERS=[{image:"img/td-ph.svg",badge:"تشكيلة الموسم الفاخرة",title:"TrendAB — أناقة بتفاصيل عالمية",sub:"أزياء نسائية ورجالية مختارة بعناية",action:"newest"},{image:"img/td-ph.svg",badge:"تخفيضات الموسم الكبرى",title:"عروض حصرية وخصومات يومية",sub:"اضغط لتصفح المنتجات المخفضة الآن",action:"deals"},{image:"img/td-ph.svg",badge:"ساعات وإلكترونيات حديثة",title:"أناقة التكنولوجيا والإكسسوارات",sub:"ساعات ذكية وسماعات وإكسسوارات فاخرة",action:"cat:إلكترونيات"}];function renderCircularStoryCategories(){const t=document.getElementById("circularStoryRow");t&&(!window.__trendabWaitingCloud||state.products&&state.products.length||localStorage.getItem("bushra_cached_cfg_v1")?t.innerHTML=[{label:"وصل حديثاً",icon:"",bg:"#fef3c7",fn:"handleCustomButton('newest')"},{label:"عروض اليوم",icon:"",bg:"#ffe4e6",fn:"handleCustomButton('deals')"},{label:"نسائي",icon:"",bg:"#fce7f3",fn:"handleCustomButton('cat:نسائي')"},{label:"رجالي",icon:"",bg:"#dbeafe",fn:"handleCustomButton('cat:رجالي')"},{label:"ساعات",icon:"",bg:"#f3e8ff",fn:"activeCategory='الكل'; activeSubCategory='ساعات وإكسسوارات'; renderShop();"},{label:"إلكترونيات",icon:"",bg:"#d1fae5",fn:"handleCustomButton('cat:إلكترونيات')"},{label:"أطفال",icon:"",bg:"#ffedd5",fn:"handleCustomButton('cat:أطفال')"}].map((t=>`\n        <button type="button" data-td-click="execAiFn" data-td-arg="${window.__tdSafeEscape(t.fn)}" style="width:68px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">\n          <div style="width:60px; height:60px; border-radius:9999px; background:${t.bg}; border:2px solid #fff; box-shadow:0 4px 12px rgba(0,0,0,0.08); display:flex; align-items:center; justify-content:center; font-size:24px;">${t.icon}</div>\n          <span class="text-[11px] font-extrabold text-stone-800 line-clamp-1">${t.label}</span>\n        </button>\n      `)).join(""):t.innerHTML=[1,2,3,4,5].map((()=>'<div class="trendab-skel-circle-wrap"><div class="trendab-skel-circle"></div><div class="trendab-skel-line" style="width:44px;margin:4px auto 0;"></div></div>')).join(""))}getActiveHeroSlides=function(){const t=state.storeConfig||{},e=Array.isArray(t.heroSlides)?t.heroSlides.filter((t=>t&&t.image)):[];return e.length>=2?e:1===e.length?[e[0],PRO_HD_BANNERS[1],PRO_HD_BANNERS[2]]:PRO_HD_BANNERS};const _baseRenderShopV21=renderShop;renderShop=function(){_baseRenderShopV21(),renderCircularStoryCategories()},renderHeroSlides(),renderCircularStoryCategories();const ICON_3D_NEWEST="img/td-ph.svg",ICON_3D_WOMEN="img/td-ph.svg",ICON_3D_MEN="img/td-ph.svg",ICON_3D_TECH="img/td-ph.svg";["categoryChips","subCategoryChips","customButtonsStrip","flashDealsSection","categoriesGridSection"].forEach((t=>{const e=document.getElementById(t);e&&(e.style.display="none")})),window.openAllCatsModal=function(){const t=document.getElementById("allCatsModalBody");if(t){const e=["الكل","نسائي","رجالي","أطفال","إلكترونيات"],n=["بلوزات","بناطيل","بيجاما","فساتين","ساعات وإكسسوارات","منوعات"],o=Array.isArray(state.storeConfig?.customButtons)?state.storeConfig.customButtons.filter((t=>!(t.label||"").includes("عروض اليوم"))):[],r=e.map((t=>{const e="الكل"===t?state.products.length:state.products.filter((e=>("function"==typeof window.tdCatHit?window.tdCatHit(e,t):e.category===t||"إلكترونيات"===t&&(e.category||"").includes("إلكترونيات")))).length;return`<button type="button" data-td-click="selectCategoryCloseCats" data-td-arg="${window.__tdSafeEscape(t)}" class="p-3 rounded-2xl border text-right transition ${activeCategory!==t||wishlistFilterActive?"bg-stone-50 text-stone-800 border-stone-200":"theme-primary-bg bg-stone-900 text-white border-stone-900"}"><div class="text-xs font-extrabold">${_esc(t)}</div><div class="text-[10px] opacity-75">${e} منتج</div></button>`})).join(""),a=n.map((t=>`\n          <button type="button" data-td-click="selectSubCategoryCloseCats" data-td-arg="${window.__tdSafeEscape(t)}" class="px-3 py-1.5 rounded-xl text-xs font-bold border ${activeSubCategory===t?"theme-accent-bg bg-amber-600 text-white border-amber-600":"bg-white text-stone-700 border-stone-200"}">${_esc(t)}</button>\n        `)).join(""),i=o.length?`\n          <div class="space-y-2">\n            <div class="text-xs font-extrabold text-stone-500">أقسام وروابط سريعة</div>\n            <div class="flex flex-wrap gap-2">\n              ${o.map((t=>`<button type="button" data-td-click="closeCatsHandleCustom" data-td-arg="${window.__tdSafeEscape(t.action||"")}" style="background:${/^#[0-9a-f]{3,8}$/i.test(String(t.bg||""))?t.bg:"#fff"}; color:${/^#[0-9a-f]{3,8}$/i.test(String(t.color||""))?t.color:"#1c1917"};" class="px-3 py-1.5 rounded-xl border border-stone-200 text-xs font-bold">${_esc(t.label)}</button>`)).join("")}\n            </div>\n          </div>\n        `:"";t.innerHTML=`\n          <div class="space-y-2">\n            <div class="text-xs font-extrabold text-stone-500">الأقسام الرئيسية</div>\n            <div class="grid grid-cols-2 gap-2">${r}</div>\n          </div>\n          <div class="space-y-2">\n            <div class="text-xs font-extrabold text-stone-500">حسب النوع</div>\n            <div class="flex flex-wrap gap-2">${a}</div>\n          </div>\n          <div class="space-y-2">\n            <button type="button" data-td-click="toggleWishlistFilterCloseCats" class="w-full py-2.5 rounded-2xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-extrabold">المفضلة (${wishlistIds.size})</button>\n          </div>\n          ${i}\n        `}const e=document.getElementById("allCatsModal");e&&(e.style.display="flex")},window.closeAllCatsModal=function(){const t=document.getElementById("allCatsModal");t&&(t.style.display="none")},(renderCircularStoryCategories=function(){const t=document.getElementById("circularStoryRow");if(!t)return;const e=[{label:"وصل حديثاً",img:ICON_3D_NEWEST,fn:"handleCustomButton('newest')"},{label:"نسائي",img:ICON_3D_WOMEN,fn:"handleCustomButton('cat:نسائي')"},{label:"رجالي",img:ICON_3D_MEN,fn:"handleCustomButton('cat:رجالي')"},{label:"ساعات وتقنية",img:ICON_3D_TECH,fn:"handleCustomButton('cat:إلكترونيات')"}];t.innerHTML=e.map((t=>`\n        <button type="button" data-td-click="execAiFn" data-td-arg="${window.__tdSafeEscape(t.fn)}" style="width:72px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">\n          <img src="${_esc(window.__safeUrl(t.img))}" alt="${_esc(t.label)}" style="width:60px; height:60px; border-radius:9999px; object-fit:cover;object-position:center 20%; border:2px solid #fff; box-shadow:0 4px 12px rgba(0,0,0,0.08);" />\n          <span class="text-[11px] font-extrabold text-stone-800 line-clamp-1">${_esc(t.label)}</span>\n        </button>\n      `)).join("")+'\n        <button type="button" data-td-click="openAllCatsModal" style="width:72px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">\n          <div style="width:60px; height:60px; border-radius:9999px; background:#f3f4f6; border:2px solid #fff; box-shadow:0 4px 12px rgba(0,0,0,0.08); display:flex; align-items:center; justify-content:center;">\n            <svg width="24" height="24" viewBox="0 0 24 24" fill="#4b5573"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>\n          </div>\n          <span class="text-[11px] font-extrabold text-stone-800 line-clamp-1">عرض كل الفئات</span>\n        </button>\n      '})(),renderShop();const DEFAULT_DYNAMIC_CATS=["نسائي","رجالي","أطفال","ساعات وإلكترونيات"],DEFAULT_DYNAMIC_SUBS=["بلوزات","بناطيل","بيجاما","فساتين","ساعات وإكسسوارات","منوعات"];function applyFullVisualConfigV23(){const t=state.storeConfig||{};t.logoImage&&document.querySelectorAll('img[alt="TrendAB"]').forEach((e=>{e.src=t.logoImage})),void 0!==t.cardRadius&&""!==t.cardRadius&&(document.documentElement.style.setProperty("--card-radius",t.cardRadius),document.querySelectorAll("#productGrid > div, #singleHeroBannerBox").forEach((e=>{e.style.borderRadius=t.cardRadius,e.style.overflow="hidden"})),document.querySelectorAll("#productGrid > div img").forEach((e=>{e.style.borderRadius="0px"===t.cardRadius?"0px":""}))),"function"==typeof renderCircularStoryCategories&&renderCircularStoryCategories(),"function"==typeof renderHeroSlides&&renderHeroSlides()}const _baseApplyCfgV23=applyStoreConfig;applyStoreConfig=function(){_baseApplyCfgV23(),applyFullVisualConfigV23()};const _baseRenderShopV23=renderShop;renderShop=function(){_baseRenderShopV23();const t=document.getElementById("productGrid");t&&t.querySelectorAll('[onclick^="openProductModal"],[data-td-click="openProduct"]').forEach((t=>{const _pid=t.getAttribute("data-pid")||("openProduct"===t.getAttribute("data-td-click")?t.getAttribute("data-td-arg"):"")||((t.getAttribute("onclick")||"").match(/openProductModal\('([^']+)'\)/)||[])[1];if(!_pid)return;const n=state.products.find((t=>t.id===_pid));if(!n)return;const o=t.querySelector(".p-3 > div:first-child > div:first-child");o&&(o.textContent=n.brand?n.brand:n.category||"")})),applyFullVisualConfigV23()},renderCircularStoryCategories=function(){const t=document.getElementById("circularStoryRow");if(!t)return;const e=state.storeConfig||{},n=[{label:e.story1Label||"وصل حديثاً",img:e.story1Img||ICON_3D_NEWEST,fn:"handleCustomButton('newest')"},{label:e.story2Label||"نسائي",img:e.story2Img||ICON_3D_WOMEN,fn:"handleCustomButton('cat:نسائي')"},{label:e.story3Label||"رجالي",img:e.story3Img||ICON_3D_MEN,fn:"handleCustomButton('cat:رجالي')"},{label:e.story4Label||"ساعات وإلكترونيات",img:e.story4Img||ICON_3D_TECH,fn:"handleCustomButton('cat:إلكترونيات')"}];t.innerHTML=n.map((t=>`\n        <button type="button" data-td-click="execAiFn" data-td-arg="${window.__tdSafeEscape(t.fn)}" style="width:74px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">\n          <img src="${_esc(window.__safeUrl(t.img))}" alt="${_esc(t.label)}" style="width:60px; height:60px; border-radius:9999px; object-fit:cover;object-position:center 20%; border:2px solid #fff; box-shadow:0 4px 12px rgba(0,0,0,0.08);" />\n          <span class="text-[11px] font-extrabold text-stone-800 line-clamp-1">${_esc(t.label)}</span>\n        </button>\n      `)).join("")+'\n        <button type="button" data-td-click="openAllCatsModal" style="width:74px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">\n          <div style="width:60px; height:60px; border-radius:9999px; background:#f3f4f6; border:2px solid #fff; box-shadow:0 4px 12px rgba(0,0,0,0.08); display:flex; align-items:center; justify-content:center;">\n            <svg width="24" height="24" viewBox="0 0 24 24" fill="#4b5573"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>\n          </div>\n          <span class="text-[11px] font-extrabold text-stone-800 line-clamp-1">عرض كل الفئات</span>\n        </button>\n      '},window.openAllCatsModal=function(){const t=document.getElementById("allCatsModalBody");if(t){const e=state.storeConfig||{},n=["الكل",...Array.isArray(e.dynamicCategories)&&e.dynamicCategories.length?e.dynamicCategories:DEFAULT_DYNAMIC_CATS],o=Array.isArray(e.dynamicSubCategories)&&e.dynamicSubCategories.length?e.dynamicSubCategories:DEFAULT_DYNAMIC_SUBS,r=Array.isArray(e.customButtons)?e.customButtons.filter((t=>!(t.label||"").includes("عروض اليوم"))):[],a=n.map((t=>{const e="الكل"===t?state.products.length:state.products.filter((e=>("function"==typeof window.tdCatHit?window.tdCatHit(e,t):e.category===t||"إلكترونيات"===t&&(e.category||"").includes("إلكترونيات")))).length;return`<button type="button" data-td-click="selectCategoryCloseCats" data-td-arg="${window.__tdSafeEscape(t)}" class="p-3 rounded-2xl border text-right transition ${activeCategory!==t||wishlistFilterActive?"bg-stone-50 text-stone-800 border-stone-200":"theme-primary-bg bg-stone-900 text-white border-stone-900"}"><div class="text-xs font-extrabold">${_esc(t)}</div><div class="text-[10px] opacity-75">${e} منتج</div></button>`})).join(""),i=o.map((t=>`\n          <button type="button" data-td-click="selectSubCategoryCloseCats" data-td-arg="${window.__tdSafeEscape(t)}" class="px-3 py-1.5 rounded-xl text-xs font-bold border ${activeSubCategory===t?"theme-accent-bg bg-amber-600 text-white border-amber-600":"bg-white text-stone-700 border-stone-200"}">${_esc(t)}</button>\n        `)).join(""),d=r.length?`\n          <div class="space-y-2">\n            <div class="text-xs font-extrabold text-stone-500">أقسام وروابط سريعة</div>\n            <div class="flex flex-wrap gap-2">\n              ${r.map((t=>`<button type="button" data-td-click="closeCatsHandleCustom" data-td-arg="${window.__tdSafeEscape(t.action||"")}" style="background:${/^#[0-9a-f]{3,8}$/i.test(String(t.bg||""))?t.bg:"#fff"}; color:${/^#[0-9a-f]{3,8}$/i.test(String(t.color||""))?t.color:"#1c1917"};" class="px-3 py-1.5 rounded-xl border border-stone-200 text-xs font-bold">${_esc(t.label)}</button>`)).join("")}\n            </div>\n          </div>\n        `:"";t.innerHTML=`\n          <div class="space-y-2">\n            <div class="text-xs font-extrabold text-stone-500">الأقسام الرئيسية</div>\n            <div class="grid grid-cols-2 gap-2">${a}</div>\n          </div>\n          <div class="space-y-2">\n            <div class="text-xs font-extrabold text-stone-500">حسب النوع</div>\n            <div class="flex flex-wrap gap-2">${i}</div>\n          </div>\n          <div class="space-y-2">\n            <button type="button" data-td-click="toggleWishlistFilterCloseCats" class="w-full py-2.5 rounded-2xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-extrabold">المفضلة (${wishlistIds.size})</button>\n          </div>\n          ${d}\n        `}const e=document.getElementById("allCatsModal");e&&(e.style.display="flex")};const _baseOpenModalV23=openProductModal;openProductModal=function(t){_baseOpenModalV23(t);const e=state.products.find((e=>String(e.id)===String(t)));if(!e)return;try{window.tdInterest&&window.tdInterest.trackProd(e,3)}catch(t){}window.tdExtractSpecsLines=window.tdExtractSpecsLines||function(t){if(!t)return[];const e=t.specs||t.features||t.specifications||t.details||"";return Array.isArray(e)?e.map((t=>t&&"object"==typeof t?(t.k||t.key||t.name||t.label||"")+": "+(t.v||t.val||t.value||""):String(t||""))).map((t=>t.trim())).filter(Boolean):e&&"object"==typeof e?Object.entries(e).map((([t,e])=>`${t}: ${e}`)).filter((t=>t.trim().length>1)):String(e).split(/\n|\||•/).map((t=>t.trim())).filter(Boolean)};const n=document.getElementById("modalSpecsBox"),o=document.getElementById("modalSpecsList");if(n&&o){const t=window.tdExtractSpecsLines(e);t.length?(n.classList.remove("hidden"),o.innerHTML=t.map(((e,n)=>{const o=e.split(/[:：]/),r=n<t.length-1?"border-bottom:1px solid rgba(28,25,23,0.06);":"";return o.length>=2&&o[0].trim().length<=28?`<li class="td-spec-row" style="${r}"><span class="td-spec-k">${o[0].trim()}</span><span class="td-spec-v">${o.slice(1).join(":").trim()}</span></li>`:`<li style="display:flex;align-items:center;gap:8px;padding:7px 0;font-size:12px;color:#292524;font-weight:600;${r}"><span style="width:5px;height:5px;border-radius:1px;background:#b45309;transform:rotate(45deg);flex-shrink:0;"></span><span>${e}</span></li>`})).join("")):(n.classList.add("hidden"),o.innerHTML="")}},renderCircularStoryCategories(),renderShop(),applyFullVisualConfigV23(),window._currentAiBubblePrompt="اساعدك؟",window.triggerAiBubblePrompt=function(){const t=window._currentAiBubblePrompt||"اساعدك؟";window.openAiAssistModal&&window.openAiAssistModal(),"اساعدك؟"!==t&&setTimeout((()=>{window.askAiAssistant&&window.askAiAssistant(t)}),150)},function(){const t=["أساعدك؟","منتجات جديدة 🆕","التخفيضات","أرخص المنتجات"];let e=0;function n(){const n=document.getElementById("aiPromptBubble");if(!n||document.hidden)return;const o=t[e];e=(e+1)%t.length,window._currentAiBubblePrompt=o,n.textContent=o,n.style.opacity="1",n.style.pointerEvents="auto",n.style.transform="translateY(0)",setTimeout((()=>{n.style.opacity="0",n.style.pointerEvents="none",n.style.transform="translateY(6px)"}),5e3)}setTimeout(n,1600),setInterval(n,9e3)}();

window.tdNormAr=function(x){return String(x||"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/\s+/g," ").trim().toLowerCase()};

;window.closeOrderSuccessModal=function(){try{var m=document.getElementById("tdOrderSuccessModal");m&&m.classList.remove("td-open");document.body.classList.remove("td-succ-lock")}catch(_){}};
window.showOrderSuccessModal=function(E){
  try{
    var m=document.getElementById("tdOrderSuccessModal");
    if(!m||!E){showToast("تم تسجيل طلبك بنجاح!");switchTab("messages");return}
    var idEl=document.getElementById("tdSuccOrderId"),totEl=document.getElementById("tdSuccTotal"),waEl=document.getElementById("tdSuccWaBtn"),copyBtn=document.getElementById("tdSuccCopyBtn"),trackBtn=document.getElementById("tdSuccTrackBtn"),closeBtn=document.getElementById("tdSuccCloseBtn");
    var oid=String(E.id||"");
    if(idEl)idEl.textContent=oid;
    var _succItems=Array.isArray(E.items)?E.items:[],_hasG=!1,_hasL=!1,_succSyp=0;
    _succItems.forEach(function(it){var g=("function"==typeof tdIsGlobalCartItem)?tdIsGlobalCartItem(it):("global"===it.origin||!!it.isGlobal||!!it.imported);if(g)_hasG=!0;else _hasL=!0;var q=Math.max(1,Number(it.qty||1)),p=Number(it.priceUsd||0)*q;var rt=("function"==typeof tdResolveRate)?tdResolveRate(g):(g?155:156);_succSyp+=("function"==typeof tdRoundSyp)?tdRoundSyp(p*rt):Math.round(p*rt);});
    if(totEl){if(Number(E.totalSyp)>0){totEl.textContent=Number(E.totalSyp).toLocaleString("en-US")+" ل.س";}else if(_succItems.length&&_succSyp>0){totEl.textContent=_succSyp.toLocaleString("en-US")+" ل.س";}else{totEl.textContent=("function"==typeof formatSyp?formatSyp(E.totalUsd,_hasG&&!_hasL):String(E.totalUsd||""));}}
    var shipEl=document.getElementById("tdSuccShipNote");
    if(shipEl){if(_hasG&&!_hasL){shipEl.textContent="الشحن الداخلي غير مجاني — الطلبات العالمية تُشترى بالطلب من المصدر الخارجي، ونثبّت تفاصيل الشحن بدقة معك قبل تأكيد الطلب.";}else if(_hasG&&_hasL){shipEl.textContent="الشحن الداخلي غير مجاني: للمحلي 3–5 أيام عمل (يبدأ من 150–180 ل.س للطرود الصغيرة عند الاستلام من المكتب)، وللعالمي بالطلب من المصدر الخارجي — ونثبّت التفاصيل بدقة معك قبل تأكيد الطلب.";}else{shipEl.textContent="الشحن الداخلي غير مجاني: يبدأ عادةً من 150–180 ل.س للطرود الصغيرة عند الاستلام من المكتب (ويزيد بحسب الوزن والحجم أو التوصيل لباب البيت والمحافظة)، ونثبّته معك بدقة قبل تأكيد الطلب.";}}
    if(waEl){
      var waNum=("function"==typeof normalizeWhatsapp?normalizeWhatsapp(state.whatsappNumber):String(state.whatsappNumber||""));
      var shortMsg="مرحباً، أود الاستفسار عن طلبي رقم: "+oid;
      waEl.href="https://wa.me/"+waNum+"?text="+encodeURIComponent(shortMsg);
    }
    if(copyBtn)copyBtn.onclick=function(){
      try{
        if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(oid);
        copyBtn.textContent="تم النسخ ✓";
        setTimeout(function(){copyBtn.textContent="نسخ"},1600);
      }catch(_){showToast("رقم الطلب: "+oid)}
    };
    if(trackBtn)trackBtn.onclick=function(){window.closeOrderSuccessModal();if("function"==typeof switchTab)switchTab("messages")};
    if(closeBtn)closeBtn.onclick=function(){window.closeOrderSuccessModal();if("function"==typeof switchTab)switchTab("shop")};
    m.onclick=function(ev){if(ev.target===m)window.closeOrderSuccessModal()};
    m.classList.add("td-open");
    document.body.classList.add("td-succ-lock");try{document.body.classList.remove("td-co-open")}catch(_){}
    try{if(typeof window.tdPlayOrderTone==="function")window.tdPlayOrderTone()}catch(_){}showToast("تم تسجيل طلبك رقم "+oid+" بنجاح!");
  }catch(_){showToast("تم تسجيل طلبك بنجاح!");if("function"==typeof switchTab)switchTab("messages")}
};

;(function(){
  if(window.__tdV571Boot)return;window.__tdV571Boot=!0;
  function warmTs(){try{"function"==typeof tdRenderTurnstile&&tdRenderTurnstile()}catch(e){}}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(warmTs,900)});
  else setTimeout(warmTs,900);
  document.addEventListener("focusin",function(e){
    var id=e&&e.target&&e.target.id||"";
    if(id==="custName"||id==="custPhone"||id==="custAddress")warmTs();
  },{passive:!0});
  window.addEventListener("popstate",function(e){
    try{
      if(document.body.classList.contains("td-checkout-open"))return;
      var pm=document.getElementById("productModal");if(pm&&!pm.classList.contains("hidden"))return;
      var fsp=document.getElementById("tdFullSearchPage");if(fsp&&fsp.classList.contains("open"))return;
      var ac=document.getElementById("allCatsModal");if(ac&&ac.style.display==="flex")return;
      var target=(e&&e.state&&e.state.tdTab)||"shop";
      if(typeof activeTab!=="undefined"&&activeTab!==target&&typeof switchTab==="function"){
        switchTab(target,!0);
      }
    }catch(err){}
  });
})();
;window.__tdGetRealCart=function(){try{return Array.isArray(state.cart)?state.cart:[]}catch(_){return[]}};
window.__tdSetRealCart=function(arr){try{if(!Array.isArray(arr))return;window.__tdRestoringSync=!0;state.cart=arr;saveState();window.__tdRestoringSync=!1;"function"==typeof updateBadges&&updateBadges();"function"==typeof renderCart&&renderCart()}catch(_){window.__tdRestoringSync=!1}};
window.__tdGetRealWishlist=function(){try{return"undefined"!=typeof wishlistIds&&wishlistIds?Array.from(wishlistIds):[]}catch(_){return[]}};
window.__tdSetRealWishlist=function(arr){try{if(!Array.isArray(arr))return;var clean=Array.from(new Set(arr.map(String)));"undefined"!=typeof wishlistIds&&(wishlistIds=new Set(clean));try{localStorage.setItem("bushra_wishlist_v1",JSON.stringify(clean))}catch(_){}"function"==typeof updateBadges&&updateBadges();"function"==typeof renderShop&&renderShop()}catch(_){}};


/* ==== modules/core-02-catalog.js ==== */
/* TrendAB Storefront Module: modules/core-02-catalog.js (v503) */
!function(){"use strict";const t=("string"==typeof CLOUD_DB_URL?CLOUD_DB_URL:"").replace(/\/+$/,""),e=/[?&]preview=1/.test(location.search);if(e){const t=window.fetch.bind(window);window.fetch=function(e,n){const o=String(e);return"GET"!==(n&&n.method||"GET").toUpperCase()||/storeConfig|store_version|notifications|chats|messages/.test(o)?Promise.resolve(new Response("null",{status:200})):t(e,n)},document.documentElement.setAttribute("data-preview","1"),window.addEventListener("message",(t=>{const e=t.data;if(e&&"bushra-preview-config"===e.type&&"object"==typeof e.config)try{state.storeConfig=Object.assign({},state.storeConfig||{},e.config),applyStoreConfig(),"function"==typeof applyFullThemeFromCfg&&applyFullThemeFromCfg(state.storeConfig),"function"==typeof tdSyncAllDeliveryEtas&&tdSyncAllDeliveryEtas(),"function"==typeof syncHeaderLinks&&syncHeaderLinks(),window.__trendabWaitingCloud=!1,"function"==typeof renderShop&&renderShop()}catch(t){}}));try{parent.postMessage({type:"bushra-preview-ready"},"*")}catch(t){}}if(!e&&t&&"EventSource"in window){let e=null,n=0,o=!0;const r=()=>{try{e=new EventSource(t+"/store_version.json");const a=()=>{o?o=!1:"function"==typeof checkStoreVersionAndSync&&checkStoreVersionAndSync()};e.addEventListener("put",a),e.addEventListener("patch",a),e.onopen=()=>{n=0},e.onerror=()=>{try{e.close()}catch(t){}n=Math.min(n+1,6),setTimeout(r,1500*n*n)}}catch(t){}};r(),document.addEventListener("visibilitychange",(()=>{document.hidden||"function"!=typeof checkStoreVersionAndSync||checkStoreVersionAndSync()}))}const n=t=>{(t||document).querySelectorAll("img:not([data-lz])").forEach((t=>{t.setAttribute("data-lz","1"),t.decoding="async"}))};n(),new MutationObserver((t=>{t.some((t=>t.addedNodes.length))&&n()})).observe(document.body,{childList:!0,subtree:!0});const o=()=>{try{return JSON.parse(sessionStorage.getItem("bushra_ai_mem_v1")||"{}")}catch(t){return{}}};state.storeConfig&&state.storeConfig.brandName,window._aiUserMem=window._aiUserMem||{height:null,weight:null,size:null,lastProduct:null,waitingForMetrics:!1},new Set("بدي بديي شو هل في فيه عندكم عندك ممكن لو سمحت يا اخي كتير شي هاد هاي هيك عن على من الى الي يلي مع بس كمان لحالي وين كيف ليش".split(" ")),window.askAiAssistant,window.askAiAssistant=async function(t){const e=String(t||"").trim();if(!e)return;const n=state.storeConfig||{},r=function(t){var e=String(t||"").trim();if(!e)return"https://trendab-ai.trendab-store.workers.dev";try{var n=new URL(e,location.href);return"https:"!==n.protocol||"trendab-ai.trendab-store.workers.dev"!==n.hostname&&n.origin!==location.origin?"https://trendab-ai.trendab-store.workers.dev":n.href}catch(t){return"https://trendab-ai.trendab-store.workers.dev"}}(n.aiProxyUrl);if(!r){const t=t=>String(t||"").toLowerCase().replace(/[ً-ْـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي"),n=t(e),o=(state.products||[]).filter((t=>t&&!1!==t.inStock)),a=[...e.matchAll(/(\d+(?:\.\d+)?)/g)].map((t=>Number(t[1]))),i=(t,n)=>{aiHistory=aiHistory.filter((t=>!t.isThinking)),aiHistory.push({role:"user",text:e}),aiHistory.push({role:"bot",text:t,matched:(n||[]).slice(0,4),actions:[{label:"اسأل الإدارة مباشرة",fn:"window.closeAiAssistModal(); switchTab('chat');"},{label:"واتساب المتجر",fn:"window.open('https://wa.me/' + normalizeWhatsapp(state.whatsappNumber), '_blank', 'noopener');"}]}),renderAiChat()};if((/(طول|وزن|مقاس|قياس|سم|كغ|كيلو|عمر|سنه|سنين)/.test(n)||window._waitingSizeV53)&&a.length>=2){window._waitingSizeV53=!1;let t=a.find((t=>t>=115&&t<=225)),e=a.find((e=>e!==t&&e>=20&&e<=180));if(t||e||(t=Math.max(a[0],a[1]),e=Math.min(a[0],a[1])),t&&e){const n=Number(e)+(Number(t)>178?6:Number(t)<158?-4:0),r=n<56?"S":n<68?"M":n<80?"L":n<94?"XL":"XXL",a=o.filter((t=>(t.sizes||[]).some((t=>String(t).toUpperCase()===r)))).slice(0,4),d=t=>`• ${t.name}: ${tdIsGlobalProd(t)||"USD"===state.currency?formatUsd(getDiscountedUsd(t)):formatSyp(getDiscountedUsd(t))}`;return void i(` بناءً على طولك (${t} سم) ووزنك (${e} كغ)، المقاس الأنسب لك هو: ${r}\n`+(a.length?"قطع متوفرة بمقاس "+r+":\n"+a.map(d).join("\n"):""),a)}}if(/(عمر|طفل|بنت|ولد|سنين|سنه)/.test(n)&&1===a.length&&a[0]>=1&&a[0]<=15){window._waitingSizeV53=!1;const t=a[0],e=t<=2?"2Y":t<=4?"4Y":t<=6?"6Y":t<=8?"8Y":t<=10?"10Y":t<=12?"12Y":"14Y",n=o.filter((t=>(t.sizes||[]).some((t=>String(t).toUpperCase()===e))||(t.category||"").includes("أطفال"))).slice(0,4);return void i(` لعمر ${t} سنوات، المقاس الأنسب للأطفال هو: ${e}`,n)}if(/(يناسب مقاس|احسبلي مقاس|احسب مقاس|شو مقاسي|مقاسي المناسب)/.test(n)&&0===a.length)return window._waitingSizeV53=!0,void i("أكيد! اكتب لي طولك (سم) ووزنك (كغ) — مثال: طولي 164 ووزني 60 — وبحسب لك المقاس الأنسب فوراً، أو اكتب عمر الطفل (2 إلى 14 سنة)",[]);const d=t=>`• ${t.name}: ${tdIsGlobalProd(t)?formatUsd(getDiscountedUsd(t)):formatSyp(getDiscountedUsd(t))}${Number(t.discount||0)>0?" — خصم "+t.discount+"%":""}`,s=e=>t([e.name,e.category,e.subCategory,e.desc,e.brand,(e.colors||[]).join(" "),e.specs].join(" "));if(/(تقترح|اقتراح|ترشح|انصح|محتار|افضل شي)/.test(n)){window._waitingSizeV53=!1;const t=[...o].sort(((t,e)=>Number(e.discount||0)-Number(t.discount||0))).slice(0,4);if(t.length)return void i("أكيد! هي أبرز ترشيحاتي لك من تشكيلة المتجر الحالية:\n"+t.map(d).join("\n")+"\n\nبتحب نرشّح لك شي نسائي ولا رجالي، أو ضمن ميزانية معينة؟",t)}if(/^(منتج|منتجات|بضاع|اغراض|كلشي|كل شي)$/.test(n)||/(شو عندك|شو بتبيع|عرض المنتجات|كل المنتجات|شو في بالمتجر)/.test(n)){const t=[...new Set(o.map((t=>t.category)).filter(Boolean))].join("، "),e=o.slice(0,4);return void i(`عنا حالياً ${o.length} منتجات متوفرة (${t||"أزياء ومنوعات"}). هي أبرزها:\n`+e.map(d).join("\n")+"\n\nقلي شو نوع القطعة أو الميزانية اللي ببالك وبساعدك فوراً!",e)}if(/(ملابس|ازياء|ثياب|تياب|لبس|نسائي|رجالي|اطفال|فستان|فساتين|بلوز|جاكيت|بنطلون|بناطيل|بيجاما|هودي|بليزر|طقم)/.test(n)){let t=o,e="الملابس والأزياء";if(/(نسائي|بنات|فستان|فساتين)/.test(n)?(t=o.filter((t=>/نسائي|فستان/.test(s(t)))),e="الأزياء النسائية"):/(رجالي|شباب|بليزر)/.test(n)?(t=o.filter((t=>/رجالي|بليزر|هودي/.test(s(t)))),e="الأزياء الرجالية"):/(اطفال|طفل|اولاد)/.test(n)?(t=o.filter((t=>/اطفال/.test(s(t)))),e="ملابس الأطفال"):t=o.filter((t=>/(نسائي|رجالي|اطفال|بلوز|فستان|جاكيت|بنطلون|بيجاما|هودي|بليزر|ملابس)/.test(s(t)))),t.length){const n=t.slice(0,4);i(`أهلاً بك! هي أجمل قطع ${e} المتوفرة حالياً:\n`+n.map(d).join("\n")+"\n\nبدك مقاس معين أو سعر محدد، ولا تحب تشوف خيارات تانية؟",n)}else{const t=o.slice(0,3);i(`حالياً ما في قطع مضافة بقسم ${e} تحديداً، بس هي أقرب الخيارات المتوفرة عنا هلق:\n`+t.map(d).join("\n")+"\n\nفيك كمان تتواصل مع الإدارة مباشرة للطلبات الخاصة!",t)}return}const c=[{re:/(ساع|الكترون|سماع|موبايل|جوال|شاحن)/,label:"الساعات والإلكترونيات",kws:["ساع","الكترون","سماع","موبايل","شاحن"]},{re:/(حقيب|شنط|احذي|حذاء|سنيكرز|بوط|شوز)/,label:"الأحذية والحقائب",kws:["حقيب","شنط","حذاء","احذي","سنيكرز"]},{re:/(عطر|عطور|تجميل|مكياج|بشره|كريم)/,label:"العطور والتجميل",kws:["عطر","تجميل","مكياج","بشره"]},{re:/(منزل|مطبخ|ديكور|بيت)/,label:"المنزل والمطبخ",kws:["منزل","مطبخ","ديكور"]}];for(const t of c)if(t.re.test(n)){const e=o.filter((e=>t.kws.some((t=>s(e).includes(t)))));if(e.length){const n=e.slice(0,4);i(`أكيد، هي القطع المتوفرة من قسم ${t.label}:\n`+n.map(d).join("\n")+"\n\nخبرني إذا بدك تفاصيل أكتر عن أي قطعة منها!",n)}else{const e=o.slice(0,3);i(`بصراحة، ما في منتجات مضافة حالياً بقسم ${t.label}، لكن ممكن تتواصل مع الإدارة مباشرة لتأمين طلبك، أو تشوف أبرز المتوفر عنا هلق:\n`+e.map(d).join("\n"),e)}return}if(!r&&/(كيف الدفع|طرق الدفع|طريقة الدفع|شلون الدفع|اشلون الدفع|كيف ادفع|شلون ادفع|كيف اشتري|شلون اشتري|شام كاش|عند الاستلام|الدفع|دفع|الشراء|شراء)/.test(n)&&!/(سعر|بكم|قديش|توصيل|شحن)/.test(n))return aiHistory=aiHistory.filter((t=>!t.isThinking)),aiHistory.push({role:"user",text:e}),aiHistory.push({role:"bot",text:"الدفع عنا آمن ومرن وتفاصيله بتتأكد مع الإدارة، تواصل معهم من هون.",matched:[],actions:[{label:"دردشة المتجر",fn:"window.closeAiAssistModal(); switchTab('messages');"},{label:"واتساب المتجر",fn:"window.open('https://wa.me/' + normalizeWhatsapp(state.whatsappNumber), '_blank', 'noopener,noreferrer');"},{label:"صفحة فيسبوك",fn:"window.open(state.facebookUrl || 'https://facebook.com', '_blank', 'noopener,noreferrer');"}]}),void renderAiChat();if(/(استبدال|تبديل|ترجيع|ارجاع|كفال|ضمان|اصلي|جود)/.test(n))return void i("بكل سرور! خاماتنا منتقاة بعناية ونلتزم بتسليم القطعة المطابقة للموديل والمقاس المثبّت. لأي استفسار قبل تثبيت طلبك، تواصل مباشرة مع الإدارة عبر الدردشة أو واتساب المتجر وبنرتبلك كل شي فوراً.",[])}if(r){aiHistory=aiHistory.filter((t=>!t.isThinking)),aiHistory.push({role:"user",text:e}),aiHistory.push({role:"bot",isThinking:!0}),renderAiChat();try{const t=normAr(e).split(/\s+/).filter((t=>t.length>=2)).map((t=>t.replace(/^ال/,""))),a=(state.products||[]).filter((t=>t&&!1!==t.inStock)).map(((e,n)=>{const o=normAr(`${e.name||""} ${e.category||""} ${e.subCategory||""} ${e.brand||""} ${e.desc||""}`);let r=0;return t.forEach((t=>{o.includes(t)&&(r+=2)})),{p:e,s:r,i:n}})).sort(((t,e)=>e.s-t.s||t.i-e.i)).map((t=>t.p)).slice(0,22).map((t=>({id:t.id,name:t.name,category:t.category,sub:t.subCategory,priceUsd:Number(getDiscountedUsd(t).toFixed(2)),discount:t.discount||0,sizes:t.sizes||[],colors:t.colors||[],origin:t.origin||"local",brand:t.brand||""}))),i=aiHistory.filter((t=>!t.isThinking&&t.text)).slice(-7,-1).map((t=>({role:"user"===t.role?"user":"model",text:t.text}))),d=new AbortController,s=setTimeout((()=>d.abort()),28e3);let c=null;if(r&&!1!==navigator.onLine){const t=JSON.stringify({message:e,history:i,catalog:a,brand:n.brandName||"TrendAB",rate:state.exchangeRate,currency:state.currency,deliveryText:tdGetLiveDeliveryEta(),govEta:n.proCfg&&n.proCfg.govEta||n.proSettings&&n.proSettings.govEtas||{},memory:o()});for(let e=0;e<2&&!c;e++){try{const e=await fetch(r,{method:"POST",headers:{"Content-Type":"application/json"},signal:d.signal,body:t});(e.ok?c=await e.json():window._lastAiDiag="HTTP "+e.status)}catch(t){if(d.signal.aborted)break}c||0!==e||d.signal.aborted||await new Promise((t=>setTimeout(t,350)))}}if(clearTimeout(s),!c||!c.reply)throw new Error("gemini_unavailable");const l=(Array.isArray(c.productIds)?c.productIds:[]).map((t=>(state.products||[]).find((e=>String(e.id)===String(t))))).filter(Boolean).slice(0,4);aiHistory=aiHistory.filter((t=>!t.isThinking));const u=String(c.reply||"خبرني شو عبالك اليوم وبفرجيك أحلى القطع عنا!").slice(0,1500),p=/(ادار|إدار|تواصل|دردش|واتس|فيس|شام كاش|عند الاستلام|دفع|اشتري|طلب|عالمي|توصاي|شي ان|شي إن|shein|علي اكسبريس|aliexpress|امازون|أمازون|amazon|نون|noon|ترينديول|trendyol|زارا|zara|رابط|http|جمرك|تسعير)/i.test(e+" "+u);window._lastAiUserQuery=e;const f=p?[{label:"دردشة المتجر",fn:"window.closeAiAssistModal(); switchTab('messages'); setTimeout(()=>{ const ci=document.getElementById('chatInput'); if(ci && window._lastAiUserQuery && !ci.value){ ci.value='طلب/استفسار: ' + window._lastAiUserQuery; ci.focus(); } }, 180);"},{label:"واتساب المتجر",fn:"window.open('https://wa.me/' + normalizeWhatsapp(state.whatsappNumber) + (window._lastAiUserQuery ? ('?text=' + encodeURIComponent('مرحباً، بخصوص طلبي في TrendAB: ' + window._lastAiUserQuery)) : ''), '_blank', 'noopener,noreferrer');"},{label:"صفحة فيسبوك",fn:"window.open(state.facebookUrl || 'https://facebook.com', '_blank', 'noopener,noreferrer');"}]:[];return aiHistory.push({role:"bot",text:u,products:l,actions:f}),l.length&&(window._lastAiProducts=l),void renderAiChat()}catch(t){window._lastAiDiag=t&&t.message?t.message:String(t),aiHistory=aiHistory.filter((t=>!t.isThinking))}}const _fbNorm=s=>String(s||"").toLowerCase().replace(/[\u064B-\u0652\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي"),_fq=_fbNorm(e),_fStock=(state.products||[]).filter(p=>p&&!1!==p.inStock),_fActs=[{label:"دردشة المتجر",fn:"window.closeAiAssistModal(); switchTab('messages');"},{label:"واتساب المتجر",fn:"window.open('https://wa.me/' + normalizeWhatsapp(state.whatsappNumber), '_blank', 'noopener,noreferrer');"}];let _fTxt="",_fProds=[];if(/^(مرحبا|مرحباً|اهلا|أهلا|هلا|هاي|السلام|سلام|صباح|مساء|كيفك|شو الاخبار|hello|hi|hey)/.test(_fq)){_fTxt="أهلاً بك في TrendAB! أنا تريند، رفيقك بالتسوق.\nاسألني عن أي قطعة، مقاس، تخفيضات، مدة التوصيل، أو خيارات الدفع وبساعدك فوراً.";_fProds=_fStock.slice(0,3)}else if(/(توصيل|شحن|كم يوم|مدة|متى يوصل|محافظ)/.test(_fq)){_fTxt="مدة التوصيل داخل سوريا هي 3–5 أيام عمل للمنتجات المحلية الجاهزة للشحن، وبالنسبة للمنتجات العالمية فالشحن دولي بالطلب وتحتاج مدة أطول من المحلي بدون مدة ثابتة.\nبتحب تشوف القطع المحلية الجاهزة؟";_fProds=_fStock.filter(p=>!tdIsGlobalProd(p)).slice(0,3)}else if(/(دفع|شام كاش|تحويل|طريقة الدفع|كيف ادفع|شلون ادفع|كيف اشتري)/.test(_fq)){_fTxt="خيارات الدفع المحلية المتاحة تتم بالتنسيق عبر التحويل المحلي (مثل شام كاش) من خلال واتساب أو دردشة المتجر.\nوللمنتجات العالمية يتوفر الدفع الفوري عبر شام كاش."}else if(/(تخفيض|خصم|عرض|عروض|رخيص|ارخص|أرخص|سعر مناسب)/.test(_fq)){_fProds=[..._fStock].filter(p=>Number(p.discount||0)>0).sort((a,b)=>Number(b.discount||0)-Number(a.discount||0)).slice(0,4);if(!_fProds.length)_fProds=[..._fStock].sort((a,b)=>getDiscountedUsd(a)-getDiscountedUsd(b)).slice(0,4);_fTxt="هي أبرز العروض والقطع الأفضل سعراً المتوفرة حالياً في TrendAB:"}else if(/(تقترح|اقتراح|ترشح|انصح|افضل|أفضل|شو عندك|شو في|منتجات)/.test(_fq)){_fProds=[..._fStock].sort((a,b)=>Number(b.discount||0)-Number(a.discount||0)).slice(0,4);_fTxt="هي أبرز ترشيحاتي لك من تشكيلة TrendAB الحالية:"}else{const _toks=_fq.split(/\s+/).filter(w=>w.length>=2).map(w=>w.replace(/^ال/,""));_fProds=_fStock.map(p=>{const h=_fbNorm([p.name,p.category,p.subCategory,p.brand,p.desc].join(" "));let sc=0;_toks.forEach(w=>{if(h.includes(w))sc+=2});return{p,sc}}).filter(x=>x.sc>0).sort((a,b)=>b.sc-a.sc).map(x=>x.p).slice(0,4);_fTxt=_fProds.length?"هي أقرب الخيارات المتوفرة لطلبك حالياً:":"أهلاً بك! لم أتمكن من الوصول للخادم الذكي حالياً، لكن يمكنك البحث عن أي قطعة أو تصفية العروض والتواصل معنا مباشرة عبر دردشة المتجر أو واتساب وسنخدمك فوراً"}return aiHistory=aiHistory.filter((t=>!t.isThinking)),aiHistory.push({role:"bot",text:_fTxt,products:_fProds,actions:_fActs}),void renderAiChat()};const r=document.createElement("style");r.textContent="[data-preview] #floatingAiWrap, [data-preview] #openAiAssistBtn, [data-preview] .floating-wa-btn { position: fixed !important; bottom: 58px !important; left: 10px !important; z-index: 45; width: 46px; height: 46px; border-radius: 50%; background: linear-gradient(135deg,#25D366,#16a34a); color: #fff; display: inline-flex; align-items: center; justify-content: center; box-shadow: 0 6px 16px rgba(22,163,74,0.34); border: 2px solid rgba(255,255,255,0.88); transition: transform .2s ease; }",document.head.appendChild(r)}(),function(){"use strict";const t=t=>document.getElementById(t),e=/[?&]preview=1/.test(location.search),n=/[\u{1F300}-\u{1FAFF}-]+\s*/gu,o=t=>String(null==t?"":t).replace(n,"").trim(),r=t=>String(null==t?"":t).replace(/[&<>"']/g,(t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]))),a=(t,e)=>`<svg width="${e||18}" height="${e||18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`,i={heart:'<path d="M19 14c1.5-1.5 3-3.200 3-5.500A5.500 5.500 0 0 0 16.500 3c-1.800 0-3 .5-4.500 2-1.500-1.500-2.700-2-4.500-2A5.500 5.500 0 0 0 2 8.500c0 2.300 1.500 4 3 5.500l7 7Z"/>',bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M12 10v6M9 13h6"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',truck:'<path d="M10 17h4V5H2v12h3"/><path d="M14 8h4l4 4v5h-3"/><circle cx="7.500" cy="17.500" r="2.500"/><circle cx="17.500" cy="17.500" r="2.500"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.300-4.300"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z"/>',store:'<path d="m2 7 1.500-4h17L22 7"/><path d="M4 7v13h16V7"/><path d="M2 7a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>'},d=document.createElement("style");d.textContent="\n        body { -webkit-font-smoothing:antialiased; }\n        header.sticky { background:rgba(255,255,255,.92) !important; backdrop-filter:saturate(180%) blur(14px); -webkit-backdrop-filter:saturate(180%) blur(14px); padding-bottom:.6rem !important; }\n        .hdr-search { position:relative; max-width:64rem; margin:.6rem auto 0; }\n        .hdr-search svg { position:absolute; right:14px; top:50%; transform:translateY(-50%); color:#78716c; pointer-events:none; }\n        .hdr-search input { width:100%; background:#f3f2f0 !important; border:1px solid transparent !important; border-radius:14px !important; padding:.72rem 2.7rem .72rem 1rem !important; font-size:.85rem; transition:all .2s; }\n        .hdr-search input:focus { background:#fff !important; border-color:var(--brand-accent,#0d9488) !important; box-shadow:0 0 0 4px rgba(15, 118, 110, 0.16) !important; box-shadow:0 0 0 4px color-mix(in srgb, var(--brand-accent,#0d9488) 16%, transparent) !important; outline:none; }\n        #hdrWish { position:relative; width:2.25rem; height:2.25rem; border-radius:999px; background:#f5f5f4; border:1px solid #e7e5e4; display:flex; align-items:center; justify-content:center; color:#44403c; }\n        #hdrWish.on { color:#e11d48; background:#fff1f2; border-color:#fecdd3; } #hdrWish.on svg { fill:currentColor; }\n        #hdrWish i { position:absolute; top:-3px; left:-3px; min-width:16px; height:16px; border-radius:8px; background:#e11d48; color:#fff; font:800 10px/16px inherit; text-align:center; font-style:normal; padding:0 3px; }\n        /* footer social buttons visible */\n        .v41-delivery { display:flex; align-items:center; justify-content:space-between; gap:8px; background:#fff; border:1px solid #ece9e6; border-radius:14px; padding:.55rem .8rem; font-size:.75rem; }\n        .v41-delivery svg { color:var(--brand-accent,#0d9488); flex:none; }\n        /* hero (92222.jpg edge-to-edge peek + translate3d smooth scale) */\n        .hero16x7 { position:relative; width:calc(100% + 2rem); margin-inline:-1rem; overflow:hidden; background:transparent; padding:4px 0 6px; }\n        .hero16x7 #heroSlidesTrack { display:flex; align-items:center; gap:10px; will-change:transform; touch-action:pan-y; user-select:none; -webkit-user-select:none; }\n        .hero16x7 .hs { flex:0 0 80%; width:80%; aspect-ratio:16/7.2; border-radius:var(--card-radius,1.15rem); overflow:hidden; position:relative; cursor:pointer; background:#1c1917; box-shadow:0 10px 26px -12px rgba(28,25,23,.35); transform:scale(0.92); opacity:0.80; transition:transform .38s cubic-bezier(.22,1,.36,1), opacity .38s ease; -webkit-tap-highlight-color:transparent; }\n        .hero16x7 .hs.is-active, .hero16x7.single-slide .hs { transform:scale(1); opacity:1; }\n        .hero16x7.single-slide .hs { flex:0 0 calc(100% - 1.75rem); width:calc(100% - 1.75rem); margin-inline:auto; }\n        @media (min-width:640px) { .hero16x7 { width:100%; margin-inline:0; } .hero16x7 .hs { flex:0 0 84%; width:84%; aspect-ratio:16/6.4; } .hero16x7.single-slide .hs { flex:0 0 100%; width:100%; } }\n        #heroSlidesDots.hero-dots { position:static !important; display:flex; justify-content:center; gap:6px; margin-top:.55rem; }\n        #heroSlidesDots.hero-dots i { width:7px; height:7px; border-radius:99px; background:#d6d3d1; transition:all .3s; display:block; }\n        #heroSlidesDots.hero-dots i.on { width:22px; background:var(--brand-primary,#0f766e); }\n        /* product cards */\n        #productGrid { gap:.75rem !important; }\n        .pc { position:relative; background:#fff; border:1px solid rgba(28,25,23,.07); border-radius:var(--card-radius,1rem); overflow:hidden; display:flex; flex-direction:column; cursor:pointer; transition:transform .3s cubic-bezier(.2,.8,.2,1), box-shadow .3s; box-shadow:0 4px 18px rgba(28,25,23,.045); }\n        .pc:active { transform:scale(.985); }\n        @media (hover:hover) { .pc:hover { transform:translateY(-4px); box-shadow:0 16px 34px -16px rgba(28,25,23,.3); } .pc:hover .pc-img img { transform:scale(1.05); } }\n        .pc-img { position:relative; width:100%; height:215px; background:#f5f3f0; overflow:hidden; flex:none; } #productGrid .aspect-[3/4] { position:relative !important; width:100% !important; height:0 !important; padding-bottom:125% !important; overflow:hidden !important; flex:none !important; } #productGrid .aspect-[3/4] img { position:absolute !important; inset:0 !important; width:100% !important; height:100% !important; object-fit:cover !important; display:block !important; }\n        .pc-img img { width:100%; height:100%; object-fit:cover;object-position:center 20%; transition:transform .6s cubic-bezier(.2,.8,.2,1); }\n        .pc-img.out img { opacity:.5; filter:grayscale(.6); }\n        .pc-disc { position:absolute; top:8px; right:8px; background:#e11d48; color:#fff; font-size:10.5px; font-weight:900; padding:3px 8px; border-radius:8px; }\n        .pc-heart { position:absolute; top:8px; left:8px; width:30px; height:30px; border-radius:99px; background:rgba(15,23,42,.52); border:1px solid rgba(255,255,255,.24); display:flex; align-items:center; justify-content:center; color:#ffffff; box-shadow:0 2px 8px rgba(0,0,0,.18); }\n        .pc-heart.on { background:rgba(255,255,255,.94); color:#e11d48; border-color:rgba(225,29,72,.28); } .pc-heart.on svg { fill:#e11d48; stroke:#e11d48; }\n        .pc-out { position:absolute; inset:auto 0 0 0; background:rgba(28,25,23,.82); color:#fff; font-size:11px; font-weight:800; text-align:center; padding:6px; }\n        .pc-body { padding:.65rem .7rem .75rem; display:flex; flex-direction:column; gap:.25rem; flex:1; position:relative; }\n        .pc-meta { display:flex; align-items:center; gap:5px; font-size:10.5px; color:#78716c; font-weight:700; }\n        .pc-meta .or { display:inline-flex; align-items:center; gap:3px; color:#0f766e; } .pc-meta .or.g { color:#1d4ed8; }\n        .pc-body h3 { font-size:.8rem; font-weight:800; color:#1c1917; line-height:1.45; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; min-height:2.3em; }\n        .pc-price { display:flex; align-items:flex-end; justify-content:space-between; gap:6px; margin-top:auto; padding-top:.25rem; }\n        .pc-price b { font-size:.95rem; font-weight:900; color:#1c1917; white-space:nowrap; display:inline-block; } .pc-price s { font-size:12px; font-weight:700; color:#78716c; margin-right:5px; white-space:nowrap; display:inline-block; text-decoration-thickness:1.5px; }\n        .pc-price small { display:block; font-size:10.5px; color:#78716c; font-weight:700; }\n        .pc-add { flex:none; width:36px; height:36px; border-radius:12px; background:var(--brand-primary,#1c1917); color:#fff; display:flex; align-items:center; justify-content:center; transition:transform .2s; }\n        .pc-add:active { transform:scale(.9); } .pc-add:disabled { opacity:.35; }\n        /* filter bar */\n        #activeFilterBar { display:flex; flex-wrap:wrap; gap:6px; align-items:center; }\n        #activeFilterBar:empty { display:none; }\n        #activeFilterBar button { display:inline-flex; align-items:center; gap:5px; background:#f0fdfa; background:color-mix(in srgb, var(--brand-accent,#0d9488) 12%, #fff); color:var(--brand-primary,#1c1917); border:1px solid #99f6e4; border:1px solid color-mix(in srgb, var(--brand-accent,#0d9488) 35%, #fff); padding:5px 10px; border-radius:999px; font-size:11.5px; font-weight:800; }\n        #activeFilterBar .clr { background:#fff; border-color:#e7e5e4; color:#78716c; }\n        /* categories strip labels */\n        #circularStoryRow > * { flex:0 0 auto; }\n        #circularStoryRow span, #circularStoryRow p, #circularStoryRow div:last-child { white-space:normal; line-height:1.25; }\n        .hero16x7 button { display:none !important; }\n        #featuredCarouselSection { display:none !important; }\n        #circularStoryRow span { -webkit-line-clamp:2 !important; line-height:1.3; min-height:2.6em; }\n        .v41-delivery > div { display:flex; align-items:center; gap:6px; }\n        .v41-delivery > div > span { display:inline-flex; align-items:center; gap:5px; white-space:nowrap; }\n        .v41-foot { display:flex; justify-content:center; gap:10px; padding:1.4rem 0 .4rem; }\n        .v41-foot a { display:inline-flex !important; align-items:center; gap:6px; padding:.55rem 1rem; border-radius:12px; font-size:12px; font-weight:800; }\n        @media (prefers-reduced-motion: reduce) { * { transition:none !important; animation:none !important; } }\n      ",document.head.appendChild(d);let s="",c=null,l=null,u=null,p=1,f=!1,m=0,g=0,h=!1;function w(e,n,o,r){if(!e||!n)return;p=o;const a=function(t,e,n){if(!t||!e||!e.children.length)return 0;const o=t.clientWidth||window.innerWidth||360,r=f?o>=640?.84:.8:o>=640?1:.92,a=Math.round(o*r);return Array.prototype.forEach.call(e.children,(t=>{t.style.flex="0 0 "+a+"px",t.style.width=a+"px"})),(o-a)/2-n*(a+10)}(e,n,o);g=a,n.style.transition=r?"transform .42s cubic-bezier(.22,1,.36,1)":"none",n.style.transform="translate3d("+a+"px, 0, 0)",Array.prototype.forEach.call(n.children,((t,e)=>t.classList.toggle("is-active",e===o)));const i=t("heroSlidesDots");if(i&&m>1){const t=((o-1)%m+m)%m;i.querySelectorAll("i").forEach(((e,n)=>e.classList.toggle("on",n===t)))}}function y(e,n=!1){const o=t("heroSlidesBar"),r=t("heroSlidesTrack");if(!o||!r||!r.children.length)return;const a=r.children.length;let i=n?e:f?e+1:e;i=Math.max(0,Math.min(a-1,i)),w(o,r,i,!0),clearTimeout(u),f&&(u=setTimeout((()=>{0===p?w(o,r,m,!1):p===m+1&&w(o,r,1,!1)}),430))}window.goHeroSlide=y,renderHeroSlides=function(){const n=t("heroSlidesBar"),a=t("heroSlidesTrack"),i=t("heroSlidesDots");if(!n||!a||!i)return;const d=getActiveHeroSlides(),b=t("singleHeroBannerBox");b&&b.classList.add("hidden"),n.classList.remove("hidden");if(!d.length){a.innerHTML='<div class="hs-skel"></div>';i.innerHTML="";s="";return;}const v=JSON.stringify(d.map((t=>[(t.image||"").length,(t.image||"").slice(-30),t.badge,t.title,t.sub,t.action])));if(v===s)return;s=v,m=d.length,f=d.length>1,n.removeAttribute("style"),n.setAttribute("dir","ltr"),n.className="hero16x7"+(f?"":" single-slide"),a.removeAttribute("style"),a.className="",a.setAttribute("dir","ltr");const x=f?[d[d.length-1],...d,d[0]]:d;a.innerHTML=x.map(((t,e)=>{const n=o(t.badge),a=o(t.title),i=o(t.sub);return`<div class="hs${!f&&0===e||f&&1===e?" is-active":""}" dir="rtl" data-action="${r(t.action||"all")}"><img src="${t.image}" alt="${r(a||"عرض")}" draggable="false" decoding="async" ${e<=1?'fetchpriority="high"':""}>${n||a||i?`<div class="hs-ov">${n?`<b>${r(n)}</b>`:""}${a?`<h2>${r(a)}</h2>`:""}${i?`<p>${r(i)}</p>`:""}</div>`:""}</div>`})).join(""),i.parentElement===n&&n.after(i),i.className="hero-dots",i.removeAttribute("style"),i.innerHTML=f?d.map(((t,e)=>`<i data-d="${e}" class="${0===e?"on":""}"></i>`)).join(""):"",w(n,a,f?1:0,!1),requestAnimationFrame((()=>w(n,a,f?1:0,!1))),setTimeout((()=>w(n,a,p,!1)),80);let S=!1,C=0,_=0,A=0,k=0,E="";const B=()=>{clearInterval(c),f&&!e&&(c=setInterval((()=>{S||document.hidden||y(p+1,!0)}),6e3))},I=()=>{clearInterval(c),clearTimeout(l),f&&!e&&(l=setTimeout((()=>{S||B()}),6e3))},M=(t,e)=>{f&&(clearInterval(c),clearTimeout(l),clearTimeout(u),0===p?w(n,a,m,!1):p===m+1&&w(n,a,1,!1),S=!0,C=t,_=e,k=0,E="",h=!1,A=g,a.style.transition="none")},T=(t,e,n)=>{if(!S)return;const o=t-C,r=e-_;E||(Math.abs(o)>6||Math.abs(r)>6)&&(E=Math.abs(o)>=Math.abs(r)?"x":"y"),"y"!==E&&"x"===E&&(h=!0,k=o,n&&n.cancelable&&n.preventDefault(),a.style.transform="translate3d("+(A+o)+"px, 0, 0)")},L=()=>{S&&(S=!1,"x"===E&&y(k<-32?p+1:k>32?p-1:p,!0),I())};a.ontouchstart=t=>{t.touches&&t.touches[0]&&M(t.touches[0].clientX,t.touches[0].clientY)},a.ontouchmove=t=>{t.touches&&t.touches[0]&&T(t.touches[0].clientX,t.touches[0].clientY,t)},a.ontouchend=L,a.ontouchcancel=L,a.onmousedown=t=>{0===t.button&&M(t.clientX,t.clientY)},window.addEventListener("mousemove",(t=>{S&&T(t.clientX,t.clientY,t)})),window.addEventListener("mouseup",(()=>{S&&L()})),a.onclick=t=>{if(h)return void(h=!1);const e=t.target.closest(".hs");e&&handleCustomButton(e.getAttribute("data-action")||"all")},i.onclick=t=>{const e=t.target.closest("[data-d]");e&&(I(),y(Number(e.dataset.d),!1))},window._heroResizeBound||(window._heroResizeBound=!0,window.addEventListener("resize",(()=>{const e=t("heroSlidesBar"),n=t("heroSlidesTrack");e&&n&&n.children.length&&w(e,n,p,!1)}))),clearInterval(c),clearTimeout(l),f&&!e&&B()},window.v41Add=function(t){const e=(state.products||[]).find((e=>String(e.id)===String(t)));if(e){if((e.sizes||[]).length>1)return openProductModal(t),void("function"==typeof showToast&&showToast("اختر المقاس لإضافته للسلة"));addToCart(e,(e.sizes||[])[0]||""),"function"==typeof showToast&&showToast("تمت الإضافة للسلة")}};const b=renderShop;renderShop=function(){const e=b.apply(this,arguments);try{document.querySelectorAll('#productGrid > div[onclick*="openProductModal"], #productGrid > div[data-td-click="openProduct"]').forEach((t=>{const _pid=t.getAttribute("data-pid")||("openProduct"===t.getAttribute("data-td-click")?t.getAttribute("data-td-arg"):"")||(/openProductModal\('([^']+)'\)/.exec(t.getAttribute("onclick")||"")||[])[1];if(!_pid)return;const n=(state.products||[]).find((t=>String(t.id)===String(_pid)));if(!n)return;const d=document.createElement("template");d.innerHTML=function(t){const e=!1===t.inStock,n=Number(t.discount||0),d=getDiscountedUsd(t),s=wishlistIds.has(t.id),c=getDisplayPrice(d,t),l=c.primary,u=c.secondary||"",p="global"===t.origin,f=o(window.tdFormatCatSub(t)||t.brand||""),m=n>0?`<s>${"USD"===state.currency||tdIsGlobalProd(t)?formatUsd(t.priceUsd):formatSyp(t.priceUsd)}</s>`:"";return`<article class="pc" data-pid="${r(t.id)}" data-td-click="openProduct" data-td-arg="${window.__safeId(t.id)}">\n          <div class="pc-img ${e?"out":""}"><img ${window.__tdCardIdx=(window.__tdCardIdx||0)+1,window.__tdCardIdx<=4?"src":"data-src"}="${r(window.__safeUrl(window.tdThumbUrl(t.image,420)))}" alt="${r(t.name)}" ${window.__tdCardIdx<=4?'data-eager="1" loading="eager" fetchpriority="high"':'loading="lazy" fetchpriority="low"'} decoding="async">\n            ${n>0&&!e?`<span class="pc-disc">-${n}%</span>`:""}\n            ${Array.isArray(t.images)&&t.images.filter(Boolean).length>1?`<span style="position:absolute;bottom:8px;left:8px;background:rgba(17,17,17,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);color:#fff;font-size:10px;font-weight:700;padding:2px 7px;border-radius:99px;display:inline-flex;align-items:center;gap:3px;border:1px solid rgba(255,255,255,.16);"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3"/></svg>${t.images.filter(Boolean).length}</span>`:""}\n            <button type="button" class="pc-heart ${s?"on":""}" aria-label="المفضلة" data-td-click="toggleWishlistItem" data-td-arg="${window.__safeId(t.id)}">${a(i.heart,17)}</button>\n            ${e?'<div class="pc-out">نفذت الكمية</div>':""}</div>\n          <div class="pc-body">\n            <div class="pc-meta"><span>${r(f)}</span><span class="or td-origin-pill ${p?"g is-global":"is-local"}">${p?"عالمي":"محلي"}</span></div>\n            <h3>${r(t.name)}</h3>\n            <div class="pc-price"><div><span class="pc-price-row"><b>${l}</b>${m}</span>${window.tdCardColorDotsHtml?window.tdCardColorDotsHtml(t):""}</div>\n              </div>\n          </div></article>`}(n).trim(),t.replaceWith(d.content.firstElementChild)})),function(){const e=t("productGrid");if(!e)return;let n=t("activeFilterBar");n||(n=document.createElement("div"),n.id="activeFilterBar",e.before(n));const o=[],d=(t("searchInput")||{}).value||"",s=(t,e)=>{o.push([t,e])};if(void 0!==activeCategory&&activeCategory&&"الكل"!==activeCategory&&s(activeCategory,(()=>{activeCategory="الكل",activeSubCategory="الكل"})),void 0!==activeSubCategory&&activeSubCategory&&"الكل"!==activeSubCategory&&s(activeSubCategory,(()=>{activeSubCategory="الكل"})),wishlistFilterActive&&s("المفضلة",(()=>{wishlistFilterActive=!1})),d.trim()&&s("بحث: "+d.trim(),(()=>{const e=t("searchInput");e.value="",e.dispatchEvent(new Event("input",{bubbles:!0}))})),n.innerHTML="",o.forEach((([t,e])=>{const o=document.createElement("button");o.type="button",o.innerHTML=r(t)+a(i.x,12),o.onclick=()=>{e(),renderShop()},n.appendChild(o)})),o.length>1){const e=document.createElement("button");e.type="button",e.className="clr",e.textContent="مسح الكل",e.onclick=()=>{activeCategory="الكل",activeSubCategory="الكل",wishlistFilterActive=!1;const e=t("searchInput");e&&(e.value=""),renderShop()},n.appendChild(e)}const c=t("hdrWish");if(c){c.classList.toggle("on",!!wishlistFilterActive);const t=wishlistIds.size,e=c.querySelector("i");e.hidden=!t,e.textContent=t}}()}catch(t){console.warn("v41",t)}return e},window.updateGovEta;const v=t("govEtaLabel");if(v){const t=()=>{const t=o(v.textContent);t!==v.textContent&&(v.textContent=t)};new MutationObserver(t).observe(v,{childList:!0,characterData:!0,subtree:!0}),t()}!function(){const e=document.querySelector("header");if(!e||e.dataset.v41)return;e.dataset.v41="1";const n=e.firstElementChild,r=t("searchInput");if(r){const e=r.parentElement,o=document.createElement("div");o.className="hdr-search",o.innerHTML='<button type="button" class="trendab-search-submit" aria-label="عرض نتائج البحث" title="بحث" style="position:absolute;right:0;top:50%;transform:translateY(-50%);width:44px;height:44px;padding:0;border:0;background:transparent;color:inherit;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:2;"></button>';const c=o.firstElementChild;c&&(c.innerHTML=a(i.search,18),c.onclick=goToSearchResults),r.placeholder="ابحث في TrendAB",r.style.paddingRight="2.4rem",r.style.minHeight="36px",o.appendChild(r);try{var d=document.getElementById("topSearchBarWrap");d&&(d.style.display="none"),e&&e!==d&&(e.style.display="none");var s=document.getElementById("tdHomeCamBtn");s&&(s.style.cssText="position:absolute;left:8px;top:50%;transform:translateY(-50%);z-index:5;width:30px;height:30px;border-radius:99px;background:rgba(15,118,110,.12);border:none;color:#0F766E;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;",o.appendChild(s),r.style.paddingLeft="2.4rem")}catch(t){}const l=t("topWishlistBtn");if(l){const e=document.createElement("div");e.style.cssText="display:flex;align-items:center;gap:6px;margin-top:4px;",o.style.flex="1",o.style.minWidth="0",o.style.marginTop="0",e.appendChild(o),e.appendChild(l),n.after(e);const r=t("topSearchBarWrap");r&&!r.querySelector("input")&&r.remove()}else n.after(o);e&&!e.querySelector("input")&&e.remove()}const c=t("govSelect"),l=c&&c.closest("div.flex.items-center.justify-between");if(l){l.className="v41-delivery";const t=c.previousElementSibling;t&&(t.innerHTML=a(i.pin,15)+" <span>التوصيل إلى:</span>");const e=c.parentElement;e&&(e.style.display="flex",e.style.alignItems="center",e.style.gap="6px")}document.querySelectorAll("select option").forEach((t=>{t.textContent=o(t.textContent)}))}(),s="";try{renderHeroSlides(),renderShop()}catch(t){}}(),function(){var t={state:[function(){return state},function(t){try{state=t}catch(t){}}],activeCategory:[function(){return activeCategory},function(t){try{activeCategory=t}catch(t){}}],activeSubCategory:[function(){return activeSubCategory},function(t){try{activeSubCategory=t}catch(t){}}],wishlistFilterActive:[function(){return wishlistFilterActive},function(t){try{wishlistFilterActive=t}catch(t){}}],currentSortMode:[function(){return currentSortMode},function(t){try{currentSortMode=t}catch(t){}}],searchQuery:[function(){return searchQuery},function(t){try{searchQuery=t}catch(t){}}],wishlistIds:[function(){return wishlistIds},function(t){try{wishlistIds=t}catch(t){}}],selectedModalColor:[function(){return selectedModalColor},function(t){try{selectedModalColor=t}catch(t){}}],selectedModalProduct:[function(){return selectedModalProduct},function(t){try{selectedModalProduct=t}catch(t){}}],selectedModalSize:[function(){return selectedModalSize},function(t){try{selectedModalSize=t}catch(t){}}]};Object.keys(t).forEach((function(e){try{if(Object.getOwnPropertyDescriptor(window,e))return;Object.defineProperty(window,e,{configurable:!0,get:t[e][0],set:t[e][1]})}catch(t){}}))}(),function(){let t=[],e=0,n="";function o(){const o=document.getElementById("modalGalleryTrack"),r=document.getElementById("modalPrevImgBtn"),a=document.getElementById("modalNextImgBtn"),i=document.getElementById("modalImgCounter"),d=document.getElementById("modalImgDots"),s=document.getElementById("modalThumbsRow");if(!o||!t.length)return;const c=t.length>1;[r,a].forEach((t=>{t&&(t.style.display=c?"flex":"none")})),[i,d].forEach((t=>{t&&t.classList.toggle("hidden",!c)})),c&&i&&(i.textContent="صورة "+(e+1)+"/"+t.length);const l=t.join("|");l!==n&&(n=l,o.innerHTML=t.map(((t,n)=>`<img ${0===n?'id="modalImg"':""} src="${t}" loading="eager" fetchpriority="${n===e?"high":"auto"}" decoding="async" data-td-error="imgRetryMark" alt="" style="min-width:100%;width:100%;height:100%;max-height:52vh;object-fit:contain;object-position:center;display:block;flex-shrink:0;user-select:none;-webkit-user-drag:none;" />`)).join(""),s&&(s.classList.toggle("hidden",!c),s.innerHTML=c?t.map(((t,e)=>`<button type="button" class="td-thumb-btn" data-td-click="modalSetImg" data-td-arg="${e}" style="width:46px;height:46px;flex-shrink:0;border-radius:10px;overflow:hidden;padding:0;border:2px solid #e7e5e4;opacity:0.7;transition:border-color .15s,opacity .15s,transform .15s;"><img src="${window.tdThumbUrl?window.tdThumbUrl(t,140):t}" loading="eager" fetchpriority="high" decoding="async" data-td-error="imgRetryMark" alt="" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;"></button>`)).join(""):""),d&&(d.innerHTML=c?t.map(((t,e)=>`<button type="button" data-td-click="modalSetImg" data-td-arg="${e}" style="width:6px;height:6px;border-radius:99px;background:rgba(28,25,23,0.22);border:none;padding:0;transition:all .18s;" aria-label="صورة ${e+1}"></button>`)).join(""):"")),o.style.transform=`translate3d(-${100*e}%, 0, 0)`,s&&c&&Array.from(s.children).forEach(((t,n)=>{if(t.style.borderColor=n===e?"var(--brand-primary, #0f766e)":"#e7e5e4",t.style.opacity=n===e?"1":"0.68",t.style.transform=n===e?"scale(1.05)":"scale(1)",n===e&&t.scrollIntoView)try{t.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}catch(t){}})),d&&c&&Array.from(d.children).forEach(((t,n)=>{t.style.width=n===e?"14px":"6px",t.style.background=n===e?"var(--brand-primary, #0f766e)":"rgba(28,25,23,0.22)"}))}function r(){const t=document.getElementById("modalWishHeartSvg"),e=document.getElementById("modalWishBtn");if(!t||!e||!window.selectedModalProduct)return;const n=selectedModalProduct.id,o=void 0!==wishlistIds&&wishlistIds.has(n);t.setAttribute("fill",o?"#ef4444":"none"),t.setAttribute("stroke",o?"#ef4444":"#ffffff"),e.style.background=o?"rgba(255,255,255,0.92)":"rgba(15,23,42,0.48)"}window._modalSetImg=function(n){if(!t.length)return;try{var _mi=document.getElementById("modalImg");if(_mi){if(_mi.dataset.tdOrigSrc){_mi.src=_mi.dataset.tdOrigSrc;delete _mi.dataset.tdOrigSrc;}_mi.style.padding="";_mi.style.objectFit="";_mi.style.background="";_mi.removeAttribute("data-td-fb");_mi.removeAttribute("data-td-retry");}}catch(_e){}e=(n+t.length)%t.length,o()},window._modalStepImg=function(t){window._modalSlideDir=t>=0?-1:1,window._modalSetImg(e+t)},window._toggleModalWishlist=function(){window.selectedModalProduct&&"function"==typeof toggleWishlist&&(toggleWishlist(selectedModalProduct.id),r())};const a=document.getElementById("modalGalleryWrap");if(a){let n=0,o=0,r=0,i="",d=0,s=0,c=360,l=null,u=0,p=0,f=0;const m=()=>{f&&clearTimeout(f),f=setTimeout((()=>{const n=t.length>1,o=document.getElementById("modalImgCounter"),r=document.getElementById("modalImgDots"),a=document.getElementById("modalThumbsRow");n&&o&&(o.textContent="صورة "+(e+1)+"/"+t.length),r&&n&&Array.from(r.children).forEach(((t,n)=>{t.style.width=n===e?"14px":"6px",t.style.background=n===e?"var(--brand-primary, #0f766e)":"rgba(28,25,23,0.22)"})),a&&n&&Array.from(a.children).forEach(((t,n)=>{if(t.style.borderColor=n===e?"var(--brand-primary, #0f766e)":"#e7e5e4",t.style.opacity=n===e?"1":"0.68",t.style.transform=n===e?"scale(1.05)":"scale(1)",n===e&&t.scrollIntoView)try{t.scrollIntoView({behavior:"auto",inline:"center",block:"nearest"})}catch(t){}}))}),140)};a.addEventListener("touchstart",(u=>{t.length<=1||!u.touches||!u.touches[0]||(l=document.getElementById("modalGalleryTrack"),c=a.clientWidth||360,s=-e*c,n=u.touches[0].clientX,o=u.touches[0].clientY,r=Date.now(),i="",d=0,l&&(l.style.transition="none"))}),{passive:!0}),a.addEventListener("touchmove",(r=>{if(t.length<=1||!r.touches||!r.touches[0]||!l)return;const a=r.touches[0].clientX-n,c=r.touches[0].clientY-o;if(i||(Math.abs(a)>6||Math.abs(c)>6)&&(i=Math.abs(a)>=Math.abs(c)?"x":"y"),"y"!==i&&"x"===i){r.cancelable&&r.preventDefault(),d=a;const n=0===e&&a>0||e===t.length-1&&a<0?.28:1;p=s+a*n,u||(u=requestAnimationFrame((()=>{u=0,l&&(l.style.transform="translate3d("+p.toFixed(1)+"px, 0, 0)")})))}}),{passive:!1});const g=()=>{if(u&&(cancelAnimationFrame(u),u=0),!l||t.length<=1)i="";else{if(l.style.transition="transform .22s cubic-bezier(.22,1,.36,1)","x"===i){const n=Date.now()-r,o=Math.min(54,.16*c),a=n<260&&Math.abs(d)>14;if(Math.abs(d)>o||a){const n=e+(d<0?1:-1);n>=0&&n<t.length&&(e=n,m())}l.style.transform="translate3d("+100*-e+"%, 0, 0)"}i=""}};a.addEventListener("touchend",g,{passive:!0}),a.addEventListener("touchcancel",g,{passive:!0})}const i=window.openProductModal;"function"==typeof i&&(window.openProductModal=function(n){i(n);const a=window.state&&Array.isArray(window.state.products)?window.state.products.find((t=>String(t.id)===String(n))):null;if(!a)return;const d=(Array.isArray(a.images)?a.images:[]).filter(Boolean);t=d.length?d:a.image?[a.image]:[],e=0,o(),r()})}(),function(){const t={st_new:"img/cat-newest.webp",st_deals:"img/cat-deals.webp",st_women:"img/cat-women.webp",st_men:"img/cat-men.webp",st_kids:"img/cat-kids.webp",st_tech:"img/cat-watches.webp",st_bags:"img/cat-acc.webp",st_beauty:"img/cat-all.webp",st_home:"img/cat-local.webp"},e=t=>String(null==t?"":t).replace(/[&<>"']/g,(t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t])));function n(t,e){if("function"==typeof window.tdCatHit)return window.tdCatHit(t,e);if(!t)return!1;if(!e)return!0;const n=String(t.category||"").trim(),o=String(e||"").trim(),r=String(t.subCategory||"").trim();return n===o||-1!==n.indexOf(o)||!(!/نسائي/.test(o)&&!/رجالي/.test(o)||!/نسائي.*رجالي|رجالي.*نسائي|كابلز|مشترك/.test(n))||!(!/ساع|إلكترون|الكترون/.test(o)||!/ساع|إلكترون|الكترون|إكسسوار|اكسسوار/.test(n))||!(!/طفل|أطفال|اطفال|بيبي/.test(o)||!/طفل|أطفال|اطفال|بيبي/.test(n)&&!/بناتي|صبياني/.test(r))}function o(){const t=document.getElementById("quickFilterChips");if(!t)return;const o=window.state||{},r=o.storeConfig||{},a=Array.isArray(o.products)?o.products:[],i=a.length>0,d=Array.isArray(r.hiddenQuickTabs)?r.hiddenQuickTabs:[],s=r.quickTabLabels&&"object"==typeof r.quickTabLabels?r.quickTabLabels:{},c=r.categoryLabels&&"object"==typeof r.categoryLabels?r.categoryLabels:{},l=(t,e)=>String(s[t]||c[t]||e||"").trim()||e,u=t=>"function"==typeof tdIsGlobalProd?tdIsGlobalProd(t):"global"===t.origin,p=[{id:"all",label:l("all","الكل"),type:"filter",ico:'<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" style="margin-inline-end:4px;opacity:.85;"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>'},{id:"newest",label:l("newest","وصل حديثاً"),type:"filter",ico:""},{id:"deals",label:l("deals","التخفيضات"),type:"filter",ico:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="margin-inline-end:4px;"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>'},{id:"local",label:l("local","محلي سريع"),type:"filter",ico:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="margin-inline-end:4px;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'},{id:"global",label:l("global","عالمي"),type:"filter",ico:""}];(Array.isArray(r.customQuickTabs)?r.customQuickTabs:Array.isArray(r.quickTabs)?r.quickTabs:[]).forEach((t=>{if(!t||!t.label)return;const e=String(t.id||"custom:"+t.label),n=t.cat?String(t.cat).trim():"";p.some((t=>t.id===e))||p.push({id:e,label:l(e,t.label),type:n?"cat":"filter",cat:n,ico:""})}));const f=p.filter((t=>-1===d.indexOf(t.id)&&(!i||("deals"===t.id?a.some((t=>t&&(Number(t.discount||0)>0||t.isDeal))):"local"===t.id?a.some((t=>t&&!u(t))):"global"===t.id?a.some((t=>t&&u(t))):"cat"!==t.type||!t.cat||a.some((e=>n(e,t.cat)))))));t.innerHTML=f.map((t=>{const n="cat"===t.type&&void 0!==activeCategory&&activeCategory===t.cat,o="filter"===t.type&&(void 0===activeCategory||"الكل"===activeCategory)&&(window._quickFilter||"all")===t.id,r=n||o,a="cat"===t.type?`window._applySheinCatTab('${String(t.cat).replace(/'/g,"\\'")}')`:`window._applyQuickChip('${String(t.id).replace(/'/g,"\\'")}')`;return`<button type="button" data-shein-tab="${e(t.id)}" data-td-click="sheinTabClick" data-td-arg="${"cat"===t.type?"cat":"filter"}" data-td-arg2="${e("cat"===t.type?t.cat:t.id)}" class="td-shein-tab${r?" active":""}" style="display:inline-flex;align-items:center;">${t.ico||""}${e(t.label)}</button>`})).join(""),requestAnimationFrame((()=>{const e=t.querySelector(".td-shein-tab.active");if(e&&t.scrollTo)try{t.scrollTo({left:e.offsetLeft-t.clientWidth/2+e.offsetWidth/2,behavior:"smooth"})}catch(t){}}))}function r(){const t=document.getElementById("noonDealsSection"),n=document.getElementById("noonDealsRow");if(!(t&&n&&window.state&&Array.isArray(window.state.products)))return;if(function(){try{const t=void 0!==activeCategory?activeCategory:"الكل",e=void 0!==activeSubCategory?activeSubCategory:"الكل",n=(document.getElementById("searchInput")?.value||"").trim(),o=window._quickFilter||"all";return"الكل"!==t||"الكل"!==e||!!n||"all"!==o||!["newest","featured"].includes(void 0!==currentSortMode?currentSortMode:"newest")||void 0!==wishlistFilterActive&&wishlistFilterActive}catch(t){return!1}}())return void t.classList.add("hidden");const o=window.state.products.filter((t=>t&&!1!==t.inStock&&Number(t.discount||0)>0));if(!o.length)return void t.classList.add("hidden");t.classList.remove("hidden");const r=(t,e)=>"function"==typeof formatSyp?formatSyp(t,e):t+" ل.س";function _tdRenderDealsMarkup(deals, esc, fmt) {   const countEl = document.getElementById("tdDealsCountPill");   if (countEl) {     countEl.textContent = deals.length === 1 ? "عرض مميز" : deals.length + " عروض";   }   const isHero = deals.length === 1;   const rowEl = document.getElementById("noonDealsRow");   if (rowEl) {     rowEl.classList.toggle("is-hero", isHero);     rowEl.classList.toggle("h-scroll", !isHero);   }   const addJs = (id) => `event.stopPropagation();if(typeof addToCart==='function'){var _pr=(state.products||[]).find(function(x){return String(x.id)===String('${id}');});if(_pr){addToCart(_pr,(_pr.sizes&&_pr.sizes[0])||'');if(typeof showToast==='function')showToast('تمت الإضافة للسلة ✓');}}`;   return deals.slice(0, 10).map((p) => {     const d = Math.round(Number(p.discount || 0));     const finalUsd = "function" === typeof getDiscountedUsd ? getDiscountedUsd(p) : Number(p.priceUsd || 0);     const origUsd = tdIsGlobalProd(p) ? Math.round(Number(p.priceUsd || 0)) : Number(p.priceUsd || 0);     const saveUsd = Math.max(0, origUsd - finalUsd);     const sid = window.__safeId(p.id);     const imgUrl = esc(window.__safeUrl(p.image));     const name = esc(p.name);     const brand = p.brand ? esc(p.brand) : (tdIsGlobalProd(p) ? "عالمي مستورد" : "");     const saveTxt = saveUsd > 0 ? `<span class="td-deal-save">وفّرت ${fmt(saveUsd, p)}</span>` : ""; const timerTxt = (typeof window.tdDealCountdownHtml === "function") ? window.tdDealCountdownHtml(p) : "";     if (isHero) {       return `<div class="td-deal-hero" data-td-click="openProduct" data-td-arg="${sid}">` +         `<div class="td-deal-hero-img">` +           `<img src="${imgUrl}" alt="${name}" loading="lazy" />` +           `<span class="td-deal-badge">-${d}%</span>` +         `</div>` +         `<div class="td-deal-hero-body">` +           (brand ? `<span class="td-deal-brand">${brand}</span>` : "") +           `<div class="td-deal-hero-name">${name}</div>` + timerTxt +           `<div class="td-deal-price-row">` +             `<span class="td-deal-price-now">${fmt(finalUsd, p)}</span>` +             `<span class="td-deal-price-old">${fmt(origUsd, p)}</span>` +           `</div>` +           `<div class="td-deal-hero-foot">` +             saveTxt +             `<button type="button" class="td-deal-cta" data-td-click="quickAddDeal" data-td-arg="${sid}">أضف للسلة</button>` +           `</div>` +         `</div>` +       `</div>`;     }     return `<div class="td-deal-card" data-td-click="openProduct" data-td-arg="${sid}">` +       `<div class="td-deal-card-img">` +         `<img src="${imgUrl}" alt="${name}" loading="lazy" />` +         `<span class="td-deal-badge">-${d}%</span>` +       `</div>` +       `<div class="td-deal-card-body">` +         `<div class="td-deal-card-name">${name}</div>` + timerTxt +         `<div class="td-deal-price-row">` +           `<span class="td-deal-price-now">${fmt(finalUsd, p)}</span>` +           `<span class="td-deal-price-old">${fmt(origUsd, p)}</span>` +         `</div>` +         `<div class="td-deal-card-foot">` +           saveTxt +           `<button type="button" class="td-deal-plus" aria-label="إضافة للسلة" data-td-click="quickAddDeal" data-td-arg="${sid}">+</button>` +         `</div>` +       `</div>` +     `</div>`;   }).join(""); } n.innerHTML=_tdRenderDealsMarkup(o,e,r);if("function"==typeof buildFeedPager)try{buildFeedPager()}catch(t){}}window._tdCatMatches=n,window.getActiveStoryIcons=function(){const t=window.state&&window.state.storeConfig||{},e=Array.isArray(t.storyIcons)&&t.storyIcons.length?t.storyIcons:function(){const t=window.state&&window.state.storeConfig||{};return[{id:"st_new",label:t.story1Label||"وصل حديثاً",img:t.story1Img||ICON_3D_NEWEST,emoji:"",bg:"#fef3c7",action:"newest",subs:[]},{id:"st_deals",label:"التخفيضات",img:"",emoji:"",bg:"#ffe4e6",action:"deals",subs:[]},{id:"st_women",label:t.story2Label||"نسائي",img:t.story2Img||ICON_3D_WOMEN,emoji:"",bg:"#fce7f3",action:"cat:نسائي",subs:["فساتين","بلوزات","بناطيل","بيجاما","جاكيتات"]},{id:"st_men",label:t.story3Label||"رجالي",img:t.story3Img||ICON_3D_MEN,emoji:"",bg:"#dbeafe",action:"cat:رجالي",subs:["تيشيرتات وقمصان","بناطيل وشورتات","جاكيتات","بيجاما"]},{id:"st_kids",label:"الأطفال",img:"",emoji:"",bg:"#ffedd5",action:"cat:أطفال",subs:["ملابس بنات","ملابس أولاد","بيجامات أطفال"]},{id:"st_tech",label:t.story4Label||"ساعات وإلكترونيات",img:t.story4Img||ICON_3D_TECH,emoji:"",bg:"#d1fae5",action:"cat:إلكترونيات",subs:["ساعات ذكية","ساعات","إلكترونيات"]}]}(),n=new Set(["st_home","st_bags","st_beauty"]),o=new Set(["المنزل والمطبخ","أحذية وحقائب","عطور وتجميل"]),r=new Set(["ملابس رياضية","سماعات","إكسسوارات موبايل","اكسسوارات موبايل","تشكيلة الأسبوع","الأكثر طلباً","قطع محدودة","خصومات حتى 50%","تصفية الموسم","عروض التوفير"]);return e.filter((t=>t&&!n.has(t.id)&&!o.has(t.label))).map((t=>{if("st_new"===t.id||"st_deals"===t.id||"وصل حديثاً"===t.label||"التخفيضات"===t.label)return{...t,subs:[]};let e=Array.isArray(t.subs)?t.subs.filter((t=>!r.has(String(t||"").trim()))):[];return"st_men"!==t.id&&"رجالي"!==t.label||e.includes("بيجاما")||(e=[...e,"بيجاما"]),"st_tech"!==t.id&&"ساعات وإلكترونيات"!==t.label||e.includes("ساعات")||(e=[...e,"ساعات"]),{...t,subs:e}}))},window.execStoryAction=function(t){if(t){if("function"!=typeof window.handleCustomButton||"newest"!==t&&"deals"!==t&&"wishlist"!==t&&!t.startsWith("cat:"))return t.startsWith("sub:")?(window._quickFilter="all",void("function"==typeof window.__setStoreFilter&&window.__setStoreFilter("الكل",t.slice(4),{dealsOnly:!1}))):"local"===t||"global"===t?(window._originQuickFilter=t,void("function"==typeof window.renderShop&&window.renderShop())):void("function"==typeof window.handleCustomButton&&window.handleCustomButton(t));window.handleCustomButton(t)}},window.renderCircularStoryCategories=function(){const a=document.getElementById("circularStoryRow");if(!a)return;const i=window.state&&Array.isArray(window.state.products)?window.state.products:[],d=i.length>0,s=t=>"function"==typeof tdIsGlobalProd?tdIsGlobalProd(t):"global"===t.origin,c=window.getActiveStoryIcons().filter((t=>{if(!d)return!0;const e=String(t&&t.action||"");return"deals"===e?i.some((t=>t&&(Number(t.discount||0)>0||t.isDeal))):"local"===e?i.some((t=>t&&!s(t))):"global"===e?i.some((t=>t&&s(t))):0!==e.indexOf("cat:")||i.some((t=>n(t,e.slice(4))))})).map((n=>{const o=n.img&&n.img.trim()?n.img:t[n.id]||"",r=o?`<img src="${e(window.__safeUrl(o))}" alt="${e(n.label)}" style="width:64px; height:64px; border-radius:9999px; object-fit:cover;object-position:center 20%; border:2.5px solid #fff; box-shadow:0 6px 16px rgba(0,0,0,0.10); background:${n.bg||"#f5f5f4"};" />`:`<div style="width:64px; height:64px; border-radius:9999px; background:${n.bg||"#fef3c7"}; border:2.5px solid #fff; box-shadow:0 6px 16px rgba(0,0,0,0.10); display:flex; align-items:center; justify-content:center; font-size:26px;">${n.emoji||""}</div>`;return`\n          <button type="button" data-td-click="execStoryAction" data-td-arg="${window.__tdSafeEscape(n.action||"newest")}" style="width:74px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">\n            ${r}\n            <span class="text-[11px] font-extrabold text-stone-800" style="line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${e(n.label)}</span>\n          </button>`})).join("");a.innerHTML=c+'\n        <button type="button" data-td-click="openAllCatsModal" style="width:74px; flex-shrink:0;" class="flex flex-col items-center gap-1.5 text-center">\n          <div style="width:62px; height:62px; border-radius:9999px; background:linear-gradient(135deg,#064E3B,#0F766E); border:1.5px solid rgba(212,175,55,0.45); box-shadow:0 6px 16px rgba(15,118,110,0.22); display:flex; color:#FFFFFF; align-items:center; justify-content:center;">\n            <svg width="24" height="24" viewBox="0 0 24 24" fill="#44403c"><rect x="3" y="3" width="8" height="8" rx="2.5"/><rect x="13" y="3" width="8" height="8" rx="2.5"/><rect x="3" y="13" width="8" height="8" rx="2.5"/><rect x="13" y="13" width="8" height="8" rx="2.5"/></svg>\n          </div>\n          <span class="text-[11px] font-extrabold text-stone-800" style="line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">كل التصنيفات</span>\n        </button>',o(),r()},window._quickFilter="all",window._applyQuickChip=function(t){window._quickFilter=t,"all"===t?window.__setStoreFilter&&window.__setStoreFilter("الكل","الكل",{dealsOnly:!1,sort:"newest"}):"deals"===t?window.__setStoreFilter&&window.__setStoreFilter("الكل","الكل",{dealsOnly:!0,sort:"deals"}):"newest"===t?window.__setStoreFilter&&window.__setStoreFilter("الكل","الكل",{dealsOnly:!1,sort:"newest"}):"cheap"===t?window.__setStoreFilter&&window.__setStoreFilter("الكل","الكل",{dealsOnly:!1,sort:"price_asc"}):"local"!==t&&"global"!==t||window.__setStoreFilter&&window.__setStoreFilter("الكل","الكل",{dealsOnly:!1,sort:t}),o(),r()};let a=0;window.renderSplitAllCats=function(n){"number"==typeof n&&(a=n);const o=document.getElementById("allCatsModalBody");if(!o)return;const r=window.getActiveStoryIcons();a>=r.length&&(a=0);const i=r[a]||r[0],d=Array.isArray(i.subs)&&i.subs.length?i.subs:["بلوزات","بناطيل","فساتين","بيجاما","منوعات"],s=["#e0f2fe","#dcfce7","#fef3c7","#fce7f3","#f3e8ff","#ffedd5"],c=r.map(((n,o)=>{const r=o===a,i=n.img&&n.img.trim()?n.img:t[n.id]||"";return`\n          <button type="button" data-td-click="renderSplitAllCats" data-td-arg="${o}" style="width:100%;padding:10px 6px;display:flex;flex-direction:column;align-items:center;gap:5px;text-align:center;border:none;border-right:3px solid ${r?"#d97706":"transparent"};background:${r?"#ffffff":"transparent"};color:${r?"#d97706":"#44403c"};cursor:pointer;">\n            ${i?`<img src="${e(window.__safeUrl(i))}" alt="" style="width:40px;height:40px;border-radius:12px;object-fit:cover;object-position:center 20%;box-shadow:0 2px 6px rgba(0,0,0,0.08);" />`:`<div style="width:40px;height:40px;border-radius:12px;background:${n.bg||"#f5f5f4"};display:flex;align-items:center;justify-content:center;font-size:18px;">${n.emoji||""}</div>`}\n            <span style="font-size:10.5px;font-weight:${r?"900":"700"};line-height:1.25;">${e(n.label)}</span>\n          </button>`})).join(""),l=String(i.action||"newest").replace(/'/g,"'"),u=i.img&&i.img.trim()?i.img:t[i.id]||"",p=d.map(((t,n)=>{const o=window.state&&Array.isArray(window.state.products)?window.state.products.find((e=>e&&("function"==typeof window.__subMatch&&window.__subMatch(e,t)||e.subCategory===t||e.category===t))):null,r=o&&o.image?o.image:u,a=r?`<img src="${e(window.__safeUrl(r))}" alt="${e(t)}" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" />`:`<span style="font-size:24px;">${i.emoji||""}</span>`;return`\n        <button type="button" data-td-click="closeCatsSetFilter" data-td-arg="${window.__tdSafeEscape(t)}" style="display:flex;flex-direction:column;align-items:center;gap:6px;background:transparent;border:none;cursor:pointer;text-align:center;">\n          <div style="width:100%;aspect-ratio:1/1;border-radius:16px;background:${s[n%s.length]};display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:0 3px 10px rgba(0,0,0,0.06);border:1px solid rgba(0,0,0,0.04);">\n            ${a}\n          </div>\n          <span style="font-size:11px;font-weight:800;color:#292524;line-height:1.25;">${e(t)}</span>\n        </button>`})).join("");o.innerHTML=`\n        <div style="width:30%;min-width:96px;overflow-y:auto;background:#f5f5f4;border-left:1px solid #e7e5e4;">\n          ${c}\n        </div>\n        <div style="flex:1;overflow-y:auto;padding:12px;background:#ffffff;" class="space-y-3">\n          <div class="flex items-center justify-between">\n            <h4 style="font-size:14px;font-weight:900;color:#1c1917;">${e(i.label)}</h4>\n          </div>\n          <button type="button" data-td-click="closeCatsExecStory" data-td-arg="${window.__tdSafeEscape(l)}" style="width:100%;padding:10px 12px;border-radius:14px;background:#fef3c7;color:#b45309;font-size:12px;font-weight:900;display:flex;align-items:center;justify-content:space-between;border:1px solid #fde68a;">\n            <span>عرض كل منتجات ${e(i.label)}</span>\n            <span>←</span>\n          </button>\n          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding-top:4px;">\n            ${p}\n          </div>\n        </div>`},window.openAllCatsModal=function(){window.renderSplitAllCats(0);const t=document.getElementById("allCatsModal");t&&(t.style.display="flex")};let i=null;const d=window.openProductModal;"function"==typeof d&&(window.openProductModal=function(t){i=t,d(t);const n=window.state&&Array.isArray(window.state.products)?window.state.products.find((e=>String(e.id)===String(t))):null;if(!n)return;const o=document.getElementById("modalSpecsBox"),r=document.getElementById("modalSpecsList");if(r){const t=window.tdExtractSpecsLines?window.tdExtractSpecsLines(n):String(n.specs||"").split(/\n|\|/).map((t=>t.trim())).filter(Boolean);t.length?(o&&o.classList.remove("hidden"),r.innerHTML=t.map(((t,n)=>{const o=t.split(/[:：]|\s[-—]\s/),r=n%2==0?" td-spec-alt":"";return o.length>=2&&o[0].trim()&&o.slice(1).join(":").trim()?`<div class="td-spec-row${r}"><span class="td-spec-k">${e(o[0].trim())}</span><span class="td-spec-v">${e(o.slice(1).join(":").trim())}</span></div>`:`<div class="td-spec-row td-spec-full${r}"><span class="td-spec-v" style="text-align:right;width:100%;">✓ ${e(t)}</span></div>`})).join("")):(o&&o.classList.add("hidden"),r.innerHTML="")}}),window._shareActiveProduct=async function(){const t=window.state&&Array.isArray(window.state.products)?window.state.products.find((t=>t.id===i)):null;if(!t)return;const e="function"==typeof getDiscountedUsd?getDiscountedUsd(t):t.priceUsd,n="function"==typeof formatSyp?formatSyp(e,t):`$${e}`,o=`https://trendab.web.app/?product=${encodeURIComponent(t.id)}`,r=` ${t.name}\n السعر: ${n}\n متجر ${window.getBrandName?window.getBrandName():"TrendAB"}\n${o}`;if(navigator.share){try{if(t.image&&navigator.canShare){const e="undefined"!=typeof AbortController?new AbortController:null,n=e?setTimeout((()=>e.abort()),2500):null,o=await fetch(t.image,e?{signal:e.signal}:void 0).catch((()=>null));if(n&&clearTimeout(n),o&&o.ok){const e=await o.blob(),n=/png/i.test(e.type)?"png":/webp/i.test(e.type)?"webp":"jpg",a=new File([e],`TrendAB-${t.id}.${n}`,{type:e.type||"image/jpeg"});if(navigator.canShare({files:[a]}))return void await navigator.share({title:t.name,text:r,files:[a]})}}}catch(t){}try{return void await navigator.share({title:t.name,text:r})}catch(t){}}try{await navigator.clipboard.writeText(r),"function"==typeof showToast&&showToast("تم نسخ تفاصيل المنتج للمشاركة ✓")}catch(t){}},window.addEventListener("scroll",(()=>{const t=document.getElementById("scrollTopBtn");t&&(t.style.display=window.scrollY>420?"inline-flex":"none")}),{passive:!0});const s=window.renderShop;"function"==typeof s&&(window.renderShop=function(){if(s(),window._dealsOnlyFilter){const t=document.getElementById("productGrid");if(t&&window.state&&Array.isArray(window.state.products)){let e=0;t.querySelectorAll("[data-pid]").forEach((t=>{const n=window.state.products.find((e=>e.id===t.getAttribute("data-pid"))),o=n&&Number(n.discount||0)>0;t.style.display=o?"":"none",o&&e++}));const n=document.getElementById("productCountText")||document.getElementById("shownCount");n&&(n.textContent=e?`عرض ${e} منتج بتخفيض`:"لا توجد تخفيضات حالياً")}}}),"function"==typeof window.renderCircularStoryCategories&&window.renderCircularStoryCategories()}(),document.addEventListener("visibilitychange",(()=>{document.hidden||"function"!=typeof checkStoreVersionAndSync||checkStoreVersionAndSync()})),function(){const t=window.updateBadges;function e(){const t=document.getElementById("cartBadge"),e=document.getElementById("hdrCartBadge");if(t&&e){const n=Number(t.textContent||0);e.textContent=n,e.style.display=n>0?"inline-flex":"none"}}"function"==typeof t&&(window.updateBadges=function(){t.apply(this,arguments),e()}),setTimeout(e,300)}(),window.openNoonMenuDrawer=function(){const t=document.getElementById("noonMenuDrawer"),e=document.getElementById("noonMenuPanel"),n=document.getElementById("noonMenuBody");if(!t||!e||!n)return;try{clearTimeout(window.__tdDrawerCloseT)}catch(t){}t.style.pointerEvents="auto";const o="function"==typeof window.getActiveStoryIcons?window.getActiveStoryIcons():[];n.innerHTML=o.map(((t,e)=>{const n=Array.isArray(t.subs)?t.subs.filter(Boolean):[],o=String(t.action||"newest").replace(/'/g,"\\'");if(!n.length)return`\n            <div style="border-bottom:1px solid rgba(148,163,184,0.14);">\n              <button type="button" data-td-click="closeMenuHandleCustom" data-td-arg="${window.__tdSafeEscape(o)}" style="width:100%;display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:#ffffff;border:none;font-size:13.5px;font-weight:800;color:#1c1917;cursor:pointer;">\n                <span style="display:inline-flex;align-items:center;gap:10px;"><span style="opacity:0.8;display:inline-flex;">${/وصل|جديد/.test(t.label)?'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l1.9 4.5L18.5 9l-4.6 1.5L12 15l-1.9-4.5L5.5 9l4.6-1.5z"/></svg>':'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1"/></svg>'}</span><span>${t.label}</span></span>\n                <span style="font-size:12px;color:#a8a29e;">‹</span>\n              </button>\n            </div>`;const r=n.map((t=>`\n          <button type="button" data-td-click="closeMenuSetFilter" data-td-arg="${window.__tdSafeEscape(t)}" style="display:block;width:100%;text-align:right;padding:9px 24px;font-size:12.5px;font-weight:700;color:#57534e;background:#fafaf9;border:none;border-top:1px solid #f5f5f4;cursor:pointer;">• ${t}</button>\n        `)).join("");return`\n          <div style="border-bottom:1px solid #f5f5f4;">\n            <button type="button" data-td-click="toggleNmSub" data-td-arg="${e}" style="width:100%;display:flex;align-items:center;justify-content:space-between;padding:13px 16px;background:#ffffff;border:none;font-size:13.5px;font-weight:800;color:#1c1917;cursor:pointer;">\n              <span style="display:inline-flex;align-items:center;gap:10px;"><span style="opacity:0.8;display:inline-flex;">${/وصل|جديد/.test(t.label)?'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l1.9 4.5L18.5 9l-4.6 1.5L12 15l-1.9-4.5L5.5 9l4.6-1.5z"/></svg>':/تخفيض|عرض/.test(t.label)?'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1"/></svg>':/نسائ/.test(t.label)?'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 3h8l-1.5 5L18 21H6l3.5-13L8 3z"/></svg>':/رجال/.test(t.label)?'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>':/أطفال|اطفال/.test(t.label)?'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 6a2 2 0 1 0-2-2c0 1.1.9 2 2 2zm0 0l8 5H4l8-5z"/><path d="M6 13v7h12v-7"/></svg>':/ساعات|إلكترونيات/.test(t.label)?'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="6"/><polyline points="12 9 12 12 14 13"/><path d="M9.5 2.5h5l.5 3.5h-6zM9.5 21.5h5l.5-3.5h-6z"/></svg>':/أحذية|حقائب/.test(t.label)?'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>':'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="7" y="7" width="10" height="13" rx="2"/><path d="M9 7V4h6v3"/><line x1="12" y1="2" x2="12" y2="4"/></svg>'}</span><span>${t.label}</span></span>\n              <span class="nm-chev" style="font-size:12px;color:#78716c;transition:transform .2s;">⌄</span>\n            </button>\n            <div id="nm_sub_${e}" style="display:none;">\n              <button type="button" data-td-click="closeMenuExecStory" data-td-arg="${window.__tdSafeEscape(o)}" style="display:block;width:100%;text-align:right;padding:9px 24px;font-size:12.5px;font-weight:900;color:#b45309;background:#fffbeb;border:none;border-top:1px solid #fef3c7;cursor:pointer;">عرض كل منتجات ${t.label} ←</button>\n              ${r}\n            </div>\n          </div>`})).join(""),document.documentElement.style.overflow="hidden",document.body.style.overflow="hidden",t.style.display="block",requestAnimationFrame((()=>{requestAnimationFrame((()=>{e.style.transform="translateX(0)"}))}))},window.closeNoonMenuDrawer=function(){const t=document.getElementById("noonMenuDrawer"),e=document.getElementById("noonMenuPanel");if(t&&e){try{clearTimeout(window.__tdDrawerCloseT)}catch(t){}t.style.pointerEvents="none",e.style.transform="translateX(100%)",document.documentElement.style.overflow="",document.body.style.overflow="",window.__tdDrawerCloseT=setTimeout((()=>{t.style.display="none",t.style.pointerEvents=""}),160)}},function(){const t=()=>{const t=document.getElementById("floatingWaBtn");t&&t.classList.remove("wa-expanded")};window.addEventListener("scroll",t,{passive:!0}),t()}();try{document.documentElement.classList.remove("bushra-preload")}catch(t){}!function(){"use strict";const t=t=>document.getElementById(t),e=/[?&]preview=1/.test(location.search),n=t=>String(null==t?"":t).replace(/[&<>"']/g,(t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t])));let o="",r=null,a=null,i=null,d=1,s=!1,c=0,l=0,u=!1;function p(e,n,o,r){if(!e||!n)return;d=o;const a=function(t,e,n){if(!t||!e||!e.children.length)return 0;const o=t.clientWidth||window.innerWidth||360,r=s?o>=640?.84:.8:o>=640?1:.92,a=Math.round(o*r);for(let t=0;t<e.children.length;t++)e.children[t].style.flex="0 0 "+a+"px",e.children[t].style.width=a+"px";return(o-a)/2-n*(a+10)}(e,n,o);l=a,n.style.transition=r?"transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)":"none",n.style.transform="translate3d("+a+"px, 0, 0)";for(let t=0;t<n.children.length;t++)n.children[t].classList.toggle("is-active",t===o);const i=t("heroSlidesDots");if(i&&c>1){const t=((o-1)%c+c)%c;i.querySelectorAll("i").forEach(((e,n)=>e.classList.toggle("on",n===t)))}}function f(e,n){const o=t("heroSlidesBar"),r=t("heroSlidesTrack");if(!o||!r||!r.children.length)return;const a=r.children.length;let l=n?e:s?e+1:e;l=Math.max(0,Math.min(a-1,l)),p(o,r,l,!0),clearTimeout(i),s&&(i=setTimeout((()=>{0===d?p(o,r,c,!1):d===c+1&&p(o,r,1,!1)}),430))}function m(){const m=t("heroSlidesBar"),g=t("heroSlidesTrack"),h=t("heroSlidesDots");if(!m||!g||!h)return;const w="function"==typeof window.getActiveHeroSlides?window.getActiveHeroSlides():[];if(!w||!w.length)return void m.classList.add("hidden");const y=t("singleHeroBannerBox");y&&y.classList.add("hidden"),m.classList.remove("hidden");const b=JSON.stringify(w.map((t=>[(t.image||"").length,(t.image||"").slice(-24),t.badge||"",t.title||"",t.action||""])));if(b===o&&m.classList.contains("hero16x7"))return;o=b,c=w.length,s=w.length>1,m.removeAttribute("style"),m.setAttribute("dir","ltr"),m.className="hero16x7"+(s?"":" single-slide"),g.removeAttribute("style"),g.className="",g.setAttribute("dir","ltr");const v=s?[w[w.length-1],...w,w[0]]:w;g.innerHTML=v.map(((t,e)=>{const o=String(t.badge||"").trim(),r=String(t.title||"").trim(),a=String(t.sub||"").trim();return`<div class="hs${!s&&0===e||s&&1===e?" is-active":""}" dir="rtl" data-action="${n(t.action||"all")}"><img src="${t.image}" alt="${n(r||"عرض")}" draggable="false" decoding="async">${o||r||a?`<div class="hs-ov">${o?`<b>${n(o)}</b>`:""}${r?`<h2>${n(r)}</h2>`:""}${a?`<p>${n(a)}</p>`:""}</div>`:""}</div>`})).join(""),h.parentElement===m&&m.after(h),h.className="hero-dots",h.removeAttribute("style"),h.innerHTML=s?w.map(((t,e)=>`<i data-d="${e}" class="${0===e?"on":""}"></i>`)).join(""):"",p(m,g,s?1:0,!1),requestAnimationFrame((()=>p(m,g,s?1:0,!1))),setTimeout((()=>p(m,g,d,!1)),120);let x=!1,S=0,C=0,_=0,A=0,k=0,E="";const B=()=>{clearInterval(r),s&&!e&&(r=setInterval((()=>{x&&Date.now()-S<4e3||(x=!1,document.hidden||f(d+1,!0))}),6e3))},I=()=>{clearInterval(r),clearTimeout(a),s&&!e&&(a=setTimeout((()=>{x=!1,document.hidden||f(d+1,!0),B()}),6e3))},M=(t,e)=>{s&&(clearInterval(r),clearTimeout(a),clearTimeout(i),0===d?p(m,g,c,!1):d===c+1&&p(m,g,1,!1),x=!0,S=Date.now(),C=t,_=e,k=0,E="",u=!1,A=l,g.style.transition="none")},T=(t,e,n)=>{if(!x)return;const o=t-C,r=e-_;if(!E&&(Math.abs(o)>6||Math.abs(r)>6)&&(E=Math.abs(o)>=Math.abs(r)?"x":"y","y"===E))return x=!1,void I();"y"!==E&&"x"===E&&(u=!0,k=o,n&&n.cancelable&&n.preventDefault(),g.style.transform="translate3d("+(A+o)+"px, 0, 0)")},L=()=>{x&&(x=!1,"x"===E&&f(k<-32?d+1:k>32?d-1:d,!0),I())};g.ontouchstart=t=>{t.touches&&t.touches[0]&&M(t.touches[0].clientX,t.touches[0].clientY)},g.ontouchmove=t=>{t.touches&&t.touches[0]&&T(t.touches[0].clientX,t.touches[0].clientY,t)},g.ontouchend=L,g.ontouchcancel=L,g.onmousedown=t=>{0===t.button&&M(t.clientX,t.clientY)},window.addEventListener("mousemove",(t=>{x&&T(t.clientX,t.clientY,t)})),window.addEventListener("mouseup",(()=>{x&&L()})),g.onclick=t=>{if(u)return void(u=!1);const e=t.target.closest(".hs");e&&"function"==typeof window.handleCustomButton&&window.handleCustomButton(e.getAttribute("data-action")||"all")},h.onclick=t=>{const e=t.target.closest("[data-d]");e&&(I(),f(Number(e.dataset.d),!1))},clearInterval(r),clearTimeout(a),s&&!e&&B()}window.renderHeroSlides=m,window.goHeroSlide=f,window.addEventListener("resize",(()=>{const e=t("heroSlidesBar"),n=t("heroSlidesTrack");e&&n&&n.children.length&&p(e,n,d,!1)})),m(),setTimeout(m,250),setTimeout(m,900)}(),function(){if("serviceWorker"in navigator){try{if("1"===sessionStorage.getItem("sw_reloaded_v310"))return}catch(t){}navigator.serviceWorker.addEventListener("message",(function(t){if(t&&t.data&&"SW_UPDATED"===t.data.type){var e=String(t.data.v||"");try{var n=localStorage.getItem("td_sw_reloaded")||"";e&&n!==e&&!sessionStorage.getItem("td_sw_did_"+e)&&(localStorage.setItem("td_sw_reloaded",e),sessionStorage.setItem("td_sw_did_"+e,"1"),false)}catch(t){}}}))}}(),function(){"use strict";var t=function(t){return document.getElementById(t)},e="trendab_recent_searches_v1",n="trendab_recent_viewed_v1",o="relevance",r={minUsd:0,maxUsd:1e3,sliderCeilUsd:100,category:"الكل",source:"all",sort:"newest",active:!1};function a(t,e){try{var n=localStorage.getItem(t);return n?JSON.parse(n):e}catch(t){return e}}function i(t,e){try{localStorage.setItem(t,JSON.stringify(e))}catch(t){}}function d(){var t=window.state&&window.state.storeConfig||{},e=t.proSettings||{},n=t.proCfg||{};return{filterEnabled:!1!==e.filterEnabled,recentEnabled:!1!==e.recentEnabled,upsellEnabled:!1!==e.upsellEnabled,flyEnabled:!1!==e.flyEnabled,deliveryText:n.deliveryText||e.deliveryText||"",govEtas:Object.assign({},e.govEtas&&"object"==typeof e.govEtas?e.govEtas:{},n.govEta&&"object"==typeof n.govEta?n.govEta:{}),trendingWords:Array.isArray(e.trendingWords)&&e.trendingWords.length?e.trendingWords:["جاكيت","عباية","ساعات","بيجاما","فستان","طقم"]}}function s(){tdSyncAllDeliveryEtas()}function c(){return window.state&&Array.isArray(window.state.products)?window.state.products:[]}function l(t){if(!t)return 0;try{if("function"==typeof getDiscountedUsd)return Number(getDiscountedUsd(t)||0)}catch(t){}var e=Number(t.priceUsd||0),n=Number(t.discount||0);return n>0?e*(1-n/100):e}function u(){return"SYP"}function f(t){try{if("function"==typeof getDisplayPrice)return getDisplayPrice(t).primary}catch(t){}var e=window.state&&Number(window.state.exchangeRate)||156;return Math.round(t*e).toLocaleString("en-US")+" ل.س"}function m(t){try{if("function"==typeof formatSypOld)return formatSypOld(t)}catch(t){}var e=window.state&&Number(window.state.exchangeRate)||156;return"("+Math.round(t*e*100).toLocaleString("en-US")+" ل.س قديمة)"}function g(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var h,w=(h={},[["لبس","ملابس","ثياب","تياب","اواعي","أواعي","ازياء","أزياء","clothes","clothing","fashion","wear","outfit"],["الكترونيات","إلكترونيات","اجهزة","أجهزة","electronics","tech","gadgets"],["ساعة","ساعات","ساعه","watch","watches","wristwatch","timepiece"],["ذكية","ذكي","سمارت","smart","smartwatch"],["ساعة ذكية","ساعات ذكية","smartwatch","smart watch","btalk"],["سماعة","سماعات","سماعه","ايربودز","هيدفون","earbuds","earphones","headphones","headset","airpods","buds","tws"],["شاحن","شواحن","ادابتر","أدابتر","charger","charging","adapter"],["باور بانك","بنك طاقة","شاحن متنقل","powerbank","power bank"],["كابل","كيبل","وصلة","سلك","cable","cord","wire","usb","type-c"],["موبايل","جوال","هاتف","تلفون","تليفون","phone","smartphone","mobile"],["كفر","جراب","حافظة","غطاء","case","cover","bumper","sleeve"],["شاشة","اسكرين","لصقة","screen","protector","glass"],["حامل","ستاند","قاعدة","stand","holder","mount"],["سبيكر","مكبر صوت","speaker","soundbar"],["بلوتوث","لاسلكي","وايرلس","bluetooth","wireless"],["مقاوم للماء","ضد الماء","waterproof","water resistant"],["لابتوب","لاب توب","كمبيوتر","laptop","notebook","computer","pc"],["كيبورد","لوحة مفاتيح","keyboard"],["ماوس","فأرة","mouse"],["كاميرا","كميرا","camera","webcam"],["اضاءة","إضاءة","لمبة","ضوء","light","lamp","led"],["أوميغا","اوميجا","أوميجا","اوميغا","omega","fish oil","زيت السمك"],["فيتامين","فيتامينات","مالتي فيتامين","vitamin","vitamins","multivitamin"],["مكمل","مكملات","غذائي","supplement","supplements","nutrition"],["كولاجين","collagen"],["مغنيسيوم","ماغنيسيوم","magnesium"],["زنك","zinc"],["حديد","iron"],["كالسيوم","calcium"],["بروتين","protein","whey"],["كرياتين","creatine"],["عطر","عطور","برفان","بارفان","perfume","parfum","fragrance","cologne","mist"],["كريم","مرطب","لوشن","cream","moisturizer","lotion","balm"],["سيروم","serum"],["غسول","منظف","cleanser","face wash"],["واقي شمس","صن بلوك","sunscreen","sunblock","spf"],["مكياج","ميك اب","تجميل","makeup","cosmetics"],["روج","أحمر شفاه","حمرة","lipstick","lip gloss"],["ماسكارا","مسكرة","mascara"],["كحل","ايلاينر","eyeliner"],["فاونديشن","كريم أساس","foundation"],["ماسك","قناع","mask"],["شامبو","shampoo"],["بلسم","conditioner"],["مجفف شعر","سشوار","hair dryer"],["مكواة شعر","فير","straightener","curler"],["فستان","فساتين","دريس","dress","gown","maxi"],["عباية","عبايات","عباءة","abaya","kaftan","قفطان"],["حجاب","شال","طرحة","ايشارب","hijab","scarf","shawl"],["جاكيت","معطف","سترة","بالطو","كوت","jacket","coat","blazer","parka","trench"],["هودي","سويتشيرت","بلوفر","كنزة","hoodie","sweatshirt","pullover","sweater"],["قميص","شيميز","بلوزة","توب","shirt","blouse","top"],["تيشيرت","تي شيرت","بولو","tshirt","t-shirt","tee","polo"],["بنطلون","بنطال","سروال","جينز","ليجنز","pants","trousers","jeans","denim","leggings","joggers"],["تنورة","جيبة","skirt"],["شورت","shorts"],["بيجاما","بيجامة","بجامة","منامة","نوم","pajama","pyjama","sleepwear","loungewear"],["طقم","بدلة","كابلز","مزدوج","set","suit","outfit","couple","couples","matching"],["رياضي","سبورت","رياضة","sport","sports","athletic","gym","fitness","activewear"],["حذاء","أحذية","احذية","جزمة","شوز","بوت","كعب","صندل","شبشب","سليبر","shoes","shoe","sneakers","boots","heels","sandals","slippers"],["حقيبة","حقائب","شنطة","شنط","باك باك","bag","bags","handbag","backpack","tote","crossbody","purse","wallet","محفظة","جزدان"],["نظارة","نظارات","شمسية","glasses","sunglasses","eyewear"],["خاتم","اسوارة","سوار","عقد","سلسال","قلادة","حلق","قرط","مجوهرات","اكسسوار","ring","bracelet","necklace","earrings","jewelry","accessories"],["حزام","قشاط","belt"],["قبعة","طاقية","كاب","hat","cap","beanie"],["نسائي","نساء","حريمي","بناتي","ستاتي","women","woman","ladies","female","girls"],["رجالي","رجال","شبابي","ولادي","men","man","mens","male","boys"],["أطفال","اطفال","طفل","بيبي","مواليد","kids","kid","children","baby","toddler"],["شتوي","شتاء","دافئ","فرو","صوف","winter","warm","fleece","wool","fur","thermal"],["صيفي","صيف","خفيف","قطن","كتان","summer","lightweight","cotton","linen"],["كاجوال","يومي","عملي","casual","daily"],["رسمي","سهرة","مناسبات","formal","evening","party","elegant"],["جلد","جلدي","leather"],["مخمل","قطيفة","velvet"],["حرير","ساتان","silk","satin"],["أسود","اسود","سوداء","black"],["أبيض","ابيض","بيضاء","white"],["أحمر","احمر","حمراء","red"],["أزرق","ازرق","زرقاء","كحلي","سماوي","blue","navy","sky"],["أخضر","اخضر","خضراء","زيتي","green","olive"],["أصفر","اصفر","صفراء","yellow"],["وردي","زهري","بينك","pink","rose"],["بنفسجي","موف","purple","violet","lavender"],["بني","قهوة","عسلي","جملي","brown","camel","coffee"],["بيج","سكري","كريمي","beige","cream","ivory"],["رمادي","رصاصي","سكني","فضي","gray","grey","silver"],["ذهبي","دهبي","gold","golden"],["برتقالي","orange"],["برو","pro"],["ماكس","max"],["ألترا","الترا","ultra"],["بلس","بلاس","plus"],["ميني","mini"],["لايت","lite"]].forEach((function(t){var e=t.map((function(t){return t.toLowerCase()}));e.forEach((function(t){h[t]||(h[t]=[]),e.forEach((function(e){e!==t&&-1===h[t].indexOf(e)&&h[t].push(e)}))}))})),["ملابس","لبس","ثياب","تياب","اواعي","أواعي","ازياء","أزياء","clothes","clothing","fashion","wear","outfit"].forEach((function(t){h[t]=h[t]||[],["نسائي","رجالي","أطفال","فستان","جاكيت","بلوزة","بنطلون","بيجاما","هودي","طقم","عباية"].forEach((function(e){-1===h[t].indexOf(e)&&h[t].push(e)}))})),["الكترونيات","إلكترونيات","اجهزة","أجهزة","electronics","tech","gadgets"].forEach((function(t){h[t]=h[t]||[],["ساعة","سماعة","شاحن","باور بانك","موبايل","سبيكر","كابل"].forEach((function(e){-1===h[t].indexOf(e)&&h[t].push(e)}))})),h);function y(t){return String(t||"").toLowerCase().replace(/[\u064B-\u065F\u0670]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه")}function b(t){for(var e={"أ":"a","إ":"a","آ":"a","ا":"a","ى":"i","ة":"t","ب":"b","پ":"b","ت":"t","ث":"s","ج":"j","ح":"h","خ":"k","د":"d","ذ":"z","ر":"r","ز":"z","س":"s","ش":"sh","ص":"s","ض":"d","ط":"t","ظ":"z","ع":"a","غ":"j","ف":"f","ڤ":"f","ق":"k","ك":"k","گ":"j","ل":"l","م":"m","ن":"n","ه":"h","و":"w","ؤ":"w","ي":"y","ئ":"y"},n=String(t||"").toLowerCase().replace(/[\u064B-\u065F\u0670]/g,""),o="",r=0;r<n.length;r++){var a=n[r];o+=void 0!==e[a]?e[a]:a}function i(t){return t.replace(/ph/g,"f").replace(/gh/g,"j").replace(/kh/g,"k").replace(/ch/g,"sh").replace(/zh/g,"j").replace(/th/g,"t").replace(/c([eiy])/g,"s$1").replace(/[cq]/g,"k").replace(/[p]/g,"b").replace(/[v]/g,"f").replace(/[g]/g,"j").replace(/([a-z0-9])\1+/g,"$1").replace(/([a-z])w(?=[aeiou]|$)/g,"$1w").replace(/[aeiouyw]/g,"").replace(/[^a-z0-9]/g,"")}var d=[],s=i(o.replace(/^x/,"sh").replace(/x/g,"ks"));s&&d.push(s);var c=i(o.replace(/x/g,"ks"));c&&-1===d.indexOf(c)&&d.push(c);var l=o.replace(/ph/g,"f").replace(/gh/g,"j").replace(/kh/g,"k").replace(/ch/g,"sh").replace(/c([eiy])/g,"s$1").replace(/[cq]/g,"k").replace(/[p]/g,"b").replace(/[v]/g,"f").replace(/[g]/g,"j").replace(/^x/,"sh").replace(/x/g,"ks").replace(/[aeiouy]/g,"").replace(/[^a-z0-9]/g,"").replace(/(.)\1+/g,"$1");return l&&-1===d.indexOf(l)&&d.push(l),d}function v(t,e){if(t===e)return!0;var n=t.length,o=e.length;if(Math.abs(n-o)>1)return!1;for(var r=0,a=0,i=0;r<n&&a<o;)if(t[r]===e[a])r++,a++;else{if(++i>1)return!1;n>o?r++:(o>n||r++,a++)}return(r<n||a<o)&&i++,i<=1}function x(t,e){var n=b(t).filter((function(t){return t.length>=2}));if(!n.length)return!1;for(var o=0;o<e.length;o++)for(var r=b(e[o]).filter((function(t){return t.length>=2})),a=0;a<n.length;a++)for(var i=n[a],d=0;d<r.length;d++){var s=r[d];if(i===s)return!0;if(2===i.length){if(s.length<=3&&0===s.indexOf(i))return!0}else{if(0===s.indexOf(i)&&i.length>=Math.max(3,Math.ceil(.6*s.length)))return!0;if(s.length>=Math.max(3,Math.ceil(.65*i.length))&&0===i.indexOf(s))return!0;if(i.length>=4&&-1!==s.indexOf(i))return!0;if(i.length>=5&&s.length>=5&&v(i,s))return!0}}return!1}function S(t,e){var n=String(t||"").toLowerCase(),o=y(n),r=String(e||"").trim().toLowerCase(),a=y(r);if(!a)return 1;if(-1!==n.indexOf(r)||-1!==o.indexOf(a))return 100;var i=w[r]||w[a];if(i&&i.some((function(t){return-1!==o.indexOf(y(t))})))return 85;for(var d=r.split(/[\s\-_,/]+/).filter(Boolean),s=n.split(/[\s\-_,/]+/).filter(Boolean),c=s.slice(),l=0;l<s.length-1;l++)c.push(s[l]+s[l+1]);for(var u=0,p=0;p<d.length;p++){var f=d[p],m=y(f);if(-1===n.indexOf(f)&&-1===o.indexOf(m)){var g=w[f]||w[m];if(g&&g.some((function(t){var e=y(t);return-1!==o.indexOf(e)})))u+=22;else{if(!x(f,c))return 0;u+=18}}else u+=30}return u||1}window.__bilingualMatchesText=function(t,e){return S(t,e)>0},window.__bilingualScoreText=S,window.__trendABRebuildSearchFromCatalog=function(){};var C=window.__bilingualMatchesText;function _(t){var e=String(t||"").trim().toLowerCase(),n=c();return e?n.map((function(t){if(!t)return null;var n=[t.name,t.brand,t.category,t.subCategory].join(" "),o=[t.desc,Array.isArray(t.specs)?t.specs.join(" "):t.specs,(t.colors||[]).join(" ")].join(" "),r=S(n,e),a=r>0?2*r:S(n+" "+o,e);return a>0?{p:t,score:a}:null})).filter(Boolean).sort((function(t,e){return e.score-t.score})).map((function(t){return t.p})):[]}function A(t){try{window.tdInterest&&window.tdInterest.trackQuery(t)}catch(t){}var n=String(t||"").trim();if(!(n.length<2)){var o=a(e,[]);o=[n].concat(o.filter((function(t){return t!==n}))).slice(0,6),i(e,o)}}function k(){var e=t("trendabSearchResultsModal");if(e)return e;(e=document.createElement("div")).id="trendabSearchResultsModal",e.className="trendab-sr-modal hidden",e.setAttribute("dir","rtl"),e.innerHTML='<div class="tsr-backdrop"></div><div class="tsr-sheet"><div class="tsr-header"><button type="button" id="tsrCloseBtn" class="tsr-back-btn" aria-label="رجوع">✕</button><div class="tsr-input-wrap"><input id="tsrInput" type="search" enterkeyhint="search" placeholder="ابحث في تريند أَب..." class="tsr-input" /><button type="button" id="tsrGoBtn" class="tsr-go-btn" aria-label="بحث"></button></div></div><div class="tsr-meta-bar"><span id="tsrCountLabel" class="tsr-count"></span><div class="tsr-sort-pills no-scrollbar"><button type="button" class="tsr-pill active" data-srsort="relevance">الأكثر صلة</button><button type="button" class="tsr-pill" data-srsort="price_asc">الأقل سعراً</button><button type="button" class="tsr-pill" data-srsort="price_desc">الأعلى سعراً</button><button type="button" class="tsr-pill" data-srsort="sale">تخفيضات</button></div></div><div id="tsrGrid" class="tsr-grid"></div></div>',document.body.appendChild(e),t("tsrCloseBtn").addEventListener("click",E),e.querySelector(".tsr-backdrop").addEventListener("click",E);var n=t("tsrInput");return t("tsrGoBtn").addEventListener("click",(function(){var e=n.value||"";t("searchInput")&&(t("searchInput").value=e),B(e)})),n.addEventListener("keydown",(function(e){if("Enter"===e.key){e.preventDefault();var o=n.value||"";t("searchInput")&&(t("searchInput").value=o),A(o),B(o)}})),e.querySelectorAll(".tsr-pill").forEach((function(t){t.addEventListener("click",(function(){o=t.getAttribute("data-srsort")||"relevance",e.querySelectorAll(".tsr-pill").forEach((function(e){e.classList.toggle("active",e===t)})),window._tsrInFilterMode||!String(n.value||"").trim()&&r.active?I():B(n.value||"")}))})),e}window.__tdV514PopHooked||(window.__tdV514PopHooked=!0,window.addEventListener("popstate",(function(){var fd=t("trendabFilterDrawer");if(fd&&!fd.classList.contains("hidden"))return $(),void 0;var sr=t("trendabSearchResultsModal");if(sr&&!sr.classList.contains("hidden"))return E(),void 0})));function E(){var e=t("trendabSearchResultsModal");e&&e.classList.add("hidden"),window._tsrInFilterMode=!1;var n=t("searchInput");n&&n.value&&(n.value=""),void 0!==searchQuery&&(searchQuery=""),"function"!=typeof window.goHomeView||window._quickFilter&&"all"!==window._quickFilter||void 0!==activeCategory&&"الكل"!==activeCategory?"function"==typeof window.renderShop&&window.renderShop():window.goHomeView()}function B(e){var n=String(e||"").trim();if(n||!window._tsrInFilterMode&&!r.active){window._tsrInFilterMode=!1;var a=k(),i=n;try{a.classList.contains("hidden")&&history.pushState({tdOverlay:"searchResults"},"")}catch(_e){}t("tsrInput")&&(t("tsrInput").value=i);var d=(i?_(i):c().filter(Boolean)).slice();"sale"===o?d=d.filter((function(t){return Number(t.discount||0)>0})):"price_asc"===o?d.sort((function(t,e){return l(t)-l(e)})):"price_desc"===o&&d.sort((function(t,e){return l(e)-l(t)})),t("tsrCountLabel").textContent=i?"نتائج «"+i+"» ("+d.length+" منتج)":"كل المنتجات ("+d.length+" منتج)";var s=t("tsrGrid");d.length?(s.innerHTML='<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:12px 14px 28px;align-items:stretch;">'+d.map((function(t){var e=Number(t.discount||0),n=l(t);return'<div class="tsr-card" data-srpid="'+g(t.id)+'"><div class="tsr-img-wrap"><img src="'+g(t.image||"")+'" alt="'+g(t.name)+'" loading="lazy" />'+(e>0?'<span class="trendab-disc-badge">-'+e+"%</span>":"")+'</div><div class="tsr-card-body"><div class="tsr-cat">'+g(window.tdFormatCatSub(t)||t.category||"")+'</div><div class="tsr-name">'+g(t.name)+'</div><div class="tsr-price-row"><span class="tsr-price">'+g(tdIsGlobalProd(t)?formatUsd(n):f(n))+"</span></div></div></div>"})).join("")+"</div>",s.querySelectorAll(".tsr-card").forEach((function(t){t.addEventListener("click",(function(e){if(!e.target.closest("[data-sradd]")){var n=t.getAttribute("data-srpid");E(),"function"==typeof openProductModal&&openProductModal(n)}}))})),s.querySelectorAll("[data-sradd]").forEach((function(t){t.addEventListener("click",(function(e){e.stopPropagation();var n=t.getAttribute("data-sradd"),o=c().find((function(t){return String(t.id)===String(n)}));o&&"function"==typeof addToCart&&(addToCart(o,o.sizes&&o.sizes[0]||"M"),t.textContent="✓ أُضيف",setTimeout((function(){t.textContent="+ للسلة"}),1200))}))}))):(s.innerHTML='<div class="tsr-empty"><div class="tsr-empty-icon"></div><div class="tsr-empty-title">لم نجد منتجات مطابقة لـ «'+g(i)+'»</div><div class="tsr-empty-sub">جرّب البحث بإحدى الكلمات الشائعة:</div><div class="tsr-empty-chips">'+["جاكيت","عباية","ساعات","بيجاما","فستان"].map((function(t){return'<button type="button" class="ts-chip ts-chip-hot" data-tsrsug="'+g(t)+'">'+g(t)+"</button>"})).join("")+"</div></div>",s.querySelectorAll("[data-tsrsug]").forEach((function(e){e.addEventListener("click",(function(){var n=e.getAttribute("data-tsrsug");t("searchInput")&&(t("searchInput").value=n),B(n)}))}))),a.classList.remove("hidden")}else I()}function I(){window._tsrInFilterMode=!0;var e=k();try{e.classList.contains("hidden")&&history.pushState({tdOverlay:"searchResults"},"")}catch(_e){}t("tsrInput")&&(t("tsrInput").value="");var n=L().slice(),a=r.sort||"newest";"sale"===o||"deals"===a?n=n.filter((function(t){return Number(t.discount||0)>0})):"price_asc"===o||"price_asc"===a?n.sort((function(t,e){return l(t)-l(e)})):"price_desc"!==o&&"price_desc"!==a||n.sort((function(t,e){return l(e)-l(t)}));var i=f(r.minUsd)+" – "+f(r.maxUsd);t("tsrCountLabel").innerHTML="<span>نتائج التصفية ("+n.length+" منتج) · "+g(i)+'</span> <button type="button" id="tsrEditFilterBtn" style="margin-inline-start:8px;padding:3px 9px;border-radius:9999px;background:#ecfdf5;color:#0f766e;border:1px solid #0f766e;font-size:11px;font-weight:800;cursor:pointer;">تعديل التصفية</button>';var d=t("tsrEditFilterBtn");d&&d.addEventListener("click",(function(){E(),U()}));var s=t("tsrGrid");if(n.length)s.innerHTML='<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:12px 14px 28px;align-items:stretch;">'+n.map((function(t){var e=Number(t.discount||0),n=l(t),o=tdIsGlobalProd(t)||"SYP"!==u()?"":'<div style="font-size:10px;color:#78716c;font-weight:700;">'+g(m(n))+"</div>";return'<div class="tsr-card" style="display:flex;flex-direction:column;background:#ffffff;border:1px solid #e7e5e4;border-radius:16px;overflow:hidden;cursor:pointer;" data-srpid="'+g(t.id)+'"><div class="tsr-img-wrap" style="width:100%;height:170px;position:relative;flex-shrink:0;background:#f5f5f4;overflow:hidden;"><img src="'+g(t.image||"")+'" alt="'+g(t.name)+'" loading="eager" style="width:100%;height:100%;object-fit:cover;display:block;" />'+(e>0?'<span class="trendab-disc-badge">-'+e+"%</span>":"")+'</div><div class="tsr-card-body" style="padding:9px 10px 11px;display:flex;flex-direction:column;gap:4px;flex:1;justify-content:space-between;background:#ffffff;"><div class="tsr-cat" style="font-size:10px;font-weight:800;color:#0f766e;">'+g(window.tdFormatCatSub(t)||t.category||"")+'</div><div class="tsr-name" style="font-size:12px;font-weight:800;color:#1c1917;line-height:1.35;">'+g(t.name)+'</div><div style="padding-top:2px;"><span class="tsr-price td-price-main">'+g(tdIsGlobalProd(t)?formatUsd(n):f(n))+"</span>"+o+"</div></div></div>"})).join("")+"</div>",s.querySelectorAll(".tsr-card").forEach((function(t){t.addEventListener("click",(function(e){if(!e.target.closest("[data-sradd]")){var n=t.getAttribute("data-srpid");E(),"function"==typeof openProductModal&&openProductModal(n)}}))})),s.querySelectorAll("[data-sradd]").forEach((function(t){t.addEventListener("click",(function(e){e.stopPropagation();var n=t.getAttribute("data-sradd"),o=c().find((function(t){return String(t.id)===String(n)}));o&&"function"==typeof addToCart&&(addToCart(o,o.sizes&&o.sizes[0]||"M"),t.textContent="✓ أُضيف",setTimeout((function(){t.textContent="+ للسلة"}),1200))}))}));else{s.innerHTML='<div class="tsr-empty"><div class="tsr-empty-icon"></div><div class="tsr-empty-title">لا توجد منتجات ضمن هذا النطاق</div><div class="tsr-empty-sub">جرّب توسيع نطاق السعر أو تغيير القسم</div><div class="tsr-empty-chips"><button type="button" id="tsrReopenFilter" class="ts-chip ts-chip-hot">تعديل التصفية</button></div></div>';var p=t("tsrReopenFilter");p&&p.addEventListener("click",(function(){E(),U()}))}e.classList.remove("hidden")}function M(){var e=t("searchInput"),n=e?String(e.value||"").trim():"",o=t("trendabSearchDropdown");o&&o.classList.add("hidden"),n?(A(n),B(n)):"function"==typeof goToStoreHome&&goToStoreHome()}function T(){var t=c(),e=300;return t.forEach((function(t){var n=l(t);n>e&&(e=n)})),e<=300?300:e<=500?500:e<=1e3?1e3:100*Math.ceil(e/100)}function L(){return c().slice().filter((function(t){if(!t)return!1;if("الكل"!==r.category){var e=String(t.category||"");if(e!==r.category&&-1===e.indexOf(r.category)&&("إلكترونيات"!==r.category&&"ساعات وإلكترونيات"!==r.category||!/ساع|إلكترون|الكترون/.test(e)))return!1}if("local"===r.source&&!0!==t.isLocal&&"local"!==t.origin)return!1;if("global"===r.source&&(!0===t.isLocal||"local"===t.origin))return!1;if("sale"===r.source&&Number(t.discount||0)<=0)return!1;if("instock"===r.source&&!1===t.inStock)return!1;if(("sale"===o||"deals"===r.sort)&&Number(t.discount||0)<=0)return!1;var n=l(t);return!(n<r.minUsd||n>r.maxUsd)}))}function N(t){if(!t)return null;var p=t.getAttribute("data-pid")||("openProduct"===t.getAttribute("data-td-click")?t.getAttribute("data-td-arg"):"");if(p)return p;var e=(t.getAttribute("onclick")||"").match(/openProductModal\(['"]([^'"]+)['"]\)/);if(e)return e[1];var n=t.querySelector("[data-id]");return n?n.getAttribute("data-id"):t.getAttribute("data-id")||null}function P(){var e=t("trendabOpenFilterBtn");if(e){var n=function(){if(!r.active)return 0;var t=0;return(r.minUsd>0||r.maxUsd<r.sliderCeilUsd)&&t++,"الكل"!==r.category&&t++,"all"!==r.source&&t++,"newest"!==r.sort&&t++,t}();e.classList.toggle("has-filters",n>0),e.innerHTML=n>0?'تصفية <span class="tf-badge">'+n+"</span>":"تصفية"}}function D(){if(d().filterEnabled){var e=t("sortSelect");if(e&&!t("trendabOpenFilterBtn")){var n=e.parentElement;if(n){var o=document.createElement("button");o.id="trendabOpenFilterBtn",o.type="button",o.className="trendab-filter-trigger",o.innerHTML="تصفية",o.addEventListener("click",U),n.insertBefore(o,e)}}}}function O(){var e=T();r.sliderCeilUsd=e;var n=t("tfdMinRange"),o=t("tfdMaxRange");n&&o&&(n.max=e,o.max=e,(!r.active||r.maxUsd>e)&&(r.maxUsd=e,o.value=e));var a="USD"===u(),i=t("tfdOldSypLine"),d=t("tfdPriceLine"),s=t("tfdBoundMin"),c=t("tfdBoundMax"),l=t("tfdTrackFill");if(a?(i&&(i.textContent="",i.classList.add("hidden")),d&&(d.textContent="من "+f(r.minUsd)+" — إلى "+f(r.maxUsd)),s&&(s.textContent=f(0)),c&&(c.textContent=f(e))):(i&&(i.classList.remove("hidden"),i.textContent="(من "+m(r.minUsd).replace(/[()]/g,"")+" — إلى "+m(r.maxUsd).replace(/[()]/g,"")+")"),d&&(d.textContent="من "+f(r.minUsd)+" — إلى "+f(r.maxUsd)),s&&(s.textContent=f(0)),c&&(c.textContent=f(e))),l&&e>0){var p=r.minUsd/e*100,g=r.maxUsd/e*100;l.style.left=p+"%",l.style.width=Math.max(0,g-p)+"%"}var h=L().length,w=t("tfdApplyBtn");w&&(w.textContent="عرض النتائج ("+h+" منتج)")}function U(){var e=function(){var e=t("trendabFilterDrawer");if(e)return e;r.sliderCeilUsd=T(),r.active||(r.maxUsd=r.sliderCeilUsd),(e=document.createElement("div")).id="trendabFilterDrawer",e.className="trendab-fd-modal hidden",e.setAttribute("dir","rtl"),e.innerHTML='<div class="tfd-backdrop"></div><div class="tfd-sheet"><div class="tfd-hdr"><div class="tfd-title">التصفية والمواصفات</div><button type="button" id="tfdCloseBtn" class="tfd-close" aria-label="إغلاق">✕</button></div><div class="tfd-body"><div class="tfd-sec"><div class="tfd-sec-title">نطاق السعر</div><div id="tfdOldSypLine" class="tfd-old-syp"></div><div id="tfdPriceLine" class="tfd-price-main"></div><div class="tfd-range-wrap" dir="ltr"><div class="tfd-track-bg"></div><div id="tfdTrackFill" class="tfd-track-fill"></div><input id="tfdMinRange" type="range" min="0" max="'+r.sliderCeilUsd+'" step="1" value="'+r.minUsd+'" class="tfd-range" /><input id="tfdMaxRange" type="range" min="0" max="'+r.sliderCeilUsd+'" step="1" value="'+r.maxUsd+'" class="tfd-range" /></div><div class="tfd-range-bounds" dir="ltr"><span id="tfdBoundMin">$0</span><span id="tfdBoundMax">$'+r.sliderCeilUsd+'</span></div></div><div class="tfd-sec"><div class="tfd-sec-title">القسم والفئة</div><div class="tfd-chips" id="tfdCatChips">'+["الكل","نسائي","رجالي","أطفال","ساعات وإلكترونيات"].map((function(t){return'<button type="button" class="tfd-chip'+(r.category===t?" active":"")+'" data-fcat="'+t+'">'+t+"</button>"})).join("")+'</div></div><div class="tfd-sec"><div class="tfd-sec-title">الماركة والمصدر والتوفّر</div><div class="tfd-chips" id="tfdSrcChips">'+[{id:"all",lbl:"الكل"},{id:"local",lbl:"محلي سريع"},{id:"global",lbl:"عالمي مستورد"},{id:"sale",lbl:"عروض وتخفيضات"},{id:"instock",lbl:"✓ متوفر فقط"}].map((function(t){return'<button type="button" class="tfd-chip'+(r.source===t.id?" active":"")+'" data-fsrc="'+t.id+'">'+t.lbl+"</button>"})).join("")+'</div></div><div class="tfd-sec"><div class="tfd-sec-title">الترتيب حسب</div><div class="tfd-chips" id="tfdSortChips">'+[{id:"newest",lbl:"الأحدث"},{id:"price_asc",lbl:"السعر: الأقل أولاً"},{id:"price_desc",lbl:"السعر: الأعلى أولاً"},{id:"deals",lbl:"أقوى العروض"}].map((function(t){return'<button type="button" class="tfd-chip'+(r.sort===t.id?" active":"")+'" data-fsort="'+t.id+'">'+t.lbl+"</button>"})).join("")+'</div></div></div><div class="tfd-footer"><button type="button" id="tfdResetBtn" class="tfd-reset-btn">إعادة ضبط</button><button type="button" id="tfdApplyBtn" class="tfd-apply-btn">عرض النتائج</button></div></div>',document.body.appendChild(e),t("tfdCloseBtn").addEventListener("click",$),e.querySelector(".tfd-backdrop").addEventListener("click",$);var n=t("tfdMinRange"),o=t("tfdMaxRange");function a(t){var e=Number(n.value),a=Number(o.value);e>a&&("min"===t?(e=a,n.value=e):(a=e,o.value=a)),r.minUsd=e,r.maxUsd=a,r.active=!0,O()}return n.addEventListener("input",(function(){a("min")})),o.addEventListener("input",(function(){a("max")})),e.querySelectorAll("[data-fcat]").forEach((function(t){t.addEventListener("click",(function(){r.category=t.getAttribute("data-fcat"),r.active=!0,e.querySelectorAll("[data-fcat]").forEach((function(e){e.classList.toggle("active",e===t)})),O()}))})),e.querySelectorAll("[data-fsrc]").forEach((function(t){t.addEventListener("click",(function(){r.source=t.getAttribute("data-fsrc"),r.active=!0,e.querySelectorAll("[data-fsrc]").forEach((function(e){e.classList.toggle("active",e===t)})),O()}))})),e.querySelectorAll("[data-fsort]").forEach((function(t){t.addEventListener("click",(function(){r.sort=t.getAttribute("data-fsort"),r.active=!0,e.querySelectorAll("[data-fsort]").forEach((function(e){e.classList.toggle("active",e===t)})),O()}))})),t("tfdResetBtn").addEventListener("click",(function(){r.sliderCeilUsd=T(),r.minUsd=0,r.maxUsd=r.sliderCeilUsd,r.category="الكل",r.source="all",r.sort="newest",r.active=!1,window._tsrInFilterMode=!1,n.max=r.sliderCeilUsd,o.max=r.sliderCeilUsd,n.value=0,o.value=r.sliderCeilUsd,e.querySelectorAll("[data-fcat]").forEach((function(t){t.classList.toggle("active","الكل"===t.getAttribute("data-fcat"))})),e.querySelectorAll("[data-fsrc]").forEach((function(t){t.classList.toggle("active","all"===t.getAttribute("data-fsrc"))})),e.querySelectorAll("[data-fsort]").forEach((function(t){t.classList.toggle("active","newest"===t.getAttribute("data-fsort"))})),O(),P()})),t("tfdApplyBtn").addEventListener("click",(function(){var _isDef=r.minUsd<=0&&r.maxUsd>=r.sliderCeilUsd&&"الكل"===r.category&&"all"===r.source&&"newest"===r.sort;if(_isDef){r.active=!1,o="relevance",window._tsrInFilterMode=!1;try{"undefined"!=typeof activeCategory&&(activeCategory="الكل"),"undefined"!=typeof activeSubCategory&&(activeSubCategory="الكل")}catch(_e){}return $(),E(),P(),void("function"==typeof R&&R())}r.active=!0,"deals"!==r.sort&&"sale"===o&&(o="relevance"),$(),I(),P()})),e}();try{!function(t){var e=void 0!==activeCategory?activeCategory:"الكل";r.active||(r.category=e&&"الكل"!==e?e:"الكل");var n=["الكل"];c().forEach((function(t){var e=String(t&&t.category||"").trim();e&&"الكل"!==e&&-1===n.indexOf(e)&&n.push(e)})),"الكل"!==r.category&&-1===n.indexOf(r.category)&&n.push(r.category);var o=t.querySelector("#tfdCatChips");o&&(o.innerHTML=n.map((function(t){return'<button type="button" class="tfd-chip'+(r.category===t?" active":"")+'" data-fcat="'+g(t)+'">'+g(t)+"</button>"})).join(""),o.querySelectorAll("[data-fcat]").forEach((function(t){t.addEventListener("click",(function(){r.category=t.getAttribute("data-fcat"),r.active=!0,o.querySelectorAll("[data-fcat]").forEach((function(e){e.classList.toggle("active",e===t)})),O()}))})))}(e)}catch(t){}var _wasHid=e.classList.contains("hidden");O(),e.classList.remove("hidden");if(_wasHid)try{history.pushState({tdOverlay:"filterDrawer"},"")}catch(_e){}}function $(){var e=t("trendabFilterDrawer");e&&e.classList.add("hidden"),"function"==typeof P&&P()}function j(){var el=document.getElementById("trendabFlashTimer");if(el)el.remove();}function R(){var e=t("productGrid"),n=c();e&&n.length&&(Array.prototype.forEach.call(e.children,(function(t){var e=N(t);if(e){var o=n.find((function(t){return String(t.id)===String(e)}));if(o){var r=t.querySelector(".product-open")||t.firstElementChild;if(r&&Number(o.discount||0)>0&&!r.querySelector(".trendab-disc-badge")){var a=document.createElement("span");a.className="trendab-disc-badge",a.textContent="-"+Number(o.discount)+"%",r.appendChild(a)}}}})),function(){var e=t("productGrid"),n=t("productsCountLabel");if(e){var o=c();if(o.length){var a=Array.prototype.slice.call(e.querySelectorAll(".pc[data-pid], article[data-pid], div[onclick*=openProductModal], div[data-td-click=openProduct]"));a.length||(a=Array.prototype.slice.call(e.children));var i=0;a.forEach((function(t){var e=N(t);if(e){var n=o.find((function(t){return String(t.id)===String(e)}));if(n){var a=!0;if(r.active){"local"===r.source&&!0!==n.isLocal&&"local"!==n.origin?a=!1:"global"!==r.source||!0!==n.isLocal&&"local"!==n.origin?("sale"===r.source&&Number(n.discount||0)<=0||"instock"===r.source&&!1===n.inStock)&&(a=!1):a=!1;var d=l(n);(d<r.minUsd||d>r.maxUsd)&&(a=!1)}t.style.display=a?"":"none",a&&i++}else i++}})),n&&(n.textContent="عرض "+i+" منتج"),P()}}}())}function H(){var t=a(n,[]),e=c();return t.map((function(t){return e.find((function(e){return String(e.id)===String(t)}))})).filter(Boolean)}function F(){var e=t("trendabRecentSection");e&&e.parentNode&&e.parentNode.removeChild(e)}window.__bilingualMatchesText=function(t,e){try{window.__trendABRebuildSearchFromCatalog()}catch(t){}return C(t,e)},window.openFilterDrawer=U;var z=null;function q(){var t="";try{(t=localStorage.getItem("trendab_chat_cid_v1")||(window.BUSHRA_CLIENT_ID?0===window.BUSHRA_CLIENT_ID.indexOf("C-")?window.BUSHRA_CLIENT_ID:"C-"+window.BUSHRA_CLIENT_ID.slice(-4):""))||(t="C-"+String(Math.floor(1e3+9e3*Math.random()))),localStorage.setItem("trendab_chat_cid_v1",t)}catch(e){t="C-1000"}var e=a("trendab_profile_v1",{})||{},e2=a("bushra_cust_profile_v1",{})||{},e3=a("bushra_customer_profile",{})||{},gu=a("td_google_user",{})||{};return{clientId:t,customerName:String(e.name||e2.name||e3.name||localStorage.getItem("trendab_chat_name_v1")||gu.name||"").trim(),customerPhone:String(e.phone||e2.phone||e3.phone||localStorage.getItem("trendab_chat_phone_v1")||"").trim()}}function V(){if(window.goToSearchResults=M,function(){if(!window.__trendabDrawerSwipeBound){window.__trendabDrawerSwipeBound=!0;var e=0,n=0,o=!1,r=!1;document.addEventListener("touchstart",(function(a){if(a.touches&&1===a.touches.length){var i=a.touches[0],d=t("noonMenuDrawer"),s=d&&"none"!==d.style.display;if(r=s,s)e=i.clientX,n=i.clientY,o=!0;else{var c=a.target;if(["productModal","aiAssistModal","chatProductModal","cartModal","checkoutModal"].some((function(t){var e=document.getElementById(t);return!!(e&&!e.classList.contains("hidden")&&"none"!==e.style.display&&null!==e.offsetParent||e&&"fixed"===getComputedStyle(e).position&&"none"!==getComputedStyle(e).display&&!e.classList.contains("hidden"))}))||c&&c.closest&&c.closest("#productModal, #heroSlidesBar, #heroSlidesTrack, .no-scrollbar, .h-scroll, input, textarea, select, .tfd-range-wrap, [data-gallery], .overflow-x-auto"))return void(o=!1);if(i.clientX<.82*window.innerWidth)return void(o=!1);e=i.clientX,n=i.clientY,o=!0}}}),{passive:!0}),document.addEventListener("touchend",(function(t){if(o&&t.changedTouches&&t.changedTouches.length){o=!1;var a=t.changedTouches[0],i=a.clientX-e,d=a.clientY-n;Math.abs(i)<55||Math.abs(i)<1.35*Math.abs(d)||(!r&&i<-55?"function"==typeof window.openNoonMenuDrawer&&window.openNoonMenuDrawer():r&&i>55&&"function"==typeof window.closeNoonMenuDrawer&&window.closeNoonMenuDrawer())}}),{passive:!0})}}(),"function"==typeof window.openNoonMenuDrawer&&!window.__trendabProDrawerHooked){window.__trendabProDrawerHooked=!0;var o=window.openNoonMenuDrawer;window.openNoonMenuDrawer=function(){var e=o.apply(this,arguments);try{!function(){var e=t("noonMenuBody");if(e){var n=t("trendabDrawerRecent");n&&n.remove();var o=H();if(d().recentEnabled&&o.length){var r=document.createElement("div");r.id="trendabDrawerRecent",r.style.cssText="padding:12px 14px;border-top:1px solid rgba(148,163,184,0.18);margin-top:4px;",r.innerHTML='<div style="font-size:12px;font-weight:900;color:#44403c;margin-bottom:8px;">شاهدتَ مؤخراً</div><div class="no-scrollbar" style="display:flex;gap:8px;overflow-x:auto;padding-bottom:2px;">'+o.map((function(t){var e=l(t);return'<button type="button" data-drvid="'+g(t.id)+'" style="width:86px;flex-shrink:0;text-align:right;background:#fafaf9;border:1px solid #e7e5e4;border-radius:10px;padding:4px;cursor:pointer;"><img src="'+g(t.image||"")+'" alt="'+g(t.name)+'" loading="lazy" style="width:100%;height:66px;object-fit:cover;border-radius:7px;" /><div style="font-size:10px;font-weight:800;color:#1c1917;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">'+g(t.name)+'</div><div class="td-price-main" style="font-size:11px;">'+g(tdIsGlobalProd(t)?formatUsd(e):f(e))+"</div></button>"})).join("")+"</div>",e.appendChild(r),r.querySelectorAll("[data-drvid]").forEach((function(t){t.addEventListener("click",(function(){var e=t.getAttribute("data-drvid");"function"==typeof window.closeNoonMenuDrawer&&window.closeNoonMenuDrawer(),"function"==typeof openProductModal&&openProductModal(e)}))}))}}}()}catch(t){}return e}}if(function(){var e=t("chatMessagesBox");if(e&&e.parentElement&&!t("trendabChatIdBar")){var n=q(),o=document.createElement("div");o.id="trendabChatIdBar",o.style.cssText="padding:8px 10px;background:#ecfdf5;border-bottom:1px solid #a7f3d0;display:flex;flex-wrap:wrap;gap:6px;align-items:center;",o.innerHTML='<span style="font-size:11px;font-weight:800;color:#065f46;">رقم المحادثة #'+g(window.__tdCleanDigits?window.__tdCleanDigits(n.clientId):n.clientId)+':</span><input id="tcidName" type="text" placeholder="اسمك (اختياري)" value="'+g(n.customerName)+'" style="flex:1;min-width:100px;background:#fff;border:1px solid #a7f3d0;border-radius:8px;padding:4px 8px;font-size:11px;" /><input id="tcidPhone" type="tel" placeholder="رقم هاتفك" value="'+g(n.customerPhone)+'" style="flex:1;min-width:100px;background:#fff;border:1px solid #a7f3d0;border-radius:8px;padding:4px 8px;font-size:11px;" />',e.parentElement.insertBefore(o,e);var r=function(){try{var e=(t("tcidName")||{}).value||"",n=(t("tcidPhone")||{}).value||"";localStorage.setItem("trendab_chat_name_v1",e.trim()),localStorage.setItem("trendab_chat_phone_v1",n.trim())}catch(t){}};t("tcidName").addEventListener("input",r),t("tcidPhone").addEventListener("input",r)}window.tdRefreshChatIdentityBar=function(){try{var info=q(),bar=t("trendabChatIdBar");if(!bar)return;var sp=bar.querySelector("span");if(sp){var cid=localStorage.getItem("bushra_client_id_v1")||info.clientId;sp.textContent="رقم المحادثة #"+(window.__tdCleanDigits?window.__tdCleanDigits(cid):cid)+":"}var ni=t("tcidName"),pi=t("tcidPhone");if(ni&&info.customerName&&!ni.value.trim())ni.value=info.customerName;if(pi&&info.customerPhone&&!pi.value.trim())pi.value=info.customerPhone;if(ni&&info.customerName)localStorage.setItem("trendab_chat_name_v1",ni.value.trim()||info.customerName);if(pi&&info.customerPhone)localStorage.setItem("trendab_chat_phone_v1",pi.value.trim()||info.customerPhone)}catch(x){}};window.tdRefreshChatIdentityBar()}(),"function"==typeof window.pushMessageToCloud&&!window.__trendabChatIdHooked){window.__trendabChatIdHooked=!0;var r=window.pushMessageToCloud;window.pushMessageToCloud=function(t){try{if(t&&"customer"===t.sender){var e=q();t.clientId=t.clientId||e.clientId,e.customerName&&(t.customerName=t.customerName||e.customerName),e.customerPhone&&(t.customerPhone=t.customerPhone||e.customerPhone)}}catch(t){}return r.apply(this,arguments)}}!function(){var e=t("checkoutCard");if(e&&!t("trendabStep1Box")){var n=t("custName"),o=n?n.closest(".grid"):null,r=t("submitInAppOrderBtn"),a=r?r.closest(".grid"):null;if(o&&a){var i=document.createElement("div");i.id="trendabCheckoutStep2",i.className="hidden",i.style.cssText="space-y:12px;";var d=document.createElement("div");d.style.cssText="background:#ecfdf5;border:1px solid #a7f3d0;color:#065f46;border-radius:12px;padding:8px 12px;font-size:11.5px;font-weight:800;margin-bottom:10px;display:flex;align-items:center;justify-content:space-between;gap:8px;",d.innerHTML='<span>بياناتك محمية وتُستخدم لتأكيد الطلب والتوصيل فقط</span><button type="button" id="tckBackBtn" style="background:#fff;border:1px solid #a7f3d0;border-radius:8px;padding:3px 8px;font-size:11px;font-weight:800;color:#065f46;cursor:pointer;flex-shrink:0;">رجوع</button>';var s=document.createElement("div");s.id="trendabStep1Box",s.style.cssText="display:flex;flex-direction:column;gap:8px;padding-top:4px;",s.innerHTML='<div style="font-size:11.5px;font-weight:700;color:#57534e;text-align:center;">الدفع والتفاصيل تُحدَّد مع الإدارة عند تأكيد الطلب</div><button type="button" id="tckContinueBtn" style="width:100%;padding:13px 16px;border-radius:14px;background:#0f766e;color:#fff;font-size:13.5px;font-weight:900;border:0;cursor:pointer;box-shadow:0 4px 14px rgba(15,118,110,.26);">متابعة لإتمام الطلب</button><button type="button" id="tckFastWaBtn" style="width:100%;padding:11px 16px;border-radius:14px;background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;font-size:12.5px;font-weight:800;cursor:pointer;">تأكيد الطلب مباشرة مع فريق المتجر</button>',e.insertBefore(s,o),e.insertBefore(i,o),i.appendChild(d),i.appendChild(o),i.appendChild(a),t("tckContinueBtn").addEventListener("click",(function(){s.classList.add("hidden"),i.classList.remove("hidden"),window.__tdSyncStickyCartBar&&window.__tdSyncStickyCartBar(),t("custName")&&!t("custName").value&&t("custName").focus()})),t("tckBackBtn").addEventListener("click",(function(){i.classList.add("hidden"),s.classList.remove("hidden"),window.__tdSyncStickyCartBar&&window.__tdSyncStickyCartBar()})),t("tckFastWaBtn").addEventListener("click",(function(){var e=(t("custName")||{}).value||"",n=(t("custPhone")||{}).value||"";if(e.trim()&&n.trim()){var o=t("submitWhatsappOrderBtn");if(o)return void o.click()}var r=window.state&&Array.isArray(window.state.cart)?window.state.cart:[];if(r.length){var a=r.map((function(t){return"• "+(t.name||"")+" ("+(t.size||"M")+") × "+(t.qty||1)})),i=r.reduce((function(t,e){return t+Number(e.priceUsd||0)*Number(e.qty||1)}),0),d="طلب جديد — TrendAB | تريند أَب\n"+a.join("\n")+"\n الإجمالي: "+f(i),s=window.state&&window.state.whatsappNumber?String(window.state.whatsappNumber).replace(/[^0-9]/g,""):"",c=s?"https://wa.me/"+s+"?text="+encodeURIComponent(d):"https://wa.me/?text="+encodeURIComponent(d);window.open(c,"_blank","noopener")}}))}}}();try{var u=d().deliveryText;(m=t("trendabDeliveryTrustSpan"))&&u&&(m.textContent=""+u)}catch(t){}s(),t("govSelect")&&!t("govSelect").__govEtaHooked&&(t("govSelect").__govEtaHooked=!0,t("govSelect").addEventListener("change",(function(){setTimeout(s,20)}))),function(){var e=t("searchInput");if(e){var n=e.parentElement;if(n){n.style.position="relative",e.setAttribute("placeholder","");var o=t("trendabAnimPlaceholder");o&&o.remove();var r=document.createElement("span");r.id="trendabAnimPlaceholder",r.className="trendab-anim-ph",r.textContent="ابحث في تريند أَب...",n.appendChild(r);var a=0;e.addEventListener("focus",i),e.addEventListener("blur",i),e.addEventListener("input",i),i(),window.__trendabPhTimer&&clearInterval(window.__trendabPhTimer),window.__trendabPhTimer=setInterval((function(){if(document.body.contains(e)&&(e.setAttribute("placeholder",""),!e.value&&document.activeElement!==e)){var t=function(){var t=["ابحث في تريند أَب...","ابحث عن عباية أو فستان...","ابحث عن جاكيت جلد...","ابحث في التخفيضات ...","ابحث عن ساعات وإلكترونيات..."],e=c();if(e.length){var n=e.slice(0,5).map((function(t){var e=String(t.name||"").trim();return e.length>22&&(e=e.slice(0,22)+"…"),"ابحث عن: "+e}));return["ابحث في تريند أَب..."].concat(n).concat(t.slice(1))}return t}();a=(a+1)%t.length,r.classList.add("is-leaving"),setTimeout((function(){r.textContent=t[a],r.classList.remove("is-leaving"),r.classList.add("is-entering"),requestAnimationFrame((function(){requestAnimationFrame((function(){r.classList.remove("is-entering")}))}))}),220)}}),3e3)}}function i(){var t=Boolean(e.value&&e.value.length>0)||document.activeElement===e;r.classList.toggle("is-hidden",t)}}(),function(){var n=t("searchInput");if(n){var o=n.parentElement;if(o){o.style.position="relative",n.setAttribute("enterkeyhint","search");var r=t("trendabSearchDropdown");r&&r.remove();var s=document.createElement("div");s.id="trendabSearchDropdown",s.className="trendab-search-dd hidden",o.appendChild(s);var c=d().trendingWords;n.addEventListener("focus",(function(){p(),s.classList.remove("hidden")})),n.addEventListener("input",(function(){p(),s.classList.remove("hidden")})),n.addEventListener("keydown",(function(t){"Enter"!==t.key&&13!==t.keyCode||(t.preventDefault(),s.classList.add("hidden"),M())}));var u=o.querySelector(".trendab-search-submit");u&&(u.onclick=function(t){t.preventDefault(),M()}),document.addEventListener("click",(function(t){o.contains(t.target)||s.classList.add("hidden")}))}}function p(){var o=String(n.value||"").trim().toLowerCase();if(o){var r=_(o);if(r.length){var u=r.slice(0,5).map((function(t){var e=Number(t.discount||0),n=l(t);return'<button type="button" class="ts-item" data-pid="'+g(t.id)+'"><img src="'+g(t.image||"")+'" alt="" class="ts-thumb" loading="lazy" /><div class="ts-meta"><div class="ts-title">'+g(t.name)+'</div><div class="ts-sub">'+g(t.category||"")+(e>0?" · خصم "+e+"%":"")+'</div></div><div class="ts-price">'+g(f(n))+"</div></button>"})).join("");u+='<button type="button" id="tsShowAllBtn" class="ts-all-btn">عرض جميع النتائج ('+r.length+") ←</button>",s.innerHTML=u}else s.innerHTML='<div class="ts-empty">لا توجد نتائج مطابقة لـ «'+g(n.value)+"» — اضغط بحث لعرض المقترحات</div>"}else{var m=a(e,[]),h="";m.length&&(h+='<div class="ts-sec"><div class="ts-sec-hdr"><span>عمليات البحث الأخيرة</span><button type="button" id="tsClearRecent" class="ts-clear-btn">مسح</button></div><div class="ts-chips">',m.forEach((function(t){h+='<button type="button" class="ts-chip" data-term="'+g(t)+'">'+g(t)+"</button>"})),h+="</div></div>");var w=H();d().recentEnabled&&w.length&&(h+='<div class="ts-sec"><div class="ts-sec-hdr"><span>شاهدتَ مؤخراً</span></div><div class="no-scrollbar" style="display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;">',w.slice(0,6).forEach((function(t){h+='<button type="button" class="ts-rv-chip" data-pid="'+g(t.id)+'" style="width:74px;flex-shrink:0;text-align:right;background:#fafaf9;border:1px solid #e7e5e4;border-radius:10px;padding:4px;cursor:pointer;"><img src="'+g(t.image||"")+'" alt="" style="width:100%;height:54px;object-fit:cover;border-radius:6px;" /><div style="font-size:9.5px;font-weight:800;color:#1c1917;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">'+g(t.name)+"</div></button>"})),h+="</div></div>"),h+='<div class="ts-sec"><div class="ts-sec-hdr"><span>الأكثر بحثاً الآن</span></div><div class="ts-chips">',c.forEach((function(t){h+='<button type="button" class="ts-chip ts-chip-hot" data-term="'+g(t)+'">'+g(t)+"</button>"})),h+="</div></div>",s.innerHTML=h}s.querySelectorAll(".ts-chip").forEach((function(t){t.addEventListener("click",(function(){var e=t.getAttribute("data-term")||"";n.value=e,n.dispatchEvent(new Event("input",{bubbles:!0})),A(e),s.classList.add("hidden"),M()}))}));var y=t("tsClearRecent");y&&y.addEventListener("click",(function(t){t.stopPropagation(),i(e,[]),p()})),s.querySelectorAll(".ts-item, .ts-rv-chip").forEach((function(t){t.addEventListener("click",(function(){var e=t.getAttribute("data-pid");A(n.value),s.classList.add("hidden"),"function"==typeof openProductModal&&openProductModal(e)}))}));var b=t("tsShowAllBtn");b&&b.addEventListener("click",(function(){s.classList.add("hidden"),M()}))}}();try{var m;u=d().deliveryText,(m=t("trendabDeliveryTrustSpan"))&&u&&(m.textContent=""+u)}catch(t){}if(s(),j(),D(),R(),F(),"function"==typeof window.renderShop&&!window.__trendabProRenderHooked){window.__trendabProRenderHooked=!0;var h=window.renderShop;window.renderShop=function(){var e=h.apply(this,arguments);try{j(),D(),R(),F(),t("trendabFilterDrawer")&&!t("trendabFilterDrawer").classList.contains("hidden")&&O()}catch(t){}return e}}if("function"==typeof window.openProductModal&&!window.__trendabProOpenHooked){window.__trendabProOpenHooked=!0;var w=window.openProductModal;window.openProductModal=function(t){try{!function(t){if(t){var e=a(n,[]);e=[String(t)].concat(e.filter((function(e){return String(e)!==String(t)}))).slice(0,8),i(n,e),F()}}(t)}catch(t){}return w.apply(this,arguments)}}if("function"==typeof window.addToCart&&!window.__trendabProAddHooked){window.__trendabProAddHooked=!0;var y=window.addToCart;window.addToCart=function(e,n){var o=y.apply(this,arguments);try{d().flyEnabled&&function(e){try{var n=document.querySelector('[data-tab="cart"]');if(!n)return;var o=n.getBoundingClientRect(),r=t("modalAddToCartBtn"),a=t("productModal");a&&!a.classList.contains("hidden")&&(r=a.querySelector("img")||t("modalAddToCartBtn"));var i=r?r.getBoundingClientRect():{left:window.innerWidth/2,top:window.innerHeight/2,width:40,height:40},d=document.createElement("img");d.src=e&&e.image||"",d.className="trendab-flyer";var s=i.left+i.width/2-26,c=i.top+i.height/2-26;d.style.left=s+"px",d.style.top=c+"px",document.body.appendChild(d);var l=o.left+o.width/2-14,u=o.top+o.height/2-14;requestAnimationFrame((function(){requestAnimationFrame((function(){d.style.transform="translate3d("+(l-s)+"px,"+(u-c)+"px,0) scale(0.32)",d.style.opacity="0.25"}))})),setTimeout((function(){d.parentNode&&d.parentNode.removeChild(d),n.classList.remove("trendab-cart-pop"),n.offsetWidth,n.classList.add("trendab-cart-pop"),setTimeout((function(){n.classList.remove("trendab-cart-pop")}),450)}),540)}catch(t){}}(e),d().upsellEnabled&&setTimeout((function(){!function(e){if(e){var n=t("trendabAddedUpsell");n&&n.remove(),z&&clearTimeout(z);var o=c(),r=String((e.name||"")+" "+(e.subCategory||"")).toLowerCase().split(/\s+/).filter((function(t){return t.length>=3})),a=o.filter((function(t){return t&&String(t.id)!==String(e.id)&&!1!==t.inStock}));a.sort((function(t,e){return u(e)-u(t)}));var i=a.slice(0,6),d=window.state&&Array.isArray(window.state.cart)?window.state.cart.reduce((function(t,e){return t+Number(e.qty||1)}),0):1,s=document.createElement("div");s.id="trendabAddedUpsell",s.className="trendab-upsell-toast",s.setAttribute("dir","rtl"),s.innerHTML='<div class="tut-top"><img src="'+g(e.image||"")+'" alt="" class="tut-img" /><div class="tut-info"><div class="tut-ok">✓ أُضيف للسلة · في السلة الآن: '+d+'</div><div class="tut-name">'+g(e.name||"")+'</div></div><button type="button" id="tutGoCartBtn" class="tut-cart-btn">عرض السلة</button><button type="button" id="tutCloseBtn" class="tut-close" aria-label="إغلاق">✕</button></div>'+(i.length?'<div class="tut-sim-wrap"><div class="tut-sim-title">قد يعجبك أيضاً (مشابه لاختيارك)</div><div class="tut-sim-row no-scrollbar">'+i.map((function(t){var e=l(t);return'<button type="button" class="tut-sim-card" data-spid="'+g(t.id)+'"><img src="'+g(t.image||"")+'" alt="'+g(t.name)+'" loading="lazy" /><div class="tut-sim-name">'+g(t.name)+'</div><div class="tut-sim-price">'+g(tdIsGlobalProd(t)?formatUsd(e):f(e))+"</div></button>"})).join("")+"</div></div>":""),document.body.appendChild(s),requestAnimationFrame((function(){s.classList.add("show")})),t("tutCloseBtn").addEventListener("click",(function(){s.remove()})),t("tutGoCartBtn").addEventListener("click",(function(){s.remove(),"function"==typeof closeProductModal&&closeProductModal(),"function"==typeof switchTab&&switchTab("cart")})),s.querySelectorAll(".tut-sim-card").forEach((function(t){t.addEventListener("click",(function(){var e=t.getAttribute("data-spid");s.remove(),"function"==typeof openProductModal&&openProductModal(e)}))})),z=setTimeout((function(){s.parentNode&&(s.classList.remove("show"),setTimeout((function(){s.parentNode&&s.remove()}),250))}),6500)}function u(t){var n=0;t.category&&e.category&&t.category===e.category&&(n+=100),t.subCategory&&e.subCategory&&t.subCategory===e.subCategory&&(n+=25);var o=String((t.name||"")+" "+(t.desc||"")).toLowerCase();return r.forEach((function(t){-1!==o.indexOf(t)&&(n+=15)})),n}}(e)}),380)}catch(t){}return o}}}"loading"===document.readyState?document.addEventListener("DOMContentLoaded",(function(){setTimeout(V,60)})):setTimeout(V,60)}(),window.toggleStoreTheme=function(){var t="dark"==("dark"===document.documentElement.getAttribute("data-theme")?"dark":"light")?"light":"dark";document.documentElement.setAttribute("data-theme",t);try{localStorage.setItem("trendab_theme_v1",t)}catch(t){}var e=document.getElementById("drawerThemeLbl");e&&(e.textContent="dark"===t?"التبديل للمظهر الفاتح":"التبديل للمظهر الداكن")},document.addEventListener("DOMContentLoaded",(function(){var t=document.getElementById("noonMenuPanel"),e=document.getElementById("noonMenuBody");if(t&&e&&!document.getElementById("drawerThemeBtn")){var n=document.createElement("button");n.id="drawerThemeBtn",n.type="button",n.onclick=window.toggleStoreTheme,n.style.cssText="width:100%;text-align:right;padding:12px 16px;background:transparent;border:none;border-bottom:1px solid rgba(148,163,184,0.16);display:flex;align-items:center;justify-content:space-between;cursor:pointer;color:inherit;font-size:13px;font-weight:800;";var o="dark"===document.documentElement.getAttribute("data-theme");n.innerHTML='<span id="drawerThemeLbl">'+(o?"التبديل للمظهر الفاتح":"التبديل للمظهر الداكن")+"</span>",e.parentNode.insertBefore(n,e.nextSibling)}})),window.getMyAccountProfile=function(){try{return JSON.parse(localStorage.getItem("trendab_profile_v1")||"{}")}catch(t){return{}}},window.fillCheckoutFromProfile=function(){var t=window.getMyAccountProfile(),e=function(t,e){var n=document.getElementById(t);n&&!n.value.trim()&&e&&(n.value=e)};e("custName",t.name),e("custPhone",t.phone),e("custAddress",t.address)},window.saveMyAccountProfile=function(){var t={name:(document.getElementById("myAccName")?.value||"").trim(),phone:(document.getElementById("myAccPhone")?.value||"").trim(),address:(document.getElementById("myAccAddress")?.value||"").trim()};try{localStorage.setItem("trendab_profile_v1",JSON.stringify(t))}catch(t){}window.fillCheckoutFromProfile(),window.tdSaveProfileToCloud&&window.tdSaveProfileToCloud(t),window.tdRenderAddressSummary&&window.tdRenderAddressSummary(),"function"==typeof showToast&&showToast("تم حفظ بيانات التوصيل بنجاح ✓")},window.clearMyAccountProfile=function(){try{localStorage.removeItem("trendab_profile_v1")}catch(t){}["myAccName","myAccPhone","myAccAddress"].forEach((function(t){var e=document.getElementById(t);e&&(e.value="")})),window.tdSaveProfileToCloud&&window.tdSaveProfileToCloud({name:"",phone:"",address:""}),window.tdRenderAddressSummary&&window.tdRenderAddressSummary(),"function"==typeof showToast&&showToast("تم مسح بياناتك المحفوظة")},window.renderMyAccountOrders=function(){var t=document.getElementById("myAccOrdersList");if(t){var e=[];try{e=JSON.parse(localStorage.getItem("trendab_my_orders_v1")||"[]")}catch(t){}if(function(){var t=document.getElementById("tdOrdCntAll"),n=document.getElementById("tdOrdCntActive"),o=document.getElementById("tdOrdCntDone"),r=0,a=0;e.forEach((function(t){var e=String(t&&t.status||"");/تم التسليم|تسليم|سُلّم|تم التوصيل|مكتمل|delivered/i.test(e)?a++:/ملغي|مرفوض|cancel/i.test(e)||r++})),t&&(t.textContent=String(e.length),t.classList.toggle("hidden",!e.length),t.style.display=e.length?"inline-flex":"none"),n&&(n.textContent=String(r),n.classList.toggle("hidden",!r),n.style.display=r?"inline-flex":"none"),o&&(o.textContent=String(a),o.classList.toggle("hidden",!a),o.style.display=a?"inline-flex":"none");var i=document.getElementById("tdActiveOrderMiniBar");if(i){for(var d=null,s=0;s<e.length;s++){var c=String(e[s]&&e[s].status||"");if(!/تم التسليم|تسليم|سُلّم|تم التوصيل|مكتمل|delivered|ملغي|مرفوض|cancel/i.test(c)){d=e[s];break}}if(d){var l=String(d.status||"تم الاستلام"),u=/مندوب|شحن|طريق|shipped/i.test(l)?2:/تأكيد|تجهيز|تحضير|معالجة|preparing|confirm/i.test(l)?1:0,p=["استُلم","تجهيز","بالطريق","وصل"].map((function(t,e){return'<div class="td-mtrack-step '+(e<u?"is-done":e===u?"is-cur":"")+'"><span class="td-mtrack-dot"></span><span>'+t+"</span></div>"})).join('<div class="td-mtrack-line"></div>');i.innerHTML='<button type="button" data-td-click="openOrdersFilter" data-td-arg="active" class="td-mini-track"><div class="td-mtrack-top"><span>طلب نشط #'+String(d.id||"").slice(-6)+"</span><strong>"+l+' ‹</strong></div><div class="td-mtrack-bar">'+p+"</div></button>",i.classList.remove("hidden"),i.style.display="block"}else i.innerHTML="",i.classList.add("hidden"),i.style.display="none"}}(),e.length){var n=["تم الاستلام","قيد التجهيز","مع المندوب","تم التوصيل"],o={};e=e.filter((function(t){return!(!t||!t.id||o[t.id]||(o[t.id]=1,0))}));var r=window.__tdMyOrdFilter||"all",a=e.filter((function(t){var e=c(t.status);return e>=0&&e<3})).length,i=e.length-a,d=e.filter((function(t){var e=c(t.status);return"active"===r?e>=0&&e<3:"history"!==r||-1===e||3===e}));if(t.innerHTML='<div style="display:flex;align-items:center;gap:6px;margin-bottom:8px;flex-wrap:wrap;"><button type="button" data-ord-flt="all" style="padding:4px 10px;border-radius:999px;font-size:11px;font-weight:800;border:1px solid '+("all"===r?"#0f766e":"rgba(148,163,184,0.35)")+";background:"+("all"===r?"#0f766e":"transparent")+";color:"+("all"===r?"#fff":"inherit")+';cursor:pointer;">الكل ('+e.length+')</button><button type="button" data-ord-flt="active" style="padding:4px 10px;border-radius:999px;font-size:11px;font-weight:800;border:1px solid '+("active"===r?"#0f766e":"rgba(148,163,184,0.35)")+";background:"+("active"===r?"#0f766e":"transparent")+";color:"+("active"===r?"#fff":"inherit")+';cursor:pointer;">النشطة ('+a+')</button><button type="button" data-ord-flt="history" style="padding:4px 10px;border-radius:999px;font-size:11px;font-weight:800;border:1px solid '+("history"===r?"#0f766e":"rgba(148,163,184,0.35)")+";background:"+("history"===r?"#0f766e":"transparent")+";color:"+("history"===r?"#fff":"inherit")+';cursor:pointer;">السجل المكتمل/الملغي ('+i+")</button></div>",t.querySelectorAll("[data-ord-flt]").forEach((function(t){t.onclick=function(){window.__tdMyOrdFilter=t.getAttribute("data-ord-flt")||"all",window.renderMyAccountOrders()}})),!d.length){var s=document.createElement("div");return s.className="text-[11px] text-stone-500 bg-stone-50 border border-stone-200 rounded-xl p-3 text-center",s.textContent="active"===r?"لا توجد طلبات نشطة حالياً.":"لا توجد طلبات في السجل بعد.",void t.appendChild(s)}d.slice(0,30).forEach((function(e){var o=document.createElement("div");o.className="td-order-track-card bg-stone-50 border border-stone-200 rounded-xl p-3 space-y-2",o.setAttribute("data-td-track","1");var r,a=(e.items||[]).map((function(t){return t.name+" ("+(t.size||"M")+" × "+(t.qty||1)+")"})).join("، "),i=e.status||"قيد المراجعة",d=c(i);r=-1===d?'<div class="text-[11px] font-extrabold text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-2.5 py-1">حالة الطلب: '+i+"</div>":'<div class="td-order-steps">'+n.map((function(t,e){var n=e<=d;return'<div class="td-order-step '+(n?"is-done":"")+'"><span class="td-step-dot">'+(n?"✓":e+1)+'</span><span class="td-step-lbl">'+t+"</span></div>"})).join("")+"</div>",o.innerHTML='<div class="flex items-center justify-between text-[11px] font-extrabold text-stone-900"><span>'+(e.id||"طلب")+'</span><span class="text-stone-500 font-bold">'+(e.date||"")+'</span></div><div class="text-[11px] text-stone-600">'+a+'</div><div class="text-[11px] font-extrabold text-emerald-700">الحالة: '+i+"</div>"+r;var s=document.createElement("button");if(s.type="button",s.textContent="اطلب مجدداً",s.style.cssText="padding:5px 10px;border-radius:9px;background:#1c1917;color:#fff;font-size:11px;font-weight:800;border:none;cursor:pointer;",s.onclick=function(){if("function"==typeof addToCart&&window.state&&Array.isArray(window.state.products)){var t=0;(e.items||[]).forEach((function(e){var n=window.state.products.find((function(t){return t.id===e.id||t.name===e.name}));n&&(addToCart(n,e.size||n.sizes&&n.sizes[0]||"M"),t++)})),window.closeMyAccountModal(),"function"==typeof showToast&&showToast(t?"تمت إضافة القطع للسلة ✓":"القطع غير متوفرة حالياً")}},o.appendChild(s),-1===d){var l=document.createElement("button");l.type="button",l.textContent="إزالة من السجل",l.style.cssText="margin-right:6px;padding:5px 10px;border-radius:9px;background:#fee2e2;color:#b91c1c;font-size:11px;font-weight:800;border:none;cursor:pointer;",l.onclick=function(){try{var t=JSON.parse(localStorage.getItem("trendab_my_orders_v1")||"[]").filter((function(t){return t&&t.id!==e.id}));localStorage.setItem("trendab_my_orders_v1",JSON.stringify(t)),window.state&&Array.isArray(window.state.orders)&&(window.state.orders=window.state.orders.filter((function(t){return t&&t.id!==e.id})),"function"==typeof window.saveState&&window.saveState()),window.renderMyAccountOrders()}catch(t){}},o.appendChild(l)}if(/تم التسليم|تم التوصيل|سُلّم|delivered/i.test(String(i||""))&&Array.isArray(e.items)&&e.items.length){var u={};e.items.forEach((function(t){var e=t&&(t.id||t.productId||"");if(!e&&t&&t.name&&window.state&&Array.isArray(window.state.products)){var n=window.state.products.find((function(e){return e&&e.name===t.name}));n&&(e=n.id)}if(e&&!u[e]){u[e]=!0;var r=document.createElement("button");r.type="button",r.textContent="قيّم: "+String(t.name||"المنتج").slice(0,22),r.style.cssText="margin-right:6px;margin-top:4px;padding:5px 10px;border-radius:9px;background:#fef3c7;color:#92400e;font-size:11px;font-weight:800;border:1px solid #fde68a;cursor:pointer;",r.onclick=function(){"function"==typeof window.closeMyAccountModal&&window.closeMyAccountModal(),"function"==typeof window.openProductModal&&(window.openProductModal(e),setTimeout((function(){var t=document.getElementById("tdReviewsBox");t&&t.scrollIntoView&&t.scrollIntoView({behavior:"smooth",block:"center"});var e=document.getElementById("tdToggleRevFormBtn");e&&"none"!==e.style.display&&e.click()}),450))},o.appendChild(r)}}))}t.appendChild(o)}))}else t.innerHTML='<div class="td-orders-empty"><div class="td-orders-empty-ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2l-2 4v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6l-2-4z"/><path d="M4 6h16"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></div><div class="td-orders-empty-t">لا توجد طلبات مسجلة بعد</div><div class="td-orders-empty-s">ستظهر هنا جميع طلباتك لمتابعة حالتها بسهولة</div></div>'}function c(t){var e=String(t||"").trim();return/ملغي|مرفوض|cancel/i.test(e)?-1:/تم التسليم|تسليم|سُلّم|تم التوصيل|مكتمل|delivered/i.test(e)?3:/مندوب|شحن|طريق|shipped/i.test(e)?2:/تأكيد|تجهيز|تحضير|معالجة|preparing|confirm/i.test(e)?1:0}},window.openMyAccountModal=function(t){var e=document.getElementById("myAccountModal");if(e){"function"==typeof window.switchMyAccountTab&&window.switchMyAccountTab("orders"===t?"orders":"profile");var n=window.getMyAccountProfile();document.getElementById("myAccName")&&(document.getElementById("myAccName").value=n.name||""),document.getElementById("myAccPhone")&&(document.getElementById("myAccPhone").value=n.phone||""),document.getElementById("myAccAddress")&&(document.getElementById("myAccAddress").value=n.address||""),window.renderMyAccountOrders(),window.tdRenderAddressSummary&&window.tdRenderAddressSummary(),"orders"===t&&"function"==typeof window.tdSyncLiveOrders&&window.tdSyncLiveOrders("",!1),e.classList.remove("hidden"),e.classList.add("flex");var o=document.getElementById("myAccScrollBody");o&&(o.scrollTop=0,requestAnimationFrame((function(){o.scrollTop=0})),setTimeout((function(){o.scrollTop=0}),60))}},window.closeMyAccountModal=function(){var t=document.getElementById("myAccountModal");t&&(t.classList.add("hidden"),t.classList.remove("flex"))},document.addEventListener("DOMContentLoaded",(function(){if(window.fillCheckoutFromProfile(),document.getElementById("noonMenuBody"),"function"==typeof window.submitOrder&&!window.__trendabAccOrderHooked){window.__trendabAccOrderHooked=!0;var t=window.submitOrder;window.submitOrder=function(){var e="",n="",o="",r=[],a="";try{e=(document.getElementById("custName")?.value||"").trim(),n=(document.getElementById("custPhone")?.value||"").trim(),o=(document.getElementById("custAddress")?.value||"").trim(),r=window.state&&Array.isArray(window.state.cart)?window.state.cart.filter((function(t){return t&&!1!==t.selected})).map((function(t){return{id:t.productId||t.id,productId:t.productId||t.id,name:t.name,size:t.size,qty:t.qty}})):[],a=window.state&&Array.isArray(window.state.orders)&&window.state.orders[0]&&window.state.orders[0].id||""}catch(t){}var i=t.apply(this,arguments);Promise.resolve(i).then((function(){try{if(e&&n&&o&&r.length){localStorage.setItem("trendab_profile_v1",JSON.stringify({name:e,phone:n,address:o})),window.tdSaveProfileToCloud&&window.tdSaveProfileToCloud({name:e,phone:n,address:o});var d=window.state&&Array.isArray(window.state.orders)&&window.state.orders[0]?window.state.orders[0]:null;if(!d||!d.id||d.id===a)return;var s=d.id,c=[];try{c=JSON.parse(localStorage.getItem("trendab_my_orders_v1")||"[]")}catch(t){}(c=c.filter((function(t){return t&&t.id!==s}))).unshift({id:s,status:d.status||"قيد المراجعة",date:(new Date).toLocaleDateString("ar-SY"),items:r,phone:n||""}),localStorage.setItem("trendab_my_orders_v1",JSON.stringify(c.slice(0,20)))}}catch(t){}})).catch((function(){}));return i}}})),function(){try{if(localStorage.getItem("bushra_online_state_v3")||window.__TRENDAB_SSR_STORE__)return;state.products&&state.products.length||(window.__trendabWaitingCloud=!0),document.addEventListener("DOMContentLoaded",(function(){var t=document.getElementById("productGrid");t&&window.__trendabWaitingCloud&&(!state.products||!state.products.length)&&(t.innerHTML=[1,2,3,4,5,6].map((function(){return'<div class="trendab-skel-card"><div class="trendab-skel-img"></div><div class="trendab-skel-line" style="width:72%"></div><div class="trendab-skel-line" style="width:45%"></div></div>'})).join(""))})),setTimeout((function(){window.__trendabWaitingCloud&&(window.__trendabWaitingCloud=!1,"function"==typeof renderHeroSlides&&renderHeroSlides(),"function"==typeof renderCircularStoryCategories&&renderCircularStoryCategories(),"function"==typeof renderShop&&renderShop())}),14e3)}catch(t){}}();


/* ==== modules/core-03-product-modal.js ==== */
/* TrendAB Storefront Module: modules/core-03-product-modal.js (v503) */
!function(){var t=document.querySelector("header");function e(){var t=document.getElementById("noonMenuBody");if(t){if(!document.getElementById("tdDrawerHero")){var e=document.createElement("div");e.id="tdDrawerHero",e.className="td-drawer-hero";var n="img/a-7cc340a026.jpg?v=361";try{var o=document.querySelector('header img[alt="TrendAB"], .hdr-brand img, header img.w-10');o&&o.getAttribute("src")&&(n=o.getAttribute("src"))}catch(t){}e.innerHTML='<div class="tdh-top" data-td-click="goToStoreHomeCloseMenu" style="cursor:pointer;"><img id="tdDrawerLogo" src="'+n+'" alt="تريند أَب" style="width:48px;height:48px;border-radius:12px;object-fit:cover;background:#fff;border:1px solid rgba(255,255,255,0.35);" data-td-error="imgBrandFallback" /><div class="tdh-name"><div dir="rtl" style="font-weight:900;font-size:20px;">تريند <span style="color:#5eead4;">أَ</span><span style="color:#99f6e4;">ب</span></div><small>تسوق بسهولة • أناقة بأسعار تناسبك</small></div></div><button type="button" id="tdDrawerAccountBtn" class="tdh-login" data-td-click="openAccountCloseMenu" data-td-arg="profile"></button>';var r=document.createElement("div");r.className="td-drawer-cards";var a=function(t){return'<span class="tdc-ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+t+"</svg></span>"};r.innerHTML='<button type="button" class="td-drawer-card" data-td-click="openAccountCloseMenu" data-td-arg="orders">'+a('<path d="M6 2l-2 4v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6l-2-4z"/><path d="M4 6h16"/><path d="M16 10a4 4 0 0 1-8 0"/>')+'<span>طلباتي</span></button><button type="button" class="td-drawer-card" data-td-click="closeMenuClickWishlist">'+a('<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>')+"<span>المفضلة</span></button>",t.insertBefore(r,t.firstChild),t.insertBefore(e,t.firstChild),window.tdSyncDrawerAccountUI&&window.tdSyncDrawerAccountUI()}if(!document.getElementById("tdDrawerVer"))try{if(window.TrendABAndroid&&"function"==typeof window.TrendABAndroid.getAppVersion){var i=window.TrendABAndroid.getAppVersion();if(i){var d=document.createElement("div");d.id="tdDrawerVer",d.className="td-drawer-ver",d.textContent="الإصدار "+i,t.appendChild(d)}}}catch(t){}}}t&&window.addEventListener("scroll",(function(){t.classList.toggle("hdr-scrolled",window.scrollY>36)}),{passive:!0});var n=window.openNoonMenuDrawer;"function"==typeof n&&(window.openNoonMenuDrawer=function(){n.apply(this,arguments),e()}),document.addEventListener("DOMContentLoaded",e)}(),function(){function t(t){var e=(t=String(t||"").trim()).match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([A-Za-z0-9_-]+)/i);return e&&e[1]?"https://drive.usercontent.google.com/download?id="+e[1]+"&export=download&confirm=t":t}function e(){var e=window.state&&window.state.storeConfig||{},n=(e.telegramUrl||"").trim()||"https://t.me/TrendAB_Store",o=t(e.apkDownloadUrl)||n,r=!!window.TrendABAndroid,a=document.getElementById("tgFooterLink");a&&(n?(a.href=n,a.style.display="inline-flex"):a.style.display="none");var i=t(e.apkDownloadUrl)||"https://trendab-push.trendab-store.workers.dev/TrendAB.apk",d=document.getElementById("apkDownloadFooterWrap"),s=document.getElementById("apkDownloadFooterBtn");d&&s&&(!r&&o?(s.href=o,d.style.display="block"):d.style.display="none");var c=document.getElementById("tdBrowserAppBanner"),l=document.getElementById("tdBrowserAppDownloadBtn");if(c&&l){var u=!1;try{u="1"===sessionStorage.getItem("td_hide_app_banner")}catch(t){}r||u?c.style.display="none":(l.href=i,c.style.display="flex")}var p=document.getElementById("noonMenuBody");if(p){var f=document.getElementById("tdDrawerTgLink");if(n){if(!f){(f=document.createElement("a")).id="tdDrawerTgLink",f.target="_blank",f.rel="noopener noreferrer",f.style.cssText="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:12px;border:1px solid rgba(148,163,184,0.2);margin-top:6px;text-decoration:none;font-size:13px;font-weight:700;color:inherit;",f.innerHTML='<span style="display:inline-flex;align-items:center;gap:8px;"><svg viewBox="0 0 24 24" width="16" height="16" fill="#0284c7"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg><span>قناة التيلجرام</span></span><span style="opacity:.5;">‹</span>';var m=document.getElementById("tdDrawerSiteLink");if(!m){(m=document.createElement("a")).id="tdDrawerSiteLink",m.href="https://trendab.web.app/?open_web=1",m.target="_blank",m.rel="noopener noreferrer",m.style.cssText="display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-radius:12px;background:rgba(15,118,110,0.06);border:1px solid rgba(15,118,110,0.18);margin-top:8px;text-decoration:none;font-size:12px;font-weight:800;color:#0f766e;",m.innerHTML='<span>الموقع الرسمي</span><span dir="ltr" style="font-size:11px;opacity:.85;">trendab.web.app</span>';var g=document.getElementById("tdDrawerVer");g?p.insertBefore(m,g):p.appendChild(m)}var h=document.getElementById("tdDrawerVer");h?p.insertBefore(f,h):p.appendChild(f)}f.href=n}else f&&f.remove();var w=document.getElementById("tdDrawerApkLink");if(!r&&o){if(!w){(w=document.createElement("a")).id="tdDrawerApkLink",w.style.cssText="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:12px;background:rgba(15,118,110,0.08);border:1px solid rgba(15,118,110,0.25);margin-top:6px;text-decoration:none;font-size:13px;font-weight:800;color:#0f766e;",w.innerHTML='<span>تحميل تطبيق الأندرويد</span><span style="opacity:.7;">‹</span>';var y=document.getElementById("tdDrawerVer");y?p.insertBefore(w,y):p.appendChild(w)}w.href=o}else w&&w.remove()}}function n(){if(!window._tdDeepLinkHandled)try{var t=new URLSearchParams(location.search),e=t.get("product")||t.get("p")||t.get("id")||window._tdPendingDeepPid;window._tdPendingDeepPid="";if(e||-1===location.pathname.indexOf("/product/")||(e=(location.pathname.split("/product/")[1]||"").split("/")[0]),!e)return;(window.state&&Array.isArray(window.state.products)?window.state.products:[]).some((function(t){return t&&String(t.id)===String(e)}))&&"function"==typeof window.openProductModal&&(window._tdDeepLinkHandled=!0,window._tdPendingDeepPid="",setTimeout((function(){try{window.openProductModal(e)}catch(t){}}),80))}catch(t){}}window.tdCheckProductDeepLink=n;var o=window.applyStoreConfig;"function"==typeof o&&(window.applyStoreConfig=function(){o.apply(this,arguments),e(),n()});var r=window.openNoonMenuDrawer;"function"==typeof r&&(window.openNoonMenuDrawer=function(){r.apply(this,arguments),e()}),document.addEventListener("DOMContentLoaded",(function(){e(),setTimeout(n,400),setTimeout(n,1500)}))}(),window.openChatLightbox=function(t){var e=document.getElementById("trendabChatLightbox"),n=document.getElementById("trendabChatLightboxImg");e&&n&&t&&(n.src=t,e.classList.remove("hidden"),e.classList.add("flex"))},window.__fireTrendabPush=function(t){try{var e=window.state&&window.state.storeConfig&&window.state.storeConfig.pushWorkerUrl||"https://trendab-push.trendab-store.workers.dev";if(!e||!/^https:\/\//i.test(e))return;fetch(e,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t),keepalive:!0}).catch((function(){}))}catch(t){}},function(){function t(t){if(window.__td630OverlayOpen&&window.__td630OverlayOpen())return!0;if(t&&t.closest&&t.closest("#tdFullSearchPage,#tdFullSearchBody,#tdAliVsSheet,#tdAliResultsBody,#tdVisualSearchPage,#trendabSearchResultsModal,#trendabFilterDrawer,#productModal,#myAccountModal,#aboutStoreModal,#allCatsModal,#tdShamCashModal,#tdLightboxModal,#tdExtOrderModal,#cartItemsContainer,#chatBox"))return!0;var e=document.getElementById("noonMenuDrawer");if(e&&"none"!==e.style.display&&"none"!==getComputedStyle(e).display)return!0;if(t&&t.closest&&t.closest("#noonMenuDrawer, #noonMenuPanel"))return!0;for(var n=["productModal","cartModal","aboutStoreModal","myAccountModal","orderModal","aiAssistModal","filterModal","allCatsModal","custNotifModal","trendabChatLightbox","chatProductModal"],o=0;o<n.length;o++){var r=document.getElementById(n[o]);if(r&&!r.classList.contains("hidden")&&"none"!==getComputedStyle(r).display)return!0}return void 0!==activeTab&&"shop"!==activeTab}var e=0,n=!1;document.addEventListener("touchstart",(function(o){!t(o.target)&&window.scrollY<=4&&o.touches&&1===o.touches.length?(e=o.touches[0].clientY,n=!0):n=!1}),{passive:!0}),document.addEventListener("touchend",(function(o){n&&o.changedTouches&&o.changedTouches[0]&&(n=!1,t(o.target)||o.changedTouches[0].clientY-e>95&&window.scrollY<=4&&("function"==typeof showToast&&showToast("↻ جارٍ تحديث المتجر..."),"function"==typeof window.syncFromCloud&&window.syncFromCloud().then((function(){var t=document.getElementById("tdOfflineBar");t&&navigator.onLine&&(t.style.display="none")})).catch((function(){}))))}),{passive:!0});var o=0,r=!1;document.addEventListener("touchstart",(function(t){t.target,r=!1,o=0}),{passive:!0}),document.addEventListener("touchmove",(function(t){if(o&&t.touches&&t.touches[0]){var e=t.touches[0].clientX-o,n=t.touches[0].clientY-0;if(!r&&Math.abs(e)>26&&Math.abs(e)>1.8*Math.abs(n)&&(r=!0),r){var a=document.getElementById("productGrid");if(a){a.style.transition="none";var i=Math.max(-64,Math.min(64,.45*e));a.style.transform="translate3d("+i+"px,0,0)",a.style.opacity=String(Math.max(.6,1-Math.abs(i)/160))}}}}),{passive:!0}),document.addEventListener("touchend",(function(t){var e=document.getElementById("productGrid");if(!o||!t.changedTouches||!t.changedTouches[0])return e&&(e.style.transition="",e.style.transform="",e.style.opacity=""),void(r=!1);var n=t.changedTouches[0].clientX-o,a=t.changedTouches[0].clientY-0;if(o=0,r=!1,Math.abs(n)>65&&Math.abs(n)>1.7*Math.abs(a)&&"function"==typeof renderShop){var i=window.state&&Array.isArray(window.state.products)?window.state.products:[],d=[{type:"filter",id:"all"},{type:"filter",id:"newest"},{type:"filter",id:"deals"},{type:"filter",id:"local"}];if(["نسائي","رجالي","الأطفال","إلكترونيات"].forEach((function(t){i.some((function(e){return-1!==String(e.category||"").indexOf(t)}))&&d.push({type:"cat",id:"cat:"+t,cat:t})})),d.length<2)return void(e&&(e.style.transition="",e.style.transform="",e.style.opacity=""));var s=document.querySelector("#quickFilterChips .td-shein-tab.active"),c=s&&s.getAttribute("data-shein-tab")||window._quickFilter||"all",l=d.findIndex((function(t){return t.id===c}));-1===l&&(l=0);var u=n<0,p=u?(l+1)%d.length:(l-1+d.length)%d.length,f=d[p],m=window.scrollY||0;e&&(e.style.transition="transform 0.16s ease, opacity 0.16s ease",e.style.transform="translate3d("+(u?"-48px":"48px")+",0,0)",e.style.opacity="0.25"),setTimeout((function(){if(e){for(var t="",n=0;n<6;n++)t+='<div class="td-skel-card"><div class="td-skel-box" style="height:175px;width:100%;"></div><div style="padding:10px;"><div class="td-skel-box" style="height:12px;width:85%;border-radius:6px;"></div><div class="td-skel-box" style="height:12px;width:55%;border-radius:6px;margin-top:8px;"></div></div></div>';e.style.transition="none",e.style.transform="translate3d("+(u?"36px":"-36px")+",0,0)",e.style.opacity="0.9",e.innerHTML=t,e.offsetWidth,e.style.transition="transform 0.2s cubic-bezier(0.22,1,0.36,1), opacity 0.2s ease",e.style.transform="translate3d(0,0,0)",e.style.opacity="1"}setTimeout((function(){if("cat"===f.type?"function"==typeof window._applySheinCatTab&&window._applySheinCatTab(f.cat):"function"==typeof window._applyQuickChip&&window._applyQuickChip(f.id),m>=120){var t=e?Math.max(125,e.offsetTop-135):125;window.scrollTo({top:Math.min(m,t),behavior:"auto"})}}),180)}),150)}else e&&(e.style.transition="transform 0.2s ease, opacity 0.2s ease",e.style.transform="translate3d(0,0,0)",e.style.opacity="1")}),{passive:!0})}(),window.openAboutStoreModal=function(t){try{window.switchAboutTab&&window.switchAboutTab(t||"about")}catch(t){}try{var e=window.state&&window.state.whatsappNumber?String(window.state.whatsappNumber).replace(/[^0-9]/g,""):"",n=window.state&&window.state.facebookUrl?String(window.state.facebookUrl).trim():"",o=window.state&&window.state.storeConfig&&window.state.storeConfig.telegramUrl?String(window.state.storeConfig.telegramUrl).trim():"https://t.me/TrendAB_Store",r=document.getElementById("aboutWaLink"),a=document.getElementById("aboutFbLink"),i=document.getElementById("aboutTgLink");r&&e&&(r.href="https://wa.me/"+e),a&&n&&(a.href=n),i&&(o?(i.href=o,i.style.display="block"):i.style.display="none")}catch(t){}var d=document.getElementById("aboutStoreModal");d&&(d.classList.remove("hidden"),d.classList.add("flex"))},window.closeAboutStoreModal=function(){var t=document.getElementById("aboutStoreModal");t&&(t.classList.add("hidden"),t.classList.remove("flex"))},window.__tdCleanDigits=function(t){var e=String(t||"").replace(/^C-/i,"").trim();if(/^\d{4,6}$/.test(e))return e.slice(-4);for(var n=0,o=0;o<e.length;o++)n=(31*n+e.charCodeAt(o))%9e3;return String(1e3+Math.abs(n))},window._applySheinCatTab=function(t){window._quickFilter="all",void 0!==activeCategory&&(activeCategory=t||"الكل"),void 0!==activeSubCategory&&(activeSubCategory="الكل"),"function"==typeof renderQuickFilterChips&&renderQuickFilterChips(),"function"==typeof renderShop&&renderShop(),t&&"الكل"!==t&&!document.getElementById("tdFeedViewport")&&window.scrollTo({top:0,behavior:"auto"})},function(){function t(){var t=void 0!==activeCategory?activeCategory:"الكل",e=window._quickFilter||"all",n="الكل"===t&&"all"===e&&!(void 0!==searchQuery&&searchQuery),o=document.getElementById("tdCatRail");o&&(o.style.display=n?"":"none");var r=document.getElementById("heroSlidesBar"),a=document.getElementById("circularStoryRow"),i=document.getElementById("noonDealsSection"),d=document.getElementById("tdCategoryHero");if(document.body.classList.toggle("td-in-cat",!n),r&&(r.style.display=n?"":"none"),a&&(a.style.display=n?"":"none"),i&&!n&&i.classList.add("hidden"),d)if(n)d.classList.add("hidden");else{d.classList.remove("hidden");var s=document.getElementById("tdCatHeroTitle"),c=document.getElementById("tdCatHeroSub"),l=document.getElementById("tdCatHeroSubs"),u="الكل"!==t?t:e,p=window.state&&window.state.storeConfig&&window.state.storeConfig.categoryLabels||{};s&&(s.textContent=p[u]||p["cat:"+u]||{newest:"وصل حديثاً",deals:"أقوى التخفيضات",local:"التوصيل المحلي السريع",global:"تسوق عالمي مستورد",cheap:"الأقل سعراً","نسائي":"الأزياء النسائية","رجالي":"الأزياء الرجالية","أطفال":"أزياء الأطفال","الأطفال":"أزياء الأطفال","إلكترونيات":"ساعات وإلكترونيات"}[u]||u);var f=document.getElementById("productCount");if(c&&(c.textContent=f?"متوفر الآن: "+f.textContent:"تشكيلة مختارة بعناية"),l){var m=("function"==typeof window.getActiveStoryIcons?window.getActiveStoryIcons():[]).find((function(e){return e.label===t||e.action&&e.action==="cat:"+t})),g=m&&Array.isArray(m.subs)?m.subs.filter(Boolean):[];if(g.length){var h=void 0!==activeSubCategory?activeSubCategory:"الكل",w=["الكل"].concat(g).map((function(t){var e=h===t;return"<button type=\"button\" data-td-click=\"selectSubCategorySimple\" data-td-arg=\""+window.__tdSafeEscape(t)+"\" style=\"flex-shrink:0;padding:4px 11px;border-radius:999px;font-size:11px;font-weight:800;border:1px solid rgba(255,255,255,0.28);cursor:pointer;background:"+(e?"#ffffff":"rgba(255,255,255,0.12)")+";color:"+(e?"#0f766e":"#ffffff")+';">'+t+"</button>"})).join("");l.innerHTML=w,l.style.display="flex"}else l.innerHTML="",l.style.display="none"}}}window.__syncCategoryPageView=t,document.addEventListener("DOMContentLoaded",(function(){if("function"==typeof window.renderShop&&!window.__tdWrappedRenderShopV43){window.__tdWrappedRenderShopV43=!0;var e=window.renderShop;window.renderShop=function(){var n=e.apply(this,arguments);return t(),n}}setTimeout(t,250)}))}(),function(){function t(e){!1!==navigator.onLine&&(e=!0);var n=document.getElementById("tdOfflineBar");n&&(n.style.display="none");var o=function(){var e=document.getElementById("tdOfflineBanner");if(e)return e;(e=document.createElement("div")).id="tdOfflineBanner",e.style.cssText="display:none;width:100%;background:#f8fafc;color:#475569;padding:8px 14px;font-size:11.5px;font-weight:800;align-items:center;justify-content:space-between;gap:8px;border-bottom:1px solid #e2e8f0;",e.innerHTML='<div style="display:flex;align-items:center;gap:7px;min-width:0;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/><path d="M10.71 5.05A16 16 0 0 1 22.58 9"/><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">تعذر الاتصال بالشبكة، تحقق من الإنترنت</span></div><button type="button" id="tdOfflineRetryBtn" style="padding:4px 11px;border-radius:99px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;font-size:11px;font-weight:800;cursor:pointer;flex-shrink:0;">إعادة المحاولة</button>';var n=document.querySelector("header");return n&&n.parentNode?n.parentNode.insertBefore(e,n.nextSibling):document.body.insertBefore(e,document.body.firstChild),e.querySelector("#tdOfflineRetryBtn").onclick=function(){navigator.onLine?(t(!0),"function"==typeof window.syncFromCloud&&window.syncFromCloud(),"function"==typeof showToast&&showToast("✓ جاري تحديث المتجر...")):"function"==typeof showToast&&showToast("تعذر الاتصال بالشبكة، تحقق من الإنترنت")},e}();o&&(o.style.display=e?"none":"flex");var r=document.getElementById("tdAiStatusDot"),a=document.getElementById("tdAiStatusText");r&&a&&(e?(r.style.background="#10b981",a.textContent="متصل الآن • اسأل عن أي منتج"):(r.style.background="#f59e0b",a.textContent="وضع عدم الاتصال • تصفح المنتجات المتاحة"))}window.__tdUpdateConnUI=t,window.addEventListener("online",(function(){t(!0),setTimeout((function(){try{"function"==typeof window.syncFromCloud&&window.syncFromCloud(!0)}catch(t){}}),250)})),window.addEventListener("offline",(function(){t(!1)})),document.addEventListener("DOMContentLoaded",(function(){t(!1!==navigator.onLine)}))}(),function(){function t(){var t="dark"===document.documentElement.getAttribute("data-theme");if(window.TrendABAndroid&&"function"==typeof window.TrendABAndroid.setSystemTheme)try{window.TrendABAndroid.setSystemTheme(t)}catch(t){}}document.addEventListener("DOMContentLoaded",(function(){if(t(),"function"==typeof window.toggleStoreTheme&&!window.__tdWrapThemeV47){window.__tdWrapThemeV47=!0;var e=window.toggleStoreTheme;window.toggleStoreTheme=function(){var n=e.apply(this,arguments);return t(),n}}})),document.addEventListener("click",(function(t){if(t.target&&t.target.closest&&t.target.closest("button, .td-shein-tab")&&window.TrendABAndroid&&"function"==typeof window.TrendABAndroid.hapticTap)try{window.TrendABAndroid.hapticTap()}catch(t){}}),{passive:!0})}(),window.dismissAppUpdateModal=function(){var t=document.getElementById("tdAppUpdateModal");if(t&&(t.classList.add("hidden"),t.classList.remove("flex")),window._tdLatestApkVer)try{sessionStorage.setItem("td_skip_apk_ver",window._tdLatestApkVer)}catch(t){}},window.checkTrendabAppUpdate=function(){if(window.TrendABAndroid&&"function"==typeof window.TrendABAndroid.getAppVersion){var t=window.state&&window.state.storeConfig||{},e=String(t.latestAppVersion||"").trim(),n=String(t.apkDownloadUrl||"").trim(),o=n.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([A-Za-z0-9_-]+)/i);if(o&&o[1]&&(n="https://drive.usercontent.google.com/download?id="+o[1]+"&export=download&confirm=t"),e&&n){var r="";try{r=String(window.TrendABAndroid.getAppVersion()||"").trim()}catch(t){}if(r&&!(function(t,e){for(var n=String(t||"").replace(/[^0-9.]/g,"").split(".").map(Number),o=String(e||"").replace(/[^0-9.]/g,"").split(".").map(Number),r=0;r<Math.max(n.length,o.length,3);r++){var a=n[r]||0,i=o[r]||0;if(a>i)return 1;if(a<i)return-1}return 0}(e,r)<=0)){try{if(sessionStorage.getItem("td_skip_apk_ver")===e)return}catch(t){}window._tdLatestApkVer=e;var a=document.getElementById("tdAppUpdateCard"),i="dark"===document.documentElement.getAttribute("data-theme");a&&(a.style.background=i?"#141B23":"#ffffff",a.style.color=i?"#F3F4F6":"#1c1917");var d=document.getElementById("tdAppUpdateVerBadge");d&&(d.textContent="الإصدار "+e+" متاح الآن");var s=document.getElementById("tdAppUpdateDownloadBtn");if(s){var c=/\.apk(?:$|[?#])/i.test(n)||/^https?:\/\/(?!trendab\.web\.app|trendab-sy\.github\.io)/i.test(n)?n:n+(-1===n.indexOf("?")?"?open_web=1":"&open_web=1");s.href=c}var l=document.getElementById("tdAppUpdateModal");l&&(l.classList.remove("hidden"),l.classList.add("flex"))}}}},document.addEventListener("DOMContentLoaded",(function(){if(setTimeout(window.checkTrendabAppUpdate,2200),"function"==typeof window.syncFromCloud&&!window.__tdWrapUpdSync){window.__tdWrapUpdSync=!0;var t=window.syncFromCloud;window.syncFromCloud=function(){return Promise.resolve(t.apply(this,arguments)).then((function(t){try{window.__tdCloudSyncedOk=!0,"function"==typeof window.__tdUpdateConnUI&&window.__tdUpdateConnUI(!0)}catch(t){}return setTimeout(window.checkTrendabAppUpdate,300),t}))}}})),document.addEventListener("click",(function(t){var e=t.target;if(e&&e.closest&&!e.closest(".quick-add-btn, [data-sradd], button, a")){var n=e.closest('[data-pid], [data-td-click="openProduct"], [onclick*="openProductModal"]');if(n){var o=n.getAttribute("data-pid")||("openProduct"===n.getAttribute("data-td-click")?n.getAttribute("data-td-arg"):"")||"";if(!o){var r=(n.getAttribute("onclick")||"").match(/openProductModal\(['"]([^'"]+)['"]\)/);r&&(o=r[1])}if(o){var a=document.getElementById("productModal");a&&"none"===a.style.display&&(a.style.display=""),setTimeout((function(){var t=document.getElementById("productModal");if(t&&(t.classList.contains("hidden")||"none"===getComputedStyle(t).display)&&"function"==typeof window.openProductModal){t.style.display="";try{window.openProductModal(o)}catch(t){}}}),50)}}}}),!1),document.addEventListener("DOMContentLoaded",(function(){if("function"==typeof window.openProductModal&&!window.__tdWrapDisplayV56){window.__tdWrapDisplayV56=!0;var t=window.openProductModal;window.openProductModal=function(){var e=document.getElementById("productModal");return e&&(e.style.display=""),t.apply(this,arguments)}}})),document.addEventListener("DOMContentLoaded",(function(){var t=document.getElementById("productGrid");!t||window.state&&window.state.products&&window.state.products.length||(t.innerHTML='<div class="td-skel"></div>'.repeat(4))})),function(){var t=null;if(window.tdHandlePromoBarClick=function(){var t=window.state&&window.state.storeConfig||{},e=String(t.promoCouponCode||"").trim();e&&navigator.clipboard&&navigator.clipboard.writeText&&(navigator.clipboard.writeText(e).catch((function(){})),"function"==typeof showToast&&showToast("تم نسخ كود الخصم: "+e)),"function"==typeof window._applyQuickChip&&window._applyQuickChip("deals")},window.tdSyncPromoBar=function(e){try{var n=document.getElementById("tdPromoMarqueeBar");n&&(n.style.display="none"),void 0!==t&&t&&(clearInterval(t),t=null)}catch(t){}},"function"==typeof window.applyStoreConfig&&!window.__tdWrapApplyPromoV62){window.__tdWrapApplyPromoV62=!0;var e=window.applyStoreConfig;window.applyStoreConfig=function(){var t=e.apply(this,arguments);return window.tdSyncPromoBar(),t}}window.tdSyncPromoBar()}(),window.tdHandleNotifRoute=function(t,e,n){try{window.__tdOpenedFromNotif=!0,["productModal","cartModal","aiAssistModal","allCatsModal","chatProductModal"].forEach((function(t){var e=document.getElementById(t);e&&(e.classList.add("hidden"),e.style.display="")}));var o=document.getElementById("noonMenuDrawer");o&&(o.style.display="none"),document.body.style.overflow=""}catch(t){}var r=String(t||"").trim(),a=String(e||"").trim(),i=String(n||"").trim();if(!a)return"messages"===r||"chat"===i?("function"==typeof switchTab&&switchTab("messages"),void setTimeout((function(){try{"function"==typeof renderMessages&&renderMessages();var t=document.getElementById("chatMessagesBox");t&&(t.scrollTop=t.scrollHeight)}catch(t){}}),120)):"offers"===r||"deals"===r||"offers"===i?("function"==typeof switchTab&&switchTab("shop"),void setTimeout((function(){"function"==typeof window._applyQuickChip?window._applyQuickChip("deals"):"function"==typeof handleCustomButton&&handleCustomButton("deals")}),80)):"posts"===r||"newest"===r||"posts"===i?("function"==typeof switchTab&&switchTab("shop"),void setTimeout((function(){"function"==typeof window._applyQuickChip?window._applyQuickChip("newest"):"function"==typeof handleCustomButton&&handleCustomButton("newest")}),80)):void(r&&"function"==typeof switchTab&&switchTab(r));"function"==typeof switchTab&&switchTab("shop");var d=0;!function t(){(window.state&&Array.isArray(window.state.products)?window.state.products:[]).find((function(t){return String(t.id)===a}))&&"function"==typeof window.openProductModal?window.openProductModal(a):d<40&&(d++,setTimeout(t,250))}()},window.tdOpenLightbox=function(t){var e=document.getElementById("tdLightboxModal"),n=document.getElementById("tdLightboxImg");e&&n&&t&&(n.classList.remove("td-zoomed"),n.src=t,e.classList.remove("hidden"))},window.tdCloseLightbox=function(){var t=document.getElementById("tdLightboxModal");t&&t.classList.add("hidden")},window.tdGoCartFromToast=function(){var t=document.getElementById("tdMiniCartToast");t&&t.classList.remove("show");var e=document.getElementById("productModal");e&&(e.classList.add("hidden"),e.style.display=""),document.body.style.overflow="","function"==typeof switchTab&&switchTab("cart")},function(){var t=document.getElementById("modalGalleryWrap");if(t&&!t.__tdLbBound&&(t.__tdLbBound=!0,t.addEventListener("touchstart",(function(t){t.touches&&t.touches[0]&&(t.touches[0].clientX,t.touches[0].clientY)}),{passive:!0}),t.addEventListener("click",(function(t){if(!(t.target&&t.target.closest&&t.target.closest("button"))){var c=t.target&&t.target.closest?t.target.closest("img"):null;if(c&&(c.currentSrc||c.src))return void window.tdOpenLightbox(c.currentSrc||c.src);var e=document.getElementById("modalGalleryTrack");if(e){var n=e.querySelectorAll("img");if(n.length){var o=n[0],r=(e.style.transform||"").match(/-?(\d+)%/);if(r){var a=Math.round(Number(r[1])/100);n[a]&&(o=n[a])}o&&(o.currentSrc||o.src)&&window.tdOpenLightbox(o.currentSrc||o.src)}}}}))),"function"==typeof window.addToCart&&!window.__tdMiniCartHooked){window.__tdMiniCartHooked=!0;var e=window.addToCart,n=0;window.addToCart=function(){var t=e.apply(this,arguments);try{window.TrendABAndroid&&"function"==typeof window.TrendABAndroid.hapticTap&&window.TrendABAndroid.hapticTap();var o=document.getElementById("tdMiniCartToast");o&&(o.classList.add("show"),n&&clearTimeout(n),n=setTimeout((function(){o.classList.remove("show")}),3200))}catch(t){}return t}}}(),document.addEventListener("keydown",(function(t){"Escape"===t.key&&"function"==typeof window.tdCloseLightbox&&window.tdCloseLightbox()})),function(){var t="td_recently_viewed_v1";if(window.__esc,window.tdRenderRecentlyViewed=function(){},"function"==typeof window.openProductModal&&!window.__tdV75RvHooked){window.__tdV75RvHooked=!0;var e=window.openProductModal;window.openProductModal=function(n){return function(e){if(e){var n=function(){try{return JSON.parse(localStorage.getItem(t)||"[]")}catch(t){return[]}}().filter((function(t){return String(t)!==String(e)}));n.unshift(String(e));try{localStorage.setItem(t,JSON.stringify(n.slice(0,14)))}catch(t){}}}(n),setTimeout(window.tdRenderRecentlyViewed,120),e.apply(this,arguments)}}var n=document.getElementById("tdBackToTopBtn"),o=!1;window.addEventListener("scroll",(function(){n&&!o&&(o=!0,requestAnimationFrame((function(){o=!1,n.classList.toggle("show",window.scrollY>520)})))}),{passive:!0}),document.addEventListener("keydown",(function(t){"Escape"===t.key&&"function"==typeof window.tdCloseLightbox&&window.tdCloseLightbox()})),document.addEventListener("DOMContentLoaded",(function(){setTimeout(window.tdRenderRecentlyViewed,400)}))}(),function(){function t(){return void 0!==CLOUD_DB_URL&&CLOUD_DB_URL?CLOUD_DB_URL.replace(/\/$/,""):"https://bushra-online-4f2d7-default-rtdb.firebaseio.com"}window.__esc,document.addEventListener("click",(function(t){var e=t.target&&t.target.closest?t.target.closest("#modalColors button"):null;if(e&&window.selectedModalProduct){var n=window.selectedModalProduct,o=(e.getAttribute("data-color")||e.textContent||"").trim(),r=(n.colorImages||{})[o];if(!r&&Array.isArray(n.colors)){var a=n.colors.find((function(t){return t&&"object"==typeof t&&(t.name===o||t.label===o)&&t.image}));a&&(r=a.image)}if(r){var i=document.getElementById("modalGalleryTrack");if(i){var d=Array.from(i.querySelectorAll("img")),s=d.findIndex((function(t){return t.getAttribute("src")===r||t.src===r}));s>=0&&"function"==typeof window._modalSetImg?window._modalSetImg(s):d[0]&&(d[0].src=r,"function"==typeof window._modalSetImg&&window._modalSetImg(0))}}}}),!0);var e=5;window.tdLoadProductReviews=async function(n){var o=function(){var t=document.getElementById("modalSpecsBox")||document.getElementById("modalDesc")||document.getElementById("tdModalStickyActions");if(!t||!t.parentNode)return null;var e=document.getElementById("tdReviewsBox");return e?e.previousElementSibling!==t&&t.parentNode.insertBefore(e,t.nextSibling):((e=document.createElement("div")).id="tdReviewsBox",t.parentNode.insertBefore(e,t.nextSibling)),e}();if(o){o.innerHTML='<div class="text-xs font-extrabold text-stone-700">تقييمات العملاء</div><div class="text-[11px] text-stone-400">جارٍ تحميل التقييمات...</div>';var r=function(t){return String(t||"").replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))},a=function(){try{var t=JSON.parse(localStorage.getItem("td_my_rev_ids_v1")||"[]");return Array.isArray(t)?t:[]}catch(t){return[]}},i=function(){try{return JSON.parse(localStorage.getItem("trendab_profile_v1")||"{}")||{}}catch(t){return{}}}(),d=function(){try{return JSON.parse(localStorage.getItem("td_google_user")||"null")}catch(t){return null}}(),s=d&&(d.uid||d.email)||"",c=function(t){var e=String(t||"").replace(/\D+/g,"");return e.length>9?e.slice(-9):e}(i.phone||""),l=String(i.name||d&&d.name||"").trim(),u=d&&d.photo&&(/^https?:\/\//i.test(d.photo)||/^data:image\//i.test(d.photo))?d.photo:"",p=[];try{var f=await fetch(t()+"/reviews/"+encodeURIComponent(n)+".json?t="+Date.now(),{cache:"no-store"});if(f.ok){var m=await f.json();m&&"object"==typeof m&&(p=Object.keys(m).map((function(t){var e=m[t]||{};return e.id=e.id||t,e})).filter((function(t){return t&&Number(t.stars)>=1})).sort((function(t,e){return Number(e.ts||0)-Number(t.ts||0)})))}}catch(t){}var g=p.length,h=g?(p.reduce((function(t,e){return t+Number(e.stars||5)}),0)/g).toFixed(1):"5.0",w=a(),y=function(t){var e=p.filter((function(e){return"photos"===t?(Array.isArray(e.photos)&&e.photos.length?e.photos:e.photo?[e.photo]:[]).some(Boolean):"5"!==t||Number(e.stars)>=5}));return e.length?e.map((function(t){var e=String(t.name||"زبون TrendAB").trim()||"زبون TrendAB",n=(e.charAt(0)||"T").toUpperCase(),o=window.__safeUrl(t.avatarUrl||""),a=o?'<img class="td-rev-av" src="'+r(o)+'" alt="" data-td-error="imgHideShowNext" data-td-arg="flex"><span class="td-rev-av-mono" style="display:none;">'+r(n)+"</span>":'<span class="td-rev-av-mono">'+r(n)+"</span>",i="".repeat(Math.min(5,Math.max(1,Number(t.stars||5))))+"".repeat(Math.max(0,5-Math.min(5,Math.max(1,Number(t.stars||5))))),d=t.ts?new Date(Number(t.ts)).toLocaleDateString("ar-SY"):"",l=Array.isArray(t.photos)&&t.photos.length?t.photos:t.photo?[t.photo]:[],u=(l=l.filter((function(t){return t&&(/^https?:\/\//i.test(t)||/^data:image\//i.test(t))})).slice(0,4)).length?'<div class="td-rev-photos">'+l.map((function(t){return'<img class="td-rev-photo" data-photo-url="'+r(window.__safeUrl(t))+'" src="'+r(window.__safeUrl(t))+'" alt="صورة تقييم" />'})).join("")+"</div>":"",p=function(t){return!(!t||!(s&&t.userUid&&t.userUid===s||c&&t.phoneKey&&t.phoneKey===c||t.id&&-1!==w.indexOf(t.id)))}(t),f=p?'<div class="flex items-center gap-2 mt-1"><button type="button" class="td-rev-edit-btn text-[10px] font-extrabold text-teal-700 underline" data-rid="'+r(t.id)+'">تعديل</button><button type="button" class="td-rev-del-btn text-[10px] font-extrabold text-rose-600 underline" data-rid="'+r(t.id)+'">حذف</button></div>':"";return'<div class="td-rev-item" data-rid="'+r(t.id)+'"><div class="td-rev-head"><div class="td-rev-author">'+a+'<div class="min-w-0"><div class="flex items-center gap-1.5 flex-wrap"><span class="text-xs font-extrabold text-stone-800">'+r(e)+'</span><span class="td-rev-verified">✓ مشتري موثق</span></div><div class="text-[10px] text-stone-400">'+r(d)+'</div></div></div><div class="text-amber-500 text-xs font-extrabold shrink-0" dir="ltr">'+i+"</div></div>"+(t.text?'<div class="text-xs text-stone-700 leading-relaxed">'+r(t.text)+"</div>":"")+u+f+"</div>"})).join(""):'<div class="text-[11px] text-stone-400 py-1.5">لا توجد تقييمات بعد</div>'},b=p.filter((function(t){return(Array.isArray(t.photos)&&t.photos.length?t.photos:t.photo?[t.photo]:[]).some(Boolean)})).length,v=p.filter((function(t){return Number(t.stars)>=5})).length,x="function"==typeof window.tdHasDeliveredProduct&&window.tdHasDeliveredProduct(n),S=g?'<div class="flex items-center gap-1.5 flex-wrap" id="tdRevFilterRow"><button type="button" class="td-rev-fchip on" data-rf="all">الكل ('+g+")</button>"+(b?'<button type="button" class="td-rev-fchip" data-rf="photos">بالصور ('+b+")</button>":"")+(v?'<button type="button" class="td-rev-fchip" data-rf="5">5 نجوم ('+v+")</button>":"")+"</div>":"",C=g?'<span class="text-sm font-black text-stone-900">'+h+'</span><span class="text-amber-500 text-xs"></span><span class="text-[11px] font-bold text-stone-500">('+g+")</span>":'<span class="text-xs font-extrabold text-stone-800">التقييمات (0)</span>';o.innerHTML='<div class="flex items-center justify-between gap-2 flex-wrap"><div class="flex items-center gap-1.5 flex-wrap">'+C+(n.length?'<span class="text-[10px] font-bold text-emerald-700">✓ من مشتريات موثّقة</span>':"")+'</div><button type="button" id="tdToggleRevFormBtn" class="px-3 py-1 rounded-xl text-[11px] font-extrabold text-white" style="background:#0c635c;'+(x?"":"display:none;")+'">أضف تقييمك</button></div>'+S+'<div id="tdRevFormWrap" class="hidden space-y-2 pt-2 border-t border-stone-100"></div><div id="tdRevListWrap" class="space-y-2 max-h-72 overflow-y-auto pr-0.5">'+y("all")+"</div>";var _=document.getElementById("tdRevFilterRow");_&&_.querySelectorAll(".td-rev-fchip").forEach((function(t){t.onclick=function(){_.querySelectorAll(".td-rev-fchip").forEach((function(e){e.classList.toggle("on",e===t)}));var e=document.getElementById("tdRevListWrap");e&&(e.innerHTML=y(t.getAttribute("data-rf")||"all"))}}));var A=document.getElementById("tdRevFormWrap"),k=document.getElementById("tdToggleRevFormBtn"),E=[],B=null,I=function(t){return new Promise((function(e){try{var n=new FileReader;n.onload=function(t){var n=new Image;n.onload=function(){var t=n.width,o=n.height;(t>720||o>720)&&(t>=o?(o=Math.round(720*o/t),t=720):(t=Math.round(720*t/o),o=720));var r=document.createElement("canvas");r.width=t,r.height=o,r.getContext("2d").drawImage(n,0,0,t,o),e(r.toDataURL("image/jpeg",.72))},n.onerror=function(){e("")},n.src=t.target.result},n.onerror=function(){e("")},n.readAsDataURL(t)}catch(t){e("")}}))},M=function(o){e=o&&o.stars?Number(o.stars):5,B=o&&o.id?o.id:null,E=o&&Array.isArray(o.photos)?o.photos.slice(0,4):o&&o.photo?[o.photo]:[],A.classList.remove("hidden"),A.innerHTML='<div class="flex items-center justify-between"><div class="flex items-center gap-1" id="tdRevStars">'+[1,2,3,4,5].map((function(t){return'<button type="button" class="td-star-btn '+(t<=e?"on":"")+'" data-s="'+t+'"></button>'})).join("")+'</div><span class="text-[10px] text-stone-400">'+(B?"تعديل تقييمك":"اختر التقييم")+'</span></div><input id="tdRevName" class="w-full px-2.5 py-1.5 text-xs rounded-lg border border-stone-200 bg-white" placeholder="اسمك الظاهر بالتقييم (قابل للتعديل)" value="'+r(o&&o.name||l)+'" /><textarea id="tdRevText" rows="2" class="w-full px-2.5 py-1.5 text-xs rounded-lg border border-stone-200 bg-white" placeholder="اكتب تعليقك (اختياري — يمكنك التقييم بالنجوم أو الصور فقط)...">'+r(o&&o.text||"")+'</textarea><div class="flex flex-wrap items-center gap-2"><label class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-stone-100 border border-stone-200 text-[11px] font-bold text-stone-700 cursor-pointer"><span>أضف صور المنتج (حتى 4 صور)</span><input id="tdRevPhotosInput" type="file" accept="image/*" multiple class="hidden" /></label><span id="tdRevPhotosCount" class="text-[10px] font-bold text-emerald-700"></span></div><div id="tdRevPhotosPreview" class="flex flex-wrap gap-2"></div><button type="button" id="tdRevSubmitBtn" class="w-full py-2 rounded-xl text-xs font-extrabold text-white" style="background:#0F766E;">'+(B?"حفظ التعديل":"إرسال التقييم")+"</button>";var i=function(){var t=document.getElementById("tdRevPhotosPreview"),e=document.getElementById("tdRevPhotosCount");e&&(e.textContent=E.length?E.length+"/4 صور مختارة ✓":""),t&&(t.innerHTML=E.map((function(t,e){return'<div class="relative"><img src="'+r(t)+'" style="width:52px;height:52px;object-fit:cover;border-radius:8px;border:1px solid #e7e5e4;"/><button type="button" class="td-rev-rm-ph" data-idx="'+e+'" style="position:absolute;top:-5px;left:-5px;width:18px;height:18px;border-radius:9999px;background:#ef4444;color:#fff;font-size:10px;font-weight:800;border:none;cursor:pointer;">✕</button></div>'})).join(""),t.querySelectorAll(".td-rev-rm-ph").forEach((function(t){t.onclick=function(){E.splice(Number(t.getAttribute("data-idx")),1),i()}})))};i(),A.querySelectorAll(".td-star-btn").forEach((function(t){t.onclick=function(){e=Number(t.getAttribute("data-s")||5),A.querySelectorAll(".td-star-btn").forEach((function(t){t.classList.toggle("on",Number(t.getAttribute("data-s"))<=e)}))}}));var d=document.getElementById("tdRevPhotosInput");d&&(d.onchange=async function(){for(var t=Array.prototype.slice.call(d.files||[],0,4-E.length),e=0;e<t.length;e++){var n=await I(t[e]);n&&E.length<4&&E.push(n)}d.value="",i()}),document.getElementById("tdRevSubmitBtn").onclick=async function(){var o=(document.getElementById("tdRevText").value||"").trim(),r=(document.getElementById("tdRevName").value||"").trim()||l||"زبون TrendAB";this.disabled=!0,this.textContent="جارٍ الإرسال...";try{var i=B||"r_"+Date.now()+"_"+Math.random().toString(36).slice(2,6),d={id:i,productId:n,name:r.slice(0,40),stars:e,text:o.slice(0,500),photos:E.slice(0,4),photo:E[0]||"",avatarUrl:u,userUid:s,verifiedBuyer:!1,ts:Date.now()};(await fetch(location.hostname.endsWith(".pages.dev")?"/api/submit-review":"https://trendab.pages.dev/api/submit-review",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.assign({},d,{turnstileToken:window.__tdTurnstileToken||""}))})).ok?(function(t){try{var e=a();-1===e.indexOf(t)&&(e.push(t),localStorage.setItem("td_my_rev_ids_v1",JSON.stringify(e.slice(-80))))}catch(t){}}(i),A.innerHTML='<div class="text-xs font-bold text-emerald-700 py-1">'+(B?"تم تحديث تقييمك بنجاح!":"تم إرسال تقييمك بنجاح، شكراً لمشاركتنا تجربتك!")+"</div>",setTimeout((function(){window.tdLoadProductReviews&&window.tdLoadProductReviews(n)}),250)):(this.disabled=!1,this.textContent=B?"حفظ التعديل":"إرسال التقييم")}catch(t){this.disabled=!1,this.textContent=B?"حفظ التعديل":"إرسال التقييم"}}};k&&(k.onclick=function(){A.classList.contains("hidden")||B?M(null):A.classList.add("hidden")}),o.onclick=async function(e){var o=e.target&&e.target.closest?e.target.closest(".td-rev-edit-btn"):null;if(o){var r=o.getAttribute("data-rid"),i=p.find((function(t){return t.id===r}));i&&M(i)}else{var d=e.target&&e.target.closest?e.target.closest(".td-rev-del-btn"):null;if(d){var s=d.getAttribute("data-rid");if(!s)return;try{(await fetch(t()+"/reviews/"+encodeURIComponent(n)+"/"+encodeURIComponent(s)+".json",{method:"DELETE"})).ok&&(function(t){try{var e=a().filter((function(e){return e!==t}));localStorage.setItem("td_my_rev_ids_v1",JSON.stringify(e))}catch(t){}}(s),window.tdLoadProductReviews&&window.tdLoadProductReviews(n))}catch(t){}}}}}},window.tdSyncLiveOrderStatuses=async function(){try{var e=[];try{e=JSON.parse(localStorage.getItem("trendab_my_orders_v1")||"[]"),Array.isArray(e)||(e=[])}catch(t){e=[]}var n=window.state&&Array.isArray(window.state.orders)?window.state.orders:[],o=[];if(e.concat(n).forEach((function(t){t&&t.id&&-1===o.indexOf(t.id)&&o.push(t.id)})),!o.length)return;var r=!1;if(await Promise.all(o.slice(0,15).map((async function(o){try{var a=await fetch(t()+"/orderStatus/"+encodeURIComponent(o)+".json?t="+Date.now(),{cache:"no-store"});if(a.ok){var i=await a.json();if(i&&i.deleted){var _el=e.length,_nl=n.length;e=e.filter((function(t){return t&&t.id!==o}));n=n.filter((function(t){return t&&t.id!==o}));if(e.length!==_el||n.length!==_nl){window.state&&(window.state.orders=n);r=!0}}else i&&i.status&&(e.forEach((function(t){t&&t.id===o&&t.status!==i.status&&(t.status=i.status,r=!0)})),n.forEach((function(t){t&&t.id===o&&t.status!==i.status&&(t.status=i.status,r=!0)})))}}catch(t){}}))),r){try{localStorage.setItem("trendab_my_orders_v1",JSON.stringify(e))}catch(t){}"function"==typeof saveState&&saveState(),"function"==typeof window.renderMyAccountOrders&&window.renderMyAccountOrders()}}catch(t){}},document.addEventListener("DOMContentLoaded",(function(){setTimeout((function(){window.tdSyncLiveOrderStatuses&&window.tdSyncLiveOrderStatuses()}),1200)})),document.addEventListener("click",(function(t){t.target&&t.target.closest&&t.target.closest('[onclick*="myAccountModal"], [data-td-click="openAccountModal"], [data-td-click="openAccountCloseMenu"], #drawerAccountBtn, #btnMyAccount')&&setTimeout(window.tdSyncLiveOrderStatuses,180)}),!0)}(),function(){if("function"==typeof window.openProductModal&&!window.__tdV430ColorHooked){window.__tdV80ColorHooked=!0,window.__tdV429ColorHooked=!0,window.__tdV430ColorHooked=!0;var t=function(t){var e=String(t||"").trim();return!e||"كما بالصورة"===e||/^شكل\s*\d+$/.test(e)},e=function(e){return e&&Array.isArray(e.colors)?e.colors.flatMap((function(e){var n=e&&"object"==typeof e?e.name||e.label||"":e;return String(n||"").split(/[,،]+/).map((function(t){return t.trim()})).filter((function(e){return!t(e)}))})):[]},n=window.openProductModal;window.openProductModal=function(o){var r=n.apply(this,arguments);try{var a=window.selectedModalProduct,i=document.getElementById("modalColorsWrap"),d=document.getElementById("modalColors");if(a&&i&&d){var s=e(a);if(s.length){if(d.querySelectorAll("[data-color]").forEach((function(e){t(e.getAttribute("data-color"))&&e.remove()})),t(window.selectedModalColor)){window.selectedModalColor="";"function"==typeof window.tdUpdateModalColorLabel&&window.tdUpdateModalColorLabel("")}}else{var _ciKeys=(a.colorImages&&"object"==typeof a.colorImages)?Object.keys(a.colorImages).filter(function(k){return a.colorImages[k]}):[];var _gal=[];if(_ciKeys.length){_gal=_ciKeys.map(function(k){return{label:k,src:a.colorImages[k],isReal:!t(k)}})}else{var _seen={};var _raw=[a.image].concat(Array.isArray(a.gallery)?a.gallery:[]);_raw.forEach(function(u){var su=String(u||"").trim();if(su&&!_seen[su]){_seen[su]=1;_gal.push({label:"",src:su,isReal:!1})}});}if(_gal.length>=2){i.classList.remove("hidden");var _hasNamed=_gal.some(function(g){return g.isReal});var _lbl=document.getElementById("tdModalColorLabel");if(_lbl)_lbl.innerHTML=_hasNamed?("اختر اللون: <span style=\"color:var(--brand-primary,#0f766e);font-weight:800;\">"+(_gal[0].isReal?_gal[0].label:"")+"</span>"):"اختر اللون من الصور:";d.innerHTML=_gal.map(function(it,idx){var cap=it.isReal?it.label:"";var escCap=String(cap).replace(/"/g,"&quot;");var escSrc=String(it.src).replace(/"/g,"&quot;");return '<button type="button" data-color="'+escCap+'" data-has-img="1" data-img-idx="'+idx+'" aria-label="'+(escCap||"صورة "+(idx+1))+'" class="td-vx-swatch'+(it.isReal?"":" td-img-only")+(idx===0?" active":"")+'"><img class="td-vx-swatch-img" src="'+escSrc+'" alt="'+escCap+'" loading="eager" decoding="async" />'+(it.isReal?'<span class="td-swatch-cap">'+cap+'</span>':"")+'</button>';}).join("");window.selectedModalColor="";try{_gal.forEach(function(g){if(g&&g.src){var _pi=new Image();_pi.decoding="async";_pi.src=g.src;}});}catch(_e){}d.querySelectorAll("[data-img-idx]").forEach(function(btn){btn.addEventListener("click",function(){var idx=parseInt(btn.getAttribute("data-img-idx"),10)||0;var item=_gal[idx];d.querySelectorAll(".td-vx-swatch").forEach(function(b){b.classList.toggle("active",b===btn)});window.selectedModalColor=(idx>0&&item&&item.isReal)?item.label:"";var _l=document.getElementById("tdModalColorLabel");if(_l)_l.innerHTML=(item&&item.isReal)?("اختر اللون: <span style=\"color:var(--brand-primary,#0f766e);font-weight:800;\">"+item.label+"</span>"):"اختر اللون من الصور:";try{var _mi0=document.getElementById("modalImg");if(idx===0&&_mi0&&_mi0.dataset.tdOrigSrc){_mi0.src=_mi0.dataset.tdOrigSrc;delete _mi0.dataset.tdOrigSrc;}if(idx===0&&window.selectedModalProduct&&Array.isArray(window.selectedModalProduct.images)&&window.selectedModalProduct.images[0]&&_mi0){_mi0.src=window.selectedModalProduct.images[0];}}catch(_e0){}if("function"==typeof window._modalSetImg)window._modalSetImg(idx);});});}else{i.classList.add("hidden"),d.innerHTML="",window.selectedModalColor="","function"==typeof window.tdUpdateModalColorLabel&&window.tdUpdateModalColorLabel("")}}}if(!window.__tdV430StepHooked&&"function"==typeof window._modalSetImg){window.__tdV430StepHooked=!0;var l=window._modalSetImg;window._modalSetImg=function(n){var o=l.apply(this,arguments);try{var r=window.selectedModalProduct,a=document.getElementById("modalColors");if(r&&a&&e(r).length&&r.colorImages){var i=document.getElementById("modalGalleryTrack"),d=i?i.querySelectorAll("img"):[],s=d&&d.length?d[(n%d.length+d.length)%d.length]:null,c=s?s.getAttribute("src")||s.src:"";if(c){var u=Object.keys(r.colorImages).find((function(e){return r.colorImages[e]===c&&!t(e)}));u&&(window.selectedModalColor=u,"function"==typeof window.tdUpdateModalColorLabel&&window.tdUpdateModalColorLabel(u),"function"==typeof window.tdApplyColorSwatchUI&&window.tdApplyColorSwatchUI(a,u))}}}catch(t){}return o}}}catch(t){}return r}}}(),function(){if("function"==typeof window.openProductModal&&!window.__tdV81SmartHooked){window.__tdV81SmartHooked=!0;var t=window.openProductModal;window.openProductModal=function(e){var n=t.apply(this,arguments);try{var o=window.selectedModalProduct;if(!o)return n;var r=((o.category||"")+" "+(o.subCategory||"")+" "+(o.name||"")+" "+(o.desc||"")).toLowerCase(),a=document.getElementById("tdModalSizeLabel"),i=document.getElementById("modalSizes"),_tdRsz=(a&&(a.style.display=""),i&&(i.style.display="")),d=document.getElementById("tdModalColorLabel"),s=/فيتامين|مكمل|كبسول|حبوب|أوميغا|اوميغا|omega|كولاجين|سيروم|كريم|شامبو|عطر|برفان|عناية|بشرة|تجميل|\b\d+\s*(ml|مل|g|غ|mg|كبسولة|حبة)\b/.test(r),c=/ساعة|ساعات|سماعة|إلكترون|الكترون|شاحن|باور|حقيبة|شنطة|اكسسوار|إكسسوار|خاتم|عقد|سلسال|نظارة|محفظة|سوار|ديكور/.test(r),l=/حذاء|أحذية|شوز|بوت|صندل|كوتشي/.test(r),u=Array.isArray(o.sizes)?o.sizes.filter(Boolean):[],p=!u.length||u.every((function(t){return/^(S|M|L|XL|XXL|XXXL|ستندر|قياس موحد)$/i.test(String(t).trim())}));if(s){if(a&&(a.textContent="الحجم / العبوة:"),p&&i){var f=r.match(/(\d+\s*(?:ml|مل|g|غرام|كبسولة|حبة|قرص|oz))/i),m=f?f[1]:"عبوة أصلية";window.selectedModalSize=m,i.innerHTML='<button type="button" aria-pressed="true" class="px-3.5 py-1.5 rounded-xl text-xs font-bold border theme-primary-bg bg-stone-900 text-white border-stone-900">'+m+"</button>"}}else if(c&&!(Array.isArray(o.sizes)&&o.sizes.some(function(z){var tz=String(z||"").trim();return tz&&!/^(قياس قياسي|one\s*size|free\s*size|موحد|ستاندر)$/i.test(tz);})&&/فستان|طقم|جاكيت|بنطلون|كنزة|كنزه|بيجاما|بجامة|بيجامة|بلوز|قميص|تنورة|عباي|كارديغان|سالوبيت|هودي|معطف|تيشيرت|dress|jacket|set|pants/i.test(r)))window.selectedModalSize="",a&&(a.style.display="none"),i&&(i.style.display="none",i.innerHTML="");else if(l){if(a&&(a.textContent="اختر المقاس:"),p&&i){var g=["37","38","39","40","41"];window.selectedModalSize=g[1],i.innerHTML=g.map((function(t){return'<button type="button" data-auto-sz="'+t+'" aria-pressed="'+(t===window.selectedModalSize?"true":"false")+'" class="px-3.5 py-1.5 rounded-xl text-xs font-bold border transition '+(t===window.selectedModalSize?"theme-primary-bg bg-stone-900 text-white border-stone-900":"bg-stone-50 text-stone-700 border-stone-200")+'">'+t+"</button>"})).join(""),i.querySelectorAll("[data-auto-sz]").forEach((function(t){t.onclick=function(){window.selectedModalSize=t.getAttribute("data-auto-sz"),i.querySelectorAll("[data-auto-sz]").forEach((function(e){var n=e===t;e.setAttribute("aria-pressed",n?"true":"false"),e.className="px-3.5 py-1.5 rounded-xl text-xs font-bold border transition "+(n?"theme-primary-bg bg-stone-900 text-white border-stone-900":"bg-stone-50 text-stone-700 border-stone-200")}))}}))}}else a&&(a.textContent="اختر المقاس:");d&&(d.textContent=s||c?"اختر الشكل / النوع:":"اختر اللون / الشكل:")}catch(t){}return n}}}(),function(){if(window.tdExtractSmartSizes=function(t){if(!t)return[];for(var e,n=String(t),o=[],r=/مقاس\s*(\d+)\s*[^\d\n]{0,18}?(\d{2}(?:\s*[-–/,]\s*\d{2}|\s+\d{2})+)/g;null!==(e=r.exec(n));){var a=e[2].match(/\d{2}/g)||[];a.length>=2?o.push("مقاس "+e[1]+" ("+a[0]+"-"+a[a.length-1]+")"):o.push("مقاس "+e[1])}if(o.length)return o;var i=n.match(/من\s*(\d{2})\s*(?:الى|إلى|لـ?|حتى|-)\s*(\d{2})/);if(i){var d=parseInt(i[1],10),s=parseInt(i[2],10);if(d>=26&&s<=64&&s>=d&&s-d<=20){for(var c=(s-d)%2==0&&s-d>=4?2:1,l=[],u=d;u<=s;u+=c)l.push(String(u));if(l.length)return l}}var p=n.match(/\b(3XL|XXL|2XL|XL|XS|S|M|L)\b/gi);if(p&&p.length>=2){var f={},m=[];return p.forEach((function(t){var e=t.toUpperCase();f[e]||(f[e]=1,m.push(e))})),m}return[]},"function"==typeof window.openProductModal&&!window.__tdV82WaSizeHooked){window.__tdV82WaSizeHooked=!0;var t=window.openProductModal;window.openProductModal=function(e){var n=t.apply(this,arguments);try{var o=window.selectedModalProduct;if(!o)return n;var r=Array.isArray(o.sizes)?o.sizes.filter(Boolean):[];if(!r.length||r.every((function(t){return/^(S|M|L|XL|XXL|XXXL|ستندر|قياس موحد)$/i.test(String(t).trim())}))){var a=window.tdExtractSmartSizes((o.name||"")+"\n"+(o.desc||""));if(a.length){var i=document.getElementById("modalSizes"),d=document.getElementById("tdModalSizeLabel");d&&(d.textContent="اختر المقاس:"),i&&(window.selectedModalSize=a[0],i.innerHTML=a.map((function(t){return'<button type="button" data-wa-sz="'+t+'" aria-pressed="'+(t===window.selectedModalSize?"true":"false")+'" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition '+(t===window.selectedModalSize?"theme-primary-bg bg-stone-900 text-white border-stone-900":"bg-stone-50 text-stone-700 border-stone-200")+'">'+t+"</button>"})).join(""),i.querySelectorAll("[data-wa-sz]").forEach((function(t){t.onclick=function(){window.selectedModalSize=t.getAttribute("data-wa-sz"),i.querySelectorAll("[data-wa-sz]").forEach((function(e){var n=e===t;e.setAttribute("aria-pressed",n?"true":"false"),e.className="px-3 py-1.5 rounded-xl text-xs font-bold border transition "+(n?"theme-primary-bg bg-stone-900 text-white border-stone-900":"bg-stone-50 text-stone-700 border-stone-200")}))}})))}}}catch(t){}return n}}}(),function(){if("function"==typeof window.openAboutStoreModal&&!window.__tdV85AboutLock){window.__tdV85AboutLock=!0;var t=window.openAboutStoreModal,e=window.closeAboutStoreModal;window.openAboutStoreModal=function(e){try{window.switchAboutTab&&window.switchAboutTab(e||"about")}catch(t){}return document.body.style.overflow="hidden",document.documentElement.style.overflow="hidden",t.apply(this,arguments)},"function"==typeof e&&(window.closeAboutStoreModal=function(){return document.body.style.overflow="",document.documentElement.style.overflow="",e.apply(this,arguments)})}}(),function(){var t=window.__esc||function(t){return String(null==t?"":t).replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))};if(window.tdRenderModalSimilar=function(e){var n=document.getElementById("tdReviewsBox")||document.getElementById("modalSpecsBox")||document.getElementById("modalDesc")||document.getElementById("tdModalStickyActions");if(n&&window.state&&Array.isArray(window.state.products)){var o=window.state.products.find((function(t){return String(t.id)===String(e)}));if(o){var r=function(t){return String(t||"").trim().toLowerCase().replace(/\s+/g," ")},a=r(o.name),i=window.state.products.filter((function(t){return String(t.id)!==String(e)&&r(t.name)!==a&&(t.category===o.category||o.subCategory&&t.subCategory===o.subCategory)})),d={};if(i.forEach((function(t){d[String(t.id)]=1})),i.length<6){var s=o.origin||"local";window.state.products.filter((function(t){return!d[String(t.id)]&&String(t.id)!==String(e)&&r(t.name)!==a&&!1!==t.inStock&&(t.origin||"local")===s})).forEach((function(t){i.length<8&&(d[String(t.id)]=1,i.push(t))}))}i.length<6&&window.state.products.filter((function(t){return!d[String(t.id)]&&String(t.id)!==String(e)&&r(t.name)!==a&&!1!==t.inStock})).forEach((function(t){i.length<8&&(d[String(t.id)]=1,i.push(t))}));var c=i.slice(0,8),l=document.getElementById("tdModalSimilarSection");c.length?(l||((l=document.createElement("div")).id="tdModalSimilarSection",n.parentNode.insertBefore(l,n.nextSibling),l.addEventListener("click",(function(t){var e=t.target&&t.target.closest?t.target.closest("[data-sim-pid]"):null;if(e&&"function"==typeof window.openProductModal){window.openProductModal(e.getAttribute("data-sim-pid"));var n=document.querySelector("#productModal .overflow-y-auto, #productModal > div");n&&(n.scrollTop=0)}}))),l.style.display="block",l.innerHTML='<div class="flex items-center justify-between mb-2.5"><span class="text-xs font-extrabold text-stone-800">قد يعجبك أيضاً</span><span class="text-[11px] font-bold text-stone-400">'+c.length+' منتجات</span></div><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">'+c.slice(0,6).map((function(e){var n=e.image||Array.isArray(e.images)&&e.images[0]||"",o=Number(e.discount||0),r="function"==typeof getDiscountedUsd?getDiscountedUsd(e):Number(e.priceUsd||0)*(1-o/100),a="function"==typeof formatPrice?formatPrice(r,e):"$"+r.toFixed(0);return'<button type="button" class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right" data-sim-pid="'+t(e.id)+'" style="width:100%;display:block;"><div class="pc-img-wrap"><img src="'+t(window.tdThumbUrl(n,400))+'" alt="'+t(e.name)+'" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;" /></div><div style="padding:8px;"><div class="td-sim-title text-xs font-extrabold text-stone-800 truncate">'+t(e.name)+'</div><div class="td-price-main mt-0.5">'+t(a)+"</div></div></button>"})).join("")+"</div>"):l&&(l.style.display="none")}}},"function"==typeof window.openProductModal&&!window.__tdV88SimHooked){window.__tdV88SimHooked=!0;var e=window.openProductModal;window.openProductModal=function(t){var n=e.apply(this,arguments);return"function"==typeof window.tdLoadProductReviews&&window.tdLoadProductReviews(t),window.tdRenderModalSimilar(t),n}}}(),function(){var t="td_fs_search_hist_v1",e=window.__esc||function(t){return String(null==t?"":t).replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))},n=["فساتين","بيجاما","طقم كابلز","جاكيت","عباية","أحذية","ساعات","تخفيضات"];function o(){try{return JSON.parse(localStorage.getItem(t)||"[]")}catch(t){return[]}}function r(e){if(!((e=String(e||"").trim()).length<2)){var n=o().filter((function(t){return t!==e}));n.unshift(e);try{localStorage.setItem(t,JSON.stringify(n.slice(0,10)))}catch(t){}}}function a(r){var i=document.getElementById("tdFullSearchBody");if(i){var d=String(r||"").trim(),s=window.state&&Array.isArray(window.state.products)?window.state.products:[];if(d){var c=d.toLowerCase(),l=s.filter((function(t){return-1!==((t.name||"")+" "+(t.category||"")+" "+(t.subCategory||"")+" "+(t.desc||"")+" "+(t.brand||"")).toLowerCase().indexOf(c)}));if(l.length||"function"!=typeof window.__bilingualScoreText||(l=s.map((function(t){var e=window.__bilingualScoreText([t.name,t.brand,t.category,t.subCategory,t.desc,t.specs].join(" "),d);return e>0?{p:t,s:e}:null})).filter(Boolean).sort((function(t,e){return e.s-t.s})).map((function(t){return t.p}))),!l.length&&"function"==typeof window.tdSmartSearchProducts)try{l=window.tdSmartSearchProducts(d)||[]}catch(t){}l.length?i.innerHTML='<div class="text-xs font-extrabold text-stone-500 mb-2.5">النتائج ('+l.length+')</div><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">'+l.slice(0,30).map((function(t){var n=t.image||Array.isArray(t.images)&&t.images[0]||"",o=Number(t.discount||0),r="function"==typeof getDiscountedUsd?getDiscountedUsd(t):Number(t.priceUsd||0)*(1-o/100),a="function"==typeof getDisplayPrice?getDisplayPrice(r,t):{primary:"function"==typeof formatPrice?formatPrice(r,t):"$"+r.toFixed(0),secondary:""};return'<button type="button" data-fs-pid="'+e(t.id)+'" class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right"><div class="pc-img-wrap" style="height:155px;"><img src="'+e(window.tdThumbUrl(n,400))+'" alt="'+e(t.name)+'" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;" /></div><div style="padding:8px;"><div class="text-xs font-extrabold truncate">'+e(t.name)+'</div><div class="td-price-main mt-0.5">'+e(a.primary)+"</div></div></button>"})).join("")+"</div>":i.innerHTML='<div class="text-center py-10 text-xs font-bold text-stone-400">لم نجد نتائج مطابقة لـ "'+e(d)+'" — جرّب كلمة أخرى</div>'}else{var u=o(),p="";u.length&&(p+='<div class="flex items-center justify-between mb-2"><span class="text-xs font-extrabold">البحث الأخير</span><button type="button" id="tdFsClearHist" class="text-[11px] font-bold text-stone-400">مسح</button></div>',p+='<div class="flex flex-wrap gap-2 mb-4">'+u.map((function(t){return'<button type="button" data-fs-q="'+e(t)+'" class="td-fs-chip px-3 py-1.5 rounded-full text-xs font-bold bg-stone-100 border border-stone-200">'+e(t)+"</button>"})).join("")+"</div>");var f={};s.forEach((function(t){var e=String(t.category||"").trim();e&&"الكل"!==e&&(f[e]||(f[e]={name:e,count:0,img:t.image||Array.isArray(t.images)&&t.images[0]||""}),f[e].count++)}));var m=Object.keys(f).map((function(t){return f[t]})).slice(0,6);n.forEach((function(t){if(m.length<8&&!f[t]){var e=s.find((function(e){return-1!==((e.name||"")+" "+(e.category||"")+" "+(e.desc||"")).indexOf(t)}));e&&m.push({name:t,count:s.filter((function(e){return-1!==((e.name||"")+" "+(e.category||"")+" "+(e.desc||"")).indexOf(t)})).length,img:e.image||Array.isArray(e.images)&&e.images[0]||""})}})),m.length&&(p+='<div class="text-xs font-extrabold mb-2.5">اكتشف المزيد</div>',p+='<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:18px;">'+m.map((function(t){return'<button type="button" data-fs-q="'+e(t.name)+'" class="td-discover-tile"><div style="min-width:0;flex:1;"><div class="text-xs font-extrabold truncate">'+e(t.name)+'</div><div class="text-[10.5px] font-bold text-stone-400 mt-0.5">'+t.count+" منتجات</div></div>"+(t.img?'<img src="'+e(t.img)+'" alt="'+e(t.name)+'" loading="lazy" />':"")+"</button>"})).join("")+"</div>");var g=s.slice(0,6);g.length&&(p+='<div class="text-xs font-extrabold mb-2.5">منتجات رائجة في TrendAB</div>',p+='<div class="td-fs-picks-grid" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">'+g.map((function(t){var n=t.image||Array.isArray(t.images)&&t.images[0]||"",o=Number(t.discount||0),r="function"==typeof getDiscountedUsd?getDiscountedUsd(t):Number(t.priceUsd||0)*(1-o/100),a="function"==typeof getDisplayPrice?getDisplayPrice(r,t):{primary:"function"==typeof formatPrice?formatPrice(r,t):"$"+r.toFixed(0),secondary:""};return'<button type="button" data-fs-pid="'+e(t.id)+'" class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right"><div class="pc-img-wrap"><img src="'+e(window.tdThumbUrl(n,400))+'" alt="'+e(t.name)+'" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 15%;" /></div><div style="padding:8px;"><div class="text-xs font-extrabold truncate">'+e(t.name)+'</div><div class="td-price-main mt-0.5">'+e(a.primary)+"</div></div></button>"})).join("")+"</div>"),i.innerHTML=p;var h=document.getElementById("tdFsClearHist");h&&(h.onclick=function(){try{localStorage.removeItem(t)}catch(t){}a("")})}}}window.tdOpenFullSearch=function(){var t=document.getElementById("tdFullSearchPage"),e=document.getElementById("tdFullSearchInput");t&&(t.classList.add("open"),document.body.style.overflow="hidden",e&&(e.value=document.getElementById("searchInput")&&document.getElementById("searchInput").value||"",a(e.value),setTimeout((function(){try{e.focus()}catch(t){}}),60)))},window.tdCloseFullSearch=function(){var t=document.getElementById("tdFullSearchPage");t&&t.classList.remove("open"),document.body.style.overflow=""},document.addEventListener("DOMContentLoaded",(function(){var t=document.getElementById("searchInput");t&&t.addEventListener("focus",(function(e){window.innerWidth<=900&&(e.preventDefault(),t.blur(),window.tdOpenFullSearch())}));var e=document.getElementById("tdFullSearchBack");e&&(e.onclick=window.tdCloseFullSearch);var n=document.getElementById("tdFullSearchInput"),o=document.getElementById("tdFullSearchGo"),i=document.getElementById("tdFullSearchBody");n&&(n.addEventListener("input",(function(){a(n.value)})),n.addEventListener("keydown",(function(t){"Enter"===t.key&&(r(n.value),a(n.value))}))),o&&n&&(o.onclick=function(){r(n.value),a(n.value)}),i&&i.addEventListener("click",(function(t){var e=t.target&&t.target.closest?t.target.closest("[data-fs-q]"):null;if(e&&n){var o=e.getAttribute("data-fs-q");return n.value=o,r(o),void a(o)}var i=t.target&&t.target.closest?t.target.closest("[data-fs-pid]"):null;i&&"function"==typeof window.openProductModal&&(n&&n.value.trim()&&r(n.value),window.tdCloseFullSearch(),window.openProductModal(i.getAttribute("data-fs-pid")))}))}))}(),function(){if("function"==typeof window.tdOpenFullSearch&&!window.__tdV90BackHooked){window.__tdV90BackHooked=!0;var t=window.tdOpenFullSearch;window.tdOpenFullSearch=function(){try{history.pushState({tdOverlay:"search"},"")}catch(t){}return t.apply(this,arguments)}}if("function"==typeof window.openProductModal&&!window.__tdV90ProdHooked){window.__tdV90ProdHooked=!0;var e=window.openProductModal;window.openProductModal=function(){try{!function(){var t=document.getElementById("productModal");if(t){var e=t.firstElementChild;if(e&&!document.getElementById("tdProdJumpTabs")){var n=document.createElement("div");n.id="tdProdJumpTabs",n.innerHTML='<button type="button" class="on" data-jump="top">المنتج</button><button type="button" data-jump="reviews">التقييمات</button><button type="button" data-jump="similar">قد يعجبك</button>',e.insertBefore(n,e.firstChild),n.addEventListener("click",(function(t){var o=t.target&&t.target.closest?t.target.closest("[data-jump]"):null;if(o){n.querySelectorAll("button").forEach((function(t){t.classList.toggle("on",t===o)}));var r=o.getAttribute("data-jump");if("top"===r)e.scrollTo({top:0,behavior:"smooth"});else if("reviews"===r){var a=document.getElementById("tdReviewsBox");a&&a.scrollIntoView({behavior:"smooth",block:"start"})}else if("similar"===r){var i=document.getElementById("tdModalSimilarSection");i&&i.scrollIntoView({behavior:"smooth",block:"start"})}}}))}}}()}catch(t){}try{var t=document.getElementById("productModal");t&&t.classList.contains("hidden")&&history.pushState({tdOverlay:"product"},"")}catch(t){}return e.apply(this,arguments)}}window.addEventListener("popstate",(function(){var t=document.getElementById("tdFullSearchPage");if(t&&t.classList.contains("open")&&"function"==typeof window.tdCloseFullSearch)window.tdCloseFullSearch();else{var e=document.getElementById("productModal");e&&!e.classList.contains("hidden")&&"function"==typeof window.closeProductModal&&window.closeProductModal()}}))}(),function(){function t(){var t=document.getElementById("tdModalTopCartBtn");if(t){var e=(window.state&&Array.isArray(window.state.cart)?window.state.cart:[]).reduce((function(t,e){return t+Number(e.qty||1)}),0),n=t.querySelector(".td-mc-cnt");n&&(n.textContent=String(e),n.style.display=e>0?"flex":"none")}}if("function"==typeof window.openProductModal&&!window.__tdV91Hooked){window.__tdV91Hooked=!0;var e=window.openProductModal;window.openProductModal=function(){return function(){var e=document.getElementById("modalShareBtn");if(e&&!document.getElementById("tdModalTopCartBtn")){var n=document.createElement("button");n.id="tdModalTopCartBtn",n.type="button",n.setAttribute("aria-label","السلة"),n.style.cssText="position:relative;width:36px;height:36px;border-radius:99px;background:rgba(15,23,42,0.48);color:#fff;border:none;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;backdrop-filter:blur(4px);",n.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg><span class="td-mc-cnt" style="display:none;position:absolute;top:-4px;right:-4px;min-width:17px;height:17px;padding:0 4px;border-radius:99px;background:#DC2626;color:#fff;font-size:10px;font-weight:900;align-items:center;justify-content:center;">0</span>',n.onclick=function(){"function"==typeof window.closeProductModal&&window.closeProductModal(),"function"==typeof switchTab&&switchTab("cart")},e.parentNode.insertBefore(n,e),t()}}(),t(),e.apply(this,arguments)}}if("function"==typeof window.updateBadges&&!window.__tdV91BadgeHooked){window.__tdV91BadgeHooked=!0;var n=window.updateBadges;window.updateBadges=function(){var e=n.apply(this,arguments);return t(),e}}}(),function(){var t="td_taste_scores_v1";if(document.addEventListener("DOMContentLoaded",(function(){var t=document.getElementById("searchInput");if(t&&t.parentNode&&!document.getElementById("tdHomeCamBtn")){var e=document.createElement("button");e.id="tdHomeCamBtn",e.type="button",e.setAttribute("aria-label","بحث بصورة من المعرض"),e.style.cssText="position:absolute;left:14px;top:50%;transform:translateY(-50%);z-index:4;width:28px;height:28px;border-radius:99px;background:rgba(15,118,110,0.08);border:none;color:#0F766E;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;",t.style.paddingLeft="48px",e.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>',e.onclick=function(t){t.stopPropagation(),"function"==typeof window.tdOpenVisualSearch&&window.tdOpenVisualSearch()},t.parentNode.appendChild(e)}})),"function"==typeof window.openProductModal&&!window.__tdV92TasteHooked){window.__tdV92TasteHooked=!0;var e=window.openProductModal;window.openProductModal=function(n){try{var o=window.state&&Array.isArray(window.state.products)?window.state.products.find((function(t){return String(t.id)===String(n)})):null;o&&o.category&&function(e){if(e&&"الكل"!==e){var n=function(){try{return JSON.parse(localStorage.getItem(t)||"{}")}catch(t){return{}}}();n[e]=(Number(n[e])||0)+1;try{localStorage.setItem(t,JSON.stringify(n))}catch(t){}}}(o.category)}catch(t){}return e.apply(this,arguments)}}if("function"==typeof window.tdHandlePromoBarClick&&!window.__tdV92PromoHooked){window.__tdV92PromoHooked=!0;var n=window.tdHandlePromoBarClick;window.tdHandlePromoBarClick=function(){try{var t=window.state&&window.state.storeConfig||{},e=String(t.promoCouponCode||"").trim();e&&navigator.clipboard&&navigator.clipboard.writeText&&(navigator.clipboard.writeText(e).catch((function(){})),"function"==typeof showToast&&showToast("✓ تم نسخ كود الخصم: "+e))}catch(t){}return n.apply(this,arguments)}}}(),document.addEventListener("error",(function(t){var e,n,o=t.target;o&&"IMG"===o.tagName&&o.closest&&o.closest(".pc-img-wrap, #modalGalleryWrap, #modalThumbsRow, .td-sim-card, .td-rv-card, .td-fs-card, .pc")&&(!o.getAttribute("data-orig")||"2"===o.getAttribute("data-fb"))&&(o.classList.add("td-img-hidden"),o.setAttribute("data-td-retry-src",o.currentSrc||o.src||""),o.closest("#modalGalleryWrap, #modalThumbsRow")&&(e=o,(n=Number(e.getAttribute("data-td-rc")||0))<1&&!1!==navigator.onLine&&(e.setAttribute("data-td-rc",String(n+1)),setTimeout((function(){if(document.body.contains(e)&&e.classList.contains("td-img-hidden")){var t=e.getAttribute("data-td-retry-src");t&&0!==t.indexOf("data:")&&(e.src=t)}}),5000))))}),!0),document.addEventListener("load",(function(t){var e=t.target;e&&"IMG"===e.tagName&&e.classList.contains("td-img-hidden")&&e.classList.remove("td-img-hidden")}),!0),window.addEventListener("online",(function(){document.querySelectorAll("img.td-img-hidden[data-td-retry-src]").forEach((function(t){var e=t.getAttribute("data-td-retry-src");e&&0!==e.indexOf("data:")&&(t.src=e)}))})),window.tdOpenLightbox=function(t){var e=document.getElementById("tdLightboxModal"),n=document.getElementById("tdLightboxImg"),o=document.getElementById("tdLightboxScroll");e&&n&&t&&(n.classList.remove("td-zoomed"),n.src=t,o&&(o.scrollTop=0,o.scrollLeft=0),e.classList.remove("hidden"),e.style.display="flex")},window.tdCloseLightbox=function(){var t=document.getElementById("tdLightboxModal");t&&(t.classList.add("hidden"),t.style.display="none")},window.tdToggleLightboxZoom=function(){var t=document.getElementById("tdLightboxImg"),e=document.getElementById("tdLightboxScroll");if(t){var n=t.classList.toggle("td-zoomed");e&&(e.style.alignItems=n?"flex-start":"center")}},function(){var t=window.__esc||function(t){return String(null==t?"":t).replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))};if(window.tdRenderModalSimilar=function(e){var n=document.getElementById("tdReviewsBox")||document.getElementById("modalSpecsBox")||document.getElementById("modalDesc")||document.getElementById("tdModalStickyActions");if(n&&window.state&&Array.isArray(window.state.products)){var o=window.state.products.find((function(t){return String(t.id)===String(e)}));if(o){var r=function(t){return String(t||"").trim().toLowerCase().replace(/\s+/g," ")},a=r(o.name),i=window.state.products.filter((function(t){return String(t.id)!==String(e)&&r(t.name)!==a&&(t.category===o.category||o.subCategory&&t.subCategory===o.subCategory)})),d={};if(i.forEach((function(t){d[String(t.id)]=1})),i.length<6){var s=o.origin||"local";window.state.products.filter((function(t){return!d[String(t.id)]&&String(t.id)!==String(e)&&r(t.name)!==a&&!1!==t.inStock&&(t.origin||"local")===s})).forEach((function(t){i.length<8&&(d[String(t.id)]=1,i.push(t))}))}i.length<6&&window.state.products.filter((function(t){return!d[String(t.id)]&&String(t.id)!==String(e)&&r(t.name)!==a&&!1!==t.inStock})).forEach((function(t){i.length<8&&(d[String(t.id)]=1,i.push(t))}));var c=i.slice(0,8),l=document.getElementById("tdModalSimilarSection");c.length?(l||((l=document.createElement("div")).id="tdModalSimilarSection",n.parentNode.insertBefore(l,n.nextSibling),l.addEventListener("click",(function(t){var e=t.target&&t.target.closest?t.target.closest("[data-sim-pid]"):null;if(e&&"function"==typeof window.openProductModal){window.openProductModal(e.getAttribute("data-sim-pid"));var n=document.querySelector("#productModal .overflow-y-auto, #productModal > div");n&&(n.scrollTop=0)}}))),l.style.display="block",l.innerHTML='<div class="flex items-center justify-between mb-2"><span class="text-xs font-extrabold text-stone-800">قد يعجبك أيضاً</span><span class="text-[11px] font-bold text-stone-400">اسحب ←</span></div><div class="h-scroll pb-1" style="gap:8px;min-height:168px;transform:translateZ(0);-webkit-transform:translateZ(0);">'+c.map((function(e){var n=e.image||Array.isArray(e.images)&&e.images[0]||"",o=Number(e.discount||0),r="function"==typeof getDiscountedUsd?getDiscountedUsd(e):Number(e.priceUsd||0)*(1-o/100),a="function"==typeof formatPrice?formatPrice(r,e):"$"+r.toFixed(0);return'<button type="button" class="td-sim-card" data-sim-pid="'+t(e.id)+'"><img src="'+t(window.tdThumbUrl(n,240))+'" alt="'+t(e.name)+'" loading="eager" decoding="sync" /><div style="padding:6px 7px;"><div class="td-sim-title text-[11px] font-extrabold text-stone-800 truncate">'+t(e.name)+'</div><div class="td-price-main mt-0.5">'+t(a)+"</div></div></button>"})).join("")+"</div>"):l&&(l.style.display="none")}}},"function"==typeof window.openProductModal&&!window.__tdV88SimHooked){window.__tdV88SimHooked=!0;var e=window.openProductModal;window.openProductModal=function(t){var n=e.apply(this,arguments);return window.tdRenderModalSimilar(t),n}}}(),function(){var t="td_fs_search_hist_v1",e=window.__esc||function(t){return String(null==t?"":t).replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))},n=["فساتين","بيجاما","طقم كابلز","جاكيت","عباية","أحذية","ساعات","تخفيضات"];function o(){try{return JSON.parse(localStorage.getItem(t)||"[]")}catch(t){return[]}}function r(e){if(!((e=String(e||"").trim()).length<2)){var n=o().filter((function(t){return t!==e}));n.unshift(e);try{localStorage.setItem(t,JSON.stringify(n.slice(0,10)))}catch(t){}}}function a(r){var i=document.getElementById("tdFullSearchBody");if(i){var d=String(r||"").trim(),s=window.state&&Array.isArray(window.state.products)?window.state.products:[];if(d){var c=d.toLowerCase(),l=s.filter((function(t){return-1!==((t.name||"")+" "+(t.category||"")+" "+(t.subCategory||"")+" "+(t.desc||"")+" "+(t.brand||"")).toLowerCase().indexOf(c)}));if(l.length||"function"!=typeof window.__bilingualScoreText||(l=s.map((function(t){var e=window.__bilingualScoreText([t.name,t.brand,t.category,t.subCategory,t.desc,t.specs].join(" "),d);return e>0?{p:t,s:e}:null})).filter(Boolean).sort((function(t,e){return e.s-t.s})).map((function(t){return t.p}))),!l.length&&"function"==typeof window.tdSmartSearchProducts)try{l=window.tdSmartSearchProducts(d)||[]}catch(t){}l.length?i.innerHTML='<div class="text-xs font-extrabold text-stone-500 mb-2.5">النتائج ('+l.length+')</div><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">'+l.slice(0,30).map((function(t){var n=t.image||Array.isArray(t.images)&&t.images[0]||"",o=Number(t.discount||0),r="function"==typeof getDiscountedUsd?getDiscountedUsd(t):Number(t.priceUsd||0)*(1-o/100),a="function"==typeof getDisplayPrice?getDisplayPrice(r,t):{primary:"function"==typeof formatPrice?formatPrice(r,t):"$"+r.toFixed(0),secondary:""};return'<button type="button" data-fs-pid="'+e(t.id)+'" class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right"><div class="pc-img-wrap" style="height:155px;"><img src="'+e(window.tdThumbUrl(n,400))+'" alt="'+e(t.name)+'" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;" /></div><div style="padding:8px;"><div class="text-xs font-extrabold truncate">'+e(t.name)+'</div><div class="td-price-main mt-0.5">'+e(a.primary)+"</div></div></button>"})).join("")+"</div>":i.innerHTML='<div class="text-center py-10 text-xs font-bold text-stone-400">لم نجد نتائج مطابقة لـ "'+e(d)+'" — جرّب كلمة أخرى</div>'}else{var u=o(),p="";u.length&&(p+='<div class="flex items-center justify-between mb-2"><span class="text-xs font-extrabold">البحث الأخير</span><button type="button" id="tdFsClearHist" class="text-[11px] font-bold text-stone-400">مسح</button></div>',p+='<div class="flex flex-wrap gap-2 mb-4">'+u.map((function(t){return'<button type="button" data-fs-q="'+e(t)+'" class="td-fs-chip px-3 py-1.5 rounded-full text-xs font-bold bg-stone-100 border border-stone-200">'+e(t)+"</button>"})).join("")+"</div>"),p+='<div class="text-xs font-extrabold mb-2">البحث الشائع</div>',p+='<div class="flex flex-wrap gap-2 mb-5">'+n.map((function(t){return'<button type="button" data-fs-q="'+e(t)+'" class="td-fs-chip px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">'+e(t)+"</button>"})).join("")+"</div>";var f=s.slice(0,6);f.length&&(p+='<div class="text-xs font-extrabold mb-2.5">منتجات رائجة في TrendAB</div>',p+='<div class="td-fs-picks-grid" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">'+f.map((function(t){var n=t.image||Array.isArray(t.images)&&t.images[0]||"",o=Number(t.discount||0),r="function"==typeof getDiscountedUsd?getDiscountedUsd(t):Number(t.priceUsd||0)*(1-o/100),a="function"==typeof getDisplayPrice?getDisplayPrice(r,t):{primary:"function"==typeof formatPrice?formatPrice(r,t):"$"+r.toFixed(0),secondary:""};return'<button type="button" data-fs-pid="'+e(t.id)+'" class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right"><div class="pc-img-wrap"><img src="'+e(window.tdThumbUrl(n,400))+'" alt="'+e(t.name)+'" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 15%;" /></div><div style="padding:8px;"><div class="text-xs font-extrabold truncate">'+e(t.name)+'</div><div class="td-price-main mt-0.5">'+e(a.primary)+"</div></div></button>"})).join("")+"</div>"),i.innerHTML=p;var m=document.getElementById("tdFsClearHist");m&&(m.onclick=function(){try{localStorage.removeItem(t)}catch(t){}a("")})}}}window.tdOpenFullSearch=function(){var t=document.getElementById("tdFullSearchPage"),e=document.getElementById("tdFullSearchInput");t&&(t.classList.add("open"),document.body.style.overflow="hidden",e&&(e.value=document.getElementById("searchInput")&&document.getElementById("searchInput").value||"",a(e.value),setTimeout((function(){try{e.focus()}catch(t){}}),60)))},window.tdCloseFullSearch=function(){var t=document.getElementById("tdFullSearchPage");t&&t.classList.remove("open"),document.body.style.overflow=""},document.addEventListener("DOMContentLoaded",(function(){var t=document.getElementById("searchInput");t&&t.addEventListener("focus",(function(e){window.innerWidth<=900&&(e.preventDefault(),t.blur(),window.tdOpenFullSearch())}));var e=document.getElementById("tdFullSearchBack");e&&(e.onclick=window.tdCloseFullSearch);var n=document.getElementById("tdFullSearchInput"),o=document.getElementById("tdFullSearchGo"),i=document.getElementById("tdFullSearchBody");n&&(n.addEventListener("input",(function(){a(n.value)})),n.addEventListener("keydown",(function(t){"Enter"===t.key&&(r(n.value),a(n.value))}))),o&&n&&(o.onclick=function(){r(n.value),a(n.value)}),i&&i.addEventListener("click",(function(t){var e=t.target&&t.target.closest?t.target.closest("[data-fs-q]"):null;if(e&&n){var o=e.getAttribute("data-fs-q");return n.value=o,r(o),void a(o)}var i=t.target&&t.target.closest?t.target.closest("[data-fs-pid]"):null;i&&"function"==typeof window.openProductModal&&(n&&n.value.trim()&&r(n.value),window.tdCloseFullSearch(),window.openProductModal(i.getAttribute("data-fs-pid")))}))}))}(),function(){if("function"==typeof window.tdOpenFullSearch&&!window.__tdV90BackHooked){window.__tdV90BackHooked=!0;var t=window.tdOpenFullSearch;window.tdOpenFullSearch=function(){try{history.pushState({tdOverlay:"search"},"")}catch(t){}return t.apply(this,arguments)}}if("function"==typeof window.openProductModal&&!window.__tdV90ProdHooked){window.__tdV90ProdHooked=!0;var e=window.openProductModal;window.openProductModal=function(){try{!function(){var t=document.getElementById("productModal");if(t){var e=t.firstElementChild;if(e&&!document.getElementById("tdProdJumpTabs")){var n=document.createElement("div");n.id="tdProdJumpTabs",n.innerHTML='<button type="button" class="on" data-jump="top">المنتج</button><button type="button" data-jump="reviews">التقييمات</button><button type="button" data-jump="similar">قد يعجبك</button>',e.insertBefore(n,e.firstChild),n.addEventListener("click",(function(t){var o=t.target&&t.target.closest?t.target.closest("[data-jump]"):null;if(o){n.querySelectorAll("button").forEach((function(t){t.classList.toggle("on",t===o)}));var r=o.getAttribute("data-jump");if("top"===r)e.scrollTo({top:0,behavior:"smooth"});else if("reviews"===r){var a=document.getElementById("tdReviewsBox");a&&a.scrollIntoView({behavior:"smooth",block:"start"})}else if("similar"===r){var i=document.getElementById("tdModalSimilarSection");i&&i.scrollIntoView({behavior:"smooth",block:"start"})}}}))}}}()}catch(t){}try{var t=document.getElementById("productModal");t&&t.classList.contains("hidden")&&history.pushState({tdOverlay:"product"},"")}catch(t){}return e.apply(this,arguments)}}window.addEventListener("popstate",(function(){var t=document.getElementById("tdFullSearchPage");if(t&&t.classList.contains("open")&&"function"==typeof window.tdCloseFullSearch)window.tdCloseFullSearch();else{var e=document.getElementById("productModal");e&&!e.classList.contains("hidden")&&"function"==typeof window.closeProductModal&&window.closeProductModal()}}))}(),function(){function t(){var t=document.getElementById("tdModalTopCartBtn");if(t){var e=(window.state&&Array.isArray(window.state.cart)?window.state.cart:[]).reduce((function(t,e){return t+Number(e.qty||1)}),0),n=t.querySelector(".td-mc-cnt");n&&(n.textContent=String(e),n.style.display=e>0?"flex":"none")}}if("function"==typeof window.openProductModal&&!window.__tdV91Hooked){window.__tdV91Hooked=!0;var e=window.openProductModal;window.openProductModal=function(){return function(){var e=document.getElementById("modalShareBtn");if(e&&!document.getElementById("tdModalTopCartBtn")){var n=document.createElement("button");n.id="tdModalTopCartBtn",n.type="button",n.setAttribute("aria-label","السلة"),n.style.cssText="position:relative;width:36px;height:36px;border-radius:99px;background:rgba(15,23,42,0.48);color:#fff;border:none;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;backdrop-filter:blur(4px);",n.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg><span class="td-mc-cnt" style="display:none;position:absolute;top:-4px;right:-4px;min-width:17px;height:17px;padding:0 4px;border-radius:99px;background:#DC2626;color:#fff;font-size:10px;font-weight:900;align-items:center;justify-content:center;">0</span>',n.onclick=function(){"function"==typeof window.closeProductModal&&window.closeProductModal(),"function"==typeof switchTab&&switchTab("cart")},e.parentNode.insertBefore(n,e),t()}}(),t(),e.apply(this,arguments)}}if("function"==typeof window.updateBadges&&!window.__tdV91BadgeHooked){window.__tdV91BadgeHooked=!0;var n=window.updateBadges;window.updateBadges=function(){var e=n.apply(this,arguments);return t(),e}}}(),function(){var t="td_taste_scores_v1";if(document.addEventListener("DOMContentLoaded",(function(){var t=document.getElementById("searchInput");if(t&&t.parentNode&&!document.getElementById("tdHomeCamBtn")){var e=document.createElement("button");e.id="tdHomeCamBtn",e.type="button",e.setAttribute("aria-label","بحث بصورة من المعرض"),e.style.cssText="position:absolute;left:14px;top:50%;transform:translateY(-50%);z-index:4;width:28px;height:28px;border-radius:99px;background:rgba(15,118,110,0.08);border:none;color:#0F766E;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;",t.style.paddingLeft="48px",e.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',e.onclick=function(t){t.stopPropagation(),"function"==typeof window.tdOpenVisualSearch&&window.tdOpenVisualSearch()},t.parentNode.appendChild(e)}})),"function"==typeof window.openProductModal&&!window.__tdV92TasteHooked){window.__tdV92TasteHooked=!0;var e=window.openProductModal;window.openProductModal=function(n){try{var o=window.state&&Array.isArray(window.state.products)?window.state.products.find((function(t){return String(t.id)===String(n)})):null;o&&o.category&&function(e){if(e&&"الكل"!==e){var n=function(){try{return JSON.parse(localStorage.getItem(t)||"{}")}catch(t){return{}}}();n[e]=(Number(n[e])||0)+1;try{localStorage.setItem(t,JSON.stringify(n))}catch(t){}}}(o.category)}catch(t){}return e.apply(this,arguments)}}if("function"==typeof window.tdHandlePromoBarClick&&!window.__tdV92PromoHooked){window.__tdV92PromoHooked=!0;var n=window.tdHandlePromoBarClick;window.tdHandlePromoBarClick=function(){try{var t=window.state&&window.state.storeConfig||{},e=String(t.promoCouponCode||"").trim();e&&navigator.clipboard&&navigator.clipboard.writeText&&(navigator.clipboard.writeText(e).catch((function(){})),"function"==typeof showToast&&showToast("✓ تم نسخ كود الخصم: "+e))}catch(t){}return n.apply(this,arguments)}}}(),document.addEventListener("error",(function(t){var e=t.target;e&&"IMG"===e.tagName&&e.closest&&e.closest(".pc-img-wrap, #modalGalleryWrap, .td-sim-card, .td-rv-card, .td-fs-card, .pc")&&(e.classList.add("td-img-hidden"),e.setAttribute("data-td-retry-src",e.currentSrc||e.src||""))}),!0),document.addEventListener("load",(function(t){var e=t.target;e&&"IMG"===e.tagName&&e.classList.contains("td-img-hidden")&&e.classList.remove("td-img-hidden")}),!0),window.addEventListener("online",(function(){document.querySelectorAll("img.td-img-hidden[data-td-retry-src]").forEach((function(t){var e=t.getAttribute("data-td-retry-src");e&&0!==e.indexOf("data:")&&(t.src=e)}))})),window.tdOpenLightbox=function(t){var e=document.getElementById("tdLightboxModal"),n=document.getElementById("tdLightboxImg"),o=document.getElementById("tdLightboxScroll");e&&n&&t&&(n.classList.remove("td-zoomed"),n.src=t,o&&(o.scrollTop=0,o.scrollLeft=0),e.classList.remove("hidden"),e.style.display="flex")},window.tdCloseLightbox=function(){var t=document.getElementById("tdLightboxModal");t&&(t.classList.add("hidden"),t.style.display="none")},window.tdToggleLightboxZoom=function(){var t=document.getElementById("tdLightboxImg"),e=document.getElementById("tdLightboxScroll");if(t){var n=t.classList.toggle("td-zoomed");e&&(e.style.alignItems=n?"flex-start":"center")}},window.__tdLegacyOpenVisualSearch=function(){var t=document.getElementById("tdVisualSearchModal");t&&(t.style.display="flex")},window.tdCloseVisualSearch=function(){var t=document.getElementById("tdVisualSearchModal");t&&(t.style.display="none")},document.addEventListener("DOMContentLoaded",(function(){var t=document.getElementById("tdHomeCamBtn"),e=document.getElementById("searchInput");t&&e&&(t.style.cssText="position:absolute;left:8px;top:50%;transform:translateY(-50%);z-index:4;width:30px;height:30px;border-radius:99px;background:rgba(15,118,110,0.09);border:none;color:#0F766E;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;",e.style.paddingLeft="44px");var n=null,o="",r=document.getElementById("tdVsFileInput");r&&(r.__tdOldOnchange=function(){var t=r.files&&r.files[0];if(t){n=t;var e=new FileReader;e.onload=function(t){!function(t,e){var n=new Image;n.onload=function(){var t=n.width,o=n.height;(t>720||o>720)&&(t>=o?(o=Math.round(720*o/t),t=720):(t=Math.round(720*t/o),o=720));var r=document.createElement("canvas");r.width=t,r.height=o,r.getContext("2d").drawImage(n,0,0,t,o),e(r.toDataURL("image/jpeg",.76))},n.onerror=function(){e(t)},n.src=t}(String(t&&t.target&&t.target.result||""),(function(t){o=t;var e=document.getElementById("tdVsPreviewWrap"),n=document.getElementById("tdVsPreviewImg");n&&(n.src=o),e&&(e.style.display="flex")}))},e.readAsDataURL(t)}});var a=document.getElementById("tdVsSendChatBtn");a&&(a.onclick=function(){if(o){var t=(document.getElementById("tdVsNote")&&document.getElementById("tdVsNote").value||"").trim(),e="طلب توفير / استفسار عن موديل بالصورة"+(t?"\n "+t:""),n={id:"m_"+Date.now(),sender:"customer",text:e,image:o,time:(new Date).toLocaleTimeString("ar-SY",{hour:"2-digit",minute:"2-digit"})};window.state&&Array.isArray(window.state.messages)&&(window.state.messages.push(n),"function"==typeof pushMessageToCloud&&pushMessageToCloud(n),"function"==typeof saveState&&saveState(),"function"==typeof updateBadges&&updateBadges(),"function"==typeof renderMessages&&renderMessages()),window.tdCloseVisualSearch(),"function"==typeof switchTab&&switchTab("messages"),"function"==typeof showToast&&showToast("✓ تم إرسال الصورة للإدارة في الدردشة")}else"function"==typeof showToast&&showToast("اختر صورة أولاً")});var i=document.getElementById("tdVsSendWaBtn");i&&(i.onclick=async function(){var t=(document.getElementById("tdVsNote")&&document.getElementById("tdVsNote").value||"").trim(),e="مرحباً TrendAB، أود الاستفسار عن توفر هذا الموديل بالصورة"+(t?": "+t:"");if(n&&navigator.canShare&&navigator.canShare({files:[n]}))try{return window.tdCloseVisualSearch(),void await navigator.share({files:[n],title:"TrendAB",text:e})}catch(t){}var o=window.state&&window.state.whatsappNumber?String(window.state.whatsappNumber).replace(/\D/g,"").replace(/^09/,"9639"):"905352939405";window.tdCloseVisualSearch(),window.open("https://wa.me/"+o+"?text="+encodeURIComponent(e),"_blank")})})),function(){var t=window.__esc||function(t){return String(null==t?"":t).replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))};function e(){var t=document.getElementById("tdUniCartBadge");if(t){var e=(window.state&&Array.isArray(window.state.cart)?window.state.cart:[]).reduce((function(t,e){return t+Number(e.qty||1)}),0);t.textContent=String(e),t.style.display=e>0?"flex":"none"}}if("function"==typeof window.openProductModal&&!window.__tdV97ProdHook){window.__tdV97ProdHook=!0;var n=window.openProductModal;window.openProductModal=function(){var t=n.apply(this,arguments);try{!function(){var t=document.getElementById("productModal");if(t){var e=t.firstElementChild;if(e){t.querySelectorAll(".td-hide-old-topbar").forEach((function(t){t.style.display="none"}));var n=document.getElementById("closeModalBtn");n&&(n.style.display="none",n.parentNode&&n.parentNode!==e&&(n.parentNode.style.display="none"));var o=document.getElementById("modalShareBtn");o&&(o.style.display="none");var r=document.getElementById("tdModalTopCartBtn");r&&(r.style.display="none");var a=document.getElementById("tdProdTopHeader");if(!a){function i(t){if(t){var n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r=e.scrollTop+(o.top-n.top)-56;e.scrollTo({top:Math.max(0,r),behavior:"smooth"})}}(a=document.createElement("div")).id="tdProdTopHeader",a.innerHTML='<button type="button" id="tdUniCloseBtn" aria-label="رجوع" style="width:34px;height:34px;border-radius:99px;background:rgba(148,163,184,0.14);border:none;font-size:17px;font-weight:900;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;">✕</button><div class="td-hdr-tabs"><button type="button" class="on" data-ujump="top">المنتج</button><button type="button" data-ujump="reviews">التقييمات</button><button type="button" data-ujump="similar">قد يعجبك</button></div><div style="display:flex;align-items:center;gap:6px;flex-shrink:0;"><button type="button" id="tdUniCartBtn" aria-label="السلة" style="position:relative;width:34px;height:34px;border-radius:99px;background:rgba(148,163,184,0.14);border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg><span id="tdUniCartBadge" style="display:none;position:absolute;top:-3px;right:-3px;min-width:16px;height:16px;padding:0 4px;border-radius:99px;background:#DC2626;color:#fff;font-size:10px;font-weight:900;align-items:center;justify-content:center;">0</span></button><button type="button" id="tdUniShareBtn" aria-label="مشاركة" style="width:34px;height:34px;border-radius:99px;background:rgba(148,163,184,0.14);border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg></button></div>',e.insertBefore(a,e.firstChild),document.getElementById("tdUniCloseBtn").onclick=function(){var t=document.getElementById("closeModalBtn");t?t.click():"function"==typeof window.closeProductModal&&window.closeProductModal()},document.getElementById("tdUniCartBtn").onclick=function(){"function"==typeof window.closeProductModal&&window.closeProductModal(),"function"==typeof switchTab&&switchTab("cart")},document.getElementById("tdUniShareBtn").onclick=function(){var t=document.getElementById("modalShareBtn");t&&"function"==typeof t.onclick?t.onclick():t&&t.click()},a.querySelectorAll("[data-ujump]").forEach((function(t){t.onclick=function(){a.querySelectorAll("[data-ujump]").forEach((function(e){e.classList.toggle("on",e===t)}));var n=t.getAttribute("data-ujump");"top"===n?e.scrollTo({top:0,behavior:"smooth"}):"reviews"===n?i(document.getElementById("tdReviewsBox")):"similar"===n&&i(document.getElementById("tdModalSimilarSection"))}})),e.__tdScrollTabSync||(e.__tdScrollTabSync=!0,e.addEventListener("scroll",(function(){var t=e.scrollTop,n=e.getBoundingClientRect(),o=document.getElementById("tdReviewsBox"),r=document.getElementById("tdModalSimilarSection"),i="top",d=e.scrollTop+e.clientHeight>=e.scrollHeight-36;r&&"none"!==r.style.display&&(d||r.getBoundingClientRect().top-n.top<=180)?i="similar":o&&"none"!==o.style.display&&o.getBoundingClientRect().top-n.top<=180?i="reviews":t<100&&(i="top"),a.querySelectorAll("[data-ujump]").forEach((function(t){t.classList.toggle("on",t.getAttribute("data-ujump")===i)}))}),{passive:!0}))}a.querySelectorAll("[data-ujump]").forEach((function(t){t.classList.toggle("on","top"===t.getAttribute("data-ujump"))})),e.scrollTop=0}}}(),e()}catch(t){}return t}}if("function"==typeof window.updateBadges&&!window.__tdV97BadgeHook){window.__tdV97BadgeHook=!0;var o=window.updateBadges;window.updateBadges=function(){var t=o.apply(this,arguments);return e(),t}}!function(){var t=document.getElementById("tdLightboxModal"),e=document.getElementById("tdLightboxImg");if(t&&e){var n=1,o=0,r=0,a=0,i=1,d=0,s=0,c=!1,l=0;window.tdToggleLightboxZoom=function(){n>1.05?(n=1,o=0,r=0):(n=2.2,o=0,r=0),p(!0)};var u=window.tdOpenLightbox;window.tdOpenLightbox=function(t){return n=1,o=0,r=0,p(!1),u?u(t):null},t.addEventListener("touchstart",(function(t){if(t.target===e)if(2===t.touches.length){c=!1;var u=t.touches[0].clientX-t.touches[1].clientX,p=t.touches[0].clientY-t.touches[1].clientY;a=Math.hypot(u,p)||1,i=n}else if(1===t.touches.length){var f=Date.now();if(f-l<260)return window.tdToggleLightboxZoom(),void(l=0);l=f,n>1.05&&(c=!0,d=t.touches[0].clientX-o,s=t.touches[0].clientY-r)}}),{passive:!0}),t.addEventListener("touchmove",(function(t){if(t.target===e)if(2===t.touches.length){t.cancelable&&t.preventDefault();var l=t.touches[0].clientX-t.touches[1].clientX,u=t.touches[0].clientY-t.touches[1].clientY,f=Math.hypot(l,u)||1;(n=Math.max(1,Math.min(3.5,i*(f/a))))<=1.02&&(o=0,r=0),p(!1)}else 1===t.touches.length&&c&&n>1.05&&(t.cancelable&&t.preventDefault(),o=t.touches[0].clientX-d,r=t.touches[0].clientY-s,p(!1))}),{passive:!1}),t.addEventListener("touchend",(function(){c=!1}),{passive:!0})}function p(t){e.style.transition=t?"transform .2s ease":"none",e.style.transform="translate3d("+o+"px,"+r+"px,0) scale("+n+")"}}();var r="td_vs_history_v1",a="",i="",d=[],s=0,c=[],l="best",u=0;function p(){try{return JSON.parse(localStorage.getItem(r)||"[]")}catch(t){return[]}}function f(){var t=document.getElementById("tdVsHistoryWrap"),e=document.getElementById("tdVsHistoryRow");if(t&&e){var n=p();n.length?(t.style.display="flex",e.innerHTML=n.map((function(t,e){return'<button type="button" data-vs-hist="'+e+'" style="width:52px;height:52px;border-radius:12px;overflow:hidden;border:1.5px solid rgba(255,255,255,0.22);flex-shrink:0;padding:0;background:#1f2937;cursor:pointer;"><img src="'+t+'" alt="" style="width:100%;height:100%;object-fit:cover;display:block;" /></button>'})).join("")):t.style.display="none"}}function m(){var t=document.getElementById("tdVsFileInput");t&&(t.value="")}function g(t,e,n){var o=new Image;o.onload=function(){var t=o.width,r=o.height;(t>e||r>e)&&(t>=r?(r=Math.round(r*e/t),t=e):(t=Math.round(t*e/r),r=e));var a=document.createElement("canvas");a.width=t,a.height=r,a.getContext("2d").drawImage(o,0,0,t,r),n(a.toDataURL("image/jpeg",.78),o)},o.onerror=function(){n(t,null)},o.src=t}function h(t,e,n,o,r){var a=36,i=document.createElement("canvas");i.width=a,i.height=a;var d=i.getContext("2d"),s=t.width||36,c=t.height||36,l=Math.max(0,Math.round(s*e)),u=Math.max(0,Math.round(c*n)),p=Math.max(8,Math.min(s-l,Math.round(s*o))),f=Math.max(8,Math.min(c-u,Math.round(c*r)));d.drawImage(t,l,u,p,f,0,0,a,a);for(var m=d.getImageData(0,0,a,a).data,g=new Array(48),h=new Array(16),w=0;w<48;w++)g[w]=0;for(var y=0;y<16;y++)h[y]=0;for(var b=new Array(36),v=new Array(36),x=0;x<36;x++)b[x]=0,v[x]=0;for(var S=new Array(24),C=0;C<24;C++)S[C]=0;for(var _=0,A=new Float32Array(a*a),k=0;k<a;k++)for(var E=Math.min(3,Math.floor(k/9)),B=Math.min(5,Math.floor(k/6)),I=0;I<a;I++){var M=Math.min(3,Math.floor(I/9)),T=Math.min(5,Math.floor(I/6)),L=4*(k*a+I),N=m[L],P=m[L+1],D=m[L+2],O=(.299*N+.587*P+.114*D)/255;A[k*a+I]=O;var U=4*E+M;g[3*U]+=N,g[3*U+1]+=P,g[3*U+2]+=D,h[U]++;var $=6*B+T;if(b[$]+=O,v[$]++,!(N>240&&P>240&&D>240||N<16&&P<16&&D<16)){_++;var j=Math.max(N,P,D),R=j-Math.min(N,P,D);if(R<20||(j>0?R/j:0)<.14)S[18+Math.min(5,Math.floor(6*O))]++;else{var H=0;H=(60*(H=j===N?(P-D)/R%6:j===P?(D-N)/R+2:(N-P)/R+4)+360)%360,S[Math.min(17,Math.floor(H/20))]++}}}for(var F=new Array(36),z=0;z<36;z++)F[z]=0;for(var q=1;q<35;q++)for(var V=Math.min(5,Math.floor(q/6)),G=1;G<35;G++){var W=Math.min(5,Math.floor(G/6)),J=q*a+G,Q=Math.abs(A[J+1]-A[J-1]),Y=Math.abs(A[J+a]-A[J-a]);F[6*V+W]+=Q+Y}for(var X=0;X<16;X++){var Z=h[X]||1;g[3*X]/=255*Z,g[3*X+1]/=255*Z,g[3*X+2]/=255*Z}for(var K=0;K<36;K++){var tt=v[K]||1;b[K]/=tt,F[K]=Math.min(1,F[K]/(.7*tt))}if(_>0)for(var et=0;et<24;et++)S[et]/=_;return{grid:g,hist:S,lum:b,edge:F}}function w(t,e){if(!t||!e)return 999;for(var n=0,o=0;o<48;o++){var r=t.grid[o]-e.grid[o];n+=r*r}n=Math.sqrt(n/48);for(var a=0,i=0;i<24;i++)a+=Math.abs(t.hist[i]-e.hist[i]);a/=2;for(var d=0,s=0;s<36;s++){var c=t.lum[s]-e.lum[s],l=t.edge[s]-e.edge[s];d+=c*c*.55+l*l*.45}return.36*n+.42*a+.22*Math.sqrt(d/36)}function y(t,e){if(!t)return e(null);if(window.__tdImgSigCache[t])return e(window.__tdImgSigCache[t]);var n=!1,o=setTimeout((function(){n||(n=!0,e(null))}),2400);function r(r){n||(n=!0,clearTimeout(o),r&&(window.__tdImgSigCache[t]=r),e(r))}var a="https://wsrv.nl/?url="+encodeURIComponent(t.replace(/^https?:\/\//,""))+"&w=64&h=64&fit=contain&output=webp",i=new Image;i.crossOrigin="anonymous",i.onload=function(){try{r(h(i,.04,.04,.92,.92))}catch(t){r(null)}},i.onerror=function(){var e=new Image;e.crossOrigin="anonymous",e.onload=function(){try{r(h(e,.04,.04,.92,.92))}catch(t){r(null)}},e.onerror=function(){r(null)},e.src=t},i.src=a}function b(t){var e=[];function n(t){t&&"string"==typeof t&&-1===e.indexOf(t)&&e.push(t)}return n(t.image),Array.isArray(t.images)&&t.images.forEach(n),Array.isArray(t.colors)&&t.colors.forEach((function(t){t&&t.image&&n(t.image)})),e.slice(0,4)}function v(t,e,n){var o=new Array(e.length),r=0,a=0;!function i(){if(r>=e.length&&0===a)return o.sort((function(t,e){return t.dist-e.dist})),n(o);for(;a<6&&r<e.length;)!function(n){a++;var r=e[n],d=b(r);if(!d.length)return o[n]={prod:r,dist:.92,hasSig:!1,origIdx:n},a--,i();var s=d.length,c=.92,l=!1;d.forEach((function(e){y(e,(function(e){if(e&&t){l=!0;var d=w(t,e);d<c&&(c=d)}0==--s&&(o[n]={prod:r,dist:c,hasSig:l,origIdx:n},a--,i())}))}))}(r++)}()}function x(){var e=document.getElementById("tdVsRegionsRow");e&&(e.innerHTML=d.map((function(e,n){return'<button type="button" data-vs-reg="'+n+'" class="td-vs-region-btn'+(n===s?" on":"")+'" title="'+t(e.label)+'"><img src="'+e.thumb+'" alt="'+t(e.label)+'" /></button>'})).join(""))}function S(){var e=document.getElementById("tdVsPageBody");if(e)if(c.length){var n=c.slice();"price_asc"===l?n.sort((function(t,e){return ("function"==typeof getDiscountedUsd?getDiscountedUsd(t.prod):Number(t.prod.priceUsd||0)*(1-Number(t.prod.discount||0)/100))-("function"==typeof getDiscountedUsd?getDiscountedUsd(e.prod):Number(e.prod.priceUsd||0)*(1-Number(e.prod.discount||0)/100))})):"price_desc"===l?n.sort((function(t,e){var n=("function"==typeof getDiscountedUsd?getDiscountedUsd(t.prod):Number(t.prod.priceUsd||0)*(1-Number(t.prod.discount||0)/100));return ("function"==typeof getDiscountedUsd?getDiscountedUsd(e.prod):Number(e.prod.priceUsd||0)*(1-Number(e.prod.discount||0)/100))-n})):"new"===l&&n.sort((function(t,e){return t.origIdx-e.origIdx}));var o=n.slice(0,16),r=c[0]?c[0].dist:1,a=[];try{a=JSON.parse(localStorage.getItem("bushra_wishlist_v1")||"[]")}catch(t){}var i=new Set([].concat(Array.isArray(a)?a:[],window.state&&Array.isArray(window.state.wishlist)?window.state.wishlist:[]).map(String)),d="best"===l&&r>.33?'<div style="margin-bottom:10px;padding:10px 12px;border-radius:14px;background:#fffbeb;border:1px solid #fde68a;color:#92400e;font-size:11.5px;font-weight:800;">لم نجد تطابقاً قريباً في المتجر حالياً — إليك أقرب الموديلات، أو اضغط «طلب توفير الموديل» وسنوفّره لك!</div>':"";e.innerHTML=d+'<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding-bottom:68px;">'+o.map((function(e,n){var o=e.prod,a=o.image||Array.isArray(o.images)&&o.images[0]||"",d=Number(o.discount||0),s="function"==typeof getDiscountedUsd?getDiscountedUsd(o):Number(o.priceUsd||0)*(1-d/100),c="function"==typeof formatPrice?formatPrice(s,o):"$"+s.toFixed(0),u="best"===l&&e.hasSig&&(0===n||e.dist<=r+.04)&&e.dist<.28,p=i.has(String(o.id)),f=u?'<span style="position:absolute;top:7px;right:7px;background:#0F766E;color:#fff;font-size:10px;font-weight:900;padding:2px 7px;border-radius:99px;z-index:2;box-shadow:0 2px 6px rgba(0,0,0,0.2);">أفضل تطابق</span>':"",m='<button type="button" data-vs-wish="'+t(o.id)+'" aria-label="المفضلة" style="position:absolute;top:7px;left:7px;width:28px;height:28px;border-radius:99px;background:rgba(15,23,42,0.45);border:none;color:'+(p?"#f43f5e":"#fff")+';display:flex;align-items:center;justify-content:center;z-index:2;cursor:pointer;font-size:14px;">'+window.tdHeartSvg(p)+"</button>";return'<div class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right relative" style="box-shadow:0 2px 8px rgba(0,0,0,0.04);"><div data-vsp-pid="'+t(o.id)+'" class="pc-img-wrap" style="height:175px;position:relative;cursor:pointer;">'+f+m+'<img src="'+t(window.__safeUrl(a))+'" alt="'+t(o.name)+'" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;" /></div><div data-vsp-pid="'+t(o.id)+'" style="padding:8px 9px;cursor:pointer;"><div class="text-xs font-extrabold truncate">'+t(o.name)+'</div><div class="td-price-main mt-0.5">'+t(c)+"</div>"+(u?'<div style="font-size:10px;font-weight:800;color:#b45309;margin-top:2px;">الأقرب لصورتك</div>':"")+"</div></div>"})).join("")+"</div>"}else e.innerHTML='<div class="text-center py-12 text-xs font-bold text-stone-400">لا توجد منتجات متاحة حالياً — اضغط «طلب توفير الموديل» لإرسال الصورة للإدارة.</div>'}function C(t){var e=++u,n=document.getElementById("tdVisualSearchPage"),o=document.getElementById("tdVsPageBody"),f=document.getElementById("tdVsRegionsRow");n&&o&&(window.tdCloseVisualSearch(),n.classList.add("open"),l="best",document.querySelectorAll("#tdVsSortBar [data-vs-sort]").forEach((function(t){t.classList.toggle("on","best"===t.getAttribute("data-vs-sort"))})),f&&(f.innerHTML=""),o.innerHTML='<div style="position:relative;min-height:74vh;border-radius:18px;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#0f172a;"><img src="'+t+'" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.32;filter:blur(3px);" /><div style="position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:14px;padding:24px;text-align:center;"><div style="display:flex;align-items:center;gap:8px;"><span style="width:12px;height:12px;border-radius:99px;background:#f59e0b;animation:tdScanPulse 0.9s ease-in-out infinite;"></span><span style="width:12px;height:12px;border-radius:99px;background:#ef4444;animation:tdScanPulse 0.9s ease-in-out 0.35s infinite;"></span></div><div style="font-size:13px;font-weight:900;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,0.5);">جارٍ تحليل الصورة ومطابقتها مع منتجات TrendAB...</div><button type="button" data-td-click="closeVsPage" style="margin-top:16px;width:44px;height:44px;border-radius:99px;border:1.5px solid rgba(255,255,255,0.65);background:rgba(0,0,0,0.35);color:#fff;font-size:18px;font-weight:900;cursor:pointer;">✕</button></div></div>',g(t,720,(function(n,l){if(e===u)if(i=a=n||t,l){var f=Date.now(),m=function(t){var e=t.width,n=t.height,o=n>1.38*e,r=function(t){var e=64,n=document.createElement("canvas");n.width=e,n.height=e;var o=n.getContext("2d");o.drawImage(t,0,0,e,e);for(var r=o.getImageData(0,0,e,e).data,a=[],i=[],d=0;d<e;d++){for(var s=255,c=0,l=0,u=2;u<62;u++){var p=4*(d*e+u),f=(r[p]+r[p+1]+r[p+2])/3;f<s&&(s=f),f>c&&(c=f),f>26&&f<232&&l++}a.push(c-s>32&&l>=10)}for(var m=0;m<e;m++){for(var g=255,h=0,w=0,y=4;y<60;y++){var b=4*(y*e+m),v=(r[b]+r[b+1]+r[b+2])/3;v<g&&(g=v),v>h&&(h=v),v>26&&v<232&&w++}i.push(h-g>30&&w>=10)}for(var x=0,S=63,C=0,_=63;x<52&&!a[x];)x++;for(;S>x+12&&!a[S];)S--;for(;C<52&&!i[C];)C++;for(;_>C+12&&!i[_];)_--;return{rx:Math.max(.03,C/e),rw:Math.max(.35,Math.min(.94,(_-C+1)/e)),ry:Math.max(.03,x/e),rh:Math.max(.28,Math.min(.94,(S-x+1)/e))}}(t),a=[];if(o){var i=Math.min(.56,.72*r.rh),d=Math.max(.06,r.ry);a.push({label:"المنتج",rx:.06,ry:d,rw:.88,rh:i}),a.push({label:"اليمين",rx:.46,ry:d+.02,rw:.48,rh:.92*i}),a.push({label:"اليسار",rx:.06,ry:d+.02,rw:.48,rh:.92*i}),a.push({label:"الوسط",rx:.16,ry:d+.1*i,rw:.68,rh:.8*i})}else a.push({label:"المنتج",rx:.05,ry:r.ry,rw:.9,rh:r.rh}),a.push({label:"اليمين",rx:.45,ry:r.ry+.02,rw:.5,rh:.94*r.rh}),a.push({label:"اليسار",rx:.05,ry:r.ry+.02,rw:.5,rh:.94*r.rh}),a.push({label:"الوسط",rx:.18,ry:r.ry+.1*r.rh,rw:.64,rh:.8*r.rh});return{isScreenshot:o,regions:a.map((function(o){var r=document.createElement("canvas");r.width=96,r.height=96;var a=Math.round(e*o.rx),i=Math.round(n*o.ry),d=Math.max(12,Math.round(e*o.rw)),s=Math.max(12,Math.round(n*o.rh));return r.getContext("2d").drawImage(t,a,i,d,s,0,0,96,96),{label:o.label,thumb:r.toDataURL("image/jpeg",.8),sig:h(t,o.rx,o.ry,o.rw,o.rh)}}))}}(l);if(d=m.regions,s=0,x(),d[0]&&function(t){if(t){var e=p().filter((function(e){return e!==t}));e.unshift(t);try{localStorage.setItem(r,JSON.stringify(e.slice(0,6)))}catch(t){}}}(d[0].thumb),m.isScreenshot){var g=document.getElementById("tdVsScreenshotToast");g&&(g.style.display="block",setTimeout((function(){g.style.display="none"}),2600))}var w=window.state&&Array.isArray(window.state.products)?window.state.products.slice():[];v(d[0]?d[0].sig:null,w,(function(t){if(e===u){var n=Date.now()-f,o=Math.max(0,680-n);setTimeout((function(){e===u&&(c=t,S())}),o)}}))}else o.innerHTML='<div class="text-center py-12 text-xs font-bold text-stone-400">تعذر قراءة الصورة — جرّب صورة أخرى.</div>'})))}window.__tdLegacyOpenVisualSearch=function(){m(),f();var t=document.getElementById("tdVisualSearchModal");t&&(t.classList.remove("hidden"),t.style.display="flex")},window.tdCloseVisualSearch=function(){var t=document.getElementById("tdVisualSearchModal");t&&(t.classList.add("hidden"),t.style.display="none"),m()},window.tdCloseVsPage=function(){u++;var t=document.getElementById("tdVisualSearchPage");t&&t.classList.remove("open"),m()},window.__tdImgSigCache=window.__tdImgSigCache||{},document.addEventListener("DOMContentLoaded",(function(){var t,e=document.getElementById("tdHomeCamBtn"),n=document.getElementById("searchInput");e&&n&&(e.style.cssText="position:absolute;left:14px;top:50%;transform:translateY(-50%);z-index:4;width:28px;height:28px;border-radius:99px;background:rgba(15,118,110,0.08);border:none;color:#0F766E;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;",n.style.paddingLeft="48px"),(t=document.getElementById("tdVsFileInput"))&&t.addEventListener("change",(function(){var e=t.files&&t.files[0];if(e){var n=new FileReader;n.onload=function(t){var e=String(t&&t.target&&t.target.result||"");e&&C(e)},n.readAsDataURL(e)}}));var o=document.getElementById("tdVsHistoryRow");o&&o.addEventListener("click",(function(t){var e=t.target&&t.target.closest?t.target.closest("[data-vs-hist]"):null;if(e){var n=p()[Number(e.getAttribute("data-vs-hist"))];n&&C(n)}}));var u=document.getElementById("tdVsClearHistBtn");u&&(u.onclick=function(){try{localStorage.removeItem(r)}catch(t){}f()});var m=document.getElementById("tdVsRegionsRow");m&&m.addEventListener("click",(function(t){var e=t.target&&t.target.closest?t.target.closest("[data-vs-reg]"):null;if(e){var n=Number(e.getAttribute("data-vs-reg"));if(d[n]){s=n,x();var o=window.state&&Array.isArray(window.state.products)?window.state.products.slice():[];v(d[n].sig,o,(function(t){c=t,S()}))}}}));var h=document.getElementById("tdVsSortBar");h&&h.addEventListener("click",(function(t){var e=t.target&&t.target.closest?t.target.closest("[data-vs-sort]"):null;e&&(l=e.getAttribute("data-vs-sort")||"best",h.querySelectorAll("[data-vs-sort]").forEach((function(t){t.classList.toggle("on",t===e)})),S())}));var w=document.getElementById("tdVsPageBody");w&&w.addEventListener("click",(function(t){var e=t.target&&t.target.closest?t.target.closest("[data-vs-wish]"):null;if(e){t.stopPropagation();var n=e.getAttribute("data-vs-wish");if(window.state&&Array.isArray(window.state.wishlist)){var o=window.state.wishlist.indexOf(n);-1===o?window.state.wishlist.push(n):window.state.wishlist.splice(o,1),"function"==typeof saveState&&saveState(),"function"==typeof updateBadges&&updateBadges(),S()}}else{var r=t.target&&t.target.closest?t.target.closest("[data-vsp-pid]"):null;r&&"function"==typeof window.openProductModal&&(window.tdCloseVsPage(),window.openProductModal(r.getAttribute("data-vsp-pid")))}}));var y=document.getElementById("tdVsPageAskAdmin");y&&(y.onclick=function(){var t=d[s]&&d[s].thumb||a||i;t?g(a||t,720,(function(t){var e={id:"m_"+Date.now(),sender:"customer",text:"طلب توفير / استفسار عن موديل بالصورة",image:t,time:(new Date).toLocaleTimeString("ar-SY",{hour:"2-digit",minute:"2-digit"})};window.state&&Array.isArray(window.state.messages)&&(window.state.messages.push(e),"function"==typeof pushMessageToCloud&&pushMessageToCloud(e),"function"==typeof saveState&&saveState(),"function"==typeof updateBadges&&updateBadges(),"function"==typeof renderMessages&&renderMessages()),window.tdCloseVsPage(),"function"==typeof switchTab&&switchTab("messages"),"function"==typeof showToast&&showToast("✓ تم إرسال الصورة للإدارة في الدردشة")})):"function"==typeof showToast&&showToast("اختر صورة أولاً")})}))}(),function(){var t=window.__esc||function(t){return String(null==t?"":t).replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))};if("function"==typeof window.renderCart&&!window.__tdV101CartHooked){window.__tdV101CartHooked=!0;var e=window.renderCart;window.renderCart=function(){var n=e.apply(this,arguments);try{!function(){var e=document.getElementById("cartItemsContainer");if(e&&window.state&&Array.isArray(window.state.cart)){var n=window.state.cart;if(n.length){n.forEach((function(t){"boolean"!=typeof t.selected&&(t.selected=!0),t.size&&/\s*•\s*شكل\s*\d+/.test(t.size)&&(t.size=String(t.size).replace(/\s*•\s*شكل\s*\d+/g,"").trim()),t.color&&/^شكل\s*\d+$/.test(String(t.color).trim())&&(t.color="")}));var o=n.filter((function(t){return!1!==t.selected})),r=o.length===n.length;if("function"==typeof tdFormatCartTotals){var a=tdFormatCartTotals(o,0),i=document.getElementById("cartTotalPrimary"),d=document.getElementById("cartTotalSecondary");i&&(i.textContent=o.length?a.primary:"—"),d&&(d.textContent="");try{var _cq=o.reduce(function(acc,it){return acc+Math.max(1,Number(it.qty||1))},0);var _cb=document.getElementById("modalCartBadge");if(_cb)_cb.textContent=String(_cq);var _nb=document.getElementById("bottomCartBadge");if(_nb)_nb.textContent=String(_cq);}catch(_e){};var s=document.getElementById("checkoutCard");if(s){var c=document.getElementById("tdZeroSelHint");o.length?c&&(c.style.display="none"):(c||((c=document.createElement("div")).id="tdZeroSelHint",c.style.cssText="background:#fffbeb;border:1px solid #fde68a;color:#92400e;border-radius:12px;padding:8px 12px;font-size:12px;font-weight:800;text-align:center;margin-bottom:10px;",c.textContent="يرجى تحديد منتج واحد على الأقل من السلة لإكمال الطلب",s.insertBefore(c,s.firstChild)),c.style.display="block")}}var l=document.createElement("div");l.id="tdCartSelBar",l.className="td-cart-selbar",l.style.cssText="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-radius:14px;background:#fff;border:1px solid rgba(28,25,23,0.08);margin-bottom:8px;",l.innerHTML='<button type="button" id="tdCartSelectAll" style="display:flex;align-items:center;gap:8px;background:none;border:none;cursor:pointer;font-size:12px;font-weight:900;"><span class="td-cart-chk '+(r?"on":"")+'">'+(r?"✓":"")+"</span><span>تحديد الكل ("+o.length+"/"+n.length+')</span></button><span style="font-size:11px;font-weight:800;color:#0F766E;">'+(function(){var _l=n.some(function(x){return !tdIsGlobalCartItem(x);}),_g=n.some(function(x){return tdIsGlobalCartItem(x);});return _l&&_g?"محلي (3–5 أيام عمل) + عالمي بالطلب":_g?"شحن دولي بالطلب (مدة أطول)":"للمحلي: 3–5 أيام";})()+'</span>';var u=n.map((function(e){var n="function"==typeof getDisplayPrice?getDisplayPrice(Number(e.priceUsd||0)*Number(e.qty||1),tdIsGlobalCartItem(e)):{primary:"$"+e.priceUsd,secondary:""},o=!1!==e.selected;return'<div class="bg-white border border-stone-200 rounded-2xl p-3 flex items-center gap-2.5 shadow-sm" style="margin-bottom:8px;"><button type="button" data-cart-chk="'+t(e.id)+'" class="td-cart-chk '+(o?"on":"")+'" aria-label="تحديد">'+(o?"✓":"")+'</button><img data-cart-open="'+t(e.productId)+'" src="'+t("function"==typeof window.tdResolveCartItemImage?window.tdResolveCartItemImage(e):e.image)+'" alt="'+t(e.name)+'" class="w-16 h-16 rounded-xl object-cover bg-stone-100 shrink-0 cursor-pointer" /><div class="flex-1 min-w-0"><h4 data-cart-open="'+t(e.productId)+'" class="text-xs font-extrabold text-stone-900 truncate cursor-pointer">'+t(e.name)+'</h4>'+(String(e.size||"").trim()&&"قياس قياسي"!==String(e.size||"").trim()&&!("M"===String(e.size||"").trim()&&/ساعة|ساعات|سماعة|سماعات|إلكترون|الكترون|watch|smartwatch|blackview|zeblaze|earbud|airpod/i.test(String(e.name||"")))?'<p class="text-[11px] text-stone-500 mt-0.5 td-cart-size-row">المقاس: <span class="font-bold text-stone-700">'+t(String(e.size).trim())+'</span></p>':"")+'<p class="td-price-main mt-0.5">'+t(n.primary)+'</p></div><div class="flex flex-col items-end gap-1.5"><button type="button" data-cart-del="'+t(e.id)+'" class="td-cart-del-btn" aria-label="حذف"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg></button><div class="flex items-center gap-1 bg-stone-100 rounded-full px-1.5 py-0.5"><button type="button" data-dec="'+t(e.id)+'" class="w-6 h-6 rounded-full font-black text-stone-700">-</button><span class="text-xs font-extrabold w-4 text-center">'+Number(e.qty||1)+'</span><button type="button" data-inc="'+t(e.id)+'" class="w-6 h-6 rounded-full font-black text-stone-700">+</button></div></div></div>'})).join("");e.innerHTML="",e.appendChild(l);var p=document.createElement("div");p.innerHTML=u,e.appendChild(p),l.querySelector("#tdCartSelectAll").onclick=function(){var t=!r;n.forEach((function(e){e.selected=t})),"function"==typeof saveState&&saveState(),"function"==typeof updateBadges&&updateBadges(),"function"==typeof window.renderCart&&window.renderCart()},p.querySelectorAll("[data-cart-chk]").forEach((function(t){t.onclick=function(){var e=n.find((function(e){return String(e.id)===String(t.getAttribute("data-cart-chk"))}));e&&(e.selected=!(!1!==e.selected)),"function"==typeof saveState&&saveState(),"function"==typeof updateBadges&&updateBadges(),"function"==typeof window.renderCart&&window.renderCart()}})),p.querySelectorAll("[data-cart-del]").forEach((function(t){t.onclick=function(){var e=n.findIndex((function(e){return String(e.id)===String(t.getAttribute("data-cart-del"))}));e>-1&&n.splice(e,1),"function"==typeof saveState&&saveState(),"function"==typeof updateBadges&&updateBadges(),"function"==typeof window.renderCart&&window.renderCart()}})),p.querySelectorAll("[data-inc]").forEach((function(t){t.onclick=function(){var e=n.find((function(e){return String(e.id)===String(t.getAttribute("data-inc"))}));e&&(e.qty=Number(e.qty||1)+1),"function"==typeof saveState&&saveState(),"function"==typeof updateBadges&&updateBadges(),"function"==typeof window.renderCart&&window.renderCart()}})),p.querySelectorAll("[data-dec]").forEach((function(t){t.onclick=function(){var e=n.findIndex((function(e){return String(e.id)===String(t.getAttribute("data-dec"))}));e>-1&&(n[e].qty>1?n[e].qty-=1:n.splice(e,1)),"function"==typeof saveState&&saveState(),"function"==typeof updateBadges&&updateBadges(),"function"==typeof window.renderCart&&window.renderCart()}})),p.querySelectorAll("[data-cart-open]").forEach((function(t){t.onclick=function(){"function"==typeof window.openProductModal&&window.openProductModal(t.getAttribute("data-cart-open"))}}))}var f=document.getElementById("checkoutCard");f&&(f.style.display=n.length?"":"none");var m=document.getElementById("tab-cart")||e.parentNode,g=document.getElementById("tdCartRecsSection");g&&g.parentNode&&g.parentNode.removeChild(g);var h=window.state&&Array.isArray(window.state.products)?window.state.products:[];if(h.length&&m){var w=new Set(n.map((function(t){return String(t.productId)}))),y=h.filter((function(t){return!w.has(String(t.id))})).slice(0,6);if(y.length){var b=document.createElement("div");b.id="tdCartRecsSection",b.style.marginTop="16px",b.innerHTML='<div class="td-crec-head"><span class="td-crec-head-ico" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg></span><span>أصناف ربما تعجبك أيضاً</span></div><div class="td-crec-list">'+y.map((function(e){var n=e.image||Array.isArray(e.images)&&e.images[0]||"",o=Number(e.discount||0),r="function"==typeof getDiscountedUsd?getDiscountedUsd(e):Number(e.priceUsd||0)*(1-o/100),a="function"==typeof getDisplayPrice?getDisplayPrice(r,e):{primary:"function"==typeof formatPrice?formatPrice(r,e):"$"+r.toFixed(0),secondary:""};return'<button type="button" data-crec-pid="'+t(e.id)+'" class="td-crec-row"><div class="td-crec-thumb"><img src="'+t(window.tdThumbUrl(n,400))+'" alt="'+t(e.name)+'" loading="lazy" /></div><div class="td-crec-body"><div class="td-crec-title">'+t(e.name)+'</div><div class="td-crec-meta"><span class="td-crec-cost">'+t(a.primary)+'</span><span class="td-crec-go" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg></span></div></div></button>'})).join("")+"</div>",b.addEventListener("click",(function(t){var e=t.target&&t.target.closest?t.target.closest("[data-crec-pid]"):null;e&&"function"==typeof window.openProductModal&&window.openProductModal(e.getAttribute("data-crec-pid"))})),m.appendChild(b)}}}}()}catch(t){}return n}}}(),function(){function t(){var e=document.getElementById("tdCartStickyBar"),n=document.getElementById("tab-cart"),o=n&&n.classList.contains("active"),r=document.getElementById("trendabCheckoutStep2"),a=r&&!r.classList.contains("hidden"),i=window.state&&Array.isArray(window.state.cart)?window.state.cart:[];if(o){var d=document.getElementById("tdMiniCartToast");d&&d.classList.remove("show")}if(window.__tdSyncStickyCartBar=t,o&&i.length&&!a){e||((e=document.createElement("div")).id="tdCartStickyBar",e.innerHTML='<button type="button" id="tdStickyCartAll" style="display:flex;align-items:center;gap:6px;background:none;border:none;cursor:pointer;font-size:12px;font-weight:900;"><span id="tdStickyChk" class="td-cart-chk on">✓</span><span>الكل</span></button><div style="flex:1;text-align:center;font-size:13px;font-weight:900;" id="tdStickyTotal">0 ل.س</div><button type="button" id="tdStickyGoCheckout" style="padding:9px 16px;border-radius:99px;background:#0F766E;color:#fff;border:none;font-size:12px;font-weight:900;cursor:pointer;">إكمال طلب (0)</button>',document.body.appendChild(e),e.querySelector("#tdStickyCartAll").onclick=function(){var t=document.getElementById("tdCartSelectAll");t&&t.click()},e.querySelector("#tdStickyGoCheckout").onclick=function(){if("function"==typeof window.tdOpenCheckoutPage)window.tdOpenCheckoutPage();else{var t=document.getElementById("checkoutCard");t&&t.scrollIntoView({behavior:"smooth",block:"center"})}});var s=i.filter((function(t){return!1!==t.selected})),c=s.length===i.length,l="function"==typeof window.tdFormatCartTotals?window.tdFormatCartTotals(s,0).primary:"$"+s.reduce((function(t,e){return t+Number(e.priceUsd||0)*Number(e.qty||1)}),0).toFixed(0),u=document.getElementById("tdStickyChk");u&&(u.classList.toggle("on",c),u.textContent=c?"✓":"");var p=document.getElementById("tdStickyTotal");p&&(p.textContent=l);var f=document.getElementById("tdStickyGoCheckout");f&&(f.textContent="إكمال طلب ("+s.length+")",f.style.opacity=s.length?"1":"0.5"),e.style.display="flex"}else e&&(e.style.display="none")}function e(){var t=document.getElementById("productsGrid"),e=window.state&&Array.isArray(window.state.products)?window.state.products:[],n=document.getElementById("tdSheinEmptyOffline");!1===navigator.onLine&&!e.length&&t?(n||((n=document.createElement("div")).id="tdSheinEmptyOffline",n.className="td-shein-loader",n.innerHTML='<div class="td-shein-brand-pulse">TRENDAB</div><div class="td-two-dots"><span></span><span></span></div><div style="font-size:12.5px;font-weight:800;color:#64748b;">تعذر الاتصال بالشبكة — يرجى المحاولة مجدداً</div><button type="button" data-td-click="reloadPage" style="padding:8px 20px;border-radius:99px;background:#0F766E;color:#fff;border:none;font-size:12px;font-weight:900;cursor:pointer;">تحديث</button>',t.parentNode.insertBefore(n,t)),n.style.display="flex"):n&&(n.style.display="none")}if("function"==typeof window.renderCart&&!window.__tdV110CartHook){window.__tdV110CartHook=!0;var n=window.renderCart;window.renderCart=function(){var e=n.apply(this,arguments);try{t()}catch(t){}return e}}if("function"==typeof window.switchTab&&!window.__tdV110TabHook){window.__tdV110TabHook=!0;var o=window.switchTab;window.switchTab=function(){var e=o.apply(this,arguments);try{t()}catch(t){}return e}}window.addEventListener("online",e),window.addEventListener("offline",e),document.addEventListener("DOMContentLoaded",(function(){t(),e()}))}();

/* === TrendAB v503: Smart Color Swatches (AliExpress thumbnail if image exists, real color dot if text-only) === */
(function () {
  var MAP = [
    ["أحمر خمري", "#7f1d1d"], ["خمري", "#7f1d1d"], ["عنابي", "#722f37"], ["مارون", "#722f37"], ["burgundy", "#7f1d1d"], ["maroon", "#722f37"],
    ["أسود", "#18181b"], ["اسود", "#18181b"], ["black", "#18181b"],
    ["أبيض", "#f8fafc"], ["ابيض", "#f8fafc"], ["سكري", "#f5f5dc"], ["white", "#f8fafc"],
    ["كحلي", "#1e3a8a"], ["navy", "#1e3a8a"],
    ["سماوي", "#38bdf8"], ["لبني", "#7dd3fc"], ["sky", "#38bdf8"],
    ["أزرق", "#2563eb"], ["ازرق", "#2563eb"], ["blue", "#2563eb"],
    ["تركواز", "#14b8a6"], ["فيروزي", "#14b8a6"], ["teal", "#0f766e"], ["turquoise", "#14b8a6"],
    ["زيتي", "#4d5d2b"], ["olive", "#556b2f"], ["كاكي", "#8f7e4f"], ["khaki", "#a89f78"],
    ["أخضر", "#16a34a"], ["اخضر", "#16a34a"], ["زمردي", "#059669"], ["green", "#16a34a"],
    ["أحمر", "#dc2626"], ["احمر", "#dc2626"], ["red", "#dc2626"],
    ["فوشيا", "#d946ef"], ["fuchsia", "#d946ef"],
    ["وردي", "#f472b6"], ["زهري", "#ec4899"], ["زهر", "#ec4899"], ["pink", "#f472b6"],
    ["موف", "#a855f7"], ["بنفسجي", "#7c3aed"], ["purple", "#7c3aed"], ["lavender", "#c4b5fd"],
    ["بيج", "#e5d3b3"], ["كريمي", "#f3e8d2"], ["نود", "#d8b4a0"], ["beige", "#e5d3b3"], ["cream", "#f3e8d2"],
    ["جملي", "#b07d4f"], ["عسلي", "#c68e4c"], ["camel", "#b07d4f"],
    ["بني", "#6b3f22"], ["شوكولات", "#4b2c20"], ["قهوة", "#5c3a21"], ["brown", "#6b3f22"],
    ["رمادي", "#6b7280"], ["رصاصي", "#6b7280"], ["سكني", "#6b7280"], ["gray", "#6b7280"], ["grey", "#6b7280"],
    ["فضي", "#cbd5e1"], ["silver", "#cbd5e1"],
    ["ذهبي", "#d97706"], ["gold", "#d97706"],
    ["خردلي", "#ca8a04"], ["كموني", "#b45309"], ["mustard", "#ca8a04"],
    ["أصفر", "#eab308"], ["اصفر", "#eab308"], ["yellow", "#eab308"],
    ["برتقالي", "#f97316"], ["مشمشي", "#fb923c"], ["orange", "#f97316"]
  ];
  window.tdColorHex = function (name) {
    var s = String(name || "").replace(/\([^)]*\)/g, " ").replace(/[أإآ]/g, "ا").trim().toLowerCase();
    for (var i = 0; i < MAP.length; i++) {
      if (s.indexOf(MAP[i][0]) !== -1) return MAP[i][1];
    }
    return "";
  };
  function decorateModalColors() {
    var box = document.getElementById("modalColors");
    if (!box) return;
    var btns = box.querySelectorAll("button");
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      if (b.dataset.tdSwDone === "1") continue;
      if (b.querySelector("img, .td-color-dot, span[style*='border-radius:9999px'], span[style*='border-radius:50%']")) { b.dataset.tdSwDone = "1"; continue; }
      var label = (b.getAttribute("data-color") || b.textContent || "").trim();
      var hex = window.tdColorHex(label);
      if (hex) {
        var dot = document.createElement("span");
        dot.className = "td-color-dot";
        dot.style.cssText = "display:inline-block;width:13px;height:13px;border-radius:9999px;margin-inline-end:6px;vertical-align:middle;flex-shrink:0;background:" + hex + ";border:1.5px solid rgba(120,113,108,0.45);box-shadow:inset 0 0 0 1px rgba(255,255,255,0.22);";
        b.style.display = "inline-flex";
        b.style.alignItems = "center";
        b.style.justifyContent = "center";
        b.insertBefore(dot, b.firstChild);
      }
      b.dataset.tdSwDone = "1";
    }
  }
  var _origOpen = window.openProductModal;
  if (typeof _origOpen === "function" && !window.__tdV501SwatchHook) {
    window.__tdV501SwatchHook = true;
    window.openProductModal = function () {
      var res = _origOpen.apply(this, arguments);
      setTimeout(decorateModalColors, 30);
      setTimeout(decorateModalColors, 180);
      return res;
    };
  }
  document.addEventListener("DOMContentLoaded", function () {
    if (typeof window.openProductModal === "function" && !window.__tdV501SwatchHook) {
      window.__tdV501SwatchHook = true;
      var o = window.openProductModal;
      window.openProductModal = function () {
        var r = o.apply(this, arguments);
        setTimeout(decorateModalColors, 30);
        setTimeout(decorateModalColors, 180);
        return r;
      };
    }
  });
})();


/* ==== modules/core-04-account-orders.js ==== */
/* TrendAB Storefront Module: modules/core-04-account-orders.js (v503) */
!function(){window.__tdBlockedKidCat=window.__tdBlockedKidCat||function(v){var n=String(v||"").replace(/[\u00a0\s]+/g," ").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").trim();return /اطفال.*(صبيان|بنات)|^(صبيان|بنات|صبياني|بناتي)/.test(n)};var t=window.__esc||function(t){return String(null==t?"":t).replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))},e=null;function n(){e=null;var o=document.getElementById("allCatsModalBody");if(o){o.scrollTop=0;var r=window.state||{},a=Array.isArray(r.products)?r.products:[],i=r.storeConfig||{},d=i.categoryPhotos&&"object"==typeof i.categoryPhotos?i.categoryPhotos:{},s=i.categoryLabels&&"object"==typeof i.categoryLabels?i.categoryLabels:{},c=Array.isArray(i.hiddenQuickTabs)?i.hiddenQuickTabs:[],l=(Array.isArray(i.removedCategories)?i.removedCategories:[]).concat(["أطفال صبياني","أطفال بناتي"]),u="undefined"!=typeof CAT_PHOTOS&&Array.isArray(CAT_PHOTOS)?CAT_PHOTOS:[{id:"all",cat:"",label:"الكل",img:"img/cat-all.webp"},{id:"women",cat:"نسائي",label:"نسائي",img:"img/cat-women.webp"},{id:"men",cat:"رجالي",label:"رجالي",img:"img/cat-men.webp"},{id:"kids",cat:"أطفال",label:"أطفال",img:"img/cat-kids.webp"},{id:"watches",cat:"ساعات وإكسسوارات",label:"ساعات وإكسسوارات",img:"img/cat-watches.webp"},{id:"accessories",cat:"إكسسوارات",label:"إكسسوارات",img:"img/cat-acc.webp"}],p={},f=[];u.forEach((function(t){if(!g(t.id,t.cat)){var e=d[t.id]||t.cat&&d["cat:"+t.cat]||t.img,n=s[t.id]||t.cat&&s["cat:"+t.cat]||t.label;p[t.cat||t.id]=!0,f.push({id:t.id,cat:t.cat,label:n,img:e})}})),(Array.isArray(i.dynamicCategories)?i.dynamicCategories:[]).forEach(h),(Array.isArray(i.categories)?i.categories:[]).forEach(h),a.forEach((function(t){h(t&&t.category)})),f.forEach((function(t){var e=t.cat?a.filter((function(e){return _tdCatMatches(e,t.cat)})).length:a.length;"deals"===t.id?e=a.filter((function(t){return t&&Number(t.discount||0)>0})).length:"new"===t.id?e=Math.min(a.length,12):"local"===t.id&&(e=a.filter((function(t){return t&&!tdIsGlobalProd(t)})).length),t._cnt=e}));var m=f;o.innerHTML='<div class="td-cats-modal-inner"><div class="td-cats-modal-head"><div><div class="td-cats-modal-title">جميع الفئات والأقسام</div><div class="td-cats-modal-sub">اختر أي قسم لتصفح منتجاته في صفحة مستقلة</div></div><span class="td-cats-modal-badge">'+m.length+' قسم</span></div><div class="td-allcat-vlist">'+m.map((function(e){var n=e._cnt||0;return'<button type="button" data-cat-pick="'+t(e.id)+'" data-cat-name="'+t(e.cat||"")+'" data-cat-label="'+t(e.label||"")+'" class="td-allcat-vrow"><div class="td-allcat-vright"><div class="td-allcat-vthumb"><img src="'+t(e.img)+'" alt="'+t(e.label)+'" loading="lazy" /></div><div class="td-allcat-vmeta"><div class="td-allcat-vname">'+t(e.label)+'</div><div class="td-allcat-vcnt">'+(n>0?n+" منتج":"تصفح القسم")+'</div></div></div><span class="td-allcat-vchev" aria-hidden="true">‹</span></button>'})).join("")+"</div></div>",o.querySelectorAll("[data-cat-pick]").forEach((function(o){o.onclick=function(){var r=o.getAttribute("data-cat-pick")||"all",a=o.getAttribute("data-cat-name")||"";!function(o,r,a){var i=document.getElementById("allCatsModalBody");if(i){e={id:o,cat:r,label:a};var d=window.state||{},s=Array.isArray(d.products)?d.products:[],c=[];if("all"===o||!r&&"deals"!==o&&"new"!==o&&"local"!==o)c=s.slice();else if("deals"===o)c=s.filter((function(t){return t&&Number(t.discount||0)>0}));else if("new"===o)c=s.slice(0,24);else if("local"===o)c=s.filter((function(t){return t&&!tdIsGlobalProd(t)}));else{var l=String(r||a||"").trim();c=s.filter((function(t){return function(t,e){if(!t)return!1;if("function"==typeof window.tdCatHit)return window.tdCatHit(t,e);var n=String(t.category||"").trim();return!e||n===e||-1!==n.indexOf(e)||!(!/ساع|إلكترون|الكترون/.test(e)||!/ساع|إلكترون|الكترون/.test(n))||!(!/طفل|أطفال|اطفال|بيبي/.test(e)||!/طفل|أطفال|اطفال|بيبي/.test(n))}(t,l)}))}i.scrollTop=0;var u=24,p=Math.min(u,c.length),f=c.length?'<div id="tdCatsProdGrid" class="td-cats-prod-grid">'+c.slice(0,p).map(x).join("")+(c.length>p?'<div id="tdCatsMoreWrap" class="td-load-more-wrap"><button type="button" id="tdCatsMoreBtn" class="td-load-more-btn">عرض المزيد ('+(c.length-p)+")</button></div>":"")+"</div>":'<div class="td-cats-empty"><div style="font-size:28px;margin-bottom:6px;"></div><div style="font-size:14px;font-weight:900;">لا توجد منتجات في قسم «'+t(a)+'» حالياً</div><button type="button" id="tdCatsEmptyBack" class="td-cats-back-pill" style="margin-top:12px;">← الرجوع لجميع الفئات</button></div>';i.innerHTML='<div class="td-cats-modal-inner"><div class="td-cats-modal-head"><div style="display:flex;align-items:center;gap:8px;min-width:0;"><button type="button" id="tdCatsBackToGrid" class="td-cats-back-pill">← الفئات</button><div class="td-cats-modal-title" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">'+t(a)+'</div></div><span class="td-cats-modal-badge">'+c.length+" منتج</span></div>"+f+"</div>";var m=document.getElementById("tdCatsBackToGrid");m&&(m.onclick=function(){n()});var g=document.getElementById("tdCatsEmptyBack");g&&(g.onclick=function(){n()});var h=document.getElementById("tdCatsProdGrid");if(h&&c.length>p){var w=null;function y(){if(!(p>=c.length)){var t=Math.min(p+u,c.length),e=document.getElementById("tdCatsMoreWrap"),n=c.slice(p,t).map(x).join("");p=t,e?e.insertAdjacentHTML("beforebegin",n):h.insertAdjacentHTML("beforeend",n);var o=document.getElementById("tdCatsMoreBtn");p>=c.length?(e&&e.remove(),w&&w.disconnect()):o&&(o.textContent="عرض المزيد ("+(c.length-p)+")");if(h&&"function"==typeof window.tdLayoutWaterfall)try{window.tdLayoutWaterfall(h)}catch(_wf){}}}var b=document.getElementById("tdCatsMoreBtn");b&&(b.onclick=y);var v=document.getElementById("tdCatsMoreWrap");v&&"IntersectionObserver"in window&&(w=new IntersectionObserver((function(t){t.some((function(t){return t.isIntersecting}))&&y()}),{root:i,rootMargin:"300px 0px"})).observe(v)}if(h&&"function"==typeof window.tdLayoutWaterfall)try{window.tdLayoutWaterfall(h)}catch(S){}i.querySelectorAll("[data-cat-pid]").forEach((function(t){t.onclick=function(){var e=t.getAttribute("data-cat-pid");e&&"function"==typeof window.openProductModal&&window.openProductModal(e)}}))}function x(e){var n=e.image||Array.isArray(e.images)&&e.images[0]||"",o=Number(e.discount||0),r="function"==typeof getDiscountedUsd?getDiscountedUsd(e):Number(e.priceUsd||0)*(1-o/100),a="function"==typeof getDisplayPrice?getDisplayPrice(r,e):{primary:"function"==typeof formatPrice?formatPrice(r,e):"$"+r.toFixed(0),secondary:""},i=void 0!==wishlistIds&&wishlistIds.has(String(e.id))||Array.isArray(d.wishlist)&&d.wishlist.map(String).indexOf(String(e.id))>=0;return'<article role="button" tabindex="0" data-cat-pid="'+t(e.id)+'" class="td-cats-pcard"><div class="pc-img-wrap"><img src="'+t(window.tdThumbUrl(n,360))+'" alt="'+t(e.name)+'" loading="lazy" />'+(o>0?'<span class="td-cats-pdisc">-'+o+"%</span>":"")+'<button type="button" class="pc-heart '+(i?"on":"")+'" aria-label="المفضلة" data-td-click="toggleWishlistItem" data-td-arg="'+window.__safeId(e.id)+'"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></button></div><div class="td-cats-pinfo"><div class="td-cats-pname">'+t(e.name)+'</div><div class="td-cats-pprice">'+t(a.primary)+"</div>"+"</div></article>"}}(r,a,o.getAttribute("data-cat-label")||a||"الكل")}}))}function g(t,e){return-1!==c.indexOf(t)||e&&(-1!==l.indexOf(e)||window.__tdBlockedKidCat(e))}function h(t){var e=String(t&&(t.name||t.label||t)||"").trim();if(e&&"الكل"!==e&&!p[e]&&!g("cat:"+e,e)){p[e]=!0;var n="نسائي"===e?"img/cat-women.webp":"رجالي"===e?"img/cat-men.webp":"أطفال"===e?"img/cat-kids.webp":/ساع|إلكترون|الكترون/.test(e)?"img/cat-watches.webp":/إكسسوار|اكسسوار/.test(e)?"img/cat-acc.webp":"img/cat-all.webp",o=a.find((function(t){return t&&String(t.category||"").trim()===e&&(t.image||Array.isArray(t.images)&&t.images[0])})),r=o?o.image||o.images[0]:"";f.push({id:"cat:"+e,cat:e,label:s["cat:"+e]||e,img:d["cat:"+e]||r||n})}}}window.tdCatsBackAction=function(){e?n():"function"==typeof window.closeAllCatsModal&&window.closeAllCatsModal()},window.renderSplitAllCats=n,window.openAllCatsModal=function(){n();var t=document.getElementById("allCatsModal");t&&(t.style.display="flex"),document.documentElement.classList.add("td-cats-lock"),document.body.classList.add("td-cats-lock"),document.body.style.overflow="hidden";try{history.pushState({tdOverlay:"cats"},"")}catch(t){}},window.closeAllCatsModal=function(){var t=document.getElementById("allCatsModal");t&&(t.style.display="none"),document.documentElement.classList.remove("td-cats-lock"),document.body.classList.remove("td-cats-lock"),document.body.style.overflow=""},window.addEventListener("popstate",(function(){var t=document.getElementById("allCatsModal");t&&"flex"===t.style.display&&window.closeAllCatsModal()}))}(),function(){var t=!1,e=!1;function n(){e=!1;var n=document.querySelector("header"),o=document.getElementById("tdQuickChipsSlot"),r=document.getElementById("quickFilterChips"),a=document.getElementById("tab-shop");if(n&&o&&r)if(a&&a.classList.contains("active")){var i=window.scrollY||document.documentElement.scrollTop||0;!t&&i>=120?(t=!0,o.classList.add("td-qc-stuck")):t&&i<=80&&(t=!1,o.classList.remove("td-qc-stuck"))}else t&&(t=!1,o.classList.remove("td-qc-stuck"))}if(window.addEventListener("scroll",(function(){e||(e=!0,requestAnimationFrame(n))}),{passive:!0}),"function"==typeof window.switchTab&&!window.__tdV113TabHook){window.__tdV113TabHook=!0;var o=window.switchTab;window.switchTab=function(){var t=o.apply(this,arguments);return setTimeout(n,20),t}}}(),function(){var t=window.__esc||function(t){return String(null==t?"":t).replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))},e=0,n="",o={};function r(){var t=document.querySelectorAll("#quickFilterChips [data-shein-tab]"),e=function(t){return"function"==typeof tdIsGlobalProd?tdIsGlobalProd(t):"global"===t.origin};if(t&&t.length){var n=[];return t.forEach((function(t){var o=t.getAttribute("data-shein-tab")||"",r=(t.textContent||"").trim()||o;if("all"===o||"newest"===o)n.push({id:o,label:r,filter:function(){return!0}});else if("deals"===o)n.push({id:o,label:r,filter:function(t){return t&&(Number(t.discount||0)>0||t.isDeal)}});else if("local"===o)n.push({id:o,label:r,filter:function(t){return t&&!e(t)}});else if("global"===o)n.push({id:o,label:r,filter:function(t){return t&&e(t)}});else if(0===o.indexOf("cat:")){var a=o.slice(4);n.push({id:o,label:r,cat:a,filter:function(t){return"function"==typeof window._tdCatMatches?window._tdCatMatches(t,a):-1!==String(t&&t.category||"").indexOf(a)}})}})),n.length?n:[{id:"all",label:"الكل",filter:function(){return!0}}]}return[{id:"all",label:"الكل",filter:function(){return!0}}]}function a(e){if(!e.length)return'<div style="padding:36px 16px;text-align:center;font-size:12.5px;font-weight:800;color:#94a3b8;">لا توجد منتجات في هذا القسم حالياً</div>';var n=new Set(window.state&&Array.isArray(window.state.wishlist)?window.state.wishlist.map(String):[]);var _items=e.slice(0,24),_c0=[],_c1=[];var _mk=(function(e,idx){var o=e.image||Array.isArray(e.images)&&e.images[0]||"",r=Number(e.discount||0),a=Number(e.priceUsd||0),i="function"==typeof getDiscountedUsd?getDiscountedUsd(e):a*(1-r/100),d="function"==typeof window.formatPrice?window.formatPrice(i,e):"$"+i.toFixed(0),s=r>0?"function"==typeof window.formatPrice?window.formatPrice(a,e):"$"+a.toFixed(0):"",c=n.has(String(e.id)),l=r>0?'<span class="td-lux-badge-disc">-'+Math.round(r)+"%</span>":"",u='<button type="button" data-vp-wish="'+t(e.id)+'" class="td-lux-wish-btn'+(c?" liked":"")+'" aria-label="المفضلة">'+window.tdHeartSvg(c)+"</button>",p="function"==typeof tdIsGlobalProd&&tdIsGlobalProd(e)||e.isGlobal||e.imported||"global"===e.origin?'<span class="td-lux-origin">عالمي مستورد</span>':'<span class="td-lux-origin">محلي جاهز للشحن</span>';return'<div class="td-fs-card bg-white border border-stone-200 rounded-2xl overflow-hidden text-right relative" style="width:100%;box-shadow:0 2px 8px rgba(0,0,0,0.04);"><div data-vp-pid="'+t(e.id)+'" class="pc-img-wrap td-fs-ar-wrap" style="position:relative;cursor:pointer;">'+l+u+'<img src="'+t(window.__safeUrl(o))+'" alt="'+t(e.name)+'" loading="lazy" decoding="async" style="width:100%;height:auto;display:block;object-fit:cover;object-position:center 15%;" /></div><div data-vp-pid="'+t(e.id)+'" style="padding:8px 9px;cursor:pointer;"><div class="text-[10px] font-bold text-emerald-700 truncate mb-0.5">'+t(window.tdFormatCatSub(e)||"TrendAB")+'</div><div class="text-xs font-extrabold truncate">'+t(e.name)+'</div><div style="display:flex;align-items:baseline;gap:6px;margin-top:3px;flex-wrap:wrap;"><span class="td-price-main">'+t(d)+"</span>"+(s?'<span style="font-size:10px;color:#9ca3af;text-decoration:line-through;">'+t(s)+"</span>":"")+"</div>"+p+"</div></div>"});for(var _k=0;_k<_items.length;_k++){(_k%2===0?_c0:_c1).push(_mk(_items[_k],_k));}return'<div class="td-fs-wf-flex"><div class="td-wf-col">'+_c0.join('')+'</div><div class="td-wf-col">'+_c1.join('')+'</div></div>'}function i(t,e){var n=document.getElementById("tdFeedTrack");n&&(n.style.willChange="transform",n.style.transition=e?"transform 0.19s cubic-bezier(0.2, 0.9, 0.3, 1)":"none",n.style.transform="translate3d("+t+"px,0,0)",e&&(clearTimeout(n.__wcTimer),n.__wcTimer=setTimeout((function(){n.style.willChange="auto"}),220)))}function d(t,n,a){var d=document.getElementById("tdFeedViewport"),s=document.getElementById("tdFeedTrack");if(d&&s){var c=r(),l=e,u=Math.max(0,Math.min(t,c.length-1));u!==l&&(o[l]=window.scrollY||0),e=u;var p=d.clientWidth||window.innerWidth||360;i(e*p,!1!==n),d.style.height="auto",s.__paneTimers=s.__paneTimers||{};Array.from(s.children).forEach((function(t,o){if(s.__paneTimers[o]){clearTimeout(s.__paneTimers[o]);s.__paneTimers[o]=null}if(o===e){t.style.height="auto";t.style.overflow="visible"}else{s.__paneTimers[o]=setTimeout((function(){s.__paneTimers[o]=null;o!==e&&(t.style.height="0px",t.style.overflow="hidden")}),n?260:0)}}));var f=c[e],m=document.getElementById("quickFilterChips");if(m&&f&&m.querySelectorAll(".td-shein-tab").forEach((function(t){var e=t.getAttribute("data-shein-tab")===f.id;if(t.classList.toggle("active",e),e&&m.scrollTo)try{m.scrollTo({left:t.offsetLeft-m.clientWidth/2+t.offsetWidth/2,behavior:"auto"})}catch(t){}})),a&&u!==l&&f){f.cat?(void 0!==activeCategory&&(activeCategory=f.cat),void 0!==activeSubCategory&&(activeSubCategory="الكل"),window._quickFilter="all"):(void 0!==activeCategory&&(activeCategory="الكل"),void 0!==activeSubCategory&&(activeSubCategory="الكل"),window._quickFilter=f.id||"all");try{var g=(window.state&&Array.isArray(window.state.products)?window.state.products:[]).filter(f.filter).length,h=document.getElementById("productCount");h&&(h.textContent=g+" منتج")}catch(t){}if("function"==typeof window.__syncCategoryPageView)try{window.__syncCategoryPageView()}catch(t){}if("function"==typeof window.__tdMarkRailActive)try{window.__tdMarkRailActive()}catch(t){}if(window.TrendABAndroid&&"function"==typeof window.TrendABAndroid.hapticTap)try{window.TrendABAndroid.hapticTap()}catch(t){}var w=o[u];requestAnimationFrame((function(){window.scrollTo(0,"number"==typeof w?w:0)}))}}}function s(){var t=document.getElementById("productGrid");if(t&&t.parentNode){var o=document.getElementById("tdFeedViewport"),s=r(),c=window.state&&Array.isArray(window.state.products)?window.state.products:[];if(!o){(o=document.createElement("div")).id="tdFeedViewport";var l=document.createElement("div");l.id="tdFeedTrack",t.parentNode.insertBefore(o,t),o.appendChild(l);var u=document.createElement("div");u.className="td-pager-pane",u.appendChild(t),l.appendChild(u),o.addEventListener("click",(function(t){var e=t.target&&t.target.closest?t.target.closest("[data-vp-wish]"):null;if(e){t.stopPropagation();var n=e.getAttribute("data-vp-wish");if(window.state&&Array.isArray(window.state.wishlist)){var o=window.state.wishlist.indexOf(n);-1===o?window.state.wishlist.push(n):window.state.wishlist.splice(o,1);var r=-1===o;if(e.classList.toggle("liked",r),e.innerHTML=window.tdHeartSvg(r),window.TrendABAndroid&&"function"==typeof window.TrendABAndroid.hapticTap)try{window.TrendABAndroid.hapticTap()}catch(t){}"function"==typeof saveState&&saveState(),"function"==typeof updateBadges&&updateBadges()}}else{var a=t.target&&t.target.closest?t.target.closest("[data-vp-pid]"):null;a&&"function"==typeof window.openProductModal&&window.openProductModal(a.getAttribute("data-vp-pid"))}}));var p=document.getElementById("tab-shop")||o,f=0,m=0,g=0,h="",w=0,y=360,b=!1;p.addEventListener("touchstart",(function(t){if(t.touches&&1===t.touches.length){var n=t.target;n&&n.closest&&n.closest(".h-scroll, .overflow-x-auto, #circularStoryRow, #quickFilterChips, #heroSlidesBar, #heroSliderTrack, #noonDealsSection, input, select")?h="skip":(f=t.touches[0].clientX,m=t.touches[0].clientY,g=Date.now(),h="",b=!1,y=o.clientWidth||window.innerWidth||360,w=e*y)}}),{passive:!0}),p.addEventListener("touchmove",(function(t){if("skip"!==h&&t.touches&&1===t.touches.length){var n=t.touches[0].clientX-f,o=t.touches[0].clientY-m;if(h||(Math.abs(n)>8&&Math.abs(n)>.9*Math.abs(o)?h="x":Math.abs(o)>10&&(h="y")),"x"===h){if(!b){b=!0;var a=document.getElementById("tdFeedTrack");if(a){var d=a.children,nb=n<0?e-1:e+1;[e,nb].forEach((function(t){if(d[t]){if(a.__paneTimers&&a.__paneTimers[t]){clearTimeout(a.__paneTimers[t]);a.__paneTimers[t]=null}d[t].style.height="auto";d[t].style.overflow="visible"}}))}}t.cancelable&&t.preventDefault();var s=(r().length-1)*y,c=w+n;c<0?c*=.25:c>s&&(c=s+.25*(c-s)),i(c,!1)}}}),{passive:!1}),p.addEventListener("touchend",(function(t){if("x"===h&&t.changedTouches&&t.changedTouches[0]){var n=t.changedTouches[0].clientX-f,o=Date.now()-g,r=Math.abs(n)>22&&o<260,a=e;n>50||r&&n>0?a=e+1:(n<-50||r&&n<0)&&(a=e-1),d(a,!0,a!==e)}}),{passive:!0}),window.addEventListener("resize",(function(){d(e,!1,!1)}),{passive:!0})}var v=document.getElementById("tdFeedTrack"),x=c.length+":"+s.map((function(t){return t.id})).join(",");if(v&&n!==x){for(n=x;v.children.length>1;)v.removeChild(v.lastChild);for(var S=1;S<s.length;S++){var C=document.createElement("div");C.className="td-pager-pane",C.innerHTML=a(c.filter(s[S].filter)),v.appendChild(C)}o&&(o.style.height="auto"),Array.from(v.children).forEach((function(t,n){t.style.height=n===e?"auto":"0px",t.style.overflow=n===e?"visible":"hidden"}))}}}function c(t){s();var e=r().findIndex((function(e){return e.id===t}));-1!==e&&d(e,!0,!0)}if(window.__tdJumpHomePane=function(){c("all")},"function"==typeof window.renderShop&&!window.__tdV121PagerHook){window.__tdV121PagerHook=!0;var l=window.renderShop;window.renderShop=function(){var t=l.apply(this,arguments);try{s()}catch(t){}return t}}if("function"==typeof window._applyQuickChip&&!window.__tdV121ChipHook){window.__tdV121ChipHook=!0;var u=window._applyQuickChip;window._applyQuickChip=function(t){var e=u.apply(this,arguments);try{c(t)}catch(t){}return e}}if("function"==typeof window._applySheinCatTab&&!window.__tdV121CatHook){window.__tdV121CatHook=!0;var p=window._applySheinCatTab;window._applySheinCatTab=function(t){var e=p.apply(this,arguments);try{c("cat:"+t)}catch(t){}return e}}document.addEventListener("DOMContentLoaded",(function(){setTimeout(s,250)}))}(),document.addEventListener("DOMContentLoaded",(function(){document.querySelectorAll("nav.souq-nav .nav-btn").forEach((function(t){t.addEventListener("click",(function(){var e=document.getElementById("tab-shop");"shop"===t.getAttribute("data-tab")&&e&&e.classList.contains("active")&&(window.scrollY||0)>120&&window.scrollTo({top:0,behavior:"smooth"})}))}))})),window.addEventListener("popstate",(function(){var t=document.getElementById("tdLightboxModal");if(!t||t.classList.contains("hidden")||"function"!=typeof window.tdCloseLightbox){var e=document.getElementById("tdVisualSearchPage");if(e&&e.classList.contains("open")&&"function"==typeof window.tdCloseVsPage)window.tdCloseVsPage();else{var n=document.getElementById("tdVisualSearchModal");n&&"flex"===n.style.display&&"function"==typeof window.tdCloseVisualSearch&&window.tdCloseVisualSearch()}}else window.tdCloseLightbox()})),function(){window._tdAppliedCoupon=null,window.tdApplyCartCoupon=function(){var t=document.getElementById("tdCartCouponInput"),e=document.getElementById("tdCartCouponStatus"),n=(t?t.value:"").trim().toUpperCase(),o=window.state&&window.state.storeConfig||{},r=String(o.promoCouponCode||"").trim().toUpperCase(),a=Number(o.promoCouponPercent||0);if(!n)return window._tdAppliedCoupon=null,e&&(e.className="hidden text-[11px] font-bold",e.textContent=""),void("function"==typeof renderCart&&renderCart());r&&a>0&&n===r?(window._tdAppliedCoupon={code:r,pct:Math.min(90,a)},e&&(e.className="text-[11px] font-extrabold text-emerald-700",e.textContent="تم تطبيق كود الخصم "+r+" (خصم "+window._tdAppliedCoupon.pct+"%)"),"function"==typeof showToast&&showToast("تم تطبيق خصم "+window._tdAppliedCoupon.pct+"%")):(window._tdAppliedCoupon=null,e&&(e.className="text-[11px] font-bold text-rose-600",e.textContent="كود الخصم غير صحيح أو غير مفعّل حالياً")),"function"==typeof renderCart&&renderCart()};var t=window.renderCart;"function"==typeof t&&(window.renderCart=function(){t.apply(this,arguments);try{var e=window._tdAppliedCoupon;if(!e||!e.pct)return;var n=(window.state&&window.state.cart||[]).filter((function(t){return t&&!1!==t.selected}));if("function"==typeof tdFormatCartTotals){var o=tdFormatCartTotals(n,e.pct),r=document.getElementById("cartTotalPrimary"),a=document.getElementById("cartTotalSecondary");r&&(r.textContent=o.primary),a&&(a.textContent="(بعد خصم "+e.pct+"%)")}}catch(t){}})}(),function(){var t=[{id:"cat:نسائي",cat:"نسائي",label:"نسائي",img:"img/cat-women.webp"},{id:"cat:رجالي",cat:"رجالي",label:"رجالي",img:"img/cat-men.webp"},{id:"cat:أطفال",cat:"أطفال",label:"أطفال",img:"img/cat-kids.webp"},{id:"cat:ساعات وإلكترونيات",cat:"ساعات وإلكترونيات",label:"ساعات وإلكترونيات",img:"img/cat-watches.webp"},{id:"cat:إكسسوارات",cat:"إكسسوارات",label:"إكسسوارات",img:"img/cat-acc.webp"},{id:"deals",label:"التخفيضات",img:"img/cat-deals.webp"},{id:"newest",label:"وصل حديثاً",img:"img/cat-newest.webp"},{id:"local",label:"محلي سريع",img:"img/cat-local.webp"}];window.openAllCatsPage=function(){if("function"!=typeof window.openAllCatsModal){var e=function(){var e=document.getElementById("tab-shop");if(!e)return null;var n=document.getElementById("tdAllCatsPage");if(!n){(n=document.createElement("div")).id="tdAllCatsPage",n.className="hidden";var o=document.getElementById("tdCategoryHero")||e.firstElementChild;o&&o.parentNode?o.parentNode.insertBefore(n,o):e.appendChild(n)}var r=window.state||{},a=Array.isArray(r.products)?r.products:[],i=r.storeConfig||{},d=i.categoryPhotos&&"object"==typeof i.categoryPhotos?i.categoryPhotos:{},s=i.categoryLabels&&"object"==typeof i.categoryLabels?i.categoryLabels:{},c=Array.isArray(i.hiddenQuickTabs)?i.hiddenQuickTabs:[],l=(Array.isArray(i.removedCategories)?i.removedCategories:[]).concat(["أطفال صبياني","أطفال بناتي"]),u={},p=[];function f(t,e){return-1!==c.indexOf(t)||e&&(-1!==l.indexOf(e)||window.__tdBlockedKidCat(e))}function m(t){var e=String(t&&(t.name||t.label||t)||"").trim();if(e&&"الكل"!==e&&!u[e]&&!f("cat:"+e,e)){u[e]=!0;var n="نسائي"===e?"img/cat-women.webp":"رجالي"===e?"img/cat-men.webp":"أطفال"===e?"img/cat-kids.webp":/ساع|إلكترون|الكترون/.test(e)?"img/cat-watches.webp":/إكسسوار|اكسسوار/.test(e)?"img/cat-acc.webp":"img/cat-all.webp";p.push({id:"cat:"+e,cat:e,label:s["cat:"+e]||e,img:d["cat:"+e]||n})}}return t.forEach((function(t){if(!f(t.id,t.cat)){var e=d[t.id]||t.cat&&d["cat:"+t.cat]||t.img,n=s[t.id]||t.cat&&s["cat:"+t.cat]||t.label;u[t.cat||t.id]=!0,p.push({id:t.id,cat:t.cat,label:n,img:e})}})),(Array.isArray(i.dynamicCategories)?i.dynamicCategories:[]).forEach(m),(Array.isArray(i.categories)?i.categories:[]).forEach(m),a.forEach((function(t){m(t&&t.category)})),n.innerHTML='<div style="background:linear-gradient(135deg,#064E3B 0%,#0F766E 65%,#115E59 100%);color:#fff;border-radius:18px;padding:14px 16px;margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:10px;"><div><div style="font-size:17px;font-weight:900;">جميع الفئات والأقسام</div><div style="font-size:11.5px;opacity:0.86;margin-top:2px;">اختر القسم لتصفح منتجاته في صفحة مستقلة</div></div><button type="button" data-td-click="closeAllCatsPage" style="background:rgba(255,255,255,0.18);color:#fff;border:1px solid rgba(255,255,255,0.3);border-radius:999px;padding:6px 13px;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;">← الرئيسية</button></div><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding-bottom:24px;">'+p.map((function(t){var e=function(t){return"deals"===t.id?a.filter((function(t){return Number(t.discount||0)>0})).length:"newest"===t.id?a.length:"local"===t.id?a.filter((function(t){return!t.isGlobal&&!t.imported})).length:a.filter((function(e){if("function"==typeof window.tdCatHit)return window.tdCatHit(e,t.cat);var n=String(e.category||"");return-1!==n.indexOf(t.cat)||"ساعات وإلكترونيات"===t.cat&&/ساع|إلكترون|الكترون/.test(n)})).length}(t);return'<button type="button" data-td-click="allCatsTileClick" data-td-arg="'+(t.cat?"cat":"filter")+'" data-td-arg2="'+window.__tdSafeEscape(t.cat||t.id)+'" class="td-allcat-tile"><div class="td-allcat-imgwrap"><img src="'+esc(window.__safeUrl(t.img))+'" alt="'+esc(t.label)+'" /></div><div class="td-allcat-name">'+esc(t.label)+'</div><div class="td-allcat-cnt">'+(e>0?e+" منتج":"تصفح القسم")+"</div></button>"})).join("")+"</div>",n}();e&&(document.body.classList.add("td-allcats-open"),e.classList.remove("hidden"),window.scrollTo({top:0,behavior:"auto"}))}else window.openAllCatsModal()},window.closeAllCatsPage=function(t){document.body.classList.remove("td-allcats-open");var e=document.getElementById("tdAllCatsPage");e&&e.classList.add("hidden"),t||window.scrollTo({top:0,behavior:"auto"})},window.goHomeView=function(){window.closeAllCatsPage(!0),window._quickFilter="all",window._dealsOnlyFilter=!1,window._originQuickFilter="",void 0!==wishlistFilterActive&&(wishlistFilterActive=!1);var t=document.getElementById("searchInput");t&&t.value&&(t.value="",void 0!==searchQuery&&(searchQuery="")),window.__setStoreFilter&&window.__setStoreFilter("الكل","الكل",{dealsOnly:!1,sort:"newest",wishlist:!1}),"function"==typeof renderQuickFilterChips&&renderQuickFilterChips(),"function"==typeof renderNoonDealsStrip&&renderNoonDealsStrip(),"function"==typeof window.__syncCategoryPageView&&window.__syncCategoryPageView(),"function"==typeof window.__tdMarkRailActive&&window.__tdMarkRailActive(),"function"==typeof window.__tdJumpHomePane&&window.__tdJumpHomePane(),window.scrollTo({top:0,behavior:"auto"}),requestAnimationFrame((function(){window.scrollTo(0,0)})),setTimeout((function(){window.scrollTo(0,0)}),80)};var e=window._applyQuickChip;window._applyQuickChip=function(t){if("allcats"!==t||"function"!=typeof window.openAllCatsPage){if("all"!==t)return window.closeAllCatsPage(!0),"function"==typeof e?e.apply(this,arguments):void 0;window.goHomeView()}else window.openAllCatsPage()};var n=window._applySheinCatTab;window._applySheinCatTab=function(t){if("جميع الفئات"!==t||"function"!=typeof window.openAllCatsPage)return window.closeAllCatsPage(!0),"function"==typeof n?n.apply(this,arguments):void 0;window.openAllCatsPage()}}(),function(){var t="newest",e="",n=24,o=null;function r(){var a=document.getElementById("tab-shop");if(a){var i=void 0!==activeCategory?activeCategory:"الكل",d=window._quickFilter||"all",s=(document.getElementById("searchInput")?.value||"").trim(),c="الكل"===i&&"all"===d&&!s,l=document.getElementById("tdCategoryPage");if(c)l&&l.classList.add("hidden");else{if(!l){(l=document.createElement("div")).id="tdCategoryPage";var u=document.getElementById("tdCategoryHero");u&&u.parentNode?u.parentNode.insertBefore(l,u.nextSibling):a.appendChild(l)}l.classList.remove("hidden");var p,f,m,g,h=(p=function(t,e,n,o){return t.filter((function(t){if(!t)return!1;if(o)for(var r=window.tdNormAr||function(t){return String(t||"").toLowerCase()},a=r(String(t.name||"")+" "+String(t.desc||"")+" "+String(t.category||"")),i=r(o).split(" ").filter(Boolean),d=0;d<i.length;d++)if(-1===a.indexOf(i[d]))return!1;if(e&&"الكل"!==e){var s=String(t.category||"");if("function"==typeof window.tdCatHit){if(!window.tdCatHit(t,e))return!1}else if("ساعات وإلكترونيات"===e){if(-1===s.indexOf(e)&&!/ساع|إلكترون|الكترون/.test(s))return!1}else if(-1===s.indexOf(e)&&!((window.__td610Merge&&window.__td610Merge[e])||[]).some(function(c){return s===c;}))return!1;var c=void 0!==activeSubCategory?activeSubCategory:"الكل";if(c&&"الكل"!==c&&-1===(String(t.subCategory||"")+" "+String(t.name||"")+" "+String(t.desc||"")).indexOf(c))return!1}else if("deals"===n){if(!(Number(t.discount||0)>0||t.isDeal))return!1}else if("local"===n){if(tdIsGlobalProd(t))return!1}else if("global"===n&&!tdIsGlobalProd(t))return!1;return!0}))}(window.state&&Array.isArray(window.state.products)?window.state.products:[],i,d,s),f=t,m=p.slice(),g=function(t){return"function"==typeof getDiscountedUsd?getDiscountedUsd(t):Number(t.priceUsd||0)*(1-Number(t.discount||0)/100)},"deals"===f?m.sort((function(t,e){return Number(e.discount||0)-Number(t.discount||0)})):"price_asc"===f?m.sort((function(t,e){return g(t)-g(e)})):"price_desc"===f&&m.sort((function(t,e){return g(e)-g(t)})),m),w=document.getElementById("productCount");w&&(w.textContent=h.length+" منتج");var y=document.getElementById("tdCatHeroSub");y&&(y.textContent="متوفر الآن: "+h.length+" منتج");var b=new Set(window.state&&Array.isArray(window.state.wishlist)?window.state.wishlist.map(String):[]),v=function(t){return String(null==t?"":t).replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))},x=[i,d,s,t,h.length].join("|");if(x!==e&&(e=x,n=24),o&&(o.disconnect(),o=null),cardsHtml=h.length?'<div id="tdCatPageGrid" class="td-cat-resp-grid">'+h.slice(0,n).map((function(t){var e=t.image||Array.isArray(t.images)&&t.images[0]||"",n=Number(t.discount||0),o=Number(t.priceUsd||0),r="function"==typeof getDiscountedUsd?getDiscountedUsd(t):o*(1-n/100),a="function"==typeof window.getDisplayPrice?window.getDisplayPrice(r,t):null,i=a?a.primary:"function"==typeof window.formatPrice?window.formatPrice(r,t):"$"+r.toFixed(0),d="",s="",c=n>0?"function"==typeof window.getDisplayPrice?window.getDisplayPrice(o,t).primary:"$"+o.toFixed(0):"",l=b.has(String(t.id));return tdIsGlobalProd(t),'<article data-cat-pid="'+v(t.id)+'" class="product-card bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm cursor-pointer flex flex-col" style="text-align:right;"><div class="relative bg-stone-100 pc-img-wrap" style="overflow:hidden;"><img src="'+v(e)+'" alt="'+v(t.name)+'" loading="eager" decoding="async" style="width:100%;height:100%;display:block;" />'+(n>0?'<span class="absolute top-2 right-2 bg-rose-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full">-'+Math.round(n)+"%</span>":"")+'<button type="button" data-cat-wish="'+v(t.id)+'" class="td-lux-wish-btn'+(l?" liked":"")+'" aria-label="المفضلة">'+window.tdHeartSvg(l)+'</button></div><div class="p-2.5 flex-1 flex flex-col justify-between gap-1.5"><div class="flex items-center justify-between gap-1.5"><span class="text-[10px] font-bold text-emerald-700 truncate">'+v(window.tdFormatCatSub(t)||"TrendAB")+'</span><span class="td-origin-pill '+(tdIsGlobalProd(t)?"is-global":"is-local")+'">'+(tdIsGlobalProd(t)?"عالمي":"محلي")+'</span></div><h3 class="text-xs font-extrabold text-stone-900 line-clamp-2 leading-snug">'+v(t.name)+'</h3><div class="pt-0.5"><div class="td-price-main text-sm font-black '+(n>0?"td-price-disc":"text-stone-900")+'">'+v(i)+"</div>"+(d&&d!==s?'<div class="text-[10px] text-stone-500">'+v(d)+"</div>":"")+(s?'<div class="text-[10px] font-bold text-stone-400">'+v(s)+"</div>":"")+(c?'<div class="text-[10px] text-stone-400 line-through">'+v(c)+"</div>":"")+"</div></div></article>"})).join("")+"</div>":'<div class="td-cat-empty-card" style="padding:48px 18px;text-align:center;background:#fff;border-radius:18px;border:1px solid rgba(15,118,110,0.1);margin-top:8px;"><div style="font-size:14px;font-weight:900;color:#0f172a;margin-bottom:6px;">لا توجد منتجات في هذا القسم حالياً</div><div style="font-size:12px;color:#64748b;margin-bottom:14px;">سيتم إضافة منتجات جديدة قريباً</div><button type="button" data-td-click="goHomeView" style="background:#0f766e;color:#fff;border:none;border-radius:999px;padding:8px 18px;font-size:12px;font-weight:800;cursor:pointer;">← العودة للرئيسية</button></div>',l.innerHTML='<div class="h-scroll" style="display:flex;align-items:center;gap:8px;padding:8px 0 10px;"><button type="button" data-cat-filter="1" class="td-cat-sort-pill td-cat-filter-btn" style="flex-shrink:0;padding:6px 12px;border-radius:999px;font-size:11.5px;font-weight:700;border:1px solid #0f766e;background:#ecfdf5;color:#0f766e;cursor:pointer;display:inline-flex;align-items:center;gap:4px;">تصفية</button>'+[{id:"newest",label:"الأحدث"},{id:"deals",label:"الأعلى خصماً"},{id:"price_asc",label:"الأقل سعراً"},{id:"price_desc",label:"الأعلى سعراً"}].map((function(e){var n=t===e.id;return'<button type="button" class="td-cat-sort-pill'+(n?" active":"")+'" data-catsort="'+e.id+'" style="flex-shrink:0;padding:6px 13px;border-radius:999px;font-size:11.5px;font-weight:700;border:1px solid '+(n?"#0f766e":"rgba(15,23,42,0.12)")+";background:"+(n?"#0f766e":"#ffffff")+";color:"+(n?"#ffffff":"#334155")+';cursor:pointer;">'+e.label+"</button>"})).join("")+"</div>"+cardsHtml,l.onclick=function(t){if(t.target&&t.target.closest&&t.target.closest("[data-cat-filter]"))if(t.stopPropagation(),"function"==typeof window.openFilterDrawer)window.openFilterDrawer();else{var e=document.querySelector("#tdOrigSortFilterBar button");e&&e.click()}else{var n=t.target&&t.target.closest?t.target.closest("[data-cat-wish]"):null;if(n)return t.stopPropagation(),"function"==typeof window.toggleWishlist&&window.toggleWishlist(n.getAttribute("data-cat-wish")),void(wishlistFilterActive&&r());var o=t.target&&t.target.closest?t.target.closest("[data-cat-pid]"):null;o&&"function"==typeof window.openProductModal&&window.openProductModal(o.getAttribute("data-cat-pid"))}},l.querySelectorAll("[data-catsort]").forEach((function(e){e.onclick=function(){t=e.getAttribute("data-catsort")||"newest",r()}})),h.length>n){var S=document.getElementById("tdCatPageGrid");if(S){var C=document.createElement("div");C.id="tdCatPageMoreWrap",C.className="td-load-more-wrap",C.innerHTML='<button type="button" id="tdCatPageMoreBtn" class="td-load-more-btn">تحميل المزيد ('+(h.length-n)+")</button>",S.appendChild(C);var _=function(){n=Math.min(n+24,h.length),r()},A=document.getElementById("tdCatPageMoreBtn");A&&(A.onclick=_),"IntersectionObserver"in window&&(o=new IntersectionObserver((function(t){t.some((function(t){return t.isIntersecting}))&&_()}),{rootMargin:"400px 0px"})).observe(C)}}var _cg=document.getElementById("tdCatPageGrid");if(_cg&&"function"==typeof window.tdLayoutWaterfall)try{window.tdLayoutWaterfall(_cg)}catch(_e){}}}}window.renderIsolatedCategoryPage=r,window.__renderIsolatedCategoryPage=r;var a=window.__syncCategoryPageView;window.__syncCategoryPageView=function(){"function"==typeof a&&a(),r()},document.addEventListener("DOMContentLoaded",(function(){setTimeout((function(){if("function"==typeof window.renderShop&&!window.__tdV160IsoWrap){window.__tdV160IsoWrap=!0;var t=window.renderShop;window.renderShop=function(){var e=t.apply(this,arguments);return r(),e}}r()}),300)}))}(),function(){var t=!1;try{t=/[?&]preview=draft\b/.test(location.search)}catch(t){}function e(t){if(t&&"object"==typeof t){if(!0===t.isDefaultTheme||0===t.storePaletteVersion){var e=document.querySelector("header");e&&e.style.removeProperty("background");var n=document.querySelector("nav.souq-nav, nav.fixed.bottom-0, #bottomNavBar");n&&n.style.removeProperty("background");var o=document.getElementById("tdDynamicThemeStyle");return o&&o.remove(),void tdApplyDynamicPalette(t)}var r=document.documentElement;if(t.primaryColor&&r.style.setProperty("--td-primary",t.primaryColor),t.accentColor&&r.style.setProperty("--td-accent",t.accentColor),t.headerBg&&"#ffffff"!==t.headerBg.toLowerCase()){var a=document.querySelector("header");a&&a.style.setProperty("background",t.headerBg,"important")}else{var i=document.querySelector("header");i&&i.style.removeProperty("background")}if(t.navBg&&"#ffffff"!==t.navBg.toLowerCase()){var d=document.querySelector("nav.souq-nav, nav.fixed.bottom-0, #bottomNavBar");d&&d.style.setProperty("background",t.navBg,"important")}else{var s=document.querySelector("nav.souq-nav, nav.fixed.bottom-0, #bottomNavBar");s&&s.style.removeProperty("background")}var c,l,u=function(t){return!t},p=u(t.primaryColor)?"#0f766e":t.primaryColor,f=u(t.drawerBg)?p:t.drawerBg,m=u(t.heroBg)?p:t.heroBg,g=document.getElementById("tdDynamicThemeStyle");if(g||((g=document.createElement("style")).id="tdDynamicThemeStyle",document.head.appendChild(g)),tdApplyDynamicPalette(t),c=getComputedStyle(document.documentElement).getPropertyValue("--brand-primary-darktext").trim()||getComputedStyle(document.documentElement).getPropertyValue("--brand-primary-light").trim()||p,l=getComputedStyle(document.documentElement).getPropertyValue("--brand-primary-dark").trim()||p,g.textContent="#tdCategoryHero{background:linear-gradient(135deg,"+m+" 0%,"+l+" 100%) !important}.td-drawer-hero{background:linear-gradient(135deg,"+f+" 0%,"+l+" 100%) !important}.td-shein-tab.active{color:"+p+" !important;border-bottom-color:"+p+" !important}html[data-theme='dark'] .td-shein-tab.active{color:"+c+" !important;border-bottom-color:"+c+" !important}.text-emerald-700,.text-emerald-600{color:"+p+" !important}html[data-theme='dark'] .text-emerald-700,html[data-theme='dark'] .text-emerald-600{color:"+c+" !important}.bg-emerald-600,.bg-emerald-700,.theme-primary-bg,#modalAddToCartBtn:not(:disabled),.pc .td-add,#tdCartStickyBar .td-go-cart,#tdAiFloatBtn,.td-ai-send-btn{background-color:"+p+" !important;border-color:"+p+" !important}nav.souq-nav .nav-btn.active{color:"+p+" !important}html[data-theme='dark'] nav.souq-nav .nav-btn.active{color:"+c+" !important}#modalSizes button.theme-primary-bg,#modalColors button.theme-primary-bg{background-color:"+p+" !important;border-color:"+p+" !important;color:#fff !important}html[data-theme='dark'] #modalSizes button.theme-primary-bg,html[data-theme='dark'] #modalColors button.theme-primary-bg{background-color:"+p+" !important;border-color:"+c+" !important;color:#fff !important;box-shadow:0 0 0 2px var(--brand-primary-border-dark) !important}.td-trust-bar .td-tb-item svg{color:"+p+" !important}html[data-theme='dark'] .td-trust-bar .td-tb-item svg{color:"+c+" !important}.td-stock-badge.in-stock{background:var(--brand-primary-soft) !important;color:"+p+" !important;border-color:var(--brand-primary-border) !important}html[data-theme='dark'] .td-stock-badge.in-stock{background:var(--brand-primary-soft-dark) !important;color:"+c+" !important;border-color:var(--brand-primary-border-dark) !important}#tdHeroTrustStrip{color:"+p+" !important;border-color:var(--brand-primary-border) !important;background:var(--brand-primary-soft) !important}html[data-theme='dark'] #tdHeroTrustStrip{color:"+c+" !important;border-color:var(--brand-primary-border-dark) !important;background:var(--brand-primary-soft-dark) !important}header #headerBrandSub,#headerBrandSub,#footerBrandSub,#footerTagline,#footerBrandMark{color:var(--brand-support,"+p+") !important}html[data-theme='dark'] header #headerBrandSub,html[data-theme='dark'] #headerBrandSub{color:"+c+" !important}#tdBrowserAppBanner,.td-bab-banner{background:linear-gradient(135deg,"+l+" 0%,"+p+" 100%) !important;border-color:var(--brand-primary-border) !important}.td-bab-btn{color:"+p+" !important}.td-shein-tab.active::after{background:linear-gradient(90deg,"+p+",var(--brand-accent,"+c+")) !important}#tdCatRail .td-rail-item[data-rail='allcats'] .td-rail-ico{background:var(--brand-primary-soft) !important;color:"+p+" !important;border-color:var(--brand-primary-border) !important}html[data-theme='dark'] #tdCatRail .td-rail-item[data-rail='allcats'] .td-rail-ico{background:var(--brand-primary-soft-dark) !important;color:"+c+" !important;border-color:var(--brand-primary-border-dark) !important}#temuTrustBar{background:var(--brand-primary-soft) !important;border-color:var(--brand-primary-border) !important;color:"+p+" !important}html[data-theme='dark'] #temuTrustBar{background:var(--brand-primary-soft-dark) !important;border-color:var(--brand-primary-border-dark) !important;color:"+c+" !important}nav.souq-nav .nav-btn.is-active,.td-stp-nav-btn.is-active,.td-stp-nav-btn.text-stone-900{color:"+p+" !important}html[data-theme='dark'] nav.souq-nav .nav-btn.is-active,html[data-theme='dark'] .td-stp-nav-btn.is-active,html[data-theme='dark'] .td-stp-nav-btn.text-stone-900{color:"+c+" !important}.ai-prompt-bubble{border-bottom-color:var(--brand-extra,var(--brand-accent,"+p+")) !important}html:not([data-theme='dark']) body{background-color:#F8F9FA !important;color:#1c1917 !important}html:not([data-theme='dark']) .pc,html:not([data-theme='dark']) .td-allcat-vrow{background-color:#ffffff !important}#tdDraftPreviewBar{background:linear-gradient(90deg,"+p+","+l+") !important}#tdDrawerHero .tdh-title span{color:rgba(255,255,255,0.92) !important}.tdc-ic,#noonMenuBody > div > button > span:first-child > span:first-child{background:var(--brand-primary-soft) !important;color:"+p+" !important}html[data-theme='dark'] .tdc-ic,html[data-theme='dark'] #noonMenuBody > div > button > span:first-child > span:first-child{background:var(--brand-primary-soft-dark) !important;color:"+c+" !important}.td-cats-modal-badge,.td-allcat-vchev{background:var(--brand-primary-soft) !important;color:"+p+" !important}.td-allcat-vcnt{color:"+p+" !important}html[data-theme='dark'] .td-cats-modal-badge,html[data-theme='dark'] .td-allcat-vchev{background:var(--brand-primary-soft-dark) !important;color:"+c+" !important}html[data-theme='dark'] .td-allcat-vcnt{color:"+c+" !important}.td-cat-sort-pill.active{background:"+p+" !important;border-color:"+p+" !important;color:#ffffff !important}.td-cat-sort-pill.td-cat-filter-btn{background:var(--brand-primary-soft) !important;color:"+p+" !important;border-color:var(--brand-primary-border) !important}html[data-theme='dark'] .td-cat-sort-pill.active{background:"+p+" !important;border-color:"+c+" !important;color:#ffffff !important}html[data-theme='dark'] .td-cat-sort-pill.td-cat-filter-btn{background:var(--brand-primary-soft-dark) !important;color:"+c+" !important;border-color:var(--brand-primary-border-dark) !important}.bg-emerald-50{background-color:var(--brand-primary-soft) !important}.border-emerald-200,.border-emerald-300,.border-emerald-500{border-color:var(--brand-primary-border) !important}.text-emerald-800{color:"+p+" !important}html[data-theme='dark'] .text-emerald-800,html[data-theme='dark'] #tdFullSearchBody .td-fs-chip.bg-emerald-50{color:"+c+" !important}html[data-theme='dark'] #tdFullSearchBody .td-fs-chip.bg-emerald-50{background:var(--brand-primary-soft-dark) !important;border-color:var(--brand-primary-border-dark) !important}#aiSendBtn{background:linear-gradient(135deg,"+p+","+l+") !important}footer span[style*='#0f766e'],footer span[style*='#15803d']{color:"+p+" !important}html[data-theme='dark'] footer span[style*='#0f766e'],html[data-theme='dark'] footer span[style*='#15803d']{color:"+c+" !important}html[data-theme='dark'] .trendab-hdr-main{color:#f8fafc !important}#temuTrustBar .td-tb-item,#temuTrustBar .td-tb-item svg{color:"+p+" !important}html[data-theme='dark'] #temuTrustBar .td-tb-item,html[data-theme='dark'] #temuTrustBar .td-tb-item svg{color:"+c+" !important}.tdh-login,#tdDrawerAccountBtn{color:"+p+" !important}.tdh-login.is-signed,#tdDrawerAccountBtn.is-signed{color:#ffffff !important}#noonMenuPanel button[aria-label='إغلاق']{color:"+p+" !important}html[data-theme='dark'] #noonMenuPanel button[aria-label='إغلاق']{color:#f8fafc !important}#tdFullSearchInputWrap{border-color:var(--brand-primary-border) !important}#tdFsCamBtn{color:"+p+" !important}html[data-theme='dark'] #tdFsCamBtn{color:"+c+" !important}#tdFullSearchGo{background:"+p+" !important;color:#ffffff !important}.td-rail-all{background:var(--brand-primary-soft) !important;color:"+p+" !important}html[data-theme='dark'] .td-rail-all{background:var(--brand-primary-soft-dark) !important;color:"+c+" !important}.td-mini-bag{background:"+p+" !important;color:#ffffff !important}.td-cats-back-pill{background:var(--brand-primary-soft) !important;color:"+p+" !important;border-color:var(--brand-primary-border) !important}html[data-theme='dark'] .td-cats-back-pill{background:var(--brand-primary-soft-dark) !important;color:"+c+" !important;border-color:var(--brand-primary-border-dark) !important}.td-step-btn{border-color:"+p+" !important;color:"+p+" !important}.td-step-btn:active,.td-piece-tab.on,.td-crop-btn.on,.tsr-pill.active,.td-vs-pill.on{background:"+p+" !important;border-color:"+p+" !important;color:#ffffff !important}.td-vs-sort.on,#tdAliStatusBar{color:"+p+" !important}html[data-theme='dark'] .tsr-pill.active{background:"+p+" !important;border-color:"+c+" !important;color:#ffffff !important}html[data-theme='dark'] .trendab-hdr-ab{background:none !important;-webkit-text-fill-color:"+c+" !important;color:"+c+" !important}.trendab-hdr-ab{background:linear-gradient(135deg,"+c+","+p+") !important;-webkit-background-clip:text !important;-webkit-text-fill-color:transparent !important;color:"+p+" !important}#tdDrawerHero .tdh-name span,#tdDrawerHero .tdh-title span{color:rgba(255,255,255,0.92) !important}html[data-theme='dark'] .tdh-login,html[data-theme='dark'] #tdDrawerAccountBtn{background:#ffffff !important;color:"+p+" !important}html[data-theme='dark'] .td-shein-tab.active::after{background:linear-gradient(90deg,"+p+","+c+") !important}html body #tdProdJumpTabs button.on{color:"+p+" !important;border-bottom-color:"+p+" !important}html[data-theme='dark'] body #tdProdJumpTabs button.on{color:"+c+" !important;border-bottom-color:"+c+" !important}html:not([data-theme='dark']) #tdCatsTopBar{background:linear-gradient(135deg,"+l+" 0%,"+p+" 100%) !important}.td-perk-ico{background:var(--brand-primary-soft) !important;color:"+p+" !important}html[data-theme='dark'] .td-perk-ico{background:var(--brand-primary-soft-dark) !important;color:"+c+" !important}html body .td-cats-back-pill,html body #tdCatsBackToGrid,html body #tdCatsEmptyBack{background:var(--brand-primary-soft) !important;color:"+p+" !important;border-color:var(--brand-primary-border) !important}html[data-theme='dark'] body .td-cats-back-pill,html[data-theme='dark'] body #tdCatsBackToGrid,html[data-theme='dark'] body #tdCatsEmptyBack{background:var(--brand-primary-soft-dark) !important;color:"+c+" !important;border-color:var(--brand-primary-border-dark) !important}#allCatsModalBody .td-allcat-cnt{color:"+p+" !important}html[data-theme='dark'] #allCatsModalBody .td-allcat-cnt{color:"+c+" !important}.td-acc-header,.td-auth-hero{background:linear-gradient(135deg,"+l+" 0%,"+p+" 100%) !important;border-bottom-color:var(--brand-primary-border) !important}.td-stp-login-card{border-color:var(--brand-primary-border) !important}html[data-theme='dark'] .td-stp-login-card{border-color:var(--brand-primary-border-dark) !important}.td-stp-login-top{background:linear-gradient(145deg,"+l+" 0%,"+p+" 100%) !important}.td-acc-tab.is-active{color:"+p+" !important}html[data-theme='dark'] .td-acc-tab.is-active{background:linear-gradient(135deg,"+p+","+l+") !important;color:#ffffff !important;box-shadow:0 3px 10px var(--brand-primary-border-dark) !important}.td-acc-badge{background:var(--brand-primary-soft) !important;color:"+p+" !important}.td-acc-save-btn{background:linear-gradient(135deg,"+p+" 0%,"+l+" 100%) !important;box-shadow:0 6px 16px var(--brand-primary-border) !important}.td-acc-input:focus{border-color:"+p+" !important;box-shadow:0 0 0 3px var(--brand-primary-soft) !important}.td-ostep-ic{color:"+p+" !important}html[data-theme='dark'] .td-ostep-ic{background:var(--brand-primary-soft-dark) !important;color:"+c+" !important}.td-ostep-cnt,.td-avatar-cam{background:"+p+" !important;color:#ffffff !important}.td-hub-more{color:"+p+" !important}html[data-theme='dark'] .td-hub-more{color:"+c+" !important}.tfd-chip.active,.tfd-apply-btn,.tf-badge,.ts-all-btn,.tp-chip.active{background:"+p+" !important;border-color:"+p+" !important;color:#ffffff !important}.tfd-price-main,.tsr-cat{color:"+p+" !important}html[data-theme='dark'] .tfd-price-main,html[data-theme='dark'] .tsr-cat{color:"+c+" !important}.tfd-fill{background:linear-gradient(90deg,"+p+","+c+") !important}.tfd-thumb{border-color:"+p+" !important}.trendab-filter-trigger.has-filters,.ts-chip-hot{background:var(--brand-primary-soft) !important;border-color:var(--brand-primary-border) !important;color:"+p+" !important}html[data-theme='dark'] .trendab-filter-trigger.has-filters,html[data-theme='dark'] .ts-chip-hot{background:var(--brand-primary-soft-dark) !important;border-color:var(--brand-primary-border-dark) !important;color:"+c+" !important}.td-ali-box.dragging{border-color:"+c+" !important}html body #tdAiPop{background:linear-gradient(135deg,#ffffff 0%,var(--brand-primary-soft) 100%) !important;box-shadow:0 6px 18px rgba(15,23,42,.16),0 0 0 1px var(--brand-primary-border) !important}html[data-theme='dark'] body #tdAiPop{color:#f8fafc !important;background:linear-gradient(135deg,#1e293b 0%,"+l+" 100%) !important;box-shadow:0 6px 18px rgba(0,0,0,.5),0 0 0 1px var(--brand-primary-border-dark) !important}",t.brandColor&&document.querySelectorAll(".brand-title, .brand-sub, #footerBrandTitle").forEach((function(e){e.style.setProperty("color",t.brandColor,"important")})),t.brandName&&document.querySelectorAll(".brand-title, #footerBrandTitle").forEach((function(e){e.textContent=t.brandName})),t.brandSub&&document.querySelectorAll(".brand-sub, #footerBrandSub").forEach((function(e){e.textContent=t.brandSub})),t.footerTagline){var h=document.getElementById("footerTagline");h&&(h.textContent=t.footerTagline)}}}document.addEventListener("DOMContentLoaded",(function(){setTimeout((function(){window.state&&window.state.storeConfig&&e(window.state.storeConfig),async function(){if(t){!function(){if(!document.getElementById("tdDraftPreviewBar")){var t=document.createElement("div");t.id="tdDraftPreviewBar",t.style.cssText="position:sticky;top:0;z-index:9999;background:linear-gradient(90deg,#0f766e,#0d9488);color:#fff;padding:7px 12px;font-size:11.5px;font-weight:900;display:flex;align-items:center;justify-content:space-between;gap:8px;box-shadow:0 4px 12px rgba(0,0,0,0.2);",t.innerHTML='<span>وضع المعاينة الخاصة — مسودة غير منشورة للزبائن</span><button type="button" data-td-click="resetToPathname" style="background:rgba(255,255,255,0.22);color:#fff;border:1px solid rgba(255,255,255,0.35);border-radius:999px;padding:3px 10px;font-size:11px;font-weight:800;cursor:pointer;">خروج</button>',document.body.insertBefore(t,document.body.firstChild)}}();try{var n=await fetch("https://bushra-online-4f2d7-default-rtdb.firebaseio.com/storeConfigDraft.json?t="+Date.now(),{cache:"no-store"});if(!n.ok)return;var o=await n.json();if(o&&"object"==typeof o){if(window.state&&(window.state.storeConfig=o),"function"==typeof window.applyStoreConfig)try{window.applyStoreConfig()}catch(t){}if("function"==typeof window.applyStoreConfigToDom)try{window.applyStoreConfigToDom()}catch(t){}if(e(o),"function"==typeof window.renderShop)try{window.renderShop()}catch(t){}}}catch(t){}}}()}),350)}))}(),"function"!=typeof window.toggleWishlist&&(window.toggleWishlist=function(t){if(t&&window.state){Array.isArray(window.state.wishlist)||(window.state.wishlist=[]);var e=String(t),n=window.state.wishlist.indexOf(e);-1===n?window.state.wishlist.push(e):window.state.wishlist.splice(n,1);var o=-1===n;document.querySelectorAll('[data-cat-wish="'+e+'"], [data-vp-wish="'+e+'"]').forEach((function(t){t.classList.toggle("liked",o),t.innerHTML=window.tdHeartSvg(o)}));try{window.TrendABAndroid&&window.TrendABAndroid.hapticTap&&window.TrendABAndroid.hapticTap()}catch(t){}try{"function"==typeof saveState&&saveState()}catch(t){}try{"function"==typeof updateBadges&&updateBadges()}catch(t){}"function"==typeof window.showToast&&window.showToast(o?"أُضيف للمفضلة":"أُزيل من المفضلة")}}),function(){if(!window.__tdV255Booted){window.__tdV255Booted=!0,document.addEventListener("load",(function(t){e(t.target)}),!0),document.addEventListener("error",(function(t){var e=t.target;if(e&&"IMG"===e.tagName){var n=e.getAttribute("data-td-retry-src")||e.currentSrc||e.src||"";if(n&&0!==n.indexOf("data:")){var o=Number(e.dataset.tdRetryCnt||0);o<1&&!1!==navigator.onLine&&(e.dataset.tdRetryCnt=String(o+1),setTimeout((function(){try{if(document.body.contains(e)&&(!e.complete||0===e.naturalWidth)){var t=n.replace(/([?&])r=\d+/g,"").replace(/[?&]$/,"");e.src=t}}catch(t){}}),5000))}}}),!0),"loading"===document.readyState?document.addEventListener("DOMContentLoaded",n):n(),setInterval((function(){document.hidden||n()}),45e3),window.addEventListener("online",(function(){document.querySelectorAll("img[data-td-retry-src],img.td-img-hidden").forEach((function(t){var e=t.getAttribute("data-td-retry-src")||t.src;if(e&&0!==e.indexOf("data:")){t.dataset.tdRetryCnt="0";var n=e.replace(/([?&])r=\d+/g,"").replace(/[?&]$/,"");try{t.src=n}catch(t){}}}))}));var t=window.openMyAccountModal;"function"==typeof t&&(window.openMyAccountModal=function(){var e=t.apply(this,arguments);try{var n=JSON.parse(localStorage.getItem("trendab_my_orders_v1")||"[]");if(n.length){var o=(void 0!==CLOUD_DB_URL&&CLOUD_DB_URL?CLOUD_DB_URL:"https://bushra-online-4f2d7-default-rtdb.firebaseio.com").replace(/\/$/,"");Promise.all(n.slice(0,15).map((function(t){if(!t||!t.id)return Promise.resolve(!1);var e=encodeURIComponent(t.id),n=Date.now();return (window.tdFetchOrderStatusSafe?window.tdFetchOrderStatusSafe(t.id,t.phone||"").then((function(d){return d?{ok:!0,d:d}:{ok:!1,d:null}})):fetch(o+"/orderStatus/"+e+".json?t="+n,{cache:"no-store"}).then((function(t){return t.ok?t.json().then((function(t){return{ok:!0,d:t}})):{ok:!1,d:null}}))).then((function(e){if(e.ok&&e.d&&e.d.deleted){return t._tdDel=!0,!0}if(e.ok&&e.d&&e.d.status){if(e.d.status!==t.status){if(t.status=e.d.status,window.state&&Array.isArray(window.state.orders)){var n=window.state.orders.find((function(e){return e&&e.id===t.id}));n&&(n.status=e.d.status)}return!0}return!1}return!1})).catch((function(){return!1}))}))).then((function(t){if(t.some(Boolean)){var _kept=n.filter((function(x){return x&&!x._tdDel}));var _delIds=n.filter((function(x){return x&&x._tdDel})).map((function(x){return x.id}));if(_delIds.length&&window.state&&Array.isArray(window.state.orders)){window.state.orders=window.state.orders.filter((function(x){return x&&_delIds.indexOf(x.id)===-1}))}localStorage.setItem("trendab_my_orders_v1",JSON.stringify(_kept)),"function"==typeof window.saveState&&window.saveState(),"function"==typeof window.renderMyAccountOrders&&window.renderMyAccountOrders()}}))}var r=JSON.parse(localStorage.getItem("trendab_my_inquiries_v1")||"[]");if(r.length){var a=(void 0!==CLOUD_DB_URL&&CLOUD_DB_URL?CLOUD_DB_URL:"https://bushra-online-4f2d7-default-rtdb.firebaseio.com").replace(/\/$/,"");Promise.all(r.slice(0,20).map((function(t){return t&&t.id?(window.tdFetchOrderStatusSafe?window.tdFetchOrderStatusSafe(t.id,t.phone||""):fetch(a+"/orderStatus/"+encodeURIComponent(t.id)+".json?t="+Date.now(),{cache:"no-store"}).then((function(t){return t.ok?t.json():null}))).then((function(e){return e?e.deleted?{act:"drop",inq:t}:!e.status||/استفسار|inquiry/i.test(String(e.status))||/ملغي/i.test(String(e.status))?e.status&&/ملغي/i.test(String(e.status))?{act:"drop",inq:t}:{act:"keep",inq:t}:{act:"promote",inq:t,status:e.status}:{act:"keep",inq:t}})).catch((function(){return{act:"keep",inq:t}})):Promise.resolve({act:"keep",inq:t})}))).then((function(t){var e=t.filter((function(t){return"promote"===t.act})),n=t.filter((function(t){return"keep"===t.act})).map((function(t){return t.inq})),o=t.filter((function(t){return"drop"===t.act})).length;if((e.length||o)&&localStorage.setItem("trendab_my_inquiries_v1",JSON.stringify(n)),e.length){var r=[];try{r=JSON.parse(localStorage.getItem("trendab_my_orders_v1")||"[]")}catch(t){}e.forEach((function(t){(r=r.filter((function(e){return e&&e.id!==t.inq.id}))).unshift({id:t.inq.id,status:t.status,date:t.inq.date||(new Date).toLocaleDateString("ar-SY"),items:t.inq.items||[]})})),localStorage.setItem("trendab_my_orders_v1",JSON.stringify(r.slice(0,30))),"function"==typeof window.renderMyAccountOrders&&window.renderMyAccountOrders()}}))}}catch(t){}return e})}function e(t){if(t&&"IMG"===t.tagName){t.classList.remove("td-img-hidden");var e=t.closest(".pc-img-wrap,#modalGalleryWrap,.tsr-img-wrap,.td-fs-card>div:first-child,.td-sim-card,.td-v203-rec-img-wrap");e&&e.classList.add("td-img-loaded")}}function n(){document.querySelectorAll(".pc-img-wrap img,#modalGalleryWrap img,.tsr-img-wrap img,.td-fs-card img,.td-sim-card img,.td-v203-rec-img-wrap img").forEach((function(t){t.complete&&t.naturalWidth>0&&e(t)}))}}(),function(){if(!window.__tdShamCashV258){window.__tdShamCashV258=!0;var t="SYP",e="";if(window.tdRefreshShamCashBox=function(){if(document.getElementById("tdShamCashBox")){var e=r();e&&(t="SYP");var n=document.getElementById("tdShamCashCurrencyRow"),o=document.getElementById("tdShamCashGlobalLock");n&&(n.style.display=e?"none":"flex"),o&&o.classList.toggle("hidden",!e),document.querySelectorAll(".td-sc-cur-btn").forEach((function(e){var n=e.getAttribute("data-sc-cur")===t;e.classList.toggle("bg-stone-900",n),e.classList.toggle("text-white",n),e.classList.toggle("bg-white",!n),e.classList.toggle("text-stone-700",!n)}));var a=function(){try{var t=(window.state&&Array.isArray(window.state.cart)?window.state.cart:[]).filter((function(t){return t&&!1!==t.selected})).reduce((function(t,e){var p=Number(e.priceUsd||0)*Number(e.qty||1);var r=("function"==typeof window.tdResolveRate)?window.tdResolveRate(e):(window.state&&Number(window.state.exchangeRate)||156);var rnd=("function"==typeof window.tdRoundSyp)?window.tdRoundSyp:Math.round;return t+rnd(p*r)}),0),e=Number(window.__tdActiveCouponPct||0),rnd=("function"==typeof window.tdRoundSyp)?window.tdRoundSyp:Math.round;return e>0?rnd(t*Math.max(0,1-e/100)):rnd(t)}catch(t){return 0}}(),i=document.getElementById("tdShamCashTotalBadge"),d=Math.round(a).toLocaleString("en-US")+" ل.س";i&&(i.textContent=d);var s=window.state&&window.state.storeConfig||{},c=String(s.shamCashName||"").trim()||"تريند أَب — TrendAB",l=String(s.shamCashNumber||"").trim()||"—",u=String(s.shamCashQr||"").trim(),p=document.getElementById("tdShamCashNameVal"),f=document.getElementById("tdShamCashNumVal"),m=document.getElementById("tdShamCashQrWrap"),g=document.getElementById("tdShamCashQrImg");p&&(p.textContent=c),f&&(f.textContent=l);var h=document.getElementById("tdCopyShamCashBtn");h&&h.classList.toggle("hidden",!l||"—"===l),m&&g&&(u?(g.src=u,m.classList.remove("hidden")):m.classList.add("hidden")),window.__tdShamCashMeta={currency:t,amountText:d}}},window.tdToggleShamCashBox=function(){var t=document.getElementById("tdShamCashBox"),e=document.getElementById("tdShamCashChevron");if(t){var n=t.classList.contains("hidden");t.classList.toggle("hidden",!n),e&&(e.textContent=n?"إخفاء ▴":"فتح التفاصيل ▾"),n&&window.tdRefreshShamCashBox()}},document.addEventListener("click",(function(e){var n=e.target.closest(".td-sc-cur-btn");if(n){if(r())return;return t="SYP",void window.tdRefreshShamCashBox()}if(e.target.closest("#tdCopyShamCashBtn")){var o=(document.getElementById("tdShamCashNumVal")?.textContent||"").trim();return o&&"—"!==o?void(navigator.clipboard&&navigator.clipboard.writeText&&navigator.clipboard.writeText(o).then((function(){"function"==typeof window.showToast&&window.showToast("تم نسخ رقم شام كاش ✓")})).catch((function(){}))):void("function"==typeof window.showToast&&window.showToast("يرجى إضافة رقم شام كاش من لوحة الإدارة أولاً"))}if(e.target.closest("#tdSaveShamCashQrBtn")){var a=document.getElementById("tdShamCashQrImg");if(a&&a.src){var i=document.createElement("a");i.href=a.src,i.download="TrendAB-ShamCash-QR.png",document.body.appendChild(i),i.click(),i.remove(),"function"==typeof window.showToast&&window.showToast("تم حفظ صورة الباركود ✓")}}})),document.addEventListener("change",(function(t){if(t.target&&"tdShamCashReceiptFile"===t.target.id){var n=t.target.files&&t.target.files[0],o=document.getElementById("tdShamCashReceiptName");if(!n)return e="",void(o&&(o.textContent=""));o&&(o.textContent="جاري تجهيز الإشعار...");var r=new FileReader;r.onload=function(t){var n=new Image;n.onload=function(){var t=Math.min(1,460/(n.width||460)),r=document.createElement("canvas");r.width=Math.round((n.width||400)*t),r.height=Math.round((n.height||400)*t),r.getContext("2d").drawImage(n,0,0,r.width,r.height),e=r.toDataURL("image/jpeg",.68),window.__tdShamCashReceipt=e,o&&(o.textContent="✓ تم إرفاق الإشعار")},n.src=t.target.result},r.readAsDataURL(n)}})),"function"==typeof window.renderCart){var n=window.renderCart;window.renderCart=function(){var t=n.apply(this,arguments);return setTimeout(window.tdRefreshShamCashBox,40),t}}if("function"==typeof window.submitOrder){var o=window.submitOrder;window.submitOrder=function(t){var n=document.getElementById("tdShamCashBox"),r=document.getElementById("tdShamCashTxId"),a=(r&&r.value||"").trim(),i=window.__tdShamCashReceipt||e||"";if(!t&&n&&!n.classList.contains("hidden")){if(!a&&!i)return r&&(r.style.borderColor="#e11d48"),void("function"==typeof window.showToast&&window.showToast("يرجى إدخال رقم عملية شام كاش أو إرفاق صورة الإشعار"));r&&(r.style.borderColor="")}var d=window.state&&window.state.orders&&window.state.orders[0]&&window.state.orders[0].id||"",s=o.apply(this,arguments);try{if(!t&&(a||i)&&window.state&&window.state.orders&&window.state.orders[0]&&window.state.orders[0].id!==d){var c=window.state.orders[0],l=window.__tdShamCashMeta||{};c.paymentMethod="shamcash",c.shamCashCurrency="SYP",c.shamCashAmountText=l.amountText||"",a&&(c.shamCashTxId=a),i&&(c.shamCashReceipt=i),c.notes=(c.notes?c.notes+"\n":"")+"شام كاش ("+(c.shamCashAmountText||"")+")"+(a?" — رقم العملية: "+a:""),"function"==typeof window.saveState&&window.saveState(),"function"==typeof window.pushOrderToCloud&&window.pushOrderToCloud(c),r&&(r.value=""),e="",window.__tdShamCashReceipt="";var u=document.getElementById("tdShamCashReceiptName");u&&(u.textContent="")}}catch(t){}return s}}}function r(){try{return(window.state&&Array.isArray(window.state.cart)?window.state.cart:[]).filter((function(t){return t&&!1!==t.selected})).some((function(t){return"function"==typeof window.tdIsGlobalCartItem&&window.tdIsGlobalCartItem(t)}))}catch(t){return!1}}}(),function(){if(!window.__tdV260RevUpgrade){window.__tdV260RevUpgrade=!0,window.tdHasDeliveredProduct=function(t){try{var e=JSON.parse(localStorage.getItem("trendab_my_orders_v1")||"[]"),n=window.state&&Array.isArray(window.state.orders)?window.state.orders:[],o=e.concat(n),r=window.state&&Array.isArray(window.state.products)?window.state.products.find((function(e){return String(e.id)===String(t)})):null,a=r?String(r.name||"").trim():"";return o.some((function(e){if(!e)return!1;var n=String(e.status||"");return!!/تم التسليم|تم التوصيل|سُلّم|delivered/i.test(n)&&Array.isArray(e.items)&&e.items.some((function(e){return String(e.id||"")===String(t)||String(e.productId||"")===String(t)||a&&String(e.name||"").trim()===a}))}))}catch(t){return!1}};var t=window.tdLoadProductReviews;"function"==typeof t&&(window.tdLoadProductReviews=async function(e){var n=await t.apply(this,arguments);try{var o=document.getElementById("tdToggleRevFormBtn"),r=(document.getElementById("tdReviewsBox"),window.tdHasDeliveredProduct(e));o&&(o.style.display=r?"":"none")}catch(t){}return n}),document.addEventListener("click",(function(t){}));var e=window.renderMyAccountOrders;"function"==typeof e&&(window.renderMyAccountOrders=function(){var t=e.apply(this,arguments);try{var n=document.getElementById("myAccOrdersList"),o=JSON.parse(localStorage.getItem("trendab_my_orders_v1")||"[]");n&&Array.from(n.querySelectorAll(".td-order-track-card")).forEach((function(t){var e=t.querySelector("span"),n=e?String(e.textContent||"").trim():"",r=o.find((function(t){return t&&String(t.id)===n}));if(r&&/تم التسليم|تم التوصيل|سُلّم|delivered/i.test(String(r.status||""))&&!t.querySelector(".td-ord-rate-btn")){var a=r.items&&r.items[0]||null;if(a){var i=window.state&&Array.isArray(window.state.products)?window.state.products.find((function(t){return String(t.id)===String(a.id||a.productId)||t.name===a.name})):null;if(i){var d=document.createElement("button");d.type="button",d.className="td-ord-rate-btn",d.textContent="قيّم المنتج",d.style.cssText="margin-right:6px;padding:5px 10px;border-radius:9px;background:#0f766e;color:#fff;font-size:11px;font-weight:800;border:none;cursor:pointer;",d.onclick=function(){"function"==typeof window.closeMyAccountModal&&window.closeMyAccountModal(),"function"==typeof window.openProductModal&&(window.openProductModal(i.id),setTimeout((function(){var t=document.getElementById("tdReviewsBox");t&&t.scrollIntoView&&t.scrollIntoView({behavior:"smooth",block:"center"});var e=document.getElementById("tdToggleRevFormBtn");e&&"none"!==e.style.display&&e.click()}),260))},t.appendChild(d)}}}}))}catch(t){}return t})}}(),function(){if(!window.__tdV262Patch){window.__tdV262Patch=!0,window.tdOpenShamCashPage=function(){var t=function(){var t=document.getElementById("custName"),e=document.getElementById("custPhone"),n=document.getElementById("custAddress");[t,e,n].forEach((function(t){t&&(t.style.borderColor="")}));var o=(t&&t.value||"").trim(),r=(e&&e.value||"").trim(),a=(n&&n.value||"").trim(),i=r.replace(/\D/g,""),d=o.split(/\s+/).filter((function(t){return t.length>=2})),s="";window.state&&Array.isArray(window.state.cart)&&window.state.cart.length?d.length<2||/(.)\1{3,}/.test(o)?(t&&(t.style.borderColor="#e11d48"),s="يرجى كتابة الاسم الكامل مع الكنية بشكل صحيح (مثال: سارة الأحمد)"):!(function(raw){var s=String(raw||"").replace(/[\u0660-\u0669]/g,function(d){return String.fromCharCode(d.charCodeAt(0)-1584);}).replace(/[\u06F0-\u06F9]/g,function(d){return String.fromCharCode(d.charCodeAt(0)-1728);});var d=s.replace(/\D/g,"");if(!d)return !1;var n=0===d.indexOf("00")?d.slice(2):d;if(/^96309\d{8}$/.test(n))n="963"+n.slice(4);if(n.length<8||n.length>15)return !1;if(/^(\d)\1+$/.test(n))return !1;if(/^(123456789|0123456789|1234567890|9876543210|0987654321)$/.test(n))return !1;if(/^09/.test(d))return 10===d.length;if(/^963/.test(n))return /^9639\d{8}$/.test(n)||/^963\d{8,9}$/.test(n);return !0;})(r)?(e&&(e.style.borderColor="#e11d48"),s="يرجى إدخال رقم واتساب/هاتف حقيقي وصحيح (مثال: 09xxxxxxxx)"):(a.length<6||/(.)\1{4,}/.test(a))&&(n&&(n.style.borderColor="#e11d48"),s="يرجى كتابة العنوان الكامل (المحافظة، الحي، نقطة علام واضحة)"):s="السلة فارغة، أضف منتجاً أولاً";var c=document.getElementById("checkoutInlineErr");return s?(c&&(c.textContent=""+s,c.style.display="block"),"function"==typeof window.showToast&&window.showToast(s),!1):(c&&(c.style.display="none"),{name:o,phone:r,address:a})}();if(t){var e=document.getElementById("tdShamCashModal");if(e){var n=document.getElementById("tdShamCashCustSummary");n&&(n.innerHTML="<div>"+t.name+' • <span dir="ltr">'+t.phone+"</span></div><div>"+t.address+"</div>"),"function"==typeof window.tdRefreshShamCashBox&&window.tdRefreshShamCashBox(),e.parentElement!==document.body&&document.body.appendChild(e),e.classList.remove("hidden"),e.classList.add("flex"),document.documentElement.classList.add("td-modal-lock","td-shamcash-open"),document.body.classList.add("td-modal-lock");var o=document.getElementById("tdShamCashSheet");o&&(o.scrollTop=0),"function"==typeof window.tdSyncModalScrollLock&&window.tdSyncModalScrollLock()}}},window.tdCloseShamCashPage=function(){var t=document.getElementById("tdShamCashModal");t&&(t.classList.add("hidden"),t.classList.remove("flex")),document.documentElement.classList.remove("td-shamcash-open"),"function"==typeof window.tdSyncModalScrollLock?window.tdSyncModalScrollLock():(document.documentElement.classList.remove("td-modal-lock"),document.body.classList.remove("td-modal-lock"))},document.addEventListener("click",(async function(t){if(t.target&&t.target.closest("#tdShareShamCashQrBtn")){var e=document.getElementById("tdShamCashQrImg");if(!e||!e.src)return;try{var n=await fetch(e.src),o=await n.blob(),r=new File([o],"TrendAB-ShamCash-QR.png",{type:o.type||"image/png"});if(navigator.canShare&&navigator.canShare({files:[r]}))return void await navigator.share({files:[r],title:"باركود الدفع — TrendAB ShamCash"})}catch(t){}var a=document.createElement("a");a.href=e.src,a.download="TrendAB-ShamCash-QR.png",document.body.appendChild(a),a.click(),a.remove(),"function"==typeof window.showToast&&window.showToast("تم حفظ الباركود — افتحه داخل تطبيق شام كاش ✓")}}));var t=window.submitOrder;"function"==typeof t&&(window.submitOrder=function(e){var n=window.state&&window.state.orders&&window.state.orders[0]&&window.state.orders[0].id||"",o=t.apply(this,arguments);return setTimeout((function(){var t=window.state&&window.state.orders&&window.state.orders[0]&&window.state.orders[0].id||"";!e&&t&&t!==n&&window.tdCloseShamCashPage()}),80),o}),setInterval((function(){if(!document.hidden){var t=document.getElementById("productModal");t&&!t.classList.contains("hidden")&&e()}}),450),document.addEventListener("load",(function(t){t.target&&t.target.closest&&t.target.closest("#modalGalleryTrack")&&e()}),!0)}function e(){var t=document.getElementById("modalGalleryWrap"),e=document.getElementById("modalGalleryTrack"),n=document.getElementById("modalImgCounter");if(t&&e){var o=e.querySelectorAll("img");if(o.length){var r=n?(n.textContent||"").match(/(\d+)\s*\//):null,a=o[r?Math.max(0,Math.min(o.length-1,Number(r[1])-1)):0];a&&a.complete&&a.naturalWidth>0?t.classList.add("td-img-loaded"):t.classList.remove("td-img-loaded")}}}}(),function(){if(!window.__tdV263ShamCash){window.__tdV263ShamCash=!0;var t=1,e=window.tdRefreshShamCashBox;window.tdRefreshShamCashBox=function(){"function"==typeof e&&e.apply(this,arguments);try{var n=window.state&&window.state.storeConfig||{},o=Boolean(n.shamCashNumber2&&String(n.shamCashNumber2).trim()||n.shamCashQr2&&String(n.shamCashQr2).trim()),r=document.getElementById("tdShamCashAcctSwitch");if(r){r.classList.toggle("hidden",!o);var a=r.querySelector('[data-sc-acct="1"]'),i=r.querySelector('[data-sc-acct="2"]');a&&(a.textContent=n.shamCashName&&String(n.shamCashName).trim()||"الحساب الأول"),i&&(i.textContent=n.shamCashName2&&String(n.shamCashName2).trim()||"الحساب الثاني"),[a,i].forEach((function(e,n){if(e){var o=n+1===t;e.classList.toggle("bg-teal-700",o),e.classList.toggle("text-white",o),e.classList.toggle("bg-white",!o),e.classList.toggle("text-stone-700",!o)}}))}o||(t=1);var d=2===t?String(n.shamCashName2||"").trim()||"الحساب الثاني — TrendAB":String(n.shamCashName||"").trim()||"تريند أَب — TrendAB",s=2===t?String(n.shamCashNumber2||"").trim()||"—":String(n.shamCashNumber||"").trim()||"—",c=2===t?String(n.shamCashQr2||"").trim():String(n.shamCashQr||"").trim(),l=document.getElementById("tdShamCashNameVal"),u=document.getElementById("tdShamCashNumVal"),p=document.getElementById("tdShamCashQrWrap"),f=document.getElementById("tdShamCashQrImg");l&&(l.textContent=d),u&&(u.textContent=s);var m=document.getElementById("tdCopyShamCashBtn");m&&m.classList.toggle("hidden",!s||"—"===s),p&&f&&(c?(f.src=c,p.classList.remove("hidden")):p.classList.add("hidden")),window.__tdShamCashMeta&&(window.__tdShamCashMeta.accountLabel=d+(s&&"—"!==s?" ("+s+")":""))}catch(t){}},document.addEventListener("click",(function(e){var n=e.target.closest(".td-sc-acct-btn");n&&(t=Number(n.getAttribute("data-sc-acct")||1),window.tdRefreshShamCashBox())}));var n=window.submitOrder;"function"==typeof n&&(window.submitOrder=function(t){var e=document.getElementById("tdShamCashModal"),o=e&&!e.classList.contains("hidden");if(!t&&o&&!window.__tdShamCashReceipt){var r=document.getElementById("tdShamCashReceiptName");return r&&(r.textContent="إرفاق صورة الإشعار إجباري",r.className="text-[11px] text-rose-600 font-extrabold"),void("function"==typeof window.showToast&&window.showToast("يرجى إرفاق صورة إشعار التحويل أولاً لتأكيد الدفع"))}var a=window.state&&window.state.orders&&window.state.orders[0]&&window.state.orders[0].id||"",i=n.apply(this,arguments);try{if(!t&&window.state&&window.state.orders&&window.state.orders[0]&&window.state.orders[0].id!==a){var d=window.state.orders[0],s=window.__tdShamCashMeta||{};s.accountLabel&&(d.shamCashAccount=s.accountLabel,d.notes=(d.notes?d.notes+"\n":"")+"الحساب المحوّل إليه: "+s.accountLabel,"function"==typeof window.saveState&&window.saveState(),"function"==typeof window.pushOrderToCloud&&window.pushOrderToCloud(d))}}catch(t){}return i})}}(),"serviceWorker"in navigator&&!window.__tdSwAutoV264&&(window.__tdSwAutoV264=!0,navigator.serviceWorker.getRegistration().then((function(t){if(t)try{t.update()}catch(t){}})).catch((function(){}))),function(){if(window.tdResolveVariantImage=function(t,e){if(!t)return"";var n=(e||(void 0!==window.selectedModalColor?window.selectedModalColor:"")||"").trim(),o=Array.isArray(t.images)&&t.images.length?t.images.filter(Boolean):t.image?[t.image]:[],r=document.getElementById("productModal");if(r&&!r.classList.contains("hidden")){var a=document.querySelector("#modalColors button.theme-primary-bg img");if(a&&a.getAttribute("src"))return a.getAttribute("src");if(n){var i=document.querySelector('#modalColors button[data-color="'+n.replace(/"/g,'"')+'"] img');if(i&&i.getAttribute("src"))return i.getAttribute("src")}}if(n&&t.colorImages&&t.colorImages[n])return t.colorImages[n];if(n&&Array.isArray(t.colors)){var d=t.colors.find((function(t){return t&&"object"==typeof t&&(t.name===n||t.label===n)&&t.image}));if(d)return d.image}var s=n.match(/^شكل\s*(\d+)$/);if(s){var c=Math.max(0,parseInt(s[1],10)-1);if(o[c])return o[c]}var l=document.getElementById("productModal");if(l&&!l.classList.contains("hidden")){var u=document.querySelector("#modalColors button.theme-primary-bg img");if(u&&u.src)return u.src;var p=document.getElementById("modalImgCounter"),f=document.getElementById("modalGalleryTrack");if(p&&f){var m=(p.textContent||"").match(/(\d+)\s*\//),g=m?Math.max(0,parseInt(m[1],10)-1):0,h=f.querySelectorAll("img");if(h[g]&&h[g].src)return h[g].src}}return t.image||o[0]||""},window.tdSyncModalScrollLock=function(){try{var t=["tdShamCashModal","productModal","myAccountModal","tdTrackModal","tdVisualSearchModal","tdAiModal","tdReviewModal","tdLightbox","cartModal","adminModal"].some((function(t){var e=document.getElementById(t);return e&&!e.classList.contains("hidden")&&"none"!==e.style.display})),e=document.getElementById("menuDrawer");e&&(e.classList.contains("open")||!e.classList.contains("hidden")&&!e.classList.contains("translate-x-full")&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().left>=0&&e.getBoundingClientRect().left<window.innerWidth)&&(t=!0),document.documentElement.classList.toggle("td-modal-lock",t),document.body.classList.toggle("td-modal-lock",t)}catch(t){}},"undefined"!=typeof MutationObserver){var t=new MutationObserver((function(){window.tdSyncModalScrollLock()}));document.addEventListener("DOMContentLoaded",(function(){["tdShamCashModal","productModal","myAccountModal","tdTrackModal","tdVisualSearchModal","tdAiModal","tdReviewModal","tdLightbox","menuDrawer"].forEach((function(e){var n=document.getElementById(e);n&&t.observe(n,{attributes:!0,attributeFilter:["class","style"]})}))}))}}(),window.tdResolveCartItemImage=function(t){if(!t)return"";try{var e=String(t.size||"").split("•"),n=e.length>1?e[e.length-1].trim():"";if(!n&&t.color&&(n=String(t.color).trim()),n&&window.state&&Array.isArray(window.state.products)){var o=window.state.products.find((function(e){return e&&e.id===t.productId}));if(o){if(o.colorImages&&o.colorImages[n])return o.colorImages[n];if(Array.isArray(o.colors)){var r=o.colors.find((function(t){return t&&"object"==typeof t&&(t.name===n||t.label===n)&&t.image}));if(r)return r.image}var a=n.match(/^شكل\s*(\d+)$/);if(a){var i=Math.max(0,parseInt(a[1],10)-1),d=Array.isArray(o.images)&&o.images.length?o.images.filter(Boolean):o.image?[o.image]:[];if(d[i])return d[i]}}}}catch(t){}return t.image||""},function(){function t(){var e=document.getElementById("modalGalleryWrap"),n=document.getElementById("modalGalleryTrack");if(e&&n){var o=n.querySelectorAll("img");if(o.length){var r=document.getElementById("modalImgCounter"),a=0;if(r){var i=(r.textContent||"").match(/(\d+)\s*\//);i&&(a=Math.max(0,parseInt(i[1],10)-1))}var d=o[a]||o[0];d&&d.complete&&d.naturalWidth>0?e.classList.add("td-img-loaded"):(e.classList.remove("td-img-loaded"),d&&!d.__tdLoadBound&&(d.__tdLoadBound=!0,d.addEventListener("load",t,{once:!0}),d.addEventListener("error",(function(){d.__tdRetried||!1===navigator.onLine||(d.__tdRetried=!0,setTimeout((function(){try{var t=new URL(d.src,location.href);t.searchParams.set("_r","1"),d.src=t.toString()}catch(t){}}),900))}),{once:!0})))}else e.classList.remove("td-img-loaded")}}if(document.addEventListener("load",(function(e){e.target&&"IMG"===e.target.tagName&&e.target.closest&&e.target.closest("#modalGalleryTrack")&&t()}),!0),"function"==typeof window._modalSetImg&&!window.__tdGalWmHooked){window.__tdGalWmHooked=!0;var e=window._modalSetImg;window._modalSetImg=function(){var n=e.apply(this,arguments);return setTimeout(t,30),n}}if("function"==typeof window.openProductModal&&!window.__tdGalOpenWmHooked){window.__tdGalOpenWmHooked=!0;var n=window.openProductModal;window.openProductModal=function(){var e=n.apply(this,arguments);return setTimeout(t,30),e}}}(),function(){if(!window.__tdV302Installed){if(window.__tdV302Installed=!0,window.tdCartIsAllGlobal=function(){try{var t=(window.state&&Array.isArray(window.state.cart)?window.state.cart:[]).filter((function(t){return t&&!1!==t.selected}));return!!t.length&&t.every((function(t){return"function"==typeof window.tdIsGlobalCartItem&&window.tdIsGlobalCartItem(t)}))}catch(t){return!1}},window.tdSyncShamCashAvailability=function(){var t=window.state&&Array.isArray(window.state.cart)?window.state.cart:[],e=window.tdCartIsAllGlobal(),n=document.getElementById("tdOpenShamCashPageBtn"),o=document.getElementById("tdLocalWaOnlyNote"),r=document.getElementById("tdCartPayHint");n&&n.classList.toggle("hidden",!e),o&&o.classList.toggle("hidden",!(t.length>0&&!e)),r&&(r.innerHTML=e?"<b>طلبك عالمي:</b> يمكنك الدفع الفوري عبر <b>شام كاش</b> أو تثبيت الطلب والتنسيق المباشر مع فريق المتجر.":"ثبّت طلبك مباشرة داخل التطبيق للتنسيق المباشر مع فريق المتجر وتأكيد توفر المقاس واللون والدفع والتوصيل بكل أمان.")},"function"==typeof window.renderCart){var t=window.renderCart;window.renderCart=function(){var e=t.apply(this,arguments);try{window.tdSyncShamCashAvailability()}catch(t){}return e}}if("function"==typeof window.tdOpenShamCashPage){var e=window.tdOpenShamCashPage;window.tdOpenShamCashPage=function(){if(window.tdCartIsAllGlobal())return e.apply(this,arguments);"function"==typeof window.showToast&&window.showToast("الدفع الفوري متاح للمنتجات العالمية فقط — ثبّت طلبك مباشرة لتأكيد المقاس واللون")}}if("function"==typeof window.tdRefreshShamCashBox){var n=window.tdRefreshShamCashBox;window.tdRefreshShamCashBox=function(){var t=n.apply(this,arguments);try{var e=document.getElementById("tdShamCashCurrencyRow"),o=document.getElementById("tdShamCashGlobalLock");e&&(e.style.display="none"),o&&(o.classList.remove("hidden"),o.textContent="الدفع الفوري عبر شام كاش متاح للمنتجات العالمية فقط.")}catch(t){}return t}}var o=0;if(window.tdLayoutWaterfall=function(t){if(t){var e=[],n=[];if(Array.prototype.forEach.call(t.children,(function(t){t&&(t.classList.contains("td-wf-col")?Array.prototype.forEach.call(t.children,(function(t){t&&(t.classList.contains("pc")||"ARTICLE"===t.tagName)&&e.push(t)})):t.classList.contains("pc")||"ARTICLE"===t.tagName?e.push(t):"tdBootSkeleton"!==t.id&&n.push(t))})),e.length){var o=function(t){var e=window.innerWidth||375;return t&&"productGrid"===t.id&&e>=1280?5:e>=1024?4:e>=640?3:2}(t),r=t.querySelectorAll(":scope > .td-wf-col");if(r.length===o&&t.classList.contains("td-wf-active")){var a=0;if(r.forEach((function(t){a+=t.children.length})),a===e.length&&!t.querySelector(":scope > .pc, :scope > article"))return}for(var d=[],s=0;s<o;s++){var c=document.createElement("div");c.className="td-wf-col",d.push(c)}var _wfH=e.map((function(x){return x.offsetHeight||280})),_wfColH=[];for(var _ci=0;_ci<o;_ci++)_wfColH.push(0);for(var l=0;l<e.length;l++){var u=e[l];u.style.gridColumn="",u.style.gridRowStart="",u.style.gridRowEnd="";u.style.removeProperty("--td-card-ar");var _bi=0;for(var _j=1;_j<o;_j++)if(_wfColH[_j]<_wfColH[_bi])_bi=_j;d[_bi].appendChild(u);_wfColH[_bi]+=(_wfH[l]||280)+10}t.innerHTML="",t.classList.add("td-wf-active");for(var f=0;f<d.length;f++)t.appendChild(d[f]);for(var m=0;m<n.length;m++)t.appendChild(n[m])}else t.classList.remove("td-wf-active")}},window.tdScheduleWaterfall=d,"function"==typeof window.renderShop){var r=window.renderShop;window.renderShop=function(){var t=r.apply(this,arguments);return d(),t}}if("function"==typeof window.__renderIsolatedCategoryPage){var a=window.__renderIsolatedCategoryPage;window.__renderIsolatedCategoryPage=function(){var t=a.apply(this,arguments);return d(),t}}window.addEventListener("resize",d,{passive:!0}),document.addEventListener("DOMContentLoaded",(function(){try{window.tdSyncShamCashAvailability()}catch(t){}setTimeout(d,80)}))}function i(t,e){try{if(!e||!e.naturalWidth||!e.naturalHeight)return;var n=t.querySelector(".pc-img-wrap")||t.firstElementChild;if(!n)return;var s=String(e.currentSrc||e.src||""),o=e.naturalWidth/e.naturalHeight,r=Math.max(.62,Math.min(1.48,o)).toFixed(3);try{if(s){var cm=window.__tdArCache||(window.__tdArCache={});cm[s]=r}}catch(_){}var prev=n.style.getPropertyValue("--td-card-ar");if(prev&&Math.abs(parseFloat(prev)-parseFloat(r))<0.04)return;if(n.dataset.tdArLocked)return;var rect=t.getBoundingClientRect();if(rect.bottom<0){n.dataset.tdArLocked="1";return}requestAnimationFrame(function(){if(n.dataset.tdArLocked)return;n.dataset.tdArLocked="1";n.style.setProperty("--td-card-ar",r);e.classList.remove("td-img-contain");n.style.background=""})}catch(t){}}function d(){o&&cancelAnimationFrame(o),o=requestAnimationFrame((function(){o=0;var t=document.getElementById("productGrid"),e=document.getElementById("tdCatPageGrid"),c=document.getElementById("tdCatsProdGrid");t&&window.tdLayoutWaterfall(t),e&&window.tdLayoutWaterfall(e),c&&window.tdLayoutWaterfall(c)}))}}(),function(){if(!window.__tdV304ModalOrder&&(window.__tdV304ModalOrder=!0,window.tdReorderModalSections=function(){try{var t=document.getElementById("modalDesc"),e=document.getElementById("modalSpecsBox"),n=document.getElementById("modalSpecsList");if(e&&n&&n.children.length>0&&(e.classList.remove("hidden"),e.style.display=""),!t||!t.parentElement)return;var o=t.parentElement,r=document.getElementById("tdReviewsBox"),a=document.getElementById("tdModalSimilarSection");a||Array.prototype.forEach.call(o.children,(function(n){n&&n!==t&&n!==e&&n!==r&&-1!==(n.textContent||"").indexOf("قد يعجبك أيضاً")&&(a=n)}));var i=e&&e.parentElement===o?e:t;r&&r.parentElement===o&&r.previousElementSibling!==i&&o.insertBefore(r,i.nextSibling),r&&r.parentElement===o&&(i=r),a&&a.parentElement===o&&a.previousElementSibling!==i&&o.insertBefore(a,i.nextSibling)}catch(t){}},"function"==typeof window.openProductModal)){var t=window.openProductModal;window.openProductModal=function(){var e=t.apply(this,arguments);return window.tdReorderModalSections(),setTimeout(window.tdReorderModalSections,40),setTimeout(window.tdReorderModalSections,180),e}}}(),function(){if(!window.__tdV307Installed){if(window.__tdV307Installed=!0,"function"==typeof window.__syncCategoryPageView){var t=window.__syncCategoryPageView;window.__syncCategoryPageView=function(){var e=t.apply(this,arguments);return"function"==typeof window.tdScheduleWaterfall&&window.tdScheduleWaterfall(),e}}if("function"==typeof window.tdRenderModalSimilar){var e=window.tdRenderModalSimilar;window.tdRenderModalSimilar=function(){var t=e.apply(this,arguments);return o(),t}}if("function"==typeof window.tdReorderModalSections){var n=window.tdReorderModalSections;window.tdReorderModalSections=function(){var t=n.apply(this,arguments);return o(),t}}}function o(){try{var t=document.getElementById("tdModalSimilarSection");if(!t)return;t.querySelectorAll("img").forEach((function(t){function e(){t.naturalWidth&&t.naturalHeight&&t.classList.remove("td-img-contain")}t.complete&&t.naturalWidth?e():t.dataset.tdSimUncrop||(t.dataset.tdSimUncrop="1",t.addEventListener("load",e,{once:!0}))}))}catch(t){}}}(),window.__tdV308Installed||(window.__tdV308Installed=!0,window.tdSyncShamCashAvailability,window.tdSyncShamCashAvailability=function(){var t=(window.state&&Array.isArray(window.state.cart)?window.state.cart:[]).filter((function(t){return t&&!1!==t.selected})),e=window.tdCartIsAllGlobal(),n=document.getElementById("tdOpenShamCashPageBtn"),o=document.getElementById("tdLocalWaOnlyNote"),r=document.getElementById("tdCartPayHint");n&&n.classList.toggle("hidden",!e),o&&o.classList.toggle("hidden",!(t.length>0&&!e)),r&&(r.innerHTML=e?"<b>طلبك عالمي:</b> يمكنك الدفع الفوري عبر <b>شام كاش</b> أو تثبيت الطلب والتنسيق المباشر مع فريق المتجر.":"ثبّت طلبك مباشرة داخل التطبيق للتنسيق المباشر مع فريق المتجر وتأكيد توفر المقاس واللون والدفع والتوصيل بكل أمان."),function(){try{var t=document.getElementById("tab-cart");if(!t)return;t.querySelectorAll("img").forEach((function(t){function e(){t.naturalWidth&&t.naturalHeight&&t.classList.remove("td-img-contain")}t.complete&&t.naturalWidth?e():t.dataset.tdCartUncrop||(t.dataset.tdCartUncrop="1",t.addEventListener("load",e,{once:!0}))}))}catch(t){}}()},document.addEventListener("click",(function(t){t.target&&(t.target.closest("[data-cart-chk]")||t.target.closest("#tdCartSelectAll")||t.target.closest("#tdStickyCartAll"))&&setTimeout((function(){"function"==typeof window.tdSyncShamCashAvailability&&window.tdSyncShamCashAvailability()}),30)}))),function(){function t(t){var e=document.getElementById("tdApkQrZoomOverlay");e&&e.remove();var n=document.getElementById("tdShamCashNumberText"),o=document.getElementById("tdShamCashAccName"),r=n?String(n.textContent||"").trim():"",a=o?String(o.textContent||"").trim():"TrendAB",i=document.createElement("div");i.id="tdApkQrZoomOverlay",i.style.cssText="position:fixed;inset:0;z-index:2147483600;background:rgba(15,23,42,0.92);display:flex;align-items:center;justify-content:center;padding:18px;",i.innerHTML='<div style="width:100%;max-width:340px;background:#ffffff;color:#0f172a;border-radius:22px;padding:18px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,0.45);"><div style="font-size:15px;font-weight:900;color:#0f766e;margin-bottom:4px;">باركود شام كاش — '+a.replace(/</g,"&lt;")+'</div><div style="font-size:12px;font-weight:700;color:#475569;margin-bottom:12px;line-height:1.5;">التقط لقطة شاشة الآن لحفظ الباركود، أو انسخ رقم الحساب مباشرة</div><div style="background:#ffffff;border:2px solid #e2e8f0;border-radius:16px;padding:10px;display:inline-block;margin-bottom:12px;"><img src="'+t.replace(/"/g,"&quot;")+'" alt="ShamCash QR" style="width:230px;height:230px;max-width:100%;object-fit:contain;display:block;" /></div>'+(r?'<div dir="ltr" style="font-size:13px;font-weight:900;color:#0f172a;background:#f1f5f9;border-radius:10px;padding:7px 10px;margin-bottom:12px;word-break:break-all;">'+r.replace(/</g,"&lt;")+"</div>":"")+'<div style="display:flex;gap:8px;">'+(r?'<button type="button" id="tdZoomCopyNumBtn" style="flex:1;padding:10px 12px;border-radius:12px;border:none;background:#0f766e;color:#ffffff;font-size:12.5px;font-weight:800;cursor:pointer;">نسخ الرقم</button>':"")+'<button type="button" id="tdZoomCloseBtn" style="flex:1;padding:10px 12px;border-radius:12px;border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;font-size:12.5px;font-weight:800;cursor:pointer;">إغلاق</button></div></div>',document.body.appendChild(i),i.addEventListener("click",(function(t){t.target===i&&i.remove()}));var d=document.getElementById("tdZoomCloseBtn");d&&(d.onclick=function(){i.remove()});var s=document.getElementById("tdZoomCopyNumBtn");s&&(s.onclick=function(){navigator.clipboard&&navigator.clipboard.writeText&&navigator.clipboard.writeText(r).then((function(){"function"==typeof window.showToast&&window.showToast("تم نسخ رقم شام كاش ✓")})).catch((function(){}))})}async function e(t){try{var e=await fetch(t,{mode:"cors"});if(e.ok){var n=await e.blob();if(n&&n.size>0)return n}}catch(t){}try{if(/^https?:\/\//i.test(t)){var o="https://wsrv.nl/?url="+encodeURIComponent(t.replace(/^https?:\/\//i,""))+"&output=png",r=await fetch(o);if(r.ok){var a=await r.blob();if(a&&a.size>0)return a}}}catch(t){}return await new Promise((function(e,n){var o=document.createElement("canvas"),r=new Image;r.crossOrigin="anonymous",r.onload=function(){try{o.width=r.naturalWidth||512,o.height=r.naturalHeight||512,o.getContext("2d").drawImage(r,0,0,o.width,o.height),o.toBlob((function(t){t?e(t):n(new Error("no_blob"))}),"image/png")}catch(t){n(t)}},r.onerror=function(){n(new Error("img_err"))},r.src=t}))}window.__tdV311QrSave||(window.__tdV311QrSave=!0,document.addEventListener("click",(function(n){if(n.target&&n.target.closest&&n.target.closest("#tdSaveShamCashQrBtn")){n.preventDefault(),n.stopImmediatePropagation();var o=document.getElementById("tdShamCashQrImg");if(o&&o.src)return window.TrendABAndroid?"function"==typeof window.TrendABAndroid.saveImageToGallery?void async function(){try{var n=await e(o.src),r=await new Promise((function(t,e){var o=new FileReader;o.onload=function(){t(o.result)},o.onerror=function(){e(new Error("fr_err"))},o.readAsDataURL(n)}));window.TrendABAndroid.saveImageToGallery(String(r||o.src),"TrendAB-ShamCash-QR.png")}catch(e){try{window.TrendABAndroid.saveImageToGallery(String(o.src),"TrendAB-ShamCash-QR.png")}catch(e){t(o.src),"function"==typeof window.showToast&&window.showToast("التقط لقطة شاشة للباركود المكبّر لحفظه بالمعرض")}}}():(t(o.src),void("function"==typeof window.showToast&&window.showToast("التقط لقطة شاشة للباركود المكبّر لحفظه بالمعرض"))):void async function(){try{var n=await e(o.src),r="undefined"!=typeof File?new File([n],"TrendAB-ShamCash-QR.png",{type:n.type||"image/png"}):null;if(r&&navigator.canShare&&navigator.canShare({files:[r]}))try{return void await navigator.share({files:[r],title:"باركود شام كاش — TrendAB"})}catch(t){if(t&&"AbortError"===t.name)return}var a=URL.createObjectURL(n),i=document.createElement("a");i.href=a,i.download="TrendAB-ShamCash-QR.png",i.rel="noopener",document.body.appendChild(i),i.click(),i.remove(),setTimeout((function(){try{URL.revokeObjectURL(a)}catch(t){}}),4e3),"function"==typeof window.showToast&&window.showToast("تم تنزيل صورة الباركود ✓")}catch(e){t(o.src),"function"==typeof window.showToast&&window.showToast("التقط لقطة شاشة للباركود المكبّر")}}();"function"==typeof window.showToast&&window.showToast("لا توجد صورة باركود لحفظها")}}),!0))}(),function(){function t(t){return String(t||"").replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))}window.tdSyncDrawerAccountUI=function(){var e=document.getElementById("tdDrawerAccountBtn");if(e){var n=null;try{n=JSON.parse(localStorage.getItem("td_google_user")||"null")}catch(t){}if(n&&n.email){var o=(n.name||"مستخدم TrendAB").trim(),r=o.split(/\s+/)[0]||o,a=(o.charAt(0)||"T").toUpperCase(),i=n.photo&&(/^https?:\/\//i.test(n.photo)||/^data:image\//i.test(n.photo))?'<img src="'+t(n.photo)+'" referrerpolicy="no-referrer" alt="" class="tdh-av-img" data-td-error="imgHideShowNext" data-td-arg="inline-flex" /><span class="tdh-av-mono" style="display:none;">'+t(a)+"</span>":'<span class="tdh-av-mono">'+t(a)+"</span>";e.className="tdh-login is-signed",e.innerHTML='<span class="tdh-user-row">'+i+'<span class="tdh-user-meta"><strong>أهلاً، '+t(r)+'</strong><small>إدارة حسابي وبياناتي</small></span></span><span class="tdh-user-chev">‹</span>'}else e.className="tdh-login",e.innerHTML='<span style="display:inline-flex;align-items:center;gap:8px;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg><span>حسابي وتسجيل الدخول</span></span>'}},"loading"===document.readyState?document.addEventListener("DOMContentLoaded",(function(){setTimeout(window.tdSyncDrawerAccountUI,80)})):setTimeout(window.tdSyncDrawerAccountUI,80)}(),function(){var t=0;function e(t,e){var n=document.getElementById("tdLiveTrackStatus");n&&(n.textContent=t||"",n.style.color=e?"#e11d48":"")}window.tdSyncLiveOrders=async function(n,o){var r="__FORCE__"===n;r&&(n="");var a=Date.now();if(o||r||!(a-t<5e3)){t=a;var i=void 0!==CLOUD_DB_URL&&CLOUD_DB_URL?CLOUD_DB_URL.replace(/\/$/,""):"https://bushra-online-4f2d7-default-rtdb.firebaseio.com",d=String(n||"").trim().toUpperCase(),s=/^ORD-[A-Z0-9_-]{3,}$/i.test(d),c=null;try{c=JSON.parse(localStorage.getItem("td_google_user")||"null")}catch(t){}var l=window.tdAuthUser||(c&&c.email?c:null)||window.state&&window.state.user||null,u=l&&l.email?String(l.email).trim().toLowerCase():"",p=[];try{p=JSON.parse(localStorage.getItem("trendab_my_orders_v1")||"[]"),Array.isArray(p)||(p=[])}catch(t){p=[]}o&&e("جاري تحديث الحالة الحية...");try{var f=!1,m=0,g={},_tdDel={};if(p.forEach((function(t){t&&t.id&&(g[String(t.id)]=t)})),s){var _st=window.tdFetchOrderStatusSafe?await window.tdFetchOrderStatusSafe(d,""):null;var _stErr=(_st&&_st.ok===false&&_st.error)?String(_st.error):"";var _stStatus=(_st&&_st.ok!==false&&_st.status)?String(_st.status):"";var h={ok:Boolean(_st&&_st.ok!==false)};if(h.ok){var w=_st;if((w&&w.deleted)||(w===null&&g[d]&&(Date.now()-Number(g[d].ts||0)>120000))){_tdDel[String(d)]=!0;g[d]&&(delete g[d],f=!0);if(window.state&&Array.isArray(window.state.orders)){window.state.orders=window.state.orders.filter((function(x){return x&&x.id!==d}))}}else w&&w.status&&(g[d]&&(g[d]=Object.assign({},g[d],{status:w.status})),f=!0,m++)}}else if(p.length&&await Promise.all(p.slice(0,15).map((async function(t){if(t&&t.id)try{var e=await (window.tdFetchOrderStatusSafe?window.tdFetchOrderStatusSafe(t.id,t.phone):Promise.resolve(null));if(e){var n=e;if(n&&n.deleted){_tdDel[String(t.id)]=!0;delete g[String(t.id)];if(window.state&&Array.isArray(window.state.orders)){window.state.orders=window.state.orders.filter((function(x){return x&&x.id!==t.id}))}f=!0}else n&&n.status&&n.status!==t.status&&(g[String(t.id)]=Object.assign({},t,{status:n.status}),f=!0)}}catch(t){}}))),u&&function(){try{var t=JSON.parse(localStorage.getItem("trendab_auth_v1")||"null");return t&&t.idToken&&t.exp>Date.now()&&String(t.email||"").toLowerCase()===u?t.idToken:""}catch(t){return""}}()){var y="";try{y=window.tdGetGoogleIdToken?await window.tdGetGoogleIdToken():(JSON.parse(localStorage.getItem("trendab_auth_v1")||"null").idToken||"")}catch(t){}var b=await fetch(i+'/orders.json?orderBy="userEmail"&equalTo='+encodeURIComponent(JSON.stringify(u))+"&auth="+encodeURIComponent(y)+"&t="+Date.now(),{cache:"no-store"});if(b.ok){var v=await b.json();v&&"object"==typeof v&&Object.keys(v).forEach((function(t){var e=v[t];if(e&&e.id){var n=String(e.userEmail||e.email||"").trim().toLowerCase();n&&n===u&&!_tdDel[String(e.id)]&&(g[String(e.id)]=Object.assign({},g[String(e.id)]||{},e),f=!0)}}))}}var x=Object.keys(g).map((function(t){return g[t]})).sort((function(t,e){return Number(e.ts||0)-Number(t.ts||0)}));if(f){try{localStorage.setItem("trendab_my_orders_v1",JSON.stringify(x.slice(0,40)))}catch(t){}try{"function"==typeof window.saveState&&window.saveState()}catch(t){}"function"==typeof window.renderMyAccountOrders&&window.renderMyAccountOrders()}o&&(d&&!s?e("أدخل رقم طلب صحيح يبدأ بـ ORD- للتتبع، أو اتركه فارغاً لتحديث طلباتك.",!0):s?(m?e(g[d]?"تم العثور على الطلب وتحديث حالته الحية ✓":("حالة الطلب: "+(_stStatus||"قيد المراجعة")),!1):g[d]?e("تم العثور على الطلب ("+(g[d].status||"قيد المراجعة")+") — تعذر تحديث الحالة الحية مؤقتاً.",!1):_stErr==="verification_failed"?e("هذا الطلب مسجّل برقم هاتف مختلف. افتحه من الحساب الذي تم به الطلب.",!0):e("لم يُعثر على طلب بهذا الرقم.",!0)):e(x.length?"تم تحديث حالة طلباتك الحية ✓":"لا توجد طلبات مسجلة على هذا الحساب بعد.",!1))}catch(t){o&&(s&&p.some((function(z){return z&&String(z.id).toUpperCase()===d}))?e("الطلب موجود في سجلّك أدناه — تعذر تحديث الحالة الحية مؤقتاً.",!1):e("تعذر الاتصال بالسيرفر، تأكد من الإنترنت وحاول مجدداً.",!0))}}}}(),function(){"use strict";var t={get:function(t){try{return localStorage.getItem(t)}catch(t){return null}},set:function(t,e){try{localStorage.setItem(t,e)}catch(t){}},del:function(t){try{localStorage.removeItem(t)}catch(t){}}},e=window.__esc||function(t){return String(null==t?"":t).replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))},n=function(t){return document.getElementById(t)};window.TrendABAndroid,function(){try{var o=function(){return window.state&&window.state.storeConfig||window.__TRENDAB_SSR_STORE__&&window.__TRENDAB_SSR_STORE__.storeConfig||{}},r=String(o().firebaseApiKey||window.STORE_CONFIG&&window.STORE_CONFIG.firebaseApiKey||"AIzaSyAx_wnozJ5s8H1hfjV6VwTM7Ikhc3pJTfo").trim(),a="https://bushra-online-4f2d7-default-rtdb.firebaseio.com",i="trendab_auth_v1";function l(){try{return JSON.parse(t.get(i)||"null")}catch(t){return null}}function u(t,e){return fetch(t,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}).then((function(t){return t.json().then((function(e){if(!t.ok)throw new Error(e.error&&e.error.message||"ERR");return e}))}))}function p(e){t.set(i,JSON.stringify({uid:e.localId,email:e.email,idToken:e.idToken,refreshToken:e.refreshToken,exp:Date.now()+1e3*(parseInt(e.expiresIn||"3600",10)-60)}))}function f(){var e=l();return r?e?Date.now()<e.exp?Promise.resolve(e):u("https://securetoken.googleapis.com/v1/token?key="+r,{grant_type:"refresh_token",refresh_token:e.refreshToken}).then((function(n){var o={uid:n.user_id,email:e.email,idToken:n.id_token,refreshToken:n.refresh_token,exp:Date.now()+1e3*(parseInt(n.expires_in||"3600",10)-60)};return t.set(i,JSON.stringify(o)),o})):Promise.reject(new Error("NO")):Promise.reject(new Error("AUTH_NOT_CONFIGURED"))}function m(){return f().then((function(t){var e=window.getMyAccountProfile?window.getMyAccountProfile():{};return fetch(a+"/users/"+encodeURIComponent(t.uid)+"/profile.json?auth="+encodeURIComponent(t.idToken),{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e.name||"",phone:e.phone||"",address:e.address||"",updatedAt:Date.now()})})}))}var d={EMAIL_EXISTS:"هذا البريد مسجّل مسبقاً",INVALID_LOGIN_CREDENTIALS:"البريد أو كلمة المرور غير صحيحة",INVALID_PASSWORD:"كلمة المرور غير صحيحة",EMAIL_NOT_FOUND:"لا يوجد حساب بهذا البريد",INVALID_EMAIL:"البريد غير صالح",MISSING_PASSWORD:"أدخل كلمة المرور",OPERATION_NOT_ALLOWED:"تسجيل الدخول غير مفعّل بعد"};function g(t,e){var o=n("tdpAuthMsg");o&&(o.textContent=t,o.style.color=e?"#0f766e":"#e11d48")}function h(){var o=n("tdpAuthBox");if(o){var s=l();if(!r){o.innerHTML='<div style="font-size:12px;font-weight:800;color:#18181b;margin-bottom:4px">مزامنة الحساب غير مفعّلة مؤقتاً</div><div style="font-size:11px;color:#57534e;line-height:1.7">يمكنك التسوق وإتمام الطلب كضيف مباشرة داخل التطبيق، وبيانات التوصيل محفوظة على هذا الجهاز.</div>'+(s?'<button type="button" id="tdpOut" style="margin-top:8px;padding:8px 12px;border-radius:10px;border:1px solid #e7e5e4;background:#fff;font-weight:800;font-size:12px;cursor:pointer">خروج</button>':"");var c=n("tdpOut");return void(c&&(c.onclick=function(){t.del(i),h()}))}o.innerHTML=s?'<div style="font-size:12px;font-weight:800;color:#18181b">مسجّل: '+e(s.email)+'</div><div style="font-size:11px;color:#57534e;margin:4px 0 8px">بيانات التوصيل تُزامَن تلقائياً بين أجهزتك.</div><div style="display:flex;gap:8px"><button type="button" id="tdpSync" style="flex:1;padding:8px;border-radius:10px;border:0;background:#0f766e;color:#fff;font-weight:800;font-size:12px;cursor:pointer">مزامنة الآن</button><button type="button" id="tdpOut" style="padding:8px 12px;border-radius:10px;border:1px solid #e7e5e4;background:#fff;font-weight:800;font-size:12px;cursor:pointer">خروج</button></div><div id="tdpAuthMsg" style="font-size:11px;margin-top:6px;font-weight:700"></div>':'<div style="font-size:12px;font-weight:800;color:#18181b;margin-bottom:6px">دخول اختياري لمزامنة بياناتك</div><input id="tdpEmail" type="email" autocomplete="email" placeholder="البريد الإلكتروني" style="width:100%;border:1px solid #e7e5e4;border-radius:10px;padding:8px 10px;font-size:12px;margin-bottom:6px;direction:ltr" /><input id="tdpPass" type="password" autocomplete="current-password" placeholder="كلمة المرور (6 أحرف على الأقل)" style="width:100%;border:1px solid #e7e5e4;border-radius:10px;padding:8px 10px;font-size:12px;margin-bottom:8px;direction:ltr" /><div style="display:flex;gap:8px"><button type="button" id="tdpIn" style="flex:1;padding:8px;border-radius:10px;border:0;background:#18181b;color:#fff;font-weight:800;font-size:12px;cursor:pointer">دخول</button><button type="button" id="tdpUp" style="flex:1;padding:8px;border-radius:10px;border:1px solid #18181b;background:#fff;font-weight:800;font-size:12px;cursor:pointer">إنشاء حساب</button></div><div id="tdpAuthMsg" style="font-size:11px;margin-top:6px;font-weight:700"></div>';var w=function(e){if(!r)return g("مزامنة الحساب غير مفعّلة مؤقتاً",!1);var o=(n("tdpEmail").value||"").trim(),i=n("tdpPass").value||"";if(!o||i.length<6)return g("أدخل بريداً صالحاً وكلمة مرور من 6 أحرف",!1);g("جارٍ المعالجة…",!0),u("https://identitytoolkit.googleapis.com/v1/accounts:"+("up"===e?"signUp":"signInWithPassword")+"?key="+r,{email:o,password:i,returnSecureToken:!0}).then((function(e){return p(e),h(),f().then((function(t){return fetch(a+"/users/"+encodeURIComponent(t.uid)+"/profile.json?auth="+encodeURIComponent(t.idToken)).then((function(t){return t.ok?t.json():null}))})).then((function(e){if(e&&"object"==typeof e){var o=window.getMyAccountProfile?window.getMyAccountProfile():{};if(!o.name&&!o.phone&&!o.address&&(t.set("trendab_profile_v1",JSON.stringify({name:String(e.name||""),phone:String(e.phone||""),address:String(e.address||"")})),window.openMyAccountModal))try{var r=n("myAccName"),a=n("myAccPhone"),i=n("myAccAddress");r&&(r.value=e.name||""),a&&(a.value=e.phone||""),i&&(i.value=e.address||"")}catch(t){}}})).then(m)})).then((function(){g("تم",!0)})).catch((function(t){var e=String(t.message||"").split(" ")[0];g(d[e]||"تعذّر تسجيل الدخول، حاول لاحقاً",!1)}))};s?(n("tdpSync").onclick=function(){g("جارٍ المزامنة…",!0),m().then((function(t){g(t&&t.ok?"تمت المزامنة":"تعذّرت المزامنة",!(!t||!t.ok))})).catch((function(){g("تعذّرت المزامنة",!1)}))},n("tdpOut").onclick=function(){t.del(i),h()}):(n("tdpIn").onclick=function(){w("in")},n("tdpUp").onclick=function(){w("up")})}}function w(){if(!0===o().enableAccounts){var t=n("myAccountModal");if(t&&!n("tdpAuthBox")){var e=t.querySelector(".overflow-y-auto");if(e){var r=document.createElement("div");r.id="tdpAuthBox",r.className="bg-stone-50 border border-stone-200 rounded-2xl p-3",e.insertBefore(r,e.firstChild),h();try{var a=t.querySelector("h3 + p");a&&(a.textContent="يُحفظ على جهازك، ويمكنك تسجيل الدخول اختيارياً لمزامنته بين أجهزتك")}catch(t){}}}}}var s=0,c=setInterval((function(){s++,w(),(n("tdpAuthBox")||s>20)&&clearInterval(c)}),700);document.addEventListener("click",(function(){!0!==o().enableAccounts||n("tdpAuthBox")||setTimeout(w,50)}),!0)}catch(y){}}()}(),function(){try{window.tdSetAppBadge=function(t){try{t=parseInt(t,10)||0,window.TrendABAndroid&&window.TrendABAndroid.setBadgeCount&&window.TrendABAndroid.setBadgeCount(t)}catch(t){}},window.tdClearAppBadge=function(){try{window.TrendABAndroid&&window.TrendABAndroid.clearBadge?window.TrendABAndroid.clearBadge():window.TrendABAndroid&&window.TrendABAndroid.setBadgeCount&&window.TrendABAndroid.setBadgeCount(0)}catch(t){}};var t=window.switchTab;if("function"!=typeof t||window.__tdBadgeHook||(window.__tdBadgeHook=1,window.switchTab=function(e){var n=t.apply(this,arguments);try{"messages"===e&&window.tdClearAppBadge()}catch(t){}return n}),!window.__tdHapticCart&&"function"==typeof window.addToCart){window.__tdHapticCart=1;var e=window.addToCart;window.addToCart=function(){try{window.TrendABAndroid&&window.TrendABAndroid.hapticTap&&window.TrendABAndroid.hapticTap()}catch(t){}return e.apply(this,arguments)}}}catch(t){}}(),function(){"use strict";var t=function(t){return String(null==t?"":t).replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))},e=function(t){return document.getElementById(t)},n={"تشكيلة الأسبوع":[""],"الأكثر طلباً":[""],"قطع محدودة":[""],"خصومات حتى 50%":["__deals__"],"تصفية الموسم":["__deals__"],"عروض التوفير":["__deals__"],"فساتين":["فستان","فساتين","سهرة","عباية"],"بلوزات":["بلوز","قميص","تيشيرت","هودي","بليزر","كنزة"],"تيشيرتات وقمصان":["تيشيرت","قميص","بلوز","قطن"],"بناطيل":["بنطلون","بنطال","بناطيل","جينز"],"بناطيل وشورتات":["بنطلون","بنطال","بناطيل","جينز","شورت"],"بيجاما":["بيجاما","منامة"],"بيجامات أطفال":["بيجاما","أطفال"],"جاكيتات":["جاكيت","معطف","بليزر","شتوي"],"ملابس رياضية":["رياض","هودي","سنيكرز"],"ملابس بنات":["بنات","اطفال","أطفال"],"ملابس أولاد":["اولاد","أولاد","اطفال","أطفال"],"ساعات ذكية":["ساعة","ساعات","ذكية"],"سماعات":["سماعة","سماعات"],"إكسسوارات موبايل":["موبايل","شاحن"],"حقائب يد":["حقيبة","شنطة","جلدية"],"أحذية وحقائب":["حذاء","احذية","أحذية","سنيكرز","حقيبة","حقائب","شنطة"],"عطور وتجميل":["عطر","عطور","تجميل","مكياج","بشرة"],"المنزل والمطبخ":["منزل","مطبخ","ديكور","منظم"],"سنيكرز":["سنيكرز","حذاء","رياضي"],"أحذية كلاسيك":["حذاء","كلاسيك"],"عطور":["عطر","عطور"],"عناية بالبشرة":["بشرة","عناية","كريم"],"مكياج":["مكياج","تجميل"],"ديكور":["ديكور","منزل"],"مستلزمات المطبخ":["مطبخ"],"منظمات":["منظم"]};function o(t){return String(t||"").toLowerCase().replace(/[ً-ْـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي")}window.__subMatch=function(t,e){if(!e||"الكل"===e)return!0;if((t.subCategory||"")===e||(t.category||"")===e)return!0;var r=n[e],a=o([t.name,t.category,t.subCategory,t.desc,t.brand].join(" "));return Array.isArray(r)?-1!==r.indexOf("")||(-1!==r.indexOf("__deals__")?Number(t.discount||0)>0:r.some((function(t){return-1!==a.indexOf(o(t))}))):-1!==a.indexOf(o(e))};var r=1;addToCart=function(t,n,o,r){if(t&&!1!==t.inStock){var a=e("productModal"),i=a&&!a.classList.contains("hidden")&&selectedModalProduct&&selectedModalProduct.id===t.id,d=String(null!=o?o:i&&selectedModalColor||"").trim(),s=Math.max(1,Math.min(20,Number(r||1))),c=n||t.sizes&&t.sizes[0]||"M",l=d?c+" • "+d:c,u=getDiscountedUsd(t),p="function"==typeof window.tdIsGlobalProd&&window.tdIsGlobalProd(t)?"global":t.origin||(t.isGlobal||t.imported?"global":"local"),f="function"==typeof window.tdResolveVariantImage?window.tdResolveVariantImage(t,d):t.colorImages&&d&&t.colorImages[d]||t.image,m=state.cart.find((function(e){var nc=window._tdNormColor||function(v){return String(v||"").trim()};return e.productId===t.id&&e.size===l&&nc(e.color)===nc(d)&&(e.image||"")===(f||"")}));m?(m.qty=Math.min(50,m.qty+s),m.selected=!0,m.origin=p,m.color=d,f&&(m.image=f)):state.cart.push({id:"c_"+Date.now()+"_"+Math.random().toString(36).slice(2,6),productId:t.id,code:getProductCode(t),name:t.name,size:l,color:d,priceUsd:u,image:f,qty:s,selected:!0,origin:p}),saveState(),updateBadges(),"cart"===activeTab&&"function"==typeof renderCart&&renderCart(),showToast('تمت إضافة "'+t.name+'" للسلة ✓')}else showToast("عذراً، هذا المنتج غير متوفر حالياً")};var a=closeProductModal;closeProductModal=function(){selectedModalColor="",a.apply(this,arguments)};var i=openProductModal;function d(){var t=e("custAddress");if(t&&!e("custNotes")){var n=t.parentElement,o=document.createElement("div");o.className="sm:col-span-2",o.innerHTML='<label class="block text-xs font-bold text-stone-600 mb-1">ملاحظات إضافية (اختياري)</label><input id="custNotes" type="text" maxlength="300" placeholder="مثال: لون بديل أو وقت مناسب للتوصيل" class="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-stone-900" />',n.after(o)}}function s(){try{var t=JSON.parse(localStorage.getItem("bushra_cust_profile_v1")||"null");if(!t)return;[["custName",t.name],["custPhone",t.phone],["custAddress",t.address]].forEach((function(t){var n=e(t[0]);n&&!n.value&&t[1]&&(n.value=t[1])}));var n=e("govSelect");n&&t.gov&&(n.value=t.gov)}catch(t){}}openProductModal=function(n){i.apply(this,arguments);var o=(state.products||[]).find((function(t){return t.id===n}));if(o){r=1;var a=Number(o.discount||0),d=getDiscountedUsd(o),s=e("modalPricePrimary"),c="function"==typeof window.tdIsGlobalProd&&window.tdIsGlobalProd(o);if(s)s.classList.toggle("td-modal-price-disc",a>0);if(s&&a>0){var l=c?formatUsd(d):formatSyp(d),u=c?formatUsd(o.priceUsd):formatSyp(o.priceUsd),p=Math.max(0,Number(o.priceUsd||0)-d),f=c?formatUsd(p):formatSyp(p);s.classList.add("td-modal-price-disc");s.innerHTML="<span class=\"td-disc-now\">"+t(l)+'</span> <s style="font-size:12px;color:#78716c;font-weight:700;margin-inline:4px">'+t(u)+'</s> <span class="td-disc-pill">-'+a+'%</span> <span class="td-save-pill">وفّرت '+t(f)+"</span>"}var m="function"==typeof window.tdIsGlobalProd?window.tdIsGlobalProd(o):"global"===(o.origin||"local")||!!o.isGlobal||!!o.imported,g=e("modalOriginBadge");g&&(m?(g.textContent="عالمي مستورد",g.style.color="#b45309"):(g.textContent="محلي جاهز للشحن",g.style.color=""));var _pc=e("tdPolicyInfoCard");_pc&&(_pc.innerHTML=m?'<div class="td-pol-row"><span class="td-pol-ico"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1" y="3" width="15" height="13" rx="1"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></span><div><b>التوصيل:</b> شحن دولي بالطلب (مدة أطول حسب المصدر وشركة الشحن).</div></div><div class="td-pol-row"><span class="td-pol-ico"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg></span><div><b>الشحن الداخلي:</b> غير مجاني — يُثبّت بدقة معك قبل تأكيد الطلب.</div></div><div class="td-pol-row"><span class="td-pol-ico"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span><div><b>السياسة:</b> الطلبات العالمية تُشترى بالطلب من المصدر الخارجي، لذا لا يوجد إرجاع أو استبدال بعد تثبيت الطلب.</div></div>':'<div class="td-pol-row"><span class="td-pol-ico"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1" y="3" width="15" height="13" rx="1"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></span><div><b>التوصيل:</b> 3–5 أيام عمل للمحافظات.</div></div><div class="td-pol-row"><span class="td-pol-ico"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg></span><div><b>الشحن الداخلي:</b> غير مجاني — يبدأ عادةً من 150–180 ل.س للطرود الصغيرة عند الاستلام من المكتب (ويزيد بحسب الوزن والحجم أو التوصيل لباب البيت والمحافظة)، ونثبّته معك بدقة قبل تأكيد الطلب.</div></div><div class="td-pol-row"><span class="td-pol-ico"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span><div><b>السياسة:</b> لا يوجد إرجاع أو استبدال بعد التسليم إلا في حال وجود خطأ منا بشحن قطعة محلية مختلفة عن الطلب.</div></div>');var h=e("tdModalDeliveryText");if(h)if(m)h.textContent="شحن دولي بالطلب (مدة أطول)";else{var w="function"==typeof window.tdGetLiveDeliveryEta?String(window.tdGetLiveDeliveryEta(!0)||"3–5 أيام"):"3–5 أيام";h.textContent=/^(?:توصيل|شحن)/.test(w)?w:"توصيل "+w}var y=e("modalAddToCartBtn");if(y){var b=!1===o.inStock,v=e("modalQtyBar");v||((v=document.createElement("div")).id="modalQtyBar",v.className="flex items-center justify-between bg-stone-50 border border-stone-200 rounded-xl px-3 py-2",v.innerHTML='<span class="text-xs font-bold text-stone-700">الكمية المطلوبة:</span><div class="flex items-center gap-2"><button type="button" id="mQtyDec" class="w-8 h-8 rounded-lg bg-white border border-stone-200 font-extrabold text-stone-800" aria-label="إنقاص">-</button><span id="mQtyVal" class="text-sm font-extrabold w-6 text-center">1</span><button type="button" id="mQtyInc" class="w-8 h-8 rounded-lg bg-white border border-stone-200 font-extrabold text-stone-800" aria-label="زيادة">+</button></div>',y.parentElement.before(v),e("mQtyDec").onclick=function(){r=Math.max(1,r-1),e("mQtyVal").textContent=r},e("mQtyInc").onclick=function(){r=Math.min(20,r+1),e("mQtyVal").textContent=r}),e("mQtyVal").textContent="1",v.style.display=b?"none":"";var x=y.cloneNode(!0);y.parentNode.replaceChild(x,y),x.disabled=b,x.style.opacity=b?"0.45":"1",x.addEventListener("click",(function(){selectedModalProduct&&(addToCart(selectedModalProduct,selectedModalSize||"M",selectedModalColor||"",r),closeProductModal())}))}}};var c=renderCart;renderCart=function(){var t=c.apply(this,arguments);return d(),s(),t},d(),s();var l=e("heroSlidesTrack");l&&l.addEventListener("scroll",(function(){var t=e("heroSlidesDots");if(t){var n=l.getBoundingClientRect(),o=n.left+n.width/2,r=0,a=1/0;Array.prototype.forEach.call(l.children,(function(t,e){var n=t.getBoundingClientRect(),i=Math.abs(n.left+n.width/2-o);i<a&&(a=i,r=e)})),Array.prototype.forEach.call(t.querySelectorAll("i"),(function(t,e){t.classList.toggle("on",e===r)}))}}),{passive:!0});try{renderShop()}catch(t){}}(),function(){"use strict";var t=document.documentElement;function e(){var e="dark"===t.getAttribute("data-theme");try{var n=document.querySelectorAll('meta[name="theme-color"]');Array.prototype.forEach.call(n,(function(t){t.setAttribute("content",e?"#0b0f14":"#ffffff")}))}catch(t){}try{window.TrendABAndroid&&"function"==typeof window.TrendABAndroid.setSystemTheme&&window.TrendABAndroid.setSystemTheme(e)}catch(t){}}e();try{new MutationObserver(e).observe(t,{attributes:!0,attributeFilter:["data-theme"]})}catch(t){}var n=["productModal","cartModal","aiAssistModal","myAccountModal","orderModal","chatProductModal","filterModal","custNotifModal","aboutStoreModal","allCatsModal","tdLightboxModal","tdFullSearchPage","tdVisualSearchPage","trendabSearchResultsModal"];function o(t){if(!t)return!1;if(t.classList.contains("hidden")&&!t.classList.contains("open"))return!1;var e=getComputedStyle(t);return"none"!==e.display&&"hidden"!==e.visibility}var r=!1;function a(){r=!1;for(var t=!1,e=0;e<n.length;e++)if(o(document.getElementById(n[e]))){t=!0;break}document.body.classList.toggle("td-overlay-open",t)}try{new MutationObserver((function(t){for(var e=0;e<t.length;e++){var o=t[e].target;if(o&&o.id&&-1!==n.indexOf(o.id))return void(r||(r=!0,setTimeout(a,80)))}})).observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["class","style"]})}catch(t){}a()}(),function(){"use strict";var t=window.TrendABAndroid,e=document.documentElement;if(t){e.classList.add("td-app");try{navigator.serviceWorker&&navigator.serviceWorker.getRegistrations&&navigator.serviceWorker.getRegistrations().then((function(t){t.forEach((function(t){t.unregister()}))})).catch((function(){}))}catch(d){}var n=!1;function a(){if(!n){n=!0;try{"function"==typeof t.appReady&&t.appReady()}catch(t){}}}function i(){return!!document.querySelector("#productGrid .pc")&&(a(),!0)}if(!i()){try{var o=new MutationObserver((function(){i()&&o.disconnect()}));o.observe(document.body,{childList:!0,subtree:!0})}catch(s){}setTimeout(a,3200)}document.addEventListener("contextmenu",(function(t){var e=t.target;e&&/^(INPUT|TEXTAREA)$/.test(e.tagName)||t.preventDefault()}),!0),document.addEventListener("dragstart",(function(t){t.preventDefault()}),!0)}function r(){try{var t=window.state&&window.state.storeConfig&&window.state.storeConfig.fbPixelId;if(!t||window.__tdFbq||!/^\d{8,20}$/.test(String(t)))return;window.__tdFbq=!0,e=window,n=document,o="script",e.fbq||(r=e.fbq=function(){r.callMethod?r.callMethod.apply(r,arguments):r.queue.push(arguments)},e._fbq||(e._fbq=r),r.push=r,r.loaded=!0,r.version="2.0",r.queue=[],(a=n.createElement(o)).async=!0,a.src="https://connect.facebook.net/en_US/fbevents.js",(i=n.getElementsByTagName(o)[0]).parentNode.insertBefore(a,i)),window.fbq("init",String(t)),window.fbq("track","PageView")}catch(t){}var e,n,o,r,a,i}setTimeout(r,2500),setTimeout(r,8e3)}(),function(){"use strict";var t="https://bushra-online-4f2d7-default-rtdb.firebaseio.com",e=function(t){return document.getElementById(t)},n={get:function(t){try{return localStorage.getItem(t)}catch(t){return null}},set:function(t,e){try{localStorage.setItem(t,e)}catch(t){}}},o=function(t){return String(null==t?"":t).replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))};function r(t){return(t<10?"0":"")+t}!function(){try{var t=null;function n(){var n=e("flashDealsSection");if(!n)return!1;if(t&&n.contains(t))return!0;var o=n.querySelector("h3");return!!o&&((t=document.createElement("span")).id="tdFlashTimer",t.className="td-flash-timer",t.setAttribute("aria-label","الوقت المتبقي للعروض"),o.appendChild(t),!0)}function o(){var o=e("flashDealsSection");if(o&&!o.classList.contains("hidden")&&!document.hidden&&n()){var a=new Date,i=new Date(a);i.setHours(24,0,0,0);var d=Math.max(0,Math.floor((i-a)/1e3));t.innerHTML="<span></span><b>"+r(Math.floor(d/3600))+"</b>:<b>"+r(Math.floor(d%3600/60))+"</b>:<b>"+r(d%60)+"</b>"}}setInterval(o,1e3),o()}catch(a){}}(),function(){try{var t="td_recent_v1",r=12;function d(){try{var e=JSON.parse(n.get(t)||"[]");return Array.isArray(e)?e:[]}catch(t){return[]}}function s(e){if(null!=e&&""!==e){var o=d().filter((function(t){return String(t)!==String(e)}));o.unshift(String(e)),n.set(t,JSON.stringify(o.slice(0,r)))}}function c(t){var e,n=Number(t.discount||0);try{e="function"==typeof getDiscountedUsd?getDiscountedUsd(t):null}catch(t){e=null}if(null==e){var o=Number(null!=t.priceUsd?t.priceUsd:t.price||0);e=n>0?o*(1-n/100):o}try{if(("function"!=typeof window.tdIsGlobalProd||!window.tdIsGlobalProd(t))&&"function"==typeof formatSyp)return formatSyp(e);if("function"==typeof formatUsd)return formatUsd(e)}catch(t){}return formatSyp(e)}function l(){var r=window.state;if(!r||!Array.isArray(r.products)||!r.products.length)return!1;var a=d().map((function(t){return r.products.filter((function(e){return String(e.id)===String(t)&&!1!==e.inStock}))[0]})).filter(Boolean),i=e("tdRecentSection");if(!a.length)return i&&i.classList.add("hidden"),!0;if(!i){var s=e("categoriesGridSection");if(!s||!s.parentNode)return!1;(i=document.createElement("div")).id="tdRecentSection",i.className="space-y-2",i.innerHTML='<div class="flex items-center justify-between px-1"><h3 class="text-sm font-extrabold text-stone-900">شوهد مؤخراً</h3><button type="button" id="tdRecentClear" class="text-[11px] font-bold text-stone-500">مسح</button></div><div id="tdRecentCarousel" class="h-scroll pb-3" style="padding-bottom:10px;"></div>',s.parentNode.insertBefore(i,s),e("tdRecentClear").onclick=function(){n.set(t,"[]"),l()}}return i.classList.remove("hidden"),e("tdRecentCarousel").innerHTML=a.map((function(t){var e=Number(t.discount||0);return"<div data-td-click=\"openProduct\" data-td-arg=\""+o(t.id)+'\" style="width:128px;min-width:128px;max-width:128px;" class="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm cursor-pointer flex flex-col"><div style="height:110px;width:100%;overflow:hidden;" class="relative bg-stone-100"><img loading="lazy" decoding="async" src="'+o(t.image)+'" alt="'+o(t.name)+'" class="w-full h-full object-cover" />'+(e>0?'<span class="absolute top-1.5 left-1.5 bg-rose-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">-'+e+"%</span>":"")+'</div><div class="p-2 space-y-1"><div class="text-[11px] font-extrabold text-stone-900 line-clamp-1">'+o(t.name)+'</div><div class="text-xs font-extrabold text-stone-900" style="line-height:1.45;padding-bottom:2px;">'+o(c(t))+"</div></div></div>"})).join(""),!0}function u(){if("function"==typeof window.openProductModal&&!window.__tdRecentHooked){window.__tdRecentHooked=!0;var t=window.openProductModal;window.openProductModal=function(e){var n=t.apply(this,arguments);try{s(e),setTimeout(l,900)}catch(t){}return n}}}u(),setTimeout(u,1500);var a=0,i=setInterval((function(){a++,(l()||a>25)&&clearInterval(i)}),800)}catch(p){}}(),function(){try{var n=["تم الطلب","قيد التجهيز","في الطريق","تم التسليم"];function r(t){var e=String(t||"");return/ملغ|الغ|رفض|مرتجع|فشل/.test(e)?-1:/تسليم|سُلّم|سلم|مكتمل|وصل|تم الاستلام/.test(e)?3:/شحن|توصيل|طريق|خرج|مندوب/.test(e)?2:/تجهيز|تحضير|تأكيد|مؤكد|موافق|قبول/.test(e)?1:0}function a(t){var e=r(t);return e<0?'<div class="td-track-cancel">'+o(t)+"</div>":'<div class="td-track" data-stage="'+e+'"><div class="td-track-label">حالة الطلب: <b>'+o(t||"قيد المراجعة")+'</b></div><div class="td-track-steps">'+n.map((function(t,n){return'<div class="td-step'+(n<=e?" on":"")+(n===e?" cur":"")+'"><span class="dot">'+(n<e?"✓":n===e?"●":"")+'</span><span class="lbl">'+t+"</span></div>"})).join("")+"</div></div>"}function i(t){try{var e=(window.state.orders||[]).filter((function(e){return e&&String(e.id)===String(t)}))[0];return e&&e.status}catch(t){return""}}function d(){if("function"==typeof window.renderMyAccountOrders&&!window.__tdTrackHooked){window.__tdTrackHooked=!0;var n=window.renderMyAccountOrders;window.renderMyAccountOrders=function(){var o,r=n.apply(this,arguments);try{(o=e("myAccOrdersList"))&&Array.prototype.forEach.call(o.children,(function(e){if(!e.getAttribute("data-td-track")){var n=e.querySelector("span"),o=n?n.textContent.trim():"";if(o){e.setAttribute("data-td-track",o);var r=document.createElement("div");r.className="td-track-wrap",r.innerHTML=a(i(o)||"قيد المراجعة");var d=e.querySelector("button");e.insertBefore(r,d||null);try{(window.tdFetchOrderStatusSafe?window.tdFetchOrderStatusSafe(o):fetch(t+"/orderStatus/"+encodeURIComponent(o)+".json?t="+Date.now()).then((function(t){return t.ok?t.json():null}))).then((function(t){t&&t.status&&(r.innerHTML=a(t.status))})).catch((function(){}))}catch(t){}}}}))}catch(t){}return r}}}d(),setTimeout(d,1500)}catch(s){}}(),function(){try{var t={grid:'<polygon points="12 2 2 7 12 12 22 7 12 2" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.9"/><polyline points="2 12 12 17 22 12" stroke="currentColor" stroke-width="1.9"/><polyline points="2 17 12 22 22 17" stroke="currentColor" stroke-width="1.9"/>',all:'<rect x="3" y="3" width="8" height="8" rx="2.5" fill="var(--c1)" fill-opacity="0.22" stroke="var(--c2)" stroke-width="1.8"/><rect x="13" y="3" width="8" height="8" rx="2.5" fill="var(--c2)" fill-opacity="0.35" stroke="var(--c1)" stroke-width="1.8"/><rect x="3" y="13" width="8" height="8" rx="2.5" fill="var(--c2)" fill-opacity="0.35" stroke="var(--c1)" stroke-width="1.8"/><rect x="13" y="13" width="8" height="8" rx="2.5" fill="#fbbf24" fill-opacity="0.35" stroke="#d97706" stroke-width="1.8"/>',deals:'<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" fill="var(--c2)" fill-opacity="0.26" stroke="var(--c2)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="7.5" cy="7.5" r="1.6" fill="#fbbf24"/><path d="M10.5 14.5l4-4" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/>',newest:'<path d="M12 2.5l2.2 5.6 5.8 2.1-5.8 2.1L12 18l-2.2-5.7L4 10.2l5.8-2.1z" fill="var(--c2)" fill-opacity="0.3" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><path d="M19 15l.9 2.3L22 18.2l-2.1.9L19 21.5l-.9-2.4-2.1-.9 2.1-.9z" fill="#fbbf24" stroke="#f59e0b" stroke-width="1.2" stroke-linejoin="round"/>',local:'<polygon points="13 2 3 14 11.5 14 10.5 22 21 10 12.5 10 13 2" fill="#fbbf24" fill-opacity="0.35" stroke="#f59e0b" stroke-width="1.8" stroke-linejoin="round"/>',global:'<circle cx="12" cy="12" r="9.5" fill="var(--c2)" fill-opacity="0.22" stroke="var(--c2)" stroke-width="1.7"/><path d="M2.5 12h19" stroke="var(--c2)" stroke-width="1.5"/><path d="M12 2.5a14 14 0 0 1 3.8 9.5A14 14 0 0 1 12 21.5 14 14 0 0 1 8.2 12 14 14 0 0 1 12 2.5z" fill="var(--c1)" fill-opacity="0.18" stroke="var(--c2)" stroke-width="1.5"/><circle cx="17.5" cy="6.5" r="1.8" fill="#fbbf24"/>',shirt:'<path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" fill="var(--c2)" fill-opacity="0.26" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><path d="M9.5 2.5L12 6l2.5-3.5" stroke="#fbbf24" stroke-width="1.5" stroke-linecap="round"/>',dress:'<path d="M9 2l3 3.5L15 2l1.6 7.2L20 21.5H4L7.4 9.2z" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><path d="M7.4 9.5h9.2" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/><path d="M10 13.5l2 2 2-2" stroke="var(--c2)" stroke-width="1.4" stroke-linecap="round" opacity="0.75"/>',moon:'<path d="M20.5 13.2A8.8 8.8 0 1 1 10.8 3.5a7 7 0 0 0 9.7 9.7z" fill="var(--c2)" fill-opacity="0.3" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><circle cx="17.5" cy="5.5" r="1.4" fill="#fbbf24"/><circle cx="20" cy="9" r="0.9" fill="#fbbf24"/>',baby:'<circle cx="12" cy="8" r="4" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7"/><path d="M5 21c0-4.2 3-6.5 7-6.5s7 2.3 7 6.5z" fill="var(--c2)" fill-opacity="0.22" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="17.5" r="1.2" fill="#fbbf24"/>',shoe:'<path d="M2.5 17h19v3h-19z" fill="var(--c1)" fill-opacity="0.3" stroke="var(--c2)" stroke-width="1.6" stroke-linejoin="round"/><path d="M4 17c0-5 2.5-8 5.5-8l2.5 2.5c2 1.8 5 2 8 2.5V17z" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/>',bag:'<path d="M6 7h12l1.5 13a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 20L6 7z" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 7V5a3 3 0 0 1 6 0v2" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/><rect x="10.5" y="11" width="3" height="2.2" rx="0.8" fill="#fbbf24"/>',watch:'<rect x="8.5" y="2" width="7" height="4" rx="1" fill="var(--c2)" fill-opacity="0.25" stroke="var(--c2)" stroke-width="1.5"/><rect x="8.5" y="18" width="7" height="4" rx="1" fill="var(--c2)" fill-opacity="0.25" stroke="var(--c2)" stroke-width="1.5"/><circle cx="12" cy="12" r="6" fill="var(--c2)" fill-opacity="0.22" stroke="var(--c2)" stroke-width="1.8"/><polyline points="12 9 12 12 14.2 13.5" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/>',phones:'<path d="M4 14v-2a8 8 0 0 1 16 0v2" stroke="var(--c2)" stroke-width="2" stroke-linecap="round"/><rect x="3" y="13" width="4" height="6.5" rx="2" fill="var(--c2)" fill-opacity="0.35" stroke="var(--c2)" stroke-width="1.6"/><rect x="17" y="13" width="4" height="6.5" rx="2" fill="var(--c2)" fill-opacity="0.35" stroke="var(--c2)" stroke-width="1.6"/>',home:'<path d="M3 10.5l9-7.5 9 7.5V20a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 20z" fill="var(--c2)" fill-opacity="0.25" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><rect x="9.5" y="13" width="5" height="8.5" rx="1" fill="#fbbf24" fill-opacity="0.4" stroke="#f59e0b" stroke-width="1.5"/>',beauty:'<rect x="7" y="9" width="10" height="12" rx="3" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7"/><rect x="9.5" y="4" width="5" height="5" rx="1" fill="#fbbf24" fill-opacity="0.45" stroke="#f59e0b" stroke-width="1.5"/><path d="M12 2v2" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/>',sport:'<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6" stroke="var(--c2)" stroke-width="2.2" stroke-linecap="round"/><path d="M6.5 12h11" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/>',gem:'<polygon points="6 3 18 3 22 9 12 21 2 9" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><path d="M2 9h20M8.5 3l3.5 6 3.5-6M12 9v12" stroke="#fbbf24" stroke-width="1.3" opacity="0.85"/>'},n=[["#0f766e","#14b8a6"],["#be185d","#f472b6"],["#1d4ed8","#60a5fa"],["#b45309","#fbbf24"],["#6d28d9","#a78bfa"],["#047857","#34d399"],["#be123c","#fb7185"],["#0e7490","#22d3ee"]],r={all:"img/cat-all.webp",deals:"img/cat-deals.webp",newest:"img/cat-newest.webp",local:"img/cat-local.webp",dress:"img/cat-women.webp",shirt:"img/cat-men.webp",baby:"img/cat-kids.webp",watch:"img/cat-watches.webp",phones:"img/cat-watches.webp",gem:"img/cat-acc.webp"};function s(){var t=window.state||{},e=t.storeConfig||{},n=e.categoryPhotos&&"object"==typeof e.categoryPhotos?e.categoryPhotos:{},o=e.categoryLabels&&"object"==typeof e.categoryLabels?e.categoryLabels:{},r=Array.isArray(e.hiddenQuickTabs)?e.hiddenQuickTabs:[],a=(Array.isArray(e.removedCategories)?e.removedCategories:[]).concat(["أطفال صبياني","أطفال بناتي"]),i=[],d={},s=Array.isArray(e.categories)?e.categories:[];function c(e){var s,c;(e=String(e||"").trim())&&"الكل"!==e&&!d[e]&&!window.__tdBlockedKidCat(e)&&-1===a.indexOf(e)&&-1===r.indexOf("cat:"+e)&&function(e){var n=Array.isArray(t.products)?t.products:[];return!n.length||("function"==typeof window._tdCatMatches?n.some((function(t){return window._tdCatMatches(t,e)})):n.some((function(t){if(!t)return!1;var n=String(t.category||"").trim();return n===e||-1!==n.indexOf(e)||/ساع|إلكترون|الكترون/.test(e)&&/ساع|إلكترون|الكترون/.test(n)||/طفل|أطفال|اطفال|بيبي/.test(e)&&/طفل|أطفال|اطفال|بيبي/.test(n)})))}(e)&&(d[e]=1,i.push({id:"cat:"+e,label:o["cat:"+e]||e,customImg:n["cat:"+e]||"",ico:(s=e,c=String(s||""),/بيجام|نوم|منزلي|مخمل|روب/.test(c)?"moon":/نسائ|نساء|فست|عباي|جلابي/.test(c)?"dress":/رجال|شباب|قميص|تيشرت/.test(c)?"shirt":/طفل|أطفال|اطفال|بيبي|رضع/.test(c)?"baby":/حذاء|أحذية|احذية|صندل|بوت|شحاط/.test(c)?"shoe":/حقيب|شنط|محفظ/.test(c)?"bag":/ساع/.test(c)?"watch":/إلكترون|الكترون|سماع|هاتف|جوال|تقنية/.test(c)?"phones":/ديكور|أثاث|اثاث|مطبخ|بيت|منزل/.test(c)?"home":/عطر|جمال|مكياج|عناية|تجميل/.test(c)?"beauty":/رياض|لياقة|جيم/.test(c)?"sport":/إكسسوار|اكسسوار|مجوهر|خاتم|سوار/.test(c)?"gem":"all"),cat:e}))}return(Array.isArray(e.dynamicCategories)&&e.dynamicCategories.length?e.dynamicCategories:["نسائي","رجالي","أطفال","ساعات وإلكترونيات"]).forEach(c),s.forEach((function(t){c(t&&(t.name||t.label||t))})),(t.products||[]).forEach((function(t){c(t&&t.category)})),i.push({id:"allcats",label:"جميع الفئات",ico:"grid",fn:"openAllCatsModal()"}),i}var a="";function c(){var i=e("circularStoryRow");if(!i||!i.parentNode)return!1;var d=s(),c=d.map((function(t){return t.id+":"+t.label+":"+(t.customImg||"").slice(-16)})).join("|"),p=e("tdCatRail");return p&&c===a||(a=c,p||((p=document.createElement("div")).id="tdCatRail",p.className="h-scroll td-rail",p.setAttribute("role","tablist"),i.parentNode.insertBefore(p,i.nextSibling)),p.innerHTML=d.map((function(e,a){var i,d,s,c=n[a%n.length];return'<button type="button" role="tab" data-rail="'+o(e.id)+'" style="--c1:'+c[0]+";--c2:"+c[1]+';" class="td-rail-item"><span class="td-rail-ico">'+(i=e.ico,d=e.label,((s="all"===e.id?"":e.customImg||r[i]||"")?'<img src="'+o(window.__safeUrl(s))+'" alt="'+o(d||"")+'" class="td-rail-img" loading="lazy" decoding="async" fetchpriority="low" />':'<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke-linecap="round" stroke-linejoin="round">'+("all"===e.id&&t.grid?t.grid:t[i]||t.all)+"</svg>")+'</span><span class="td-rail-lbl">')+o(e.label)+"</span></button>"})).join(""),p.onclick=function(t){var e=t.target.closest&&t.target.closest(".td-rail-item");if(e){var n=e.getAttribute("data-rail"),o=d.filter((function(t){return t.id===n}))[0];if(o){try{window.TrendABAndroid&&window.TrendABAndroid.hapticTap&&window.TrendABAndroid.hapticTap()}catch(t){}try{"allcats"===o.id&&window.openAllCatsPage?window.openAllCatsPage():o.cat?window._applySheinCatTab(o.cat):window._applyQuickChip(o.id)}catch(t){}l()}}},document.body.classList.add("td-rail-on"),l(),u()),!0}function l(){var t=e("tdCatRail");if(t){var n=document.querySelector("#quickFilterChips .td-shein-tab.active"),o=void 0!==activeCategory&&activeCategory&&"الكل"!==activeCategory?"cat:"+activeCategory:n?n.getAttribute("data-shein-tab"):"all";Array.prototype.forEach.call(t.querySelectorAll(".td-rail-item"),(function(e){var n=e.getAttribute("data-rail")===o;if(e.classList.toggle("active",n),e.setAttribute("aria-selected",n?"true":"false"),n&&t.scrollTo)try{t.scrollTo({left:e.offsetLeft-t.clientWidth/2+e.offsetWidth/2,behavior:"smooth"})}catch(t){}}))}}function u(){var t=e("circularStoryRow"),n=e("tdCatRail");t&&n&&(n.style.display="none"===t.style.display?"none":"")}function p(){if(c()){try{new MutationObserver(u).observe(e("circularStoryRow"),{attributes:!0,attributeFilter:["style"]})}catch(t){}var t=e("quickFilterChips");if(t)try{new MutationObserver((function(){l()})).observe(t,{subtree:!0,attributes:!0,attributeFilter:["class"],childList:!0})}catch(t){}}}window.__tdMarkRailActive=l;var i=0,d=setInterval((function(){i++;var t=!1;try{t=c()}catch(t){}t&&!window.__tdRailBooted&&(window.__tdRailBooted=!0,p()),i>40&&clearInterval(d)}),600);setInterval((function(){try{!document.hidden&&window.__tdRailBooted&&(c(),l())}catch(t){}}),8e3)}catch(f){}}()}();


/* ==== modules/core-05-features.js ==== */
/* TrendAB Storefront Module: modules/core-05-features.js (v503) */
!function(){"use strict";var t=function(t){return document.getElementById(t)};function e(){var n=t("tdQuickChipsSlot");if(n){var o=t("tdQuickSortBar"),r=t("sortSelect");if(!o){(o=document.createElement("div")).id="tdQuickSortBar",o.className="td-v4-sort-bar h-scroll",o.innerHTML=[{val:"featured",label:"الأنسب لك"},{val:"newest",label:"الأحدث"},{val:"deals",label:"الأعلى خصماً"},{val:"price_asc",label:"الأقل سعراً"},{val:"price_desc",label:"الأعلى سعراً"}].map((function(t){return'<button type="button" class="td-v4-sort-pill" data-sort-val="'+t.val+'">'+t.label+"</button>"})).join("")+'<button type="button" id="tdV4ClearFilterBtn" class="td-v4-clear-pill" style="display:none;">مسح الكل ✕</button>',n.insertAdjacentElement("afterend",o),o.querySelectorAll(".td-v4-sort-pill").forEach((function(t){t.onclick=function(){var n=t.dataset.sortVal;if(r){if(!Array.from(r.options).some((function(t){return t.value===n}))){var o=document.createElement("option");o.value=n,o.textContent=t.textContent,r.appendChild(o)}r.value=n,r.dispatchEvent(new Event("change",{bubbles:!0}))}e()}}));var a=t("tdV4ClearFilterBtn");a&&(a.onclick=function(){"function"==typeof window.goToStoreHome?window.goToStoreHome():"function"==typeof window.__setStoreFilter&&window.__setStoreFilter("الكل","الكل",{dealsOnly:!1})})}var i=r?r.value:"featured";o.querySelectorAll(".td-v4-sort-pill").forEach((function(t){t.classList.toggle("on",t.dataset.sortVal===i)}));var d=t("tdV4ClearFilterBtn");if(d){var s=void 0!==window.activeCategory&&"الكل"!==window.activeCategory||void 0!==window.searchQuery&&!!window.searchQuery||!!window.wishlistFilterActive||window._quickFilter&&"all"!==window._quickFilter;d.style.display=s?"inline-flex":"none"}}}function n(){try{e()}catch(t){}try{document.querySelectorAll("#productGrid .pc[data-pid]").forEach((function(t){if("1"!==t.dataset.tdV4Done&&function(t){for(var e=window.state&&Array.isArray(window.state.products)?window.state.products:[],n=0;n<e.length;n++)if(String(e[n].id)===String(t))return e[n];return null}(t.dataset.pid)){t.dataset.tdV4Done="1";var e=t.querySelector(".pc-body");if(e){var n=e.querySelector(".td-v4-colors");n&&n.remove()}}}))}catch(t){}}function o(){n();var e=t("productGrid");if(e&&"MutationObserver"in window){var o=null;new MutationObserver((function(){o&&cancelAnimationFrame(o),o=requestAnimationFrame(n)})).observe(e,{childList:!0})}}"loading"===document.readyState?document.addEventListener("DOMContentLoaded",o,{once:!0}):o()}(),function(){"use strict";var t=document;function e(t,e){try{if(void 0===e)return localStorage.getItem(t);localStorage.setItem(t,e)}catch(t){}return null}t.documentElement;var n=window.requestIdleCallback?function(t){window.requestIdleCallback(t,{timeout:1500})}:function(t){setTimeout(t,300)},o={errors:[],vitals:{},started:Date.now()};try{o.errors=JSON.parse(e("td_err_log_v1")||"[]")}catch(t){o.errors=[]}function r(t,n,r){try{o.errors.unshift({t:(new Date).toISOString(),m:String(t||"").slice(0,160),s:String(n||"").split("/").pop().slice(0,40),l:r||0}),o.errors=o.errors.slice(0,25),e("td_err_log_v1",JSON.stringify(o.errors))}catch(t){}}window.addEventListener("error",(function(t){r(t&&t.message,t&&t.filename,t&&t.lineno)})),window.addEventListener("unhandledrejection",(function(t){r("promise: "+(t&&t.reason&&(t.reason.message||t.reason)),"",0)}));try{new PerformanceObserver((function(t){t.getEntries().forEach((function(t){o.vitals.lcp=Math.round(t.startTime)}))})).observe({type:"largest-contentful-paint",buffered:!0});var a=0;new PerformanceObserver((function(t){t.getEntries().forEach((function(t){t.hadRecentInput||(a+=t.value)})),o.vitals.cls=Math.round(1e3*a)/1e3})).observe({type:"layout-shift",buffered:!0});var i=0;new PerformanceObserver((function(t){t.getEntries().forEach((function(t){i+=Math.max(0,t.duration-50)})),o.vitals.tbt=Math.round(i)})).observe({type:"longtask",buffered:!0})}catch(t){}window.tdDiag=function(){var n=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0]||{};return{version:e("td_app_ver"),vitals:o.vitals,dcl:Math.round(n.domContentLoadedEventEnd||0),load:Math.round(n.loadEventEnd||0),dom:t.getElementsByTagName("*").length,errors:o.errors}},function(){var e=null,n=0;function o(o,r,a){var i=e||((e=t.createElement("div")).id="tdNetBar",e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),t.body.appendChild(e),e);i.className="show "+r,i.textContent=o,clearTimeout(n),a&&(n=setTimeout((function(){i.className=""}),a))}var r=0;window.addEventListener("offline",(function(){clearTimeout(r),r=setTimeout((function(){!1===navigator.onLine&&o("لا يوجد اتصال — بيانات محفوظة","off",3500)}),2500)})),window.addEventListener("online",(function(){clearTimeout(r),o("✓ عاد الاتصال","on",2200)})),!1===navigator.onLine&&setTimeout((function(){!1===navigator.onLine&&o("لا يوجد اتصال — بيانات محفوظة","off",3500)}),2500)}();var d={"✕":"إغلاق","×":"إغلاق","✖":"إغلاق","↑":"العودة للأعلى","":"المفضلة","":"المفضلة","‹":"السابق","›":"التالي","+":"زيادة","−":"إنقاص","-":"إنقاص"},s={x:"إغلاق","shopping-bag":"السلة","shopping-cart":"السلة",heart:"المفضلة",search:"بحث",menu:"القائمة",bell:"الإشعارات",camera:"بحث بالصورة","arrow-up":"العودة للأعلى",trash:"حذف","trash-2":"حذف",plus:"زيادة",minus:"إنقاص",share:"مشاركة","share-2":"مشاركة","chevron-down":"توسيع","chevron-left":"السابق","chevron-right":"التالي",user:"حسابي","message-circle":"الدردشة"},c=!1;function l(){c||(c=!0,n((function(){c=!1,function(){try{Array.prototype.forEach.call(t.querySelectorAll("img:not([alt])"),(function(t){t.setAttribute("alt","")})),Array.prototype.forEach.call(t.querySelectorAll('button:not([aria-label]), a[role="button"]:not([aria-label])'),(function(t){if(t.getAttribute("title"))t.setAttribute("aria-label",t.getAttribute("title"));else{var e=(t.textContent||"").replace(/\s+/g," ").trim();if(!e||d[e]){var n=d[e];if(!n){var o=t.querySelector("[data-lucide]");o&&(n=s[o.getAttribute("data-lucide")])}n&&t.setAttribute("aria-label",n)}}})),Array.prototype.forEach.call(t.querySelectorAll('input:not([aria-label]):not([type="hidden"])'),(function(t){var e=t.getAttribute("placeholder");e&&!t.id||e&&t.setAttribute("aria-label",e)}))}catch(t){}}()})))}try{new MutationObserver(l).observe(t.body,{childList:!0,subtree:!0})}catch(t){}l();var u=!1;function p(){u||(u=!0,n((function(){u=!1,function(){try{var e=t.getElementById("productGrid"),n=0;Array.prototype.forEach.call(t.querySelectorAll("img:not([data-td5])"),(function(t){t.setAttribute("data-td5","1"),t.hasAttribute("decoding")||t.setAttribute("decoding","async"),t.hasAttribute("loading")||e&&n++<4&&e.contains(t)||t.setAttribute("loading","lazy")}))}catch(t){}}()})))}try{new MutationObserver(p).observe(t.body,{childList:!0,subtree:!0})}catch(t){}p(),function(){try{var e=t.getElementById("productGrid");if(e&&!e.children.length){var n='<div id="tdBootSkeleton" style="display:contents;">'+[1,2,3,4].map((function(){return'<div class="td-skel-card"><div class="td-skel-img"></div><div class="td-skel-line" style="width:72%;"></div><div class="td-skel-line" style="width:45%;"></div></div>'})).join("")+"</div>";e.innerHTML=n,setTimeout((function(){var n=t.getElementById("tdBootSkeleton");n&&e.children.length>1&&n.remove()}),6e3)}window.openTrustGuide=function(){var e=t.getElementById("tdTrustGuideModal");e?e.style.display="flex":((e=t.createElement("div")).id="tdTrustGuideModal",e.setAttribute("dir","rtl"),e.style.cssText="position:fixed;inset:0;z-index:9995;display:flex;align-items:flex-end;justify-content:center;background:rgba(15,23,42,0.52);",e.innerHTML='<div style="width:100%;max-width:460px;background:#ffffff;border-radius:22px 22px 0 0;padding:18px 18px 24px;box-shadow:0 -8px 30px rgba(0,0,0,0.2);" data-td-click="stopProp"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;"><div style="font-size:15px;font-weight:900;color:#0f766e;">كيف تطلب من TrendAB بكل سهولة؟</div><button type="button" data-td-click="closeTrustGuide" style="width:32px;height:32px;border-radius:50%;border:0;background:#f1f5f9;color:#0f172a;font-weight:900;cursor:pointer;">✕</button></div><div style="display:flex;flex-direction:column;gap:10px;font-size:12.5px;color:#334155;line-height:1.6;"><div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;"><b style="color:#0f172a;">1. اختر ما يعجبك بدون تسجيل حساب:</b> تصفح الأقسام، اختر اللون أو المقاس المتوفر وأضف للسلة فوراً.</div><div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;"><b style="color:#0f172a;">2. معلومات بسيطة فقط:</b> اكتب اسمك، رقم هاتفك، ومحافظتك لإرسال الطلب وتأكيده معك مباشرة.</div><div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;"><b style="color:#0f172a;">3. توصيل ومتابعة واضحة:</b> تصل الشحنة ('+String(window.tdGetLiveDeliveryEta?window.tdGetLiveDeliveryEta():"3–5 أيام عمل")+') للمحافظات السورية حسب شركة الشحن، وتتابع حالتها من قسم «طلباتي».</div></div><button type="button" data-td-click="closeTrustGuide" style="margin-top:14px;width:100%;padding:11px;border-radius:14px;border:0;background:#0f766e;color:#fff;font-size:13px;font-weight:900;cursor:pointer;">فهمت، متابعة التسوق</button></div>',e.onclick=function(){e.style.display="none"},t.body.appendChild(e))},t.addEventListener("DOMContentLoaded",(function(){var e=t.getElementById("temuTrustBar");e&&(e.style.cursor="pointer",e.title="اضغط لمعرفة طريقة الطلب والتوصيل",e.addEventListener("click",window.openTrustGuide))}))}catch(t){}}()}(),function(){"use strict";function t(t){return String(t||"").toLowerCase().replace(/[\u064B-\u065F\u0670]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/\s+/g," ").trim()}window.tdNormAr=t;var e="",n={};window.tdSmartSearch=function(o){var r=window.state&&Array.isArray(window.state.products)?window.state.products:[],a=t(o);if(!a)return r;for(var i=a.split(" ").filter(Boolean),d=function(){var o=window.state&&Array.isArray(window.state.products)?window.state.products:[],r=o.length+":"+(o[0]?o[0].id:"")+":"+(o[o.length-1]?o[o.length-1].id:"");if(r===e)return n;e=r,n={};for(var a=0;a<o.length;a++){var i=o[a];i&&(n[i.id]=t([i.name,i.category,i.subCategory,i.desc,i.brand].filter(Boolean).join(" ")))}return n}(),s=[],c=0;c<r.length;c++){var l=r[c];if(l){for(var u=d[l.id]||"",p=!0,f=0;f<i.length;f++)if(-1===u.indexOf(i[f])){p=!1;break}if(p){var m=-1!==t(l.name).indexOf(a)?100:50;!1!==l.inStock&&(m+=10),s.push({p:l,s:m})}}}return s.sort((function(t,e){return e.s-t.s})),s.map((function(t){return t.p}))};var o=!1;function r(){if(!o){var t=window.state&&Array.isArray(window.state.products)?window.state.products:[];if(t.length){o=!0;for(var e=Math.min(8,t.length),n=0;n<e;n++){var r=t[n]&&t[n].image;if(r){var a="function"==typeof window.tdThumbUrl?window.tdThumbUrl(r):r,i=new Image;i.decoding="async",i.src=a}}}}}var a=window.requestIdleCallback?function(t){window.requestIdleCallback(t,{timeout:2500})}:function(t){setTimeout(t,900)};document.addEventListener("DOMContentLoaded",(function(){setTimeout((function(){a(r)}),1200)}))}(),function(){"use strict";var t=document,e=0,n=[];function o(t){t instanceof HTMLImageElement&&"1"!==t.dataset.tdFade&&(t.dataset.tdFade="1",t.style.opacity="1")}t.addEventListener("click",(function(o){var r=o.target&&"modalMainImg"===o.target.id?o.target:null;if(r){var cs=r.currentSrc||r.src,a=[];t.querySelectorAll("#modalThumbsRow img").forEach((function(t){var u=t.currentSrc||t.src;u&&-1===a.indexOf(u)&&a.push(u)})),!a.length&&cs&&a.push(cs);var i=a.indexOf(cs);if(i<0&&cs){a.unshift(cs);i=0}n=a;var d=function(){var o=t.getElementById("tdPhotoLightbox");if(o)return o;function r(o){if(n.length){e=(o+n.length)%n.length;var r=t.getElementById("tdLbImg"),a=t.getElementById("tdLbCount");r&&(r.style.opacity="0.4",r.src=n[e],r.onload=function(){r.style.opacity="1"}),a&&(a.textContent=e+1+" / "+n.length)}}(o=t.createElement("div")).id="tdPhotoLightbox",o.setAttribute("dir","rtl"),o.style.cssText="position:fixed;inset:0;z-index:10050;background:rgba(5,8,15,0.96);display:none;flex-direction:column;align-items:center;justify-content:center;touch-action:pan-y;",o.innerHTML='<div style="position:absolute;top:calc(14px + env(safe-area-inset-top,0px));left:16px;right:16px;display:flex;align-items:center;justify-content:space-between;z-index:2;"><span id="tdLbCount" style="color:#fff;font-size:12.5px;font-weight:800;background:rgba(255,255,255,0.14);padding:5px 12px;border-radius:999px;">1 / 1</span><button type="button" id="tdLbClose" aria-label="إغلاق" style="width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,0.18);color:#fff;font-size:18px;font-weight:900;cursor:pointer;">✕</button></div><img id="tdLbImg" alt="معاينة الصورة" style="max-width:96vw;max-height:82vh;object-fit:contain;border-radius:12px;transition:opacity 0.18s ease;" /><div style="position:absolute;bottom:calc(18px + env(safe-area-inset-bottom,0px));display:flex;gap:14px;z-index:2;"><button type="button" id="tdLbPrev" style="padding:8px 18px;border-radius:999px;border:1px solid rgba(255,255,255,0.24);background:rgba(255,255,255,0.12);color:#fff;font-size:13px;font-weight:800;cursor:pointer;">السابق ›</button><button type="button" id="tdLbNext" style="padding:8px 18px;border-radius:999px;border:1px solid rgba(255,255,255,0.24);background:rgba(255,255,255,0.12);color:#fff;font-size:13px;font-weight:800;cursor:pointer;">‹ التالي</button></div>',t.body.appendChild(o),t.getElementById("tdLbClose").onclick=function(){o.style.display="none"},t.getElementById("tdLbPrev").onclick=function(t){t.stopPropagation(),r(e-1)},t.getElementById("tdLbNext").onclick=function(t){t.stopPropagation(),r(e+1)},o.onclick=function(t){t.target===o&&(o.style.display="none")};var a=0;return o.addEventListener("touchstart",(function(t){t.touches&&t.touches[0]&&(a=t.touches[0].clientX)}),{passive:!0}),o.addEventListener("touchend",(function(t){if(t.changedTouches&&t.changedTouches[0]){var n=t.changedTouches[0].clientX-a;Math.abs(n)>45&&r(n>0?e-1:e+1)}}),{passive:!0}),o.__show=r,o}();d.style.display="flex",d.__show(i>=0?i:0)}})),t.addEventListener("DOMContentLoaded",(function(){t.querySelectorAll("#productGrid img, #tdCatPageGrid img").forEach(o),"MutationObserver"in window&&new MutationObserver((function(t){t.forEach((function(t){t.addedNodes.forEach((function(t){1===t.nodeType&&("IMG"===t.tagName?o(t):t.querySelectorAll&&t.querySelectorAll("#productGrid img, #tdCatPageGrid img").forEach(o))}))}))})).observe(t.documentElement,{childList:!0,subtree:!0})}));var r=window.showToast;"function"!=typeof r||window.__tdV176ToastWrap||(window.__tdV176ToastWrap=!0,window.showToast=function(e){var n=r.apply(this,arguments);if("string"==typeof e&&-1!==e.indexOf("السلة")&&-1===e.indexOf("فارغة")){var o=t.getElementById("toastBanner");if(o&&!o.querySelector(".td-toast-go")){var a=t.createElement("button");a.type="button",a.className="td-toast-go",a.textContent="عرض السلة ←",a.style.cssText="margin-inline-start:10px;background:#0f766e;color:#fff;border:0;border-radius:999px;padding:3px 10px;font-size:11px;font-weight:900;cursor:pointer;",a.onclick=function(t){t.stopPropagation(),"function"==typeof window.closeProductModal&&window.closeProductModal(),"function"==typeof window.switchTab&&window.switchTab("cart")},o.appendChild(a)}}return n})}(),function(){"use strict";var t=document,e="https://bushra-online-4f2d7-default-rtdb.firebaseio.com";function n(){setInterval((async function(){try{if(document.hidden||"undefined"!=typeof navigator&&!1===navigator.onLine)return;var t=localStorage.getItem("td_my_orders_v1");if(!t)return;var n=JSON.parse(t);if(!Array.isArray(n)||!n.length)return;for(var o=!1,r=0;r<Math.min(n.length,5);r++){var a=n[r];if(a&&a.id){var i=await fetch(e+"/orders/"+encodeURIComponent(a.id)+"/status.json");if(i.ok){var d=await i.json();if(d&&"string"==typeof d&&d!==a.status&&(a.status=d,o=!0,"function"==typeof window.showToast)){var s="confirmed"===d?"تم تأكيد طلبك":"shipped"===d?"طلبك بالطريق إليك":"تحديث على طلبك: "+d;window.showToast(s)}}}}o&&localStorage.setItem("td_my_orders_v1",JSON.stringify(n))}catch(t){}}),6e4)}function o(){var e="td_last_customer_v1";t.addEventListener("submit",(function(){try{var n=(t.getElementById("custName")||{}).value||"",o=(t.getElementById("custPhone")||{}).value||"",r=(t.getElementById("custGov")||{}).value||"",a=(t.getElementById("custAddress")||{}).value||"";n&&o&&localStorage.setItem(e,JSON.stringify({name:n,phone:o,gov:r,addr:a}))}catch(t){}}),!0);var n=function(){try{var n=JSON.parse(localStorage.getItem(e)||"null");if(!n)return;var o=t.getElementById("custName"),r=t.getElementById("custPhone"),a=t.getElementById("custGov"),i=t.getElementById("custAddress");o&&!o.value&&n.name&&(o.value=n.name),r&&!r.value&&n.phone&&(r.value=n.phone),a&&!a.value&&n.gov&&(a.value=n.gov),i&&!i.value&&n.addr&&(i.value=n.addr)}catch(t){}};"loading"===t.readyState?t.addEventListener("DOMContentLoaded",n):setTimeout(n,800)}window.tdCopyProductLink=function(e){try{var n="https://trendab.web.app/?product="+encodeURIComponent(e);if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(n);else{var o=t.createElement("textarea");o.value=n,t.body.appendChild(o),o.select(),t.execCommand("copy"),o.remove()}"function"==typeof window.showToast&&window.showToast("تم نسخ رابط المنتج")}catch(t){}},"loading"===t.readyState?t.addEventListener("DOMContentLoaded",(function(){n(),o()})):(n(),o())}(),function(){"use strict";var t=document,e="td_v193_recent_ids";function n(t){return"function"==typeof window.__esc?window.__esc(t):String(null==t?"":t).replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))}function o(t){return"function"==typeof window.tdNormAr?window.tdNormAr(t):String(t||"").toLowerCase().replace(/[\u064B-\u065F\u0670]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").trim()}function r(){var e=t.getElementById("tdV203RecommendedWrap");e&&(e.hidden=!0)}function a(){!function(){var e=t.getElementById("searchInput");if(e&&!t.getElementById("tdV200SearchSuggestions")){var r=e.closest(".relative")||e.parentElement;if(r){r.classList.add("td-v200-search-host");var a=t.createElement("div");a.id="tdV200SearchSuggestions",a.className="td-v200-search-suggestions",a.hidden=!0,a.setAttribute("role","listbox"),r.appendChild(a),e.addEventListener("input",d),e.addEventListener("focus",(function(){(e.value||"").trim().length>=2&&d()})),e.addEventListener("keydown",(function(t){"Escape"===t.key&&i()})),t.addEventListener("click",(function(t){var e=t.target.closest("[data-td-suggest]");if(e){var n=e.getAttribute("data-td-suggest");return i(),void("function"==typeof window.openProductModal&&window.openProductModal(n))}r.contains(t.target)||i()}))}}function i(){a.hidden=!0}function d(){var t=o(e.value||"");if(t.length<2)i();else{var r=(window.state&&Array.isArray(window.state.products)?window.state.products.filter(Boolean):[]).filter((function(e){return o([e.name,e.nameAr,e.nameEn,e.brand,e.brandAr,e.category,e.subCategory,e.desc,e.description].join(" ")).indexOf(t)>=0})).slice(0,6);r.length?(a.innerHTML='<div class="td-v200-suggest-title">نتائج سريعة</div>'+r.map((function(t){var e=function(t){return t&&(t.image||Array.isArray(t.images)&&t.images[0])||""}(t);return'<button type="button" role="option" class="td-v200-suggest-item" data-td-suggest="'+n(t.id)+'">'+(e?'<img src="'+n(e)+'" alt="" loading="lazy">':'<span class="td-v200-suggest-placeholder">✦</span>')+"<span><b>"+n(t.name||"")+"</b><small>"+n(t.category||"")+" · <i>"+n(function(t){var e="function"==typeof getDiscountedUsd?getDiscountedUsd(t):Number(t&&t.priceUsd||0)*(1-Number(t&&t.discount||0)/100);try{return"function"==typeof window.getDisplayPrice?window.getDisplayPrice(e,t).primary:"function"==typeof window.formatPrice?window.formatPrice(e,t):"$"+e.toFixed(2)}catch(t){return"$"+e.toFixed(2)}}(t))+"</i></small></span></button>"})).join(""),a.hidden=!1):i()}}}(),function(){if("function"==typeof window.openProductModal&&!window.openProductModal.__tdV203Hooked){var t=window.openProductModal;window.openProductModal=function(n){var o=n&&"object"==typeof n?n.id:n;return o&&function(t){if(t){var n=String(t),o=function(){try{var t=JSON.parse(localStorage.getItem(e)||"[]");return Array.isArray(t)?t.map(String):[]}catch(t){return[]}}().filter((function(t){return t!==n}));o.unshift(n);try{localStorage.setItem(e,JSON.stringify(o.slice(0,10)))}catch(t){}r()}}(o),t.apply(this,arguments)},window.openProductModal.__tdV203Hooked=!0}}(),r()}"loading"===t.readyState?t.addEventListener("DOMContentLoaded",a,{once:!0}):a();var i=0,d=setInterval((function(){a(),++i>=20&&clearInterval(d)}),600)}(),function(){var t=window._shareActiveProduct;window._shareActiveProduct=async function(){var e=null;try{if(window.selectedModalProduct&&(e=window.selectedModalProduct),!e&&window.state&&Array.isArray(window.state.products)){var n=new URLSearchParams(location.search).get("p")||new URLSearchParams(location.search).get("product");n&&(e=window.state.products.find((function(t){return String(t.id)===String(n)})))}}catch(t){}if(!e&&"function"==typeof t)return t.apply(this,arguments);if(e){var o=[];Array.isArray(e.images)&&e.images.forEach((function(t){t&&-1===o.indexOf(t)&&o.push(t)})),e.image&&-1===o.indexOf(e.image)&&o.unshift(e.image),o=o.slice(0,6);var r="https://trendab.web.app/?product="+encodeURIComponent(e.id),a=String(e.desc||e.description||"").replace(/\s+/g," ").trim(),i=a?a.slice(0,115)+(a.length>115?"…":""):"",d=Array.isArray(e.sizes)&&e.sizes.length?e.sizes.join(" · "):"",s=Array.isArray(e.colors)&&e.colors.length?e.colors.join(" · "):"",c=[""+e.name];d&&c.push("المقاسات: "+d),s&&c.push("الألوان: "+s),i&&c.push(""+i),c.push("رابط المنتج المباشر:\n"+r);var l=c.join("\n");try{navigator.clipboard&&navigator.clipboard.writeText&&await navigator.clipboard.writeText(r),"function"==typeof showToast&&showToast("تم نسخ رابط المنتج المباشر")}catch(t){}if(window.TrendABAndroid&&"function"==typeof window.TrendABAndroid.shareMultipleImages&&o.length)window.TrendABAndroid.shareMultipleImages(e.name||"TrendAB",l,JSON.stringify(o));else{if(navigator.share&&navigator.canShare&&o.length)try{for(var u=[],p=0;p<Math.min(o.length,4);p++){var f="undefined"!=typeof AbortController?new AbortController:null,m=f?setTimeout((function(){f.abort()}),3e3):null,g=await fetch(o[p],f?{signal:f.signal}:void 0).catch((function(){return null}));if(m&&clearTimeout(m),g&&g.ok){var h=await g.blob(),w=/png/i.test(h.type)?"png":/webp/i.test(h.type)?"webp":"jpg";u.push(new File([h],"TrendAB-"+e.id+"-"+(p+1)+"."+w,{type:h.type||"image/jpeg"}))}}if(u.length&&navigator.canShare({files:u}))return void await navigator.share({title:e.name,text:l,url:r,files:u})}catch(t){}if(navigator.share)try{return void await navigator.share({title:e.name,text:l,url:r})}catch(t){}try{navigator.clipboard&&navigator.clipboard.writeText&&await navigator.clipboard.writeText(l+"\n"+r),"function"==typeof showToast&&showToast("✓ تم نسخ النص والرابط للمشاركة")}catch(t){}}}}}(),function(){window.__tdPickVisualCandidates=async function(t,e){try{var n=new Image;await new Promise((function(e,o){n.onload=e,n.onerror=o,n.src=t}));var o=n.width,r=n.height,a=r>1.38*o,i=a?Math.round(.04*o):0,d=a?Math.round(.14*r):0,s=a?Math.round(.92*o):o,c=a?Math.round(.68*r):r,l=document.createElement("canvas");l.width=36,l.height=36;var u=l.getContext("2d");function p(t){for(var e=new Array(24).fill(0),n=0,o=0;o<t.length;o+=4){var r=t[o],a=t[o+1],i=t[o+2];if(!(r>242&&a>242&&i>242||r<14&&a<14&&i<14)){n++;var d=Math.max(r,a,i),s=d-Math.min(r,a,i);if(s<18)e[18+Math.min(5,Math.floor((r+a+i)/3/43))]++;else{var c=d===r?(a-i)/s%6:d===a?(i-r)/s+2:(r-a)/s+4;c=(60*c+360)%360,e[Math.min(17,Math.floor(c/20))]++}}}if(n>0)for(var l=0;l<24;l++)e[l]/=n;return e}u.drawImage(n,i,d,s,c,0,0,36,36);var f=p(u.getImageData(0,0,36,36).data),m=document.createElement("canvas");m.width=36,m.height=36,m.getContext("2d").drawImage(n,i+.22*s,d+.18*c,.56*s,.64*c,0,0,36,36);var g=p(m.getContext("2d").getImageData(0,0,36,36).data),h=document.createElement("canvas");h.width=36,h.height=36,h.getContext("2d").drawImage(n,i+.05*s,d+.22*c,.44*s,.56*c,0,0,36,36);var w=p(h.getContext("2d").getImageData(0,0,36,36).data);function y(t){for(var e=0,n=0,o=0,r=0;r<24;r++)e+=Math.abs(f[r]-t[r]),n+=Math.abs(g[r]-t[r]),o+=Math.abs(w[r]-t[r]);return Math.min(e,n,o)}var b=window.__tdV217HistCache=window.__tdV217HistCache||{},v=[];e.filter((function(t){return t&&!1!==t.inStock})).slice(0,200).forEach((function(t){var e=[];t.image&&e.push(t.image),Array.isArray(t.images)&&t.images.forEach((function(t){t&&-1===e.indexOf(t)&&e.push(t)})),e.slice(0,4).forEach((function(e){v.push({p:t,url:e})}))}));var x=new Array(v.length),S=0,C=0;await new Promise((function(t){if(!v.length)return t();!function e(){if(S>=v.length&&0===C)return t();for(;C<8&&S<v.length;)!function(t){C++;var n=v[t],o=n.url;if(b[o]){var r=y(b[o]);return x[t]={p:n.p,url:o,dist:r},C--,void e()}var a=new Image;a.crossOrigin="anonymous";var i=setTimeout((function(){a.onload=a.onerror=null,x[t]={p:n.p,url:o,dist:9},C--,e()}),1200);a.onload=function(){clearTimeout(i);try{var r=document.createElement("canvas");r.width=36,r.height=36,r.getContext("2d").drawImage(a,0,0,36,36);var d=p(r.getContext("2d").getImageData(0,0,36,36).data);b[o]=d;var s=y(d);x[t]={p:n.p,url:o,dist:s}}catch(e){x[t]={p:n.p,url:o,dist:9}}C--,e()},a.onerror=function(){clearTimeout(i),x[t]={p:n.p,url:o,dist:9},C--,e()},a.src=o.indexOf("/image/upload/")>=0?o.replace("/image/upload/","/image/upload/w_64,h_64,c_fill,f_jpg/"):o}(S++)}()}));var _={};return x.filter(Boolean).forEach((function(t){var e=String(t.p.id);(!_[e]||t.dist<_[e].dist)&&(_[e]=t)})),Object.values(_).sort((function(t,e){return t.dist-e.dist})).slice(0,10).map((function(t){return{id:t.p.id,name:t.p.name,imageUrl:t.url}}))}catch(A){return[]}};var t=window.fetch;"function"!=typeof t||window.__tdV217FetchHook||(window.__tdV217FetchHook=!0,window.fetch=async function(e,n){try{if(String(e).indexOf("trendab-ai.trendab-store.workers.dev")>=0&&n&&"string"==typeof n.body){var o=JSON.parse(n.body);if(o&&!0===o.visualSearch&&Array.isArray(o.catalog)){for(var r=window.state&&Array.isArray(window.state.products)?window.state.products:[],a={},i=0;i<r.length;i++)r[i]&&r[i].id&&r[i].image&&(a[String(r[i].id)]=r[i].image);n=Object.assign({},n,{body:JSON.stringify(o)})}}}catch(t){}return t.call(this,e,n)})}(),function(){"use strict";var t=document,e=0,n=0;function o(t){try{return t()}catch(t){return}}function r(){var e=t.getElementById("tdDiagModal");e&&e.remove()}function a(){r();var e=function(){var e={};try{e="function"==typeof window.tdDiag?window.tdDiag():{}}catch(t){}var n=navigator,r=n.connection||{};return{time:(new Date).toISOString(),app:window.TrendABAndroid&&"function"==typeof window.TrendABAndroid.getAppVersion?"android "+o((function(){return window.TrendABAndroid.getAppVersion()})):"web",site:e.version||o((function(){return localStorage.getItem("td_app_ver")})),vitals:e.vitals||{},dcl:e.dcl,load:e.load,dom:e.dom||t.getElementsByTagName("*").length,products:o((function(){return(window.state&&window.state.products||[]).length})),net:{online:n.onLine,type:r.effectiveType,downlink:r.downlink,rtt:r.rtt,saveData:r.saveData},device:{memGB:n.deviceMemory,cores:n.hardwareConcurrency,screen:screen.width+"x"+screen.height,dpr:window.devicePixelRatio,ua:String(n.userAgent).slice(0,140)},errors:e.errors||[]}}(),n=JSON.stringify(e,null,2),a=e.vitals||{},d=t.createElement("div");d.id="tdDiagModal",d.setAttribute("role","dialog"),d.setAttribute("aria-label","تشخيص التطبيق"),d.innerHTML='<div class="tdg-card"><div class="tdg-head"><b>تشخيص TrendAB</b><button type="button" class="tdg-x" aria-label="إغلاق">✕</button></div><div class="tdg-grid">'+i("الإصدار",e.site||"—")+i("التطبيق",e.app)+i("LCP",null!=a.lcp?a.lcp+" ms":"—")+i("CLS",null!=a.cls?a.cls:"—")+i("TBT",null!=a.tbt?a.tbt+" ms":"—")+i("DOM",e.dom)+i("الشبكة",(e.net.type||"—")+(!1===e.net.online?" (غير متصل)":""))+i("الذاكرة",e.device.memGB?e.device.memGB+" GB":"—")+i("المنتجات",null!=e.products?e.products:"—")+i("أخطاء",(e.errors||[]).length)+'</div><pre class="tdg-pre"></pre><div class="tdg-act"><button type="button" class="tdg-copy">نسخ التقرير</button></div></div>',t.body.appendChild(d),d.querySelector(".tdg-pre").textContent=n,d.querySelector(".tdg-x").onclick=r,d.addEventListener("click",(function(t){t.target===d&&r()})),d.querySelector(".tdg-copy").onclick=function(e){var o=e.currentTarget;function r(t){o.textContent=t?"✓ تم النسخ — الصقه في واتساب":"تعذّر النسخ: حدّد النص يدوياً"}try{if(navigator.clipboard&&navigator.clipboard.writeText)return void navigator.clipboard.writeText(n).then((function(){r(!0)}),(function(){r(!1)}))}catch(t){}try{var a=t.createRange();a.selectNodeContents(d.querySelector(".tdg-pre"));var i=window.getSelection();i.removeAllRanges(),i.addRange(a),r(t.execCommand&&t.execCommand("copy"))}catch(t){r(!1)}}}function i(t,e){return'<div class="tdg-c"><span>'+t+"</span><b>"+String(null==e?"—":e).replace(/[<>&]/g,"")+"</b></div>"}t.addEventListener("click",(function(t){if(t.target&&t.target.closest&&t.target.closest("header img, #headerBrandName")){var o=Date.now();e=o-n<900?e+1:1,n=o,e>=5&&(e=0,a())}}),!0),window.tdOpenDiag=a}(),function(){"use strict";var t=document,e={},n=null,o=0,r=0;function a(t){var e=t.getAttribute("data-pid")||("openProduct"===t.getAttribute("data-td-click")?t.getAttribute("data-td-arg"):"");if(e)return e;var n=/openProductModal\('([^']+)'\)/.exec(t.getAttribute("onclick")||"");return n?n[1]:""}function i(t){if(!t.__tdv211){t.__tdv211=1;var o=a(t);o&&!e[o]&&n&&(e[o]=1)}}function d(t){try{if(1!==t.nodeType)return;t.classList&&t.classList.contains("pc")&&i(t);for(var e=t.querySelectorAll?t.querySelectorAll(".pc"):[],n=0;n<e.length;n++)i(e[n])}catch(t){}}function s(){var e=t.getElementById("cartBadge");if(e&&!e.__tdv211){e.__tdv211=1;var n=e.textContent;new MutationObserver((function(){var t=e.textContent;t!==n&&(n=t,e.classList.remove("td-bump"),e.offsetWidth,e.classList.add("td-bump"),setTimeout((function(){e.classList.remove("td-bump")}),600))})).observe(e,{childList:!0,characterData:!0,subtree:!0})}}function c(){try{if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;"IntersectionObserver"in window&&(n=new IntersectionObserver((function(t){t.forEach((function(t){t.isIntersecting&&function(t,i){if(n)try{n.unobserve(t)}catch(t){}var d=a(t);d&&(e[d]=1),t.classList.remove("td-pre"),t.style.animationDelay=55*Math.min(o++,7)+"ms",clearTimeout(r),r=setTimeout((function(){o=0}),160),t.classList.add("td-reveal"),setTimeout((function(){t.classList.remove("td-reveal"),t.style.animationDelay=""}),1e3)}(t.target)}))}),{threshold:.06,rootMargin:"0px 0px 6% 0px"})),d(t.body),new MutationObserver((function(t){for(var e=0;e<t.length;e++)for(var n=t[e].addedNodes,o=0;o<n.length;o++)d(n[o])})).observe(t.body,{childList:!0,subtree:!0}),t.addEventListener("click",(function(t){var e=t.target&&t.target.closest&&t.target.closest(".pc-heart, #modalWishBtn");e&&(e.classList.remove("td-pop"),requestAnimationFrame((function(){e.classList.add("td-pop")})),setTimeout((function(){e.classList.remove("td-pop")}),600))}),!0),t.addEventListener("pointerdown",(function(e){var n=e.target&&e.target.closest&&e.target.closest("#modalAddToCartBtn");if(n){var o=n.getBoundingClientRect(),r=2*Math.max(o.width,o.height),a=t.createElement("span");a.className="td-ripple",a.style.cssText="width:"+r+"px;height:"+r+"px;left:"+(e.clientX-o.left-r/2)+"px;top:"+(e.clientY-o.top-r/2)+"px","static"===getComputedStyle(n).position&&(n.style.position="relative"),n.style.overflow="hidden",n.appendChild(a),setTimeout((function(){a.parentNode&&a.parentNode.removeChild(a)}),700)}}),!0),s();var i=0,c=setInterval((function(){s(),++i>20&&clearInterval(c)}),600)}catch(t){}}"loading"===t.readyState?t.addEventListener("DOMContentLoaded",c,{once:!0}):c()}(),function(){"use strict";var t=document;window.__tdSyncHeart=function(e,n){try{for(var o=t.querySelectorAll(".pc-heart, .pc-wishlist-btn"),r="'"+e+"'",a=0;a<o.length;a++){var i=o[a];((i.getAttribute("onclick")||"").indexOf(r)<0&&String(i.getAttribute("data-td-arg")||"")!==String(e))||(i.classList.toggle("on",!!n),i.setAttribute("aria-pressed",n?"true":"false"),i.setAttribute("aria-label",n?"إزالة من المفضلة":"إضافة للمفضلة"))}var d=window.state&&Array.isArray(window.state.wishlist)?window.state.wishlist.length:0,s=t.getElementById("hdrWish"),c=s&&s.querySelector("i");c&&(c.hidden=!d,c.textContent=d);for(var l=t.querySelectorAll("button"),u=0;u<l.length;u++)l[u].firstChild,0===l[u].childElementCount&&/المفضلة \(\d+\)/.test(l[u].textContent)&&(l[u].textContent=l[u].textContent.replace(/\(\d+\)/,"("+d+")"));return!0}catch(t){return!1}};var e=".pc-img, .pc-img-wrap, #modalGalleryWrap, [data-cat-pid] > div:first-child";function n(t){try{var n=t.closest&&t.closest(e);n&&t.naturalWidth>0&&n.classList.add("td-ld")}catch(t){}}function o(e){try{for(var o=(1===e.nodeType?e:t).querySelectorAll("img"),r=0;r<o.length;r++)o[r].complete&&n(o[r])}catch(t){}}function r(){o(t);var e=0,r=[];new MutationObserver((function(t){for(var a=0;a<t.length;a++)for(var i=t[a].addedNodes,d=0;d<i.length;d++)1===i[d].nodeType&&r.push(i[d]);!e&&r.length&&(e=setTimeout((function(){e=0;var t=r;r=[];for(var a=0;a<t.length;a++){var i=t[a];"IMG"===i.tagName?i.complete&&n(i):i.querySelector&&i.querySelector("img")&&o(i)}}),120))})).observe(t.body,{childList:!0,subtree:!0})}t.addEventListener("load",(function(t){var e=t.target;e&&"IMG"===e.tagName&&n(e)}),!0),"loading"===t.readyState?t.addEventListener("DOMContentLoaded",r,{once:!0}):r()}(),function(){"use strict";var t=document;function e(){var e=t.getElementById("tdLightboxModal"),n=t.getElementById("tdLightboxImg");if(e&&n&&!e.__tdZ){e.__tdZ=1;var o=n.parentNode;n.removeAttribute("onclick"),n.draggable=!1,n.classList.remove("td-zoomed"),o.style.overflow="hidden",o.style.touchAction="none",o.style.padding="0",o.style.height="82vh",o.style.maxWidth="720px",n.style.transition="none",n.style.willChange="transform",n.style.touchAction="none",n.style.userSelect="none",n.style.webkitUserDrag="none",n.style.cursor="zoom-in",n.style.borderRadius="0";var r=e.lastElementChild;r&&"DIV"===r.tagName&&(r.textContent="قرّب بإصبعين • انقر مرتين • اسحب للأسفل للإغلاق");var a=1,i=0,d=0,s=5,c=new Map,l=null,u=0,p=0,f=!1,m=0,g=0,h={t:0,x:0,y:0},w=e.style.background||"rgba(0,0,0,0.95)",y=0;o.addEventListener("pointerdown",(function(t){if(!y){try{o.setPointerCapture(t.pointerId)}catch(t){}if(c.set(t.pointerId,{x:t.clientX,y:t.clientY}),1===c.size&&(m=0,g=Date.now(),f=!1),2===c.size){var e=T();l=e,u=e.d,f=!1}}})),o.addEventListener("pointermove",(function(t){var e=c.get(t.pointerId);if(e){var n=t.clientX-e.x,o=t.clientY-e.y;if(e.x=t.clientX,e.y=t.clientY,m+=Math.abs(n)+Math.abs(o),c.size>=2){var r=T(),p=Math.max(.8,Math.min(1.1*s,a*(r.d/u))),g=E();return i=r.x-g.x-(l.x-g.x-i)*(p/a),d=r.y-g.y-(l.y-g.y-d)*(p/a),a=p,l=r,u=r.d,void S()}if(a>1.02){var h=C();i=A(i+n,h.x,n),d=A(d+o,h.y,o),S()}else(f||m>10&&Math.abs(d+o)>Math.abs(n))&&(f=!0,d+=o,i+=.3*n,k(Math.max(.15,1-Math.abs(d)/420)),S())}})),o.addEventListener("pointerup",L),o.addEventListener("pointercancel",L),o.addEventListener("wheel",(function(t){t.preventDefault(),B(t.clientX,t.clientY,a*Math.exp(.0018*-t.deltaY)),_(),S()}),{passive:!1}),["touchstart","touchmove","touchend"].forEach((function(t){e.addEventListener(t,(function(t){t.target!==n&&t.target!==o||t.stopPropagation()}),!0)}));var b=window.tdOpenLightbox;window.tdOpenLightbox=function(t){var e=b?b.apply(this,arguments):null;return I(),n.classList.remove("td-zoomed"),e};var v=window.tdCloseLightbox;window.tdCloseLightbox=function(){var t=v?v.apply(this,arguments):null;return a=1,i=0,d=0,e.style.background=w,n.style.transform="",t},window.tdToggleLightboxZoom=function(){a>1.05?(a=1,i=0,d=0):(a=2.6,i=0,d=0),x(!0)},window.__tdLb={get:function(){return{S:a,X:i,Y:d}}}}function x(t){n.style.transition=t?"transform .26s cubic-bezier(.22,1,.36,1)":"none",n.style.transform="translate3d("+i+"px,"+d+"px,0) scale("+a+")"}function S(){p||(p=requestAnimationFrame((function(){p=0,x(!1)})))}function C(){var t=n.offsetWidth*a,e=n.offsetHeight*a;return{x:Math.max(0,(t-o.clientWidth)/2),y:Math.max(0,(e-o.clientHeight)/2)}}function _(){var t=C();i=Math.max(-t.x,Math.min(t.x,i)),d=Math.max(-t.y,Math.min(t.y,d))}function A(t,e,n){var o=t>e?t-e:t<-e?t+e:0;return t+(o&&o>0==n>0?.65*-n:0)+0}function k(t){e.style.background="rgba(0,0,0,"+(.95*t).toFixed(3)+")"}function E(){var t=o.getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2}}function B(t,e,n){var o=E();t-=o.x,e-=o.y,n=Math.max(1,Math.min(s,n)),i=t-n/a*(t-i),d=e-n/a*(e-d),a=n}function I(){a=1,i=0,d=0,c.clear(),f=!1,y=0,x(!1),e.style.background=w,n.style.cursor="zoom-in"}function M(){I(),window.tdCloseLightbox&&window.tdCloseLightbox()}function T(){var t=Array.from(c.values());return{x:(t[0].x+t[1].x)/2,y:(t[0].y+t[1].y)/2,d:Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y)||1}}function L(t){if(c.has(t.pointerId))if(c.delete(t.pointerId),1!==c.size){if(!(c.size>0)){var e=Date.now();if(m<10&&e-g<300)return e-h.t<320&&Math.hypot(t.clientX-h.x,t.clientY-h.y)<40?(h.t=0,a>1.05?(a=1,i=0,d=0):B(t.clientX,t.clientY,2.6),_(),x(!0),void(n.style.cursor=a>1?"zoom-out":"zoom-in")):void(h={t:e,x:t.clientX,y:t.clientY});if(f&&a<=1.02)return Math.abs(d)>110?(y=1,d=d>0?innerHeight:-innerHeight,k(0),x(!0),void setTimeout(M,220)):(i=0,d=0,k(1),x(!0),void(f=!1));a<1.05?(a=1,i=0,d=0):a>s&&(a=s),_(),x(!0),n.style.cursor=a>1?"zoom-out":"zoom-in"}}else Array.from(c.values())[0],l=null}}"loading"===t.readyState?t.addEventListener("DOMContentLoaded",e,{once:!0}):e()}(),function(){"use strict";var t=document,e={},n=/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?![^/]*(?:w_|c_|f_auto|q_auto))(.+)$/;function o(t,e){try{var o=n.exec(t||"");return o?o[1]+"f_auto,q_auto:good,w_"+e+",c_limit/"+o[2]:t}catch(e){return t}}function r(t){try{var n=t.target&&t.target.closest&&t.target.closest("[data-pid],[data-cat-pid],[data-sim-pid],.pc");if(!n)return;var r=function(t){var e=t.getAttribute("data-pid")||t.getAttribute("data-cat-pid")||t.getAttribute("data-sim-pid")||("openProduct"===t.getAttribute("data-td-click")?t.getAttribute("data-td-arg"):"");if(e)return e;var n=/openProductModal\('([^']+)'\)/.exec(t.getAttribute("onclick")||"");return n?n[1]:""}(n);if(!r||e[r])return;e[r]=1;var a=(window.state&&window.state.products||[]).find((function(t){return String(t.id)===String(r)}));if(!a)return;var i=o(a.image||a.images&&a.images[0],1200);if(!i||/^data:/.test(i))return;var d=new Image;d.decoding="async",d.src=i,d.decode&&d.decode().catch((function(){}))}catch(t){}}function a(){var t=window.tdOpenLightbox;if("function"==typeof t&&!t.__tdq){var e=function(e){var n=Array.prototype.slice.call(arguments);return n[0]=o(String(e||"").replace(/\/image\/upload\/f_auto,q_auto:good,w_720,c_limit\//,"/image/upload/"),1080),t.apply(this,n)};e.__tdq=1,window.tdOpenLightbox=e}}function i(){!function(){var e=t.getElementById("modalGalleryTrack");if(e){var n=function(){for(var t=e.querySelectorAll("img"),n=0;n<t.length;n++){var r=t[n];if(!r.__tdq){r.__tdq=1,r.setAttribute("fetchpriority",0===n?"high":"low"),r.decoding="async";var a=r.getAttribute("src"),i=o(a,1200);i&&i!==a&&r.setAttribute("src",i)}}};n(),new MutationObserver(n).observe(e,{childList:!0})}}(),setTimeout(a,0)}t.addEventListener("touchstart",r,{passive:!0,capture:!0}),t.addEventListener("pointerdown",r,{passive:!0,capture:!0}),"loading"===t.readyState?t.addEventListener("DOMContentLoaded",i,{once:!0}):i()}(),function(){"use strict";function t(t){if(t&&!t.dataset.tdShim&&!(/logo|icon|td-rail-img/i.test((t.alt||"")+" "+(t.className||""))||t.closest&&t.closest("#tdCatRail, #circularStoryRow, #tdAllCatsPage, #categoriesGridSection, .td-rail-ico, .td-allcat-imgwrap"))){var e=t.parentElement;if(e&&(t.dataset.tdShim="1",!(t.complete&&t.naturalWidth>0))){t.classList.add("td-wait-img"),e.classList.add("td-shimmer-host");var n=function(){e.classList.add("td-img-ready")};t.addEventListener("load",n,{once:!0}),t.addEventListener("error",n,{once:!0}),setTimeout(n,4e3)}}}function e(){var e=document.getElementById("modalGalleryTrack");if(e)for(var n=e.querySelectorAll(":scope > img"),o=0;o<n.length;o++){var r=n[o];r.setAttribute("loading","eager"),r.setAttribute("decoding","async");var a=document.createElement("div");a.className="td-slide-wrap",e.insertBefore(a,r),a.appendChild(r),delete r.dataset.tdShim,t(r)}}function n(e){for(var n=(e||document).querySelectorAll("main img, .pc img, #modalGalleryTrack img, #productModal img"),o=0;o<n.length;o++){var r=n[o];r.getAttribute("decoding")||r.setAttribute("decoding","async"),o<4?r.getAttribute("fetchpriority")||r.setAttribute("fetchpriority","high"):r.getAttribute("loading")||r.setAttribute("loading","lazy"),t(r)}}function o(){var t=document.getElementById("tfdBoundMin");if(t&&t.parentElement){var e=t.parentElement.parentElement;if(e&&!e.querySelector(".td-price-steppers")){var n=document.createElement("div");n.className="td-price-steppers",n.innerHTML='<div class="td-step-box"><button type="button" class="td-step-btn" data-td-step="min:-1" aria-label="إنقاص الأدنى">−</button><span>الأدنى</span><button type="button" class="td-step-btn" data-td-step="min:1" aria-label="زيادة الأدنى">+</button></div><div class="td-step-box"><button type="button" class="td-step-btn" data-td-step="max:-1" aria-label="إنقاص الأقصى">−</button><span>الأقصى</span><button type="button" class="td-step-btn" data-td-step="max:1" aria-label="زيادة الأقصى">+</button></div>',n.addEventListener("click",(function(t){var e=t.target.closest("[data-td-step]");if(e){var n=e.getAttribute("data-td-step").split(":");!function(t,e){var n=document.getElementById("tfdMinRange"),o=document.getElementById("tfdMaxRange");if(n&&o){var r=Number(o.max||100),a=Math.max(1,Math.round(r/40)),i=Number(n.value||0),d=Number(o.value||r);"min"===t?(i=Math.max(0,Math.min(d,i+e*a)),n.value=String(i),n.dispatchEvent(new Event("input",{bubbles:!0}))):(d=Math.min(r,Math.max(i,d+e*a)),o.value=String(d),o.dispatchEvent(new Event("input",{bubbles:!0})))}}(n[0],Number(n[1]))}})),e.appendChild(n)}}}var r=new MutationObserver((function(){e(),n(document),o()}));"loading"===document.readyState?document.addEventListener("DOMContentLoaded",(function(){n(document),o(),r.observe(document.body,{childList:!0,subtree:!0})})):(e(),n(document),o(),r.observe(document.body,{childList:!0,subtree:!0}))}(),function(){"use strict";var t=document;function e(t){return String(null==t?"":t).replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))}function n(t){var e=[],n={};function o(t,o){t=String(t||"").trim(),o=String(o||"").trim(),t&&o&&!n[t]&&(n[t]=1,e.push([t,o]))}String(t.specs||"").split(/\n|\|/).map((function(t){return t.trim()})).filter(Boolean).forEach((function(t){var e=t.search(/[:：]/);e>0&&e<=32?o(t.slice(0,e),t.slice(e+1)):o("ميزة",t)})),String(t.desc||"").split(/\n|\|/).map((function(t){return t.trim()})).filter(Boolean).forEach((function(t){var e=t.search(/[:：]/);e>0&&e<=26&&o(t.slice(0,e),t.slice(e+1))})),t.brand&&o("الماركة",t.brand),t.category&&o("الفئة",t.subCategory&&t.subCategory!==t.category?t.category+" — "+t.subCategory:t.category);var r="";try{r="function"==typeof window.getProductCode?window.getProductCode(t):t.code||t.id||""}catch(e){r=t.code||t.id||""}return r&&o("الرمز",r),o("الأصل","global"===t.origin?"عالمي مستورد":"محلي جاهز للشحن"),Array.isArray(t.colors)&&t.colors.length?o("الألوان",t.colors.join("، ")):"string"==typeof t.colors&&t.colors.trim()&&o("الألوان",t.colors.trim()),Array.isArray(t.sizes)&&t.sizes.length&&o("المقاسات",t.sizes.join("، ")),e}function o(){if("function"==typeof window.openProductModal&&!window.__tdV234ModalHook){window.__tdV234ModalHook=1;var o=window.openProductModal;window.openProductModal=function(r){var a=o.apply(this,arguments);try{var i=(window.state&&Array.isArray(window.state.products)?window.state.products:[]).find((function(t){return String(t.id)===String(r)}));i&&function(o){if(o){var r=t.getElementById("modalPricePrimary");if(r&&r.parentElement){var a=t.getElementById("tdModalStockBadge");a||((a=t.createElement("div")).id="tdModalStockBadge",r.parentElement.appendChild(a));var i=!1!==o.inStock;a.className="td-stock-badge "+(i?"in":"out"),a.innerHTML=i?"✓ متوفر":"✕ غير متوفر";var dt=t.getElementById("tdModalDealTimer");if(dt)dt.remove();if(typeof window.tdDealCountdownHtml==="function"){var th=window.tdDealCountdownHtml(o);if(th){var tw=t.createElement("div");tw.id="tdModalDealTimer";tw.className="td-modal-deal-timer";tw.innerHTML=th;r.parentElement.appendChild(tw);if(typeof window.tdTickDealTimers==="function")window.tdTickDealTimers();}}}var d=t.getElementById("tdModalBreadcrumbs");d&&d.remove();var s,c,l,u,p,f,m=t.getElementById("modalTrustStrip");if(m&&m.parentElement){var g="function"==typeof window.tdGetLiveDeliveryEta?window.tdGetLiveDeliveryEta():"3–5 أيام",h="function"==typeof window.tdIsGlobalProd?window.tdIsGlobalProd(o):"global"===(o.origin||"local")||!!o.isGlobal||!!o.imported;m.className="td-trust-rows",m.removeAttribute("style"),m.innerHTML='<div class="td-trust-row"><span class="td-tr-ico"></span><span><b>'+(gov?"التوصيل إلى "+e(gov)+":":"شحن لجميع المحافظات السورية:")+"</b> "+(h?"شحن دولي بالطلب (مدة أطول من المحلي، بدون مدة ثابتة)":e(g)+" حسب شركة الشحن")+'</span></div><div class="td-trust-row"><span class="td-tr-ico"></span><span>فحص دقيق للمقاس واللون قبل التثبيت (الطلب المثبّت نهائي بدون استبدال أو إرجاع)</span></div><div class="td-trust-row"><span class="td-tr-ico"></span><span>'+(h?"الأسعار بالليرة السورية — يُثبَّت عند تأكيد الطلب":"الدفع بالليرة السورية عبر خيارات الدفع المحلية المتاحة")+"</span></div>";var w=(s=o,c=String((s.category||"")+" "+(s.subCategory||"")).toLowerCase(),l=String(s.name||"").toLowerCase(),u=/إلكترون|الكترون|ساعات|ساعة|سماعات|أجهزة|اجهزة|موبايل|تقنية|electronics|tech|gadgets|smartwatch/.test(c),p=/ساعة ذكية|سماعة|ايربودز|شاحن|باور بانك|سبيكر|smartwatch|smart watch|earbuds|airpods|btalk|tws|power\s*bank|bluetooth/.test(l),f=/نسائي|رجالي|أطفال|اطفال|بيجاما|فستان|عباية|جاكيت|بنطلون|بلوز|طقم|حذاء|أحذية|حقيبة|شنطة/.test(c),u||!f&&p),y=t.getElementById("tdModalBuyPerks");w?(y||((y=t.createElement("div")).id="tdModalBuyPerks",y.className="td-buy-perks",y.innerHTML='<div class="td-buy-perks-title">مميزات الشراء</div><div class="td-buy-perks-list"><div class="td-perk-row"><span class="td-perk-ico" style="background:#fff7ed;color:#ea580c;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></span><span>توصيل سريع لجميع المحافظات (3–5 أيام عمل)</span></div><div class="td-perk-row"><span class="td-perk-ico" style="background:#ecfdf5;color:#059669;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/></svg></span><span>دفع آمن وتنسيق مباشر مع فريق المتجر</span></div><div class="td-perk-row"><span class="td-perk-ico" style="background:#fefce8;color:#ca8a04;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span><span>مختار ومضمون من متجر TrendAB</span></div></div>',descEl&&descEl.parentElement&&descEl.parentElement.insertBefore(y,descEl)),y.style.display=""):y&&(y.style.display="none")}var b=t.getElementById("modalSpecsBox"),v=t.getElementById("modalSpecsList");if(b&&v){var x=function(t){var e=String((t.category||"")+" "+(t.subCategory||"")).toLowerCase(),n=String(t.name||"").toLowerCase(),o=/إلكترون|الكترون|ساعات|ساعة|سماعات|أجهزة|اجهزة|موبايل|تقنية|electronics|tech|gadgets|smartwatch/.test(e),r=/ساعة ذكية|سماعة|ايربودز|شاحن|باور بانك|سبيكر|smartwatch|smart watch|earbuds|airpods|btalk|tws|power\s*bank|bluetooth/.test(n),a=/نسائي|رجالي|أطفال|اطفال|بيجاما|فستان|عباية|جاكيت|بنطلون|بلوز|طقم|حذاء|أحذية|حقيبة|شنطة/.test(e);return o||!a&&r}(o);if(x){var S=n(o);S.length&&(b.classList.remove("hidden"),b.style.display="",v.innerHTML='<li style="list-style:none;padding:0;margin:0;"><table class="td-specs-table"><tbody>'+S.map((function(t){return"<tr><th>"+e(t[0])+"</th><td>"+e(t[1])+"</td></tr>"})).join("")+"</tbody></table></li>")}else b.classList.add("hidden"),b.style.display="none"}}}(i)}catch(t){}return a}}}function r(){var e=t.getElementById("productGrid");if(e){var n=window.state&&Array.isArray(window.state.products)?window.state.products:[],o=t.getElementById("tdOfflineEmptyCard");if(!0||n.length)o&&n.length&&o.remove();else if(!o){var r=t.createElement("div");r.id="tdOfflineEmptyCard",r.innerHTML='<div class="td-off-ico"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg></div><h4>لا يوجد اتصال بالإنترنت</h4><p>تحقق من اتصال الشبكة ثم اضغط إعادة المحاولة</p><button type="button" id="tdOfflineRetryBtn">إعادة المحاولة</button>',e.innerHTML="",e.appendChild(r);var a=t.getElementById("tdOfflineRetryBtn");a&&(a.onclick=function(){location.reload()})}}}window.__tdBuildSpecRows=n,o(),setTimeout(o,600),setTimeout(o,1800),window.addEventListener("offline",r),window.addEventListener("online",r),setTimeout(r,1600),setInterval((function(){document.hidden||r()}),8e3)}(),function(){"use strict";var t=document;function e(t){return"function"==typeof window.__esc?window.__esc(t):String(null==t?"":t).replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))}function n(t){var n="function"==typeof window.tdThumbUrl?window.tdThumbUrl(t.image||""):t.image||"",o=Number(t.discount||0);return'<article class="td-mini-card" data-mini-pid="'+e(t.id)+'"><div class="td-mini-img"><img src="'+e(n)+'" alt="'+e(t.name)+'" loading="lazy" decoding="async" />'+(o>0?'<span class="td-mini-disc">-'+Math.round(o)+"%</span>":"")+'</div><div class="td-mini-body"><div class="td-mini-title">'+e(t.name)+'</div><div class="td-mini-foot">'+function(t){var n=Number(t.discount||0),o=Number(null!=t.priceUsd?t.priceUsd:t.price||0),r=n>0?("function"==typeof getDiscountedUsd?getDiscountedUsd(t):o*(1-n/100)):o;try{if("function"==typeof window.getDisplayPrice){var a=window.getDisplayPrice(r,t),i=n>0?window.getDisplayPrice(o,t):null;return'<div class="td-mini-price">'+e(a.primary)+(i?'<span class="td-mini-old">'+e(i.primary)+"</span>":"")+"</div>"}}catch(t){}return'<div class="td-mini-price">$'+r.toFixed(2)+"</div>"}(t)+"</div></div></article>"}var o="";function r(){try{(r=t.getElementById("temuTrustBar"))&&"1"!==r.dataset.tdV239&&(r.dataset.tdV239="1",r.innerHTML='<div class="td-tb-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg><span>جودة مكفولة</span></div><div class="td-tb-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg><span id="tdTbDeliveryText">'+e("function"==typeof window.tdGetLiveDeliveryEta?window.tdGetLiveDeliveryEta():"للمحلي: 3–5 أيام")+'</span></div><div class="td-tb-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/></svg><span>دفع آمن ومرن</span></div>')}catch(t){}var r;try{!function(){var r=window.state;if(r&&Array.isArray(r.products)&&r.products.length){var a=!(window.activeCategory&&"الكل"!==window.activeCategory||window.searchQuery||window.wishlistFilterActive),i=t.getElementById("tdCuratedRails");if(a){var d=t.getElementById("temuTrustBar");if(d&&d.parentNode){i||((i=t.createElement("div")).id="tdCuratedRails",i.className="td-curated-rails",d.insertAdjacentElement("afterend",i),i.addEventListener("click",(function(t){var e=t.target.closest&&t.target.closest("[data-mini-add]");if(e){t.stopPropagation();var n=e.getAttribute("data-mini-add"),o=(window.state.products||[]).find((function(t){return String(t.id)===String(n)}));o&&"function"==typeof window.addToCart&&window.addToCart(o)}else{var r=t.target.closest&&t.target.closest("[data-mini-pid]");if(r&&"function"==typeof window.openProductModal)window.openProductModal(r.getAttribute("data-mini-pid"));else{var a=t.target.closest&&t.target.closest("[data-rail-go]");if(a){var i=a.getAttribute("data-rail-go");"deals"===i||"newest"===i?"function"==typeof window._applyQuickChip&&window._applyQuickChip(i):"function"==typeof window._applySheinCatTab&&window._applySheinCatTab(i)}}}}))),i.style.display="flex";var s=r.products.filter((function(t){return t&&!1!==t.inStock})),c=s.length+":"+(r.currency||"SYP")+":"+(r.exchangeRate||"");if(c!==o){o=c;var l=s.filter((function(t){return Number(t.discount||0)>0})).slice(0,10),u=[];if(l.length>=2){u.push({title:"عروض وتخفيضات اليوم",go:"deals",items:l});var p=t.getElementById("noonDealsSection");p&&p.classList.add("hidden")}i.innerHTML=u.map((function(t){return'<section class="td-rail-sec"><div class="td-rail-hdr"><h3>'+t.title+'</h3><button type="button" class="td-rail-all" data-rail-go="'+e(t.go)+'">عرض الكل ‹</button></div><div class="td-rail-track">'+t.items.map(n).join("")+"</div></section>"})).join("")}}}else i&&(i.style.display="none")}}()}catch(t){}}"loading"===t.readyState?t.addEventListener("DOMContentLoaded",r,{once:!0}):r(),setTimeout(r,900),setInterval((function(){document.hidden||r()}),45e3)}(),function(){var t=window.scrollY||0,e=null,n=!1;function o(t){document.body&&document.body.classList.toggle("td-float-shrunk",!!t)}window.addEventListener("scroll",(function(){n||(n=!0,requestAnimationFrame((function(){n=!1;var r=window.scrollY||0,a=r-t;t=r,r>180&&a>6?o(!0):(a<-6||r<120)&&o(!1),clearTimeout(e),e=setTimeout((function(){o(!1)}),900)})))}),{passive:!0})}(),function(){var t="https://bushra-online-4f2d7-default-rtdb.firebaseio.com",e=null,n=null;function o(t){return"g_"+String(t||"").trim().toLowerCase().replace(/[^a-z0-9]/g,"_")}function r(t,e){var n=document.getElementById("tdGoogleAvatar"),o=document.getElementById("tdGoogleMonogram"),r=document.getElementById("tdAvatarDeleteBtn"),a=((e||"T").trim().charAt(0)||"T").toUpperCase();o&&(o.textContent=a),n&&o&&(t&&(/^https?:\/\//i.test(t)||/^data:image\//i.test(t))?(n.onload=function(){n.classList.remove("hidden"),n.style.display="block",o.classList.add("hidden"),o.style.display="none",r&&r.classList.remove("hidden")},n.onerror=function(){n.classList.add("hidden"),n.style.display="none",o.classList.remove("hidden"),o.style.display="flex",r&&r.classList.add("hidden")},n.src=t):(n.removeAttribute("src"),n.classList.add("hidden"),n.style.display="none",o.classList.remove("hidden"),o.style.display="flex",r&&r.classList.add("hidden")))}function a(e,n){var a=document.getElementById("tdGoogleSignedOut"),i=document.getElementById("tdGoogleSignedIn");if(a&&i){if(e&&e.email){a.style.display="none",i.classList.remove("hidden"),i.style.display="flex";var d=document.getElementById("tdGoogleName"),s=document.getElementById("tdGoogleEmail"),c=e.displayName||"مستخدم TrendAB";d&&(d.textContent=c),s&&(s.textContent=e.email||""),r(e.photoURL||"",c);try{localStorage.setItem("td_google_user",JSON.stringify({uid:e.uid||"",name:c,email:e.email||"",photo:e.photoURL||""}))}catch(t){}n?async function(e){if(e&&e.email){var n=o(e.email),a=null;try{var i=JSON.parse(localStorage.getItem("td_profile_by_email_v1")||"{}")||{};i[n]&&(i[n].name||i[n].phone||i[n].address)&&(a=i[n])}catch(t){}try{var d=await fetch(t+"/users/"+encodeURIComponent((e&&e.uid)||n)+"/profile.json?t="+Date.now()+((window.__tdLastIdTok)?"&auth="+encodeURIComponent(window.__tdLastIdTok):"")+(e&&e.idToken?"&auth="+encodeURIComponent(e.idToken):""));if(d.ok){var s=await d.json();s&&(s.name||s.phone||s.address||s.customPhoto)&&(!a||(s.updatedAt||0)>=(a.updatedAt||0))&&(a=s)}}catch(t){}if(a){var c={name:String(a.name||e.displayName||"").trim(),phone:String(a.phone||"").trim(),address:String(a.address||"").trim()};try{localStorage.setItem("trendab_profile_v1",JSON.stringify(c));var l={};try{l=JSON.parse(localStorage.getItem("td_profile_by_email_v1")||"{}")||{}}catch(t){}l[n]=Object.assign({},c,{email:e.email,updatedAt:a.updatedAt||Date.now()}),localStorage.setItem("td_profile_by_email_v1",JSON.stringify(l))}catch(t){}var u=document.getElementById("myAccName"),p=document.getElementById("myAccPhone"),f=document.getElementById("myAccAddress");if(u&&(u.value=c.name),p&&(p.value=c.phone),f&&(f.value=c.address),a.customPhoto)try{var m=JSON.parse(localStorage.getItem("td_google_user")||"null");m&&m.email&&(m.photo=a.customPhoto,localStorage.setItem("td_google_user",JSON.stringify(m)),r(a.customPhoto,m.name||c.name),window.tdSyncDrawerAccountUI&&window.tdSyncDrawerAccountUI())}catch(t){}"function"==typeof window.fillCheckoutFromProfile&&window.fillCheckoutFromProfile(),window.tdRenderAddressSummary()}else{var g=null;try{g=JSON.parse(localStorage.getItem("trendab_profile_v1")||"null")}catch(t){}if(g&&(g.name||g.phone||g.address))window.tdSaveProfileToCloud(g);else if(e.displayName){var h=document.getElementById("myAccName");h&&!h.value.trim()&&(h.value=e.displayName)}window.tdRenderAddressSummary()}if(a&&Array.isArray(a.wishlist)&&a.wishlist.length)try{var w=[];try{w=JSON.parse(localStorage.getItem("bushra_wishlist_v1")||"[]")}catch(t){}var y=Array.from(new Set([].concat(w||[],a.wishlist).map(String)));localStorage.setItem("bushra_wishlist_v1",JSON.stringify(y)),window.state&&(window.state.wishlist=y)}catch(t){}if("function"==typeof window.tdSyncLiveOrders)try{window.tdSyncLiveOrders("__FORCE__",!1)}catch(t){}}}(e):window.tdRenderAddressSummary()}else i.style.display="none",i.classList.add("hidden"),a.style.display="block",window.tdRenderAddressSummary();if("function"==typeof window.tdSyncDrawerAccountUI)try{window.tdSyncDrawerAccountUI()}catch(t){}}}window.switchMyAccountTab=function(t){var e="orders"===t,n=document.getElementById("myAccTabProfile"),o=document.getElementById("myAccTabOrders"),r=document.getElementById("myAccBackBtn"),a=document.getElementById("myAccHeaderTitle");n&&n.classList.toggle("hidden",e),o&&o.classList.toggle("hidden",!e),r&&(r.classList.toggle("hidden",!e),r.style.display=e?"inline-flex":"none"),a&&(a.textContent=e?"طلباتي":"حسابي");var i=document.getElementById("myAccScrollBody");i&&(i.scrollTop=0)},window.openMyOrdersWithFilter=function(t){window.__tdMyOrdFilter=t||"all","function"==typeof window.renderMyAccountOrders&&window.renderMyAccountOrders(),window.switchMyAccountTab("orders")},window.tdRenderAddressSummary=function(){var t={name:"",phone:"",address:""};try{t=JSON.parse(localStorage.getItem("trendab_profile_v1")||"{}")||{}}catch(t){}var e=!!(String(t.name||"").trim()||String(t.phone||"").trim()||String(t.address||"").trim()),n=document.getElementById("myAccAddressView"),o=document.getElementById("myAccAddressEdit"),r=document.getElementById("myAccEditAddrBtn"),a=document.getElementById("myAccCancelEditBtn"),i=document.getElementById("myAccCloudBadge"),d=document.getElementById("myAccViewName"),s=document.getElementById("myAccViewPhone"),c=document.getElementById("myAccViewAddr");if(d&&(d.textContent=t.name||"بدون اسم"),s){var l=String(t.phone||"").trim();s.textContent=l,s.classList.toggle("hidden",!l)}c&&(c.textContent=t.address||"لم يُحدد عنوان تفصيلي بعد");var u=!1;try{var p=JSON.parse(localStorage.getItem("td_google_user")||"null");u=!(!p||!p.email)}catch(t){}i&&(i.classList.toggle("hidden",!u),i.style.display=u?"inline-flex":"none"),e?(n&&n.classList.remove("hidden"),o&&o.classList.add("hidden"),r&&r.classList.remove("hidden"),a&&a.classList.remove("hidden")):(n&&n.classList.add("hidden"),o&&o.classList.remove("hidden"),r&&r.classList.add("hidden"),a&&a.classList.add("hidden"))},window.tdToggleAddressEdit=function(t){var e=document.getElementById("myAccAddressView"),n=document.getElementById("myAccAddressEdit"),o=document.getElementById("myAccEditAddrBtn");t?(e&&e.classList.add("hidden"),n&&n.classList.remove("hidden"),o&&o.classList.add("hidden")):window.tdRenderAddressSummary()},window.tdSaveProfileToCloud=async function(e){try{var n=JSON.parse(localStorage.getItem("td_google_user")||"null");if(!n||!n.email)return;var r=o(n.email),a={name:String(e.name||"").trim(),phone:String(e.phone||"").trim(),address:String(e.address||"").trim(),email:n.email,updatedAt:Date.now()},i={};try{i=JSON.parse(localStorage.getItem("td_profile_by_email_v1")||"{}")||{}}catch(t){}i[r]=a,localStorage.setItem("td_profile_by_email_v1",JSON.stringify(i)),await ((typeof n!=="undefined"&&n&&n.uid&&n.idToken)?fetch(t+"/users/"+encodeURIComponent(n.uid)+"/profile.json?auth="+encodeURIComponent(n.idToken),{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.assign({},{name:a.name||"",phone:a.phone||"",address:a.address||"",updatedAt:a.updatedAt||Date.now()}))}):Promise.resolve())}catch(t){}},window.tdSaveWishlistToCloud=async function(e){try{var n=JSON.parse(localStorage.getItem("td_google_user")||"null");if(!n||!n.email||!Array.isArray(e))return;var r=o(n.email);await ((n&&n.uid&&n.idToken)?fetch(t+"/users/"+encodeURIComponent(n.uid)+"/profile.json?auth="+encodeURIComponent(n.idToken),{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({wishlist:e.slice(0,200),updatedAt:Date.now()})}):Promise.resolve())}catch(t){}};try{var i=JSON.parse(localStorage.getItem("td_google_user")||"null");i&&i.email?a({uid:i.uid,displayName:i.name,email:i.email,photoURL:i.photo},!0):window.tdRenderAddressSummary()}catch(t){}window.tdCompleteGoogleFromApp=function(t){if(!t||!t.email)return;var uid=String(t.uid||"").trim(),tok=String(t.idToken||"").trim();if(tok){window.__tdLastIdTok=tok;try{localStorage.setItem("trendab_auth_v1",JSON.stringify({idToken:tok,uid:uid,email:String(t.email||"").trim().toLowerCase(),updatedAt:Date.now()}))}catch(_){}}try{localStorage.setItem("td_google_user",JSON.stringify({uid:uid,name:t.name||"",email:t.email||"",photo:t.photo||"",idToken:tok}))}catch(_){}a({uid:uid,displayName:t.name||"",email:t.email||"",photoURL:t.photo||"",idToken:tok},!0);if(uid&&tok&&"function"==typeof window.tdSyncProfileForGoogleUser){try{window.tdSyncProfileForGoogleUser({uid:uid,displayName:t.name||"",email:t.email||""},tok)}catch(_){}}"function"==typeof showToast&&showToast("أهلاً "+(t.name||"")+"، تم تسجيل الدخول بنجاح")},window.tdSignInWithGoogle=async function(){var t=document.getElementById("tdGoogleSignInBtn");if(window.TrendABNative&&"function"==typeof window.TrendABNative.startNativeGoogleSignIn)try{return void window.TrendABNative.startNativeGoogleSignIn()}catch(t){}if(window.TrendABNative||window.Android||/; wv\)/i.test(navigator.userAgent))"function"==typeof showToast&&showToast("حدّث التطبيق إلى النسخة 1.4.9 للتسجيل المباشر");else{t&&(t.disabled=!0,t.style.opacity="0.7");try{await(window.google&&window.google.accounts&&window.google.accounts.oauth2?Promise.resolve():(e||(e=new Promise((function(t,e){var n=document.createElement("script");n.src="https://accounts.google.com/gsi/client",n.async=!0,n.defer=!0,n.onload=t,n.onerror=e,document.head.appendChild(n)}))),e)),n||(n=window.google.accounts.oauth2.initTokenClient({client_id:"880518926437-qv8mp1fjiunm1ppggnucihtg6fu9muhg.apps.googleusercontent.com",scope:"openid email profile",callback:async function(e){try{if(!e||!e.access_token)return void(e&&e.error&&"popup_closed"!==e.error&&"function"==typeof showToast&&showToast("تعذر إكمال تسجيل جوجل"));var n=await fetch("https://www.googleapis.com/oauth2/v3/userinfo",{headers:{Authorization:"Bearer "+e.access_token}}),o=await n.json();if(o&&o.email){var r={uid:o.sub||"",displayName:o.name||o.given_name||"مستخدم TrendAB",email:o.email,photoURL:o.picture||""};a(r,!0),"function"==typeof showToast&&showToast("أهلاً "+r.displayName+"، تم تسجيل الدخول بنجاح")}}catch(t){"function"==typeof showToast&&showToast("تعذر جلب بيانات الحساب")}finally{t&&(t.disabled=!1,t.style.opacity="1")}},error_callback:function(){t&&(t.disabled=!1,t.style.opacity="1")}})),n.requestAccessToken({prompt:"select_account"})}catch(e){t&&(t.disabled=!1,t.style.opacity="1"),"function"==typeof showToast&&showToast("تعذر تحميل خدمة جوجل — تأكد من الإنترنت")}}},window.tdHandleAvatarUpload=function(e){var n=e&&e.files&&e.files[0];if(n){var a=new FileReader;a.onload=function(e){var n=new Image;n.onload=function(){try{var e=160,a=document.createElement("canvas");a.width=e,a.height=e;var i=a.getContext("2d"),d=Math.min(n.width,n.height),s=(n.width-d)/2,c=(n.height-d)/2;i.drawImage(n,s,c,d,d,0,0,e,e);var l=a.toDataURL("image/jpeg",.8),u=JSON.parse(localStorage.getItem("td_google_user")||"null");if(u&&u.email){u.photo=l,localStorage.setItem("td_google_user",JSON.stringify(u)),r(l,u.name||""),window.tdSyncDrawerAccountUI&&window.tdSyncDrawerAccountUI();var p=u.uid||o(u.email),tk=u.idToken||"";fetch(t+"/users/"+encodeURIComponent(p)+"/profile.json"+(tk?"?auth="+encodeURIComponent(tk):""),{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({customPhoto:l,updatedAt:Date.now()})}).catch((function(){})),"function"==typeof showToast&&showToast("تم تحديث صورتك الشخصية ✓")}}catch(t){}},n.src=e.target.result},a.readAsDataURL(n),e.value=""}},window.tdDeleteAvatar=function(){try{var e=JSON.parse(localStorage.getItem("td_google_user")||"null");if(e&&e.email){e.photo="",localStorage.setItem("td_google_user",JSON.stringify(e)),r("",e.name||""),window.tdSyncDrawerAccountUI&&window.tdSyncDrawerAccountUI();var n=e.uid||o(e.email),tk=e.idToken||"";fetch(t+"/users/"+encodeURIComponent(n)+"/profile.json"+(tk?"?auth="+encodeURIComponent(tk):""),{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({customPhoto:null,updatedAt:Date.now()})}).catch((function(){})),"function"==typeof showToast&&showToast("تم حذف الصورة الشخصية ✓")}}catch(t){}},window.tdSignOutGoogle=function(){try{localStorage.removeItem("td_google_user"),localStorage.removeItem("trendab_profile_v1"),localStorage.removeItem("trendab_my_orders_v1")}catch(t){}if("function"==typeof window.renderMyAccountOrders)try{window.renderMyAccountOrders()}catch(t){}if(["myAccName","myAccPhone","myAccAddress"].forEach((function(t){var e=document.getElementById(t);e&&(e.value="")})),window.TrendABNative&&"function"==typeof window.TrendABNative.signOutGoogle)try{window.TrendABNative.signOutGoogle()}catch(t){}a(null,!1),"function"==typeof showToast&&showToast("تم تسجيل الخروج — بياناتك محفوظة بأمان عند عودتك")}}();

/* === TrendAB v444: Manual Real Countdown Timer (dealEndAt) & Global Order Hub === */
(function () {
  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function parseDealEndMs(p) {
    if (!p || !p.dealEndAt) return 0;
    var ms = new Date(p.dealEndAt).getTime();
    return Number.isFinite(ms) && ms > 0 ? ms : 0;
  }

  function formatRemaining(msLeft) {
    if (!msLeft || msLeft <= 0) return "";
    var totalSec = Math.floor(msLeft / 1000);
    var days = Math.floor(totalSec / 86400);
    var hrs = Math.floor((totalSec % 86400) / 3600);
    var mins = Math.floor((totalSec % 3600) / 60);
    var secs = totalSec % 60;
    if (days > 0) {
      return days + "ي " + pad2(hrs) + ":" + pad2(mins) + ":" + pad2(secs);
    }
    return pad2(hrs) + ":" + pad2(mins) + ":" + pad2(secs);
  }

  window.tdDealCountdownHtml = function (p) {
    var endMs = parseDealEndMs(p);
    if (!endMs) return "";
    var left = endMs - Date.now();
    if (left <= 0) return "";
    var iso = new Date(endMs).toISOString();
    return (
      '<div class="td-real-timer" data-deal-end="' +
      iso +
      '" aria-label="ينتهي العرض خلال">' +
      '<span class="td-rt-dot" aria-hidden="true"></span>' +
      '<span class="td-rt-lbl">ينتهي خلال</span>' +
      '<span class="td-rt-time" dir="ltr">' +
      formatRemaining(left) +
      "</span>" +
      "</div>"
    );
  };

  window.tdTickDealTimers = function () {
    var nodes = document.querySelectorAll(".td-real-timer[data-deal-end]");
    if (!nodes || !nodes.length) return;
    var now = Date.now();
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var iso = el.getAttribute("data-deal-end") || "";
      var endMs = new Date(iso).getTime();
      if (!Number.isFinite(endMs) || endMs <= now) {
        var wrap = el.closest("#tdModalDealTimer");
        if (wrap) wrap.remove();
        else el.remove();
        continue;
      }
      var t = el.querySelector(".td-rt-time");
      if (t) t.textContent = formatRemaining(endMs - now);
    }
  };

  if (!window._tdDealTimerInterval) {
    window._tdDealTimerInterval = setInterval(window.tdTickDealTimers, 1000);
  }

  /* --- Global Order Hub: SHEIN & AliExpress --- */
  var _extStore = "shein";
  var _extQty = 1;

  function detectStoreFromUrl(url) {
    var u = String(url || "").toLowerCase();
    if (u.indexOf("aliexpress") !== -1 || u.indexOf("a.aliexpress") !== -1 || u.indexOf("ali.ski") !== -1) {
      return "aliexpress";
    }
    if (u.indexOf("shein") !== -1) return "shein";
    return _extStore || "other";
  }

  function storeLabel(key) {
    if (key === "aliexpress") return "AliExpress";
    if (key === "other") return "متجر آخر";
    return "SHEIN";
  }

  window.tdOpenExternalStore = function (store) {
    var isAli = store === "aliexpress";
    var webUrl = isAli ? "https://ar.aliexpress.com" : "https://ar.shein.com";
    var pkg = isAli ? "com.alibaba.aliexpresshd" : "com.zzkko";
    var isAndroid = /Android/i.test(navigator.userAgent || "");
    var inTrendABApp = isAndroid && /wv|TrendAB/i.test(navigator.userAgent || "");
    if (inTrendABApp) {
      try {
        window.location.href = "trendab-app://open-store?store=" + (isAli ? "aliexpress" : "shein");
        return;
      } catch (e) {}
    }
    if (isAndroid) {
      var hostPath = isAli ? "ar.aliexpress.com/" : "ar.shein.com/";
      var intentUrl =
        "intent://" +
        hostPath +
        "#Intent;scheme=https;package=" +
        pkg +
        ";S.browser_fallback_url=" +
        encodeURIComponent(webUrl) +
        ";end";
      try {
        window.location.href = intentUrl;
        return;
      } catch (e) {}
    }
    window.open(webUrl, "_blank", "noopener,noreferrer");
  };

  window.tdSelectExtStore = function (store) {
    _extStore = store || "shein";
    var pills = document.querySelectorAll("#tdExtOrderModal .td-ext-store-pill");
    for (var i = 0; i < pills.length; i++) {
      pills[i].classList.toggle("active", pills[i].getAttribute("data-ext-store") === _extStore);
    }
    var inp = document.getElementById("tdExtUrlInput");
    if (inp) {
      inp.placeholder =
        _extStore === "aliexpress"
          ? "https://ar.aliexpress.com/item/..."
          : _extStore === "other"
          ? "https://..."
          : "https://ar.shein.com/...";
    }
  };

  window.tdOpenExtOrderModal = function (store, prefillUrl) {
    var modal = document.getElementById("tdExtOrderModal");
    if (!modal) return;
    if (prefillUrl) {
      var inp = document.getElementById("tdExtUrlInput");
      if (inp) inp.value = String(prefillUrl).trim();
      store = detectStoreFromUrl(prefillUrl);
    }
    window.tdSelectExtStore(store || _extStore || "shein");
    modal.classList.remove("hidden");
    document.documentElement.classList.add("td-ext-modal-open");document.body.classList.add("td-ext-modal-open");
    setTimeout(function () {
      var inp = document.getElementById("tdExtUrlInput");
      if (inp && !inp.value) {
        try { inp.focus(); } catch (e) {}
      }
    }, 120);
  };

  window.tdCloseExtOrderModal = function () {
    var modal = document.getElementById("tdExtOrderModal");
    if (!modal) return;
    modal.classList.add("hidden");
    document.documentElement.classList.remove("td-ext-modal-open");document.body.classList.remove("td-ext-modal-open");
  };

  window.tdStepExtQty = function (delta) {
    _extQty = Math.max(1, Math.min(99, (_extQty || 1) + Number(delta || 0)));
    var qEl = document.getElementById("tdExtQtyVal");
    if (qEl) qEl.textContent = String(_extQty);
  };

  window.tdPasteExtUrl = async function () {
    var inp = document.getElementById("tdExtUrlInput");
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        var txt = (await navigator.clipboard.readText()) || "";
        txt = txt.trim();
        if (txt) {
          if (inp) inp.value = txt;
          window.tdSelectExtStore(detectStoreFromUrl(txt));
          if (typeof showToast === "function") showToast("تم لصق الرابط ✓");
          return;
        }
      }
    } catch (e) {}
    if (inp) {
      try { inp.focus(); } catch (e) {}
    }
    if (typeof showToast === "function") showToast("الصق الرابط يدوياً داخل الحقل");
  };

  function buildExtOrderText(mode) {
    var url = (document.getElementById("tdExtUrlInput")?.value || "").trim();
    var color = (document.getElementById("tdExtColorInput")?.value || "").trim();
    var size = (document.getElementById("tdExtSizeInput")?.value || "").trim();
    var notes = (document.getElementById("tdExtNotesInput")?.value || "").trim();
    if (!url) {
      if (typeof showToast === "function") showToast("الرجاء لصق رابط المنتج أولاً");
      var inp = document.getElementById("tdExtUrlInput");
      if (inp) try { inp.focus(); } catch (e) {}
      return "";
    }
    var detected = detectStoreFromUrl(url);
    if (detected !== _extStore) window.tdSelectExtStore(detected);
    var sep = mode === "chat" ? " | " : "\n";
    var lines = [
      "طلب منتج من الخارج (" + storeLabel(_extStore) + ")",
      "الرابط: " + url,
      "الكمية: " + (_extQty || 1)
    ];
    if (color) lines.push("اللون / الموديل: " + color);
    if (size) lines.push("المقاس: " + size);
    if (notes) lines.push("ملاحظات: " + notes);
    if (mode === "chat") {
      return lines.join(sep) + " — ممكن السعر النهائي بالليرة السورية؟";
    }
    return lines[0] + "\n\n" + lines.slice(1).join("\n\n") + "\n\nممكن السعر النهائي بالليرة السورية؟";
  }

  function getStoreWaPhone() {
    try {
      var raw = (window.state && window.state.whatsappNumber) || "";
      if (typeof normalizeWhatsapp === "function" && raw) {
        return normalizeWhatsapp(raw);
      }
      var digits = String(raw).replace(/\D/g, "");
      if (digits) return digits;
    } catch (e) {}
    var waBtn = document.getElementById("floatingWaBtn");
    if (waBtn && waBtn.href) {
      var m = waBtn.href.match(/wa\.me\/(\d+)/);
      if (m) return m[1];
    }
    return "905352939405";
  }

  window.tdSubmitExtOrderWa = function () {
    var msg = buildExtOrderText("wa");
    if (!msg) return;
    var phone = getStoreWaPhone();
    var waUrl = "https://wa.me/" + phone + "?text=" + encodeURIComponent(msg);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  window.tdSubmitExtOrderChat = async function () {
    var msg = buildExtOrderText("chat");
    if (!msg) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(msg);
      }
    } catch (e) {}
    window.tdCloseExtOrderModal();
    if (typeof switchTab === "function") switchTab("messages");
    setTimeout(function () {
      var ci = document.getElementById("chatInput");
      if (ci) {
        ci.value = msg;
        try { ci.focus(); } catch (e) {}
      }
      if (typeof showToast === "function") showToast("تم نسخ الطلب وتجهيزه في الدردشة ✓");
    }, 120);
  };

  /* Auto-detect ?share_url= or ?ext_url= on page load */
  function checkSharedUrlParam() {
    try {
      var qs = new URLSearchParams(window.location.search || "");
      var shared = (qs.get("share_url") || qs.get("ext_url") || "").trim();
      var openParam = (qs.get("open") || "").trim().toLowerCase();
      var feedParam = (qs.get("feed") || "").trim().toLowerCase();
      var tabParam = (qs.get("tab") || "").trim().toLowerCase();
      if (shared) {
        setTimeout(function () {
          window.tdOpenExtOrderModal(detectStoreFromUrl(shared), shared);
        }, 350);
      } else if (openParam === "ext_order" || openParam === "shein" || openParam === "aliexpress" || openParam === "link" || openParam === "global_link") {
        var preset = openParam === "aliexpress" ? "aliexpress" : "shein";
        setTimeout(function () {
          if (typeof window.tdOpenExtOrderModal === "function") {
            window.tdOpenExtOrderModal(preset, "");
          }
        }, 420);
      } else if (feedParam) {
        setTimeout(function () {
          if (typeof window.switchTab === "function") window.switchTab("shop");
          var chip = document.querySelector('#quickFilterChips .td-shein-tab[data-shein-tab="' + feedParam + '"]');
          if (chip) chip.click();
        }, 380);
      } else if (tabParam && typeof window.switchTab === "function") {
        setTimeout(function () {
          window.switchTab(tabParam);
        }, 350);
      }
    } catch (e) {}
  }
  window.__tdNavigateTargetUrl = function (rawUrl) {
    try {
      var u = String(rawUrl || "").trim();
      if (!u) return false;
      var parsed = new URL(u, window.location.origin);
      if (parsed.origin !== window.location.origin) {
        window.open(parsed.href, "_blank", "noopener");
        return true;
      }
      var qs = parsed.searchParams;
      var op = (qs.get("open") || "").toLowerCase();
      var fd = (qs.get("feed") || "").toLowerCase();
      var tb = (qs.get("tab") || "").toLowerCase();
      var pid = (qs.get("p") || qs.get("product") || "").trim();
      if (pid && typeof window.openProductModal === "function") {
        window.openProductModal(pid); return true;
      }
      if (op === "ext_order" || op === "shein" || op === "aliexpress" || op === "link" || op === "global_link") {
        if (typeof window.tdOpenExtOrderModal === "function") {
          window.tdOpenExtOrderModal(op === "aliexpress" ? "aliexpress" : "shein", "");
          return true;
        }
      }
      if (fd) {
        if (typeof window.switchTab === "function") window.switchTab("shop");
        var ch = document.querySelector('#quickFilterChips .td-shein-tab[data-shein-tab="' + fd + '"]');
        if (ch) { ch.click(); return true; }
      }
      if (tb && typeof window.switchTab === "function") {
        window.switchTab(tb); return true;
      }
      window.location.href = parsed.href;
      return true;
    } catch (e) { return false; }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", checkSharedUrlParam, { once: true });
  } else {
    checkSharedUrlParam();
  }
})();


/* === TrendAB v445: Show #tdExtOrderHub ONLY on global ("عالمي مستورد") tab === */
(function () {
  function syncExtHubVisibility() {
    var hub = document.getElementById("tdExtOrderHub");
    if (!hub) return;
    var activeTab = document.querySelector("#quickFilterChips .td-shein-tab.active");
    var tabId = (activeTab && activeTab.getAttribute("data-shein-tab")) || window._quickFilter || "all";
    var heroTitle = ((document.getElementById("tdCategoryHero") && document.getElementById("tdCategoryHero").textContent) || "");
    var inGlobal = tabId === "global" || (window._tdLastIsolatedCat === "global") || (document.body.classList.contains("td-in-cat") && heroTitle.indexOf("عالمي") !== -1);
    hub.classList.toggle("is-visible", !!inGlobal);
    if (inGlobal) {
      var catGrid = document.getElementById("tdCatPageGrid");
      if (catGrid && catGrid.parentNode && hub.nextElementSibling !== catGrid) {
        catGrid.parentNode.insertBefore(hub, catGrid);
      }
    }
  }
  window.tdSyncExtHubVisibility = syncExtHubVisibility;
  document.addEventListener("click", function () {
    setTimeout(syncExtHubVisibility, 60);
    setTimeout(syncExtHubVisibility, 220);
  }, true);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      syncExtHubVisibility();
      setTimeout(syncExtHubVisibility, 300);
    }, { once: true });
  } else {
    syncExtHubVisibility();
    setTimeout(syncExtHubVisibility, 300);
  }
})();


/* === TrendAB v447: Highlight discounted prices in red inside Cart & Modal === */
(function () {
  function markCartDiscountPrices() {
    var box = document.getElementById("cartItemsContainer");
    if (!box || !window.state || !Array.isArray(window.state.cart)) return;
    // v534: normalize & merge duplicate cart items differing only by Arabic hamza (اسود/أسود)
    if (typeof window.tdNormAr === "function" && window.state.cart.length > 1) {
      var seenCart = {}, merged = [], changedDup = false;
      for (var ci = 0; ci < window.state.cart.length; ci++) {
        var cIt = window.state.cart[ci];
        if (!cIt) continue;
        var normKey = String(cIt.productId || "") + "|" + window.tdNormAr(cIt.size) + "|" + window.tdNormAr(cIt.color);
        if (seenCart[normKey]) {
          seenCart[normKey].qty = Math.max(1, Number(seenCart[normKey].qty || 1)) + Math.max(1, Number(cIt.qty || 1));
          changedDup = true;
        } else {
          seenCart[normKey] = cIt;
          merged.push(cIt);
        }
      }
      if (changedDup) {
        window.state.cart = merged;
        if (typeof window.saveState === "function") try { window.saveState(); } catch (_) {}
      }
    }
    var cards = box.children;
    for (var i = 0; i < cards.length; i++) {
      var item = window.state.cart[i];
      if (!item) continue;
      var prod = (window.state.products || []).find(function (p) {
        return String(p.id) === String(item.productId);
      });
      var disc = Number((prod && prod.discount) || item.discount || 0);
      var card = cards[i];
      var priceEls = card.querySelectorAll("div, span, b, p");
      for (var j = 0; j < priceEls.length; j++) {
        var el = priceEls[j];
        if (el.children.length > 0) continue;
        var txt = (el.textContent || "").trim();
        if (/^(\$[\d.,]+|[\d.,]+\s*ل\.س)$/.test(txt)) {
          el.classList.toggle("td-cart-disc-price", disc > 0);
        }
      }
    }
  }
  if (typeof window.renderCart === "function") {
    var _origRenderCart = window.renderCart;
    window.renderCart = function () {
      var r = _origRenderCart.apply(this, arguments);
      try { markCartDiscountPrices(); } catch (e) {}
      return r;
    };
  }
  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(markCartDiscountPrices, 400);
  }, { once: true });
})();


/* === TrendAB v448: Optional Photo Attachment, Cart Red Discounts & Watch Size Fix === */
(function () {
  var _extPhotoFile = null;

  window.tdHandleExtPhoto = function (input) {
    var f = input && input.files && input.files[0];
    if (!f) return;
    _extPhotoFile = f;
    var prev = document.getElementById("tdExtPhotoPreview");
    var img = document.getElementById("tdExtPhotoImg");
    var hint = document.getElementById("tdExtPhotoHint");
    var txt = document.getElementById("tdExtPhotoBtnTxt");
    if (img) {
      var r = new FileReader();
      r.onload = function (ev) { img.src = ev.target.result || ""; };
      r.readAsDataURL(f);
    }
    if (prev) prev.classList.remove("hidden");
    if (hint) hint.classList.remove("hidden");
    if (txt) txt.textContent = "تغيير الصورة";
  };

  window.tdClearExtPhoto = function () {
    _extPhotoFile = null;
    var inp = document.getElementById("tdExtPhotoInput");
    if (inp) inp.value = "";
    var prev = document.getElementById("tdExtPhotoPreview");
    var img = document.getElementById("tdExtPhotoImg");
    var hint = document.getElementById("tdExtPhotoHint");
    var txt = document.getElementById("tdExtPhotoBtnTxt");
    if (img) img.src = "";
    if (prev) prev.classList.add("hidden");
    if (hint) hint.classList.add("hidden");
    if (txt) txt.textContent = "إرفاق صورة";
  };

  // Enhance tdSubmitExtOrderChat to also carry attached photo into #chatImageInput if available
  var _origChatSubmit = window.tdSubmitExtOrderChat;
  if (typeof _origChatSubmit === "function") {
    window.tdSubmitExtOrderChat = async function () {
      var fileToPass = _extPhotoFile;
      await _origChatSubmit.apply(this, arguments);
      if (fileToPass) {
        setTimeout(function () {
          try {
            var chatFile = document.getElementById("chatImageInput") || document.querySelector('#tab-messages input[type="file"]');
            if (chatFile && typeof DataTransfer === "function") {
              var dt = new DataTransfer();
              dt.items.add(fileToPass);
              chatFile.files = dt.files;
              chatFile.dispatchEvent(new Event("change", { bubbles: true }));
            }
          } catch (e) {}
        }, 220);
      }
    };
  }

  // Detect watches/electronics/accessories that shouldn't show clothing size "M"
  function isNonClothingItem(name, cat) {
    var s = (String(name || "") + " " + String(cat || "")).toLowerCase();
    return /ساعة|ساعات|سماعة|سماعات|إلكترون|الكترون|شاحن|باور|حقيبة|شنطة|اكسسوار|إكسسوار|خاتم|عقد|سلسال|نظارة|محفظة|سوار|watch|smartwatch|blackview|zeblaze|earbud|airpod/.test(s);
  }

  function enhanceCartVisuals() {
    var box = document.getElementById("cartItemsContainer");
    if (!box || !window.state || !Array.isArray(window.state.cart)) return;
    var cards = box.children;
    var prods = Array.isArray(window.state.products) ? window.state.products : [];
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var idBtn = card.querySelector("[data-inc], [data-dec]");
      var itemId = idBtn ? (idBtn.getAttribute("data-inc") || idBtn.getAttribute("data-dec")) : "";
      var item = itemId
        ? window.state.cart.find(function (x) { return String(x.id) === String(itemId); })
        : null;
      if (!item) continue;
      var prod = prods.find(function (p) { return String(p.id) === String(item.productId); });

      // 1) Fix clothing size "M" showing on watches/electronics
      if (isNonClothingItem(item.name || (prod && prod.name), prod && prod.category)) {
        var szStr = String(item.size || "").trim();
        if (szStr === "M" || szStr.indexOf("M •") === 0) {
          var fixedSz = szStr.replace(/^M\s*•?\s*/, "").trim();
          item.size = fixedSz;
          var spans = card.querySelectorAll("p, span");
          for (var s = 0; s < spans.length; s++) {
            if (spans[s].children.length === 0 && (spans[s].textContent || "").trim() === szStr) {
              if (!fixedSz) {
                var pRow = spans[s].closest ? spans[s].closest(".td-cart-size-row, p") : null;
                if (pRow && /المقاس/.test(pRow.textContent || "")) { pRow.remove(); }
                else { spans[s].textContent = ""; }
              } else {
                spans[s].textContent = fixedSz;
              }
            }
          }
        }
      }
      var allSzRows = card.querySelectorAll(".td-cart-size-row, p");
      for (var sr = 0; sr < allSzRows.length; sr++) {
        var rt = (allSzRows[sr].textContent || "").trim();
        if (/^المقاس\s*:?\s*$/.test(rt)) { allSzRows[sr].remove(); }
      }

      // 2) Render bold RED discounted price + crossed-out original price + -XX% badge
      var disc = Math.round(Number((prod && prod.discount) || item.discount || 0));
      var qty = Math.max(1, Number(item.qty || 1));
      var priceRow = card.querySelector(".td-price-main");
      if (!priceRow) {
        var allP = card.querySelectorAll("p, div");
        for (var k = 0; k < allP.length; k++) {
          if (/^\$[\d.,]+$/.test((allP[k].textContent || "").trim()) || /[\d.,]+\s*ل\.س/.test((allP[k].textContent || "").trim())) {
            priceRow = allP[k];
            break;
          }
        }
      }
      if (priceRow && disc <= 0 && prod) {
        var unitNoDisc = Number(item.priceUsd || prod.priceUsd || 0);
        var isGlob0 = (typeof window.tdIsGlobalProd === "function") ? window.tdIsGlobalProd(prod) : ("global" === prod.origin);
        var cleanDisp = (typeof window.formatSyp === "function") ? window.formatSyp(unitNoDisc * qty, prod || item) : (Math.round(unitNoDisc * qty) + " ل.س");
        priceRow.innerHTML = cleanDisp;
      } else if (priceRow && disc > 0 && prod) {
        var isGlob = (typeof window.tdIsGlobalProd === "function") ? window.tdIsGlobalProd(prod) : ("global" === prod.origin);
        var origUnit = Number(prod.priceUsd || 0);
        var nowUnit = (typeof window.getDiscountedUsd === "function") ? window.getDiscountedUsd(prod) : origUnit * (1 - disc / 100);
        var origDisp = (typeof window.formatSyp === "function") ? window.formatSyp(origUnit * qty, prod || item) : (Math.round(origUnit * qty) + " ل.س");
        var nowDisp = (typeof window.formatSyp === "function") ? window.formatSyp(nowUnit * qty, prod || item) : (Math.round(nowUnit * qty) + " ل.س");
        priceRow.innerHTML =
          '<span class="td-cart-disc-price">' + nowDisp + '</span> ' +
          '<s class="td-cart-old-price">' + origDisp + '</s> ' +
          '<span class="td-cart-disc-pill">-' + disc + '%</span>';
      }
    }
  }

  // Wrap renderCart after all other wrappers
  function installCartHook() {
    if (typeof window.renderCart === "function" && !window.__tdV448CartHooked) {
      window.__tdV448CartHooked = true;
      var orig = window.renderCart;
      window.renderCart = function () {
        var r = orig.apply(this, arguments);
        try { enhanceCartVisuals(); } catch (e) {}
        return r;
      };
    }
  }
  installCartHook();
  document.addEventListener("DOMContentLoaded", function () {
    installCartHook();
    setTimeout(enhanceCartVisuals, 350);
    setTimeout(enhanceCartVisuals, 900);
  }, { once: true });
})();


/* === TrendAB v464: Safe Broken Image Fallback (Respects Optimizer data-orig/data-fb) === */
(function () {
  document.addEventListener("load", function (ev) {
    var img = ev.target;
    if (!img || img.tagName !== "IMG") return;
    var src = img.getAttribute("src") || "";
    if (src && src.indexOf("icon-192.png") === -1 && img.getAttribute("data-td-fb") === "1") {
      img.removeAttribute("data-td-fb");
      if (img.style && img.style.padding === "18px") {
        img.style.objectFit = "";
        img.style.padding = "";
        img.style.background = "";
      }
    }
  }, true);

  document.addEventListener("error", function (ev) {
    var img = ev.target;
    if (!img || img.tagName !== "IMG") return;
    // Do NOT hijack with the logo if the <head> image optimizer just swapped to wsrv or data-orig in this same event
    if (ev.__tdOptHandled) return;
    if (img.getAttribute("data-td-fb") === "1") return;
    var src = img.getAttribute("src") || "";
    if (!src || src.indexOf("icon-192.png") !== -1) return;
    // Never replace a proxied URL with the store logo before the original URL has been tried and failed
    var orig = img.getAttribute("data-orig") || "";
    if (orig && img.getAttribute("data-fb") !== "2") return;
    if (/wsrv\.nl|\/img-opt\?/i.test(src)) return;
    // Never permanently hijack the main product modal image with the store logo when switching colors!
    if (img.id === "modalImg" || (img.closest && img.closest("#modalGalleryWrap")) || (img.classList && img.classList.contains("td-vx-swatch-img"))) {
      if (img.getAttribute("data-td-retry") !== "1" && src) {
        img.setAttribute("data-td-retry", "1");
        setTimeout(function () { img.src = src + (src.indexOf("?") === -1 ? "?r=1" : "&r=1"); }, 350);
      }
      return;
    }
    // Retry the real original URL once for transient mobile/network drops before falling back to the store logo
    if (img.getAttribute("data-td-orig-retry") !== "1") {
      img.setAttribute("data-td-orig-retry", "1");
      var retryUrl = orig || src;
      setTimeout(function () {
        if (img.getAttribute("data-td-fb") === "1") return;
        img.setAttribute("data-fb", "2");
        var sd = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src");
        var target = retryUrl + (retryUrl.indexOf("?") === -1 ? "?td_r=1" : "&td_r=1");
        if (sd && sd.set) { sd.set.call(img, target); } else { img.src = target; }
      }, 600);
      return;
    }
    img.setAttribute("data-td-fb", "1");
    img.style.objectFit = "contain";
    img.style.padding = "18px";
    img.style.background = "rgba(148,163,184,0.12)";
    img.src = "./icon-192.png";
  }, true);
})();

/* === TrendAB v465: Clear legacy shared-device customer PII === */
(function(){try{localStorage.removeItem("bushra_cust_profile_v1");}catch(_){}})();

/* === TrendAB v467: Legal Currency Policy Lock (Local=New SYP, Global/Import=USD) === */
(function () {
  function tdApplyLegalCurrency() {
    try {
      if (typeof state !== "undefined" && state) state.currency = "SYP";
      try { localStorage.setItem("trendab_currency_v1", "SYP"); } catch (_) {}
      var grp = document.getElementById("currencySwitchGroup");
      if (grp) { grp.style.display = "none"; grp.setAttribute("aria-hidden", "true"); }
    } catch (_) {}
  }
  window.setStoreCurrency = function () {
    tdApplyLegalCurrency();
    try { if (typeof renderShop === "function") renderShop(); } catch (_) {}
    try { if (typeof renderCart === "function") renderCart(); } catch (_) {}
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", tdApplyLegalCurrency, { once: true });
  } else {
    tdApplyLegalCurrency();
  }
})();

/* === TrendAB v469: Add old-currency clarity note ONLY inside opened product modal === */
(function () {
  function tdEnhanceModalOldSyp() {
    ["modalPriceSecondary", "modalPriceOldSyp"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var txt = el.textContent || "";
      if (txt.indexOf("ل.س قديمة") !== -1) {
        var next = txt.replace(/\s*[—–-]\s*للتوضيح فقط\)/g, ")").replace(/^\((?!يعادل\s)/, "(يعادل ");
        if (next !== txt) el.textContent = next;
      }
    });
  }
  function tdInitModalObserver() {
    ["modalPriceSecondary", "modalPriceOldSyp"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || el.__tdObs) return;
      el.__tdObs = true;
      tdEnhanceModalOldSyp();
      try {
        new MutationObserver(tdEnhanceModalOldSyp).observe(el, { childList: true, characterData: true, subtree: true });
      } catch (_) {}
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", tdInitModalObserver, { once: true });
  } else {
    tdInitModalObserver();
  }
})();

/* === TrendAB v471: Mandatory Terms & Privacy Consent Gate (Google Sign-In + Cart Checkout) === */
(function () {
  var KEY = "td_terms_accepted_v1";
  function isAccepted() {
    var g = document.getElementById("tdGoogleTermsChk");
    var c = document.getElementById("tdCartTermsChk");
    if ((g && g.checked) || (c && c.checked)) return true;
    try { return localStorage.getItem(KEY) === "1"; } catch (_) { return false; }
  }
  function syncCheckboxes(val) {
    ["tdGoogleTermsChk", "tdCartTermsChk"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.checked = !!val;
    });
    if (val) {
      try { localStorage.setItem(KEY, "1"); } catch (_) {}
      hideErr("tdGoogleTermsWrap", "tdGoogleTermsErr");
      hideErr("tdCartTermsWrap", "tdCartTermsErr");
    } else {
      try { localStorage.removeItem(KEY); } catch (_) {}
    }
  }
  function showErr(wrapId, errId) {
    var w = document.getElementById(wrapId);
    var e = document.getElementById(errId);
    if (w) { w.style.borderColor = "#ef4444"; w.style.background = "#fef2f2"; }
    if (e) e.style.display = "block";
    if (w && w.scrollIntoView) { try { w.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (_) {} }
  }
  function hideErr(wrapId, errId) {
    var w = document.getElementById(wrapId);
    var e = document.getElementById(errId);
    if (w) { w.style.borderColor = "#e7e5e4"; w.style.background = "#fafaf9"; }
    if (e) e.style.display = "none";
  }
  function initConsentGate() {
    var saved = false;
    try { saved = localStorage.getItem(KEY) === "1"; } catch (_) {}
    if (saved) syncCheckboxes(true);

    ["tdGoogleTermsChk", "tdCartTermsChk"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener("change", function () { syncCheckboxes(el.checked); });
      }
    });

    document.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("#tdGoogleSignInBtn, #submitWhatsappOrderBtn, #tdOpenShamCashPageBtn") : null;
      if (!btn) return;
      if (btn.id === "tdGoogleSignInBtn") {
        var gChk = document.getElementById("tdGoogleTermsChk");
        if (gChk && !gChk.checked && !isAccepted()) {
          ev.preventDefault();
          ev.stopImmediatePropagation();
          showErr("tdGoogleTermsWrap", "tdGoogleTermsErr");
        }
      } else {
        var cChk = document.getElementById("tdCartTermsChk");
        if (cChk && !cChk.checked && !isAccepted()) {
          ev.preventDefault();
          ev.stopImmediatePropagation();
          showErr("tdCartTermsWrap", "tdCartTermsErr");
        }
      }
    }, true);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initConsentGate, { once: true });
  } else {
    initConsentGate();
  }
})();
/* === v522: Clean expand/collapse toggles for long descriptions & specs === */
(function () {
  function syncDescToggle() {
    var d = document.getElementById('modalDesc');
    if (!d) return;
    var txt = (d.textContent || '').trim();
    var btn = document.getElementById('tdDescToggleBtn');
    if (txt.length <= 145) {
      d.classList.remove('td-desc-clamped');
      if (btn) btn.remove();
      return;
    }
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'tdDescToggleBtn';
      btn.className = 'td-desc-toggle-btn';
      btn.onclick = function () {
        var clamped = d.classList.toggle('td-desc-clamped');
        btn.textContent = clamped ? 'عرض المزيد ▾' : 'عرض أقل ▴';
      };
      d.parentNode && d.parentNode.insertBefore(btn, d.nextSibling);
    }
    d.classList.add('td-desc-clamped');
    btn.textContent = 'عرض المزيد ▾';
  }
  function syncSpecsToggle() {
    var ul = document.getElementById('modalSpecsList');
    if (!ul) return;
    var items = ul.querySelectorAll('li');
    var total = items.length;
    var btn = document.getElementById('tdSpecsToggleBtn');
    if (total <= 4) {
      ul.classList.remove('td-specs-clamped');
      if (btn) btn.remove();
      return;
    }
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'tdSpecsToggleBtn';
      btn.className = 'td-desc-toggle-btn';
      btn.style.marginTop = '8px';
      btn.onclick = function () {
        var clamped = ul.classList.toggle('td-specs-clamped');
        btn.textContent = clamped ? ('عرض كل المواصفات (' + total + ') ▾') : 'عرض أقل ▴';
      };
      ul.parentNode && ul.parentNode.insertBefore(btn, ul.nextSibling);
    }
    ul.classList.add('td-specs-clamped');
    btn.textContent = 'عرض كل المواصفات (' + total + ') ▾';
  }
  function boot() {
    var d = document.getElementById('modalDesc');
    var ul = document.getElementById('modalSpecsList');
    if (d) {
      syncDescToggle();
      try {
        new MutationObserver(function () { setTimeout(syncDescToggle, 30); })
          .observe(d, { childList: true, characterData: true, subtree: true });
      } catch (e) {}
    }
    if (ul) {
      syncSpecsToggle();
      try {
        new MutationObserver(function () { setTimeout(syncSpecsToggle, 40); })
          .observe(ul, { childList: true, subtree: false });
      } catch (e) {}
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;(function(){function sync(){var b=document.getElementById("cartBadge"),d=document.getElementById("hdrDesktopCartBadge");if(!d)return;var t=b?(b.textContent||"").trim():"0";var n=parseInt(t,10)||0;d.textContent=n>99?"99+":String(n);d.classList.toggle("hidden",n<=0);}if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",sync,{once:!0});}else{sync();}setInterval(sync,1200);})();

;(function(){
  window.tdGetGoogleIdToken = async function(){
    try {
      if (window.firebase && firebase.auth && firebase.auth().currentUser) {
        var tk = await firebase.auth().currentUser.getIdToken();
        if (tk) {
          var u = firebase.auth().currentUser;
          try {
            var cur = JSON.parse(localStorage.getItem("td_google_user") || "{}") || {};
            cur.uid = u.uid || cur.uid || "";
            cur.email = u.email || cur.email || "";
            cur.name = u.displayName || cur.name || "";
            cur.idToken = tk;
            localStorage.setItem("td_google_user", JSON.stringify(cur));
            localStorage.setItem("trendab_auth_v1", JSON.stringify({ uid: cur.uid, email: cur.email, idToken: tk, ts: Date.now() }));
          } catch(_){}
          return tk;
        }
      }
    } catch(_){}
    try {
      var a = JSON.parse(localStorage.getItem("trendab_auth_v1") || "null");
      if (a && a.idToken) return a.idToken;
    } catch(_){}
    try {
      var g = JSON.parse(localStorage.getItem("td_google_user") || "null");
      if (g && g.idToken) return g.idToken;
    } catch(_){}
    return "";
  };
  window.tdFetchOrderStatusSafe = async function(orderId, phoneHint){
    var id = String(orderId || "").trim().toUpperCase();
    if (!id) return null;
    var api = (window.TD_API_BASE || "https://trendab-ai.trendab-store.workers.dev") + "/api/order-status";
    var hdrs = { "Content-Type": "application/json" };
    var tok = "";
    try { tok = await window.tdGetGoogleIdToken(); } catch(_){}
    if (tok) hdrs["Authorization"] = "Bearer " + tok;
    var p = String(phoneHint == null ? "" : phoneHint).replace(/\D/g, "").slice(-4);
    if (phoneHint == null) {
      try {
        var prof = JSON.parse(localStorage.getItem("trendab_profile_v1") || "null");
        if (prof && prof.phone) p = String(prof.phone).replace(/\D/g, "").slice(-4);
      } catch(_){}
    }
    try {
      var ctrl = (typeof AbortController !== "undefined") ? new AbortController() : null;
      var tm = ctrl ? setTimeout(function(){ try{ ctrl.abort(); }catch(_){} }, 6000) : null;
      var r = await fetch(api, {
        method: "POST",
        headers: hdrs,
        body: JSON.stringify({ id: id, phoneLast4: p }),
        cache: "no-store",
        signal: ctrl ? ctrl.signal : undefined
      });
      if (tm) clearTimeout(tm);
      if (r && r.ok) {
        var d = await r.json();
        if (d && d.ok && d.status) return d;
      } else if (r) {
        var ej = null;
        try { ej = await r.json(); } catch(_) {}
        if (ej && ej.error) return { ok: false, error: String(ej.error) };
      }
    } catch(_){}
    // Fallback: read own order directly from Firebase RTDB when signed in
    if (tok) {
      try {
        var fbBase = (typeof CLOUD_DB_URL !== "undefined" && CLOUD_DB_URL ? CLOUD_DB_URL : "https://bushra-online-4f2d7-default-rtdb.firebaseio.com").replace(/\/+$/, "");
        var r2 = await fetch(fbBase + "/orders/" + encodeURIComponent(id) + ".json?auth=" + encodeURIComponent(tok) + "&t=" + Date.now(), { cache: "no-store" });
        if (r2 && r2.ok) {
          var o2 = await r2.json();
          if (o2 && o2.status) return { ok: true, status: o2.status, id: id, order: o2 };
        }
      } catch(_){}
    }
    return null;
  };
  window.tdSyncOrdersForGoogleUser = async function(){
    try {
      var u = null;
      try { u = JSON.parse(localStorage.getItem("td_google_user") || "null"); } catch(_){}
      if (!u || !u.email) return;
      var email = String(u.email).trim().toLowerCase();
      var tok = await window.tdGetGoogleIdToken();
      if (!tok) return;
      var base = (typeof CLOUD_DB_URL !== "undefined" && CLOUD_DB_URL ? CLOUD_DB_URL : "https://bushra-online-4f2d7-default-rtdb.firebaseio.com").replace(/\/$/, "");
      var res = await fetch(base + '/orders.json?orderBy="userEmail"&equalTo=' + encodeURIComponent(JSON.stringify(email)) + "&auth=" + encodeURIComponent(tok) + "&t=" + Date.now(), { cache: "no-store" });
      window.__tdLastProfileSyncStatus = res.status;
      if (!res.ok) return;
      var data = await res.json();
      if (!data || typeof data !== "object") return;
      var cur = [];
      try { cur = JSON.parse(localStorage.getItem("trendab_my_orders_v1") || "[]"); if (!Array.isArray(cur)) cur = []; } catch(_){ cur = []; }
      var map = {};
      cur.forEach(function(o){ if (o && o.id) map[String(o.id)] = o; });
      var changed = false;
      Object.keys(data).forEach(function(k){
        var e = data[k];
        if (e && e.id && String(e.userEmail || e.email || "").trim().toLowerCase() === email) {
          map[String(e.id)] = Object.assign({}, map[String(e.id)] || {}, e);
          changed = true;
        }
      });
      if (changed) {
        var list = Object.keys(map).map(function(k){ return map[k]; }).sort(function(a,b){ return Number(b.ts||0) - Number(a.ts||0); });
        localStorage.setItem("trendab_my_orders_v1", JSON.stringify(list.slice(0, 40)));
        if (typeof window.renderMyAccountOrders === "function") window.renderMyAccountOrders();
      }
    } catch(_){}
  };
  window.tdSyncProfileForGoogleUser = async function(fbUser, tok){
    try {
      var uid = (fbUser && fbUser.uid) || "";
      var email = String((fbUser && fbUser.email) || "").trim().toLowerCase();
      if (!uid || !tok) return;
      window.__tdLastIdTok = tok;
      var base = (typeof CLOUD_DB_URL !== "undefined" && CLOUD_DB_URL ? CLOUD_DB_URL : "https://bushra-online-4f2d7-default-rtdb.firebaseio.com").replace(/\/$/, "");
      var res = await fetch(base + "/users/" + encodeURIComponent(uid) + "/profile.json?auth=" + encodeURIComponent(tok) + "&t=" + Date.now(), { cache: "no-store" });
      if (!res.ok) return;
      var p = await res.json();
      if (!p || typeof p !== "object") return;
      var cur = null;
      try { cur = JSON.parse(localStorage.getItem("trendab_profile_v1") || "null"); } catch(_){}
      var next = {
        name: String((p.name || (cur && cur.name) || (fbUser && fbUser.displayName) || "")).trim(),
        phone: String((p.phone || (cur && cur.phone) || "")).trim(),
        address: String((p.address || (cur && cur.address) || "")).trim()
      };
      if (next.name || next.phone || next.address) {
        localStorage.setItem("trendab_profile_v1", JSON.stringify(next));
        var nm = document.getElementById("myAccName"); if (nm && next.name) nm.value = next.name;
        var ph = document.getElementById("myAccPhone"); if (ph && next.phone) ph.value = next.phone;
        var ad = document.getElementById("myAccAddress"); if (ad && next.address) ad.value = next.address;
        if (typeof window.fillCheckoutFromProfile === "function") window.fillCheckoutFromProfile();
        if (typeof window.tdRenderAddressSummary === "function") window.tdRenderAddressSummary();
      }
      if (email && p.customPhoto && /^data:image\//i.test(p.customPhoto)) {
        try {
          var gu = JSON.parse(localStorage.getItem("td_google_user") || "{}") || {};
          gu.photo = p.customPhoto;
          localStorage.setItem("td_google_user", JSON.stringify(gu));
          if (typeof window.tdSyncDrawerAccountUI === "function") window.tdSyncDrawerAccountUI();
        } catch(_){}
      }
      if (Array.isArray(p.wishlist) && p.wishlist.length) {
        try {
          var wl = (typeof window.__tdGetRealWishlist === "function") ? window.__tdGetRealWishlist() : JSON.parse(localStorage.getItem("bushra_wishlist_v1") || "[]");
          if (!Array.isArray(wl)) wl = [];
          var merged = Array.from(new Set(wl.concat(p.wishlist).map(String)));
          localStorage.setItem("bushra_wishlist_v1", JSON.stringify(merged));
          if (typeof window.__tdSetRealWishlist === "function") window.__tdSetRealWishlist(merged);
          else if (window.state) window.state.wishlist = merged;
        } catch(_){}
      }
      if (Array.isArray(p.cart) && p.cart.length) {
        try {
          var localCart = [];
          if (typeof window.__tdGetRealCart === "function") {
            localCart = window.__tdGetRealCart();
          } else {
            try {
              var _stObj = JSON.parse(localStorage.getItem("bushra_online_state_v3") || "null");
              localCart = (_stObj && Array.isArray(_stObj.cart)) ? _stObj.cart : JSON.parse(localStorage.getItem("bushra_cart_v1") || "[]");
            } catch(_){}
          }
          if (!Array.isArray(localCart)) localCart = [];
          var seenCart = {};
          var mergedCart = [];
          function addC(it) {
            if (!it || typeof it !== "object") return;
            var pid = String(it.productId || it.id || "");
            if (!pid) return;
            var ck = pid + "|" + String(it.size || "") + "|" + String(it.color || "");
            if (seenCart[ck]) return;
            seenCart[ck] = true;
            var copy = Object.assign({}, it);
            if (copy.image && /^data:/i.test(String(copy.image))) copy.image = "";
            mergedCart.push(copy);
          }
          localCart.forEach(addC);
          p.cart.forEach(addC);
          if (mergedCart.length) {
            if (typeof window.__tdSetRealCart === "function") {
              window.__tdSetRealCart(mergedCart);
            } else {
              try {
                var _so = JSON.parse(localStorage.getItem("bushra_online_state_v3") || "{}") || {};
                _so.cart = mergedCart;
                localStorage.setItem("bushra_online_state_v3", JSON.stringify(_so));
              } catch(_){}
              if (window.state) window.state.cart = mergedCart;
              if (typeof window.updateBadges === "function") window.updateBadges();
              if (typeof window.renderCart === "function") window.renderCart();
            }
          }
        } catch(_){}
      }
      var cidLocal = "";
      try {
        var _b = String(localStorage.getItem("bushra_client_id_v1") || "").trim();
        var _t = String(localStorage.getItem("trendab_chat_cid_v1") || "").trim();
        cidLocal = /^c_[a-f0-9]{32,64}$/i.test(_b) ? _b : (/^c_[a-f0-9]{32,64}$/i.test(_t) ? _t : (_b || _t));
      } catch(_){}
      if (p.clientId && typeof p.clientId === "string" && /^c_[a-f0-9]{32,64}$/i.test(p.clientId.trim())) {
        try {
          var cidCloud = p.clientId.trim();
          if (cidLocal && cidLocal !== cidCloud) {
            try { localStorage.setItem("trendab_legacy_chat_id_v1", cidLocal); } catch(_){}
          }
          localStorage.setItem("trendab_chat_cid_v1", cidCloud);
          localStorage.setItem("bushra_client_id_v1", cidCloud);
          window.BUSHRA_CLIENT_ID = cidCloud;
          if (typeof window.tdSetActiveClientId === "function") window.tdSetActiveClientId(cidCloud);
          if (window.state) window.state.clientId = cidCloud;
          if (window.TrendABAndroid && typeof window.TrendABAndroid.saveClientId === "function") {
            window.TrendABAndroid.saveClientId(cidCloud);
          }
          try {
            var _tp = JSON.parse(localStorage.getItem("trendab_profile_v1") || "{}") || {};
            var _cn = String(p.name || _tp.name || "").trim();
            var _cp = String(p.phone || _tp.phone || "").trim();
            if (_cn) { localStorage.setItem("trendab_chat_name_v1", _cn); }
            if (_cp) { localStorage.setItem("trendab_chat_phone_v1", _cp); }
            if (typeof window.tdRefreshChatIdentityBar === "function") window.tdRefreshChatIdentityBar();
          } catch(_){}
          if (typeof window.syncMessagesFromCloud === "function") window.syncMessagesFromCloud();
          if (typeof window.renderMessages === "function") window.renderMessages();
        } catch(_){}
      } else if (/^c_[a-f0-9]{32,64}$/i.test(cidLocal)) {
        // First signed-in device seeds cloud clientId so all other browsers/phones share the same thread
        try {
          fetch(base + "/users/" + encodeURIComponent(uid) + "/profile.json?auth=" + encodeURIComponent(tok), {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ clientId: cidLocal, updatedAt: Date.now() })
          }).catch(function(){});
        } catch(_){}
      }
      try {
        var _sp = JSON.parse(localStorage.getItem("trendab_profile_v1") || "{}") || {};
        if (_sp.name) { localStorage.setItem("trendab_chat_name_v1", String(_sp.name).trim()); }
        if (_sp.phone) { localStorage.setItem("trendab_chat_phone_v1", String(_sp.phone).trim()); }
        var _ni = document.getElementById("tcidName"), _pi = document.getElementById("tcidPhone");
        if (_ni && _sp.name && !_ni.value.trim()) _ni.value = String(_sp.name).trim();
        if (_pi && _sp.phone && !_pi.value.trim()) _pi.value = String(_sp.phone).trim();
        if (typeof window.tdRefreshChatIdentityBar === "function") window.tdRefreshChatIdentityBar();
      } catch(_){}
      if (typeof window.tdSyncOrdersForGoogleUser === "function") {
        try { await window.tdSyncOrdersForGoogleUser(); } catch (_) {}
      }
      if (typeof window.tdRenderAddressSummary === "function") try { window.tdRenderAddressSummary(); } catch (_) {}
      if (typeof window.renderMyAccountOrders === "function") try { window.renderMyAccountOrders(); } catch (_) {}
      if (typeof window.tdPushGoogleSyncState === "function") window.tdPushGoogleSyncState(false);
    } catch(_){}
  };

  var _tdSyncPushTimer = null;
  var _tdLastSyncHash = "";
  window.tdPushGoogleSyncState = function(immediate) {
    try {
      clearTimeout(_tdSyncPushTimer);
      var run = async function() {
        try {
          var u = null;
          try {
            if (typeof firebase !== "undefined" && firebase.auth && firebase.auth().currentUser && !firebase.auth().currentUser.isAnonymous) {
              u = firebase.auth().currentUser;
            }
          } catch (_) {}
          var gu = null;
          try { gu = JSON.parse(localStorage.getItem("td_google_user") || "null"); } catch (_) {}
          var uid = String((u && u.uid) || (gu && gu.uid) || "").trim();
          var tok = "";
          if (typeof window.tdGetGoogleIdToken === "function") {
            try { tok = await window.tdGetGoogleIdToken(); } catch (_) {}
          }
          if (!tok && u) {
            try { tok = await u.getIdToken(false); } catch (_) {}
          }
          if (!tok) {
            try {
              var au = JSON.parse(localStorage.getItem("trendab_auth_v1") || "null");
              if (au && au.idToken) tok = String(au.idToken);
            } catch (_) {}
          }
          if (!uid || !tok) return;
          u = { uid: uid, email: String((u && u.email) || (gu && gu.email) || "") };
          var rawCart = [];
          try {
            if (typeof window.__tdGetRealCart === "function") {
              rawCart = window.__tdGetRealCart();
            } else {
              var _stPush = JSON.parse(localStorage.getItem("bushra_online_state_v3") || "null");
              rawCart = (_stPush && Array.isArray(_stPush.cart)) ? _stPush.cart : JSON.parse(localStorage.getItem("bushra_cart_v1") || "[]");
            }
          } catch(_){ rawCart = []; }
          if (!Array.isArray(rawCart)) rawCart = [];
          var lightCart = rawCart.slice(0, 80).map(function(it) {
            if (!it || typeof it !== "object") return null;
            var img = String(it.image || "");
            if (/^data:/i.test(img)) img = "";
            return {
              productId: String(it.productId || it.id || ""),
              id: String(it.id || it.productId || ""),
              code: String(it.code || ""),
              name: String(it.name || "").slice(0, 140),
              size: String(it.size || "").slice(0, 60),
              color: String(it.color || "").slice(0, 60),
              priceUsd: Number(it.priceUsd || 0),
              qty: Math.max(1, Math.min(50, Math.round(Number(it.qty || 1)))),
              origin: it.origin === "global" ? "global" : "local",
              selected: it.selected !== false,
              image: img.slice(0, 500)
            };
          }).filter(function(x){ return x && x.productId; });
          var cid = "";
          try {
            var _pb = String(localStorage.getItem("bushra_client_id_v1") || "").trim();
            var _pt = String(localStorage.getItem("trendab_chat_cid_v1") || "").trim();
            cid = /^c_[a-f0-9]{32,64}$/i.test(_pb) ? _pb : (/^c_[a-f0-9]{32,64}$/i.test(_pt) ? _pt : "");
          } catch(_){}
          var wl = [];
          try {
            wl = (typeof window.__tdGetRealWishlist === "function") ? window.__tdGetRealWishlist() : JSON.parse(localStorage.getItem("bushra_wishlist_v1") || "[]");
          } catch(_){ wl = []; }
          if (!Array.isArray(wl)) wl = [];
          var profLocal = null;
          try { profLocal = JSON.parse(localStorage.getItem("trendab_profile_v1") || "null"); } catch (_) {}
          var payload = {
            updatedAt: Date.now(),
            cart: lightCart.length ? lightCart : null,
            wishlist: wl.length ? wl.slice(0, 200) : null
          };
          if (profLocal && typeof profLocal === "object") {
            if (profLocal.name) payload.name = String(profLocal.name).trim().slice(0, 120);
            if (profLocal.phone) payload.phone = String(profLocal.phone).trim().slice(0, 40);
            if (profLocal.address) payload.address = String(profLocal.address).trim().slice(0, 300);
          }
          if (/^c_[a-f0-9]{32,64}$/i.test(cid)) payload.clientId = cid;
          var hash = JSON.stringify({ n: payload.name, ph: payload.phone, ad: payload.address, c: payload.cart, w: payload.wishlist, i: payload.clientId });
          if (!immediate && hash === _tdLastSyncHash) return;
          _tdLastSyncHash = hash;
          var base = (typeof CLOUD_DB_URL !== "undefined" && CLOUD_DB_URL ? CLOUD_DB_URL : "https://bushra-online-4f2d7-default-rtdb.firebaseio.com").replace(/\/$/, "");
          var _syncRes = await fetch(base + "/users/" + encodeURIComponent(u.uid) + "/profile.json?auth=" + encodeURIComponent(tok), {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          if (immediate && typeof showToast === "function") {
            if (_syncRes && _syncRes.ok) showToast("☁️ تم الحفظ والمزامنة في حسابك ✓");
            else showToast("⚠️ رفضت السحابة الحفظ (" + (_syncRes ? _syncRes.status : "خطأ شبكة") + ")");
          }
        } catch(_){}
      };
      if (immediate) run();
      else _tdSyncPushTimer = setTimeout(run, 2500);
    } catch(_){}
  };
  window.addEventListener("online", function(){ try { window.tdPushGoogleSyncState(true); } catch(_){} });
  setInterval(function(){ try { if (!document.hidden && navigator.onLine !== false) window.tdPushGoogleSyncState(false); } catch(_){} }, 60000);

  // Automatically refresh token & pull orders when auth state settles
  var __tries = 0;
  var __iv = setInterval(function(){
    __tries++;
    if (window.firebase && firebase.auth) {
      clearInterval(__iv);
      try {
        firebase.auth().onAuthStateChanged(function(user){
          if (user && user.email) {
            window.tdGetGoogleIdToken().then(function(tk){ if (tk && typeof window.tdSyncProfileForGoogleUser === "function") window.tdSyncProfileForGoogleUser(user, tk); window.tdSyncOrdersForGoogleUser(); });
          }
        });
      } catch(_){}
    } else if (__tries > 25) {
      clearInterval(__iv);
    }
  }, 500);
})();
/*td_v615_img_err*/!function(){"use strict";document.addEventListener("error",(function(e){var t=e&&e.target;if(!t||"IMG"!==t.tagName||t.classList.contains("td-img-broken"))return;if(t.getAttribute("data-orig")&&t.getAttribute("data-fb")!=="2")return;if(t.closest&&t.closest(".pc-img,.pc-img-wrap,.tsr-img-wrap,.td-mini-img,.td-deal-card-img,.td-deal-hero-img")){t.classList.add("td-img-broken")}}),!0)}();


;(function () {
  if (window.__tdV575AutoSync) return;
  window.__tdV575AutoSync = true;
  async function runAuto() {
    try {
      var u = null;
      try {
        if (typeof firebase !== "undefined" && firebase.auth && firebase.auth().currentUser && !firebase.auth().currentUser.isAnonymous) {
          u = firebase.auth().currentUser;
        }
      } catch (_) {}
      var gu = null;
      try { gu = JSON.parse(localStorage.getItem("td_google_user") || "null"); } catch (_) {}
      var uid = String((u && u.uid) || (gu && gu.uid) || "").trim();
      var email = String((u && u.email) || (gu && gu.email) || "").trim();
      var tok = "";
      if (typeof window.tdGetGoogleIdToken === "function") {
        try { tok = await window.tdGetGoogleIdToken(); } catch (_) {}
      }
      if (!tok && u) {
        try { tok = await u.getIdToken(false); } catch (_) {}
      }
      if (!tok) {
        try {
          var au = JSON.parse(localStorage.getItem("trendab_auth_v1") || "null");
          if (au && au.idToken) tok = String(au.idToken);
        } catch (_) {}
      }
      if (uid && tok && typeof window.tdSyncProfileForGoogleUser === "function") {
        await window.tdSyncProfileForGoogleUser({ uid: uid, email: email, displayName: String((u && u.displayName) || (gu && gu.name) || "") }, tok);
      }
    } catch (_) {}
  }
  setTimeout(runAuto, 1200);
  setTimeout(runAuto, 4500);
})();


;(function () {
  if (window.__tdV576SaveHook) return;
  window.__tdV576SaveHook = true;
  document.addEventListener("click", function (ev) {
    try {
      var btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
      if (!btn) return;
      var tx = String(btn.textContent || "");
      if (tx.indexOf("حفظ العنوان") !== -1) {
        setTimeout(function () {
          try { if (typeof window.tdPushGoogleSyncState === "function") window.tdPushGoogleSyncState(true); } catch (_) {}
        }, 350);
      }
    } catch (_) {}
  }, true);
})();

;(function(){
  async function tdBootAccountSync(){
    try {
      var u = null;
      try { u = JSON.parse(localStorage.getItem("td_google_user") || "null"); } catch(_){}
      if (!u || !u.email) return;
      var tk = "";
      if (typeof window.tdGetGoogleIdToken === "function") tk = await window.tdGetGoogleIdToken();
      if (!tk && u.idToken) tk = u.idToken;
      if (tk && typeof window.tdSyncProfileForGoogleUser === "function") {
        await window.tdSyncProfileForGoogleUser(u, tk);
      }
      if (typeof window.tdSyncOrdersForGoogleUser === "function") {
        await window.tdSyncOrdersForGoogleUser();
      }
    } catch(_){}
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function(){ setTimeout(tdBootAccountSync, 600); });
  } else {
    setTimeout(tdBootAccountSync, 600);
  }
  document.addEventListener("click", function(e){
    var t = e && e.target;
    if (t && t.closest && (t.closest("#tdDrawerAccountBtn") || t.closest("[data-tab='account']") || t.closest(".td-nav-account") || t.closest("[data-td-open='myAccountModal']") || t.closest("#bottomNavAccount"))) {
      setTimeout(tdBootAccountSync, 250);
    }
  }, true);
  try {
    var _accEl = document.getElementById("myAccountModal");
    if (_accEl && window.MutationObserver) {
      var _accWasOpen = false;
      new MutationObserver(function(){
        var isOpen = !_accEl.classList.contains("hidden");
        if (isOpen && !_accWasOpen) { _accWasOpen = true; setTimeout(tdBootAccountSync, 150); }
        else if (!isOpen) { _accWasOpen = false; }
      }).observe(_accEl, { attributes: true, attributeFilter: ["class"] });
    }
  } catch(_){}
})();
/*td_v615_img_recover*/!function(){"use strict";document.addEventListener("load",(function(e){var t=e&&e.target;if(t&&"IMG"===t.tagName&&t.classList&&t.classList.contains("td-img-broken")){t.classList.remove("td-img-broken")}}),!0)}();


/* ==== modules/img-ratio.js ==== */
/* TrendAB v600 — حجز مساحة الصورة قبل تحميلها، وإعادة ترتيب الماسونري بعد وصول الصور.
   الكرت ما بيحمل width/height للصورة، والكتالوج ما فيه أبعاد، فالحل:
   نحفظ نسبة كل صورة بالـlocalStorage أول مرة نشوفها، وبعدها بنحجز مساحتها فوراً
   بـaspect-ratio على عنصر الصورة نفسه. النتيجة: زيارة أولى بتترتب فيها الكروت
   مع وصول الصور، وزيارات بعدها بلا أي قفزة.
   الصورة نفسها ما بتنقص ولا بتنكبّر: النسبة محفوظة من naturalWidth/naturalHeight. */
(function () {
  'use strict';
  var KEY = 'td_img_ratio_v600';
  var MAX = 500;
  var CARD = [
    '[class*="pc-img-wrap"]', '.td-fs-ar-wrap', '.tsr-img-wrap', '.td-v203-rec-img-wrap',
    '.td-cats-pcard', '.td-crec-card', '.td-fs-card', '.td-sim-card', '.td-rv-card',
    '.td-deal-card-img', '.td-deal-hero-img',
    '#productGrid .pc > div', '#tdCatPageGrid article > div', '#tdCatsProdGrid article > div'
  ].join(',');
  var mem = null, packTimer = 0, packs = 0, t = 0, pending = [];

  function store() {
    if (mem) return mem;
    try { mem = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (_) { mem = {}; }
    return mem;
  }
  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(store())); } catch (_) {}
  }
  function keyOf(img) {
    return String(img.currentSrc || img.getAttribute('src') || '').slice(0, 300);
  }
  function isCardImg(img) {
    try { return !!img.closest(CARD); } catch (_) { return false; }
  }

  function reserve(img) {
    if (!img || img.tagName !== 'IMG' || !isCardImg(img)) return;
    var k = keyOf(img);
    if (!k) return;
    var r = store()[k];
    if (r && !img.style.aspectRatio) {
      try { img.style.aspectRatio = String(r); } catch (_) {}
    }
  }

  function remember(img) {
    if (!img || img.tagName !== 'IMG' || !isCardImg(img)) return;
    var w = img.naturalWidth, h = img.naturalHeight;
    if (!w || !h) return;
    var k = keyOf(img);
    if (!k) return;
    var r = Number((w / h).toFixed(4));
    var m = store();
    if (m[k] !== r) {
      m[k] = r;
      var keys = Object.keys(m);
      if (keys.length > MAX) { for (var i = 0; i < keys.length - MAX; i++) delete m[keys[i]]; }
      persist();
    }
    try { img.style.aspectRatio = String(r); } catch (_) {}
    schedulePack();
  }

  /* إعادة ترتيب واحدة بعد وصول دفعة صور، بس إذا المستخدم لسا فوق الصفحة، وبحد أقصى 3 مرات. */
  function schedulePack() {
    if (packs >= 3 || typeof window.tdScheduleWaterfall !== 'function') return;
    if (packTimer) clearTimeout(packTimer);
    packTimer = setTimeout(function () {
      packTimer = 0;
      try {
        if ((window.scrollY || 0) > 200) return;
        packs++;
        window.tdScheduleWaterfall();
      } catch (_) {}
    }, 320);
  }

  function scan(root) {
    if (!root) return;
    if (root.nodeType === 1 && root.tagName === 'IMG') reserve(root);
    if (root.querySelectorAll) {
      var list = root.querySelectorAll('img');
      for (var i = 0; i < list.length; i++) reserve(list[i]);
    }
  }

  function boot() {
    scan(document);
    document.addEventListener('load', function (e) { remember(e.target); }, true);
    if (!window.MutationObserver) return;
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var n = muts[i].addedNodes;
        for (var j = 0; j < n.length; j++) pending.push(n[j]);
      }
      if (t) return;
      t = setTimeout(function () {
        t = 0;
        var batch = pending; pending = [];
        for (var k = 0; k < batch.length; k++) scan(batch[k]);
      }, 120);
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();


/* ==== modules/v609-grid.js ==== */
/* TrendAB v609 — نسب من ملف + srcset + محمّل للصور المؤجّلة من القالب.
   القالب يضع data-src بدل src لكل كرت بعد الرابع. هذه الوحدة:
   1) تحجز ارتفاع كل كرت من ملف النسب قبل التحميل.
   2) تضع src فوراً (بنفس الإطار) لكل كرت قريب من الشاشة.
   3) تضبط srcset 294/588/882 بجودة 88 على كل صورة.
   4) شبكة أمان: إن لم تعمل الوحدة خلال ثانية، تُرجع src لكل الصور (أسوأ حالة = الموقع اليوم).
   التراجع: احذف الملف وسطر السكربت، وأعد src في سطر القالب. */
(function () {
  'use strict';
  var GRID = '#productGrid', NEAR = 200, SIZES = '294px', WIDTHS = [294, 588, 882];
  var RATIOS = null, io = null, ran = false, timer = 0;

  function loadRatios() {
    if (RATIOS) return Promise.resolve(RATIOS);
    return fetch('./modules/product-ratios.json?v=610', { cache: 'force-cache' })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (j) { RATIOS = j || {}; return RATIOS; })
      .catch(function () { RATIOS = {}; return RATIOS; });
  }
  function pidOf(img) { try { var c = img.closest('.pc'); return c && c.getAttribute('data-pid'); } catch (e) { return null; } }
  function ratioOf(img) {
    var pid = pidOf(img), r = pid && RATIOS ? Number(RATIOS[pid]) : 0;
    if (r) return r;
    try {
      var ps = (window.state && window.state.products) || [];
      for (var i = 0; i < ps.length; i++) if (ps[i] && String(ps[i].id) === String(pid)) return Number(ps[i].ratio) || 0;
    } catch (e) {}
    return 0;
  }
  function setSS(img) {
    if (img.getAttribute('data-td-srcset')) return;
    var src = img.getAttribute('data-src') || img.getAttribute('src') || '';
    if (src.indexOf('wsrv.nl') === -1 || !/[?&]w=\d+/.test(src)) return;
    var hi = /[?&]q=\d+/.test(src) ? src.replace(/([?&])q=\d+/, '$1q=88') : src + '&q=88';
    img.setAttribute('srcset', WIDTHS.map(function (w) { return hi.replace(/([?&])w=\d+/, '$1w=' + w) + ' ' + w + 'w'; }).join(', '));
    img.setAttribute('sizes', SIZES);
    img.setAttribute('data-td-srcset', '1');
  }
  function reveal(img) {
    var d = img.getAttribute('data-src');
    if (!d) return;
    img.removeAttribute('data-src');
    setSS(img);
    img.setAttribute('src', d);
  }
  function near(img) {
    var r = img.getBoundingClientRect(), vh = window.innerHeight || 800, vw = window.innerWidth || 390;
    if (!r.width || !r.height) return false;                 // كرت مخفي لا يُحمّل صورته
    return r.top < vh + NEAR && r.bottom > -NEAR && r.left < vw + NEAR && r.right > -NEAR;
  }
  function observer() {
    if (io) return io;
    io = new IntersectionObserver(function (es) {
      for (var i = 0; i < es.length; i++) {
        if (!es[i].isIntersecting) continue;
        io.unobserve(es[i].target);
        reveal(es[i].target);
      }
    }, { rootMargin: NEAR + 'px 0px' });
    return io;
  }
  function pass() {
    timer = 0;
    var list;
    try { list = document.querySelectorAll(GRID + ' .pc img, #td610Home .pc img, .td610-lazy img'); } catch (e) { return; }
    for (var i = 0; i < list.length; i++) {
      var img = list[i];
      var ratio = ratioOf(img);
      if (ratio && !img.style.aspectRatio) { try { img.style.aspectRatio = String(ratio); } catch (e) {} }
      if (img.getAttribute('data-src')) {
        if (near(img)) reveal(img);
        else { setSS(img); observer().observe(img); }
      } else setSS(img);
    }
    ran = true;
  }
  function schedule() { if (!timer) timer = setTimeout(pass, 100); }
  function start() {
    loadRatios().then(function () { pass(); });
    setTimeout(pass, 600); setTimeout(pass, 1600);
    try { new MutationObserver(pass).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    setTimeout(function () {                       // شبكة أمان
      if (ran) return;
      try {
        var l = document.querySelectorAll(GRID + ' .pc img[data-src]');
        for (var i = 0; i < l.length; i++) reveal(l[i]);
      } catch (e) {}
    }, 1000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();


/* ==== modules/v610-home.js ==== */
/* TrendAB v615 — الرئيسية بأقسام (20 منتجاً لكل قسم + سهم صغير بلا نص لكل قسم)، وسكلتون لصفحة القسم.
   الفكرة: لا نبني كرتاً جديداً. نأخذ كروت الشبكة التي رسمها renderShop ونستنسخها إلى أشرطة.
   هكذا تبقى الأسعار والشارات والمفضلة كما هي بالحرف، ولا تظهر صورة إضافية واحدة.
   الصور: كل كرت بعد الرابع يبقى data-src، وv609 هو الذي يكشف القريب فقط.
   التراجع: احذف سطر السكربت من index.html — تعود الشبكة كما هي اليوم بلا أي أثر آخر. */
(function () {
  'use strict';

  var HOME = 'td610Home';
  // sub: سطر صغير تحت العنوان يوضّح شو جوا القسم (v614) — العدد يُضاف بعده تلقائياً بشارة.
  var SECTIONS = [
    { id: 'newest', label: 'وصل حديثاً', sub: 'آخر ما وصل إلى المتجر', limit: 20, newest: true, more: { type: 'newest' } },
    { id: 'women', label: 'نسائي', sub: 'أزياء نسائية', limit: 20, cats: ['نسائي', 'عبايات'], more: { type: 'cat', value: 'نسائي' } },
    { id: 'men', label: 'رجالي', sub: 'أزياء رجالية', limit: 20, cats: ['رجالي'], more: { type: 'cat', value: 'رجالي' } },
    { id: 'kids', label: 'أطفال', sub: 'أزياء أطفال', limit: 20, cats: ['أطفال', 'أطفال صبياني', 'أطفال بناتي'], more: { type: 'cat', value: 'أطفال' } },
    { id: 'acc', label: 'إكسسوارات', sub: 'حقائب وعدسات وإكسسوارات', limit: 20, cats: ['إكسسوارات', 'حقيبة', 'عدسات'], more: { type: 'cat', value: 'إكسسوارات' } },
    { id: 'tech', label: 'ساعات وإلكترونيات', sub: 'ساعات وأجهزة إلكترونية', limit: 20, cats: ['ساعات وإلكترونيات'], more: { type: 'cat', value: 'ساعات وإلكترونيات' } }
  ];

  var CSS = [
    '.td610-sec{margin:0 0 14px;}',
    '.td610-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:2px 2px 8px;}',
    // v614: هيدر واحد لكل قسم — عنوان كبير، وتحته سطر صغير (شو جوا القسم · عدد المنتجات كشارة).
    '.td610-headmain{display:flex;flex-direction:column;gap:3px;min-width:0;}',
    // v617: هيدر القسم صف واحد — السطر الوصفي + شارة العدد جنبه + السهم بالطرف التاني
    '.td610-headrow{flex-direction:row!important;align-items:center!important;gap:8px!important;}',
    '.td610-headrow .td610-title{flex:0 1 auto!important;min-width:0!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;}',
    '.td610-title{font-size:17px;font-weight:900;color:#1c1917;letter-spacing:-.2px;line-height:1.25;}',
    '.td610-sub{display:flex;align-items:center;gap:5px;min-width:0;font-size:12px;font-weight:700;color:#57534e;line-height:1.4;}',
    '.td610-subtxt{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
    '.td610-count{flex:0 0 auto;font-size:12px;font-weight:900;color:#0b5f58;background:#e7f5f2;border:1px solid #bfe7df;border-radius:999px;padding:1px 9px;white-space:nowrap;letter-spacing:0;}',
    'html[data-theme="dark"] .td610-title{color:#f1f5f9;}',
    'html[data-theme="dark"] .td610-sub{color:#94a3b8;}',
    'html[data-theme="dark"] .td610-count{color:#5eead4;background:rgba(45,212,191,.14);border-color:rgba(45,212,191,.30);}',
    // v617: صف دوائر الأقسام رجع للرئيسية تحت الهيرو مباشرة (كان مخفياً في v614).
    // الشكل والقياسات النهائية في modules/v617-cats.css.
    '.td610-more{position:relative;flex:0 0 auto;width:38px;height:38px;display:flex;align-items:center;justify-content:center;padding:0;border-radius:999px;color:#0f766e;background:#ecfdf5;border:1px solid #99f6e4;cursor:pointer;}',
    '.td610-more::after{content:"";position:absolute;inset:-6px;border-radius:999px;}',
    '.td610-more svg{display:block;}',
    'html[data-theme="dark"] .td610-more{color:#5eead4;background:rgba(45,212,191,.12);border-color:rgba(45,212,191,.30);}',
    '.td610-rail{display:flex;gap:10px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x proximity;padding:0 0 6px;scrollbar-width:none;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y;overscroll-behavior-x:contain;}',
    '.td610-rail::-webkit-scrollbar{display:none;}',
    '.td610-cell{flex:0 0 calc(50% - 5px);min-width:calc(50% - 5px);max-width:calc(50% - 5px);scroll-snap-align:start;}',
    '.td610-cell>*{width:100%!important;margin:0!important;}',
    '.td610-cell .pc{display:flex!important;flex-direction:column!important;height:100%!important;}',
    '.td610-cell .pc-img,.td610-cell .pc-img-wrap,.td610-cell article>div:first-child{aspect-ratio:var(--td-card-ar,3/4)!important;height:auto!important;max-height:none!important;min-height:0!important;overflow:hidden!important;position:relative!important;}',
    '.td610-cell .pc{border-radius:14px!important;overflow:hidden!important;background:#fff;border:1px solid rgba(28,25,23,.07);}',
    '.td610-cell .pc h3,.td610-cell .pc .pc-title{font-size:12px!important;line-height:1.35!important;}',
    '.td610-cell .pc .pc-price{font-size:13px!important;}',
    '.td610-cell .pc .pc-wish-btn,.td610-cell .pc .pc-heart{width:28px!important;height:28px!important;}',
    '.td610-cell .pc-img img,.td610-cell .pc-img-wrap img{opacity:1!important;}',
    '.td610-cell .pc-img::before,.td610-cell .pc-img::after,.td610-cell .pc-img-wrap::before,.td610-cell .pc-img-wrap::after{content:none!important;display:none!important;animation:none!important;background:none!important;}',
    '.td610-cell img{width:100%!important;height:100%!important;max-height:none!important;object-fit:cover!important;object-position:center 20%!important;display:block!important;}',
    'body.td610-home #productGrid{display:none!important;}',
    'body.td610-home #td610Home{margin-top:4px!important;}',
    'body.td610-home #tdBrowserAppBanner{margin-top:4px!important;padding-top:4px!important;padding-bottom:4px!important;}',
    'body.td610-home .v41-delivery{padding-top:4px!important;padding-bottom:4px!important;}',
    'body.td610-home #tdQuickChipsSlot .td-shein-tab{padding-top:6px!important;padding-bottom:6px!important;}',
    'body.td610-home #temuTrustBar{padding-top:2px!important;padding-bottom:2px!important;}',
    'body.td610-home .td610-head{padding:0 2px 6px!important;}',
    'body.td610-home .v41-delivery{margin-top:4px!important;}',
    'body.td610-home #heroSlidesBar{margin-top:4px!important;padding-top:0!important;padding-bottom:0!important;height:140px!important;max-height:140px!important;}',
    'body.td610-home #heroSlidesTrack{height:130px!important;max-height:130px!important;}',
    'body.td610-home #heroSlidesBar .hs{height:118px!important;max-height:118px!important;}',
    // v617: صف دوائر الأقسام تحت الهيرو — الدوائر كلها بتتسع بعرض الشاشة بلا قص ولا نص مقطوع.
    'body.td610-home #tdCatRail{display:flex!important;align-items:flex-start!important;justify-content:space-between!important;gap:4px!important;height:auto!important;max-height:none!important;padding:4px 0 2px!important;overflow-x:auto!important;overflow-y:visible!important;scroll-snap-type:none!important;}',
    'body.td610-home #tdCatRail .td-rail-item{flex:1 1 0!important;width:auto!important;min-width:50px!important;max-width:none!important;gap:5px!important;padding:0!important;scroll-snap-align:none!important;}',
    'body.td610-home #tdCatRail .td-rail-ico,body.td610-home #tdCatRail .td-rail-ico:has(>.td-rail-img){width:44px!important;height:44px!important;min-height:44px!important;flex:0 0 44px!important;border-radius:999px!important;}',
    'body.td610-home #tdCatRail .td-rail-lbl{font-size:10px!important;line-height:1.2!important;max-width:100%!important;white-space:normal!important;text-overflow:clip!important;text-align:center!important;display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important;overflow:hidden!important;}',
    'body.td610-home #noonDealsSection{height:205px!important;max-height:205px!important;overflow:hidden!important;}',
    'body.td610-home #noonDealsSection .td-deal-hero{height:143px!important;max-height:143px!important;}',
    'body.td610-home #noonDealsRow{max-height:150px!important;}',
    'body.td610-home #tdCatRail{margin-top:5px!important;}',
    'body.td610-home #tdFeedViewport{margin-top:4px!important;}',
    'body.td610-home #noonDealsSection{margin-top:2px!important;}',
    'body.td610-home #heroSlidesDots{margin-top:2px!important;}',
    'body.td610-home #noonDealsSection{margin-bottom:0!important;}',
    'body.td610-home #temuTrustBar{margin-top:0!important;margin-bottom:0!important;}',
    'body.td610-home #heroSlidesBar{margin-bottom:0!important;}',
    'body.td610-home #circularStoryRow{margin:0!important;padding-top:0!important;padding-bottom:0!important;}',
    'body.td610-home #tdQuickChipsSlot{margin-top:0!important;margin-bottom:0!important;}',
    'body.td610-home #govSelect{margin-top:0!important;margin-bottom:0!important;}',
    'body.td610-home .td610-sec:first-child .td610-head{padding-top:6px!important;}',
    '#tdCategoryPage .h-scroll{flex-wrap:wrap!important;overflow-x:visible!important;row-gap:6px!important;}',
    'body.td-in-cat #tdCatHeroSubs{flex-wrap:wrap!important;overflow-x:visible!important;row-gap:6px!important;padding-bottom:0!important;}',
    'body.td-in-cat #tdCategoryHero{padding-top:12px!important;padding-bottom:8px!important;margin-top:8px!important;}',
    'body.td-in-cat #tdCategoryPage>.h-scroll{padding:2px 0 4px!important;row-gap:4px!important;margin-bottom:0!important;}',
    'body.td-in-cat .td-cat-sort-pill{font-size:10.5px!important;padding:4px 9px!important;line-height:1.1!important;}',
    'body.td-in-cat #tdCategoryPage>.h-scroll{gap:5px!important;}',
    'body.td-in-cat #tdCatPageGrid{padding-top:0!important;}',
    'body.td-in-cat #tdCategoryPage{padding-top:0!important;}',
    '.td610-types{display:flex!important;flex-wrap:wrap!important;gap:6px;padding:6px 0 10px;}',
    '.td610-type{flex-shrink:0;padding:5px 11px;border-radius:999px;font-size:11.5px;font-weight:800;border:1px solid rgba(15,23,42,.12);background:#fff;color:#334155;cursor:pointer;}',
    '.td610-type.on{background:#0f766e;border-color:#0f766e;color:#fff;}',
    'body.td610-home #tdOrigSortFilterBar,body.td610-home #productsCountLabel{display:none!important;}',
    '.td610-skel-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:8px;}',
    '.td610-skel{border-radius:14px;overflow:hidden;border:1px solid rgba(28,25,23,.07);background:#fff;}',
    '.td610-skel-img{height:180px;background:linear-gradient(90deg,#f1f0ee 25%,#e7e5e2 50%,#f1f0ee 75%);background-size:200% 100%;animation:td610sh 1.1s linear infinite;}',
    '.td610-skel-line{height:9px;margin:8px 9px;border-radius:6px;background:#eeece9;}',
    /* v616: أُلغي «تلميح الحافة» (التدرّج/الضباب + السهم) نهائياً —
       كان يغطي طرف الكرت فيوهم أنه مقطوع. الشريط الآن يقف على هامش الحاوية (12px) بلا أي غطاء. */
    '.td610-railbox{position:relative;margin:0;padding:0;}',
    /* v618: صف التوصيل معبّى بين الطرفين — «التوصيل إلى: حلب» على اليمين ومدة التوصيل على اليسار،
       بهوامش داخلية متساوية على الطرفين وحدود الشريط على نفس هامش صف التبويبات (بلا فراغ ميت). */
    '.v41-delivery{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;width:100%!important;max-width:100%!important;box-sizing:border-box!important;padding:4px 10px!important;font-size:10.5px!important;border-radius:11px!important;line-height:1.2!important;min-height:0!important;}',
    '.v41-delivery>div{gap:4px!important;flex:0 0 auto!important;min-width:0!important;align-items:center!important;}',
    '.v41-delivery>div>span{font-size:10.5px!important;white-space:nowrap!important;}',
    '.v41-delivery svg{width:12px!important;height:12px!important;flex:none!important;}',
    '#govSelect{font-size:10.5px!important;padding:1px 6px!important;height:auto!important;line-height:1.35!important;border-radius:8px!important;flex:0 0 auto!important;max-width:40vw!important;margin:0!important;}',
    '#govEtaLabel{font-size:10.5px!important;font-weight:800!important;flex:0 0 auto!important;min-width:0!important;white-space:nowrap!important;overflow:visible!important;line-height:1.2!important;text-align:left!important;}',
    /* v612: مسافة واحدة متساوية بين كل الأقسام (كانت هناك فجوة كبيرة بعد شريط العروض) */
    'body.td610-home #noonDealsSection{height:auto!important;max-height:none!important;overflow:visible!important;margin-bottom:0!important;}',
    'body.td610-home #tdFeedViewport{margin-top:-20px!important;}',
    /* v618: على الشاشات الضيقة (320-345px) يصغر سطر التوصيل قليلاً ليبقى الطرفين على مسافة واحدة من الحدود */
    '@media (max-width:345px){body .v41-delivery{padding:4px 8px!important;gap:6px!important;}body .v41-delivery>div>span{font-size:10px!important;}body #govSelect{font-size:10px!important;padding:1px 5px!important;}body #govEtaLabel{font-size:10px!important;}}',
    '.td610-sec:last-child{margin-bottom:0!important;}',
    '@keyframes td610sh{0%{background-position:-200% 0}100%{background-position:200% 0}}'
  ].join('');

  // الأقسام المدموجة: صفحة القسم تجمع الفئتين، لا الشريط فقط.
  try {
    window.__td610Merge = {
      'نسائي': ['نسائي', 'عبايات'],
      'إكسسوارات': ['إكسسوارات', 'حقيبة'],
      'أطفال': ['أطفال', 'أطفال صبياني']
    };
  } catch (e) {}

  function style() {
    if (document.getElementById('td610Style')) return;
    var s = document.createElement('style');
    s.id = 'td610Style';
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  function products() {
    try { return (window.state && Array.isArray(window.state.products)) ? window.state.products : []; } catch (e) { return []; }
  }
  function catHit(p, c) {
    if (typeof window.tdCatHit === "function") return window.tdCatHit(p, c);
    return String((p && p.category) || "").trim() === String(c || "").trim();
  }
  function multi(p) {
    if (typeof window.tdIsMultiCat === "function") return window.tdIsMultiCat(p);
    return false;
  }
  function isGlobal(p) {
    try { if (typeof window.tdIsGlobalProd === 'function') return !!window.tdIsGlobalProd(p); } catch (e) {}
    var o = String((p && p.origin) || '').toLowerCase();
    return o.indexOf('global') > -1 || !!p.isGlobal || !!p.imported;
  }
  function stamp(p) {
    var n = parseInt(String((p && p.id) || '').replace(/[^0-9]/g, ''), 10);
    return isNaN(n) ? 0 : n;
  }
  function homeMode() {
    var cat = 'الكل', qf = 'all', q = '';
    try { if (typeof activeCategory !== 'undefined' && activeCategory) cat = activeCategory; } catch (e) {}
    try { qf = window._quickFilter || 'all'; } catch (e) {}
    try { var el = document.getElementById('searchInput'); if (el && el.value) q = String(el.value).trim(); } catch (e) {}
    if (window.__td610All) return false;
    return cat === 'الكل' && qf === 'all' && !q && !window._dealsOnlyFilter && !window.wishlistFilterActive;
  }

  function cardsById() {
    var map = {};
    var grid = document.getElementById('productGrid');
    if (!grid) return map;
    var list = grid.querySelectorAll('.pc, article');
    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      var id = c.getAttribute('data-pid') || c.getAttribute('data-id') || '';
      if (id && !map[id]) map[id] = c;
    }
    return map;
  }

  var TOPS = null, topsTried = false;
  function loadTops() {
    if (TOPS || topsTried) return;
    topsTried = true;
    try {
      fetch('./modules/product-tops.json?v=610').then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) { TOPS = j || {}; }).catch(function () { TOPS = {}; });
    } catch (e) { TOPS = {}; }
  }
  function applyTop(card, im, box) {
    var pid = card && card.getAttribute ? card.getAttribute('data-pid') : '';
    if (!pid) return;
    var run = function () {
      var f = TOPS && TOPS[pid];
      if (!f) return;
      try {
        var nh = im.naturalHeight || 0;
        var bh = box ? box.clientHeight : 0;
        if (!nh || !bh || nh <= bh) return;
        var p = (f * nh) / (nh - bh);
        p = Math.max(0, Math.min(0.85, p));
        im.style.setProperty('object-position', '50% ' + Math.round(p * 100) + '%', 'important');
      } catch (e) {}
    };
    if (im.complete && im.naturalWidth) run(); else im.addEventListener('load', run);
  }

  function cleanClone(node) {
    var c = node.cloneNode(true);
    var withId = c.querySelectorAll ? c.querySelectorAll('[id]') : [];
    for (var i = 0; i < withId.length; i++) withId[i].removeAttribute('id');
    if (c.removeAttribute) c.removeAttribute('id');
    var imgs = c.querySelectorAll ? c.querySelectorAll('img') : [];
    for (var j = 0; j < imgs.length; j++) {
      var im = imgs[j];
      var orig = im.getAttribute('data-data-orig') || im.getAttribute('data-orig') || '';
      var sv = im.getAttribute('src') || im.getAttribute('data-src') || '';
      if (orig && /^https?:/i.test(orig)) {
        try { sv = (typeof window.tdThumbUrl === 'function') ? window.tdThumbUrl(orig, 420) : orig; } catch (e) { sv = orig; }
      }
      im.removeAttribute('src');
      if (sv) im.setAttribute('data-src', sv); else im.removeAttribute('data-src');
      im.classList.remove('td-wait-img', 'td-prog-img', 'td-shimmer-host');
      im.removeAttribute('data-lz');
      im.removeAttribute('data-td-shim');
      im.removeAttribute('data-td-fade');
      im.style.opacity = '1';
      if (box && box.classList) box.classList.remove('td-shimmer-host', 'td-wait-img');
      im.removeAttribute('loading');
      im.removeAttribute('srcset');
      im.setAttribute('decoding', 'async');
      var box = im.closest ? (im.closest('.pc-img') || im.closest('.pc-img-wrap') || im.parentNode) : im.parentNode;
      applyTop(c, im, box);
      (function () {
        var ar = 0;
        try { var st = im.style.aspectRatio || ''; var m = /([0-9.]+)\s*\/\s*([0-9.]+)/.exec(st); ar = m ? (Number(m[1]) / Number(m[2])) : 0; } catch (e) {}
        var fix = function () {
          try {
            var r = ar || (im.naturalWidth && im.naturalHeight ? im.naturalWidth / im.naturalHeight : 0);
            if (r && r < 0.62) { try { im.style.setProperty('object-position', '50% 45%', 'important'); } catch (e) { im.style.objectPosition = '50% 45%'; } }
          } catch (e) {}
        };
        fix();
        im.addEventListener('load', fix);
      })();
      var mark = function () { try { if (box && box.classList) box.classList.add('td-img-loaded'); } catch (e) {} };
      if (im.complete && im.naturalWidth) mark();
      im.addEventListener('load', mark);
      im.addEventListener('error', mark);
    }
    return c;
  }

  function plan() {
    var ps = products().filter(function (p) { return p && p.id != null; });
    var newest = ps.slice().sort(function (a, b) { return stamp(b) - stamp(a); });
    var out = [];
    var covered = {};
    var shownIds = {};
    for (var s = 0; s < SECTIONS.length; s++) {
      var sec = SECTIONS[s], list = [], total = 0;
      for (var ti = 0; ti < ps.length; ti++) {
        var tp = ps[ti], tok = false;
        if (sec.newest) tok = true;
        else if (sec.global) tok = isGlobal(tp);
        else if (sec.cats) tok = sec.cats.some(function (c) { return catHit(tp, c); });
        if (!tok) continue;
        total++;
        if (!sec.newest) covered[tp.id] = true;
        list.push(tp);
      }
      if (sec.newest) list = newest;
      else {
        // v612: داخل الفئة، المنتجات التي لم تظهر في شريط أعلى تُقدَّم أولاً،
        // فإن كفت الفئة الشريط لا يتكرر شيء؛ وإن لم تكفِ (فئة صغيرة) يُكمَّل
        // من المنتجات الظاهرة أعلاه حتى لا يبقى الشريط ناقصاً.
        var fresh = [], again = [];
        for (var li = 0; li < list.length; li++) (shownIds[list[li].id] ? again : fresh).push(list[li]);
        list = fresh.concat(again);
      }
      out.push({ sec: sec, all: list, total: total });
      var mark = Math.min(sec.limit, list.length);
      for (var mi = 0; mi < mark; mi++) shownIds[list[mi].id] = true;
    }
    // v612: كل شريط يعرض منتجات فئته كاملة (بلا استثناء منتجات ظهرت في «وصل حديثاً»)،
    // والأمان: أي منتج لا ينتمي لأي قسم يُضاف لآخر شريط بدل أن يختفي.
    var rest = ps.filter(function (p) { return !covered[p.id]; });
    if (rest.length && out.length) {
      var last = out[out.length - 1];
      last.all = last.all.concat(rest);
      last.total = Math.max(last.total, last.all.length);
    }
    return out.filter(function (o) { return o.all.length > 0; });
  }

  function moreBtn(sec) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'td610-more';
    b.setAttribute('data-td610-more', sec.id);
    // v615: سهم بلا نص — الكلام العام مرفوض من صاحب المتجر. aria-label للقارئ الشاشي فقط.
    b.setAttribute('aria-label', sec.label + ' — عرض كل المنتجات');
    b.setAttribute('title', sec.label);
    b.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="M11 18l-6-6 6-6"/></svg>';
    b.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      window.__td610All = false;
      try {
        if (sec.more.type === 'cat') {
          // v612: نفس مسار دائرة القسم بالضبط (handleCustomButton('cat:...'))،
          // فلا يفتح «وصل حديثاً» ولا قائمة كل المنتجات.
          if (typeof window.handleCustomButton === 'function') {
            window.handleCustomButton('cat:' + sec.more.value);
          } else if (typeof window.__setStoreFilter === 'function') {
            window.__setStoreFilter(sec.more.value, 'الكل', { dealsOnly: false, wishlist: false });
          }
        } else if (sec.more.type === 'newest') {
          if (typeof window.handleCustomButton === 'function') window.handleCustomButton('newest');
        } else if (sec.more.type === 'global') {
          try { window._quickFilter = 'global'; } catch (e) {}
          try { if (typeof currentSortMode !== 'undefined') currentSortMode = 'global'; } catch (e) {}
          if (typeof window.__setStoreFilter === 'function') window.__setStoreFilter('الكل', 'الكل', { dealsOnly: false, sort: 'global', wishlist: false });
          try { window._quickFilter = 'global'; } catch (e) {}
          if (typeof window.renderShop === 'function') window.renderShop();
        }
      } catch (e) {}
      try {
        var toTop = function () { window.scrollTo({ top: 0, behavior: 'auto' }); };
        toTop();
        requestAnimationFrame(toTop);
        setTimeout(toTop, 90);
        setTimeout(toTop, 260);
      } catch (e) {}
    });
    return b;
  }

  function build() {
    var grid = document.getElementById('productGrid');
    var box = document.getElementById(HOME);
    if (!box) {
      box = document.createElement('div');
      box.id = HOME;
      if (grid && grid.parentNode) grid.parentNode.insertBefore(box, grid);
      else (document.getElementById('tab-shop') || document.body).appendChild(box);
    }
    var map = cardsById();
    if (!Object.keys(map).length) return;
    var groups = plan();
    box.innerHTML = '';
    for (var i = 0; i < groups.length; i++) {
      var sec = groups[i].sec, all = groups[i].all;

      // الشريط أولاً حتى نعرف كم منتجاً دخل فعلاً (العدّاد والسهم يتبعانه)
      var railbox = document.createElement('div');
      railbox.className = 'td610-railbox';
      var rail = document.createElement('div');
      rail.className = 'td610-rail h-scroll';
      rail.setAttribute('data-td610-rail', sec.id);
      var shown = 0;
      for (var k = 0; k < all.length && shown < sec.limit; k++) {
        var card = map[all[k].id];
        if (!card) continue;
        var cell = document.createElement('div');
        cell.className = 'td610-cell';
        cell.appendChild(cleanClone(card));
        rail.appendChild(cell);
        shown++;
      }
      if (!shown) continue;

      var wrap = document.createElement('section');
      wrap.className = 'td610-sec';
      wrap.setAttribute('data-sec', sec.id);

      var head = document.createElement('div');
      head.className = 'td610-head';
      var main = document.createElement('div');
      main.className = 'td610-headmain td610-headrow';
      var title = document.createElement('div');
      title.className = 'td610-title';
      // v617: اسم القسم صار بدائرة فوق الهيرو — هون السطر الوصفي بدل تكرار نفس الاسم مرتين
      title.textContent = sec.sub ? sec.sub : sec.label;
      var cnt = document.createElement('span');
      cnt.className = 'td610-count';
      var totalShown = groups[i].total || shown;
      cnt.textContent = (totalShown > shown ? totalShown : shown) + ' منتج';
      main.appendChild(title);
      main.appendChild(cnt);
      head.appendChild(main);
      // v615: السهم في كل قسم دايماً (ما بقي نص يشرح إن في منتجات زيادة)
      head.appendChild(moreBtn(sec));

      railbox.appendChild(rail);
      wrap.appendChild(head);
      wrap.appendChild(railbox);
      box.appendChild(wrap);
    }
    window.__td610Built = true;
  }

  function applyHome(on) {
    document.body.classList.toggle('td610-home', !!on);
    var box = document.getElementById(HOME);
    if (box) box.style.display = on ? '' : 'none';
  }

  // كانت sync() تنادي stripGrid() وهي غير معرّفة، فيتوقف التنفيذ بخطأ صامت.
  // الشبكة مخفية أصلاً بـ CSS داخل الرئيسية، فلا حاجة لحذف الكروت.
  function stripGrid() {}

  function gridCardCount() {
    var g = document.getElementById('productGrid');
    return g ? g.querySelectorAll('.pc').length : 0;
  }

  function renderAll() {
    if (window.__td610Busy) return;
    var prev = window.__td610Prev;
    if (typeof prev !== 'function') return;
    if (gridCardCount() >= products().length) return;
    window.__td610Busy = true;
    try {
      try { if (typeof shopVisibleCount !== 'undefined') shopVisibleCount = products().length; } catch (e) {}
      window.__tdCardIdx = 0;
      prev();
    } catch (e) {}
    window.__td610Busy = false;
  }

  function sync() {
    var on = homeMode();
    if (on) {
      if (!products().length) { applyHome(false); return; }
      applyHome(true);
      renderAll();
      var ps = products();
      var sig = ps.length + '|' + (ps[0] ? ps[0].id : '') + '|' + (ps[ps.length - 1] ? ps[ps.length - 1].id : '');
      if (sig !== window.__td610Sig) {
        window.__td610Sig = sig;
        clearTimeout(window.__td610T);
        window.__td610T = setTimeout(function () {
          try { if (homeMode()) { build(); applyHome(true); stripGrid(); } } catch (e) {}
        }, 2200);
      }
      applyHome(true);
      stripGrid();
    } else {
      window.__td610Sig = '';
      applyHome(false);
    }
    skeleton();
  }

  function sectionCats() {
    var out = {};
    for (var i = 0; i < SECTIONS.length; i++) out[SECTIONS[i].id] = SECTIONS[i].cats || null;
    return out;
  }
  function typeChips() {
    var page = document.getElementById('tdCategoryPage');
    if (!page || page.classList.contains('hidden')) return;
    var cat = '';
    try { cat = (typeof activeCategory !== 'undefined' && activeCategory) ? activeCategory : ''; } catch (e) {}
    if (!cat || cat === 'الكل') return;
    var cats = null;
    for (var i = 0; i < SECTIONS.length; i++) if (SECTIONS[i].more && SECTIONS[i].more.value === cat && SECTIONS[i].cats) cats = SECTIONS[i].cats;
    var ps = products().filter(function (p) {
      if (cats) return cats.some(function (c) { return catHit(p, c); });
      return catHit(p, cat);
    });
    var types = [];
    ps.forEach(function (p) {
      var t = String(p.subCategory || '').trim();
      if (t && types.indexOf(t) === -1) types.push(t);
    });
    if (types.length < 2) { var old = document.getElementById('td610Types'); if (old) old.remove(); return; }
    var cur = '';
    try { cur = (typeof activeSubCategory !== 'undefined' && activeSubCategory) ? activeSubCategory : 'الكل'; } catch (e) {}
    var row = document.getElementById('td610Types');
    if (!row) {
      row = document.createElement('div');
      row.id = 'td610Types';
      row.className = 'h-scroll td610-types';
      var pills = page.querySelector('.h-scroll');
      if (pills && pills.parentNode) pills.parentNode.insertBefore(row, pills);
      else page.insertBefore(row, page.firstChild);
    }
    var html = ['<button type="button" class="td610-type' + (cur === 'الكل' || !cur ? ' on' : '') + '" data-type="الكل">الكل</button>'];
    types.sort(function (a, b) { return ps.filter(function (p) { return String(p.subCategory) === b; }).length - ps.filter(function (p) { return String(p.subCategory) === a; }).length; });
    types.forEach(function (t) {
      html.push('<button type="button" class="td610-type' + (cur === t ? ' on' : '') + '" data-type="' + t.replace(/"/g, '&quot;') + '">' + t + '</button>');
    });
    row.innerHTML = html.join('');
    row.onclick = function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest('.td610-type') : null;
      if (!b) return;
      var v = b.getAttribute('data-type') || 'الكل';
      try { if (typeof activeSubCategory !== 'undefined') activeSubCategory = v; } catch (e) {}
      if (typeof window.renderIsolatedCategoryPage === 'function') window.renderIsolatedCategoryPage();
      else if (typeof window.renderShop === 'function') window.renderShop();
      typeChips();
    };
  }

  // سكلتون لصفحة القسم: اليوم تعرض "لا توجد منتجات في هذا القسم حالياً" قبل وصول الكتالوج.
  function skeleton() {
    if (products().length) return;
    var subEl = document.getElementById('tdCatHeroSub');
    if (subEl && /^\s*متوفر الآن/.test(subEl.textContent || '')) subEl.textContent = '...';
    var page = document.getElementById('tdCategoryPage');
    if (!page || page.classList.contains('hidden')) return;
    if (page.querySelector('.td610-skel-grid')) return;
    var empty = page.querySelector('.td-cat-empty-card');
    if (!empty) return;
    var sk = '<div class="td610-skel-grid">';
    for (var i = 0; i < 6; i++) sk += '<div class="td610-skel"><div class="td610-skel-img"></div><div class="td610-skel-line" style="width:70%"></div><div class="td610-skel-line" style="width:45%"></div></div>';
    sk += '</div>';
    empty.outerHTML = sk;
  }

  function hook() {
    if (window.__td610Hooked) return;
    window.__td610Hooked = true;
    var prev = window.renderShop;
    if (typeof prev !== 'function') return;
    window.__td610Prev = prev;
    window.renderShop = function () {
      var r = prev.apply(this, arguments);
      try { if (!window.__td610Busy) sync(); } catch (e) {}
      return r;
    };
  }

  // "الكل" = كل المنتجات بالشبكة. أي شيء آخر يعيد الأقسام.
  function watchChips() {
    var row = document.getElementById('categoryChips');
    if (!row || row.__td610) return;
    row.__td610 = true;
    row.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest('.cat-chip') : null;
      if (!b) return;
      var cat = b.getAttribute('data-cat') || '';
      if (cat === 'عالمي') {
        ev.preventDefault(); ev.stopPropagation();
        window.__td610All = false;
        try { window._quickFilter = 'global'; } catch (e) {}
        try { if (typeof currentSortMode !== 'undefined') currentSortMode = 'global'; } catch (e) {}
        if (typeof window.__setStoreFilter === 'function') window.__setStoreFilter('الكل', 'الكل', { dealsOnly: false, sort: 'global', wishlist: false });
        try { window._quickFilter = 'global'; } catch (e) {}
        if (typeof window.renderShop === 'function') window.renderShop();
        return;
      }
      window.__td610All = (cat === 'الكل');
    }, true);
  }

  function start() {
    style();
    loadTops();
    hook();
    watchChips();
    var n = 0, t = setInterval(function () {
      n++;
      watchChips();
      try { sync(); } catch (e) {}
      if (n > 40) clearInterval(t);
    }, 250);
    document.addEventListener('DOMContentLoaded', function () { try { sync(); } catch (e) {} });
    window.addEventListener('resize', function () { try { if (homeMode()) applyHome(true); } catch (e) {} }, { passive: true });
    try {
      new MutationObserver(function () { if (document.getElementById('categoryChips') && !document.getElementById('categoryChips').__td610) watchChips(); }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();


/* ==== modules/site-identity.js ==== */
/* TrendAB Live Site Identity Sync (powered by Admin protected settings) */
(function () {
  var CACHE_KEY = "td_site_identity_v1";
  var ENDPOINT = "https://bushra-online-4f2d7-default-rtdb.firebaseio.com/storeConfig/siteIdentity.json";

  function applyIdentity(cfg) {
    if (!cfg || typeof cfg !== "object") return;
    var waDigits = String(cfg.whatsappDigits || "").replace(/\D/g, "");
    var waDisplay = String(cfg.whatsappDisplay || "").trim();
    var email = String(cfg.email || "").trim();
    var fb = String(cfg.facebookUrl || "").trim();
    var tg = String(cfg.telegramUrl || "").trim();
    var siteUrl = String(cfg.siteUrl || "").trim();
    var brandName = String(cfg.brandName || "").trim();
    var brandSub = String(cfg.brandSub || "").trim();
    var founder = String(cfg.founderCredit || "").trim();
    var founderRole = String(cfg.founderRole || "").trim();
    var eta = String(cfg.deliveryEta || "").trim();
    var sla = String(cfg.supportSla || "").trim();

    if (waDigits) {
      document.querySelectorAll('a[href*="wa.me/"]').forEach(function (a) {
        try {
          var u = new URL(a.getAttribute("href"), location.href);
          var qs = u.search || "";
          a.setAttribute("href", "https://wa.me/" + waDigits + qs);
        } catch (e) {
          a.setAttribute("href", "https://wa.me/" + waDigits);
        }
        var txt = (a.textContent || "").trim();
        if (waDisplay && /^\+?[\d\s\-()]{7,}$/.test(txt)) {
          a.textContent = waDisplay;
          a.setAttribute("dir", "ltr");
          a.style.direction = "ltr";
          a.style.unicodeBidi = "isolate";
        }
      });
    }

    if (email) {
      document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
        a.setAttribute("href", "mailto:" + email);
        var txt = (a.textContent || "").trim();
        if (txt.indexOf("@") !== -1) {
          var hasEmoji = txt.indexOf("") !== -1;
          if (hasEmoji) {
            var sp = a.querySelectorAll("span");
            if (sp.length >= 2) sp[1].textContent = email;
          } else {
            a.textContent = email;
            a.setAttribute("dir", "ltr");
            a.style.direction = "ltr";
            a.style.unicodeBidi = "isolate";
          }
        }
      });
    }

    if (fb && /^https?:\/\//i.test(fb)) {
      document.querySelectorAll('a[href*="facebook.com"]').forEach(function (a) {
        a.setAttribute("href", fb);
      });
      if (window.state) window.state.facebookUrl = fb;
    }

    if (tg && /^https?:\/\//i.test(tg)) {
      document.querySelectorAll('a[href*="t.me/"]').forEach(function (a) {
        a.setAttribute("href", tg);
      });
      if (window.state && window.state.storeConfig) window.state.storeConfig.telegramUrl = tg;
    }

    if (waDigits && window.state) window.state.whatsappNumber = waDigits;

    if (siteUrl && /^https?:\/\//i.test(siteUrl)) {
      var cleanHost = siteUrl.replace(/^https?:\/\//i, "").replace(/\/$/, "");
      document.querySelectorAll('a[href="https://trendab.web.app/"], a[href="https://trendab.web.app/?open_web=1"]').forEach(function (a) {
        var href = a.getAttribute("href") || "";
        a.setAttribute("href", href.indexOf("open_web=1") !== -1 ? (siteUrl.replace(/\/?$/, "/") + "?open_web=1") : siteUrl);
        var txt = (a.textContent || "").trim();
        if (txt.indexOf("http") === 0) {
          a.textContent = siteUrl;
        } else if (txt.indexOf("trendab.web.app") !== -1 && a.querySelectorAll("span").length >= 2) {
          a.querySelectorAll("span")[1].textContent = cleanHost;
        } else if (txt === "trendab.web.app") {
          a.textContent = cleanHost;
        }
      });
    }

    if (brandSub) {
      var hb = document.getElementById("headerBrandSub");
      if (hb) hb.textContent = brandSub;
      var fbSub = document.getElementById("footerBrandSub");
      if (fbSub) fbSub.textContent = brandSub;
    }

    if (brandName) {
      document.querySelectorAll("[data-td-brand-name]").forEach(function (el) {
        el.textContent = brandName;
      });
    }

    if (founder) {
      document.querySelectorAll("[data-td-founder-name]").forEach(function (el) {
        el.textContent = founder;
      });
    }
    if (founderRole) {
      document.querySelectorAll("[data-td-founder-role]").forEach(function (el) {
        el.textContent = founderRole;
      });
    }

    if (eta) {
      var cleanEta = String(eta).replace(/^\s*(للمحلي\s*:?|توصيل)\s*/i, "").replace(/\s*للمحافظات\s*$/i, "").trim();
      var tb = document.getElementById("tdTbDeliveryText");
      if (tb) tb.textContent = "للمحلي: " + cleanEta;
      var ge = document.getElementById("govEtaLabel");
      if (ge) ge.textContent = "للمحلي: " + cleanEta;
    }

    if (sla) {
      document.querySelectorAll("[data-td-support-sla]").forEach(function (el) {
        el.textContent = sla;
      });
    }

    // Optional UI / nav tab labels (only applied if non-empty)
    var navBtns = document.querySelectorAll("nav.souq-nav .td-stp-nav-btn span:last-child");
    if (navBtns.length >= 5) {
      if (cfg.navHomeLabel) navBtns[0].textContent = cfg.navHomeLabel;
      if (cfg.navCatsLabel) navBtns[1].textContent = cfg.navCatsLabel;
      if (cfg.navFavLabel) navBtns[2].textContent = cfg.navFavLabel;
      if (cfg.navCartLabel) navBtns[3].textContent = cfg.navCartLabel;
      if (cfg.navAccLabel) navBtns[4].textContent = cfg.navAccLabel;
    }
    if (cfg.drawerAboutLabel) {
      var dab = document.querySelector("#tdDrawerAboutBtn span");
      if (dab) dab.textContent = cfg.drawerAboutLabel;
    }

    applyCopyrightAndDates(cfg);
    window.__tdSiteIdentity = cfg;
  }


  function buildCopyrightText(cfg) {
    var mode = (cfg && cfg.copyrightMode) || "range";
    var custom = (cfg && cfg.copyrightCustomText) ? String(cfg.copyrightCustomText).trim() : "";
    if (mode === "custom" && custom) return custom;
    var startY = parseInt((cfg && cfg.copyrightStartYear) || "2026", 10);
    if (isNaN(startY) || startY < 2020 || startY > 2099) startY = 2026;
    var nowY = new Date().getFullYear();
    var yrStr = (mode === "current" || nowY <= startY) ? String(nowY > startY ? nowY : startY) : (startY + "–" + nowY);
    var shortBrand = "TrendAB";
    if (cfg && cfg.brandName) {
      var left = String(cfg.brandName).split("|")[0].trim();
      if (left) shortBrand = left;
    }
    return "© " + yrStr + " " + shortBrand + " · جميع الحقوق محفوظة";
  }

  function applyCopyrightAndDates(cfg) {
    var cpText = buildCopyrightText(cfg);
    document.querySelectorAll("[data-td-copyright]").forEach(function (el) {
      el.textContent = cpText;
    });
    if (cfg && cfg.policyLastUpdated) {
      var dt = String(cfg.policyLastUpdated).trim();
      if (dt) {
        document.querySelectorAll("[data-td-last-updated]").forEach(function (el) {
          el.textContent = "آخر تحديث: " + dt;
        });
      }
    }
    if (cfg && cfg.footerTagline) {
      var ft = document.getElementById("footerTagline");
      if (ft) ft.textContent = String(cfg.footerTagline).trim();
    }
  }

  // 0) Always apply automatic copyright year immediately even offline
  try { applyCopyrightAndDates({}); } catch (e) {}

  // 1) Apply cached identity instantly to minimize flicker
  try {
    var raw = localStorage.getItem(CACHE_KEY);
    if (raw) applyIdentity(JSON.parse(raw));
  } catch (e) {}

  // 2) Fetch live updates from Firebase RTDB in background
  function fetchLive() {
    try {
      var ctrl = (typeof AbortController !== "undefined") ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 3500) : null;
      fetch(ENDPOINT + "?_t=" + Date.now(), { cache: "no-store", signal: ctrl ? ctrl.signal : undefined })
        .then(function (r) { if (timer) clearTimeout(timer); return r && r.ok ? r.json() : null; })
        .then(function (data) {
          if (data && typeof data === "object") {
            try { localStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch (e) {}
            applyIdentity(data);
          }
        })
        .catch(function () { if (timer) clearTimeout(timer); });
    } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", fetchLive);
  } else {
    fetchLive();
  }
})();

/* v482: (1) instant siteIdentity -> AI Worker v69 (0ms), (2) lightweight privacy-clean analytics (views/carts/missed searches) */
(function () {
  'use strict';
  var RTDB = 'https://bushra-online-4f2d7-default-rtdb.firebaseio.com';
})();


/* ==== modules/analytics.js ==== */
/* TrendAB Module: Privacy-clean 3-counter Store Analytics (v493)
   Tracks ONLY: product views (deduped per session), add-to-cart, zero-result searches.
   Zero cookies, zero PII, silent fail-safe, disabled in ?preview=1. */
(function () {
  "use strict";
  var RTDB = 'https://bushra-online-4f2d7-default-rtdb.firebaseio.com';
// --- Privacy-clean 3-counter analytics (no cookies, no PII, silent fail-safe) ---
  var isPreview = /[?&]preview=1/.test(location.search);
  if (isPreview) return;

  function safeKey(s) {
    return String(s || '').trim().toLowerCase()
      .replace(/[.#$\[\]\/\\]/g, '_')
      .replace(/\s+/g, '_')
      .slice(0, 64);
  }
  function inc(path) {
    try {
      if (navigator.onLine === false) return;
      var payload = JSON.stringify({ '.sv': { increment: 1 } });
      fetch(RTDB + path + '.json', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: payload, keepalive: true }).catch(function () {});
    } catch (_) {}
  }
  function incSearch(q) {
    try {
      if (navigator.onLine === false) return;
      var clean = String(q || '').trim().slice(0, 60);
      var k = safeKey(clean);
      if (!k || k.length < 2) return;
      var payload = JSON.stringify({ q: clean, count: { '.sv': { increment: 1 } }, lastAt: Date.now() });
      fetch(RTDB + '/analytics/missedSearches/' + encodeURIComponent(k) + '.json', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: payload, keepalive: true }).catch(function () {});
    } catch (_) {}
  }

  function hookViewsAndCarts() {
    try {
      if (typeof window.openProductModal === 'function' && !window.openProductModal.__tdStatHook) {
        var origOpen = window.openProductModal;
        var wrappedOpen = function (pid) {
          try {
            var id = (pid && typeof pid === 'object') ? pid.id : pid;
            var k = safeKey(id);
            if (k) {
              var sk = 'td_sv_' + k;
              if (!sessionStorage.getItem(sk)) {
                sessionStorage.setItem(sk, '1');
                inc('/analytics/views/' + encodeURIComponent(k));
              }
            }
          } catch (_) {}
          return origOpen.apply(this, arguments);
        };
        wrappedOpen.__tdStatHook = true;
        window.openProductModal = wrappedOpen;
      }
      if (typeof window.addToCart === 'function' && !window.addToCart.__tdStatHook) {
        var origCart = window.addToCart;
        var wrappedCart = function () {
          try {
            var p = window.selectedModalProduct;
            var k = p && safeKey(p.id);
            if (k) inc('/analytics/carts/' + encodeURIComponent(k));
          } catch (_) {}
          return origCart.apply(this, arguments);
        };
        wrappedCart.__tdStatHook = true;
        window.addToCart = wrappedCart;
      }
    } catch (_) {}
  }

  var searchTimer = null;
  var lastMissed = '';
  function bindSearchMiss() {
    ['searchInput', 'tdFullSearchInput'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || el.__tdMissBound) return;
      el.__tdMissBound = true;
      el.addEventListener('input', function () {
        clearTimeout(searchTimer);
        var val = String(el.value || '').trim();
        if (val.length < 2) return;
        searchTimer = setTimeout(function () {
          try {
            var list = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
            if (!list.length) return;
            var q = val.toLowerCase();
            var found = list.some(function (p) {
              if (!p) return false;
              var hay = [p.name, p.brand, p.category, p.subCategory, p.desc].join(' ').toLowerCase();
              return hay.indexOf(q) >= 0;
            });
            if (!found && val.toLowerCase() !== lastMissed) {
              lastMissed = val.toLowerCase();
              incSearch(val);
            }
          } catch (_) {}
        }, 1600);
      }, { passive: true });
    });
  }

  function init() { hookViewsAndCarts(); bindSearchMiss(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  setTimeout(init, 1200);
  setTimeout(init, 3000);
})();


/* ==== modules/checkout-flow.js ==== */
/* TrendAB v557 — Dedicated 2-step Cart -> Checkout Page + International Phone Picker */
(function () {
  var COUNTRIES = [
    // سوريا وتركيا
    { name: "سوريا", code: "+963", flag: "🇸🇾", ph: "09xxxxxxxx" },
    { name: "تركيا", code: "+90", flag: "🇹🇷", ph: "5xxxxxxxxx" },
    // الدول العربية والشرق الأوسط
    { name: "لبنان", code: "+961", flag: "🇱🇧", ph: "7xxxxxxx" },
    { name: "الأردن", code: "+962", flag: "🇯🇴", ph: "79xxxxxxx" },
    { name: "العراق", code: "+964", flag: "🇮🇶", ph: "77xxxxxxxx" },
    { name: "فلسطين", code: "+970", flag: "🇵🇸", ph: "59xxxxxxx" },
    { name: "السعودية", code: "+966", flag: "🇸🇦", ph: "5xxxxxxxx" },
    { name: "الإمارات", code: "+971", flag: "🇦🇪", ph: "5xxxxxxxx" },
    { name: "قطر", code: "+974", flag: "🇶🇦", ph: "5xxxxxxx" },
    { name: "الكويت", code: "+965", flag: "🇰🇼", ph: "5xxxxxxx" },
    { name: "البحرين", code: "+973", flag: "🇧🇭", ph: "3xxxxxxx" },
    { name: "عُمان", code: "+968", flag: "🇴🇲", ph: "9xxxxxxx" },
    { name: "اليمن", code: "+967", flag: "🇾🇪", ph: "7xxxxxxxx" },
    { name: "مصر", code: "+20", flag: "🇪🇬", ph: "10xxxxxxxx" },
    { name: "ليبيا", code: "+218", flag: "🇱🇾", ph: "9xxxxxxxx" },
    { name: "تونس", code: "+216", flag: "🇹🇳", ph: "2xxxxxxx" },
    { name: "الجزائر", code: "+213", flag: "🇩🇿", ph: "5xxxxxxxx" },
    { name: "المغرب", code: "+212", flag: "🇲🇦", ph: "6xxxxxxxx" },
    { name: "السودان", code: "+249", flag: "🇸🇩", ph: "9xxxxxxxx" },
    { name: "موريتانيا", code: "+222", flag: "🇲🇷", ph: "2xxxxxxx" },
    { name: "الصومال", code: "+252", flag: "🇸🇴", ph: "6xxxxxxxx" },
    { name: "جيبوتي", code: "+253", flag: "🇩🇯", ph: "77xxxxxx" },
    { name: "جزر القمر", code: "+269", flag: "🇰🇲", ph: "3xxxxxx" },
    // دول الاتحاد الأوروبي (27 دولة)
    { name: "ألمانيا", code: "+49", flag: "🇩🇪", ph: "15xxxxxxxx" },
    { name: "فرنسا", code: "+33", flag: "🇫🇷", ph: "6xxxxxxxx" },
    { name: "هولندا", code: "+31", flag: "🇳🇱", ph: "6xxxxxxxx" },
    { name: "السويد", code: "+46", flag: "🇸🇪", ph: "7xxxxxxxx" },
    { name: "إيطاليا", code: "+39", flag: "🇮🇹", ph: "3xxxxxxxxx" },
    { name: "إسبانيا", code: "+34", flag: "🇪🇸", ph: "6xxxxxxxx" },
    { name: "بلجيكا", code: "+32", flag: "🇧🇪", ph: "4xxxxxxxx" },
    { name: "النمسا", code: "+43", flag: "🇦🇹", ph: "6xxxxxxxxx" },
    { name: "الدنمارك", code: "+45", flag: "🇩🇰", ph: "2xxxxxxx" },
    { name: "فنلندا", code: "+358", flag: "🇫🇮", ph: "4xxxxxxxx" },
    { name: "أيرلندا", code: "+353", flag: "🇮🇪", ph: "8xxxxxxxx" },
    { name: "البرتغال", code: "+351", flag: "🇵🇹", ph: "9xxxxxxxx" },
    { name: "اليونان", code: "+30", flag: "🇬🇷", ph: "69xxxxxxxx" },
    { name: "بولندا", code: "+48", flag: "🇵🇱", ph: "5xxxxxxxx" },
    { name: "التشيك", code: "+420", flag: "🇨🇿", ph: "6xxxxxxxx" },
    { name: "المجر", code: "+36", flag: "🇭🇺", ph: "20xxxxxxx" },
    { name: "رومانيا", code: "+40", flag: "🇷🇴", ph: "7xxxxxxxx" },
    { name: "بلغاريا", code: "+359", flag: "🇧🇬", ph: "8xxxxxxxx" },
    { name: "كرواتيا", code: "+385", flag: "🇭🇷", ph: "9xxxxxxxx" },
    { name: "سلوفاكيا", code: "+421", flag: "🇸🇰", ph: "9xxxxxxxx" },
    { name: "سلوفينيا", code: "+386", flag: "🇸🇮", ph: "3xxxxxxx" },
    { name: "إستونيا", code: "+372", flag: "🇪🇪", ph: "5xxxxxxx" },
    { name: "لاتفيا", code: "+371", flag: "🇱🇻", ph: "2xxxxxxx" },
    { name: "ليتوانيا", code: "+370", flag: "🇱🇹", ph: "6xxxxxxx" },
    { name: "لوكسمبورغ", code: "+352", flag: "🇱🇺", ph: "6xxxxxxxx" },
    { name: "مالطا", code: "+356", flag: "🇲🇹", ph: "9xxxxxxx" },
    { name: "قبرص", code: "+357", flag: "🇨🇾", ph: "9xxxxxxx" }
  ];
  var selectedCountry = COUNTRIES[0];
  var checkoutOpen = false;
  var pushedState = false;

  function getCartCountAndTotals() {
    var cart = (typeof state !== "undefined" && state && Array.isArray(state.cart)) ? state.cart : [];
    var sel = cart.filter(function (x) { return x && x.selected !== false; });
    var active = sel.length ? sel : cart;
    var hasG = false, hasL = false, qty = 0;
    active.forEach(function (it) {
      qty += Math.max(1, Number(it.qty || 1));
      var g = (typeof tdIsGlobalCartItem === "function") ? tdIsGlobalCartItem(it) : ("global" === it.origin || !!it.isGlobal || !!it.imported);
      if (g) hasG = true; else hasL = true;
    });
    var totEl = document.getElementById("cartTotalPrimary");
    var totalTxt = totEl ? String(totEl.textContent || "0 ل.س").trim() : "0 ل.س";
    return { count: cart.length, activeQty: qty, hasG: hasG, hasL: hasL, totalTxt: totalTxt };
  }

  function syncUI() {
    var info = getCartCountAndTotals();
    document.body.classList.toggle("td-cart-has-items", info.count > 0);
    syncCartMetaBar();
    if (info.count === 0 && checkoutOpen) {
      setCheckoutOpen(false, true);
    }

    var pTot = document.getElementById("tdCartProceedTotal");
    var pBtn = document.getElementById("tdCartProceedBtn");
    if (pTot) pTot.textContent = info.totalTxt;
    if (pBtn) pBtn.textContent = "إتمام الطلب" + (info.activeQty ? (" (" + info.activeQty + ")") : "");

    var coProd = document.getElementById("tdCoProdTotal");
    var coGrand = document.getElementById("tdCoGrandTotal");
    var coShip = document.getElementById("tdCoShipBadge");
    if (coProd) coProd.textContent = info.totalTxt;
    if (coGrand) coGrand.textContent = info.totalTxt;
    if (coShip) {
      if (info.hasG && !info.hasL) {
        coShip.textContent = "طلب عالمي: يُشترى بالطلب من المصدر الخارجي (بدون إرجاع أو استبدال بعد التثبيت). الشحن الداخلي غير مجاني ويُثبّت معك بدقة قبل التأكيد.";
      } else if (info.hasG && info.hasL) {
        coShip.textContent = "محلي (3–5 أيام عمل) + عالمي (بالطلب من المصدر الخارجي). الشحن الداخلي غير مجاني ويُثبّت معك بدقة قبل التأكيد.";
      } else {
        coShip.textContent = "طلب محلي (3–5 أيام عمل للمحافظات). الشحن الداخلي غير مجاني: يبدأ عادةً من 150–180 ل.س للطرود الصغيرة عند الاستلام من المكتب، ونثبّته معك بدقة قبل التأكيد.";
      }
    }

    var subBtn = document.getElementById("submitWhatsappOrderBtn");
    if (subBtn) {
      var span = subBtn.querySelector("span");
      if (span) {
        span.textContent = (info.count > 0 && info.totalTxt && info.totalTxt !== "0 ل.س")
          ? ("تأكيد الطلب • " + info.totalTxt)
          : "تأكيد الطلب";
      }
    }

    var scOpt = document.getElementById("tdCoPayShamCash");
    if (scOpt) {
      scOpt.style.display = (info.hasG && !info.hasL) ? "flex" : "none";
    }
  }

  function setCheckoutOpen(open, skipHistory) {
    checkoutOpen = !!open;
    document.body.classList.toggle("td-co-open", checkoutOpen);
    if (checkoutOpen) {
      mountCartSelectAllBar();
    syncCartMetaBar();
    syncUI();
      try { window.scrollTo({ top: 0, behavior: "auto" }); } catch (_) {}
      if (!skipHistory && !pushedState) {
        try { history.pushState({ tdCheckout: 1 }, ""); pushedState = true; } catch (_) {}
      }
    } else {
      if (!skipHistory && pushedState) {
        pushedState = false;
      }
      try { window.scrollTo({ top: 0, behavior: "auto" }); } catch (_) {}
    }
  }

  var _tdNetCache = { ok: null, ts: 0, inflight: null };
  var NET_PING_URL = "https://bushra-online-4f2d7-default-rtdb.firebaseio.com/store_version.json";
  var OFFLINE_MSG = "لا يوجد اتصال بالإنترنت — تحقق من اتصالك بالشبكة لإتمام الطلب والدفع.";

  function tdToastOffline(msg) {
    if (typeof window.showToast === "function") {
      window.showToast(msg || OFFLINE_MSG);
    }
  }

  function ensureTurnstileOfflineBox() {
    return null; /* v663: بلوك «لا يوجد اتصال» انشال نهائياً */
    var wrap = document.getElementById("tdTurnstileWrap");
    if (!wrap || !wrap.parentNode) return null;
    var box = document.getElementById("tdTurnstileOfflineBox");
    if (!box) {
      box = document.createElement("div");
      box.id = "tdTurnstileOfflineBox";
      box.className = "td-ts-offline hidden";
      box.innerHTML =
        '<div class="td-ts-off-msg">لا يوجد اتصال بالإنترنت — تحقق من اتصالك بالشبكة لإتمام التحقق والطلب.</div>' +
        '<button type="button" id="tdTurnstileRetryBtn" class="td-ts-off-btn">إعادة المحاولة</button>';
      wrap.parentNode.insertBefore(box, wrap.nextSibling);
      var rBtn = box.querySelector("#tdTurnstileRetryBtn");
      if (rBtn) {
        rBtn.addEventListener("click", function () {
          rBtn.disabled = true;
          rBtn.textContent = "جاري الفحص...";
          window.tdCheckRealOnline(true).then(function (ok) {
            rBtn.disabled = false;
            rBtn.textContent = "إعادة المحاولة";
            if (ok) {
              tdSyncTurnstileOfflineUI(true);
              if (typeof window.tdRenderTurnstile === "function") {
                try { window.tdRenderTurnstile(); } catch (_) {}
              }
            } else {
              tdToastOffline(OFFLINE_MSG);
            }
          });
        });
      }
    }
    return box;
  }

  function tdSyncTurnstileOfflineUI(isOnline) {
    var wrap = document.getElementById("tdTurnstileWrap");
    if (wrap) wrap.classList.remove("td-ts-hidden");
    var box = document.getElementById("tdTurnstileOfflineBox");
    if (box && box.parentNode) box.parentNode.removeChild(box);
  }
  window.tdSyncTurnstileOfflineUI = tdSyncTurnstileOfflineUI;

  window.tdCheckRealOnline = function (force) {
    /* v663: navigator.onLine إشارة فقط */
    var now = Date.now();
    if (!force && _tdNetCache.ok !== null && (now - _tdNetCache.ts) < 5000) {
      return Promise.resolve(_tdNetCache.ok);
    }
    if (_tdNetCache.inflight) return _tdNetCache.inflight;
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 2500) : null;
    _tdNetCache.inflight = fetch(NET_PING_URL + "?t=" + now, {
      method: "GET",
      cache: "no-store",
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      if (timer) clearTimeout(timer);
      var ok = !!(res && res.ok);
      _tdNetCache.ok = ok;
      _tdNetCache.ts = Date.now();
      _tdNetCache.inflight = null;
      tdSyncTurnstileOfflineUI(ok);
      return ok;
    }).catch(function () {
      if (timer) clearTimeout(timer);
      _tdNetCache.ok = false;
      _tdNetCache.ts = Date.now();
      _tdNetCache.inflight = null;
      tdSyncTurnstileOfflineUI(true);
      var tries = (_tdNetCache.tries || 0) + 1;
      _tdNetCache.tries = tries;
      if (tries <= 3) {
        return new Promise(function (resolve) {
          setTimeout(function () { resolve(window.tdCheckRealOnline(true)); }, [0, 400, 900, 1600][tries] || 1600);
        });
      }
      _tdNetCache.tries = 0;
      return true;
    });
    return _tdNetCache.inflight;
  };

  window.addEventListener("offline", function () {
    _tdNetCache.ok = false;
    _tdNetCache.ts = Date.now();
    tdSyncTurnstileOfflineUI(false);
  });
  window.addEventListener("online", function () {
    _tdNetCache.ok = null;
    _tdNetCache.ts = 0;
    window.tdCheckRealOnline(true).then(function (ok) {
      if (ok && typeof window.tdRenderTurnstile === "function") {
        try { window.tdRenderTurnstile(); } catch (_) {}
      }
    });
  });

  function wrapTurnstileRender() {
    if (typeof window.tdRenderTurnstile !== "function" || window.__tdTurnstileGuarded) return;
    window.__tdTurnstileGuarded = true;
    var origRender = window.tdRenderTurnstile;
    window.tdRenderTurnstile = function () {
      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        tdSyncTurnstileOfflineUI(false);
        return;
      }
      if (_tdNetCache.ok === false && (Date.now() - _tdNetCache.ts) < 5000) {
        tdSyncTurnstileOfflineUI(false);
        return;
      }
      var res = origRender.apply(this, arguments);
      window.tdCheckRealOnline(false).then(function (ok) {
        tdSyncTurnstileOfflineUI(ok);
      });
      return res;
    };
  }
  wrapTurnstileRender();
  document.addEventListener("DOMContentLoaded", function () {
    wrapTurnstileRender();
    ensureTurnstileOfflineBox();
    var tabCart = document.getElementById("tab-cart");
    if (tabCart && tabCart.classList.contains("active")) {
      window.tdCheckRealOnline(false);
    }
  });

  function tdRequireOnline() { return true; /* v663: بلا قفل */ }

  window.tdOpenCheckoutPage = function () {
    if (!tdRequireOnline()) return;
    var info = getCartCountAndTotals();
    if (!info.count) return;
    window.tdCheckRealOnline(true).then(function (ok) {
      // Never block opening checkout on slow/flaky network ping — proceed and verify silently
      setCheckoutOpen(true, false);
      if (typeof window.tdRenderTurnstile === "function") {
        try { window.tdRenderTurnstile(); } catch (_) {}
      }
    });
  };
  window.tdCloseCheckoutPage = function () {
    setCheckoutOpen(false, false);
  };

  function updateCountryChip() {
    var chip = document.getElementById("tdPhoneCodeChip");
    var toggle = document.getElementById("tdNonSyrianBtn");
    var inp = document.getElementById("custPhone");
    if (chip) chip.textContent = selectedCountry.flag + " " + selectedCountry.code + " ▾";
    if (toggle) {
      toggle.textContent = (selectedCountry.code === "+963") ? "رقمي غير سوري" : "رجوع لرقم سوري (+963)";
    }
    if (inp) inp.placeholder = selectedCountry.ph || "أدخل رقمك";
  }

  function renderCountryList(q) {
    var list = document.getElementById("tdCsList");
    if (!list) return;
    var term = String(q || "").trim().toLowerCase();
    var items = COUNTRIES.filter(function (c) {
      return !term || c.name.indexOf(term) !== -1 || c.code.indexOf(term) !== -1;
    });
    list.innerHTML = items.map(function (c) {
      var act = c.code === selectedCountry.code && c.name === selectedCountry.name ? " is-active" : "";
      return '<button type="button" class="td-cs-item' + act + '" data-cc="' + c.code + '" data-cn="' + c.name + '">' +
        '<span>' + c.flag + " " + c.name + '</span>' +
        '<span dir="ltr" style="font-weight:900;opacity:.85;">' + c.code + '</span>' +
      '</button>';
    }).join("");
    list.querySelectorAll(".td-cs-item").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cc = btn.getAttribute("data-cc");
        var cn = btn.getAttribute("data-cn");
        var found = COUNTRIES.find(function (x) { return x.code === cc && x.name === cn; });
        if (found) selectedCountry = found;
        updateCountryChip();
        closeCountrySheet();
        var ph = document.getElementById("custPhone");
        if (ph) ph.focus();
      });
    });
  }

  function openCountrySheet() {
    var sh = document.getElementById("tdCountrySheet");
    if (!sh) return;
    renderCountryList("");
    var sInp = document.getElementById("tdCsSearch");
    if (sInp) sInp.value = "";
    sh.classList.add("td-open");
  }
  function closeCountrySheet() {
    var sh = document.getElementById("tdCountrySheet");
    if (sh) sh.classList.remove("td-open");
  }


  function mountCartSelectAllBar() {
    var cartItems = document.getElementById("cartItemsContainer");
    if (!cartItems || document.getElementById("tdCartTopMetaBar")) return;
    var bar = document.createElement("div");
    bar.id = "tdCartTopMetaBar";
    bar.style.cssText = "display:none;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;padding:6px 10px;border-radius:12px;background:rgba(15,118,110,0.06);border:1px solid rgba(15,118,110,0.16);";
    bar.innerHTML =
      '<button type="button" id="tdCartSelectAllBtn" style="border:0;background:transparent;color:#0f766e;font-size:11.5px;font-weight:800;cursor:pointer;padding:2px 0;">إلغاء تحديد الكل</button>' +
      '<span id="tdCartOriginChip" style="font-size:10.5px;font-weight:800;color:#475579;"></span>';
    cartItems.parentNode.insertBefore(bar, cartItems);

    document.getElementById("tdCartSelectAllBtn").addEventListener("click", function () {
      var cart = (typeof state !== "undefined" && state && Array.isArray(state.cart)) ? state.cart : [];
      if (!cart.length) return;
      var allSelected = cart.every(function (x) { return x && x.selected !== false; });
      cart.forEach(function (x) { if (x) x.selected = !allSelected; });
      if (typeof saveState === "function") try { saveState(); } catch (_) {}
      if (typeof renderCart === "function") try { renderCart(); } catch (_) {}
      syncCartMetaBar();
    });
  }

  function syncCartMetaBar() {
    var bar = document.getElementById("tdCartTopMetaBar");
    if (!bar) return;
    var cart = (typeof state !== "undefined" && state && Array.isArray(state.cart)) ? state.cart : [];
    var isCo = document.body.classList.contains("td-co-open");
    if (!cart.length || isCo) {
      bar.style.display = "none";
      return;
    }
    bar.style.display = "flex";
    var allSel = cart.every(function (x) { return x && x.selected !== false; });
    var btn = document.getElementById("tdCartSelectAllBtn");
    if (btn) btn.textContent = allSel ? "إلغاء تحديد الكل" : "تحديد الكل (" + cart.length + ")";
    var chip = document.getElementById("tdCartOriginChip");
    if (chip) {
      var info = getCartCountAndTotals();
      if (info.hasG && info.hasL) chip.textContent = "محلي + عالمي بالسلة";
      else if (info.hasG) chip.textContent = "منتجات عالمية (بالطلب من المصدر الخارجي)";
      else chip.textContent = "منتجات محلية (3–5 أيام عمل)";
    }
  }

  function mountCheckoutEnhancements() {
    var tabCart = document.getElementById("tab-cart");
    var card = document.getElementById("checkoutCard");
    if (!tabCart || !card || document.getElementById("tdCoHeader")) return;

    // 1. Dedicated Checkout sticky header
    var header = document.createElement("div");
    header.id = "tdCoHeader";
    header.innerHTML =
      '<button id="tdCoBackBtn" type="button" aria-label="العودة للسلة">→</button>' +
      '<div id="tdCoTitle">إتمام الطلب</div>' +
      '<div style="width:38px;"></div>';
    tabCart.insertBefore(header, tabCart.firstChild);
    document.getElementById("tdCoBackBtn").addEventListener("click", function () {
      window.tdCloseCheckoutPage();
    });

    // 2. Cart Step 1 sticky bottom Proceed bar
    var cartItems = document.getElementById("cartItemsContainer");
    if (cartItems) {
      var bar = document.createElement("div");
      bar.id = "tdCartProceedBar";
      bar.innerHTML =
        '<div style="display:flex;flex-direction:column;line-height:1.25;">' +
          '<span style="font-size:10.5px;opacity:.7;font-weight:700;">الإجمالي</span>' +
          '<span id="tdCartProceedTotal" style="font-size:15px;font-weight:900;color:#0f766e;">0 ل.س</span>' +
        '</div>' +
        '<button id="tdCartProceedBtn" type="button">إتمام الطلب</button>';
      cartItems.parentNode.insertBefore(bar, cartItems.nextSibling);
      document.getElementById("tdCartProceedBtn").addEventListener("click", function () {
        window.tdOpenCheckoutPage();
      });
    }

    // 3. International Phone Country Picker around #custPhone
    var phoneInput = document.getElementById("custPhone");
    if (phoneInput && !document.getElementById("tdPhoneCodeChip")) {
      var wrap = document.createElement("div");
      wrap.className = "td-ph-wrap";
      phoneInput.parentNode.insertBefore(wrap, phoneInput);
      var chip = document.createElement("button");
      chip.id = "tdPhoneCodeChip";
      chip.type = "button";
      chip.addEventListener("click", openCountrySheet);
      wrap.appendChild(chip);
      wrap.appendChild(phoneInput);

      var toggle = document.createElement("button");
      toggle.id = "tdNonSyrianBtn";
      toggle.type = "button";
      toggle.addEventListener("click", function () {
        if (selectedCountry.code === "+963") {
          openCountrySheet();
        } else {
          selectedCountry = COUNTRIES[0];
          updateCountryChip();
        }
      });
      wrap.parentNode.appendChild(toggle);
      updateCountryChip();

      // Sheet modal
      var sh = document.createElement("div");
      sh.id = "tdCountrySheet";
      sh.innerHTML =
        '<div class="td-cs-panel">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;">' +
            '<strong style="font-size:15px;font-weight:900;">اختر رمز الدولة</strong>' +
            '<button id="tdCsClose" type="button" style="border:0;background:transparent;font-size:20px;cursor:pointer;color:inherit;">✕</button>' +
          '</div>' +
          '<input id="tdCsSearch" type="search" placeholder="ابحث باسم الدولة أو الرمز (مثال: تركيا أو 90)" style="width:100%;padding:10px 12px;border-radius:12px;border:1px solid rgba(15,23,42,.18);font-size:13px;background:transparent;color:inherit;" />' +
          '<div id="tdCsList" class="td-cs-list"></div>' +
          '<div style="display:flex;gap:6px;align-items:center;padding-top:6px;border-top:1px solid rgba(15,23,42,.1);">' +
            '<input id="tdCsCustomCode" type="tel" dir="ltr" placeholder="رمز آخر مثل +33" style="flex:1;padding:9px 10px;border-radius:11px;border:1px solid rgba(15,23,42,.16);font-size:12.5px;background:transparent;color:inherit;" />' +
            '<button id="tdCsCustomApply" type="button" style="padding:9px 14px;border:0;border-radius:11px;background:#0f766e;color:#fff;font-size:12px;font-weight:800;cursor:pointer;">تطبيق</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(sh);
      sh.addEventListener("click", function (ev) { if (ev.target === sh) closeCountrySheet(); });
      document.getElementById("tdCsClose").addEventListener("click", closeCountrySheet);
      document.getElementById("tdCsSearch").addEventListener("input", function (ev) {
        renderCountryList(ev.target.value);
      });
      document.getElementById("tdCsCustomApply").addEventListener("click", function () {
        var raw = String(document.getElementById("tdCsCustomCode").value || "").replace(/\D/g, "");
        if (!raw || raw.length > 4) return;
        selectedCountry = { name: "دولي", code: "+" + raw, flag: "", ph: "أدخل رقمك الدولي" };
        updateCountryChip();
        closeCountrySheet();
      });
    }

    // 4. Clean Order Summary Card inside Checkout (above terms)
    var termsWrap = document.getElementById("tdCartTermsWrap");
    if (termsWrap && !document.getElementById("tdCoSummaryCard")) {
      var payBox = document.createElement("div");
      payBox.id = "tdCoPayMethods";
      var shamCashSvg =
        '<span style="width:38px;height:38px;border-radius:10px;background:#ffffff;border:1px solid rgba(15,23,42,0.1);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;overflow:hidden;box-shadow:0 2px 6px rgba(15,23,42,0.06);">' +
          '<img src="./img/shamcash-logo.jpg" alt="شام كاش" style="width:32px;height:32px;object-fit:contain;" />' +
        '</span>';
      var directSvg =
        '<span style="width:36px;height:36px;border-radius:10px;background:rgba(15,118,110,0.12);border:1px solid rgba(15,118,110,0.22);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0f766e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
            '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>' +
            '<path d="m9 12 2 2 4-4"/>' +
          '</svg>' +
        '</span>';
      payBox.innerHTML =
        '<div style="font-size:12.5px;font-weight:900;margin-bottom:2px;">طريقة إتمام الطلب</div>' +
        '<button type="button" id="tdCoPayDirect" class="td-co-pay-opt is-selected">' +
          '<span class="td-co-pay-dot">✓</span>' +
          '<span style="flex:1;line-height:1.45;">' +
            '<strong style="display:block;font-size:12.5px;">تثبيت الطلب والتنسيق المباشر</strong>' +
            '<span style="font-size:11px;opacity:.75;">يتواصل معك فريق المتجر لتأكيد المقاس واللون والدفع والتوصيل.</span>' +
          '</span>' +
          directSvg +
        '</button>' +
        '<button type="button" id="tdCoPayShamCash" class="td-co-pay-opt" style="display:none;">' +
          '<span class="td-co-pay-dot"></span>' +
          '<span style="flex:1;line-height:1.45;">' +
            '<strong style="display:block;font-size:12.5px;">شام كاش (تحويل من المحفظة)</strong>' +
            '<span style="font-size:11px;opacity:.75;">للمنتجات العالمية — تُفتح لك صفحة التحويل الفوري وتأكيد الإشعار.</span>' +
          '</span>' +
          shamCashSvg +
        '</button>';
      termsWrap.parentNode.insertBefore(payBox, termsWrap);
      document.getElementById("tdCoPayShamCash").addEventListener("click", function () {
        if (!tdRequireOnline()) return;
        var scBtn = document.getElementById("tdOpenShamCashPageBtn");
        if (scBtn) scBtn.click();
      });

      var sum = document.createElement("div");
      sum.id = "tdCoSummaryCard";
      sum.innerHTML =
        '<div style="font-size:13px;font-weight:900;margin-bottom:5px;">ملخص الطلب</div>' +
        '<div class="td-co-sum-row"><span>مجموع المنتجات</span><strong id="tdCoProdTotal">0 ل.س</strong></div>' +
        '<div class="td-co-sum-row"><span>الشحن الداخلي</span><strong style="color:#0f766e;">يُثبّت قبل التأكيد</strong></div>' +
        '<div class="td-co-sum-row td-co-sum-total"><span>الإجمالي</span><span id="tdCoGrandTotal" style="color:#0f766e;">0 ل.س</span></div>' +
        '<div id="tdCoShipBadge"></div>';
      termsWrap.parentNode.insertBefore(sum, payBox);
    }

    // 5. Prepend selected non-Syrian country code cleanly right before submitOrder reads #custPhone
    var subBtn = document.getElementById("submitWhatsappOrderBtn");
    if (subBtn) {
      subBtn.addEventListener("click", function (ev) {
        if (!tdRequireOnline()) { ev.preventDefault(); ev.stopPropagation(); return; }
        var inp = document.getElementById("custPhone");
        if (!inp || selectedCountry.code === "+963") return;
        var val = String(inp.value || "").trim();
        var digits = val.replace(/\D/g, "");
        var ccDigits = selectedCountry.code.replace(/\D/g, "");
        if (digits && val.charAt(0) !== "+" && digits.indexOf("00") !== 0 && digits.indexOf(ccDigits) !== 0) {
          inp.value = "+" + ccDigits + digits.replace(/^0+/, "");
        }
      }, true);
    }

    // 6. Observe #cartTotalPrimary to keep sticky buttons & summary live
    var totEl = document.getElementById("cartTotalPrimary");
    if (totEl && window.MutationObserver) {
      new MutationObserver(syncUI).observe(totEl, { childList: true, characterData: true, subtree: true });
    }
    var ci = document.getElementById("cartItemsContainer");
    if (ci && window.MutationObserver) {
      new MutationObserver(syncUI).observe(ci, { childList: true, subtree: false });
    }

    // 7. Handle browser/Android back button from Checkout page
    window.addEventListener("popstate", function () {
      if (checkoutOpen) {
        pushedState = false;
        setCheckoutOpen(false, true);
      }
    });

    // 8. Exit checkout mode when leaving cart tab
    document.querySelectorAll(".nav-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        if (b.dataset.tab !== "cart" && checkoutOpen) setCheckoutOpen(false, true);
      });
    });

    syncUI();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountCheckoutEnhancements);
  } else {
    mountCheckoutEnhancements();
  }
})();


/* ==== modules/orders-track.js ==== */
/* TrendAB v557 — Tasawok-style Order Tracking, Cancel-only-while-Pending, Stale Test Cleanup */
(function () {
  var CLOUD_URL = "https://bushra-online-4f2d7-default-rtdb.firebaseio.com";
  var LS_KEY = "trendab_my_orders_v1";
  var STEPS = [
    "تم تقديم الطلب",
    "تم تأكيد الطلب",
    "قيد التجهيز",
    "في الطريق",
    "تم التسليم"
  ];

  function loadOrders() {
    try {
      var arr = JSON.parse(localStorage.getItem(LS_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (_) { return []; }
  }
  function saveOrders(arr) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(arr)); } catch (_) {}
  }

  function statusStage(st) {
    var s = String(st || "");
    if (/ملغي|مرفوض|إلغاء|الغاء|cancel/i.test(s)) return -1;
    if (/تم التسليم|تسليم|سُلّم|تم التوصيل|مكتمل|delivered/i.test(s)) return 4;
    if (/مندوب|شحن|طريق|shipped|way/i.test(s)) return 3;
    if (/تجهيز|تحضير|معالجة|preparing/i.test(s)) return 2;
    if (/تم التأكيد|مؤكد|تأكيد|confirmed/i.test(s)) return 1;
    return 0;
  }

  function canCustomerCancel(st) {
    // STRICT: customer may ONLY cancel while order is still pending review (stage 0)
    return statusStage(st) === 0;
  }

  function pillClass(stage) {
    if (stage === -1) return "is-cancel";
    if (stage === 4) return "is-done";
    if (stage >= 1) return "is-active";
    return "is-pending";
  }

  function esc(v) {
    return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function resolveProd(it) {
    var pid = String((it && (it.productId || it.id)) || "");
    var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    if (!pid) return null;
    return prods.find(function (p) { return p && String(p.id) === pid; }) || null;
  }

  function resolveItemImg(it, prod) {
    if (it && it.image) return String(it.image);
    if (prod && prod.image) return String(prod.image);
    if (prod && Array.isArray(prod.images) && prod.images[0]) return String(prod.images[0]);
    return "icon-192.png";
  }

  function formatLineSyp(it, prod) {
    var qty = Math.max(1, Number((it && it.qty) || 1));
    var unitUsd = Number((it && it.priceUsd) || (prod && prod.priceUsd) || 0);
    if (unitUsd <= 0) return "";
    var isGlob = (typeof tdIsGlobalProd === "function" && prod) ? tdIsGlobalProd(prod) : ("global" === (it && it.origin) || !!(it && it.isGlobal) || !!(prod && (prod.origin === "global" || prod.isGlobal)));
    /* v661 — الرقم المخزَّن مع الطلب يُطبع حرفياً؛ ولا إعادة حساب */
    var v = 0;
    if (it && Number(it.lineSyp) > 0) v = Math.round(Number(it.lineSyp));
    else if (it && Number(it.unitSyp) > 0) v = Math.round(Number(it.unitSyp)) * qty;
    else {
      var rate = (typeof tdResolveRate === "function") ? tdResolveRate(isGlob) : (isGlob ? 155 : 156);
      var unit = (typeof tdRoundSyp === "function") ? tdRoundSyp(unitUsd * rate) : Math.round(unitUsd * rate);
      v = unit * qty;
    }
    return v.toLocaleString("en-US") + " ل.س";
  }

  function showNiceToast(msg) {
    if (typeof window.showToast === "function") {
      window.showToast(msg);
      return;
    }
    var t = document.createElement("div");
    t.textContent = msg;
    t.style.cssText = "position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:9999;background:#0f172a;color:#fff;padding:10px 16px;border-radius:14px;font-size:12.5px;font-weight:800;box-shadow:0 12px 30px rgba(0,0,0,0.3);";
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2800);
  }


  function tdAskConfirm(title, message, okLabel, cancelLabel, isDanger) {
    return new Promise(function (resolve) {
      var prev = document.getElementById("tdInAppConfirm");
      if (prev) prev.remove();
      var dark = document.documentElement.classList.contains("dark") || document.documentElement.getAttribute("data-theme") === "dark";
      var overlay = document.createElement("div");
      overlay.id = "tdInAppConfirm";
      overlay.style.cssText = "position:fixed;inset:0;z-index:999999;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(12,10,9,0.62);backdrop-filter:blur(2px);";
      var cardBg = dark ? "#161e29" : "#ffffff";
      var txtCol = dark ? "#f8fafc" : "#0f172a";
      var subCol = dark ? "#cbd5e1" : "#475579";
      var okBg = isDanger ? "#e11d48" : "#0f766e";
      overlay.innerHTML =
        '<div style="width:100%;max-width:340px;background:' + cardBg + ';color:' + txtCol + ';border-radius:20px;padding:18px 16px;border:1px solid rgba(148,163,184,0.22);box-shadow:0 18px 40px rgba(0,0,0,0.4);text-align:center;">' +
          '<div style="font-size:15.5px;font-weight:900;margin-bottom:6px;">' + esc(title) + '</div>' +
          '<div style="font-size:12.5px;line-height:1.6;color:' + subCol + ';margin-bottom:16px;">' + esc(message) + '</div>' +
          '<div style="display:flex;gap:8px;">' +
            '<button type="button" id="tdCfCancel" style="flex:1;padding:10px 12px;border-radius:12px;border:1px solid rgba(148,163,184,0.35);background:transparent;color:' + txtCol + ';font-size:12.5px;font-weight:800;cursor:pointer;">' + esc(cancelLabel || "رجوع") + '</button>' +
            '<button type="button" id="tdCfOk" style="flex:1;padding:10px 12px;border-radius:12px;border:0;background:' + okBg + ';color:#fff;font-size:12.5px;font-weight:900;cursor:pointer;">' + esc(okLabel || "تأكيد") + '</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(overlay);
      function done(val) { overlay.remove(); resolve(val); }
      overlay.addEventListener("click", function (ev) { if (ev.target === overlay) done(false); });
      document.getElementById("tdCfCancel").addEventListener("click", function () { done(false); });
      document.getElementById("tdCfOk").addEventListener("click", function () { done(true); });
    });
  }

  window.tdCancelCustomerOrder = async function (orderId) {
    var list = loadOrders();
    var ord = list.find(function (x) { return x && String(x.id) === String(orderId); });
    if (!ord) return;
    if (!canCustomerCancel(ord.status)) {
      showNiceToast("لا يمكن إلغاء الطلب بعد تأكيده أو بدء تجهيزه من المتجر.");
      return;
    }
    var ok = await tdAskConfirm("إلغاء الطلب", "هل أنت متأكد من إلغاء الطلب " + ord.id + "؟", "نعم، إلغاء الطلب", "تراجع", true);
    if (!ok) return;

    // الإلغاء يمر عبر العامل: يتحقق من صاحب الطلب ويكتب الحالة على السيرفر
    var apiBase = (typeof window.TD_API_BASE === "string" && window.TD_API_BASE) ? window.TD_API_BASE : "https://trendab-ai.trendab-store.workers.dev";
    var phoneSrc = String(ord.phone || "");
    if (!phoneSrc) {
      try {
        var pf = JSON.parse(localStorage.getItem("trendab_profile_v1") || "{}");
        phoneSrc = String((pf && pf.phone) || "");
      } catch (_) {}
    }
    var last4 = phoneSrc.replace(/\D/g, "").slice(-4);
    var idTok = "";
    try {
      if (typeof window.tdGetGoogleIdToken === "function") idTok = (await window.tdGetGoogleIdToken()) || "";
      if (!idTok && window.__tdLastIdTok) idTok = String(window.__tdLastIdTok);
    } catch (_) {}
    var cancelOk = false;
    var cancelErr = "";
    try {
      var cRes = await fetch(apiBase + "/api/order-status", {
        method: "POST",
        headers: Object.assign({ "Content-Type": "application/json" }, idTok ? { "Authorization": "Bearer " + idTok } : {}),
        body: JSON.stringify({ action: "cancel", id: ord.id, phoneLast4: last4 })
      });
      var cJson = null;
      try { cJson = await cRes.json(); } catch (_) {}
      if (cRes.ok && cJson && cJson.ok) cancelOk = true;
      else cancelErr = (cJson && cJson.error) ? String(cJson.error) : ("HTTP " + cRes.status);
    } catch (e) { cancelErr = "network"; }

    if (!cancelOk) {
      if (cancelErr === "too_late_to_cancel") {
        showNiceToast("الطلب صار قيد التجهيز عند المتجر، ما عاد ينلغي من هنا. تواصل معنا.");
      } else if (cancelErr === "verification_failed" || cancelErr === "phone_verification_required") {
        showNiceToast("ما قدرنا نتحقق من صاحب الطلب. تواصل مع المتجر على واتساب.");
      } else {
        showNiceToast("تعذر إلغاء الطلب (" + cancelErr + "). تحقق من اتصالك وأعد المحاولة.");
      }
      window.renderMyAccountOrders();
      return;
    }

    ord.status = "ملغي";
    ord.cancelledByCustomer = true;
    ord.cancelledAt = Date.now();
    saveOrders(list);
    try { if (typeof window.tdPlayOrderTone === "function") window.tdPlayOrderTone(); } catch (_) {}

    showNiceToast("تم إلغاء طلبك " + ord.id + " بنجاح.");
    window.renderMyAccountOrders();
  };

  window.tdDeleteOrderFromHistory = function (orderId) {
    var list = loadOrders().filter(function (x) { return x && String(x.id) !== String(orderId); });
    saveOrders(list);
    showNiceToast("تم حذف الطلب من السجل.");
    window.renderMyAccountOrders();
  };

  window.tdClearCancelledOrOldOrders = async function () {
    var list = loadOrders();
    var kept = list.filter(function (x) {
      var st = statusStage(x && x.status);
      return st >= 0 && st < 4;
    });
    if (kept.length === list.length) {
      var ok = await tdAskConfirm("مسح السجل", "هل تريد مسح جميع الطلبات المحفوظة على هذا الجهاز؟", "نعم، مسح الكل", "تراجع", true);
      if (!ok) return;
      saveOrders([]);
      showNiceToast("تم مسح سجل الطلبات المحلي.");
    } else {
      saveOrders(kept);
      showNiceToast("تم مسح الطلبات الملغاة والمكتملة من السجل.");
    }
    window.renderMyAccountOrders();
  };

  // Save rich item snapshot (image, color, priceUsd, origin) on every new order
  var _origHooked = false;
  function hookSubmitForRichHistory() {
    if (_origHooked || typeof window.submitOrder !== "function") return;
    _origHooked = true;
    var orig = window.submitOrder;
    window.submitOrder = function () {
      var snap = [];
      try {
        var cart = (window.state && Array.isArray(window.state.cart)) ? window.state.cart : [];
        snap = cart.filter(function (c) { return c && c.selected !== false; }).map(function (c) {
          var p = resolveProd(c);
          return {
            id: c.productId || c.id,
            productId: c.productId || c.id,
            name: c.name,
            size: c.size || "",
            color: c.color || "",
            qty: c.qty || 1,
            priceUsd: c.priceUsd || (p && p.priceUsd) || 0,
            image: c.image || (p && p.image) || "",
            origin: c.origin || (p && p.origin) || "local",
            unitSyp: (typeof window.tdSypUnit === "function") ? window.tdSypUnit(c) : 0,
            lineSyp: (typeof window.tdSypLine === "function") ? window.tdSypLine(c) : 0
          };
        });
      } catch (_) {}
      var res = orig.apply(this, arguments);
      setTimeout(function () {
        try {
          if (!snap.length) return;
          var list = loadOrders();
          if (list.length && list[0]) {
            list[0].items = snap;
            var _st = 0;
            snap.forEach(function (x) { _st += Number(x.lineSyp || 0); });
            if (_st > 0) { list[0].totalSyp = _st; list[0].priceLock = "v661"; }
            saveOrders(list);
          }
        } catch (_) {}
      }, 80);
      return res;
    };
  }

  // Upgrade window.renderMyAccountOrders to Tasawok-style cards
  window.renderMyAccountOrders = function () {
    var box = document.getElementById("myAccOrdersList");
    if (!box) return;
    var raw = loadOrders();
    var seen = {};
    var orders = raw.filter(function (o) {
      if (!o || !o.id || seen[o.id]) return false;
      seen[o.id] = 1;
      return true;
    });

    // Update header counters if present
    var cntAll = document.getElementById("tdOrdCntAll");
    var cntAct = document.getElementById("tdOrdCntActive");
    var cntDone = document.getElementById("tdOrdCntDone");
    var activeCount = 0, doneCount = 0;
    orders.forEach(function (o) {
      var st = statusStage(o.status);
      if (st === 4) doneCount++;
      else if (st >= 0) activeCount++;
    });
    if (cntAll) { cntAll.textContent = String(orders.length); cntAll.style.display = orders.length ? "inline-flex" : "none"; }
    if (cntAct) { cntAct.textContent = String(activeCount); cntAct.style.display = activeCount ? "inline-flex" : "none"; }
    if (cntDone) { cntDone.textContent = String(doneCount); cntDone.style.display = doneCount ? "inline-flex" : "none"; }

    // Update mini bar on Home if present
    var mini = document.getElementById("tdActiveOrderMiniBar");
    if (mini) {
      var firstActive = orders.find(function (o) { var s = statusStage(o.status); return s >= 0 && s < 4; });
      if (firstActive) {
        var stLbl = String(firstActive.status || "قيد المراجعة");
        var stage = statusStage(stLbl);
        var dots = ["استُلم", "تأكيد", "تجهيز", "بالطريق", "وصل"].map(function (lbl, i) {
          return '<div class="td-mtrack-step ' + (i < stage ? "is-done" : (i === stage ? "is-cur" : "")) + '"><span class="td-mtrack-dot"></span><span>' + lbl + '</span></div>';
        }).join('<div class="td-mtrack-line"></div>');
        mini.innerHTML = '<button type="button" data-td-click="openOrdersFilter" data-td-arg="active" class="td-mini-track"><div class="td-mtrack-top"><span>طلب نشط #' + esc(String(firstActive.id).slice(-6)) + '</span><strong>' + esc(stLbl) + ' ‹</strong></div><div class="td-mtrack-bar">' + dots + '</div></button>';
        mini.classList.remove("hidden");
        mini.style.display = "block";
      } else {
        mini.innerHTML = "";
        mini.classList.add("hidden");
        mini.style.display = "none";
      }
    }

    if (!orders.length) {
      box.innerHTML = '<div style="text-align:center;padding:24px 12px;border:1px dashed rgba(148,163,184,0.4);border-radius:16px;font-size:12.5px;opacity:.78;">لا توجد طلبات محفوظة حالياً.</div>';
      return;
    }

    var flt = window.__tdMyOrdFilter || "all";
    var histCount = orders.length - activeCount;
    var shown = orders.filter(function (o) {
      var st = statusStage(o.status);
      if (flt === "active") return st >= 0 && st < 4;
      if (flt === "history") return st === -1 || st === 4;
      return true;
    });

    var filtersHtml =
      '<div class="td-ord-filters">' +
        '<button type="button" class="td-ord-flt-btn ' + (flt === "all" ? "is-active" : "") + '" data-ord-flt="all">الكل (' + orders.length + ')</button>' +
        '<button type="button" class="td-ord-flt-btn ' + (flt === "active" ? "is-active" : "") + '" data-ord-flt="active">النشطة (' + activeCount + ')</button>' +
        '<button type="button" class="td-ord-flt-btn ' + (flt === "history" ? "is-active" : "") + '" data-ord-flt="history">المكتملة/الملغاة (' + histCount + ')</button>' +
        '<button type="button" class="td-ord-clear-btn" id="tdOrdClearBtn">مسح السجل</button>' +
      '</div>';

    var cardsHtml = shown.length ? shown.slice(0, 30).map(function (ord, idx) {
      var st = String(ord.status || "قيد المراجعة");
      var stage = statusStage(st);
      var items = Array.isArray(ord.items) ? ord.items : [];
      var firstProd = items.length ? resolveProd(items[0]) : null;
      var headImg = items.length ? resolveItemImg(items[0], firstProd) : "icon-192.png";
      var collapsed = idx > 0 ? " is-collapsed" : "";

      var vtHtml = (stage === -1)
        ? '<div style="margin-bottom:10px;padding:8px 10px;border-radius:12px;background:rgba(225,29,72,0.1);border:1px solid rgba(225,29,72,0.28);color:#be123c;font-size:11.5px;font-weight:800;">تم إلغاء هذا الطلب.</div>'
        : '<div class="td-vt-list">' + STEPS.map(function (lbl, si) {
            var cls = si < stage ? "is-done" : (si === stage ? "is-cur" : "");
            var line = si < STEPS.length - 1 ? '<span class="td-vt-line"></span>' : '';
            return '<div class="td-vt-row ' + cls + '"><div class="td-vt-rail"><span class="td-vt-dot">' + (si <= stage ? "✓" : "") + '</span>' + line + '</div><div class="td-vt-lbl">' + lbl + '</div></div>';
          }).join("") + '</div>';

      var itemsHtml = items.map(function (it) {
        var prod = resolveProd(it);
        var img = resolveItemImg(it, prod);
        var lineSyp = formatLineSyp(it, prod);
        var meta = [it.color || "", (it.size && it.size !== "قياس قياسي") ? ("مقاس " + it.size) : "", "الكمية " + (it.qty || 1)].filter(Boolean).join(" · ");
        return '<div class="td-ot-item">' +
          '<img class="td-ot-ithumb" src="' + esc(img) + '" loading="lazy" alt="" />' +
          '<div class="td-ot-imeta">' +
            '<div class="td-ot-iname">' + esc(it.name || (prod && prod.name) || "منتج") + '</div>' +
            '<div class="td-ot-isub">' + esc(meta) + '</div>' +
          '</div>' +
          (lineSyp ? '<div class="td-ot-iprice">' + esc(lineSyp) + '</div>' : '') +
        '</div>';
      }).join("");

      var allowCancel = canCustomerCancel(st);
      var allowDelete = !allowCancel || stage === -1 || stage === 4;
      var actionsHtml =
        '<div class="td-ot-actions">' +
          (allowCancel ? '<button type="button" class="td-ot-btn td-ot-btn-cancel" data-td-cancel="' + esc(ord.id) + '">إلغاء الطلب</button>' : '') +
          '<button type="button" class="td-ot-btn td-ot-btn-reorder" data-td-reorder="' + esc(ord.id) + '">كرّر الطلب</button>' +
          '<button type="button" class="td-ot-btn td-ot-btn-del" data-td-del="' + esc(ord.id) + '" title="حذف من السجل">حذف</button>' +
        '</div>';

      return '<div class="td-ot-card' + collapsed + '" data-td-ord-card="1">' +
        '<div class="td-ot-head" data-td-toggle="1">' +
          '<img class="td-ot-hthumb" src="' + esc(headImg) + '" loading="lazy" alt="" />' +
          '<div class="td-ot-hmeta">' +
            '<div class="td-ot-id"><span>' + esc(ord.id) + '</span><span class="td-ot-pill ' + pillClass(stage) + '">' + esc(st) + '</span></div>' +
            '<div class="td-ot-sub">' + esc(ord.date || "") + (items.length ? (" · " + items.length + " منتج") : "") + '</div>' +
          '</div>' +
          '<span class="td-ot-chev">▾</span>' +
        '</div>' +
        '<div class="td-ot-body">' +
          vtHtml +
          '<div class="td-ot-items-title">عناصر الطلب (' + items.length + ')</div>' +
          '<div class="td-ot-items">' + (itemsHtml || '<div style="font-size:11px;opacity:.7;">لا توجد تفاصيل إضافية.</div>') + '</div>' +
          actionsHtml +
        '</div>' +
      '</div>';
    }).join("") : '<div style="text-align:center;padding:18px;border-radius:14px;border:1px dashed rgba(148,163,184,0.35);font-size:12px;opacity:.78;">لا توجد طلبات ضمن هذا الفلتر.</div>';

    box.innerHTML = filtersHtml + cardsHtml;

    box.querySelectorAll("[data-ord-flt]").forEach(function (b) {
      b.addEventListener("click", function () {
        window.__tdMyOrdFilter = b.getAttribute("data-ord-flt") || "all";
        window.renderMyAccountOrders();
      });
    });
    var clr = document.getElementById("tdOrdClearBtn");
    if (clr) clr.addEventListener("click", window.tdClearCancelledOrOldOrders);

    box.querySelectorAll("[data-td-toggle]").forEach(function (h) {
      h.addEventListener("click", function () {
        var card = h.closest(".td-ot-card");
        if (card) card.classList.toggle("is-collapsed");
      });
    });
    box.querySelectorAll("[data-td-cancel]").forEach(function (b) {
      b.addEventListener("click", function () {
        window.tdCancelCustomerOrder(b.getAttribute("data-td-cancel"));
      });
    });
    box.querySelectorAll("[data-td-del]").forEach(function (b) {
      b.addEventListener("click", function () {
        window.tdDeleteOrderFromHistory(b.getAttribute("data-td-del"));
      });
    });
    box.querySelectorAll("[data-td-reorder]").forEach(function (b) {
      b.addEventListener("click", function () {
        var oid = b.getAttribute("data-td-reorder");
        var ord = orders.find(function (x) { return String(x.id) === String(oid); });
        if (!ord || typeof window.addToCart !== "function") return;
        var added = 0;
        (ord.items || []).forEach(function (it) {
          var p = resolveProd(it);
          if (p) {
            window.addToCart(p, it.size || "M", it.qty || 1);
            added++;
          }
        });
        showNiceToast(added ? "تمت إضافة المنتجات إلى السلة ✓" : "المنتج غير متوفر حالياً.");
      });
    });
  };

  // Add shortcut pill inside Cart page ("طلباتي وتتبع الطلب ←")
  function mountCartTrackShortcut() {
    var tabCart = document.getElementById("tab-cart");
    var steps = document.getElementById("tdCartStepsBar");
    if (!tabCart || !steps || document.getElementById("tdCartTrackLink")) return;
    var btn = document.createElement("button");
    btn.id = "tdCartTrackLink";
    btn.type = "button";
    btn.textContent = "طلباتي وتتبع الطلب ←";
    btn.addEventListener("click", function () {
      if (typeof window.openMyAccountModal === "function") {
        window.openMyAccountModal("orders");
      }
      if (typeof window.openMyOrdersWithFilter === "function") {
        try { window.openMyOrdersWithFilter("all"); } catch (_) {}
      }
    });
    steps.parentNode.insertBefore(btn, steps);
  }

  function init() {
    hookSubmitForRichHistory();
    mountCartTrackShortcut();
    try { window.renderMyAccountOrders(); } catch (_) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();


/* ==== modules/shamcash-page.js ==== */
(function () {
  "use strict";
  if (window.__tdShamCashPageV559) return;
  window.__tdShamCashPageV559 = true;

  function isOfflineSync() { return false; /* v663 */ }

  function checkOnlineAsync() {
    if (isOfflineSync()) return Promise.resolve(false);
    if (typeof window.tdCheckRealOnline === "function") {
      return window.tdCheckRealOnline(false);
    }
    return Promise.resolve(true);
  }

  function showOfflineMsg() {
    var msg = "تحقق من اتصالك بالإنترنت أولاً لإتمام الدفع";
    if (typeof window.showToast === "function") window.showToast(msg);
  }

  function ensureQrFallback() {
    var frame = document.querySelector("#tdShamCashQrWrap .td-sc-qr-frame");
    var img = document.getElementById("tdShamCashQrImg");
    if (!frame || !img) return null;
    var fb = document.getElementById("tdShamCashQrFallback");
    if (!fb) {
      fb = document.createElement("div");
      fb.id = "tdShamCashQrFallback";
      fb.className = "td-sc-qr-fallback hidden";
      fb.innerHTML =
        '<div class="td-sc-qr-fb-title">تعذر تحميل صورة الباركود</div>' +
        '<div class="td-sc-qr-fb-sub">تحقق من الإنترنت أو انسخ رقم الحساب أعلاه</div>' +
        '<button type="button" id="tdShamCashQrRetryBtn" class="td-sc-qr-fb-btn">إعادة تحميل الباركود</button>';
      frame.appendChild(fb);
      var rBtn = fb.querySelector("#tdShamCashQrRetryBtn");
      if (rBtn) {
        rBtn.addEventListener("click", function () {
          var rawSrc = img.getAttribute("data-raw-src") || img.getAttribute("src") || "";
          if (!rawSrc || rawSrc.indexOf("data:image/gif") === 0) return;
          fb.classList.add("hidden");
          img.classList.remove("hidden");
          var sep = rawSrc.indexOf("?") === -1 ? "?" : "&";
          img.src = rawSrc.replace(/([?&])_qr_t=\d+/g, "").replace(/[?&]$/, "") + sep + "_qr_t=" + Date.now();
        });
      }
    }
    if (!img.__tdQrErrBound) {
      img.__tdQrErrBound = true;
      img.addEventListener("error", function () {
        var cur = img.getAttribute("src") || "";
        if (!cur || cur.indexOf("data:image/gif") === 0) return;
        img.setAttribute("data-raw-src", cur);
        img.classList.add("hidden");
        fb.classList.remove("hidden");
      });
      img.addEventListener("load", function () {
        var cur = img.getAttribute("src") || "";
        if (cur && cur.indexOf("data:image/gif") !== 0 && img.naturalWidth > 0) {
          img.setAttribute("data-raw-src", cur);
          img.classList.remove("hidden");
          fb.classList.add("hidden");
        }
      });
    }
    return fb;
  }

  function syncQrState() {
    var img = document.getElementById("tdShamCashQrImg");
    var fb = ensureQrFallback();
    if (!img || !fb) return;
    var cur = img.getAttribute("src") || "";
    if (!cur || cur.indexOf("data:image/gif") === 0) {
      fb.classList.add("hidden");
      return;
    }
    if (img.complete && img.naturalWidth === 0) {
      img.setAttribute("data-raw-src", cur);
      img.classList.add("hidden");
      fb.classList.remove("hidden");
    } else if (img.complete && img.naturalWidth > 0) {
      img.classList.remove("hidden");
      fb.classList.add("hidden");
    }
  }

  function syncReceiptPreview() {
    var wrap = document.getElementById("tdShamCashReceiptPreviewWrap");
    var img = document.getElementById("tdShamCashReceiptPreviewImg");
    var drop = document.getElementById("tdShamCashDropzone");
    var nameEl = document.getElementById("tdShamCashReceiptName");
    var src = String(window.__tdShamCashReceipt || "").trim();
    if (!wrap || !img) return;
    if (src && (src.indexOf("data:image/") === 0 || /^https?:\/\//i.test(src))) {
      img.src = src;
      wrap.classList.add("is-visible");
      if (drop) drop.style.display = "none";
      if (nameEl) {
        nameEl.textContent = "";
        nameEl.className = "text-[11px] font-bold";
      }
    } else {
      img.removeAttribute("src");
      wrap.classList.remove("is-visible");
      if (drop) drop.style.display = "flex";
    }
  }

  window.tdSyncShamCashReceiptPreview = syncReceiptPreview;

  // Guard tdOpenShamCashPage with real connectivity check
  var origOpen = window.tdOpenShamCashPage;
  if (typeof origOpen === "function") {
    window.tdOpenShamCashPage = function () {
      var self = this;
      var args = arguments;
      if (isOfflineSync()) {
        showOfflineMsg();
        return;
      }
      checkOnlineAsync().then(function (ok) {
        if (!ok) {
          showOfflineMsg();
          return;
        }
        origOpen.apply(self, args);
        setTimeout(function () {
          syncReceiptPreview();
          ensureQrFallback();
          syncQrState();
        }, 40);
      });
    };
  }

  // Also ensure QR fallback when refresh runs
  var origRefresh = window.tdRefreshShamCashBox;
  if (typeof origRefresh === "function") {
    window.tdRefreshShamCashBox = function () {
      var r = origRefresh.apply(this, arguments);
      setTimeout(function () {
        ensureQrFallback();
        syncQrState();
      }, 60);
      return r;
    };
  }

  // Guard submitInAppOrderBtn when offline (capture phase)
  var _bypassSubmitGuard = false;
  document.addEventListener("click", function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    var submitBtn = t.closest("#submitInAppOrderBtn");
    if (submitBtn && !_bypassSubmitGuard) {
      if (typeof window.tdCheckRealOnline === "function") { window.tdCheckRealOnline(true); }
    }

    // Visual copy feedback
    var copyBtn = t.closest("#tdCopyShamCashBtn");
    if (copyBtn) {
      var origHtml = copyBtn.getAttribute("data-orig-html") || copyBtn.innerHTML;
      if (!copyBtn.getAttribute("data-orig-html")) {
        copyBtn.setAttribute("data-orig-html", origHtml);
      }
      var num = (document.getElementById("tdShamCashNumVal")?.textContent || "").trim();
      if (num && num !== "—") {
        copyBtn.innerHTML = "تم النسخ ✓";
        clearTimeout(copyBtn.__tdCopyTimer);
        copyBtn.__tdCopyTimer = setTimeout(function () {
          copyBtn.innerHTML = origHtml;
        }, 1800);
      }
    }

    // Remove / clear attached receipt
    if (t.closest("#tdShamCashReceiptClearBtn")) {
      ev.preventDefault();
      window.__tdShamCashReceipt = "";
      var inp = document.getElementById("tdShamCashReceiptFile");
      if (inp) inp.value = "";
      var nameEl = document.getElementById("tdShamCashReceiptName");
      if (nameEl) {
        nameEl.textContent = "";
        nameEl.className = "text-[11px] font-bold";
      }
      syncReceiptPreview();
    }
  }, true);

  // When a receipt file is chosen, wait briefly for core-04 FileReader+canvas compression and show preview
  document.addEventListener("change", function (ev) {
    if (ev.target && ev.target.id === "tdShamCashReceiptFile") {
      var file = ev.target.files && ev.target.files[0];
      if (!file) {
        window.__tdShamCashReceipt = "";
        syncReceiptPreview();
        return;
      }
      var tries = 0;
      var poll = setInterval(function () {
        tries++;
        if (window.__tdShamCashReceipt || tries >= 25) {
          clearInterval(poll);
          syncReceiptPreview();
        }
      }, 120);
    }
  });

  // Also clear preview after successful order close
  var origClose = window.tdCloseShamCashPage;
  if (typeof origClose === "function") {
    window.tdCloseShamCashPage = function () {
      var r = origClose.apply(this, arguments);
      setTimeout(syncReceiptPreview, 60);
      return r;
    };
  }

  document.addEventListener("DOMContentLoaded", ensureQrFallback);
})();


/* ==== modules/v616-fixes.js ==== */
/* TrendAB v616 — شريط الخيارات يبقى ظاهراً وقابلاً للسحب وهو نازل.
   يحسب ارتفاع الهيدر ويضعه في --td-chips-top، ويأخذ لون خلفية الصفحة للشريط.
   بلا أي تغيير على المحتوى أو الترتيب. */
(function () {
  'use strict';
  var slot = document.getElementById('tdQuickChipsSlot');
  if (!slot) return;
  var hdr = document.querySelector('header');
  var root = document.documentElement;
  var raf = 0;

  function paintBg() {
    try {
      var c = getComputedStyle(document.body).backgroundColor;
      if (c && c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') slot.style.setProperty('--td-chips-bg', c);
    } catch (e) {}
  }
  function setTop() {
    try {
      var h = hdr ? Math.round(hdr.getBoundingClientRect().height) : 0;
      if (h > 20) root.style.setProperty('--td-chips-top', h + 'px');
    } catch (e) {}
  }
  function setStuck() {
    try {
      var t = parseFloat(getComputedStyle(slot).top) || 0;
      var top = slot.getBoundingClientRect().top;
      slot.classList.toggle('td-chips-stuck', top <= t + 0.6);
    } catch (e) {}
  }
  function update() { setTop(); setStuck(); }
  function onScroll() {
    if (raf) return;
    raf = requestAnimationFrame(function () { raf = 0; update(); });
  }
  function init() {
    paintBg();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('load', function () { paintBg(); update(); });
    try {
      new MutationObserver(paintBg).observe(root, { attributes: true, attributeFilter: ['data-theme', 'class'] });
    } catch (e) {}
    setTimeout(function () { paintBg(); update(); }, 700);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();


/* ==== modules/shein-loader.js ==== */
/* TrendAB Module: SHEIN-Style Progressive Loading & Zero-Gap Grid Balancer (v590) */
(function () {
  "use strict";

  var GRID_SELECTORS = ["#productGrid", "#tdCatPageGrid", "#tdCatsProdGrid", ".td-fs-wf-flex"];
  var _busy = false;
  var _raf = 0;

  function markImageReady(img) {
    if (!img) return;
    img.classList.add("td-prog-img", "td-img-ready");
    var wrap = img.closest ? img.closest(".pc-img-wrap,.tsr-img-wrap,.td-fs-img-wrap") : null;
    if (wrap) wrap.classList.add("td-img-loaded");
  }

  function enhanceImages(root) {
    var imgs = root.querySelectorAll("img");
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (img.__tdSheinBound) continue;
      img.__tdSheinBound = true;
      try {
        if (!img.getAttribute("decoding")) img.setAttribute("decoding", "async");
        if (!img.getAttribute("loading") && i >= 4) img.setAttribute("loading", "lazy");
      } catch (_) {}
      img.classList.add("td-prog-img");
      if (img.complete && img.naturalWidth > 0) {
        markImageReady(img);
      } else if (img.complete && img.naturalWidth === 0) {
        markImageReady(img);
      } else {
        img.addEventListener("load", function () {
          markImageReady(this);
          scheduleRun(120);
        }, { once: true });
        img.addEventListener("error", function () {
          markImageReady(this);
        }, { once: true });
        (function (el) {
          setTimeout(function () {
            if (!el.classList.contains("td-img-ready")) markImageReady(el);
          }, 4500);
        })(img);
      }
    }
  }

  function balanceCssGrid(grid) {
    var cards = [];
    for (var i = 0; i < grid.children.length; i++) {
      var el = grid.children[i];
      el.classList.remove("td-last-span-full");
      if (el.classList.contains("pc") && !el.classList.contains("hidden") && el.offsetParent !== null) {
        cards.push(el);
      }
    }
    if (cards.length < 2) return;
    var cs = window.getComputedStyle(grid);
    if (!cs || cs.display !== "grid") return;
    var cols = (cs.gridTemplateColumns || "").split(/\s+/).filter(Boolean).length;
    // v594: لا نمدّد آخر كرت على كامل السطر — كل الكروت بنفس العرض
    if (cols === 2 && cards.length % 2 === 1) {
      cards[cards.length - 1].classList.remove("td-last-span-full");
    }
  }

  function balanceWaterfallCols(grid) {
    var cols = grid.querySelectorAll(":scope > .td-wf-col");
    if (cols.length !== 2) return;
    var c0 = cols[0], c1 = cols[1];

    // Step 0: Idempotent restore — put any previous full-width orphan card back before measuring
    var prevOrphans = grid.querySelectorAll(":scope > .td-wf-orphan-full");
    for (var p = 0; p < prevOrphans.length; p++) {
      var oc = prevOrphans[p];
      oc.classList.remove("td-wf-orphan-full");
      var target = (c0.offsetHeight || 0) <= (c1.offsetHeight || 0) ? c0 : c1;
      target.appendChild(oc);
    }

    // Step 1: Greedy rebalance up to 4 moves to minimize height mismatch
    for (var step = 0; step < 4; step++) {
      var h0 = c0.offsetHeight || 0;
      var h1 = c1.offsetHeight || 0;
      var diff = Math.abs(h0 - h1);
      var n0 = c0.children.length;
      var n1 = c1.children.length;
      if (diff < 80 && Math.abs(n0 - n1) <= 1) break;
      var taller = h0 > h1 ? c0 : c1;
      var shorter = h0 > h1 ? c1 : c0;
      if (taller.children.length <= 1) break;
      var last = taller.lastElementChild;
      if (!last) break;
      var lastH = last.offsetHeight || 0;
      var newDiff = Math.abs((taller.offsetHeight - lastH) - (shorter.offsetHeight + lastH));
      if (newDiff + 16 < diff) {
        shorter.appendChild(last);
      } else {
        break;
      }
    }

    // Step 2: Zero-Gap Orphan Spotlight — if a trailing gap >= 110px remains (e.g. odd card count),
    // promote that final dangling card to a clean full-width horizontal card beneath the 2 columns!
    var fh0 = c0.offsetHeight || 0;
    var fh1 = c1.offsetHeight || 0;
    var fDiff = Math.abs(fh0 - fh1);
    var totalCards = c0.children.length + c1.children.length;
    if (totalCards >= 3 && fDiff >= 110) {
      var fTaller = fh0 > fh1 ? c0 : c1;
      var fShorter = fh0 > fh1 ? c1 : c0;
      var orphan = fTaller.lastElementChild;
      if (orphan && fTaller.children.length > 1) {
        var oH = orphan.offsetHeight || 0;
        var gapAfter = Math.abs((fTaller.offsetHeight - oH) - (fShorter.offsetHeight || 0));
        // Only promote if removing it genuinely reduces the bottom hole
        // v594: ألغينا ترقية الكرت المعلّق لسطر كامل (كانت تطلع كرت بحجم شاشة)
        if (false && gapAfter + 40 < fDiff) {
          grid.classList.add("td-wf-has-orphan");
          orphan.classList.add("td-wf-orphan-full");
          grid.appendChild(orphan);
          return;
        }
      }
    }
    grid.classList.remove("td-wf-has-orphan");
  }

  function runAll() {
    if (_busy) return;
    _busy = true;
    try {
      for (var i = 0; i < GRID_SELECTORS.length; i++) {
        var nodes = document.querySelectorAll(GRID_SELECTORS[i]);
        for (var j = 0; j < nodes.length; j++) {
          var g = nodes[j];
          enhanceImages(g);
          if (g.classList.contains("td-wf-active") || g.classList.contains("td-fs-wf-flex") || g.querySelector(":scope > .td-wf-col")) {
            balanceWaterfallCols(g);
          } else {
            balanceCssGrid(g);
          }
        }
      }
    } catch (_) {}
    _busy = false;
  }

  function scheduleRun(delay) {
    if (_raf) cancelAnimationFrame(_raf);
    if (delay && delay > 0) {
      setTimeout(function () {
        _raf = requestAnimationFrame(runAll);
      }, delay);
    } else {
      _raf = requestAnimationFrame(runAll);
    }
  }

  function init() {
    runAll();
    try {
      var obs = new MutationObserver(function () {
        if (!_busy) scheduleRun(60);
      });
      obs.observe(document.body, { childList: true, subtree: true });
    } catch (_) {}
    window.addEventListener("resize", function () { scheduleRun(120); }, { passive: true });
    window.addEventListener("load", function () { scheduleRun(100); }, { once: true });
    window.tdRebalanceProductGrids = runAll;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();


/* ==== modules/v624-fixes.js ==== */
/* ===== TrendAB v623 — أهداف لمس 44px + صيغة العدّادات. بلا أي تغيير على صف الدوائر أو شريط الثقة. ===== */
(function () {
  'use strict';
  if (window.__tdV623) return;
  window.__tdV623 = 1;

  function arCount(n) {
    n = Number(n);
    if (!isFinite(n) || n < 0) return null;
    if (n === 0) return '0 منتج';
    if (n === 1) return 'منتج واحد';
    if (n === 2) return 'منتجان';
    var r = n % 100;
    if (n >= 100) {
      if (r === 0 || r === 1) return n + ' منتج';
      if (r === 2) return n + ' منتجان';
    }
    if (r >= 3 && r <= 10) return n + ' منتجات';
    return n + ' منتجاً';
  }
  window.tdArCount = arCount;

  var COUNT_RE = /^(\d[\d,]*)\s*منتج\s*$/;
  function fixCounts(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), node;
    while ((node = w.nextNode())) {
      var t = node.nodeValue;
      if (!t || t.indexOf('منتج') === -1) continue;
      var m = COUNT_RE.exec(t.trim());
      if (!m) continue;
      var rep = arCount(parseInt(m[1].replace(/,/g, ''), 10));
      if (rep && t.trim() !== rep) node.nodeValue = t.replace(t.trim(), rep);
    }
  }

  var HIT = ['#hdrChatBtn', '#tdHomeCamBtn', '.td-bab-close', '.td-deals-all'];
  function hitAreas() {
    for (var i = 0; i < HIT.length; i++) {
      var list = document.querySelectorAll(HIT[i]);
      for (var j = 0; j < list.length; j++) {
        var e = list[j];
        if (e.dataset.tdHitA) continue;
        e.dataset.tdHitA = '1';
        e.classList.add('td-hit-a');
        if (getComputedStyle(e).position === 'static') e.style.setProperty('position', 'relative', 'important');
      }
    }
    var menus = document.querySelectorAll('header button[aria-label="القائمة"], header button[aria-label="القائمة الرئيسية"]');
    for (var k = 0; k < menus.length; k++) {
      if (menus[k].dataset.tdHitA) continue;
      menus[k].dataset.tdHitA = '1';
      menus[k].classList.add('td-hit-a');
      if (getComputedStyle(menus[k]).position === 'static') menus[k].style.setProperty('position', 'relative', 'important');
    }
  }

  function searchGrid() {
    if (window.innerWidth > 639) return;
    var body = document.getElementById('tdFullSearchBody');
    if (!body) return;
    var divs = body.querySelectorAll('div');
    for (var i = 0; i < divs.length; i++) {
      var g = divs[i];
      if (getComputedStyle(g).display !== 'grid') continue;
      if (getComputedStyle(g).gridTemplateColumns.split(' ').length < 3) continue;
      g.style.setProperty('grid-template-columns', 'repeat(2, minmax(0, 1fr))', 'important');
    }
  }


  /* السهم «←» قبل «عرض الكل»: هو حرف جوّا نص الزر نفسه، منشيله ومنخلّي التسمية */
  function stripArrows() {
    var els = document.querySelectorAll('.td-deals-all, .td-hub-more, [data-td-click="sortDeals"]');
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      var t = (e.textContent || '').replace(/[\u2190-\u2199\u2039\u203a]/g, '').replace(/\s+/g, ' ').trim();
      if (t && t !== e.textContent.trim()) e.textContent = t;
    }
  }


  /* v624: لما يفتح شيت «أُضيف للسلة» السفلي، الشريط الغامق ما يظهر إطلاقاً */
  var lastSheetState = null;
  function suppressToastWithSheet() {
    var toast = document.getElementById('toastBanner');
    var sheet = document.getElementById('trendabAddedUpsell');
    if (!toast) return;
    var open = false;
    if (sheet) {
      var cs = getComputedStyle(sheet);
      open = cs.display !== 'none' && cs.visibility !== 'hidden' && sheet.getBoundingClientRect().height > 0;
    }
    if (open === lastSheetState) return;   // ما نلمس شي إذا الحالة نفسها (يمنع أي حلقة)
    lastSheetState = open;
    if (open) {
      toast.classList.add('hidden');
      toast.style.setProperty('display', 'none', 'important');
    } else {
      toast.style.removeProperty('display');
    }
  }

  function run() {
    try { fixCounts(document.body); } catch (e) {}
    try { hitAreas(); } catch (e) {}
    try { searchGrid(); } catch (e) {}
    try { stripArrows(); } catch (e) {}
    try { suppressToastWithSheet(); } catch (e) {}
  }
  var t = null;
  function schedule() { if (t) return; t = setTimeout(function () { t = null; run(); }, 120); }

  function boot() {
    run();
    if ('MutationObserver' in window) {
      var tb = document.getElementById('toastBanner');
      if (tb) new MutationObserver(function () { try { suppressToastWithSheet(); } catch (e) {} })
        .observe(tb, { attributes: true, attributeFilter: ['class', 'style'] });
    }
    if ('MutationObserver' in window) new MutationObserver(function (m) {
      for (var i = 0; i < m.length; i++) if (m[i].addedNodes.length) { schedule(); return; }
    }).observe(document.body, { childList: true, subtree: true });
    setTimeout(run, 1200); setTimeout(run, 3500); setTimeout(run, 7000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();


/* ==== modules/v625-drawer.js ==== */
/* ===== TrendAB v625 — صف «المظهر الداكن»: أيقونة + سويتش + تزامن مع الثيم ===== */
(function () {
  'use strict';
  if (window.__tdV625Drawer) return;
  window.__tdV625Drawer = 1;

  var MOON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  var SUN = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.2v2M12 19.8v2M2.2 12h2M19.8 12h2M5 5l1.4 1.4M17.6 17.6L19 19M19 5l-1.4 1.4M6.4 17.6L5 19"/></svg>';

  function isDark() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function sync() {
    var row = document.getElementById('tdDrawerThemeRow');
    if (!row) return;
    var d = isDark();
    var ic = row.querySelector('.tdd-ic');
    if (ic) {
      var want = d ? 'd' : 'l';
      if (ic.getAttribute('data-s') !== want) {
        ic.setAttribute('data-s', want);
        ic.innerHTML = d ? SUN : MOON;
      }
    }
    var lbl = row.querySelector('.tdd-lbl');
    if (lbl) lbl.textContent = d ? 'التبديل للمظهر الفاتح' : 'التبديل للمظهر الداكن';
    row.setAttribute('aria-checked', d ? 'true' : 'false');
    row.setAttribute('aria-label', d ? 'التبديل للمظهر الفاتح' : 'التبديل للمظهر الداكن');
  }

  /* الزر القديم بلا أيقونة كان يُنشأ في core-02 عند DOMContentLoaded — نشيله */
  function killOld() {
    var old = document.getElementById('drawerThemeBtn');
    if (old && old.parentNode) old.parentNode.removeChild(old);
  }

  function bind() {
    killOld();
    var row = document.getElementById('tdDrawerThemeRow');
    if (row && !row.__tdV625) {
      row.__tdV625 = 1;
      row.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        try {
          if (typeof window.toggleStoreTheme === 'function') window.toggleStoreTheme();
          else document.documentElement.setAttribute('data-theme', isDark() ? 'light' : 'dark');
        } catch (_) {}
        sync();
      });
    }
    sync();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();

  /* أي تغيير للثيم من أي مكان يحدّث الصف */
  try {
    new MutationObserver(sync).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });
  } catch (_) {}

  setTimeout(killOld, 400);
  setTimeout(killOld, 1600);
})();


/* ==== modules/v626-specs-gate.js ==== */
/* ===== TrendAB v626 — قسم «التفاصيل والمواصفات» للساعات والإلكترونيات فقط =====
   القرار من حقول المنتج نفسها (category + extraCats + subCategory) لا من الاسم:
   • ساعة/إلكترونيات — حتى لو كانت تحت «إكسسوارات» بفئة فرعية «ساعات» — يظهر القسم،
     وبشرط وجود مواصفات فعلية في المنتج.
   • نسائي / رجالي / أطفال / إكسسوارات (خواتم، ذهب، نظارات، حقائب، عدسات، أقراط...) → مخفي كلياً وبلا فراغ.
   الاسم يُستخدم كخطة أخيرة فقط لمنتج إلكتروني ما انحطّت له فئة فرعية (مثال: ساعة ذكية بفئة «إكسسوارات» وفئة فرعية فاضية).
   لا يغيّر أي شيء آخر في صفحة المنتج: نفس الوصف، التقييمات، «قد يعجبك أيضاً»، نفس شكل القسم للمنتجات الإلكترونية. */
(function () {
  'use strict';
  if (window.__tdV626Specs) return;
  window.__tdV626Specs = 1;

  var ELEC_FIELD = /ساع|إلكترون|الكترون|electronics|electronic|smartwatch|gadget|تقني/i;
  var CLOTH_FIELD = /نسائي|حريمي|رجالي|رجال|أطفال|اطفال|ولادي|بيبي|ملابس|بيجام|فستان|عباي|جاكيت|معطف|بنطلون|فيزون|بلوز|قميص|طقم|أفرول|تنورة|حذاء|أحذية|كابلز|كوبلز/i;
  var ACC_FIELD = /إكسسوار|اكسسوار|خاتم|خواتم|ذهب|نظار|نضار|عدس|حقيب|شنط|أقراط|اقراط|سلسل|إسوارة|اسوارة|بروش/i;
  var ELEC_NAME = /ساعة|ساعات|سماعة|سماعات|ايربودز|إيربودز|airpods|earbuds|شاحن|باور\s*بانك|باوربانك|power\s*bank|سبيكر|سمارت\s*ووتش|ساعة ذكية|smart\s*watch|smartwatch|btalk|tws|bluetooth|بلوتوث|هيدفون|headphone|تابلت|tablet|لابتوب|laptop|electronics|gadget/i;

  function fieldText(p) {
    var parts = [];
    function push(v) {
      v = String(v == null ? '' : v).trim();
      if (v && parts.indexOf(v) === -1) parts.push(v);
    }
    try { if (typeof window.tdProdCats === 'function') window.tdProdCats(p).forEach(push); } catch (e) {}
    if (p) { push(p.category); push(p.subCategory); }
    return parts.join(' | ');
  }

  function hasSpecs(p) {
    if (!p) return false;
    var v = p.specs || p.features || p.specifications || p.details || '';
    if (Array.isArray(v)) return v.filter(Boolean).length > 0;
    if (v && typeof v === 'object') return Object.keys(v).length > 0;
    return String(v).trim().length > 0;
  }

  function isElecProduct(p) {
    if (!p) return false;
    var f = fieldText(p);
    if (ELEC_FIELD.test(f)) return true;
    if (CLOTH_FIELD.test(f)) return false;
    var sub = String(p.subCategory || '').trim();
    if (ACC_FIELD.test(f) && sub && !/منوعات|أخرى|اخرى/i.test(sub)) return false;
    return ELEC_NAME.test(String(p.name || ''));
  }

  function shouldShow(p) { return isElecProduct(p) && hasSpecs(p); }
  window.tdShouldShowSpecs = shouldShow;

  function esc(t) {
    if (typeof window.__esc === 'function') return window.__esc(t);
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function buildRows(p) {
    var rows = [];
    if (typeof window.__tdBuildSpecRows === 'function') {
      try { rows = window.__tdBuildSpecRows(p) || []; } catch (e) { rows = []; }
    }
    if (!rows.length) {
      String(p.specs || '').split(/\n|\|/).forEach(function (line) {
        line = String(line || '').trim();
        if (!line) return;
        var i = line.search(/[:：]/);
        if (i > 0 && i <= 32) rows.push([line.slice(0, i), line.slice(i + 1)]);
        else rows.push(['ميزة', line]);
      });
    }
    return rows;
  }

  function renderFallback(p, ul) {
    var rows = buildRows(p);
    if (!rows.length) return false;
    ul.innerHTML = '<li style="list-style:none;padding:0;margin:0;"><table class="td-specs-table"><tbody>' +
      rows.map(function (r) { return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join('') +
      '</tbody></table></li>';
    return true;
  }

  var busy = false;

  function enforce() {
    if (busy) return;
    busy = true;
    try {
      var b = document.getElementById('modalSpecsBox');
      var ul = document.getElementById('modalSpecsList');
      if (!b || !ul) return;
      var modal = document.getElementById('productModal');
      if (modal && getComputedStyle(modal).display === 'none') return;

      var p = window.selectedModalProduct || null;
      if (shouldShow(p)) {
        if (!ul.children.length) renderFallback(p, ul);
        if (b.classList.contains('hidden')) b.classList.remove('hidden');
        if (b.style.display === 'none') b.style.display = '';
      } else {
        if (ul.children.length) ul.innerHTML = '';
        var t = document.getElementById('tdSpecsToggleBtn');
        if (t && t.parentNode) t.parentNode.removeChild(t);
        if (!b.classList.contains('hidden')) b.classList.add('hidden');
        if (b.style.display !== 'none') b.style.display = 'none';
      }
    } catch (e) {
    } finally {
      busy = false;
    }
  }

  function schedule() {
    [0, 60, 200, 500, 1200, 2000].forEach(function (ms) { setTimeout(enforce, ms); });
  }

  var wrappedOpen = null, wrappedReorder = null;

  function rehook() {
    if (typeof window.openProductModal === 'function' && window.openProductModal !== wrappedOpen) {
      var prev = window.openProductModal;
      var w = function () {
        var r = prev.apply(this, arguments);
        schedule();
        return r;
      };
      wrappedOpen = w;
      window.openProductModal = w;
    }
    if (typeof window.tdReorderModalSections === 'function' && window.tdReorderModalSections !== wrappedReorder) {
      var prevR = window.tdReorderModalSections;
      var wr = function () {
        var r = prevR.apply(this, arguments);
        enforce();
        return r;
      };
      wrappedReorder = wr;
      window.tdReorderModalSections = wr;
    }
  }

  function boot() {
    rehook();
    enforce();
    var b = document.getElementById('modalSpecsBox');
    if (b) {
      try {
        new MutationObserver(function () { enforce(); })
          .observe(b, { attributes: true, attributeFilter: ['class', 'style'], childList: true, subtree: true });
      } catch (e) {}
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* أي إعادة تركيب لاحقة لدوال المودال (وحدات تتحمّل بعدنا) تُلتف من جديد */
  setTimeout(rehook, 300);
  setTimeout(rehook, 1200);
  setTimeout(rehook, 2500);
  setTimeout(enforce, 3000);
})();


/* ==== modules/v632-cats.js ==== */
/* ===== TrendAB v632 — صفحة «الفئات»: سكة أقسام عريضة + شبكة مربّعات كبيرة =====
   - كل شي من بيانات المتجر وقت التشغيل: الأقسام والفئات الفرعية والأعداد والصور.
   - أي فئة أو فئة فرعية عددها صفر ما بتنرسم.
   - صورة كل فئة = لقطة جوّ من منتجات نفس الفئة: اختيار محرَّر بالأسفل (AMB)،
     وإذا اختفى المنتج أو ما كان في اختيار بترجع لأول صورة منتج حقيقية بنفس الفئة.
     صورة الأدمن storeConfig.categoryImages إلها الأولوية إذا كانت موجودة.
   - بلوك تحميل ملوّن ناعم والصورة تدوب فيه (تلاشي)، بلا أي أيقونة.
   - بلا أسعار، بلا وعود توصيل، وبلا أي لمسة على الهيدر أو الكروت أو السلة.
   - بلا مكتبات وبلا صور إضافية: نفس أداء الموقع. */
(function () {
  'use strict';
  if (window.__td632Cats) return;
  window.__td632Cats = 1;

  var view = { level: 0, cat: '', sub: '' };
  var pollTimer = null;
  var pollTries = 0;

  /* ---------- أدوات ---------- */
  function esc(t) {
    if (typeof window.__esc === 'function') return window.__esc(t);
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); }
  function store() { return window.state && typeof window.state === 'object' ? window.state : {}; }
  function products() { var s = store(); return Array.isArray(s.products) ? s.products : []; }
  function cfg() { var s = store(); return s.storeConfig && typeof s.storeConfig === 'object' ? s.storeConfig : {}; }
  function bodyEl() { return document.getElementById('allCatsModalBody'); }
  function modalEl() { return document.getElementById('allCatsModal'); }
  function isOpen() { var m = modalEl(); return !!m && m.style.display === 'flex'; }

  function subName(p) {
    var s = norm(p && p.subCategory);
    var map = cfg().renamedSubCategories;
    if (s && map && typeof map === 'object' && norm(map[s])) s = norm(map[s]);
    return s || 'منوعات';
  }

  function catHit(p, cat) {
    if (typeof window.tdCatHit === 'function') {
      try { return !!window.tdCatHit(p, cat); } catch (e) {}
    }
    return norm(p && p.category) === cat;
  }

  function safeUrl(u) {
    if (!u) return '';
    return typeof window.__safeUrl === 'function' ? (window.__safeUrl(u, '') || u) : u;
  }
  function imgOf(p) {
    if (!p) return '';
    var u = norm(p.image) || norm(Array.isArray(p.images) ? p.images[0] : '');
    if (!u) return '';
    if (typeof window.__safeUrl === 'function') return window.__safeUrl(u, '') || u;
    return u;
  }
  function imgChain(items, max) {
    var out = [], i, u;
    for (i = 0; i < items.length && out.length < (max || 3); i++) {
      u = imgOf(items[i]);
      if (u && out.indexOf(u) === -1) out.push(u);
    }
    return out;
  }

  /* ---------- الشجرة من البيانات ---------- */
  function buildTree() {
    var ps = products(), seen = {}, names = [], i, p, c;
    for (i = 0; i < ps.length; i++) {
      p = ps[i];
      if (!p) continue;
      c = norm(p.category);
      if (!c || seen[c]) continue;
      seen[c] = 1;
      names.push(c);
    }
    var cats = [];
    names.forEach(function (name) {
      var items = ps.filter(function (x) { return x && catHit(x, name); });
      if (!items.length) return;
      var subs = [], map = {}, order = [];
      items.forEach(function (x) {
        var s = subName(x);
        if (!map[s]) { map[s] = { name: s, items: [] }; order.push(s); }
        map[s].items.push(x);
      });
      order.forEach(function (s) { if (map[s].items.length) subs.push(map[s]); });
      subs.sort(function (a, b) {
        return b.items.length - a.items.length || a.name.localeCompare(b.name, 'ar');
      });
      cats.push({ name: name, items: items, subs: subs, count: items.length });
    });
    cats.sort(function (a, b) {
      return b.count - a.count || a.name.localeCompare(b.name, 'ar');
    });
    return cats;
  }
  function findCat(name) {
    var cats = buildTree(), i;
    for (i = 0; i < cats.length; i++) if (cats[i].name === name) return cats[i];
    return null;
  }
  function findSub(cat, name) {
    var g = findCat(cat), i;
    if (!g) return null;
    for (i = 0; i < g.subs.length; i++) if (g.subs[i].name === name) return g.subs[i];
    return null;
  }

  /* ---------- صور الجوّ: اختيار محرَّر من كتالوج المتجر نفسه ----------
     المفتاح «الفئة/الفئة الفرعية»، والقيمة معرّف منتج من نفس الفئة صورته لقطة جوّ
     (منتج واضح بالكادر، إضاءة حلوة، بلا كولاج). أي فئة جديدة ما إلها مدخل
     بتاخد أول صورة منتج فيها تلقائياً، فما بتنكسر لما يضيف قسم. */
  var AMB = {
    'نسائي/بيجاما': 'p_1797966576302',
    'نسائي/جاكيتات ومعاطف': 'p_1796730905541',
    'نسائي/بلوزات وقمصان': 'p_1797531992507',
    'نسائي/أطقم': 'p_1796664786171',
    'نسائي/فساتين': 'p_1797641707730',
    'نسائي/بناطيل وفيزونات': 'p_1797531810129',
    'نسائي/عباية': 'p_1798052670992',
    'نسائي/نضارة': 'p_1798049976140',
    'نسائي/أفرول': 'p_1797708374178',
    'نسائي/منوعات': 'p_1795956601394',
    'إكسسوارات/ساعة نسائية': 'p_1797878256015',
    'إكسسوارات/عدسات': 'p_1798025473151',
    'إكسسوارات/منوعات': 'p_1797881287675',
    'إكسسوارات/خواتم': 'p_1797880230062',
    'إكسسوارات/حقيبة نسائية': 'p_1798047316471',
    'إكسسوارات/أقراط': 'p_1797881004596',
    'رجالي/بيجاما': 'p_1797786423207',
    'رجالي/جاكيتات ومعاطف': 'p_1797784274462',
    'رجالي/بلوزات وقمصان': 'p_1797534977718',
    'أطفال/بيجاما': 'p_1797875356062',
    'أطفال/جاكيتات ومعاطف': 'p_1797886733416',
    'أطفال/أطقم': 'p_1797538467857',
    'ساعات وإلكترونيات/ساعات ذكية': 'p_1797536737736'
  };
  var RAILCOVER = {
    'نسائي': 'p_1796731585274',
    'إكسسوارات': 'p_1797878256015',
    'رجالي': 'p_1797784274462',
    'أطفال': 'p_1797875356062',
    'ساعات وإلكترونيات': 'p_1797536737736'
  };

  function byId(id) {
    if (!id) return null;
    var ps = products(), i;
    for (i = 0; i < ps.length; i++) if (ps[i] && norm(ps[i].id) === id) return ps[i];
    return null;
  }

  /* مفتاح مقارنة متسامح لصور الأدمن */
  function keyNorm(v) {
    return norm(v)
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[\u0623\u0625\u0622]/g, '\u0627')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647');
  }
  function adminCover(key) {
    var map = cfg().categoryImages;
    if (!map || typeof map !== 'object') return '';
    var direct = map[key];
    if (typeof direct === 'string' && norm(direct)) return norm(direct);
    var want = keyNorm(key), k, v;
    for (k in map) {
      if (!Object.prototype.hasOwnProperty.call(map, k)) continue;
      v = map[k];
      if (typeof v === 'string' && norm(v) && keyNorm(k) === want) return norm(v);
    }
    return '';
  }

  /* سلسلة الصور: صورة الأدمن، بعدها لقطة الجوّ، وبعدها أول صور المنتجات */
  function coverFor(key, items, coverId) {
    var list = [], i, u;
    u = safeUrl(adminCover(key));
    if (u) list.push(u);
    var pick = byId(coverId);
    u = pick ? safeUrl(imgOf(pick)) : '';
    if (u && list.indexOf(u) === -1) list.push(u);
    var auto = imgChain(items, 4);
    for (i = 0; i < auto.length && list.length < 4; i++) {
      u = safeUrl(auto[i]);
      if (u && list.indexOf(u) === -1) list.push(u);
    }
    return list;
  }

  /* ---------- قطع الواجهة ---------- */
  function imgHTML(urls, alt) {
    if (!urls || !urls.length) return '';
    return '<img src="' + esc(urls[0]) + '" alt="' + esc(alt || '') + '" loading="lazy" decoding="async"' +
      ' data-td632-img="1" data-td632-fb="' + esc(urls.slice(1).join('|')) + '">';
  }

  function tileHTML(name, count, items, coverId, kind, key) {
    var urls = coverFor(key, items, coverId);
    return '<button type="button" class="td632-t" data-td632-' + kind + '="' + esc(name) + '"' +
      ' aria-label="' + esc(name) + '">' +
      '<span class="td632-ph">' + imgHTML(urls, name) + '</span>' +
      '<span class="td632-n">' + esc(name) + '</span></button>';
  }

  function railHTML(cats, active) {
    var out = cats.map(function (c) {
      var urls = coverFor(c.name, c.items, RAILCOVER[c.name]);
      return '<button type="button" class="td632-r" data-td632-cat="' + esc(c.name) + '"' +
        (c.name === active ? ' aria-current="true"' : '') + '>' +
        '<span class="td632-rimg">' + imgHTML(urls, '') + '</span>' +
        '<b>' + esc(c.name) + '</b></button>';
    }).join('');
    return '<div class="td632-rail" role="tablist" aria-label="الأقسام">' + out + '</div>';
  }

  function headHTML(title) {
    return '<div class="td632-h"><h1>' + esc(title) + '</h1></div>';
  }

  function rootHTML() {
    var cats = buildTree();
    if (!cats.length) {
      return '<div class="td632" dir="rtl"><div class="td632-empty">' +
        (products().length ? 'لا توجد أقسام بعد.' : 'جارٍ تحميل الأقسام…') + '</div></div>';
    }
    return '<div class="td632" dir="rtl">' + railHTML(cats, '') +
      '<div class="td632-main">' +
      headHTML('الفئات') +
      '<div class="td632-grid">' +
      cats.map(function (c) {
        return tileHTML(c.name, c.count, c.items, RAILCOVER[c.name], 'cat', c.name);
      }).join('') +
      '</div></div></div>';
  }

  function catHTML(name) {
    var g = findCat(name);
    if (!g) return rootHTML();
    return '<div class="td632" dir="rtl">' + railHTML(buildTree(), g.name) +
      '<div class="td632-main">' +
      headHTML(g.name) +
      '<div class="td632-grid">' +
      g.subs.map(function (s) {
        return tileHTML(s.name, s.items.length, s.items, AMB[g.name + '/' + s.name], 'sub', g.name + '/' + s.name);
      }).join('') +
      '</div>' +
      '<button type="button" class="td632-cta" data-td632-all="' + esc(g.name) + '">' +
      'عرض كل منتجات ' + esc(g.name) + '</button>' +
      '</div></div>';
  }

  function pcardHTML(p) {
    var urls = imgChain([p], 2);
    return '<button type="button" class="td632-p" data-td632-pid="' + esc(p.id) + '">' +
      '<span class="td632-pi">' + imgHTML(urls, p.name) + '</span>' +
      '<span class="td632-pn">' + esc(p.name) + '</span></button>';
  }

  function prodHTML(cat, sub) {
    var g = findCat(cat);
    if (!g) return rootHTML();
    var s = sub ? findSub(cat, sub) : null;
    var items = s ? s.items : g.items;
    var title = s ? s.name : ('كل ' + g.name);
    return '<div class="td632" dir="rtl">' + railHTML(buildTree(), g.name) +
      '<div class="td632-main">' +
      headHTML(title) +
      '<div class="td632-pgrid">' + items.map(pcardHTML).join('') + '</div>' +
      '</div></div>';
  }

  /* ---------- الصور: تلاشي عند الجاهزية، وبديل عند الفشل، وبلا أيقونة ---------- */
  function markOn(img) {
    if (img && img.classList) img.classList.add('td632-on');
  }
  function hydrate() {
    var b = bodyEl();
    if (!b) return;
    var imgs = b.querySelectorAll('img[data-td632-img]'), i;
    for (i = 0; i < imgs.length; i++) {
      if (imgs[i].complete && imgs[i].naturalWidth > 0) markOn(imgs[i]);
    }
  }
  function wireImages() {
    var b = bodyEl();
    if (!b || b.__td632Img) return;
    b.__td632Img = 1;
    b.addEventListener('load', function (e) {
      var t = e.target;
      if (!t || t.tagName !== 'IMG' || !t.getAttribute('data-td632-img')) return;
      markOn(t);
    }, true);
    b.addEventListener('error', function (e) {
      var t = e.target;
      if (!t || t.tagName !== 'IMG' || !t.getAttribute('data-td632-img')) return;
      var rest = String(t.getAttribute('data-td632-fb') || '').split('|').filter(Boolean);
      if (rest.length) {
        t.setAttribute('data-td632-fb', rest.slice(1).join('|'));
        var next = rest[0];
        setTimeout(function () {
          /* منسبق معالج الموقع العام حتى ما يحط شعار المتجر مكان الصورة */
          t.removeAttribute('data-td-fb');
          t.removeAttribute('data-td-orig-retry');
          try { t.style.objectFit = ''; t.style.padding = ''; t.style.background = ''; } catch (_) {}
          t.setAttribute('src', next);
        }, 0);
        return;
      }
      /* خلصت البدائل: منخلي البلوك الملوّن ناعم بلا أي أيقونة أو شعار */
      t.removeAttribute('data-td632-fb');
      setTimeout(function () {
        if (!(t.complete && t.naturalWidth > 0)) { try { t.style.visibility = 'hidden'; } catch (_) {} }
      }, 2200);
    }, true);
  }

  /* ---------- ربط الأحداث ---------- */
  function wireClicks() {
    var b = bodyEl();
    if (!b || b.__td632Click) return;
    b.__td632Click = 1;
    b.addEventListener('click', function (e) {
      var el = e.target;
      var hit = el && el.closest ? el.closest('[data-td632-cat],[data-td632-sub],[data-td632-all],[data-td632-pid]') : null;
      if (!hit) return;
      if (hit.hasAttribute('data-td632-pid')) {
        var id = hit.getAttribute('data-td632-pid');
        if (!id || typeof window.openProductModal !== 'function') return;
        liftProductModal();
        window.openProductModal(id);
        return;
      }
      if (hit.hasAttribute('data-td632-all')) {
        openCatAll(hit.getAttribute('data-td632-all'));
        return;
      }
      if (hit.hasAttribute('data-td632-sub')) {
        openSub(hit.getAttribute('data-td632-sub'));
        return;
      }
      openCat(hit.getAttribute('data-td632-cat'));
    });
  }

  function liftProductModal() {
    var pm = document.getElementById('productModal');
    if (!pm) return;
    pm.style.setProperty('z-index', '100000', 'important');
    if (pm.__td632Watch) return;
    pm.__td632Watch = 1;
    var obs = new MutationObserver(function () {
      if (!pm.classList.contains('hidden')) return;
      pm.style.removeProperty('z-index');
      pm.__td632Watch = 0;
      obs.disconnect();
    });
    obs.observe(pm, { attributes: true, attributeFilter: ['class'] });
  }
  function dropProductLift() {
    var pm = document.getElementById('productModal');
    if (pm && pm.classList.contains('hidden')) pm.style.removeProperty('z-index');
  }

  /* ---------- التنقل ---------- */
  function render() {
    var b = bodyEl();
    if (!b) return;
    if (view.level === 0) b.innerHTML = rootHTML();
    else if (view.level === 1) b.innerHTML = catHTML(view.cat);
    else b.innerHTML = prodHTML(view.cat, view.sub);
    wireImages();
    wireClicks();
    hydrate();
    b.scrollTop = 0;
    fillGap();
    if (!products().length) startPoll(); else stopPoll();
  }

  /* ---------- تعبئة الفراغ: «أحدث ما وصل في القسم» ----------
     بينعرض بس لما يبقى تحت الشبكة فراغ كبير. نفس كرت المنتج، بلا سعر،
     وبلا أي صورة أو ملف جديد. */
  function tsOf(p) {
    var m = String((p && p.id) || '').match(/(\d{10,})/);
    return m ? Number(m[1]) : 0;
  }
  function latestItems(g, n) {
    var arr = g.items.slice().sort(function (a, b) { return tsOf(b) - tsOf(a); });
    return arr.slice(0, Math.min(n || 8, arr.length));
  }
  function fillGap() {
    var b = bodyEl();
    if (!b) return;
    var old = b.querySelector('.td632-recent');
    if (old) old.remove();
    if (view.level !== 1) return;
    var g = findCat(view.cat);
    if (!g) return;
    var anchor = b.querySelector('.td632-cta');
    if (!anchor) return;
    var space = b.getBoundingClientRect().bottom - anchor.getBoundingClientRect().bottom - 26;
    if (space < 160) return;
    var items = latestItems(g, 8);
    if (!items.length) return;
    /* قدّ الشريط على قدّ الفراغ بالضبط: ارتفاع الكرت محسوب، فما بيطلع سكرول
       وما بيضل فراغ كبير. نفس كرت المنتج، بلا سعر. */
    var h = Math.max(110, Math.min(230, space - 49));
    var w = Math.round(h * 0.75);
    var wrap = document.createElement('div');
    wrap.className = 'td632-recent';
    wrap.innerHTML = '<h2>أحدث ما وصل في ' + esc(g.name) + '</h2>' +
      '<div class="td632-rev" style="--td632-w:' + w + 'px;--td632-h:' + h + 'px">' +
      items.map(pcardHTML).join('') + '</div>';
    anchor.parentNode.insertBefore(wrap, anchor.nextSibling);
    hydrate();
    fitShelf();
    /* الخط العربي بيوصل متأخّر فبيكبر الهيدر والزر: نعيد الضبط بعد ما يجهز */
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(function () { if (view.level === 1) fitShelf(); });
    }
  }

  /* يقصّ ارتفاع الشريط كرمال الفراغ الحقيقي، فما بيطلع سكرول وما بيضل فراغ */
  function fitShelf() {
    var b = bodyEl();
    if (!b) return;
    var wrap = b.querySelector('.td632-recent');
    if (!wrap) return;
    var rev = wrap.querySelector('.td632-rev');
    if (!rev) return;
    var k, over, h, bottom;
    for (k = 0; k < 4; k++) {
      bottom = Math.min(b.getBoundingClientRect().bottom, window.innerHeight || 1e9);
      over = wrap.getBoundingClientRect().bottom + 10 - bottom;
      if (over <= 0) break;
      h = parseFloat(rev.style.getPropertyValue('--td632-h')) || 150;
      h = Math.max(88, Math.round(h - over));
      rev.style.setProperty('--td632-h', h + 'px');
      rev.style.setProperty('--td632-w', Math.round(h * 0.75) + 'px');
    }
  }

  function openCat(name) {
    var g = findCat(name);
    if (!g) return;
    view.level = 1; view.cat = g.name; view.sub = '';
    render();
  }
  function openSub(name) {
    var s = findSub(view.cat, name);
    if (!s) return;
    view.level = 2; view.sub = s.name;
    render();
  }
  function openCatAll(name) {
    var g = findCat(name);
    if (!g) return;
    view.level = 2; view.cat = g.name; view.sub = '';
    render();
  }

  function goBack() {
    if (view.level === 2) {
      if (view.sub) { view.level = 1; view.sub = ''; render(); return; }
      view.level = 1; view.cat = view.cat; view.sub = ''; render(); return;
    }
    if (view.level === 1) { view.level = 0; view.cat = ''; render(); return; }
    if (typeof window.closeAllCatsModal === 'function') window.closeAllCatsModal();
    else hide();
  }

  function hide() {
    var m = modalEl();
    if (m) m.style.display = 'none';
    document.documentElement.classList.remove('td-cats-lock');
    document.body.classList.remove('td-cats-lock');
    document.body.style.overflow = '';
  }

  /* ---------- انتظار البيانات ---------- */
  function stopPoll() { if (pollTimer) { clearInterval(pollTimer); pollTimer = null; } }
  function startPoll() {
    stopPoll();
    pollTries = 0;
    pollTimer = setInterval(function () {
      pollTries++;
      if (!isOpen()) { stopPoll(); return; }
      if (products().length) { stopPoll(); render(); return; }
      if (pollTries > 60) stopPoll();
    }, 400);
  }

  /* ---------- الفتح ---------- */
  window.openAllCatsModal = function () {
    var wasOpen = isOpen();
    dropProductLift();
    view.level = 0; view.cat = ''; view.sub = '';
    render();
    var m = modalEl();
    if (m) m.style.display = 'flex';
    document.documentElement.classList.add('td-cats-lock');
    document.body.classList.add('td-cats-lock');
    document.body.style.overflow = 'hidden';
    if (!wasOpen) { try { history.pushState({ tdOverlay: 'cats' }, ''); } catch (e) {} }
  };

  window.tdCatsBackAction = function () { goBack(); };
  window.renderSplitAllCats = function () { if (isOpen()) render(); };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      if (isOpen()) render();
    }, { once: true });
  }
})();


/* ==== modules/v633-specs.js ==== */
/* ===== TrendAB v633 — قسم «المواصفات» مطوي: سطرين افتراضياً + «عرض المزيد» =====
   يشتغل على قائمة المواصفات الموجودة (#modalSpecsList) بلا أي لمس لكودها:
   بيلفّها بحاوية بتقصّ الارتفاع على قدّ سطرين، وبيضيف زر واحد بيرفع القصّ ويرجّعه.
   • مطوي افتراضياً، وبينفتح وبينطوي.
   • بلا أرقام وبلا ذهبي — سهم صغير بيتقلب.
   • إذا المواصفات بتفوت بسطرين، أو المنتج بلا مواصفات، ما بيبين أي زر ولا شي.
   • بلا auto-refresh وبلا لمس الرجوع أو البحث أو السلة. */
(function () {
  'use strict';
  if (window.__tdV633Specs) return;
  window.__tdV633Specs = 1;

  var CHEV = '<svg class="td633-ch" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';
  var MORE = 'عرض المزيد';
  var LESS = 'عرض أقل';

  function id(x) { return document.getElementById(x); }
  function shown(el) {
    if (!el || el.classList.contains('hidden')) return false;
    var cs = getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden';
  }

  /* ارتفاع أول سطرين من القائمة، من القياس الحقيقي (سواء كانت صفوف div أو li أو جدول) */
  function rowsHeight(ul) {
    var a = ul.children[0], b = ul.children[1], h;
    if (a && b) {
      h = b.getBoundingClientRect().bottom - a.getBoundingClientRect().top;
      if (h > 8) return Math.round(h);
    }
    var trs = ul.querySelectorAll('tr');
    if (trs.length >= 2) {
      h = trs[1].getBoundingClientRect().bottom - trs[0].getBoundingClientRect().top;
      if (h > 8) return Math.round(h);
    }
    return 0;
  }

  function ensureWrap(ul) {
    var p = ul.parentNode;
    if (p && p.classList && p.classList.contains('td633-wrap')) return p;
    var w = document.createElement('div');
    w.className = 'td633-wrap';
    p.insertBefore(w, ul);
    w.appendChild(ul);
    return w;
  }

  function ensureBtn(wrap) {
    var b = id('td633More');
    if (b) return b;
    b = document.createElement('button');
    b.type = 'button';
    b.id = 'td633More';
    b.className = 'td633-more';
    b.setAttribute('aria-expanded', 'false');
    b.innerHTML = '<span class="td633-t">' + MORE + '</span>' + CHEV;
    b.addEventListener('click', function () {
      var w = id('modalSpecsList');
      w = w && w.parentNode;
      if (!w || !w.classList || !w.classList.contains('td633-wrap')) return;
      setOpen(w, !w.classList.contains('td633-open'));
    });
    wrap.parentNode.insertBefore(b, wrap.nextSibling);
    return b;
  }

  function setOpen(wrap, open) {
    var ul = id('modalSpecsList');
    var btn = id('td633More');
    if (!ul || !wrap) return;
    var h2 = parseInt(wrap.getAttribute('data-h2'), 10) || 0;
    var full = ul.scrollHeight + 2;
    if (open) {
      wrap.classList.add('td633-open');
      wrap.style.maxHeight = full + 'px';
    } else {
      wrap.classList.remove('td633-open');
      wrap.style.maxHeight = h2 ? h2 + 'px' : '';
    }
    if (btn) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      var t = btn.querySelector('.td633-t');
      if (t) t.textContent = open ? LESS : MORE;
    }
  }

  var busy = false;

  function apply() {
    if (busy) return;
    var box = id('modalSpecsBox'), ul = id('modalSpecsList');
    if (!box || !ul) return;
    busy = true;
    try {
      var btn = id('td633More');
      var has = ul.children.length > 0 && String(ul.textContent || '').trim().length > 0;
      if (!has || !shown(box)) {
        if (btn) btn.style.display = 'none';
        return;
      }
      var wrap = ensureWrap(ul);
      var h2 = rowsHeight(ul);
      var full = ul.scrollHeight + 2;
      if (!h2 || full <= h2 + 3) {
        /* ما في شي ينطوي */
        wrap.removeAttribute('data-h2');
        if (wrap.style.maxHeight) wrap.style.maxHeight = '';
        if (wrap.classList.contains('td633-open')) setOpen(wrap, false);
        if (btn) btn.style.display = 'none';
        return;
      }
      wrap.setAttribute('data-h2', String(h2));
      btn = ensureBtn(wrap);
      btn.style.display = '';
      var open = wrap.classList.contains('td633-open');
      var want = (open ? full : h2) + 'px';
      if (wrap.style.maxHeight !== want) wrap.style.maxHeight = want;
      if (btn.getAttribute('aria-expanded') !== (open ? 'true' : 'false')) {
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        var t = btn.querySelector('.td633-t');
        if (t) t.textContent = open ? LESS : MORE;
      }
    } catch (e) {
    } finally {
      busy = false;
    }
  }

  function boot() {
    apply();
    var modal = id('productModal') || document.body;
    try {
      new MutationObserver(function () { apply(); })
        .observe(modal, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
    } catch (e) {}
    window.addEventListener('resize', function () { apply(); });
    window.addEventListener('orientationchange', function () { setTimeout(apply, 220); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* إعادة ضبط بعد أي فتح منتج أو تبديل ثيم */
  setTimeout(apply, 400);
  setTimeout(apply, 1500);
})();


/* ==== modules/v634-fixes.js ==== */
/* ===== TrendAB v634 — إصلاحات: بلا أعداد · تحميل ١٢ + «عرض المزيد» · بلا تراكب · صور كاملة =====
   إضافي فقط: ما بيمسّ أي كود قديم. بيشتغل على الـ DOM اللي بيرسمه الموقع. */
(function () {
  'use strict';
  if (window.__tdV634) return;
  window.__tdV634 = 1;

  var STEP = 12;
  var LIM = { cat: STEP, home: STEP };
  var busy = false;

  function id(x) { return document.getElementById(x); }
  function on(el) { return !!el && !el.classList.contains('hidden'); }

  /* ---------- ١) شيل كل أعداد المنتجات ---------- */
  var PURE = /^[\s]*(?:[\u0660-\u0669\d][\u0660-\u0669\d,،.]*\s*منتج(?:اً|ات|ين|ان|ا)?|منتج واحد|منتجان|منتجات|عرض منتج واحد|عرض منتجين|عرض منتجات)[\s]*$/;
  var NUM = /[\u0660-\u0669\d][\u0660-\u0669\d,،.]*\s*منتج(?:اً|ات|ين|ان|ا)?/g;
  var PAREN = /[\s]*[\(（]\s*[\u0660-\u0669\d][\u0660-\u0669\d,،.]*\s*[\)）]/g;

  function pillish(el) {
    if (!el || el.nodeType !== 1) return false;
    var cs = getComputedStyle(el);
    return (cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent') ||
      parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderRadius) >= 6;
  }

  function stripCounts(root) {
    if (!root || !root.ownerDocument) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        var tag = p.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'INPUT' || tag === 'TEXTAREA') return NodeFilter.FILTER_REJECT;
        return /منتج/.test(n.nodeValue || '') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [], n;
    while ((n = w.nextNode())) nodes.push(n);
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i], t = node.nodeValue || '', p = node.parentElement;
      if (PURE.test(t)) {
        node.nodeValue = '';
        if (p && !p.textContent.trim() && pillish(p)) p.classList.add('td634-num-pill');
        continue;
      }
      var s = t.replace(NUM, '').replace(PAREN, '').replace(/\s{2,}/g, ' ').trim();
      if (s !== t.trim()) {
        node.nodeValue = s ? ' ' + s + ' ' : '';
        if (!s && p && pillish(p) && !p.textContent.trim()) p.classList.add('td634-num-pill');
      }
    }
  }

  /* ---------- ٢) الرئيسية ولا لأ ---------- */
  function markHome() {
    var inCat = document.body.classList.contains('td-in-cat');
    var catPage = id('tdCategoryPage');
    var catOpen = on(catPage) && catPage.getBoundingClientRect().height > 0;
    var active = String(window.activeCategory || 'الكل');
    var quick = String(window._quickFilter || 'all');
    var search = String(window.searchQuery || '').trim();
    var notHome = inCat || catOpen || active !== 'الكل' || quick !== 'all' || !!search;
    document.body.classList.toggle('td634-not-home', notHome);
  }

  /* ---------- ٣) صور الساعات والإلكترونيات: contain بلا قص ---------- */
  var WATCH = /ساع|إلكترون|الكترون|smart|watch|blackview|zeblaze|btalk|amazfit|tws|airpods|سماع/i;
  function productOf(card) {
    var pid = card.getAttribute('data-vp-pid') || card.getAttribute('data-pid') || card.getAttribute('data-id');
    var ps = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    if (pid) for (var i = 0; i < ps.length; i++) if (String(ps[i].id) === String(pid)) return ps[i];
    var nm = (card.textContent || '');
    return WATCH.test(nm) ? { name: nm } : null;
  }
  function markContain(root) {
    var cards = root.querySelectorAll ? root.querySelectorAll('.pc, .product-card, article') : [];
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      if (c.dataset.td634c === '1') continue;
      c.dataset.td634c = '1';
      var p = productOf(c);
      if (!p) continue;
      var txt = String((p.category || '') + ' ' + (p.subCategory || '') + ' ' + (p.name || ''));
      if (!WATCH.test(txt)) continue;
      var wrap = c.querySelector('.pc-img-wrap') || (c.querySelector('img') && c.querySelector('img').parentElement);
      if (wrap) wrap.classList.add('td634-contain');
    }
  }

  /* ---------- ٤) تحميل ١٢ + «عرض المزيد» ---------- */
  function cardsOf(grid) {
    if (!grid) return [];
    return Array.prototype.slice.call(grid.querySelectorAll('.pc, .product-card, article'));
  }

  function applyLimit(grid, limit, wrapHost) {
    var cards = cardsOf(grid);
    for (var i = 0; i < cards.length; i++) {
      cards[i].classList.toggle('td634-card-off', i >= limit);
    }
    try {
      var cols = grid.querySelectorAll('.td-wf-col');
      for (var k = 0; k < cols.length; k++) {
        cols[k].style.height = '';
        cols[k].style.minHeight = '';
      }
      if (typeof window.tdLayoutWaterfall === 'function') window.tdLayoutWaterfall(grid);
    } catch (e) {}
    return cards.length;
  }

  function moreBtn(host, key, grid, underBtn) {
    var wrap = host.querySelector('.td634-more-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'td634-more-wrap';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'td634-more';
      b.textContent = 'عرض المزيد';
      b.addEventListener('click', function () {
        LIM[key] += STEP;
        var rendered = cardsOf(grid).length;
        if (LIM[key] > rendered && underBtn && underBtn.isConnected) {
          underBtn.click();
          setTimeout(function () { sync(key); }, 260);
          setTimeout(function () { sync(key); }, 700);
        }
        sync(key);
      });
      wrap.appendChild(b);
      host.appendChild(wrap);
    }
    return wrap;
  }

  function sync(key) {
    var grid, host, underBtn = null;
    if (key === 'cat') {
      grid = id('tdCatPageGrid');
      if (!grid) return;
      host = grid.parentElement || grid;
      underBtn = id('tdCatPageMoreBtn');
      if (underBtn) underBtn.style.display = 'none';
      var sent = id('tdCatPageMoreWrap');
      if (sent) sent.style.display = 'none';
    } else {
      grid = id('productGrid');
      if (!grid) return;
      host = grid.parentElement || grid;
      var sb = id('shopLoadMoreBtn'), ss = id('shopLoadMoreSentinel');
      if (sb) sb.style.display = 'none';
      if (ss) ss.style.display = 'none';
    }
    var total = cardsOf(grid).length;
    var limit = Math.min(LIM[key], total);
    applyLimit(grid, limit, host);
    var wrap = moreBtn(host, key, grid, underBtn);
    var hasMore = (limit < total) || (underBtn && underBtn.isConnected && /تحميل|المزيد/.test(underBtn.textContent || ''));
    wrap.style.display = (total > STEP && hasMore) ? 'flex' : 'none';
    if (wrap.firstChild) wrap.firstChild.textContent = 'عرض المزيد';
  }

  /* ---------- التشغيل ---------- */
  var t = null;
  function run() {
    if (busy) return;
    busy = true;
    try {
      markHome();
      stripCounts(document.body);
      markContain(document.body);
      sync('cat');
      sync('home');
    } catch (e) {
    } finally {
      busy = false;
    }
  }
  function soon() { if (t) clearTimeout(t); t = setTimeout(run, 60); }

  function boot() {
    run();
    try {
      new MutationObserver(soon).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
    } catch (e) {}
    document.addEventListener('click', function () { setTimeout(run, 120); setTimeout(run, 500); }, true);
    window.addEventListener('resize', soon);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  setTimeout(run, 500);
  setTimeout(run, 1500);
  setTimeout(run, 3000);
})();


/* ==== modules/v635-fixes.js ==== */
/* ===== TrendAB v635 — إصلاحان: زر الرجوع من المنتج داخل صفحة الأقسام + تصحيح ربط المنتجات بفئاتها =====
   إضافي فقط: ما بيمسّ أي ملف قديم ولا أي دالة موجودة إلا بغلاف فوقها. */
(function () {
  'use strict';
  if (window.__tdV635) return;
  window.__tdV635 = 1;

  function norm(v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); }
  function id(x) { return document.getElementById(x); }

  /* ================= ١) تصحيح الفئات: خريطة مشروطة =================
     كل مدخل: المنتج، فئته الغلط يلي منعرفها، وفئته الصح.
     الشرط: ما بنلمس المنتج إلا إذا كان لسا بالغلط بالضبط.
     إذا صاحب المتجر صلّحه من لوحة الإدارة، الشرط ما بيتحقق وبينطفئ المدخل لحاله.
     بلا فئة جديدة، بلا حذف فئة، بلا إعادة تسمية: كل الأهداف أنواع موجودة أصلاً. */
  var FIX = {
    /* أطفال في قسم النسائي */
    'p_1796591985865': { cat: 'أطفال', sub: 'أطقم', fromCat: 'نسائي', fromSub: 'جاكيتات ومعاطف' },
    /* طقم شرعي (طقم لا عباية) */
    'p_1798052670992': { cat: 'نسائي', sub: 'أطقم', fromCat: 'نسائي', fromSub: 'عباية' },
    /* ملاحظة: p_1798049976140 «بيجامة مخمل سوفت وجهين مبطن دبل» ما انلمس — اسمها ووصفها بيجامة
       وكل صورها نظارات شمسية. تباين ببيانات المنتج نفسه، وبيحتاج قرار صاحب المتجر. */
    /* كارديغان كان تحت «فساتين» */
    'p_1796673203906': { cat: 'نسائي', sub: 'جاكيتات ومعاطف', fromCat: 'نسائي', fromSub: 'فساتين' },
    /* عباية كانت تحت «فساتين» */
    'p_1795803636037': { cat: 'نسائي', sub: 'عباية', fromCat: 'نسائي', fromSub: 'فساتين' },
    /* طقم بيجامة كان تحت «بلوزات وقمصان» */
    'p_1796422495184': { cat: 'نسائي', sub: 'بيجاما', fromCat: 'نسائي', fromSub: 'بلوزات وقمصان' },
    /* جاكيت كان تحت «بلوزات وقمصان» */
    'p_1795375090465': { cat: 'نسائي', sub: 'جاكيتات ومعاطف', fromCat: 'نسائي', fromSub: 'بلوزات وقمصان' },
    /* «منوعات» بتنشال: الثلاثة لمنوعات موجودة أصلاً */
    'p_1797881287675': { cat: 'إكسسوارات', sub: 'أقراط', fromCat: 'إكسسوارات', fromSub: 'منوعات' },
    'p_1797709127046': { cat: 'إكسسوارات', sub: 'حقيبة نسائية', fromCat: 'إكسسوارات', fromSub: 'منوعات' },
    'p_1795956601394': { cat: 'نسائي', sub: 'أفرول', fromCat: 'نسائي', fromSub: 'منوعات' }
  };

  var fixesDone = 0;
  function applyFixes() {
    var ps = (window.state && Array.isArray(window.state.products)) ? window.state.products : null;
    if (!ps) return 0;
    var n = 0, i, p, f;
    for (i = 0; i < ps.length; i++) {
      p = ps[i];
      if (!p || !p.id) continue;
      f = FIX[String(p.id)];
      if (!f) continue;
      if (norm(p.category) !== norm(f.fromCat) || norm(p.subCategory) !== norm(f.fromSub)) continue;
      p.category = f.cat;
      p.subCategory = f.sub;
      n++;
    }
    fixesDone += n;
    return n;
  }

  /* «منوعات» ما بتضل بقوائم الفئات الفرعية بأي مكان بالواجهة */
  function stripMisc() {
    var cfg = window.state && window.state.storeConfig;
    if (!cfg) return;
    var keys = ['dynamicSubCategories', 'customSubCategories', 'removedSubCategories'];
    for (var i = 0; i < keys.length; i++) {
      var a = cfg[keys[i]];
      if (!Array.isArray(a)) continue;
      var has = false, j;
      for (j = 0; j < a.length; j++) if (norm(a[j]) === 'منوعات') { has = true; break; }
      if (!has) continue;
      cfg[keys[i]] = a.filter(function (x) { return norm(x) !== 'منوعات'; });
    }
  }

  function catsOpen() {
    var m = id('allCatsModal');
    if (!m) return false;
    var cs = getComputedStyle(m);
    return !m.classList.contains('hidden') && cs.display !== 'none' && cs.visibility !== 'hidden';
  }

  function refreshCats() {
    try { if (catsOpen() && typeof window.renderSplitAllCats === 'function') window.renderSplitAllCats(); } catch (_) {}
  }

  function tick() {
    stripMisc();
    if (applyFixes()) refreshCats();
  }

  /* ================= ٢) زر الرجوع: منتج من صفحة الأقسام =================
     السبب: v630-nav بيسكّر كل «صفحة كاملة» قبل ما يفتح المنتج، وصفحة الأقسام
     من ضمنها — فبتنسكّر الأقسام كلها لحظة فتح المنتج، والرجوع بعدها بيطلع للرئيسية.
     الحل: وقت فتح منتج من داخل الأقسام، منمنع تدخّل الرجوع على الأقسام، فبتضل
     تحتها. الرجوع بعدها بيسكّر المنتج بس، وبيضل الواقف على الفئة. */
  var suppress = 0;

  function markProductOpen() {
    suppress = 1;
    setTimeout(function () { suppress = 0; }, 1600);
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || typeof t.closest !== 'function') return;
    if (t.closest('[data-td632-pid]')) markProductOpen();
  }, true);

  /* تنظيف إدخال التاريخ يلي بيضل معلّق إذا انسكّر المنتج بزر ✕ بدل الرجوع */
  var inPop = 0, popLock = 0;
  function prodEntry() {
    var s = window.history && window.history.state;
    if (!s || typeof s !== 'object') return false;
    return s.tdModal === 'product' || s.tdOverlay === 'product' || s.layer === 'productModal';
  }
  function onProdClosed() {
    if (!catsOpen()) return;
    if (Date.now() - inPop < 900) return;
    if (!prodEntry()) return;
    popLock = 1;
    try { history.back(); } catch (_) {}
    setTimeout(function () { popLock = 0; }, 1200);
  }
  window.addEventListener('popstate', function () { inPop = Date.now(); }, true);

  function wrapBackAction() {
    var cur = window.tdCatsBackAction;
    if (typeof cur !== 'function' || cur.__td635) return;
    var w = function () {
      if (suppress) return;             /* منتج عم يفتح من الأقسام: ما نلمس الأقسام */
      if (popLock) { popLock = 0; return; } /* إدخال تاريخ معلّق انشال */
      return cur.apply(this, arguments);
    };
    w.__td635 = 1;
    window.tdCatsBackAction = w;
  }

  function watchProduct() {
    var pm = id('productModal');
    if (!pm || pm.__td635) return;
    pm.__td635 = 1;
    if (!('MutationObserver' in window)) return;
    new MutationObserver(function () {
      if (!pm.classList.contains('hidden')) { suppress = 0; return; }
      onProdClosed();
    }).observe(pm, { attributes: true, attributeFilter: ['class'] });
  }

  /* ================= التشغيل ================= */
  function boot() {
    tick();
    wrapBackAction();
    watchProduct();
    /* v630 بيلفّ الدوال بعد التحميل وبعد ١٢٠٠ و٣٢٠٠ مللي — منعيد التلفّي بعدها */
    setTimeout(function () { wrapBackAction(); watchProduct(); tick(); }, 400);
    setTimeout(function () { wrapBackAction(); watchProduct(); tick(); }, 1400);
    setTimeout(function () { wrapBackAction(); watchProduct(); tick(); }, 3400);
    setInterval(tick, 1500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();


/* ==== modules/v636-fixes.js ==== */
/* ===== TrendAB v636 — «عرض الكل» بترويسة كل قسم · زر «عرض المزيد» ما يطلع غلط · صور الأقسام كاملة داخل الكرت =====
   إضافي فقط: ما بيمسّ أي كود قديم. بيشتغل على الـ DOM اللي بيرسمه الموقع. */
(function () {
  'use strict';
  if (window.__tdV636) return;
  window.__tdV636 = 1;

  /* ================= ١) «عرض المزيد» ما يطلع إلا لما يكون في منتجات مخفية فعلاً =================
     زر شبكة المتجر (v634) كان يطلع بالرئيسية مع إنّ الشبكة نفسها مخفية كلياً تحت
     الأقسام — فكان يبين كأنه زر القسم يلي فوقه. القاعدة:
       - الشبكة مخفية أو ما إلها ظل بالصفحة  ⇒  الزر مخفي.
       - الشبكة ١٢ منتج أو أقل  ⇒  الزر مخفي.
     وإذا الشبكة ظاهرة وفيها أكثر من ١٢، الزر بيضل متل ما هو. */
  function fixPager() {
    var wraps = document.querySelectorAll('.td634-more-wrap');
    for (var i = 0; i < wraps.length; i++) {
      var w = wraps[i];
      var grid = w.previousElementSibling;
      var hide = true;
      if (grid && grid.querySelectorAll) {
        var cards = grid.querySelectorAll('.pc, article, .product-card');
        var shown = grid.offsetParent !== null && grid.getBoundingClientRect().height > 2;
        hide = !shown || cards.length <= 12;
      }
      if (hide) w.classList.add('td636-hide');
      else w.classList.remove('td636-hide');
    }
  }

  /* ================= ٢) «عرض الكل» بترويسة كل قسم =================
     نفس زر السهم الموجود أصلاً بالقسم (نفس السلوك بالحرف): منضيف زر نصّي
     «عرض الكل» بترويسة القسم، ومنخفّي السهم حتى ما يصير زرّين لنفس الشي. */
  function openSection(sec) {
    var arrow = sec.querySelector('.td610-more');
    if (arrow) { try { arrow.click(); return true; } catch (_) {} }
    try {
      var pidEl = sec.querySelector('[data-pid]');
      var pid = pidEl ? pidEl.getAttribute('data-pid') : '';
      var ps = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
      var p = null;
      for (var i = 0; i < ps.length; i++) if (String(ps[i].id) === String(pid)) { p = ps[i]; break; }
      var cat = p && p.category ? String(p.category) : '';
      if (cat && typeof window.handleCustomButton === 'function') { window.handleCustomButton('cat:' + cat); return true; }
    } catch (_) {}
    return false;
  }

  function addShowAll() {
    var secs = document.querySelectorAll('.td610-sec');
    for (var i = 0; i < secs.length; i++) {
      var sec = secs[i];
      if (sec.querySelector('.td636-all')) continue;
      var head = sec.querySelector('.td610-headmain') || sec.querySelector('.td610-head');
      if (!head) continue;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'td636-all';
      b.textContent = 'عرض الكل';
      b.setAttribute('aria-label', 'عرض كل منتجات القسم');
      /* v645: كل زر لازم يقفل على قسمه — var sec كان بيخلي كلهم على آخر قسم */
      (function (s2, btn) {
        btn.addEventListener('click', function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          openSection(s2);
        });
      })(sec, b);
      head.appendChild(b);
      var arrow = sec.querySelector('.td610-more');
      if (arrow) arrow.classList.add('td636-arrow-off');
    }
  }

  /* ================= ٣) ولا منتج يختفي من الأقسام =================
     v634 كان بيعلّم كروت الأقسام بـ td634-card-off (يعني مخفية) لأنها حسب
     عدّاد شبكة تانية. الأقسام إلها عدّادها الخاص، فمنشيل العلامة عن كروتها. */
  function freeSectionCards() {
    var off = document.querySelectorAll('.td610-sec .td634-card-off');
    for (var i = 0; i < off.length; i++) off[i].classList.remove('td634-card-off');
  }

  /* ================= ٤) الصور يلي وقّفت: إعادة محاولة =================
     لما صورة تفشل مرة (نت بطيء أو قصّ الاتصال)، الموقع بيحطّ علامة td631-broken
     وبيبين شعار TrendAB مكانها — وما بيعيد المحاولة أبداً. هون منعيد التحميل
     من نفس الرابط (عبر نفس البروكسي يلي بيستعمله الموقع)، مرتين كحد أقصى. */
  function proxyUrl(u) {
    if (!u) return '';
    if (!/^https?:\/\//i.test(u)) return u;
    if (/wsrv\.nl/i.test(u)) return u;
    var m = u.match(/^https?:\/\/i\.ibb\.co\/(.+)$/i);
    if (m) return 'https://wsrv.nl/?url=' + encodeURIComponent('i.ibb.co/' + m[1]) + '&w=1040&we&output=webp&q=80';
    return u;
  }

  function markLoaded(img) {
    var w = img.parentElement;
    if (!w) return;
    w.classList.remove('td631-broken');
    w.classList.add('td-img-loaded');
    img.style.opacity = '1';
    img.classList.remove('td-wait-img');
  }

  function retryImages() {
    var wraps = document.querySelectorAll('.td631-broken');
    for (var i = 0; i < wraps.length; i++) {
      var w = wraps[i];
      var img = w.querySelector('img');
      if (!img) { w.classList.remove('td631-broken'); continue; }
      if (img.complete && img.naturalWidth > 0) { markLoaded(img); continue; }
      var tries = parseInt(img.getAttribute('data-td636try') || '0', 10);
      if (tries >= 2) continue;
      var ds = img.getAttribute('data-src') || img.getAttribute('data-data-orig') || '';
      var target = ds || img.getAttribute('src') || '';
      if (!target) { w.classList.remove('td631-broken'); continue; }
      img.setAttribute('data-td636try', String(tries + 1));
      img.loading = 'eager';
      img.onload = function () { markLoaded(this); };
      img.onerror = function () {
        if (this.parentElement) this.parentElement.classList.add('td631-broken');
      };
      img.src = proxyUrl(target);
      w.classList.remove('td631-broken');
      img.style.opacity = '1';
    }
  }

  /* ================= ٥) تسجيل الـservice worker برقم النسخة الجديد =================
     كان مسجّل ثابت على sw.js?v=409، فملف الـSW بيضل قديم والكاش بيخلط نسخ.
     منسجّله مرة تانية برقم v636 — نفس الـscope، فبيستبدل التسجيل القديم. */
  function bumpSW() {
    try {
      if (!('serviceWorker' in navigator) || !/^https?:/i.test(location.protocol)) return;
      navigator.serviceWorker.register('./sw.js?v=663', { updateViaCache: 'none' }).then(function (r) {
        try { if (r && r.update) r.update(); } catch (_) {}
      }).catch(function () {});
    } catch (_) {}
  }

  /* ================= التشغيل ================= */
  var t = null, busy = false;
  function run() {
    if (busy) return;
    busy = true;
    try {
      freeSectionCards();
      addShowAll();
      fixPager();
      retryImages();
    } catch (_) {} finally { busy = false; }
  }
  function soon() { if (t) clearTimeout(t); t = setTimeout(run, 180); }

  function boot() {
    run();
    try {
      new MutationObserver(soon).observe(document.body, { childList: true, subtree: true });
    } catch (_) {}
    document.addEventListener('click', function () { setTimeout(run, 140); setTimeout(run, 600); }, true);
    window.addEventListener('resize', soon);
    window.addEventListener('popstate', function () { setTimeout(run, 200); });
    bumpSW();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  setTimeout(run, 600);
  setTimeout(run, 1600);
  setTimeout(run, 3200);
})();


/* ==== modules/v637-fixes.js ==== */
/* === TrendAB v637 — deep-link + cart total + deals/search polish (additive only) === */
(function () {
  'use strict';

  /* ---------- 1) small ‹ arrow on every "عرض الكل" pill ---------- */
  function addArrows() {
    var list = document.querySelectorAll('.td636-all');
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      if (b.querySelector('.td637-arr')) continue;
      var s = document.createElement('span');
      s.className = 'td637-arr';
      s.setAttribute('aria-hidden', 'true');
      s.textContent = '\u2039';
      b.appendChild(s);
    }
  }
  var mo = null;
  function watchArrows() {
    addArrows();
    try {
      if (!mo && window.MutationObserver && document.body) {
        mo = new MutationObserver(function () { addArrows(); });
        mo.observe(document.body, { childList: true, subtree: true });
      }
    } catch (_) {}
  }

  /* ---------- 2) deep link /p/<id>/ -> /?p=<id> (backup; <head> does it first) ---------- */
  function normalizeDeepLink() {
    var m = /^\/p\/([^\/]+)\/?$/.exec(location.pathname || '');
    if (!m) return false;
    var id = m[1];
    try { id = decodeURIComponent(id); } catch (_) {}
    location.replace('/?p=' + encodeURIComponent(id));
    return true;
  }

  /* ---------- 3) cart total must equal the sum of the visible row prices ---------- */
  function patchCartTotals() {
    if (typeof window.tdFormatCartTotals !== 'function' || window.tdFormatCartTotals.__v637) return;
    var orig = window.tdFormatCartTotals;
    var fixed = function (cart, disc) {
      try {
        var r = Number(disc) > 0 ? Math.max(0, 1 - Number(disc) / 100) : 1, lS = 0, gS = 0;
        (cart || []).forEach(function (it) {
          var qty = Math.max(1, Number(it.qty || 1));
          var isG = (typeof window.tdIsGlobalCartItem === 'function') ? window.tdIsGlobalCartItem(it) : false;
          var rt = isG ? window.tdGetGlobalRate() : window.tdGetLocalRate();
          var unit = window.tdRoundSyp(Number(it.priceUsd || 0) * rt);
          if (r < 1) unit = window.tdRoundSyp(unit * r);
          var line = unit * qty;
          if (isG) gS += line; else lS += line;
        });
        var tot = lS + gS;
        return { primary: tot.toLocaleString('en-US') + ' ل.س', secondary: '', oldSyp: '' };
      } catch (_) { return orig.apply(window, arguments); }
    };
    fixed.__v637 = true;
    window.tdFormatCartTotals = fixed;
  }

  /* a card counts as shown when it is not hidden by the deals filter (display:none on the card) */
  function shownCards(grid) {
    var n = 0;
    if (!grid) return n;
    var cs = grid.querySelectorAll('[data-pid]');
    for (var i = 0; i < cs.length; i++) {
      if (window.getComputedStyle(cs[i]).display !== 'none') n++;
    }
    return n;
  }

  /* ---------- 4) deals tab: honest layout, no empty-looking section ---------- */
  function dealsPolish() {
    var grid = document.getElementById('productGrid');
    if (!grid) return;
    var on = !!window._dealsOnlyFilter;
    var cards = grid.querySelectorAll('[data-pid]');
    var vis = shownCards(grid);
    if (on && vis > 0 && vis <= 2) grid.classList.add('td637-deals-sparse');
    else grid.classList.remove('td637-deals-sparse');
    var note = document.getElementById('td637DealsNote');
    var rendered = cards.length > 0;
    if (on && rendered && vis === 0) {
      if (!note) {
        note = document.createElement('div');
        note.id = 'td637DealsNote';
        note.className = 'td637-deals-note';
        note.innerHTML = '<span>ما في تخفيضات فعّالة حالياً.</span><button type="button" class="td637-note-btn">تصفّح كل المنتجات</button>';
        note.querySelector('.td637-note-btn').addEventListener('click', function () {
          if (typeof window.goToStoreHome === 'function') window.goToStoreHome();
        });
        (grid.parentNode || grid).insertBefore(note, grid);
      }
    } else if (note) {
      note.parentNode && note.parentNode.removeChild(note);
    }
  }

  /* ---------- 6) cart rows must show unit x qty, the same number the total adds up ---------- */
  function fixCartRows() {
    var box = document.getElementById('cartItemsContainer');
    if (!box) return;
    var cart = (window.state && window.state.cart) || [];
    if (!cart.length || typeof window.formatSyp !== 'function') return;
    for (var i = 0; i < cart.length; i++) {
      var it = cart[i];
      var qty = Math.max(1, Number(it.qty || 1));
      if (qty < 2) continue;
      var isG = (typeof window.tdIsGlobalCartItem === 'function') ? window.tdIsGlobalCartItem(it) : false;
      var rt = isG ? window.tdGetGlobalRate() : window.tdGetLocalRate();
      var oldTxt = window.formatSyp(Number(it.priceUsd || 0) * qty, isG);
      var unit = window.tdRoundSyp(Number(it.priceUsd || 0) * rt);
      var newTxt = (unit * qty).toLocaleString('en-US') + ' ل.س';
      if (!oldTxt || oldTxt === newTxt) continue;
      var walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, null);
      var n;
      while ((n = walker.nextNode())) {
        if (n.nodeValue && n.nodeValue.indexOf(oldTxt) >= 0) {
          n.nodeValue = n.nodeValue.split(oldTxt).join(newTxt);
        }
      }
    }
  }

  /* ---------- 5) clearing a no-result search must bring the grid back ---------- */
  function searchGuard() {
    var inp = document.getElementById('searchInput');
    if (!inp || inp.__v637) return;
    inp.__v637 = 1;
    var t = null;
    inp.addEventListener('input', function () {
      clearTimeout(t);
      t = setTimeout(function () {
        var q = String(inp.value || '').trim();
        if (q) return;
        var grid = document.getElementById('productGrid');
        var shown = shownCards(grid);
        if (shown === 0 && typeof window.goToStoreHome === 'function') {
          try { window.goToStoreHome(); } catch (_) {}
        }
      }, 420);
    }, true);

    /* the search results live in their own modal: closing it must restore the shop grid */
    document.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      if (!t.closest('#tsrCloseBtn, .tsr-backdrop')) return;
      setTimeout(function () {
        var grid = document.getElementById('productGrid');
        var shown = shownCards(grid);
        if (shown === 0 && typeof window.goToStoreHome === 'function') {
          try { window.goToStoreHome(); } catch (_) {}
        }
      }, 220);
    }, true);
  }

  /* ---------- 7) search result counter: never leave an empty "()" ---------- */
  function cleanSearchLabel() {
    var el = document.getElementById('tsrCountLabel');
    if (!el) return;
    var txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!txt || txt === '()' || /\(\s*\)/.test(txt)) {
      var n = 0, g = document.getElementById('tsrGrid');
      if (g) n = g.querySelectorAll('[data-pid],.pc,article').length;
      el.textContent = 'نتائج البحث (' + n + ' منتج)';
    }
  }

  /* ---------- 8) filter drawer: apply button always carries the live count ---------- */
  function filterButtonCount() {
    var btn = document.getElementById('tfdApplyBtn');
    if (!btn) return;
    var txt = (btn.textContent || '').trim();
    if (/\(\d+\s*منتج\)/.test(txt)) return;
    var n = shownCards(document.getElementById('productGrid'));
    if (n > 0) btn.textContent = 'عرض النتائج (' + n + ' منتج)';
  }

  function pass() {
    try { dealsPolish(); } catch (_) {}
    try { fixCartRows(); } catch (_) {}
    try { cleanSearchLabel(); } catch (_) {}
    try { filterButtonCount(); } catch (_) {}
  }

  function bumpSW() {
    try {
      if (!('serviceWorker' in navigator)) return;
      navigator.serviceWorker.register('/sw.js?v=663', { updateViaCache: 'none' })
        .then(function (r) { try { r.update(); } catch (_) {} })
        .catch(function () {});
    } catch (_) {}
  }

  function boot() {
    bumpSW();
    normalizeDeepLink();
    patchCartTotals();
    watchArrows();
    searchGuard();
    pass();
    var n = 0;
    var iv = setInterval(function () {
      pass();
      if (++n > 24) clearInterval(iv);
    }, 500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { setTimeout(boot, 60); });

  /* re-apply after every cart render / filter change */
  try {
    var wrap = function (name) {
      var f = window[name];
      if (typeof f !== 'function' || f.__v637w) return;
      var w = function () { var r = f.apply(this, arguments); setTimeout(pass, 30); return r; };
      w.__v637w = true;
      window[name] = w;
    };
    wrap('renderCart');
    wrap('renderShop');
    wrap('renderNoonDealsStrip');
  } catch (_) {}
})();


/* ==== modules/v638-fixes.js ==== */
/* === TrendAB v638 — zero-dollar guard, coupon hint, desktop polish (additive only) === */
(function () {
  'use strict';

  /* ---------- 1) zero-dollar guard: no $ / USD / "دولار" in any visible text ---------- */
  var SKIP = /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|INPUT|CODE|PRE|OPTION)$/;
  var hits = [];
  window.__tdDollarHits = hits;

  function cleanText(node) {
    var v = node.nodeValue;
    if (!v) return;
    if (v.indexOf('$') === -1 && v.indexOf('USD') === -1 && v.indexOf('دولار') === -1) return;
    var out = v
      .replace(/(\d[\d.,]*)\s*\$/g, '$1 ل.س')
      .replace(/\$\s*(\d[\d.,]*)/g, '$1 ل.س')
      .replace(/\bUSD\b/g, 'ل.س')
      .replace(/دولار/g, 'ل.س');
    if (out !== v) {
      hits.push(v.slice(0, 80));
      node.nodeValue = out;
    }
  }

  function sweep(root) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || SKIP.test(p.nodeName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = walker.nextNode())) cleanText(n);
  }

  function guard() {
    sweep(document.body);
    try {
      if (!window.__tdDollarMO && window.MutationObserver) {
        var mo = new MutationObserver(function (recs) {
          for (var i = 0; i < recs.length; i++) {
            var r = recs[i];
            if (r.type === 'characterData') cleanText(r.target);
            else if (r.addedNodes) {
              for (var j = 0; j < r.addedNodes.length; j++) {
                var nd = r.addedNodes[j];
                if (nd.nodeType === 3) cleanText(nd);
                else if (nd.nodeType === 1) sweep(nd);
              }
            }
          }
        });
        mo.observe(document.body, { childList: true, subtree: true, characterData: true });
        window.__tdDollarMO = mo;
      }
    } catch (_) {}
  }

  /* ---------- 6) coupon: an empty field must say something ---------- */
  function couponHint() {
    var fn = window.tdApplyCartCoupon;
    if (typeof fn !== 'function' || fn.__v638) return;
    var wrapped = function () {
      var input = document.getElementById('tdCartCouponInput');
      var status = document.getElementById('tdCartCouponStatus');
      var val = input ? String(input.value || '').trim() : '';
      if (!val && status) {
        status.className = 'td638-coupon-hint';
        status.textContent = 'أدخل كود الخصم أولاً';
        status.style.display = '';
        return;
      }
      var r = fn.apply(this, arguments);
      if (status) status.style.display = '';
      return r;
    };
    wrapped.__v638 = true;
    window.tdApplyCartCoupon = wrapped;
  }

  function boot() {
    guard();
    couponHint();
    var n = 0;
    var iv = setInterval(function () {
      guard();
      couponHint();
      if (++n > 20) clearInterval(iv);
    }, 600);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { setTimeout(boot, 80); });
})();


/* ==== modules/v639-fixes.js ==== */
/* === TrendAB v639 — sub-category chips completeness (additive only) === */
(function () {
  'use strict';

  /* The category page chips row was missing subs that do have products
     (أطقم / عباية / أفرول under نسائي), so those products had no chip to reach them.
     Append any missing sub that actually has products in the active category. */

  function findRow() {
    var rows = document.querySelectorAll('.h-scroll');
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      var btns = r.querySelectorAll('button,a');
      if (btns.length < 2 || btns.length > 14) continue;
      var texts = [];
      for (var j = 0; j < btns.length; j++) texts.push(btns[j].textContent.trim());
      if (texts.indexOf('الكل') === -1) continue;
      if (r.getBoundingClientRect().width < 100) continue;
      var blocked = ['وصل حديثاً', 'التخفيضات', 'محلي سريع', 'عالمي', 'الأحدث', 'الأعلى خصماً',
                     'الأقل سعراً', 'الأعلى سعراً', 'تصفية', 'كل الأنواع'];
      var bad = false;
      for (var bb = 0; bb < texts.length; bb++) {
        if (blocked.indexOf(texts[bb]) !== -1) { bad = true; break; }
      }
      if (bad) continue;
      return r;
    }
    return null;
  }

  function chips() {
    var cat = window.activeCategory;
    if (!cat || cat === 'الكل') return;
    var row = findRow();
    if (!row) return;
    var ps = (window.state && window.state.products) || [];
    var subs = [];
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i];
      if (!p || p.hidden || p.isDraft) continue;
      if (String(p.category || '') !== String(cat)) continue;
      var s = String(p.subCategory || '').trim();
      if (!s || s === 'منوعات') continue;
      if (subs.indexOf(s) === -1) subs.push(s);
    }
    var have = {};
    var btns = row.querySelectorAll('button,a');
    for (var k = 0; k < btns.length; k++) have[btns[k].textContent.trim()] = 1;
    var added = 0;
    for (var m = 0; m < subs.length; m++) {
      var name = subs[m];
      if (have[name]) continue;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'td-v4-sort-pill td639-added';
      b.textContent = name;
      (function (sub) {
        b.addEventListener('click', function () {
          if (typeof window.__setStoreFilter === 'function') {
            window.__setStoreFilter(cat, sub, { dealsOnly: false });
          }
        });
      })(name);
      row.appendChild(b);
      have[name] = 1;
      added++;
    }
    window.__td639Added = added;
  }

  function boot() {
    var n = 0;
    var iv = setInterval(function () {
      try { chips(); } catch (_) {}
      if (++n > 24) clearInterval(iv);
    }, 650);
    document.addEventListener('click', function () { setTimeout(function () { try { chips(); } catch (_) {} }, 400); }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();


/* ==== modules/v641-fixes.js ==== */
/* === TrendAB v641 — plain "عرض الكل" trigger with a thin left chevron === */
(function () {
  'use strict';

  var SVG = '<svg class="td641-chev" viewBox="0 0 7 12" fill="none" stroke="currentColor" ' +
            'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<path d="M6 1L1.2 6 6 11"/></svg>';

  function fix(sel) {
    var list = document.querySelectorAll(sel);
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      if (b.querySelector('.td641-chev')) continue;
      var old = b.querySelector('.td637-arr');
      if (old && old.parentNode) old.parentNode.removeChild(old);
      b.insertAdjacentHTML('beforeend', SVG);
    }
  }

  function run() {
    fix('.td636-all');
    fix('.td-deals-all');
  }

  function boot() {
    run();
    try {
      if (window.MutationObserver && document.body) {
        var mo = new MutationObserver(function () { run(); });
        mo.observe(document.body, { childList: true, subtree: true });
      }
    } catch (_) {}
    var n = 0;
    var iv = setInterval(function () { run(); if (++n > 20) clearInterval(iv); }, 600);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();


/* ==== modules/v642-fixes.js ==== */
/* === TrendAB v642 — exactly one chevron on every "عرض الكل" trigger === */
(function () {
  'use strict';

  var SVG = '<svg class="td641-chev" viewBox="0 0 7 12" fill="none" stroke="currentColor" ' +
            'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<path d="M6 1L1.2 6 6 11"/></svg>';

  function once(el) {
    if (!el.querySelector('.td641-chev')) el.insertAdjacentHTML('beforeend', SVG);
    var extra = el.querySelectorAll('.td637-arr');
    for (var i = 0; i < extra.length; i++) {
      var s = extra[i];
      if (s.getAttribute('data-td642') === '1') continue;
      s.setAttribute('data-td642', '1');
      s.style.display = 'none';
      s.setAttribute('aria-hidden', 'true');
      s.textContent = '';
    }
    var svgs = el.querySelectorAll('.td641-chev');
    for (var k = 1; k < svgs.length; k++) svgs[k].parentNode.removeChild(svgs[k]);
  }

  function run() {
    var a = document.querySelectorAll('.td636-all');
    for (var i = 0; i < a.length; i++) once(a[i]);
    var d = document.querySelectorAll('.td-deals-all');
    for (var j = 0; j < d.length; j++) once(d[j]);
  }

  function boot() {
    run();
    try {
      if (window.MutationObserver && document.body) {
        var mo = new MutationObserver(function () { run(); });
        mo.observe(document.body, { childList: true, subtree: true });
      }
    } catch (_) {}
    var n = 0;
    var iv = setInterval(function () { run(); if (++n > 30) clearInterval(iv); }, 500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();


/* ==== modules/v644-fixes.js ==== */
/* === TrendAB v644 — browser Google sign-in must produce a Firebase ID token,
       and a sync PATCH must never delete the cloud cart/wishlist with null === */
(function () {
  'use strict';

  var AUTH_KEY = 'trendab_auth_v1';
  var GOOGLE_KEY = 'td_google_user';
  var RTDB = 'https://bushra-online-4f2d7-default-rtdb.firebaseio.com';

  function apiKey() {
    try {
      var cfg = (window.state && window.state.storeConfig) || {};
      var k = String(cfg.firebaseApiKey || '').trim();
      if (k) return k;
    } catch (_) {}
    return 'AIzaSyAx_wnozJ5s8H1hfjV6VwTM7Ikhc3pJTfo';
  }

  function read() {
    try { return JSON.parse(localStorage.getItem(AUTH_KEY) || 'null'); } catch (_) { return null; }
  }

  function save(obj) {
    try { localStorage.setItem(AUTH_KEY, JSON.stringify(obj)); } catch (_) {}
  }

  /* same session shape the password path writes */
  function sessionFrom(resp, fallbackEmail) {
    return {
      uid: resp.localId || resp.user_id || '',
      email: resp.email || fallbackEmail || '',
      idToken: resp.idToken || resp.id_token || '',
      refreshToken: resp.refreshToken || resp.refresh_token || '',
      exp: Date.now() + 1000 * (parseInt(resp.expiresIn || resp.expires_in || '3600', 10) - 60)
    };
  }

  /* 1) exchange the GIS access_token for a Firebase ID token */
  function exchange(accessToken, email) {
    if (!accessToken) return Promise.reject(new Error('NO_ACCESS_TOKEN'));
    var url = 'https://identitytoolkit.googleapis.com/v1/accounts:signInWithIdp?key=' + encodeURIComponent(apiKey());
    var body = {
      postBody: 'access_token=' + encodeURIComponent(accessToken) + '&providerId=google.com',
      requestUri: location.origin + '/',
      returnSecureToken: true
    };
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.idToken) throw new Error((j && j.error && j.error.message) || 'IDP_FAILED');
      var s = sessionFrom(j, email);
      save(s);
      /* keep the legacy key in sync so existing sync code finds a uid */
      try {
        var u = JSON.parse(localStorage.getItem(GOOGLE_KEY) || 'null') || {};
        u.uid = s.uid;
        u.email = s.email || u.email || '';
        localStorage.setItem(GOOGLE_KEY, JSON.stringify(u));
      } catch (_) {}
      return s;
    });
  }

  /* 2) refresh before expiry */
  function refresh() {
    var s = read();
    if (!s || !s.refreshToken) return Promise.reject(new Error('NO_SESSION'));
    var url = 'https://securetoken.googleapis.com/v1/token?key=' + encodeURIComponent(apiKey());
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ grant_type: 'refresh_token', refresh_token: s.refreshToken })
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.id_token) throw new Error('REFRESH_FAILED');
      var n = sessionFrom(j, s.email);
      n.uid = j.user_id || s.uid;
      save(n);
      return n;
    });
  }

  /* 3) one entry point for every sync path */
  function getIdToken() {
    var s = read();
    if (!s) return Promise.resolve('');
    if (s.idToken && s.exp && Date.now() < s.exp) return Promise.resolve(s.idToken);
    return refresh().then(function (n) { return n.idToken; }).catch(function () { return ''; });
  }

  function currentUid() {
    var s = read();
    if (s && s.uid) return s.uid;
    try {
      var g = JSON.parse(localStorage.getItem(GOOGLE_KEY) || 'null');
      if (g && g.uid) return g.uid;
    } catch (_) {}
    return '';
  }

  window.td644Exchange = exchange;
  window.td644IdToken = getIdToken;
  window.td644Uid = currentUid;

  /* 4) never send null for cart / wishlist: a PATCH with null deletes the key */
  function stripNulls(body) {
    if (typeof body !== 'string' || body.indexOf('null') === -1) return body;
    var obj;
    try { obj = JSON.parse(body); } catch (_) { return body; }
    if (!obj || typeof obj !== 'object') return body;
    var changed = false;
    ['cart', 'wishlist'].forEach(function (k) {
      if (k in obj && (obj[k] === null || typeof obj[k] === 'undefined')) {
        delete obj[k];
        changed = true;
      }
    });
    return changed ? JSON.stringify(obj) : body;
  }

  window.td644StripNulls = stripNulls;

  var nativeFetch = window.fetch ? window.fetch.bind(window) : null;
  if (nativeFetch) {
    window.fetch = function (input, init) {
      try {
        var url = typeof input === 'string' ? input : (input && input.url) || '';
        /* capture the GIS access token and exchange it */
        if (url.indexOf('oauth2/v3/userinfo') !== -1 && init && init.headers) {
          var h = init.headers;
          var auth = (h.Authorization || h.authorization || '');
          if (auth.indexOf('Bearer ') === 0) {
            var at = auth.slice(7);
            return nativeFetch(input, init).then(function (res) {
              try { exchange(at); } catch (_) {}
              return res;
            });
          }
        }
        if (init && init.body && (init.method === 'PATCH' || init.method === 'PUT') &&
            url.indexOf('/users/') !== -1) {
          var cleaned = stripNulls(init.body);
          if (cleaned !== init.body) {
            window.__td644Stripped = { before: init.body, after: cleaned, at: Date.now() };
          }
          init = Object.assign({}, init, { body: cleaned });
        }
      } catch (_) {}
      return nativeFetch(input, init);
    };
  }

  /* 5) existing sync code asks this first */
  var prev = window.tdGetGoogleIdToken;
  window.tdGetGoogleIdToken = function () {
    var s = read();
    if (s && s.idToken && s.exp && Date.now() < s.exp) return Promise.resolve(s.idToken);
    return getIdToken().then(function (t) {
      if (t) return t;
      try { return typeof prev === 'function' ? prev() : ''; } catch (_) { return ''; }
    });
  };
})();


/* ==== modules/v645-fixes.js ==== */
/* === TrendAB v645 — category circles must show photos again + fixed search placeholder === */
(function () {
  'use strict';

  /* ---------- 1) دوائر الفئات: صورة حقيقية دايماً ---------- */
  function catName(item) {
    var n = item.getAttribute('data-rail') || '';
    var lbl = item.querySelector('.td-rail-lbl, .td-rail-name, span:not(.td-rail-ico)');
    if (lbl && lbl.textContent.trim()) n = lbl.textContent.trim();
    if (!n) n = (item.getAttribute('aria-label') || '').split('—')[0].trim();
    return n.replace(/^جميع الفئات$/, 'الكل').trim();
  }

  function firstImage(cat) {
    var ps = (window.state && window.state.products) || [];
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i];
      if (!p || p.hidden || p.isDraft) continue;
      if (cat && cat !== 'الكل' && String(p.category || '') !== cat) continue;
      var img = p.image || (Array.isArray(p.images) && p.images[0]) || '';
      if (img) return img;
    }
    return '';
  }

  function proxied(u) {
    if (!u) return '';
    if (/^https?:\/\//i.test(u) && /i\.ibb\.co/i.test(u) && !/wsrv\.nl/i.test(u)) {
      return 'https://wsrv.nl/?url=' + encodeURIComponent('i.ibb.co/' + u.replace(/^https?:\/\/i\.ibb\.co\//i, '')) + '&w=200&we&output=webp&q=80';
    }
    return u;
  }

  function fillCircle(item) {
    var ico = item.querySelector('.td-rail-ico');
    if (!ico) return;
    var img = ico.querySelector('img');
    var cat = catName(item);
    if (!cat || cat === "الكل") return;
    var src = proxied(firstImage(cat));
    if (!src) return;
    if (!img) {
      img = document.createElement('img');
      img.className = 'td-rail-img';
      img.alt = cat;
      img.loading = 'lazy';
      img.decoding = 'async';
      ico.appendChild(img);
    }
    var cur = img.getAttribute('src') || '';
    /* صورة الشعار/الأيقونة مش صورة فئة — لازم تنبدل بصورة منتج حقيقية */
    var isLogo = /icon-\d+\.png|favicon|logo/i.test(cur);
    var broken = isLogo || item.querySelector('.td631-broken') || (img.complete && img.naturalWidth === 0 && cur);
    if (!cur || broken) {
      if (cur !== src) img.setAttribute('src', src);
      img.style.opacity = '1';
      img.style.visibility = 'visible';
      img.classList.remove('td-wait-img');
      var wrap = img.parentElement;
      if (wrap) { wrap.classList.remove('td631-broken'); wrap.classList.add('td-img-loaded'); }
    }
    /* أخفي الأيقونة البديلة إذا الصورة موجودة */
    var svg = ico.querySelector('svg');
    if (svg && img && img.getAttribute('src')) svg.style.display = 'none';
  }

  function circles() {
    var items = document.querySelectorAll('#tdCatRail .td-rail-item, #circularStoryRow .td-rail-item, .td-rail-item');
    for (var i = 0; i < items.length; i++) {
      try { fillCircle(items[i]); } catch (_) {}
    }
  }

  /* ---------- 2) placeholder البحث ثابت ---------- */
  function placeholder() {
    var FIX = 'ابحث في تريند أَب...';
    var i = document.getElementById('searchInput');
    if (i && i.placeholder !== FIX) i.placeholder = FIX;
    var j = document.getElementById('tdFullSearchInput');
    if (j && j.placeholder !== FIX) j.placeholder = FIX;
    var anim = document.querySelectorAll('.trendab-anim-ph');
    for (var k = 0; k < anim.length; k++) {
      if (anim[k].style.display !== 'none') anim[k].style.display = 'none';
    }
  }

  /* ---------- 3) شارة التوفر: على اليسار، ونص «بالطلب» للمنتج العالمي ---------- */
  function badge() {
    /* v647: النقل واللون صار مسؤولية v646-fixes.js — هون بنحدّث النص بس
       حتى ما تتنازع الوحدتين على مكان الشارة (كانت الرجفة من هون). */
    var p = window.selectedModalProduct;
    var glob = false;
    try {
      glob = (p && typeof window.tdIsGlobalProd === 'function') ? !!window.tdIsGlobalProd(p) : !!(p && (p.origin === 'global' || p.isGlobal || p.imported));
    } catch (_) {}
    var b = document.getElementById('tdModalStockBadge') || document.querySelector('#productModal .td-stock-badge');
    if (!b) return;
    var want = glob ? 'بالطلب' : (p && p.inStock === false ? '\u2715 غير متوفر' : '\u2713 متوفر');
    if (b.textContent.trim() !== want) b.textContent = want;
    b.classList.toggle('td645-badge-global', glob);
  }

  /* ---------- 4) صف فلاتر الصفحة: كان مقصوص من فوق وملزوق بالبطاقات ---------- */
  function sortBar() {
    var pills = document.querySelectorAll('.td-cat-sort-pill');
    for (var i = 0; i < pills.length; i++) {
      var bar = pills[i].parentElement;
      if (bar && !bar.classList.contains('td645-sortbar')) bar.classList.add('td645-sortbar');
    }
  }

  /* ---------- 5) صور الفئات الفرعية: مفتاح الأدمن فيه سلاش ----------
     فايربيس بيرفض مفاتيح فيها «/»، فالأدمن بيحفظ «نسائي--فساتين».
     v632 بيقرأ «نسائي/فساتين» بـadminCover وkeyNorm (ما بتشيل السلاش)،
     فما في ولا مفتاح بيطابق. هون منضيف نسخة السلاش على نفس خريطة الإعدادات. */
  var aliasDone = false;

  function safeKey(k) { return String(k || '').replace(/\//g, '--'); }

  function imageMap() {
    var st = window.state;
    var c = st && st.storeConfig;
    var m = c && c.categoryImages;
    return (m && typeof m === 'object') ? m : null;
  }

  function aliasKeys() {
    var m = imageMap();
    if (!m) return false;
    var changed = false, k, v, slash;
    for (k in m) {
      if (!Object.prototype.hasOwnProperty.call(m, k)) continue;
      v = m[k];
      if (typeof v !== 'string' || !v) continue;
      if (k.indexOf('--') === -1) continue;
      slash = k.replace(/--/g, '/');
      if (!m[slash]) { m[slash] = v; changed = true; }
    }
    return changed;
  }

  function coverUrl(u) {
    if (!u) return '';
    try {
      if (typeof window.__safeUrl === 'function') return window.__safeUrl(u, '') || u;
    } catch (_) {}
    return proxied(u) || u;
  }

  /* لو المربع انرسم قبل ما تنضاف المفاتيح، منحطّ صورة الأدمن بيدنا */
  function subCovers() {
    var m = imageMap();
    if (!m) return;
    var tiles = document.querySelectorAll('.td632-t[data-td632-sub]');
    if (!tiles.length) return;
    var active = document.querySelector('.td632-r[aria-current="true"]');
    var head = document.querySelector('.td632-h h1');
    var cat = (active && (active.getAttribute('data-td632-cat') || '').trim()) ||
              (head && head.textContent.trim()) || '';
    if (!cat) return;
    for (var i = 0; i < tiles.length; i++) {
      var sub = (tiles[i].getAttribute('data-td632-sub') || '').trim();
      if (!sub) continue;
      var raw = m[cat + '/' + sub] || m[safeKey(cat + '/' + sub)] || '';
      if (typeof raw !== 'string' || !raw) continue;
      var u = coverUrl(raw);
      if (!u) continue;
      var img = tiles[i].querySelector('img');
      if (!img) continue;
      if (img.getAttribute('src') !== u) {
        img.setAttribute('src', u);
        img.classList.remove('td631-broken');
        tiles[i].classList.remove('td631-broken');
      }
    }
  }

  function run() {
    try { circles(); } catch (_) {}
    try { placeholder(); } catch (_) {}
    try { badge(); } catch (_) {}
    try { sortBar(); } catch (_) {}
    try {
      if (aliasKeys() && !aliasDone && typeof window.renderSplitAllCats === 'function') {
        aliasDone = true;
        window.renderSplitAllCats();
      }
    } catch (_) {}
    try { subCovers(); } catch (_) {}
  }

  function boot() {
    run();
    var n = 0;
    var iv = setInterval(function () { run(); if (++n > 30) clearInterval(iv); }, 700);
    try {
      if (window.MutationObserver && document.body) {
        var t = null;
        new MutationObserver(function () { if (t) clearTimeout(t); t = setTimeout(run, 200); })
          .observe(document.body, { childList: true, subtree: true });
      }
    } catch (_) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { setTimeout(boot, 100); });
})();


/* ==== modules/v646-fixes.js ==== */
/* === TrendAB v646 — شارة التوفر على أقصى يسار صف الثقة + نقل بطاقة المعلومات تحت التقييمات ===
   الملف إضافي بحت: ما بيلمس أي كود قديم. */
(function () {
  'use strict';

  /* ---------- المنتج الحالي ---------- */
  function product() {
    var p = window.selectedModalProduct;
    if (p && typeof p === 'object' && (p.id || p.name)) return p;
    var id = p && typeof p === 'string' ? p : '';
    var ps = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    if (id) {
      for (var i = 0; i < ps.length; i++) if (String(ps[i].id) === String(id)) return ps[i];
    }
    return null;
  }

  /* ---------- عالمي / محلي: من حقل المنتج نفسه، مش من نص الصف ---------- */
  function isGlobal(p) {
    if (!p) return false;
    try {
      if (typeof window.tdIsGlobalProd === 'function') return !!window.tdIsGlobalProd(p);
    } catch (_) {}
    return p.origin === 'global' || !!p.isGlobal || !!p.imported;
  }

  /* ---------- ١) الشارة ---------- */
  function badge() {
    var p = product();
    var b = document.getElementById('tdModalStockBadge') ||
            document.querySelector('#productModal .td-stock-badge');
    if (!b) return;

    var glob = isGlobal(p);
    var want = glob ? 'بالطلب' : (p && p.inStock === false ? '\u2715 غير متوفر' : '\u2713 متوفر');
    if (b.textContent.trim() !== want) b.textContent = want;

    /* الكلاس دايماً — قبل كان بينضاف بس وقت النقل، فإذا الشارة أصلاً
       جوّا الصف ما كان يوصلها أي تنسيق وتبقى بالوسط. */
    b.classList.add('td645-badge');
    b.classList.toggle('td645-badge-global', glob);

    /* صف الثقة داخل نافذة المنتج: #modalTrustStrip.
       الشارة عنصر مباشر فيه وموضعها مطلق على أقصى اليسار (v646-fixes.css). */
    var strip = document.getElementById('modalTrustStrip');
    if (!strip) return;
    if (b.parentElement !== strip) strip.appendChild(b);
  }

  /* ---------- ٢) بطاقة المعلومات تحت التقييمات ---------- */
  function moveCard() {
    var card = document.getElementById('tdPolicyInfoCard');
    var rev = document.getElementById('tdReviewsBox');
    if (!card || !rev) return;
    if (!rev.parentElement || card.parentElement !== rev.parentElement) return;
    if (card.compareDocumentPosition(rev) & Node.DOCUMENT_POSITION_FOLLOWING) {
      rev.parentElement.insertBefore(card, rev.nextSibling);
    }
  }

  function run() {
    try { badge(); } catch (_) {}
    try { moveCard(); } catch (_) {}
  }

  /* الخطاف: نطبّق الشارة فوراً بعد كل فتح منتج — بلا انتظار الفاصل الزمني.
     هيك ما بيبقى في ولا لحظة بتطلع فيها «متوفر» على منتج عالمي. */
  function hook() {
    if (window.__td646Hook) return;
    if (typeof window.openProductModal !== 'function') return;
    window.__td646Hook = 1;
    var orig = window.openProductModal;
    window.openProductModal = function () {
      var r = orig.apply(this, arguments);
      try { run(); } catch (_) {}
      setTimeout(function () { try { run(); } catch (_) {} }, 60);
      return r;
    };
  }

  function boot() {
    hook();
    run();
    var n = 0;
    var iv = setInterval(function () { hook(); run(); if (++n > 8) clearInterval(iv); }, 500);
    try {
      if (window.MutationObserver && document.body) {
        var t = null;
        new MutationObserver(function () { if (t) clearTimeout(t); t = setTimeout(run, 200); })
          .observe(document.body, { childList: true, subtree: true });
      }
    } catch (_) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { setTimeout(boot, 120); });
})();


/* ==== modules/v647-fixes.js ==== */
/* === TrendAB v647 ===
   ١) لما apiBase فاضي أو غير صالح: نداءات الطلب وحالة الطلب تروح على عامل الذكاء
      https://trendab-ai.trendab-store.workers.dev بنفس العقد (/api/create-order, /api/order-status).
      بلا أي مساس بـstoreConfig أو فايربيس.
   ٢) رسائل فشل الطلب: فرق واضح بين فشل شبكة حقيقي وفشل من الخادم (تعديل نصّي بـcore-01-base.js).
   ٣) وقف رجفة الشارة: v645 ما بتتنازع مع v646 على مكان الشارة.
   ٤) احتواء احتمال WebView: لو انسدّت الصفحة بعد الرجوع، منشيل أقفال المودال العالقة.
   ٥) منع تحديث الصفحة إلا بالرئيسية ومن أعلى الصفحة. */
(function () {
  'use strict';

  var API_FALLBACK = 'https://trendab-ai.trendab-store.workers.dev';
  var API_PATHS = ['/api/create-order', '/api/order-status'];

  /* ---------- ١) وجهة نداءات الطلب ---------- */
  function configBase() {
    try {
      var c = window.state && window.state.storeConfig && window.state.storeConfig.apiBase;
      var v = c && String(c).trim();
      return v && /^https:\/\//i.test(v) ? v.replace(/\/$/, '') : '';
    } catch (_) { return ''; }
  }

  function rewriteApi(url) {
    var u;
    try { u = new URL(url, location.href); } catch (_) { return ''; }
    if (API_PATHS.indexOf(u.pathname) === -1) return '';
    var base = configBase();
    if (base && u.origin !== location.origin) return '';   /* apiBase صالح: خليه */
    return API_FALLBACK + u.pathname + u.search;
  }

  function installFetch() {
    if (window.__td647Fetch || typeof window.fetch !== 'function') return;
    window.__td647Fetch = 1;
    var orig = window.fetch;
    window.fetch = function (input, init) {
      try {
        if (typeof input === 'string') {
          var t = rewriteApi(input);
          if (t) input = t;
        } else if (input && typeof input.url === 'string') {
          var t2 = rewriteApi(input.url);
          if (t2) input = new Request(t2, input);
        }
      } catch (_) {}
      return orig.call(this, input, init);
    };
    window.TD_API_FALLBACK = API_FALLBACK;
  }

  window.td647Api = function () {
    var base = configBase();
    return { apiBase: base || null, fallback: API_FALLBACK, usesFallback: !base };
  };

  /* ---------- ٤) أقفال المودال العالقة (احتمال WebView) ---------- */
  var LOCKS = ['td-modal-lock', 'td-overlay-open', 'td-cats-lock', 'td-ext-modal-open', 'td-succ-lock'];

  function overlayOpen() {
    var ids = ['productModal', 'allCatsModal'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && getComputedStyle(el).display !== 'none') return true;
    }
    var open = document.querySelector('.td-ext-modal, [data-td-overlay-open="1"]');
    if (open && getComputedStyle(open).display !== 'none') return true;
    return false;
  }

  function healLocks() {
    if (overlayOpen()) return;
    var b = document.body;
    for (var i = 0; i < LOCKS.length; i++) {
      if (b.classList.contains(LOCKS[i])) b.classList.remove(LOCKS[i]);
    }
    if (b.style.overflow === 'hidden' || getComputedStyle(b).overflowY === 'hidden') b.style.overflow = '';
  }

  /* ---------- ٥) حارس التحديث ---------- */
  function activeTab() {
    var el = document.querySelector('.tab-panel.active');
    return el ? (el.id || '') : '';
  }
  function atTop() { return (window.scrollY || window.pageYOffset || 0) <= 0; }

  var touchFromTop = true;
  function markTouch() { touchFromTop = atTop(); }

  function reloadAllowed() {
    if (activeTab() !== 'tab-shop') return false;   /* الرئيسية فقط */
    if (overlayOpen()) return false;
    if (!atTop()) return false;
    return !!touchFromTop;
  }

  function installReloadGuard() {
    if (window.__td647ReloadGuard) return;
    window.__td647ReloadGuard = 1;
    var orig = window.reloadPage;
    window.reloadPage = function () {
      if (!reloadAllowed()) return false;
      if (typeof orig === 'function') return orig.apply(this, arguments);
      location.reload();
      return true;
    };
    window.td647ReloadAllowed = reloadAllowed;
  }

  function boot() {
    installFetch();
    installReloadGuard();
    healLocks();
    try {
      document.addEventListener('touchstart', markTouch, { passive: true, capture: true });
      document.addEventListener('mousedown', markTouch, { passive: true, capture: true });
    } catch (_) {
      document.addEventListener('touchstart', markTouch, true);
    }
    window.addEventListener('popstate', function () { setTimeout(healLocks, 60); });
    window.addEventListener('pageshow', function () { setTimeout(healLocks, 60); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) healLocks(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { setTimeout(boot, 150); });

  var n = 0;
  var iv = setInterval(function () { installReloadGuard(); healLocks(); if (++n > 12) clearInterval(iv); }, 500);
})();


/* ==== modules/v648-fixes.js ==== */
/* === TrendAB v648 ===
   السحب للتحديث (pull-to-refresh) ممنوع تماماً بكل الصفحات غير الرئيسية.
   الحل قياسي وطبقاته ثلاث:
   ١) كلاس td-not-home على <html> + CSS: overscroll-behavior-y: contain (يمنع
      سلسلة السحب للـWebView) و touch-action مناسبة.
   ٢) حاجز touchmove غير سلبي بيمنع اللمسة يلي بتبلّش من أعلى الصفحة وهي مش
      الرئيسية — هاد يلي بيمنع سحب WebView الأصلي على أندرويد.
   ٣) حارس reloadPage من v647 بقي شغال كطبقة أخيرة.
   الرئيسية بتضل مسموحة بالكامل. */
(function () {
  'use strict';

  var html = document.documentElement;

  var OVERLAY_IDS = ['productModal', 'allCatsModal', 'myAccountModal', 'aboutStoreModal',
    'noonMenuDrawer', 'aiAssistModal', 'custNotifModal', 'tdShamCashModal',
    'tdExtOrderModal', 'tdOrderSuccessModal', 'tdLightboxModal'];

  function overlayOpen() {
    var ids = OVERLAY_IDS;
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && getComputedStyle(el).display !== 'none') return true;
    }
    var cat = document.querySelector('.td632');
    if (cat && cat.offsetParent !== null) return true;
    var open = document.querySelector('.td-ext-modal, [data-td-overlay-open="1"]');
    if (open && getComputedStyle(open).display !== 'none') return true;
    return false;
  }

  function activeTab() {
    var el = document.querySelector('.tab-panel.active');
    return el ? (el.id || '') : '';
  }

  function isHome() {
    if (activeTab() !== 'tab-shop') return false;
    if (overlayOpen()) return false;
    return true;
  }

  function sync() {
    try {
      if (isHome()) {
        if (html.hasAttribute('data-td-not-home')) html.removeAttribute('data-td-not-home');
      } else if (html.getAttribute('data-td-not-home') !== '1') {
        html.setAttribute('data-td-not-home', '1');
      }
    } catch (_) {}
  }

  /* الحاجز: لمسة بلّشت من فوق الصفحة + مش الرئيسية = ممنوع السحب */
  var startY = null;
  var fromTop = false;

  function innerScrolled(target) {
    var el = target;
    var k = 0;
    while (el && el !== document.body && k < 12) {
      try {
        if (el.scrollTop > 0 && el.scrollHeight > el.clientHeight + 4) return true;
      } catch (_) {}
      el = el.parentElement; k++;
    }
    return false;
  }

  function onStart(e) {
    var t = e.touches && e.touches[0];
    startY = t ? t.clientY : null;
    fromTop = (window.scrollY || 0) <= 0;
    if (fromTop && t && innerScrolled(e.target)) fromTop = false;
  }

  function onMove(e) {
    if (isHome()) return;
    var t = e.touches && e.touches[0];
    if (!t || startY === null) return;
    var dy = t.clientY - startY;
    if (fromTop && dy > 0) {          /* سحب لتحت من أعلى الصفحة */
      if (e.cancelable) e.preventDefault();
      window.__td648Blocked = (window.__td648Blocked || 0) + 1;
    }
  }

  function install() {
    sync();
    if (window.__td648Touch) return;
    window.__td648Touch = 1;
    document.addEventListener('touchstart', onStart, { passive: true, capture: true });
    document.addEventListener('touchmove', onMove, { passive: false, capture: true });
  }

  function boot() {
    install();
    try {
      if (window.MutationObserver && document.body) {
        var t = null;
        new MutationObserver(function () { if (t) clearTimeout(t); t = setTimeout(sync, 120); })
          .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
      }
    } catch (_) {}
    window.addEventListener('popstate', function () { setTimeout(sync, 50); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { setTimeout(boot, 120); });

  /* مراقبة خفيفة مستمرة: بتكتب فقط لما تتغيّر الحالة */
  setInterval(sync, 700);
  document.addEventListener('click', function () { setTimeout(sync, 120); }, true);
  document.addEventListener('touchend', function () { setTimeout(sync, 120); }, true);
  window.td648IsHome = isHome;
})();


/* ==== modules/v650-fixes.js ==== */
/* TrendAB v651 — بدون مؤقت setInterval: مزامنة فورية للسلة والبحث، منع إرسال الهاتف الخاطئ، وإضافة alt للصور الناقصة */
(function () {
  'use strict';
  if (window.__td650) return;
  window.__td650 = 1;

  function syncCartBadges() {
    try {
      var mob = document.getElementById('cartBadge');
      var desk = document.getElementById('hdrDesktopCartBadge');
      var uni = document.getElementById('tdUniCartBadge');
      var n = mob ? (parseInt(String(mob.textContent || '').trim(), 10) || 0) : 0;
      var label = n > 99 ? '99+' : String(n);
      if (desk) {
        desk.textContent = label;
        desk.classList.toggle('hidden', n <= 0);
      }
      if (uni && mob) {
        uni.textContent = label;
        uni.classList.toggle('hidden', n <= 0);
      }
    } catch (_) {}
  }

  function syncSearchCount() {
    try {
      var label = document.getElementById('tsrCountLabel');
      var grid = document.getElementById('tsrGrid');
      if (!label || !grid) return;
      var n = grid.querySelectorAll('[data-pid], .pc, .td-fs-card, article').length;
      if (n > 0) {
        var cur = String(label.textContent || '').trim();
        if (!cur || /\(\s*0\s*منتج\s*\)/.test(cur) || /\(\s*\)/.test(cur)) {
          label.textContent = 'نتائج البحث (' + n + ' منتج)';
        }
      }
    } catch (_) {}
  }

  function closeSearchOverlay() {
    try {
      var closeBtn = document.getElementById('tsrCloseBtn');
      var overlay = document.getElementById('tsrOverlay');
      if (closeBtn && overlay && getComputedStyle(overlay).display !== 'none') {
        closeBtn.click();
      }
      var fsClose = document.getElementById('tdFullSearchClose');
      var fs = document.getElementById('tdFullSearchOverlay');
      if (fsClose && fs && getComputedStyle(fs).display !== 'none') {
        fsClose.click();
      }
    } catch (_) {}
  }

  function syncGalleryCounter() {
    try {
      var pm = document.getElementById('productModal');
      if (!pm || getComputedStyle(pm).display === 'none') return;
      var counter = document.getElementById('modalImgCounter');
      var dotsWrap = document.getElementById('modalImgDots');
      if (!counter || !dotsWrap) return;
      var dots = Array.prototype.slice.call(dotsWrap.children || []);
      if (dots.length < 2) return;
      var activeIdx = -1;
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        if (d.classList.contains('active') || d.getAttribute('aria-current') === 'true' || d.getAttribute('data-active') === '1') {
          activeIdx = i;
          break;
        }
      }
      if (activeIdx >= 0) {
        var want = (activeIdx + 1) + '/' + dots.length;
        var cur = String(counter.textContent || '').replace(/\s+/g, '');
        if (/^\d+\/\d+$/.test(cur) && cur !== want) {
          counter.textContent = want;
        }
      }
    } catch (_) {}
  }

  function fillMissingAlt(scope) {
    try {
      var root = scope || document;
      var imgs = root.querySelectorAll ? root.querySelectorAll('img:not([alt]), img[alt=""]') : [];
      for (var i = 0; i < imgs.length; i++) {
        var img = imgs[i];
        var card = img.closest ? img.closest('.pc, .td-fs-card, article, [data-pid]') : null;
        var titleEl = card ? card.querySelector('h2, h3, h4, .pc-title, .pc-name, .td-fs-title') : null;
        var txt = titleEl ? String(titleEl.textContent || '').trim().slice(0, 80) : '';
        img.setAttribute('alt', txt || 'منتج من TrendAB');
      }
    } catch (_) {}
  }

  /* منع الإرسال الفعلي عند إدخال رقم هاتف غير صالح (أقل من 7 أرقام) */
  function blockInvalidPhone(ev) {
    try {
      var btn = ev.target && ev.target.closest ? ev.target.closest('#submitWhatsappOrderBtn') : null;
      if (!btn) return;
      var phoneEl = document.getElementById('custPhone') || document.querySelector('#checkoutCard input[type="tel"]');
      if (!phoneEl) return;
      var digits = String(phoneEl.value || '').replace(/\D/g, '');
      if (digits.length < 7) {
        ev.preventDefault();
        ev.stopPropagation();
        if (typeof ev.stopImmediatePropagation === 'function') ev.stopImmediatePropagation();
        phoneEl.classList.add('td650-phone-err');
        try { phoneEl.focus(); } catch (_) {}
        try {
          if (typeof window.showToast === 'function') {
            window.showToast('يرجى إدخال رقم هاتف صحيح (7 أرقام على الأقل) قبل تأكيد الطلب.');
          }
        } catch (_) {}
        return false;
      }
      phoneEl.classList.remove('td650-phone-err');
    } catch (_) {}
  }

  function boot() {
    syncCartBadges();
    syncSearchCount();
    fillMissingAlt(document);

    document.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      if (t.closest('#submitWhatsappOrderBtn')) {
        blockInvalidPhone(ev);
        return;
      }
      if (t.closest('#hdrDesktopCartBtn, #navCartBtn, [data-tab="tab-cart"], #tdUniCartBtn')) {
        closeSearchOverlay();
        setTimeout(syncCartBadges, 60);
      }
      if (t.closest('#modalImgDots, #modalThumbsRow, #modalPrevImgBtn, #modalNextImgBtn')) {
        setTimeout(syncGalleryCounter, 80);
      }
    }, true);

    document.addEventListener('input', function (ev) {
      var el = ev.target;
      if (el && el.classList && el.classList.contains('td650-phone-err')) {
        var digits = String(el.value || '').replace(/\D/g, '');
        if (digits.length >= 7) el.classList.remove('td650-phone-err');
      }
    }, true);

    try {
      if (window.MutationObserver) {
        var mob = document.getElementById('cartBadge');
        if (mob) {
          new MutationObserver(syncCartBadges).observe(mob, { childList: true, characterData: true, subtree: true });
        }
        var tsr = document.getElementById('tsrGrid');
        if (tsr) {
          new MutationObserver(function () {
            syncSearchCount();
            fillMissingAlt(tsr);
          }).observe(tsr, { childList: true, subtree: true });
        }
        var pg = document.getElementById('productGrid');
        if (pg) {
          new MutationObserver(function () { fillMissingAlt(pg); }).observe(pg, { childList: true, subtree: true });
        }
        var dots = document.getElementById('modalImgDots');
        if (dots) {
          new MutationObserver(syncGalleryCounter).observe(dots, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'aria-current', 'data-active'] });
        }
      }
    } catch (_) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();


/* ==== modules/v655-fixes.js ==== */
/* TrendAB v655 — إصلاحات مؤكدة من الفحص الشامل.
   كل شي إضافي: ما في حذف ميزة، وما في تغيير لأسماء الفئات أو لشارة «بالطلب».
   المحاور: أسهم المعرض، عدّاد البحث، عدّادات السلة الموحّدة، ترتيب فحص الطلب،
   لوحة الإشعارات، نافذة الفئات، رابط APK، شام كاش، «SHIEN»، مودال النجاح. */
(function () {
  'use strict';
  if (window.__td655) return;
  window.__td655 = 1;

  var APK_FALLBACK = 'https://trendab-push.trendab-store.workers.dev/TrendAB.apk';

  function q(id) { return document.getElementById(id); }
  function onCapture(ev, sel, fn) {
    document.addEventListener(ev, function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var hit = t.closest(sel);
      if (hit) fn(e, hit);
    }, true);
  }
  function toast(msg) {
    try { if (typeof window.showToast === 'function') { window.showToast(msg); return; } } catch (_) {}
  }
  function cartList() {
    try { return (window.state && Array.isArray(window.state.cart)) ? window.state.cart : []; } catch (_) { return []; }
  }
  function isGlobalItem(x) {
    if (!x) return false;
    try { if (typeof window.tdIsGlobalCartItem === 'function') return !!window.tdIsGlobalCartItem(x); } catch (_) {}
    return x.origin === 'global' || x.isLocal === false || x.isGlobal === true || x.imported === true;
  }

  /* ================= 1) أسهم معرض الصور داخل نافذة المنتج ================= */
  function galleryArrows() {
    var track = q('modalGalleryTrack');
    var prev = q('modalPrevImgBtn');
    var next = q('modalNextImgBtn');
    if (!prev || !next) return;
    var n = track ? track.querySelectorAll('img').length : 0;
    var show = n > 1;
    [prev, next].forEach(function (b) {
      try {
        b.style.setProperty('display', show ? 'flex' : 'none', 'important');
        b.style.setProperty('width', '42px', 'important');
        b.style.setProperty('height', '42px', 'important');
      } catch (_) {}
      if (!b.getAttribute('aria-label')) {
        b.setAttribute('aria-label', b === prev ? 'الصورة السابقة' : 'الصورة التالية');
      }
    });
  }
  function watchGallery() {
    var track = q('modalGalleryTrack');
    if (track && !track.__td655) {
      track.__td655 = 1;
      try {
        new MutationObserver(function () { setTimeout(galleryArrows, 60); })
          .observe(track, { childList: true, subtree: true });
      } catch (_) {}
    }
    galleryArrows();
  }

  /* ================= 2) عدّاد نتائج البحث ================= */
  function searchCardCount() {
    var g = q('tsrGrid');
    if (!g) return -1;
    return g.querySelectorAll('.tsr-card, .td-fs-card, .pc, [data-pid], [data-srpid], article').length;
  }
  function fixSearchLabel() {
    var el = q('tsrCountLabel');
    var g = q('tsrGrid');
    if (!el || !g) return;
    if (q('tsrEditFilterBtn')) return; /* وضع التصفية إله عدّاده الخاص */
    var n = searchCardCount();
    if (n < 0) return;
    var input = q('tsrInput');
    var query = input ? String(input.value || '').replace(/\s+/g, ' ').trim() : '';
    var cur = String(el.textContent || '').replace(/\s+/g, ' ').trim();
    var want;
    if (query) want = 'نتائج «' + query + '» (' + n + ' منتج)';
    else if (/كل المنتجات/.test(cur)) want = 'كل المنتجات (' + n + ' منتج)';
    else want = 'نتائج البحث (' + n + ' منتج)';
    if (cur !== want) el.textContent = want;
  }
  function watchSearchResults() {
    var m = q('trendabSearchResultsModal');
    if (!m) return;
    if (!m.__td655) {
      m.__td655 = 1;
      var timer = null;
      try {
        new MutationObserver(function () {
          if (timer) return;
          timer = setTimeout(function () { timer = null; fixSearchLabel(); }, 40);
        }).observe(m, { childList: true, subtree: true, characterData: true });
      } catch (_) {}
    }
    fixSearchLabel();
  }

  /* ================= 3) عدّادات السلة: رقم واحد صحيح بكل مكان ================= */
  function cartQty() {
    var c = cartList();
    var n = 0;
    for (var i = 0; i < c.length; i++) {
      var it = c[i];
      if (!it) continue;
      var qty = Number(it.qty);
      n += (isFinite(qty) && qty > 0) ? qty : 1;
    }
    return n;
  }
  function syncCartBadges() {
    var n = cartQty();
    var label = n > 99 ? '99+' : String(n);
    var mob = q('cartBadge');
    var desk = q('hdrDesktopCartBadge');
    var uni = q('tdUniCartBadge');
    if (mob) {
      if (mob.textContent !== label) mob.textContent = label;
      mob.classList.toggle('hidden', n <= 0);
    }
    if (desk) {
      if (desk.textContent !== label) desk.textContent = label;
      desk.classList.toggle('hidden', n <= 0);
    }
    if (uni) {
      if (uni.textContent !== label) uni.textContent = label;
      uni.style.display = n > 0 ? 'flex' : 'none';
    }
    var selBar = q('tdCartSelBar');
    if (selBar) {
      var sp = selBar.querySelector('#tdCartSelectAll span:last-child');
      if (sp) {
        var want = 'تحديد الكل (' + n + ')';
        if (String(sp.textContent || '').trim() !== want) sp.textContent = want;
      }
    }
    var topBtn = q('tdCartSelectAllBtn');
    if (topBtn && String(topBtn.textContent || '').indexOf('إلغاء') !== 0) {
      var w2 = 'تحديد الكل (' + n + ')';
      if (String(topBtn.textContent || '').trim() !== w2) topBtn.textContent = w2;
    }
    document.body.classList.toggle('td-cart-empty', n <= 0);
  }
  function watchCart() {
    syncCartBadges();
    var box = q('cartItemsContainer');
    if (box && !box.__td655) {
      box.__td655 = 1;
      try {
        new MutationObserver(function () { setTimeout(syncCartBadges, 30); })
          .observe(box, { childList: true, subtree: true });
      } catch (_) {}
    }
  }
  function wrapCartFns() {
    ['addToCart', 'removeFromCart', 'removeCartItem', 'updateQty', 'changeQty', 'increaseQty', 'decreaseQty', 'clearCart', 'renderCart', 'toggleCartItemSelect', 'selectAllCart'].forEach(function (fn) {
      var orig = window[fn];
      if (typeof orig !== 'function' || orig.__td655) return;
      var wrapped = function () {
        var r = orig.apply(this, arguments);
        setTimeout(function () { syncCartBadges(); syncShamCash(); }, 30);
        return r;
      };
      wrapped.__td655 = 1;
      window[fn] = wrapped;
    });
  }

  /* ================= 4) شام كاش: ما بيختفي بالغلط ================= */
  function syncShamCash() {
    try { if (typeof window.tdSyncShamCashAvailability === 'function') window.tdSyncShamCashAvailability(); } catch (_) {}
    var sel = cartList().filter(function (x) { return x && x.selected !== false; });
    var allGlobal = sel.length > 0 && sel.every(isGlobalItem);
    var btn = q('tdOpenShamCashPageBtn');
    if (btn) btn.classList.toggle('hidden', !allGlobal);
    var opt = q('tdCoPayShamCash');
    if (opt) opt.style.display = allGlobal ? 'flex' : 'none';
  }

  /* ================= 5) ترتيب فحص الطلب: الهاتف قبل الشروط ================= */
  function phoneDigits() {
    var p = q('custPhone');
    return p ? String(p.value || '').replace(/\D/g, '') : '';
  }
  function clearTermsError() {
    var wrap = q('tdCartTermsWrap');
    var err = q('tdCartTermsErr');
    if (wrap) { wrap.style.borderColor = '#e7e5e4'; wrap.style.background = '#fafaf9'; }
    if (err) err.style.display = 'none';
  }
  window.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var btn = t.closest('#submitWhatsappOrderBtn, #submitInAppOrderBtn, #tdOpenShamCashPageBtn');
    if (!btn) return;
    var phone = q('custPhone');
    if (!phone) return;
    var digits = phoneDigits();
    if (digits.length >= 7) {
      phone.classList.remove('td655-phone-err');
      return;
    }
    ev.preventDefault();
    ev.stopPropagation();
    if (typeof ev.stopImmediatePropagation === 'function') ev.stopImmediatePropagation();
    phone.classList.add('td655-phone-err');
    clearTermsError();
    try { phone.focus(); } catch (_) {}
    toast('أدخل رقم هاتف صحيح (7 أرقام على الأقل) قبل تأكيد الطلب.');
  }, true);
  onCapture('input', '#custPhone', function () {
    var p = q('custPhone');
    if (!p) return;
    if (phoneDigits().length >= 7) p.classList.remove('td655-phone-err');
  });

  /* ================= 6) لوحة الإشعارات: قفل بالضغط خارجها وبـ Esc ================= */
  function closeNotifs() {
    var m = q('custNotifModal');
    if (!m) return false;
    if (m.classList.contains('hidden') && getComputedStyle(m).display === 'none') return false;
    m.classList.add('hidden');
    m.classList.remove('flex');
    return true;
  }
  onCapture('click', '#custNotifModal', function (ev, el) {
    if (ev.target === el) closeNotifs();
  });

  /* ================= 7) نافذة الفئات: رجوع بضغطة وحدة + Esc ================= */
  function catsOpen() {
    var m = q('allCatsModal');
    return !!m && getComputedStyle(m).display !== 'none';
  }
  function catsSig() {
    var b = q('allCatsModalBody');
    if (!b) return '';
    var f = b.firstElementChild;
    return String(b.innerHTML.length) + '|' + (f ? f.className : '') + '|' + b.querySelectorAll('[data-td632-pid]').length;
  }
  onCapture('click', '#tdCatsBackBtn', function () {
    if (!catsOpen()) return;
    var before = catsSig();
    setTimeout(function () {
      if (!catsOpen()) return;              /* انسكّرت — تمام */
      if (catsSig() !== before) return;     /* صار تغيير مستوى — تمام */
      var root = document.querySelector('#allCatsModalBody .td632-r');
      if (root) {
        if (typeof window.closeAllCatsModal === 'function') window.closeAllCatsModal();
      } else if (typeof window.tdCatsBackAction === 'function') {
        window.tdCatsBackAction();
      }
    }, 220);
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape' && ev.key !== 'Esc') return;
    var pm = q('productModal');
    if (pm && !pm.classList.contains('hidden') && getComputedStyle(pm).display !== 'none') {
      return; /* نافذة المنتج إلها معالجها الخاص */
    }
    if (closeNotifs()) { ev.preventDefault(); return; }
    if (catsOpen()) {
      ev.preventDefault();
      if (typeof window.closeAllCatsModal === 'function') window.closeAllCatsModal();
    }
  });

  /* ================= 8) تحميل التطبيق APK: تنزيل حقيقي ================= */
  function apkUrl() {
    var a = q('tdBrowserAppDownloadBtn');
    var u = a ? String(a.getAttribute('href') || '') : '';
    if (!/\.apk(\?|$)/i.test(u)) u = APK_FALLBACK;
    return u;
  }
  function downloadApk(ev) {
    ev.preventDefault();
    var url = apkUrl();
    toast('جارٍ تجهيز ملف التطبيق…');
    fetch(url, { mode: 'cors', cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.blob();
      })
      .then(function (b) {
        var blob = new Blob([b], { type: 'application/vnd.android.package-archive' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'TrendAB.apk';
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        setTimeout(function () {
          try { URL.revokeObjectURL(a.href); } catch (_) {}
          a.remove();
        }, 5000);
      })
      .catch(function () {
        try { window.open(url, '_blank', 'noopener'); } catch (_) {}
      });
  }
  onCapture('click', '#tdBrowserAppDownloadBtn, #apkDownloadFooterBtn, #tdAppUpdateDownloadBtn', downloadApk);
  function fixApkHrefs() {
    var url = apkUrl();
    ['apkDownloadFooterBtn', 'tdAppUpdateDownloadBtn'].forEach(function (id) {
      var e = q(id);
      if (!e) return;
      var h = String(e.getAttribute('href') || '');
      if (!/\.apk(\?|$)/i.test(h)) e.setAttribute('href', url);
    });
  }

  /* ================= 9) مودال نجاح الطلب: معتم وواضح ================= */
  function ensureSuccessModal() {
    var m = q('tdOrderSuccessModal');
    if (!m) return;
    if (!m.classList.contains('td-open')) return;
    try {
      m.style.setProperty('display', 'flex', 'important');
      m.style.setProperty('background', 'rgba(12,10,9,0.72)', 'important');
      var sheet = m.querySelector('.td-succ-sheet');
      if (sheet) {
        sheet.style.setProperty('opacity', '1', 'important');
        var dark = document.documentElement.getAttribute('data-theme') === 'dark' || document.body.classList.contains('dark');
        sheet.style.setProperty('background', dark ? '#111827' : '#ffffff', 'important');
      }
    } catch (_) {}
  }
  function watchSuccessModal() {
    var m = q('tdOrderSuccessModal');
    if (!m || m.__td655) return;
    m.__td655 = 1;
    try {
      new MutationObserver(ensureSuccessModal).observe(m, { attributes: true, attributeFilter: ['class', 'style'] });
    } catch (_) {}
  }

  /* ================= 10) «SHIEN» ← «SHEIN» ================= */
  function fixShien(root) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var node, count = 0;
    while ((node = walker.nextNode())) {
      var p = node.parentNode;
      if (!p) continue;
      var tag = p.nodeName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'INPUT') continue;
      var v = node.nodeValue;
      if (v && /SHIEN/i.test(v)) {
        node.nodeValue = v.replace(/SHIEN/gi, 'SHEIN');
        count++;
      }
    }
    return count;
  }

  /* ================= تشغيل ================= */
  function pass() {
    watchGallery();
    watchSearchResults();
    watchCart();
    syncShamCash();
    fixApkHrefs();
    watchSuccessModal();
    ensureSuccessModal();
  }

  function boot() {
    wrapCartFns();
    pass();
    fixShien(document.body);
    /* إعادة المحاولة بعد ما ترندر البيانات */
    [400, 1200, 2600].forEach(function (ms) {
      setTimeout(function () {
        pass();
        fixShien(document.body);
      }, ms);
    });
    /* عند فتح السلة أو إتمام الطلب أو البحث */
    onCapture('click', '#navCartBtn, #hdrDesktopCartBtn, #tdUniCartBtn, [data-tab="tab-cart"], #tdCartProceedBtn', function () {
      setTimeout(function () { syncCartBadges(); syncShamCash(); }, 120);
      setTimeout(function () { syncCartBadges(); syncShamCash(); }, 600);
    });
    onCapture('click', '.trendab-search-submit, #tsrGoBtn, #tsrCloseBtn', function () {
      [80, 300, 800].forEach(function (ms) { setTimeout(fixSearchLabel, ms); });
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') {
        var t = ev.target;
        if (t && t.id === 'searchInput') [80, 300, 800].forEach(function (ms) { setTimeout(fixSearchLabel, ms); });
      }
    }, true);
    /* مراقب عام: يلتقط إنشاء نوافذ جديدة ويشغّل الإصلاحات */
    try {
      var pending = null;
      new MutationObserver(function () {
        if (pending) return;
        pending = setTimeout(function () {
          pending = null;
          watchSearchResults();
          watchCart();
          watchGallery();
          watchSuccessModal();
          fixShien(document.body);
        }, 250);
      }).observe(document.body, { childList: true, subtree: true });
    } catch (_) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();


/* ==== modules/v661-price-lock.js ==== */
/* === TrendAB v661 — سعر واحد نهائي (Price Lock) ===
   القاعدة: السعر اللي يطلع بالمتجر (ليرة سورية جديدة، عدد صحيح بلا كسور) هو السعر النهائي.
   يُحسب مرة واحدة، يُثبَّت مع الطلب وقت الإنشاء (unitSyp / lineSyp / subtotalSyp / totalSyp)،
   وكل عرض بعده يطبع الرقم المخزَّن حرفياً: بطاقة الطلب، المحادثة، الفاتورة، نظرة عامة بالمبيعات.
   ولا واحد فيهم يعيد الحساب. الطلبات القديمة (بلا totalSyp) تفضل تنعرض بنفس طريقتها القديمة. */
(function () {
  'use strict';
  if (window.__tdPriceLockV661) return;
  window.__tdPriceLockV661 = true;

  function num(v) { v = Number(v); return isFinite(v) ? v : 0; }
  function qtyOf(it) { return Math.max(1, Math.floor(num(it && it.qty) || 1)); }
  function roundSyp(v) {
    if (typeof window.tdRoundSyp === 'function') return num(window.tdRoundSyp(v));
    var x = num(v); if (x <= 0) return 0;
    var st = x >= 500 ? 10 : 5;
    return Math.ceil(x / st) * st;
  }
  function findProduct(id) {
    try {
      var list = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
      for (var i = 0; i < list.length; i++) { if (String(list[i].id) === String(id)) return list[i]; }
    } catch (e) {}
    return null;
  }
  function isGlobalRec(r) { return !!(r && (r.origin === 'global' || r.isGlobal === true || r.imported === true)); }
  function globalRate() { return (typeof window.tdGetGlobalRate === 'function') ? num(window.tdGetGlobalRate()) : (num(window.state && window.state.exchangeRate) || 156); }
  function localRate() { return (typeof window.tdGetLocalRate === 'function') ? num(window.tdGetLocalRate()) : (num(window.state && window.state.localExchangeRate) || globalRate()); }
  function rateFor(r) { return isGlobalRec(r) ? globalRate() : localRate(); }
  function discountedUsd(p) {
    if (!p) return 0;
    if (typeof window.getDiscountedUsd === 'function') return num(window.getDiscountedUsd(p));
    return num(p.priceUsd);
  }
  function usdTxt(v) {
    var n = num(v);
    return '$' + (Math.abs(n - Math.round(n)) < 0.005 ? String(Math.round(n)) : n.toFixed(2));
  }
  function couponPct() { return num(window.__tdActiveCouponPct || (window._tdAppliedCoupon && window._tdAppliedCoupon.pct) || 0); }

  /* سعر الوحدة النهائي (عدد صحيح، ليرة جديدة) — نفس رقم صفحة المنتج بالضبط */
  window.tdSypUnit = function (p) {
    if (!p) return 0;
    var prod = findProduct(p.productId || p.id);
    if (!prod && num(p.unitSyp) > 0) return Math.round(num(p.unitSyp));
    var src = prod || p;
    return roundSyp(discountedUsd(src) * rateFor(src));
  };
  window.tdSypLine = function (it) { return window.tdSypUnit(it) * qtyOf(it); };
  window.tdSypTotals = function (cart, pct) {
    var disc = num(pct) > 0 ? Math.min(90, num(pct)) : 0;
    var subtotal = 0, total = 0;
    (cart || []).forEach(function (it) {
      var unit = window.tdSypUnit(it), q = qtyOf(it);
      subtotal += unit * q;
      if (disc > 0) unit = roundSyp(unit * (1 - disc / 100));
      total += unit * q;
    });
    return { subtotal: subtotal, discount: Math.max(0, subtotal - total), total: total };
  };
  /* إجمالي الطلب: الرقم المخزَّن إن وُجد، وإلا حساب الطلبات القديمة فقط */
  window.tdSypOrderTotal = function (o) {
    if (o && num(o.totalSyp) > 0) return Math.round(num(o.totalSyp));
    return window.tdSypTotals((o && o.items) || [], 0).total;
  };
  window.tdSypOrderTotalText = function (o) {
    return window.tdSypOrderTotal(o).toLocaleString('en-US') + ' ل.س';
  };

  /* تثبيت السعر مع الطلب — يُنادى قبل الإرسال إلى السيرفر مباشرة */
  window.tdSypSnapshot = function (order) {
    if (!order || !Array.isArray(order.items) || !order.items.length) return order;
    if (num(order.totalSyp) > 0 && order.priceLock === 'v661') return order;
    var pct = couponPct();
    var subtotal = 0, total = 0, items = [];
    order.items.forEach(function (it) {
      var unit = window.tdSypUnit(it), q = qtyOf(it);
      var unitFinal = pct > 0 ? roundSyp(unit * (1 - pct / 100)) : unit;
      subtotal += unit * q;
      total += unitFinal * q;
      var copy = {};
      for (var k in it) { if (Object.prototype.hasOwnProperty.call(it, k)) copy[k] = it[k]; }
      copy.unitSyp = unit;
      copy.unitSypFinal = unitFinal;
      copy.lineSyp = unitFinal * q;
      items.push(copy);
    });
    order.items = items;
    order.subtotalSyp = subtotal;
    order.discountSyp = Math.max(0, subtotal - total);
    order.totalSyp = total;
    order.rateGlobal = globalRate();
    order.rateLocal = localRate();
    order.priceLock = 'v661';
    return order;
  };

  /* كل إرسال طلب يمرّ من هنا: نثبّت الأرقام قبل ما تطلع للسيرفر */
  var _push = window.pushOrderToCloud;
  if (typeof _push === 'function') {
    window.pushOrderToCloud = function (o) {
      try { window.tdSypSnapshot(o); } catch (e) {}
      return _push.apply(this, arguments);
    };
  }

  /* نص رسالة الطلب (واتساب): نفس أرقام الطلب المخزَّنة */
  window.buildOrderSummaryText = function (orderId, name, phone, address, items, totalUsd) {
    var pct = couponPct();
    var lines = [], subtotal = 0, total = 0;
    (items || []).forEach(function (it, idx) {
      var prod = findProduct(it.productId);
      var code = (typeof window.getProductCode === 'function') ? window.getProductCode(prod || it) : (it.code || '');
      var unit = window.tdSypUnit(it), q = qtyOf(it);
      var unitFinal = pct > 0 ? roundSyp(unit * (1 - pct / 100)) : unit;
      var line = unitFinal * q;
      subtotal += unit * q;
      total += line;
      var sizeTxt = (it.size && it.size !== 'قياس قياسي') ? ('المقاس: ' + it.size + ' | ') : '';
      lines.push((idx + 1) + ') ' + it.name + ' [' + code + ']\n   • ' + sizeTxt + 'الكمية: ' + q +
        '\n   • السعر: ' + line.toLocaleString('en-US') + ' ل.س  (' + usdTxt(num(it.priceUsd) * q) + ' · ' + (line * 100).toLocaleString('en-US') + ' ل.س قديمة)');
    });
    var discLine = (pct > 0 && subtotal > total)
      ? ('\n الخصم (' + (window._tdAppliedCoupon && window._tdAppliedCoupon.code ? window._tdAppliedCoupon.code : pct + '%') + '): −' + (subtotal - total).toLocaleString('en-US') + ' ل.س')
      : '';
    return ' طلب جديد — TrendAB\n رقم الطلب: ' + orderId + '\n الاسم: ' + name + '\n الهاتف: ' + phone + '\n العنوان: ' + address +
      '\n──────────\n' + lines.join('\n') +
      '\n──────────\n الإجمالي (المنتجات فقط): ' + total.toLocaleString('en-US') + ' ل.س' + discLine +
      '\n ملاحظة: الشحن الداخلي غير مجاني (يبدأ عادةً من 150–180 ل.س للطرود الصغيرة للمكتب، ويزيد حسب الوزن والحجم والمحافظة أو التوصيل لباب البيت، ونثبّته معك قبل التأكيد).' +
      '\n السياسة: لا يوجد إرجاع أو استبدال بعد التثبيت (إلا خطأ شحن محلي من طرفنا) — الشروط والخصوصية (بما فيها Cloudflare Turnstile): https://trendab.web.app/privacy.html';
  };
})();


/* ==== modules/v662-perf.js ==== */
/* ===== TrendAB v662 — صور سريعة: تحميل كسول حقيقي + بديل محلي عند الفشل =====
   القياس: وسيط wsrv.nl كان يبطّئ 1.5–5.4 ثانية للصورة ويفشل في 40% من الطلبات،
   وأغلب طلباته كانت w=1040 لصورة عرضها 178px. هون: مصدر واحد مباشر لكل صورة،
   ولا صورة تُطلب إلا لما تقرب من الشاشة. */
(function () {
  'use strict';
  if (window.__tdV662Perf) return;
  window.__tdV662Perf = 1;

  var PH = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="10" viewBox="0 0 8 10"><rect width="8" height="10" fill="#f1efed"/></svg>');
  var FAIL = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="360" height="450" viewBox="0 0 360 450">' +
    '<rect width="360" height="450" fill="#f6f4f2"/>' +
    '<g fill="none" stroke="#d6d3d1" stroke-width="3" stroke-linecap="round">' +
    '<rect x="126" y="176" width="108" height="80" rx="10"/><circle cx="152" cy="200" r="9"/>' +
    '<path d="M132 246l26-26 20 20 14-12 26 26"/></g>' +
    '<text x="180" y="300" text-anchor="middle" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" font-size="17" font-weight="700" fill="#a8a29e">TrendAB</text>' +
    '</svg>');

  /* رابط الصورة الأصلي: نفكّ أي رابط وسيط قديم إلى مصدره */
  function direct(u) {
    if (!u) return '';
    u = String(u).trim().replace(/&amp;/g, '&');
    if (/^data:/i.test(u)) return u;
    var m = /[?&]url=([^&]+)/.exec(u);
    if (/wsrv\.nl|images\.weserv\.nl/i.test(u) && m) {
      try {
        var inner = decodeURIComponent(m[1]);
        return /^https?:\/\//i.test(inner) ? inner : 'https://' + inner;
      } catch (e) {}
    }
    return u;
  }
  function esc(u) { return String(u).replace(/&/g, '&amp;').replace(/"/g, '&quot;'); }

  /* تحويل وسم <img> إلى صورة مؤجّلة (ما عدا صور أول شاشة) */
  function fixTag(tag) {
    try {
      if (/\bdata-td662\b/.test(tag)) return tag;
      var sm = tag.match(/\bsrc=(["'])([^"']+)\1/i);
      var dm = tag.match(/\bdata-src=(["'])([^"']+)\1/i);
      var url = (sm && sm[2]) || (dm && dm[2]) || '';
      if (!url || /^data:/i.test(url)) return tag;
      var om = tag.match(/\bdata-orig=(["'])([^"']+)\1/i);
      var real = direct(om ? om[2] : url);
      if (!/^https?:\/\//i.test(real)) return tag;
      var eager = /\bdata-eager=(["'])1\1/i.test(tag) || /\bfetchpriority=(["'])high\1/i.test(tag);
      var out = tag
        .replace(/\s(?:srcset|sizes|data-src|data-srcset|data-td-retry-src|data-td-srcset)=(["'])[^"']*\1/gi, '')
        .replace(/\sdata-orig=(["'])[^"']*\1/gi, '');
      if (eager) {
        out = out.replace(/\bsrc=(["'])[^"']*\1/i, 'src="' + esc(real) + '"');
        if (!/\sloading=/i.test(out)) out = out.replace(/<img/i, '<img loading="eager"');
        if (!/\sdecoding=/i.test(out)) out = out.replace(/<img/i, '<img decoding="async"');
        return out;
      }
      out = out.replace(/\bsrc=(["'])[^"']*\1/i, 'src="' + PH + '"');
      if (!/\ssrc=/i.test(out)) out = out.replace(/<img/i, '<img src="' + PH + '"');
      out = out.replace(/<img/i, '<img data-td662="' + esc(real) + '" loading="lazy" decoding="async"');
      return out;
    } catch (e) { return tag; }
  }
  function rewrite(html) {
    if (typeof html !== 'string' || html.indexOf('<img') < 0) return html;
    return html.replace(/<img\b[^>]*>/gi, fixTag);
  }

  /* تركيب الخطّاف فوق خطّاف inline-head حتى نمشي بعده */
  try {
    var d = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
    if (d && d.set) Object.defineProperty(Element.prototype, 'innerHTML', {
      get: d.get,
      set: function (v) { try { v = rewrite(v); } catch (e) {} return d.set.call(this, v); },
      configurable: true
    });
    var ia = Element.prototype.insertAdjacentHTML;
    if (ia) Element.prototype.insertAdjacentHTML = function (pos, v) {
      try { v = rewrite(v); } catch (e) {}
      return ia.call(this, pos, v);
    };
  } catch (e) {}

  /* التحميل عند الاقتراب من الشاشة — مع تحقّق فعلي من مكان الصورة
     (قبل ما يستقر التخطيط بتصير كل العناصر بمكان واحد، فما منصدّق الإنترسكشن لحاله) */
  var io = null;
  function inRange(el) {
    var r = el.getBoundingClientRect();
    if (!r.width && !r.height) return false;
    var vh = window.innerHeight || 800, vw = window.innerWidth || 390;
    return r.top < vh + 320 && r.bottom > -320 && r.left < vw + 320 && r.right > -320;
  }
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (es) {
      for (var i = 0; i < es.length; i++) {
        if (!es[i].isIntersecting) continue;
        var el = es[i].target;
        if (!el.getAttribute('data-td662')) { io.unobserve(el); continue; }
        if (!inRange(el)) { retry(el); continue; }
        io.unobserve(el);
        load(el);
      }
    }, { root: null, rootMargin: '320px 0px', threshold: 0.01 });
  }
  function retry(el) {
    if (el.__td662rt) return;
    el.__td662rt = setTimeout(function () {
      el.__td662rt = null;
      if (!el.getAttribute('data-td662')) return;
      if (inRange(el)) { try { io.unobserve(el); } catch (e) {} load(el); }
      else retry(el);
    }, 700);
  }

  function load(img) {
    var u = img.getAttribute('data-td662');
    if (!u) return;
    img.removeAttribute('data-td662');
    if (!img.__td662err) {
      img.__td662err = function () {
        var t = Number(img.getAttribute('data-td662-try') || '0');
        if (t < 1) {
          img.setAttribute('data-td662-try', '1');
          setTimeout(function () { img.src = u + (u.indexOf('?') > -1 ? '&' : '?') + 'r=' + Date.now(); }, 350);
          return;
        }
        img.src = FAIL;
        img.setAttribute('data-td662-f', '1');
      };
      img.addEventListener('error', img.__td662err);
    }
    img.src = u;
  }

  function scan(root) {
    var doc = root || document;
    var list = doc.querySelectorAll ? doc.querySelectorAll('img[data-td662]') : [];
    for (var i = 0; i < list.length; i++) {
      if (io) { try { io.observe(list[i]); } catch (e) { load(list[i]); } }
      else load(list[i]);
    }
  }

  /* أي صورة تفشل بأي مكان بالصفحة: بديل محلي بدل مربع فاضي */
  document.addEventListener('error', function (ev) {
    var t = ev.target;
    if (!t || t.tagName !== 'IMG') return;
    if (t.getAttribute('data-td662-f') || t.__td662err) return;
    var src = t.getAttribute('src') || '';
    if (!/^https?:/i.test(src)) return;
    t.setAttribute('data-td662-f', '1');
    t.src = FAIL;
  }, true);

  var t = null;
  function soon() { if (t) return; t = setTimeout(function () { t = null; scan(document); }, 80); }

  function boot() {
    scan(document);
    try { new MutationObserver(soon).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
    window.addEventListener('scroll', soon, { passive: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setTimeout(function () { scan(document); }, 1200);
  setTimeout(function () { scan(document); }, 3000);
})();


/* ==== modules/v662-filters.js ==== */
/* ===== TrendAB v662 — فلاتر السعر والمقاس واللون =====
   تشتغل فوق البحث والترتيب الموجودين (ما تعيد بناءهم)، وتظهر بس القيم اللي
   موجودة فعلاً بالمنتجات المعروضة. الموبايل: شريط + ورقة سفلية. */
(function () {
  'use strict';
  if (window.__tdV662Filters) return;
  window.__tdV662Filters = 1;

  var ST = { min: 0, max: 0, priceOn: false, sizes: [], colors: [] };
  var OPTS = { sizes: [], colors: [], min: 0, max: 0 };
  var BASE = [];
  var draft = null;

  /* ---------- أدوات ---------- */
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function byId(x) { return document.getElementById(x); }
  function priceOf(p) {
    try { return num(window.getDiscountedUsd ? window.getDiscountedUsd(p) : p.priceUsd); }
    catch (e) { return num(p && p.priceUsd); }
  }
  function listOf(p, k) {
    var a = p && p[k];
    return Array.isArray(a) ? a.map(function (x) { return String(x).trim(); }).filter(Boolean) : [];
  }
  function money(usd) {
    try { if (typeof window.formatSyp === 'function') return window.formatSyp(usd); } catch (e) {}
    return Math.round(usd) + '$';
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function active() { return ST.priceOn || ST.sizes.length > 0 || ST.colors.length > 0; }
  function activeCount() { return (ST.priceOn ? 1 : 0) + (ST.sizes.length ? 1 : 0) + (ST.colors.length ? 1 : 0); }

  /* ---------- مطابقة ---------- */
  function quickMatch(p) {
    var qf = window._quickFilter || 'all';
    if (qf === 'deals' || window._dealsOnlyFilter) { if (num(p.discount) <= 0) return false; }
    if (qf === 'local' && !(p.origin === 'local' || p.isLocal === true)) return false;
    if (qf === 'global' && p.origin !== 'global') return false;
    return true;
  }
  function reader(name, dflt) {
    try {
      return new Function('d', 'try{var v=(typeof ' + name + '!=="undefined")?' + name + ':undefined;return (v===undefined||v===null)?d:v}catch(e){return d}');
    } catch (e) { return function (d) { return d; }; }
  }
  var R_CAT = reader('activeCategory', 'الكل');
  var R_SUB = reader('activeSubCategory', 'الكل');
  var R_Q = reader('searchQuery', '');
  var R_WL = reader('wishlistFilterActive', false);
  var R_IDS = reader('wishlistIds', null);
  function baseMatch(p) {
    if (!p) return false;
    var cat = String(R_CAT('الكل') || 'الكل');
    var sub = String(R_SUB('الكل') || 'الكل');
    var q = String(R_Q('') || '').trim().toLowerCase();
    var s = p.subCategory || 'منوعات';
    var okCat = (typeof window.tdCatHit === 'function') ? window.tdCatHit(p, cat)
      : (cat === 'الكل' || p.category === cat);
    var okSub = (sub === 'الكل' || s === sub);
    var okQ = !q || (window.__bilingualMatchesText
      ? window.__bilingualMatchesText([p.name, p.desc, p.brand, p.category, s, p.specs].join(' '), q)
      : String(p.name || '').toLowerCase().indexOf(q) >= 0);
    if (R_WL(false)) {
      var wl = R_IDS(null);
      if (wl && wl.has && !wl.has(p.id)) return false;
    }
    return okCat && okSub && okQ && quickMatch(p);
  }
  function facetMatch(p) {
    if (!active() || !p) return true;
    var pr = priceOf(p);
    if (ST.priceOn && (pr < ST.min - 0.001 || pr > ST.max + 0.001)) return false;
    if (ST.sizes.length) {
      var s = listOf(p, 'sizes');
      var okS = false;
      for (var i = 0; i < ST.sizes.length; i++) if (s.indexOf(ST.sizes[i]) > -1) { okS = true; break; }
      if (!okS) return false;
    }
    if (ST.colors.length) {
      var c = listOf(p, 'colors');
      var okC = false;
      for (var j = 0; j < ST.colors.length; j++) if (c.indexOf(ST.colors[j]) > -1) { okC = true; break; }
      if (!okC) return false;
    }
    return true;
  }
  window.__td662Pass = function (p) { return facetMatch(p); };

  /* ---------- قراءة الخيارات من المنتجات المعروضة ---------- */
  function computeBase() {
    var all = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
    BASE = all.filter(baseMatch);
    var sizes = {}, colors = {}, min = Infinity, max = -Infinity;
    for (var i = 0; i < BASE.length; i++) {
      var p = BASE[i];
      var pr = priceOf(p);
      if (pr > 0) { if (pr < min) min = pr; if (pr > max) max = pr; }
      var s = listOf(p, 'sizes');
      for (var a = 0; a < s.length; a++) sizes[s[a]] = (sizes[s[a]] || 0) + 1;
      var c = listOf(p, 'colors');
      for (var b = 0; b < c.length; b++) colors[c[b]] = (colors[c[b]] || 0) + 1;
    }
    if (!isFinite(min)) { min = 0; max = 0; }
    OPTS.min = Math.floor(min);
    OPTS.max = Math.ceil(max);
    OPTS.sizes = orderSizes(Object.keys(sizes));
    OPTS.colors = Object.keys(colors).sort(function (x, y) { return colors[y] - colors[x]; });
    /* تنظيف أي قيمة مختارة ما عادت موجودة */
    ST.sizes = ST.sizes.filter(function (v) { return OPTS.sizes.indexOf(v) > -1; });
    ST.colors = ST.colors.filter(function (v) { return OPTS.colors.indexOf(v) > -1; });
    if (ST.priceOn && (ST.max > OPTS.max || ST.min < OPTS.min)) {
      ST.min = Math.max(OPTS.min, Math.min(ST.min, OPTS.max));
      ST.max = Math.min(OPTS.max, Math.max(ST.max, OPTS.min));
    }
  }
  var SIZE_ORDER = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '2XL', '3XL', '4XL'];
  function orderSizes(list) {
    return list.slice().sort(function (a, b) {
      var ia = SIZE_ORDER.indexOf(String(a).toUpperCase()), ib = SIZE_ORDER.indexOf(String(b).toUpperCase());
      var na = parseFloat(a), nb = parseFloat(b);
      var aNum = isFinite(na), bNum = isFinite(nb);
      if (ia > -1 && ib > -1) return ia - ib;
      if (ia > -1) return -1;
      if (ib > -1) return 1;
      if (aNum && bNum) return na - nb;
      if (aNum) return -1;
      if (bNum) return 1;
      return String(a).localeCompare(String(b), 'ar');
    });
  }

  /* ---------- ألوان ---------- */
  var COLOR_HEX = {
    'أسود': '#1c1917', 'اسود': '#1c1917', 'أسود فاتح': '#3f3f46', 'أسود غامق': '#0a0a0a',
    'أبيض': '#ffffff', 'أوف وايت': '#f5f2ea', 'بيج': '#e8dcc8', 'بيج فاتح': '#f0e6d6',
    'بني': '#7b5230', 'بني غامق': '#4a3120', 'بني فاتح': '#a9784f', 'بني دافئ': '#8a5a34',
    'خمري': '#6b1f2a', 'أحمر': '#d92b2b', 'وردي': '#e8a0b4', 'موف': '#b39ddb', 'موف غامق': '#6a4b8a',
    'بنفسجي': '#7c3aed', 'كحلي': '#1e2a52', 'أزرق': '#2563eb', 'سماوي': '#7dd3fc',
    'أخضر': '#16a34a', 'زيتي': '#5b6b3a', 'جملي': '#c8a97e', 'ذهبي': '#d4af37', 'فضي': '#c0c0c0',
    'رمادي': '#9ca3af', 'رمادي فاتح': '#d1d5db', 'رمادي غامق': '#4b5563', 'موكا': '#6f4e37',
    'عسلي': '#d9a441', 'برتقالي': '#f97316', 'أصفر': '#facc15'
  };
  function swatch(name) {
    var hex = COLOR_HEX[name];
    if (!hex) return '<span class="td662-sw td662-sw-no"></span>';
    return '<span class="td662-sw" style="background:' + hex + '"></span>';
  }

  /* ---------- الشريط ---------- */
  /* الحاوية الظاهرة للمنتجات: صفحة القسم أو شبكة المتجر */
  function isHomeView() {
    try {
      var cat = String(R_CAT('الكل') || 'الكل');
      var q = String(R_Q('') || '').trim();
      var qf = window._quickFilter || 'all';
      if (cat !== 'الكل' || q || qf !== 'all') return false;
      return !document.body.classList.contains('td-in-cat');
    } catch (e) { return false; }
  }
  function visibleGrid() {
    if (isHomeView()) return null;
    var cands = [byId('td610Home'), byId('tdCategoryPage'), byId('productGrid')];
    for (var i = 0; i < cands.length; i++) {
      var g = cands[i];
      if (!g) continue;
      if (getComputedStyle(g).display === 'none') continue;
      if (g.getBoundingClientRect().height < 20) continue;
      if (!g.querySelector('.pc, article')) continue;
      return g;
    }
    return null;
  }
  function shouldShow() {
    var g = visibleGrid();
    if (!g) return false;
    var n = g.querySelectorAll('.pc, article').length;
    if (n < 2) return false;
    return OPTS.sizes.length > 1 || OPTS.colors.length > 1 || (OPTS.max - OPTS.min) > 1;
  }
  function sortHidden() {
    var s = byId('sortSelect');
    if (!s) return true;
    var r = s.getBoundingClientRect();
    if (r.width > 4 && r.height > 4) return false;
    /* في واجهة ترتيب تانية ظاهرة (أزرار الترتيب)؟ منضيفش ترتيب مكرّر */
    var pills = document.querySelectorAll('[data-srsort], .td662-pills, #sortPillsRow, .sort-pills');
    for (var i = 0; i < pills.length; i++) {
      var q = pills[i].getBoundingClientRect();
      if (q.width > 4 && q.height > 4) return false;
    }
    return true;
  }

  function buildBar() {
    var bar = byId('td662Bar');
    if (bar) return bar;
    bar = document.createElement('div');
    bar.id = 'td662Bar';
    bar.className = 'td662-bar';
    bar.setAttribute('dir', 'rtl');
    document.body.appendChild(bar);
    return bar;
  }

  /* صف الترتيب/التصفية القديم بيختفي لما شريطنا ظاهر (بلا تكرار) */
  var oldRowHidden = false, oldRowT = null;
  function applyOldRow() {
    var rows = document.querySelectorAll('.td645-sortbar');
    for (var i = 0; i < rows.length; i++) {
      if (oldRowHidden) {
        rows[i].classList.add('td662-hide');
        try { rows[i].style.setProperty('display', 'none', 'important'); } catch (e) {}
      } else {
        rows[i].classList.remove('td662-hide');
        try { rows[i].style.removeProperty('display'); } catch (e) {}
      }
    }
  }
  function hideOldRow(hide) {
    oldRowHidden = !!hide;
    applyOldRow();
  }
  /* أي إعادة بناء للصف القديم (بعد مسح/ترتيب/رسم) بترجّع الإخفاء فوراً */
  function watchOldRow() {
    try {
      new MutationObserver(function () {
        if (!oldRowHidden) return;
        if (oldRowT) return;
        oldRowT = setTimeout(function () { oldRowT = null; applyOldRow(); }, 60);
      }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watchOldRow);
  else watchOldRow();
  function placeBar() {
    var g = visibleGrid();
    if (!g) { var b0 = byId('td662Bar'); if (b0) b0.classList.add('hidden'); hideOldRow(false); return; }
    var bar = byId('td662Bar');
    if (!shouldShow()) { if (bar) bar.classList.add('hidden'); return; }
    bar = buildBar();
    if (bar.parentNode !== g.parentNode || bar.nextSibling !== g) {
      try { g.parentNode.insertBefore(bar, g); } catch (e) { return; }
    }
    bar.classList.remove('hidden');
    hideOldRow(true);
    renderBar();
  }

  function renderBar() {
    var bar = byId('td662Bar');
    if (!bar) return;
    var chips = '';
    if (ST.priceOn) chips += chip('price', 'السعر: ' + money(ST.min) + ' — ' + money(ST.max));
    ST.sizes.forEach(function (s) { chips += chip('size', 'مقاس ' + s, s); });
    ST.colors.forEach(function (c) { chips += chip('color', c, c); });
    var sortHtml = '';
    if (sortHidden()) {
      var src = byId('sortSelect');
      var opts = '';
      if (src) {
        for (var i = 0; i < src.options.length; i++) {
          var o = src.options[i];
          opts += '<option value="' + esc(o.value) + '"' + (o.selected ? ' selected' : '') + '>' + esc(o.text) + '</option>';
        }
      }
      if (opts) sortHtml = '<select id="td662Sort" class="td662-sort" aria-label="ترتيب">' + opts + '</select>';
    }
    bar.innerHTML =
      '<button type="button" id="td662Open" class="td662-btn' + (activeCount() ? ' on' : '') + '">' +
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>' +
        'تصفية' + (activeCount() ? '<span class="td662-n">' + activeCount() + '</span>' : '') +
      '</button>' +
      '<div class="td662-chips">' + chips + '</div>' +
      (chips ? '<button type="button" id="td662Clear" class="td662-clear">مسح</button>' : '') +
      sortHtml;
    var open = byId('td662Open');
    if (open) open.addEventListener('click', function () { openSheet(); });
    var clr = byId('td662Clear');
    if (clr) clr.addEventListener('click', function () { reset(); commit(); });
    var srt = byId('td662Sort');
    if (srt) srt.addEventListener('change', function () {
      var src2 = byId('sortSelect');
      if (src2) { src2.value = srt.value; src2.dispatchEvent(new Event('change', { bubbles: true })); }
    });
    var btns = bar.querySelectorAll('.td662-chip');
    for (var k = 0; k < btns.length; k++) {
      btns[k].addEventListener('click', function () {
        var kind = this.getAttribute('data-kind'), val = this.getAttribute('data-val');
        if (kind === 'price') { ST.priceOn = false; ST.min = OPTS.min; ST.max = OPTS.max; }
        else if (kind === 'size') ST.sizes = ST.sizes.filter(function (x) { return x !== val; });
        else if (kind === 'color') ST.colors = ST.colors.filter(function (x) { return x !== val; });
        commit();
      });
    }
  }
  function chip(kind, label, val) {
    return '<button type="button" class="td662-chip" data-kind="' + kind + '" data-val="' + esc(val || '') + '">' +
      esc(label) + '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg></button>';
  }

  /* ---------- الورقة السفلية ---------- */
  function buildSheet() {
    var sh = byId('td662Sheet');
    if (sh) return sh;
    sh = document.createElement('div');
    sh.id = 'td662Sheet';
    sh.className = 'td662-sheet';
    sh.setAttribute('dir', 'rtl');
    sh.innerHTML =
      '<div class="td662-bd" data-td662-close="1"></div>' +
      '<div class="td662-panel" role="dialog" aria-modal="true" aria-label="تصفية">' +
        '<div class="td662-hd"><b>تصفية</b>' +
          '<button type="button" class="td662-x" data-td662-close="1" aria-label="إغلاق">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>' +
          '</button></div>' +
        '<div class="td662-body">' +
          '<div class="td662-sec" id="td662SecPrice">' +
            '<div class="td662-h">السعر</div>' +
            '<div class="td662-pline" id="td662PriceLine"></div>' +
            '<div class="td662-range" dir="ltr">' +
              '<div class="td662-track"><div class="td662-fill" id="td662Fill"></div></div>' +
              '<input id="td662RMin" type="range" class="td662-r" />' +
              '<input id="td662RMax" type="range" class="td662-r" />' +
            '</div>' +
          '</div>' +
          '<div class="td662-sec" id="td662SecSize"><div class="td662-h">المقاس</div><div class="td662-opts" id="td662Sizes"></div></div>' +
          '<div class="td662-sec" id="td662SecColor"><div class="td662-h">اللون</div><div class="td662-opts" id="td662Colors"></div></div>' +
        '</div>' +
        '<div class="td662-ft">' +
          '<button type="button" class="td662-reset" id="td662Reset">مسح الكل</button>' +
          '<button type="button" class="td662-apply" id="td662Apply">تطبيق</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(sh);
    sh.addEventListener('click', function (ev) {
      var t = ev.target;
      if (t && t.getAttribute && t.getAttribute('data-td662-close')) closeSheet();
    });
    byId('td662Reset').addEventListener('click', function () { reset(); commit(); fillSheet(); });
    byId('td662Apply').addEventListener('click', function () { closeSheet(); });
    return sh;
  }

  function openSheet() {
    var sh = buildSheet();
    draft = { min: ST.min, max: ST.max, priceOn: ST.priceOn };
    fillSheet();
    sh.classList.add('on');
    document.documentElement.classList.add('td662-lock');
  }
  function closeSheet() {
    var sh = byId('td662Sheet');
    if (sh) sh.classList.remove('on');
    document.documentElement.classList.remove('td662-lock');
  }

  function fillSheet() {
    var sh = byId('td662Sheet');
    if (!sh) return;
    /* السعر */
    var secP = byId('td662SecPrice');
    var hasPrice = (OPTS.max - OPTS.min) > 1;
    secP.style.display = hasPrice ? '' : 'none';
    if (hasPrice) {
      var rMin = byId('td662RMin'), rMax = byId('td662RMax');
      if (!ST.priceOn) { ST.min = OPTS.min; ST.max = OPTS.max; }
      var lo = Math.max(OPTS.min, Math.min(ST.min, OPTS.max));
      var hi = Math.min(OPTS.max, Math.max(ST.max, OPTS.min));
      rMin.min = rMax.min = OPTS.min;
      rMin.max = rMax.max = OPTS.max;
      rMin.step = rMax.step = 1;
      rMin.value = lo; rMax.value = hi;
      paintPrice(lo, hi);
      if (!rMin.__td662) {
        rMin.__td662 = 1; rMax.__td662 = 1;
        var onMove = function () {
          var a = Number(rMin.value), b = Number(rMax.value);
          if (a > b - 1) { if (this === rMin) a = b - 1; else b = a + 1; rMin.value = a; rMax.value = b; }
          paintPrice(a, b);
        };
        var onDone = function () {
          var a = Number(rMin.value), b = Number(rMax.value);
          ST.min = a; ST.max = b;
          ST.priceOn = (a > OPTS.min || b < OPTS.max);
          commit();
        };
        rMin.addEventListener('input', onMove);
        rMax.addEventListener('input', onMove);
        rMin.addEventListener('change', onDone);
        rMax.addEventListener('change', onDone);
      }
    }
    /* المقاس */
    var secS = byId('td662SecSize');
    var hasSizes = OPTS.sizes.length > 1;
    secS.style.display = hasSizes ? '' : 'none';
    if (hasSizes) {
      var html = '';
      OPTS.sizes.forEach(function (s) {
        html += '<button type="button" class="td662-opt' + (ST.sizes.indexOf(s) > -1 ? ' on' : '') + '" data-size="' + esc(s) + '">' + esc(s) + '</button>';
      });
      var host = byId('td662Sizes');
      host.innerHTML = html;
      var bs = host.querySelectorAll('.td662-opt');
      for (var i = 0; i < bs.length; i++) {
        bs[i].addEventListener('click', function () {
          var v = this.getAttribute('data-size');
          var k = ST.sizes.indexOf(v);
          if (k > -1) ST.sizes.splice(k, 1); else ST.sizes.push(v);
          this.classList.toggle('on');
          commit();
        });
      }
    }
    /* اللون */
    var secC = byId('td662SecColor');
    var hasColors = OPTS.colors.length > 1;
    secC.style.display = hasColors ? '' : 'none';
    if (hasColors) {
      var h2 = '';
      OPTS.colors.forEach(function (c) {
        h2 += '<button type="button" class="td662-opt td662-optc' + (ST.colors.indexOf(c) > -1 ? ' on' : '') + '" data-color="' + esc(c) + '">' +
          swatch(c) + '<span>' + esc(c) + '</span></button>';
      });
      var host2 = byId('td662Colors');
      host2.innerHTML = h2;
      var bc = host2.querySelectorAll('.td662-opt');
      for (var j = 0; j < bc.length; j++) {
        bc[j].addEventListener('click', function () {
          var v = this.getAttribute('data-color');
          var k = ST.colors.indexOf(v);
          if (k > -1) ST.colors.splice(k, 1); else ST.colors.push(v);
          this.classList.toggle('on');
          commit();
        });
      }
    }
  }

  function paintPrice(a, b) {
    var line = byId('td662PriceLine');
    if (line) line.textContent = money(a) + ' — ' + money(b);
    var fill = byId('td662Fill');
    if (fill && OPTS.max > OPTS.min) {
      var span = OPTS.max - OPTS.min;
      var l = ((a - OPTS.min) / span) * 100, r = ((b - OPTS.min) / span) * 100;
      fill.style.left = l + '%';
      fill.style.width = Math.max(0, r - l) + '%';
    }
  }

  /* ---------- تطبيق ---------- */
  var commitT = null;
  function commit() {
    if (commitT) clearTimeout(commitT);
    commitT = setTimeout(function () {
      commitT = null;
      try { if (typeof window.renderShop === 'function') window.renderShop(); } catch (e) {}
      renderBar();
      if (byId('td662Sheet') && byId('td662Sheet').classList.contains('on')) fillSheet();
    }, 60);
  }
  function reset() {
    ST.priceOn = false; ST.sizes = []; ST.colors = [];
    ST.min = OPTS.min; ST.max = OPTS.max;
  }

  /* ---------- الحالة الفارغة: بناء على عدد المنتجات المطابقة فعلا ---------- */
  function paint() {
    var matched = 0;
    try {
      var all = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
      for (var i = 0; i < all.length; i++) if (facetMatch(all[i])) matched++;
    } catch (e) { matched = 1; }
    var empty = byId('td662Empty');
    if (active() && !isHomeView() && matched === 0) {
      if (!empty) {
        var host = visibleGrid() || byId('productGrid');
        if (!host || !host.parentNode) return;
        empty = document.createElement('div');
        empty.id = 'td662Empty';
        empty.className = 'td662-empty';
        empty.innerHTML = '<div class="td662-empty-t">لا توجد منتجات مطابقة لهذه التصفية</div>' +
          '<button type="button" class="td662-reset2" id="td662EmptyClear">مسح التصفية</button>';
        host.parentNode.insertBefore(empty, host.nextSibling);
        var b = byId('td662EmptyClear');
        if (b) b.addEventListener('click', function () { reset(); commit(); });
      }
      empty.classList.remove('hidden');
    } else if (empty) empty.classList.add('hidden');
  }

  /* ---------- الربط ---------- */
  function afterRender() {
    try { computeBase(); } catch (e) {}
    try { placeBar(); } catch (e) {}
    try { paint(); } catch (e) {}
  }
  function install() {
    if (typeof window.renderShop !== 'function' || window.renderShop.__td662) { setTimeout(install, 180); return; }
    var orig = window.renderShop;
    var wrapped = function () {
      try { computeBase(); } catch (e) {}
      /* v663: الفلترة بإعادة الرسم من مصفوفة مفلترة — بلا إخفاء كروت بالـDOM */
      var all = (window.state && Array.isArray(window.state.products)) ? window.state.products : null;
      var restore = null;
      try {
        if (all && active()) {
          restore = all;
          window.state.products = all.filter(facetMatch);
        }
      } catch (e) {}
      var r;
      try { r = orig.apply(this, arguments); }
      finally {
        if (restore) { window.state.products = restore; }
      }
      try { afterRender(); } catch (e) {}
      /* رجّع عناصر التنقل (دوائر الأقسام والشرائح) لبياناتها الكاملة */
      if (restore) {
        try { if (typeof window.renderCircularStoryCategories === 'function') window.renderCircularStoryCategories(); } catch (e) {}
        try { if (typeof window.renderQuickFilterChips === 'function') window.renderQuickFilterChips(); } catch (e) {}
      }
      return r;
    };
    wrapped.__td662 = 1;
    window.renderShop = wrapped;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install);
  else install();
  setTimeout(install, 400);
  setTimeout(install, 1500);
  window.addEventListener('resize', function () { setTimeout(afterRender, 120); });
})();

