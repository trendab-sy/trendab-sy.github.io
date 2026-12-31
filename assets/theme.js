'use strict';
/* v952: نفس سطر index.html، هنا ليصل إلى كل الصفحات (المنتج/القسم/السياسات) لا الرئيسية وحدها،
   فتعمل قواعد html[data-app] الخاصة بالتطبيق حيث يراها الزبون فعلاً. */
try{if(window.TrendABAndroid||window.TrendABNative||/;\s*wv\)|TrendABApp/i.test(navigator.userAgent))document.documentElement.setAttribute('data-app','1')}catch(e){}
try{if(location.pathname==='/index.html')history.replaceState(null,'','/'+location.search+location.hash)}catch(e){}
/* مظهر وتصميم الإدارة المحفوظ قبل أول رسم وقبل CSS: بلا وميض */
try{var t=(localStorage.getItem('trendab_theme_v1')||'').replace(/"/g,'');
 var dark=t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches);
 var de=document.documentElement;
 if(dark)de.dataset.theme='dark';else delete de.dataset.theme;
 var bg=dark?'#0f1214':'#f7f7f8',brand='#0f766e';
 try{var d=JSON.parse(localStorage.getItem('td_design_v1')||'null');
  if(d&&d[dark?'dark':'light']){var vals=Object.assign({},d[dark?'dark':'light'],d.shared||{});
   var map={bg:'--bg',surface:'--surface',surface2:'--surface2',text:'--text',muted:'--muted',faint:'--faint',border:'--border',brand:'--brand',link:'--link',brandAb:'--brand-ab',brandInk:'--brand-ink',brand2:'--brand2',red:'--red',old:'--old',mint:'--mint',mintBorder:'--mint-border',mintText:'--mint-text',localBg:'--local-bg',globalBg:'--global-bg',globalText:'--global-text',hdr:'--hdr',ph:'--ph',quietSurface:'--quiet-surface',quiet:'--quiet',quietStrong:'--quiet-strong',darkAccent:'--dark-accent',brandBright:'--brand-bright',brandMid:'--brand-mid',brandGlow:'--brand-glow',brandGlowDark:'--brand-glow-dark',brandDeepAlt:'--brand-deep-alt',drawerStart:'--drawer-start',drawerStartDark:'--drawer-start-dark',drawerAb:'--drawer-ab',appBarStart:'--appbar-start',appBarEnd:'--appbar-end',promoStart:'--promo-start',promoMid:'--promo-mid',promoEnd:'--promo-end',promoText:'--promo-text',onBrand:'--on-brand',whiteSurface:'--white-surface',ink:'--ink',scrim:'--scrim',tabMuted:'--tab-muted',dot:'--dot',heartStroke:'--heart-stroke',heartFill:'--heart-fill',star:'--star',delBg:'--del-bg',featWarm:'--feat-warm',dealSpan:'--deal-span',dealBgStart:'--deal-bg-start',dealBgEnd:'--deal-bg-end',dealBorder:'--deal-border',dealText:'--deal-text',trustDarkStart:'--trust-dark-start',trustDarkEnd:'--trust-dark-end',switchOff:'--switch-off',phLogo:'--ph-logo',chatRetry:'--chat-retry',chatRetryMe:'--chat-retry-me',cancelText:'--cancel-text',cancelBorder:'--cancel-border',warnBg:'--warn-bg',warnText:'--warn-text',warnBorder:'--warn-border',dealCountBg:'--deal-count-bg',dealCountText:'--deal-count-text',dealCountBorder:'--deal-count-border',cancelledBg:'--cancelled-bg',cancelledText:'--cancelled-text',confirmBg:'--confirm-bg',confirmText:'--confirm-text',confirmBtn:'--confirm-btn',aiWarnBg:'--ai-warn-bg',aiWarnBorder:'--ai-warn-border',aiWarnDot:'--ai-warn-dot',aiBadgeBg:'--ai-badge-bg',aiBadgeBorder:'--ai-badge-border',aiBadgeText:'--ai-badge-text',svcOnline:'--svc-online',svcBusy:'--svc-busy',lightboxBg:'--lightbox-bg',visualStageBg:'--visual-stage-bg',apkPhone:'--apk-phone',shadowTint:'--shadow-tint',previewBar:'--preview-bar',brandDeep:'--brand-deep',brandDark:'--brand-dark',radiusCard:'--radius'};
   for(var k in map){var v=vals[k];if(typeof v==='string'&&/^(#[0-9a-f]{3,6}|rgba?\([0-9,\.\s]+\))$/i.test(v))de.style.setProperty(map[k],v)}
   var g1=/^rgba?\([0-9,\.\s]+\)$/i.test(vals.glass1||'')?vals.glass1:'rgba(255,255,255,.28)';var g2=/^rgba?\([0-9,\.\s]+\)$/i.test(vals.glass2||'')?vals.glass2:'rgba(255,255,255,.22)';de.style.setProperty('--glass-lines','radial-gradient(circle at calc(100% - 64px) 34px,transparent 0 97px,'+g1+' 98px,transparent 99px),radial-gradient(circle at 14px 14px,transparent 0 65px,'+g2+' 66px,transparent 67px)');
   if(vals.bg)bg=vals.bg;if(vals.brand)brand=vals.brand}}catch(e){}
 de.style.backgroundColor=bg;
 de.style.colorScheme=dark?'dark':'light';
 var ms=document.querySelectorAll('meta[name="theme-color"]');
 for(var i=0;i<ms.length;i++)ms[i].content=dark?bg:brand}catch(e){}
try{if(/FBAN|FBAV|FB_IAB|Instagram|Messenger/.test(navigator.userAgent))document.documentElement.dataset.inapp='1'}catch(e){}
try{var h=location.hash.replace(/^#\/?/,'').split('?')[0],
 pp=location.pathname.split('/').filter(Boolean);
 if(!((!h&&!pp.length)||h==='search'))document.documentElement.dataset.searchSkeleton='hide'}catch(e){}
