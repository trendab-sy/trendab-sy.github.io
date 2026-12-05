/* TrendAB — store-plus.js (v1)
   إضافات اختيارية مستقلة: كلها داخل try/catch ولا تلمس منطق المتجر الأساسي.
   1) زر تثبيت التطبيق (PWA)   2) حساب زبون اختياري (معطّل افتراضياً).
   (سجل البحث والفرز والاقتراحات موجودة أصلاً في المتجر، فلا تُكرَّر هنا) */
(function () {
  'use strict';
  var ls = {
    get: function (k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (_) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (_) {} }
  };
  var esc = window.__esc || function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var $ = function (id) { return document.getElementById(id); };
  var inApp = !!window.TrendABAndroid;

  /* ---------- 1) تثبيت التطبيق ---------- */
  (function installPrompt() {
    return; // Disabled: direct APK download banner used instead
    try {
      if (inApp) return;
      if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) return;
      var deferred = null;
      window.addEventListener('beforeinstallprompt', function (e) {
        e.preventDefault(); deferred = e;
        var last = parseInt(ls.get('tdp_install_dismissed') || '0', 10);
        if (last && Date.now() - last < 7 * 864e5) return;
        showPill();
      });
      window.addEventListener('appinstalled', function () { hidePill(); deferred = null; });
      function showPill() {
        if ($('tdpInstallPill')) return;
        var b = document.createElement('div');
        b.id = 'tdpInstallPill'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'تثبيت التطبيق');
        b.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(88px + env(safe-area-inset-bottom,0px));z-index:45;display:flex;align-items:center;gap:10px;background:#18181b;color:#fff;padding:9px 12px 9px 14px;border-radius:9999px;box-shadow:0 8px 24px rgba(0,0,0,.28);font-weight:700;font-size:12px;line-height:1;white-space:nowrap;width:max-content;max-width:92vw;';
        b.innerHTML = '<span>📲 ثبّت TrendAB على شاشتك</span>' +
          '<button type="button" id="tdpInstallGo" style="background:#0f766e;color:#fff;border:0;border-radius:9999px;padding:7px 12px;font-weight:800;font-size:12px;cursor:pointer">تثبيت</button>' +
          '<button type="button" id="tdpInstallNo" aria-label="إغلاق" style="background:transparent;color:#a1a1aa;border:0;font-size:16px;cursor:pointer;padding:0 4px">✕</button>';
        document.body.appendChild(b);
        $('tdpInstallGo').onclick = function () {
          if (!deferred) return hidePill();
          try { deferred.prompt(); deferred.userChoice.then(function () { deferred = null; hidePill(); }); } catch (_) { hidePill(); }
        };
        $('tdpInstallNo').onclick = function () { ls.set('tdp_install_dismissed', String(Date.now())); hidePill(); };
      }
      function hidePill() { var b = $('tdpInstallPill'); if (b && b.parentNode) b.parentNode.removeChild(b); }
    } catch (_) {}
  })();

  /* ---------- 2) حساب زبون اختياري (Firebase Auth عبر REST) ---------- */
  (function accounts() {
    try {
      var cfg = function () { return (window.state && window.state.storeConfig) || (window.__TRENDAB_SSR_STORE__ && window.__TRENDAB_SSR_STORE__.storeConfig) || {}; };
      var API_KEY = 'AIzaSyCmePUxf2uB00U1v_z6eDKaWpMVwoWtqn8';
      var DB = 'https://bushra-online-4f2d7-default-rtdb.firebaseio.com';
      var SKEY = 'trendab_auth_v1';
      function sess() { try { return JSON.parse(ls.get(SKEY) || 'null'); } catch (_) { return null; } }
      function post(url, body) {
        return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error((j.error && j.error.message) || 'ERR'); return j; }); });
      }
      function setSess(j) { ls.set(SKEY, JSON.stringify({ uid: j.localId, email: j.email, idToken: j.idToken, refreshToken: j.refreshToken, exp: Date.now() + (parseInt(j.expiresIn || '3600', 10) - 60) * 1000 })); }
      function token() {
        var s = sess(); if (!s) return Promise.reject(new Error('NO'));
        if (Date.now() < s.exp) return Promise.resolve(s);
        return post('https://securetoken.googleapis.com/v1/token?key=' + API_KEY, { grant_type: 'refresh_token', refresh_token: s.refreshToken }).then(function (j) {
          var n = { uid: j.user_id, email: s.email, idToken: j.id_token, refreshToken: j.refresh_token, exp: Date.now() + (parseInt(j.expires_in || '3600', 10) - 60) * 1000 };
          ls.set(SKEY, JSON.stringify(n)); return n;
        });
      }
      function pushProfile() {
        return token().then(function (s) {
          var p = window.getMyAccountProfile ? window.getMyAccountProfile() : {};
          return fetch(DB + '/users/' + encodeURIComponent(s.uid) + '/profile.json?auth=' + encodeURIComponent(s.idToken), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: p.name || '', phone: p.phone || '', address: p.address || '', updatedAt: Date.now() }) });
        });
      }
      function pullProfile() {
        return token().then(function (s) {
          return fetch(DB + '/users/' + encodeURIComponent(s.uid) + '/profile.json?auth=' + encodeURIComponent(s.idToken)).then(function (r) { return r.ok ? r.json() : null; });
        }).then(function (p) {
          if (!p || typeof p !== 'object') return;
          var cur = window.getMyAccountProfile ? window.getMyAccountProfile() : {};
          if (!cur.name && !cur.phone && !cur.address) {
            ls.set('trendab_profile_v1', JSON.stringify({ name: String(p.name || ''), phone: String(p.phone || ''), address: String(p.address || '') }));
            if (window.openMyAccountModal) { try { var n = $('myAccName'), t = $('myAccPhone'), a = $('myAccAddress'); if (n) n.value = p.name || ''; if (t) t.value = p.phone || ''; if (a) a.value = p.address || ''; } catch (_) {} }
          }
        });
      }
      var MSG = { EMAIL_EXISTS: 'هذا البريد مسجّل مسبقاً', INVALID_LOGIN_CREDENTIALS: 'البريد أو كلمة المرور غير صحيحة', INVALID_PASSWORD: 'كلمة المرور غير صحيحة', EMAIL_NOT_FOUND: 'لا يوجد حساب بهذا البريد', INVALID_EMAIL: 'البريد غير صالح', MISSING_PASSWORD: 'أدخل كلمة المرور', OPERATION_NOT_ALLOWED: 'تسجيل الدخول غير مفعّل بعد' };
      function say(t, ok) { var m = $('tdpAuthMsg'); if (m) { m.textContent = t; m.style.color = ok ? '#0f766e' : '#e11d48'; } }
      function paint() {
        var host = $('tdpAuthBox'); if (!host) return;
        var s = sess();
        host.innerHTML = s
          ? '<div style="font-size:12px;font-weight:800;color:#18181b">✅ مسجّل: ' + esc(s.email) + '</div><div style="font-size:11px;color:#57534e;margin:4px 0 8px">بيانات التوصيل تُزامَن تلقائياً بين أجهزتك.</div><div style="display:flex;gap:8px"><button type="button" id="tdpSync" style="flex:1;padding:8px;border-radius:10px;border:0;background:#0f766e;color:#fff;font-weight:800;font-size:12px;cursor:pointer">مزامنة الآن</button><button type="button" id="tdpOut" style="padding:8px 12px;border-radius:10px;border:1px solid #e7e5e4;background:#fff;font-weight:800;font-size:12px;cursor:pointer">خروج</button></div><div id="tdpAuthMsg" style="font-size:11px;margin-top:6px;font-weight:700"></div>'
          : '<div style="font-size:12px;font-weight:800;color:#18181b;margin-bottom:6px">🔐 دخول اختياري لمزامنة بياناتك</div><input id="tdpEmail" type="email" autocomplete="email" placeholder="البريد الإلكتروني" style="width:100%;border:1px solid #e7e5e4;border-radius:10px;padding:8px 10px;font-size:12px;margin-bottom:6px;direction:ltr" /><input id="tdpPass" type="password" autocomplete="current-password" placeholder="كلمة المرور (6 أحرف على الأقل)" style="width:100%;border:1px solid #e7e5e4;border-radius:10px;padding:8px 10px;font-size:12px;margin-bottom:8px;direction:ltr" /><div style="display:flex;gap:8px"><button type="button" id="tdpIn" style="flex:1;padding:8px;border-radius:10px;border:0;background:#18181b;color:#fff;font-weight:800;font-size:12px;cursor:pointer">دخول</button><button type="button" id="tdpUp" style="flex:1;padding:8px;border-radius:10px;border:1px solid #18181b;background:#fff;font-weight:800;font-size:12px;cursor:pointer">إنشاء حساب</button></div><div id="tdpAuthMsg" style="font-size:11px;margin-top:6px;font-weight:700"></div>';
        var go = function (mode) {
          var e = ($('tdpEmail').value || '').trim(), p = $('tdpPass').value || '';
          if (!e || p.length < 6) return say('أدخل بريداً صالحاً وكلمة مرور من 6 أحرف', false);
          say('جارٍ المعالجة…', true);
          post('https://identitytoolkit.googleapis.com/v1/accounts:' + (mode === 'up' ? 'signUp' : 'signInWithPassword') + '?key=' + API_KEY, { email: e, password: p, returnSecureToken: true })
            .then(function (j) { setSess(j); paint(); return pullProfile().then(pushProfile); })
            .then(function () { say('تم', true); })
            .catch(function (er) { var k = String(er.message || '').split(' ')[0]; say(MSG[k] || 'تعذّر تسجيل الدخول، حاول لاحقاً', false); });
        };
        if (s) {
          $('tdpSync').onclick = function () { say('جارٍ المزامنة…', true); pushProfile().then(function (r) { say(r && r.ok ? 'تمت المزامنة' : 'تعذّرت المزامنة', !!(r && r.ok)); }).catch(function () { say('تعذّرت المزامنة', false); }); };
          $('tdpOut').onclick = function () { ls.del(SKEY); paint(); };
        } else { $('tdpIn').onclick = function () { go('in'); }; $('tdpUp').onclick = function () { go('up'); }; }
      }
      function mount() {
        if (cfg().enableAccounts !== true) return;
        var modal = $('myAccountModal'); if (!modal || $('tdpAuthBox')) return;
        var body = modal.querySelector('.overflow-y-auto'); if (!body) return;
        var box = document.createElement('div'); box.id = 'tdpAuthBox'; box.className = 'bg-stone-50 border border-stone-200 rounded-2xl p-3';
        body.insertBefore(box, body.firstChild); paint();
        try { var sub = modal.querySelector('h3 + p'); if (sub) sub.textContent = 'يُحفظ على جهازك، ويمكنك تسجيل الدخول اختيارياً لمزامنته بين أجهزتك'; } catch (_) {}
      }
      var tries = 0, iv = setInterval(function () { tries++; mount(); if ($('tdpAuthBox') || tries > 20) clearInterval(iv); }, 700);
      document.addEventListener('click', function () { if (cfg().enableAccounts === true && !$('tdpAuthBox')) setTimeout(mount, 50); }, true);
    } catch (_) {}
  })();
})();
