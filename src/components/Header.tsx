import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Flower2, Menu, MessageCircle, ShoppingBag, X } from "lucide-react";
import { store } from "../data/store";
import { useCart } from "../context/CartContext";
import { generalMessage, whatsappLink } from "../lib/whatsapp";
import { cn } from "../utils/cn";

export const navItems = [
  { to: "/", label: "الرئيسية", end: true },
  { to: "/shop", label: "المتجر" },
  { to: "/categories", label: "الأقسام" },
  { to: "/packages", label: "الباقات" },
  { to: "/occasions", label: "المناسبات" },
  { to: "/custom-orders", label: "طلب خاص" },
  { to: "/about", label: "من نحن" },
  { to: "/contact", label: "تواصل معنا" },
];

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gold/20 bg-ivory/90 backdrop-blur-md">
      <div className="container-x flex h-20 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3" aria-label="Flower Shop - الصفحة الرئيسية">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-gold ring-1 ring-gold/50 sm:h-11 sm:w-11">
            <Flower2 size={22} strokeWidth={1.6} />
          </span>
          <span className="leading-none">
            <span className="block font-display text-xl font-bold text-forest-deep sm:text-2xl">{store.name}</span>
            <span className="mt-1 block text-[10px] tracking-[0.28em] text-gold-deep">WEDDING PLANNER</span>
          </span>
        </Link>

        <nav aria-label="القائمة الرئيسية" className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-3 py-2 text-sm font-medium transition",
                  isActive ? "bg-forest text-ivory" : "text-ink/75 hover:bg-blush hover:text-forest-deep",
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            to="/cart"
            aria-label={`سلة المشتريات${count ? ` (${count} عنصر)` : ""}`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-forest transition hover:bg-blush sm:h-11 sm:w-11"
          >
            <ShoppingBag size={22} strokeWidth={1.6} />
            {count > 0 && (
              <span className="absolute -end-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[11px] font-bold text-forest-deep">
                {count}
              </span>
            )}
          </Link>

          <a
            href={whatsappLink(generalMessage())}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="تواصل عبر WhatsApp"
            className="btn-whatsapp hidden !px-4 !py-2.5 md:inline-flex"
          >
            <MessageCircle size={18} />
            <span>WhatsApp</span>
          </a>
          <a
            href={whatsappLink(generalMessage())}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="تواصل عبر WhatsApp"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25d366] text-white md:hidden"
          >
            <MessageCircle size={20} />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            className="flex h-10 w-10 items-center justify-center rounded-full text-forest transition hover:bg-blush sm:h-11 sm:w-11 xl:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="القائمة على الهاتف"
          className="container-x border-t border-gold/20 pb-6 pt-3 xl:hidden"
        >
          <ul className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "block rounded-2xl px-4 py-3 text-center text-sm font-semibold transition",
                      isActive ? "bg-forest text-ivory" : "bg-white text-forest-deep ring-1 ring-forest/10",
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
