'use strict';
try{if(location.pathname==='/index.html')history.replaceState(null,'','/'+location.search+location.hash)}catch(e){}
/* مظهر محفوظ قبل أول رسم، بملف خارجي: لا هاش CSP ينكسر مع أي تعديل */
try{var t=(localStorage.getItem('trendab_theme_v1')||'').replace(/"/g,'');
 var dark=t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches);
 if(dark)document.documentElement.dataset.theme='dark';
 var ms=document.querySelectorAll('meta[name="theme-color"]');
 for(var i=0;i<ms.length;i++)ms[i].content=dark?'#0f1214':'#0f766e'}catch(e){}
try{var h=location.hash.replace(/^#\/?/,'').split('?')[0],
 pp=location.pathname.split('/').filter(Boolean);
 if(!((!h&&!pp.length)||h==='search'))document.documentElement.dataset.searchSkeleton='hide'}catch(e){}
