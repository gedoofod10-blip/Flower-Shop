import {
  categories,
  occasions,
  products,
  type CategoryId,
  type OccasionId,
  type Product,
} from "../data/products";

export type PriceRangeId =
  | "all"
  | "under-500"
  | "500-1000"
  | "1000-1500"
  | "over-1500"
  | "on-request";

export const PRICE_RANGES: { id: PriceRangeId; label: string }[] = [
  { id: "all", label: "كل الأسعار" },
  { id: "under-500", label: "أقل من 500 ج.م" },
  { id: "500-1000", label: "من 500 إلى 1000 ج.م" },
  { id: "1000-1500", label: "من 1000 إلى 1500 ج.م" },
  { id: "over-1500", label: "أكثر من 1500 ج.م" },
  { id: "on-request", label: "السعر عند الطلب" },
];

export type SortId = "featured" | "newest" | "price-asc" | "price-desc";

export const SORT_OPTIONS: { id: SortId; label: string }[] = [
  { id: "featured", label: "الأكثر طلبًا" },
  { id: "newest", label: "الأحدث" },
  { id: "price-asc", label: "السعر: من الأقل للأعلى" },
  { id: "price-desc", label: "السعر: من الأعلى للأقل" },
];

export function getCategory(id: string) {
  return categories.find((c) => c.id === id || c.slug === id);
}

export function getOccasion(id: string) {
  return occasions.find((o) => o.id === id || o.slug === id);
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** السعر الفعلي للمنتج بعد الخصم (null = السعر عند الطلب) */
export function effectivePrice(p: Product): number | null {
  if (typeof p.salePrice === "number") return p.salePrice;
  return p.price;
}

export function isOnSale(p: Product): boolean {
  return (
    typeof p.price === "number" &&
    typeof p.salePrice === "number" &&
    p.salePrice < p.price
  );
}

export function discountPercent(p: Product): number {
  if (!isOnSale(p) || !p.price || p.salePrice == null) return 0;
  return Math.round(((p.price - p.salePrice) / p.price) * 100);
}

export function matchesPriceRange(p: Product, range: PriceRangeId): boolean {
  const price = effectivePrice(p);
  switch (range) {
    case "all":
      return true;
    case "on-request":
      return price === null;
    case "under-500":
      return price !== null && price < 500;
    case "500-1000":
      return price !== null && price >= 500 && price <= 1000;
    case "1000-1500":
      return price !== null && price > 1000 && price <= 1500;
    case "over-1500":
      return price !== null && price > 1500;
    default:
      return true;
  }
}

export interface ProductQuery {
  q?: string;
  category?: string;
  occasion?: string;
  price?: PriceRangeId;
  sort?: SortId;
  onlyInStock?: boolean;
}

/** بحث وتصفية وترتيب المنتجات — كل شيء محلي من ملفات البيانات */
export function queryProducts(query: ProductQuery): Product[] {
  const q = (query.q ?? "").trim().toLowerCase();
  const list = products.filter((p) => {
    if (query.onlyInStock && !p.inStock) return false;
    if (query.category && query.category !== "all" && p.category !== query.category)
      return false;
    if (query.occasion && query.occasion !== "all" && !p.occasions.includes(query.occasion as OccasionId))
      return false;
    if (query.price && !matchesPriceRange(p, query.price)) return false;
    if (q) {
      const hay = `${p.nameAr} ${p.shortDescriptionAr} ${p.descriptionAr} ${p.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const sorted = [...list];
  switch (query.sort) {
    case "newest":
      sorted.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
      break;
    case "price-asc":
      sorted.sort((a, b) => {
        const pa = effectivePrice(a);
        const pb = effectivePrice(b);
        if (pa === null && pb === null) return 0;
        if (pa === null) return 1;
        if (pb === null) return -1;
        return pa - pb;
      });
      break;
    case "price-desc":
      sorted.sort((a, b) => {
        const pa = effectivePrice(a);
        const pb = effectivePrice(b);
        if (pa === null && pb === null) return 0;
        if (pa === null) return 1;
        if (pb === null) return -1;
        return pb - pa;
      });
      break;
    default:
      sorted.sort((a, b) => Number(!!b.bestSeller) - Number(!!a.bestSeller));
  }
  return sorted;
}

export function productsInCategory(id: CategoryId): Product[] {
  return products.filter((p) => p.category === id);
}

export function productsForOccasion(id: OccasionId): Product[] {
  return products.filter((p) => p.occasions.includes(id));
}

export function relatedProducts(p: Product, limit = 4): Product[] {
  const sameCat = products.filter((x) => x.slug !== p.slug && x.category === p.category);
  const sameOcc = products.filter(
    (x) =>
      x.slug !== p.slug &&
      x.category !== p.category &&
      x.occasions.some((o) => p.occasions.includes(o)),
  );
  return [...sameCat, ...sameOcc].slice(0, limit);
}
