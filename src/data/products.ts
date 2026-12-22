import { photo } from "../lib/images";

/**
 * ملف المنتجات والأسعار والتصنيفات — المصدر الوحيد للكتالوج.
 * ---------------------------------------------------------
 * - الأسعار هنا توضيحية قابلة للاستبدال. استبدلها بالأسعار الفعلية.
 * - ضع price: null لعرض "السعر عند الطلب".
 * - salePrice: سعر بعد الخصم (اتركه undefined أو null إن لم يوجد خصم).
 * - الصور: استبدل روابط photo(...) بروابط صورك (يمكنك وضع أي رابط مباشر للصورة).
 * - لإضافة منتج جديد: انسخ عنصرًا موجودًا وغيّر البيانات، وslug يجب أن يكون فريدًا.
 */

export type CategoryId =
  | "natural-flowers"
  | "artificial-flowers"
  | "satin-flowers"
  | "flower-bouquets"
  | "flower-boxes"
  | "occasion-flowers"
  | "wedding-flowers"
  | "special-gifts";

export type OccasionId =
  | "birthday"
  | "graduation"
  | "engagement"
  | "wedding"
  | "anniversary"
  | "valentine"
  | "mothers-day"
  | "greetings";

export interface Category {
  id: CategoryId;
  slug: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  image: string;
}

export interface Occasion {
  id: OccasionId;
  slug: string;
  nameAr: string;
  descriptionAr: string;
  image: string;
  emoji: string;
}

export interface Product {
  /** المعرّف في الرابط — يجب أن يكون فريدًا */
  slug: string;
  nameAr: string;
  category: CategoryId;
  occasions: OccasionId[];
  shortDescriptionAr: string;
  descriptionAr: string;
  images: string[];
  /** null = السعر عند الطلب */
  price: number | null;
  /** سعر بعد الخصم (اختياري) */
  salePrice?: number | null;
  colors?: string[];
  sizes?: string[];
  inStock: boolean;
  bestSeller?: boolean;
  isNew?: boolean;
  customizable?: boolean;
  /** تاريخ الإضافة YYYY-MM-DD — يُستخدم للترتيب "الأحدث" */
  addedAt: string;
}

/* ----------------------------- التصنيفات ----------------------------- */
export const categories: Category[] = [
  {
    id: "natural-flowers",
    slug: "natural-flowers",
    nameAr: "الورد الطبيعي",
    nameEn: "Natural Flowers",
    descriptionAr: "ورد طبيعي طازج منتقى بعناية لكل المناسبات.",
    image: photo(15358707, 1000, 1000),
  },
  {
    id: "artificial-flowers",
    slug: "artificial-flowers",
    nameAr: "الورد الصناعي",
    nameEn: "Artificial Flowers",
    descriptionAr: "تنسيقات صناعية أنيقة تدوم طويلًا وتزين أي مكان.",
    image: photo(10671882, 1000, 1000),
  },
  {
    id: "satin-flowers",
    slug: "satin-flowers",
    nameAr: "ورد الستان",
    nameEn: "Satin Flowers",
    descriptionAr: "ورد ستان ناعم بملمس فاخر ولمسة راقية.",
    image: photo(29741224, 1000, 1000),
  },
  {
    id: "flower-bouquets",
    slug: "flower-bouquets",
    nameAr: "بوكيهات الورد",
    nameEn: "Flower Bouquets",
    descriptionAr: "بوكيهات مصممة يدويًا بألوان متناسقة وتغليف راقٍ.",
    image: photo(40492243, 1000, 1000),
  },
  {
    id: "flower-boxes",
    slug: "flower-boxes",
    nameAr: "بوكسات الورد",
    nameEn: "Flower Boxes",
    descriptionAr: "بوكسات ورد أنيقة للهدايا الخاصة والمفاجآت.",
    image: photo(5695716, 1000, 1000),
  },
  {
    id: "occasion-flowers",
    slug: "occasion-flowers",
    nameAr: "ورد المناسبات",
    nameEn: "Occasion Flowers",
    descriptionAr: "تنسيقات تناسب أعياد الميلاد والتخرج والتهنئة.",
    image: photo(38535529, 1000, 1000),
  },
  {
    id: "wedding-flowers",
    slug: "wedding-flowers",
    nameAr: "تنسيقات الزفاف",
    nameEn: "Wedding Flowers",
    descriptionAr: "بوكيهات العروس وتنسيقات القاعات والأقواس بلمسة ملكية.",
    image: photo(34079355, 1000, 1000),
  },
  {
    id: "special-gifts",
    slug: "special-gifts",
    nameAr: "الهدايا",
    nameEn: "Special Gifts",
    descriptionAr: "هدايا مميزة تجمع الورد مع لمسات خاصة.",
    image: photo(41594596, 1000, 1000),
  },
];

/* ----------------------------- المناسبات ----------------------------- */
export const occasions: Occasion[] = [
  {
    id: "birthday",
    slug: "birthday",
    nameAr: "أعياد الميلاد",
    descriptionAr: "ابتسامة تليق بيوم مميز.",
    image: photo(34252755, 900, 1100),
    emoji: "🎂",
  },
  {
    id: "graduation",
    slug: "graduation",
    nameAr: "التخرج",
    descriptionAr: "احتفل بالنجاح بباقة تليق بالإنجاز.",
    image: photo(38535703, 900, 1100),
    emoji: "🎓",
  },
  {
    id: "engagement",
    slug: "engagement",
    nameAr: "الخطوبة",
    descriptionAr: "بداية قصة حب بتنسيقات رقيقة.",
    image: photo(2306272, 900, 1100),
    emoji: "💍",
  },
  {
    id: "wedding",
    slug: "wedding",
    nameAr: "الزفاف",
    descriptionAr: "تنسيقات العروس والقاعات بلمسة ملكية.",
    image: photo(13156145, 900, 1100),
    emoji: "👰",
  },
  {
    id: "anniversary",
    slug: "anniversary",
    nameAr: "ذكرى الزواج",
    descriptionAr: "ورد يحمل ذكريات الحب والسنين.",
    image: photo(16355932, 900, 1100),
    emoji: "🥂",
  },
  {
    id: "valentine",
    slug: "valentine",
    nameAr: "عيد الحب",
    descriptionAr: "أحمر، قلوب، ورد يعبّر عن الحب.",
    image: photo(30497837, 900, 1100),
    emoji: "❤️",
  },
  {
    id: "mothers-day",
    slug: "mothers-day",
    nameAr: "عيد الأم",
    descriptionAr: "أرقّ التنسيقات لأغلى إنسانة.",
    image: photo(7358162, 900, 1100),
    emoji: "🌷",
  },
  {
    id: "greetings",
    slug: "greetings",
    nameAr: "التهنئة والمناسبات الخاصة",
    descriptionAr: "لكل لحظة فرح تستحق الاحتفاء.",
    image: photo(26083404, 900, 1100),
    emoji: "✨",
  },
];

/* ----------------------------- المنتجات ----------------------------- */
export const products: Product[] = [
  // الورد الطبيعي
  {
    slug: "pink-rose-dream",
    nameAr: "باقة الحلم الوردي",
    category: "natural-flowers",
    occasions: ["birthday", "anniversary", "greetings"],
    shortDescriptionAr: "ورد جوري وردي طبيعي مع لمسات من الخضرة الناعمة.",
    descriptionAr:
      "باقة من الورد الجوري الوردي الطبيعي المنتقى بعناية، مع إضافات خضراء ناعمة تمنحها إطلالة رومانسية هادئة. مثالية لعيد الميلاد أو هدية تعبّر عن الامتنان.",
    images: [photo(8305326), photo(36107829), photo(25226151)],
    price: 850,
    salePrice: 750,
    colors: ["وردي باهت", "وردي فاتح"],
    inStock: true,
    bestSeller: true,
    customizable: true,
    addedAt: "2026-01-10",
  },
  {
    slug: "red-velvet-roses",
    nameAr: "ورد أحمر مخملي",
    category: "natural-flowers",
    occasions: ["valentine", "anniversary", "engagement"],
    shortDescriptionAr: "ورد أحمر طبيعي بلون عميق يعبّر عن الحب.",
    descriptionAr:
      "ورد أحمر طبيعي بتدرجات مخملية عميقة، يُقدَّم بتغليف فاخر. اختر الكمية المناسبة لمناسبتك.",
    images: [photo(34420122), photo(13306125), photo(196664)],
    price: 1200,
    colors: ["أحمر"],
    sizes: ["12 وردة", "24 وردة", "50 وردة"],
    inStock: true,
    bestSeller: true,
    customizable: true,
    addedAt: "2026-01-20",
  },
  {
    slug: "dusty-rose-stems",
    nameAr: "ورد دوستي روز طبيعي",
    category: "natural-flowers",
    occasions: ["birthday", "greetings"],
    shortDescriptionAr: "سيقان ورد بلون الدوستي روز الهادئ.",
    descriptionAr:
      "مجموعة من سيقان الورد الطبيعي بلون الدوستي روز، مناسبة للهدايا البسيطة والأنيقة.",
    images: [photo(18915368), photo(5409690)],
    price: 450,
    colors: ["دوستي روز"],
    sizes: ["12 وردة"],
    inStock: true,
    addedAt: "2025-12-05",
  },
  {
    slug: "white-garden-roses",
    nameAr: "ورد جاردن أبيض",
    category: "natural-flowers",
    occasions: ["wedding", "engagement"],
    shortDescriptionAr: "ورد جاردن أبيض ناعم بإطلالة كلاسيكية.",
    descriptionAr:
      "ورد جاردن أبيض طبيعي بأوراق متعددة الطبقات، يناسب باقات الخطوبة والزفاف. السعر عند الطلب حسب الكمية والموسم.",
    images: [photo(1702371), photo(30159419)],
    price: null,
    inStock: true,
    isNew: true,
    customizable: true,
    addedAt: "2026-02-01",
  },

  // الورد الصناعي
  {
    slug: "ivory-silk-arrangement",
    nameAr: "تنسيق الحرير العاجي",
    category: "artificial-flowers",
    occasions: ["greetings", "anniversary"],
    shortDescriptionAr: "تنسيق صناعي بألوان عاجية كريمية راقية.",
    descriptionAr:
      "تنسيق ورد صناعي عالي الجودة بدرجات عاجية وكريمية، يدوم طويلًا ويزين الصالات والمكاتب.",
    images: [photo(39430839), photo(28881428)],
    price: 600,
    salePrice: 520,
    colors: ["عاجي", "كريمي"],
    inStock: true,
    bestSeller: true,
    addedAt: "2025-12-01",
  },
  {
    slug: "blush-artificial-bouquet",
    nameAr: "بوكيه صناعي وردي",
    category: "artificial-flowers",
    occasions: ["birthday", "greetings"],
    shortDescriptionAr: "بوكيه صناعي بدرجات وردية ناعمة.",
    descriptionAr:
      "بوكيه ورد صناعي بدرجات وردية ناعمة، مناسب للهدايا التي لا تذبل ويمكن الاحتفاظ بها طويلًا.",
    images: [photo(10671882), photo(10407656)],
    price: 380,
    colors: ["وردي"],
    inStock: true,
    isNew: true,
    addedAt: "2026-02-15",
  },
  {
    slug: "pastel-vase-arrangement",
    nameAr: "تنسيق الباستيل في فازة",
    category: "artificial-flowers",
    occasions: ["mothers-day", "greetings"],
    shortDescriptionAr: "تنسيق بألوان الباستيل داخل فازة زجاجية.",
    descriptionAr:
      "تنسيق صناعي بألوان الباستيل داخل فازة أنيقة، مناسب لعيد الأم وديكور المنزل.",
    images: [photo(39014290)],
    price: 720,
    colors: ["باستيل"],
    inStock: false,
    addedAt: "2025-11-20",
  },

  // ورد الستان
  {
    slug: "satin-rose-bouquet",
    nameAr: "بوكيه ورد الستان الوردي",
    category: "satin-flowers",
    occasions: ["birthday", "engagement", "wedding"],
    shortDescriptionAr: "ورد ستان بملمس حريري وتغليف أنيق.",
    descriptionAr:
      "بوكيه من ورد الستان الوردي بملمس حريري ناعم، مزيّن بشريط ستان. خيار راقٍ للخطوبة وأعياد الميلاد.",
    images: [photo(2306272), photo(10641810)],
    price: 520,
    colors: ["وردي", "بيج", "أبيض"],
    inStock: true,
    isNew: true,
    customizable: true,
    addedAt: "2026-01-25",
  },
  {
    slug: "satin-orange-roses",
    nameAr: "ورد ستان برتقالي دافئ",
    category: "satin-flowers",
    occasions: ["anniversary", "greetings"],
    shortDescriptionAr: "ورد ستان بدرجات برتقالية دافئة.",
    descriptionAr:
      "ورد ستان بلون برتقالي دافئ وخوخي، مع شريط ستان أنيق. مناسب لهدايا المساء والتهنئة.",
    images: [photo(33572961)],
    price: 480,
    colors: ["برتقالي", "خوخي"],
    inStock: true,
    addedAt: "2025-12-18",
  },
  {
    slug: "satin-ivory-stems",
    nameAr: "سيقان ستان عاجية",
    category: "satin-flowers",
    occasions: ["greetings", "anniversary"],
    shortDescriptionAr: "سيقان ستان عاجية بإطلالة كلاسيكية.",
    descriptionAr:
      "سيقان ورد ستان عاجية أنيقة، متاحة بساق واحدة أو مجموعة من ثلاث سيقان.",
    images: [photo(29741224)],
    price: 180,
    colors: ["عاجي"],
    sizes: ["ساق واحدة", "3 سيقان"],
    inStock: true,
    addedAt: "2025-11-30",
  },

  // بوكيهات الورد
  {
    slug: "dokki-garden-bouquet",
    nameAr: "بوكيه حديقة الدقي",
    category: "flower-bouquets",
    occasions: ["birthday", "greetings", "mothers-day"],
    shortDescriptionAr: "بوكيه ورد مشكل بألوان الحديقة الطبيعية.",
    descriptionAr:
      "بوكيه مشكل من الورد الطبيعي بألوان متناسقة مستوحاة من حدائق الدقي، مغلّف بورق فاخر.",
    images: [photo(40492325), photo(40492243)],
    price: 950,
    salePrice: 850,
    colors: ["ألوان مشكلة", "وردي وأبيض"],
    inStock: true,
    bestSeller: true,
    customizable: true,
    addedAt: "2026-01-05",
  },
  {
    slug: "sage-blush-hand-tied",
    nameAr: "بوكيه الميرمية الوردية",
    category: "flower-bouquets",
    occasions: ["greetings", "anniversary"],
    shortDescriptionAr: "بوكيه يجمع الورد الوردي مع الأخضر الميرمية.",
    descriptionAr:
      "بوكيه مربوط يدويًا يجمع الورد الوردي مع أوراق الميرمية الخضراء، بإطلالة عصرية وهادئة.",
    images: [photo(31359533), photo(26083404)],
    price: 1100,
    colors: ["وردي", "أخضر ميرمية"],
    inStock: true,
    isNew: true,
    customizable: true,
    addedAt: "2026-02-20",
  },
  {
    slug: "green-paper-bouquet",
    nameAr: "بوكيه الورق الأخضر",
    category: "flower-bouquets",
    occasions: ["birthday", "greetings"],
    shortDescriptionAr: "ورد ودالية مغلّف بورق أخضر أنيق.",
    descriptionAr:
      "بوكيه يجمع الورد والدالية داخل ورق أخضر أنيق. السعر عند الطلب حسب الأنواع المتاحة وقت الطلب.",
    images: [photo(33791873)],
    price: null,
    inStock: true,
    addedAt: "2025-12-15",
  },

  // بوكسات الورد
  {
    slug: "forest-rose-box",
    nameAr: "بوكس الورد الغابي",
    category: "flower-boxes",
    occasions: ["anniversary", "birthday", "greetings"],
    shortDescriptionAr: "بوكس ورد بدرجات الأخضر الغابي الفاخرة.",
    descriptionAr:
      "بوكس ورد فاخر مزين بدرجات الأخضر الغابي والذهبي، يصلح كهدية مميزة لأي مناسبة.",
    images: [photo(18057437), photo(30828526)],
    price: 1350,
    colors: ["أخضر غابي", "وردي"],
    inStock: true,
    bestSeller: true,
    customizable: true,
    addedAt: "2026-01-18",
  },
  {
    slug: "luxury-red-heart-box",
    nameAr: "بوكس القلب الأحمر الفاخر",
    category: "flower-boxes",
    occasions: ["valentine", "anniversary"],
    shortDescriptionAr: "بوكس على شكل قلب بالورد الأحمر.",
    descriptionAr:
      "بوكس ورد أحمر على شكل قلب، مثالي لعيد الحب وذكرى الزواج. يمكن إضافة بطاقة تهنئة بكتابة خاصة.",
    images: [photo(41594596), photo(18294717)],
    price: 1500,
    salePrice: 1300,
    colors: ["أحمر"],
    inStock: true,
    isNew: true,
    customizable: true,
    addedAt: "2026-02-10",
  },
  {
    slug: "rose-box-trio",
    nameAr: "بوكس ورد مشكل صغير",
    category: "flower-boxes",
    occasions: ["birthday", "mothers-day"],
    shortDescriptionAr: "بوكس صغير أنيق بالورد المشكل.",
    descriptionAr:
      "بوكس صغير يحتوي على ورد مشكل بألوان متناسقة، مناسب للهدايا الرقيقة.",
    images: [photo(5695716)],
    price: 650,
    inStock: true,
    addedAt: "2025-11-05",
  },

  // ورد المناسبات
  {
    slug: "birthday-sunshine-bouquet",
    nameAr: "باقة عيد ميلاد مشرقة",
    category: "occasion-flowers",
    occasions: ["birthday"],
    shortDescriptionAr: "باقة ألوان مبهجة لعيد ميلاد مميز.",
    descriptionAr:
      "باقة ألوان مبهجة تناسب أعياد الميلاد، تجمع ورد وزهور موسمية بتغليف ملوّن أنيق.",
    images: [photo(32091259), photo(31922991)],
    price: 700,
    colors: ["ألوان مبهجة"],
    inStock: true,
    bestSeller: true,
    customizable: true,
    addedAt: "2026-01-12",
  },
  {
    slug: "graduation-celebration-bouquet",
    nameAr: "باقة التخرج",
    category: "occasion-flowers",
    occasions: ["graduation"],
    shortDescriptionAr: "باقة احتفالية تليق بلحظة النجاح.",
    descriptionAr:
      "باقة احتفالية بألوان مميزة للاحتفال بالتخرج. السعر عند الطلب حسب الحجم والتنسيق المطلوب.",
    images: [photo(35817941), photo(38535529)],
    price: null,
    inStock: true,
    isNew: true,
    customizable: true,
    addedAt: "2026-02-05",
  },
  {
    slug: "mothers-day-tulips",
    nameAr: "توليب عيد الأم الوردي",
    category: "occasion-flowers",
    occasions: ["mothers-day"],
    shortDescriptionAr: "توليب وردي ناعم بتغليف راقٍ لعيد الأم.",
    descriptionAr:
      "باقة توليب وردي ناعم بتغليف فاخر، مناسبة لعيد الأم أو أي مناسبة تستحق الاحتفاء بالحب.",
    images: [photo(31922991), photo(32178974)],
    price: 800,
    colors: ["وردي"],
    inStock: true,
    addedAt: "2026-03-01",
  },

  // تنسيقات الزفاف
  {
    slug: "bridal-ivory-bouquet",
    nameAr: "بوكيه العروس العاجي",
    category: "wedding-flowers",
    occasions: ["wedding", "engagement"],
    shortDescriptionAr: "بوكيه عروس بالورد العاجي والستان.",
    descriptionAr:
      "بوكيه عروس بتصميم رومانسي من الورد العاجي مع لمسات من الستان. يُصمَّم حسب فستان العروس وتفضيلاتها. السعر عند الطلب.",
    images: [photo(16625637), photo(5060099)],
    price: null,
    colors: ["عاجي", "أبيض"],
    inStock: true,
    customizable: true,
    addedAt: "2026-01-02",
  },
  {
    slug: "wedding-table-centerpiece",
    nameAr: "تنسيق طاولة الزفاف",
    category: "wedding-flowers",
    occasions: ["wedding"],
    shortDescriptionAr: "تنسيق مركزي لطاولات الاستقبال.",
    descriptionAr:
      "تنسيق مركزي لطاولات الزفاف بألوان متناسقة مع ديكور القاعة. السعر عند الطلب بعد معاينة الألوان والمساحة.",
    images: [photo(34389342), photo(12584803)],
    price: null,
    inStock: true,
    customizable: true,
    addedAt: "2025-12-22",
  },
  {
    slug: "pink-floral-arch",
    nameAr: "قوس ورد الزفاف الوردي",
    category: "wedding-flowers",
    occasions: ["wedding", "engagement"],
    shortDescriptionAr: "قوس ورد بألوان وردية للحفلات والخطوبة.",
    descriptionAr:
      "قوس ورد مزيّن بألوان وردية وستائر ناعمة، يُنفَّذ حسب مساحة المكان. السعر عند الطلب.",
    images: [photo(39725720), photo(41628614)],
    price: null,
    inStock: true,
    customizable: true,
    addedAt: "2026-01-28",
  },

  // الهدايا
  {
    slug: "gift-roses-chocolate",
    nameAr: "هدية الورد والشيكولاتة",
    category: "special-gifts",
    occasions: ["valentine", "birthday", "greetings"],
    shortDescriptionAr: "ورد طبيعي مع علبة شيكولاتة فاخرة.",
    descriptionAr:
      "هدية تجمع الورد الطبيعي مع علبة شيكولاتة، مغلّفة بعناية لتصل بأناقة.",
    images: [photo(5695705), photo(20395224)],
    price: 1600,
    inStock: true,
    bestSeller: true,
    customizable: true,
    addedAt: "2026-02-12",
  },
  {
    slug: "heart-card-gift",
    nameAr: "هدية القلب والبطاقة",
    category: "special-gifts",
    occasions: ["valentine", "anniversary"],
    shortDescriptionAr: "تنسيق ورد بقلوب وبطاقة تهنئة خاصة.",
    descriptionAr:
      "تنسيق ورد أحمر مع زينة قلوب وبطاقة تهنئة تكتب فيها رسالتك الخاصة.",
    images: [photo(30497837)],
    price: 900,
    salePrice: 820,
    inStock: true,
    addedAt: "2025-12-28",
  },
];
