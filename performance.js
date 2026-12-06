/* TrendAB performance helper v173: fast grid thumbnails + native image scheduling. */
(function () {
  'use strict';
  function toThumbUrl(src) {
    if (!src || typeof src !== 'string') return src;
    if (src.indexOf('res.cloudinary.com/') === -1 || src.indexOf('/image/upload/') === -1) return src;
    var parts = src.split('/image/upload/');
    if (parts.length !== 2) return src;
    var rest = parts[1];
    if (/^(?:[^/]*,)?(?:w_|c_|f_auto|q_auto)/.test(rest)) return src;
    return parts[0] + '/image/upload/f_auto,q_auto:good,w_480,c_limit/' + rest;
  }
  window.tdThumbUrl = toThumbUrl;

  function tuneImage(img) {
    if (!(img instanceof HTMLImageElement) || img.dataset.tdPerfReady === '1') return;
    img.dataset.tdPerfReady = '1';
    img.decoding = 'async';
    var isFullResZone = img.hasAttribute('data-eager') ||
      !!img.closest('#heroSlidesBar, #singleHeroBannerBox, .brand-logo, .logo, #productModal, #modalThumbsRow, #aiAssistModal');
    if (isFullResZone) {
      img.loading = 'eager'; img.decoding = 'sync';
      return;
    }
    var cur = img.getAttribute('src') || '';
    var opt = toThumbUrl(cur);
    if (opt && opt !== cur) img.setAttribute('src', opt);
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
