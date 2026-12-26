/* TrendAB v662 — حزمة الإقلاع (تعمل بوقت الهيد) */

/* ==== modules/inline-head.js ==== */
/* TrendAB Head Init (extracted from index.html for strict CSP v507) */
window.TD_VERSION = '680';
(function () {
    try {
      if (!/\.(github\.io|pages\.dev)$/i.test(location.hostname)) return;
      var m = document.createElement('meta');
      m.name = 'robots';
      m.content = 'noindex, follow';
      document.head.appendChild(m);
      var root = document.documentElement;
      root.style.visibility = 'hidden';
      var showBackup = function () {
        try { root.style.visibility = ''; } catch (_) {}
      };
      var target = 'https://trendab.web.app' + location.pathname + location.search + location.hash;
      var ctrl = window.AbortController ? new AbortController() : null;
      var done = false;
      var timer = setTimeout(function () {
        if (done) return;
        done = true;
        try { if (ctrl) ctrl.abort(); } catch (_) {}
        showBackup();
      }, 6000);
      fetch('https://trendab.web.app/manifest.json?ping=' + Date.now(), {
        mode: 'no-cors',
        cache: 'no-store',
        signal: ctrl ? ctrl.signal : undefined
      }).then(function () {
        if (done) return;
        done = true;
        clearTimeout(timer);
        location.replace(target);
      }).catch(function () {
        if (done) return;
        done = true;
        clearTimeout(timer);
        showBackup();
      });
    } catch (_) {
      try { document.documentElement.style.visibility = ''; } catch (__) {}
    }
  })();
;
/* Version marker only. Cache lifecycle is owned by sw.js so app updates
       never erase the offline shell before the replacement has been cached. */
    (function(){
      try { localStorage.setItem('td_app_ver', window.TD_VERSION || '609'); } catch(_) {}
    })();
;
/* ===== محسّن الصور: يحافظ على مقاسات وجودة الطلب نفسها مهما كانت سرعة الشبكة، ويرجع للأصل إن فشل التحويل. ===== */
  (function () {
    'use strict';
    try {
      var DPR = Math.min(window.devicePixelRatio || 1, 2);
      var EDGE = /^https?:$/.test(location.protocol) && !/\.(web\.app|firebaseapp\.com|github\.io)$/i.test(location.hostname);
      var HOSTS = /^https?:\/\/(i\.ibb\.co|i\.ibb\.co\.com|res\.cloudinary\.com)\//i;
      function pick(kind) {                       // kind: thumb | card | hero | big
        var base = { thumb: 160, card: 520, hero: 640, big: 1400 }[kind] || 520;
        var w = Math.round(base * (kind === 'big' ? 1 : DPR) / 2) * 2;
        return Math.min(w, 1600);
      }
      function opt(url, kind) {
        return url; /* v662: الصور من مصدرها الأصلي مباشرة — وسيط wsrv كان يبطّئ ويفشل */
        if (!url || !HOSTS.test(url) || url.indexOf('/__nofix') > -1) return url;
        var nc = navigator.connection || {}; var slowNet = !!(nc.saveData || /(^|-)2g$/i.test(nc.effectiveType || '')); var w = pick(kind), q = slowNet ? (kind === 'big' ? 76 : 64) : (kind === 'big' ? 88 : 80);
        if (/res\.cloudinary\.com/i.test(url)) {
          return /\/upload\/(?!.*\bw_\d)/.test(url) ? url.replace('/upload/', '/upload/w_' + w + ',c_limit/') : url;
        }
        if (EDGE) return '/img-opt?u=' + encodeURIComponent(url) + '&w=' + w + '&q=' + q;   // Cloudflare edge (قريب من الزبون + كاش)
        return wsrv(url, w, q);
      }
      function wsrv(url, w, q) { return 'https://wsrv.nl/?url=' + encodeURIComponent(url.replace(/^https?:\/\//, '')) + '&w=' + w + '&we&output=webp&q=' + q; }
      function kindOf(tag) {
        if (/class="[^"]*\b(w-1[0-9]|h-1[0-9]|w-8|w-9|w-10)\b/.test(tag) || /width:\s*(4|5|6|7)\dpx/.test(tag)) return 'thumb';
        if (/\bhs\b|heroSlide|hero/i.test(tag)) return 'hero';
        return 'card';
      }
      function rewrite(html) {
        if (typeof html !== 'string' || html.indexOf('<img') < 0) return html;
        return html.replace(/<img\b[^>]*>/gi, function (tag) {
          var m = tag.match(/\bsrc=(["'])(https?:\/\/[^"']+)\1/i);
          if (!m || /data-orig=/.test(tag)) return tag;
          var o = opt(m[2], kindOf(tag));
          if (o === m[2]) return tag;
          return tag.replace(m[0], 'data-orig="' + m[2].replace(/"/g, '&quot;') + '" src="' + o + '"');
        });
      }
      var d = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
      if (d && d.set) Object.defineProperty(Element.prototype, 'innerHTML', { get: d.get, set: function (v) { d.set.call(this, rewrite(v)); }, configurable: true });
      var ia = Element.prototype.insertAdjacentHTML;
      Element.prototype.insertAdjacentHTML = function (pos, v) { return ia.call(this, pos, rewrite(v)); };
      // صور تُعيَّن مباشرة عبر .src (مثل مودال المنتج): دقة عالية
      var sd = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
      if (sd && sd.set) Object.defineProperty(HTMLImageElement.prototype, 'src', { get: sd.get, set: function (v) {
        try {
          if (typeof v === 'string' && HOSTS.test(v)) {
            var big = this.id === 'modalImg' || !!(this.closest && this.closest('#productModal'));
            this.setAttribute('data-orig', v); this.removeAttribute('data-fb'); this.removeAttribute('data-td-fb'); this.removeAttribute('data-td-orig-retry'); if (this.style && this.style.padding === '18px') { this.style.padding = ''; this.style.objectFit = ''; this.style.background = ''; } v = opt(v, big ? 'big' : 'card');
          }
        } catch (e) {}
        sd.set.call(this, v);
      }, configurable: true });
      // فشل النسخة المُحسَّنة؟ ارجع للصورة الأصلية مرة واحدة
      document.addEventListener('error', function (e) {
        var im = e.target;
        if (!im || im.tagName !== 'IMG') return;
        var o = im.getAttribute('data-orig');
        if (!o) return;
        var fb = im.getAttribute('data-fb');
        var cur = im.getAttribute('src') || '';
        if (!fb && cur.indexOf('/img-opt?') > -1) {          // فشل الـ edge → جرّب wsrv ثم الأصل
          var mw = cur.match(/[?&]w=(\d+)/), mq = cur.match(/[?&]q=(\d+)/);
          e.__tdOptHandled = true;
          im.setAttribute('data-fb', '1'); sd.set.call(im, wsrv(o, mw ? mw[1] : 520, mq ? mq[1] : 80));
        } else if (fb !== '2') {
          e.__tdOptHandled = true;
          im.setAttribute('data-fb', '2'); sd.set.call(im, o);
        }
      }, true);
      // هيكل لامع أثناء تحميل الصور (يختفي عند اكتمال الصورة)
      try {
        var st = document.createElement('style');
        st.textContent = '@keyframes tabShimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}img[data-orig]:not([data-ld]){background:linear-gradient(110deg,rgba(120,113,108,.12) 30%,rgba(120,113,108,.24) 50%,rgba(120,113,108,.12) 70%);background-size:200% 100%;background-color:rgba(120,113,108,.10)}';
        document.head.appendChild(st);
        document.addEventListener('load', function (e) { var t = e.target; if (t && t.tagName === 'IMG') t.setAttribute('data-ld', '1'); }, true);
      } catch (e) {}
      window.__imgOpt = { opt: opt, rewrite: rewrite };
    } catch (e) {}
  })();
;
(function(){
      document.documentElement.classList.add('bushra-preload');
      try { if (!/[?&]preview=1/.test(location.search)) { var _hasCache=false,_locVer='';try{var _sc=JSON.parse(localStorage.getItem('bushra_online_state_v3')||'null');_hasCache=!!(_sc&&Array.isArray(_sc.products)&&_sc.products.length>0);_locVer=String(localStorage.getItem('bushra_store_ver')||'');}catch(_){}if(!_hasCache){window.__earlyStoreData=fetch('https://bushra-online-4f2d7-default-rtdb.firebaseio.com/store.json',{cache:'default'}).then(function(r){return r&&r.ok?r.json():null;}).catch(function(){return null;});}else{window.__earlyStoreVer=fetch('https://bushra-online-4f2d7-default-rtdb.firebaseio.com/store_version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r&&r.ok?r.json():null;}).then(function(v){var nv=String((v&&v.v)||'');if(nv&&nv!==_locVer){try{localStorage.setItem('bushra_store_ver',nv);}catch(_){}return fetch('https://bushra-online-4f2d7-default-rtdb.firebaseio.com/store.json',{cache:'default'}).then(function(r){return r&&r.ok?r.json():null;}).catch(function(){return null;});}return 'UNCHANGED';}).catch(function(){return null;});} } } catch (e) {}
      try {
        var _isDraftPre = /[?&]preview=draft\b/.test(location.search);
        var c = _isDraftPre ? null : JSON.parse(localStorage.getItem('bushra_cfg_cache_v1') || 'null');
        if (c && typeof c === 'object' && c.isDefaultTheme !== true && c.storePaletteVersion !== 0) {
          var r = document.documentElement.style;
          var _normEm = function(v){ return /^#(0f766e|10b981|059669|14b8a6)$/i.test(String(v||'').trim()) ? '#0f766e' : v; };
          if (c.primaryColor) r.setProperty('--brand-primary', _normEm(c.primaryColor));
          if (c.accentColor) r.setProperty('--brand-accent', _normEm(c.accentColor));
          if (c.bgColor) r.setProperty('--brand-bg', c.bgColor);
          if (c.surfaceColor) r.setProperty('--brand-surface', c.surfaceColor);
          if (c.textColor) r.setProperty('--brand-text', c.textColor);
        }
      } catch(e) {}
      setTimeout(function(){ document.documentElement.classList.remove('bushra-preload'); }, 1200);
    })();
;
window.__esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
;
(function(){
      try {
        var t = localStorage.getItem('trendab_theme_v1') || 'light';
        var m = document.querySelector('meta[name="color-scheme"]');
        if (t === 'dark') {
          document.documentElement.setAttribute('data-theme', 'dark');
          if (m) m.setAttribute('content', 'dark');
        } else {
          document.documentElement.setAttribute('data-theme', 'light');
          if (m) m.setAttribute('content', 'light');
        }
      } catch(_) {}
    })();
;
// Offline-first inline SVG icon renderer (replaces external unpkg lucide script)
    window.lucide = (function () {
      const ICONS = {
        'coins': '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
        'facebook': '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
        'image-plus': '<path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7"/><line x1="16" x2="22" y1="5" y2="5"/><line x1="19" x2="19" y1="2" y2="8"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
        'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
        'message-square': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
        'package-check': '<path d="m16 16 2 2 4-4"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m7.5 4.27 9 5.15"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" x2="12" y1="22" y2="12"/>',
        'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
        'plus-circle': '<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/>',
        'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
        'send': '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
        'settings': '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
        'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
        'shopping-bag': '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
        'sliders-horizontal': '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
        'store': '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"/>',
                'share-2': '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
        'package': '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
        'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
        'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
      };
      return {
        createIcons: function () {
          document.querySelectorAll('i[data-lucide]').forEach(function (el) {
            const name = el.getAttribute('data-lucide');
            const paths = ICONS[name] || '';
            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svg.setAttribute('viewBox', '0 0 24 24');
            svg.setAttribute('fill', 'none');
            svg.setAttribute('stroke', 'currentColor');
            svg.setAttribute('stroke-width', '2');
            svg.setAttribute('stroke-linecap', 'round');
            svg.setAttribute('stroke-linejoin', 'round');
            if (el.className) svg.setAttribute('class', el.className);
            var stAttr = el.getAttribute('style');
            if (stAttr) svg.setAttribute('style', stAttr);
            if (!stAttr && !(el.className || '').match(/\bw-\d|\bh-\d/)) {
              svg.setAttribute('width', '18');
              svg.setAttribute('height', '18');
            }
            svg.innerHTML = paths;
            el.replaceWith(svg);
          });
        }
      };
    })();
;
function _esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]})}
;
(function(){
  try {
    if (!window.indexedDB) return;
    var req = indexedDB.open('trendab_id_db', 1);
    req.onupgradeneeded = function(e) { e.target.result.createObjectStore('kv'); };
    req.onsuccess = function(e) {
      var db = e.target.result;
      var tx = db.transaction('kv', 'readwrite');
      var st = tx.objectStore('kv');
      var cur = localStorage.getItem('bushra_client_id_v1') || '';
      var g = st.get('cid');
      g.onsuccess = function() {
        if (g.result && !cur) {
          localStorage.setItem('bushra_client_id_v1', g.result);
          localStorage.setItem('trendab_chat_cid_v1', g.result);
          window.BUSHRA_CLIENT_ID = g.result;
        } else if (cur && g.result !== cur) {
          st.put(cur, 'cid');
        }
      };
    };
  } catch(_) {}
})();
;
window.tdGoHome = function() {
      window._quickFilter = 'all';
      if (typeof searchQuery !== 'undefined') searchQuery = '';
      var si = document.getElementById('searchInput');
      if (si) si.value = '';
      if (typeof activeCategory !== 'undefined') activeCategory = 'الكل';
      if (typeof activeSubCategory !== 'undefined') activeSubCategory = 'الكل';
      if (typeof switchTab === 'function') switchTab('shop');
      if (typeof renderQuickFilterChips === 'function') renderQuickFilterChips();
      if (typeof renderShop === 'function') renderShop();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
;/* TrendAB v568: official-site-only product canonical */
(function () {
  try {
    if (location.hostname !== 'trendab.web.app') return;
    var sp = new URLSearchParams(location.search || '');
    var rawPid = (sp.get('product') || sp.get('p') || '').trim();
    if (!rawPid) return;
    var slug = rawPid.replace(/[^a-zA-Z0-9_-]/g, '-');
    if (!slug) return;
    var target = 'https://trendab.web.app/p/' + slug + '/';
    var canon = document.querySelector('link[rel="canonical"]');
    if (canon) canon.setAttribute('href', target);
    var ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', target);
  } catch (_) {}
})();


/* ==== modules/csp-actions.js ==== */
/* TrendAB CSP Actions & Delegated Event Bridge (v507)
   Real addEventListener bindings — zero eval, zero new Function, zero unsafe-inline. */
(function () {
  'use strict';

  function escAttr(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }
  window.__tdSafeEscape = escAttr;

  function safeOpen(url) {
    var u = String(url || '').trim();
    if (!u) return;
    if (/^https?:\/\//i.test(u)) {
      window.open(u, '_blank', 'noopener,noreferrer');
    }
  }

  function safeNav(url) {
    var u = String(url || '').trim();
    if (u && (u.charAt(0) === '/' || /^https?:\/\//i.test(u))) {
      location.href = u;
    }
  }

  // Whitelist executor for AI assistant & story button action strings (no eval!)
  function execAiFn(raw) {
    var s = String(raw || '').trim();
    if (!s) return;

    // Exact / common patterns
    if (s.indexOf('window.closeAiAssistModal()') !== -1) {
      if (typeof window.closeAiAssistModal === 'function') window.closeAiAssistModal();
    }
    if (/switchTab\('messages'\)/.test(s)) {
      if (typeof switchTab === 'function') switchTab('messages');
      return;
    }
    if (/switchTab\('cart'\)/.test(s)) {
      if (typeof switchTab === 'function') switchTab('cart');
      return;
    }
    if (/switchTab\('shop'\)/.test(s)) {
      if (typeof switchTab === 'function') switchTab('shop');
      return;
    }
    if (/openAllCatsModal/.test(s)) {
      if (typeof window.openAllCatsModal === 'function') window.openAllCatsModal();
      return;
    }
    if (/wishlistFilterActive\s*=\s*true/.test(s)) {
      if (typeof wishlistFilterActive !== 'undefined') wishlistFilterActive = true;
      if (typeof renderShop === 'function') renderShop();
      return;
    }
    if (/setStoreCurrency/.test(s)) {
      if (typeof setStoreCurrency === 'function' && window.state) {
        setStoreCurrency('SYP');
      }
      return;
    }
    var mQuick = s.match(/_applyQuickChip\('([^']+)'\)/);
    if (mQuick) {
      if (typeof window._applyQuickChip === 'function') window._applyQuickChip(mQuick[1]);
      return;
    }
    var mAsk = s.match(/askAiAssistant\('([^']+)'\)/);
    if (mAsk) {
      if (typeof askAiAssistant === 'function') askAiAssistant(mAsk[1]);
      return;
    }
    var mCust = s.match(/handleCustomButton\('([^']+)'\)/);
    if (mCust) {
      if (typeof handleCustomButton === 'function') handleCustomButton(mCust[1]);
      return;
    }
    if (/activeCategory\s*=\s*'الكل'/.test(s)) {
      if (typeof activeCategory !== 'undefined') activeCategory = 'الكل';
      var mSub = s.match(/activeSubCategory\s*=\s*'([^']+)'/);
      if (mSub && typeof activeSubCategory !== 'undefined') activeSubCategory = mSub[1];
      if (typeof renderShop === 'function') renderShop();
      return;
    }
    if (/wa\.me\/'\s*\+\s*normalizeWhatsapp/.test(s) || /wa\.me\/\$\{normalizeWhatsapp/.test(s)) {
      var num = (typeof normalizeWhatsapp === 'function' && window.state)
        ? normalizeWhatsapp(window.state.whatsappNumber)
        : '';
      if (num) safeOpen('https://wa.me/' + num);
      return;
    }
    if (/state\.facebookUrl/.test(s)) {
      var fb = (window.state && window.state.facebookUrl) ? window.state.facebookUrl : 'https://facebook.com';
      safeOpen(fb);
      return;
    }
    var mOpen = s.match(/window\.open\('([^']+)'/);
    if (mOpen) {
      safeOpen(mOpen[1]);
      return;
    }
  }

  var ACTIONS = {
    stopProp: function (e) { e.stopPropagation(); },
    noop: function () {},

    // Navigation & home
    openNoonMenu: function () { if (window.openNoonMenuDrawer) window.openNoonMenuDrawer(); },
    closeNoonMenu: function () { if (window.closeNoonMenuDrawer) window.closeNoonMenuDrawer(); },
    closeNoonMenuBackdrop: function (e, el) { if (e.target === el && window.closeNoonMenuDrawer) window.closeNoonMenuDrawer(); },
    tdGoHome: function () { if (window.tdGoHome) window.tdGoHome(); },
    goToStoreHome: function () { if (typeof goToStoreHome === 'function') goToStoreHome(); },
    goToStoreHomeCloseMenu: function () {
      if (typeof goToStoreHome === 'function') goToStoreHome();
      if (window.closeNoonMenuDrawer) window.closeNoonMenuDrawer();
    },
    goHomeView: function () {
      if (window.goHomeView) window.goHomeView();
      else if (window._applyQuickChip) window._applyQuickChip('all');
    },
    goToSearchResults: function () { if (typeof goToSearchResults === 'function') goToSearchResults(); },
    scrollTop: function () { window.scrollTo({ top: 0, behavior: 'smooth' }); },
    reloadPage: function () { location.reload(); },
    resetToPathname: function () { location.href = location.pathname; },

    // Tabs & quick filters
    switchTab: function (e, el) {
      var t = el.getAttribute('data-td-arg') || 'shop';
      if (typeof switchTab === 'function') switchTab(t);
      else if (t === 'messages' && typeof openMessagesModal === 'function') openMessagesModal();
    },
    setCurrency: function (e, el) {
      if (typeof setStoreCurrency === 'function') setStoreCurrency(el.getAttribute('data-td-arg') || 'SYP');
    },
    hideAppBanner: function () {
      var b = document.getElementById('tdBrowserAppBanner');
      if (b) b.style.display = 'none';
      try { sessionStorage.setItem('td_hide_app_banner', '1'); } catch (err) {}
    },
    resetCatalogNewest: function () {
      window._quickFilter = 'all';
      if (window.__setStoreFilter) window.__setStoreFilter('الكل', 'الكل', { dealsOnly: false, sort: 'newest' });
      if (typeof switchTab === 'function') switchTab('shop');
      var g = document.getElementById('productGrid');
      if (g) g.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    sortDeals: function () {
      var sel = document.getElementById('sortSelect');
      if (sel) {
        sel.value = 'deals';
        sel.dispatchEvent(new Event('change'));
      }
    },
    openWishlistFilter: function () {
      if (window.__setStoreFilter) window.__setStoreFilter('الكل', 'الكل', { wishlist: true });
      if (window.switchTab) window.switchTab('shop');
    },
    openAllCatsOrMenu: function () {
      if (window.openAllCatsModal) window.openAllCatsModal();
      else if (window.openNoonMenuDrawer) window.openNoonMenuDrawer();
    },
    openAllCatsModal: function () { if (window.openAllCatsModal) window.openAllCatsModal(); },
    closeAllCatsModal: function () { if (window.closeAllCatsModal) window.closeAllCatsModal(); },
    closeAllCatsPage: function () { if (window.closeAllCatsPage) window.closeAllCatsPage(); },
    catsBack: function () {
      if (window.tdCatsBackAction) window.tdCatsBackAction();
      else if (window.closeAllCatsModal) window.closeAllCatsModal();
    },
    catsOpenSearch: function () {
      if (window.closeAllCatsModal) window.closeAllCatsModal();
      if (window.tdOpenFullSearch) window.tdOpenFullSearch();
    },
    catsOpenVisualSearch: function () {
      if (window.closeAllCatsModal) window.closeAllCatsModal();
      if (window.tdOpenVisualSearch) window.tdOpenVisualSearch();
    },
    renderSplitAllCats: function (e, el) {
      if (window.renderSplitAllCats) window.renderSplitAllCats(Number(el.getAttribute('data-td-arg') || 0));
    },

    // External stores & orders
    openExtStore: function (e, el) { if (window.tdOpenExternalStore) window.tdOpenExternalStore(el.getAttribute('data-td-arg') || 'shein'); },
    openExtOrderModal: function (e, el) { if (window.tdOpenExtOrderModal) window.tdOpenExtOrderModal(el.getAttribute('data-td-arg') || 'shein'); },
    openExtOrderModalCloseMenu: function (e, el) {
      if (window.closeNoonMenuDrawer) window.closeNoonMenuDrawer();
      if (window.tdOpenExtOrderModal) window.tdOpenExtOrderModal(el.getAttribute('data-td-arg') || 'shein');
    },
    closeExtOrderModal: function () { if (window.tdCloseExtOrderModal) window.tdCloseExtOrderModal(); },
    selectExtStore: function (e, el) { if (window.tdSelectExtStore) window.tdSelectExtStore(el.getAttribute('data-td-arg') || 'shein'); },
    pasteExtUrl: function () { if (window.tdPasteExtUrl) window.tdPasteExtUrl(); },
    stepExtQty: function (e, el) { if (window.tdStepExtQty) window.tdStepExtQty(Number(el.getAttribute('data-td-arg') || 1)); },
    triggerExtPhotoInput: function () {
      var inp = document.getElementById('tdExtPhotoInput');
      if (inp) inp.click();
    },
    handleExtPhoto: function (e, el) { if (window.tdHandleExtPhoto) window.tdHandleExtPhoto(el); },
    clearExtPhoto: function () { if (window.tdClearExtPhoto) window.tdClearExtPhoto(); },
    submitExtOrderWa: function () { if (window.tdSubmitExtOrderWa) window.tdSubmitExtOrderWa(); },
    submitExtOrderChat: function () { if (window.tdSubmitExtOrderChat) window.tdSubmitExtOrderChat(); },

    // Custom buttons, stories, categories
    handleCustomButton: function (e, el) {
      var a = el.getAttribute('data-td-arg') || 'all';
      if (typeof window.handleCustomButton === 'function') window.handleCustomButton(a);
    },
    handleCustomButtonScroll: function (e, el) {
      var a = el.getAttribute('data-td-arg') || 'all';
      if (typeof window.handleCustomButton === 'function') window.handleCustomButton(a);
      var g = document.getElementById('productGrid');
      if (g) g.scrollIntoView({ behavior: 'smooth' });
    },
    execStoryAction: function (e, el) {
      if (window.execStoryAction) window.execStoryAction(el.getAttribute('data-td-arg') || 'newest');
    },
    closeCatsExecStory: function (e, el) {
      if (window.closeAllCatsModal) window.closeAllCatsModal();
      if (window.execStoryAction) window.execStoryAction(el.getAttribute('data-td-arg') || 'newest');
    },
    closeMenuExecStory: function (e, el) {
      if (window.closeNoonMenuDrawer) window.closeNoonMenuDrawer();
      if (window.execStoryAction) window.execStoryAction(el.getAttribute('data-td-arg') || 'newest');
    },
    closeMenuHandleCustom: function (e, el) {
      if (window.closeNoonMenuDrawer) window.closeNoonMenuDrawer();
      if (window.handleCustomButton) window.handleCustomButton(el.getAttribute('data-td-arg') || 'all');
    },
    closeCatsHandleCustom: function (e, el) {
      if (window.closeAllCatsModal) window.closeAllCatsModal();
      if (window.handleCustomButton) window.handleCustomButton(el.getAttribute('data-td-arg') || '');
    },
    closeCatsSetFilter: function (e, el) {
      if (window.closeAllCatsModal) window.closeAllCatsModal();
      window._quickFilter = 'all';
      if (window.__setStoreFilter) window.__setStoreFilter('الكل', el.getAttribute('data-td-arg') || 'الكل');
    },
    closeMenuSetFilter: function (e, el) {
      if (window.closeNoonMenuDrawer) window.closeNoonMenuDrawer();
      if (window.__setStoreFilter) window.__setStoreFilter('الكل', el.getAttribute('data-td-arg') || 'الكل');
    },
    sheinTabClick: function (e, el) {
      var mode = el.getAttribute('data-td-arg') || 'filter';
      var val = el.getAttribute('data-td-arg2') || 'all';
      if (mode === 'cat') {
        if (window._applySheinCatTab) window._applySheinCatTab(val);
      } else {
        if (window._applyQuickChip) window._applyQuickChip(val);
      }
    },
    allCatsTileClick: function (e, el) {
      var mode = el.getAttribute('data-td-arg') || 'filter';
      var val = el.getAttribute('data-td-arg2') || 'all';
      if (window.closeAllCatsPage) window.closeAllCatsPage(true);
      if (mode === 'cat') {
        if (window._applySheinCatTab) window._applySheinCatTab(val);
      } else {
        if (window._applyQuickChip) window._applyQuickChip(val);
      }
    },
    selectCategoryScroll: function (e, el) {
      if (typeof activeCategory !== 'undefined') activeCategory = el.getAttribute('data-td-arg') || 'الكل';
      if (typeof activeSubCategory !== 'undefined') activeSubCategory = 'الكل';
      if (typeof wishlistFilterActive !== 'undefined') wishlistFilterActive = false;
      if (typeof renderShop === 'function') renderShop();
      var g = document.getElementById('productGrid');
      if (g) g.scrollIntoView({ behavior: 'smooth' });
    },
    selectCategory: function (e, el) {
      if (typeof activeCategory !== 'undefined') activeCategory = el.getAttribute('data-td-arg') || 'الكل';
      if (typeof activeSubCategory !== 'undefined') activeSubCategory = 'الكل';
      if (typeof wishlistFilterActive !== 'undefined') wishlistFilterActive = false;
      if (typeof renderShop === 'function') renderShop();
    },
    selectCategoryCloseCats: function (e, el) {
      if (typeof activeCategory !== 'undefined') activeCategory = el.getAttribute('data-td-arg') || 'الكل';
      if (typeof activeSubCategory !== 'undefined') activeSubCategory = 'الكل';
      if (typeof wishlistFilterActive !== 'undefined') wishlistFilterActive = false;
      if (window.closeAllCatsModal) window.closeAllCatsModal();
      if (typeof renderShop === 'function') renderShop();
    },
    selectSubCategory: function (e, el) {
      var sub = el.getAttribute('data-td-arg') || 'الكل';
      if (typeof activeSubCategory !== 'undefined') activeSubCategory = sub;
      if (typeof wishlistFilterActive !== 'undefined') wishlistFilterActive = false;
      if (sub !== 'الكل' && window.state && Array.isArray(window.state.products)) {
        var ac = typeof activeCategory !== 'undefined' ? activeCategory : 'الكل';
        if (!window.state.products.some(function (x) { return (ac === 'الكل' || x.category === ac) && x.subCategory === sub; })) {
          if (typeof activeCategory !== 'undefined') activeCategory = 'الكل';
        }
      }
      if (typeof renderShop === 'function') renderShop();
    },
    selectSubCategorySimple: function (e, el) {
      if (typeof activeSubCategory !== 'undefined') activeSubCategory = el.getAttribute('data-td-arg') || 'الكل';
      if (typeof renderShop === 'function') renderShop();
    },
    selectSubCategoryCloseCats: function (e, el) {
      if (typeof activeCategory !== 'undefined') activeCategory = 'الكل';
      if (typeof activeSubCategory !== 'undefined') activeSubCategory = el.getAttribute('data-td-arg') || 'الكل';
      if (typeof wishlistFilterActive !== 'undefined') wishlistFilterActive = false;
      if (window.closeAllCatsModal) window.closeAllCatsModal();
      if (typeof renderShop === 'function') renderShop();
    },
    toggleWishlistFilter: function () {
      if (typeof wishlistFilterActive !== 'undefined') wishlistFilterActive = !wishlistFilterActive;
      if (typeof renderShop === 'function') renderShop();
    },
    toggleWishlistFilterCloseCats: function () {
      if (typeof wishlistFilterActive !== 'undefined') wishlistFilterActive = !wishlistFilterActive;
      if (window.closeAllCatsModal) window.closeAllCatsModal();
      if (typeof renderShop === 'function') renderShop();
    },
    toggleNmSub: function (e, el) {
      var id = el.getAttribute('data-td-arg');
      var panel = document.getElementById('nm_sub_' + id);
      if (!panel) return;
      var ch = el.querySelector('.nm-chev');
      var open = panel.style.display === 'block';
      panel.style.display = open ? 'none' : 'block';
      if (ch) ch.style.transform = open ? 'rotate(0deg)' : 'rotate(180deg)';
    },

    // Cart, coupon, ShamCash
    applyCartCoupon: function () { if (window.tdApplyCartCoupon) window.tdApplyCartCoupon(); },
    openShamCash: function () { if (window.tdOpenShamCashPage) window.tdOpenShamCashPage(); },
    closeShamCash: function () { if (window.tdCloseShamCashPage) window.tdCloseShamCashPage(); },
    closeShamCashBackdrop: function (e, el) { if (e.target === el && window.tdCloseShamCashPage) window.tdCloseShamCashPage(); },
    goCartFromToast: function () { if (window.tdGoCartFromToast) window.tdGoCartFromToast(); },
    quickAddDeal: function (e, el) {
      e.stopPropagation();
      var pid = el.getAttribute('data-td-arg');
      if (typeof addToCart === 'function' && window.state && Array.isArray(window.state.products)) {
        var pr = window.state.products.find(function (x) { return String(x.id) === String(pid); });
        if (pr) {
          addToCart(pr, (pr.sizes && pr.sizes[0]) || '');
          if (typeof showToast === 'function') showToast('تمت الإضافة للسلة ✓');
        }
      }
    },

    // Product modal & wishlist
    openProduct: function (e, el) {
      var pid = el.getAttribute('data-td-arg');
      if (pid && typeof openProductModal === 'function') openProductModal(pid);
      else if (pid && window.openProductModal) window.openProductModal(pid);
    },
    openProductCloseAi: function (e, el) {
      if (window.closeAiAssistModal) window.closeAiAssistModal();
      var pid = el.getAttribute('data-td-arg');
      if (pid && typeof openProductModal === 'function') openProductModal(pid);
    },
    toggleWishlistItem: function (e, el) {
      var pid = el.getAttribute('data-td-arg');
      if (pid && typeof toggleWishlist === 'function') toggleWishlist(pid, e);
    },
    shareActiveProduct: function () { if (window._shareActiveProduct) window._shareActiveProduct(); },
    toggleModalWishlist: function () { if (window._toggleModalWishlist) window._toggleModalWishlist(); },
    modalStepImg: function (e, el) { if (window._modalStepImg) window._modalStepImg(Number(el.getAttribute('data-td-arg') || 1)); },
    modalSetImg: function (e, el) { if (window._modalSetImg) window._modalSetImg(Number(el.getAttribute('data-td-arg') || 0)); },
    heroSlide: function (e, el) {
      e.stopPropagation();
      if (typeof goHeroSlide === 'function') goHeroSlide(Number(el.getAttribute('data-td-arg') || 0));
    },

    // AI assistant
    triggerAiBubble: function () { if (window.triggerAiBubblePrompt) window.triggerAiBubblePrompt(); },
    openAiModal: function () { if (window.openAiAssistModal) window.openAiAssistModal(); },
    closeAiModal: function () { if (window.closeAiAssistModal) window.closeAiAssistModal(); },
    openAiCloseMenu: function () {
      if (window.closeNoonMenuDrawer) window.closeNoonMenuDrawer();
      if (typeof window.openAiAssistModal === 'function') window.openAiAssistModal();
    },
    askAi: function (e, el) { if (typeof askAiAssistant === 'function') askAiAssistant(el.getAttribute('data-td-arg') || ''); },
    execAiFn: function (e, el) { execAiFn(el.getAttribute('data-td-arg') || ''); },

    // About / Terms / Privacy / Contact
    openAboutTab: function (e, el) {
      if (window.openAboutStoreModal) {
        e.preventDefault();
        window.openAboutStoreModal(el.getAttribute('data-td-arg') || 'about');
      }
    },
    openAboutCloseMenu: function () {
      if (window.closeNoonMenuDrawer) window.closeNoonMenuDrawer();
      if (window.openAboutStoreModal) window.openAboutStoreModal();
    },
    closeAboutModal: function () { if (window.closeAboutStoreModal) window.closeAboutStoreModal(); },
    closeAboutBackdrop: function (e, el) { if (e.target === el && window.closeAboutStoreModal) window.closeAboutStoreModal(); },
    switchAboutTab: function (e, el) { if (window.switchAboutTab) window.switchAboutTab(el.getAttribute('data-td-arg') || 'about'); },
    closeAboutGoMessages: function () {
      if (window.closeAboutStoreModal) window.closeAboutStoreModal();
      if (typeof switchTab === 'function') switchTab('messages');
    },
    closeMenuGoMessages: function () {
      if (window.closeNoonMenuDrawer) window.closeNoonMenuDrawer();
      if (typeof switchTab === 'function') switchTab('messages');
    },

    // Social links
    openWhatsappStore: function () {
      var num = '';
      if (typeof normalizeWhatsapp === 'function' && window.state && window.state.whatsappNumber) {
        num = normalizeWhatsapp(window.state.whatsappNumber);
      }
      if (!num) num = '905352939405';
      safeOpen('https://wa.me/' + num);
    },
    openTelegramStore: function () {
      var url = (window.state && window.state.storeConfig && window.state.storeConfig.telegramUrl) || 'https://t.me/TrendAB_Store';
      safeOpen(url);
    },
    openFacebookStore: function () {
      var url = (window.state && window.state.facebookUrl) || 'https://facebook.com';
      safeOpen(url);
    },

    // Account, Google Sign-In, avatar, orders
    openAccountTab: function (e, el) {
      if (window.openMyAccountModal) window.openMyAccountModal(el.getAttribute('data-td-arg') || 'profile');
    },
    openAccountCloseMenu: function (e, el) {
      if (window.closeNoonMenuDrawer) window.closeNoonMenuDrawer();
      if (window.openMyAccountModal) window.openMyAccountModal(el.getAttribute('data-td-arg') || 'profile');
    },
    closeMenuClickWishlist: function () {
      if (window.closeNoonMenuDrawer) window.closeNoonMenuDrawer();
      var wb = document.getElementById('topWishlistBtn');
      if (wb) wb.click();
    },
    closeAccountModal: function () { if (window.closeMyAccountModal) window.closeMyAccountModal(); },
    closeAccountBackdrop: function (e, el) { if (e.target === el && window.closeMyAccountModal) window.closeMyAccountModal(); },
    switchAccountTab: function (e, el) { if (window.switchMyAccountTab) window.switchMyAccountTab(el.getAttribute('data-td-arg') || 'profile'); },
    googleSignIn: function () { if (window.tdSignInWithGoogle) window.tdSignInWithGoogle(); },
    googleSignOut: function () { if (window.tdSignOutGoogle) window.tdSignOutGoogle(); },
    triggerAvatarInput: function () {
      var inp = document.getElementById('tdAvatarFileInput');
      if (inp) inp.click();
    },
    handleAvatarUpload: function (e, el) { if (window.tdHandleAvatarUpload) window.tdHandleAvatarUpload(el); },
    deleteAvatar: function () { if (window.tdDeleteAvatar) window.tdDeleteAvatar(); },
    openOrdersFilter: function (e, el) { if (window.openMyOrdersWithFilter) window.openMyOrdersWithFilter(el.getAttribute('data-td-arg') || 'all'); },
    toggleAddressEdit: function (e, el) {
      if (window.tdToggleAddressEdit) window.tdToggleAddressEdit(el.getAttribute('data-td-arg') === '1');
    },
    saveAccountProfile: function () { if (window.saveMyAccountProfile) window.saveMyAccountProfile(); },
    clearAccountProfile: function () { if (window.clearMyAccountProfile) window.clearMyAccountProfile(); },
    openTrackOrder: function () { if (window.tdOpenTrackOrder) window.tdOpenTrackOrder(); },
    syncLiveOrders: function () {
      if (window.tdSyncLiveOrders) {
        var inp = document.getElementById('tdLiveTrackInput');
        window.tdSyncLiveOrders((inp && inp.value) || '', true);
      }
    },

    // Lightboxes, notifications, modals
    openChatLightbox: function (e, el) { if (window.openChatLightbox) window.openChatLightbox(el.src || el.getAttribute('src')); },
    closeChatLightbox: function () {
      var lb = document.getElementById('trendabChatLightbox');
      if (lb) { lb.classList.add('hidden'); lb.classList.remove('flex'); }
    },
    closeChatLightboxSelf: function (e, el) {
      if (e.target === el) { el.classList.add('hidden'); el.classList.remove('flex'); }
    },
    dismissAppUpdate: function () { if (window.dismissAppUpdateModal) window.dismissAppUpdateModal(); },
    dismissAppUpdateBackdrop: function (e, el) { if (e.target === el && window.dismissAppUpdateModal) window.dismissAppUpdateModal(); },
    closeLightbox: function () { if (window.tdCloseLightbox) window.tdCloseLightbox(); },
    closeLightboxBackdrop: function (e, el) { if (e.target === el && window.tdCloseLightbox) window.tdCloseLightbox(); },
    toggleZoom: function (e, el) { el.classList.toggle('td-zoomed'); },
    closeVsPage: function () { if (window.tdCloseVsPage) window.tdCloseVsPage(); },
    closeTrustGuide: function () {
      var m = document.getElementById('tdTrustGuideModal');
      if (m) m.style.display = 'none';
    },
    closeCustNotif: function (e, el) {
      var m = document.getElementById('custNotifModal');
      if (m) { m.classList.add('hidden'); m.classList.remove('flex'); }
      var pid = el.getAttribute('data-td-arg');
      if (pid && typeof openProductModal === 'function') openProductModal(pid);
    },

    // Image error fallbacks (capture phase!)
    imgHide: function (e, el) { el.style.display = 'none'; },
    imgHideShowNext: function (e, el) {
      el.style.display = 'none';
      if (el.nextElementSibling) el.nextElementSibling.style.display = el.getAttribute('data-td-arg') || 'flex';
    },
    imgDefaultFallback: function (e, el) {
      if (el.getAttribute('data-td-fb-done')) return;
      el.setAttribute('data-td-fb-done', '1');
      if (typeof DEFAULT_PRODUCTS !== 'undefined' && DEFAULT_PRODUCTS[0] && DEFAULT_PRODUCTS[0].image) {
        el.src = DEFAULT_PRODUCTS[0].image;
      }
    },
    imgBrandFallback: function (e, el) {
      if (el.getAttribute('data-td-fb-done')) return;
      el.setAttribute('data-td-fb-done', '1');
      el.src = 'img/a-7cc340a026.jpg?v=507';
    },
    imgRetryMark: function (e, el) {
      if (el.getAttribute('data-td-fb-done')) return;
      el.setAttribute('data-td-fb-done', '1');
      el.classList.add('td-img-hidden');
      el.setAttribute('data-td-retry-src', el.src || '');
    }
  };

  window.TD_ACTIONS = ACTIONS;

  function bindEvent(evName, attr, useCapture) {
    document.addEventListener(evName, function (e) {
      var t = e.target;
      if (!t || typeof t.closest !== 'function') {
        if (t && t.nodeType === 1 && t.hasAttribute && t.hasAttribute(attr)) {
          var fn0 = ACTIONS[t.getAttribute(attr)];
          if (fn0) fn0(e, t);
        }
        return;
      }
      var el = t.closest('[' + attr + ']');
      if (!el) return;
      var act = el.getAttribute(attr);
      var fn = ACTIONS[act];
      if (typeof fn === 'function') fn(e, el);
    }, !!useCapture);
  }

  bindEvent('click', 'data-td-click', false);
  bindEvent('change', 'data-td-change', false);
  bindEvent('touchstart', 'data-td-touchstart', false);
  bindEvent('pointerdown', 'data-td-pointerdown', false);
  bindEvent('error', 'data-td-error', true);
})();


/* ==== modules/security-shield.js ==== */
!function(){"use strict";try{if(window.top!==window.self){var topHost="";try{topHost=window.top.location.hostname||""}catch(_){}topHost&&!/^(trendab\.web\.app|trendab\.pages\.dev|localhost|127\.0\.0\.1)$/i.test(topHost)&&(window.top.location=window.self.location.href)}}catch(_){}window.tdSanitizeText=function(val,maxLen){var s=String(null==val?"":val);return s=(s=(s=(s=(s=s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,"")).replace(/<\s*\/?\s*(script|iframe|object|embed|style|link|meta|base|form)[^>]*>/gi,"")).replace(/\bon\w+\s*=/gi,"")).replace(/javascript\s*:/gi,"")).replace(/data\s*:\s*text\/html/gi,""),maxLen&&s.length>maxLen&&(s=s.slice(0,maxLen)),s.trim()},window.tdSafeUrl=function(url){try{var u=new URL(String(url||""),window.location.origin);if(/^(https?:|mailto:|tel:)$/i.test(u.protocol))return u.href}catch(_){}return""};try{var sp=new URLSearchParams(window.location.search);["product","cat","q"].forEach((function(k){var v=sp.get(k);if(v&&/[<>]|javascript:|on\w+=/i.test(v)){sp.delete(k);var cleanUrl=window.location.pathname+(sp.toString()?"?"+sp.toString():"")+window.location.hash;window.history.replaceState(null,"",cleanUrl)}}))}catch(_){}}();

/* ==== modules/td-cats.js ==== */
/* TrendAB v611 — المنتج الواحد يظهر بأكثر من قسم رئيسي.
   p.category = القسم الأساسي (كما هو)، p.extraCats = أقسام إضافية (مصفوفة نصية).
   كل فلترة أو عدّ للأقسام تمر من tdCatHit، فيظهر منتج «نسائي + رجالي» بالقسمين
   مرة واحدة في كل قسم، ومرة واحدة فقط في «الكل». متوافق مع كل منتج قديم لا يملك extraCats. */
(function () {
  "use strict";
  var MAIN = ["نسائي", "رجالي", "أطفال", "إكسسوارات", "ساعات وإلكترونيات"];
  var MERGE = {
    "نسائي": ["نسائي", "عبايات"],
    "إكسسوارات": ["إكسسوارات", "حقيبة"],
    "أطفال": ["أطفال", "أطفال صبياني"]
  };

  function norm(v) {
    return String(v == null ? "" : v).replace(/\s+/g, " ").trim();
  }

  function split(v) {
    var out = [];
    if (Array.isArray(v)) {
      for (var i = 0; i < v.length; i++) out = out.concat(split(v[i]));
      return out;
    }
    norm(v)
      .split(/\+|,|،|\s+و\s+|\s*\|\s*/)
      .forEach(function (c) {
        c = norm(c);
        if (c && c !== "الكل" && out.indexOf(c) === -1) out.push(c);
      });
    return out;
  }

  function prodCats(p) {
    if (p == null) return [];
    if (typeof p === "string") return split(p);
    var out = split(p.category);
    split(p.extraCats).forEach(function (c) {
      if (out.indexOf(c) === -1) out.push(c);
    });
    return out;
  }

  function catHit(p, sel) {
    var s = norm(sel);
    if (!s || s === "الكل") return true;
    if (!p) return false;
    var cats = prodCats(p);
    if (!cats.length) return false;
    var i;
    for (i = 0; i < cats.length; i++) if (cats[i] === s) return true;
    for (i = 0; i < cats.length; i++) if (cats[i].indexOf(s) > -1) return true;
    if (/ساع|إلكترون|الكترون/.test(s)) {
      for (i = 0; i < cats.length; i++)
        if (/ساع|إلكترون|الكترون/.test(cats[i])) return true;
    }
    if (/طفل|أطفال|اطفال|بيبي/.test(s)) {
      var sub = norm(p.subCategory);
      if (/طفل|أطفال|اطفال|بيبي|بناتي|صبياني|ولادي/.test(sub)) return true;
    }
    var mg = (window.tdCatMerge || {})[s] || (window.__td610Merge || {})[s];
    if (mg && mg.length) {
      for (i = 0; i < cats.length; i++) if (mg.indexOf(cats[i]) > -1) return true;
    }
    if (/نسائي|حريمي|بناتي/.test(s) || /رجالي|رجال|شباب/.test(s)) {
      var prim = norm(p.category);
      if (
        /نسائي[\s\S]{0,14}رجال|رجال[\s\S]{0,14}نسائي|كابلز|كبلز|كوبلز|مشترك|للجنسين|unisex/i.test(
          prim
        )
      )
        return true;
    }
    return false;
  }

  function catLabel(p) {
    return prodCats(p).join(" + ");
  }

  function hasMulti(p) {
    return prodCats(p).length > 1;
  }

  window.tdMainCats = window.tdMainCats || function () {
    return MAIN.slice();
  };
  window.tdCatMerge = window.tdCatMerge || MERGE;
  window.tdProdCats = prodCats;
  window.tdCatHit = catHit;
  window.tdCatLabel = catLabel;
  window.tdIsMultiCat = hasMulti;
})();


/* ==== modules/v630-nav.js ==== */
/* ===== TrendAB v630 — وحدة التنقل: زر الرجوع = صفحة وحدة، ما في صفحات متراكبة، زر الرئيسية بيرجّع للرئيسية فعلياً ===== */
(function () {
  'use strict';
  if (window.__td630Nav) return;
  window.__td630Nav = 1;

  function el(id) { return document.getElementById(id); }
  function shown(e) {
    if (!e) return false;
    var cs = getComputedStyle(e);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    if (e.classList.contains('hidden')) return false;
    var r = e.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }
  function hasOpen(e) { return !!e && e.classList.contains('open'); }

  function clickClose(root) {
    if (!root) return false;
    var b = root.querySelector('[data-td-click*="lose"],[data-td-click*="ack"],[data-td-click="closeLightbox"]');
    if (b) { try { b.click(); return true; } catch (_) {} }
    return false;
  }
  function hide(id) { var e = el(id); if (!e) return false; e.classList.add('hidden'); e.style.display = 'none'; return true; }

  /* الطبقات: الأعلى أولاً. كل طبقة إلها isOpen و close. */
  var LAYERS = [
    { id: 'tdAliVsSheet', open: function () { return shown(el('tdAliVsSheet')); }, close: function () { window.tdCloseVisualSearch ? window.tdCloseVisualSearch() : hide('tdAliVsSheet'); } },
    { id: 'tdVisualSearchPage', open: function () { return hasOpen(el('tdVisualSearchPage')); }, close: function () { window.tdCloseVsPage ? window.tdCloseVsPage() : 0; } },
    { id: 'tdLightboxModal', open: function () { return shown(el('tdLightboxModal')); }, close: function () { window.tdCloseLightbox && window.tdCloseLightbox(); } },
    { id: 'trendabChatLightbox', open: function () { return shown(el('trendabChatLightbox')); }, close: function () { hide('trendabChatLightbox'); } },
    { id: 'tdShamCashModal', open: function () { return shown(el('tdShamCashModal')); }, close: function () { window.tdCloseShamCashPage ? window.tdCloseShamCashPage() : hide('tdShamCashModal'); } },
    { id: 'aboutStoreModal', open: function () { return shown(el('aboutStoreModal')); }, close: function () { window.closeAboutStoreModal ? window.closeAboutStoreModal() : hide('aboutStoreModal'); } },
    { id: 'myAccountModal', open: function () { return shown(el('myAccountModal')); }, close: function () { window.closeMyAccountModal ? window.closeMyAccountModal() : hide('myAccountModal'); } },
    { id: 'aiAssistModal', open: function () { return shown(el('aiAssistModal')); }, close: function () { window.closeAiAssistModal ? window.closeAiAssistModal() : hide('aiAssistModal'); } },
    { id: 'custNotifModal', open: function () { return shown(el('custNotifModal')); }, close: function () { hide('custNotifModal'); } },
    { id: 'trendabFilterDrawer', open: function () { return shown(el('trendabFilterDrawer')); }, close: function () { clickClose(el('trendabFilterDrawer')); } },
    { id: 'trendabSearchResultsModal', open: function () { return shown(el('trendabSearchResultsModal')); }, close: function () { clickClose(el('trendabSearchResultsModal')); } },
    { id: 'productModal', open: function () { return shown(el('productModal')); }, close: function () { window.closeProductModal ? window.closeProductModal() : hide('productModal'); } },
    { id: 'tdFullSearchPage', open: function () { return hasOpen(el('tdFullSearchPage')); }, close: function () { window.tdCloseFullSearch ? window.tdCloseFullSearch() : 0; } },
    { id: 'noonMenuDrawer', open: function () { return shown(el('noonMenuDrawer')); }, close: function () { window.closeNoonMenuDrawer ? window.closeNoonMenuDrawer() : hide('noonMenuDrawer'); } },
    { id: 'allCatsModal', open: function () { return shown(el('allCatsModal')); }, close: function () { window.tdCatsBackAction ? window.tdCatsBackAction() : (window.closeAllCatsModal && window.closeAllCatsModal()); } },
    { id: 'trendabAddedUpsell', open: function () { return shown(el('trendabAddedUpsell')); }, close: function () { clickClose(el('trendabAddedUpsell')); } }
  ];

  /* الصفحات الكاملة: وحدة بس بالوقت نفسه */
  var FULL = ['tdFullSearchPage', 'allCatsModal', 'myAccountModal', 'aboutStoreModal', 'tdShamCashModal', 'tdAliVsSheet', 'tdVisualSearchPage'];

  function openLayers() {
    var out = [];
    for (var i = 0; i < LAYERS.length; i++) { try { if (LAYERS[i].open()) out.push(LAYERS[i]); } catch (_) {} }
    return out;
  }
  function topLayer() { var l = openLayers(); return l.length ? l[0] : null; }
  function closeAll() {
    for (var pass = 0; pass < 2; pass++) {
      var l = openLayers();
      for (var i = 0; i < l.length; i++) { try { l[i].close(); } catch (_) {} }
    }
  }
  function closeOtherFull(keep) {
    for (var i = 0; i < FULL.length; i++) {
      var id = FULL[i]; if (id === keep) continue;
      var e = el(id); if (!e) continue;
      var isOpen = hasOpen(e) || shown(e);
      if (!isOpen) continue;
      for (var j = 0; j < LAYERS.length; j++) if (LAYERS[j].id === id) { try { LAYERS[j].close(); } catch (_) {} }
    }
  }

  /* 1) كل فتحة صفحة كاملة بتسكّر غيرها + بتضمن إدخال تاريخ، فزر الرجوع بيسكّرها بدل ما يطلع من الموقع */
  function wrap(name, layerId) {
    var orig = window[name];
    if (typeof orig !== 'function' || orig.__td630) return false;
    var w = function () {
      if (layerId) closeOtherFull(layerId);
      var len0 = history.length, r;
      try { r = orig.apply(this, arguments); } catch (e) { throw e; }
      try {
        var opened = false;
        for (var i = 0; i < LAYERS.length; i++) if (LAYERS[i].id === layerId) { opened = LAYERS[i].open(); break; }
        if (opened && history.length === len0) history.pushState({ tdNav: 1, layer: layerId }, '');
      } catch (_) {}
      return r;
    };
    w.__td630 = 1;
    try { window[name] = w; } catch (_) { return false; }
    return true;
  }
  var WRAPS = [
    ['tdOpenFullSearch', 'tdFullSearchPage'],
    ['tdOpenVisualSearch', 'tdAliVsSheet'],
    ['openAiAssistModal', 'aiAssistModal'],
    ['openMyAccountModal', 'myAccountModal'],
    ['openAboutStoreModal', 'aboutStoreModal'],
    ['openNoonMenuDrawer', 'noonMenuDrawer'],
    ['tdOpenShamCashPage', 'tdShamCashModal'],
    ['openProductModal', 'productModal'],
    ['openAllCatsModal', 'allCatsModal'],
    ['openFilterDrawer', 'trendabFilterDrawer'],
    ['tdOpenExtOrderModal', 'tdExtOrderModal']
  ];
  function applyWraps() { for (var i = 0; i < WRAPS.length; i++) { try { wrap(WRAPS[i][0], WRAPS[i][1]); } catch (_) {} } }

  /* 2) زر الرجوع: طبقة وحدة بالضبط */
  window.addEventListener('popstate', function (e) {
    var l = openLayers();
    if (l.length) {
      var top = l[0];
      var catsWasOpen = top.id === 'allCatsModal';
      try { top.close(); } catch (_) {}
      /* صفحة الأقسام: رجوع مستوى واحد — إذا ضلت مفتوحة منعيد الإدخال */
      if (catsWasOpen) {
        var cats = el('allCatsModal');
        if (cats && shown(cats)) { try { history.pushState({ tdNav: 1, layer: 'allCatsModal' }, ''); } catch (_) {} }
      }
      try { e.stopImmediatePropagation(); } catch (_) {}
      return;
    }
    /* ما في طبقة مفتوحة: نخلي الهاندلرز القديمة تتعامل مع التابات */
  }, true);

  /* 3) زر «الرئيسية» بالشريط السفلي: يسكّر كل شي ويرجّع للرئيسية فعلياً */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || typeof t.closest !== 'function') return;
    var btn = t.closest('nav .nav-btn[data-tab="shop"], nav button[data-tab="shop"]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    closeAll();
    try { if (window.goHomeView) window.goHomeView(); } catch (_) {}
    try { if (window.closeNoonMenuDrawer) window.closeNoonMenuDrawer(); } catch (_) {}
    try { if (typeof switchTab === 'function') switchTab('shop', true); } catch (_) {}
    try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (_) {}
    try { if (window.__td630PendingSync && window.syncFromCloud) { window.__td630PendingSync = 0; window.syncFromCloud(); } } catch (_) {}
  }, true);

  function boot() {
    applyWraps();
    setTimeout(applyWraps, 1200);
    setTimeout(applyWraps, 3200);
    /* بعد أي فتح، تأكد إنه ما في صفحتين كاملتين مع بعض */
    if ('MutationObserver' in window) {
      try {
        new MutationObserver(function () {
          var open = [];
          for (var i = 0; i < FULL.length; i++) { var e = el(FULL[i]); if (e && (hasOpen(e) || shown(e))) open.push(FULL[i]); }
          if (open.length > 1) closeOtherFull(open[0]);
        }).observe(document.body, { attributes: true, attributeFilter: ['class', 'style'], subtree: true, childList: false });
      } catch (_) {}
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();


/* ==== modules/v662-preload.js ==== */
/* TrendAB v662 — preload لصورة واحدة فقط + رسم فوري لسلايد الهيرو الأول
   صورة الهيرو هي أكبر عنصر بالشاشة الأولى (LCP). كانت تنتظر تحميل وتنفيذ كل الجافاسكربت
   (٣ ثواني على 4G). هون منرسمها من نفس بيانات المتجر اللي تبدأ قبل أي شي، وموقعها
   بنفس مكان وبنفس شكل السلايد الحقيقي — فالتبديل بعده ما بيبان. */
(function () {
  'use strict';
  try {
    function preload(u) {
      try {
        if (!u || !/^https?:\/\//i.test(u)) return;
        if (document.querySelector('link[data-td662pre]')) return;
        var l = document.createElement('link');
        l.rel = 'preload';
        l.as = 'image';
        l.href = u;
        l.setAttribute('fetchpriority', 'high');
        l.setAttribute('data-td662pre', '1');
        document.head.appendChild(l);
      } catch (e) {}
    }
    function heroOf(d) {
      try {
        var cfg = d && d.storeConfig;
        var hs = cfg && Array.isArray(cfg.heroSlides) ? cfg.heroSlides : [];
        for (var i = 0; i < hs.length; i++) if (hs[i] && hs[i].image) return hs[i];
      } catch (e) {}
      return null;
    }
    function firstProductImage(d) {
      try {
        var ps = d && d.products;
        if (ps && ps.length) return ps[0].image || '';
      } catch (e) {}
      return '';
    }
    function paintHero(h) {
      try {
        if (!h || !h.image) return;
        var track = document.getElementById('heroSlidesTrack');
        var bar = document.getElementById('heroSlidesBar');
        if (!track || !bar) return;
        if (track.getAttribute('data-td662hero')) return;
        var slide = document.createElement('div');
        slide.className = 'relative h-44 sm:h-52 bg-stone-900';
        slide.setAttribute('style', 'min-width:100%; width:100%;');
        slide.setAttribute('data-td662hero', '1');
        var im = document.createElement('img');
        im.src = h.image;
        im.alt = h.title || 'إعلان';
        im.className = 'w-full h-full object-cover';
        im.setAttribute('style', 'width:100%;height:100%;object-fit:cover;display:block;');
        im.setAttribute('fetchpriority', 'high');
        im.setAttribute('decoding', 'async');
        slide.appendChild(im);
        track.innerHTML = '';
        track.appendChild(slide);
        track.setAttribute('data-td662hero', '1');
      } catch (e) {}
    }
    function apply(d) {
      try {
        var h = heroOf(d);
        if (h && h.image) { preload(h.image); paintHero(h); return; }
        preload(firstProductImage(d));
      } catch (e) {}
    }
    var cached = null;
    try { cached = JSON.parse(localStorage.getItem('bushra_online_state_v3') || 'null'); } catch (e) {}
    if (cached) apply(cached);
    else if (window.__earlyStoreData && window.__earlyStoreData.then) {
      window.__earlyStoreData.then(function (d) { apply(d); });
    }
    /* لو وصلت البيانات بعد ما صار الهيرو جاهز، منرسمه لحظة ما يجي */
    if (window.__earlyStoreData && window.__earlyStoreData.then && cached) {
      window.__earlyStoreData.then(function (d) { apply(d); });
    }
  } catch (e) {}
})();
