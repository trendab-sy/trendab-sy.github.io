/* TrendAB Clean v800 — Exact SYP Pricing Engine */
(function (W) {
  "use strict";

  function num(v) {
    var n = Number(v);
    return isFinite(n) ? n : 0;
  }

  function roundSyp(v) {
    var n = num(v);
    if (n <= 0) return 0;
    return Math.round(n / 10) * 10;
  }

  function isGlobal(prod) {
    if (!prod) return false;
    return prod.origin === "global" || prod.isGlobal === true || prod.imported === true;
  }

  function resolveRate(prod, store) {
    var ex = num(store && store.exchangeRate) || 155;
    var loc = num(store && store.localExchangeRate) || ex;
    return isGlobal(prod) ? ex : loc;
  }

  function getDiscountPct(prod) {
    if (!prod) return 0;
    var d = num(prod.discount || prod.discountPct);
    if (d > 0 && d < 100) return Math.round(d);
    var oldP = num(prod.oldPrice);
    var curP = num(prod.price);
    if (oldP > 0 && curP > 0 && oldP > curP) {
      return Math.round(((oldP - curP) / oldP) * 100);
    }
    return 0;
  }

  /**
   * Computes exact customer SYP prices for a product.
   * Returns: { nowSyp, oldSyp, discPct, isGlobal }
   */
  function computePrice(prod, store) {
    if (!prod) return { nowSyp: 0, oldSyp: 0, discPct: 0, isGlobal: false };
    var sc = (store && store.storeConfig) || {};
    var discPct = getDiscountPct(prod);
    var discMul = discPct > 0 ? 1 - discPct / 100 : 1;
    var globalFlag = isGlobal(prod);
    var rate = resolveRate(prod, store);

    var baseSyp = 0;
    if (num(prod.fixedSyp) > 0) {
      baseSyp = num(prod.fixedSyp);
    } else if (num(prod.sourceSar) > 0) {
      var sarRate = num(sc.sarRate) || 41;
      var sarFee = sc.sarFee != null && isFinite(num(sc.sarFee)) ? num(sc.sarFee) : 7.5;
      var profitSyp = num(prod.profitSyp);
      baseSyp = (num(prod.sourceSar) + sarFee) * sarRate + profitSyp;
    } else if (num(prod.priceUsd) > 0) {
      baseSyp = num(prod.priceUsd) * rate;
    } else if (num(prod.price) > 0) {
      // If stored in USD-like small value (<1000) convert using rate; otherwise already SYP
      baseSyp = num(prod.price) > 0 && num(prod.price) < 500 && !prod.isSyp
        ? num(prod.price) * rate
        : num(prod.price);
    }

    var oldSyp = 0;
    var nowSyp = roundSyp(baseSyp);

    if (num(prod.oldPrice) > 0 && num(prod.price) > 0 && num(prod.oldPrice) > num(prod.price)) {
      var rawOld = num(prod.oldPrice) < 500 && !prod.isSyp ? num(prod.oldPrice) * rate : num(prod.oldPrice);
      var rawNow = num(prod.price) < 500 && !prod.isSyp ? num(prod.price) * rate : num(prod.price);
      if (num(prod.fixedSyp) > 0) {
        nowSyp = roundSyp(num(prod.fixedSyp));
        oldSyp = roundSyp(nowSyp / discMul);
      } else {
        nowSyp = roundSyp(rawNow);
        oldSyp = roundSyp(rawOld);
      }
    } else if (discPct > 0) {
      oldSyp = roundSyp(baseSyp);
      nowSyp = roundSyp(baseSyp * discMul);
    }

    if (oldSyp <= nowSyp) oldSyp = 0;
    return { nowSyp: nowSyp, oldSyp: oldSyp, discPct: oldSyp > 0 ? discPct : 0, isGlobal: globalFlag };
  }

  function formatSyp(val) {
    return roundSyp(val).toLocaleString("en-US") + " ل.س";
  }

  function formatOldLira(val) {
    return "(يعادل " + (roundSyp(val) * 100).toLocaleString("en-US") + " ل.س قديمة)";
  }

  W.TDPricing = {
    num: num,
    roundSyp: roundSyp,
    isGlobal: isGlobal,
    resolveRate: resolveRate,
    computePrice: computePrice,
    formatSyp: formatSyp,
    formatOldLira: formatOldLira,
  };
})(window);
