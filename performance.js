/* TrendAB performance helper v1: browser-native image scheduling; no image recompression. */
(function () {
  'use strict';
  function tuneImage(img) {
    if (!(img instanceof HTMLImageElement) || img.dataset.tdPerfReady === '1') return;
    img.dataset.tdPerfReady = '1';
    img.decoding = 'async';
    var eager = img.hasAttribute('data-eager') ||
      !!img.closest('#heroSlidesBar, #singleHeroBannerBox, .brand-logo, .logo, #productModal, #aiAssistModal');
    if (eager) {
      img.loading = 'eager';
      return;
    }
    img.loading = 'lazy';
  }
  function scan(root) {
    if (!root) return;
    if (root.nodeType === 1 && root.tagName === 'IMG') tuneImage(root);
    if (root.querySelectorAll) root.querySelectorAll('img').forEach(tuneImage);
  }
  function start() {
    scan(document);
    if (!('MutationObserver' in window)) return;
    var observer = new MutationObserver(function (records) {
      records.forEach(function (record) {
        record.addedNodes.forEach(function (node) {
          if (node.nodeType === 1) scan(node);
        });
      });
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
