import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Check, ChevronLeft, ChevronRight, Minus, MessageCircle, Plus, ShoppingBag, Sparkles } from "lucide-react";
import { getProduct, discountPercent, effectivePrice, getCategory, isOnSale, relatedProducts } from "../lib/catalog";
import { priceText } from "../lib/format";
import { absoluteUrl, breadcrumbSchema, productSchema } from "../lib/seo";
import { productOrderMessage, whatsappLink } from "../lib/whatsapp";
import { useCart } from "../context/CartContext";
import { useSeo } from "../hooks/useSeo";
import type { Product } from "../data/products";
import ProductCard from "../components/ProductCard";
import ShareButtons from "../components/ShareButtons";
import NotFound from "./NotFound";
import { cn } from "../utils/cn";

export default function ProductDetails() {
  const { slug = "" } = useParams();
  const product = getProduct(slug);
  if (!product) return <NotFound />;
  return <ProductView key={product.slug} product={product} />;
}

function OptionGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-bold text-forest-deep">
        {label}: <span className="font-normal text-muted">{value || "اختر"}</span>
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            onClick={() => onChange(o)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition",
              value === o ? "bg-forest text-ivory shadow-sm" : "bg-white text-ink/75 ring-1 ring-forest/15 hover:ring-gold",
            )}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function ProductView({ product: p }: { product: Product }) {
  const { addItem } = useCart();
  const path = `/product/${p.slug}`;
  const cat = getCategory(p.category);
  const price = effectivePrice(p);
  const onSale = isOnSale(p);
  const url = absoluteUrl(path);

  const [activeImg, setActiveImg] = useState(0);
  const [color, setColor] = useState(p.colors?.[0] ?? "");
  const [size, setSize] = useState(p.sizes?.[0] ?? "");
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const [added, setAdded] = useState(false);

  const variant = [color, size].filter(Boolean).join(" – ") || undefined;
  const related = relatedProducts(p, 4);

  useSeo({
    title: `${p.nameAr} | ${cat?.nameAr ?? "ورد"} – Flower Shop الدقي`,
    description: p.shortDescriptionAr,
    path,
    image: p.images[0],
    type: "product",
    jsonLd: [
      productSchema(p, path),
      breadcrumbSchema([
        { name: "الرئيسية", path: "/" },
        { name: "المتجر", path: "/shop" },
        ...(cat ? [{ name: cat.nameAr, path: `/shop?category=${cat.slug}` }] : []),
        { name: p.nameAr, path },
      ]),
    ],
  });

  const waHref = whatsappLink(
    productOrderMessage({
      name: p.nameAr,
      price,
      qty,
      variant,
      note: note.trim() || undefined,
      url,
    }),
  );

  const handleAdd = () => {
    addItem(
      {
        id: p.slug,
        type: "product",
        name: p.nameAr,
        image: p.images[0],
        unitPrice: price,
        variant,
        note: note.trim() || undefined,
        path,
      },
      qty,
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2500);
  };

  const nextImg = (d: number) => setActiveImg((i) => (i + d + p.images.length) % p.images.length);

  return (
    <div className="container-x py-8 md:py-14">
      {/* Breadcrumb */}
      <nav aria-label="مسار التنقل" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-muted">
        <Link to="/" className="hover:text-forest">الرئيسية</Link>
        <ChevronLeft size={12} />
        <Link to="/shop" className="hover:text-forest">المتجر</Link>
        {cat && (
          <>
            <ChevronLeft size={12} />
            <Link to={`/shop?category=${cat.slug}`} className="hover:text-forest">{cat.nameAr}</Link>
          </>
        )}
        <ChevronLeft size={12} />
        <span aria-current="page" className="font-semibold text-forest-deep">{p.nameAr}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-cream shadow-sm">
            <img
              src={p.images[activeImg]}
              alt={`${p.nameAr} – صورة ${activeImg + 1}`}
              width={900}
              height={1125}
              className="h-full w-full object-cover"
            />
            {p.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => nextImg(-1)}
                  aria-label="الصورة السابقة"
                  className="absolute start-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-forest shadow transition hover:bg-ivory"
                >
                  <ChevronRight size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => nextImg(1)}
                  aria-label="الصورة التالية"
                  className="absolute end-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-forest shadow transition hover:bg-ivory"
                >
                  <ChevronLeft size={20} />
                </button>
              </>
            )}
          </div>
          {p.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {p.images.map((src, i) => (
                <button
                  key={src + i}
                  type="button"
                  onClick={() => setActiveImg(i)}
                  aria-label={`عرض الصورة ${i + 1}`}
                  aria-pressed={activeImg === i}
                  className={cn(
                    "aspect-square overflow-hidden rounded-2xl ring-2 transition",
                    activeImg === i ? "ring-gold" : "ring-transparent hover:ring-gold/50",
                  )}
                >
                  <img src={src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2">
            {cat && <span className="eyebrow">{cat.nameAr}</span>}
            {p.bestSeller && (
              <span className="rounded-full bg-gold px-3 py-1 text-[11px] font-bold text-forest-deep">الأكثر مبيعًا</span>
            )}
            {p.isNew && (
              <span className="rounded-full bg-forest px-3 py-1 text-[11px] font-bold text-ivory">جديد</span>
            )}
            {onSale && (
              <span className="rounded-full bg-rose-deep px-3 py-1 text-[11px] font-bold text-white">
                خصم {discountPercent(p)}%
              </span>
            )}
          </div>

          <h1 className="mt-4 text-4xl font-bold leading-tight text-forest-deep md:text-5xl">{p.nameAr}</h1>

          <div className="mt-6 flex items-end gap-4 border-b border-gold/20 pb-6">
            {onSale ? (
              <>
                <p className="text-2xl font-extrabold text-rose-deep">{priceText(p.salePrice)}</p>
                <p className="pb-1 text-base text-muted line-through">{priceText(p.price)}</p>
              </>
            ) : (
              <p className={cn("font-extrabold", price === null ? "text-xl text-forest" : "text-3xl text-forest-deep")}>
                {priceText(price)}
              </p>
            )}
          </div>
          {price === null && (
            <p className="mt-3 text-sm text-muted">
              السعر يحدده المحل حسب التفاصيل والكمية. أرسل طلبك عبر WhatsApp للحصول على عرض السعر.
            </p>
          )}

          <p className="mt-6 text-base leading-8 text-ink/80">{p.descriptionAr}</p>

          {!!(p.colors?.length || p.sizes?.length) && (
            <div className="mt-8 space-y-6">
              {p.colors && p.colors.length > 0 && (
                <OptionGroup label="اللون" options={p.colors} value={color} onChange={setColor} />
              )}
              {p.sizes && p.sizes.length > 0 && (
                <OptionGroup label="الحجم" options={p.sizes} value={size} onChange={setSize} />
              )}
            </div>
          )}

          {p.inStock ? (
            <div className="mt-8 space-y-6">
              <div className="flex items-center gap-5">
                <span className="text-sm font-bold text-forest-deep">الكمية</span>
                <div className="flex items-center rounded-full bg-white ring-1 ring-forest/15">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="تقليل الكمية"
                    className="flex h-11 w-11 items-center justify-center text-forest transition hover:text-gold-deep"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="min-w-10 text-center text-base font-bold tabular-nums" aria-live="polite">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(99, q + 1))}
                    aria-label="زيادة الكمية"
                    className="flex h-11 w-11 items-center justify-center text-forest transition hover:text-gold-deep"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-sm font-bold text-forest-deep">
                  <Sparkles size={16} className="text-gold-deep" />
                  ملاحظات التخصيص
                </span>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={3}
                  maxLength={500}
                  placeholder="مثال: لون الشريط، عبارة على البطاقة، موعد التسليم المفضل…"
                  className="input-luxe resize-none"
                />
              </label>

              <div className="grid gap-3 sm:grid-cols-2">
                <button type="button" onClick={handleAdd} className="btn-primary !py-4">
                  {added ? <Check size={18} /> : <ShoppingBag size={18} />}
                  {added ? "تمت الإضافة إلى السلة" : "إضافة إلى السلة"}
                </button>
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-whatsapp !py-4">
                  <MessageCircle size={18} />
                  اطلب عبر WhatsApp
                </a>
              </div>
              {added && (
                <Link to="/cart" className="inline-block text-sm font-bold text-gold-deep underline-offset-4 hover:underline">
                  عرض سلة المشتريات ←
                </Link>
              )}
            </div>
          ) : (
            <div className="mt-8 space-y-4 rounded-3xl bg-blush/70 p-6">
              <p className="font-bold text-forest-deep">هذا المنتج غير متاح حاليًا.</p>
              <a href={whatsappLink(productOrderMessage({ name: p.nameAr, price, qty: 1, url }))} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <MessageCircle size={18} />
                استفسر عن توفره عبر WhatsApp
              </a>
            </div>
          )}

          <ul className="mt-10 grid gap-3 text-sm text-muted sm:grid-cols-3">
            {["تنسيق يدوي بعناية", "تغليف أنيق", "تواصل مباشر مع المحل"].map((t) => (
              <li key={t} className="flex items-center gap-2 rounded-2xl bg-white/70 px-4 py-3 ring-1 ring-forest/10">
                <Check size={16} className="text-gold-deep" />
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-gold/20 pt-6">
            <ShareButtons url={url} title={p.nameAr} />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20 md:mt-28" aria-labelledby="related-title">
          <div className="mb-10 text-center">
            <p className="eyebrow">قد يعجبك أيضًا</p>
            <h2 id="related-title" className="mt-3 text-3xl font-bold text-forest-deep sm:text-4xl">منتجات مشابهة</h2>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {related.map((r) => (
              <ProductCard key={r.slug} product={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
