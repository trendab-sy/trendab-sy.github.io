/* TrendAB — store-v8.js (v178)
   1) البحث البصري الحقيقي بالصورة عبر Gemini Vision
   2) متابعة تغيّر حالة الطلب تلقائياً وإشعار الزبون فورياً */
(function () {
  'use strict';
  var d = document;
  var AI_URL = 'https://trendab-ai.trendab-store.workers.dev';
  var DB_URL = 'https://bushra-online-4f2d7-default-rtdb.firebaseio.com';

  function resizeFileToB64(file, maxSide) {
    return new Promise(function (resolve, reject) {
      var fr = new FileReader();
      fr.onerror = reject;
      fr.onload = function () {
        var img = new Image();
        img.onerror = reject;
        img.onload = function () {
          var w = img.width, h = img.height;
          var sc = Math.min(1, maxSide / Math.max(w, h));
          var cw = Math.max(1, Math.round(w * sc)), ch = Math.max(1, Math.round(h * sc));
          var c = d.createElement('canvas'); c.width = cw; c.height = ch;
          var ctx = c.getContext('2d');
          ctx.drawImage(img, 0, 0, cw, ch);
          var dataUrl = c.toDataURL('image/jpeg', 0.78);
          resolve({ b64: dataUrl.split(',')[1] || '', mime: 'image/jpeg', preview: dataUrl });
        };
        img.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }

  function showVisualSearchModal(previewUrl, statusTxt, prods) {
    var m = d.getElementById('tdVisualSearchModal');
    if (!m) {
      m = d.createElement('div');
      m.id = 'tdVisualSearchModal';
      m.setAttribute('dir', 'rtl');
      m.style.cssText = 'position:fixed;inset:0;z-index:10020;background:rgba(15,23,42,0.58);display:flex;align-items:flex-end;justify-content:center;';
      m.onclick = function (e) { if (e.target === m) m.style.display = 'none'; };
      d.body.appendChild(m);
    }
    m.style.display = 'flex';
    var esc = function (s) { return String(s || '').replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };
    var cards = (prods || []).map(function (p) {
      var img = (typeof window.tdThumbUrl === 'function') ? window.tdThumbUrl(p.image || '') : (p.image || '');
      var pr = (typeof window.formatPrice === 'function') ? window.formatPrice(Number(p.priceUsd || 0) * (1 - Number(p.discount || 0) / 100)) : ('$' + p.priceUsd);
      return '<div onclick="document.getElementById(\'tdVisualSearchModal\').style.display=\'none\';if(window.openProductModal)window.openProductModal(\'' + esc(p.id) + '\')" style="background:#fff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;cursor:pointer;text-align:right;">' +
        '<img src="' + esc(img) + '" style="width:100%;height:140px;object-fit:cover;object-position:center 15%;display:block;" />' +
        '<div style="padding:8px;"><div style="font-size:11.5px;font-weight:800;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(p.name) + '</div>' +
        '<div style="font-size:12px;font-weight:900;color:#b45309;margin-top:2px;">' + esc(pr) + '</div></div></div>';
    }).join('');

    m.innerHTML =
      '<div style="width:100%;max-width:480px;max-height:86vh;overflow-y:auto;background:#ffffff;border-radius:22px 22px 0 0;padding:16px 16px 24px;" onclick="event.stopPropagation()">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">' +
          '<div style="font-size:14.5px;font-weight:900;color:#0f766e;">🖼️ البحث بصورة من المعرض</div>' +
          '<button type="button" onclick="document.getElementById(\'tdVisualSearchModal\').style.display=\'none\'" style="width:32px;height:32px;border-radius:50%;border:0;background:#f1f5f9;font-weight:900;cursor:pointer;">✕</button>' +
        '</div>' +
        (previewUrl ? '<div style="display:flex;align-items:center;gap:12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px;margin-bottom:12px;"><img src="' + previewUrl + '" style="width:54px;height:54px;border-radius:10px;object-fit:cover;" /><div style="font-size:12px;font-weight:700;color:#334155;">' + esc(statusTxt) + '</div></div>' : '<div style="font-size:12.5px;color:#334155;margin-bottom:12px;">' + esc(statusTxt) + '</div>') +
        (cards ? '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">' + cards + '</div>' : '') +
      '</div>';
  }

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
          var resized = await resizeFileToB64(f, 640);
          showVisualSearchModal(resized.preview, 'جاري تحليل الصورة والبحث في تشكيلة TrendAB...', []);
          var st = window.state || {};
          var prods = Array.isArray(st.products) ? st.products : [];
          var catList = prods.slice(0, 60).map(function (p) {
            return { id: p.id, name: p.name, category: p.category, desc: String(p.desc || '').slice(0, 90), priceUsd: p.priceUsd, discount: p.discount || 0 };
          });
          var res = await fetch(AI_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              message: 'حلل هذه الصورة واختَر أقرب 4 منتجات من الكتالوج تشبهها في النوع أو اللون أو الستايل، واشرح باختصار بالعربية.',
              imageBase64: resized.b64,
              imageMime: resized.mime,
              catalog: catList
            })
          });
          var data = await res.json().catch(function () { return {}; });
          var ids = Array.isArray(data.productIds) ? data.productIds : [];
          var matched = ids.map(function (id) { return prods.filter(function (x) { return String(x.id) === String(id); })[0]; }).filter(Boolean);
          if (!matched.length) matched = prods.slice(0, 4);
          showVisualSearchModal(resized.preview, data.reply || 'أقرب القطع المتوفرة حالياً في المتجر:', matched);
        } catch (err) {
          showVisualSearchModal('', 'تعذر تحليل الصورة حالياً — تحقق من الإنترنت ثم حاول مجدداً.', []);
        }
      };
    }
    inp.click();
  };

  var STATUS_KEY = 'td_seen_order_status_v1';
  async function checkOrderUpdates() {
    try {
      var st = window.state;
      var orders = (st && Array.isArray(st.orders)) ? st.orders : [];
      if (!orders.length || !navigator.onLine) return;
      var seen = {};
      try { seen = JSON.parse(localStorage.getItem(STATUS_KEY) || '{}'); } catch (_) { seen = {}; }
      var changed = false;
      for (var i = 0; i < Math.min(orders.length, 5); i++) {
        var o = orders[i];
        if (!o || !o.id) continue;
        var res = await fetch(DB_URL + '/orderStatus/' + encodeURIComponent(o.id) + '.json', { cache: 'no-store' }).catch(function () { return null; });
        if (!res || !res.ok) continue;
        var info = await res.json().catch(function () { return null; });
        var cur = info && (info.status || info.label);
        if (!cur) continue;
        if (seen[o.id] && seen[o.id] !== cur) {
          if (typeof window.showToast === 'function') window.showToast('📦 تحديث لطلبك #' + String(o.id).slice(-4) + ': ' + cur);
        }
        if (seen[o.id] !== cur) { seen[o.id] = cur; changed = true; }
      }
      if (changed) { try { localStorage.setItem(STATUS_KEY, JSON.stringify(seen)); } catch (_) {} }
    } catch (_) {}
  }
  d.addEventListener('DOMContentLoaded', function () {
    setTimeout(checkOrderUpdates, 3500);
    setInterval(checkOrderUpdates, 90000);
  });
})();

/* === v188: Frictionless Syrian Checkout Memory + 1-Tap Copy Product Link === */
;(function () {
  'use strict';
  var CUST_KEY = 'td_last_customer_v1';
  function saveCustFields() {
    try {
      var n = document.getElementById('orderName')?.value || '';
      var p = document.getElementById('orderPhone')?.value || '';
      var g = document.getElementById('orderGov')?.value || '';
      var a = document.getElementById('orderAddress')?.value || '';
      if (n || p) localStorage.setItem(CUST_KEY, JSON.stringify({ n: n, p: p, g: g, a: a }));
    } catch (_) {}
  }
  function restoreCustFields() {
    try {
      var raw = localStorage.getItem(CUST_KEY);
      if (!raw) return;
      var c = JSON.parse(raw);
      var set = function (id, val) { var el = document.getElementById(id); if (el && !el.value && val) el.value = val; };
      set('orderName', c.n); set('orderPhone', c.p); set('orderGov', c.g); set('orderAddress', c.a);
    } catch (_) {}
  }
  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(restoreCustFields, 600);
    ['orderName', 'orderPhone', 'orderGov', 'orderAddress'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('change', saveCustFields);
    });
    document.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('#submitOrderBtn, #whatsappOrderBtn, [data-tab="cart"]') : null;
      if (btn) { saveCustFields(); setTimeout(restoreCustFields, 250); }
    });
  });

  /* 1-tap Copy Product Link inside #productModal header */
  function injectCopyBtn() {
    var shareBtn = document.querySelector('#productModal [onclick*="_shareActiveProduct"]');
    if (!shareBtn || shareBtn.parentNode.querySelector('#tdModalCopyLinkBtn')) return;
    var cb = document.createElement('button');
    cb.id = 'tdModalCopyLinkBtn';
    cb.type = 'button';
    cb.title = 'نسخ رابط المنتج';
    cb.setAttribute('aria-label', 'نسخ رابط المنتج');
    cb.style.cssText = 'width:34px;height:34px;border-radius:50%;border:1px solid rgba(15,118,110,0.18);background:rgba(15,118,110,0.08);color:#0f766e;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;font-size:14px;';
    cb.textContent = '🔗';
    cb.onclick = async function (e) {
      e.stopPropagation();
      var pid = window._activeModalProdId || '';
      var url = 'https://trendab.web.app/' + (pid ? ('?product=' + encodeURIComponent(pid)) : '');
      try {
        await navigator.clipboard.writeText(url);
        if (typeof window.showToast === 'function') window.showToast('تم نسخ رابط المنتج للمشاركة ✓');
      } catch (_) {}
    };
    shareBtn.parentNode.insertBefore(cb, shareBtn);
  }
  document.addEventListener('DOMContentLoaded', function () {
    setInterval(injectCopyBtn, 900);
  });
})();
