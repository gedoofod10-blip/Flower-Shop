import { Link } from "react-router-dom";
import { MapPin, MessageCircle, Phone, Clock, Flower2 } from "lucide-react";
import { store } from "../data/store";
import { categories } from "../data/products";
import { whatsappLink, generalMessage } from "../lib/whatsapp";
import { navItems } from "./Header";

export default function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    { key: "facebook", label: "Facebook", href: store.social.facebook },
    { key: "instagram", label: "Instagram", href: store.social.instagram },
    { key: "tiktok", label: "TikTok", href: store.social.tiktok },
  ].filter((s) => s.href);

  return (
    <footer className="bg-forest-deep text-ivory/85">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-5">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold ring-1 ring-gold/40">
              <Flower2 size={22} strokeWidth={1.6} />
            </span>
            <span className="font-display text-2xl font-bold text-ivory">{store.name}</span>
          </Link>
          <p className="text-sm leading-7 text-ivory/70">{store.descriptionAr}</p>
          <div className="h-px w-16 bg-gold/60" />
          <p className="text-xs tracking-[0.25em] text-gold">WEDDING PLANNER</p>
        </div>

        <div>
          <h3 className="mb-5 font-display text-xl text-gold">روابط سريعة</h3>
          <ul className="space-y-3 text-sm">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="transition hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 font-display text-xl text-gold">الأقسام</h3>
          <ul className="space-y-3 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <Link to={`/shop?category=${c.slug}`} className="transition hover:text-gold">
                  {c.nameAr}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 font-display text-xl text-gold">تواصل معنا</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
              <a href={store.mapsUrl} target="_blank" rel="noopener noreferrer" className="leading-6 transition hover:text-gold">
                {store.address.full}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-gold" />
              <a href={`tel:${store.phoneTel}`} dir="ltr" className="transition hover:text-gold">
                {store.phoneDisplay}
              </a>
            </li>
            {store.workingHoursAr && (
              <li className="flex gap-3">
                <Clock size={18} className="mt-0.5 shrink-0 text-gold" />
                <span>{store.workingHoursAr}</span>
              </li>
            )}
          </ul>

          <a
            href={whatsappLink(generalMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mt-6 !px-5 !py-2.5"
          >
            <MessageCircle size={18} />
            <span>واتساب المحل</span>
          </a>

          {socials.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.key}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-gold/30 px-4 py-1.5 text-xs transition hover:border-gold hover:text-gold"
                >
                  {s.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-gold/15">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-ivory/55 sm:flex-row">
          <p>© {year} {store.name}. جميع الحقوق محفوظة.</p>
          <p>محل ورد في الدقي – الجيزة، مصر</p>
        </div>
      </div>
    </footer>
  );
}
