/**
 * آراء العملاء
 * ---------------------------------
 * هذه المصفوفة فارغة عمدًا حتى لا تُنشر تقييمات مختلقة.
 * عند توفر آراء حقيقية (بموافقة أصحابها) أضفها هنا بنفس الشكل:
 *
 * { name: "اسم العميل", city: "الدقي", rating: 5, text: "نص الرأي", date: "2026-02-01" }
 */

export interface Review {
  name: string;
  city?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  date: string;
}

export const reviews: Review[] = [];
