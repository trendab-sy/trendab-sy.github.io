'use strict';
/* TrendAB v859 — محرك نظيف: حالة واحدة، راوتر hash + روابط /p/ و/c/، صفحات مستقلة.
   صفر مراقبين ومؤقتات دائمة وإعادة تحميل ذاتية. */
const VER='859';
const LEGAL=Object.freeze({version:'2026-12-29-v859',termsUrl:'https://trendab.web.app/terms.html',privacyUrl:'https://trendab.web.app/privacy.html',returnPolicy:'لا يوجد إرجاع أو استبدال لتغيير الرغبة بعد تثبيت الطلب، ولا يوجد إرجاع أو استبدال أو كفالة للمنتجات العالمية وطلبات الاستيراد بعد تثبيت الشراء. إن وصلت قطعة محلية خاطئة كليًا أو متضررة عن المتفق عليه، تواصل معنا خلال 24 ساعة من الاستلام مع صورة واضحة لمعالجة الخطأ.',assistantPrivacy:'توجد داخل المتجر دردشة مع مساعد ذكي «تريند» مخصص فقط لمساعدتك في منتجات TrendAB وسياساته وبحدود المتجر، ولا تُحفظ بياناتك من هذه الدردشة ولا تُباع ولا تُستخدم للإعلانات.',invoiceFooter:"لا يوجد إرجاع أو استبدال لتغيير الرغبة بعد تثبيت الطلب، ولا يوجد إرجاع أو استبدال أو كفالة للمنتجات العالمية وطلبات الاستيراد بعد تثبيت الشراء. إن وصلت قطعة محلية خاطئة كليًا أو متضررة عن المتفق عليه، تواصل معنا خلال 24 ساعة من الاستلام مع صورة واضحة لمعالجة الخطأ.\nالشروط والأحكام: https://trendab.web.app/terms.html\nسياسة الخصوصية: https://trendab.web.app/privacy.html"});
const RTDB='https://bushra-online-4f2d7-default-rtdb.firebaseio.com';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const fmt=n=>Math.round(n).toLocaleString('en-US');
/* مدى رقمي بترتيب فيزيائي: الأول يمينًا دائمًا (يُقرأ 3 ثم 5 من اليمين) */
const rangeHtml=(a,b)=>`<span class="range" role="img" aria-label="${a} إلى ${b}"><span>${a}</span><span aria-hidden="true">–</span><span>${b}</span></span>`;
const safeUrl=u=>{const s=String(u||'').trim();if(!/^https:\/\//i.test(s))return'';
 try{return new URL(s).href}catch(e){return''}};
const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
async function fetchJson(url,opts={},timeout=8000){
 const ctl=new AbortController();const timer=setTimeout(()=>ctl.abort(),timeout);
 try{const res=await fetch(url,{...opts,signal:ctl.signal});
  const data=await res.json().catch(()=>null);
  if(!res.ok||(data&&data.error))throw new Error(
   (data&&typeof data.error==='string'&&data.error)||
   (data&&data.error&&data.error.message)||('HTTP '+res.status));
  return data}finally{clearTimeout(timer)}}

/* مفاتيح قديمة حرفيًا لحفظ سلة/مفضلة/حساب الزبائن عند التحديث بلا مسح */
const K={cart:'bushra_cart_v1',wish:'bushra_wishlist_v1',orders:'td_my_orders_v1',
 profile:'bushra_cust_profile_v1',theme:'trendab_theme_v1',cartEdited:'td_cart_edited_at',
 cartCleared:'td_cart_cleared_at',gov:'td_gov_v1',appDismissed:'td_app_card_dismissed_v1',
 draft:'td_checkout_draft_v1',user:'td_google_user',auth:'trendab_auth_v1',myRev:'td_my_rev_ids_v1'};

const CATS=[
 {key:'all',label:'الكل',heart:true},{key:'women',label:'نسائي',cat:'نسائي',img:'/img/cat-women.webp'},
 {key:'men',label:'رجالي',cat:'رجالي',img:'/img/cat-men.webp'},{key:'kids',label:'أطفال',cat:'أطفال',img:'/img/cat-kids.webp'},
 {key:'acc',label:'إكسسوارات',cat:'إكسسوارات',img:'/img/cat-acc.webp'},
 {key:'watches',label:'ساعات وإلكترونيات',cat:'ساعات وإلكترونيات',img:'/img/cat-watches.webp'},
 {key:'new',label:'وصل حديثًا'},{key:'deals',label:'التخفيضات',deals:true},
 {key:'local',label:'محلي سريع',bolt:true},{key:'global',label:'عالمي'}];
const GOVS=['حلب','دمشق','حمص','حماة','اللاذقية','طرطوس','إدلب','درعا','ريف دمشق','السويداء','دير الزور','الرقة','الحسكة','القنيطرة'];
const COLOR_HEX={'أسود':'#17191a','أبيض':'#ffffff','بيج':'#d8c3a5','أحمر':'#c81e3a','أزرق':'#2563eb','أخضر':'#15803d',
 'وردي':'#f2a7bb','رمادي':'#9aa3a9','بني':'#7c4a2d','ذهبي':'#c9a227','فضي':'#c7ccd1','كحلي':'#1e2a4a','خمري':'#6d1220',
 'موكا':'#8a6a52','جملي':'#c19a6b','تركوازي':'#14b8a6','موف':'#a78bca','زيتي':'#5b6236','أصفر':'#eab308','برتقالي':'#ea7a28'};

const state={
 route:{name:'home'},products:[],byId:new Map(),config:{},version:null,loaded:false,loadError:false,
 cart:migrateCart(lsGet(K.cart,[])),
 wish:new Set(Array.isArray(lsGet(K.wish,[]))?lsGet(K.wish,[]):[]),
 orders:Array.isArray(lsGet(K.orders,[]))?lsGet(K.orders,[]):[],
 profile:(()=>{const v=lsGet(K.profile,{});return v&&typeof v==='object'&&!Array.isArray(v)?v:{}})(),
 user:(()=>{const v=lsGet(K.user,null);return v&&typeof v==='object'?v:null})(),
 gov:typeof lsGet(K.gov,'حلب')==='string'?lsGet(K.gov,'حلب'):'حلب',
 sort:'best',sub:'',query:'',scrollPos:new Map(),overlay:null,
 prod:{id:null,color:'',size:'',qty:1,img:0,tab:'product',reviews:null},
 draft:Object.assign({name:'',phone:'',gov:'',address:'',notes:'',coupon:'',consent:false,method:'direct',shamRef:'',intl:false},lsGet(K.draft,{})),
 couponApplied:null,tsToken:'',tsState:'idle',tsWidgetId:null,placing:false,more:{},pendingOrderId:null,lastRouteKey:null,
 partial:false,missingCount:0,navDepth:0,userMoved:false,aiMsgs:[],aiBusy:false,aiFallback:'',chatMsgs:[],chatBusy:false,chatStatus:'',notifs:lsGet('bushra_notifs_v1',[]),notifUnread:0,visual:{url:'',results:null,sim:{},busy:false,progress:'',pct:0,seq:0},globalStore:'shein',catsOpen:'',heavyIdxs:[],heavyLoading:false};

function migrateCart(items){ /* ترحيل صيغة قديمة size:"مقاس • لون" */
 if(!Array.isArray(items))return[];
 return items.filter(i=>i&&(i.id||i.productId)).map(i=>{
  let size=typeof i.size==='string'?i.size:String(i.size||''),color=typeof i.color==='string'?i.color:String(i.color||'');
  if(size.includes('•')){const[a,b]=size.split('•').map(s=>s.trim());size=a;if(!color)color=b}
  return{id:i.id||i.productId,name:i.name||'',image:(typeof i.image==='string'&&!i.image.startsWith('data:'))?i.image:'',size,color,
   qty:Math.min(20,Math.max(1,+i.qty||1)),selected:i.selected!==false,priceSyp:+i.priceSyp||0,origin:i.origin||''}})}
function saveCart(){lsSet(K.cart,state.cart);lsSet(K.cartEdited,Date.now());
 if(!state.cart.length)lsSet(K.cartCleared,Date.now())}
function saveWish(){lsSet(K.wish,[...state.wish])}

/* ---------- تسعير: SYP ثابت، SAR (مصدر+7.5)×41+ربح، USD بصرف محلي/عالمي ---------- */
const cfg=()=>state.config||{};
const rateGlobal=()=>+cfg().exchangeRate||156, rateLocal=()=>+cfg().localExchangeRate||156;
const isGlobal=p=>p&&(p.origin==='global'||p.origin==='عالمي');
function roundSyp(n){if(!(n>0))return 0;const step=n<500?5:10;return Math.ceil(n/step)*step}
function baseSyp(p){
 if(!p)return 0;
 if(p.priceMode==='SAR'&&+p.sourceSar>0)return(+p.sourceSar+7.5)*41+(+p.profitSyp||0);
 if((p.priceMode==='SYP'||+p.fixedSyp>0)&&+p.fixedSyp>0)return +p.fixedSyp;
 if(+p.priceUsd>0)return +p.priceUsd*(isGlobal(p)?rateGlobal():rateLocal());
 return 0}
function priceOf(p){const base=baseSyp(p);const disc=Math.min(90,Math.max(0,+p.discount||0));
 const cur=roundSyp(base*(1-disc/100)),old=disc>0?roundSyp(base):0;
 return{cur,old:old>cur?old:0,disc:old>cur?Math.round(disc):0}}
const priceHtml=(p,cls='')=>{const{cur,old}=priceOf(p);if(!cur)return`<span class="price ${cls}">السعر عند التأكيد</span>`;
 return`<span class="price ${old?'sale':''} ${cls}"><span class="num">${fmt(cur)}</span> ل.س</span>`+
 (old?`<span class="old-price"><span class="num">${fmt(old)}</span> ل.س</span>`:'')};
const originChip=p=>`<span class="origin-chip ${isGlobal(p)?'global':'local'}">${isGlobal(p)?'عالمي':'محلي'}</span>`;

/* ---------- صور تدريجية: مقاس العرض فقط، قرب التمرير فقط، حد تزامن ----------
   الروابط السحابية تمر عبر wsrv بمقاسات مضغوطة وsrcset؛ الصورة data: لا تُنسخ
   في DOM إطلاقًا (مرجع بمفتاح قصير في الذاكرة) ولا تُفك إلا عند ظهورها. */
const imgHash=str=>{let h=5381;for(let i=0;i<str.length;i++)h=((h<<5)+h+str.charCodeAt(i))>>>0;
 return h.toString(36)};
const dataImgs=new Map();
function imgUrl(src,w,stamp){if(!src||typeof src!=='string')return'';
 if(src.startsWith('data:'))return src;
 const fp=imgHash(src+(stamp||''));
 if(src.startsWith('img/')||src.startsWith('/img/')||src.startsWith('icon-')||src.startsWith('/icon-')){
  const local=src.startsWith('/')?src:'/'+src;
  return local+(local.includes('?')?'&':'?')+'v='+fp}
 if(!/^https:\/\//i.test(src))return'';
 /* svg/gif/ico: الأصل كما هو — التحويل لـwebp يكسر الحركة/المتجه */
 if(/\.(svg|gif|ico)(\?|$)/i.test(src))return src;
 const q=w<=200?75:w<=500?80:82;
 /* ImageKit: تحويل أصلي من حساب المتجر نفسه، بلا وسيط وبلا مفتاح.
    رابط موقّع (ik-s) لا يُمسّ حتى لا ينكسر توقيعه، وأي معاملات أصلية
    أخرى تبقى كما هي ولا يُستبدل إلا tr القديم بتحويل مقاس العرض. */
 if(/^https:\/\/ik\.imagekit\.io\//i.test(src)){
  if(/[?&]ik-s=/.test(src))return src;
  const[base,qs='']=src.split('?');
  const keep=qs.split('&').filter(x=>x&&!/^(tr|tdv)=/.test(x));
  return base+'?tr=w-'+w+',q-'+q+',f-webp&tdv='+fp+(keep.length?'&'+keep.join('&'):'')}
 /* Publito/Publitio: تحويل أصلي بالرابط (w_/c_limit/q_ + webp) بلا
    وسيط وبلا أي مفتاح بالعميل. يُستبدل أي مقطع تحويل قديم بعد /file/
    بمقاس العرض الحالي، والرابط الموقّع أو ذو الاستعلام لا يُمسّ.
    الرفع والحذف والتوقيع تبقى بالإدارة/الووركر، لا بالمتصفح. */
 if(/^https:\/\/([a-z0-9-]+\.)?(publit\.io|publitofiles\.com)\//i.test(src)){
  if(src.includes('?'))return src;
  const m=src.match(/^(https:\/\/[^/]+\/file\/)(?:[a-z]{1,3}_[^/]+(?:,[a-z]{1,3}_[^/]+)*\/)?(.+)$/i);
  if(!m)return src;
  const file=m[2].replace(/\.(jpe?g|png|webp|avif|heic|tiff?)$/i,'.webp');
  return m[1]+'c_limit,w_'+w+',q_'+q+'/'+file}
 /* i.ibb.co وfreeimage.host وأي رابط سحابي HTTPS: تصغير عبر wsrv */
 return'https://wsrv.nl/?url='+encodeURIComponent(src.replace(/^https:\/\//,''))+
  '&w='+w+'&output=webp&q='+q+'&tdv='+fp}
function imgSrcset(src,w,stamp){
 if(!src||src.startsWith('data:')||!/^https:\/\//i.test(src))return'';
 if(/\.(svg|gif|ico)(\?|$)/i.test(src)||/[?&]ik-s=/.test(src))return'';
 const widths=[...new Set([Math.round(w*.7),w,Math.round(w*1.4)])];
 return widths.map(x=>imgUrl(src,x,stamp)+' '+x+'w').join(', ')}
const imgSizes=w=>w<=170?'64px':w<=220?'(max-width:640px) 22vw, 120px':
 w<=450?'(max-width:640px) 46vw, (max-width:900px) 31vw, 240px':
 w<=750?'(max-width:640px) 46vw, 320px':'(max-width:900px) 94vw, 900px';
function imgTag(src,w,alt='',stamp='',prio=false,opts={}){
 if(!src||typeof src!=='string')return'';
 const isData=src.startsWith('data:');
 let key='';if(isData){key='d'+imgHash(src);if(!dataImgs.has(key))dataImgs.set(key,src)}
 const url=isData?'':imgUrl(src,w,stamp);if(!isData&&!url)return'';
 const ss=isData?'':imgSrcset(src,w,stamp);
 return`<img ${isData?`data-imgkey="${key}"`:`data-src="${esc(url)}" data-raw="${esc(src)}"`}`+
  `${ss?` data-srcset="${esc(ss)}" sizes="${imgSizes(w)}"`:''} data-w="${w}"`+
  ` alt="${esc(alt)}" decoding="async" loading="${prio?'eager':'lazy'}"`+
  `${prio?' fetchpriority="high" data-prio="1"':''}${opts.defer?' data-defer="1"':''}>`}
let imgIO=null;const imgSeen=new WeakSet(),imgLoading=new WeakSet(),imgAgain=new WeakSet();
const imgQueue=[];let imgActive=0;
const imgConcurrency=()=>{const c=navigator.connection||{};
 return(c.saveData||/2g/.test(c.effectiveType||''))?2:/3g/.test(c.effectiveType||'')?3:5};
function pumpImgs(){
 while(imgActive<imgConcurrency()&&imgQueue.length){
  /* الأقرب للشاشة أولًا دائمًا، لا الأقدم في الطابور */
  let bi=0,bd=1e18;
  imgQueue.forEach((q,i)=>{if(!q.isConnected)return;
   const r=q.getBoundingClientRect();
   const d=q.dataset.prio?-1:Math.abs(r.top+r.height/2-innerHeight/2);
   if(d<bd){bd=d;bi=i}});
  const im=imgQueue.splice(bi,1)[0];
  if(!im.isConnected)continue;
  /* أُلغيت/أُجّلت إن ابتعدت عن الشاشة أثناء الانتظار في الطابور */
  const r=im.getBoundingClientRect();
  if(!im.dataset.prio&&(r.bottom<-900||r.top>innerHeight+900)){imgSeen.delete(im);imgLoading.delete(im);
   if(imgIO)imgIO.observe(im);continue}
  imgActive++;startImg(im,()=>{imgActive--;pumpImgs()})}}
function queueImg(im){if(imgLoading.has(im))return;imgLoading.add(im);
 if(im.dataset.prio)imgQueue.unshift(im);else imgQueue.push(im);pumpImgs()}
function observeImgs(root=document){
 /* هامش صغير: أول شاشة أولًا، ثم ما يقترب من التمرير فقط */
 if(!imgIO)imgIO=new IntersectionObserver(es=>{for(const e of es){
   if(e.isIntersecting){queueImg(e.target);imgIO.unobserve(e.target)}}},
  {rootMargin:'200px 0px'});
 $$('img[data-src],img[data-imgkey]',root).forEach(im=>{
  if(imgSeen.has(im))return;imgSeen.add(im);
  if(im.dataset.prio)queueImg(im);
  else if(im.dataset.defer){ /* شرائح بانر جارة: بعد استقرار أول شاشة */
   setTimeout(()=>{if(im.isConnected&&!im.classList.contains('ld'))queueImg(im)},1200)}
  else imgIO.observe(im)})}
function startImg(im,done){
 const finish=()=>{if(!im.dataset.done){im.dataset.done='1';done()}};
 setTimeout(finish,12000); /* صورة عالقة لا تحبس الطابور كله */
 if(im.dataset.imgkey){const src=dataImgs.get(im.dataset.imgkey);
  im.onload=()=>{if(im.naturalWidth)im.classList.add('ld');finish()};
  im.onerror=()=>{im.remove();finish()};
  if(src)im.src=src;else{im.remove();finish()}
  if(im.complete&&im.naturalWidth)im.classList.add('ld');
  return}
 const src=im.dataset.src;if(!src){finish();return}
 const raw=im.dataset.raw||'';
 const rawAbs=/^https:\/\//i.test(raw)?raw:'';
 const tries=[...new Set([src,rawAbs&&rawAbs!==src?rawAbs:''].filter(Boolean))];
 let i=0;
 im.onload=()=>{if(im.naturalWidth)im.classList.add('ld');finish()};
 im.onerror=()=>{i++;
  if(i<tries.length){setTimeout(()=>{if(im.isConnected){im.removeAttribute('srcset');im.src=tries[i]}},i===1?650:0);return}
  if(!imgAgain.has(im)){imgAgain.add(im);i=0;
   setTimeout(()=>{if(im.isConnected&&!im.classList.contains('ld'))im.src=tries[0]},1400);return}
  im.remove();finish()}; /* البديل الرمادي يبقى بمقاسه، لا صورة مكسورة */
 if(im.dataset.srcset)im.srcset=im.dataset.srcset;
 im.src=tries[0];if(im.complete&&im.naturalWidth)im.classList.add('ld')}
function loadImg(im){queueImg(im)}

/* ---------- أيقونات خطية ---------- */
const I={
 menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
 bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M18 9a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/></svg>',
 chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5Z"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
 gallery:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m5.5 17 4.2-4.2 3 3 2.5-2.5 3.3 3.7"/></svg>',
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
function transformProduct(p,seenData){
 if(!p||typeof p!=='object'||!p.id||boolish(p.hidden)||boolish(p.isDraft))return null;
 const img=v=>{v=str(v);if(!v)return'';
  if(v.startsWith('data:')){ /* نفس الصورة مكررة ٣ مرات في البيانات: مرجع واحد */
   if(!seenData.has(v))seenData.set(v,v);return seenData.get(v)}
  return v};
 const ci={};if(p.colorImages&&typeof p.colorImages==='object')
  for(const[k,v]of Object.entries(p.colorImages))if(v)ci[k]=img(v);
 return{id:String(p.id),name:str(p.name),category:str(p.category),
  subCategory:str(p.subCategory),brand:str(p.brand),origin:str(p.origin)||'local',
  priceMode:str(p.priceMode),fixedSyp:+p.fixedSyp||0,priceUsd:+p.priceUsd||0,
  sourceSar:+p.sourceSar||0,profitSyp:+p.profitSyp||0,discount:+p.discount||0,
  inStock:p.inStock!==false&&p.inStock!=='false',image:img(p.image),
  images:Array.isArray(p.images)?p.images.filter(Boolean).map(img):[],
  colors:Array.isArray(p.colors)?p.colors.filter(Boolean).map(str):[],
  colorImages:ci,sizes:Array.isArray(p.sizes)?p.sizes.filter(Boolean).map(str):[],
  desc:str(p.desc),specs:str(p.specs),updatedAt:+p.updatedAt||0,
  alsoIn:[...(Array.isArray(p.alsoIn)?p.alsoIn:[]),...(Array.isArray(p.extraCategories)?p.extraCategories:[]),...(Array.isArray(p.categories)?p.categories:[])].filter(Boolean).map(str)}}
const CONFIG_KEEP=['whatsappNumber','telegramUrl','facebookUrl','apkDownloadUrl','aiProxyUrl',
 'pushWorkerUrl','heroSlides','heroTitle','heroSub','heroBadge','heroImage','categoryImages',
 'apiBase','dynamicCategories','dynamicSubCategories','customCategories','customSubCategories','removedCategories','removedSubCategories','renamedSubCategories','promoCouponCode','promoCouponPercent','promoEnabled','shamCashName',
 'shamCashNumber','shamCashQr','shamCashName2','shamCashNumber2','shamCashQr2',
 'exchangeRate','localExchangeRate','turnstileSiteKey','firebaseConfig'];
function transformConfig(c){
 c=c&&typeof c==='object'?c:{};const config={};
 for(const k of CONFIG_KEEP)if(c[k]!==undefined)config[k]=c[k];
 if(!Array.isArray(config.heroSlides))config.heroSlides=[];
 config.heroSlides=config.heroSlides.filter(x=>x&&typeof x==='object'&&x.image);
 if(!config.categoryImages||typeof config.categoryImages!=='object')config.categoryImages={};
 config.promoEnabled=boolish(config.promoEnabled);
 return config}
/* نسخة التخزين: بلا صور data: وبلا كود/نسبة كوبون على الجهاز */
const lightForStore=t=>({version:t.version,config:(()=>{const c={...t.config};
   delete c.promoCouponCode;delete c.promoCouponPercent;return c})(),
 products:t.products.filter(p=>!productHasData(p))});
const productHasData=p=>p.image.startsWith('data:')||
 (p.images||[]).some(x=>x.startsWith('data:'))||
 Object.values(p.colorImages||{}).some(x=>x.startsWith('data:'));
function applyData(t){state.products=t.products;state.byId=new Map(t.products.map(p=>[p.id,p]));
 state.config=t.config||{};state.version=t.version;state.loaded=true;state.loadError=false;rebuildCats();scheduleVisualPrewarm()}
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
const CHUNK=15,HEAVY_BYTES=120000;
let loadGen=0,loadRunning=false,loadQueued=false;
async function fetchCatalog(gen,onFirst){
 /* إعدادات + عدد المنتجات بالتوازي: ~٩KB قبل أي منتج */
 const[configRaw,keys,verRaw]=await Promise.all([
  fetchStall(RTDB+'/store/storeConfig.json',{stallMs:20000}),
  fetchStall(RTDB+'/store/products.json?shallow=true',{stallMs:20000}),
  fetchStall(RTDB+'/store_version.json',{stallMs:20000}).catch(()=>null)]);
 const config=transformConfig(configRaw);
 const indices=keys&&typeof keys==='object'
  ?Object.keys(keys).map(Number).filter(n=>Number.isFinite(n)).sort((a,b)=>a-b):[];
 const version=verRaw?((verRaw.v??verRaw.version??verRaw.updatedAt)??null):null;
 if(!indices.length)throw new Error('كتالوج فارغ');
 const chunks=[];let at=0;
 for(const size of[6,6,12]){if(at<indices.length){
  chunks.push(indices.slice(at,at+size));at+=size}}
 for(;at<indices.length;at+=CHUNK)chunks.push(indices.slice(at,at+CHUNK));
 const byIndex=new Map(),seenData=new Map();let firstDone=false;
 const collect=(idxs,obj)=>{
  if(!obj||typeof obj!=='object')return;
  for(const ix of idxs){const raw=Array.isArray(obj)?obj[ix-idxs[0]]:obj[ix];
   const p=transformProduct(raw,seenData);if(p){p._ix=ix;byIndex.set(ix,p)}}
  if(!firstDone&&byIndex.size>=4){firstDone=true;
   onFirst({products:[...byIndex.entries()].sort((a,b)=>a[0]-b[0]).map(x=>x[1]),
    config,version})}};
 const chunkUrl=idxs=>RTDB+'/store/products.json?orderBy='+
  encodeURIComponent('"$key"')+'&startAt='+encodeURIComponent('"'+idxs[0]+'"')+
  '&endAt='+encodeURIComponent('"'+idxs[idxs.length-1]+'"');
 const queue=chunks.map(idxs=>({idxs,tries:0})),heavy=[];
 let active=0,failed=0;
 await new Promise(resolve=>{
  const pump=()=>{
   if(gen!==loadGen)return resolve();
   while(active<2&&queue.length){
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
 return{products,config,version,failed,
  heavyIdxs:heavy.map(j=>j.idxs[0]),
  missing:indices.length-byIndex.size}}
function mergeCatalog(t,{renderIfIdle=true}={}){
 const before=state.products.length;
 applyData(t);state.partial=(t.missing||0)>0;state.missingCount=t.missing||0;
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
 if(renderIfIdle&&!busy&&!state.overlay&&scrollY<10&&!state.userMoved)render();
 return before!==t.products.length}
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
 state.heavyLoading=false;
 if(added){const t={products:state.products,config:state.config,version:state.version};
  idbSet('catalog',lightForStore(t));
  const heavy=state.products.filter(productHasData);
  if(heavy.length)idbSet('catalog-heavy',{version:state.version,products:heavy});
  const form=$('form[data-form="checkout"]');
  const busy=form&&form.contains(document.activeElement);
  if(!busy&&!state.overlay&&(scrollY<10&&!state.userMoved||
     state.route.name==='product'))render()}}
async function loadData(){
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
   applyData({products,config:cached.config||{},version:cached.version});
   render()}
  /* فحص نسخة رخيص أولًا: إن لم تتغير لا تنزيل إطلاقًا */
  let ver=null;
  try{const v=await fetchStall(RTDB+'/store_version.json',{stallMs:12000});
   ver=v&&(v.v??v.version??v.updatedAt)}catch(e){ver=null}
  if(cachedOk&&ver&&String(ver)===String(cached.version)){
   /* الكتالوج ثابت: إعدادات خفيفة فقط (كوبون/تحقق/دفع طازجة) */
   try{const c=transformConfig(await fetchStall(
     RTDB+'/store/storeConfig.json',{stallMs:12000}));
    if(gen===loadGen){state.config=c;
     idbSet('catalog',lightForStore({products:state.products.filter(x=>!productHasData(x)),
      config:c,version:cached.version}))}}catch(e){}
   return}
  if(!navigator.onLine&&cachedOk)return;
  const t=await fetchCatalog(gen,partial=>{
   if(gen!==loadGen||cachedOk)return;
   applyData(partial);state.partial=true;render()});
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
 if(state.aiFallback==='offline')state.aiFallback='';
 if(state.route.name==='ai')render();
 if(state.loadError||!state.loaded)loadData();
 else if(state.heavyIdxs.length&&connGood())loadHeavy()});
window.addEventListener('offline',()=>{
 if(state.route.name==='ai')render()});
document.addEventListener('visibilitychange',()=>{
 if(document.visibilityState==='visible'&&(state.loadError||state.partial))loadData()});

/* ---------- منتجات ---------- */
const catOf=key=>CATS.find(c=>c.key===key)||CATS[0];
const KNOWN_CATS={'نسائي':'women','رجالي':'men','أطفال':'kids','إكسسوارات':'acc','ساعات وإلكترونيات':'watches'};
const catKeyFor=label=>KNOWN_CATS[label]||('c-'+[...String(label)].reduce((h,ch)=>((h*33+ch.codePointAt(0))>>>0),5381).toString(36));
const cleanList=v=>(Array.isArray(v)?v:[]).map(x=>str(x).trim()).filter(Boolean);
const renamedSub=x=>{const m=cfg().renamedSubCategories||{};let y=str(x).trim();return m[y]||y};
function mainCatLabels(){const removed=new Set(cleanList(cfg().removedCategories));
 const hidden=new Set(['نسائي+رجالي','نسائي + رجالي','رجالي+نسائي','رجالي + نسائي']);
 const labels=[];const add=x=>{x=str(x).trim();if(x&&x!=='الكل'&&!removed.has(x)&&!hidden.has(x)&&!labels.includes(x))labels.push(x)};
 cleanList(cfg().dynamicCategories).forEach(add);cleanList(cfg().customCategories).forEach(add);
 state.products.forEach(p=>{add(p.category);(p.alsoIn||[]).forEach(add)});
 if(!labels.length)['نسائي','رجالي','أطفال','إكسسوارات','ساعات وإلكترونيات'].forEach(add);
 return labels}
function rebuildCats(){const fixed={all:CATS[0],new:CATS.find(c=>c.key==='new'),deals:CATS.find(c=>c.key==='deals'),
  local:CATS.find(c=>c.key==='local'),global:CATS.find(c=>c.key==='global')};
 const old=new Map(CATS.map(c=>[c.key,c]));
 const mains=mainCatLabels().map(label=>{const key=catKeyFor(label);const prev=old.get(key);
  return prev&&prev.cat===label?prev:{key,label,cat:label,img:(cfg().categoryImages||{})[label]||'/img/cat-all.webp',dynamic:true}});
 CATS.splice(0,CATS.length,fixed.all,...mains,fixed.new,fixed.deals,fixed.local,fixed.global);
 const ren=cfg().renamedSubCategories||{};
 state.products.forEach(p=>{if(ren[p.subCategory])p.subCategory=ren[p.subCategory]})}
const mainCats=()=>CATS.filter(c=>c.cat);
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
 const inferred={'ساعات':'ساعات وإلكترونيات','نضارة':'إكسسوارات','نظارات':'إكسسوارات',
  'فيتامينات':'مكملات غذائية','مكملات غذائية':'مكملات غذائية'};
 order.forEach(x=>{if(inferred[x]===c.cat)add(x)});
 return[...found.keys()].sort((a,b)=>{
  const ia=order.indexOf(a),ib=order.indexOf(b);
  return(ia<0?999:ia)-(ib<0?999:ib)||found.get(a)-found.get(b)})}
function unassignedSubs(){const removed=new Set(cleanList(cfg().removedSubCategories).map(renamedSub));
 const assigned=new Set(mainCats().flatMap(c=>subsOf(c.key)));
 return[...new Set([...cleanList(cfg().dynamicSubCategories),...cleanList(cfg().customSubCategories)].map(renamedSub))]
  .filter(x=>x&&x!=='الكل'&&!removed.has(x)&&!assigned.has(x))}
const subHash=(key,sub)=>'#/cat/'+key+(sub?'/'+encodeURIComponent(sub):'');
function sorted(list){const l=[...list];
 if(state.sort==='new')l.sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0));
 else if(state.sort==='deals')l.sort((a,b)=>priceOf(b).disc-priceOf(a).disc);
 else if(state.sort==='low')l.sort((a,b)=>priceOf(a).cur-priceOf(b).cur);
 else if(state.sort==='high')l.sort((a,b)=>priceOf(b).cur-priceOf(a).cur);
 else if(state.sort==='fav')l.sort((a,b)=>(state.wish.has(b.id)?1:0)-(state.wish.has(a.id)?1:0));
 else if(state.sort==='local')l.sort((a,b)=>(isGlobal(a)?1:0)-(isGlobal(b)?1:0));
 else if(state.sort==='global')l.sort((a,b)=>(isGlobal(b)?1:0)-(isGlobal(a)?1:0));
 return l}
const sortBar=()=>`<div class="sortbar"><span class="lbl">ترتيب:</span>
 <select data-act="sort" aria-label="ترتيب المنتجات">
 ${[['best','المقترح'],['new','الأحدث'],['deals','العروض والخصومات'],['low','السعر: الأقل أولاً'],
 ['high','السعر: الأعلى أولاً'],['fav','المفضلة'],['local','المحلي أولاً'],['global','العالمي أولاً']]
 .map(([v,t])=>`<option value="${v}" ${state.sort===v?'selected':''}>${t}</option>`).join('')}</select></div>`;
function cardHtml(p){const{disc}=priceOf(p);const cols=colorsOf(p).slice(0,5);const oos=p.inStock===false;
 return`<article class="card ${/ساعات|إلكترونيات/.test(p.category||'')?'contain-img':''}${oos?' oos':''}" data-act="open-product" data-id="${esc(p.id)}" role="button" tabindex="0" aria-label="${esc(p.name)}">
  <div class="im">${imgTag(p.image,400,p.name,p.updatedAt)}
   ${oos?`<span class="oos-badge">نفدت الكمية</span>`:disc?`<span class="off-badge">-${disc}%</span>`:''}
   <button class="fav-btn ${state.wish.has(p.id)?'on':''}" data-act="fav" data-id="${esc(p.id)}" aria-label="حفظ في المفضلة" aria-pressed="${state.wish.has(p.id)}">${I.heart}</button></div>
  <div class="bd">${p.subCategory?`<div class="cat">${esc(p.subCategory)}</div>`:''}
   <div class="nm">${esc(p.name)}</div>
   <div class="price-row">${priceHtml(p)}${originChip(p)}</div>
   <div class="color-dots">${cols.map(c=>`<i style="background:${COLOR_HEX[c]||'#d8c3a5'}" title="${esc(c)}"></i>`).join('')}</div>
  </div></article>`}
const gridHtml=list=>list.length?`<div class="grid">${list.map(cardHtml).join('')}</div>`
 :`<div class="empty"><div class="big">لا منتجات هنا حاليًا</div>جرّب فئة أخرى أو عد للرئيسية.</div>`;
const railHtml=(title,list,key)=>list.length?`<section><div class="sec-head"><h2>${esc(title)}</h2>
 <button class="all-link" data-act="go-cat" data-key="${key}">عرض الكل ${I.chevL}</button></div>
 ${key==='deals'&&list.length===1?`<div class="deal-one">${cardHtml(list[0])}<button class="deal-tile" data-act="go-cat" data-key="deals">
  <span class="deal-k">عرض مميز</span><strong>خصم <span class="num">${priceOf(list[0]).disc}%</span></strong>
  <span>وفّر <span class="num">${(priceOf(list[0]).old-priceOf(list[0]).cur).toLocaleString('en-US')}</span> ل.س<br>والكمية حسب التوفر</span><i class="deal-ring"></i><b>عرض التخفيضات ${I.chevL}</b></button></div>`
 :`<div class="rail ${list.length<=2?'few':''}">${list.slice(0,8).map(cardHtml).join('')}</div>`}</section>`:'';

/* ---------- هيكل مشترك ---------- */
const cartCount=()=>state.cart.reduce((s,i)=>s+i.qty,0);
function headerHtml(){return`<header class="hdr"><div class="wrap hdr-row">
 <button class="icon-btn menu-btn" data-act="drawer" aria-label="القائمة">${I.menu}</button>
 <button class="brand" data-act="home" aria-label="TrendAB الرئيسية">
  <img src="/icon-96.png" alt="" width="40" height="40">
  <span><span class="brand-name" dir="ltr">Trend<b>AB</b></span><span class="brand-sub">عالم من الأناقة</span></span></button>
 <div class="hdr-actions">
  <button class="icon-btn round" data-act="go" data-hash="#/chat" aria-label="دردشة الإدارة">${I.chat}</button>
  <button class="icon-btn round bell" data-act="go" data-hash="#/notifications" aria-label="التنبيهات">${I.bell}${state.notifUnread?`<span class="count-badge num">${state.notifUnread}</span>`:''}</button>
  <button class="icon-btn round hdr-cart" data-act="go" data-hash="#/cart" aria-label="السلة">${I.cart}${cartCount()?`<span class="count-badge num">${cartCount()}</span>`:''}</button>
 </div></div></header>`}
const SEARCH_HINTS=['ابحث في تريند أَب…','ابحث عن عباية أو فستان…','ابحث عن جاكيت جلد...',
 'ابحث في التخفيضات…','ابحث عن ساعات وإلكترونيات...'];
const searchHintsHtml=()=>`<span class="search-hints" aria-hidden="true">${SEARCH_HINTS.map((h,i)=>
  `<span style="animation-delay:${i*3}s">${h}</span>`).join('')}</span>`;
const searchHtml=(mode='')=>{
 if(mode==='page')return`<form class="searchbar searchbar-page" data-form="search" role="search">
  <span class="s-ico">${I.search}</span>
  <input name="q" type="search" placeholder=" " autocomplete="off" enterkeyhint="search"
   value="${esc(state.query||'')}" aria-label="بحث">
  ${searchHintsHtml()}
  <button type="button" class="photo-btn" data-act="photo-search" aria-label="بحث بصورة موجودة من المعرض" title="بحث بصورة موجودة">${I.gallery}</button>
  <input type="file" accept="image/*" hidden data-photo-input></form>`;
 if(mode!=='home')return'';
 return`<div class="searchbar search-trigger" role="search">
  <button type="button" class="search-open" data-act="open-search" aria-label="فتح صفحة البحث">
   <span class="s-ico">${I.search}</span>${searchHintsHtml()}</button>
  <button type="button" class="photo-btn" data-act="photo-search" aria-label="بحث بصورة موجودة من المعرض" title="بحث بصورة موجودة">${I.gallery}</button>
  <input type="file" accept="image/*" hidden data-photo-input></div>`};
const normSearch=s=>String(s||'').toLowerCase().replace(/[ً-ٰٟ]/g,'')
 .replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').trim();
const searchMatches=q=>{const toks=normSearch(q).split(/\s+/).filter(Boolean);
 if(!toks.length)return[];
 return state.products.filter(p=>{const h=normSearch(p.name+' '+p.category+' '+
  (p.subCategory||'')+' '+(p.brand||'')+' '+(p.desc||'')+' '+p.id);
  return toks.every(t=>h.includes(t))})};
const recentSearches=()=>{const r=lsGet('td_recent_searches_v1',[]);return Array.isArray(r)?r.filter(Boolean).slice(0,6):[]};
function saveRecentSearch(q){q=String(q||'').trim();if(!q)return;
 lsSet('td_recent_searches_v1',[q,...recentSearches().filter(x=>normSearch(x)!==normSearch(q))].slice(0,6))}
function suggestHtml(q){
 q=String(q||'').trim();
 if(q){const list=searchMatches(q);
  if(!list.length)return`<div class="ss-empty">لا نتائج مطابقة لـ «${esc(q)}»</div>`;
  return list.slice(0,5).map(p=>{const{cur,disc}=priceOf(p);return`<button type="button" class="ss-item"
   data-act="open-product" data-id="${esc(p.id)}"><span class="ss-thumb">${imgTag(p.image,160,'',p.updatedAt)}</span>
   <span class="ss-meta"><span class="ss-title">${esc(p.name)}</span>
   <span class="ss-sub">${esc(p.category||'')}${disc?' · خصم <span class="num">'+disc+'%</span>':''}</span></span>
   <span class="ss-price">${cur?'<span class="num">'+fmt(cur)+'</span> ل.س':''}</span></button>`}).join('')+
   `<button type="button" class="ss-all" data-act="search-all" data-q="${esc(q)}">عرض جميع النتائج (<span class="num">${list.length}</span>) ${I.chevL}</button>`}
 const counts=new Map();
 for(const p of state.products)if(p.subCategory)counts.set(p.subCategory,(counts.get(p.subCategory)||0)+1);
 const trend=[...counts.entries()].sort((a,b)=>b[1]-a[1]).map(([s])=>s).slice(0,8);
 const recent=recentSearches();let h='';
 if(recent.length)h+=`<div class="ss-sec"><div class="ss-head"><span>عمليات البحث الأخيرة</span>
  <button type="button" class="ss-clear" data-act="clear-recent">مسح</button></div>
  <div class="ss-chips">${recent.map(t=>`<button type="button" class="ss-chip" data-act="search-term" data-q="${esc(t)}">${esc(t)}</button>`).join('')}</div></div>`;
 if(trend.length)h+=`<div class="ss-sec"><div class="ss-head"><span>مقترحات البحث</span></div>
  <div class="ss-chips">${trend.map(t=>`<button type="button" class="ss-chip" data-act="search-term" data-q="${esc(t)}">${esc(t)}</button>`).join('')}</div></div>`;
 return h||`<div class="ss-empty">اكتب كلمة للبحث</div>`}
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
  ${esc(c.label)}${c.heart?' <span class="heart">♥</span>':''}</button>`).join('')}<i class="tab-ink" aria-hidden="true"></i></nav>`}
const tabEl=key=>document.querySelector(`.tabs .tab[data-key="${key}"]`);
function inkTo(tab,animate=true){const nav=document.querySelector('.tabs'),ink=nav?.querySelector('.tab-ink');
 if(!nav||!ink||!tab)return;
 ink.style.transition=animate&&!reducedMotion()?'transform .3s cubic-bezier(.22,1,.36,1),width .3s cubic-bezier(.22,1,.36,1)':'none';
 ink.style.width=tab.offsetWidth+'px';
 ink.style.transform=`translate3d(${tab.offsetLeft}px,0,0)`}
function centerTab(tab,animate=true){const nav=document.querySelector('.tabs');if(!nav||!tab)return;
 const nr=nav.getBoundingClientRect(),tr=tab.getBoundingClientRect();
 const target=nav.scrollLeft+(tr.left+tr.width/2)-(nr.left+nr.width/2);
 nav.scrollTo({left:target,behavior:animate&&!reducedMotion()?'smooth':'auto'})}
function syncTabs(key,animate=true){$$('.tabs .tab').forEach(t=>t.classList.toggle('on',t.dataset.key===key));
 const t=tabEl(key);inkTo(t,animate);centerTab(t,animate)}
const isApp=()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone||/; wv\)|TrendABApp/i.test(navigator.userAgent)||document.referrer.startsWith('android-app://')||lsGet('trendab_app',false)}catch(e){return false}};
const deliverHtml=()=>`<div class="deliver-card"><span class="pin">${I.pin}</span>
 <span class="lbl">التوصيل إلى:</span>
 <select class="gov-select" data-act="gov" aria-label="المحافظة">${GOVS.map(g=>
  `<option ${state.gov===g?'selected':''}>${g}</option>`).join('')}</select>
 <span class="ship-chip">محلي · ${rangeHtml(3,5)} أيام</span></div>`;
function bannerHtml(){const slides=(cfg().heroSlides||[]).filter(s=>s&&s.image);
 const list=slides.length?slides:[{image:cfg().heroImage||'',title:cfg().heroTitle||'',badge:cfg().heroBadge||'',sub:cfg().heroSub||''}];
 /* نسختا طرفين حتى تظهر أطراف الجارين يمينًا ويسارًا من أول لحظة */
 const ext=list.length>1?[{...list[list.length-1],clone:1,i:list.length-1},
  ...list.map((x,i)=>({...x,i})),{...list[0],clone:1,i:0}]:list.map((x,i)=>({...x,i}));
 return`<div class="banner"><div class="banner-track" data-banner data-n="${list.length}">${ext.map(s=>`
  <div class="slide ${s.i===0&&!s.clone?'active':''}" data-i="${s.i}" ${s.clone?'aria-hidden="true"':`data-act="banner" data-action="${esc(s.action||'')}" role="button" tabindex="0"`}>
   <span class="ph-logo">TrendAB</span>${s.image?imgTag(s.image,700,s.title||'TrendAB',s.updatedAt||'',s.i===0&&!s.clone,{defer:!(s.i===0&&!s.clone)}):''}
  </div>`).join('')}</div>
  <div class="dots" data-dots>${list.map((_,i)=>`<i class="${i===0?'on':''}"></i>`).join('')}</div></div>`}
const circlesHtml=()=>`<div class="circles">${mainCats().slice(0,5).map(c=>`
 <button class="circle" data-act="go-cat" data-key="${c.key}"><span class="im">${imgTag(c.img,160,c.label,'',false,{defer:true})}</span>
 <span class="lb">${c.key==='watches'?'ساعات<br>وإلكترونيات':esc(c.label)}</span></button>`).join('')}
 <button class="circle all" data-act="go" data-hash="#/cats"><span class="im">${I.layers}</span>
 <span class="lb">جميع الفئات</span></button></div>`;
const trustHtml=()=>`<div class="trust">
 <div>${I.shield} تأكيد المقاس واللون</div>
 <div>${I.truck} توصيل محلي · ${rangeHtml(3,5)} أيام</div>
 <div>${I.card} تأكيد قبل التنفيذ</div></div>`;
function footerHtml(){const col=(t,items)=>`<div><h3>${t}</h3>${items.map(([label,act,extra=''])=>
  `<button data-act="${act}" ${extra}>${label}</button>`).join('')}</div>`;
 return`<section class="global-card"><span class="chip">تسوق عالمي وتواصي</span>
  <h2>طلبك العالمي… بعنايتنا</h2>
  <p>اطلب من المتاجر العالمية ونتولّى وصول طلبك إلى سوريا — تأكيد المقاس واللون قبل الشراء</p>
  <div class="store-btns"><button class="btn-shein" data-act="global-store" data-store="SHEIN">SHEIN</button>
  <button class="btn-ali" data-act="global-store" data-store="AliExpress">AliExpress</button></div>
  <button class="btn-global-start" data-act="go" data-hash="#/global">ابدأ طلبك العالمي</button></section>
 ${isApp()?'':`<section class="apk-card" aria-label="تنزيل تطبيق TrendAB"><div class="apk-copy"><span class="apk-k"><i></i> تطبيق أندرويد</span><h2>كل المتجر… في جيبك</h2><p>تجربة أسرع وأخف، وطلبك دائمًا أمامك.</p>
  <ul class="apk-feats"><li>تصفّح أسرع</li><li>تتبّع الطلب</li><li>حفظ المفضلة</li></ul>
  <a class="btn-apk" href="${esc(apkUrl())}" rel="noopener"><span>تنزيل التطبيق</span><small dir="ltr">APK</small></a>
  <div class="apk-note">لأجهزة أندرويد · تنزيل مباشر بصيغة <span dir="ltr">APK</span></div></div>
  <div class="apk-visual" aria-hidden="true"><div class="phone-mock"><i class="pm-notch"></i><div class="pm-head"><span dir="ltr">Trend<b>AB</b></span><img src="/icon-96.png" alt=""></div><div class="pm-search">ابحث هنا…</div><div class="pm-hero"><b>عالم من الأناقة</b><span>اختيارات محلية وعالمية</span></div><div class="pm-grid"><i></i><i></i><i></i><i></i></div><div class="pm-nav"><b></b><b></b><b></b><b class="on"></b></div></div><span class="apk-float">تتبّع طلبك</span></div></section>`}
 <footer class="footer"><div class="wrap">
  <div class="brand-card"><div class="foot-brand-row"><div class="foot-brand"><img src="/icon-96.png" alt="" width="42" height="42"><div><span class="bn" dir="ltr">Trend<b class="ab">AB</b></span><div class="tag">عالم من الأناقة</div></div></div>
  <div class="socials">
   <a href="${esc(waLink('مرحبًا تريند أَب، أحتاج مساعدة'))}" target="_blank" rel="noopener" aria-label="واتساب">${I.wa}</a>
   <a href="${esc(safeUrl(cfg().telegramUrl)||'https://t.me/TrendAB_Store')}" target="_blank" rel="noopener" aria-label="تيلجرام">${I.tg}</a>
   ${safeUrl(cfg().facebookUrl)?`<a href="${esc(safeUrl(cfg().facebookUrl))}" target="_blank" rel="noopener" aria-label="فيسبوك"><b>f</b></a>`:''}
  </div></div>
  <p class="foot-intro">أناقتك تبدأ من هنا — اختيارات عصرية، تفاصيل أنيقة، وأسعار واضحة بالليرة السورية.</p>
  <div class="foot-contact">
   <a href="mailto:Trendab.store.help@outlook.com"><span>البريد الإلكتروني</span><b dir="ltr">Trendab.store.help@outlook.com</b></a>
   <a href="https://trendab.web.app" target="_blank" rel="noopener"><span>الموقع الإلكتروني</span><b dir="ltr">trendab.web.app</b></a>
   <span class="foot-place"><span>سوريا · حلب</span><b>توصيل لجميع المحافظات</b></span></div>
  <div class="foot-policy"><b>تأكيد المقاس واللون والشحن قبل التنفيذ</b><span>المحلي بالليرة السورية حصرًا. أسعار العالمي والاستيراد بالليرة السورية (ل.س)، شاملة الوصول إلى سوريا (حلب) فقط، وأجور الشحن الداخلي غير مشمولة.</span></div></div>
  <div class="footer-cols">
   ${col('التسوق',mainCats().map(c=>[esc(c.label),'go-cat','data-key="'+c.key+'"']))}
   ${col('حسابي',[['حسابي','go','data-hash="#/account"'],['السلة','go','data-hash="#/cart"'],
     ['المفضلة','go','data-hash="#/fav"'],['طلباتي','go','data-hash="#/track"']])}
   <div><h3>المساعدة</h3><a href="/about.html">من نحن</a><a href="/terms.html">الشروط والأحكام</a>
   <a href="/privacy.html">سياسة الخصوصية</a><button data-act="go" data-hash="#/cats">جميع الفئات</button><button data-act="ask">اسأل تريند أَب</button></div>
  </div>
  <div class="copy">© <span class="num">${new Date().getFullYear()}</span> <span dir="ltr">Trend<b class="ab">AB</b></span> · جميع الحقوق محفوظة</div>
 </div></footer>`}
const bottomNavHtml=active=>`<nav class="bottom-nav" aria-label="التنقل"><div class="in">
 ${[['home','الرئيسية',I.home,'#/'],['cats','الفئات',I.grid,'#/cats'],['fav','المفضلة',I.heart,'#/fav'],
 ['cart','السلة',I.cart,'#/cart'],['account','حسابي',I.user,'#/account']]
 .map(([k,t,ic,h])=>`<button class="bn-item ${active===k?'on':''}" data-act="${k==='home'?'home':'go'}" data-hash="${h}">${ic}${t}
 ${k==='cart'&&cartCount()?`<span class="count-badge num">${cartCount()}</span>`:''}</button>`).join('')}
 </div></nav>`;
const floatersHtml=()=>`<button class="top-btn" data-act="top" aria-label="الصعود للأعلى" hidden data-top-btn>↑</button><div class="floaters" data-floaters>
 <button class="float-btn" data-act="ask" aria-label="اسأل تريند أَب"><img src="/img/ai-logo.png" alt=""></button>
 <a class="float-btn wa" href="${esc(waLink('مرحبًا تريند أَب، للطلب أو المساعدة'))}" target="_blank" rel="noopener" aria-label="واتساب">${I.wa}</a></div>`;
/* شريط البحث للرئيسية فقط، وحقل البحث داخل صفحة البحث نفسها؛ لا يُحقن في باقي الصفحات */
const shell=(inner,active,extra='',searchMode='',tabKey='')=>`${headerHtml()}${tabKey?tabsHtml(tabKey):''}<main class="wrap page">${searchHtml(searchMode)}${inner}</main>${extra}${active==='home'&&state.route.name==='home'?floatersHtml():''}${bottomNavHtml(active)}`;
const routeTabKey=()=>state.route.name==='home'?'all':state.route.name==='cat'?(state.route.key==='sub'?'all':state.route.key):'';
const loadingHtml=()=>shell(`<div class="sk card-sk"></div><div class="sk banner-sk"></div>
 <div class="grid"><div class="sk prod-sk"></div><div class="sk prod-sk"></div>
 <div class="sk prod-sk"></div><div class="sk prod-sk"></div></div>`,'home','',state.route.name==='search'?'page':state.route.name==='home'?'home':'',routeTabKey());
const errorHtml=()=>shell(`<div class="empty"><div class="big">تعذّر تحميل المنتجات</div>
 تحقق من الاتصال ثم أعد المحاولة.<br><br><button class="btn" data-act="retry-load">إعادة المحاولة</button></div>`,'home','',state.route.name==='search'?'page':state.route.name==='home'?'home':'',routeTabKey());

/* ---------- صفحات المتجر ---------- */
const moreBtn=(key,total,shown)=>total>shown?
 `<div class="more-wrap"><button class="btn ghost more-btn" data-act="more" data-key="${key}">
  عرض المزيد · تبقّى <span class="num">${total-shown}</span></button></div>`:'';
function homeHtml(){
 const deals=productsFor('deals'),women=productsFor('women'),men=productsFor('men'),
 kids=productsFor('kids'),acc=productsFor('acc'),watches=productsFor('watches'),all=sorted(state.products);
 return shell(`${deliverHtml()}${bannerHtml()}${circlesHtml()}${trustHtml()}
 ${railHtml('التخفيضات',deals,'deals')}
 ${railHtml('نسائي',women,'women')}
 ${sortBar()}
 <section><div class="sec-head"><h2>اختياراتنا</h2></div>
 ${gridHtml(all.slice(0,12+(state.more.home||0)*12))}${moreBtn('home',all.length,12+(state.more.home||0)*12)}</section>
 ${railHtml('رجالي',men,'men')}${railHtml('أطفال',kids,'kids')}
 ${railHtml('إكسسوارات',acc,'acc')}${railHtml('ساعات وإلكترونيات',watches,'watches')}
 ${mainCats().filter(c=>!['women','men','kids','acc','watches'].includes(c.key)).map(c=>railHtml(c.label,productsFor(c.key),c.key)).join('')}
 ${footerHtml()}`,'home','','home','all')}
function catHtml(key,sub=''){
 const anySub=key==='sub',c=anySub?{key:'sub',label:sub}:catOf(key);
 const subs=anySub?[]:subsOf(key);
 const list=sorted(anySub?productsFor('all',sub):productsFor(key,sub));
 const title=sub||c.label;
 const chips=anySub?'':`<div class="subchips" aria-label="الأقسام الفرعية">
  <button class="subchip ${!sub?'on':''}" data-act="go-cat" data-key="${key}">الكل</button>
  ${subs.map(x=>`<button class="subchip ${sub===x?'on':''}" data-act="go-cat" data-key="${key}" data-sub="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
 return shell(`${chips}
 <section><div class="sec-head"><div><h2>${esc(title)}</h2>
 ${sub&&!anySub?`<p class="cat-crumb"><button data-act="go-cat" data-key="${key}">${esc(c.label)}</button> · قسم فرعي</p>`:''}
 ${anySub?`<p class="cat-crumb">قسم فرعي</p>`:''}</div></div>${sortBar()}<div style="height:12px"></div>
 ${list.length?gridHtml(list.slice(0,24+(state.more['cat:'+key+':'+sub]||0)*24))+
  moreBtn('cat:'+key+':'+sub,list.length,24+(state.more['cat:'+key+':'+sub]||0)*24)
  :'<div class="empty"><div class="big">لا منتجات هنا بعد</div>هذا القسم موجود في المتجر، وستظهر منتجاته هنا فور إضافتها من الإدارة.</div>'}
 </section>`,'cats','','',anySub?'all':key)}
function catImg(c){const live=(cfg().categoryImages||{})[c.cat||c.label];
 return live||c.img||'/img/cat-all.webp'}
function subImg(c,sub){return (cfg().categoryImages||{})[c.cat+'--'+sub]||''}
function allCatsHtml(){
 const cats=mainCats(),quick=['new','deals','local','global'].map(catOf),orphans=unassignedSubs();
 const subBtn=(c,x)=>{const im=subImg(c,x);return`<button class="cat-sub" data-act="go-cat" data-key="${c.key}" data-sub="${esc(x)}" aria-label="${esc(c.label)} — ${esc(x)}">
   ${im?`<span class="cat-sub-im">${imgTag(im,160,x)}</span>`:''}<span>${esc(x)}</span>${I.chevL}</button>`};
 /* التصميم الأساسي كما كان: نسائي بلاطة عريضة وباقي الأقسام بلاطات ٢×٢ بصورها الكاملة،
    والضغط على البلاطة يفتح فرعياتها داخلها هي، بلا تغيير شكلها وهي مغلقة */
 const tile=(c,i,orphan=false)=>{
  const subs=orphan?orphans:subsOf(c.key),open=state.catsOpen===c.key,feat=i===0&&!orphan;
  const head=feat?`<span class="feat-txt"><span class="k">القسم الأكبر</span><span class="t">${esc(c.label)}</span>
    <span class="s">${esc(subs.join(' · '))}</span>
    <span class="cta" data-cta>${open?'إغلاق '+I.chevU:'تصفّحي الآن '+I.chevL}</span></span>
    <span class="im">${imgTag(catImg(c),400,c.label)}</span>`
   :`<span class="im">${imgTag(catImg(c),400,c.label)}</span>
    <span class="lb"><span class="t">${esc(c.label)}</span>
    <span class="s">${esc({men:'جاكيتات ومعاطف',kids:'بلوزات وقمصان',acc:'حقيبة نسائية',watches:'ساعات ذكية'}[c.key]||subs[0]||'تصفّح القسم كاملًا')}</span></span>
    <span class="go">${I.chevL}</span>`;
  return`<section class="allcat ${feat?'feat':'tile'} ${open?'open':''}" data-key="${esc(c.key)}" data-cat-group="${esc(c.key)}">
   <button class="allcat-head" data-act="${subs.length?'cat-toggle':'go-cat'}" data-key="${esc(c.key)}"
    ${subs.length?`aria-expanded="${open}"`:''} aria-label="${esc(c.label)}">${head}</button>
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
function searchResultsHtml(q){
 const list=q?sorted(searchMatches(q)):[];
 if(!q)return`<section class="search-panel">${suggestHtml('')}</section>`;
 return`${sortBar()}${list.length?gridHtml(list.slice(0,24+(state.more.search||0)*24))+moreBtn('search',list.length,24+(state.more.search||0)*24):`<div class="empty"><div class="big">لا نتائج مطابقة</div>
 جرّب كلمة أخرى، أو أرسل صورة الموديل وسنساعدك في توفيره.<br><br>
 <a class="btn" href="${esc(waLink('مرحبًا تريند أَب، أبحث عن موديل: '+q))}" target="_blank" rel="noopener">طلب توفير الموديل</a></div>`}`}
function searchHtmlPage(){
 const q=state.query.trim();const list=q?searchMatches(q):[];
 return shell(`<div class="result-card search-head"><button class="icon-btn round" data-act="back" aria-label="رجوع">${I.backR}</button>
  <div><div class="t" data-search-title>${q?'نتائج البحث عن «'+esc(q)+'»':'البحث'}</div>
  <span class="count-chip" data-search-count>${q?'(<span class="num">'+list.length+'</span>)':''}</span></div></div>
 <div data-search-live>${searchResultsHtml(q)}</div>`,'home','','page')}
function favHtml(){const list=state.products.filter(p=>state.wish.has(p.id));
 return shell(`<div class="page-title"><h1>المفضلة</h1></div>
 ${list.length?gridHtml(list):`<div class="empty"><div class="big">مفضلتك فارغة</div>
 احفظ أي منتج يعجبك وسيظهر هنا.<br><br><button class="btn" data-act="home">تصفح المتجر</button></div>`}`,'fav')}

/* ---------- صفحة المنتج المستقلة ---------- */
function prodImages(p){const list=[];
 const ci=state.prod.color&&p.colorImages?p.colorImages[state.prod.color]:'';
 if(ci)list.push(ci);
 for(const im of[p.image,...(p.images||[]),...Object.values(p.colorImages||{})])
  if(im&&!list.includes(im))list.push(im);
 return list.length?list:['']}
function productHtml(p){
 const pr=state.prod,imgs=prodImages(p),idx=Math.min(pr.img,imgs.length-1),{cur,old,disc}=priceOf(p);
 const cols=colorsOf(p),sizes=p.sizes||[];
 const related=state.products.filter(x=>x.id!==p.id&&x.category===p.category&&
  x.inStock!==false&&priceOf(x).cur>0).slice(0,8);
 const oos=p.inStock===false,zeroPrice=!cur;
 const hint=oos?'نفدت الكمية حاليًا':zeroPrice?'السعر يُؤكَّد مع الإدارة قبل الطلب':
  ((!pr.size&&sizes.length)||(!pr.color&&cols.length)?'اختر المقاس واللون أولاً':'جاهز للإضافة');
 let body='';
 if(pr.tab==='related')body=`<div class="wrap page" style="padding-top:16px">
   <div class="sec-head"><h2>قد يعجبك</h2></div>${gridHtml(related)}</div>`;
 else body=`
  <div class="gallery" data-gallery><span class="ph-logo">TrendAB</span>
   ${imgs[idx]?imgTag(imgs[idx],900,p.name,p.updatedAt,true).replace('<img ','<img class="main" '):''}
   ${oos?'<span class="oos-badge gal-oos">نفدت الكمية</span>':''}
   <button class="fav-btn ${state.wish.has(p.id)?'on':''}" data-act="fav" data-id="${esc(p.id)}" aria-label="حفظ في المفضلة" aria-pressed="${state.wish.has(p.id)}">${I.heart}</button>
   ${imgs.length>1?`<button class="gal-nav gal-prev" data-act="gal" data-dir="-1" aria-label="الصورة السابقة">${I.chevR}</button>
   <button class="gal-nav gal-next" data-act="gal" data-dir="1" aria-label="الصورة التالية">${I.chevL}</button>
   <span class="gal-count">صورة <span class="num">${idx+1}/${imgs.length}</span></span>
   <span class="gal-dots" data-gal-dots>${imgs.map((_,i)=>`<i class="${i===idx?'on':''}"></i>`).join('')}</span>`:''}</div>
  ${imgs.length>1?`<div class="thumbs">${imgs.map((im,i)=>`<button class="thumb ${i===idx?'on':''}" data-act="thumb" data-i="${i}" aria-label="صورة ${i+1}">${imgTag(im,160,'',p.updatedAt)}</button>`).join('')}</div>`:''}
  <div class="prod-body">
   <h1>${esc(p.name)}</h1>
   <div class="prod-price">${priceHtml(p)}${disc?`<span class="off-badge" style="position:static">-${disc}%</span>`:''}
    <span style="margin-inline-start:auto">${originChip(p)}</span></div>
   ${cur?`<div class="old-equiv">(يعادل تقريبًا <span class="num">${fmt(cur*100)}</span> بالليرة القديمة)</div>`:''}
   <div class="prod-trust"><span>${I.truck} ${isGlobal(p)?'شحن دولي بالطلب':'توصيل · '+rangeHtml(3,5)+' أيام عمل'}</span>
    <span>${I.shield} تأكيد المقاس واللون قبل التنفيذ</span></div>
   ${sizes.length?`<div class="opt-title">اختر المقاس:</div><div class="opt-row">${sizes.map(s=>
    `<button class="size-btn ${pr.size===s?'on':''}" data-act="size" data-v="${esc(s)}" aria-pressed="${pr.size===s}">${esc(s)}</button>`).join('')}</div>`:''}
   ${cols.length?`<div class="opt-title">اختر اللون / الشكل:</div><div class="opt-row">${cols.map(c=>
    `<button class="color-opt ${pr.color===c?'on':''}" data-act="color" data-v="${esc(c)}" aria-pressed="${pr.color===c}">
     <span class="sw">${p.colorImages&&p.colorImages[c]?imgTag(p.colorImages[c],160,c,p.updatedAt):`<i style="background:${COLOR_HEX[c]||'#d8c3a5'}"></i>`}</span>
     <span class="cl">${esc(c)}</span></button>`).join('')}</div>`:''}
   <div class="opt-title">الكمية:</div>
   <span class="qty"><button data-act="qty" data-d="1" aria-label="زيادة">+</button><b class="num">${pr.qty}</b>
   <button data-act="qty" data-d="-1" aria-label="إنقاص">−</button></span>
   ${p.desc?`<details class="acc" open><summary>الوصف</summary><p>${esc(p.desc)}</p></details>`:''}
   ${p.specs?`<details class="acc"><summary>التفاصيل والمواصفات</summary><p>${esc(p.specs)}</p></details>`:''}
   <details class="acc"><summary>التوصيل والشحن</summary>
    <p>التوصيل: ${rangeHtml(3,5)} أيام عمل للمحافظات للمنتجات المحلية، والعالمية بالطلب وتستغرق مدة أطول.
الشحن الداخلي: غير مجاني، يبدأ عادةً من ${rangeHtml(150,180)} ل.س للطرود الصغيرة عند الاستلام من المكتب، ويزيد بحسب الوزن والحجم أو التوصيل لباب البيت والمحافظة، ونثبّته معك بدقة قبل تأكيد الطلب.</p></details>
   <details class="acc"><summary>سياسة الإرجاع والاستبدال</summary>
    <p>السياسة: ${LEGAL.returnPolicy} التفاصيل الكاملة في <a href="/terms.html" style="color:var(--brand);font-weight:800">الشروط والأحكام</a>.</p></details>
  </div>
  ${related.length?`<div class="wrap" style="padding-bottom:16px"><div class="sec-head"><h2>قد يعجبك</h2></div>
   <div class="rail">${related.map(cardHtml).join('')}</div></div>`:''}`;
 return`<div class="prod-page">
  <div class="prod-top"><div class="wrap prod-top-row">
   <button class="icon-btn round" data-act="back" aria-label="إغلاق">✕</button>
   <div class="prod-tabs">${[['product','المنتج'],['related','قد يعجبك']]
    .map(([k,t])=>`<button class="${pr.tab===k?'on':''}" data-act="prod-tab" data-v="${k}">${t}</button>`).join('')}</div>
   <button class="icon-btn round" data-act="go" data-hash="#/cart" aria-label="السلة">${I.cart}${cartCount()?`<span class="count-badge num">${cartCount()}</span>`:''}</button>
   <button class="icon-btn round" data-act="share" aria-label="مشاركة">${I.share}</button>
  </div></div>${body}
  <div class="buy-bar"><div class="in">
   <div><div class="bp ${old?'sale':''}">${cur?`<span class="num">${fmt(cur)}</span> ل.س`:'السعر عند التأكيد'}</div>
   <div class="hint">${hint}</div></div>
   <div class="buy-actions"><button class="btn" data-act="add-cart" ${oos||zeroPrice?'disabled':''}>أضف للسلة</button>
   <button class="btn now" data-act="buy-now" ${oos||zeroPrice?'disabled':''}>إتمام الطلب الآن</button></div>
  </div></div></div>`}
/* ---------- سلة ودفع ---------- */
function cartLine(i){const p=state.byId.get(i.id);
 const missing=state.loaded&&!p,oos=!!p&&p.inStock===false;
 const unit=p?priceOf(p).cur:0,zero=!!p&&!unit;
 const valid=!missing&&!oos&&!zero&&unit>0;
 return{p,unit,total:valid?unit*i.qty:0,missing,oos,zero,valid}}
const selItems=()=>state.cart.filter(i=>i.selected&&cartLine(i).valid);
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
 const pool=state.products.filter(p=>!excludeIds.has(p.id)&&p.inStock!==false&&priceOf(p).cur>0);
 const list=[...pool.filter(p=>cats.has(p.category)),...pool.filter(p=>!cats.has(p.category))].slice(0,4);
 if(!list.length)return'';
 return`<section><div class="sec-head"><h2 style="font-size:16px">أصناف ربما تعجبك أيضًا</h2></div>
 <div style="display:grid;gap:10px">${list.map(p=>`<div class="maybe-row" data-act="open-product" data-id="${esc(p.id)}" role="button" tabindex="0">
  <span class="im">${imgTag(p.image,160,p.name,p.updatedAt)}</span>
  <div><div style="font-weight:800;font-size:13px">${esc(p.name)}</div>${priceHtml(p)}</div>
  <span class="go">${I.chevL}</span></div>`).join('')}</div></section>`}
function cartHtml(){
 const t=cartTotals(),allSel=state.cart.some(i=>cartLine(i).valid)&&state.cart.filter(i=>cartLine(i).valid).every(i=>i.selected);
 const inner=state.cart.length?`
  <div class="panel select-all"><button class="check ${allSel?'on':''}" data-act="select-all" aria-label="تحديد الكل">${allSel?'✓':''}</button>
   تحديد الكل (<span class="num">${state.cart.length}</span>)
   ${t.mixed||t.allGlobal?`<span style="margin-inline-start:auto;color:var(--brand);font-size:12px">شحن دولي بالطلب (مدة أطول)</span>`:''}</div>
  ${state.couponApplied?`<div class="panel" style="padding:10px 14px;font-weight:800;font-size:13px;color:var(--brand)">كوبون مطبّق: خصم <span class="num">${state.couponApplied.percent}%</span> · وفّرت <span class="num">${fmt(t.discount)}</span> ل.س</div>`:''}
  ${state.cart.map((i,ix)=>{const{p,unit,missing,oos,zero,valid}=cartLine(i);
   const old=p?priceOf(p).old:0,disc=p?priceOf(p).disc:0;
   const flag=missing?'لم يعد متوفرًا في المتجر':oos?'نفدت الكمية':zero?'السعر عند التأكيد':'';
   return`<div class="cart-item ${valid?'':'invalid'}">
    <button class="check ${i.selected&&valid?'on':''}" data-act="toggle-item" data-i="${ix}" aria-label="تحديد الصنف" ${valid?'':'disabled'}>${i.selected&&valid?'✓':''}</button>
    <span class="im">${imgTag((p&&p.image)||i.image,160,i.name,p?p.updatedAt:'')}</span>
    <div class="cart-info"><div class="nm">${esc(i.name||(p&&p.name)||'منتج')}</div>
     <div class="meta">${[i.size&&('المقاس: '+i.size),i.color].filter(Boolean).map(esc).join(' • ')}</div>
     ${flag?`<div class="cart-flag">${flag} — لن يُحتسب في الطلب</div>`:''}
     <div class="price-row cart-price"><span class="price ${old?'sale':''}"><span class="num">${fmt(unit*i.qty)}</span> ل.س</span>${old?`<span class="old-price"><span class="num">${fmt(old*i.qty)}</span> ل.س</span><span class="off-badge" style="position:static">-${disc}%</span>`:''}</div>
     ${i.qty>1?`<div class="unit-price">سعر القطعة <span class="num">${fmt(unit)}</span> ل.س</div>`:''}</div>
    <div class="side"><button class="del-btn" data-act="del-item" data-i="${ix}" aria-label="حذف">${I.trash}</button>
     <span class="qty"><button data-act="cart-qty" data-i="${ix}" data-d="1">+</button><b class="num">${i.qty}</b>
     <button data-act="cart-qty" data-i="${ix}" data-d="-1">−</button></span></div></div>`}).join('')}
  ${maybeHtml(new Set(state.cart.map(i=>i.id)))}
  <div style="height:56px"></div>`
 :`<div class="empty"><div class="big">سلتك فارغة</div>أضف قطعك المفضلة وارجع هنا لإتمام الطلب.
   <br><br><button class="btn" data-act="home">تصفح المتجر</button></div>`;
 return shell(`<div class="page-title"><h1>سلة المشتريات</h1>
  ${state.cart.length?'<button class="clear" data-act="clear-cart">إفراغ السلة</button>':''}
  <button class="icon-btn round" data-act="back" aria-label="رجوع">✕</button></div>
  <div><a class="track-chip" href="#/track">طلباتي ${I.chevL}</a></div>
  <div class="steps"><span><b class="num">1</b> مراجعة القطع</span><span class="step-sep" aria-hidden="true">${I.chevL}</span><span><b class="num">2</b> بيانات التوصيل</span><span class="step-sep" aria-hidden="true">${I.chevL}</span><span><b class="num">3</b> تثبيت الطلب</span></div>
  ${inner}`,'cart',state.cart.length?`<div class="cart-bar"><div class="in">
   <button class="check ${allSel?'on':''}" data-act="select-all">${allSel?'✓':''}</button><b>الكل</b>
   <span class="total"><span class="num">${fmt(t.total)}</span> ل.س</span>
   <button class="btn" data-act="go" data-hash="#/checkout" ${t.count?'':'disabled'}>إتمام الطلب (<span class="num">${t.count}</span>)</button>
  </div></div>`:'' )}
const SY_FLAG=`<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#fff"/><rect width="24" height="5.4" fill="#007a3d"/><rect y="10.6" width="24" height="5.4" fill="#000"/><g fill="#ce1126"><path d="M5 6.6l.55 1.15 1.25.15-.95.85.25 1.25L5 9.35 3.9 10l.25-1.25-.95-.85 1.25-.15Z"/><path d="M12 6.6l.55 1.15 1.25.15-.95.85.25 1.25L12 9.35 10.9 10l.25-1.25-.95-.85 1.25-.15Z"/><path d="M19 6.6l.55 1.15 1.25.15-.95.85.25 1.25L19 9.35 17.9 10l.25-1.25-.95-.85 1.25-.15Z"/></g></svg>`;
function checkoutHtml(){
 const t=cartTotals(),d=state.draft;
 if(!selItems().length)return shell(`<div class="empty"><div class="big">لا أصناف محددة</div>
  حدّد أصناف سلتك أولًا لإتمام الطلب.<br><br><button class="btn" data-act="go" data-hash="#/cart">العودة للسلة</button></div>`,'cart');
 const shamOk=t.allGlobal;
 return shell(`<div class="page-title"><h1>إتمام الطلب</h1>
  <button class="icon-btn round" data-act="back" aria-label="رجوع" style="margin-inline-start:auto">✕</button></div>
 <div class="steps"><span><b class="num">1</b> مراجعة القطع</span><span class="step-sep" aria-hidden="true">${I.chevL}</span><span><b class="num">2</b> بيانات التوصيل</span><span class="step-sep" aria-hidden="true">${I.chevL}</span><span><b class="num">3</b> تثبيت الطلب</span></div>
 <form class="panel" data-form="checkout" style="border-radius:18px;padding:16px;position:relative">
  <input class="hp" name="company_website" tabindex="-1" autocomplete="off" aria-hidden="true">
  <div class="coupon-row"><input name="coupon" placeholder="كود الخصم (إن وُجد)" value="${esc(d.coupon)}">
   <button type="button" data-act="coupon">تطبيق</button></div>
  <div data-coupon-msg>${state.couponApplied?`<p style="color:var(--brand);font-weight:800;font-size:12.5px">طُبّق الكوبون: خصم <span class="num">${state.couponApplied.percent}%</span></p>`:''}</div>
  <div class="total-row"><span>الإجمالي المطلوب</span><span><span class="num">${fmt(t.total)}</span> ل.س</span></div>
  ${t.discount?`<p style="color:var(--muted);font-size:12px;margin:8px 0 0">قبل الخصم: <span class="old-price"><span class="num">${fmt(t.sub)}</span> ل.س</span> · وفّرت <span class="num">${fmt(t.discount)}</span> ل.س</p>`:''}
  <div class="info-box" style="margin:13px 0">الأسعار بالليرة السورية (ل.س) فقط · الشحن الداخلي غير مجاني — يبدأ عادةً من ${rangeHtml(150,180)} ل.س للطرود الصغيرة عند الاستلام من المكتب (ويزيد بحسب الوزن والحجم أو التوصيل لباب البيت والمحافظة)، ونثبّته معك بدقة قبل تأكيد الطلب.</div>
  ${t.mixed?`<div class="info-box" style="margin-bottom:13px">طلبك فيه منتجات محلية وعالمية معًا؛ شام كاش متاح عندما تكون كل الأصناف المحددة عالمية. يمكنك تثبيت الطلب والتنسيق المباشر، أو فصل العالمي بطلب مستقل للدفع الفوري.</div>`:''}
  <div class="field"><label>الاسم الكامل</label>
   <input name="name" required autocomplete="name" placeholder="الاسم الكامل" value="${esc(d.name||state.profile.name||'')}"></div>
  <div class="field"><label>رقم الهاتف / واتساب</label>
   <div class="phone-row">${d.intl?'':`<span class="flag-box">${SY_FLAG} سوريا</span>`}
   <input name="phone" required inputmode="tel" dir="ltr" style="text-align:left" placeholder="${d.intl?'+90 5xx xxx xx xx':'09xxxxxxxx'}" value="${esc(d.phone||state.profile.phone||'')}"></div>
   <button type="button" class="link-btn" data-act="intl-phone">${d.intl?'رقمي سوري':'رقمي غير سوري'}</button></div>
  <div class="field"><label>المحافظة</label>
   <select name="gov">${GOVS.map(g=>`<option ${((d.gov||state.gov)===g)?'selected':''}>${g}</option>`).join('')}</select></div>
  <div class="field"><label>العنوان والتفاصيل</label>
   <input name="address" required placeholder="المحافظة، الحي، أقرب نقطة علام" value="${esc(d.address||state.profile.address||'')}"></div>
  <div class="field"><label>ملاحظات إضافية (اختياري)</label>
   <textarea name="notes" placeholder="مثال: لون بديل أو وقت مناسب للتوصيل">${esc(d.notes)}</textarea></div>
  <div class="opt-title" style="margin-top:6px">طريقة إتمام الطلب</div>
  <button type="button" class="pay-opt ${d.method==='direct'?'on':''}" data-act="method" data-v="direct">
   <span class="check ${d.method==='direct'?'on':''}">${d.method==='direct'?'✓':''}</span>
   <span><span class="t">${shamOk?'الخيار الأسهل والمرن: ثبّت طلبك مباشرة داخل التطبيق':'تثبيت الطلب والتنسيق مع المتجر — المنتج المحلي بلا دفع مباشر'}</span>
   <span class="s" style="display:block">${shamOk?'نراجع المقاس واللون وأجور الشحن ونؤكدها معك قبل أي تنفيذ نهائي.':'للمنتجات المحلية لا يوجد دفع مباشر داخل المتجر؛ نراجع المقاس واللون وأجور الشحن ونؤكدها معك، والدفع والتنسيق يتمّان مع فريق المتجر.'}</span></span></button>
  ${shamOk?`<button type="button" class="pay-opt ${d.method==='shamcash'?'on':''}" data-act="method" data-v="shamcash">
   <span class="check ${d.method==='shamcash'?'on':''}">${d.method==='shamcash'?'✓':''}</span>
   <img class="sham-pay-icon" src="/img/shamcash-logo.jpg" alt="شام كاش">
   <span><span class="t">الدفع الفوري عبر شام كاش (للمنتجات العالمية فقط)</span>
   <span class="s" style="display:block">طلبك عالمي: يمكنك الدفع الفوري عبر شام كاش أو تثبيت الطلب والتنسيق المباشر مع فريق المتجر.</span></span></button>
  ${d.method==='shamcash'?shamHtml(t):''}`:''}
  <label class="consent"><input type="checkbox" name="consent" ${d.consent?'checked':''}>
   <span>قرأتُ وأوافق على <a href="/terms.html" style="color:var(--brand);font-weight:800">الشروط والأحكام</a> و<a href="/privacy.html" style="color:var(--brand);font-weight:800">سياسة الخصوصية</a> قبل تثبيت الطلب</span></label>
  <div class="ts-slot" data-ts></div>
  <p class="err" data-form-err hidden></p>
  <div class="confirm-bar"><button class="btn" type="submit" ${state.placing?'disabled':''}>
   ${I.shield} تأكيد الطلب • <span class="num">${fmt(t.total)}</span> ل.س</button></div>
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
function shamHtml(t){
 const acc=shamAccount(cfg().shamCashName,cfg().shamCashNumber,cfg().shamCashQr)
  +shamAccount(cfg().shamCashName2,cfg().shamCashNumber2,cfg().shamCashQr2);
 return`<div class="sham-box" style="margin-bottom:13px">
  <img class="logo" src="/img/shamcash-logo.jpg" alt="شام كاش">
  ${acc||'<p style="font-weight:800">بيانات شام كاش غير مهيأة حاليًا؛ تواصل معنا قبل التحويل.</p>'}
  <p style="font-size:12.5px;color:var(--muted);line-height:1.8">حوّل <b><span class="num">${fmt(t.total)}</span> ل.س</b>، وتأكد داخل تطبيق شام كاش من اسم المستلم الظاهر لك قبل تأكيد التحويل، ثم أدخل رقم العملية وأرفق صورة الإشعار.</p>
  <div class="field" style="text-align:start"><label>رقم عملية شام كاش</label>
   <input name="shamRef" inputmode="numeric" placeholder="رقم العملية" value="${esc(state.draft.shamRef)}"></div>
  <div class="field" style="text-align:start"><label>صورة إشعار التحويل</label>
   <label class="file-btn">اختر صورة إشعار موجودة<input type="file" name="shamReceipt" accept="image/*" class="file-input"></label>
   <span class="file-name" data-file-name>لم تُختر صورة بعد</span></div></div>`}
/* ---------- حساب وتتبع ---------- */
function accountHtml(){const u=state.user,p=state.profile;
 return shell(`<div class="page-title"><h1>حسابي</h1></div>
 <div class="account-hero"><img src="/icon-96.png" alt="">
  <div><div class="t">${u?('أهلاً، '+esc(u.name||u.email||'')):'تسجيل الدخول'}</div>
  <div class="s">${u?esc(u.email||''):'تسجيل الدخول إلى حسابك في <span class="brand-ar">تريند <span class="ab">أَب</span></span>'}</div></div></div>
 <div class="panel">
  ${u?`<button class="btn ghost" data-act="signout" style="width:100%">تسجيل الخروج</button>`
  :`<p style="font-weight:800;font-size:13.5px;margin-top:0">التسجيل عبر Google أو البريد الإلكتروني فقط</p>
   ${authConfigured()?'':'<div class="info-box" style="margin-bottom:12px">تسجيل الدخول غير مهيأ حاليًا في إعدادات المتجر. التسوق والطلب يعملان كاملًا دون حساب، وسنفعّله فور اكتمال الإعداد.</div>'}
   <label class="consent" style="margin-bottom:12px"><input type="checkbox" data-auth-consent>
    <span>أوافق على <a href="/terms.html" style="color:var(--brand);font-weight:800">الشروط والأحكام</a> و<a href="/privacy.html" style="color:var(--brand);font-weight:800">سياسة الخصوصية</a></span></label>
   <button class="google-btn" data-act="google" ${authConfigured()?"":"disabled"}><svg width="19" height="19" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg> المتابعة عبر Google</button>
   <p style="text-align:center;color:var(--muted);font-size:12px">الدخول اختياري؛ التسوق والطلب يعملان كاملًا دون حساب</p>
   <details class="acc"><summary>الدخول بالبريد الإلكتروني</summary>
    <form data-form="email-auth" style="margin-top:12px">
     <div class="field"><label>البريد الإلكتروني</label><input name="email" type="email" required dir="ltr" style="text-align:left"></div>
     <div class="field"><label>كلمة المرور</label><input name="password" type="password" required minlength="6"></div>
     <div style="display:flex;gap:9px"><button class="btn" type="submit" name="mode" value="in" style="flex:1" ${authConfigured()?"":"disabled"}>دخول</button>
     <button class="btn ghost" type="submit" name="mode" value="up" style="flex:1" ${authConfigured()?"":"disabled"}>إنشاء حساب</button></div>
     <button type="button" class="link-btn" data-act="reset-pass" ${authConfigured()?"":"disabled"}>نسيت كلمة المرور؟ أرسل رابط الاستعادة</button>
     <p class="err" data-auth-err hidden></p></form></details>`}
 </div>
 <form class="panel" data-form="profile">
  <div class="opt-title" style="margin-top:0">بياناتي للتوصيل</div>
  <div class="field"><label>الاسم الكامل</label><input name="name" value="${esc(p.name||'')}" placeholder="الاسم الكامل"></div>
  <div class="field"><label>رقم الهاتف / واتساب (للتوصيل فقط)</label><input name="phone" inputmode="tel" dir="ltr" style="text-align:left" value="${esc(p.phone||'')}" placeholder="09xxxxxxxx"></div>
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
 const last4=String(state.profile.phone||state.draft.phone||'').replace(/\D/g,'').slice(-4);if(last4.length<4)return;
 let changed=false;
 for(const o of state.orders){if(orderStage(o.status)<0||orderStage(o.status)>=4)continue;
  try{const d=await fetchJson(orderBase()+'/api/order-status',{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({id:o.id,phoneLast4:last4})},8000);
   const st=d&&(d.status||d.order?.status);if(st&&st!==o.status){o.status=st;changed=true}
   const srvItems=d&&(d.items||d.order?.items);
   if(Array.isArray(srvItems)&&srvItems.length&&!o.items?.length){o.items=srvItems;changed=true}}catch(e){}}
 if(changed){lsSet(K.orders,state.orders);if(state.route.name==='track')render()}}
function trackHtml(){setTimeout(syncOrders,0);const jo=state.justOrdered;
 return shell(`${jo?`<div class="success-hero">
  <span class="success-check"><svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M15 27l7.5 7.5L37 19"/></svg></span>
  <h1>تم استلام طلبك بنجاح</h1>
  <p>سنؤكد المقاس واللون والشحن معك قبل التنفيذ</p>
  <div class="success-meta"><span dir="ltr">${esc(jo.id)}</span><i></i>
  <span>الإجمالي <b class="num">${fmt(jo.total||0)}</b> ل.س</span><i></i><span>قيد المراجعة</span></div>
  <div class="success-btns"><button class="btn" data-act="home">متابعة التسوق</button>
  <button class="btn ghost" data-act="success-dismiss">حسنًا</button></div></div>`:''}
 <div class="page-title"><h1>طلباتي</h1></div>
 ${state.orders.length?state.orders.slice().reverse().map(o=>`<div class="order-card">
  <div style="display:flex;justify-content:space-between;gap:10px"><b dir="ltr">${esc(o.id)}</b>
  <span class="count-chip">${esc(o.status||'قيد المراجعة')}</span></div>
  <p style="color:var(--muted);font-size:12.5px;line-height:1.9;margin:8px 0 0">
  ${o.date?'التاريخ: <span class="num" dir="ltr">'+fmtDate(o.date)+'</span><br>':''}
  الإجمالي: <b><span class="num">${fmt(o.total||0)}</span> ل.س</b></p>
  ${Array.isArray(o.items)&&o.items.length?`<div class="order-items">${o.items.map(it=>`<button class="order-item" data-act="open-product" data-id="${esc(it.id||it.productId||'')}">
   ${imgTag(it.image||'',160,it.name||'منتج')}
   <span><b>${esc(it.name||'منتج')}</b>
   <small>${[it.color?'اللون: '+esc(it.color):'',it.size?'المقاس: '+esc(it.size):'','الكمية: '+(it.qty||1),
    it.origin==='global'?'عالمي':'محلي'].filter(Boolean).join(' · ')}</small>
   ${it.unit?`<small>سعر القطعة: ${fmt(it.unit)} ل.س · المجموع: ${fmt(it.unit*(it.qty||1))} ل.س</small>`:''}
   </span></button>`).join('')}</div>`:''}
  ${orderStage(o.status)===0?`<button class="btn ghost cancel-order" data-act="cancel-order" data-id="${esc(o.id)}">إلغاء الطلب</button>
  <p class="cancel-note">يمكنك الإلغاء فقط ما دام الطلب قيد المراجعة؛ بعد تم التأكيد لا يمكن إلغاؤه.</p>`
  :orderStage(o.status)>=1?'<p class="cancel-note">تم تأكيد الطلب، لذلك لا يمكن إلغاؤه من هنا.</p>':''}</div>`).join('')
 :`<div class="empty"><div class="big">لا طلبات محفوظة على هذا الجهاز</div>
   طلباتك القادمة ستظهر هنا لتتبعها.</div>`}
 <form class="panel" data-form="track">
  <div class="opt-title" style="margin-top:0">تتبع طلب برقمه</div>
  <div class="field"><label>رقم الطلب</label><input name="id" required dir="ltr" style="text-align:left" placeholder="ORD-XXXXXXXXXX"></div>
  <div class="field"><label>آخر 4 أرقام من هاتفك</label><input name="phoneLast4" required inputmode="numeric" maxlength="4" dir="ltr" style="text-align:left" placeholder="1234"></div>
  <button class="btn" type="submit" style="width:100%">تتبع الطلب</button>
  <p data-track-result style="font-weight:800;font-size:13px;line-height:1.9"></p></form>`,'account')}


/* ---------- طلب عالمي / مساعد / دردشة / تنبيهات / بحث صور (عقود الملفات القديمة) ---------- */
const clientId=()=>{try{let id=localStorage.getItem('bushra_client_id_v1')||'';
 if(!/^c_[a-f0-9]{32,64}$/i.test(id)){const b=new Uint8Array(16);crypto.getRandomValues(b);
  id='c_'+[...b].map(x=>x.toString(16).padStart(2,'0')).join('');localStorage.setItem('bushra_client_id_v1',id)}
 return id.toLowerCase()}catch(e){return 'c_'+Date.now().toString(16).padStart(32,'0')}};
const apiBase=()=>String(cfg().pushWorkerUrl||'https://trendab-push.trendab-store.workers.dev').replace(/\/$/,'');
const apkUrl=()=>safeUrl(cfg().apkDownloadUrl)||'https://trendab-push.trendab-store.workers.dev/TrendAB.apk';
const workerBase=(u,fallback)=>{try{const x=new URL(String(u||'').trim());
 if(x.protocol==='https:'&&(/\.workers\.dev$/i.test(x.hostname)||x.origin===location.origin))return x.href.replace(/\/$/,'')}catch(e){}
 return fallback};
const aiBase=()=>workerBase(cfg().aiProxyUrl,'https://trendab-ai.trendab-store.workers.dev');
/* ووركر v79 (trendab-ai): المساعد على الجذر، والطلبات على /api/create-order و/api/order-status.
   الدردشة والإشعارات تبقى على ووركر push المنفصل. لا أسرار في العميل إطلاقًا. */
const orderBase=()=>workerBase(cfg().apiBase,aiBase());
function pageHead(title,sub=''){return`<div class="page-title"><button class="icon-btn round" data-act="back" aria-label="رجوع">${I.backR}</button><div><h1>${title}</h1>${sub?`<p class="page-sub">${sub}</p>`:''}</div></div>`}
const svcHead=(img,title,sub,status='')=>`<div class="svc-head">
 <button class="svc-back" data-act="back" aria-label="رجوع">${I.backR}</button>
 <span class="svc-ava"><img src="${img}" alt=""></span>
 <span class="svc-txt"><b>${title}</b><small>${sub}</small>
 ${status?`<small class="svc-status" data-chat-status><i></i>${esc(status)}</small>`:''}</span>
 <span class="svc-brand" dir="ltr">Trend<b>AB</b></span></div>`;
function globalHtml(){const st=state.globalStore||'shein';
 return shell(`${pageHead('طلب عالمي وتواصي','اختر المتجر، الصق الرابط، وعبّئ المقاس واللون والعدد')}
 <div class="global-stores">
  <button class="store-open shein" data-act="open-store" data-store="shein"><b dir="ltr">تصفّح SHEIN</b></button>
  <button class="store-open ali" data-act="open-store" data-store="aliexpress"><b dir="ltr">تصفّح AliExpress</b></button></div>
 <form class="panel feature-form" data-form="global-order">
  <div class="seg">${[['shein','SHEIN'],['aliexpress','AliExpress'],['other','متجر آخر']].map(([k,t])=>`<button type="button" class="${st===k?'on':''}" data-act="global-select" data-store="${k}">${t}</button>`).join('')}</div>
  <input type="hidden" name="store" value="${st}">
  <div class="field"><label>رابط المنتج</label><div class="paste-row"><input name="url" required dir="ltr" style="text-align:left" placeholder="${st==='aliexpress'?'https://ar.aliexpress.com/item/...':'https://ar.shein.com/...'}"><button type="button" class="btn ghost" data-act="paste-url">لصق</button></div></div>
  <div class="form-grid"><div class="field"><label>المقاس</label><input name="size" placeholder="مثال: M"></div>
  <div class="field"><label>اللون / الموديل</label><input name="color" placeholder="مثال: أسود"></div>
  <div class="field"><label>العدد</label><input name="qty" type="number" min="1" max="99" value="1" inputmode="numeric"></div></div>
  <div class="field"><label>ملاحظات (اختياري)</label><textarea name="notes" placeholder="أي تفصيل يساعدنا بتأكيد الطلب"></textarea></div>
  <div class="form-grid"><div class="field"><label>اسمك</label><input name="name" value="${esc(state.profile.name||'')}" placeholder="الاسم الكامل"></div>
  <div class="field"><label>رقم الهاتف</label><input name="phone" dir="ltr" style="text-align:left" value="${esc(state.profile.phone||'')}" placeholder="09xxxxxxxx"></div></div>
  <p class="err" data-global-err hidden></p>
  <button class="btn feature-submit" type="submit">إرسال الطلب للإدارة</button>
  <button class="btn ghost feature-submit" type="button" data-act="global-wa">إرسال عبر واتساب بدلًا من ذلك</button>
 </form>`,'home')}
/* عقل المتجر الحي: خريطة كاملة مختصرة + تفاصيل الأقرب للسؤال وذاكرة المحادثة.
   أي قسم أو منتج جديد يضيفه الأدمن يدخل تلقائيًا من الكتالوج نفسه، بلا قائمة ثابتة. */
const aiProductLite=p=>{const pr=priceOf(p);return{id:p.id,name:p.name,category:p.category,sub:p.subCategory,
 alsoIn:p.alsoIn||[],priceSyp:pr.cur,priceText:fmt(pr.cur)+' ل.س',
 oldPriceText:pr.old?fmt(pr.old)+' ل.س':'',discount:pr.disc,sizes:p.sizes||[],colors:colorsOf(p),
 origin:isGlobal(p)?'global':'local',brand:p.brand||'',desc:String(p.desc||'').slice(0,220),
 specs:String(p.specs||'').slice(0,220),inStock:p.inStock!==false,updatedAt:p.updatedAt||0}};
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
 const scored=pool.map(p=>({p,score:toks.reduce((a,t)=>a+(normSearch(p.name+' '+p.category+' '+p.subCategory+' '+(p.alsoIn||[]).join(' ')+' '+p.brand+' '+p.desc+' '+p.specs+' '+colorsOf(p).join(' ')+' '+(p.sizes||[]).join(' ')).includes(t)?1:0),0)}))
  .sort((a,b)=>b.score-a.score||priceOf(a.p).cur-priceOf(b.p).cur).map(x=>x.p);
 const union=[...ids.map(id=>state.byId.get(String(id))).filter(Boolean),...scored.slice(0,28),
  ...[...pool].sort((a,b)=>priceOf(a).cur-priceOf(b).cur).slice(0,6),
  ...pool.filter(p=>priceOf(p).disc).sort((a,b)=>priceOf(b).disc-priceOf(a).disc).slice(0,6),
  ...[...pool].sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0)).slice(0,6)];
 return[...new Map(union.map(p=>[p.id,p])).values()].slice(0,42).map(aiProductLite)};
/* منتجات محلية دائمًا مع رد المساعد، حتى لو الووركر ما رجّع أرقام منتجات */
const aiLocalProducts=q=>{const stop=new Set(['بدي','اريد','أريد','شو','عندكم','اقترح','لي','المنتجات','منتج','ارخص','أرخص','رخيص','سعر','اسعار','أسعار','في','من','على','هل','يوجد','عرض','عروض','تخفيضات','اطلاله','إطلالة']);
 const toks=normSearch(q).replace(/[؟?!.,،؛:()\[\]{}'"«»]/g,' ').split(/\s+/).filter(x=>x.length>1&&!stop.has(x));
 const cheap=/ارخص|رخيص|تخفيض|عرض/.test(normSearch(q));
 const scored=state.products.filter(p=>p.inStock!==false).map(p=>({p,score:toks.reduce((a,t)=>
  a+(normSearch(p.name+' '+p.category+' '+(p.subCategory||'')+' '+(p.brand||'')+' '+(p.desc||'')).includes(t)?1:0),0)}));
 const hits=scored.filter(x=>x.score>0).sort((a,b)=>b.score-a.score||priceOf(a.p).cur-priceOf(b.p).cur);
 if(hits.length)return hits.slice(0,4).map(x=>x.p);
 if(cheap||/اقترح|اطلاله/.test(normSearch(q)))
  return[...scored].sort((a,b)=>priceOf(a.p).cur-priceOf(b.p).cur).slice(0,4).map(x=>x.p);
 return[]};
/* أزرار التواصل بس عند الطلب: الزبون طلبها، أو طلب معيّن/عالمي، أو المساعد عجز */
const aiWantsContact=q=>/واتساب|تواصل|اداره|الإدارة|موظف|بشري|انسان|إنسان|تواصي|عالمي|شي ان|shein|علي اكسبريس|aliexpress|رابط منتج|طلب خاص|اطلب لي|بدي اطلب|بدي أطلب|وفروا|توفير موديل/.test(normSearch(q));
/* الاحتياطي المحلي معلن دائمًا: لا يدّعي أنه المساعد الكامل ولا أن بياناته محدّثة */
const aiFallbackKind=()=>navigator.onLine===false?'offline':state.aiFallback;
function aiFallbackHtml(){const kind=aiFallbackKind();if(!kind)return'';
 const offline=kind==='offline';
 return`<div class="ai-fallback" role="status" aria-live="polite"><span class="ai-fallback-dot" aria-hidden="true"></span>
  <span><b>وضع احتياطي مؤقت</b>
  <small>${offline?'الاتصال مقطوع حاليًا، فأعرض لك نتائج من نسخة المتجر المحفوظة على جهازك. قد لا تكون الأسعار أو التوفر محدّثة، وسأعود للمساعد الكامل تلقائيًا عند رجوع الإنترنت.':'تعذّر الوصول للمساعد الكامل حاليًا، فأعرض لك نتائج من منتجات المتجر على جهازك. قد لا تكون الأسعار أو التوفر محدّثة، وسأعود للمساعد الكامل تلقائيًا عند توفره.'}</small></span></div>`}
function aiHtml(){const msgs=state.aiMsgs.length?state.aiMsgs:[{role:'bot',text:'أهلًا بك في TrendAB، معك تريند، رفيقك بالتسوق. اسألني عن منتج أو مقاس أو أرخص الخيارات، وبساعدك تختار الصح. وهي أرخص خيارات عندنا هلق:',products:aiLocalProducts('أرخص المنتجات')}];
 return shell(`${svcHead('/img/ai-logo.png','مساعد تريند أَب','رفيقك بالتسوق · اختيار ومقاس وسعر')}
 ${aiFallbackHtml()}
 <div class="chat-box" data-ai-box>${msgs.map(m=>m.role==='user'
  ?`<div class="msg-row me"><div class="bubble me">${esc(m.text).replace(/\n/g,'<br>')}</div></div>`
  :`<div class="msg-row"><span class="msg-ava"><img src="/img/ai-logo.png" alt=""></span><div class="bubble them">${m.local?'<span class="ai-local-badge">نتيجة احتياطية من جهازك</span>':''}${esc(m.text).replace(/\n/g,'<br>')}
 ${m.products?.length?`<div class="ai-products">${m.products.map(p=>`<button data-act="open-product" data-id="${esc(p.id)}">${imgTag(p.image,160,p.name,p.updatedAt)}<span>${esc(p.name)}<b>${fmt(priceOf(p).cur)} ل.س</b></span></button>`).join('')}</div>`:''}
 ${m.contact?`<div class="ai-actions">
  <button data-act="go" data-hash="#/chat">${I.chat} دردشة الإدارة</button>
  <a href="${esc(waLink('مرحبًا تريند أَب، أحتاج مساعدة'))}" target="_blank" rel="noopener">${I.wa} واتساب</a>
  <button data-act="go" data-hash="#/global">طلب عالمي وتواصي</button></div>`:''}</div></div>`).join('')}
 ${state.aiBusy?'<div class="msg-row"><span class="msg-ava"><img src="/img/ai-logo.png" alt=""></span><div class="bubble them typing">جارٍ التفكير…</div></div>':''}</div>
 <div class="quick-prompts">${['أرخص المنتجات','اقترح لي إطلالة','بدي أرخص فستان','شو عندكم ساعات؟'].map(q=>`<button data-act="ai-quick" data-q="${q}">${q}</button>`).join('')}</div>
 <form class="composer" data-form="ai"><input name="q" required placeholder="اسأل مساعد تريند أَب…" autocomplete="off"><button class="btn" type="submit" ${state.aiBusy?'disabled':''}>إرسال</button></form>`,'home')}
let lastAiQ='',lastAiAt=0;
function aiLocalReply(q,kind){const offline=kind==='offline',nq=normSearch(q);
 state.aiFallback=kind;
 /* سياسة ثابتة حتى بالاحتياطي: لا إرجاع ولا استبدال، والعالمي خصوصًا بعد تثبيت الشراء */
 if(/ارجاع|استرجاع|استبدال|ارجع|رجع|استبدل|بدل المقاس|تبديل المقاس|return|refund|exchange/.test(nq)){
  const global=/عالمي|تواصي|استيراد|شي ان|shein|علي اكسبريس|aliexpress|global/.test(nq);
  state.aiMsgs.push({role:'bot',local:true,products:[],contact:!offline,text:global
   ?LEGAL.returnPolicy
   :LEGAL.returnPolicy});
  return}
 if(/الغاء|الغي|إلغاء|cancel/.test(nq)){
  state.aiMsgs.push({role:'bot',local:true,products:[],contact:!offline,
   text:'الإلغاء مجاني قبل تثبيت الطلب وتأكيده مع الإدارة. بعد التثبيت ما بينلغى الطلب، فالأفضل تأكيد المقاس واللون والموديل قبل التثبيت.'});
  return}
 const policy=(text,contact=true)=>{state.aiMsgs.push({role:'bot',local:true,products:[],contact:!offline&&contact,text});return true};
 if(/شام كاش|دفع|payment|pay|cash/.test(nq)&&!/فستان|ساعه|منتج|بدي|عندكم/.test(nq))
  return policy('المنتج المحلي ما فيه دفع مباشر: بتثبّت الطلب بالمتجر ومننسّق معك. شام كاش بتظهر بس بالصفحة الأخيرة إذا كل المنتجات المختارة عالمية، وإذا الطلب مختلط محلي وعالمي الأفضل فصل العالمي بطلب مستقل للدفع الفوري.');
 if(/توصيل|شحن|delivery|shipping/.test(nq)&&!/فستان|ساعه|منتج|بدي|عندكم/.test(nq))
  return policy('التوصيل المحلي للمحافظات السورية الـ14 ومدته عادة 3–5 أيام عمل، والشحن الداخلي مو مجاني: بيبدأ عادة من 150–180 ل.س للطرود الصغيرة عند الاستلام من المكتب وبيزيد حسب الوزن والحجم والمحافظة والتوصيل لباب البيت، ومنأكّد الأجور قبل تثبيت الطلب. العالمي بالطلب ومدته أطول بلا مدة ثابتة، وسعره يشمل الوصول لحلب فقط ولا يشمل الشحن الداخلي.');
 if(/خصوصيه|بياناتي|حذف بيانات|privacy|delete my data/.test(nq))
  return policy(LEGAL.assistantPrivacy+' بيانات الطلب تُستخدم بس لتجهيز الطلب وتوصيله، وما منبيعها. لتعديل أو حذف بياناتك ابعت «طلب حذف بياناتي» للإدارة من نفس الرقم أو البريد، ومنعالج الطلب خلال 30 يوم عمل كحد أقصى.');
 if(/تسجيل|حساب|دخول|login|account/.test(nq)&&!/فستان|ساعه|منتج/.test(nq))
  return policy('الحساب اختياري وبتقدر تتسوق بلا حساب. تسجيل الدخول بجوجل أو البريد الإلكتروني فقط، وما في تسجيل برقم هاتف.');
 if(/تتبع|حاله الطلب|وين طلبي|track/.test(nq))
  return policy('بتقدر تتابع حالة طلبك من «طلباتي» داخل المتجر. والإلغاء متاح بس والطلب لسا قيد المراجعة وقبل تثبيته وتأكيده مع الإدارة.');
 if(/كفاله|ضمان|warranty|guarantee/.test(nq))
  return policy('ما في كفالة استخدام على الألبسة، والمنتجات العالمية وطلبات الاستيراد بلا كفالة بعد تثبيت الشراء. الاستثناء الوحيد منتج محلي وصل خاطئ كليًا أو متضرر عن المتفق عليه: تواصل مع الإدارة خلال 24 ساعة من الاستلام مع صورة واضحة.');
 if(/تقييم|نجوم|rating|review/.test(nq))
  return policy('حاليًا ما في تقييمات منشورة للمنتجات، فما رح اخترع لك رقم تقييم. بساعدك بالمقاس واللون والسعر والمواصفات الموجودة فعليًا بالمتجر.');
 const hits=aiLocalProducts(q);
 state.aiMsgs.push({role:'bot',local:true,text:hits.length
  ?'وجدت لك هذه الخيارات من نسخة المتجر المحفوظة على جهازك:'
  :(offline?'لم أجد مطابقة واضحة في النسخة المحفوظة على جهازك. عند رجوع الإنترنت اسألني من جديد وسأبحث لك بالمساعد الكامل.'
           :'لم أجد مطابقة واضحة عندي. اسأل الإدارة مباشرة وهي بتساعدك بالطلب المعيّن:'),
  products:hits,contact:!offline&&(aiWantsContact(q)||!hits.length)})}
async function askAi(q){q=String(q||'').trim();if(!q||state.aiBusy)return;
 if(q===lastAiQ&&Date.now()-lastAiAt<2500)return;lastAiQ=q;lastAiAt=Date.now();
 state.aiMsgs.push({role:'user',text:q});
 /* بلا إنترنت: احتياطي محلي فوري ومعلن، بلا انتظار وهمي للووركر */
 if(navigator.onLine===false){aiLocalReply(q,'offline');
  if(state.route.name==='ai')render();return}
 state.aiBusy=true;render();
 const history=state.aiMsgs.slice(-10,-1).map(m=>({role:m.role==='user'?'user':'model',text:m.text,productIds:(m.products||[]).map(p=>p.id)}));
 const lastIds=[...new Set(history.flatMap(m=>m.productIds||[]))].slice(-12);
 try{const d=await fetchJson(aiBase(),{method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({message:q,history,catalog:aiCatalog(q,lastIds),storeBrain:aiStoreBrain(),brand:'TrendAB',
   currency:'SYP',deliveryText:'المحلي 3-5 أيام عمل للمحافظات الـ14، والعالمي بالطلب ومدة أطول بلا مدة ثابتة',govEta:{},memory:{lastProductIds:lastIds,catalogVersion:state.version||'',partial:!!state.partial}})},28000);
  let reply=String(d.reply||'').trim(),ids=Array.isArray(d.productIds)?d.productIds:[];
  if(reply.startsWith('{')){try{const j=JSON.parse(reply);reply=j.reply||reply;ids=j.productIds||ids}catch(e){}}
  if(!reply)throw new Error('empty');
  state.aiFallback='';
  const prods=[...new Map([...ids.map(id=>state.byId.get(String(id))).filter(Boolean),...aiLocalProducts(q)].map(p=>[p.id,p])).values()].slice(0,4);
  state.aiMsgs.push({role:'bot',text:reply.slice(0,1500),products:prods,
   contact:aiWantsContact(q)||!prods.length});
 }catch(e){aiLocalReply(q,navigator.onLine===false?'offline':'service')}
 state.aiBusy=false;if(state.route.name==='ai')render()}
function chatHtml(){const msgs=state.chatMsgs;
 return shell(`${svcHead('/icon-96.png','رسائل المتجر','إدارة تريند أَب · الرد يصلك هنا',state.chatStatus||'جارٍ الاتصال…')}
 <div class="chat-box" data-chat-box>${msgs.length?msgs.map(m=>m.sender==='customer'
  ?`<div class="msg-row me"><div class="bubble me">
 ${m.image?`<img class="chat-img" src="${esc(m.image)}" alt="صورة مرسلة">`:''}${esc(m.text||'').replace(/\n/g,'<br>')}
 <small>${m.ts?fmtDate(m.ts):esc(m.time||'')}</small></div></div>`
  :`<div class="msg-row"><span class="msg-ava"><img src="/icon-96.png" alt=""></span><div class="bubble them">
 ${m.image?`<img class="chat-img" src="${esc(m.image)}" alt="صورة مرسلة">`:''}${esc(m.text||'').replace(/\n/g,'<br>')}
 <small>${m.ts?fmtDate(m.ts):esc(m.time||'')}</small></div></div>`).join(''):'<div class="empty"><div class="big">ابدأ المحادثة</div>اكتب استفسارك وسيصل للإدارة مباشرة.</div>'}</div>
 <form class="composer" data-form="admin-chat">
  <label class="icon-btn round file-label" aria-label="إرفاق صورة موجودة من المعرض" title="صورة موجودة">${I.gallery}<input type="file" name="image" accept="image/*" hidden></label>
  <input name="text" placeholder="اكتب رسالتك للإدارة…" autocomplete="off">
  <button class="btn" type="submit" ${state.chatBusy?'disabled':''}>إرسال</button></form>`,'home')}
async function syncChat(){if(state.route.name!=='chat')return;const cid=clientId();let data=null;
 /* مزامنة الإدارة من RTDB مباشرة: chats/<clientId>/messages كما تقرأها اللوحة */
 try{data=await fetchJson(`${RTDB}/chats/${encodeURIComponent(cid)}/messages.json?t=${Date.now()}`,{cache:'no-store'},6000)}catch(e){}
 if(data&&typeof data==='object'){const byId=new Map(state.chatMsgs.map(m=>[m.id,m]));
  for(const m of Object.values(data))if(m&&m.id)byId.set(m.id,m);
  const arr=[...byId.values()].sort((a,b)=>(a.ts||0)-(b.ts||0));
  const changed=JSON.stringify(arr.map(m=>m.id))!==JSON.stringify(state.chatMsgs.map(m=>m.id));
  state.chatMsgs=arr;state.chatStatus='متصل مباشر';
  if(changed&&state.route.name==='chat'){render();const b=$('[data-chat-box]');if(b)b.scrollTop=b.scrollHeight;return}}
 else state.chatStatus='تعذّر الاتصال — سنعيد المحاولة';
 const st=$('[data-chat-status]');if(st)st.textContent=state.chatStatus}
async function sendChat(text,image='',orderData=null){const cid=clientId(),now=Date.now();
 const msg={id:'m_'+now+'_'+Math.random().toString(36).slice(2,8),sender:'customer',text:String(text||'رسالة').slice(0,2000),ts:now,clientId:cid};
 if(image&&image.length<=1500000)msg.image=image;if(orderData)msg.orderData=orderData;
 if(state.profile.name)msg.customerName=String(state.profile.name).slice(0,160);
 if(state.profile.phone)msg.customerPhone=String(state.profile.phone).slice(0,40);
 state.chatMsgs.push(msg);state.chatStatus='جارٍ الإرسال…';if(state.route.name==='chat')render();
 let ok=false;for(let a=0;a<3&&!ok;a++){try{const r=await fetch(`${RTDB}/chats/${encodeURIComponent(cid)}/messages/${encodeURIComponent(msg.id)}.json`,
  {method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(msg)});ok=r.ok;if(r.status===401||r.status===403)break}catch(e){}
  if(!ok)await new Promise(r=>setTimeout(r,900*(a+1)))}
 if(!ok){state.chatStatus='تعذّر إرسال الرسالة — تحقق من الإنترنت';if(state.route.name==='chat')render();throw new Error('chat-send')}
 const name=(state.profile.name||'عميل')+(state.profile.phone?' · '+state.profile.phone:'');
 fetch(`${RTDB}/chats/${encodeURIComponent(cid)}/meta.json`,{method:'PUT',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({id:cid,name,lastText:msg.text.slice(0,500),updatedAt:Date.now()})}).catch(()=>{});
 /* عقد trendab-push v4 الموثّق: POST على الجذر بـaction، لا مسار chat-notify */
 fetch(apiBase()+'/',{method:'POST',headers:{'Content-Type':'application/json'},keepalive:true,
  body:JSON.stringify({action:'notify_admin',clientId:cid,id:msg.id,targetTab:orderData?'orders':'messages',category:orderData?'order':'chat',title:orderData?'طلب عالمي جديد في TrendAB':'رسالة جديدة من '+name,body:msg.text.slice(0,240)})}).catch(()=>{});
 state.chatStatus='متصل مباشر';if(state.route.name==='chat')render();return msg}
function notifHtml(){const list=Array.isArray(state.notifs)?state.notifs:[];
 return shell(`${pageHead('التنبيهات','تنبيهات المتجر والطلبات')}
 ${list.length?`<div class="notif-list">${list.map(n=>`<button class="notif-card" data-act="notif-open" data-id="${esc(n.id)}">
 ${n.image?imgTag(n.image,160,n.title||''):''}<span><b>${esc(n.title||'TrendAB')}</b><small>${esc(n.body||'')}</small>
 <small>${n.ts?fmtDate(n.ts):esc(n.time||'')}</small></span></button>`).join('')}</div>
 <button class="btn ghost" data-act="notif-clear" style="width:100%">مسح التنبيهات</button>`
 :'<div class="empty"><div class="big">لا تنبيهات بعد</div>تنبيهات العروض والطلبات ستظهر هنا.</div>'}`,'home')}
let lastNotifSync=0;
async function syncNotifs(markSeen){if(Date.now()-lastNotifSync<10000){if(markSeen&&state.notifUnread){state.notifUnread=0;if(state.route.name==='notifications')render()}return}lastNotifSync=Date.now();const beforeUnread=state.notifUnread;try{const n=await fetchJson(`${RTDB}/notifications/latest.json?t=${Date.now()}`,{cache:'no-store'},6000);
 if(n&&n.id){let list=Array.isArray(lsGet('bushra_notifs_v1',[]))?lsGet('bushra_notifs_v1',[]):[];
  if(!list.some(x=>String(x.id)===String(n.id))){list.unshift(n);list=list.filter(x=>!x.ts||Date.now()-x.ts<14*864e5).slice(0,10);
   lsSet('bushra_notifs_v1',list);state.notifs=list;
   if(localStorage.getItem('bushra_last_notif_id')!==String(n.id))state.notifUnread++}
  localStorage.setItem('bushra_last_notif_id',String(n.id))}}catch(e){}
 if(markSeen){state.notifUnread=0;if(beforeUnread&&state.route.name==='notifications')render()}}
/* بحث بالصورة بأسلوب TrendAB وبسرعة المتاجر العالمية:
   اختيار من المعرض فقط، معاينة فورية، مسح بصري، نتائج تدريجية من بصمات
   مجهّزة بالخمول ومحفوظة على الجهاز، والووركر الذكي بالتوازي لا بوابة انتظار. */
function visualResultsHtml(){const v=state.visual;
 if(v.results&&v.results.length)return`<div class="grid">${v.results.map(p=>{
  const sim=v.sim&&v.sim[p.id];
  return`<div class="visual-card">${cardHtml(p)}${sim?`<span class="sim-badge">${sim==='ai'?'مطابق ذكي':'تشابه '+sim+'%'}</span>`:''}</div>`}).join('')}</div>`;
 if(v.busy)return`<div class="grid visual-skel" aria-hidden="true">${'<div class="skel-card"><i></i><b></b><span></span></div>'.repeat(6)}</div>`;
 if(v.results)return'<div class="empty">لا نتائج قريبة بما يكفي. أرسل الصورة للإدارة وسنساعدك.</div>';
 return''}
function visualHtml(){const v=state.visual;
 return shell(`${pageHead('بحث بالصورة','اختر صورة موجودة من معرض جهازك وسنرتب أقرب منتجات المتجر لها')}
 <div class="panel visual-panel">${v.url?`<div class="visual-stage"><img class="visual-preview" src="${esc(v.url)}" alt="الصورة المختارة">
   ${v.busy?'<span class="visual-scan" aria-hidden="true"></span><i class="vc tl"></i><i class="vc tr"></i><i class="vc bl"></i><i class="vc br"></i>':''}</div>`
  :'<div class="empty visual-empty"><span class="visual-empty-ico">'+I.gallery+'</span><div class="big">اختر صورة موديل موجودة</div>من معرض جهازك فقط، وسنطابقها مع منتجات المتجر ونرتب الأقرب.</div>'}
 <label class="btn visual-pick">${v.url?'اختر صورة أخرى من المعرض':'اختر من المعرض'}<input type="file" accept="image/*" hidden data-photo-input></label>
 <div class="visual-status" ${v.busy?'':'hidden'}><p class="sync-status">${esc(v.progress||'جارٍ البحث…')}</p>
  <span class="visual-bar"><i style="width:${Math.max(4,Math.min(100,v.pct||4))}%"></i></span></div>
 ${v.url&&!v.busy?'<button class="btn ghost" data-act="visual-admin" style="width:100%">إرسال الصورة للإدارة لطلب توفير الموديل</button>':''}</div>
 <section class="visual-results-sec"><div class="sec-head"><h2>الأقرب لصورتك</h2>
  <span class="visual-count">${v.results&&v.results.length?v.results.length+' نتيجة':''}</span></div>
  <div id="visual-results">${visualResultsHtml()}</div></section>`,'home')}
function paintVisual(seq){if(seq!==state.visual.seq||state.route.name!=='visual')return;
 const v=state.visual,st=$('.visual-status'),bar=$('.visual-bar i'),tx=$('.visual-status .sync-status'),
  box=$('#visual-results'),cnt=$('.visual-count');
 if(st)st.hidden=!v.busy;if(tx)tx.textContent=v.progress||'';
 if(bar)bar.style.width=Math.max(4,Math.min(100,v.pct||4))+'%';
 if(cnt)cnt.textContent=v.results&&v.results.length?v.results.length+' نتيجة':'';
 if(box){box.innerHTML=visualResultsHtml();observeImgs(box)}}
const VISUAL_SIG_KEY='td_visual_sigs_v2';
const sigCache=new Map();let sigStoreLoaded=false,sigSaveTimer=null;
function loadSigStore(){if(sigStoreLoaded)return;sigStoreLoaded=true;
 try{const raw=JSON.parse(localStorage.getItem(VISUAL_SIG_KEY)||'{}');
  for(const[id,row]of Object.entries(raw||{}))
   if(row&&Array.isArray(row.s)&&row.s.length===84)sigCache.set(String(id),{u:row.u||0,sig:unpackSig(row.s)})}catch(e){}}
function saveSigStore(){clearTimeout(sigSaveTimer);sigSaveTimer=setTimeout(()=>{
 try{const out={};for(const[id,row]of sigCache)out[id]={u:row.u,s:packSig(row.sig)};
  localStorage.setItem(VISUAL_SIG_KEY,JSON.stringify(out))}catch(e){}},600)}
const packSig=s=>[...s.hist,...s.grid,...s.edge].map(x=>Math.round(Math.max(0,Math.min(1,x))*255));
const unpackSig=a=>({hist:a.slice(0,28).map(x=>x/255),grid:a.slice(28,76).map(x=>x/255),
 edge:a.slice(76,84).map(x=>x/255)});
function imageSig(img){const S=40,c=document.createElement('canvas');c.width=c.height=S;
 const x=c.getContext('2d',{willReadFrequently:true});
 const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height;
 const side=Math.min(iw,ih)*.92,sx=(iw-side)/2,sy=(ih-side)/2;
 x.drawImage(img,sx,sy,side,side,0,0,S,S);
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
async function productSig(p){loadSigStore();
 const hit=sigCache.get(String(p.id));
 if(hit&&String(hit.u)===String(p.updatedAt||0))return hit.sig;
 const raw=p.image||'';if(!raw||raw.startsWith('data:'))return null;
 const url=imgUrl(raw,80,p.updatedAt);
 const sig=await new Promise(res=>{const im=new Image();im.crossOrigin='anonymous';
  const t=setTimeout(()=>res(null),1200);
  im.onload=()=>{clearTimeout(t);try{res(imageSig(im))}catch(e){res(null)}};
  im.onerror=()=>{clearTimeout(t);res(null)};im.src=url});
 if(sig){sigCache.set(String(p.id),{u:p.updatedAt||0,sig});saveSigStore()}
 return sig}
/* تجهيز بصمات المنتجات بالخمول فقط، فلا تنافس أول شاشة ولا تحرق نت ضعيف */
let visualPrewarmTimer=null,visualPrewarmGen=0;
function scheduleVisualPrewarm(){if(!state.products.length)return;
 const gen=++visualPrewarmGen;clearTimeout(visualPrewarmTimer);
 const step=async()=>{if(gen!==visualPrewarmGen||document.hidden||state.visual.busy)return;
  const c=navigator.connection||{};
  if(c.saveData||/2g|3g/.test(c.effectiveType||''))return;
  loadSigStore();
  const missing=state.products.filter(p=>p.image&&!p.image.startsWith('data:')&&
   !(sigCache.get(String(p.id))&&String(sigCache.get(String(p.id)).u)===String(p.updatedAt||0)));
  if(!missing.length)return;
  let i=0;const worker=async()=>{while(i<missing.length&&gen===visualPrewarmGen&&
    !document.hidden&&!state.visual.busy)await productSig(missing[i++])};
  await Promise.all([worker(),worker(),worker(),worker(),worker(),worker()]);
  if(gen===visualPrewarmGen&&missing.some(p=>!sigCache.has(String(p.id))))
   visualPrewarmTimer=setTimeout(step,4000)};
 if('requestIdleCallback'in window)
  requestIdleCallback(()=>{visualPrewarmTimer=setTimeout(step,900)},{timeout:7000});
 else visualPrewarmTimer=setTimeout(step,3500)}
async function decodePhoto(file){
 if('createImageBitmap'in window){
  try{return await createImageBitmap(file,{resizeWidth:512,resizeQuality:'medium'})}catch(e){}
  try{return await createImageBitmap(file)}catch(e){}}
 const url=URL.createObjectURL(file);
 try{return await new Promise((res,rej)=>{const i=new Image();
   i.onload=()=>res(i);i.onerror=rej;i.src=url})}
 finally{setTimeout(()=>URL.revokeObjectURL(url),4000)}}
async function runVisual(file){try{return await runVisualInner(file)}
 catch(e){state.visual={...state.visual,results:[],busy:false,progress:'',pct:0};
  if(state.route.name==='visual')render();
  toast('تعذّر قراءة الصورة؛ جرّب صورة أخرى')}}
async function runVisualInner(file){
 const seq=(state.visual.seq||0)+1,t0=performance.now();
 if(state.visual.objUrl)URL.revokeObjectURL(state.visual.objUrl);
 const objUrl=URL.createObjectURL(file);
 state.visual={url:objUrl,objUrl,results:null,sim:{},busy:true,
  progress:'جارٍ مسح الصورة…',pct:6,seq};
 navigate('#/visual');
 const img=await decodePhoto(file);if(seq!==state.visual.seq)return;
 const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height,
  scale=Math.min(1,384/Math.max(iw,ih)),c=document.createElement('canvas');
 c.width=Math.max(1,Math.round(iw*scale));c.height=Math.max(1,Math.round(ih*scale));
 c.getContext('2d').drawImage(img,0,0,c.width,c.height);
 const small=c.toDataURL('image/jpeg',.72),target=imageSig(img);
 const pool=state.products.filter(p=>p.image&&!p.image.startsWith('data:'));
 const scored=new Map();let localDone=false,workerDone=false,paintAt=0;
 const publish=(force=false)=>{
  if(seq!==state.visual.seq)return;
  const ranked=[...scored.values()].sort((a,b)=>a.d-b.d);
  const keep=ranked.filter(x=>x.d<.58).slice(0,18);
  const show=(keep.length>=6?keep:ranked.slice(0,Math.min(18,ranked.length)));
  state.visual.results=show.map(x=>x.p);
  state.visual.sim={};show.forEach(x=>state.visual.sim[x.p.id]=
   Math.max(1,Math.min(99,Math.round((1-x.d)*100))));
  const now=performance.now();
  if(force||now-paintAt>140){paintAt=now;paintVisual(seq)}};
 const finish=()=>{if(seq!==state.visual.seq||!localDone)return;
  /* النتائج المحلية جاهزة: لا انتظار للووركر، تحسينه يصل بصمت بعده */
  state.visual.busy=false;state.visual.progress='';state.visual.pct=100;
  publish(true);if(state.route.name==='visual')render()};
 /* الووركر الذكي بالتوازي وبمهلة قصيرة: يرفع الترتيب ولا يوقف النتائج */
 const workerJob=(async()=>{try{
   const d=await fetchJson(aiBase(),{method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({visualSearch:true,skipRegions:true,imageBase64:small,
     imageMime:'image/jpeg',
     catalog:state.products.slice(0,250).map(p=>({id:p.id,name:p.name,
      category:p.category,sub:p.subCategory,colors:colorsOf(p)}))})},7000);
   if(seq!==state.visual.seq)return;
   const hits=(Array.isArray(d.productIds)?d.productIds:[])
    .map(id=>state.byId.get(String(id))).filter(Boolean);
   hits.forEach((p,i)=>{const old=scored.get(String(p.id));
    scored.set(String(p.id),{p,d:Math.min(old?old.d:1,.08+i*.012),ai:true})});
   if(hits.length){publish(true);
    const ranked=[...scored.values()].sort((a,b)=>a.d-b.d).slice(0,18);
    state.visual.results=ranked.map(x=>x.p);state.visual.sim={};
    ranked.forEach(x=>state.visual.sim[x.p.id]=x.ai&&x.d<=.2?'ai':
     Math.max(1,Math.min(99,Math.round((1-x.d)*100))));
    paintVisual(seq)}
  }catch(e){}finally{workerDone=true;if(localDone)paintVisual(seq)}})();
 /* المحلي فورًا: المحفوظ أولًا بلا شبكة، ثم الباقي بتوازٍ واسع ونتائج تدريجية */
 loadSigStore();let done=0;
 for(const p of pool){const hit=sigCache.get(String(p.id));
  if(hit&&String(hit.u)===String(p.updatedAt||0)){
   scored.set(String(p.id),{p,d:sigDist(target,hit.sig)});done++}}
 if(done){state.visual.pct=Math.round(10+80*done/Math.max(1,pool.length));
  state.visual.progress='وجدنا الأقرب… جارٍ إكمال المطابقة';publish(true)}
 const missing=pool.filter(p=>!scored.has(String(p.id)));
 let idx=0;const conn=navigator.connection||{};
 const lanes=conn.saveData?3:/2g|3g/.test(conn.effectiveType||'')?5:14;
 const lane=async()=>{while(idx<missing.length&&seq===state.visual.seq){
   const p=missing[idx++],sig=await productSig(p);
   if(sig)scored.set(String(p.id),{p,d:sigDist(target,sig)});
   done++;state.visual.pct=Math.round(10+80*done/Math.max(1,pool.length));
   state.visual.progress=scored.size?'وجدنا الأقرب… جارٍ إكمال المطابقة':'جارٍ مطابقة منتجات المتجر…';
   publish()}};
 await Promise.all(Array.from({length:Math.min(lanes,missing.length||1)},lane));
 localDone=true;state.visual.pct=100;state.visual.progress='';
 publish(true);finish();
 state.visual.elapsedMs=Math.round(performance.now()-t0);
 await workerJob}

/* ---------- درج وورقة ---------- */
const CAT_ICON={
 women:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M9 3h6l-1 5 3.5 11h-11L10 8Z"/><path d="M9.5 8h5"/></svg>',
 men:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M8 4 3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0Z"/></svg>',
 kids:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5"/></svg>',
 acc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 3h12l3 6-9 12L3 9Z"/><path d="M3 9h18M12 21 8.5 9 12 3l3.5 6Z"/></svg>',
 watches:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="6"/><path d="M12 9v3l2 1.6M9.5 3.5h5l-.7 3H10.2ZM9.5 20.5h5l-.7-3H10.2Z"/></svg>'};
const drawerLinks=()=>mainCats().map(c=>[c.key,c.label]);
function drawerHtml(){const u=state.user;const dark=document.documentElement.dataset.theme==='dark';
 return`<div class="scrim" data-act="close-overlay"></div><aside class="drawer" role="dialog" aria-label="القائمة">
 <div class="drawer-head"><img src="/icon-96.png" alt=""><span class="brand-ar on-green">تريند <span class="ab">أَب</span></span>
  <button class="icon-btn round x" data-act="close-overlay" aria-label="إغلاق">✕</button></div>
 <div class="drawer-account">${u?`<div class="hello">${esc(u.name||u.email||'حسابي')}</div>
   <button class="white-btn" data-act="drawer-go" data-hash="#/account">إدارة حسابي</button>`
  :`<div class="sub">تسوق أسرع وتابع طلباتك</div>
   <button class="white-btn" data-act="drawer-go" data-hash="#/account">حسابي وتسجيل الدخول</button>`}</div>
 <div class="drawer-tiles">
  <button data-act="drawer-go" data-hash="#/track">${I.box} طلباتي</button>
  <button data-act="drawer-go" data-hash="#/fav">${I.heart} المفضلة</button></div>
 <nav><div class="group-t">الفئات</div>
 ${drawerLinks().map(([k,t])=>{const subs=subsOf(k);return`<button class="dlink" data-act="drawer-cat" data-key="${k}">
   <span class="ic">${CAT_ICON[k]||I.layers}</span>${t}${subs.length?`<span class="arr" data-toggle="${k}">${I.chevD}</span>`:'<span class="arr">${I.chevL}</span>'}</button>
  ${subs.length?`<div class="dsub">${subs.map(s=>
   `<button data-act="drawer-sub" data-key="${k}" data-sub="${esc(s)}">${esc(s)}</button>`).join('')}</div>`:''}`}).join('')}
 <div class="drawer-chips">
  <button data-act="drawer-cat" data-key="new">وصل حديثًا</button>
  <button data-act="drawer-cat" data-key="deals">التخفيضات</button>
  <button data-act="drawer-cat" data-key="local">محلي سريع</button>
  <button data-act="drawer-go" data-hash="#/cats">جميع الفئات</button></div>
 </nav>
 <button class="drawer-dark-btn" data-act="drawer-go" data-hash="#/global">تسوق عالمي وتواصي — SHEIN · AliExpress ${I.chevL}</button>
 <nav><button class="dlink" data-act="drawer-go" data-hash="#/ai"><span class="ic">${I.chat}</span>اسأل تريند أَب<span class="arr">${I.chevL}</span></button>
<button class="dlink" data-act="drawer-go" data-hash="#/chat"><span class="ic">${I.chat}</span>دردشة الإدارة<span class="arr">${I.chevL}</span></button>
<button class="dlink" data-act="drawer-go" data-hash="#/notifications"><span class="ic">${I.bell}</span>التنبيهات<span class="arr">${I.chevL}</span></button></nav>
 <div class="drawer-foot">
  <button class="row" data-act="drawer-about">حول المتجر والخصوصية <span>${I.chevL}</span></button>
  <button class="row" data-act="theme" aria-pressed="${dark}"><span>تبديل المظهر <small data-theme-label>${dark?'الداكن مفعّل':'الفاتح مفعّل'}</small></span><span class="switch ${dark?'on':''}" data-theme-switch><i></i></span></button>
 </div></aside>`}
function openOverlay(kind){state.overlay=kind;
 const box=$('#overlay');box.innerHTML=kind==='drawer'?drawerHtml():'';
 requestAnimationFrame(()=>{$$('.scrim,.drawer,.sheet',box).forEach(el=>el.classList.add('show'))});
 history.pushState({overlay:kind},'',location.href)}
function closeOverlay(fromPop){if(!state.overlay)return;state.overlay=null;
 const box=$('#overlay');$$('.scrim,.drawer,.sheet',box).forEach(el=>el.classList.remove('show'));
 setTimeout(()=>{if(!state.overlay)box.innerHTML=''},300);
 if(!fromPop&&history.state&&history.state.overlay)history.back()}

/* ---------- راوتر ---------- */
const safeDecode=s=>{try{return decodeURIComponent(s||'')}catch(e){return String(s||'')}};
function parseRoute(){const h=location.hash.replace(/^#\/?/,'');
 const[path,qs]=h.split('?');const parts=path.split('/').filter(Boolean);
 const q=new URLSearchParams(qs||'');
 if(parts.length){
  if(parts[0]==='cat')return parts[1]==='sub'&&parts[2]?{name:'cat',key:'sub',sub:safeDecode(parts[2])}:CATS.some(c=>c.key===parts[1])?{name:'cat',key:parts[1],sub:safeDecode(parts[2]||'')}:{name:'home'};
  if(parts[0]==='cats')return{name:'cats'};
  if(parts[0]==='search')return{name:'search',q:q.get('q')||''};
  if(parts[0]==='p')return{name:'product',id:safeDecode(parts[1])};
  if(['cart','checkout','fav','account','track','global','ai','chat','notifications','visual'].includes(parts[0]))return{name:parts[0]};
  return{name:'home'}}
 /* روابط مباشرة /p/<id> و/c/<key> من المشاركة/الإعلانات */
 const pp=location.pathname.split('/').filter(Boolean);
 if(pp[0]==='p'&&pp[1])return{name:'product',id:safeDecode(pp[1])};
 if(pp[0]==='c'&&pp[1]){const legacy={'cat-bd994c59':'women','cat-fa2c3647':'men',
   'cat-babe43c8':'kids','cat-339b3ca7':'acc','cat-8c237eeb':'watches'}[pp[1]];
  const key=legacy||(CATS.some(c=>c.key===pp[1])?pp[1]:null);
  if(key)return{name:'cat',key}}
 return{name:'home'}}
function syncMeta(r){const origin='https://trendab.web.app';
 let title='TrendAB | تريند أَب — عالم من الأناقة',path='/',robots='index,follow',
 desc='TrendAB تريند أَب: أزياء وإكسسوارات محلية وعالمية بالطلب، توصيل لجميع المحافظات السورية، أسعار بالليرة السورية.',
 img=origin+'/icon-512.png',ld=null;
 if(r.name==='cat'){const c=catOf(r.key),label=r.sub||c.label;title=label+' | TrendAB | تريند أَب';path=r.key==='sub'?'/':('/c/'+r.key+'/');
  desc='تسوق '+label+' في TrendAB تريند أَب — توصيل لجميع المحافظات السورية وأسعار بالليرة السورية.';
  ld={'@context':'https://schema.org','@type':'CollectionPage',name:label,
   url:origin+path,inLanguage:'ar'}}
 else if(r.name==='product'){const p=state.byId.get(r.id);
  if(p){title=p.name+' | TrendAB | تريند أَب';path='/p/'+encodeURIComponent(p.id)+'/';
   desc=(p.desc||p.name).replace(/\s+/g,' ').slice(0,160);
   if(p.image&&/^https:\/\//.test(p.image))img=p.image;
   else if(p.image&&!p.image.startsWith('data:'))
    img=origin+'/'+String(p.image).replace(/^\//,'');
   const{cur}=priceOf(p);
   ld={'@context':'https://schema.org','@type':'Product',name:p.name,
    description:desc,image:img,category:p.category,url:origin+path,
    ...(cur?{offers:{'@type':'Offer',priceCurrency:'SYP',price:cur,
     availability:p.inStock===false?'https://schema.org/OutOfStock'
      :'https://schema.org/InStock',url:origin+path}}:{})}}
  else{title='المنتج غير موجود | TrendAB | تريند أَب';robots='noindex,follow';
   path='/p/'+encodeURIComponent(r.id||'')+'/';
   desc='هذا المنتج غير متوفر حاليًا في TrendAB تريند أَب.'}}
 else if(r.name==='cats'){title='جميع الفئات | TrendAB | تريند أَب';path='/c/women/';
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
 set('meta[property="og:image"]','content',img);
 set('meta[name="twitter:title"]','content',title);
 set('meta[name="twitter:description"]','content',desc);
 set('meta[name="twitter:image"]','content',img);
 let ldEl=document.querySelector('#ld-page');
 if(ld){if(!ldEl){ldEl=document.createElement('script');
   ldEl.type='application/ld+json';ldEl.id='ld-page';document.head.appendChild(ldEl)}
  ldEl.textContent=JSON.stringify(ld)}
 else if(ldEl)ldEl.remove()}
const routeKey=r=>r.name+(r.key?':'+r.key:'')+(r.sub?':'+r.sub:'')+(r.id?':'+r.id:'');
function render(){
 clearSwipeCache();
 const r=state.route=parseRoute();const app=$('#app');
 if(!state.loaded){app.innerHTML=state.loadError?errorHtml():loadingHtml();observeImgs(app);return}
 let html='';
 if(r.name==='home')html=homeHtml();
 else if(r.name==='cat')html=catHtml(r.key,r.sub||'');
 else if(r.name==='cats')html=allCatsHtml();
 else if(r.name==='search'){state.query=r.q;html=searchHtmlPage()}
 else if(r.name==='fav')html=favHtml();
 else if(r.name==='cart')html=cartHtml();
 else if(r.name==='checkout')html=checkoutHtml();
 else if(r.name==='account')html=accountHtml();
 else if(r.name==='track')html=trackHtml();
 else if(r.name==='global')html=globalHtml();
 else if(r.name==='ai')html=aiHtml();
 else if(r.name==='chat'){html=chatHtml();setTimeout(syncChat,0)}
 else if(r.name==='notifications'){html=notifHtml();setTimeout(()=>syncNotifs(true),0)}
 else if(r.name==='visual')html=visualHtml();
 else if(r.name==='product'){const p=state.byId.get(r.id);
  if(!p&&(state.partial||state.heavyIdxs.length)){loadHeavy();html=loadingHtml()}
  else if(!p){html=shell(`<div class="empty"><div class="big">المنتج غير موجود</div>
   ربما نفد أو تغيّر رابطه.<br><br><button class="btn" data-act="home">العودة للمتجر</button></div>`,'home')}
  else{if(state.prod.id!==p.id)state.prod={id:p.id,color:'',size:'',qty:1,img:0,tab:'product',reviews:null};
   html=productHtml(p)}}
 const rk=routeKey(r),prevKey=state.lastRouteKey;
 const navAnim=prevKey!==null&&prevKey!==rk&&!reducedMotion()&&!state.skipPageAnim;
 state.skipPageAnim=false;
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
   window.scrollTo(0,state.scrollPos.get(rk)||0);
   bindBanner();scheduleSwipePrewarm();return}}
 app.innerHTML=html;observeImgs(app);syncMeta(r);
 if(toTab)syncTabs(toTab,false);
 if(navAnim&&r.name==='product'){
  /* حركة واحدة للصفحة كلها: لا ثلاث حركات متداخلة ترمش */
  const pp=app.querySelector('.prod-page');
  if(pp&&pp.animate)pp.animate(
   [{transform:'translateY(16px) scale(.994)',opacity:.88},{transform:'none',opacity:1}],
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
 const saved=state.scrollPos.get(routeKey(r));
 window.scrollTo(0,saved||0);
 if(r.name==='search'&&state.focusSearch){state.focusSearch=false;
  const inp=app.querySelector('.searchbar-page input[name="q"]');
  if(inp){inp.focus({preventScroll:true});try{inp.setSelectionRange(inp.value.length,inp.value.length)}catch(e){}}}
 if(r.name==='ai'||r.name==='chat'){const b=app.querySelector('.chat-box');if(b)b.scrollTop=b.scrollHeight}
 if(r.name==='checkout')mountTurnstile();
 if(r.name==='account'&&authConfigured()&&!fbApp)loadFirebase().catch(()=>{});
 bindBanner();scheduleSwipePrewarm()}
function navigate(hash){state.navDepth++;state.userMoved=false;
 if(state.heavyIdxs.length&&/#\/(cat|search|ai|p\b)/.test(hash))loadHeavy();if(location.hash===hash)render();else location.hash=hash}
function goHomeReset(){state.query='';state.sort='best';state.sub='';state.more={};
 state.scrollPos.delete('home');state.prod.tab='product';
 if(location.hash==='#/'||location.hash===''||location.hash==='#')render();else location.hash='#/'}
let toastTimer=null;
function toast(msg){const t=$('#toast');t.innerHTML=`<span>${esc(msg)}</span>`;t.classList.add('show');
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2600)}
function bindBanner(){const track=$('[data-banner]');if(!track)return;
 const slides=$$('.slide',track),n=+track.dataset.n||slides.length;
 const centerOn=el=>{if(!el)return;const r=el.getBoundingClientRect(),t=track.getBoundingClientRect();
  track.scrollLeft+=(r.left+r.width/2)-(t.left+t.width/2)};
 if(n>1&&slides[1])requestAnimationFrame(()=>centerOn(slides[1]));
 let ticking=false,cur=-1;
 track.addEventListener('scroll',()=>{if(ticking)return;ticking=true;
  requestAnimationFrame(()=>{ticking=false;
   const mid=track.getBoundingClientRect().left+track.clientWidth/2;
   let best=0,bd=1e9;slides.forEach((sl,ix)=>{const r=sl.getBoundingClientRect();
    const d=Math.abs(r.left+r.width/2-mid);if(d<bd){bd=d;best=ix}});
   const i=+slides[best].dataset.i||0;if(i===cur)return;cur=i;
   $$('[data-dots] i').forEach((d,ix)=>d.classList.toggle('on',ix===i));
   slides.forEach(sl=>sl.classList.toggle('active',+sl.dataset.i===i))})},{passive:true})}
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
 if(sizes.length&&!state.prod.size){toast('اختر المقاس أولاً');return false}
 if(cols.length&&!state.prod.color){toast('اختر اللون أولاً');return false}
 return true}
function saveDraftFromForm(form){if(!form)return;const fd=new FormData(form);const d=state.draft;
 for(const k of['name','phone','gov','address','notes','coupon','shamRef'])
  if(fd.get(k)!==null)d[k]=String(fd.get(k));
 d.consent=!!form.querySelector('[name=consent]')?.checked;
 lsSet(K.draft,{...d,consent:false})}

/* ---------- Turnstile: لا تجاوز صامت، لا إعادة توكن مستهلك ---------- */
const tsConfigured=()=>{const k=cfg().turnstileSiteKey||'';
 return!!k&&!k.includes('placeholder')};
function resetTurnstile(){
 state.tsToken='';state.tsState='idle';
 try{if(window.turnstile&&state.tsWidgetId!=null)
  window.turnstile.reset(state.tsWidgetId)}catch(e){}}
function mountTurnstile(force){
 const slot=$('[data-ts]');if(!slot)return;
 if(!tsConfigured()){state.tsState='unconfigured';
  slot.innerHTML='<p style="color:var(--muted);font-size:12px;font-weight:700;line-height:1.8">'+
   'التحقق الأمني التلقائي غير مفعّل حاليًا في إعدادات المتجر؛ '+
   'سيُراجع طلبك يدويًا ويُؤكَّد معك قبل أي تنفيذ.</p>';return}
 if(!force&&state.tsToken&&slot.dataset.mounted)return;
 const renderTs=()=>{if(!window.turnstile||!document.body.contains(slot))return;
  slot.innerHTML='';state.tsToken='';state.tsState='loading';
  state.tsWidgetId=window.turnstile.render(slot,{
   sitekey:cfg().turnstileSiteKey,appearance:'interaction-only',
   retry:'auto','retry-interval':4000,
   callback:t=>{state.tsToken=t;state.tsState='ready'},
   'expired-callback':()=>{state.tsToken='';state.tsState='expired';
    try{window.turnstile.reset(state.tsWidgetId)}catch(e){}},
   'error-callback':()=>{state.tsToken='';state.tsState='error';
    slot.innerHTML='<p style="color:var(--muted);font-size:12px;font-weight:700">'+
     'تعذّر إكمال التحقق الأمني؛ تحقق من الاتصال ثم أعد المحاولة.</p>';
    setTimeout(()=>{if(document.body.contains(slot))mountTurnstile(true)},2500)}});
  slot.dataset.mounted='1'};
 if(window.turnstile)renderTs();
 else{let sc=document.querySelector('script[data-ts-script]');
  if(!sc){sc=document.createElement('script');sc.dataset.tsScript='1';
   sc.async=true;sc.defer=true;
   sc.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
   document.head.appendChild(sc)}
  sc.addEventListener('load',renderTs,{once:true});
  sc.addEventListener('error',()=>{state.tsState='error';
   slot.innerHTML='<p style="color:var(--muted);font-size:12px;font-weight:700">'+
    'تعذّر تحميل التحقق الأمني؛ تحقق من الاتصال ثم أعد المحاولة.</p>'},{once:true})}}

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
 if(tsConfigured()&&!state.tsToken){mountTurnstile();
  return fail('التحقق الأمني لم يكتمل بعد؛ انتظر لحظة ثم أعد التأكيد.')}
 if(!d.name.trim()||!d.phone.trim()||!d.address.trim())return fail('أكمل الاسم ورقم الهاتف والعنوان.');
 if(d.name.trim().length>80||d.address.trim().length>300||d.notes.trim().length>600)
  return fail('بعض البيانات طويلة جدًا؛ اختصرها وحاول مجددًا.');
 const phone=d.phone.replace(/[\s-]/g,'');
 if(!d.intl&&!/^09\d{8}$/.test(phone))return fail('رقم الهاتف السوري يجب أن يكون بصيغة 09xxxxxxxx.');
 if(d.intl&&!/^\+?\d{9,15}$/.test(phone))return fail('أدخل رقم هاتف دوليًا صحيحًا مع رمز الدولة.');
 if(!d.consent)return fail('وافق على الشروط والأحكام وسياسة الخصوصية قبل تثبيت الطلب.');
 const method=(d.method==='shamcash'&&t.allGlobal)?'shamcash':'direct';
 if(method==='shamcash'&&!d.shamRef.trim())return fail('أدخل رقم عملية شام كاش.');
 const receiptFile=method==='shamcash'?form.querySelector('[name=shamReceipt]')?.files?.[0]:null;
 if(method==='shamcash'&&!receiptFile)
  return fail('أرفق صورة إشعار تحويل شام كاش لإتمام الدفع الفوري.');
 if(receiptFile&&receiptFile.type&&!receiptFile.type.startsWith('image/'))
  return fail('صورة إشعار شام كاش يجب أن تكون ملف صورة.');
 if(receiptFile&&receiptFile.size>3*1024*1024)
  return fail('صورة الإشعار كبيرة؛ اختر صورة أصغر من 3MB.');
 state.placing=true;
 const submitBtn=form.querySelector('[type=submit]');if(submitBtn){submitBtn.disabled=true;submitBtn.textContent='جارٍ تثبيت الطلب…'}
 try{
  const receipt=method==='shamcash'?await fileToDataUrl(receiptFile):'';
  const items=sel.map(i=>{const p=state.byId.get(i.id),unit=cartLine(i).unit;
   const unitFinal=state.couponApplied?roundSyp(unit*(1-state.couponApplied.percent/100)):unit;
   const img=(i.color&&p&&p.colorImages&&p.colorImages[i.color])||(p?p.image:i.image);
   return{id:i.id,name:p?p.name:i.name,
    image:(img&&!img.startsWith('data:'))?img:'',size:i.size,color:i.color,qty:i.qty,
    origin:p?p.origin:i.origin,unitSyp:unit,unitSypFinal:unitFinal,lineSyp:unitFinal*i.qty,priceSyp:unitFinal}});
  if(!state.pendingOrderId)state.pendingOrderId=orderId();
  const payload={id:state.pendingOrderId,createdAt:Date.now(),source:'web-v'+VER,status:'قيد المراجعة',
   priceLock:'v661',customer:{name:d.name.trim(),phone,gov:d.gov||state.gov,address:d.address.trim()},
   name:d.name.trim(),phone,gov:d.gov||state.gov,address:d.address.trim(),notes:d.notes.trim(),
   items,subtotalSyp:t.sub,discountSyp:t.discount,totalSyp:t.total,totalUsd:+(t.total/(t.allGlobal?rateGlobal():rateLocal())).toFixed(2),
   coupon:state.couponApplied?{code:state.couponApplied.code,percent:state.couponApplied.percent}:null,
   paymentMethod:method,turnstileToken:state.tsToken||'',
   apiBase:orderBase(),aiProxyUrl:aiBase(),
   tracking:{id:null,phoneLast4:phone.slice(-4)}};
  payload.tracking.id=payload.id;
  if(method==='shamcash'){payload.shamCashTxId=d.shamRef.trim();
   payload.shamCashAccount=cfg().shamCashName||cfg().shamCashNumber||'';
   payload.shamCashCurrency='SYP';payload.shamCashAmountText=fmt(t.total)+' ل.س';
   if(receipt)payload.shamCashReceipt=receipt;
   payload.notes=(payload.notes?payload.notes+'\n':'')+'دفع شام كاش — رقم العملية: '+d.shamRef.trim()}
  const base=orderBase();
  const ctl=new AbortController();const timer=setTimeout(()=>ctl.abort(),25000);
  let res;try{res=await fetch(base+'/api/create-order',{method:'POST',signal:ctl.signal,
   headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})}
  finally{clearTimeout(timer)}
  const out=await res.json().catch(()=>({}));
  if(!res.ok||out.ok===false)throw new Error(out.message||out.error||'تعذّر إرسال الطلب؛ حاول مجددًا.');
  const finalId=out.id||out.orderId||payload.id;
  state.orders=[...state.orders,{id:finalId,status:'قيد المراجعة',total:t.total,date:Date.now(),
   phone:d.phone||state.profile.phone||'',
   items:sel.map(i=>{const{unit}=cartLine(i),pr=state.byId.get(i.id);
    return{id:i.id,name:pr?.name||i.name||'',image:pr?.image||i.image||'',color:i.color||'',size:i.size||'',
     qty:i.qty,unit,origin:pr?.origin||i.origin||'local'}})}].slice(-50);
  lsSet(K.orders,state.orders);
  const ordered=new Set(sel.map(i=>i.id+'|'+i.size+'|'+i.color));
  state.cart=state.cart.filter(i=>!ordered.has(i.id+'|'+i.size+'|'+i.color));saveCart();
  state.couponApplied=null;state.tsToken='';state.tsState='idle';state.pendingOrderId=null;
  state.draft={...state.draft,notes:'',coupon:'',shamRef:'',consent:false,method:'direct'};
  lsSet(K.draft,state.draft);
  state.placing=false;state.justOrdered={id:finalId,total:t.total};navigate('#/track');
 }catch(e){state.placing=false;resetTurnstile(); /* التوكن أحادي: لا يُعاد بعد فشل */
  /* بلا إعادة رسم: تبقى صورة الإشعار والحقول كما هي لإعادة المحاولة بنفس رقم الطلب */
  const btn=form.querySelector('[type=submit]');
  if(btn){btn.disabled=false;btn.innerHTML=`${I.shield} تأكيد الطلب • <span class="num">${fmt(cartTotals().total)}</span> ل.س`}
  const err2=$('[data-form-err]');if(err2){err2.hidden=false;
   err2.textContent=((e&&e.name==='AbortError')?'انقطع الاتصال أثناء الإرسال؛ أعد المحاولة وسيُستخدم رقم الطلب نفسه.':
    (e.message||'تعذّر إرسال الطلب.'))+' لم يُرسل طلبك ولم تُفرغ سلتك.';
   err2.scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'center'})}}}

/* ---------- Auth: Google وبريد فقط؛ بلا config لا سكربتات ولا كسر ---------- */
const authConfigured=()=>{const c=cfg().firebaseConfig;
 return!!(c&&typeof c==='object'&&c.apiKey&&c.authDomain&&c.projectId)};
let fbApp=null,fbPromise=null;
function loadScriptOnce(src){return new Promise((res,rej)=>{
 const done=()=>res(),fail=()=>rej(new Error('تعذّر تحميل خدمة تسجيل الدخول؛ تحقق من الاتصال وحاول مجددًا.'));
 let s=document.querySelector('script[src="'+src+'"]');
 if(s){if(s.dataset.loaded)return res();
  s.addEventListener('load',done,{once:true});s.addEventListener('error',fail,{once:true});return}
 s=document.createElement('script');s.src=src;
 s.onload=()=>{s.dataset.loaded='1';res()};s.onerror=fail;
 document.head.appendChild(s)})}
async function loadFirebase(){if(fbApp)return fbApp;
 if(!authConfigured())
  throw new Error('تسجيل الدخول غير مهيأ حاليًا في إعدادات المتجر؛ يمكنك التسوق والطلب كاملًا دون حساب.');
 if(fbPromise)return fbPromise;
 fbPromise=(async()=>{
  await loadScriptOnce('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
  await loadScriptOnce('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js');
  fbApp=window.firebase.apps&&window.firebase.apps.length
   ?window.firebase.app():window.firebase.initializeApp(cfg().firebaseConfig);
  /* حالة الدخول الحقيقية من Firebase لا من التخزين المحلي وحده */
  window.firebase.auth().onAuthStateChanged(u=>{
   const had=!!state.user;setUser(u);
   if(had!==!!u&&state.route.name==='account')render()});
  try{await window.firebase.auth().getRedirectResult()}catch(e){}
  return fbApp})();
 try{return await fbPromise}catch(e){fbPromise=null;throw e}}
function setUser(u){state.user=u?{uid:u.uid,name:u.displayName||'',email:u.email||'',photo:u.photoURL||''}:null;
 if(state.user)lsSet(K.user,state.user);else localStorage.removeItem(K.user)}
function authErr(err){const code=(err&&err.code)||'';
 if(code.includes('popup-closed')||code.includes('cancelled'))return'أُلغي تسجيل الدخول.';
 if(code.includes('wrong-password')||code.includes('invalid-credential')||code.includes('user-not-found'))
  return'البريد أو كلمة المرور غير صحيحة.';
 if(code.includes('email-already-in-use'))return'هذا البريد مسجل مسبقًا؛ سجّل الدخول به.';
 if(code.includes('weak-password'))return'كلمة المرور قصيرة؛ اختر 6 أحرف على الأقل.';
 if(code.includes('invalid-email'))return'أدخل بريدًا إلكترونيًا صحيحًا.';
 if(code.includes('network'))return'تعذّر الاتصال؛ تحقق من الإنترنت وحاول مجددًا.';
 return(err&&/[\u0600-\u06FF]/.test(err.message||''))?err.message:'تعذّر تسجيل الدخول حاليًا؛ حاول مجددًا.'}
async function googleSignIn(){await loadFirebase();
 const provider=new window.firebase.auth.GoogleAuthProvider();
 try{const cred=await window.firebase.auth().signInWithPopup(provider);
  setUser(cred.user);toast('أهلاً بك في تريند أَب');render()}
 catch(e){const code=(e&&e.code)||'';
  if(code.includes('popup-blocked')||code.includes('disallowed')||
     code.includes('operation-not-supported')){
   await window.firebase.auth().signInWithRedirect(provider);return}
  throw e}}
async function emailAuth(email,password,mode){await loadFirebase();
 const auth=window.firebase.auth();
 const cred=mode==='up'?await auth.createUserWithEmailAndPassword(email,password)
  :await auth.signInWithEmailAndPassword(email,password);
 setUser(cred.user);toast('تم تسجيل الدخول');render()}

/* تحديث موضعي للمنتج: لا إعادة رسم كاملة ترمش عند لون/مقاس/كمية/صورة */
function updateHint(p){const h=$('.buy-bar .hint');if(!h)return;
 const cols=colorsOf(p),sizes=p.sizes||[];
 h.textContent=p.inStock===false?'نفدت الكمية حاليًا':!priceOf(p).cur?'السعر يُؤكَّد مع الإدارة قبل الطلب':
  ((!state.prod.size&&sizes.length)||(!state.prod.color&&cols.length)?'اختر المقاس واللون أولاً':'جاهز للإضافة')}
function updateGallery(p,dir,rebuildThumbs){
 const imgs=prodImages(p),idx=Math.min(state.prod.img,imgs.length-1),src=imgs[idx];
 const main=$('.gallery img.main');
 if(main&&src){const url=imgUrl(src,900,p.updatedAt);
  if(main.dataset.src!==url&&!src.startsWith('data:')){const pre=new Image();
   pre.onload=()=>{if(!main.isConnected)return;main.dataset.src=url;main.dataset.raw=src;
    main.removeAttribute('srcset');main.src=url;main.classList.add('ld');
    if(dir&&!reducedMotion()&&main.animate)main.animate(
     [{transform:`translateX(${dir>0?-16:16}px)`,opacity:.55},{transform:'none',opacity:1}],
     {duration:260,easing:'cubic-bezier(.22,1,.36,1)'})};
   pre.onerror=()=>{main.dataset.src=url;main.dataset.raw=src;imgLoading.delete(main);loadImg(main)};
   pre.src=url}
  else if(src.startsWith('data:')&&main.src!==src){
   main.onload=()=>main.classList.add('ld');main.src=src;main.classList.add('ld')}}
 const cnt=$('.gal-count .num');if(cnt)cnt.textContent=(idx+1)+'/'+imgs.length;
 $$('[data-gal-dots] i').forEach((d,i)=>d.classList.toggle('on',i===idx));
 const thumbs=$('.thumbs');
 if(thumbs&&rebuildThumbs){thumbs.innerHTML=imgs.map((im,i)=>
   `<button class="thumb ${i===idx?'on':''}" data-act="thumb" data-i="${i}" aria-label="صورة ${i+1}">${imgTag(im,160,'',p.updatedAt)}</button>`).join('');
  observeImgs(thumbs)}
 else $$('.thumb').forEach((t,i)=>t.classList.toggle('on',i===idx))}
const globalOrderText=fd=>{const store=fd.get('store'),label=store==='aliexpress'?'AliExpress':store==='shein'?'SHEIN':'متجر آخر';
 return['طلب منتج من الخارج ('+label+')','الرابط: '+String(fd.get('url')||'').trim(),
 'الكمية: '+(fd.get('qty')||1),fd.get('color')?'اللون / الموديل: '+fd.get('color'):'',
 fd.get('size')?'المقاس: '+fd.get('size'):'',fd.get('notes')?'ملاحظات: '+fd.get('notes'):'',
 fd.get('name')?'الاسم: '+fd.get('name'):'',fd.get('phone')?'الهاتف: '+fd.get('phone'):'',
 'ممكن السعر النهائي بالليرة السورية؟'].filter(Boolean).join('\n')};
/* ---------- أحداث مفوّضة واحدة ---------- */
document.addEventListener('click',async e=>{
 if(state.suppressClickUntil&&Date.now()<state.suppressClickUntil){e.preventDefault();e.stopPropagation();return}
 const el=e.target.closest('[data-act]');if(!el)return;
 const act=el.dataset.act;
 if(act==='fav'){e.stopPropagation();const id=el.dataset.id;
  state.wish.has(id)?state.wish.delete(id):state.wish.add(id);saveWish();
  if(state.wish.has(id)&&!reducedMotion()){const sv=el.querySelector('svg');
   if(sv&&sv.animate)sv.animate([{transform:'scale(1)'},{transform:'scale(1.4) rotate(-6deg)',offset:.35},
    {transform:'scale(.92)',offset:.65},{transform:'scale(1)'}],{duration:400,easing:'cubic-bezier(.22,1,.36,1)'})}
  $$(`[data-act="fav"][data-id="${CSS.escape(id)}"]`).forEach(b=>{
   b.classList.toggle('on',state.wish.has(id));b.setAttribute('aria-pressed',state.wish.has(id))});
  clearSwipeCache();scheduleSwipePrewarm();
  if(state.route.name==='fav')render();return}
 if(act==='open-search'){state.focusSearch=true;navigate('#/search');return}
 if(act==='open-product'){navigate('#/p/'+encodeURIComponent(el.dataset.id));return}
 if(act==='search-term'||act==='search-all'){const q=el.dataset.q||'';saveRecentSearch(q);state.focusSearch=false;
  state.query=q;navigate('#/search?q='+encodeURIComponent(q));return}
 if(act==='clear-recent'){lsSet('td_recent_searches_v1',[]);
  const inp=document.querySelector('.searchbar-page input[name="q"]');if(inp)showSuggest(inp);return}
 if(act==='go'){navigate(el.dataset.hash);return}
 if(act==='home'){state.justOrdered=null;goHomeReset();return}
 if(act==='success-dismiss'){state.justOrdered=null;render();return}
 if(act==='back'){if(state.overlay)closeOverlay();
  else if(state.route.name==='product'&&!reducedMotion()&&!state.closingProd){
   state.closingProd=true;const pp=$('.prod-page');
   const go=()=>{state.closingProd=false;
    if(state.navDepth>0&&history.length>1)history.back();else navigate('#/')};
   state.skipPageAnim=true;
   if(pp&&pp.animate){const a=pp.animate(
     [{transform:'none',opacity:1},{transform:'translateY(18px) scale(.99)',opacity:.55}],
     {duration:170,easing:'cubic-bezier(.5,0,.75,0)',fill:'forwards'});
    a.onfinish=go;a.oncancel=go;setTimeout(()=>{if(state.closingProd)go()},240)}
   else go()}
  else if(state.navDepth>0&&history.length>1)history.back();else navigate('#/');return}
 if(act==='apk-missing'){e.preventDefault();toast('رابط تنزيل التطبيق يُجهَّز حاليًا — تابعنا قريبًا');return}
 if(act==='more'){const k=el.dataset.key;state.more[k]=(state.more[k]||0)+1;render();return}
 if(act==='top'){window.scrollTo({top:0,behavior:'smooth'});return}
 if(act==='drawer'){openOverlay('drawer');return}
 if(act==='close-overlay'){closeOverlay();return}
 if(act==='drawer-go'){closeOverlay(true);history.replaceState(null,'',location.href);navigate(el.dataset.hash);return}
 if(act==='drawer-about'){closeOverlay(true);history.replaceState(null,'',location.href);location.href='/about.html';return}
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
  if(willOpen&&grp)setTimeout(()=>grp.scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'nearest'}),60);
  return}
 if(act==='go-cat'||act==='drawer-cat'){state.sub=el.dataset.sub||'';state.sort=state.sort||'best';
  if(act==='drawer-cat'){closeOverlay(true);history.replaceState(null,'',location.href)}
  navigate(el.dataset.key==='all'?'#/':subHash(el.dataset.key,el.dataset.sub||''));return}
 if(act==='drawer-sub'){state.sub=el.dataset.sub;closeOverlay(true);
  history.replaceState(null,'',location.href);navigate(subHash(el.dataset.key,el.dataset.sub));return}
 if(act==='dismiss-app'){lsSet(K.appDismissed,true);render();return}
 if(act==='photo-search'){const inp=$('[data-photo-input]');if(inp)inp.click();return}
 if(act==='ask'){navigate('#/ai');return}
 if(act==='track'){navigate('#/track');return}
 if(act==='global-store'){state.globalStore=el.dataset.store||'shein';navigate('#/global');return}
 if(act==='global-select'){state.globalStore=el.dataset.store;render();return}
 if(act==='open-store'){const ali=el.dataset.store==='aliexpress',web=ali?'https://ar.aliexpress.com':'https://ar.shein.com';
  if(/Android/i.test(navigator.userAgent)){const pkg=ali?'com.alibaba.aliexpresshd':'com.zzkko';
   location.href='intent://'+(ali?'ar.aliexpress.com/':'ar.shein.com/')+'#Intent;scheme=https;package='+pkg+';S.browser_fallback_url='+encodeURIComponent(web)+';end'}
  else window.open(web,'_blank','noopener');return}
 if(act==='paste-url'){try{const t=await navigator.clipboard.readText();const inp=$('[data-form="global-order"] [name="url"]');
   if(inp&&t){inp.value=t.trim();inp.dispatchEvent(new Event('input',{bubbles:true}))}}catch(e){toast('الصق الرابط يدويًا داخل الحقل')}return}
 if(act==='global-wa'){const form=el.closest('form'),fd=new FormData(form);
  const store=fd.get('store'),url=String(fd.get('url')||'').trim();if(!url){toast('الصق رابط المنتج أولاً');return}
  window.open(waLink(globalOrderText(fd)),'_blank','noopener');return}
 if(act==='cancel-order'){const o=state.orders.find(x=>String(x.id)===el.dataset.id);if(!o)return;
  if(orderStage(o.status)!==0){toast('لا يمكن إلغاء الطلب بعد تأكيده أو بدء تجهيزه من المتجر.');render();return}
  if(!confirm('هل أنت متأكد من إلغاء الطلب '+o.id+'؟'))return;
  el.disabled=true;el.textContent='جارٍ إلغاء الطلب…';
  const last4=String(state.profile.phone||state.draft.phone||'').replace(/\D/g,'').slice(-4);
  try{const base=orderBase();
   const d=await fetchJson(base+'/api/order-status',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({action:'cancel',id:o.id,phoneLast4:last4})},12000);
   if(!d||d.ok===false)throw new Error(d?.error||'cancel');
   o.status='ملغي';lsSet(K.orders,state.orders);render();toast('تم إلغاء طلبك '+o.id+' بنجاح.')}
  catch(e){el.disabled=false;el.textContent='إلغاء الطلب';
   toast('تعذّر إلغاء الطلب الآن؛ قد يكون تأكد من الإدارة. حدّث التتبع أو تواصل معنا.');lastOrderSync=0;syncOrders()}
  return}
 if(act==='ai-quick'){askAi(el.dataset.q);return}
 if(act==='notif-clear'){state.notifs=[];lsSet('bushra_notifs_v1',[]);render();return}
 if(act==='notif-open'){const n=(state.notifs||[]).find(x=>String(x.id)===el.dataset.id);
  if(n?.productId&&state.byId.has(String(n.productId)))navigate('#/p/'+encodeURIComponent(n.productId));
  else if(n?.targetUrl&&String(n.targetUrl).startsWith('#/'))navigate(n.targetUrl);return}
 if(act==='visual-admin'){if(!state.visual.url)return;try{await sendChat('طلب توفير / استفسار عن هذا الموديل بالصورة',state.visual.url);
   navigate('#/chat');toast('أُرسلت الصورة للإدارة')}catch(e){toast('تعذّر إرسال الصورة؛ تحقق من الإنترنت')}return}
 if(act==='banner'){const a=el.dataset.action||'';
  if(a.startsWith('cat:')){const name=a.slice(4).trim();
   const alias={'إلكترونيات':'watches','ساعات':'watches','ساعات وإلكترونيات':'watches',
    'نساء':'women','رجال':'men','اطفال':'kids','أطفال':'kids','اكسسوارات':'acc','إكسسوارات':'acc'};
   const c=CATS.find(x=>x.key===name||x.cat===name||x.label===name);
   const key=c?c.key:alias[name];
   navigate(key&&key!=='all'?'#/cat/'+key:'#/')}return}
 if(act==='theme'){const dark=document.documentElement.dataset.theme!=='dark';
  document.documentElement.dataset.theme=dark?'dark':'';
  try{localStorage.setItem(K.theme,dark?'dark':'light')}catch(e){}
  $$('[data-theme-label]').forEach(s=>s.textContent=dark?'الداكن مفعّل':'الفاتح مفعّل');$$('[data-theme-switch]').forEach(s=>s.classList.toggle('on',dark));$$('[data-act="theme"]').forEach(b=>b.setAttribute('aria-pressed',dark));return}
 if(act==='retry-load'){state.loadError=false;render();loadData();setTimeout(()=>syncNotifs(false),2500);setInterval(()=>{if(document.hidden)return;syncNotifs(false);if(state.route.name==='chat')syncChat()},10000);return}
 /* منتج */
 const p=state.byId.get(state.prod.id);
 if(act==='prod-tab'){state.prod.tab=el.dataset.v;render();return}
 if(act==='thumb'&&p){state.prod.img=+el.dataset.i;updateGallery(p,0);return}
 if(act==='gal'&&p){const n=prodImages(p).length;
  state.prod.img=(state.prod.img+(+el.dataset.dir)+n)%n;updateGallery(p,+el.dataset.dir);return}
 if(act==='size'&&p){state.prod.size=el.dataset.v;
  $$('.size-btn').forEach(b=>{const on=b.dataset.v===state.prod.size;
   b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});updateHint(p);return}
 if(act==='color'&&p){state.prod.color=el.dataset.v;state.prod.img=0;
  $$('.color-opt').forEach(b=>{const on=b.dataset.v===state.prod.color;
   b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  updateGallery(p,0,true);updateHint(p);return}
 if(act==='qty'){state.prod.qty=Math.min(20,Math.max(1,state.prod.qty+(+el.dataset.d)));
  const qb=$('.prod-body .qty b');if(qb){qb.textContent=state.prod.qty;
   if(!reducedMotion()&&qb.animate)qb.animate([{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:240})}return}
 if(act==='add-cart'&&p){if(!validateSelection(p))return;
  addToCart(p,state.prod.color,state.prod.size,state.prod.qty);
  state.pendingOrderId=null;flyToCart();toast('✓ تمت الإضافة إلى السلة');return}
 if(act==='buy-now'&&p){if(!validateSelection(p))return; /* للدفع داخل الموقع، لا واتساب أبدًا */
  addToCart(p,state.prod.color,state.prod.size,state.prod.qty);state.pendingOrderId=null;
  /* «الآن» يعني هذا المنتج فقط: إلغاء تحديد أي أصناف سابقة */
  state.cart.forEach(i=>{i.selected=
   i.id===p.id&&i.color===state.prod.color&&i.size===state.prod.size});
  saveCart();navigate('#/checkout');return}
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
 if(act==='del-item'){state.cart.splice(+el.dataset.i,1);saveCart();state.pendingOrderId=null;render();return}
 if(act==='cart-qty'){const i=state.cart[+el.dataset.i];
  i.qty=Math.min(20,Math.max(1,i.qty+(+el.dataset.d)));saveCart();state.pendingOrderId=null;render();
  const tot=$('.cart-bar .total');if(tot&&!reducedMotion())tot.classList.add('num-pop');return}
 if(act==='clear-cart'){state.cart=[];saveCart();state.pendingOrderId=null;state.couponApplied=null;render();toast('أُفرغت السلة');return}
 /* دفع */
 if(act==='coupon'){const form=el.closest('form');saveDraftFromForm(form);
  const code=state.draft.coupon.trim().toUpperCase();
  const valid=cfg().promoEnabled&&code&&code===String(cfg().promoCouponCode||'').toUpperCase()
   &&+cfg().promoCouponPercent>0;
  state.couponApplied=valid?{code,percent:Math.min(90,+cfg().promoCouponPercent)}:null;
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
 if(act==='reset-pass'){const form=el.closest('form');
  const email=String(form?.querySelector('[name=email]')?.value||'').trim();
  if(!email){toast('أدخل بريدك الإلكتروني أولاً');return}
  try{await loadFirebase();
   await window.firebase.auth().sendPasswordResetEmail(email);
   toast('إن كان البريد مسجلًا، سيصلك رابط استعادة كلمة المرور')}
  catch(err){toast(authErr(err))}return}
 if(act==='signout'){try{if(authConfigured()){await loadFirebase();
    await window.firebase.auth().signOut()}}catch(e){}
  setUser(null);render();return}
 if(act==='clear-local'){
  try{if(authConfigured()){await loadFirebase();
    await window.firebase.auth().signOut()}}catch(e){}
  for(const k of Object.values(K))localStorage.removeItem(k);
  localStorage.removeItem('trendab_app');
  localStorage.removeItem('td_recent_searches_v1');
  state.cart=[];state.wish=new Set();state.orders=[];state.profile={};state.user=null;
  state.gov='حلب';state.couponApplied=null;state.pendingOrderId=null;
  state.draft={name:'',phone:'',gov:'',address:'',notes:'',coupon:'',consent:false,method:'direct',shamRef:'',intl:false};
  document.documentElement.dataset.theme=
   matchMedia('(prefers-color-scheme: dark)').matches?'dark':'';
  lsSet(K.cartCleared,Date.now()); /* شاهد زمني فقط حتى لا تعود سلة قديمة */
  await idbDel('catalog');await idbDel('catalog-heavy');
  try{if(window.caches){const keys=await caches.keys();
   await Promise.all(keys.filter(k=>k.startsWith('trendab-')).map(k=>caches.delete(k)))}}catch(e){}
  render();toast('مُسحت بياناتك المحلية من هذا الجهاز');return}
});
document.addEventListener('change',e=>{const el=e.target.closest('[data-act]');if(!el)return;
 if(el.dataset.act==='sort'){state.sort=el.value;state.more={};render()}
 if(el.dataset.act==='gov'){state.gov=el.value;lsSet(K.gov,state.gov);toast('التوصيل إلى: '+state.gov)}});
document.addEventListener('input',e=>{const form=e.target.closest('form[data-form="checkout"]');
 if(form){saveDraftFromForm(form);state.pendingOrderId=null}
 if(e.target.matches?.('.searchbar-page input[name="q"]'))showSuggest(e.target)});
document.addEventListener('submit',async e=>{const form=e.target.closest('[data-form]');if(!form)return;
 e.preventDefault();const kind=form.dataset.form,fd=new FormData(form);
 if(kind==='search'){const q=String(fd.get('q')||'').trim();state.query=q;saveRecentSearch(q);state.focusSearch=false;
  navigate('#/search?q='+encodeURIComponent(q));return}
 if(kind==='checkout'){placeOrder(form);return}
 if(kind==='global-order'){const url=String(fd.get('url')||'').trim(),err=$('[data-global-err]');
  let host='';try{host=new URL(url).hostname}catch(e){}
  if(!/^https?:\/\//i.test(url)||!host){err.hidden=false;err.textContent='الصق رابط منتج صحيحًا أولاً.';return}
  state.profile={...state.profile,name:String(fd.get('name')||state.profile.name||''),phone:String(fd.get('phone')||state.profile.phone||'')};lsSet(K.profile,state.profile);
  const btn=form.querySelector('[type=submit]');btn.disabled=true;btn.textContent='جارٍ إرسال الطلب…';
  try{await sendChat(globalOrderText(fd),'',{type:'global-order',store:fd.get('store'),url,size:fd.get('size'),color:fd.get('color'),qty:+fd.get('qty')||1,notes:fd.get('notes')});
   navigate('#/chat');toast('أُرسل طلبك العالمي للإدارة')}catch(e){err.hidden=false;err.textContent='تعذّر إرسال الطلب؛ تحقق من الإنترنت أو أرسله عبر واتساب.';
   btn.disabled=false;btn.textContent='إرسال الطلب للإدارة'}return}
 if(kind==='ai'){askAi(fd.get('q'));return}
 if(kind==='admin-chat'){const text=String(fd.get('text')||'').trim(),file=form.querySelector('[name=image]')?.files?.[0];
  if(!text&&!file)return;state.chatBusy=true;render();
  try{let image='';if(file){if(file.size>3*1024*1024)throw new Error('big');image=await fileToDataUrl(file)}
   await sendChat(text||'صورة موديل',image)}catch(e){toast(e.message==='big'?'الصورة كبيرة؛ اختر صورة أصغر من 3MB':'تعذّر إرسال الرسالة؛ تحقق من الإنترنت')}
  state.chatBusy=false;if(state.route.name==='chat')render();return}
 if(kind==='profile'){state.profile={name:String(fd.get('name')||'').trim(),
  phone:String(fd.get('phone')||'').trim(),address:String(fd.get('address')||'').trim()};
  lsSet(K.profile,state.profile);toast('حُفظت بياناتك');return}
 if(kind==='email-auth'){const err=$('[data-auth-err]');
  if(!$('[data-auth-consent]')?.checked){err.hidden=false;
   err.textContent='وافق على الشروط والخصوصية أولاً';return}
  try{await emailAuth(String(fd.get('email')),String(fd.get('password')),e.submitter?.value||'in')}
  catch(ex){err.hidden=false;err.textContent=authErr(ex)}return}
 if(kind==='track'){const out=$('[data-track-result]');out.textContent='جارٍ البحث…';
  const base=orderBase();
  try{const ctl=new AbortController();const timer=setTimeout(()=>ctl.abort(),15000);
   const res=await fetch(base+'/api/order-status',{method:'POST',signal:ctl.signal,
   headers:{'Content-Type':'application/json'},
   body:JSON.stringify({id:String(fd.get('id')).trim(),phoneLast4:String(fd.get('phoneLast4')).trim()})});
   clearTimeout(timer);
   const d=await res.json().catch(()=>({}));
   out.textContent=res.ok?(d.status?('حالة طلبك: '+d.status):'وجدنا طلبك وهو قيد المراجعة.')
    :'لم نجد طلبًا بهذا الرقم والهاتف؛ تحقق منهما أو تواصل معنا.';
  }catch(ex){out.textContent='تعذّر التتبع حاليًا؛ حاول لاحقًا أو تواصل معنا عبر واتساب.'}return}
});
document.addEventListener('change',e=>{if(e.target.matches('[name="shamReceipt"]')){
  const n=$('[data-file-name]');if(n)n.textContent=e.target.files[0]?e.target.files[0].name:'لم تُختر صورة بعد';return}
 if(e.target.matches('[data-photo-input]')&&e.target.files[0])runVisual(e.target.files[0])});
let floatTimer=null,scrollTick=false;
window.addEventListener('scroll',()=>{if(scrollTick)return;scrollTick=true;
 requestAnimationFrame(()=>{scrollTick=false;const y=scrollY;if(y>10)state.userMoved=true;
  state.scrollPos.set(routeKey(state.route),y);
  const f=$('[data-floaters]'),top=$('[data-top-btn]');
  if(top&&top.hidden!==(y<700))top.hidden=y<700;
  if(f&&!f.classList.contains('hide'))f.classList.add('hide');
  if(f){clearTimeout(floatTimer);
   floatTimer=setTimeout(()=>{const f2=$('[data-floaters]');
    if(f2&&state.overlay===null)f2.classList.remove('hide')},650)}})},{passive:true});
let lastNavAt=0,lastNavHash=null;
const onNav=()=>{const now=Date.now();
 if(location.hash===lastNavHash&&now-lastNavAt<80)return;
 const sameHash=location.hash===lastNavHash;
 lastNavHash=location.hash;lastNavAt=now;
 if(state.overlay){closeOverlay(true);if(sameHash)return}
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
let swipe=null;
const catOrder=()=>CATS.map(c=>c.key);
const curCatKey=()=>state.route.name==='home'?'all':state.route.name==='cat'&&!state.route.sub?state.route.key:null;
const swipeCache=new Map();let prewarmTimer=null,prewarmGen=0;
function buildCatMain(key){
 const html=key==='all'?homeHtml():catHtml(key);
 const doc=new DOMParser().parseFromString(html,'text/html'),pm=doc.querySelector('main.page');
 if(!pm)return null;
 const pv=document.createElement('main');pv.className='page wrap';pv.innerHTML=pm.innerHTML;
 /* أول صور الجار تُجهّز مبكرًا بمقاسها المحجوز، فلا فراغ ثم نطّة */
 $$('img[data-src],img[data-imgkey]',pv).slice(0,6).forEach(im=>{im.dataset.prio='1';queueImg(im)});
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
 if('requestIdleCallback'in window)requestIdleCallback(()=>{prewarmTimer=setTimeout(step,60)},{timeout:1200});
 else prewarmTimer=setTimeout(step,400)}
function takePreview(key){
 let pv=swipeCache.get(key);swipeCache.delete(key);
 if(!pv)pv=buildCatMain(key);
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
 if(ink&&swipe.fromTab&&swipe.toTab){
  const p=Math.min(1,Math.abs(dx)/width),a=swipe.fromTab,b=swipe.toTab;
  if(swipe.tabsEl&&swipe.tabFrom!=null)
   swipe.tabsEl.scrollLeft=swipe.tabFrom+(swipe.tabTo-swipe.tabFrom)*p;
  ink.style.transform=`translate3d(${a.offsetLeft+(b.offsetLeft-a.offsetLeft)*p}px,0,0) scaleX(${1+(b.offsetWidth/a.offsetWidth-1)*p})`;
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
 const tabsEl=document.querySelector('.tabs');swipe.tabsEl=tabsEl;
 const targetOf=t=>{if(!t||!tabsEl)return tabsEl?tabsEl.scrollLeft:0;
  const nr=tabsEl.getBoundingClientRect(),tr=t.getBoundingClientRect();
  return tabsEl.scrollLeft+(tr.left+tr.width/2)-(nr.left+nr.width/2)};
 swipe.tabFrom=tabsEl?tabsEl.scrollLeft:0;swipe.tabTo=targetOf(swipe.toTab);
 const ink=document.querySelector('.tabs .tab-ink');swipe.ink=ink||null;
 if(ink&&swipe.fromTab){ink.style.transition='none';
  ink.style.width=swipe.fromTab.offsetWidth+'px';ink.style.transformOrigin='left center'}
 if(!next)return false;
 const pv=takePreview(next);if(!pv){swipe.next=null;return false}
 pv.classList.add('page-preview');pv.dataset.side=swipe.side;
 const app=$('#app'),tabs=document.querySelector('.tabs');
 app.style.position='relative';
 /* محاذاة لأسفل الشريط الثابت داخل الشاشة، لا لقمة الصفحة الحالية */
 const tabsBottom=tabs?tabs.getBoundingClientRect().bottom:64;
 pv.style.top=(scrollY+tabsBottom-(app.offsetTop||0))+'px';
 pv.style.left=swipe.main.offsetLeft+'px';pv.style.width=swipe.width+'px';
 pv.style.minHeight=Math.max(320,innerHeight-tabsBottom)+'px';
 pv.style.transform=`translate3d(${swipe.dx+swipe.side*swipe.width}px,0,0)`;
 app.appendChild(pv);swipe.preview=pv;observeImgs(pv);
 $$('img[data-src],img[data-imgkey]',pv).slice(0,6).forEach(im=>{im.dataset.prio='1';queueImg(im)});
 return true}
function settleSwipe(go){
 if(!swipe)return;const sw=swipe;swipe=null;
 if(sw.raf)cancelAnimationFrame(sw.raf);
 if(sw.locked)state.suppressClickUntil=Date.now()+400;
 const{main,preview,next,side,width,dx,vx}=sw;
 const app=$('#app');
 const cleanup=()=>{main.style.transform='';main.style.willChange='';main.classList.remove('swiping');main.style.removeProperty('--swipe-dim');
  if(app)app.style.position=''};
 const finish=()=>{
  if(go&&next){
   if(preview){preview.classList.remove('page-preview');preview.style.cssText='';
    preview.removeAttribute('data-side');main.replaceWith(preview)}
   cleanup();
   const hash=next==='all'?'#/':'#/cat/'+next;
   state.navDepth++;history.pushState(null,'',hash);
   state.route=parseRoute();state.lastRouteKey=routeKey(state.route);
   state.scrollPos.set(state.lastRouteKey,0);window.scrollTo(0,0);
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
   bindBanner();scheduleSwipePrewarm();
  }else{
   stashPreview(next,preview);cleanup();syncTabs(sw.cur,true);scheduleSwipePrewarm()}};
 if(reducedMotion()||!main.animate){finish();return}
 const target=go?(dx>0?width:-width):0;
 const remain=Math.abs(target-dx);
 const dur=Math.round(Math.max(150,Math.min(270,remain/Math.max(1.15,Math.abs(vx)))));
 const ease='cubic-bezier(.22,1,.36,1)';
 const a=main.animate([{transform:`translate3d(${dx}px,0,0)`},
  {transform:`translate3d(${target}px,0,0)`}],{duration:dur,easing:ease,fill:'forwards'});
 if(preview)preview.animate([{transform:`translate3d(${dx+side*width}px,0,0)`},
  {transform:`translate3d(${target+side*width}px,0,0)`}],{duration:dur,easing:ease,fill:'forwards'});
 if(sw.ink&&sw.fromTab){
  const dest=go&&sw.toTab?sw.toTab:sw.fromTab;
  sw.ink.style.transition=`transform ${dur}ms ${ease}`;
  sw.ink.style.transform=`translate3d(${dest.offsetLeft}px,0,0) scaleX(${dest.offsetWidth/sw.fromTab.offsetWidth})`}
 let done=false;const once=()=>{if(!done){done=true;finish()}};
 a.onfinish=once;a.oncancel=once;setTimeout(once,dur+60)}
document.addEventListener('touchstart',e=>{
 if(state.overlay||swipe||!curCatKey()||e.touches.length!==1)return;
 if(e.target.closest('.rail,.circles,.tabs,.banner-track,.thumbs,.subchips,.gallery,input,textarea,select'))return;
 const main=document.querySelector('main.page:not(.page-preview)');if(!main)return;
 const t=e.touches[0],now=performance.now();
 swipe={cur:curCatKey(),x:t.clientX,y:t.clientY,dx:0,rawDx:0,main,preview:null,next:null,side:0,
  width:main.getBoundingClientRect().width||innerWidth,dir:0,locked:false,raf:0,onKey:null,
  lastX:t.clientX,lastT:now,vx:0};
 state.userMoved=true},{passive:true});
document.addEventListener('touchmove',e=>{
 if(!swipe||e.touches.length!==1)return;
 const t=e.touches[0],now=performance.now();
 const rawDx=t.clientX-swipe.x,dy=t.clientY-swipe.y;
 const dt=Math.max(1,now-swipe.lastT),inst=(t.clientX-swipe.lastX)/dt;
 const decay=Math.exp(-dt/90);swipe.vx=swipe.vx*decay+inst*(1-decay);
 swipe.lastX=t.clientX;swipe.lastT=now;
 if(!swipe.locked){
  if(Math.abs(rawDx)<8)return;
  if(Math.abs(dy)>Math.abs(rawDx)*1.2){swipe=null;return}
  swipe.locked=true;swipe.dir=rawDx>0?1:-1;
  swipe.main.style.willChange='transform';swipe.main.classList.add('swiping');
  attachPreview(swipe.dir);
 }else if(Math.abs(rawDx)>26&&Math.sign(rawDx)!==swipe.dir){
  /* عكس الاتجاه والإصبع عليها: الجار الآخر فورًا بلا قفزة */
  swipe.dir=Math.sign(rawDx);attachPreview(swipe.dir)}
 if(swipe.locked&&e.cancelable)e.preventDefault();
 swipe.rawDx=rawDx;
 /* عند الطرف بلا جار: مقاومة مطاطية خفيفة بدل الجمود */
 swipe.dx=swipe.next?rawDx:rawDx*.28;
 queueSwipePaint()},{passive:false});
document.addEventListener('touchcancel',()=>{if(swipe)settleSwipe(false)},{passive:true});
document.addEventListener('touchend',()=>{
 if(!swipe)return;
 if(!swipe.locked){swipe=null;return}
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
document.addEventListener('touchstart',e=>{
 const g=e.target.closest('[data-gallery]');
 galX=g?e.touches[0].clientX:null;galY=g?e.touches[0].clientY:null;
 state.userMoved=true},{passive:true});
document.addEventListener('touchend',e=>{
 if(galX===null||state.route.name!=='product')return;
 const dx=e.changedTouches[0].clientX-galX,dy=e.changedTouches[0].clientY-galY;
 galX=null;
 if(Math.abs(dx)<48||Math.abs(dy)>Math.abs(dx)*0.7)return;
 const p=state.byId.get(state.prod.id);if(!p)return;
 const n=prodImages(p).length;if(n<2)return;
 const dir=dx<0?1:-1;
 state.prod.img=(state.prod.img+dir+n)%n;updateGallery(p,dir)},{passive:true});
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'||e.key===' '){
  if(e.target.matches?.('.card,.maybe-row,.slide')){e.preventDefault();e.target.click()}}
 if(e.key==='Escape'&&state.overlay)closeOverlay()});
addEventListener('resize',()=>{const k=curCatKey();if(k)syncTabs(k,false)},{passive:true});
if(document.fonts?.ready)document.fonts.ready.then(()=>{const k=curCatKey();if(k)inkTo(tabEl(k),false)});
/* إقلاع */
render();loadData();setTimeout(()=>syncNotifs(false),2500);setInterval(()=>{if(document.hidden)return;syncNotifs(false);if(state.route.name==='chat')syncChat()},10000);
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))
 window.addEventListener('load',async()=>{try{
  const reg=await navigator.serviceWorker.register('/sw.js?v='+VER,{scope:'/'});
  /* الاختياريات بعد استقرار أول شاشة: لا تنافس المنتجات على النت الضعيف */
  const ask=()=>{const w=reg.active||reg.waiting||reg.installing;
   if(w)w.postMessage({type:'precache-optional'})};
  if('requestIdleCallback'in window)requestIdleCallback(ask,{timeout:6000});
  else setTimeout(ask,4000)}catch(e){}});
