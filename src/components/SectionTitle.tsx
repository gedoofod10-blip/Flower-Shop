import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { cn } from "../utils/cn";

interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: ReactNode;
  align?: "center" | "start";
  action?: { label: string; to: string };
  className?: string;
}

/** عنوان موحّد للأقسام مع لمسة ذهبية */
export default function SectionTitle({ eyebrow, title, subtitle, align = "center", action, className }: Props) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-4 md:mb-14",
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between md:text-start",
        className,
      )}
    >
      <div className={cn("max-w-2xl space-y-3", centered && "mx-auto")}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="text-3xl font-bold leading-tight text-forest-deep sm:text-4xl md:text-5xl">{title}</h2>
        {centered && <div className="gold-divider !mt-4 text-sm"><span className="text-gold">✦</span></div>}
        {subtitle && <p className="text-base leading-8 text-muted">{subtitle}</p>}
      </div>
      {action && (
        <Link
          to={action.to}
          className="group inline-flex shrink-0 items-center gap-2 text-sm font-bold text-forest transition hover:text-gold-deep"
        >
          {action.label}
          <ChevronLeft size={18} className="transition group-hover:-translate-x-1" />
        </Link>
      )}
    </div>
  );
}
