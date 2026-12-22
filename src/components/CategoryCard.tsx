import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import type { Category } from "../data/products";
import { productsInCategory } from "../lib/catalog";

interface Props {
  category: Category;
  /** مسار الوجهة — افتراضيًا صفحة المتجر مع فلتر القسم */
  to?: string;
  className?: string;
}

/** بطاقة قسم بصورة كبيرة وعنوان بالعربية والإنجليزية */
export default function CategoryCard({ category: c, to, className }: Props) {
  const count = productsInCategory(c.id).length;
  return (
    <Link
      to={to ?? `/shop?category=${c.slug}`}
      className={`group relative block overflow-hidden rounded-3xl bg-forest-deep shadow-sm ${className ?? "aspect-[4/5]"}`}
    >
      <img
        src={c.image}
        alt={c.nameAr}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/35 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-ivory sm:p-6">
        <p className="text-[11px] tracking-[0.2em] text-gold-light">{c.nameEn.toUpperCase()}</p>
        <h3 className="mt-1 font-display text-2xl font-bold sm:text-3xl">{c.nameAr}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-ivory/75">{c.descriptionAr}</p>
        <div className="mt-4 flex items-center justify-between text-xs">
          <span className="text-ivory/70">{count} منتج</span>
          <span className="flex items-center gap-1.5 font-bold text-gold-light transition group-hover:gap-2.5">
            تسوق القسم <ArrowLeft size={14} />
          </span>
        </div>
      </div>
    </Link>
  );
}
