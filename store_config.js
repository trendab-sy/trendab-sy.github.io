// store_config.js - إعدادات موحدة للزبائن والإدارة والمساعد الذكي
const StoreConfig = {
  storeName: "TrendAB",
  currencyPrimary: "ل.س",
  currencySecondary: "$",
  paymentMethod: "السعر نهائي شامل. العالمي يُدفع كاملاً بالدولار عند الطلب الفوري أو بعد التواصل واتساب؛ والمحلي يُرتَّب واتساب كاملاً أو نصفاً أو عربوناً. أجور شركة الشحن المحلي تُدفع لها بالليرة عند الاستلام.",
  firebaseApiKey: "",
  get shippingSummary() { try { if (typeof window !== "undefined" && typeof window.tdGetLiveDeliveryEta === "function") return "التوصيل بين المحافظات (دمشق، ريف دمشق، حلب، حمص، حماة، اللاذقية، طرطوس، إدلب، درعا، السويداء): " + window.tdGetLiveDeliveryEta() + " حسب المحافظة وشركة الشحن."; } catch (_) {} return "التوصيل المحلي بين المحافظات (دمشق، ريف دمشق، حلب، حمص، حماة، اللاذقية، طرطوس، إدلب، درعا، السويداء) حسب المحافظة وشركة الشحن؛ والمنتج العالمي يصل بالطلب من الخارج ويحتاج وقتاً أطول."; },
  governorates: ["دمشق", "ريف دمشق", "حلب", "حمص", "حماة", "اللاذقية", "طرطوس", "إدلب", "درعا", "السويداء"],
  sizeChartAdults: [
    { size: "S", minScore: 0, maxScore: 71.9 },
    { size: "M", minScore: 72, maxScore: 91.9 },
    { size: "L", minScore: 92, maxScore: 103.9 },
    { size: "XL", minScore: 104, maxScore: 115.9 },
    { size: "XXL", minScore: 116, maxScore: 999 }
  ],
  sizeChartKids: [
    { size: "2Y", maxAge: 2, maxHeight: 92, maxWeight: 13 },
    { size: "4Y", maxAge: 4, maxHeight: 104, maxWeight: 18 },
    { size: "6Y", maxAge: 6, maxHeight: 116, maxWeight: 22 },
    { size: "8Y", maxAge: 8, maxHeight: 128, maxWeight: 27 },
    { size: "10Y", maxAge: 10, maxHeight: 140, maxWeight: 34 },
    { size: "12Y", maxAge: 12, maxHeight: 152, maxWeight: 42 },
    { size: "14Y", maxAge: 14, maxHeight: 164, maxWeight: 51 }
  ]
};
window.STORE_CONFIG = Object.assign(window.STORE_CONFIG || {}, { enableAccounts: true });
