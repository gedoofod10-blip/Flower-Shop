import { Link } from "react-router-dom";
import { ArrowLeft, Minus, MessageCircle, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice, priceText } from "../lib/format";
import { cartOrderMessage, whatsappLink } from "../lib/whatsapp";
import { useSeo } from "../hooks/useSeo";
import { cn } from "../utils/cn";

export default function Cart() {
  useSeo({
    title: "سلة المشتريات | Flower Shop",
    description: "راجع منتجات سلة المشتريات واكتب ملاحظاتك، ثم أرسل طلبك مباشرة إلى Flower Shop عبر WhatsApp.",
    path: "/cart",
  });

  const {
    items,
    orderNote,
    subtotal,
    hasUnpriced,
    count,
    setQty,
    removeItem,
    setItemNote,
    setOrderNote,
    clearCart,
  } = useCart();

  if (items.length === 0) {
    return (
      <section className="container-x flex min-h-[65svh] flex-col items-center justify-center py-24 text-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-blush text-forest">
          <ShoppingBag size={34} strokeWidth={1.5} />
        </span>
        <h1 className="mt-6 text-3xl font-bold text-forest-deep sm:text-4xl">سلة المشتريات فارغة</h1>
        <p className="mt-3 max-w-md text-base leading-8 text-muted">
          لم تضف أي منتجات بعد. اكتشف تشكيلتنا من الورد والبوكيهات والباقات.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/shop" className="btn-primary">
            تصفح المتجر
          </Link>
          <Link to="/packages" className="btn-outline">
            استعرض الباقات
          </Link>
        </div>
      </section>
    );
  }

  const waHref = whatsappLink(
    cartOrderMessage(
      items.map((i) => ({
        name: i.name,
        variant: i.variant,
        qty: i.qty,
        unitPrice: i.unitPrice,
        note: i.note,
      })),
      orderNote.trim() || undefined,
    ),
  );

  const handleClear = () => {
    if (window.confirm("هل تريد تفريغ السلة بالكامل؟")) clearCart();
  };

  return (
    <div className="container-x py-10 md:py-16">
      <div className="mb-10 flex flex-col gap-2">
        <p className="eyebrow">Shopping Cart</p>
        <h1 className="text-4xl font-bold text-forest-deep sm:text-5xl">سلة المشتريات</h1>
        <p className="text-sm text-muted">{count} عنصر في السلة</p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        {/* Items */}
        <ul className="space-y-5">
          {items.map((item) => (
            <li key={item.key} className="card-luxe flex flex-col gap-5 p-4 sm:flex-row sm:p-5">
              <Link to={item.path} className="shrink-0 overflow-hidden rounded-2xl bg-cream sm:w-36">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  decoding="async"
                  className="h-44 w-full object-cover sm:h-36 sm:w-36"
                />
              </Link>

              <div className="flex flex-1 flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link to={item.path} className="text-lg font-bold text-forest-deep transition hover:text-gold-deep">
                      {item.name}
                    </Link>
                    {item.variant && <p className="mt-1 text-xs text-muted">الخيار: {item.variant}</p>}
                    {item.type === "package" && <p className="mt-1 text-xs text-gold-deep">باقة</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.key)}
                    aria-label={`حذف ${item.name}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted transition hover:bg-blush hover:text-rose-deep"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center rounded-full bg-cream ring-1 ring-forest/10">
                    <button
                      type="button"
                      onClick={() => setQty(item.key, item.qty - 1)}
                      aria-label="تقليل الكمية"
                      className="flex h-10 w-10 items-center justify-center text-forest transition hover:text-gold-deep"
                    >
                      <Minus size={15} />
                    </button>
                    <span className="min-w-9 text-center text-sm font-bold tabular-nums">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty(item.key, item.qty + 1)}
                      aria-label="زيادة الكمية"
                      className="flex h-10 w-10 items-center justify-center text-forest transition hover:text-gold-deep"
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                  <div className="text-end">
                    <p className="text-xs text-muted">{priceText(item.unitPrice)} للقطعة</p>
                    <p
                      className={cn(
                        "font-extrabold",
                        item.unitPrice === null ? "text-sm text-forest" : "text-lg text-forest-deep",
                      )}
                    >
                      {item.unitPrice === null ? "السعر عند الطلب" : formatPrice(item.unitPrice * item.qty)}
                    </p>
                  </div>
                </div>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold text-forest-deep">ملاحظات على هذا المنتج</span>
                  <textarea
                    value={item.note ?? ""}
                    onChange={(e) => setItemNote(item.key, e.target.value)}
                    rows={2}
                    maxLength={500}
                    placeholder="مثال: لون الشريط أو عبارة البطاقة"
                    className="input-luxe resize-none py-2.5 text-sm"
                  />
                </label>
              </div>
            </li>
          ))}
        </ul>

        {/* Summary */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="card-luxe space-y-6 p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-forest-deep">ملخص الطلب</h2>

            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">عدد القطع</dt>
                <dd className="font-semibold">{count}</dd>
              </div>
              <div className="flex justify-between border-t border-gold/20 pt-4 text-base">
                <dt className="font-bold text-forest-deep">الإجمالي (المسعّر)</dt>
                <dd className="text-xl font-extrabold text-forest-deep">{formatPrice(subtotal)}</dd>
              </div>
            </dl>

            {hasUnpriced && (
              <p className="rounded-2xl bg-sage-light/70 p-4 text-xs leading-6 text-forest-deep">
                بعض المنتجات بسعر عند الطلب، وسيُضاف سعرها بعد التأكيد مع المحل.
              </p>
            )}

            <label className="block space-y-2">
              <span className="text-sm font-bold text-forest-deep">ملاحظات الطلب</span>
              <textarea
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
                rows={3}
                maxLength={800}
                placeholder="موعد التسليم، العنوان، أو أي تفاصيل أخرى"
                className="input-luxe resize-none"
              />
            </label>

            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full !py-4">
              <MessageCircle size={18} />
              إرسال الطلب عبر WhatsApp
            </a>

            <p className="text-center text-xs leading-6 text-muted">
              لا يوجد دفع إلكتروني في الموقع. يتم تأكيد الطلب والسعر النهائي والدفع مع المحل عبر WhatsApp.
            </p>

            <div className="flex items-center justify-between gap-3 border-t border-gold/20 pt-5">
              <Link to="/shop" className="inline-flex items-center gap-1.5 text-sm font-bold text-forest transition hover:text-gold-deep">
                متابعة التسوق
                <ArrowLeft size={16} />
              </Link>
              <button type="button" onClick={handleClear} className="text-sm font-semibold text-muted transition hover:text-rose-deep">
                تفريغ السلة
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
