(function(){
  var GOOGLE_CLIENT_ID = "880518926437-qv8mp1fjiunm1ppggnucihtg6fu9muhg.apps.googleusercontent.com";
  var RTDB_BASE = "https://bushra-online-4f2d7-default-rtdb.firebaseio.com";
  var _gisPromise = null;
  var _tokenClient = null;

  function emailKey(email) {
    return 'g_' + String(email || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '_');
  }

  function loadGis() {
    if (window.google && window.google.accounts && window.google.accounts.oauth2) {
      return Promise.resolve();
    }
    if (!_gisPromise) {
      _gisPromise = new Promise(function(resolve, reject) {
        var s = document.createElement('script');
        s.src = 'https://accounts.google.com/gsi/client';
        s.async = true;
        s.defer = true;
        s.onload = resolve;
        s.onerror = reject;
        document.head.appendChild(s);
      });
    }
    return _gisPromise;
  }

  window.switchMyAccountTab = function(tab) {
    var isOrders = (tab === 'orders');
    var pPan = document.getElementById('myAccTabProfile');
    var oPan = document.getElementById('myAccTabOrders');
    var backBtn = document.getElementById('myAccBackBtn');
    var titleEl = document.getElementById('myAccHeaderTitle');
    if (pPan) pPan.classList.toggle('hidden', isOrders);
    if (oPan) oPan.classList.toggle('hidden', !isOrders);
    if (backBtn) {
      backBtn.classList.toggle('hidden', !isOrders);
      backBtn.style.display = isOrders ? 'inline-flex' : 'none';
    }
    if (titleEl) titleEl.textContent = isOrders ? 'طلباتي' : 'حسابي';
    var sb = document.getElementById('myAccScrollBody');
    if (sb) sb.scrollTop = 0;
  };

  window.openMyOrdersWithFilter = function(filter) {
    window.__tdMyOrdFilter = filter || 'all';
    if (typeof window.renderMyAccountOrders === 'function') window.renderMyAccountOrders();
    window.switchMyAccountTab('orders');
  };

  window.tdRenderAddressSummary = function() {
    var pr = { name: '', phone: '', address: '' };
    try { pr = JSON.parse(localStorage.getItem('trendab_profile_v1') || '{}') || {}; } catch (_) {}
    var hasAny = !!(String(pr.name || '').trim() || String(pr.phone || '').trim() || String(pr.address || '').trim());
    var viewEl = document.getElementById('myAccAddressView');
    var editEl = document.getElementById('myAccAddressEdit');
    var editBtn = document.getElementById('myAccEditAddrBtn');
    var cancelBtn = document.getElementById('myAccCancelEditBtn');
    var cloudBadge = document.getElementById('myAccCloudBadge');
    var vn = document.getElementById('myAccViewName');
    var vp = document.getElementById('myAccViewPhone');
    var va = document.getElementById('myAccViewAddr');
    if (vn) vn.textContent = pr.name || 'بدون اسم';
    if (vp) {
      var ph = String(pr.phone || '').trim();
      vp.textContent = ph;
      vp.classList.toggle('hidden', !ph);
    }
    if (va) va.textContent = pr.address || 'لم يُحدد عنوان تفصيلي بعد';

    var isSigned = false;
    try { var gu = JSON.parse(localStorage.getItem('td_google_user') || 'null'); isSigned = !!(gu && gu.email); } catch (_) {}
    if (cloudBadge) {
      cloudBadge.classList.toggle('hidden', !isSigned);
      cloudBadge.style.display = isSigned ? 'inline-flex' : 'none';
    }

    if (hasAny) {
      if (viewEl) viewEl.classList.remove('hidden');
      if (editEl) editEl.classList.add('hidden');
      if (editBtn) editBtn.classList.remove('hidden');
      if (cancelBtn) cancelBtn.classList.remove('hidden');
    } else {
      if (viewEl) viewEl.classList.add('hidden');
      if (editEl) editEl.classList.remove('hidden');
      if (editBtn) editBtn.classList.add('hidden');
      if (cancelBtn) cancelBtn.classList.add('hidden');
    }
  };

  window.tdToggleAddressEdit = function(showEdit) {
    var viewEl = document.getElementById('myAccAddressView');
    var editEl = document.getElementById('myAccAddressEdit');
    var editBtn = document.getElementById('myAccEditAddrBtn');
    if (showEdit) {
      if (viewEl) viewEl.classList.add('hidden');
      if (editEl) editEl.classList.remove('hidden');
      if (editBtn) editBtn.classList.add('hidden');
    } else {
      window.tdRenderAddressSummary();
    }
  };

  window.tdSaveProfileToCloud = async function(profileObj) {
    try {
      var u = JSON.parse(localStorage.getItem('td_google_user') || 'null');
      if (!u || !u.email) return;
      var k = emailKey(u.email);
      var payload = {
        name: String(profileObj.name || '').trim(),
        phone: String(profileObj.phone || '').trim(),
        address: String(profileObj.address || '').trim(),
        email: u.email,
        updatedAt: Date.now()
      };
      var map = {};
      try { map = JSON.parse(localStorage.getItem('td_profile_by_email_v1') || '{}') || {}; } catch (_) {}
      map[k] = payload;
      localStorage.setItem('td_profile_by_email_v1', JSON.stringify(map));
      await fetch(RTDB_BASE + '/customerProfiles/' + encodeURIComponent(k) + '.json', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (_) {}
  };

  window.tdSaveWishlistToCloud = async function(list) {
    try {
      var u = JSON.parse(localStorage.getItem('td_google_user') || 'null');
      if (!u || !u.email || !Array.isArray(list)) return;
      var k = emailKey(u.email);
      await fetch(RTDB_BASE + '/customerProfiles/' + encodeURIComponent(k) + '.json', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ wishlist: list.slice(0, 200), updatedAt: Date.now() })
      });
    } catch (_) {}
  };

  async function restoreProfileForGoogleUser(u) {
    if (!u || !u.email) return;
    var k = emailKey(u.email);
    var restored = null;
    // 1. Fast local per-account cache
    try {
      var map = JSON.parse(localStorage.getItem('td_profile_by_email_v1') || '{}') || {};
      if (map[k] && (map[k].name || map[k].phone || map[k].address)) restored = map[k];
    } catch (_) {}
    // 2. Cloud Firebase RTDB sync (cross-device & after cache clear)
    try {
      var r = await fetch(RTDB_BASE + '/customerProfiles/' + encodeURIComponent(k) + '.json?t=' + Date.now());
      if (r.ok) {
        var cloud = await r.json();
        if (cloud && (cloud.name || cloud.phone || cloud.address || cloud.customPhoto)) {
          if (!restored || (cloud.updatedAt || 0) >= (restored.updatedAt || 0)) {
            restored = cloud;
          }
        }
      }
    } catch (_) {}

    if (restored) {
      var clean = {
        name: String(restored.name || u.displayName || '').trim(),
        phone: String(restored.phone || '').trim(),
        address: String(restored.address || '').trim()
      };
      try {
        localStorage.setItem('trendab_profile_v1', JSON.stringify(clean));
        var map2 = {};
        try { map2 = JSON.parse(localStorage.getItem('td_profile_by_email_v1') || '{}') || {}; } catch (_) {}
        map2[k] = Object.assign({}, clean, { email: u.email, updatedAt: restored.updatedAt || Date.now() });
        localStorage.setItem('td_profile_by_email_v1', JSON.stringify(map2));
      } catch (_) {}
      var n = document.getElementById('myAccName');
      var p = document.getElementById('myAccPhone');
      var a = document.getElementById('myAccAddress');
      if (n) n.value = clean.name;
      if (p) p.value = clean.phone;
      if (a) a.value = clean.address;
      if (restored.customPhoto) {
        try {
          var guCur = JSON.parse(localStorage.getItem('td_google_user') || 'null');
          if (guCur && guCur.email) {
            guCur.photo = restored.customPhoto;
            localStorage.setItem('td_google_user', JSON.stringify(guCur));
            setAvatarDisplay(restored.customPhoto, guCur.name || clean.name);
            window.tdSyncDrawerAccountUI && window.tdSyncDrawerAccountUI();
          }
        } catch (_) {}
      }
      if (typeof window.fillCheckoutFromProfile === 'function') window.fillCheckoutFromProfile();
      window.tdRenderAddressSummary();
    } else {
      // If user already had local guest profile, bind & upload it to cloud
      var cur = null;
      try { cur = JSON.parse(localStorage.getItem('trendab_profile_v1') || 'null'); } catch (_) {}
      if (cur && (cur.name || cur.phone || cur.address)) {
        window.tdSaveProfileToCloud(cur);
      } else if (u.displayName) {
        var n2 = document.getElementById('myAccName');
        if (n2 && !n2.value.trim()) n2.value = u.displayName;
      }
      window.tdRenderAddressSummary();
    }
    if (restored && Array.isArray(restored.wishlist) && restored.wishlist.length) {
      try {
        var curWl = [];
        try { curWl = JSON.parse(localStorage.getItem('bushra_wishlist_v1') || '[]'); } catch (_) {}
        var mergedWl = Array.from(new Set([].concat(curWl || [], restored.wishlist).map(String)));
        localStorage.setItem('bushra_wishlist_v1', JSON.stringify(mergedWl));
        if (window.state) window.state.wishlist = mergedWl;
      } catch (_) {}
    }
    if (typeof window.tdSyncLiveOrders === 'function') {
      try { window.tdSyncLiveOrders('__FORCE__', false); } catch (_) {}
    }
  }

  function setAvatarDisplay(photoUrl, displayName) {
    var av = document.getElementById('tdGoogleAvatar');
    var mg = document.getElementById('tdGoogleMonogram');
    var delBtn = document.getElementById('tdAvatarDeleteBtn');
    var initial = ((displayName || 'T').trim().charAt(0) || 'T').toUpperCase();
    if (mg) mg.textContent = initial;
    if (av && mg) {
      if (photoUrl && (/^https?:\/\//i.test(photoUrl) || /^data:image\//i.test(photoUrl))) {
        av.onload = function() {
          av.classList.remove('hidden');
          av.style.display = 'block';
          mg.classList.add('hidden');
          mg.style.display = 'none';
          if (delBtn) delBtn.classList.remove('hidden');
        };
        av.onerror = function() {
          av.classList.add('hidden');
          av.style.display = 'none';
          mg.classList.remove('hidden');
          mg.style.display = 'flex';
          if (delBtn) delBtn.classList.add('hidden');
        };
        av.src = photoUrl;
      } else {
        av.removeAttribute('src');
        av.classList.add('hidden');
        av.style.display = 'none';
        mg.classList.remove('hidden');
        mg.style.display = 'flex';
        if (delBtn) delBtn.classList.add('hidden');
      }
    }
  }

  function renderGoogleUser(u, shouldSyncCloud) {
    var outBox = document.getElementById('tdGoogleSignedOut');
    var inBox = document.getElementById('tdGoogleSignedIn');
    if (!outBox || !inBox) return;
    if (u && u.email) {
      outBox.style.display = 'none';
      inBox.classList.remove('hidden');
      inBox.style.display = 'flex';
      var nm = document.getElementById('tdGoogleName');
      var em = document.getElementById('tdGoogleEmail');
      var display = u.displayName || 'مستخدم TrendAB';
      if (nm) nm.textContent = display;
      if (em) em.textContent = u.email || '';
      setAvatarDisplay(u.photoURL || '', display);
      try {
        localStorage.setItem('td_google_user', JSON.stringify({
          uid: u.uid || '', name: display, email: u.email || '', photo: u.photoURL || ''
        }));
      } catch (_) {}
      if (shouldSyncCloud) {
        restoreProfileForGoogleUser(u);
      } else {
        window.tdRenderAddressSummary();
      }
    } else {
      inBox.style.display = 'none';
      inBox.classList.add('hidden');
      outBox.style.display = 'block';
      window.tdRenderAddressSummary();
    }
    if (typeof window.tdSyncDrawerAccountUI === 'function') {
      try { window.tdSyncDrawerAccountUI(); } catch (_) {}
    }
  }

  try {
    var cached = JSON.parse(localStorage.getItem('td_google_user') || 'null');
    if (cached && cached.email) {
      renderGoogleUser({ uid: cached.uid, displayName: cached.name, email: cached.email, photoURL: cached.photo }, true);
    } else {
      window.tdRenderAddressSummary();
    }
  } catch (_) {}

  window.tdCompleteGoogleFromApp = function(u) {
    if (!u || !u.email) return;
    renderGoogleUser({ uid: u.uid || '', displayName: u.name || '', email: u.email || '', photoURL: u.photo || '' }, true);
    if (typeof showToast === 'function') showToast('أهلاً ' + (u.name || '') + '، تم تسجيل الدخول بنجاح ✅');
  };

  window.tdSignInWithGoogle = async function() {
    var btn = document.getElementById('tdGoogleSignInBtn');
    if (window.TrendABNative && typeof window.TrendABNative.startNativeGoogleSignIn === 'function') {
      try { window.TrendABNative.startNativeGoogleSignIn(); return; } catch (_) {}
    }
    var isWebView = !!(window.TrendABNative || window.Android || /; wv\)/i.test(navigator.userAgent));
    if (isWebView) {
      if (typeof showToast === 'function') showToast('حدّث التطبيق إلى النسخة 1.4.9 للتسجيل المباشر');
      return;
    }

    if (btn) { btn.disabled = true; btn.style.opacity = '0.7'; }
    try {
      await loadGis();
      if (!_tokenClient) {
        _tokenClient = window.google.accounts.oauth2.initTokenClient({
          client_id: GOOGLE_CLIENT_ID,
          scope: 'openid email profile',
          callback: async function(resp) {
            try {
              if (!resp || !resp.access_token) {
                if (resp && resp.error && resp.error !== 'popup_closed' && typeof showToast === 'function') {
                  showToast('تعذر إكمال تسجيل جوجل');
                }
                return;
              }
              var r = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                headers: { Authorization: 'Bearer ' + resp.access_token }
              });
              var info = await r.json();
              if (info && info.email) {
                var u = {
                  uid: info.sub || '',
                  displayName: info.name || info.given_name || 'مستخدم TrendAB',
                  email: info.email,
                  photoURL: info.picture || ''
                };
                renderGoogleUser(u, true);
                if (typeof showToast === 'function') showToast('أهلاً ' + u.displayName + '، تم تسجيل الدخول بنجاح ✅');
              }
            } catch (_) {
              if (typeof showToast === 'function') showToast('تعذر جلب بيانات الحساب');
            } finally {
              if (btn) { btn.disabled = false; btn.style.opacity = '1'; }
            }
          },
          error_callback: function() {
            if (btn) { btn.disabled = false; btn.style.opacity = '1'; }
          }
        });
      }
      _tokenClient.requestAccessToken({ prompt: 'select_account' });
    } catch (err) {
      if (btn) { btn.disabled = false; btn.style.opacity = '1'; }
      if (typeof showToast === 'function') showToast('تعذر تحميل خدمة جوجل — تأكد من الإنترنت');
    }
  };

  window.tdHandleAvatarUpload = function(inp) {
    var file = inp && inp.files && inp.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function(ev) {
      var img = new Image();
      img.onload = function() {
        try {
          var sz = 160;
          var cv = document.createElement('canvas');
          cv.width = sz; cv.height = sz;
          var ctx = cv.getContext('2d');
          var minSide = Math.min(img.width, img.height);
          var sx = (img.width - minSide) / 2;
          var sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, sz, sz);
          var dataUrl = cv.toDataURL('image/jpeg', 0.8);
          var u = JSON.parse(localStorage.getItem('td_google_user') || 'null');
          if (u && u.email) {
            u.photo = dataUrl;
            localStorage.setItem('td_google_user', JSON.stringify(u));
            setAvatarDisplay(dataUrl, u.name || '');
            window.tdSyncDrawerAccountUI && window.tdSyncDrawerAccountUI();
            var k = emailKey(u.email);
            fetch(RTDB_BASE + '/customerProfiles/' + encodeURIComponent(k) + '/customPhoto.json', {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(dataUrl)
            }).catch(function(){});
            if (typeof showToast === 'function') showToast('تم تحديث صورتك الشخصية ✓');
          }
        } catch (_) {}
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
    inp.value = '';
  };

  window.tdDeleteAvatar = function() {
    try {
      var u = JSON.parse(localStorage.getItem('td_google_user') || 'null');
      if (u && u.email) {
        u.photo = '';
        localStorage.setItem('td_google_user', JSON.stringify(u));
        setAvatarDisplay('', u.name || '');
        window.tdSyncDrawerAccountUI && window.tdSyncDrawerAccountUI();
        var k = emailKey(u.email);
        fetch(RTDB_BASE + '/customerProfiles/' + encodeURIComponent(k) + '/customPhoto.json', {
          method: 'DELETE'
        }).catch(function(){});
        if (typeof showToast === 'function') showToast('تم حذف الصورة الشخصية ✓');
      }
    } catch (_) {}
  };

  window.tdSignOutGoogle = function() {
    try {
      localStorage.removeItem('td_google_user');
      localStorage.removeItem('trendab_profile_v1');
      localStorage.removeItem('trendab_my_orders_v1');
    } catch (_) {}
    if (typeof window.renderMyAccountOrders === 'function') {
      try { window.renderMyAccountOrders(); } catch (_) {}
    }
    ['myAccName', 'myAccPhone', 'myAccAddress'].forEach(function(id) {
      var el = document.getElementById(id);
      if (el) el.value = '';
    });
    if (window.TrendABNative && typeof window.TrendABNative.signOutGoogle === 'function') {
      try { window.TrendABNative.signOutGoogle(); } catch (_) {}
    }
    renderGoogleUser(null, false);
    if (typeof showToast === 'function') showToast('تم تسجيل الخروج — بياناتك محفوظة بأمان عند عودتك');
  };
})();
