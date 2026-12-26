/* TrendAB Storefront Module: modules/core-05-features.js (v503) */
!function(){"use strict";var t=function(t){return document.getElementById(t)};function e(){var n=t("tdQuickChipsSlot");if(n){var o=t("tdQuickSortBar"),r=t("sortSelect");if(!o){(o=document.createElement("div")).id="tdQuickSortBar",o.className="td-v4-sort-bar h-scroll",o.innerHTML=[{val:"featured",label:"الأنسب لك"},{val:"newest",label:"الأحدث"},{val:"deals",label:"الأعلى خصماً"},{val:"price_asc",label:"الأقل سعراً"},{val:"price_desc",label:"الأعلى سعراً"}].map((function(t){return'<button type="button" class="td-v4-sort-pill" data-sort-val="'+t.val+'">'+t.label+"</button>"})).join("")+'<button type="button" id="tdV4ClearFilterBtn" class="td-v4-clear-pill" style="display:none;">مسح الكل ✕</button>',n.insertAdjacentElement("afterend",o),o.querySelectorAll(".td-v4-sort-pill").forEach((function(t){t.onclick=function(){var n=t.dataset.sortVal;if(r){if(!Array.from(r.options).some((function(t){return t.value===n}))){var o=document.createElement("option");o.value=n,o.textContent=t.textContent,r.appendChild(o)}r.value=n,r.dispatchEvent(new Event("change",{bubbles:!0}))}e()}}));var a=t("tdV4ClearFilterBtn");a&&(a.onclick=function(){"function"==typeof window.goToStoreHome?window.goToStoreHome():"function"==typeof window.__setStoreFilter&&window.__setStoreFilter("الكل","الكل",{dealsOnly:!1})})}var i=r?r.value:"featured";o.querySelectorAll(".td-v4-sort-pill").forEach((function(t){t.classList.toggle("on",t.dataset.sortVal===i)}));var d=t("tdV4ClearFilterBtn");if(d){var s=void 0!==window.activeCategory&&"الكل"!==window.activeCategory||void 0!==window.searchQuery&&!!window.searchQuery||!!window.wishlistFilterActive||window._quickFilter&&"all"!==window._quickFilter;d.style.display=s?"inline-flex":"none"}}}function n(){try{e()}catch(t){}try{document.querySelectorAll("#productGrid .pc[data-pid]").forEach((function(t){if("1"!==t.dataset.tdV4Done&&function(t){for(var e=window.state&&Array.isArray(window.state.products)?window.state.products:[],n=0;n<e.length;n++)if(String(e[n].id)===String(t))return e[n];return null}(t.dataset.pid)){t.dataset.tdV4Done="1";var e=t.querySelector(".pc-body");if(e){var n=e.querySelector(".td-v4-colors");n&&n.remove()}}}))}catch(t){}}function o(){n();var e=t("productGrid");if(e&&"MutationObserver"in window){var o=null;new MutationObserver((function(){o&&cancelAnimationFrame(o),o=requestAnimationFrame(n)})).observe(e,{childList:!0})}}"loading"===document.readyState?document.addEventListener("DOMContentLoaded",o,{once:!0}):o()}(),function(){"use strict";var t=document;function e(t,e){try{if(void 0===e)return localStorage.getItem(t);localStorage.setItem(t,e)}catch(t){}return null}t.documentElement;var n=window.requestIdleCallback?function(t){window.requestIdleCallback(t,{timeout:1500})}:function(t){setTimeout(t,300)},o={errors:[],vitals:{},started:Date.now()};try{o.errors=JSON.parse(e("td_err_log_v1")||"[]")}catch(t){o.errors=[]}function r(t,n,r){try{o.errors.unshift({t:(new Date).toISOString(),m:String(t||"").slice(0,160),s:String(n||"").split("/").pop().slice(0,40),l:r||0}),o.errors=o.errors.slice(0,25),e("td_err_log_v1",JSON.stringify(o.errors))}catch(t){}}window.addEventListener("error",(function(t){r(t&&t.message,t&&t.filename,t&&t.lineno)})),window.addEventListener("unhandledrejection",(function(t){r("promise: "+(t&&t.reason&&(t.reason.message||t.reason)),"",0)}));try{new PerformanceObserver((function(t){t.getEntries().forEach((function(t){o.vitals.lcp=Math.round(t.startTime)}))})).observe({type:"largest-contentful-paint",buffered:!0});var a=0;new PerformanceObserver((function(t){t.getEntries().forEach((function(t){t.hadRecentInput||(a+=t.value)})),o.vitals.cls=Math.round(1e3*a)/1e3})).observe({type:"layout-shift",buffered:!0});var i=0;new PerformanceObserver((function(t){t.getEntries().forEach((function(t){i+=Math.max(0,t.duration-50)})),o.vitals.tbt=Math.round(i)})).observe({type:"longtask",buffered:!0})}catch(t){}window.tdDiag=function(){var n=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0]||{};return{version:e("td_app_ver"),vitals:o.vitals,dcl:Math.round(n.domContentLoadedEventEnd||0),load:Math.round(n.loadEventEnd||0),dom:t.getElementsByTagName("*").length,errors:o.errors}},function(){var e=null,n=0;function o(o,r,a){var i=e||((e=t.createElement("div")).id="tdNetBar",e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),t.body.appendChild(e),e);i.className="show "+r,i.textContent=o,clearTimeout(n),a&&(n=setTimeout((function(){i.className=""}),a))}var r=0;window.addEventListener("offline",(function(){clearTimeout(r),r=setTimeout((function(){!1===navigator.onLine&&o("لا يوجد اتصال — بيانات محفوظة","off",3500)}),2500)})),window.addEventListener("online",(function(){clearTimeout(r),o("✓ عاد الاتصال","on",2200)})),!1===navigator.onLine&&setTimeout((function(){!1===navigator.onLine&&o("لا يوجد اتصال — بيانات محفوظة","off",3500)}),2500)}();var d={"✕":"إغلاق","×":"إغلاق","✖":"إغلاق","↑":"العودة للأعلى","":"المفضلة","":"المفضلة","‹":"السابق","›":"التالي","+":"زيادة","−":"إنقاص","-":"إنقاص"},s={x:"إغلاق","shopping-bag":"السلة","shopping-cart":"السلة",heart:"المفضلة",search:"بحث",menu:"القائمة",bell:"الإشعارات",camera:"بحث بالصورة","arrow-up":"العودة للأعلى",trash:"حذف","trash-2":"حذف",plus:"زيادة",minus:"إنقاص",share:"مشاركة","share-2":"مشاركة","chevron-down":"توسيع","chevron-left":"السابق","chevron-right":"التالي",user:"حسابي","message-circle":"الدردشة"},c=!1;function l(){c||(c=!0,n((function(){c=!1,function(){try{Array.prototype.forEach.call(t.querySelectorAll("img:not([alt])"),(function(t){t.setAttribute("alt","")})),Array.prototype.forEach.call(t.querySelectorAll('button:not([aria-label]), a[role="button"]:not([aria-label])'),(function(t){if(t.getAttribute("title"))t.setAttribute("aria-label",t.getAttribute("title"));else{var e=(t.textContent||"").replace(/\s+/g," ").trim();if(!e||d[e]){var n=d[e];if(!n){var o=t.querySelector("[data-lucide]");o&&(n=s[o.getAttribute("data-lucide")])}n&&t.setAttribute("aria-label",n)}}})),Array.prototype.forEach.call(t.querySelectorAll('input:not([aria-label]):not([type="hidden"])'),(function(t){var e=t.getAttribute("placeholder");e&&!t.id||e&&t.setAttribute("aria-label",e)}))}catch(t){}}()})))}try{new MutationObserver(l).observe(t.body,{childList:!0,subtree:!0})}catch(t){}l();var u=!1;function p(){u||(u=!0,n((function(){u=!1,function(){try{var e=t.getElementById("productGrid"),n=0;Array.prototype.forEach.call(t.querySelectorAll("img:not([data-td5])"),(function(t){t.setAttribute("data-td5","1"),t.hasAttribute("decoding")||t.setAttribute("decoding","async"),t.hasAttribute("loading")||e&&n++<4&&e.contains(t)||t.setAttribute("loading","lazy")}))}catch(t){}}()})))}try{new MutationObserver(p).observe(t.body,{childList:!0,subtree:!0})}catch(t){}p(),function(){try{var e=t.getElementById("productGrid");if(e&&!e.children.length){var n='<div id="tdBootSkeleton" style="display:contents;">'+[1,2,3,4].map((function(){return'<div class="td-skel-card"><div class="td-skel-img"></div><div class="td-skel-line" style="width:72%;"></div><div class="td-skel-line" style="width:45%;"></div></div>'})).join("")+"</div>";e.innerHTML=n,setTimeout((function(){var n=t.getElementById("tdBootSkeleton");n&&e.children.length>1&&n.remove()}),6e3)}window.openTrustGuide=function(){var e=t.getElementById("tdTrustGuideModal");e?e.style.display="flex":((e=t.createElement("div")).id="tdTrustGuideModal",e.setAttribute("dir","rtl"),e.style.cssText="position:fixed;inset:0;z-index:9995;display:flex;align-items:flex-end;justify-content:center;background:rgba(15,23,42,0.52);",e.innerHTML='<div style="width:100%;max-width:460px;background:#ffffff;border-radius:22px 22px 0 0;padding:18px 18px 24px;box-shadow:0 -8px 30px rgba(0,0,0,0.2);" data-td-click="stopProp"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;"><div style="font-size:15px;font-weight:900;color:#0f766e;">كيف تطلب من TrendAB بكل سهولة؟</div><button type="button" data-td-click="closeTrustGuide" style="width:32px;height:32px;border-radius:50%;border:0;background:#f1f5f9;color:#0f172a;font-weight:900;cursor:pointer;">✕</button></div><div style="display:flex;flex-direction:column;gap:10px;font-size:12.5px;color:#334155;line-height:1.6;"><div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;"><b style="color:#0f172a;">1. اختر ما يعجبك بدون تسجيل حساب:</b> تصفح الأقسام، اختر اللون أو المقاس المتوفر وأضف للسلة فوراً.</div><div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;"><b style="color:#0f172a;">2. معلومات بسيطة فقط:</b> اكتب اسمك، رقم هاتفك، ومحافظتك لإرسال الطلب وتأكيده معك مباشرة.</div><div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;"><b style="color:#0f172a;">3. توصيل ومتابعة واضحة:</b> تصل الشحنة ('+String(window.tdGetLiveDeliveryEta?window.tdGetLiveDeliveryEta():"3–5 أيام عمل")+') للمحافظات السورية حسب شركة الشحن، وتتابع حالتها من قسم «طلباتي».</div></div><button type="button" data-td-click="closeTrustGuide" style="margin-top:14px;width:100%;padding:11px;border-radius:14px;border:0;background:#0f766e;color:#fff;font-size:13px;font-weight:900;cursor:pointer;">فهمت، متابعة التسوق</button></div>',e.onclick=function(){e.style.display="none"},t.body.appendChild(e))},t.addEventListener("DOMContentLoaded",(function(){var e=t.getElementById("temuTrustBar");e&&(e.style.cursor="pointer",e.title="اضغط لمعرفة طريقة الطلب والتوصيل",e.addEventListener("click",window.openTrustGuide))}))}catch(t){}}()}(),function(){"use strict";function t(t){return String(t||"").toLowerCase().replace(/[\u064B-\u065F\u0670]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/\s+/g," ").trim()}window.tdNormAr=t;var e="",n={};window.tdSmartSearch=function(o){var r=window.state&&Array.isArray(window.state.products)?window.state.products:[],a=t(o);if(!a)return r;for(var i=a.split(" ").filter(Boolean),d=function(){var o=window.state&&Array.isArray(window.state.products)?window.state.products:[],r=o.length+":"+(o[0]?o[0].id:"")+":"+(o[o.length-1]?o[o.length-1].id:"");if(r===e)return n;e=r,n={};for(var a=0;a<o.length;a++){var i=o[a];i&&(n[i.id]=t([i.name,i.category,i.subCategory,i.desc,i.brand].filter(Boolean).join(" ")))}return n}(),s=[],c=0;c<r.length;c++){var l=r[c];if(l){for(var u=d[l.id]||"",p=!0,f=0;f<i.length;f++)if(-1===u.indexOf(i[f])){p=!1;break}if(p){var m=-1!==t(l.name).indexOf(a)?100:50;!1!==l.inStock&&(m+=10),s.push({p:l,s:m})}}}return s.sort((function(t,e){return e.s-t.s})),s.map((function(t){return t.p}))};var o=!1;function r(){if(!o){var t=window.state&&Array.isArray(window.state.products)?window.state.products:[];if(t.length){o=!0;for(var e=Math.min(8,t.length),n=0;n<e;n++){var r=t[n]&&t[n].image;if(r){var a="function"==typeof window.tdThumbUrl?window.tdThumbUrl(r):r,i=new Image;i.decoding="async",i.src=a}}}}}var a=window.requestIdleCallback?function(t){window.requestIdleCallback(t,{timeout:2500})}:function(t){setTimeout(t,900)};document.addEventListener("DOMContentLoaded",(function(){setTimeout((function(){a(r)}),1200)}))}(),function(){"use strict";var t=document,e=0,n=[];function o(t){t instanceof HTMLImageElement&&"1"!==t.dataset.tdFade&&(t.dataset.tdFade="1",t.style.opacity="1")}t.addEventListener("click",(function(o){var r=o.target&&"modalMainImg"===o.target.id?o.target:null;if(r){var cs=r.currentSrc||r.src,a=[];t.querySelectorAll("#modalThumbsRow img").forEach((function(t){var u=t.currentSrc||t.src;u&&-1===a.indexOf(u)&&a.push(u)})),!a.length&&cs&&a.push(cs);var i=a.indexOf(cs);if(i<0&&cs){a.unshift(cs);i=0}n=a;var d=function(){var o=t.getElementById("tdPhotoLightbox");if(o)return o;function r(o){if(n.length){e=(o+n.length)%n.length;var r=t.getElementById("tdLbImg"),a=t.getElementById("tdLbCount");r&&(r.style.opacity="0.4",r.src=n[e],r.onload=function(){r.style.opacity="1"}),a&&(a.textContent=e+1+" / "+n.length)}}(o=t.createElement("div")).id="tdPhotoLightbox",o.setAttribute("dir","rtl"),o.style.cssText="position:fixed;inset:0;z-index:10050;background:rgba(5,8,15,0.96);display:none;flex-direction:column;align-items:center;justify-content:center;touch-action:pan-y;",o.innerHTML='<div style="position:absolute;top:calc(14px + env(safe-area-inset-top,0px));left:16px;right:16px;display:flex;align-items:center;justify-content:space-between;z-index:2;"><span id="tdLbCount" style="color:#fff;font-size:12.5px;font-weight:800;background:rgba(255,255,255,0.14);padding:5px 12px;border-radius:999px;">1 / 1</span><button type="button" id="tdLbClose" aria-label="إغلاق" style="width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,0.18);color:#fff;font-size:18px;font-weight:900;cursor:pointer;">✕</button></div><img id="tdLbImg" alt="معاينة الصورة" style="max-width:96vw;max-height:82vh;object-fit:contain;border-radius:12px;transition:opacity 0.18s ease;" /><div style="position:absolute;bottom:calc(18px + env(safe-area-inset-bottom,0px));display:flex;gap:14px;z-index:2;"><button type="button" id="tdLbPrev" style="padding:8px 18px;border-radius:999px;border:1px solid rgba(255,255,255,0.24);background:rgba(255,255,255,0.12);color:#fff;font-size:13px;font-weight:800;cursor:pointer;">السابق ›</button><button type="button" id="tdLbNext" style="padding:8px 18px;border-radius:999px;border:1px solid rgba(255,255,255,0.24);background:rgba(255,255,255,0.12);color:#fff;font-size:13px;font-weight:800;cursor:pointer;">‹ التالي</button></div>',t.body.appendChild(o),t.getElementById("tdLbClose").onclick=function(){o.style.display="none"},t.getElementById("tdLbPrev").onclick=function(t){t.stopPropagation(),r(e-1)},t.getElementById("tdLbNext").onclick=function(t){t.stopPropagation(),r(e+1)},o.onclick=function(t){t.target===o&&(o.style.display="none")};var a=0;return o.addEventListener("touchstart",(function(t){t.touches&&t.touches[0]&&(a=t.touches[0].clientX)}),{passive:!0}),o.addEventListener("touchend",(function(t){if(t.changedTouches&&t.changedTouches[0]){var n=t.changedTouches[0].clientX-a;Math.abs(n)>45&&r(n>0?e-1:e+1)}}),{passive:!0}),o.__show=r,o}();d.style.display="flex",d.__show(i>=0?i:0)}})),t.addEventListener("DOMContentLoaded",(function(){t.querySelectorAll("#productGrid img, #tdCatPageGrid img").forEach(o),"MutationObserver"in window&&new MutationObserver((function(t){t.forEach((function(t){t.addedNodes.forEach((function(t){1===t.nodeType&&("IMG"===t.tagName?o(t):t.querySelectorAll&&t.querySelectorAll("#productGrid img, #tdCatPageGrid img").forEach(o))}))}))})).observe(t.documentElement,{childList:!0,subtree:!0})}));var r=window.showToast;"function"!=typeof r||window.__tdV176ToastWrap||(window.__tdV176ToastWrap=!0,window.showToast=function(e){var n=r.apply(this,arguments);if("string"==typeof e&&-1!==e.indexOf("السلة")&&-1===e.indexOf("فارغة")){var o=t.getElementById("toastBanner");if(o&&!o.querySelector(".td-toast-go")){var a=t.createElement("button");a.type="button",a.className="td-toast-go",a.textContent="عرض السلة ←",a.style.cssText="margin-inline-start:10px;background:#0f766e;color:#fff;border:0;border-radius:999px;padding:3px 10px;font-size:11px;font-weight:900;cursor:pointer;",a.onclick=function(t){t.stopPropagation(),"function"==typeof window.closeProductModal&&window.closeProductModal(),"function"==typeof window.switchTab&&window.switchTab("cart")},o.appendChild(a)}}return n})}(),function(){"use strict";var t=document,e="https://bushra-online-4f2d7-default-rtdb.firebaseio.com";function n(){setInterval((async function(){try{if(document.hidden||"undefined"!=typeof navigator&&!1===navigator.onLine)return;var t=localStorage.getItem("td_my_orders_v1");if(!t)return;var n=JSON.parse(t);if(!Array.isArray(n)||!n.length)return;for(var o=!1,r=0;r<Math.min(n.length,5);r++){var a=n[r];if(a&&a.id){var i=await fetch(e+"/orders/"+encodeURIComponent(a.id)+"/status.json");if(i.ok){var d=await i.json();if(d&&"string"==typeof d&&d!==a.status&&(a.status=d,o=!0,"function"==typeof window.showToast)){var s="confirmed"===d?"تم تأكيد طلبك":"shipped"===d?"طلبك بالطريق إليك":"تحديث على طلبك: "+d;window.showToast(s)}}}}o&&localStorage.setItem("td_my_orders_v1",JSON.stringify(n))}catch(t){}}),6e4)}function o(){var e="td_last_customer_v1";t.addEventListener("submit",(function(){try{var n=(t.getElementById("custName")||{}).value||"",o=(t.getElementById("custPhone")||{}).value||"",r=(t.getElementById("custGov")||{}).value||"",a=(t.getElementById("custAddress")||{}).value||"";n&&o&&localStorage.setItem(e,JSON.stringify({name:n,phone:o,gov:r,addr:a}))}catch(t){}}),!0);var n=function(){try{var n=JSON.parse(localStorage.getItem(e)||"null");if(!n)return;var o=t.getElementById("custName"),r=t.getElementById("custPhone"),a=t.getElementById("custGov"),i=t.getElementById("custAddress");o&&!o.value&&n.name&&(o.value=n.name),r&&!r.value&&n.phone&&(r.value=n.phone),a&&!a.value&&n.gov&&(a.value=n.gov),i&&!i.value&&n.addr&&(i.value=n.addr)}catch(t){}};"loading"===t.readyState?t.addEventListener("DOMContentLoaded",n):setTimeout(n,800)}window.tdCopyProductLink=function(e){try{var n="https://trendab.web.app/?product="+encodeURIComponent(e);if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(n);else{var o=t.createElement("textarea");o.value=n,t.body.appendChild(o),o.select(),t.execCommand("copy"),o.remove()}"function"==typeof window.showToast&&window.showToast("تم نسخ رابط المنتج")}catch(t){}},"loading"===t.readyState?t.addEventListener("DOMContentLoaded",(function(){n(),o()})):(n(),o())}(),function(){"use strict";var t=document,e="td_v193_recent_ids";function n(t){return"function"==typeof window.__esc?window.__esc(t):String(null==t?"":t).replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))}function o(t){return"function"==typeof window.tdNormAr?window.tdNormAr(t):String(t||"").toLowerCase().replace(/[\u064B-\u065F\u0670]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").trim()}function r(){var e=t.getElementById("tdV203RecommendedWrap");e&&(e.hidden=!0)}function a(){!function(){var e=t.getElementById("searchInput");if(e&&!t.getElementById("tdV200SearchSuggestions")){var r=e.closest(".relative")||e.parentElement;if(r){r.classList.add("td-v200-search-host");var a=t.createElement("div");a.id="tdV200SearchSuggestions",a.className="td-v200-search-suggestions",a.hidden=!0,a.setAttribute("role","listbox"),r.appendChild(a),e.addEventListener("input",d),e.addEventListener("focus",(function(){(e.value||"").trim().length>=2&&d()})),e.addEventListener("keydown",(function(t){"Escape"===t.key&&i()})),t.addEventListener("click",(function(t){var e=t.target.closest("[data-td-suggest]");if(e){var n=e.getAttribute("data-td-suggest");return i(),void("function"==typeof window.openProductModal&&window.openProductModal(n))}r.contains(t.target)||i()}))}}function i(){a.hidden=!0}function d(){var t=o(e.value||"");if(t.length<2)i();else{var r=(window.state&&Array.isArray(window.state.products)?window.state.products.filter(Boolean):[]).filter((function(e){return o([e.name,e.nameAr,e.nameEn,e.brand,e.brandAr,e.category,e.subCategory,e.desc,e.description].join(" ")).indexOf(t)>=0})).slice(0,6);r.length?(a.innerHTML='<div class="td-v200-suggest-title">نتائج سريعة</div>'+r.map((function(t){var e=function(t){return t&&(t.image||Array.isArray(t.images)&&t.images[0])||""}(t);return'<button type="button" role="option" class="td-v200-suggest-item" data-td-suggest="'+n(t.id)+'">'+(e?'<img src="'+n(e)+'" alt="" loading="lazy">':'<span class="td-v200-suggest-placeholder">✦</span>')+"<span><b>"+n(t.name||"")+"</b><small>"+n(t.category||"")+" · <i>"+n(function(t){var e="function"==typeof getDiscountedUsd?getDiscountedUsd(t):Number(t&&t.priceUsd||0)*(1-Number(t&&t.discount||0)/100);try{return"function"==typeof window.getDisplayPrice?window.getDisplayPrice(e,t).primary:"function"==typeof window.formatPrice?window.formatPrice(e,t):"$"+e.toFixed(2)}catch(t){return"$"+e.toFixed(2)}}(t))+"</i></small></span></button>"})).join(""),a.hidden=!1):i()}}}(),function(){if("function"==typeof window.openProductModal&&!window.openProductModal.__tdV203Hooked){var t=window.openProductModal;window.openProductModal=function(n){var o=n&&"object"==typeof n?n.id:n;return o&&function(t){if(t){var n=String(t),o=function(){try{var t=JSON.parse(localStorage.getItem(e)||"[]");return Array.isArray(t)?t.map(String):[]}catch(t){return[]}}().filter((function(t){return t!==n}));o.unshift(n);try{localStorage.setItem(e,JSON.stringify(o.slice(0,10)))}catch(t){}r()}}(o),t.apply(this,arguments)},window.openProductModal.__tdV203Hooked=!0}}(),r()}"loading"===t.readyState?t.addEventListener("DOMContentLoaded",a,{once:!0}):a();var i=0,d=setInterval((function(){a(),++i>=20&&clearInterval(d)}),600)}(),function(){var t=window._shareActiveProduct;window._shareActiveProduct=async function(){var e=null;try{if(window.selectedModalProduct&&(e=window.selectedModalProduct),!e&&window.state&&Array.isArray(window.state.products)){var n=new URLSearchParams(location.search).get("p")||new URLSearchParams(location.search).get("product");n&&(e=window.state.products.find((function(t){return String(t.id)===String(n)})))}}catch(t){}if(!e&&"function"==typeof t)return t.apply(this,arguments);if(e){var o=[];Array.isArray(e.images)&&e.images.forEach((function(t){t&&-1===o.indexOf(t)&&o.push(t)})),e.image&&-1===o.indexOf(e.image)&&o.unshift(e.image),o=o.slice(0,6);var r="https://trendab.web.app/?product="+encodeURIComponent(e.id),a=String(e.desc||e.description||"").replace(/\s+/g," ").trim(),i=a?a.slice(0,115)+(a.length>115?"…":""):"",d=Array.isArray(e.sizes)&&e.sizes.length?e.sizes.join(" · "):"",s=Array.isArray(e.colors)&&e.colors.length?e.colors.join(" · "):"",c=[""+e.name];d&&c.push("المقاسات: "+d),s&&c.push("الألوان: "+s),i&&c.push(""+i),c.push("رابط المنتج المباشر:\n"+r);var l=c.join("\n");try{navigator.clipboard&&navigator.clipboard.writeText&&await navigator.clipboard.writeText(r),"function"==typeof showToast&&showToast("تم نسخ رابط المنتج المباشر")}catch(t){}if(window.TrendABAndroid&&"function"==typeof window.TrendABAndroid.shareMultipleImages&&o.length)window.TrendABAndroid.shareMultipleImages(e.name||"TrendAB",l,JSON.stringify(o));else{if(navigator.share&&navigator.canShare&&o.length)try{for(var u=[],p=0;p<Math.min(o.length,4);p++){var f="undefined"!=typeof AbortController?new AbortController:null,m=f?setTimeout((function(){f.abort()}),3e3):null,g=await fetch(o[p],f?{signal:f.signal}:void 0).catch((function(){return null}));if(m&&clearTimeout(m),g&&g.ok){var h=await g.blob(),w=/png/i.test(h.type)?"png":/webp/i.test(h.type)?"webp":"jpg";u.push(new File([h],"TrendAB-"+e.id+"-"+(p+1)+"."+w,{type:h.type||"image/jpeg"}))}}if(u.length&&navigator.canShare({files:u}))return void await navigator.share({title:e.name,text:l,url:r,files:u})}catch(t){}if(navigator.share)try{return void await navigator.share({title:e.name,text:l,url:r})}catch(t){}try{navigator.clipboard&&navigator.clipboard.writeText&&await navigator.clipboard.writeText(l+"\n"+r),"function"==typeof showToast&&showToast("✓ تم نسخ النص والرابط للمشاركة")}catch(t){}}}}}(),function(){window.__tdPickVisualCandidates=async function(t,e){try{var n=new Image;await new Promise((function(e,o){n.onload=e,n.onerror=o,n.src=t}));var o=n.width,r=n.height,a=r>1.38*o,i=a?Math.round(.04*o):0,d=a?Math.round(.14*r):0,s=a?Math.round(.92*o):o,c=a?Math.round(.68*r):r,l=document.createElement("canvas");l.width=36,l.height=36;var u=l.getContext("2d");function p(t){for(var e=new Array(24).fill(0),n=0,o=0;o<t.length;o+=4){var r=t[o],a=t[o+1],i=t[o+2];if(!(r>242&&a>242&&i>242||r<14&&a<14&&i<14)){n++;var d=Math.max(r,a,i),s=d-Math.min(r,a,i);if(s<18)e[18+Math.min(5,Math.floor((r+a+i)/3/43))]++;else{var c=d===r?(a-i)/s%6:d===a?(i-r)/s+2:(r-a)/s+4;c=(60*c+360)%360,e[Math.min(17,Math.floor(c/20))]++}}}if(n>0)for(var l=0;l<24;l++)e[l]/=n;return e}u.drawImage(n,i,d,s,c,0,0,36,36);var f=p(u.getImageData(0,0,36,36).data),m=document.createElement("canvas");m.width=36,m.height=36,m.getContext("2d").drawImage(n,i+.22*s,d+.18*c,.56*s,.64*c,0,0,36,36);var g=p(m.getContext("2d").getImageData(0,0,36,36).data),h=document.createElement("canvas");h.width=36,h.height=36,h.getContext("2d").drawImage(n,i+.05*s,d+.22*c,.44*s,.56*c,0,0,36,36);var w=p(h.getContext("2d").getImageData(0,0,36,36).data);function y(t){for(var e=0,n=0,o=0,r=0;r<24;r++)e+=Math.abs(f[r]-t[r]),n+=Math.abs(g[r]-t[r]),o+=Math.abs(w[r]-t[r]);return Math.min(e,n,o)}var b=window.__tdV217HistCache=window.__tdV217HistCache||{},v=[];e.filter((function(t){return t&&!1!==t.inStock})).slice(0,200).forEach((function(t){var e=[];t.image&&e.push(t.image),Array.isArray(t.images)&&t.images.forEach((function(t){t&&-1===e.indexOf(t)&&e.push(t)})),e.slice(0,4).forEach((function(e){v.push({p:t,url:e})}))}));var x=new Array(v.length),S=0,C=0;await new Promise((function(t){if(!v.length)return t();!function e(){if(S>=v.length&&0===C)return t();for(;C<8&&S<v.length;)!function(t){C++;var n=v[t],o=n.url;if(b[o]){var r=y(b[o]);return x[t]={p:n.p,url:o,dist:r},C--,void e()}var a=new Image;a.crossOrigin="anonymous";var i=setTimeout((function(){a.onload=a.onerror=null,x[t]={p:n.p,url:o,dist:9},C--,e()}),1200);a.onload=function(){clearTimeout(i);try{var r=document.createElement("canvas");r.width=36,r.height=36,r.getContext("2d").drawImage(a,0,0,36,36);var d=p(r.getContext("2d").getImageData(0,0,36,36).data);b[o]=d;var s=y(d);x[t]={p:n.p,url:o,dist:s}}catch(e){x[t]={p:n.p,url:o,dist:9}}C--,e()},a.onerror=function(){clearTimeout(i),x[t]={p:n.p,url:o,dist:9},C--,e()},a.src=o.indexOf("/image/upload/")>=0?o.replace("/image/upload/","/image/upload/w_64,h_64,c_fill,f_jpg/"):o}(S++)}()}));var _={};return x.filter(Boolean).forEach((function(t){var e=String(t.p.id);(!_[e]||t.dist<_[e].dist)&&(_[e]=t)})),Object.values(_).sort((function(t,e){return t.dist-e.dist})).slice(0,10).map((function(t){return{id:t.p.id,name:t.p.name,imageUrl:t.url}}))}catch(A){return[]}};var t=window.fetch;"function"!=typeof t||window.__tdV217FetchHook||(window.__tdV217FetchHook=!0,window.fetch=async function(e,n){try{if(String(e).indexOf("trendab-ai.trendab-store.workers.dev")>=0&&n&&"string"==typeof n.body){var o=JSON.parse(n.body);if(o&&!0===o.visualSearch&&Array.isArray(o.catalog)){for(var r=window.state&&Array.isArray(window.state.products)?window.state.products:[],a={},i=0;i<r.length;i++)r[i]&&r[i].id&&r[i].image&&(a[String(r[i].id)]=r[i].image);n=Object.assign({},n,{body:JSON.stringify(o)})}}}catch(t){}return t.call(this,e,n)})}(),function(){"use strict";var t=document,e=0,n=0;function o(t){try{return t()}catch(t){return}}function r(){var e=t.getElementById("tdDiagModal");e&&e.remove()}function a(){r();var e=function(){var e={};try{e="function"==typeof window.tdDiag?window.tdDiag():{}}catch(t){}var n=navigator,r=n.connection||{};return{time:(new Date).toISOString(),app:window.TrendABAndroid&&"function"==typeof window.TrendABAndroid.getAppVersion?"android "+o((function(){return window.TrendABAndroid.getAppVersion()})):"web",site:e.version||o((function(){return localStorage.getItem("td_app_ver")})),vitals:e.vitals||{},dcl:e.dcl,load:e.load,dom:e.dom||t.getElementsByTagName("*").length,products:o((function(){return(window.state&&window.state.products||[]).length})),net:{online:n.onLine,type:r.effectiveType,downlink:r.downlink,rtt:r.rtt,saveData:r.saveData},device:{memGB:n.deviceMemory,cores:n.hardwareConcurrency,screen:screen.width+"x"+screen.height,dpr:window.devicePixelRatio,ua:String(n.userAgent).slice(0,140)},errors:e.errors||[]}}(),n=JSON.stringify(e,null,2),a=e.vitals||{},d=t.createElement("div");d.id="tdDiagModal",d.setAttribute("role","dialog"),d.setAttribute("aria-label","تشخيص التطبيق"),d.innerHTML='<div class="tdg-card"><div class="tdg-head"><b>تشخيص TrendAB</b><button type="button" class="tdg-x" aria-label="إغلاق">✕</button></div><div class="tdg-grid">'+i("الإصدار",e.site||"—")+i("التطبيق",e.app)+i("LCP",null!=a.lcp?a.lcp+" ms":"—")+i("CLS",null!=a.cls?a.cls:"—")+i("TBT",null!=a.tbt?a.tbt+" ms":"—")+i("DOM",e.dom)+i("الشبكة",(e.net.type||"—")+(!1===e.net.online?" (غير متصل)":""))+i("الذاكرة",e.device.memGB?e.device.memGB+" GB":"—")+i("المنتجات",null!=e.products?e.products:"—")+i("أخطاء",(e.errors||[]).length)+'</div><pre class="tdg-pre"></pre><div class="tdg-act"><button type="button" class="tdg-copy">نسخ التقرير</button></div></div>',t.body.appendChild(d),d.querySelector(".tdg-pre").textContent=n,d.querySelector(".tdg-x").onclick=r,d.addEventListener("click",(function(t){t.target===d&&r()})),d.querySelector(".tdg-copy").onclick=function(e){var o=e.currentTarget;function r(t){o.textContent=t?"✓ تم النسخ — الصقه في واتساب":"تعذّر النسخ: حدّد النص يدوياً"}try{if(navigator.clipboard&&navigator.clipboard.writeText)return void navigator.clipboard.writeText(n).then((function(){r(!0)}),(function(){r(!1)}))}catch(t){}try{var a=t.createRange();a.selectNodeContents(d.querySelector(".tdg-pre"));var i=window.getSelection();i.removeAllRanges(),i.addRange(a),r(t.execCommand&&t.execCommand("copy"))}catch(t){r(!1)}}}function i(t,e){return'<div class="tdg-c"><span>'+t+"</span><b>"+String(null==e?"—":e).replace(/[<>&]/g,"")+"</b></div>"}t.addEventListener("click",(function(t){if(t.target&&t.target.closest&&t.target.closest("header img, #headerBrandName")){var o=Date.now();e=o-n<900?e+1:1,n=o,e>=5&&(e=0,a())}}),!0),window.tdOpenDiag=a}(),function(){"use strict";var t=document,e={},n=null,o=0,r=0;function a(t){var e=t.getAttribute("data-pid")||("openProduct"===t.getAttribute("data-td-click")?t.getAttribute("data-td-arg"):"");if(e)return e;var n=/openProductModal\('([^']+)'\)/.exec(t.getAttribute("onclick")||"");return n?n[1]:""}function i(t){if(!t.__tdv211){t.__tdv211=1;var o=a(t);o&&!e[o]&&n&&(e[o]=1)}}function d(t){try{if(1!==t.nodeType)return;t.classList&&t.classList.contains("pc")&&i(t);for(var e=t.querySelectorAll?t.querySelectorAll(".pc"):[],n=0;n<e.length;n++)i(e[n])}catch(t){}}function s(){var e=t.getElementById("cartBadge");if(e&&!e.__tdv211){e.__tdv211=1;var n=e.textContent;new MutationObserver((function(){var t=e.textContent;t!==n&&(n=t,e.classList.remove("td-bump"),e.offsetWidth,e.classList.add("td-bump"),setTimeout((function(){e.classList.remove("td-bump")}),600))})).observe(e,{childList:!0,characterData:!0,subtree:!0})}}function c(){try{if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;"IntersectionObserver"in window&&(n=new IntersectionObserver((function(t){t.forEach((function(t){t.isIntersecting&&function(t,i){if(n)try{n.unobserve(t)}catch(t){}var d=a(t);d&&(e[d]=1),t.classList.remove("td-pre"),t.style.animationDelay=55*Math.min(o++,7)+"ms",clearTimeout(r),r=setTimeout((function(){o=0}),160),t.classList.add("td-reveal"),setTimeout((function(){t.classList.remove("td-reveal"),t.style.animationDelay=""}),1e3)}(t.target)}))}),{threshold:.06,rootMargin:"0px 0px 6% 0px"})),d(t.body),new MutationObserver((function(t){for(var e=0;e<t.length;e++)for(var n=t[e].addedNodes,o=0;o<n.length;o++)d(n[o])})).observe(t.body,{childList:!0,subtree:!0}),t.addEventListener("click",(function(t){var e=t.target&&t.target.closest&&t.target.closest(".pc-heart, #modalWishBtn");e&&(e.classList.remove("td-pop"),requestAnimationFrame((function(){e.classList.add("td-pop")})),setTimeout((function(){e.classList.remove("td-pop")}),600))}),!0),t.addEventListener("pointerdown",(function(e){var n=e.target&&e.target.closest&&e.target.closest("#modalAddToCartBtn");if(n){var o=n.getBoundingClientRect(),r=2*Math.max(o.width,o.height),a=t.createElement("span");a.className="td-ripple",a.style.cssText="width:"+r+"px;height:"+r+"px;left:"+(e.clientX-o.left-r/2)+"px;top:"+(e.clientY-o.top-r/2)+"px","static"===getComputedStyle(n).position&&(n.style.position="relative"),n.style.overflow="hidden",n.appendChild(a),setTimeout((function(){a.parentNode&&a.parentNode.removeChild(a)}),700)}}),!0),s();var i=0,c=setInterval((function(){s(),++i>20&&clearInterval(c)}),600)}catch(t){}}"loading"===t.readyState?t.addEventListener("DOMContentLoaded",c,{once:!0}):c()}(),function(){"use strict";var t=document;window.__tdSyncHeart=function(e,n){try{for(var o=t.querySelectorAll(".pc-heart, .pc-wishlist-btn"),r="'"+e+"'",a=0;a<o.length;a++){var i=o[a];((i.getAttribute("onclick")||"").indexOf(r)<0&&String(i.getAttribute("data-td-arg")||"")!==String(e))||(i.classList.toggle("on",!!n),i.setAttribute("aria-pressed",n?"true":"false"),i.setAttribute("aria-label",n?"إزالة من المفضلة":"إضافة للمفضلة"))}var d=window.state&&Array.isArray(window.state.wishlist)?window.state.wishlist.length:0,s=t.getElementById("hdrWish"),c=s&&s.querySelector("i");c&&(c.hidden=!d,c.textContent=d);for(var l=t.querySelectorAll("button"),u=0;u<l.length;u++)l[u].firstChild,0===l[u].childElementCount&&/المفضلة \(\d+\)/.test(l[u].textContent)&&(l[u].textContent=l[u].textContent.replace(/\(\d+\)/,"("+d+")"));return!0}catch(t){return!1}};var e=".pc-img, .pc-img-wrap, #modalGalleryWrap, [data-cat-pid] > div:first-child";function n(t){try{var n=t.closest&&t.closest(e);n&&t.naturalWidth>0&&n.classList.add("td-ld")}catch(t){}}function o(e){try{for(var o=(1===e.nodeType?e:t).querySelectorAll("img"),r=0;r<o.length;r++)o[r].complete&&n(o[r])}catch(t){}}function r(){o(t);var e=0,r=[];new MutationObserver((function(t){for(var a=0;a<t.length;a++)for(var i=t[a].addedNodes,d=0;d<i.length;d++)1===i[d].nodeType&&r.push(i[d]);!e&&r.length&&(e=setTimeout((function(){e=0;var t=r;r=[];for(var a=0;a<t.length;a++){var i=t[a];"IMG"===i.tagName?i.complete&&n(i):i.querySelector&&i.querySelector("img")&&o(i)}}),120))})).observe(t.body,{childList:!0,subtree:!0})}t.addEventListener("load",(function(t){var e=t.target;e&&"IMG"===e.tagName&&n(e)}),!0),"loading"===t.readyState?t.addEventListener("DOMContentLoaded",r,{once:!0}):r()}(),function(){"use strict";var t=document;function e(){var e=t.getElementById("tdLightboxModal"),n=t.getElementById("tdLightboxImg");if(e&&n&&!e.__tdZ){e.__tdZ=1;var o=n.parentNode;n.removeAttribute("onclick"),n.draggable=!1,n.classList.remove("td-zoomed"),o.style.overflow="hidden",o.style.touchAction="none",o.style.padding="0",o.style.height="82vh",o.style.maxWidth="720px",n.style.transition="none",n.style.willChange="transform",n.style.touchAction="none",n.style.userSelect="none",n.style.webkitUserDrag="none",n.style.cursor="zoom-in",n.style.borderRadius="0";var r=e.lastElementChild;r&&"DIV"===r.tagName&&(r.textContent="قرّب بإصبعين • انقر مرتين • اسحب للأسفل للإغلاق");var a=1,i=0,d=0,s=5,c=new Map,l=null,u=0,p=0,f=!1,m=0,g=0,h={t:0,x:0,y:0},w=e.style.background||"rgba(0,0,0,0.95)",y=0;o.addEventListener("pointerdown",(function(t){if(!y){try{o.setPointerCapture(t.pointerId)}catch(t){}if(c.set(t.pointerId,{x:t.clientX,y:t.clientY}),1===c.size&&(m=0,g=Date.now(),f=!1),2===c.size){var e=T();l=e,u=e.d,f=!1}}})),o.addEventListener("pointermove",(function(t){var e=c.get(t.pointerId);if(e){var n=t.clientX-e.x,o=t.clientY-e.y;if(e.x=t.clientX,e.y=t.clientY,m+=Math.abs(n)+Math.abs(o),c.size>=2){var r=T(),p=Math.max(.8,Math.min(1.1*s,a*(r.d/u))),g=E();return i=r.x-g.x-(l.x-g.x-i)*(p/a),d=r.y-g.y-(l.y-g.y-d)*(p/a),a=p,l=r,u=r.d,void S()}if(a>1.02){var h=C();i=A(i+n,h.x,n),d=A(d+o,h.y,o),S()}else(f||m>10&&Math.abs(d+o)>Math.abs(n))&&(f=!0,d+=o,i+=.3*n,k(Math.max(.15,1-Math.abs(d)/420)),S())}})),o.addEventListener("pointerup",L),o.addEventListener("pointercancel",L),o.addEventListener("wheel",(function(t){t.preventDefault(),B(t.clientX,t.clientY,a*Math.exp(.0018*-t.deltaY)),_(),S()}),{passive:!1}),["touchstart","touchmove","touchend"].forEach((function(t){e.addEventListener(t,(function(t){t.target!==n&&t.target!==o||t.stopPropagation()}),!0)}));var b=window.tdOpenLightbox;window.tdOpenLightbox=function(t){var e=b?b.apply(this,arguments):null;return I(),n.classList.remove("td-zoomed"),e};var v=window.tdCloseLightbox;window.tdCloseLightbox=function(){var t=v?v.apply(this,arguments):null;return a=1,i=0,d=0,e.style.background=w,n.style.transform="",t},window.tdToggleLightboxZoom=function(){a>1.05?(a=1,i=0,d=0):(a=2.6,i=0,d=0),x(!0)},window.__tdLb={get:function(){return{S:a,X:i,Y:d}}}}function x(t){n.style.transition=t?"transform .26s cubic-bezier(.22,1,.36,1)":"none",n.style.transform="translate3d("+i+"px,"+d+"px,0) scale("+a+")"}function S(){p||(p=requestAnimationFrame((function(){p=0,x(!1)})))}function C(){var t=n.offsetWidth*a,e=n.offsetHeight*a;return{x:Math.max(0,(t-o.clientWidth)/2),y:Math.max(0,(e-o.clientHeight)/2)}}function _(){var t=C();i=Math.max(-t.x,Math.min(t.x,i)),d=Math.max(-t.y,Math.min(t.y,d))}function A(t,e,n){var o=t>e?t-e:t<-e?t+e:0;return t+(o&&o>0==n>0?.65*-n:0)+0}function k(t){e.style.background="rgba(0,0,0,"+(.95*t).toFixed(3)+")"}function E(){var t=o.getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2}}function B(t,e,n){var o=E();t-=o.x,e-=o.y,n=Math.max(1,Math.min(s,n)),i=t-n/a*(t-i),d=e-n/a*(e-d),a=n}function I(){a=1,i=0,d=0,c.clear(),f=!1,y=0,x(!1),e.style.background=w,n.style.cursor="zoom-in"}function M(){I(),window.tdCloseLightbox&&window.tdCloseLightbox()}function T(){var t=Array.from(c.values());return{x:(t[0].x+t[1].x)/2,y:(t[0].y+t[1].y)/2,d:Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y)||1}}function L(t){if(c.has(t.pointerId))if(c.delete(t.pointerId),1!==c.size){if(!(c.size>0)){var e=Date.now();if(m<10&&e-g<300)return e-h.t<320&&Math.hypot(t.clientX-h.x,t.clientY-h.y)<40?(h.t=0,a>1.05?(a=1,i=0,d=0):B(t.clientX,t.clientY,2.6),_(),x(!0),void(n.style.cursor=a>1?"zoom-out":"zoom-in")):void(h={t:e,x:t.clientX,y:t.clientY});if(f&&a<=1.02)return Math.abs(d)>110?(y=1,d=d>0?innerHeight:-innerHeight,k(0),x(!0),void setTimeout(M,220)):(i=0,d=0,k(1),x(!0),void(f=!1));a<1.05?(a=1,i=0,d=0):a>s&&(a=s),_(),x(!0),n.style.cursor=a>1?"zoom-out":"zoom-in"}}else Array.from(c.values())[0],l=null}}"loading"===t.readyState?t.addEventListener("DOMContentLoaded",e,{once:!0}):e()}(),function(){"use strict";var t=document,e={},n=/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?![^/]*(?:w_|c_|f_auto|q_auto))(.+)$/;function o(t,e){try{var o=n.exec(t||"");return o?o[1]+"f_auto,q_auto:good,w_"+e+",c_limit/"+o[2]:t}catch(e){return t}}function r(t){try{var n=t.target&&t.target.closest&&t.target.closest("[data-pid],[data-cat-pid],[data-sim-pid],.pc");if(!n)return;var r=function(t){var e=t.getAttribute("data-pid")||t.getAttribute("data-cat-pid")||t.getAttribute("data-sim-pid")||("openProduct"===t.getAttribute("data-td-click")?t.getAttribute("data-td-arg"):"");if(e)return e;var n=/openProductModal\('([^']+)'\)/.exec(t.getAttribute("onclick")||"");return n?n[1]:""}(n);if(!r||e[r])return;e[r]=1;var a=(window.state&&window.state.products||[]).find((function(t){return String(t.id)===String(r)}));if(!a)return;var i=o(a.image||a.images&&a.images[0],1200);if(!i||/^data:/.test(i))return;var d=new Image;d.decoding="async",d.src=i,d.decode&&d.decode().catch((function(){}))}catch(t){}}function a(){var t=window.tdOpenLightbox;if("function"==typeof t&&!t.__tdq){var e=function(e){var n=Array.prototype.slice.call(arguments);return n[0]=o(String(e||"").replace(/\/image\/upload\/f_auto,q_auto:good,w_720,c_limit\//,"/image/upload/"),1080),t.apply(this,n)};e.__tdq=1,window.tdOpenLightbox=e}}function i(){!function(){var e=t.getElementById("modalGalleryTrack");if(e){var n=function(){for(var t=e.querySelectorAll("img"),n=0;n<t.length;n++){var r=t[n];if(!r.__tdq){r.__tdq=1,r.setAttribute("fetchpriority",0===n?"high":"low"),r.decoding="async";var a=r.getAttribute("src"),i=o(a,1200);i&&i!==a&&r.setAttribute("src",i)}}};n(),new MutationObserver(n).observe(e,{childList:!0})}}(),setTimeout(a,0)}t.addEventListener("touchstart",r,{passive:!0,capture:!0}),t.addEventListener("pointerdown",r,{passive:!0,capture:!0}),"loading"===t.readyState?t.addEventListener("DOMContentLoaded",i,{once:!0}):i()}(),function(){"use strict";function t(t){if(t&&!t.dataset.tdShim&&!(/logo|icon|td-rail-img/i.test((t.alt||"")+" "+(t.className||""))||t.closest&&t.closest("#tdCatRail, #circularStoryRow, #tdAllCatsPage, #categoriesGridSection, .td-rail-ico, .td-allcat-imgwrap"))){var e=t.parentElement;if(e&&(t.dataset.tdShim="1",!(t.complete&&t.naturalWidth>0))){t.classList.add("td-wait-img"),e.classList.add("td-shimmer-host");var n=function(){e.classList.add("td-img-ready")};t.addEventListener("load",n,{once:!0}),t.addEventListener("error",n,{once:!0}),setTimeout(n,4e3)}}}function e(){var e=document.getElementById("modalGalleryTrack");if(e)for(var n=e.querySelectorAll(":scope > img"),o=0;o<n.length;o++){var r=n[o];r.setAttribute("loading","eager"),r.setAttribute("decoding","async");var a=document.createElement("div");a.className="td-slide-wrap",e.insertBefore(a,r),a.appendChild(r),delete r.dataset.tdShim,t(r)}}function n(e){for(var n=(e||document).querySelectorAll("main img, .pc img, #modalGalleryTrack img, #productModal img"),o=0;o<n.length;o++){var r=n[o];r.getAttribute("decoding")||r.setAttribute("decoding","async"),o<4?r.getAttribute("fetchpriority")||r.setAttribute("fetchpriority","high"):r.getAttribute("loading")||r.setAttribute("loading","lazy"),t(r)}}function o(){var t=document.getElementById("tfdBoundMin");if(t&&t.parentElement){var e=t.parentElement.parentElement;if(e&&!e.querySelector(".td-price-steppers")){var n=document.createElement("div");n.className="td-price-steppers",n.innerHTML='<div class="td-step-box"><button type="button" class="td-step-btn" data-td-step="min:-1" aria-label="إنقاص الأدنى">−</button><span>الأدنى</span><button type="button" class="td-step-btn" data-td-step="min:1" aria-label="زيادة الأدنى">+</button></div><div class="td-step-box"><button type="button" class="td-step-btn" data-td-step="max:-1" aria-label="إنقاص الأقصى">−</button><span>الأقصى</span><button type="button" class="td-step-btn" data-td-step="max:1" aria-label="زيادة الأقصى">+</button></div>',n.addEventListener("click",(function(t){var e=t.target.closest("[data-td-step]");if(e){var n=e.getAttribute("data-td-step").split(":");!function(t,e){var n=document.getElementById("tfdMinRange"),o=document.getElementById("tfdMaxRange");if(n&&o){var r=Number(o.max||100),a=Math.max(1,Math.round(r/40)),i=Number(n.value||0),d=Number(o.value||r);"min"===t?(i=Math.max(0,Math.min(d,i+e*a)),n.value=String(i),n.dispatchEvent(new Event("input",{bubbles:!0}))):(d=Math.min(r,Math.max(i,d+e*a)),o.value=String(d),o.dispatchEvent(new Event("input",{bubbles:!0})))}}(n[0],Number(n[1]))}})),e.appendChild(n)}}}var r=new MutationObserver((function(){e(),n(document),o()}));"loading"===document.readyState?document.addEventListener("DOMContentLoaded",(function(){n(document),o(),r.observe(document.body,{childList:!0,subtree:!0})})):(e(),n(document),o(),r.observe(document.body,{childList:!0,subtree:!0}))}(),function(){"use strict";var t=document;function e(t){return String(null==t?"":t).replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))}function n(t){var e=[],n={};function o(t,o){t=String(t||"").trim(),o=String(o||"").trim(),t&&o&&!n[t]&&(n[t]=1,e.push([t,o]))}String(t.specs||"").split(/\n|\|/).map((function(t){return t.trim()})).filter(Boolean).forEach((function(t){var e=t.search(/[:：]/);e>0&&e<=32?o(t.slice(0,e),t.slice(e+1)):o("ميزة",t)})),String(t.desc||"").split(/\n|\|/).map((function(t){return t.trim()})).filter(Boolean).forEach((function(t){var e=t.search(/[:：]/);e>0&&e<=26&&o(t.slice(0,e),t.slice(e+1))})),t.brand&&o("الماركة",t.brand),t.category&&o("الفئة",t.subCategory&&t.subCategory!==t.category?t.category+" — "+t.subCategory:t.category);var r="";try{r="function"==typeof window.getProductCode?window.getProductCode(t):t.code||t.id||""}catch(e){r=t.code||t.id||""}return r&&o("الرمز",r),o("الأصل","global"===t.origin?"عالمي مستورد":"محلي جاهز للشحن"),Array.isArray(t.colors)&&t.colors.length?o("الألوان",t.colors.join("، ")):"string"==typeof t.colors&&t.colors.trim()&&o("الألوان",t.colors.trim()),Array.isArray(t.sizes)&&t.sizes.length&&o("المقاسات",t.sizes.join("، ")),e}function o(){if("function"==typeof window.openProductModal&&!window.__tdV234ModalHook){window.__tdV234ModalHook=1;var o=window.openProductModal;window.openProductModal=function(r){var a=o.apply(this,arguments);try{var i=(window.state&&Array.isArray(window.state.products)?window.state.products:[]).find((function(t){return String(t.id)===String(r)}));i&&function(o){if(o){var r=t.getElementById("modalPricePrimary");if(r&&r.parentElement){var a=t.getElementById("tdModalStockBadge");a||((a=t.createElement("div")).id="tdModalStockBadge",r.parentElement.appendChild(a));var i=!1!==o.inStock;a.className="td-stock-badge "+(i?"in":"out"),a.innerHTML=i?"✓ متوفر":"✕ غير متوفر";var dt=t.getElementById("tdModalDealTimer");if(dt)dt.remove();if(typeof window.tdDealCountdownHtml==="function"){var th=window.tdDealCountdownHtml(o);if(th){var tw=t.createElement("div");tw.id="tdModalDealTimer";tw.className="td-modal-deal-timer";tw.innerHTML=th;r.parentElement.appendChild(tw);if(typeof window.tdTickDealTimers==="function")window.tdTickDealTimers();}}}var d=t.getElementById("tdModalBreadcrumbs");d&&d.remove();var s,c,l,u,p,f,m=t.getElementById("modalTrustStrip");if(m&&m.parentElement){var g="function"==typeof window.tdGetLiveDeliveryEta?window.tdGetLiveDeliveryEta():"3–5 أيام",h="function"==typeof window.tdIsGlobalProd?window.tdIsGlobalProd(o):"global"===(o.origin||"local")||!!o.isGlobal||!!o.imported;m.className="td-trust-rows",m.removeAttribute("style"),m.innerHTML='<div class="td-trust-row"><span class="td-tr-ico"></span><span><b>'+(gov?"التوصيل إلى "+e(gov)+":":"شحن لجميع المحافظات السورية:")+"</b> "+(h?"شحن دولي بالطلب (مدة أطول من المحلي، بدون مدة ثابتة)":e(g)+" حسب شركة الشحن")+'</span></div><div class="td-trust-row"><span class="td-tr-ico"></span><span>فحص دقيق للمقاس واللون قبل التثبيت (الطلب المثبّت نهائي بدون استبدال أو إرجاع)</span></div><div class="td-trust-row"><span class="td-tr-ico"></span><span>'+(h?"الأسعار بالليرة السورية — يُثبَّت عند تأكيد الطلب":"الدفع بالليرة السورية عبر خيارات الدفع المحلية المتاحة")+"</span></div>";var w=(s=o,c=String((s.category||"")+" "+(s.subCategory||"")).toLowerCase(),l=String(s.name||"").toLowerCase(),u=/إلكترون|الكترون|ساعات|ساعة|سماعات|أجهزة|اجهزة|موبايل|تقنية|electronics|tech|gadgets|smartwatch/.test(c),p=/ساعة ذكية|سماعة|ايربودز|شاحن|باور بانك|سبيكر|smartwatch|smart watch|earbuds|airpods|btalk|tws|power\s*bank|bluetooth/.test(l),f=/نسائي|رجالي|أطفال|اطفال|بيجاما|فستان|عباية|جاكيت|بنطلون|بلوز|طقم|حذاء|أحذية|حقيبة|شنطة/.test(c),u||!f&&p),y=t.getElementById("tdModalBuyPerks");w?(y||((y=t.createElement("div")).id="tdModalBuyPerks",y.className="td-buy-perks",y.innerHTML='<div class="td-buy-perks-title">مميزات الشراء</div><div class="td-buy-perks-list"><div class="td-perk-row"><span class="td-perk-ico" style="background:#fff7ed;color:#ea580c;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></span><span>توصيل سريع لجميع المحافظات (3–5 أيام عمل)</span></div><div class="td-perk-row"><span class="td-perk-ico" style="background:#ecfdf5;color:#059669;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/></svg></span><span>دفع آمن وتنسيق مباشر مع فريق المتجر</span></div><div class="td-perk-row"><span class="td-perk-ico" style="background:#fefce8;color:#ca8a04;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span><span>مختار ومضمون من متجر TrendAB</span></div></div>',descEl&&descEl.parentElement&&descEl.parentElement.insertBefore(y,descEl)),y.style.display=""):y&&(y.style.display="none")}var b=t.getElementById("modalSpecsBox"),v=t.getElementById("modalSpecsList");if(b&&v){var x=function(t){var e=String((t.category||"")+" "+(t.subCategory||"")).toLowerCase(),n=String(t.name||"").toLowerCase(),o=/إلكترون|الكترون|ساعات|ساعة|سماعات|أجهزة|اجهزة|موبايل|تقنية|electronics|tech|gadgets|smartwatch/.test(e),r=/ساعة ذكية|سماعة|ايربودز|شاحن|باور بانك|سبيكر|smartwatch|smart watch|earbuds|airpods|btalk|tws|power\s*bank|bluetooth/.test(n),a=/نسائي|رجالي|أطفال|اطفال|بيجاما|فستان|عباية|جاكيت|بنطلون|بلوز|طقم|حذاء|أحذية|حقيبة|شنطة/.test(e);return o||!a&&r}(o);if(x){var S=n(o);S.length&&(b.classList.remove("hidden"),b.style.display="",v.innerHTML='<li style="list-style:none;padding:0;margin:0;"><table class="td-specs-table"><tbody>'+S.map((function(t){return"<tr><th>"+e(t[0])+"</th><td>"+e(t[1])+"</td></tr>"})).join("")+"</tbody></table></li>")}else b.classList.add("hidden"),b.style.display="none"}}}(i)}catch(t){}return a}}}function r(){var e=t.getElementById("productGrid");if(e){var n=window.state&&Array.isArray(window.state.products)?window.state.products:[],o=t.getElementById("tdOfflineEmptyCard");if(!1!==navigator.onLine||n.length)o&&n.length&&o.remove();else if(!o){var r=t.createElement("div");r.id="tdOfflineEmptyCard",r.innerHTML='<div class="td-off-ico"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg></div><h4>لا يوجد اتصال بالإنترنت</h4><p>تحقق من اتصال الشبكة ثم اضغط إعادة المحاولة</p><button type="button" id="tdOfflineRetryBtn">إعادة المحاولة</button>',e.innerHTML="",e.appendChild(r);var a=t.getElementById("tdOfflineRetryBtn");a&&(a.onclick=function(){location.reload()})}}}window.__tdBuildSpecRows=n,o(),setTimeout(o,600),setTimeout(o,1800),window.addEventListener("offline",r),window.addEventListener("online",r),setTimeout(r,1600),setInterval((function(){document.hidden||r()}),8e3)}(),function(){"use strict";var t=document;function e(t){return"function"==typeof window.__esc?window.__esc(t):String(null==t?"":t).replace(/[&<>"']/g,(function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]}))}function n(t){var n="function"==typeof window.tdThumbUrl?window.tdThumbUrl(t.image||""):t.image||"",o=Number(t.discount||0);return'<article class="td-mini-card" data-mini-pid="'+e(t.id)+'"><div class="td-mini-img"><img src="'+e(n)+'" alt="'+e(t.name)+'" loading="lazy" decoding="async" />'+(o>0?'<span class="td-mini-disc">-'+Math.round(o)+"%</span>":"")+'</div><div class="td-mini-body"><div class="td-mini-title">'+e(t.name)+'</div><div class="td-mini-foot">'+function(t){var n=Number(t.discount||0),o=Number(null!=t.priceUsd?t.priceUsd:t.price||0),r=n>0?("function"==typeof getDiscountedUsd?getDiscountedUsd(t):o*(1-n/100)):o;try{if("function"==typeof window.getDisplayPrice){var a=window.getDisplayPrice(r,t),i=n>0?window.getDisplayPrice(o,t):null;return'<div class="td-mini-price">'+e(a.primary)+(i?'<span class="td-mini-old">'+e(i.primary)+"</span>":"")+"</div>"}}catch(t){}return'<div class="td-mini-price">$'+r.toFixed(2)+"</div>"}(t)+"</div></div></article>"}var o="";function r(){try{(r=t.getElementById("temuTrustBar"))&&"1"!==r.dataset.tdV239&&(r.dataset.tdV239="1",r.innerHTML='<div class="td-tb-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg><span>جودة مكفولة</span></div><div class="td-tb-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg><span id="tdTbDeliveryText">'+e("function"==typeof window.tdGetLiveDeliveryEta?window.tdGetLiveDeliveryEta():"للمحلي: 3–5 أيام")+'</span></div><div class="td-tb-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/></svg><span>دفع آمن ومرن</span></div>')}catch(t){}var r;try{!function(){var r=window.state;if(r&&Array.isArray(r.products)&&r.products.length){var a=!(window.activeCategory&&"الكل"!==window.activeCategory||window.searchQuery||window.wishlistFilterActive),i=t.getElementById("tdCuratedRails");if(a){var d=t.getElementById("temuTrustBar");if(d&&d.parentNode){i||((i=t.createElement("div")).id="tdCuratedRails",i.className="td-curated-rails",d.insertAdjacentElement("afterend",i),i.addEventListener("click",(function(t){var e=t.target.closest&&t.target.closest("[data-mini-add]");if(e){t.stopPropagation();var n=e.getAttribute("data-mini-add"),o=(window.state.products||[]).find((function(t){return String(t.id)===String(n)}));o&&"function"==typeof window.addToCart&&window.addToCart(o)}else{var r=t.target.closest&&t.target.closest("[data-mini-pid]");if(r&&"function"==typeof window.openProductModal)window.openProductModal(r.getAttribute("data-mini-pid"));else{var a=t.target.closest&&t.target.closest("[data-rail-go]");if(a){var i=a.getAttribute("data-rail-go");"deals"===i||"newest"===i?"function"==typeof window._applyQuickChip&&window._applyQuickChip(i):"function"==typeof window._applySheinCatTab&&window._applySheinCatTab(i)}}}}))),i.style.display="flex";var s=r.products.filter((function(t){return t&&!1!==t.inStock})),c=s.length+":"+(r.currency||"SYP")+":"+(r.exchangeRate||"");if(c!==o){o=c;var l=s.filter((function(t){return Number(t.discount||0)>0})).slice(0,10),u=[];if(l.length>=2){u.push({title:"عروض وتخفيضات اليوم",go:"deals",items:l});var p=t.getElementById("noonDealsSection");p&&p.classList.add("hidden")}i.innerHTML=u.map((function(t){return'<section class="td-rail-sec"><div class="td-rail-hdr"><h3>'+t.title+'</h3><button type="button" class="td-rail-all" data-rail-go="'+e(t.go)+'">عرض الكل ‹</button></div><div class="td-rail-track">'+t.items.map(n).join("")+"</div></section>"})).join("")}}}else i&&(i.style.display="none")}}()}catch(t){}}"loading"===t.readyState?t.addEventListener("DOMContentLoaded",r,{once:!0}):r(),setTimeout(r,900),setInterval((function(){document.hidden||r()}),45e3)}(),function(){var t=window.scrollY||0,e=null,n=!1;function o(t){document.body&&document.body.classList.toggle("td-float-shrunk",!!t)}window.addEventListener("scroll",(function(){n||(n=!0,requestAnimationFrame((function(){n=!1;var r=window.scrollY||0,a=r-t;t=r,r>180&&a>6?o(!0):(a<-6||r<120)&&o(!1),clearTimeout(e),e=setTimeout((function(){o(!1)}),900)})))}),{passive:!0})}(),function(){var t="https://bushra-online-4f2d7-default-rtdb.firebaseio.com",e=null,n=null;function o(t){return"g_"+String(t||"").trim().toLowerCase().replace(/[^a-z0-9]/g,"_")}function r(t,e){var n=document.getElementById("tdGoogleAvatar"),o=document.getElementById("tdGoogleMonogram"),r=document.getElementById("tdAvatarDeleteBtn"),a=((e||"T").trim().charAt(0)||"T").toUpperCase();o&&(o.textContent=a),n&&o&&(t&&(/^https?:\/\//i.test(t)||/^data:image\//i.test(t))?(n.onload=function(){n.classList.remove("hidden"),n.style.display="block",o.classList.add("hidden"),o.style.display="none",r&&r.classList.remove("hidden")},n.onerror=function(){n.classList.add("hidden"),n.style.display="none",o.classList.remove("hidden"),o.style.display="flex",r&&r.classList.add("hidden")},n.src=t):(n.removeAttribute("src"),n.classList.add("hidden"),n.style.display="none",o.classList.remove("hidden"),o.style.display="flex",r&&r.classList.add("hidden")))}function a(e,n){var a=document.getElementById("tdGoogleSignedOut"),i=document.getElementById("tdGoogleSignedIn");if(a&&i){if(e&&e.email){a.style.display="none",i.classList.remove("hidden"),i.style.display="flex";var d=document.getElementById("tdGoogleName"),s=document.getElementById("tdGoogleEmail"),c=e.displayName||"مستخدم TrendAB";d&&(d.textContent=c),s&&(s.textContent=e.email||""),r(e.photoURL||"",c);try{localStorage.setItem("td_google_user",JSON.stringify({uid:e.uid||"",name:c,email:e.email||"",photo:e.photoURL||""}))}catch(t){}n?async function(e){if(e&&e.email){var n=o(e.email),a=null;try{var i=JSON.parse(localStorage.getItem("td_profile_by_email_v1")||"{}")||{};i[n]&&(i[n].name||i[n].phone||i[n].address)&&(a=i[n])}catch(t){}try{var d=await fetch(t+"/users/"+encodeURIComponent((e&&e.uid)||n)+"/profile.json?t="+Date.now()+((window.__tdLastIdTok)?"&auth="+encodeURIComponent(window.__tdLastIdTok):"")+(e&&e.idToken?"&auth="+encodeURIComponent(e.idToken):""));if(d.ok){var s=await d.json();s&&(s.name||s.phone||s.address||s.customPhoto)&&(!a||(s.updatedAt||0)>=(a.updatedAt||0))&&(a=s)}}catch(t){}if(a){var c={name:String(a.name||e.displayName||"").trim(),phone:String(a.phone||"").trim(),address:String(a.address||"").trim()};try{localStorage.setItem("trendab_profile_v1",JSON.stringify(c));var l={};try{l=JSON.parse(localStorage.getItem("td_profile_by_email_v1")||"{}")||{}}catch(t){}l[n]=Object.assign({},c,{email:e.email,updatedAt:a.updatedAt||Date.now()}),localStorage.setItem("td_profile_by_email_v1",JSON.stringify(l))}catch(t){}var u=document.getElementById("myAccName"),p=document.getElementById("myAccPhone"),f=document.getElementById("myAccAddress");if(u&&(u.value=c.name),p&&(p.value=c.phone),f&&(f.value=c.address),a.customPhoto)try{var m=JSON.parse(localStorage.getItem("td_google_user")||"null");m&&m.email&&(m.photo=a.customPhoto,localStorage.setItem("td_google_user",JSON.stringify(m)),r(a.customPhoto,m.name||c.name),window.tdSyncDrawerAccountUI&&window.tdSyncDrawerAccountUI())}catch(t){}"function"==typeof window.fillCheckoutFromProfile&&window.fillCheckoutFromProfile(),window.tdRenderAddressSummary()}else{var g=null;try{g=JSON.parse(localStorage.getItem("trendab_profile_v1")||"null")}catch(t){}if(g&&(g.name||g.phone||g.address))window.tdSaveProfileToCloud(g);else if(e.displayName){var h=document.getElementById("myAccName");h&&!h.value.trim()&&(h.value=e.displayName)}window.tdRenderAddressSummary()}if(a&&Array.isArray(a.wishlist)&&a.wishlist.length)try{var w=[];try{w=JSON.parse(localStorage.getItem("bushra_wishlist_v1")||"[]")}catch(t){}var y=Array.from(new Set([].concat(w||[],a.wishlist).map(String)));localStorage.setItem("bushra_wishlist_v1",JSON.stringify(y)),window.state&&(window.state.wishlist=y)}catch(t){}if("function"==typeof window.tdSyncLiveOrders)try{window.tdSyncLiveOrders("__FORCE__",!1)}catch(t){}}}(e):window.tdRenderAddressSummary()}else i.style.display="none",i.classList.add("hidden"),a.style.display="block",window.tdRenderAddressSummary();if("function"==typeof window.tdSyncDrawerAccountUI)try{window.tdSyncDrawerAccountUI()}catch(t){}}}window.switchMyAccountTab=function(t){var e="orders"===t,n=document.getElementById("myAccTabProfile"),o=document.getElementById("myAccTabOrders"),r=document.getElementById("myAccBackBtn"),a=document.getElementById("myAccHeaderTitle");n&&n.classList.toggle("hidden",e),o&&o.classList.toggle("hidden",!e),r&&(r.classList.toggle("hidden",!e),r.style.display=e?"inline-flex":"none"),a&&(a.textContent=e?"طلباتي":"حسابي");var i=document.getElementById("myAccScrollBody");i&&(i.scrollTop=0)},window.openMyOrdersWithFilter=function(t){window.__tdMyOrdFilter=t||"all","function"==typeof window.renderMyAccountOrders&&window.renderMyAccountOrders(),window.switchMyAccountTab("orders")},window.tdRenderAddressSummary=function(){var t={name:"",phone:"",address:""};try{t=JSON.parse(localStorage.getItem("trendab_profile_v1")||"{}")||{}}catch(t){}var e=!!(String(t.name||"").trim()||String(t.phone||"").trim()||String(t.address||"").trim()),n=document.getElementById("myAccAddressView"),o=document.getElementById("myAccAddressEdit"),r=document.getElementById("myAccEditAddrBtn"),a=document.getElementById("myAccCancelEditBtn"),i=document.getElementById("myAccCloudBadge"),d=document.getElementById("myAccViewName"),s=document.getElementById("myAccViewPhone"),c=document.getElementById("myAccViewAddr");if(d&&(d.textContent=t.name||"بدون اسم"),s){var l=String(t.phone||"").trim();s.textContent=l,s.classList.toggle("hidden",!l)}c&&(c.textContent=t.address||"لم يُحدد عنوان تفصيلي بعد");var u=!1;try{var p=JSON.parse(localStorage.getItem("td_google_user")||"null");u=!(!p||!p.email)}catch(t){}i&&(i.classList.toggle("hidden",!u),i.style.display=u?"inline-flex":"none"),e?(n&&n.classList.remove("hidden"),o&&o.classList.add("hidden"),r&&r.classList.remove("hidden"),a&&a.classList.remove("hidden")):(n&&n.classList.add("hidden"),o&&o.classList.remove("hidden"),r&&r.classList.add("hidden"),a&&a.classList.add("hidden"))},window.tdToggleAddressEdit=function(t){var e=document.getElementById("myAccAddressView"),n=document.getElementById("myAccAddressEdit"),o=document.getElementById("myAccEditAddrBtn");t?(e&&e.classList.add("hidden"),n&&n.classList.remove("hidden"),o&&o.classList.add("hidden")):window.tdRenderAddressSummary()},window.tdSaveProfileToCloud=async function(e){try{var n=JSON.parse(localStorage.getItem("td_google_user")||"null");if(!n||!n.email)return;var r=o(n.email),a={name:String(e.name||"").trim(),phone:String(e.phone||"").trim(),address:String(e.address||"").trim(),email:n.email,updatedAt:Date.now()},i={};try{i=JSON.parse(localStorage.getItem("td_profile_by_email_v1")||"{}")||{}}catch(t){}i[r]=a,localStorage.setItem("td_profile_by_email_v1",JSON.stringify(i)),await ((typeof n!=="undefined"&&n&&n.uid&&n.idToken)?fetch(t+"/users/"+encodeURIComponent(n.uid)+"/profile.json?auth="+encodeURIComponent(n.idToken),{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.assign({},{name:a.name||"",phone:a.phone||"",address:a.address||"",updatedAt:a.updatedAt||Date.now()}))}):Promise.resolve())}catch(t){}},window.tdSaveWishlistToCloud=async function(e){try{var n=JSON.parse(localStorage.getItem("td_google_user")||"null");if(!n||!n.email||!Array.isArray(e))return;var r=o(n.email);await ((n&&n.uid&&n.idToken)?fetch(t+"/users/"+encodeURIComponent(n.uid)+"/profile.json?auth="+encodeURIComponent(n.idToken),{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({wishlist:e.slice(0,200),updatedAt:Date.now()})}):Promise.resolve())}catch(t){}};try{var i=JSON.parse(localStorage.getItem("td_google_user")||"null");i&&i.email?a({uid:i.uid,displayName:i.name,email:i.email,photoURL:i.photo},!0):window.tdRenderAddressSummary()}catch(t){}window.tdCompleteGoogleFromApp=function(t){if(!t||!t.email)return;var uid=String(t.uid||"").trim(),tok=String(t.idToken||"").trim();if(tok){window.__tdLastIdTok=tok;try{localStorage.setItem("trendab_auth_v1",JSON.stringify({idToken:tok,uid:uid,email:String(t.email||"").trim().toLowerCase(),updatedAt:Date.now()}))}catch(_){}}try{localStorage.setItem("td_google_user",JSON.stringify({uid:uid,name:t.name||"",email:t.email||"",photo:t.photo||"",idToken:tok}))}catch(_){}a({uid:uid,displayName:t.name||"",email:t.email||"",photoURL:t.photo||"",idToken:tok},!0);if(uid&&tok&&"function"==typeof window.tdSyncProfileForGoogleUser){try{window.tdSyncProfileForGoogleUser({uid:uid,displayName:t.name||"",email:t.email||""},tok)}catch(_){}}"function"==typeof showToast&&showToast("أهلاً "+(t.name||"")+"، تم تسجيل الدخول بنجاح")},window.tdSignInWithGoogle=async function(){var t=document.getElementById("tdGoogleSignInBtn");if(window.TrendABNative&&"function"==typeof window.TrendABNative.startNativeGoogleSignIn)try{return void window.TrendABNative.startNativeGoogleSignIn()}catch(t){}if(window.TrendABNative||window.Android||/; wv\)/i.test(navigator.userAgent))"function"==typeof showToast&&showToast("حدّث التطبيق إلى النسخة 1.4.9 للتسجيل المباشر");else{t&&(t.disabled=!0,t.style.opacity="0.7");try{await(window.google&&window.google.accounts&&window.google.accounts.oauth2?Promise.resolve():(e||(e=new Promise((function(t,e){var n=document.createElement("script");n.src="https://accounts.google.com/gsi/client",n.async=!0,n.defer=!0,n.onload=t,n.onerror=e,document.head.appendChild(n)}))),e)),n||(n=window.google.accounts.oauth2.initTokenClient({client_id:"880518926437-qv8mp1fjiunm1ppggnucihtg6fu9muhg.apps.googleusercontent.com",scope:"openid email profile",callback:async function(e){try{if(!e||!e.access_token)return void(e&&e.error&&"popup_closed"!==e.error&&"function"==typeof showToast&&showToast("تعذر إكمال تسجيل جوجل"));var n=await fetch("https://www.googleapis.com/oauth2/v3/userinfo",{headers:{Authorization:"Bearer "+e.access_token}}),o=await n.json();if(o&&o.email){var r={uid:o.sub||"",displayName:o.name||o.given_name||"مستخدم TrendAB",email:o.email,photoURL:o.picture||""};a(r,!0),"function"==typeof showToast&&showToast("أهلاً "+r.displayName+"، تم تسجيل الدخول بنجاح")}}catch(t){"function"==typeof showToast&&showToast("تعذر جلب بيانات الحساب")}finally{t&&(t.disabled=!1,t.style.opacity="1")}},error_callback:function(){t&&(t.disabled=!1,t.style.opacity="1")}})),n.requestAccessToken({prompt:"select_account"})}catch(e){t&&(t.disabled=!1,t.style.opacity="1"),"function"==typeof showToast&&showToast("تعذر تحميل خدمة جوجل — تأكد من الإنترنت")}}},window.tdHandleAvatarUpload=function(e){var n=e&&e.files&&e.files[0];if(n){var a=new FileReader;a.onload=function(e){var n=new Image;n.onload=function(){try{var e=160,a=document.createElement("canvas");a.width=e,a.height=e;var i=a.getContext("2d"),d=Math.min(n.width,n.height),s=(n.width-d)/2,c=(n.height-d)/2;i.drawImage(n,s,c,d,d,0,0,e,e);var l=a.toDataURL("image/jpeg",.8),u=JSON.parse(localStorage.getItem("td_google_user")||"null");if(u&&u.email){u.photo=l,localStorage.setItem("td_google_user",JSON.stringify(u)),r(l,u.name||""),window.tdSyncDrawerAccountUI&&window.tdSyncDrawerAccountUI();var p=u.uid||o(u.email),tk=u.idToken||"";fetch(t+"/users/"+encodeURIComponent(p)+"/profile.json"+(tk?"?auth="+encodeURIComponent(tk):""),{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({customPhoto:l,updatedAt:Date.now()})}).catch((function(){})),"function"==typeof showToast&&showToast("تم تحديث صورتك الشخصية ✓")}}catch(t){}},n.src=e.target.result},a.readAsDataURL(n),e.value=""}},window.tdDeleteAvatar=function(){try{var e=JSON.parse(localStorage.getItem("td_google_user")||"null");if(e&&e.email){e.photo="",localStorage.setItem("td_google_user",JSON.stringify(e)),r("",e.name||""),window.tdSyncDrawerAccountUI&&window.tdSyncDrawerAccountUI();var n=e.uid||o(e.email),tk=e.idToken||"";fetch(t+"/users/"+encodeURIComponent(n)+"/profile.json"+(tk?"?auth="+encodeURIComponent(tk):""),{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({customPhoto:null,updatedAt:Date.now()})}).catch((function(){})),"function"==typeof showToast&&showToast("تم حذف الصورة الشخصية ✓")}}catch(t){}},window.tdSignOutGoogle=function(){try{localStorage.removeItem("td_google_user"),localStorage.removeItem("trendab_profile_v1"),localStorage.removeItem("trendab_my_orders_v1")}catch(t){}if("function"==typeof window.renderMyAccountOrders)try{window.renderMyAccountOrders()}catch(t){}if(["myAccName","myAccPhone","myAccAddress"].forEach((function(t){var e=document.getElementById(t);e&&(e.value="")})),window.TrendABNative&&"function"==typeof window.TrendABNative.signOutGoogle)try{window.TrendABNative.signOutGoogle()}catch(t){}a(null,!1),"function"==typeof showToast&&showToast("تم تسجيل الخروج — بياناتك محفوظة بأمان عند عودتك")}}();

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
      var _le699 = Number(localStorage.getItem('td_cart_edited_at') || 0);
      if (Number(p.cartClearedAt || 0) >= _le699 && Number(p.cartClearedAt || 0) > 0) {
        try { if (typeof window.__tdSetRealCart === "function") window.__tdSetRealCart([]); else if (window.state) window.state.cart = []; if (typeof window.updateBadges === "function") window.updateBadges(); if (typeof window.renderCart === "function") window.renderCart(); } catch(_){}
      } else if (Array.isArray(p.cart) && p.cart.length && Number(p.updatedAt || 0) > _le699) {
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
            cartClearedAt: lightCart.length ? null : (Number(localStorage.getItem('td_cart_cleared_at')||0)||Number(localStorage.getItem('td_cart_edited_at')||0)||Date.now()),
            wishlist: wl.length ? wl.slice(0, 200) : null
          };
          if (profLocal && typeof profLocal === "object") {
            if (profLocal.name) payload.name = String(profLocal.name).trim().slice(0, 120);
            if (profLocal.phone) payload.phone = String(profLocal.phone).trim().slice(0, 40);
            if (profLocal.address) payload.address = String(profLocal.address).trim().slice(0, 300);
          }
          if (/^c_[a-f0-9]{32,64}$/i.test(cid)) payload.clientId = cid;
          var hash = JSON.stringify({ n: payload.name, ph: payload.phone, ad: payload.address, c: payload.cart, cc: payload.cartClearedAt, w: payload.wishlist, i: payload.clientId });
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
