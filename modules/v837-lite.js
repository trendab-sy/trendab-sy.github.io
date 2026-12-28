(function () {
  "use strict";
  var W = 400, MAX_EAGER = 10, eager = 0;
  function thumb(u) {
    try {
      if (!u || u.indexOf("data:") === 0) return u;
      if (u.indexOf("ik.imagekit.io/") > -1) return /[?&]tr=/.test(u) ? u : u + (u.indexOf("?") < 0 ? "?" : "&") + "tr=w-" + W + ",f-webp,q-75";
      if (/^https?:\/\/(i\.ibb\.co|i\.ibb\.co\.com)\//i.test(u)) return "https://wsrv.nl/?url=" + encodeURIComponent(u.replace(/^https?:\/\//, "")) + "&w=" + W + "&we&output=webp&q=75";
      return u;
    } catch (e) { return u; }
  }
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    for (var i = 0; i < es.length; i++) {
      var e = es[i];
      if (!e.isIntersecting) continue;
      var im = e.target;
      io.unobserve(im);
      if (im.__tdw) { var u = im.__tdw; im.__tdw = null; realSet.call(im, u); }
    }
  }, { rootMargin: "700px 0px" }) : null;

  var desc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src");
  var realSet = desc && desc.set;

  function isPriority(im) {
    try {
      var el = im, n = 0;
      while (el && n < 6) {
        var tag = (el.tagName || "").toLowerCase();
        var cls = (el.className && el.className.toString) ? el.className.toString().toLowerCase() : "";
        var id = (el.id || "").toLowerCase();
        if (tag === "header" || tag === "nav") return true;
        if (/logo|hero|banner|slide|slider|icon|brand|splash/.test(cls + " " + id)) return true;
        el = el.parentElement; n++;
      }
    } catch (e) {}
    return false;
  }
  function route(im, v) {
    var t = thumb(v);
    try {
      if (!io) return t;
      if (isPriority(im) && eager < 6) { eager++; im.__tdw = null; return t; }
      if (eager < MAX_EAGER) {
        var rr = im.getBoundingClientRect();
        if (rr.width > 0 && rr.top < window.innerHeight + 200 && rr.bottom > -100) { eager++; im.__tdw = null; return t; }
      }
      if (im.__tdno) return t;
      var r = im.getBoundingClientRect();
      var visible = (r.width > 0 && r.top < window.innerHeight + 700 && r.bottom > -300);
      if (visible) { im.__tdw = null; return t; }
      im.__tdw = t;
      io.observe(im);
      return null;
    } catch (e) { return t; }
  }

  if (desc && realSet) {
    Object.defineProperty(HTMLImageElement.prototype, "src", {
      configurable: true,
      get: function () { return desc.get.call(this); },
      set: function (v) {
        try {
          var out = route(this, String(v || ""));
          if (out === null) { this.setAttribute("data-tdparked", "1"); return; }
          this.removeAttribute("data-tdparked");
          realSet.call(this, out);
        } catch (e) { try { realSet.call(this, v); } catch (_) {} }
      }
    });
  }

  var sa = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (n, v) {
    try {
      if (this.tagName === "IMG" && String(n).toLowerCase() === "src") {
        var out = route(this, String(v || ""));
        if (out === null) { this.setAttribute("data-tdparked", "1"); return; }
        this.removeAttribute("data-tdparked");
        return sa.call(this, "src", out);
      }
    } catch (e) {}
    return sa.call(this, n, v);
  };

  function forceFirst(n) {
    var ims = document.querySelectorAll("img[data-tdparked]");
    for (var i = 0; i < Math.min(n, ims.length); i++) {
      var im = ims[i];
      if (im.__tdw) { var u = im.__tdw; im.__tdw = null; im.removeAttribute("data-tdparked"); try { io.unobserve(im); } catch (e) {} realSet.call(im, u); }
    }
  }
  window.addEventListener("load", function () { setTimeout(function () { forceFirst(8); }, 1200); });
  setTimeout(function () { forceFirst(8); }, 2500);
})();
