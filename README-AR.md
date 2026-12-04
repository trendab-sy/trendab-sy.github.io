# TrendAB — الإصدار 127

**إصلاح v127:** كان `store-fixes.js` يُحمَّل قبل `app.js` فيفشل بالخطأ `addToCart is not defined` وتتعطل إصلاحاته (الكمية واللون بالسلة). نُقل ليُحمَّل بعد `app.js`.


## ما الذي تغيّر
**أمان**
- إصلاح ثغرة XSS مخزّنة: نص رسائل الدردشة وأسماء الصور والطلبات والإشعارات كانت تُعرض بدون تعقيم، فأي شخص كان يقدر يحقن كوداً يعمل داخل المتجر والتطبيق. صار كل شيء يمر عبر `__esc`.
- تعطيل استخدام مفتاح Gemini من المتصفح (الاعتماد على البروكسي `trendab-ai`). للإرجاع المؤقت ضع `allowClientAiKey: true` في إعدادات المتجر.
- رؤوس أمان لكل الصفحات (nosniff، Referrer-Policy، X-Frame-Options، Permissions-Policy).

**SEO**
- الـWorker يحقن لكل صفحة: `canonical`، و`ItemList` لأول 50 منتجاً، و`Product` + `og:title/og:image` عند فتح `/?product=ID`، وقائمة روابط `<noscript>` للزواحف.
- `/sitemap.xml` و`/robots.txt` صارا ديناميكيين: كل منتج له رابط، والنطاق يُؤخذ تلقائياً من الطلب.
- JSON-LD من نوع WebSite.

**أخرى**
- إضافة alt للصور، وكاش طويل لـ`/img/*`، ورفع إصدار Service Worker إلى 172.

## جديد في v72: ملف `store-plus.js` (اختياري ومستقل، لا يلمس منطق المتجر)
- **زر تثبيت التطبيق (PWA):** يظهر مرة كل 7 أيام عند توفر التثبيت في المتصفح، ولا يظهر داخل تطبيق الأندرويد.
- **حساب زبون اختياري (معطّل افتراضياً):** تسجيل دخول بالبريد وكلمة المرور (Firebase Auth) لمزامنة بيانات التوصيل بين الأجهزة. الطلب كضيف يبقى كما هو. لا يعمل إلا إذا فعّلته بالخطوات التالية بالترتيب:
  1. Firebase Console ← Authentication ← Sign-in method ← فعّل **Email/Password**.
  2. أضف محتوى `firebase-users-rules-snippet.json` داخل قواعد Realtime Database (فرع `users` فقط، دون تغيير أي فرع آخر).
  3. في Realtime Database أضف المفتاح `store/storeConfig/enableAccounts` بقيمة `true`.
- سجل البحث والفرز والاقتراحات وثنائية اللغة موجودة أصلاً في المتجر، لذلك لم أكررها.
- اختبرت الصفحة محلياً بمتصفح حقيقي (Firebase مُحاكى): تظهر المنتجات، ولا أخطاء جديدة، وتسجيل الدخول والمزامنة يعملان. لم أختبر على Firebase الحقيقي ولا على جهاز.

## نشر
ارفع محتويات هذا المجلد كجذر Cloudflare Pages (مع `_worker.js` و`_routes.json` و`_headers`). ثم افتح `/sitemap.xml` و`/?product=p1` وتأكد أن الاستجابة تحتوي `application/ld+json`.

## قواعد Firebase (ملف `database.rules.json` المرفق منفصلاً)
**لا تطبّقها قبل** أن تعتمد لوحة الإدارة تسجيل دخول Firebase Auth بحساب يحمل claim `admin: true`، وإلا ستتوقف الإدارة عن الكتابة. الترتيب:
1. فعّل Authentication (Email/Password) وأنشئ حساب الإدارة وأعطه claim `admin`.
2. عدّل تطبيق/لوحة الإدارة ليرسل `?auth=<idToken>` مع الكتابة.
3. انسخ القواعد إلى Realtime Database → Rules.
4. افتح `/orders.json` من المتصفح: يجب أن ترى `Permission denied`.

## نطاق واحد
التطبيق يفتح `trendab.web.app` وملف النشر هذا مخصص لـ`pages.dev`. اختر نطاقاً رئيسياً واحداً وحدّث `STORE_URL` بالتطبيق. الـsitemap والـcanonical صارا يتبعان النطاق تلقائياً.
