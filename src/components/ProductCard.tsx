import { useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, ShoppingBag, Check } from "lucide-react";
import type { Product } from "../data/products";
import { useCart } from "../context/CartContext";
import { discountPercent, effectivePrice, getCategory, isOnSale } from "../lib/catalog";
import { priceText } from "../lib/format";
import { absoluteUrl } from "../lib/seo";
import { productOrderMessage, whatsappLink } from "../lib/whatsapp";
import { cn } from "../utils/cn";

interface Props {
  product: Product;
}

/** بطاقة المنتج: صورة، تصنيف، سعر، خصم، وأزرار التفاصيل والطلب */
export default function ProductCard({ product: p }: Props) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const price = effectivePrice(p);
  const onSale = isOnSale(p);
  const cat = getCategory(p.category);
  const path = `/product/${p.slug}`;
  const image = p.images[0];
  const waHref = whatsappLink(
    productOrderMessage({ name: p.nameAr, price, qty: 1, url: absoluteUrl(path) }),
  );

  const handleAdd = () => {
    addItem({
      id: p.slug,
      type: "product",
      name: p.nameAr,
      image,
      unitPrice: price,
      path,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  return (
    <article className="group card-luxe flex flex-col">
      <Link to={path} className="relative block aspect-[4/5] overflow-hidden bg-cream">
        <img
          src={image}
          alt={p.nameAr}
          loading="lazy"
          decoding="async"
          width={900}
          height={1125}
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute start-3 top-3 flex flex-col items-start gap-2">
          {p.bestSeller && (
            <span className="rounded-full bg-gold px-3 py-1 text-[11px] font-bold text-forest-deep shadow-sm">
              الأكثر مبيعًا
            </span>
          )}
          {p.isNew && (
            <span className="rounded-full bg-forest px-3 py-1 text-[11px] font-bold text-ivory shadow-sm">
              جديد
            </span>
          )}
          {onSale && (
            <span className="rounded-full bg-rose-deep px-3 py-1 text-[11px] font-bold text-white shadow-sm">
              خصم {discountPercent(p)}%
            </span>
          )}
        </div>
        {!p.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-ivory/60 backdrop-blur-[2px]">
            <span className="rounded-full bg-forest-deep px-4 py-2 text-xs font-bold text-ivory">غير متاح مؤقتًا</span>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
        {cat && <p className="text-[11px] font-bold tracking-wide text-gold-deep">{cat.nameAr}</p>}
        <h3 className="text-lg font-bold leading-snug text-forest-deep sm:text-xl">
          <Link to={path} className="transition hover:text-gold-deep">
            {p.nameAr}
          </Link>
        </h3>
        <p className="line-clamp-2 text-sm leading-6 text-muted">{p.shortDescriptionAr}</p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          {onSale ? (
            <div>
              <p className="text-xs text-muted line-through">{priceText(p.price)}</p>
              <p className="text-xl font-extrabold text-rose-deep">{priceText(p.salePrice)}</p>
            </div>
          ) : (
            <p className={cn("font-extrabold", price === null ? "text-base text-forest" : "text-xl text-forest-deep")}>
              {priceText(price)}
            </p>
          )}
          {p.inStock && (
            <button
              type="button"
              onClick={handleAdd}
              aria-label={`إضافة ${p.nameAr} إلى السلة`}
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-1 transition",
                added
                  ? "bg-forest text-ivory ring-forest"
                  : "bg-blush text-forest ring-soft-pink hover:bg-forest hover:text-ivory",
              )}
            >
              {added ? <Check size={18} /> : <ShoppingBag size={18} />}
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 pt-3">
          <Link to={path} className="btn-outline px-3 py-2.5 text-xs">
            عرض التفاصيل
          </Link>
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-3 py-2.5 text-xs">
            <MessageCircle size={16} />
            <span>اطلب عبر WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
