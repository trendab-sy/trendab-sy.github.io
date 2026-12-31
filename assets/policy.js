'use strict';
/* نصوص السياسات في الصفحات الثابتة: تُقرأ من إعدادات المتجر إن وُجدت،
   وإلا يبقى النص المكتوب في الصفحة كما هو حرفيًا (نسخة اليوم). */
(function () {
  var els = document.querySelectorAll('[data-policy]');
  if (!els.length) return;
  var MAP = { returnPolicy: 'legalReturnPolicy', assistantPrivacy: 'legalAssistantPrivacy' };
  fetch('https://bushra-online-4f2d7-default-rtdb.firebaseio.com/store/storeConfig.json', { cache: 'no-store' })
    .then(function (r) { return r.json(); })
    .then(function (c) {
      if (!c) return;
      els.forEach(function (el) {
        var key = MAP[el.getAttribute('data-policy')];
        var v = key && c[key];
        if (v && String(v).trim()) el.textContent = String(v);
      });
    })
    .catch(function () { /* الشبكة تعذّرت: يبقى نص اليوم */ });
})();
