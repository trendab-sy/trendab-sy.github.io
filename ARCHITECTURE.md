# TrendAB Storefront Modular Architecture (v494)

The monolithic `trendab-core.js` has been split into **5 verified, ordered JS modules** plus 3 isolated CSS modules and 3 standalone feature JS modules — ALL locked to unified `?v=494` caching.

| File | Responsibility |
|---|---|
| `modules/waterfall.css` | ALL waterfall grids (Home, Categories, Isolated Cat, Top Swipe Tabs). Single source of truth. |
| `modules/native-feel.css` | WebView/native polish: zero tap delay, hidden scrollbars, no chrome select/drag, safe overscroll. |
| `modules/theme-polish.css` | Footer card, dark-mode contrast, About modal clearance, floating shrink buttons. |
| `modules/security-shield.js` | Client-side security shield. |
| `modules/core-01-base.js` | Core JS module (loaded strictly in order via `defer`). |
| `modules/core-02-catalog.js` | Core JS module (loaded strictly in order via `defer`). |
| `modules/core-03-product-modal.js` | Core JS module (loaded strictly in order via `defer`). |
| `modules/core-04-account-orders.js` | Core JS module (loaded strictly in order via `defer`). |
| `modules/core-05-features.js` | Core JS module (loaded strictly in order via `defer`). |
| `modules/site-identity.js` | Live store identity & policy text synced from Firebase RTDB. |
| `modules/analytics.js` | Privacy-clean 3-counter analytics (views, add-to-cart, zero-result searches). |
| `trendab-core.css` | Base stylesheet. |
| `trendab-extras.js` | Visual search & extras. |
| `sw.js` | Service Worker (`trendab-shell-v494`) matching EVERY `?v=494` asset URL. |
