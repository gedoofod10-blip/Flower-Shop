/**
 * إعدادات المتجر وبيانات التواصل
 * ---------------------------------
 * عدّل هذا الملف فقط لتغيير أرقام التواصل والعنوان وروابط السوشيال ميديا.
 * لا تحتاج إلى تعديل أي مكوّن في الموقع.
 */
export const store = {
  name: "Flower Shop",
  taglineAr: "Flower Shop – Wedding Planner",
  descriptionAr:
    "محل ورد فاخر في الدقي، الجيزة. بوكيهات ورد طبيعي وصناعي وستان، بوكسات ورد، باقات مناسبات وتنسيقات زفاف.",

  /**
   * رقم WhatsApp بالصيغة الدولية بدون علامة + أو مسافات أو شرطات.
   * مثال لمصر: 201012345678
   * ⚠️ استبدل الرقم التالي بالرقم الصحيح قبل النشر.
   */
  whatsappNumber: "201000000000",

  /** رقم الهاتف للعرض وللاتصال المباشر (tel:) */
  phoneDisplay: "+20 100 000 0000",
  phoneTel: "+201000000000",

  /** ساعات العمل — اتركها فارغة لإخفائها من الموقع */
  workingHoursAr: "",

  address: {
    full: "25 شارع التحرير، أمام كلية التربية النوعية، الدقي، الجيزة، مصر",
    streetAr: "25 شارع التحرير",
    landmarkAr: "أمام كلية التربية النوعية",
    districtAr: "الدقي",
    cityAr: "الجيزة",
    countryAr: "مصر",
    postalCountryCode: "EG",
  },

  /** إحداثيات Google Maps */
  coordinates: {
    lat: 30.0361023,
    lng: 31.202593,
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=30.0361023,31.202593",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=30.0361023,31.202593",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=30.0361023,31.202593&z=17&output=embed",

  /** العملة */
  currency: {
    code: "EGP",
    labelAr: "ج.م",
  },

  /**
   * روابط السوشيال ميديا — أضف الرابط عند توفره، واتركه فارغًا لإخفائه.
   */
  social: {
    facebook: "",
    instagram: "",
    tiktok: "",
  },

  /**
   * الرابط النهائي للموقع (مثال: https://flowershop.example).
   * اتركه فارغًا ليُستخدم الرابط الحالي تلقائيًا.
   */
  siteUrl: "",

  seo: {
    defaultTitle:
      "Flower Shop – محل ورد في الدقي | بوكيهات ورد طبيعي وصناعي وستان",
    defaultDescription:
      "Flower Shop محل ورد في الدقي، الجيزة. اكتشف بوكيهات ورد طبيعي، ورد صناعي وستان، بوكسات ورد، باقات مناسبات وتنسيقات زفاف. اطلب مباشرة عبر WhatsApp.",
    ogImage:
      "https://images.pexels.com/photos/36107829/pexels-photo-36107829.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop",
  },
};

export type StoreConfig = typeof store;
