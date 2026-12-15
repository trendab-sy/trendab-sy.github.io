/* TrendAB Design 10 — تسمية الألوان من الصورة نفسها (لا من النص).
   المتغيرات «شكل N» تُستبدل باسم لون عربي مستخرج من صورة المتغير + دائرة لون،
   وعند تعذر الاستخراج: «كما بالصورة» مع المصغرة. لا يمس الشلالي ولا أنيميشن السلة. */
(function(){
"use strict";
var PALETTE=[["أسود",0,0,8],["أبيض",0,0,96],["رمادي",0,0,55],["فضي",0,0,78],["بيج",38,38,78],["كريمي",45,45,90],["بني",25,45,32],["جملي",32,55,52],["ذهبي",45,72,52],["أصفر",52,90,55],["برتقالي",28,90,52],["أحمر",0,78,45],["خمري",345,65,30],["وردي",335,70,72],["فوشي",320,80,50],["بنفسجي",272,55,45],["كحلي",222,65,26],["أزرق",212,80,50],["سماوي",198,75,68],["فيروزي",178,70,42],["زيتي",78,38,34],["أخضر",140,55,34],["نعناعي",155,45,72]];
function rgb2hsl(r,g,b){r/=255;g/=255;b/=255;var mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,h=0,s=0,d=mx-mn;if(d){s=l>0.5?d/(2-mx-mn):d/(mx+mn);if(mx===r)h=((g-b)/d+(g<b?6:0))*60;else if(mx===g)h=((b-r)/d+2)*60;else h=((r-g)/d+4)*60;}return[h,s*100,l*100];}
function nameColor(r,g,b){var hsl=rgb2hsl(r,g,b),h=hsl[0],s=hsl[1],l=hsl[2],best=null,bd=1e9;
 for(var i=0;i<PALETTE.length;i++){var p=PALETTE[i],dh=Math.min(Math.abs(h-p[1]),360-Math.abs(h-p[1]));
  var dist=(s<14||p[2]<14)?Math.abs(l-p[3])*2.2+Math.abs(s-p[2]):dh*1.4+Math.abs(s-p[2])*0.55+Math.abs(l-p[3])*0.9;
  if(dist<bd){bd=dist;best=p[0];}}
 return best;}
function dominant(img){return new Promise(function(res){
 var im=new Image();im.crossOrigin="anonymous";
 im.onload=function(){try{var c=document.createElement("canvas"),W=48,H=48;c.width=W;c.height=H;var x=c.getContext("2d");
  x.drawImage(im,im.naturalWidth*0.22,im.naturalHeight*0.22,im.naturalWidth*0.56,im.naturalHeight*0.56,0,0,W,H);
  var d=x.getImageData(0,0,W,H).data,buckets={},best=null,bc=0;
  for(var i=0;i<d.length;i+=16){var r=d[i],g=d[i+1],b=d[i+2];if(r>242&&g>242&&b>242)continue;
   var k=(r>>5)+"-"+(g>>5)+"-"+(b>>5);var bk=buckets[k]||(buckets[k]={n:0,r:0,g:0,b:0});bk.n++;bk.r+=r;bk.g+=g;bk.b+=b;
   if(bk.n>bc){bc=bk.n;best=bk;}}
  if(!best||bc<8)return res(null);
  res({r:Math.round(best.r/best.n),g:Math.round(best.g/best.n),b:Math.round(best.b/best.n)});
 }catch(e){res(null);}};
 im.onerror=function(){res(null);};im.src=img;});}
function applyBtn(btn){
 if(btn.dataset.d10)return;btn.dataset.d10="1";
 var img=btn.querySelector("img"),span=btn.querySelector("span"),src=img&&(img.currentSrc||img.src);
 if(!src||!span)return;
 dominant(src).then(function(col){
  var label=col?nameColor(col.r,col.g,col.b):"كما بالصورة";
  btn.dataset.d10Label=label;btn.setAttribute("data-color",label);btn.title=label;
  span.innerHTML=(col?'<i class="d10-dot" style="background:rgb('+col.r+','+col.g+','+col.b+')"></i>':"")+label;
  if(btn.classList.contains("d10-active")||window.selectedModalColor&&/^شكل/.test(window.selectedModalColor)&&btn===btn.parentNode.querySelector("[data-has-img]"))select(btn);
 });}
function select(btn){var label=btn.dataset.d10Label;if(!label)return;
 window.selectedModalColor=label;
 btn.parentNode.querySelectorAll("[data-has-img]").forEach(function(b){b.classList.toggle("d10-active",b===btn);});
 var lbl=document.getElementById("tdModalColorLabel");
 if(lbl)lbl.innerHTML='اللون: <span style="color:var(--d10-green2,#0c635c);font-weight:800">'+label+"</span>";}
function scan(){var box=document.getElementById("modalColors");if(!box)return;
 box.querySelectorAll("[data-has-img]").forEach(applyBtn);}
document.addEventListener("click",function(e){var btn=e.target.closest&&e.target.closest("#modalColors [data-has-img]");
 if(btn)setTimeout(function(){select(btn);},0);},true);
var obs=new MutationObserver(scan);
function init(){var box=document.getElementById("modalColors");if(box){obs.observe(box,{childList:true});scan();}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
window.__d10={nameColor:nameColor,rgb2hsl:rgb2hsl};
})();

/* انكماش الأزرار العائمة أثناء التمرير حتى لا تغطي المنتجات */
(function(){
"use strict";
var t=null;
function onScroll(){
  document.body.classList.add("d10-scrolling");
  if(t)clearTimeout(t);
  t=setTimeout(function(){document.body.classList.remove("d10-scrolling");},650);
}
window.addEventListener("scroll",onScroll,{passive:true});
})();
