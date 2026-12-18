# دليل التفعيل النهائي لروابط المنتجات وفهرسة جوجل (`trendab.web.app/p/<id>/`)

هاد النظام مجاني 100% (خطة Firebase Spark المجانية — بدون بطاقة بنكية وبدون دومين)، وبيشتغل **كل ساعتين تلقائياً** ليولّد لكل منتج:
- صفحة معاينة خفيفة فيها **اسم المنتج + السعر + صورته الحقيقية** على واتساب وفيسبوك وتيليجرام.
- بيانات **Schema.org JSON-LD** ليفهرس جوجل كل منتج لحاله (متل شي إن وعلي إكسبريس).
- تحديث تلقائي لملف **`sitemap.xml`**.
- **بدون تعديل أي حرف** من `index.html` أو ملفات التطبيق أو عنوان ووصف الموقع الرئيسي.

## خطوات التفعيل (مرة وحدة فقط — دقيقتين):
1. ارفع محتويات مجلد المتجر على مستودع GitHub الخاص فيك (المهم يكون موجود `generate_product_pages.mjs` و`.github/workflows/seo-auto-deploy.yml` و`firebase.json`).
2. من **Firebase Console** → Project Settings → **Service accounts** → اضغط **Generate new private key** ونزّل ملف الـ JSON.
3. من مستودع GitHub → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**:
   - الاسم: `FIREBASE_SERVICE_ACCOUNT`
   - القيمة: محتوى ملف الـ JSON كامل.
4. ادخل تبويب **Actions** في GitHub وشغّل **TrendAB Auto SEO & Firebase Deploy** لأول مرة بضغطة وحدة (**Run workflow**).
5. خلص! بعدها أي منتج بتضيفه أو تعدّله من لوحة الإدارة رح تتولّد صفحته ويتحدّث `sitemap.xml` تلقائياً كل ساعتين على **`https://trendab.web.app/p/<id>/`**.
