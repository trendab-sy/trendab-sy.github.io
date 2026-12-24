/* ===== TrendAB v626 — قسم «التفاصيل والمواصفات» للساعات والإلكترونيات فقط =====
   القرار من حقول المنتج نفسها (category + extraCats + subCategory) لا من الاسم:
   • ساعة/إلكترونيات — حتى لو كانت تحت «إكسسوارات» بفئة فرعية «ساعات» — يظهر القسم،
     وبشرط وجود مواصفات فعلية في المنتج.
   • نسائي / رجالي / أطفال / إكسسوارات (خواتم، ذهب، نظارات، حقائب، عدسات، أقراط...) → مخفي كلياً وبلا فراغ.
   الاسم يُستخدم كخطة أخيرة فقط لمنتج إلكتروني ما انحطّت له فئة فرعية (مثال: ساعة ذكية بفئة «إكسسوارات» وفئة فرعية فاضية).
   لا يغيّر أي شيء آخر في صفحة المنتج: نفس الوصف، التقييمات، «قد يعجبك أيضاً»، نفس شكل القسم للمنتجات الإلكترونية. */
(function () {
  'use strict';
  if (window.__tdV626Specs) return;
  window.__tdV626Specs = 1;

  var ELEC_FIELD = /ساع|إلكترون|الكترون|electronics|electronic|smartwatch|gadget|تقني/i;
  var CLOTH_FIELD = /نسائي|حريمي|رجالي|رجال|أطفال|اطفال|ولادي|بيبي|ملابس|بيجام|فستان|عباي|جاكيت|معطف|بنطلون|فيزون|بلوز|قميص|طقم|أفرول|تنورة|حذاء|أحذية|كابلز|كوبلز/i;
  var ACC_FIELD = /إكسسوار|اكسسوار|خاتم|خواتم|ذهب|نظار|نضار|عدس|حقيب|شنط|أقراط|اقراط|سلسل|إسوارة|اسوارة|بروش/i;
  var ELEC_NAME = /ساعة|ساعات|سماعة|سماعات|ايربودز|إيربودز|airpods|earbuds|شاحن|باور\s*بانك|باوربانك|power\s*bank|سبيكر|سمارت\s*ووتش|ساعة ذكية|smart\s*watch|smartwatch|btalk|tws|bluetooth|بلوتوث|هيدفون|headphone|تابلت|tablet|لابتوب|laptop|electronics|gadget/i;

  function fieldText(p) {
    var parts = [];
    function push(v) {
      v = String(v == null ? '' : v).trim();
      if (v && parts.indexOf(v) === -1) parts.push(v);
    }
    try { if (typeof window.tdProdCats === 'function') window.tdProdCats(p).forEach(push); } catch (e) {}
    if (p) { push(p.category); push(p.subCategory); }
    return parts.join(' | ');
  }

  function hasSpecs(p) {
    if (!p) return false;
    var v = p.specs || p.features || p.specifications || p.details || '';
    if (Array.isArray(v)) return v.filter(Boolean).length > 0;
    if (v && typeof v === 'object') return Object.keys(v).length > 0;
    return String(v).trim().length > 0;
  }

  function isElecProduct(p) {
    if (!p) return false;
    var f = fieldText(p);
    if (ELEC_FIELD.test(f)) return true;
    if (CLOTH_FIELD.test(f)) return false;
    var sub = String(p.subCategory || '').trim();
    if (ACC_FIELD.test(f) && sub && !/منوعات|أخرى|اخرى/i.test(sub)) return false;
    return ELEC_NAME.test(String(p.name || ''));
  }

  function shouldShow(p) { return isElecProduct(p) && hasSpecs(p); }
  window.tdShouldShowSpecs = shouldShow;

  function esc(t) {
    if (typeof window.__esc === 'function') return window.__esc(t);
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function buildRows(p) {
    var rows = [];
    if (typeof window.__tdBuildSpecRows === 'function') {
      try { rows = window.__tdBuildSpecRows(p) || []; } catch (e) { rows = []; }
    }
    if (!rows.length) {
      String(p.specs || '').split(/\n|\|/).forEach(function (line) {
        line = String(line || '').trim();
        if (!line) return;
        var i = line.search(/[:：]/);
        if (i > 0 && i <= 32) rows.push([line.slice(0, i), line.slice(i + 1)]);
        else rows.push(['ميزة', line]);
      });
    }
    return rows;
  }

  function renderFallback(p, ul) {
    var rows = buildRows(p);
    if (!rows.length) return false;
    ul.innerHTML = '<li style="list-style:none;padding:0;margin:0;"><table class="td-specs-table"><tbody>' +
      rows.map(function (r) { return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join('') +
      '</tbody></table></li>';
    return true;
  }

  var busy = false;

  function enforce() {
    if (busy) return;
    busy = true;
    try {
      var b = document.getElementById('modalSpecsBox');
      var ul = document.getElementById('modalSpecsList');
      if (!b || !ul) return;
      var modal = document.getElementById('productModal');
      if (modal && getComputedStyle(modal).display === 'none') return;

      var p = window.selectedModalProduct || null;
      if (shouldShow(p)) {
        if (!ul.children.length) renderFallback(p, ul);
        if (b.classList.contains('hidden')) b.classList.remove('hidden');
        if (b.style.display === 'none') b.style.display = '';
      } else {
        if (ul.children.length) ul.innerHTML = '';
        var t = document.getElementById('tdSpecsToggleBtn');
        if (t && t.parentNode) t.parentNode.removeChild(t);
        if (!b.classList.contains('hidden')) b.classList.add('hidden');
        if (b.style.display !== 'none') b.style.display = 'none';
      }
    } catch (e) {
    } finally {
      busy = false;
    }
  }

  function schedule() {
    [0, 60, 200, 500, 1200, 2000].forEach(function (ms) { setTimeout(enforce, ms); });
  }

  var wrappedOpen = null, wrappedReorder = null;

  function rehook() {
    if (typeof window.openProductModal === 'function' && window.openProductModal !== wrappedOpen) {
      var prev = window.openProductModal;
      var w = function () {
        var r = prev.apply(this, arguments);
        schedule();
        return r;
      };
      wrappedOpen = w;
      window.openProductModal = w;
    }
    if (typeof window.tdReorderModalSections === 'function' && window.tdReorderModalSections !== wrappedReorder) {
      var prevR = window.tdReorderModalSections;
      var wr = function () {
        var r = prevR.apply(this, arguments);
        enforce();
        return r;
      };
      wrappedReorder = wr;
      window.tdReorderModalSections = wr;
    }
  }

  function boot() {
    rehook();
    enforce();
    var b = document.getElementById('modalSpecsBox');
    if (b) {
      try {
        new MutationObserver(function () { enforce(); })
          .observe(b, { attributes: true, attributeFilter: ['class', 'style'], childList: true, subtree: true });
      } catch (e) {}
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* أي إعادة تركيب لاحقة لدوال المودال (وحدات تتحمّل بعدنا) تُلتف من جديد */
  setTimeout(rehook, 300);
  setTimeout(rehook, 1200);
  setTimeout(rehook, 2500);
  setTimeout(enforce, 3000);
})();
