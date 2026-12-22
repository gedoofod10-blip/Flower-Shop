import { store } from "../data/store";
import { formatPrice } from "./format";

/** رابط WhatsApp Click to Chat مع ترميز صحيح للرسالة */
export function whatsappLink(message?: string): string {
  const number = store.whatsappNumber.replace(/\D/g, "");
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function generalMessage(): string {
  return `مرحبًا ${store.name} 🌸\nأرغب في الاستفسار عن منتجاتكم.`;
}

export function productOrderMessage(input: {
  name: string;
  price: number | null;
  qty: number;
  variant?: string;
  note?: string;
  url?: string;
}): string {
  const lines: string[] = [
    `مرحبًا ${store.name} 🌸`,
    `أرغب في طلب المنتج التالي:`,
    ``,
    `• المنتج: ${input.name}`,
  ];
  if (input.variant) lines.push(`• الخيار: ${input.variant}`);
  lines.push(`• الكمية: ${input.qty}`);
  if (input.price !== null) {
    lines.push(`• السعر: ${formatPrice(input.price)} للقطعة`);
    lines.push(`• الإجمالي التقريبي: ${formatPrice(input.price * input.qty)}`);
  } else {
    lines.push(`• السعر: يرجى التأكيد (سعر عند الطلب)`);
  }
  if (input.note) lines.push(`• ملاحظات التخصيص: ${input.note}`);
  if (input.url) lines.push(`• رابط المنتج: ${input.url}`);
  lines.push(``, `شكرًا لكم 🙏`);
  return lines.join("\n");
}

export interface CartLine {
  name: string;
  variant?: string;
  qty: number;
  unitPrice: number | null;
  note?: string;
}

export function cartOrderMessage(lines: CartLine[], orderNote?: string): string {
  const priced = lines.filter((l) => l.unitPrice !== null);
  const unpriced = lines.filter((l) => l.unitPrice === null);
  const total = priced.reduce((sum, l) => sum + (l.unitPrice ?? 0) * l.qty, 0);

  const out: string[] = [
    `مرحبًا ${store.name} 🌸`,
    `أود تأكيد الطلب التالي:`,
    ``,
  ];

  lines.forEach((l, i) => {
    out.push(`${i + 1}) ${l.name}`);
    if (l.variant) out.push(`   • الخيار: ${l.variant}`);
    out.push(`   • الكمية: ${l.qty}`);
    if (l.unitPrice !== null) {
      out.push(
        `   • السعر: ${formatPrice(l.unitPrice)} × ${l.qty} = ${formatPrice(l.unitPrice * l.qty)}`,
      );
    } else {
      out.push(`   • السعر: عند الطلب (يرجى التأكيد)`);
    }
    if (l.note) out.push(`   • ملاحظات: ${l.note}`);
    out.push(``);
  });

  out.push(`━━━━━━━━━━━━━━`);
  out.push(`إجمالي الطلب (المنتجات المسعّرة): ${formatPrice(total)}`);
  if (unpriced.length > 0) {
    out.push(`⚠️ يوجد ${unpriced.length} عنصر بسعر عند الطلب، يرجى تأكيد سعره.`);
  }
  if (orderNote) out.push(``, `ملاحظات الطلب: ${orderNote}`);
  out.push(``, `شكرًا لكم 🙏`);
  return out.join("\n");
}

export interface CustomOrderFields {
  name?: string;
  occasion: string;
  flowerType: string;
  color: string;
  budget: string;
  description: string;
  phone: string;
}

export function customOrderMessage(f: CustomOrderFields): string {
  return [
    `مرحبًا ${store.name} 🌸`,
    `أرغب في طلب تصميم بوكيه خاص (Custom Flower Order):`,
    ``,
    `• الاسم: ${f.name || "—"}`,
    `• نوع المناسبة: ${f.occasion}`,
    `• نوع الورد: ${f.flowerType}`,
    `• اللون المفضل: ${f.color || "—"}`,
    `• الميزانية التقريبية: ${f.budget}`,
    `• وصف الطلب: ${f.description}`,
    `• رقم التواصل: ${f.phone}`,
    ``,
    `شكرًا لكم 🙏`,
  ].join("\n");
}

export function contactMessage(name: string, message: string): string {
  return [
    `مرحبًا ${store.name} 🌸`,
    name ? `الاسم: ${name}` : "",
    `رسالتي: ${message}`,
  ]
    .filter(Boolean)
    .join("\n");
}
