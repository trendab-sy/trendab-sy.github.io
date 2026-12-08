!function(){"use strict";var ls={get:function(k){try{return localStorage.getItem(k)}catch(_){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(_){}},del:function(k){try{localStorage.removeItem(k)}catch(_){}}},esc=window.__esc||function(s){return String(null==s?"":s).replace(/[&<>"']/g,(function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]}))},$=function(id){return document.getElementById(id)};window.TrendABAndroid;!function(){try{var cfg=function(){return window.state&&window.state.storeConfig||window.__TRENDAB_SSR_STORE__&&window.__TRENDAB_SSR_STORE__.storeConfig||{}},API_KEY="AIzaSyCmePUxf2uB00U1v_z6eDKaWpMVwoWtqn8",DB="https://bushra-online-4f2d7-default-rtdb.firebaseio.com",SKEY="trendab_auth_v1";function sess(){try{return JSON.parse(ls.get(SKEY)||"null")}catch(_){return null}}function post(url,body){return fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)}).then((function(r){return r.json().then((function(j){if(!r.ok)throw new Error(j.error&&j.error.message||"ERR");return j}))}))}function setSess(j){ls.set(SKEY,JSON.stringify({uid:j.localId,email:j.email,idToken:j.idToken,refreshToken:j.refreshToken,exp:Date.now()+1e3*(parseInt(j.expiresIn||"3600",10)-60)}))}function token(){var s=sess();return s?Date.now()<s.exp?Promise.resolve(s):post("https://securetoken.googleapis.com/v1/token?key="+API_KEY,{grant_type:"refresh_token",refresh_token:s.refreshToken}).then((function(j){var n={uid:j.user_id,email:s.email,idToken:j.id_token,refreshToken:j.refresh_token,exp:Date.now()+1e3*(parseInt(j.expires_in||"3600",10)-60)};return ls.set(SKEY,JSON.stringify(n)),n})):Promise.reject(new Error("NO"))}function pushProfile(){return token().then((function(s){var p=window.getMyAccountProfile?window.getMyAccountProfile():{};return fetch(DB+"/users/"+encodeURIComponent(s.uid)+"/profile.json?auth="+encodeURIComponent(s.idToken),{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:p.name||"",phone:p.phone||"",address:p.address||"",updatedAt:Date.now()})})}))}var MSG={EMAIL_EXISTS:"هذا البريد مسجّل مسبقاً",INVALID_LOGIN_CREDENTIALS:"البريد أو كلمة المرور غير صحيحة",INVALID_PASSWORD:"كلمة المرور غير صحيحة",EMAIL_NOT_FOUND:"لا يوجد حساب بهذا البريد",INVALID_EMAIL:"البريد غير صالح",MISSING_PASSWORD:"أدخل كلمة المرور",OPERATION_NOT_ALLOWED:"تسجيل الدخول غير مفعّل بعد"};function say(t,ok){var m=$("tdpAuthMsg");m&&(m.textContent=t,m.style.color=ok?"#0f766e":"#e11d48")}function paint(){var host=$("tdpAuthBox");if(host){var s=sess();host.innerHTML=s?'<div style="font-size:12px;font-weight:800;color:#18181b">✅ مسجّل: '+esc(s.email)+'</div><div style="font-size:11px;color:#57534e;margin:4px 0 8px">بيانات التوصيل تُزامَن تلقائياً بين أجهزتك.</div><div style="display:flex;gap:8px"><button type="button" id="tdpSync" style="flex:1;padding:8px;border-radius:10px;border:0;background:#0f766e;color:#fff;font-weight:800;font-size:12px;cursor:pointer">مزامنة الآن</button><button type="button" id="tdpOut" style="padding:8px 12px;border-radius:10px;border:1px solid #e7e5e4;background:#fff;font-weight:800;font-size:12px;cursor:pointer">خروج</button></div><div id="tdpAuthMsg" style="font-size:11px;margin-top:6px;font-weight:700"></div>':'<div style="font-size:12px;font-weight:800;color:#18181b;margin-bottom:6px">🔐 دخول اختياري لمزامنة بياناتك</div><input id="tdpEmail" type="email" autocomplete="email" placeholder="البريد الإلكتروني" style="width:100%;border:1px solid #e7e5e4;border-radius:10px;padding:8px 10px;font-size:12px;margin-bottom:6px;direction:ltr" /><input id="tdpPass" type="password" autocomplete="current-password" placeholder="كلمة المرور (6 أحرف على الأقل)" style="width:100%;border:1px solid #e7e5e4;border-radius:10px;padding:8px 10px;font-size:12px;margin-bottom:8px;direction:ltr" /><div style="display:flex;gap:8px"><button type="button" id="tdpIn" style="flex:1;padding:8px;border-radius:10px;border:0;background:#18181b;color:#fff;font-weight:800;font-size:12px;cursor:pointer">دخول</button><button type="button" id="tdpUp" style="flex:1;padding:8px;border-radius:10px;border:1px solid #18181b;background:#fff;font-weight:800;font-size:12px;cursor:pointer">إنشاء حساب</button></div><div id="tdpAuthMsg" style="font-size:11px;margin-top:6px;font-weight:700"></div>';var go=function(mode){var e=($("tdpEmail").value||"").trim(),p=$("tdpPass").value||"";if(!e||p.length<6)return say("أدخل بريداً صالحاً وكلمة مرور من 6 أحرف",!1);say("جارٍ المعالجة…",!0),post("https://identitytoolkit.googleapis.com/v1/accounts:"+("up"===mode?"signUp":"signInWithPassword")+"?key="+API_KEY,{email:e,password:p,returnSecureToken:!0}).then((function(j){return setSess(j),paint(),token().then((function(s){return fetch(DB+"/users/"+encodeURIComponent(s.uid)+"/profile.json?auth="+encodeURIComponent(s.idToken)).then((function(r){return r.ok?r.json():null}))})).then((function(p){if(p&&"object"==typeof p){var cur=window.getMyAccountProfile?window.getMyAccountProfile():{};if(!cur.name&&!cur.phone&&!cur.address&&(ls.set("trendab_profile_v1",JSON.stringify({name:String(p.name||""),phone:String(p.phone||""),address:String(p.address||"")})),window.openMyAccountModal))try{var n=$("myAccName"),t=$("myAccPhone"),a=$("myAccAddress");n&&(n.value=p.name||""),t&&(t.value=p.phone||""),a&&(a.value=p.address||"")}catch(_){}}})).then(pushProfile)})).then((function(){say("تم",!0)})).catch((function(er){var k=String(er.message||"").split(" ")[0];say(MSG[k]||"تعذّر تسجيل الدخول، حاول لاحقاً",!1)}))};s?($("tdpSync").onclick=function(){say("جارٍ المزامنة…",!0),pushProfile().then((function(r){say(r&&r.ok?"تمت المزامنة":"تعذّرت المزامنة",!(!r||!r.ok))})).catch((function(){say("تعذّرت المزامنة",!1)}))},$("tdpOut").onclick=function(){ls.del(SKEY),paint()}):($("tdpIn").onclick=function(){go("in")},$("tdpUp").onclick=function(){go("up")})}}function mount(){if(!0===cfg().enableAccounts){var modal=$("myAccountModal");if(modal&&!$("tdpAuthBox")){var body=modal.querySelector(".overflow-y-auto");if(body){var box=document.createElement("div");box.id="tdpAuthBox",box.className="bg-stone-50 border border-stone-200 rounded-2xl p-3",body.insertBefore(box,body.firstChild),paint();try{var sub=modal.querySelector("h3 + p");sub&&(sub.textContent="يُحفظ على جهازك، ويمكنك تسجيل الدخول اختيارياً لمزامنته بين أجهزتك")}catch(_){}}}}}var tries=0,iv=setInterval((function(){tries++,mount(),($("tdpAuthBox")||tries>20)&&clearInterval(iv)}),700);document.addEventListener("click",(function(){!0!==cfg().enableAccounts||$("tdpAuthBox")||setTimeout(mount,50)}),!0)}catch(_){}}()}(),function(){try{window.tdSetAppBadge=function(n){try{n=parseInt(n,10)||0,window.TrendABAndroid&&window.TrendABAndroid.setBadgeCount&&window.TrendABAndroid.setBadgeCount(n)}catch(e){}},window.tdClearAppBadge=function(){try{window.TrendABAndroid&&window.TrendABAndroid.clearBadge?window.TrendABAndroid.clearBadge():window.TrendABAndroid&&window.TrendABAndroid.setBadgeCount&&window.TrendABAndroid.setBadgeCount(0)}catch(e){}};var _st=window.switchTab;if("function"!=typeof _st||window.__tdBadgeHook||(window.__tdBadgeHook=1,window.switchTab=function(name){var r=_st.apply(this,arguments);try{"messages"===name&&window.tdClearAppBadge()}catch(e){}return r}),!window.__tdHapticCart&&"function"==typeof window.addToCart){window.__tdHapticCart=1;var _ac=window.addToCart;window.addToCart=function(){try{window.TrendABAndroid&&window.TrendABAndroid.hapticTap&&window.TrendABAndroid.hapticTap()}catch(e){}return _ac.apply(this,arguments)}}}catch(e){}}(),function(){"use strict";var esc=function(s){return String(null==s?"":s).replace(/[&<>"']/g,(function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]}))},$=function(id){return document.getElementById(id)},SUB_KEYWORDS={"تشكيلة الأسبوع":[""],"الأكثر طلباً":[""],"قطع محدودة":[""],"خصومات حتى 50%":["__deals__"],"تصفية الموسم":["__deals__"],"عروض التوفير":["__deals__"],"فساتين":["فستان","فساتين","سهرة","عباية"],"بلوزات":["بلوز","قميص","تيشيرت","هودي","بليزر","كنزة"],"تيشيرتات وقمصان":["تيشيرت","قميص","بلوز","قطن"],"بناطيل":["بنطلون","بنطال","بناطيل","جينز"],"بناطيل وشورتات":["بنطلون","بنطال","بناطيل","جينز","شورت"],"بيجاما":["بيجاما","منامة"],"بيجامات أطفال":["بيجاما","أطفال"],"جاكيتات":["جاكيت","معطف","بليزر","شتوي"],"ملابس رياضية":["رياض","هودي","سنيكرز"],"ملابس بنات":["بنات","اطفال","أطفال"],"ملابس أولاد":["اولاد","أولاد","اطفال","أطفال"],"ساعات ذكية":["ساعة","ساعات","ذكية"],"سماعات":["سماعة","سماعات"],"إكسسوارات موبايل":["موبايل","شاحن"],"حقائب يد":["حقيبة","شنطة","جلدية"],"أحذية وحقائب":["حذاء","احذية","أحذية","سنيكرز","حقيبة","حقائب","شنطة"],"عطور وتجميل":["عطر","عطور","تجميل","مكياج","بشرة"],"المنزل والمطبخ":["منزل","مطبخ","ديكور","منظم"],"سنيكرز":["سنيكرز","حذاء","رياضي"],"أحذية كلاسيك":["حذاء","كلاسيك"],"عطور":["عطر","عطور"],"عناية بالبشرة":["بشرة","عناية","كريم"],"مكياج":["مكياج","تجميل"],"ديكور":["ديكور","منزل"],"مستلزمات المطبخ":["مطبخ"],"منظمات":["منظم"]};function norm(t){return String(t||"").toLowerCase().replace(/[ً-ْـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي")}window.__subMatch=function(p,sub){if(!sub||"الكل"===sub)return!0;if((p.subCategory||"")===sub||(p.category||"")===sub)return!0;var kws=SUB_KEYWORDS[sub],hay=norm([p.name,p.category,p.subCategory,p.desc,p.brand].join(" "));return Array.isArray(kws)?-1!==kws.indexOf("")||(-1!==kws.indexOf("__deals__")?Number(p.discount||0)>0:kws.some((function(k){return-1!==hay.indexOf(norm(k))}))):-1!==hay.indexOf(norm(sub))};var modalQty=1;addToCart=function(product,size,colorOpt,qtyOpt){if(product&&!1!==product.inStock){var modal=$("productModal"),modalOpenForThis=modal&&!modal.classList.contains("hidden")&&selectedModalProduct&&selectedModalProduct.id===product.id,color=void 0!==colorOpt?colorOpt:modalOpenForThis&&selectedModalColor||"",qty=Math.max(1,Math.min(20,Number(qtyOpt||1))),base=size||product.sizes&&product.sizes[0]||"M",sizeLabel=color?base+" • "+color:base,finalUsd=getDiscountedUsd(product),existing=state.cart.find((function(c){return c.productId===product.id&&c.size===sizeLabel}));existing?existing.qty=Math.min(50,existing.qty+qty):state.cart.push({id:"c_"+Date.now()+"_"+Math.random().toString(36).slice(2,6),productId:product.id,code:getProductCode(product),name:product.name,size:sizeLabel,priceUsd:finalUsd,image:product.image,qty:qty}),saveState(),updateBadges(),showToast('تمت إضافة "'+product.name+'" للسلة ✓')}else showToast("عذراً، هذا المنتج غير متوفر حالياً")};var _close=closeProductModal;closeProductModal=function(){selectedModalColor="",_close.apply(this,arguments)};var _open=openProductModal;function ensureNotes(){var addr=$("custAddress");if(addr&&!$("custNotes")){var box=addr.parentElement,wrap=document.createElement("div");wrap.innerHTML='<label class="block text-xs font-bold text-stone-600 mb-1">ملاحظات إضافية (اختياري)</label><input id="custNotes" type="text" maxlength="300" placeholder="مثال: لون بديل أو وقت مناسب للتوصيل" class="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-stone-900" />',box.after(wrap)}}function loadProfile(){try{var p=JSON.parse(localStorage.getItem("bushra_cust_profile_v1")||"null");if(!p)return;[["custName",p.name],["custPhone",p.phone],["custAddress",p.address]].forEach((function(x){var el=$(x[0]);el&&!el.value&&x[1]&&(el.value=x[1])}));var g=$("govSelect");g&&p.gov&&(g.value=p.gov)}catch(e){}}openProductModal=function(id){_open.apply(this,arguments);var p=(state.products||[]).find((function(x){return x.id===id}));if(p){modalQty=1;var disc=Number(p.discount||0),fin=getDiscountedUsd(p),mp1=$("modalPricePrimary"),cur="USD"===state.currency;if(mp1&&disc>0){var nowTxt=cur?formatUsd(fin):formatSyp(fin),oldTxt=cur?formatUsd(p.priceUsd):formatSyp(p.priceUsd);mp1.innerHTML="<span>"+esc(nowTxt)+'</span> <s style="font-size:12px;color:#78716c;font-weight:700;margin-inline:4px">'+esc(oldTxt)+'</s> <span style="background:#e11d48;color:#fff;font-size:10px;padding:2px 7px;border-radius:7px;font-weight:900">-'+disc+"%</span>"}var ob=$("modalOriginBadge");ob&&("global"===(p.origin||"local")?(ob.textContent="عالمي مستورد",ob.style.color="#0369a1"):(ob.textContent="محلي جاهز للشحن",ob.style.color="#0f766e"));var btn=$("modalAddToCartBtn");if(btn){var out=!1===p.inStock,bar=$("modalQtyBar");bar||((bar=document.createElement("div")).id="modalQtyBar",bar.className="flex items-center justify-between bg-stone-50 border border-stone-200 rounded-xl px-3 py-2",bar.innerHTML='<span class="text-xs font-bold text-stone-700">الكمية المطلوبة:</span><div class="flex items-center gap-2"><button type="button" id="mQtyDec" class="w-8 h-8 rounded-lg bg-white border border-stone-200 font-extrabold text-stone-800" aria-label="إنقاص">-</button><span id="mQtyVal" class="text-sm font-extrabold w-6 text-center">1</span><button type="button" id="mQtyInc" class="w-8 h-8 rounded-lg bg-white border border-stone-200 font-extrabold text-stone-800" aria-label="زيادة">+</button></div>',btn.parentElement.before(bar),$("mQtyDec").onclick=function(){modalQty=Math.max(1,modalQty-1),$("mQtyVal").textContent=modalQty},$("mQtyInc").onclick=function(){modalQty=Math.min(20,modalQty+1),$("mQtyVal").textContent=modalQty}),$("mQtyVal").textContent="1",bar.style.display=out?"none":"";var fresh=btn.cloneNode(!0);btn.parentNode.replaceChild(fresh,btn),fresh.disabled=out,fresh.style.opacity=out?"0.45":"1",fresh.addEventListener("click",(function(){selectedModalProduct&&(addToCart(selectedModalProduct,selectedModalSize||"M",selectedModalColor||"",modalQty),closeProductModal())}))}}};var _renderCart=renderCart;renderCart=function(){var r=_renderCart.apply(this,arguments);return ensureNotes(),loadProfile(),r},ensureNotes(),loadProfile();var track=$("heroSlidesTrack");if(track){track.addEventListener("scroll",(function(){var dots=$("heroSlidesDots");if(dots){var tr=track.getBoundingClientRect(),c=tr.left+tr.width/2,best=0,bd=1/0;Array.prototype.forEach.call(track.children,(function(ch,i){var r=ch.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-c);d<bd&&(bd=d,best=i)})),Array.prototype.forEach.call(dots.querySelectorAll("i"),(function(d,k){d.classList.toggle("on",k===best)}))}}),{passive:!0})}try{renderShop()}catch(e){}}(),function(){"use strict";var root=document.documentElement;function syncTheme(){var dark="dark"===root.getAttribute("data-theme");try{var metas=document.querySelectorAll('meta[name="theme-color"]');Array.prototype.forEach.call(metas,(function(m){m.setAttribute("content",dark?"#0b0f14":"#ffffff")}))}catch(_){}try{window.TrendABAndroid&&"function"==typeof window.TrendABAndroid.setSystemTheme&&window.TrendABAndroid.setSystemTheme(dark)}catch(_){}}syncTheme();try{new MutationObserver(syncTheme).observe(root,{attributes:!0,attributeFilter:["data-theme"]})}catch(_){}var ids=["productModal","cartModal","aiAssistModal","myAccountModal","orderModal","chatProductModal","filterModal","custNotifModal","aboutStoreModal","allCatsModal","tdLightboxModal","tdFullSearchPage","tdVisualSearchPage","trendabSearchResultsModal"];function visible(el){if(!el)return!1;if(el.classList.contains("hidden")&&!el.classList.contains("open"))return!1;var cs=getComputedStyle(el);return"none"!==cs.display&&"hidden"!==cs.visibility}var pending=!1;function check(){pending=!1;for(var open=!1,i=0;i<ids.length;i++)if(visible(document.getElementById(ids[i]))){open=!0;break}document.body.classList.toggle("td-overlay-open",open)}try{new MutationObserver((function(muts){for(var k=0;k<muts.length;k++){var t=muts[k].target;if(t&&t.id&&-1!==ids.indexOf(t.id))return void(pending||(pending=!0,setTimeout(check,80)))}})).observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["class","style"]})}catch(_){}check()}(),function(){"use strict";var A=window.TrendABAndroid,root=document.documentElement;if(A){root.classList.add("td-app");try{navigator.serviceWorker&&navigator.serviceWorker.getRegistrations&&navigator.serviceWorker.getRegistrations().then((function(rs){rs.forEach((function(r){r.unregister()}))})).catch((function(){}))}catch(_){}var signalled=!1;function ready(){if(!signalled){signalled=!0;try{"function"==typeof A.appReady&&A.appReady()}catch(_){}}}function check(){return!!document.querySelector("#productGrid .pc")&&(ready(),!0)}if(!check()){try{var mo=new MutationObserver((function(){check()&&mo.disconnect()}));mo.observe(document.body,{childList:!0,subtree:!0})}catch(_){}setTimeout(ready,3200)}document.addEventListener("contextmenu",(function(e){var t=e.target;t&&/^(INPUT|TEXTAREA)$/.test(t.tagName)||e.preventDefault()}),!0),document.addEventListener("dragstart",(function(e){e.preventDefault()}),!0)}function initPixel(){try{var id=window.state&&window.state.storeConfig&&window.state.storeConfig.fbPixelId;if(!id||window.__tdFbq||!/^\d{8,20}$/.test(String(id)))return;window.__tdFbq=!0,f=window,b=document,e="script",f.fbq||(n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)},f._fbq||(f._fbq=n),n.push=n,n.loaded=!0,n.version="2.0",n.queue=[],(t=b.createElement(e)).async=!0,t.src="https://connect.facebook.net/en_US/fbevents.js",(s=b.getElementsByTagName(e)[0]).parentNode.insertBefore(t,s)),window.fbq("init",String(id)),window.fbq("track","PageView")}catch(_){}var f,b,e,n,t,s}setTimeout(initPixel,2500),setTimeout(initPixel,8e3)}(),function(){"use strict";var DB="https://bushra-online-4f2d7-default-rtdb.firebaseio.com",$=function(id){return document.getElementById(id)},ls={get:function(k){try{return localStorage.getItem(k)}catch(_){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(_){}}},esc=function(s){return String(null==s?"":s).replace(/[&<>"']/g,(function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]}))};function pad(n){return(n<10?"0":"")+n}!function(){try{var timerEl=null;function ensure(){var sec=$("flashDealsSection");if(!sec)return!1;if(timerEl&&sec.contains(timerEl))return!0;var h3=sec.querySelector("h3");return!!h3&&((timerEl=document.createElement("span")).id="tdFlashTimer",timerEl.className="td-flash-timer",timerEl.setAttribute("aria-label","الوقت المتبقي للعروض"),h3.appendChild(timerEl),!0)}function tick(){var sec=$("flashDealsSection");if(sec&&!sec.classList.contains("hidden")&&!document.hidden&&ensure()){var now=new Date,end=new Date(now);end.setHours(24,0,0,0);var s=Math.max(0,Math.floor((end-now)/1e3));timerEl.innerHTML="<span>⏳</span><b>"+pad(Math.floor(s/3600))+"</b>:<b>"+pad(Math.floor(s%3600/60))+"</b>:<b>"+pad(s%60)+"</b>"}}setInterval(tick,1e3),tick()}catch(_){}}(),function(){try{var KEY="td_recent_v1",MAX=12;function read(){try{var a=JSON.parse(ls.get(KEY)||"[]");return Array.isArray(a)?a:[]}catch(_){return[]}}function record(id){if(null!=id&&""!==id){var a=read().filter((function(x){return String(x)!==String(id)}));a.unshift(String(id)),ls.set(KEY,JSON.stringify(a.slice(0,MAX)))}}function priceText(p){var usd,d=Number(p.discount||0);try{usd="function"==typeof getDiscountedUsd?getDiscountedUsd(p):null}catch(_){usd=null}if(null==usd){var base=Number(null!=p.priceUsd?p.priceUsd:p.price||0);usd=d>0?base*(1-d/100):base}try{if("USD"!==(window.state&&window.state.currency)&&"function"==typeof formatSyp)return formatSyp(usd);if("function"==typeof formatUsd)return formatUsd(usd)}catch(_){}return"$"+Math.round(100*usd)/100}function render(){var st=window.state;if(!st||!Array.isArray(st.products)||!st.products.length)return!1;var items=read().map((function(id){return st.products.filter((function(p){return String(p.id)===String(id)&&!1!==p.inStock}))[0]})).filter(Boolean),sec=$("tdRecentSection");if(!items.length)return sec&&sec.classList.add("hidden"),!0;if(!sec){var anchor=$("categoriesGridSection");if(!anchor||!anchor.parentNode)return!1;(sec=document.createElement("div")).id="tdRecentSection",sec.className="space-y-2",sec.innerHTML='<div class="flex items-center justify-between px-1"><h3 class="text-sm font-extrabold text-stone-900">🕘 شوهد مؤخراً</h3><button type="button" id="tdRecentClear" class="text-[11px] font-bold text-stone-500">مسح</button></div><div id="tdRecentCarousel" class="h-scroll pb-1"></div>',anchor.parentNode.insertBefore(sec,anchor),$("tdRecentClear").onclick=function(){ls.set(KEY,"[]"),render()}}return sec.classList.remove("hidden"),$("tdRecentCarousel").innerHTML=items.map((function(p){var d=Number(p.discount||0);return"<div onclick=\"openProductModal('"+esc(p.id)+'\')" style="width:128px;min-width:128px;max-width:128px;" class="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm cursor-pointer flex flex-col"><div style="height:110px;width:100%;overflow:hidden;" class="relative bg-stone-100"><img loading="lazy" decoding="async" src="'+esc(p.image)+'" alt="'+esc(p.name)+'" class="w-full h-full object-cover" />'+(d>0?'<span class="absolute top-1.5 left-1.5 bg-rose-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">-'+d+"%</span>":"")+'</div><div class="p-2 space-y-1"><div class="text-[11px] font-extrabold text-stone-900 line-clamp-1">'+esc(p.name)+'</div><div class="text-xs font-extrabold text-rose-600">'+esc(priceText(p))+"</div></div></div>"})).join(""),!0}function hook(){if("function"==typeof window.openProductModal&&!window.__tdRecentHooked){window.__tdRecentHooked=!0;var orig=window.openProductModal;window.openProductModal=function(id){var r=orig.apply(this,arguments);try{record(id),setTimeout(render,900)}catch(_){}return r}}}hook(),setTimeout(hook,1500);var tries=0,iv=setInterval((function(){tries++,(render()||tries>25)&&clearInterval(iv)}),800)}catch(_){}}(),function(){try{var STEPS=["تم الطلب","قيد التجهيز","في الطريق","تم التسليم"];function stage(status){var s=String(status||"");return/ملغ|الغ|رفض|مرتجع|فشل/.test(s)?-1:/تسليم|سُلّم|سلم|مكتمل|وصل|تم الاستلام/.test(s)?3:/شحن|توصيل|طريق|خرج|مندوب/.test(s)?2:/تجهيز|تحضير|تأكيد|مؤكد|موافق|قبول/.test(s)?1:0}function timelineHtml(status){var st=stage(status);return st<0?'<div class="td-track-cancel">⛔ '+esc(status)+"</div>":'<div class="td-track" data-stage="'+st+'"><div class="td-track-label">حالة الطلب: <b>'+esc(status||"قيد المراجعة")+'</b></div><div class="td-track-steps">'+STEPS.map((function(t,i){return'<div class="td-step'+(i<=st?" on":"")+(i===st?" cur":"")+'"><span class="dot">'+(i<st?"✓":i===st?"●":"")+'</span><span class="lbl">'+t+"</span></div>"})).join("")+"</div></div>"}function localStatus(id){try{var o=(window.state.orders||[]).filter((function(x){return x&&String(x.id)===String(id)}))[0];return o&&o.status}catch(_){return""}}function hook(){if("function"==typeof window.renderMyAccountOrders&&!window.__tdTrackHooked){window.__tdTrackHooked=!0;var orig=window.renderMyAccountOrders;window.renderMyAccountOrders=function(){var box,r=orig.apply(this,arguments);try{(box=$("myAccOrdersList"))&&Array.prototype.forEach.call(box.children,(function(card){if(!card.getAttribute("data-td-track")){var first=card.querySelector("span"),id=first?first.textContent.trim():"";if(id){card.setAttribute("data-td-track",id);var holder=document.createElement("div");holder.className="td-track-wrap",holder.innerHTML=timelineHtml(localStatus(id)||"قيد المراجعة");var btn=card.querySelector("button");card.insertBefore(holder,btn||null);try{fetch(DB+"/orderStatus/"+encodeURIComponent(id)+".json?t="+Date.now()).then((function(r){return r.ok?r.json():null})).then((function(d){d&&d.status&&(holder.innerHTML=timelineHtml(d.status))})).catch((function(){}))}catch(_){}}}}))}catch(_){}return r}}}hook(),setTimeout(hook,1500)}catch(_){}}(),function(){try{var ICONS={grid:'<rect x="3" y="3" width="8" height="8" rx="2.5" fill="#0f766e" fill-opacity="0.22" stroke="#0f766e" stroke-width="1.8"/><rect x="13" y="3" width="8" height="8" rx="2.5" fill="#14b8a6" fill-opacity="0.3" stroke="#0f766e" stroke-width="1.8"/><rect x="3" y="13" width="8" height="8" rx="2.5" fill="#14b8a6" fill-opacity="0.3" stroke="#0f766e" stroke-width="1.8"/><rect x="13" y="13" width="8" height="8" rx="2.5" fill="#fbbf24" fill-opacity="0.38" stroke="#d97706" stroke-width="1.8"/>',all:'<rect x="3" y="3" width="8" height="8" rx="2.5" fill="var(--c1)" fill-opacity="0.22" stroke="var(--c2)" stroke-width="1.8"/><rect x="13" y="3" width="8" height="8" rx="2.5" fill="var(--c2)" fill-opacity="0.35" stroke="var(--c1)" stroke-width="1.8"/><rect x="3" y="13" width="8" height="8" rx="2.5" fill="var(--c2)" fill-opacity="0.35" stroke="var(--c1)" stroke-width="1.8"/><rect x="13" y="13" width="8" height="8" rx="2.5" fill="#fbbf24" fill-opacity="0.35" stroke="#d97706" stroke-width="1.8"/>',deals:'<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" fill="var(--c2)" fill-opacity="0.26" stroke="var(--c2)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="7.5" cy="7.5" r="1.6" fill="#fbbf24"/><path d="M10.5 14.5l4-4" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/>',newest:'<path d="M12 2.5l2.2 5.6 5.8 2.1-5.8 2.1L12 18l-2.2-5.7L4 10.2l5.8-2.1z" fill="var(--c2)" fill-opacity="0.3" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><path d="M19 15l.9 2.3L22 18.2l-2.1.9L19 21.5l-.9-2.4-2.1-.9 2.1-.9z" fill="#fbbf24" stroke="#f59e0b" stroke-width="1.2" stroke-linejoin="round"/>',local:'<polygon points="13 2 3 14 11.5 14 10.5 22 21 10 12.5 10 13 2" fill="#fbbf24" fill-opacity="0.35" stroke="#f59e0b" stroke-width="1.8" stroke-linejoin="round"/>',global:'<circle cx="12" cy="12" r="9.5" fill="var(--c2)" fill-opacity="0.22" stroke="var(--c2)" stroke-width="1.7"/><path d="M2.5 12h19" stroke="var(--c2)" stroke-width="1.5"/><path d="M12 2.5a14 14 0 0 1 3.8 9.5A14 14 0 0 1 12 21.5 14 14 0 0 1 8.2 12 14 14 0 0 1 12 2.5z" fill="var(--c1)" fill-opacity="0.18" stroke="var(--c2)" stroke-width="1.5"/><circle cx="17.5" cy="6.5" r="1.8" fill="#fbbf24"/>',shirt:'<path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" fill="var(--c2)" fill-opacity="0.26" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><path d="M9.5 2.5L12 6l2.5-3.5" stroke="#fbbf24" stroke-width="1.5" stroke-linecap="round"/>',dress:'<path d="M9 2l3 3.5L15 2l1.6 7.2L20 21.5H4L7.4 9.2z" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><path d="M7.4 9.5h9.2" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/><path d="M10 13.5l2 2 2-2" stroke="var(--c2)" stroke-width="1.4" stroke-linecap="round" opacity="0.75"/>',moon:'<path d="M20.5 13.2A8.8 8.8 0 1 1 10.8 3.5a7 7 0 0 0 9.7 9.7z" fill="var(--c2)" fill-opacity="0.3" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><circle cx="17.5" cy="5.5" r="1.4" fill="#fbbf24"/><circle cx="20" cy="9" r="0.9" fill="#fbbf24"/>',baby:'<circle cx="12" cy="8" r="4" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7"/><path d="M5 21c0-4.2 3-6.5 7-6.5s7 2.3 7 6.5z" fill="var(--c2)" fill-opacity="0.22" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="17.5" r="1.2" fill="#fbbf24"/>',shoe:'<path d="M2.5 17h19v3h-19z" fill="var(--c1)" fill-opacity="0.3" stroke="var(--c2)" stroke-width="1.6" stroke-linejoin="round"/><path d="M4 17c0-5 2.5-8 5.5-8l2.5 2.5c2 1.8 5 2 8 2.5V17z" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/>',bag:'<path d="M6 7h12l1.5 13a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 20L6 7z" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 7V5a3 3 0 0 1 6 0v2" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/><rect x="10.5" y="11" width="3" height="2.2" rx="0.8" fill="#fbbf24"/>',watch:'<rect x="8.5" y="2" width="7" height="4" rx="1" fill="var(--c2)" fill-opacity="0.25" stroke="var(--c2)" stroke-width="1.5"/><rect x="8.5" y="18" width="7" height="4" rx="1" fill="var(--c2)" fill-opacity="0.25" stroke="var(--c2)" stroke-width="1.5"/><circle cx="12" cy="12" r="6" fill="var(--c2)" fill-opacity="0.22" stroke="var(--c2)" stroke-width="1.8"/><polyline points="12 9 12 12 14.2 13.5" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/>',phones:'<path d="M4 14v-2a8 8 0 0 1 16 0v2" stroke="var(--c2)" stroke-width="2" stroke-linecap="round"/><rect x="3" y="13" width="4" height="6.5" rx="2" fill="var(--c2)" fill-opacity="0.35" stroke="var(--c2)" stroke-width="1.6"/><rect x="17" y="13" width="4" height="6.5" rx="2" fill="var(--c2)" fill-opacity="0.35" stroke="var(--c2)" stroke-width="1.6"/>',home:'<path d="M3 10.5l9-7.5 9 7.5V20a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 20z" fill="var(--c2)" fill-opacity="0.25" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><rect x="9.5" y="13" width="5" height="8.5" rx="1" fill="#fbbf24" fill-opacity="0.4" stroke="#f59e0b" stroke-width="1.5"/>',beauty:'<rect x="7" y="9" width="10" height="12" rx="3" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7"/><rect x="9.5" y="4" width="5" height="5" rx="1" fill="#fbbf24" fill-opacity="0.45" stroke="#f59e0b" stroke-width="1.5"/><path d="M12 2v2" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/>',sport:'<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6" stroke="var(--c2)" stroke-width="2.2" stroke-linecap="round"/><path d="M6.5 12h11" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/>',gem:'<polygon points="6 3 18 3 22 9 12 21 2 9" fill="var(--c2)" fill-opacity="0.28" stroke="var(--c2)" stroke-width="1.7" stroke-linejoin="round"/><path d="M2 9h20M8.5 3l3.5 6 3.5-6M12 9v12" stroke="#fbbf24" stroke-width="1.3" opacity="0.85"/>'},PAL=[["#0f766e","#14b8a6"],["#be185d","#f472b6"],["#1d4ed8","#60a5fa"],["#b45309","#fbbf24"],["#6d28d9","#a78bfa"],["#047857","#34d399"],["#be123c","#fb7185"],["#0e7490","#22d3ee"]];var PHOTO_ICONS={all:"img/cat-all.webp",deals:"img/cat-deals.webp",newest:"img/cat-newest.webp",local:"img/cat-local.webp",dress:"img/cat-women.webp",shirt:"img/cat-men.webp",baby:"img/cat-kids.webp",watch:"img/cat-watches.webp",phones:"img/cat-watches.webp",gem:"img/cat-acc.webp"};function items(){var st=window.state||{},list=[{id:"all",label:"الكل",ico:"all",fn:"_applyQuickChip('all')"},{id:"deals",label:"التخفيضات",ico:"deals",fn:"_applyQuickChip('deals')"},{id:"newest",label:"وصل حديثاً",ico:"newest",fn:"_applyQuickChip('newest')"},{id:"local",label:"محلي سريع",ico:"local",fn:"_applyQuickChip('local')"}],seen={},cfg=st.storeConfig&&Array.isArray(st.storeConfig.categories)?st.storeConfig.categories:[];function addCat(nm){var label,t;(nm=String(nm||"").trim())&&"الكل"!==nm&&!seen[nm]&&(seen[nm]=1,list.push({id:"cat:"+nm,label:nm,ico:(label=nm,t=String(label||""),/بيجام|نوم|منزلي|مخمل|روب/.test(t)?"moon":/نسائ|نساء|فست|عباي|جلابي/.test(t)?"dress":/رجال|شباب|قميص|تيشرت/.test(t)?"shirt":/طفل|أطفال|اطفال|بيبي|رضع/.test(t)?"baby":/حذاء|أحذية|احذية|صندل|بوت|شحاط/.test(t)?"shoe":/حقيب|شنط|محفظ/.test(t)?"bag":/ساع/.test(t)?"watch":/إلكترون|الكترون|سماع|هاتف|جوال|تقنية/.test(t)?"phones":/ديكور|أثاث|اثاث|مطبخ|بيت|منزل/.test(t)?"home":/عطر|جمال|مكياج|عناية|تجميل/.test(t)?"beauty":/رياض|لياقة|جيم/.test(t)?"sport":/إكسسوار|اكسسوار|مجوهر|خاتم|سوار/.test(t)?"gem":"all"),cat:nm}))}return["نسائي","رجالي","أطفال","ساعات وإلكترونيات"].forEach(addCat),cfg.forEach((function(c){addCat(c&&(c.name||c.label||c))})),(st.products||[]).forEach((function(p){addCat(p&&p.category)})),list.push({id:"global",label:"عالمي",ico:"global",fn:"_applyQuickChip('global')"}),list.push({id:"allcats",label:"جميع الفئات",ico:"grid",fn:"openAllCatsPage()"}),list}var sig="";function build(){var story=$("circularStoryRow");if(!story||!story.parentNode)return!1;var list=items(),nsig=list.map((function(x){return x.id})).join("|"),rail=$("tdCatRail");return rail&&nsig===sig||(sig=nsig,rail||((rail=document.createElement("div")).id="tdCatRail",rail.className="h-scroll td-rail",rail.setAttribute("role","tablist"),story.parentNode.insertBefore(rail,story.nextSibling)),rail.innerHTML=list.map((function(it,i){var key,label,pal=PAL[i%PAL.length];return'<button type="button" role="tab" data-rail="'+esc(it.id)+'" style="--c1:'+pal[0]+";--c2:"+pal[1]+';" class="td-rail-item"><span class="td-rail-ico">'+(key=it.ico,label=it.label,(PHOTO_ICONS[key]?'<img src="'+PHOTO_ICONS[key]+'" alt="'+esc(label||"")+'" class="td-rail-img" loading="eager" decoding="async" />':'<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[key]||ICONS.all)+"</svg>")+'</span><span class="td-rail-lbl">')+esc(it.label)+"</span></button>"})).join(""),rail.onclick=function(e){var b=e.target.closest&&e.target.closest(".td-rail-item");if(b){var id=b.getAttribute("data-rail"),it=list.filter((function(x){return x.id===id}))[0];if(it){try{window.TrendABAndroid&&window.TrendABAndroid.hapticTap&&window.TrendABAndroid.hapticTap()}catch(_){}try{"allcats"===it.id&&window.openAllCatsPage?window.openAllCatsPage():it.cat?window._applySheinCatTab(it.cat):window._applyQuickChip(it.id)}catch(_){}markActive()}}},document.body.classList.add("td-rail-on"),markActive(),mirror()),!0}function markActive(){var rail=$("tdCatRail");if(rail){var on=document.querySelector("#quickFilterChips .td-shein-tab.active"),id=on?on.getAttribute("data-shein-tab"):"all";Array.prototype.forEach.call(rail.querySelectorAll(".td-rail-item"),(function(b){var act=b.getAttribute("data-rail")===id;if(b.classList.toggle("active",act),b.setAttribute("aria-selected",act?"true":"false"),act&&rail.scrollTo)try{rail.scrollTo({left:b.offsetLeft-rail.clientWidth/2+b.offsetWidth/2,behavior:"smooth"})}catch(_){}}))}}function mirror(){var story=$("circularStoryRow"),rail=$("tdCatRail");story&&rail&&(rail.style.display="none"===story.style.display?"none":"")}function boot(){if(build()){try{new MutationObserver(mirror).observe($("circularStoryRow"),{attributes:!0,attributeFilter:["style"]})}catch(_){}var chips=$("quickFilterChips");if(chips)try{new MutationObserver((function(){markActive()})).observe(chips,{subtree:!0,attributes:!0,attributeFilter:["class"],childList:!0})}catch(_){}}}window.__tdMarkRailActive=markActive;var n=0,iv=setInterval((function(){n++;var ok=!1;try{ok=build()}catch(_){}ok&&!window.__tdRailBooted&&(window.__tdRailBooted=!0,boot()),n>40&&clearInterval(iv)}),600);setInterval((function(){try{window.__tdRailBooted&&(build(),markActive())}catch(_){}}),4e3)}catch(_){}}()}(),function(){"use strict";var $=function(id){return document.getElementById(id)},esc=function(s){return String(null==s?"":s).replace(/[&<>"']/g,(function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]}))},COLOR_MAP=[[/أسود|اسود|black/i,"#18181b"],[/أبيض|ابيض|white|أوف وايت|اوف وايت/i,"#f8fafc"],[/كحلي|نيفي|navy/i,"#1e3a8a"],[/أزرق|ازرق|سماوي|blue|jeans|جينز/i,"#2563eb"],[/أحمر|احمر|red/i,"#dc2626"],[/خمري|عنابي|برغندي|burgundy|maroon/i,"#881337"],[/زمردي|أخضر|اخضر|زيتي|green|olive/i,"#0f766e"],[/بيج|كريمي|رملي|سكري|beige|cream/i,"#d6c7b2"],[/بني|جملي|كاكاو|شوكولا|brown|camel/i,"#92400e"],[/وردي|زهري|بينك|pink|rose/i,"#f472b6"],[/رمادي|رصاصي|فضي|grey|gray|silver/i,"#71717a"],[/بنفسجي|موف|ليلكي|purple|violet/i,"#7e22ce"],[/أصفر|اصفر|ذهبي|خردلي|yellow|gold/i,"#eab308"],[/برتقالي|orange|coral/i,"#ea580c"]];function enhanceProductCards(){document.querySelectorAll("#productGrid .pc[data-pid]").forEach((function(card){if("1"!==card.dataset.tdV4Done){var p=function(pid){for(var prods=window.state&&Array.isArray(window.state.products)?window.state.products:[],i=0;i<prods.length;i++)if(String(prods[i].id)===String(pid))return prods[i];return null}(card.dataset.pid);if(p){card.dataset.tdV4Done="1";var body=card.querySelector(".pc-body");if(body){var colors=Array.isArray(p.colors)?p.colors.filter(Boolean):[];if(colors.length&&!body.querySelector(".td-v4-colors")){var row=document.createElement("div");row.className="td-v4-colors";var show=colors.slice(0,4);row.innerHTML=show.map((function(c){var hex=function(name){for(var n=String(name||"").trim(),i=0;i<COLOR_MAP.length;i++)if(COLOR_MAP[i][0].test(n))return COLOR_MAP[i][1];return"#94a3b8"}(c);return'<span class="td-v4-dot" title="'+esc(c)+'" style="background:'+hex+';"></span>'})).join("")+(colors.length>4?'<span class="td-v4-more">+'+(colors.length-4)+"</span>":"");var priceEl=body.querySelector(".pc-price");priceEl?body.insertBefore(row,priceEl.nextSibling):body.appendChild(row)}}}}}))}function syncQuickSortBar(){var slot=$("tdQuickChipsSlot");if(slot){var bar=$("tdQuickSortBar"),sortSel=$("sortSelect");if(!bar){(bar=document.createElement("div")).id="tdQuickSortBar",bar.className="td-v4-sort-bar h-scroll";bar.innerHTML=[{val:"featured",label:"الأنسب"},{val:"newest",label:"الأحدث"},{val:"discount",label:"الأعلى خصماً"},{val:"price_asc",label:"الأقل سعراً"},{val:"price_desc",label:"الأعلى سعراً"}].map((function(o){return'<button type="button" class="td-v4-sort-pill" data-sort-val="'+o.val+'">'+o.label+"</button>"})).join("")+'<button type="button" id="tdV4ClearFilterBtn" class="td-v4-clear-pill" style="display:none;">مسح الكل ✕</button>',slot.insertAdjacentElement("afterend",bar),bar.querySelectorAll(".td-v4-sort-pill").forEach((function(b){b.onclick=function(){var v=b.dataset.sortVal;if(sortSel){if(!Array.from(sortSel.options).some((function(o){return o.value===v}))){var opt=document.createElement("option");opt.value=v,opt.textContent=b.textContent,sortSel.appendChild(opt)}sortSel.value=v,sortSel.dispatchEvent(new Event("change",{bubbles:!0}))}syncQuickSortBar()}}));var clr=$("tdV4ClearFilterBtn");clr&&(clr.onclick=function(){"function"==typeof window.goToStoreHome?window.goToStoreHome():"function"==typeof window.__setStoreFilter&&window.__setStoreFilter("الكل","الكل",{dealsOnly:!1})})}var curSort=sortSel?sortSel.value:"featured";bar.querySelectorAll(".td-v4-sort-pill").forEach((function(b){b.classList.toggle("on",b.dataset.sortVal===curSort)}));var clrBtn=$("tdV4ClearFilterBtn");if(clrBtn){var hasFilter=void 0!==window.activeCategory&&"الكل"!==window.activeCategory||void 0!==window.searchQuery&&!!window.searchQuery||!!window.wishlistFilterActive||window._quickFilter&&"all"!==window._quickFilter;clrBtn.style.display=hasFilter?"inline-flex":"none"}}}function runAll(){try{syncQuickSortBar()}catch(_){}try{enhanceProductCards()}catch(_){}}function init(){runAll();var grid=$("productGrid");if(grid&&"MutationObserver"in window){var t=null;new MutationObserver((function(){t&&cancelAnimationFrame(t),t=requestAnimationFrame(runAll)})).observe(grid,{childList:!0})}setInterval(runAll,1800)}"loading"===document.readyState?document.addEventListener("DOMContentLoaded",init,{once:!0}):init()}(),function(){"use strict";var d=document;d.documentElement;function ls(k,v){try{if(void 0===v)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(_){}return null}var idle=window.requestIdleCallback?function(f){window.requestIdleCallback(f,{timeout:1500})}:function(f){setTimeout(f,300)},diag={errors:[],vitals:{},started:Date.now()};try{diag.errors=JSON.parse(ls("td_err_log_v1")||"[]")}catch(_){diag.errors=[]}function logErr(msg,src,line){try{diag.errors.unshift({t:(new Date).toISOString(),m:String(msg||"").slice(0,160),s:String(src||"").split("/").pop().slice(0,40),l:line||0}),diag.errors=diag.errors.slice(0,25),ls("td_err_log_v1",JSON.stringify(diag.errors))}catch(_){}}window.addEventListener("error",(function(e){logErr(e&&e.message,e&&e.filename,e&&e.lineno)})),window.addEventListener("unhandledrejection",(function(e){logErr("promise: "+(e&&e.reason&&(e.reason.message||e.reason)),"",0)}));try{new PerformanceObserver((function(l){l.getEntries().forEach((function(e){diag.vitals.lcp=Math.round(e.startTime)}))})).observe({type:"largest-contentful-paint",buffered:!0});var cls=0;new PerformanceObserver((function(l){l.getEntries().forEach((function(e){e.hadRecentInput||(cls+=e.value)})),diag.vitals.cls=Math.round(1e3*cls)/1e3})).observe({type:"layout-shift",buffered:!0});var tbt=0;new PerformanceObserver((function(l){l.getEntries().forEach((function(e){tbt+=Math.max(0,e.duration-50)})),diag.vitals.tbt=Math.round(tbt)})).observe({type:"longtask",buffered:!0})}catch(_){}window.tdDiag=function(){var n=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0]||{};return{version:ls("td_app_ver"),vitals:diag.vitals,dcl:Math.round(n.domContentLoadedEventEnd||0),load:Math.round(n.loadEventEnd||0),dom:d.getElementsByTagName("*").length,errors:diag.errors}},function(){var bar=null,hideT=0;function show(msg,cls,ms){var b=bar||((bar=d.createElement("div")).id="tdNetBar",bar.setAttribute("role","status"),bar.setAttribute("aria-live","polite"),d.body.appendChild(bar),bar);b.className="show "+cls,b.textContent=msg,clearTimeout(hideT),ms&&(hideT=setTimeout((function(){b.className=""}),ms))}window.addEventListener("offline",(function(){show("📡 لا يوجد اتصال — بيانات محفوظة","off",0)})),window.addEventListener("online",(function(){show("✓ عاد الاتصال","on",2200)})),!1===navigator.onLine&&setTimeout((function(){show("📡 لا يوجد اتصال — بيانات محفوظة","off",0)}),800)}();var NAMES={"✕":"إغلاق","×":"إغلاق","✖":"إغلاق","↑":"العودة للأعلى","♥":"المفضلة","♡":"المفضلة","‹":"السابق","›":"التالي","+":"زيادة","−":"إنقاص","-":"إنقاص"},ICON_NAMES={x:"إغلاق","shopping-bag":"السلة","shopping-cart":"السلة",heart:"المفضلة",search:"بحث",menu:"القائمة",bell:"الإشعارات",camera:"بحث بالصورة","arrow-up":"العودة للأعلى",trash:"حذف","trash-2":"حذف",plus:"زيادة",minus:"إنقاص",share:"مشاركة","share-2":"مشاركة","chevron-down":"توسيع","chevron-left":"السابق","chevron-right":"التالي",user:"حسابي","message-circle":"الدردشة"};var pending=!1;function scheduleA11y(){pending||(pending=!0,idle((function(){pending=!1,function(){try{Array.prototype.forEach.call(d.querySelectorAll("img:not([alt])"),(function(im){im.setAttribute("alt","")})),Array.prototype.forEach.call(d.querySelectorAll('button:not([aria-label]), a[role="button"]:not([aria-label])'),(function(b){if(b.getAttribute("title"))b.setAttribute("aria-label",b.getAttribute("title"));else{var t=(b.textContent||"").replace(/\s+/g," ").trim();if(!t||NAMES[t]){var name=NAMES[t];if(!name){var ic=b.querySelector("[data-lucide]");ic&&(name=ICON_NAMES[ic.getAttribute("data-lucide")])}name&&b.setAttribute("aria-label",name)}}})),Array.prototype.forEach.call(d.querySelectorAll('input:not([aria-label]):not([type="hidden"])'),(function(i){var ph=i.getAttribute("placeholder");ph&&!i.id||ph&&i.setAttribute("aria-label",ph)}))}catch(_){}}()})))}try{new MutationObserver(scheduleA11y).observe(d.body,{childList:!0,subtree:!0})}catch(_){}scheduleA11y();var pend2=!1;function scheduleImg(){pend2||(pend2=!0,idle((function(){pend2=!1,function(){try{var grid=d.getElementById("productGrid"),i=0;Array.prototype.forEach.call(d.querySelectorAll("img:not([data-td5])"),(function(im){im.setAttribute("data-td5","1"),im.hasAttribute("decoding")||im.setAttribute("decoding","async"),im.hasAttribute("loading")||grid&&i++<4&&grid.contains(im)||im.setAttribute("loading","lazy")}))}catch(_){}}()})))}try{new MutationObserver(scheduleImg).observe(d.body,{childList:!0,subtree:!0})}catch(_){}scheduleImg(),function(){try{var grid=d.getElementById("productGrid");if(grid&&!grid.children.length){var skel='<div id="tdBootSkeleton" style="display:contents;">'+[1,2,3,4].map((function(){return'<div class="td-skel-card"><div class="td-skel-img"></div><div class="td-skel-line" style="width:72%;"></div><div class="td-skel-line" style="width:45%;"></div></div>'})).join("")+"</div>";grid.innerHTML=skel,setTimeout((function(){var s=d.getElementById("tdBootSkeleton");s&&grid.children.length>1&&s.remove()}),6e3)}window.openTrustGuide=function(){var m=d.getElementById("tdTrustGuideModal");m?m.style.display="flex":((m=d.createElement("div")).id="tdTrustGuideModal",m.setAttribute("dir","rtl"),m.style.cssText="position:fixed;inset:0;z-index:9995;display:flex;align-items:flex-end;justify-content:center;background:rgba(15,23,42,0.52);",m.innerHTML='<div style="width:100%;max-width:460px;background:#ffffff;border-radius:22px 22px 0 0;padding:18px 18px 24px;box-shadow:0 -8px 30px rgba(0,0,0,0.2);" onclick="event.stopPropagation()"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;"><div style="font-size:15px;font-weight:900;color:#0f766e;">🛡️ كيف تطلب من TrendAB بكل سهولة؟</div><button type="button" onclick="document.getElementById(\'tdTrustGuideModal\').style.display=\'none\'" style="width:32px;height:32px;border-radius:50%;border:0;background:#f1f5f9;color:#0f172a;font-weight:900;cursor:pointer;">✕</button></div><div style="display:flex;flex-direction:column;gap:10px;font-size:12.5px;color:#334155;line-height:1.6;"><div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;"><b style="color:#0f172a;">1. اختر ما يعجبك بدون تسجيل حساب:</b> تصفح الأقسام، اختر اللون أو المقاس المتوفر وأضف للسلة فوراً.</div><div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;"><b style="color:#0f172a;">2. معلومات بسيطة فقط:</b> اكتب اسمك، رقم هاتفك، ومحافظتك لإرسال الطلب وتأكيده معك مباشرة.</div><div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px 12px;"><b style="color:#0f172a;">3. توصيل ومتابعة واضحة:</b> تصل الشحنة خلال 3–4 أيام للمحافظات السورية حسب شركة الشحن، وتتابع حالتها من قسم «طلباتي».</div></div><button type="button" onclick="document.getElementById(\'tdTrustGuideModal\').style.display=\'none\'" style="margin-top:14px;width:100%;padding:11px;border-radius:14px;border:0;background:#0f766e;color:#fff;font-size:13px;font-weight:900;cursor:pointer;">فهمت، متابعة التسوق</button></div>',m.onclick=function(){m.style.display="none"},d.body.appendChild(m))},d.addEventListener("DOMContentLoaded",(function(){var tb=d.getElementById("temuTrustBar");tb&&(tb.style.cursor="pointer",tb.title="اضغط لمعرفة طريقة الطلب والتوصيل",tb.addEventListener("click",window.openTrustGuide))}))}catch(_){}}()}(),function(){"use strict";function normAr(s){return String(s||"").toLowerCase().replace(/[\u064B-\u065F\u0670]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/\s+/g," ").trim()}window.tdNormAr=normAr;var _idxSig="",_idxMap={};window.tdSmartSearch=function(query){var prods=window.state&&Array.isArray(window.state.products)?window.state.products:[],nq=normAr(query);if(!nq)return prods;for(var tokens=nq.split(" ").filter(Boolean),map=function(){var prods=window.state&&Array.isArray(window.state.products)?window.state.products:[],sig=prods.length+":"+(prods[0]?prods[0].id:"")+":"+(prods[prods.length-1]?prods[prods.length-1].id:"");if(sig===_idxSig)return _idxMap;_idxSig=sig,_idxMap={};for(var i=0;i<prods.length;i++){var p=prods[i];p&&(_idxMap[p.id]=normAr([p.name,p.category,p.subCategory,p.desc,p.brand].filter(Boolean).join(" ")))}return _idxMap}(),scored=[],i=0;i<prods.length;i++){var p=prods[i];if(p){for(var hay=map[p.id]||"",allMatch=!0,t=0;t<tokens.length;t++)if(-1===hay.indexOf(tokens[t])){allMatch=!1;break}if(allMatch){var score=-1!==normAr(p.name).indexOf(nq)?100:50;!1!==p.inStock&&(score+=10),scored.push({p:p,s:score})}}}return scored.sort((function(a,b){return b.s-a.s})),scored.map((function(x){return x.p}))};var _prefetched=!1;function warmThumbnails(){if(!_prefetched){var prods=window.state&&Array.isArray(window.state.products)?window.state.products:[];if(prods.length){_prefetched=!0;for(var limit=Math.min(8,prods.length),i=0;i<limit;i++){var src=prods[i]&&prods[i].image;if(src){var opt="function"==typeof window.tdThumbUrl?window.tdThumbUrl(src):src,img=new Image;img.decoding="async",img.src=opt}}}}}var idle=window.requestIdleCallback?function(fn){window.requestIdleCallback(fn,{timeout:2500})}:function(fn){setTimeout(fn,900)};document.addEventListener("DOMContentLoaded",(function(){setTimeout((function(){idle(warmThumbnails)}),1200)}))}(),function(){"use strict";var d=document,lbIdx=0,lbImgs=[];function attachFade(img){if(img instanceof HTMLImageElement&&"1"!==img.dataset.tdFade&&(img.dataset.tdFade="1",!(img.complete&&img.naturalWidth>0))){img.style.opacity="0",img.style.transition="opacity 0.22s ease";var done=function(){img.style.opacity="1"};img.addEventListener("load",done,{once:!0}),img.addEventListener("error",done,{once:!0})}}d.addEventListener("click",(function(e){var mImg=e.target&&"modalMainImg"===e.target.id?e.target:null;if(mImg){var imgs=[];d.querySelectorAll("#modalThumbsRow img").forEach((function(t){t.src&&-1===imgs.indexOf(t.src)&&imgs.push(t.src)})),!imgs.length&&mImg.src&&imgs.push(mImg.src);var cur=imgs.indexOf(mImg.src);lbImgs=imgs;var lb=function(){var lb=d.getElementById("tdPhotoLightbox");if(lb)return lb;function showLb(i){if(lbImgs.length){lbIdx=(i+lbImgs.length)%lbImgs.length;var imgEl=d.getElementById("tdLbImg"),cntEl=d.getElementById("tdLbCount");imgEl&&(imgEl.style.opacity="0.4",imgEl.src=lbImgs[lbIdx],imgEl.onload=function(){imgEl.style.opacity="1"}),cntEl&&(cntEl.textContent=lbIdx+1+" / "+lbImgs.length)}}(lb=d.createElement("div")).id="tdPhotoLightbox",lb.setAttribute("dir","rtl"),lb.style.cssText="position:fixed;inset:0;z-index:10050;background:rgba(5,8,15,0.96);display:none;flex-direction:column;align-items:center;justify-content:center;touch-action:pan-y;",lb.innerHTML='<div style="position:absolute;top:calc(14px + env(safe-area-inset-top,0px));left:16px;right:16px;display:flex;align-items:center;justify-content:space-between;z-index:2;"><span id="tdLbCount" style="color:#fff;font-size:12.5px;font-weight:800;background:rgba(255,255,255,0.14);padding:5px 12px;border-radius:999px;">1 / 1</span><button type="button" id="tdLbClose" aria-label="إغلاق" style="width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,0.18);color:#fff;font-size:18px;font-weight:900;cursor:pointer;">✕</button></div><img id="tdLbImg" alt="معاينة الصورة" style="max-width:96vw;max-height:82vh;object-fit:contain;border-radius:12px;transition:opacity 0.18s ease;" /><div style="position:absolute;bottom:calc(18px + env(safe-area-inset-bottom,0px));display:flex;gap:14px;z-index:2;"><button type="button" id="tdLbPrev" style="padding:8px 18px;border-radius:999px;border:1px solid rgba(255,255,255,0.24);background:rgba(255,255,255,0.12);color:#fff;font-size:13px;font-weight:800;cursor:pointer;">السابق ›</button><button type="button" id="tdLbNext" style="padding:8px 18px;border-radius:999px;border:1px solid rgba(255,255,255,0.24);background:rgba(255,255,255,0.12);color:#fff;font-size:13px;font-weight:800;cursor:pointer;">‹ التالي</button></div>',d.body.appendChild(lb),d.getElementById("tdLbClose").onclick=function(){lb.style.display="none"},d.getElementById("tdLbPrev").onclick=function(e){e.stopPropagation(),showLb(lbIdx-1)},d.getElementById("tdLbNext").onclick=function(e){e.stopPropagation(),showLb(lbIdx+1)},lb.onclick=function(e){e.target===lb&&(lb.style.display="none")};var sx=0;return lb.addEventListener("touchstart",(function(e){e.touches&&e.touches[0]&&(sx=e.touches[0].clientX)}),{passive:!0}),lb.addEventListener("touchend",(function(e){if(e.changedTouches&&e.changedTouches[0]){var dx=e.changedTouches[0].clientX-sx;Math.abs(dx)>45&&showLb(dx>0?lbIdx-1:lbIdx+1)}}),{passive:!0}),lb.__show=showLb,lb}();lb.style.display="flex",lb.__show(cur>=0?cur:0)}})),d.addEventListener("DOMContentLoaded",(function(){d.querySelectorAll("#productGrid img, #tdCatPageGrid img").forEach(attachFade),"MutationObserver"in window&&new MutationObserver((function(recs){recs.forEach((function(r){r.addedNodes.forEach((function(n){1===n.nodeType&&("IMG"===n.tagName?attachFade(n):n.querySelectorAll&&n.querySelectorAll("#productGrid img, #tdCatPageGrid img").forEach(attachFade))}))}))})).observe(d.documentElement,{childList:!0,subtree:!0})}));var origToast=window.showToast;"function"!=typeof origToast||window.__tdV176ToastWrap||(window.__tdV176ToastWrap=!0,window.showToast=function(msg){var r=origToast.apply(this,arguments);if("string"==typeof msg&&-1!==msg.indexOf("السلة")&&-1===msg.indexOf("فارغة")){var b=d.getElementById("toastBanner");if(b&&!b.querySelector(".td-toast-go")){var go=d.createElement("button");go.type="button",go.className="td-toast-go",go.textContent="عرض السلة ←",go.style.cssText="margin-inline-start:10px;background:#0f766e;color:#fff;border:0;border-radius:999px;padding:3px 10px;font-size:11px;font-weight:900;cursor:pointer;",go.onclick=function(ev){ev.stopPropagation(),"function"==typeof window.closeProductModal&&window.closeProductModal(),"function"==typeof window.switchTab&&window.switchTab("cart")},b.appendChild(go)}}return r})}(),function(){"use strict";var d=document,DB_URL="https://bushra-online-4f2d7-default-rtdb.firebaseio.com";function esc(s){return String(null==s?"":s).replace(/[&<>"']/g,(function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]}))}var _aliVsState = { origImg: null, previewUrl: '', regions: [], activeReg: 0, allMatches: [], summary: '', stylistNote: '', detectedItems: [], tags: [], sort: 'best', tier: 'all', busy: false };

function _aliCropDataUrl(img, box) {
  try {
    var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
    var y1 = Math.max(0, Math.min(0.95, (box[0] || 0) / 1000)), x1 = Math.max(0, Math.min(0.95, (box[1] || 0) / 1000));
    var y2 = Math.max(y1 + 0.05, Math.min(1, (box[2] || 1000) / 1000)), x2 = Math.max(x1 + 0.05, Math.min(1, (box[3] || 1000) / 1000));
    var sx = Math.round(x1 * w), sy = Math.round(y1 * h), sw = Math.max(10, Math.round((x2 - x1) * w)), sh = Math.max(10, Math.round((y2 - y1) * h));
    var sc = Math.min(1, 384 / Math.max(sw, sh));
    var c = d.createElement('canvas');
    c.width = Math.max(1, Math.round(sw * sc));
    c.height = Math.max(1, Math.round(sh * sc));
    c.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
    var url = c.toDataURL('image/jpeg', 0.68);
    return { url: url, b64: url.split(',')[1] || '' };
  } catch (_) { return { url: _aliVsState.previewUrl, b64: '' }; }
}

function showScanningModal(previewUrl, stepText) {
  var m = d.getElementById('tdAliVsModal');
  if (!m) {
    m = d.createElement('div');
    m.id = 'tdAliVsModal';
    m.setAttribute('dir', 'rtl');
    m.style.cssText = 'position:fixed;inset:0;z-index:10025;background:#0b0f14;color:#f8fafc;display:flex;flex-direction:column;overflow:hidden;';
    d.body.appendChild(m);
  }
  m.style.display = 'flex';
  m.innerHTML = '<div style="flex:1;display:flex;align-items:center;justify-content:center;padding:18px;min-height:0;"><img src="' + previewUrl + '" alt="" style="max-width:100%;max-height:100%;object-fit:contain;border-radius:14px;" /></div>' +
    '<div style="padding:18px 16px calc(28px + env(safe-area-inset-bottom,0px));text-align:center;display:flex;flex-direction:column;align-items:center;">' +
    '<div class="td-ali-dots"><i></i><i></i></div>' +
    '<div id="tdVsStepText" style="font-size:13px;font-weight:800;color:#e2e8f0;margin-bottom:18px;">' + esc(stepText || 'جاري البحث في كتالوج TrendAB الآن...') + '</div>' +
    '<button type="button" onclick="document.getElementById(\'tdAliVsModal\').style.display=\'none\'" aria-label="إغلاق" style="width:46px;height:46px;border-radius:50%;border:1.5px solid rgba(255,255,255,.65);background:transparent;color:#fff;font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center;">✕</button></div>';
}

function _renderAliResults() {
  var m = d.getElementById('tdAliVsModal');
  if (!m) return;
  var st = _aliVsState;
  var isDark = 'dark' === d.documentElement.getAttribute('data-theme');
  var sheetBg = isDark ? '#111827' : '#ffffff', cardBg = isDark ? '#1e293b' : '#ffffff', cardBorder = isDark ? 'rgba(255,255,255,.10)' : '#e2e8f0', titleCol = isDark ? '#f1f5f9' : '#0f172a', boxBg = isDark ? '#1e293b' : '#f8fafc';
  var regs = st.regions && st.regions.length ? st.regions : [{ label: 'القطعة', box_2d: [60, 60, 940, 940] }];
  var activeBox = (regs[st.activeReg] && regs[st.activeReg].box_2d) || [60, 60, 940, 940];
  var topPct = (activeBox[0] / 10).toFixed(2) + '%', leftPct = (activeBox[1] / 10).toFixed(2) + '%';
  var wPct = Math.max(8, (activeBox[3] - activeBox[1]) / 10).toFixed(2) + '%', hPct = Math.max(8, (activeBox[2] - activeBox[0]) / 10).toFixed(2) + '%';

  var regThumbs = regs.map(function (rg, idx) {
    var thumb = (rg.thumbUrl) || st.previewUrl;
    return '<button type="button" class="td-ali-reg' + (idx === st.activeReg ? ' on' : '') + '" data-ali-reg="' + idx + '" title="' + esc(rg.label) + '"><img src="' + thumb + '" alt="' + esc(rg.label) + '" /></button>';
  }).join('');

  var list = (st.allMatches || []).slice();
  if (st.tier !== 'all') list = list.filter(function (x) { return x.tier === st.tier; });
  if (st.sort === 'price_asc') list.sort(function (a, b) { return (Number(a.p.priceUsd || 0) * (1 - Number(a.p.discount || 0) / 100)) - (Number(b.p.priceUsd || 0) * (1 - Number(b.p.discount || 0) / 100)); });
  else if (st.sort === 'price_desc') list.sort(function (a, b) { return (Number(b.p.priceUsd || 0) * (1 - Number(b.p.discount || 0) / 100)) - (Number(a.p.priceUsd || 0) * (1 - Number(a.p.discount || 0) / 100)); });

  var cEx = (st.allMatches || []).filter(function (x) { return x.tier === 'exact'; }).length;
  var cCol = (st.allMatches || []).filter(function (x) { return x.tier === 'color'; }).length;
  var cSty = (st.allMatches || []).filter(function (x) { return x.tier === 'style'; }).length;

  var cards = list.map(function (item) {
    var p = item.p, img = 'function' == typeof window.tdThumbUrl ? window.tdThumbUrl(p.image || '') : p.image || '', disc = Number(p.discount || 0);
    var bTxt = item.tier === 'exact' ? '✨ أفضل تطابق مماثل' : item.tier === 'color' ? '🎨 نفس اللون' : item.tier === 'style' ? '👕 نفس القصّة' : 'بديل مقارب';
    var bCol = item.tier === 'exact' ? '#0f766e' : item.tier === 'color' ? '#b45309' : item.tier === 'style' ? '#1d4ed8' : '#475569';
    var fUsd = Number(p.priceUsd || 0) * (1 - disc / 100);
    var priceHtml = 'function' == typeof window.getDisplayPrice ? (function (dp) { return '<div style="font-size:13.5px;font-weight:900;color:#0f766e;">' + esc(dp.primary) + '</div>' + (dp.oldSyp ? '<div style="font-size:10px;color:#64748b;">(' + esc(dp.oldSyp) + ')</div>' : ''); })(window.getDisplayPrice(fUsd)) : '<div style="font-size:13.5px;font-weight:900;color:#0f766e;">$' + fUsd.toFixed(2) + '</div>';
    return '<div onclick="document.getElementById(\'tdAliVsModal\').style.display=\'none\';if(window.openProductModal)window.openProductModal(\'' + esc(p.id) + '\')" style="background:' + cardBg + ';border:1px solid ' + cardBorder + ';border-radius:14px;overflow:hidden;cursor:pointer;text-align:right;box-shadow:0 2px 10px rgba(0,0,0,.05);">' +
      '<div style="position:relative;aspect-ratio:4/5;background:#f1f5f9;"><img src="' + esc(img) + '" style="width:100%;height:100%;object-fit:cover;object-position:center 15%;display:block;" />' +
      (disc > 0 ? '<span style="position:absolute;top:7px;left:7px;background:#e11d48;color:#fff;font-size:10px;font-weight:900;padding:2px 7px;border-radius:999px;">-' + Math.round(disc) + '%</span>' : '') +
      '</div><div style="padding:8px 9px 10px;"><div style="font-size:11.5px;font-weight:800;color:' + titleCol + ';display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.35;min-height:2.7em;">' + esc(p.name) + '</div>' +
      '<div style="margin-top:4px;">' + priceHtml + '</div>' +
      '<div style="margin-top:5px;font-size:10px;font-weight:900;color:' + bCol + ';">' + bTxt + '</div></div></div>';
  }).join('');

  var waNum = window.state && window.state.whatsappNumber && 'function' == typeof window.normalizeWhatsapp ? window.normalizeWhatsapp(window.state.whatsappNumber) : '';
  var waUrl = waNum ? 'https://wa.me/' + waNum + '?text=' + encodeURIComponent('مرحباً TrendAB، أبحث عن هذه القطعة عبر التواصي الخاصة:\n' + (st.summary || '')) : '';
  var sheetBody = st.busy ? '<div class="td-ali-spin"></div><div style="text-align:center;font-size:12px;font-weight:800;color:#64748b;">جاري مطابقة الجزء المحدّد...</div>' :
    ((st.summary ? '<div style="font-size:11.5px;font-weight:700;color:' + titleCol + ';background:' + boxBg + ';border:1px solid ' + cardBorder + ';border-radius:12px;padding:8px 10px;margin-bottom:8px;line-height:1.45;">' + esc(st.summary) + (st.stylistNote ? '<div style="color:#0f766e;margin-top:3px;">✨ ' + esc(st.stylistNote) + '</div>' : '') + '</div>' : '') +
    (cards ? '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">' + cards + '</div>' : '<div style="text-align:center;padding:18px 8px;font-size:12.5px;font-weight:800;color:#64748b;">لم نجد مطابقة جاهزة لهذا الجزء حالياً — نؤمّنها لك عبر التواصي الخاصة!</div>') +
    '<div style="margin-top:12px;padding:10px;border-radius:14px;background:' + boxBg + ';border:1px solid ' + cardBorder + ';display:flex;gap:7px;justify-content:center;flex-wrap:wrap;">' +
    (!st.failed && st.summary ? '<button type="button" onclick="document.getElementById(\'tdAliVsModal\').style.display=\'none\';window._tdAskTrendFromVisual(\'' + esc(st.summary || '').replace(/'/g, "\\'") + '\')" style="padding:7px 12px;border-radius:999px;background:#0f766e;color:#fff;font-size:11px;font-weight:900;border:0;cursor:pointer;">✨ اسأل تريند</button>' : '<button type="button" onclick="document.getElementById(\'tdAliVsModal\').style.display=\'none\';window.openAiAssistModal&&window.openAiAssistModal()" style="padding:7px 12px;border-radius:999px;background:#0f766e;color:#fff;font-size:11px;font-weight:900;border:0;cursor:pointer;">✨ اسأل تريند</button>') +
    (waUrl ? '<a href="' + waUrl + '" target="_blank" rel="noopener noreferrer" style="padding:7px 12px;border-radius:999px;background:#16a34a;color:#fff;font-size:11px;font-weight:900;text-decoration:none;">🟢 واتساب</a>' : '') +
    '<button type="button" onclick="window.tdOpenVisualSearch()" style="padding:7px 12px;border-radius:999px;background:#334155;color:#fff;font-size:11px;font-weight:900;border:0;cursor:pointer;">🖼️ صورة أخرى</button></div>');

  var pill = function (id, lbl, active) {
    return '<button type="button" data-ali-tier="' + id + '" style="flex-shrink:0;padding:4px 10px;border-radius:999px;border:1px solid ' + (active ? '#0f766e' : cardBorder) + ';background:' + (active ? '#0f766e' : boxBg) + ';color:' + (active ? '#fff' : titleCol) + ';font-size:11px;font-weight:800;cursor:pointer;">' + lbl + '</button>';
  };

  m.innerHTML =
    '<div style="position:relative;flex:0 0 38vh;background:#0b0f14;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;padding:calc(8px + env(safe-area-inset-top,0px)) 12px 6px;">' +
      '<div style="position:relative;display:inline-flex;max-width:100%;max-height:calc(38vh - 64px);overflow:hidden;border-radius:10px;">' +
        '<img src="' + st.previewUrl + '" alt="" style="max-width:100%;max-height:calc(38vh - 64px);object-fit:contain;display:block;" />' +
        '<div id="tdAliCropBox" class="td-ali-box" style="top:' + topPct + ';left:' + leftPct + ';width:' + wPct + ';height:' + hPct + ';"><span data-corner="tl" class="td-ali-c td-ali-tl"></span><span data-corner="tr" class="td-ali-c td-ali-tr"></span><span data-corner="bl" class="td-ali-c td-ali-bl"></span><span data-corner="br" class="td-ali-c td-ali-br"></span></div>' +
      '</div>' +
      '<div style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 4px 2px;">' +
        '<button type="button" onclick="document.getElementById(\'tdAliVsModal\').style.display=\'none\'" aria-label="إغلاق" style="width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.16);color:#fff;font-size:16px;font-weight:900;cursor:pointer;flex-shrink:0;">✕</button>' +
        '<div style="display:flex;align-items:center;gap:8px;overflow-x:auto;padding:2px;">' + regThumbs + '</div>' +
      '</div>' +
    '</div>' +
    '<div style="flex:1;min-height:0;display:flex;flex-direction:column;background:' + sheetBg + ';color:' + titleCol + ';border-radius:22px 22px 0 0;overflow:hidden;box-shadow:0 -8px 30px rgba(0,0,0,.3);">' +
      '<div style="padding:10px 14px 8px;border-bottom:1px solid ' + cardBorder + ';flex-shrink:0;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:7px;">' +
          '<div style="display:flex;gap:12px;font-size:12px;font-weight:900;">' +
            '<button type="button" data-ali-sort="best" style="background:none;border:0;padding:2px 0;cursor:pointer;color:' + (st.sort === 'best' ? '#e11d48' : titleCol) + ';">أفضل النتائج</button>' +
            '<button type="button" data-ali-sort="price_asc" style="background:none;border:0;padding:2px 0;cursor:pointer;color:' + (st.sort === 'price_asc' ? '#e11d48' : titleCol) + ';">الأقل سعراً ↑</button>' +
            '<button type="button" data-ali-sort="price_desc" style="background:none;border:0;padding:2px 0;cursor:pointer;color:' + (st.sort === 'price_desc' ? '#e11d48' : titleCol) + ';">الأعلى سعراً ↓</button>' +
          '</div>' +
          '<span style="font-size:10.5px;font-weight:800;color:#64748b;">' + list.length + ' نتيجة</span>' +
        '</div>' +
        '<div style="display:flex;gap:6px;overflow-x:auto;">' +
          pill('all', 'الكل (' + (st.allMatches || []).length + ')', st.tier === 'all') +
          (cEx ? pill('exact', '✨ مطابق تماماً (' + cEx + ')', st.tier === 'exact') : '') +
          (cCol ? pill('color', '🎨 نفس اللون (' + cCol + ')', st.tier === 'color') : '') +
          (cSty ? pill('style', '👕 نفس القصّة (' + cSty + ')', st.tier === 'style') : '') +
        '</div>' +
      '</div>' +
      '<div style="flex:1;overflow-y:auto;padding:10px 12px calc(22px + env(safe-area-inset-bottom,0px));">' + sheetBody + '</div>' +
    '</div>';

  m.querySelectorAll('[data-ali-sort]').forEach(function (b) {
    b.onclick = function () { _aliVsState.sort = b.getAttribute('data-ali-sort'); _renderAliResults(); };
  });
  m.querySelectorAll('[data-ali-tier]').forEach(function (b) {
    b.onclick = function () { _aliVsState.tier = b.getAttribute('data-ali-tier'); _renderAliResults(); };
  });
  var cropBox = d.getElementById('tdAliCropBox');
  if (cropBox && cropBox.parentElement) {
    var host = cropBox.parentElement;
    var drag = null;
    var getPt = function (e) { var t = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]) || e; return { x: t.clientX, y: t.clientY }; };
    var onStart = function (e) {
      if (_aliVsState.busy) return;
      e.preventDefault();
      var pt = getPt(e), hr = host.getBoundingClientRect();
      var cur = ((_aliVsState.regions[_aliVsState.activeReg] || {}).box_2d || [60, 60, 940, 940]).slice();
      var corner = e.target && e.target.getAttribute ? e.target.getAttribute('data-corner') : '';
      drag = { sx: pt.x, sy: pt.y, hr: hr, startBox: cur, curBox: cur.slice(), corner: corner };
    };
    var onMove = function (e) {
      if (!drag) return;
      e.preventDefault();
      var pt = getPt(e), dx = ((pt.x - drag.sx) / Math.max(1, drag.hr.width)) * 1000, dy = ((pt.y - drag.sy) / Math.max(1, drag.hr.height)) * 1000;
      var b = drag.startBox.slice(), bh = b[2] - b[0], bw = b[3] - b[1];
      if (!drag.corner) {
        b[0] = Math.max(0, Math.min(1000 - bh, b[0] + dy)); b[2] = b[0] + bh;
        b[1] = Math.max(0, Math.min(1000 - bw, b[1] + dx)); b[3] = b[1] + bw;
      } else {
        if (drag.corner.indexOf('t') >= 0) b[0] = Math.max(0, Math.min(b[2] - 120, b[0] + dy));
        if (drag.corner.indexOf('b') >= 0) b[2] = Math.min(1000, Math.max(b[0] + 120, b[2] + dy));
        if (drag.corner.indexOf('l') >= 0) b[1] = Math.max(0, Math.min(b[3] - 120, b[1] + dx));
        if (drag.corner.indexOf('r') >= 0) b[3] = Math.min(1000, Math.max(b[1] + 120, b[3] + dx));
      }
      drag.curBox = b.map(Math.round);
      cropBox.style.top = (drag.curBox[0] / 10).toFixed(2) + '%';
      cropBox.style.left = (drag.curBox[1] / 10).toFixed(2) + '%';
      cropBox.style.height = ((drag.curBox[2] - drag.curBox[0]) / 10).toFixed(2) + '%';
      cropBox.style.width = ((drag.curBox[3] - drag.curBox[1]) / 10).toFixed(2) + '%';
    };
    var onEnd = async function () {
      if (!drag) return;
      var finalBox = drag.curBox;
      drag = null;
      if (!_aliVsState.regions[_aliVsState.activeReg]) _aliVsState.regions[0] = { label: 'مخصص', box_2d: finalBox };
      _aliVsState.regions[_aliVsState.activeReg].box_2d = finalBox;
      if (_aliVsState.origImg) _aliVsState.regions[_aliVsState.activeReg].thumbUrl = _aliCropDataUrl(_aliVsState.origImg, finalBox).url;
      _aliVsState.busy = true; _renderAliResults();
      try {
        var cropped = _aliVsState.origImg ? _aliCropDataUrl(_aliVsState.origImg, finalBox) : { b64: '' };
        if (cropped.b64 && window._runAliVisualQuery) {
          var resData = await window._runAliVisualQuery(cropped.b64, 'image/jpeg');
          _aliVsState.allMatches = resData.matchedItems; _aliVsState.summary = resData.summary; _aliVsState.stylistNote = resData.stylistNote; _aliVsState.tier = 'all';
        }
      } catch (_) {}
      _aliVsState.busy = false; _renderAliResults();
    };
    cropBox.addEventListener('touchstart', onStart, { passive: false });
    cropBox.addEventListener('touchmove', onMove, { passive: false });
    cropBox.addEventListener('touchend', onEnd);
    cropBox.addEventListener('mousedown', onStart);
    d.addEventListener('mousemove', onMove);
    d.addEventListener('mouseup', onEnd);
  }
  m.querySelectorAll('[data-ali-reg]').forEach(function (b) {
    b.onclick = async function () {
      var idx = parseInt(b.getAttribute('data-ali-reg'), 10);
      if (_aliVsState.busy || idx === _aliVsState.activeReg) return;
      _aliVsState.activeReg = idx;
      _aliVsState.busy = true;
      _renderAliResults();
      try {
        var rg = _aliVsState.regions[idx];
        var cropped = _aliVsState.origImg && rg ? _aliCropDataUrl(_aliVsState.origImg, rg.box_2d) : { b64: '' };
        if (cropped.b64 && window._runAliVisualQuery) {
          var resData = await window._runAliVisualQuery(cropped.b64, 'image/jpeg');
          _aliVsState.allMatches = resData.matchedItems;
          _aliVsState.summary = resData.summary;
          _aliVsState.stylistNote = resData.stylistNote;
          _aliVsState.tier = 'all';
        }
      } catch (_) {}
      _aliVsState.busy = false;
      _renderAliResults();
    };
  });
}

function showVisualResultsModal(previewUrl, summary, stylistNote, detectedItems, tags, matchedItems, regions, origImg) {
  _aliVsState.previewUrl = previewUrl || _aliVsState.previewUrl;
  _aliVsState.summary = summary || '';
  _aliVsState.stylistNote = stylistNote || '';
  _aliVsState.detectedItems = detectedItems || [];
  _aliVsState.tags = tags || [];
  _aliVsState.allMatches = matchedItems || [];
  _aliVsState.sort = 'best';
  _aliVsState.tier = 'all';
  _aliVsState.busy = false;
  if (previewUrl) _aliVsState.failed = false;
  if (origImg) _aliVsState.origImg = origImg;
  if (Array.isArray(regions) && regions.length) {
    _aliVsState.regions = regions.map(function (rg) {
      var cr = origImg ? _aliCropDataUrl(origImg, rg.box_2d) : { url: previewUrl };
      return { label: rg.label || 'قطعة', box_2d: rg.box_2d, thumbUrl: cr.url || previewUrl };
    });
    _aliVsState.activeReg = 0;
  } else if (!_aliVsState.regions.length) {
    _aliVsState.regions = [{ label: 'كامل الصورة', box_2d: [50, 50, 950, 950], thumbUrl: previewUrl }];
    _aliVsState.activeReg = 0;
  }
  _renderAliResults();
}
function startOrderWatcher(){setInterval((async function(){try{var raw=localStorage.getItem("td_my_orders_v1");if(!raw)return;var orders=JSON.parse(raw);if(!Array.isArray(orders)||!orders.length)return;for(var changed=!1,i=0;i<Math.min(orders.length,5);i++){var o=orders[i];if(o&&o.id){var r=await fetch(DB_URL+"/orders/"+encodeURIComponent(o.id)+"/status.json");if(r.ok){var st=await r.json();if(st&&"string"==typeof st&&st!==o.status&&(o.status=st,changed=!0,"function"==typeof window.showToast)){var lbl="confirmed"===st?"تم تأكيد طلبك ✅":"shipped"===st?"طلبك بالطريق إليك 🚚":"تحديث على طلبك: "+st;window.showToast(lbl)}}}}changed&&localStorage.setItem("td_my_orders_v1",JSON.stringify(orders))}catch(_){}}),6e4)}function setupCheckoutAutofill(){var KEY="td_last_customer_v1";d.addEventListener("submit",(function(){try{var name=(d.getElementById("custName")||{}).value||"",phone=(d.getElementById("custPhone")||{}).value||"",gov=(d.getElementById("custGov")||{}).value||"",addr=(d.getElementById("custAddress")||{}).value||"";name&&phone&&localStorage.setItem(KEY,JSON.stringify({name:name,phone:phone,gov:gov,addr:addr}))}catch(_){}}),!0);var fill=function(){try{var c=JSON.parse(localStorage.getItem(KEY)||"null");if(!c)return;var n=d.getElementById("custName"),p=d.getElementById("custPhone"),g=d.getElementById("custGov"),a=d.getElementById("custAddress");n&&!n.value&&c.name&&(n.value=c.name),p&&!p.value&&c.phone&&(p.value=c.phone),g&&!g.value&&c.gov&&(g.value=c.gov),a&&!a.value&&c.addr&&(a.value=c.addr)}catch(_){}};"loading"===d.readyState?d.addEventListener("DOMContentLoaded",fill):setTimeout(fill,800)}window._tdAskTrendFromVisual=function(text){var m=d.getElementById("tdVisualSearchModal");m&&(m.style.display="none"),"function"==typeof window.openAiAssistModal&&window.openAiAssistModal(),setTimeout((function(){"function"==typeof window.askAiAssistant&&window.askAiAssistant("ابحث لي أو اقترح عليّ خيارات وتنسيقات لـ: "+text)}),220)},window._runAliVisualQuery = async function (b64, mime) {
  var st = window.state || {}, prods = Array.isArray(st.products) ? st.products : [];
  var catList = prods.filter(function (p) { return p && !1 !== p.inStock; }).slice(0, 250).map(function (p) {
    return { id: p.id, n: p.name, c: p.category, s: p.subCategory || '', col: Array.isArray(p.colors) ? p.colors.join(',') : (p.colors || '') };
  });
  var res = await (async function () {
    for (var a = 0; a < 2; a++) {
      var ac = 'undefined' != typeof AbortController ? new AbortController() : null, tm = ac ? setTimeout(function () { ac.abort(); }, 35000) : null;
      try {
        var r = await fetch('https://trendab-ai.trendab-store.workers.dev', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ visualSearch: !0, imageBase64: b64, imageMime: mime || 'image/jpeg', catalog: catList }),
          signal: ac ? ac.signal : void 0
        });
        if (r.status < 500 || 1 === a) return r;
      } catch (e) { throw e; } finally { tm && clearTimeout(tm); }
      await new Promise(function (ok) { setTimeout(ok, 600); });
    }
  })();
  var data = await res.json().catch(function () { return {}; }), matchedItems = [];
  if (Array.isArray(data.matches)) {
    data.matches.forEach(function (m) {
      var p = prods.find(function (x) { return String(x.id) === String(m.id); });
      if (p) matchedItems.push({ p: p, tier: ['exact', 'color', 'style', 'close'].indexOf(m.tier) >= 0 ? m.tier : 'close' });
    });
  } else if (Array.isArray(data.productIds)) {
    data.productIds.forEach(function (id) {
      var p = prods.find(function (x) { return String(x.id) === String(id); });
      if (p) matchedItems.push({ p: p, tier: 'close' });
    });
  }
  var summary = String(data.summary || data.reply || 'تم تحليل الصورة.'), stylistNote = String(data.stylistNote || ''), detectedItems = Array.isArray(data.detectedItems) ? data.detectedItems : [], tags = Array.isArray(data.tags) ? data.tags : [], kws = Array.isArray(data.searchKeywords) ? data.searchKeywords : [], regions = Array.isArray(data.regions) ? data.regions : [];
  if (matchedItems.length < 4) {
    var seenIds = {};
    matchedItems.forEach(function (x) { seenIds[String(x.p.id)] = 1; });
    var tokens = [].concat(kws, detectedItems, tags).map(function (t) { return 'function' == typeof window.tdNormAr ? window.tdNormAr(t) : String(t || '').toLowerCase(); }).join(' ').split(/\s+/).filter(function (w) { return w.length >= 2; });
    if (tokens.length) {
      var scored = prods.filter(function (p) { return p && !1 !== p.inStock && !seenIds[String(p.id)]; }).map(function (p) {
        var hay = 'function' == typeof window.tdNormAr ? window.tdNormAr([p.name, p.category, p.subCategory, p.desc, p.colors].join(' ')) : [p.name, p.category, p.subCategory, p.desc, p.colors].join(' ').toLowerCase(), sc = 0;
        tokens.forEach(function (tk) { -1 !== hay.indexOf(tk) && (sc += 1); });
        return { p: p, sc: sc };
      }).filter(function (x) { return x.sc >= (matchedItems.length ? 2 : 1); }).sort(function (a, b) { return b.sc - a.sc; }).slice(0, 8 - matchedItems.length);
      scored.forEach(function (x) { matchedItems.push({ p: x.p, tier: 'close' }); });
    }
  }
  return { summary: summary, stylistNote: stylistNote, detectedItems: detectedItems, tags: tags, matchedItems: matchedItems, regions: regions };
};

window.tdOpenVisualSearch = function () {
  var inp = d.getElementById('tdVisualFileInp');
  if (!inp) {
    inp = d.createElement('input');
    inp.id = 'tdVisualFileInp';
    inp.type = 'file';
    inp.accept = 'image/*';
    inp.style.display = 'none';
    d.body.appendChild(inp);
    inp.onchange = async function () {
      var f = inp.files && inp.files[0];
      inp.value = '';
      if (!f) return;
      try {
        var resized = await new Promise(function (resolve, reject) {
          var fr = new FileReader();
          fr.onerror = reject;
          fr.onload = function () {
            var img = new Image();
            img.onerror = reject;
            img.onload = function () {
              var w = img.width, h = img.height, sc = Math.min(1, 384 / Math.max(w, h));
              var cw = Math.max(1, Math.round(w * sc)), ch = Math.max(1, Math.round(h * sc));
              var c = d.createElement('canvas'); c.width = cw; c.height = ch;
              c.getContext('2d').drawImage(img, 0, 0, cw, ch);
              var dataUrl = c.toDataURL('image/jpeg', 0.68);
              resolve({ b64: dataUrl.split(',')[1] || '', mime: 'image/jpeg', preview: dataUrl, img: img });
            };
            img.src = fr.result;
          };
          fr.readAsDataURL(f);
        });
        _aliVsState.regions = [];
        showScanningModal(resized.preview, 'جاري البحث في كتالوج TrendAB الآن...');
        var resData = await window._runAliVisualQuery(resized.b64, resized.mime);
        showVisualResultsModal(resized.preview, resData.summary, resData.stylistNote, resData.detectedItems, resData.tags, resData.matchedItems, resData.regions, resized.img);
      } catch (e) {
        _aliVsState.failed = true; showVisualResultsModal('', 'تعذّر تحليل الصورة الآن — تأكد من اتصال الإنترنت وحاول مرة أخرى.', '', [], [], [], [], null);
      }
    };
  }
  inp.click();
},window.tdCopyProductLink=function(id){try{var u=location.origin+"/?p="+encodeURIComponent(id);if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u);else{var ta=d.createElement("textarea");ta.value=u,d.body.appendChild(ta),ta.select(),d.execCommand("copy"),ta.remove()}"function"==typeof window.showToast&&window.showToast("تم نسخ رابط المنتج 🔗")}catch(_){}},"loading"===d.readyState?d.addEventListener("DOMContentLoaded",(function(){startOrderWatcher(),setupCheckoutAutofill()})):(startOrderWatcher(),setupCheckoutAutofill())}(),function(){"use strict";var d=document,REC_KEY="td_v193_recent_ids";function esc(s){return"function"==typeof window.__esc?window.__esc(s):String(null==s?"":s).replace(/[&<>"']/g,(function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]}))}function normAr(s){return"function"==typeof window.tdNormAr?window.tdNormAr(s):String(s||"").toLowerCase().replace(/[\u064B-\u065F\u0670]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").trim()}function allProducts(){return window.state&&Array.isArray(window.state.products)?window.state.products.filter(Boolean):[]}function findProduct(id){return allProducts().find((function(p){return String(p.id)===String(id)}))}function imgOf(p){return p&&(p.image||Array.isArray(p.images)&&p.images[0])||""}function priceOf(p){var raw=Number(p&&p.priceUsd||0)*(1-Number(p&&p.discount||0)/100);try{return"function"==typeof window.getDisplayPrice?window.getDisplayPrice(raw).primary:"function"==typeof window.formatPrice?window.formatPrice(raw):"$"+raw.toFixed(2)}catch(_){return"$"+raw.toFixed(2)}}function getRecIds(){try{var a=JSON.parse(localStorage.getItem(REC_KEY)||"[]");return Array.isArray(a)?a.map(String):[]}catch(_){return[]}}function renderRecommended(){var all=allProducts();if(all.length){var recent=d.getElementById("tdRecentSection")||d.getElementById("productGrid");if(recent&&recent.parentNode){var wrap=d.getElementById("tdV203RecommendedWrap");wrap||((wrap=d.createElement("section")).id="tdV203RecommendedWrap",wrap.className="td-v203-rec-wrap",wrap.hidden=!0,wrap.innerHTML='<div class="td-v203-rec-head"><b>مقترح لك حسب مشاهداتك</b><small>اختيارات مشابهة لذوقك</small></div><div id="tdV203RecommendedRail" class="td-v203-rec-rail"></div>',recent.insertAdjacentElement("beforebegin",wrap),wrap.addEventListener("click",(function(ev){var btn=ev.target.closest("[data-td-rec-id]");btn&&"function"==typeof window.openProductModal&&window.openProductModal(btn.getAttribute("data-td-rec-id"))})));var seed=getRecIds().map(findProduct).filter(Boolean)[0];if(seed){var ranked=all.filter((function(p){return String(p.id)!==String(seed.id)&&!1!==p.inStock})).map((function(p){var s=0;return seed.category&&p.category===seed.category&&(s+=5),seed.subCategory&&p.subCategory===seed.subCategory&&(s+=4),!seed.brand&&!seed.brandAr||p.brand!==seed.brand&&p.brandAr!==seed.brandAr||(s+=3),Math.abs(Number(seed.priceUsd||0)-Number(p.priceUsd||0))<=Math.max(8,.35*Number(seed.priceUsd||0))&&(s+=2),{p:p,s:s}})).filter((function(x){return x.s>0})).sort((function(a,b){return b.s-a.s})).slice(0,8);if(ranked.length){var rail=d.getElementById("tdV203RecommendedRail");rail&&function(h){rail.__tdH!==h&&(rail.__tdH=h,rail.innerHTML=h)}(ranked.map((function(x){var p=x.p,img=imgOf(p);return'<button type="button" class="td-v203-rec-card" data-td-rec-id="'+esc(p.id)+'">'+(img?'<img src="'+esc(img)+'" alt="'+esc(p.name||"")+'" loading="lazy">':"")+"<b>"+esc(p.name||"")+"</b><span>"+esc(priceOf(p))+"</span></button>"})).join("")),wrap.hidden=!1}else wrap.hidden=!0}else wrap.hidden=!0}}}function hookModal(){if("function"==typeof window.openProductModal&&!window.openProductModal.__tdV203Hooked){var orig=window.openProductModal;window.openProductModal=function(id){var key=id&&"object"==typeof id?id.id:id;return key&&function(id){if(id){var key=String(id),a=getRecIds().filter((function(x){return x!==key}));a.unshift(key);try{localStorage.setItem(REC_KEY,JSON.stringify(a.slice(0,10)))}catch(_){}renderRecommended()}}(key),orig.apply(this,arguments)},window.openProductModal.__tdV203Hooked=!0}}function boot(){!function(){var input=d.getElementById("searchInput");if(input&&!d.getElementById("tdV200SearchSuggestions")){var host=input.closest(".relative")||input.parentElement;if(host){host.classList.add("td-v200-search-host");var panel=d.createElement("div");panel.id="tdV200SearchSuggestions",panel.className="td-v200-search-suggestions",panel.hidden=!0,panel.setAttribute("role","listbox"),host.appendChild(panel),input.addEventListener("input",draw),input.addEventListener("focus",(function(){(input.value||"").trim().length>=2&&draw()})),input.addEventListener("keydown",(function(ev){"Escape"===ev.key&&hide()})),d.addEventListener("click",(function(ev){var item=ev.target.closest("[data-td-suggest]");if(item){var id=item.getAttribute("data-td-suggest");return hide(),void("function"==typeof window.openProductModal&&window.openProductModal(id))}host.contains(ev.target)||hide()}))}}function hide(){panel.hidden=!0}function draw(){var q=normAr(input.value||"");if(q.length<2)hide();else{var matches=allProducts().filter((function(p){return normAr([p.name,p.nameAr,p.nameEn,p.brand,p.brandAr,p.category,p.subCategory,p.desc,p.description].join(" ")).indexOf(q)>=0})).slice(0,6);matches.length?(panel.innerHTML='<div class="td-v200-suggest-title">نتائج سريعة</div>'+matches.map((function(p){var img=imgOf(p);return'<button type="button" role="option" class="td-v200-suggest-item" data-td-suggest="'+esc(p.id)+'">'+(img?'<img src="'+esc(img)+'" alt="" loading="lazy">':'<span class="td-v200-suggest-placeholder">✦</span>')+"<span><b>"+esc(p.name||"")+"</b><small>"+esc(p.category||"")+" · <i>"+esc(priceOf(p))+"</i></small></span></button>"})).join(""),panel.hidden=!1):hide()}}}(),hookModal(),renderRecommended()}"loading"===d.readyState?d.addEventListener("DOMContentLoaded",boot,{once:!0}):boot();var tries=0,t=setInterval((function(){boot(),++tries>=20&&clearInterval(t)}),600)}();

;(function(){
  var origShare = window._shareActiveProduct;
  window._shareActiveProduct = async function() {
    var p = null;
    try {
      if (window.selectedModalProduct) p = window.selectedModalProduct;
      if (!p && window.state && Array.isArray(window.state.products)) {
        var pid = new URLSearchParams(location.search).get('p') || new URLSearchParams(location.search).get('product');
        if (pid) p = window.state.products.find(function(x){ return String(x.id) === String(pid); });
      }
    } catch(_) {}
    if (!p && typeof origShare === 'function') return origShare.apply(this, arguments);
    if (!p) return;
    var imgs = [];
    if (Array.isArray(p.images)) p.images.forEach(function(u){ if (u && imgs.indexOf(u) === -1) imgs.push(u); });
    if (p.image && imgs.indexOf(p.image) === -1) imgs.unshift(p.image);
    imgs = imgs.slice(0, 6);
    var prodUrl = 'https://trendab.web.app/?product=' + encodeURIComponent(p.id);
    var rawDesc = String(p.desc || p.description || '').replace(/\s+/g, ' ').trim();
    var shortDesc = rawDesc ? (rawDesc.slice(0, 115) + (rawDesc.length > 115 ? '…' : '')) : '';
    var sizes = Array.isArray(p.sizes) && p.sizes.length ? p.sizes.join(' · ') : '';
    var colors = Array.isArray(p.colors) && p.colors.length ? p.colors.join(' · ') : '';
    var lines = ['✨ ' + p.name, '🔗 السعر والطلب المباشر في أول تعليق 👇'];
    if (sizes) lines.push('📏 المقاسات: ' + sizes);
    if (colors) lines.push('🎨 الألوان: ' + colors);
    if (shortDesc) lines.push('💎 ' + shortDesc);
    var postTxt = lines.join('\n');
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(prodUrl);
      if (typeof showToast === 'function') showToast('🔗 تم نسخ رابط المنتج — الصقه في أول تعليق بعد النشر');
    } catch(_) {}
    if (window.TrendABAndroid && typeof window.TrendABAndroid.shareMultipleImages === 'function' && imgs.length) {
      window.TrendABAndroid.shareMultipleImages(p.name || 'TrendAB', postTxt, JSON.stringify(imgs));
      return;
    }
    if (navigator.share && navigator.canShare && imgs.length) {
      try {
        var files = [];
        for (var i = 0; i < Math.min(imgs.length, 4); i++) {
          var ac = typeof AbortController !== 'undefined' ? new AbortController() : null;
          var tm = ac ? setTimeout(function(){ ac.abort(); }, 3000) : null;
          var res = await fetch(imgs[i], ac ? { signal: ac.signal } : undefined).catch(function(){ return null; });
          if (tm) clearTimeout(tm);
          if (res && res.ok) {
            var blob = await res.blob();
            var ext = /png/i.test(blob.type) ? 'png' : (/webp/i.test(blob.type) ? 'webp' : 'jpg');
            files.push(new File([blob], 'TrendAB-' + p.id + '-' + (i+1) + '.' + ext, { type: blob.type || 'image/jpeg' }));
          }
        }
        if (files.length && navigator.canShare({ files: files })) {
          await navigator.share({ title: p.name, text: postTxt, files: files });
          return;
        }
      } catch(_) {}
    }
    if (navigator.share) {
      try { await navigator.share({ title: p.name, text: postTxt }); return; } catch(_) {}
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(postTxt + '\n' + prodUrl);
      if (typeof showToast === 'function') showToast('✓ تم نسخ النص والرابط للمشاركة');
    } catch(_) {}
  };
})();

;(function(){
  // v217: Hybrid Visual Candidate Pre-Ranker (checks p.image + p.images[]) + Smart Screenshot Cropper
  window.__tdPickVisualCandidates = async function(previewDataUrl, prods) {
    try {
      var img = new Image();
      await new Promise(function(res, rej){ img.onload = res; img.onerror = rej; img.src = previewDataUrl; });
      // Auto-crop screenshot UI bars if tall phone screenshot
      var w = img.width, h = img.height, isShot = h > 1.38 * w;
      var sx = isShot ? Math.round(w * 0.04) : 0, sy = isShot ? Math.round(h * 0.14) : 0;
      var sw = isShot ? Math.round(w * 0.92) : w, sh = isShot ? Math.round(h * 0.68) : h;
      var c = document.createElement('canvas'); c.width = 36; c.height = 36;
      var ctx = c.getContext('2d'); ctx.drawImage(img, sx, sy, sw, sh, 0, 0, 36, 36);
      var qData = ctx.getImageData(0, 0, 36, 36).data;
      function histOf(d) {
        var hst = new Array(24).fill(0), tot = 0;
        for (var i = 0; i < d.length; i += 4) {
          var r = d[i], g = d[i+1], b = d[i+2];
          if ((r>242&&g>242&&b>242)||(r<14&&g<14&&b<14)) continue;
          tot++;
          var mx = Math.max(r,g,b), mn = Math.min(r,g,b), df = mx - mn;
          if (df < 18) hst[18 + Math.min(5, Math.floor(((r+g+b)/3)/43))]++;
          else {
            var hue = mx===r ? ((g-b)/df)%6 : (mx===g ? (b-r)/df+2 : (r-g)/df+4);
            hue = (hue * 60 + 360) % 360;
            hst[Math.min(17, Math.floor(hue / 20))]++;
          }
        }
        if (tot > 0) for (var k=0;k<24;k++) hst[k] /= tot;
        return hst;
      }
      // استخراج 3 بصمات (الكامل + المنتصف + النصف الداخلي) لالتقاط القطعة حتى داخل لقطات الشاشة والكولاج
      var qH1 = histOf(qData);
      var c2 = document.createElement('canvas'); c2.width = 36; c2.height = 36;
      c2.getContext('2d').drawImage(img, sx + sw * 0.22, sy + sh * 0.18, sw * 0.56, sh * 0.64, 0, 0, 36, 36);
      var qH2 = histOf(c2.getContext('2d').getImageData(0, 0, 36, 36).data);
      var c3 = document.createElement('canvas'); c3.width = 36; c3.height = 36;
      c3.getContext('2d').drawImage(img, sx + sw * 0.05, sy + sh * 0.22, sw * 0.44, sh * 0.56, 0, 0, 36, 36);
      var qH3 = histOf(c3.getContext('2d').getImageData(0, 0, 36, 36).data);
      function minDist(h2) {
        var d1 = 0, d2 = 0, d3 = 0;
        for (var k = 0; k < 24; k++) {
          d1 += Math.abs(qH1[k] - h2[k]);
          d2 += Math.abs(qH2[k] - h2[k]);
          d3 += Math.abs(qH3[k] - h2[k]);
        }
        return Math.min(d1, d2, d3);
      }
      var cache = window.__tdV217HistCache = window.__tdV217HistCache || {};
      var urlsToCheck = [];
      prods.filter(function(p){ return p && p.inStock !== false; }).slice(0, 200).forEach(function(p){
        var imgs = [];
        if (p.image) imgs.push(p.image);
        if (Array.isArray(p.images)) p.images.forEach(function(u){ if (u && imgs.indexOf(u) === -1) imgs.push(u); });
        imgs.slice(0, 4).forEach(function(u){ urlsToCheck.push({ p: p, url: u }); });
      });
      var results = new Array(urlsToCheck.length);
      var idx = 0, active = 0;
      await new Promise(function(done){
        if (!urlsToCheck.length) return done();
        function next() {
          if (idx >= urlsToCheck.length && active === 0) return done();
          while (active < 8 && idx < urlsToCheck.length) {
            (function(i){
              active++;
              var item = urlsToCheck[i], u = item.url;
              if (cache[u]) {
                var dist = minDist(cache[u]);
                results[i] = { p: item.p, url: u, dist: dist };
                active--; next(); return;
              }
              var im = new Image(); im.crossOrigin = 'anonymous';
              var tmr = setTimeout(function(){ im.onload = im.onerror = null; results[i] = { p: item.p, url: u, dist: 9 }; active--; next(); }, 1200);
              im.onload = function(){
                clearTimeout(tmr);
                try {
                  var cv = document.createElement('canvas'); cv.width = 36; cv.height = 36;
                  cv.getContext('2d').drawImage(im, 0, 0, 36, 36);
                  var h2 = histOf(cv.getContext('2d').getImageData(0,0,36,36).data);
                  cache[u] = h2;
                  var dist = minDist(h2);
                  results[i] = { p: item.p, url: u, dist: dist };
                } catch(_) { results[i] = { p: item.p, url: u, dist: 9 }; }
                active--; next();
              };
              im.onerror = function(){ clearTimeout(tmr); results[i] = { p: item.p, url: u, dist: 9 }; active--; next(); };
              im.src = u.indexOf('/image/upload/') >= 0 ? u.replace('/image/upload/', '/image/upload/w_64,h_64,c_fill,f_jpg/') : u;
            })(idx++);
          }
        }
        next();
      });
      var bestByProd = {};
      results.filter(Boolean).forEach(function(r){
        var id = String(r.p.id);
        if (!bestByProd[id] || r.dist < bestByProd[id].dist) bestByProd[id] = r;
      });
      return Object.values(bestByProd).sort(function(a,b){ return a.dist - b.dist; }).slice(0, 10).map(function(r){
        return { id: r.p.id, name: r.p.name, imageUrl: r.url };
      });
    } catch(_) { return []; }
  };

  // v220: Attach product imageUrl to catalog for ultra-fast Stage 2 visual comparison on Cloudflare (0ms phone overhead)
  var _origFetch = window.fetch;
  if (typeof _origFetch === 'function' && !window.__tdV217FetchHook) {
    window.__tdV217FetchHook = true;
    window.fetch = async function(u, opts) {
      try {
        if (String(u).indexOf('trendab-ai.trendab-store.workers.dev') >= 0 && opts && typeof opts.body === 'string') {
          var body = JSON.parse(opts.body);
          if (body && body.visualSearch === true && Array.isArray(body.catalog)) {
            var prods = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];
            var imgById = {};
            for (var pi = 0; pi < prods.length; pi++) {
              if (prods[pi] && prods[pi].id && prods[pi].image) imgById[String(prods[pi].id)] = prods[pi].image;
            }

            opts = Object.assign({}, opts, { body: JSON.stringify(body) });
          }
        }
      } catch(_) {}
      return _origFetch.call(this, u, opts);
    };
  }
})();
