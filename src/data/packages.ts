import { photo } from "../lib/images";

/**
 * بيانات الباقات — عدّل الأسعار والمحتويات من هنا.
 * price: null = السعر عند الطلب
 * contents: محتويات الباقة (اتركها فارغة إن لم تكن معروفة)
 * الأسعار توضيحية وقابلة للاستبدال.
 */

export interface Package {
  slug: string;
  nameAr: string;
  nameEn: string;
  taglineAr: string;
  descriptionAr: string;
  image: string;
  contents: string[];
  price: number | null;
  featured?: boolean;
}

export const packages: Package[] = [
  {
    slug: "small-bouquet",
    nameAr: "باقة صغيرة",
    nameEn: "Small Bouquet",
    taglineAr: "لمسة رقيقة لكل يوم",
    descriptionAr:
      "باقة صغيرة أنيقة مناسبة للهدايا البسيطة والمفاجآت اليومية.",
    image: photo(26083404, 900, 1125),
    contents: ["12 وردة طبيعية", "ورق تغليف فاخر", "شريط ستان"],
    price: 450,
  },
  {
    slug: "medium-bouquet",
    nameAr: "باقة متوسطة",
    nameEn: "Medium Bouquet",
    taglineAr: "حضور أنيق واحتفالي",
    descriptionAr:
      "باقة متوسطة بتنسيق متوازن، مثالية لأعياد الميلاد والتهنئة.",
    image: photo(32091259, 900, 1125),
    contents: ["24 وردة طبيعية", "ورد مشكل موسمي", "تغليف فاخر"],
    price: 800,
    featured: true,
  },
  {
    slug: "large-bouquet",
    nameAr: "باقة كبيرة",
    nameEn: "Large Bouquet",
    taglineAr: "بحجم يليق بالمناسبات",
    descriptionAr:
      "باقة كبيرة تملأ المكان بالألوان، مناسبة للاحتفالات والمفاجآت الكبيرة.",
    image: photo(17243726, 900, 1125),
    contents: ["36 وردة طبيعية", "خضرة مختارة", "تغليف ملكي"],
    price: 1200,
    featured: true,
  },
  {
    slug: "premium-bouquet",
    nameAr: "باقة بريميوم",
    nameEn: "Premium Bouquet",
    taglineAr: "أرقى ما لدينا من التنسيق",
    descriptionAr:
      "تنسيق فاخر بورد مختار وإضافات راقية، يُصمَّم حسب ذوقك. السعر عند الطلب.",
    image: photo(31046029, 900, 1125),
    contents: [],
    price: null,
    featured: true,
  },
  {
    slug: "luxury-flower-box",
    nameAr: "بوكس الورد الفاخر",
    nameEn: "Luxury Flower Box",
    taglineAr: "هدية تُفتح بابتسامة",
    descriptionAr:
      "بوكس ورد فاخر يضم ورد طبيعي وتفاصيل ذهبية، مثالي كهدية مميزة.",
    image: photo(18057437, 900, 1125),
    contents: ["ورد طبيعي داخل بوكس فاخر", "لمسات ذهبية", "بطاقة تهنئة"],
    price: 1500,
    featured: true,
  },
  {
    slug: "special-occasion-package",
    nameAr: "باقة المناسبات الخاصة",
    nameEn: "Special Occasion Package",
    taglineAr: "لكل لحظة تستحق الاحتفال",
    descriptionAr:
      "باقة مخصصة لمناسبتك الخاصة، من خطوبة أو ذكرى أو تكريم. السعر عند الطلب حسب التفاصيل.",
    image: photo(16355932, 900, 1125),
    contents: [],
    price: null,
  },
  {
    slug: "custom-flower-package",
    nameAr: "باقة التصميم الخاص",
    nameEn: "Custom Flower Package",
    taglineAr: "صمّمها كما تحلم",
    descriptionAr:
      "صمّم باقتك بالكامل: نوع الورد، الألوان، الحجم والتغليف. نتواصل معك عبر WhatsApp لتأكيد السعر.",
    image: photo(34710240, 900, 1125),
    contents: [],
    price: null,
  },
];
