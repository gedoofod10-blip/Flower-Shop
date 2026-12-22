import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Gift, HeartHandshake, Leaf, MessageCircle, Palette, Sparkles } from "lucide-react";
import { store } from "../data/store";
import { categories, occasions } from "../data/products";
import { packages } from "../data/packages";
import { reviews } from "../data/reviews";
import { queryProducts } from "../lib/catalog";
import { photo } from "../lib/images";
import { businessSchema } from "../lib/seo";
import { generalMessage, whatsappLink } from "../lib/whatsapp";
import { useSeo } from "../hooks/useSeo";
import ProductCard from "../components/ProductCard";
import PackageCard from "../components/PackageCard";
import CategoryCard from "../components/CategoryCard";
import OccasionCard from "../components/OccasionCard";
import SectionTitle from "../components/SectionTitle";
import LocationMap from "../components/LocationMap";
import type { Package } from "../data/packages";

const HERO_IMAGE = photo(36107829, 1800, 1100);

const whyUs = [
  { icon: Leaf, title: "ورد طبيعي وصناعي وستان", text: "تشكيلة متنوعة تناسب الذوق والميزانية، من الورد الطبيعي الطازج إلى تنسيقات الستان الراقية." },
  { icon: Palette, title: "تنسيق بلمسة فنية", text: "كل باقة تُصمَّم بعناية، مع تناسق الألوان والتغليف ليصل كل تنسيق بأناقة." },
  { icon: HeartHandshake, title: "تصميم خاص لكل مناسبة", text: "نساعدك في اختيار الورد والألوان لأعياد الميلاد والخطوبة والزفاف وكل لحظة مميزة." },
  { icon: MessageCircle, title: "طلب سهل ومباشر", text: "أرسل طلبك عبر WhatsApp بخطوات بسيطة، وتواصل معنا مباشرة لتأكيد التفاصيل." },
];

export default function Home() {
  const navigate = useNavigate();
  useSeo({
    title: store.seo.defaultTitle,
    description: store.seo.defaultDescription,
    path: "/",
    image: HERO_IMAGE,
    jsonLd: businessSchema(),
  });

  const bestSellers = queryProducts({ sort: "featured" })
    .filter((p) => p.bestSeller)
    .slice(0, 4);
  const newest = queryProducts({ sort: "newest" }).slice(0, 4);
  const featuredPackages = packages.filter((p) => p.featured);

  const openPackage = (pkg: Package) => navigate(`/packages?package=${pkg.slug}`);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-forest-deep">
        <img
          src={HERO_IMAGE}
          alt="باقة ورد وردي طبيعي فاخرة من Flower Shop في الدقي"
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-l from-forest-deep/95 via-forest-deep/70 to-forest-deep/20" />
        <div className="container-x flex min-h-[88svh] flex-col justify-center py-24 md:py-32">
          <div className="max-w-2xl space-y-6 text-ivory">
            <p className="flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-gold-light">
              <span className="h-px w-10 bg-gold" />
              محل ورد فاخر في الدقي – الجيزة
            </p>
            <h1 className="text-5xl font-bold leading-[1.15] sm:text-6xl lg:text-7xl">
              كل وردة تحكي <span className="text-gold-light">حكاية</span>
            </h1>
            <p className="max-w-xl text-base leading-8 text-ivory/85 sm:text-lg">
              ورد طبيعي وصناعي وستان، بوكيهات وبوكسات مصممة بعناية لتعبّر عن مشاعرك في كل مناسبة.
              اختر ما يناسبك، وأرسل طلبك مباشرة إلى المحل عبر WhatsApp.
            </p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Link to="/shop" className="btn-gold">
                تسوق الآن
                <ArrowLeft size={18} />
              </Link>
              <Link
                to="/custom-orders"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory/50 px-6 py-3 text-sm font-bold tracking-wide text-ivory transition duration-300 hover:bg-ivory hover:text-forest-deep"
              >
                اطلب بوكيه مخصص
              </Link>
            </div>
            <ul className="grid grid-cols-1 gap-3 pt-6 text-sm text-ivory/80 sm:grid-cols-3">
              <li className="flex items-center gap-2 border-t border-gold/30 pt-3">
                <Sparkles size={16} className="text-gold" /> تنسيق يدوي مميز
              </li>
              <li className="flex items-center gap-2 border-t border-gold/30 pt-3">
                <Gift size={16} className="text-gold" /> تغليف فاخر للهدايا
              </li>
              <li className="flex items-center gap-2 border-t border-gold/30 pt-3">
                <MessageCircle size={16} className="text-gold" /> طلب سريع عبر WhatsApp
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-y">
        <div className="container-x">
          <SectionTitle
            eyebrow="الأقسام"
            title="تسوق حسب القسم"
            subtitle="من الورد الطبيعي الطازج إلى تنسيقات الستان والزفاف، اختر القسم الذي يناسب ذوقك."
          />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {categories.map((c) => (
              <CategoryCard key={c.id} category={c} />
            ))}
          </div>
        </div>
      </section>

      {/* Best sellers */}
      <section className="section-y bg-cream/60">
        <div className="container-x">
          <SectionTitle
            eyebrow="الأكثر طلبًا"
            title="اختيارات عملائنا"
            align="start"
            action={{ label: "عرض كل المنتجات", to: "/shop" }}
          />
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {bestSellers.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Newest */}
      <section className="section-y">
        <div className="container-x">
          <SectionTitle
            eyebrow="وصل حديثًا"
            title="أحدث المنتجات"
            align="start"
            action={{ label: "استكشف الجديد", to: "/shop?sort=newest" }}
          />
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {newest.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured packages */}
      <section className="section-y bg-forest text-ivory">
        <div className="container-x">
          <div className="mb-10 text-center md:mb-14">
            <p className="eyebrow !text-gold-light">الباقات المميزة</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">اختر باقتك بثقة</h2>
            <div className="gold-divider mt-5 text-gold">✦</div>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-ivory/75">
              باقات متدرجة الأحجام، وأخرى تُصمَّم حسب مناسبتك وذوقك.
            </p>
          </div>
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
            {featuredPackages.map((pkg) => (
              <div key={pkg.slug} className="w-[80%] shrink-0 snap-center sm:w-[55%] md:w-auto">
                <PackageCard pkg={pkg} onDetails={openPackage} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Occasions */}
      <section className="section-y">
        <div className="container-x">
          <SectionTitle
            eyebrow="المناسبات"
            title="التسوق حسب المناسبة"
            subtitle="لكل لحظة فرح أو حب أو امتنان، باقة تليق بها."
          />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {occasions.map((o) => (
              <OccasionCard key={o.id} occasion={o} />
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="section-y bg-blush/60">
        <div className="container-x">
          <SectionTitle eyebrow="لماذا نحن" title="لماذا تختار Flower Shop؟" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((item) => (
              <div key={item.title} className="card-luxe group p-7 transition hover:-translate-y-1">
                <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-forest text-gold transition group-hover:bg-gold group-hover:text-forest-deep">
                  <item.icon size={26} strokeWidth={1.6} />
                </span>
                <h3 className="text-xl font-bold text-forest-deep">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews — لا تُعرض تقييمات مختلقة */}
      <section className="section-y">
        <div className="container-x">
          <SectionTitle eyebrow="آراء العملاء" title="ماذا يقول عملاؤنا؟" />
          {reviews.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-3">
              {reviews.map((r) => (
                <figure key={r.name + r.date} className="card-luxe p-7">
                  <div className="mb-4 text-gold" aria-label={`${r.rating} من 5`}>
                    {"★".repeat(r.rating)}
                    <span className="text-forest/20">{"★".repeat(5 - r.rating)}</span>
                  </div>
                  <blockquote className="text-base leading-8 text-ink/85">“{r.text}”</blockquote>
                  <figcaption className="mt-5 text-sm font-bold text-forest-deep">
                    {r.name}
                    {r.city && <span className="font-normal text-muted"> – {r.city}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-2xl rounded-3xl border border-dashed border-gold/50 bg-white/60 p-8 text-center sm:p-12">
              <p className="font-display text-2xl text-forest-deep">شاركنا تجربتك</p>
              <p className="mt-3 text-base leading-8 text-muted">
                نفخر بثقة عملائنا، وآراؤهم الحقيقية ستظهر هنا قريبًا. إن كنت قد تعاملت معنا، يسعدنا سماع رأيك عبر WhatsApp.
              </p>
              <a
                href={whatsappLink(generalMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp mt-6"
              >
                <MessageCircle size={18} />
                أرسل رأيك عبر WhatsApp
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Custom order banner */}
      <section className="container-x pb-16 md:pb-24">
        <div className="relative isolate grid overflow-hidden rounded-[2rem] bg-forest-deep md:grid-cols-2">
          <img
            src={photo(34710240, 1400, 1000)}
            alt="تصميم بوكيه ورد مخصص حسب الطلب"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40 md:static md:h-auto md:opacity-100"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-l from-forest-deep via-forest-deep/80 to-forest-deep/40 md:hidden" />
          <div className="space-y-5 p-8 text-ivory sm:p-12 lg:p-16">
            <p className="eyebrow !text-gold-light">طلبات خاصة</p>
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">صمّم بوكيهك الخاص</h2>
            <p className="max-w-md text-base leading-8 text-ivory/80">
              أخبرنا بالمناسبة ونوع الورد والألوان والميزانية، وسنساعدك في تحويل فكرتك إلى تنسيق يليق بها.
            </p>
            <Link to="/custom-orders" className="btn-gold">
              اطلب بوكيه مخصص
              <ArrowLeft size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="section-y bg-cream/60">
        <div className="container-x">
          <SectionTitle eyebrow="الموقع والتواصل" title="زوروا متجرنا في الدقي" subtitle={store.address.full} />
          <LocationMap />
        </div>
      </section>
    </>
  );
}
