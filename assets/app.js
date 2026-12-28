'use strict';
/* TrendAB v845 — محرك نظيف: حالة واحدة، راوتر hash + روابط /p/ و/c/، صفحات مستقلة.
   صفر مراقبين ومؤقتات دائمة وإعادة تحميل ذاتية. */
const VER='845';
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
 partial:false,missingCount:0,navDepth:0,userMoved:false,heavyIdxs:[],heavyLoading:false};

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
 cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.4"/></svg>',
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
  desc:str(p.desc),specs:str(p.specs),updatedAt:+p.updatedAt||0}}
const CONFIG_KEEP=['whatsappNumber','telegramUrl','facebookUrl','apkDownloadUrl','aiProxyUrl',
 'pushWorkerUrl','heroSlides','heroTitle','heroSub','heroBadge','heroImage','categoryImages',
 'dynamicCategories','promoCouponCode','promoCouponPercent','promoEnabled','shamCashName',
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
 state.config=t.config||{};state.version=t.version;state.loaded=true;state.loadError=false}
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
 if(state.loadError||!state.loaded)loadData();
 else if(state.heavyIdxs.length&&connGood())loadHeavy()});
document.addEventListener('visibilitychange',()=>{
 if(document.visibilityState==='visible'&&(state.loadError||state.partial))loadData()});

/* ---------- منتجات ---------- */
const catOf=key=>CATS.find(c=>c.key===key)||CATS[0];
function colorsOf(p){const list=[...(p.colors||[])];
 for(const k of Object.keys(p.colorImages||{}))if(!list.includes(k))list.push(k);return list}
function productsFor(key,sub=''){
 let list=state.products;
 if(key==='women'||key==='men'||key==='kids'||key==='acc'||key==='watches')
  list=list.filter(p=>p.category===catOf(key).cat);
 else if(key==='new')list=[...list].sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0));
 else if(key==='deals')list=list.filter(p=>priceOf(p).disc>0);
 else if(key==='local')list=list.filter(p=>!isGlobal(p));
 else if(key==='global')list=list.filter(p=>isGlobal(p));
 if(sub)list=list.filter(p=>p.subCategory===sub);
 return list}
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
  <button class="icon-btn round" data-act="ask" aria-label="تواصل واتساب">${I.chat}</button>
  <button class="icon-btn round bell" data-act="track" aria-label="طلباتي">${I.bell}</button>
  <button class="icon-btn round hdr-cart" data-act="go" data-hash="#/cart" aria-label="السلة">${I.cart}${cartCount()?`<span class="count-badge num">${cartCount()}</span>`:''}</button>
 </div></div></header>`}
const SEARCH_HINTS=['ابحث في تريند أَب…','ابحث عن عباية أو فستان…','ابحث عن جاكيت جلد...',
 'ابحث في التخفيضات…','ابحث عن ساعات وإلكترونيات...'];
const searchHintsHtml=()=>`<span class="search-hints" aria-hidden="true">${SEARCH_HINTS.map((h,i)=>
  `<span style="animation-delay:${i*3}s">${h}</span>`).join('')}</span>`;
const searchHtml=()=>{
 if(state.route&&state.route.name==='search')return`<form class="searchbar searchbar-page" data-form="search" role="search">
  <span class="s-ico">${I.search}</span>
  <input name="q" type="search" placeholder=" " autocomplete="off" enterkeyhint="search"
   value="${esc(state.query||'')}" aria-label="بحث">
  ${searchHintsHtml()}
  <button type="button" class="cam-btn" data-act="camera" aria-label="بحث أو طلب بالصورة">${I.cam}</button>
  <input type="file" accept="image/*" hidden data-camera-input></form>`;
 return`<div class="searchbar search-trigger" role="search">
  <button type="button" class="search-open" data-act="open-search" aria-label="فتح صفحة البحث">
   <span class="s-ico">${I.search}</span>${searchHintsHtml()}</button>
  <button type="button" class="cam-btn" data-act="camera" aria-label="بحث أو طلب بالصورة">${I.cam}</button>
  <input type="file" accept="image/*" hidden data-camera-input></div>`};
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
const HOME_TABS=['all','new','deals','local','global','women','men','kids','acc','watches'];
function tabsHtml(active,home){const list=home?HOME_TABS.map(k=>catOf(k)):CATS;
 return`<nav class="tabs" aria-label="الفئات">${list.map(c=>
 `<button class="tab ${c.key===active?'on':''} ${c.deals?'deals':''}" data-act="go-cat" data-key="${c.key}">
  ${esc(c.label)}${c.heart?' <span class="heart">♥</span>':''}</button>`).join('')}</nav>`}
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
const circlesHtml=()=>`<div class="circles">${CATS.slice(1,6).map(c=>`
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
  <button class="btn-global-start" data-act="global-store" data-store="">ابدأ طلبك العالمي</button></section>
 ${isApp()?'':`<section class="apk-card" aria-label="تنزيل تطبيق TrendAB"><div class="apk-copy"><span class="apk-k"><i></i> تطبيق أندرويد</span><h2>كل المتجر… في جيبك</h2><p>تجربة أسرع وأخف، وطلبك دائمًا أمامك.</p>
  <ul class="apk-feats"><li>تصفّح أسرع</li><li>تتبّع الطلب</li><li>حفظ المفضلة</li></ul>
  <a class="btn-apk" href="${esc(safeUrl(cfg().apkDownloadUrl)||'#')}" ${safeUrl(cfg().apkDownloadUrl)?'rel="noopener"':'data-act="apk-missing"'}><span>تنزيل التطبيق</span><small dir="ltr">APK</small></a>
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
   ${col('التسوق',[['نسائي','go-cat','data-key="women"'],['رجالي','go-cat','data-key="men"'],
     ['أطفال','go-cat','data-key="kids"'],['إكسسوارات','go-cat','data-key="acc"'],
     ['ساعات وإلكترونيات','go-cat','data-key="watches"']])}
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
const floatersHtml=()=>`<button class="top-btn" data-act="top" aria-label="الصعود للأعلى" hidden data-top-btn>↑</button><div class="floaters hide" data-floaters>
 <button class="float-btn" data-act="ask" aria-label="اسأل تريند أَب"><img src="/img/ai-logo.png" alt=""></button>
 <a class="float-btn wa" href="${esc(waLink('مرحبًا تريند أَب، للطلب أو المساعدة'))}" target="_blank" rel="noopener" aria-label="واتساب">${I.wa}</a></div>`;
const shell=(inner,active,extra='')=>`${headerHtml()}<main class="wrap page">${searchHtml()}${inner}</main>${extra}${active==='home'?floatersHtml():''}${bottomNavHtml(active)}`;
const loadingHtml=()=>shell(`<div class="sk card-sk"></div><div class="sk banner-sk"></div>
 <div class="grid"><div class="sk prod-sk"></div><div class="sk prod-sk"></div>
 <div class="sk prod-sk"></div><div class="sk prod-sk"></div></div>`,'home');
const errorHtml=()=>shell(`<div class="empty"><div class="big">تعذّر تحميل المنتجات</div>
 تحقق من الاتصال ثم أعد المحاولة.<br><br><button class="btn" data-act="retry-load">إعادة المحاولة</button></div>`,'home');

/* ---------- صفحات المتجر ---------- */
const moreBtn=(key,total,shown)=>total>shown?
 `<div class="more-wrap"><button class="btn ghost more-btn" data-act="more" data-key="${key}">
  عرض المزيد · تبقّى <span class="num">${total-shown}</span></button></div>`:'';
function homeHtml(){
 const deals=productsFor('deals'),women=productsFor('women'),men=productsFor('men'),
 kids=productsFor('kids'),acc=productsFor('acc'),watches=productsFor('watches'),all=sorted(state.products);
 return shell(`${deliverHtml()}${tabsHtml('all',true)}${bannerHtml()}${circlesHtml()}${trustHtml()}
 ${railHtml('التخفيضات',deals,'deals')}
 ${railHtml('نسائي',women,'women')}
 ${sortBar()}
 <section><div class="sec-head"><h2>اختياراتنا</h2></div>
 ${gridHtml(all.slice(0,12+(state.more.home||0)*12))}${moreBtn('home',all.length,12+(state.more.home||0)*12)}</section>
 ${railHtml('رجالي',men,'men')}${railHtml('أطفال',kids,'kids')}
 ${railHtml('إكسسوارات',acc,'acc')}${railHtml('ساعات وإلكترونيات',watches,'watches')}
 ${footerHtml()}`,'home')}
function catHtml(key){
 const c=catOf(key),base=productsFor(key);
 const subs=[...new Set(base.map(p=>p.subCategory).filter(Boolean))];
 const list=sorted(productsFor(key,state.sub));
 return shell(`${tabsHtml(key)}
 ${subs.length?`<div class="subchips"><button class="subchip ${!state.sub?'on':''}" data-act="sub" data-sub="">الكل</button>
  ${subs.map(s=>`<button class="subchip ${state.sub===s?'on':''}" data-act="sub" data-sub="${esc(s)}">${esc(s)}</button>`).join('')}</div>`:''}
 <section><div class="sec-head"><h2>${esc(c.label)}</h2></div>${sortBar()}<div style="height:12px"></div>
 ${gridHtml(list.slice(0,24+(state.more['cat:'+key]||0)*24))}
 ${moreBtn('cat:'+key,list.length,24+(state.more['cat:'+key]||0)*24)}</section>`,'cats')}
function catImg(c){const live=(cfg().categoryImages||{})[c.cat||c.label];
 return live||c.img||'/img/cat-all.webp'}
function subsOf(key){const counts=new Map();
 for(const p of productsFor(key))if(p.subCategory)
  counts.set(p.subCategory,(counts.get(p.subCategory)||0)+1);
 return[...counts.entries()].sort((a,b)=>b[1]-a[1]).map(([s])=>s)}
function allCatsHtml(){
 const cats=CATS.slice(1,6),hero=cats[0],tiles=cats.slice(1);
 const quick=['new','deals','local','global'].map(catOf);
 const heroSubs=subsOf(hero.key).slice(0,6);
 return shell(`<div class="page-title cats-title"><h1>جميع <em>الفئات</em></h1><p>اختر فئتك وتصفّح بهدوء</p></div>
 <div class="allcats">
  <button class="allcat feat" data-act="go-cat" data-key="${hero.key}" aria-label="${esc(hero.label)}">
   <span class="feat-txt"><span class="k">تشكيلة نسائية</span><span class="t">${esc(hero.label)}</span>
   ${heroSubs.length?`<span class="s">${heroSubs.map(esc).join(' · ')}</span>`:''}
   <span class="cta">تصفّح الآن <span aria-hidden="true">${I.chevL}</span></span></span>
   <span class="im">${imgTag(catImg(hero),400,hero.label)}</span></button>
  ${tiles.map((c,i)=>{const rawSubs=subsOf(c.key).slice(0,2),subs=rawSubs.join(' · ').length>18?rawSubs.slice(0,1):rawSubs;
   return`<button class="allcat tile" data-act="go-cat" data-key="${c.key}" aria-label="${esc(c.label)}">
   <span class="im">${imgTag(catImg(c),400,c.label)}</span>
   <span class="lb"><span class="t">${esc(c.label)}</span>${subs.length?`<span class="s">${subs.map(esc).join(' · ')}</span>`:''}</span>
   <span class="go" aria-hidden="true">${I.chevL}</span></button>`}).join('')}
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
 <div data-search-live>${searchResultsHtml(q)}</div>`,'home')}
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
    <p>السياسة: لا يوجد إرجاع أو استبدال لتغيير الرغبة بعد تثبيت الطلب. إن وصلت قطعة محلية خاطئة كليًا أو متضررة عن المتفق عليه، تواصل معنا خلال <span class="num">24</span> ساعة من الاستلام مع صورة واضحة لمعالجة الخطأ. التفاصيل الكاملة في <a href="/terms.html" style="color:var(--brand);font-weight:800">الشروط والأحكام</a>.</p></details>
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
   <span><span class="t">الخيار الأسهل والمرن: ثبّت طلبك مباشرة داخل التطبيق</span>
   <span class="s" style="display:block">نراجع المقاس واللون وأجور الشحن ونؤكدها معك قبل أي تنفيذ نهائي.</span></span></button>
  ${shamOk?`<button type="button" class="pay-opt ${d.method==='shamcash'?'on':''}" data-act="method" data-v="shamcash">
   <span class="check ${d.method==='shamcash'?'on':''}">${d.method==='shamcash'?'✓':''}</span>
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
   <label class="file-btn">اختر صورة الإشعار<input type="file" name="shamReceipt" accept="image/*" class="file-input"></label>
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
function trackHtml(){return shell(`<div class="page-title"><h1>طلباتي</h1></div>
 ${state.orders.length?state.orders.slice().reverse().map(o=>`<div class="order-card">
  <div style="display:flex;justify-content:space-between;gap:10px"><b dir="ltr">${esc(o.id)}</b>
  <span class="count-chip">${esc(o.status||'قيد المراجعة')}</span></div>
  <p style="color:var(--muted);font-size:12.5px;line-height:1.9;margin:8px 0 0">
  ${o.date?'التاريخ: <span class="num" dir="ltr">'+fmtDate(o.date)+'</span><br>':''}
  الإجمالي: <b><span class="num">${fmt(o.total||0)}</span> ل.س</b></p></div>`).join('')
 :`<div class="empty"><div class="big">لا طلبات محفوظة على هذا الجهاز</div>
   طلباتك القادمة ستظهر هنا لتتبعها.</div>`}
 <form class="panel" data-form="track">
  <div class="opt-title" style="margin-top:0">تتبع طلب برقمه</div>
  <div class="field"><label>رقم الطلب</label><input name="id" required dir="ltr" style="text-align:left" placeholder="ORD-XXXXXXXXXX"></div>
  <div class="field"><label>آخر 4 أرقام من هاتفك</label><input name="phoneLast4" required inputmode="numeric" maxlength="4" dir="ltr" style="text-align:left" placeholder="1234"></div>
  <button class="btn" type="submit" style="width:100%">تتبع الطلب</button>
  <p data-track-result style="font-weight:800;font-size:13px;line-height:1.9"></p></form>`,'account')}

/* ---------- درج وورقة ---------- */
const CAT_ICON={
 women:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M9 3h6l-1 5 3.5 11h-11L10 8Z"/><path d="M9.5 8h5"/></svg>',
 men:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M8 4 3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0Z"/></svg>',
 kids:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5"/></svg>',
 acc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 3h12l3 6-9 12L3 9Z"/><path d="M3 9h18M12 21 8.5 9 12 3l3.5 6Z"/></svg>',
 watches:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="6"/><path d="M12 9v3l2 1.6M9.5 3.5h5l-.7 3H10.2ZM9.5 20.5h5l-.7-3H10.2Z"/></svg>'};
const DRAWER_LINKS=[['women','الأزياء النسائية'],['men','الأزياء الرجالية'],['kids','ملابس الأطفال'],
 ['acc','الإكسسوارات'],['watches','ساعات وإلكترونيات']];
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
 ${DRAWER_LINKS.map(([k,t])=>{const subs=subsOf(k);return`<button class="dlink" data-act="drawer-cat" data-key="${k}">
   <span class="ic">${CAT_ICON[k]||I.layers}</span>${t}${subs.length?`<span class="arr" data-toggle="${k}">${I.chevD}</span>`:'<span class="arr">${I.chevL}</span>'}</button>
  ${subs.length?`<div class="dsub">${subs.map(s=>
   `<button data-act="drawer-sub" data-key="${k}" data-sub="${esc(s)}">${esc(s)}</button>`).join('')}</div>`:''}`}).join('')}
 <div class="drawer-chips">
  <button data-act="drawer-cat" data-key="new">وصل حديثًا</button>
  <button data-act="drawer-cat" data-key="deals">التخفيضات</button>
  <button data-act="drawer-cat" data-key="local">محلي سريع</button>
  <button data-act="drawer-go" data-hash="#/cats">جميع الفئات</button></div>
 </nav>
 <button class="drawer-dark-btn" data-act="global-store" data-store="">تسوق عالمي وتواصي — SHEIN · AliExpress ${I.chevL}</button>
 <nav><button class="dlink" data-act="ask"><span class="ic">${I.chat}</span>اسأل تريند أَب<span class="arr">${I.chevL}</span></button></nav>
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
  if(parts[0]==='cat')return CATS.some(c=>c.key===parts[1])?{name:'cat',key:parts[1]}:{name:'home'};
  if(parts[0]==='cats')return{name:'cats'};
  if(parts[0]==='search')return{name:'search',q:q.get('q')||''};
  if(parts[0]==='p')return{name:'product',id:safeDecode(parts[1])};
  if(['cart','checkout','fav','account','track'].includes(parts[0]))return{name:parts[0]};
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
 if(r.name==='cat'){const c=catOf(r.key);title=c.label+' | TrendAB | تريند أَب';path='/c/'+r.key+'/';
  desc='تسوق '+c.label+' في TrendAB تريند أَب — توصيل لجميع المحافظات السورية وأسعار بالليرة السورية.';
  ld={'@context':'https://schema.org','@type':'CollectionPage',name:c.label,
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
 else if(['cart','checkout','account','track','fav','search'].includes(r.name)){
  robots='noindex,nofollow';path='/';
  title=({cart:'سلة المشتريات',checkout:'إتمام الطلب',account:'حسابي',
   track:'طلباتي',fav:'المفضلة',search:'البحث'}[r.name])+' | TrendAB | تريند أَب'}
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
const routeKey=r=>r.name+(r.key?':'+r.key:'')+(r.id?':'+r.id:'');
function render(){
 const r=state.route=parseRoute();const app=$('#app');
 if(!state.loaded){app.innerHTML=state.loadError?errorHtml():loadingHtml();observeImgs(app);return}
 let html='';
 if(r.name==='home')html=homeHtml();
 else if(r.name==='cat')html=catHtml(r.key);
 else if(r.name==='cats')html=allCatsHtml();
 else if(r.name==='search'){state.query=r.q;html=searchHtmlPage()}
 else if(r.name==='fav')html=favHtml();
 else if(r.name==='cart')html=cartHtml();
 else if(r.name==='checkout')html=checkoutHtml();
 else if(r.name==='account')html=accountHtml();
 else if(r.name==='track')html=trackHtml();
 else if(r.name==='product'){const p=state.byId.get(r.id);
  if(!p&&(state.partial||state.heavyIdxs.length)){loadHeavy();html=loadingHtml()}
  else if(!p){html=shell(`<div class="empty"><div class="big">المنتج غير موجود</div>
   ربما نفد أو تغيّر رابطه.<br><br><button class="btn" data-act="home">العودة للمتجر</button></div>`,'home')}
  else{if(state.prod.id!==p.id)state.prod={id:p.id,color:'',size:'',qty:1,img:0,tab:'product',reviews:null};
   html=productHtml(p)}}
 const rk=routeKey(r),prevKey=state.lastRouteKey;
 const navAnim=prevKey!==null&&prevKey!==rk&&!reducedMotion()&&!state.skipPageAnim;
 state.skipPageAnim=false;
 app.classList.toggle('anim-in',navAnim&&r.name!=='product');
 app.innerHTML=html;observeImgs(app);syncMeta(r);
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
   [{transform:`translateX(${dir*12}px)`,opacity:.9},{transform:'none',opacity:1}],
   {duration:220,easing:'cubic-bezier(.22,1,.36,1)'})}
 state.lastRouteKey=rk;
 const saved=state.scrollPos.get(routeKey(r));
 window.scrollTo(0,saved||0);
 if(r.name==='search'&&state.focusSearch){state.focusSearch=false;
  const inp=app.querySelector('.searchbar-page input[name="q"]');
  if(inp){inp.focus({preventScroll:true});try{inp.setSelectionRange(inp.value.length,inp.value.length)}catch(e){}}}
 if(r.name==='checkout')mountTurnstile();
 if(r.name==='account'&&authConfigured()&&!fbApp)loadFirebase().catch(()=>{});
 bindBanner()}
function navigate(hash){state.navDepth++;state.userMoved=false;
 if(state.heavyIdxs.length&&/#\/(cat|search|p\b)/.test(hash))loadHeavy();if(location.hash===hash)render();else location.hash=hash}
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
   apiBase:cfg().pushWorkerUrl||'',aiProxyUrl:cfg().aiProxyUrl||'',
   tracking:{id:null,phoneLast4:phone.slice(-4)}};
  payload.tracking.id=payload.id;
  if(method==='shamcash'){payload.shamCashTxId=d.shamRef.trim();
   payload.shamCashAccount=cfg().shamCashName||cfg().shamCashNumber||'';
   payload.shamCashCurrency='SYP';payload.shamCashAmountText=fmt(t.total)+' ل.س';
   if(receipt)payload.shamCashReceipt=receipt;
   payload.notes=(payload.notes?payload.notes+'\n':'')+'دفع شام كاش — رقم العملية: '+d.shamRef.trim()}
  const base=(cfg().pushWorkerUrl||'').replace(/\/$/,'');
  if(!base)throw new Error('خدمة الطلبات غير مهيأة حاليًا؛ تواصل معنا عبر واتساب.');
  const ctl=new AbortController();const timer=setTimeout(()=>ctl.abort(),25000);
  let res;try{res=await fetch(base+'/api/create-order',{method:'POST',signal:ctl.signal,
   headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})}
  finally{clearTimeout(timer)}
  const out=await res.json().catch(()=>({}));
  if(!res.ok||out.ok===false)throw new Error(out.message||out.error||'تعذّر إرسال الطلب؛ حاول مجددًا.');
  const finalId=out.id||out.orderId||payload.id;
  state.orders=[...state.orders,{id:finalId,status:'قيد المراجعة',total:t.total,date:Date.now()}].slice(-50);
  lsSet(K.orders,state.orders);
  const ordered=new Set(sel.map(i=>i.id+'|'+i.size+'|'+i.color));
  state.cart=state.cart.filter(i=>!ordered.has(i.id+'|'+i.size+'|'+i.color));saveCart();
  state.couponApplied=null;state.tsToken='';state.tsState='idle';state.pendingOrderId=null;
  state.draft={...state.draft,notes:'',coupon:'',shamRef:'',consent:false,method:'direct'};
  lsSet(K.draft,state.draft);
  state.placing=false;navigate('#/track');
  toast('تم تثبيت طلبك '+finalId+' — سنؤكد المقاس واللون والشحن معك');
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
/* ---------- أحداث مفوّضة واحدة ---------- */
document.addEventListener('click',async e=>{
 const el=e.target.closest('[data-act]');if(!el)return;
 const act=el.dataset.act;
 if(act==='fav'){e.stopPropagation();const id=el.dataset.id;
  state.wish.has(id)?state.wish.delete(id):state.wish.add(id);saveWish();
  if(state.wish.has(id)&&!reducedMotion()){const sv=el.querySelector('svg');
   if(sv&&sv.animate)sv.animate([{transform:'scale(1)'},{transform:'scale(1.4) rotate(-6deg)',offset:.35},
    {transform:'scale(.92)',offset:.65},{transform:'scale(1)'}],{duration:400,easing:'cubic-bezier(.22,1,.36,1)'})}
  $$(`[data-act="fav"][data-id="${CSS.escape(id)}"]`).forEach(b=>{
   b.classList.toggle('on',state.wish.has(id));b.setAttribute('aria-pressed',state.wish.has(id))});
  if(state.route.name==='fav')render();return}
 if(act==='open-search'){state.focusSearch=true;navigate('#/search');return}
 if(act==='open-product'){navigate('#/p/'+encodeURIComponent(el.dataset.id));return}
 if(act==='search-term'||act==='search-all'){const q=el.dataset.q||'';saveRecentSearch(q);state.focusSearch=false;
  state.query=q;navigate('#/search?q='+encodeURIComponent(q));return}
 if(act==='clear-recent'){lsSet('td_recent_searches_v1',[]);
  const inp=document.querySelector('.searchbar-page input[name="q"]');if(inp)showSuggest(inp);return}
 if(act==='go'){navigate(el.dataset.hash);return}
 if(act==='home'){goHomeReset();return}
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
 if(act==='go-cat'||act==='drawer-cat'){state.sub='';state.sort=state.sort||'best';
  if(act==='drawer-cat'){closeOverlay(true);history.replaceState(null,'',location.href)}
  navigate(el.dataset.key==='all'?'#/':'#/cat/'+el.dataset.key);return}
 if(act==='drawer-sub'){state.sub=el.dataset.sub;closeOverlay(true);
  history.replaceState(null,'',location.href);navigate('#/cat/'+el.dataset.key);render();return}
 if(act==='sub'){state.sub=el.dataset.sub;state.more={};render();return}
 if(act==='dismiss-app'){lsSet(K.appDismissed,true);render();return}
 if(act==='camera'){const inp=$('[data-camera-input]');if(inp)inp.click();return}
 if(act==='ask'){window.open(waLink('مرحبًا تريند أَب، أحتاج مساعدة / أريد الاستفسار عن منتج'),'_blank','noopener');return}
 if(act==='track'){navigate('#/track');return}
 if(act==='global-store'){const store=el.dataset.store;
  window.open(waLink(store?`مرحبًا تريند أَب، أريد طلب منتج من ${store} — سأرسل الرابط أو الصورة`
   :'مرحبًا تريند أَب، أريد بدء طلب عالمي — سأرسل الرابط أو الصورة'),'_blank','noopener');return}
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
 if(act==='retry-load'){state.loadError=false;render();loadData();return}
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
 if(kind==='profile'){state.profile={name:String(fd.get('name')||'').trim(),
  phone:String(fd.get('phone')||'').trim(),address:String(fd.get('address')||'').trim()};
  lsSet(K.profile,state.profile);toast('حُفظت بياناتك');return}
 if(kind==='email-auth'){const err=$('[data-auth-err]');
  if(!$('[data-auth-consent]')?.checked){err.hidden=false;
   err.textContent='وافق على الشروط والخصوصية أولاً';return}
  try{await emailAuth(String(fd.get('email')),String(fd.get('password')),e.submitter?.value||'in')}
  catch(ex){err.hidden=false;err.textContent=authErr(ex)}return}
 if(kind==='track'){const out=$('[data-track-result]');out.textContent='جارٍ البحث…';
  const base=(cfg().pushWorkerUrl||'').replace(/\/$/,'');
  if(!base){out.textContent='خدمة التتبع غير مهيأة حاليًا؛ تواصل معنا عبر واتساب.';return}
  try{const ctl=new AbortController();const timer=setTimeout(()=>ctl.abort(),15000);
   const res=await fetch(base+'/api/track-order',{method:'POST',signal:ctl.signal,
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
 if(e.target.matches('[data-camera-input]')&&e.target.files[0]){
 toast('اخترت صورة — أرسلها لنا عبر واتساب لطلب توفير الموديل');
 window.open(waLink('مرحبًا تريند أَب، عندي صورة موديل أريد توفيره — سأرفقها هنا'),'_blank','noopener')}});
let floatTimer=null,scrollTick=false;
window.addEventListener('scroll',()=>{if(scrollTick)return;scrollTick=true;
 requestAnimationFrame(()=>{scrollTick=false;const y=scrollY;if(y>10)state.userMoved=true;
  state.scrollPos.set(routeKey(state.route),y);
  const f=$('[data-floaters]'),top=$('[data-top-btn]');
  if(top&&top.hidden!==(y<700))top.hidden=y<700;
  if(f&&!f.classList.contains('hide'))f.classList.add('hide');
  if(f){clearTimeout(floatTimer);
   floatTimer=setTimeout(()=>{const f2=$('[data-floaters]');
    if(f2&&state.overlay===null&&scrollY>240)f2.classList.remove('hide')},650)}})},{passive:true});
let lastNavAt=0,lastNavHash=null;
const onNav=()=>{const now=Date.now();
 if(location.hash===lastNavHash&&now-lastNavAt<80)return;
 const sameHash=location.hash===lastNavHash;
 lastNavHash=location.hash;lastNavAt=now;
 if(state.overlay){closeOverlay(true);if(sameHash)return}
 render()};
window.addEventListener('hashchange',onNav);
window.addEventListener('popstate',onNav);
/* سحب بين صفحات الفئات: يتبع الإصبع بخفة ثم ينتقل أو يرجع بنعومة */
let touchX=null,touchY=null,swipeEl=null,swipeDx=0,swipeOn=false;
const swipeReset=()=>{if(swipeEl){const el=swipeEl;
  if(!reducedMotion()&&el.animate)el.animate(
   [{transform:el.style.transform||'none'},{transform:'none'}],{duration:180,easing:'cubic-bezier(.22,1,.36,1)'});
  el.style.transform='';el.style.opacity=''}
 touchX=null;swipeEl=null;swipeDx=0;swipeOn=false};
document.addEventListener('touchstart',e=>{touchX=e.touches[0].clientX;touchY=e.touches[0].clientY;
 swipeDx=0;swipeOn=false;
 swipeEl=(state.overlay||e.target.closest('.rail,.circles,.tabs,.banner-track,.thumbs,.subchips,.gallery,input,textarea,select'))
  ?null:document.querySelector('main.page')},{passive:true});
document.addEventListener('touchmove',e=>{if(touchX===null||!swipeEl||reducedMotion())return;
 const dx=e.touches[0].clientX-touchX,dy=e.touches[0].clientY-touchY;
 if(!swipeOn&&(Math.abs(dx)<14||Math.abs(dy)>Math.abs(dx)))return;
 swipeOn=true;swipeDx=dx;
 const capped=Math.max(-90,Math.min(90,dx*.38));
 swipeEl.style.transform=`translateX(${capped}px)`;
 swipeEl.style.opacity=String(1-Math.min(.12,Math.abs(dx)/900))},{passive:true});
document.addEventListener('touchcancel',swipeReset,{passive:true});
document.addEventListener('touchend',e=>{if(touchX===null||state.overlay)return;
 const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;
 const el=swipeEl;touchX=null;swipeEl=null;swipeOn=false;
 if(Math.abs(dx)<64||Math.abs(dy)>Math.abs(dx)*0.7){
  if(el){if(!reducedMotion()&&el.animate)el.animate(
    [{transform:el.style.transform||'none'},{transform:'none'}],{duration:180,easing:'cubic-bezier(.22,1,.36,1)'});
   el.style.transform='';el.style.opacity=''}return}
 if(e.target.closest('.rail,.circles,.tabs,.banner-track,.thumbs,.subchips,.gallery,input,textarea,select'))return;
 const order=CATS.map(c=>c.key);
 const cur=state.route.name==='home'?'all':state.route.name==='cat'?state.route.key:null;
 if(!cur){if(el){el.style.transform='';el.style.opacity=''}return}
 const i=order.indexOf(cur),next=order[i+(dx<0?1:-1)];
 if(!next){if(el){el.style.transform='';el.style.opacity=''}return}
 state.sub='';navigate(next==='all'?'#/':'#/cat/'+next)},{passive:true});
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
/* إقلاع */
render();loadData();
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))
 window.addEventListener('load',async()=>{try{
  const reg=await navigator.serviceWorker.register('/sw.js?v='+VER,{scope:'/'});
  /* الاختياريات بعد استقرار أول شاشة: لا تنافس المنتجات على النت الضعيف */
  const ask=()=>{const w=reg.active||reg.waiting||reg.installing;
   if(w)w.postMessage({type:'precache-optional'})};
  if('requestIdleCallback'in window)requestIdleCallback(ask,{timeout:6000});
  else setTimeout(ask,4000)}catch(e){}});
