// 02: نافذة المنتج، السلة، الكوبونات، والطلبات
function openProductModal(productId) {
  const prod = state.products.find((p => p.id === productId));
  if (!prod) return;
  try {
    var _pm = document.getElementById("productModal");
    _pm && _pm.classList.contains("hidden") && (window._tdSavedScrollY = window.scrollY || window.pageYOffset || 0, 
    window.history && window.history.pushState && !window._tdModalPopLock && (window.history.pushState({
      tdModal: "product",
      pid: productId
    }, ""), window._tdModalHistoryPushed = !0));
  } catch (_) {}
  var dEl, rawD, isNonCloth;
  selectedModalProduct = prod, selectedModalSize = prod.sizes[0] || "M", document.getElementById("modalImg").src = window.__safeUrl ? window.__safeUrl(prod.image) : prod.image, 
  function(el) {
    if (el) {
      var br = String(prod.brand || "").trim();
      br ? (el.textContent = br, el.classList.remove("hidden"), el.style.display = "inline-flex") : (el.textContent = "", 
      el.classList.add("hidden"), el.style.display = "none");
    }
  }(document.getElementById("modalCategory")), document.getElementById("modalTitle").textContent = prod.name, 
  dEl = document.getElementById("modalDesc"), rawD = String(prod.desc || "").trim(), 
  isNonCloth = /ساعة|ساعات|سماعة|إلكترون|الكترون|شاحن|إكسسوار|اكسسوار|عناية|عطر|فيتامين|مكمل/i.test((prod.category || "") + " " + (prod.subCategory || "") + " " + (prod.name || "")), 
  dEl && ("قطعة أزياء عصرية عالية الجودة." === rawD && isNonCloth ? (dEl.textContent = "", 
  dEl.classList.add("hidden")) : (dEl.textContent = rawD, dEl.classList.remove("hidden")));
  const price = getDisplayPrice("function" == typeof getDiscountedUsd ? getDiscountedUsd(prod) : prod.priceUsd, prod);
  document.getElementById("modalPricePrimary").textContent = price.primary, document.getElementById("modalPriceSecondary").textContent = price.secondary, 
  document.getElementById("modalPriceOldSyp").textContent = "", renderModalSizes();
  const modal = document.getElementById("productModal");
  modal.classList.remove("hidden"), modal.classList.add("flex"), lucide.createIcons();
}

function renderModalSizes() {
  if (!selectedModalProduct) return;
  const container = document.getElementById("modalSizes");
  container.innerHTML = (Array.isArray(selectedModalProduct.sizes) ? selectedModalProduct.sizes : []).map((sz => `<button type="button" data-sz="${window.__esc(sz)}" aria-pressed="${sz === selectedModalSize ? "true" : "false"}" class="modal-sz-btn px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ${sz === selectedModalSize ? "theme-primary-bg bg-stone-900 text-white border-stone-900" : "bg-stone-50 text-stone-700 border-stone-200"}">${window.__esc(sz)}</button>`)).join(""), 
  container.querySelectorAll(".modal-sz-btn").forEach((b => {
    b.addEventListener("click", (() => {
      selectedModalSize = b.dataset.sz, renderModalSizes();
    }));
  }));
}

function closeProductModal() {
  const modal = document.getElementById("productModal");
  modal.classList.add("hidden"), modal.classList.remove("flex");
  try {
    var sy = Number(window._tdSavedScrollY || 0);
    sy > 0 && (requestAnimationFrame((function() {
      window.scrollTo({
        top: sy,
        behavior: "auto"
      });
    })), setTimeout((function() {
      window.scrollTo({
        top: sy,
        behavior: "auto"
      });
    }), 50));
  } catch (_) {}
}

function addToCart(product, size) {
  var chosenColor = void 0 !== selectedModalColor && selectedModalColor ? String(selectedModalColor).trim() : "", chosenImg = product.image;
  try {
    if (chosenColor && product.colorImages && product.colorImages[chosenColor]) chosenImg = product.colorImages[chosenColor]; else if (chosenColor && Array.isArray(product.colors)) {
      var cf = product.colors.find((function(c) {
        return c && "object" == typeof c && (c.name === chosenColor || c.label === chosenColor) && c.image;
      }));
      cf && (chosenImg = cf.image);
    }
    var pm = document.getElementById("productModal");
    if (pm && !pm.classList.contains("hidden") && chosenImg === product.image) {
      var trk = document.getElementById("modalGalleryTrack"), cnt = document.getElementById("modalImgCounter");
      if (trk && cnt) {
        var mm = (cnt.textContent || "").match(/(\d+)\s*\//), idx = mm ? Math.max(0, Number(mm[1]) - 1) : 0, ims = trk.querySelectorAll("img");
        ims[idx] && ims[idx].getAttribute("src") && (chosenImg = ims[idx].getAttribute("src"));
      }
    }
  } catch (_) {}
  const existing = state.cart.find((item => item.productId === product.id && item.size === size && (item.color || "") === chosenColor && item.image === chosenImg));
  existing ? (existing.qty += 1, existing.selected = !0, existing.origin = existing.origin || product.origin || (product.isGlobal || product.imported ? "global" : "local")) : state.cart.push({
    id: "c_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
    productId: product.id,
    name: product.name,
    priceUsd: "function" == typeof getDiscountedUsd ? getDiscountedUsd(product) : product.priceUsd,
    image: chosenImg,
    color: chosenColor,
    size: size,
    qty: 1,
    selected: !0,
    origin: product.origin || (product.isGlobal || product.imported ? "global" : "local")
  }), saveState(), updateBadges(), "cart" === activeTab && "function" == typeof renderCart && renderCart(), showToast('تمت إضافة "' + product.name + '" للسلة');
}

function updateBadges() {
  const totalQty = state.cart.filter((i => i && !1 !== i.selected)).reduce(((sum, i) => sum + Number(i.qty || 1)), 0), badge = document.getElementById("cartBadge");
  badge && (totalQty > 0 ? (badge.textContent = String(totalQty), badge.classList.remove("hidden"), 
  badge.style.display = "inline-flex") : (badge.textContent = "", badge.classList.add("hidden"), 
  badge.style.display = "none"));
  const msgBadge = document.getElementById("msgBadge");
  state.messages.length > 0 && (msgBadge.textContent = state.messages.length, msgBadge.classList.remove("hidden"));
}

function renderCart() {
  const container = document.getElementById("cartItemsContainer"), disp = tdFormatCartTotals(state.cart, 0);
  if (document.getElementById("cartTotalPrimary").textContent = disp.primary, document.getElementById("cartTotalSecondary").textContent = disp.secondary, 
  !state.cart.length) return container.innerHTML = '\n          <div class="bg-white border border-stone-200 rounded-2xl p-8 text-center space-y-2">\n            <i data-lucide="shopping-bag" class="w-8 h-8 text-stone-300 mx-auto"></i>\n            <p class="text-sm font-bold text-stone-600">سلة المشتريات فارغة</p>\n            <p class="text-xs text-stone-400">تصفح المتجر وأضف الملابس التي تعجبك</p>\n          </div>\n        ', 
  void lucide.createIcons();
  container.innerHTML = state.cart.map((item => {
    const p = getDisplayPrice(item.priceUsd * item.qty, tdIsGlobalCartItem(item));
    return `\n          <div class="bg-white border border-stone-200 rounded-2xl p-3 flex items-center gap-3 shadow-sm">\n            <img src="${window.__esc(window.__safeUrl("function" == typeof window.tdResolveCartItemImage ? window.tdResolveCartItemImage(item) : item.image))}" alt="${window.__esc(item.name)}" class="w-16 h-16 rounded-xl object-cover bg-stone-100 shrink-0" />\n            <div class="flex-1 min-w-0">\n              <h4 class="text-sm font-extrabold text-stone-900 truncate">${window.__esc(item.name)}</h4>\n              <p class="text-xs text-stone-500">المقاس: <span class="font-bold text-stone-700">${window.__esc(item.size)}</span></p>\n              <p class="td-price-main mt-0.5">${p.primary}${p.secondary ? ' <span class="text-stone-400 font-normal text-[11px]">' + p.secondary + "</span>" : ""}</p>\n            </div>\n            <div class="flex items-center gap-1.5">\n              <button type="button" data-dec="${window.__esc(item.id)}" class="cart-dec w-7 h-7 rounded-lg bg-stone-100 font-bold text-stone-700">-</button>\n              <span class="text-xs font-extrabold w-5 text-center">${window.__esc(item.qty)}</span>\n              <button type="button" data-inc="${window.__esc(item.id)}" class="cart-inc w-7 h-7 rounded-lg bg-stone-100 font-bold text-stone-700">+</button>\n            </div>\n          </div>\n        `;
  })).join(""), container.querySelectorAll(".cart-inc").forEach((b => {
    b.addEventListener("click", (() => {
      const it = state.cart.find((x => x.id === b.dataset.inc));
      it && (it.qty += 1), saveState(), updateBadges(), renderCart();
    }));
  })), container.querySelectorAll(".cart-dec").forEach((b => {
    b.addEventListener("click", (() => {
      const idx = state.cart.findIndex((x => x.id === b.dataset.dec));
      idx > -1 && (state.cart[idx].qty > 1 ? state.cart[idx].qty -= 1 : state.cart.splice(idx, 1)), 
      saveState(), updateBadges(), renderCart();
    }));
  })), lucide.createIcons();
}

function getProductCode(p) {
  return p ? p.code ? p.code : "#" + (String(p.id || p.productId || "100").replace(/[^a-zA-Z0-9]/g, "").slice(-4).toUpperCase() || "100") : "#000";
}

function buildOrderSummaryText(orderId, name, phone, address, items, totalUsd) {
  return `🛍️ طلب جديد — TrendAB\n📌 رقم الطلب: ${orderId}\n👤 الاسم: ${name}\n📞 الهاتف: ${phone}\n📍 العنوان: ${address}\n──────────\n${items.map(((i, idx) => {
    const code = getProductCode(state.products.find((p => p.id === i.productId)) || i), lineUsd = i.priceUsd * i.qty, linePrice = tdIsGlobalCartItem(i) ? formatUsd(lineUsd) : formatSyp(lineUsd);
    return `${idx + 1}) ${i.name} [${code}]\n   • المقاس: ${i.size} | الكمية: ${i.qty}\n   • السعر: ${linePrice}`;
  })).join("\n")}\n──────────\n💰 الإجمالي: ${tdFormatCartTotals(items, 0).primary}`;
}

function submitOrder(viaWhatsapp) {
  if (!state.cart.length) return void showToast("السلة فارغة، أضف منتجاً أولاً");
  const selectedCart = state.cart.filter((i => i && !1 !== i.selected));
  if (!selectedCart.length) return void showToast("يرجى تحديد منتج واحد على الأقل من السلة");
  const nameEl = document.getElementById("custName"), phoneEl = document.getElementById("custPhone"), addrEl = document.getElementById("custAddress"), name = (nameEl?.value || "").trim(), phone = (phoneEl?.value || "").trim(), address = (addrEl?.value || "").trim();
  [ nameEl, phoneEl, addrEl ].forEach((el => {
    el && (el.style.borderColor = "");
  }));
  let errMsg = "";
  !name || name.length < 2 ? (nameEl && (nameEl.style.borderColor = "#e11d48"), errMsg = "يرجى كتابة الاسم الكامل") : !phone || phone.replace(/\D/g, "").length < 8 ? (phoneEl && (phoneEl.style.borderColor = "#e11d48"), 
  errMsg = "يرجى كتابة رقم هاتف صحيح (8 أرقام على الأقل)") : (!address || address.length < 3) && (addrEl && (addrEl.style.borderColor = "#e11d48"), 
  errMsg = "يرجى كتابة العنوان والتفاصيل");
  let errBox = document.getElementById("checkoutInlineErr");
  if (!errBox && addrEl && addrEl.closest(".grid") && (errBox = document.createElement("div"), 
  errBox.id = "checkoutInlineErr", errBox.style.cssText = "display:none;background:#fff1f2;border:1px solid #fecdd3;color:#be123c;border-radius:12px;padding:8px 12px;font-size:12px;font-weight:800;margin-top:8px;text-align:center;", 
  addrEl.closest(".grid").insertAdjacentElement("afterend", errBox)), errMsg) return [ nameEl, phoneEl, addrEl ].forEach((el => {
    el && el.style.borderColor && (el.classList.remove("trendab-shake"), el.offsetWidth, 
    el.classList.add("trendab-shake"));
  })), void (errBox ? (errBox.textContent = "⚠️ " + errMsg, errBox.style.display = "block") : showToast(errMsg));
  if (errBox && (errBox.style.display = "none"), window.__orderBusy) return;
  window.__orderBusy = !0, setTimeout((() => {
    window.__orderBusy = !1;
  }), 4e3);
  const notes = (document.getElementById("custNotes")?.value || "").trim().slice(0, 300);
  try {
    localStorage.setItem("bushra_cust_profile_v1", JSON.stringify({
      name: name,
      phone: phone,
      address: address,
      gov: document.getElementById("govSelect")?.value || ""
    }));
  } catch (e) {}
  const rawTotalUsd = selectedCart.reduce(((s, i) => s + Number(i.priceUsd || 0) * Number(i.qty || 1)), 0), cPct = Number(window.__tdActiveCouponPct || window._tdAppliedCoupon && window._tdAppliedCoupon.pct || 0), couponCode = cPct > 0 && window._tdAppliedCoupon && window._tdAppliedCoupon.code ? String(window._tdAppliedCoupon.code).trim().toUpperCase() : "", totalUsd = cPct > 0 ? Number((rawTotalUsd * Math.max(0, 1 - cPct / 100)).toFixed(2)) : rawTotalUsd, orderId = "ORD-" + Date.now().toString(36).toUpperCase().slice(-5) + Math.floor(100 + 900 * Math.random()), itemsWithImg = selectedCart.map((i => {
    const prod = state.products.find((p => p.id === i.productId)), resImg = ("function" == typeof window.tdResolveCartItemImage ? window.tdResolveCartItemImage(i) : "") || i.image || (prod ? prod.image : "");
    return {
      ...i,
      code: getProductCode(prod || i),
      image: resImg && 0 === resImg.indexOf("data:") ? "" : resImg
    };
  })), scTxEl = document.getElementById("tdShamCashTxId"), scTx = (scTxEl && scTxEl.value || "").trim(), scRc = window.__tdShamCashReceipt || "", scMeta = window.__tdShamCashMeta || {}, scModal = document.getElementById("tdShamCashModal"), isSc = !viaWhatsapp && (scModal && !scModal.classList.contains("hidden") || !!scRc || !!scTx), scNoteParts = [];
  isSc && scNoteParts.push("💳 شام كاش (" + (scMeta.amountText || "") + ")" + (scTx ? " — رقم العملية: " + scTx : "")), 
  isSc && scMeta.accountLabel && scNoteParts.push("🏦 الحساب المحوّل إليه: " + scMeta.accountLabel);
  var _tdGu = null;
  try {
    _tdGu = JSON.parse(localStorage.getItem("td_google_user") || "null");
  } catch (_) {}
  const fullNotes = [ notes ].concat(scNoteParts).filter(Boolean).join("\n"), summary = buildOrderSummaryText(orderId, name, phone, address + (fullNotes ? "\n📝 ملاحظات: " + fullNotes : ""), itemsWithImg, totalUsd), newOrder = {
    id: orderId,
    customer: name,
    phone: phone,
    address: address,
    items: JSON.parse(JSON.stringify(itemsWithImg)),
    totalUsd: totalUsd,
    couponCode: couponCode,
    notes: fullNotes,
    status: "قيد المراجعة",
    createdAt: (new Date).toLocaleTimeString("ar-SY", {
      hour: "2-digit",
      minute: "2-digit"
    }),
    ts: Date.now(),
    date: (new Date).toISOString().slice(0, 10)
  };
  _tdGu && _tdGu.email && (newOrder.userEmail = String(_tdGu.email).trim().toLowerCase(), 
  _tdGu.uid && (newOrder.userUid = String(_tdGu.uid))), isSc && (newOrder.paymentMethod = "shamcash", 
  newOrder.shamCashCurrency = scMeta.currency || "USD", newOrder.shamCashAmountText = scMeta.amountText || "", 
  scTx && (newOrder.shamCashTxId = scTx), scRc && (newOrder.shamCashReceipt = scRc), 
  scMeta.accountLabel && (newOrder.shamCashAccount = scMeta.accountLabel)), state.orders.unshift(newOrder), 
  pushOrderToCloud(newOrder);
  const chatOrderCopy = JSON.parse(JSON.stringify(newOrder));
  delete chatOrderCopy.shamCashReceipt;
  const orderCustMsg = {
    id: "m_" + Date.now(),
    sender: "customer",
    text: `طلب جديد (${newOrder.id})`,
    orderData: chatOrderCopy,
    time: newOrder.createdAt
  };
  state.messages.push(orderCustMsg), pushMessageToCloud(orderCustMsg), state.messages.push({
    id: "m_" + (Date.now() + 1),
    sender: "admin",
    text: `شكراً ${name}! استلمنا طلبك (${newOrder.id}) بنجاح وسيتم التواصل معك على الرقم ${phone} لتأكيد التوصيل.`,
    time: newOrder.createdAt
  }), state.cart = state.cart.filter((i => i && !1 === i.selected)), saveState(), 
  updateBadges(), renderCart();
  try {
    const nf = document.getElementById("custNotes");
    nf && (nf.value = "");
  } catch (e) {}
  if (viaWhatsapp) {
    const url = `https://wa.me/${normalizeWhatsapp(state.whatsappNumber)}?text=${encodeURIComponent(summary)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  } else showToast("تم إرسال الطلب بنجاح إلى لوحة الإدارة والرسائل!"), switchTab("messages");
}

function renderMessages() {
  const box = document.getElementById("chatMessagesBox");
  box.innerHTML = state.messages.map((m => {
    const isCustomer = "customer" === m.sender;
    let extraHtml = "";
    if (m.orderData) {
      const o = m.orderData, itemsHtml = (o.items || []).map((i => {
        const prod = state.products.find((p => p.id === i.productId)), imgSrc = i.image || (prod ? prod.image : ""), code = i.code || getProductCode(prod || i);
        return `\n              <div class="flex items-center gap-2 p-1.5 rounded-lg ${isCustomer ? "bg-stone-800 border border-stone-700" : "bg-stone-50 border border-stone-200"}">\n                ${imgSrc ? `<img src="${__esc(window.__safeUrl(imgSrc))}" alt="${__esc(i.name)}" class="w-10 h-10 rounded-md object-cover shrink-0" />` : ""}\n                <div class="min-w-0 flex-1">\n                  <div class="text-[11px] font-bold truncate">${__esc(i.name)} <span class="text-amber-300">(${__esc(code)})</span></div>\n                  <div class="text-[10px] opacity-80">مقاس ${__esc(i.size)} × ${__esc(i.qty)} — ${formatSyp(i.priceUsd * i.qty)}</div>\n                </div>\n              </div>\n            `;
      })).join("");
      extraHtml += `\n            <div class="mt-2 space-y-1.5">\n              <div class="text-[11px] font-extrabold text-amber-300">📌 رقم الطلب: ${__esc(o.id)}</div>\n              <div class="text-[11px] opacity-90">👤 ${__esc(o.customer)} | 📞 ${__esc(o.phone)}</div>\n              <div class="text-[11px] opacity-90">📍 ${__esc(o.address)}</div>\n              <div class="space-y-1 pt-1">${itemsHtml}</div>\n              <div class="text-xs font-extrabold pt-1 border-t border-stone-700">الإجمالي: ${formatSyp(o.totalUsd)}</div>\n            </div>\n          `;
    }
    if (m.productCard) {
      const pc = m.productCard;
      extraHtml += `\n            <div onclick="window.openProductModal && window.openProductModal('${String(pc.id).replace(/[^\w-]/g, "")}')" class="mt-2 flex items-center gap-2 p-2 rounded-xl cursor-pointer hover:opacity-90 active:scale-[0.99] transition ${isCustomer ? "bg-stone-800 border border-stone-700" : "bg-stone-50 border border-stone-200"}">\n              ${pc.image ? `<img src="${__esc(window.__safeUrl(pc.image))}" alt="${__esc(pc.name)}" class="w-12 h-12 rounded-lg object-cover shrink-0" />` : ""}\n              <div class="min-w-0 flex-1">\n                <div class="text-xs font-extrabold truncate">${__esc(pc.name)}</div>\n                <div class="text-[10px] opacity-80">${__esc(pc.code)} • ${__esc(pc.category || "")}</div>\n                <div class="text-[11px] font-bold text-amber-300">${formatUsd(pc.priceUsd)} (${formatSyp(pc.priceUsd)})</div>\n              </div>\n            </div>\n          `;
    }
    return m.image && (extraHtml += `<img src="${__esc(window.__safeUrl(m.image))}" onclick="window.openChatLightbox && window.openChatLightbox(this.src)" alt="صورة مرفقة" class="mt-2 rounded-xl max-h-48 object-cover border border-stone-300 cursor-zoom-in" />`), 
    `\n          <div class="flex ${isCustomer ? "justify-start" : "justify-end"}">\n            <div class="max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm shadow-sm ${isCustomer ? "bg-stone-900 text-white rounded-tr-sm" : "bg-white border border-stone-200 text-stone-800 rounded-tl-sm"}">\n              <div class="text-[10px] font-bold mb-0.5 ${isCustomer ? "text-amber-300" : "text-emerald-700"}">${isCustomer ? "رسالتك" : "خدمة عملاء TrendAB"}</div>\n              ${m.text ? `<p class="leading-relaxed whitespace-pre-line">${__esc(m.text)}</p>` : ""}\n              ${extraHtml}\n              <div class="text-[10px] opacity-60 mt-1 text-left">${__esc(m.time)}</div>\n            </div>\n          </div>\n        `;
  })).join(""), box.scrollTop = box.scrollHeight;
}

window.tdIsGlobalProd = tdIsGlobalProd, window.tdIsGlobalCartItem = tdIsGlobalCartItem, 
window.tdFormatCartTotals = tdFormatCartTotals, window.formatPrice = function(usdVal, prodOrForceUsd) {
  try {
    return getDisplayPrice(usdVal, prodOrForceUsd).primary;
  } catch (_) {
    return "$" + Number(usdVal || 0).toFixed(0);
  }
}, window.getDisplayPrice = getDisplayPrice, document.getElementById("currencyToggleBtn")?.addEventListener("click", (() => {
  state.currency = "USD" === state.currency ? "SYP" : "USD", document.getElementById("currencyLabel") && (document.getElementById("currencyLabel").textContent = "USD" === state.currency ? "USD $" : "SYP ل.س"), 
  saveState(), renderShop(), "cart" === activeTab && renderCart();
})), document.getElementById("searchInput").addEventListener("input", (e => {
  searchQuery = e.target.value, renderShop();
})), document.getElementById("searchInput").addEventListener("keydown", (e => {
  "Enter" === e.key && (e.preventDefault(), goToSearchResults());
})), document.querySelectorAll(".nav-btn").forEach((btn => {
  btn.addEventListener("click", (() => switchTab(btn.dataset.tab)));
})), document.getElementById("closeModalBtn").addEventListener("click", closeProductModal), 
document.getElementById("productModal").addEventListener("click", (e => {
  "productModal" === e.target.id && closeProductModal();
})), document.getElementById("modalAddToCartBtn").addEventListener("click", (() => {
  selectedModalProduct && (addToCart(selectedModalProduct, selectedModalSize), closeProductModal());
})), document.getElementById("clearCartBtn").addEventListener("click", (() => {
  state.cart = [], saveState(), updateBadges(), renderCart(), showToast("تم إفراغ السلة");
})), document.getElementById("submitInAppOrderBtn").addEventListener("click", (() => submitOrder(!1))), 
document.getElementById("submitWhatsappOrderBtn").addEventListener("click", (() => submitOrder(!0))), 
document.getElementById("chatForm").addEventListener("submit", (e => {
  e.preventDefault();
  const input = document.getElementById("chatInput"), txt = input.value.trim();
  if (!txt) return;
  const newMsg = {
    id: "m_" + Date.now(),
    sender: chatSenderMode,
    text: txt,
    time: (new Date).toLocaleTimeString("ar-SY", {
      hour: "2-digit",
      minute: "2-digit"
    })
  };
  state.messages.push(newMsg), pushMessageToCloud(newMsg), input.value = "", saveState(), 
  updateBadges(), renderMessages();
}));

const chatProductModal = document.getElementById("chatProductModal");

function getBrandName() {
  return "TrendAB";
}

function escSafe(s) {
  return String(s || "").replace(/[&<>"']/g, (c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c])));
}

function tdGetLiveDeliveryEta(govName) {
  try {
    const cfg = window.state && window.state.storeConfig || {}, proCfg = cfg.proCfg && "object" == typeof cfg.proCfg ? cfg.proCfg : {}, proSet = cfg.proSettings && "object" == typeof cfg.proSettings ? cfg.proSettings : {}, gov = govName || (document.getElementById("govSelect") ? document.getElementById("govSelect").value : ""), govMap = Object.assign({}, proSet.govEtas && "object" == typeof proSet.govEtas ? proSet.govEtas : {}, proCfg.govEta && "object" == typeof proCfg.govEta ? proCfg.govEta : {});
    return gov && govMap[gov] && String(govMap[gov]).trim() ? String(govMap[gov]).trim() : String(proCfg.deliveryText || proSet.deliveryText || "").trim() || "توصيل 3–5 أيام عمل للمحافظات";
  } catch (_) {
    return "توصيل 3–5 أيام عمل للمحافظات";
  }
}

function tdGetShortEta(govName) {
  try {
    const full = tdGetLiveDeliveryEta(govName), m = full.match(/\d+\s*[-–—إلى]+\s*\d+\s*(?:أيام|يوم|ساعات|ساعة)|\d+\s*(?:أيام|يوم|ساعات|ساعة)/);
    return m ? m[0].trim() : full.replace(/^(?:توصيل|شحن)\s+/, "").trim();
  } catch (_) {
    return "3–5 أيام عمل";
  }
}

function tdSyncAllDeliveryEtas() {
  try {
    const live = tdGetLiveDeliveryEta(), shortEta = tdGetShortEta(), govLbl = document.getElementById("govEtaLabel");
    if (govLbl) {
      const sel = document.getElementById("govSelect"), gov = sel ? sel.value : "", govTxt = gov ? tdGetLiveDeliveryEta(gov) : live;
      govLbl.textContent = govTxt + " 🚚";
    }
    const sp = document.getElementById("trendabDeliveryTrustSpan");
    sp && (sp.textContent = "🚚 " + live);
    const tb = document.getElementById("tdTbDeliveryText");
    tb && (tb.textContent = /^(?:توصيل|شحن)/.test(live) ? live : "توصيل " + live);
    const md = document.getElementById("tdModalDeliveryText");
    md && (md.textContent = /^(?:توصيل|شحن)/.test(shortEta) ? shortEta : "توصيل " + shortEta), 
    "undefined" != typeof StoreConfig && StoreConfig && (StoreConfig.shippingSummary = "التوصيل متوفر لجميع المحافظات السورية (دمشق، ريف دمشق، حلب، حمص، حماة، اللاذقية، طرطوس، إدلب، درعا، السويداء): " + live + " حسب المحافظة وشركة الشحن.");
  } catch (_) {}
}

function tdHexToRgb(hex) {
  try {
    let h = String(hex || "").trim().replace(/^#/, "");
    if (3 === h.length && (h = h.split("").map((c => c + c)).join("")), !/^[0-9a-f]{6}$/i.test(h)) return null;
    const n = parseInt(h, 16);
    return [ n >> 16 & 255, n >> 8 & 255, 255 & n ];
  } catch (_) {
    return null;
  }
}

function tdMixRgb(rgb, target, ratio) {
  return rgb.map(((v, i) => Math.round(v + (target[i] - v) * ratio)));
}

function tdRgbToHex(rgb) {
  return "#" + rgb.map((v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, "0"))).join("");
}

function tdApplyDynamicPalette(cfg) {
  try {
    cfg = cfg || {};
    const root = document.documentElement.style;
    if (!0 === cfg.isDefaultTheme || 0 === cfg.storePaletteVersion) {
      [ "--brand-primary", "--td-primary", "--brand-primary-rgb", "--brand-primary-light", "--brand-primary-darktext", "--brand-primary-dark", "--brand-primary-soft", "--brand-primary-soft-dark", "--brand-primary-border", "--brand-primary-border-dark", "--brand-accent", "--td-brand", "--td-accent", "--brand-accent-rgb", "--brand-accent-soft", "--brand-bg", "--brand-text", "--brand-card", "--brand-support", "--brand-extra", "--trendab-trend", "--trendab-a", "--trendab-b" ].forEach((function(k) {
        root.removeProperty(k);
      }));
      var _dst = document.getElementById("tdDynamicThemeStyle");
      return void (_dst && _dst.remove());
    }
    isLegacyDark = c => !c, pri = isLegacyDark(cfg.primaryColor) ? "#0f766e" : String(cfg.primaryColor).trim(), 
    acc = cfg.accentColor && tdHexToRgb(cfg.accentColor) ? String(cfg.accentColor).trim() : "#0d9488", 
    rgb = tdHexToRgb(pri) || [ 15, 118, 110 ], argb = tdHexToRgb(acc) || [ 217, 119, 6 ], 
    _hslShift = function(c, targetL, minS) {
      var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), h = 0, s = 0, l = (mx + mn) / 2;
      if (mx !== mn) {
        var d = mx - mn;
        s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn), h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4, 
        h /= 6;
      }
      s = s > .08 ? Math.max(s, minS) : s;
      var q = (l = targetL) < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q, f = function(t) {
        return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? p + 6 * (q - p) * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p;
      };
      return [ Math.round(255 * f(h + 1 / 3)), Math.round(255 * f(h)), Math.round(255 * f(h - 1 / 3)) ];
    }, lightRgb = _hslShift(rgb, .4, .76), darkTextRgb = _hslShift(rgb, .64, .74), darkRgb = tdMixRgb(rgb, [ 0, 0, 0 ], .26), 
    root.setProperty("--brand-primary", pri), root.setProperty("--td-primary", pri), 
    root.setProperty("--td-brand", pri), root.setProperty("--brand-primary-rgb", rgb.join(",")), 
    root.setProperty("--brand-primary-light", tdRgbToHex(lightRgb)), root.setProperty("--brand-primary-darktext", tdRgbToHex(darkTextRgb)), 
    root.setProperty("--brand-primary-dark", tdRgbToHex(darkRgb)), root.setProperty("--brand-primary-soft", `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.10)`), 
    root.setProperty("--brand-primary-soft-dark", `rgba(${lightRgb[0]},${lightRgb[1]},${lightRgb[2]},0.16)`), 
    root.setProperty("--brand-primary-border", `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.24)`), 
    root.setProperty("--brand-primary-border-dark", `rgba(${lightRgb[0]},${lightRgb[1]},${lightRgb[2]},0.32)`), 
    root.setProperty("--brand-accent", acc), root.setProperty("--td-accent", acc), root.setProperty("--brand-accent-rgb", argb.join(",")), 
    root.setProperty("--brand-accent-soft", `rgba(${argb[0]},${argb[1]},${argb[2]},0.12)`);
  } catch (_) {}
}

function applyStoreConfig() {
  try {
    state.storeConfig && localStorage.setItem("bushra_cached_cfg_v1", JSON.stringify(state.storeConfig));
  } catch (_) {}
  tdApplyDynamicPalette(state.storeConfig || {});
  const cfg = state.storeConfig || {};
  cfg.primaryColor && document.documentElement.style.setProperty("--brand-primary", cfg.primaryColor), 
  cfg.accentColor && document.documentElement.style.setProperty("--brand-accent", cfg.accentColor), 
  cfg.bgColor && document.documentElement.style.setProperty("--brand-bg", /^#eef7f5$/i.test(String(cfg.bgColor || "").trim()) ? "#F8F9FA" : cfg.bgColor), 
  Object.entries({
    textColor: "--brand-text",
    cardColor: "--brand-card",
    supportColor: "--brand-support",
    extraColor: "--brand-extra",
    trendColor: "--trendab-trend",
    trendAColor: "--trendab-a",
    trendBColor: "--trendab-b"
  }).forEach((([key, cssVar]) => {
    cfg[key] && document.documentElement.style.setProperty(cssVar, cfg[key]);
  })), document.documentElement.style.setProperty("--trendab-trend", "#111111"), cfg.fontFamily && (document.documentElement.style.fontFamily = cfg.fontFamily, 
  document.body.style.fontFamily = cfg.fontFamily);
  const bn = document.getElementById("headerBrandName"), bs = document.getElementById("headerBrandSub");
  cfg.brandName && /bushra|بشرى/i.test(String(cfg.brandName)) && (cfg.brandName = "TrendAB"), 
  bn && (bn.innerHTML = '<span class="trendab-hdr-main" style="color:var(--trendab-trend,#18181B);">Trend</span><span class="trendab-hdr-ab" style="background:linear-gradient(135deg,var(--brand-primary-light,#14B8A6),var(--brand-primary,#0F766E));-webkit-background-clip:text;-webkit-text-fill-color:transparent;color:var(--brand-primary,#0F766E);">AB</span>'), 
  cfg.brandName && /bushra|بشرى/i.test(String(cfg.brandName)) && (cfg.brandName = "TrendAB");
  const _brand = getBrandName();
  document.title = "TrendAB | تريند أَب — عالم من الأناقة";
  const fbn = document.getElementById("footerBrandName");
  fbn && (fbn.textContent = _brand);
  const fbn2 = document.getElementById("footerBrandTitle");
  fbn2 && !/^trendab$/i.test(_brand) && (fbn2.textContent = _brand);
  const fbs = document.getElementById("footerBrandSub");
  if (fbs) {
    const _sub = (cfg.brandSub || "").trim();
    fbs.textContent = !_sub || /^(ال[أا]زياء العصرية|بوتيك الأزياء العصري)$/.test(_sub) ? "عالم من الأناقة" : _sub;
  }
  const fbm = document.getElementById("footerBrandMark");
  fbm && (fbm.textContent = _brand.charAt(0).toUpperCase());
  const ftg = document.getElementById("footerTagline");
  ftg && (ftg.textContent = cfg.footerTagline || "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.");
  const _setTxt = (id, v) => {
    const el = document.getElementById(id);
    el && v && (el.textContent = v);
  }, _mapLegacy = (v, map) => {
    const t = String(v || "").trim();
    return map[t] || t;
  };
  cfg.trust2Sub && (cfg.trust2Sub = _mapLegacy(cfg.trust2Sub, {
    "أحدث صيحات الأناقة": "اختيارات عصرية وأنيقة",
    "أحدث صيحات الأناقه": "اختيارات عصرية وأنيقة"
  }) || "اختيارات عصرية وأنيقة"), cfg.trust3Sub && (cfg.trust3Sub = _mapLegacy(cfg.trust3Sub, {
    "نرد عليك فوراً": "نحن هنا لمساعدتك",
    "نرد عليك فورا": "نحن هنا لمساعدتك"
  }) || "نحن هنا لمساعدتك"), cfg.footerTagline && (cfg.footerTagline = _mapLegacy(cfg.footerTagline, {
    "إطلالات عصرية مختارة لتناسب ذوقك كل يوم.": "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.",
    "إطلالات عصرية مختارة لتناسب ذوقك كل يوم": "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.",
    "أناقتك تبدأ من تريند أَب — اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.": "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.",
    "أناقتك تبدأ من تريند أَب — اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك": "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.",
    "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك": "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.",
    "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك.": "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك."
  })), ftg && (ftg.textContent = cfg.footerTagline || "أناقتك تبدأ من تريند أب - اختيارات عصرية، تفاصيل أنيقة، وأسعار تناسبك."), 
  "تشكيلة الموسم الجديد" === cfg.heroBadge && (cfg.heroBadge = "اكتشف تشكيلة الموسم"), 
  "أناقة يومية بتفاصيل فاخرة" !== cfg.heroTitle && "أناقة بتفاصيل فاخرة" !== cfg.heroTitle || (cfg.heroTitle = "أناقتك تبدأ من تريند أَب"), 
  _setTxt("trust1Title", cfg.trust1Title || "توصيل المحافظات"), _setTxt("trust1Sub", cfg.trust1Sub || "شحن سريع ومضمون"), 
  _setTxt("trust2Title", cfg.trust2Title || "خامات فاخرة وموثوقة"), _setTxt("trust2Sub", cfg.trust2Sub || "اختيارات عصرية وأنيقة"), 
  _setTxt("trust3Title", cfg.trust3Title || "خدمة مباشرة"), _setTxt("trust3Sub", cfg.trust3Sub || "نحن هنا لمساعدتك"), 
  _setTxt("footerCreditLabel", cfg.footerCreditLabel), _setTxt("footerCreditName", cfg.footerCreditName);
  const aih = document.getElementById("aiModalBrandTitle");
  aih && (aih.textContent = "تريند · رفيقك بالتسوق");
  try {
    void 0 !== aiHistory && Array.isArray(aiHistory) && aiHistory[0] && "bot" === aiHistory[0].role && (aiHistory[0].text = "أهلاً بك بمتجر TrendAB! أنا تريند، رفيقك بالتسوق 😊 شو عبالك اليوم؟ اسألني عن أي قطعة، مقاس، أو سعر وبفرجيك أحلى الخيارات!");
  } catch (e) {}
  Array.isArray(state.messages) && state.messages[0] && "m1" === state.messages[0].id && (state.messages[0].text = `أهلاً بك في متجر ${_brand}! يمكنك تصفح التشكيلة أو إرسال استفسارك هنا.`), 
  bs && cfg.brandSub && (bs.textContent = /^(ال[أا]زياء العصرية|بوتيك الأزياء العصري)$/.test(cfg.brandSub.trim()) ? "عالم من الأناقة" : cfg.brandSub);
  const promoBar = document.getElementById("promoBannerBar"), promoTxt = document.getElementById("promoBannerText");
  promoBar && promoTxt && (promoTxt.textContent = cfg.promoText || "", promoBar.classList.toggle("hidden", !cfg.promoEnabled || !cfg.promoText));
  const hb = document.getElementById("heroBadgeText"), ht = document.getElementById("heroTitleText"), hs = document.getElementById("heroSubText"), hi = document.getElementById("heroBannerImg");
  hb && cfg.heroBadge && (hb.textContent = cfg.heroBadge), ht && cfg.heroTitle && (ht.textContent = cfg.heroTitle), 
  hs && cfg.heroSub && (hs.textContent = cfg.heroSub), hi && cfg.heroImage && (hi.src = cfg.heroImage);
}

window.tdGetLiveDeliveryEta = tdGetLiveDeliveryEta, window.tdGetShortEta = tdGetShortEta, 
window.tdSyncAllDeliveryEtas = tdSyncAllDeliveryEtas, document.getElementById("attachProductBtn")?.addEventListener("click", (() => {
  const list = document.getElementById("chatProductPickerList");
  list.innerHTML = state.products.map((p => `\n        <button type="button" data-pick-prod="${window.__esc(p.id)}" class="w-full flex items-center gap-3 p-2.5 rounded-xl border border-stone-200 hover:bg-stone-100 text-right transition">\n          <img loading="lazy" decoding="async" src="${window.__esc(window.__safeUrl(p.image))}" alt="${window.__esc(p.name)}" class="w-12 h-12 rounded-lg object-cover shrink-0 bg-stone-100" />\n          <div class="min-w-0 flex-1">\n            <div class="text-xs font-extrabold text-stone-900 truncate">${window.__esc(p.name)} <span class="text-amber-700">(${window.__esc(getProductCode(p))})</span></div>\n            <div class="text-[11px] text-stone-500">${window.__esc(p.category)} • ${formatUsd(p.priceUsd)} (${formatSyp(p.priceUsd)})</div>\n          </div>\n        </button>\n      `)).join(""), 
  list.querySelectorAll("[data-pick-prod]").forEach((btn => {
    btn.addEventListener("click", (() => {
      const p = state.products.find((x => x.id === btn.dataset.pickProd));
      if (!p) return;
      const prodMsg = {
        id: "m_" + Date.now(),
        sender: chatSenderMode,
        text: `استفسار عن المنتج: ${p.name} (${getProductCode(p)})`,
        productCard: {
          id: p.id,
          name: p.name,
          code: getProductCode(p),
          category: p.category,
          priceUsd: p.priceUsd,
          image: p.image
        },
        time: (new Date).toLocaleTimeString("ar-SY", {
          hour: "2-digit",
          minute: "2-digit"
        })
      };
      state.messages.push(prodMsg), pushMessageToCloud(prodMsg), saveState(), updateBadges(), 
      renderMessages(), chatProductModal.classList.add("hidden"), chatProductModal.classList.remove("flex");
    }));
  })), chatProductModal.classList.remove("hidden"), chatProductModal.classList.add("flex");
})), document.getElementById("closeChatProductModalBtn")?.addEventListener("click", (() => {
  chatProductModal.classList.add("hidden"), chatProductModal.classList.remove("flex");
})), document.getElementById("chatImageInput")?.addEventListener("change", (async e => {
  const file = e.target.files?.[0];
  if (file) {
    try {
      const imgUrl = await compressImageFile(file), imgMsg = {
        id: "m_" + Date.now(),
        sender: chatSenderMode,
        text: "صورة مرفقة",
        image: imgUrl,
        time: (new Date).toLocaleTimeString("ar-SY", {
          hour: "2-digit",
          minute: "2-digit"
        })
      };
      state.messages.push(imgMsg), pushMessageToCloud(imgMsg), saveState(), updateBadges(), 
      renderMessages();
    } catch (err) {
      showToast("تعذر إرفاق الصورة");
    }
    e.target.value = "";
  }
})), document.getElementById("modalShareWaBtn")?.addEventListener("click", (() => {
  const p = selectedModalProduct;
  if (!p) return;
  const fUsd = "function" == typeof getDiscountedUsd ? getDiscountedUsd(p) : p.priceUsd, sz = selectedModalSize || p.sizes && p.sizes[0] || "M";
  let col = "";
  try {
    const actSw = document.querySelector("#modalColors button.theme-primary-bg");
    actSw && (col = (actSw.getAttribute("data-color") || "").trim());
  } catch (_) {}
  col || (col = String(void 0 !== window.selectedModalColor && window.selectedModalColor || selectedModalColor || "").trim());
  const varImg = ("function" == typeof window.tdResolveVariantImage ? window.tdResolveVariantImage(p, col) : p.image) || p.image || "", inqId = "INQ-" + Date.now().toString(36).toUpperCase().slice(-5) + Math.floor(100 + 900 * Math.random()), sizeLabel = col ? `${sz} • ${col}` : sz;
  try {
    const pr = "function" == typeof window.getMyAccountProfile ? window.getMyAccountProfile() : {}, inqItem = {
      id: p.id,
      productId: p.id,
      code: getProductCode(p),
      name: p.name,
      size: sizeLabel,
      color: col,
      priceUsd: fUsd,
      image: varImg && 0 === varImg.indexOf("data:") ? "" : varImg,
      qty: 1
    }, inqObj = {
      id: inqId,
      isInquiry: !0,
      status: "استفسار واتساب 💬",
      customer: (pr.name || "").trim() || "زائر واتساب",
      phone: (pr.phone || "").trim() || "عبر الواتساب",
      address: (pr.address || "").trim() || "استفسار مباشر من صفحة المنتج",
      items: [ inqItem ],
      totalUsd: fUsd,
      notes: "💬 استفسار / طلب مبدئي عبر واتساب من صفحة المنتج",
      createdAt: (new Date).toLocaleTimeString("ar-SY", {
        hour: "2-digit",
        minute: "2-digit"
      }),
      ts: Date.now(),
      date: (new Date).toISOString().slice(0, 10)
    };
    pushOrderToCloud(inqObj);
    const inqList = JSON.parse(localStorage.getItem("trendab_my_inquiries_v1") || "[]").filter((x => x && x.id !== inqId));
    inqList.unshift({
      id: inqId,
      status: inqObj.status,
      date: (new Date).toLocaleDateString("ar-SY"),
      items: [ inqItem ]
    }), localStorage.setItem("trendab_my_inquiries_v1", JSON.stringify(inqList.slice(0, 25)));
  } catch (_) {}
  const colTxt = col ? `\n🎨 اللون: ${col}` : "", imgLine = varImg && /^https?:\/\//i.test(varImg) ? `\n🖼️ صورة القطعة: ${varImg}` : "", caption = `🛍️ طلب / استفسار عبر واتساب — ${"function" == typeof getBrandName ? getBrandName() : "TrendAB"}\n🔖 المرجع: ${inqId}\n📌 القطعة: ${p.name} (${getProductCode(p)})\n💰 السعر: ${tdIsGlobalProd(p) ? formatUsd(fUsd) : `${formatSyp(fUsd)} (${formatUsd(fUsd)})`}\n📏 المقاس: ${sz}${colTxt}${imgLine}`, waNum = normalizeWhatsapp(state.whatsappNumber);
  window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(caption)}`, "_blank", "noopener,noreferrer");
}));

try {
  const _cachedCfg = JSON.parse(localStorage.getItem("bushra_cfg_cache_v1") || "null");
  _cachedCfg && "object" == typeof _cachedCfg && (state.storeConfig = {
    ...state.storeConfig || {},
    ..._cachedCfg
  });
} catch (e) {}

applyStoreConfig();

