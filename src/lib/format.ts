import { store } from "../data/store";

/** تنسيق السعر بالجنيه المصري — مثال: 1,200 ج.م */
export function formatPrice(value: number): string {
  return `${value.toLocaleString("en-US")} ${store.currency.labelAr}`;
}

/** نص السعر أو "السعر عند الطلب" عند عدم توفر قيمة مؤكدة */
export function priceText(value: number | null | undefined): string {
  return typeof value === "number" ? formatPrice(value) : "السعر عند الطلب";
}
