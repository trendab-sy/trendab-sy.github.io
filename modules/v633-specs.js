/* ===== TrendAB v633 — قسم «المواصفات» مطوي: سطرين افتراضياً + «عرض المزيد» =====
   يشتغل على قائمة المواصفات الموجودة (#modalSpecsList) بلا أي لمس لكودها:
   بيلفّها بحاوية بتقصّ الارتفاع على قدّ سطرين، وبيضيف زر واحد بيرفع القصّ ويرجّعه.
   • مطوي افتراضياً، وبينفتح وبينطوي.
   • بلا أرقام وبلا ذهبي — سهم صغير بيتقلب.
   • إذا المواصفات بتفوت بسطرين، أو المنتج بلا مواصفات، ما بيبين أي زر ولا شي.
   • بلا auto-refresh وبلا لمس الرجوع أو البحث أو السلة. */
(function () {
  'use strict';
  if (window.__tdV633Specs) return;
  window.__tdV633Specs = 1;

  var CHEV = '<svg class="td633-ch" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';
  var MORE = 'عرض المزيد';
  var LESS = 'عرض أقل';

  function id(x) { return document.getElementById(x); }
  function shown(el) {
    if (!el || el.classList.contains('hidden')) return false;
    var cs = getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden';
  }

  /* ارتفاع أول سطرين من القائمة، من القياس الحقيقي (سواء كانت صفوف div أو li أو جدول) */
  function rowsHeight(ul) {
    var a = ul.children[0], b = ul.children[1], h;
    if (a && b) {
      h = b.getBoundingClientRect().bottom - a.getBoundingClientRect().top;
      if (h > 8) return Math.round(h);
    }
    var trs = ul.querySelectorAll('tr');
    if (trs.length >= 2) {
      h = trs[1].getBoundingClientRect().bottom - trs[0].getBoundingClientRect().top;
      if (h > 8) return Math.round(h);
    }
    return 0;
  }

  function ensureWrap(ul) {
    var p = ul.parentNode;
    if (p && p.classList && p.classList.contains('td633-wrap')) return p;
    var w = document.createElement('div');
    w.className = 'td633-wrap';
    p.insertBefore(w, ul);
    w.appendChild(ul);
    return w;
  }

  function ensureBtn(wrap) {
    var b = id('td633More');
    if (b) return b;
    b = document.createElement('button');
    b.type = 'button';
    b.id = 'td633More';
    b.className = 'td633-more';
    b.setAttribute('aria-expanded', 'false');
    b.innerHTML = '<span class="td633-t">' + MORE + '</span>' + CHEV;
    b.addEventListener('click', function () {
      var w = id('modalSpecsList');
      w = w && w.parentNode;
      if (!w || !w.classList || !w.classList.contains('td633-wrap')) return;
      setOpen(w, !w.classList.contains('td633-open'));
    });
    wrap.parentNode.insertBefore(b, wrap.nextSibling);
    return b;
  }

  function setOpen(wrap, open) {
    var ul = id('modalSpecsList');
    var btn = id('td633More');
    if (!ul || !wrap) return;
    var h2 = parseInt(wrap.getAttribute('data-h2'), 10) || 0;
    var full = ul.scrollHeight + 2;
    if (open) {
      wrap.classList.add('td633-open');
      wrap.style.maxHeight = full + 'px';
    } else {
      wrap.classList.remove('td633-open');
      wrap.style.maxHeight = h2 ? h2 + 'px' : '';
    }
    if (btn) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      var t = btn.querySelector('.td633-t');
      if (t) t.textContent = open ? LESS : MORE;
    }
  }

  var busy = false;

  function apply() {
    if (busy) return;
    var box = id('modalSpecsBox'), ul = id('modalSpecsList');
    if (!box || !ul) return;
    busy = true;
    try {
      var btn = id('td633More');
      var has = ul.children.length > 0 && String(ul.textContent || '').trim().length > 0;
      if (!has || !shown(box)) {
        if (btn) btn.style.display = 'none';
        return;
      }
      var wrap = ensureWrap(ul);
      var h2 = rowsHeight(ul);
      var full = ul.scrollHeight + 2;
      if (!h2 || full <= h2 + 3) {
        /* ما في شي ينطوي */
        wrap.removeAttribute('data-h2');
        if (wrap.style.maxHeight) wrap.style.maxHeight = '';
        if (wrap.classList.contains('td633-open')) setOpen(wrap, false);
        if (btn) btn.style.display = 'none';
        return;
      }
      wrap.setAttribute('data-h2', String(h2));
      btn = ensureBtn(wrap);
      btn.style.display = '';
      var open = wrap.classList.contains('td633-open');
      var want = (open ? full : h2) + 'px';
      if (wrap.style.maxHeight !== want) wrap.style.maxHeight = want;
      if (btn.getAttribute('aria-expanded') !== (open ? 'true' : 'false')) {
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        var t = btn.querySelector('.td633-t');
        if (t) t.textContent = open ? LESS : MORE;
      }
    } catch (e) {
    } finally {
      busy = false;
    }
  }

  function boot() {
    apply();
    var modal = id('productModal') || document.body;
    try {
      new MutationObserver(function () { apply(); })
        .observe(modal, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
    } catch (e) {}
    window.addEventListener('resize', function () { apply(); });
    window.addEventListener('orientationchange', function () { setTimeout(apply, 220); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* إعادة ضبط بعد أي فتح منتج أو تبديل ثيم */
  setTimeout(apply, 400);
  setTimeout(apply, 1500);
})();
