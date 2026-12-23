/* TrendAB Head Init (extracted from index.html for strict CSP v507) */
window.TD_VERSION = '594';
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
      }, 3000);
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
      try { localStorage.setItem('td_app_ver', window.TD_VERSION || '594'); } catch(_) {}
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
