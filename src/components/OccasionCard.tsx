import { Link } from "react-router-dom";
import type { Occasion } from "../data/products";
import { cn } from "../utils/cn";

interface Props {
  occasion: Occasion;
  to?: string;
  active?: boolean;
  count?: number;
}

/** بطاقة مناسبة بصورة وإيموجي واسم المناسبة */
export default function OccasionCard({ occasion: o, to, active, count }: Props) {
  return (
    <Link
      to={to ?? `/occasions?occasion=${o.slug}`}
      aria-current={active ? "true" : undefined}
      className={cn(
        "group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-forest-deep shadow-sm ring-2 transition duration-500",
        active ? "ring-gold" : "ring-transparent hover:ring-gold/60",
      )}
    >
      <img
        src={o.image}
        alt={o.nameAr}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4 text-ivory sm:p-5">
        <span className="mb-2 block text-2xl" aria-hidden="true">
          {o.emoji}
        </span>
        <h3 className="font-display text-lg font-bold leading-tight sm:text-2xl">{o.nameAr}</h3>
        <p className="mt-1 hidden text-xs leading-5 text-ivory/75 sm:block">{o.descriptionAr}</p>
        {typeof count === "number" && <p className="mt-2 text-[11px] text-gold-light">{count} منتج</p>}
      </div>
    </Link>
  );
}
