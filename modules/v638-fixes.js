/* === TrendAB v638 — zero-dollar guard, coupon hint, desktop polish (additive only) === */
(function () {
  'use strict';

  /* ---------- 1) zero-dollar guard: no $ / USD / "دولار" in any visible text ---------- */
  var SKIP = /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|INPUT|CODE|PRE|OPTION)$/;
  var hits = [];
  window.__tdDollarHits = hits;

  function cleanText(node) {
    var v = node.nodeValue;
    if (!v) return;
    if (v.indexOf('$') === -1 && v.indexOf('USD') === -1 && v.indexOf('دولار') === -1) return;
    var out = v
      .replace(/(\d[\d.,]*)\s*\$/g, '$1 ل.س')
      .replace(/\$\s*(\d[\d.,]*)/g, '$1 ل.س')
      .replace(/\bUSD\b/g, 'ل.س')
      .replace(/دولار/g, 'ل.س');
    if (out !== v) {
      hits.push(v.slice(0, 80));
      node.nodeValue = out;
    }
  }

  function sweep(root) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || SKIP.test(p.nodeName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = walker.nextNode())) cleanText(n);
  }

  function guard() {
    sweep(document.body);
    try {
      if (!window.__tdDollarMO && window.MutationObserver) {
        var mo = new MutationObserver(function (recs) {
          for (var i = 0; i < recs.length; i++) {
            var r = recs[i];
            if (r.type === 'characterData') cleanText(r.target);
            else if (r.addedNodes) {
              for (var j = 0; j < r.addedNodes.length; j++) {
                var nd = r.addedNodes[j];
                if (nd.nodeType === 3) cleanText(nd);
                else if (nd.nodeType === 1) sweep(nd);
              }
            }
          }
        });
        mo.observe(document.body, { childList: true, subtree: true, characterData: true });
        window.__tdDollarMO = mo;
      }
    } catch (_) {}
  }

  /* ---------- 6) coupon: an empty field must say something ---------- */
  function couponHint() {
    var fn = window.tdApplyCartCoupon;
    if (typeof fn !== 'function' || fn.__v638) return;
    var wrapped = function () {
      var input = document.getElementById('tdCartCouponInput');
      var status = document.getElementById('tdCartCouponStatus');
      var val = input ? String(input.value || '').trim() : '';
      if (!val && status) {
        status.className = 'td638-coupon-hint';
        status.textContent = 'أدخل كود الخصم أولاً';
        status.style.display = '';
        return;
      }
      var r = fn.apply(this, arguments);
      if (status) status.style.display = '';
      return r;
    };
    wrapped.__v638 = true;
    window.tdApplyCartCoupon = wrapped;
  }

  function boot() {
    guard();
    couponHint();
    var n = 0;
    var iv = setInterval(function () {
      guard();
      couponHint();
      if (++n > 20) clearInterval(iv);
    }, 600);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { setTimeout(boot, 80); });
})();
