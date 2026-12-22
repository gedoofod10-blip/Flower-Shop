import { Check, MessageCircle } from "lucide-react";
import type { Package } from "../data/packages";
import { priceText } from "../lib/format";
import { absoluteUrl } from "../lib/seo";
import { productOrderMessage, whatsappLink } from "../lib/whatsapp";

interface Props {
  pkg: Package;
  onDetails: (pkg: Package) => void;
}

/** بطاقة الباقة: صورة فاخرة، المحتويات، السعر، وأزرار التفاصيل والطلب */
export default function PackageCard({ pkg, onDetails }: Props) {
  const waHref = whatsappLink(
    productOrderMessage({
      name: `${pkg.nameAr} (${pkg.nameEn})`,
      price: pkg.price,
      qty: 1,
      url: absoluteUrl("/packages"),
    }),
  );

  return (
    <article className="group card-luxe flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-cream">
        <img
          src={pkg.image}
          alt={`${pkg.nameAr} – ${pkg.nameEn}`}
          loading="lazy"
          decoding="async"
          width={900}
          height={1125}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-forest-deep/70 to-transparent" />
        {pkg.featured && (
          <span className="absolute start-4 top-4 rounded-full bg-gold px-3 py-1 text-[11px] font-bold text-forest-deep shadow-sm">
            باقة مميزة
          </span>
        )}
        <p className="absolute bottom-4 start-5 end-5 font-display text-2xl font-bold text-ivory drop-shadow">
          {pkg.nameAr}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="eyebrow">{pkg.nameEn}</p>
        <p className="mt-1 text-sm italic text-rose-deep">{pkg.taglineAr}</p>
        {pkg.contents.length > 0 && (
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {pkg.contents.slice(0, 3).map((c) => (
              <li key={c} className="flex items-start gap-2">
                <Check size={16} className="mt-0.5 shrink-0 text-gold-deep" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <span className="text-xs text-muted">السعر</span>
          <span className={pkg.price === null ? "text-base font-bold text-forest" : "text-xl font-extrabold text-forest-deep"}>
            {priceText(pkg.price)}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-4">
          <button type="button" onClick={() => onDetails(pkg)} className="btn-outline px-3 py-2.5 text-xs">
            التفاصيل
          </button>
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-3 py-2.5 text-xs">
            <MessageCircle size={16} />
            <span>اطلب الآن</span>
          </a>
        </div>
      </div>
    </article>
  );
}
