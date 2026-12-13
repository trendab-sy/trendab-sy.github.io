(function(){
  'use strict';
  // 1. Frame-busting anti-clickjacking guard
  try {
    if (window.top !== window.self) {
      var topHost = '';
      try { topHost = window.top.location.hostname || ''; } catch (_) {}
      if (topHost && !/^(trendab\.web\.app|trendab\.pages\.dev|localhost|127\.0\.0\.1)$/i.test(topHost)) {
        window.top.location = window.self.location.href;
      }
    }
  } catch (_) {}

  // 2. Strict text sanitizer against XSS / script injection in inputs & URL params
  window.tdSanitizeText = function(val, maxLen) {
    var s = String(val == null ? '' : val);
    s = s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
    s = s.replace(/<\s*\/?\s*(script|iframe|object|embed|style|link|meta|base|form)[^>]*>/gi, '');
    s = s.replace(/\bon\w+\s*=/gi, '');
    s = s.replace(/javascript\s*:/gi, '');
    s = s.replace(/data\s*:\s*text\/html/gi, '');
    if (maxLen && s.length > maxLen) s = s.slice(0, maxLen);
    return s.trim();
  };

  // 3. Safe URL validator for external navigation
  window.tdSafeUrl = function(url) {
    try {
      var u = new URL(String(url || ''), window.location.origin);
      if (/^(https?:|mailto:|tel:)$/i.test(u.protocol)) return u.href;
    } catch (_) {}
    return '';
  };

  // 4. Clean suspicious query params on load (e.g. ?product= or ?q=)
  try {
    var sp = new URLSearchParams(window.location.search);
    ['product', 'cat', 'q'].forEach(function(k) {
      var v = sp.get(k);
      if (v && (/[<>]|javascript:|on\w+=/i.test(v))) {
        sp.delete(k);
        var cleanUrl = window.location.pathname + (sp.toString() ? '?' + sp.toString() : '') + window.location.hash;
        window.history.replaceState(null, '', cleanUrl);
      }
    });
  } catch (_) {}
})();
