/* === TrendAB v644 — browser Google sign-in must produce a Firebase ID token,
       and a sync PATCH must never delete the cloud cart/wishlist with null === */
(function () {
  'use strict';

  var AUTH_KEY = 'trendab_auth_v1';
  var GOOGLE_KEY = 'td_google_user';
  var RTDB = 'https://bushra-online-4f2d7-default-rtdb.firebaseio.com';

  function apiKey() {
    try {
      var cfg = (window.state && window.state.storeConfig) || {};
      var k = String(cfg.firebaseApiKey || '').trim();
      if (k) return k;
    } catch (_) {}
    return 'AIzaSyAx_wnozJ5s8H1hfjV6VwTM7Ikhc3pJTfo';
  }

  function read() {
    try { return JSON.parse(localStorage.getItem(AUTH_KEY) || 'null'); } catch (_) { return null; }
  }

  function save(obj) {
    try { localStorage.setItem(AUTH_KEY, JSON.stringify(obj)); } catch (_) {}
  }

  /* same session shape the password path writes */
  function sessionFrom(resp, fallbackEmail) {
    return {
      uid: resp.localId || resp.user_id || '',
      email: resp.email || fallbackEmail || '',
      idToken: resp.idToken || resp.id_token || '',
      refreshToken: resp.refreshToken || resp.refresh_token || '',
      exp: Date.now() + 1000 * (parseInt(resp.expiresIn || resp.expires_in || '3600', 10) - 60)
    };
  }

  /* 1) exchange the GIS access_token for a Firebase ID token */
  function exchange(accessToken, email) {
    if (!accessToken) return Promise.reject(new Error('NO_ACCESS_TOKEN'));
    var url = 'https://identitytoolkit.googleapis.com/v1/accounts:signInWithIdp?key=' + encodeURIComponent(apiKey());
    var body = {
      postBody: 'access_token=' + encodeURIComponent(accessToken) + '&providerId=google.com',
      requestUri: location.origin + '/',
      returnSecureToken: true
    };
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.idToken) throw new Error((j && j.error && j.error.message) || 'IDP_FAILED');
      var s = sessionFrom(j, email);
      save(s);
      /* keep the legacy key in sync so existing sync code finds a uid */
      try {
        var u = JSON.parse(localStorage.getItem(GOOGLE_KEY) || 'null') || {};
        u.uid = s.uid;
        u.email = s.email || u.email || '';
        localStorage.setItem(GOOGLE_KEY, JSON.stringify(u));
      } catch (_) {}
      return s;
    });
  }

  /* 2) refresh before expiry */
  function refresh() {
    var s = read();
    if (!s || !s.refreshToken) return Promise.reject(new Error('NO_SESSION'));
    var url = 'https://securetoken.googleapis.com/v1/token?key=' + encodeURIComponent(apiKey());
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ grant_type: 'refresh_token', refresh_token: s.refreshToken })
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.id_token) throw new Error('REFRESH_FAILED');
      var n = sessionFrom(j, s.email);
      n.uid = j.user_id || s.uid;
      save(n);
      return n;
    });
  }

  /* 3) one entry point for every sync path */
  function getIdToken() {
    var s = read();
    if (!s) return Promise.resolve('');
    if (s.idToken && s.exp && Date.now() < s.exp) return Promise.resolve(s.idToken);
    return refresh().then(function (n) { return n.idToken; }).catch(function () { return ''; });
  }

  function currentUid() {
    var s = read();
    if (s && s.uid) return s.uid;
    try {
      var g = JSON.parse(localStorage.getItem(GOOGLE_KEY) || 'null');
      if (g && g.uid) return g.uid;
    } catch (_) {}
    return '';
  }

  window.td644Exchange = exchange;
  window.td644IdToken = getIdToken;
  window.td644Uid = currentUid;

  /* 4) never send null for cart / wishlist: a PATCH with null deletes the key */
  function stripNulls(body) {
    if (typeof body !== 'string' || body.indexOf('null') === -1) return body;
    var obj;
    try { obj = JSON.parse(body); } catch (_) { return body; }
    if (!obj || typeof obj !== 'object') return body;
    var changed = false;
    ['cart', 'wishlist'].forEach(function (k) {
      if (k in obj && (obj[k] === null || typeof obj[k] === 'undefined')) {
        delete obj[k];
        changed = true;
      }
    });
    return changed ? JSON.stringify(obj) : body;
  }

  window.td644StripNulls = stripNulls;

  var nativeFetch = window.fetch ? window.fetch.bind(window) : null;
  if (nativeFetch) {
    window.fetch = function (input, init) {
      try {
        var url = typeof input === 'string' ? input : (input && input.url) || '';
        /* capture the GIS access token and exchange it */
        if (url.indexOf('oauth2/v3/userinfo') !== -1 && init && init.headers) {
          var h = init.headers;
          var auth = (h.Authorization || h.authorization || '');
          if (auth.indexOf('Bearer ') === 0) {
            var at = auth.slice(7);
            return nativeFetch(input, init).then(function (res) {
              try { exchange(at); } catch (_) {}
              return res;
            });
          }
        }
        if (init && init.body && (init.method === 'PATCH' || init.method === 'PUT') &&
            url.indexOf('/users/') !== -1) {
          var cleaned = stripNulls(init.body);
          if (cleaned !== init.body) {
            window.__td644Stripped = { before: init.body, after: cleaned, at: Date.now() };
          }
          init = Object.assign({}, init, { body: cleaned });
        }
      } catch (_) {}
      return nativeFetch(input, init);
    };
  }

  /* 5) existing sync code asks this first */
  var prev = window.tdGetGoogleIdToken;
  window.tdGetGoogleIdToken = function () {
    var s = read();
    if (s && s.idToken && s.exp && Date.now() < s.exp) return Promise.resolve(s.idToken);
    return getIdToken().then(function (t) {
      if (t) return t;
      try { return typeof prev === 'function' ? prev() : ''; } catch (_) { return ''; }
    });
  };
})();
