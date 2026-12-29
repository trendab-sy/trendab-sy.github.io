"use strict";
document.querySelectorAll("[data-copy]").forEach(function(b){b.addEventListener("click",function(){var t=b.textContent;navigator.clipboard&&navigator.clipboard.writeText(b.dataset.copy).then(function(){b.textContent="تم النسخ";setTimeout(function(){b.textContent=t},1600)}).catch(function(){})})});
fetch("https://bushra-online-4f2d7-default-rtdb.firebaseio.com/store/storeConfig.json").then(function(r){return r.json()}).then(function(c){if(!c)return;
 if(/^https:\/\//.test(c.apkDownloadUrl||"")){document.getElementById("dl").href=c.apkDownloadUrl;document.getElementById("row-apk").href=c.apkDownloadUrl;
  var ld=document.querySelector('script[type="application/ld+json"]');if(ld){try{var o=JSON.parse(ld.textContent);o.downloadUrl=c.apkDownloadUrl;if(c.latestAppVersion)o.softwareVersion=String(c.latestAppVersion);ld.textContent=JSON.stringify(o)}catch(e){}}}
 if(c.latestAppVersion){var v=document.getElementById("ver");v.querySelector(".num").textContent=String(c.latestAppVersion);v.hidden=false}
 if(/^https:\/\/(t\.me|telegram\.me)\//.test(c.telegramUrl||"")){document.getElementById("row-tg").href=c.telegramUrl;document.getElementById("tg-foot").href=c.telegramUrl}
}).catch(function(){});
