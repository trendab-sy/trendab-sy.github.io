# دليل التفعيل النهائي لروابط المنتجات وفهرسة جوجل + احتياطي GitHub

## ما الجديد في النسخة v461:
- **استهداف واضح لعبارات البحث:** «متجر وتطبيق تسوق سوري» في العنوان والوصف والـ JSON-LD مع `SearchAction`.
- **توجيه ذكي على GitHub Pages (`trendab-sy.github.io`):** يضيف `noindex` تلقائياً حتى لا ينافس `trendab.web.app` في جوجل، ويفحص إن كان `web.app` متاحاً خلال 2.5 ثانية؛ إذا شغّال يحوّل فوراً مع حفظ رابط المنتج `?product=...`، وإذا واقف أو محجوب يبقى الزائر على GitHub كاحتياطي شغّال 100%.
- **صفحات منتجات مستقلة قابلة للفهرسة (`/p/<id>/`):** أزلنا التحويل الفوري `0` ثانية الذي كان يمنع جوجل من فهرسة المنتجات، وأصبحت كل صفحة منتج صفحة عرض كاملة أنيقة (صورة + اسم + سعر + خصم + وصف + `Product` و`BreadcrumbList` JSON-LD + زر «افتح المنتج واطلب الآن في TrendAB»).
- **إضافة ملف GitHub Actions المفقود:** `.github/workflows/seo-auto-deploy.yml` ليعمل كل ساعتين تلقائياً.

## خطوات التفعيل (مرة واحدة فقط):
1. ارفع محتويات مجلد المتجر (بما فيها مجلد `.github/workflows/seo-auto-deploy.yml`) على مستودع GitHub الخاص بك (`trendab-sy.github.io`).
2. من **Firebase Console** → Project Settings → **Service accounts** → **Generate new private key**، ثم أضف محتوى الملف كـ Secret باسم `FIREBASE_SERVICE_ACCOUNT` في إعدادات GitHub (`Settings → Secrets and variables → Actions`).
3. شغّل **TrendAB Auto SEO & Firebase Deploy** مرة واحدة من تبويب **Actions** (`Run workflow`).
4. في **Google Search Console**، أعد إرسال `https://trendab.web.app/sitemap.xml` واطلب إعادة فهرسة الصفحة الرئيسية.
