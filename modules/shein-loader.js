/* TrendAB Module: SHEIN-Style Progressive Loading & Zero-Gap Grid Balancer (v590) */
(function () {
  "use strict";

  var GRID_SELECTORS = ["#productGrid", "#tdCatPageGrid", "#tdCatsProdGrid", ".td-fs-wf-flex"];
  var _busy = false;
  var _raf = 0;

  function markImageReady(img) {
    if (!img) return;
    img.classList.add("td-prog-img", "td-img-ready");
    var wrap = img.closest ? img.closest(".pc-img-wrap,.tsr-img-wrap,.td-fs-img-wrap") : null;
    if (wrap) wrap.classList.add("td-img-loaded");
  }

  function enhanceImages(root) {
    var imgs = root.querySelectorAll("img");
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (img.__tdSheinBound) continue;
      img.__tdSheinBound = true;
      try {
        if (!img.getAttribute("decoding")) img.setAttribute("decoding", "async");
        if (!img.getAttribute("loading") && i >= 4) img.setAttribute("loading", "lazy");
      } catch (_) {}
      img.classList.add("td-prog-img");
      if (img.complete && img.naturalWidth > 0) {
        markImageReady(img);
      } else if (img.complete && img.naturalWidth === 0) {
        markImageReady(img);
      } else {
        img.addEventListener("load", function () {
          markImageReady(this);
          scheduleRun(120);
        }, { once: true });
        img.addEventListener("error", function () {
          markImageReady(this);
        }, { once: true });
        (function (el) {
          setTimeout(function () {
            if (!el.classList.contains("td-img-ready")) markImageReady(el);
          }, 4500);
        })(img);
      }
    }
  }

  function balanceCssGrid(grid) {
    var cards = [];
    for (var i = 0; i < grid.children.length; i++) {
      var el = grid.children[i];
      el.classList.remove("td-last-span-full");
      if (el.classList.contains("pc") && !el.classList.contains("hidden") && el.offsetParent !== null) {
        cards.push(el);
      }
    }
    if (cards.length < 2) return;
    var cs = window.getComputedStyle(grid);
    if (!cs || cs.display !== "grid") return;
    var cols = (cs.gridTemplateColumns || "").split(/\s+/).filter(Boolean).length;
    // v594: لا نمدّد آخر كرت على كامل السطر — كل الكروت بنفس العرض
    if (cols === 2 && cards.length % 2 === 1) {
      cards[cards.length - 1].classList.remove("td-last-span-full");
    }
  }

  function balanceWaterfallCols(grid) {
    var cols = grid.querySelectorAll(":scope > .td-wf-col");
    if (cols.length !== 2) return;
    var c0 = cols[0], c1 = cols[1];

    // Step 0: Idempotent restore — put any previous full-width orphan card back before measuring
    var prevOrphans = grid.querySelectorAll(":scope > .td-wf-orphan-full");
    for (var p = 0; p < prevOrphans.length; p++) {
      var oc = prevOrphans[p];
      oc.classList.remove("td-wf-orphan-full");
      var target = (c0.offsetHeight || 0) <= (c1.offsetHeight || 0) ? c0 : c1;
      target.appendChild(oc);
    }

    // Step 1: Greedy rebalance up to 4 moves to minimize height mismatch
    for (var step = 0; step < 4; step++) {
      var h0 = c0.offsetHeight || 0;
      var h1 = c1.offsetHeight || 0;
      var diff = Math.abs(h0 - h1);
      var n0 = c0.children.length;
      var n1 = c1.children.length;
      if (diff < 80 && Math.abs(n0 - n1) <= 1) break;
      var taller = h0 > h1 ? c0 : c1;
      var shorter = h0 > h1 ? c1 : c0;
      if (taller.children.length <= 1) break;
      var last = taller.lastElementChild;
      if (!last) break;
      var lastH = last.offsetHeight || 0;
      var newDiff = Math.abs((taller.offsetHeight - lastH) - (shorter.offsetHeight + lastH));
      if (newDiff + 16 < diff) {
        shorter.appendChild(last);
      } else {
        break;
      }
    }

    // Step 2: Zero-Gap Orphan Spotlight — if a trailing gap >= 110px remains (e.g. odd card count),
    // promote that final dangling card to a clean full-width horizontal card beneath the 2 columns!
    var fh0 = c0.offsetHeight || 0;
    var fh1 = c1.offsetHeight || 0;
    var fDiff = Math.abs(fh0 - fh1);
    var totalCards = c0.children.length + c1.children.length;
    if (totalCards >= 3 && fDiff >= 110) {
      var fTaller = fh0 > fh1 ? c0 : c1;
      var fShorter = fh0 > fh1 ? c1 : c0;
      var orphan = fTaller.lastElementChild;
      if (orphan && fTaller.children.length > 1) {
        var oH = orphan.offsetHeight || 0;
        var gapAfter = Math.abs((fTaller.offsetHeight - oH) - (fShorter.offsetHeight || 0));
        // Only promote if removing it genuinely reduces the bottom hole
        // v594: ألغينا ترقية الكرت المعلّق لسطر كامل (كانت تطلع كرت بحجم شاشة)
        if (false && gapAfter + 40 < fDiff) {
          grid.classList.add("td-wf-has-orphan");
          orphan.classList.add("td-wf-orphan-full");
          grid.appendChild(orphan);
          return;
        }
      }
    }
    grid.classList.remove("td-wf-has-orphan");
  }

  function runAll() {
    if (_busy) return;
    _busy = true;
    try {
      for (var i = 0; i < GRID_SELECTORS.length; i++) {
        var nodes = document.querySelectorAll(GRID_SELECTORS[i]);
        for (var j = 0; j < nodes.length; j++) {
          var g = nodes[j];
          enhanceImages(g);
          if (g.classList.contains("td-wf-active") || g.classList.contains("td-fs-wf-flex") || g.querySelector(":scope > .td-wf-col")) {
            balanceWaterfallCols(g);
          } else {
            balanceCssGrid(g);
          }
        }
      }
    } catch (_) {}
    _busy = false;
  }

  function scheduleRun(delay) {
    if (_raf) cancelAnimationFrame(_raf);
    if (delay && delay > 0) {
      setTimeout(function () {
        _raf = requestAnimationFrame(runAll);
      }, delay);
    } else {
      _raf = requestAnimationFrame(runAll);
    }
  }

  function init() {
    runAll();
    try {
      var obs = new MutationObserver(function () {
        if (!_busy) scheduleRun(60);
      });
      obs.observe(document.body, { childList: true, subtree: true });
    } catch (_) {}
    window.addEventListener("resize", function () { scheduleRun(120); }, { passive: true });
    window.addEventListener("load", function () { scheduleRun(100); }, { once: true });
    window.tdRebalanceProductGrids = runAll;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
