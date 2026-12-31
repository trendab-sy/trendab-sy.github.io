'use strict';
/* TrendAB v946 — Service Worker
   هيكل نسخة ذري، كاش صور ثابت عبر النسخ (لا إعادة تنزيل عند كل تحديث)،
   اختياريات بعد استقرار أول شاشة، لا خلط نسخ ولا محتوى خاطئ تحت رابط. */
const TD_VER='957';
const SHELL='trendab-shell-v'+TD_VER;
const IMAGES='trendab-images-v1'; /* ثابت: الصور لا تموت مع كل نسخة */
const IMG_LIMIT=260;
const CORE=['./','./index.html','./assets/app.css?v='+TD_VER,'./assets/app.js?v='+TD_VER,'./assets/theme.js?v='+TD_VER];
const OPTIONAL=['./fonts/cairo-ar.woff2','./manifest.json?v='+TD_VER,'./icon-48.png',
 './icon-96.png','./icon-192.png','./icon-512.png','./favicon.ico',
 './img/cat-women.webp','./img/cat-men.webp','./img/cat-kids.webp','./img/cat-acc.webp',
 './img/cat-watches.webp','./img/cat-all.webp','./img/cat-deals.webp',
 './img/cat-local.webp','./img/cat-newest.webp','./img/ai-logo.png','./img/shamcash-logo.jpg',
 './about.html','./privacy.html','./terms.html','./404.html','./app.html','./assets/app-page.js?v='+TD_VER];
self.addEventListener('install',e=>{
 e.waitUntil((async()=>{const cache=await caches.open(SHELL);
  /* ذري: فشل أي ملف نواة يُفشل التثبيت ويبقى الإصدار القديم يعمل */
  await cache.addAll(CORE);
  await self.skipWaiting()})())});
self.addEventListener('message',e=>{
 if(e.data&&e.data.type==='precache-optional'){
  e.waitUntil((async()=>{const cache=await caches.open(SHELL);
   await Promise.allSettled(OPTIONAL.map(async u=>{
    if(await cache.match(u))return;await cache.add(u)}))})())}});
self.addEventListener('activate',e=>{
 e.waitUntil((async()=>{
  const keys=await caches.keys();
  /* ترحيل صور النسخ القديمة للكاش الثابت بدل مسحها وإعادة تنزيلها */
  const imgCache=await caches.open(IMAGES);
  for(const k of keys.filter(k=>k.startsWith('trendab-images-')&&k!==IMAGES)){
   try{const old=await caches.open(k);
    for(const req of await old.keys()){
     if(!(await imgCache.match(req))){
      const res=await old.match(req);if(res)await imgCache.put(req,res)}}}
   catch(err){}}
  /* إبقاء هيكل النسخة الحالية والسابقة فقط: صفحة قديمة مفتوحة لا تنكسر */
  const shells=keys.filter(k=>k.startsWith('trendab-shell-')&&k!==SHELL);
  const keepShell=shells.sort((a,b)=>(parseInt(a.split('-v')[1])||0)-(parseInt(b.split('-v')[1])||0))[shells.length-1];
  await Promise.all(keys.filter(k=>k.startsWith('trendab-')&&k!==SHELL&&
   k!==IMAGES&&k!==keepShell).map(k=>caches.delete(k)));
  await self.clients.claim()})())});
async function trimImages(cache){const keys=await cache.keys();
 if(keys.length>IMG_LIMIT)
  await Promise.all(keys.slice(0,keys.length-IMG_LIMIT).map(k=>cache.delete(k)))}
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET')return;
 const url=new URL(req.url);
 /* بيانات وطلبات وملفات تحقق: شبكة فقط، لا كاش أبدًا */
 if(url.hostname.endsWith('firebaseio.com')||url.pathname.includes('/api/')||
    url.pathname==='/.well-known/assetlinks.json'||url.pathname==='/robots.txt'||
    url.pathname==='/sitemap.xml'||url.pathname==='/legal.json')return;
 if(req.mode==='navigate'){
  e.respondWith((async()=>{
   const cache=await caches.open(SHELL);
   const isPolicy=/^\/(about|privacy|terms)\.html$/.test(url.pathname);
   /* صفحة التطبيق مستقلة: لا تُحجب أبدًا بهيكل المتجر عند زائر قديم */
   const isAppPage=url.pathname==='/app'||url.pathname==='/app/'||url.pathname==='/app.html';
   const isStandalone=isPolicy||isAppPage;
   const knownSpa=url.pathname==='/'||url.pathname==='/index.html'||
    /^\/(p|c)\/[^/]+\/?$/.test(url.pathname)||/^\/search\/?$/.test(url.pathname);
   if(!isStandalone&&!knownSpa){
    try{return await fetch(req)}catch(err){
     const c404=await cache.match('./404.html');return c404||offlinePage()}}
   const cacheKey=isAppPage?'./app.html':isPolicy?url.pathname:'./index.html';
   const cached=await cache.match(cacheKey);
   const net=fetch(req).then(async fresh=>{
     if(fresh.ok&&(isStandalone||url.pathname==='/'||url.pathname==='/index.html'))
       e.waitUntil(cache.put(cacheKey,fresh.clone()).catch(()=>null));
     return fresh});
   if(!cached){
    try{const fresh=await net;
     if(!fresh.ok&&isStandalone)return offlinePage();
     return fresh}
    catch(err){return offlinePage()}}
   /* شبكة أولًا بمهلة قصيرة: التحديث يظهر من أول فتح بعد الرفع،
      والكاش احتياط فوري عند ضعف الشبكة أو انقطاعها — لا هيكل قديم
      يعيش فتحًا كاملًا بعد كل نشر (سبب خلط النسخ عند الزائر العائد) */
   try{const fresh=await Promise.race([net,
     new Promise((_,rej)=>setTimeout(()=>rej(new Error('slow')),2500))]);
    if(fresh&&(fresh.ok||fresh.status===404))return fresh}catch(err){}
   e.waitUntil(net.catch(()=>null));
   return cached})());
  return}
 const isImage=req.destination==='image'||
  /\.(webp|png|jpe?g|svg|ico)$/i.test(url.pathname)||url.hostname==='wsrv.nl';
 if(isImage){
  /* صور النطاقات الأخرى (ImageKit/Publit/ibb) تمر مباشرة: اعتراضها كان
     يحجبها بـconnect-src ويمنع كاش المتصفح الطبيعي. wsrv وحده يُخزَّن. */
  if(url.origin!==location.origin&&url.hostname!=='wsrv.nl')return;
  e.respondWith((async()=>{
   const shell=await caches.open(SHELL);const inShell=await shell.match(req);
   if(inShell)return inShell;
   const cache=await caches.open(IMAGES);
   const hit=await cache.match(req);
   if(hit)return hit; /* بلا حذف/إعادة: سباق كان يضيّع الصورة من الكاش */
   const fresh=await fetch(req);
   if(fresh.ok) /* لا كاش لرد معتم/خاطئ: صورة مكسورة لا تعيش للأبد */
    e.waitUntil(cache.put(req,fresh.clone()).then(()=>trimImages(cache)).catch(()=>null));
   return fresh})());
  return}
 /* أصول ثابتة معروفة فقط من نفس الأصل */
 if(url.origin===location.origin&&
    /\.(css|js|woff2|json)$/i.test(url.pathname)){
  e.respondWith((async()=>{const cache=await caches.open(SHELL);
   const hit=await cache.match(req,{ignoreSearch:false});if(hit)return hit;
   const fresh=await fetch(req);if(fresh.ok)e.waitUntil(cache.put(req,fresh.clone()).catch(()=>null));
   return fresh})())}});
/* نقر إشعار (اشتراكات قديمة من نسخ سابقة على نفس الأصل): وجهة من نفس
   الأصل فقط، والروابط القديمة /?p= و/?tab= تُترجم لراوتر المتجر الحالي
   /p/<id>/ وصفحات hash المعروفة، وما عداها يعود للرئيسية. لا معالج push
   هنا: الاشتراك والإرسال يحتاجان لوحة/خادمًا وسياسة خصوصية محدثة. */
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 const d=(e.notification&&e.notification.data)||{};
 const tabs={cart:'#/cart',checkout:'#/checkout',fav:'#/fav',
  account:'#/account',track:'#/track',ext_order:'#/track'};
 let target='/';
 const raw=d.url||d.targetUrl||d.click_action||'';
 if(raw){
  try{const u=new URL(raw,self.location.origin);
   if(u.origin===self.location.origin){
    const p=u.searchParams.get('p'),tab=u.searchParams.get('tab');
    if(p)target='/p/'+encodeURIComponent(p)+'/';
    else if(tab&&tabs[tab])target='/'+tabs[tab];
    else target=u.pathname+u.search+u.hash}}
  catch(err){}}
 else if(d.productId)target='/p/'+encodeURIComponent(String(d.productId))+'/';
 else if(d.targetTab&&tabs[d.targetTab])target='/'+tabs[d.targetTab];
 const full=new URL(target,self.location.origin).href;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true})
  .then(list=>{
   for(const c of list){
    if(c.url&&c.url.startsWith(self.location.origin)&&'focus'in c){
     if('navigate'in c)
      return c.navigate(full).then(n=>(n||c).focus()).catch(()=>c.focus());
     return c.focus()}}
   if(self.clients.openWindow)return self.clients.openWindow(full)}))});
function offlinePage(){
 return new Response('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">'+
  '<meta name="viewport" content="width=device-width,initial-scale=1">'+
  '<title>TrendAB | تريند أَب</title></head>'+
  '<body style="font-family:system-ui,sans-serif;text-align:center;padding:48px 20px">'+
  '<h1 style="font-size:20px">لا اتصال بالإنترنت</h1>'+
  '<p>تحقق من الاتصال ثم أعد المحاولة.</p>'+
  '<p><a href="/" style="color:#0f766e;font-weight:800">العودة للمتجر</a></p>'+
  '</body></html>',{headers:{'Content-Type':'text/html; charset=utf-8'}})}
