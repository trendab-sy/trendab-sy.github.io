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
        setStoreCurrency(window.state.currency === 'USD' ? 'SYP' : 'USD');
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
