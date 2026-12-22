import { Link, useSearchParams } from "react-router-dom";
import { occasions } from "../data/products";
import { getOccasion, queryProducts } from "../lib/catalog";
import { useSeo } from "../hooks/useSeo";
import OccasionCard from "../components/OccasionCard";
import ProductCard from "../components/ProductCard";
import SectionTitle from "../components/SectionTitle";

export default function Occasions() {
  useSeo({
    title: "التسوق حسب المناسبة | ورد لأعياد الميلاد والزفاف وعيد الحب – Flower Shop",
    description:
      "اختر الورد المناسب لمناسبتك: أعياد الميلاد، التخرج، الخطوبة، الزفاف، ذكرى الزواج، عيد الحب، عيد الأم والتهنئة. تصفح المنتجات المرتبطة بكل مناسبة.",
    path: "/occasions",
  });

  const [params, setParams] = useSearchParams();
  const selected = getOccasion(params.get("occasion") ?? "");
  const list = selected ? queryProducts({ occasion: selected.id, sort: "featured" }) : [];

  return (
    <>
      <section className="border-b border-gold/20 bg-cream/70">
        <div className="container-x py-14 text-center md:py-20">
          <p className="eyebrow">Occasions</p>
          <h1 className="mt-3 text-4xl font-bold text-forest-deep sm:text-5xl">التسوق حسب المناسبة</h1>
          <div className="gold-divider mt-5 text-gold">✦</div>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted">
            لكل لحظة مميزة باقة تليق بها. اختر المناسبة لنعرض لك المنتجات المرتبطة بها.
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {occasions.map((o) => (
              <OccasionCard
                key={o.id}
                occasion={o}
                to={`/occasions?occasion=${o.slug}`}
                active={selected?.id === o.id}
                count={queryProducts({ occasion: o.id }).length}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28" aria-live="polite">
        <div className="container-x">
          {selected ? (
            <>
              <SectionTitle
                eyebrow={`${selected.emoji} مناسبة`}
                title={selected.nameAr}
                subtitle={selected.descriptionAr}
              />
              {list.length > 0 ? (
                <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
                  {list.map((p) => (
                    <ProductCard key={p.slug} product={p} />
                  ))}
                </div>
              ) : (
                <div className="rounded-3xl bg-white p-10 text-center ring-1 ring-forest/10">
                  <p className="font-display text-2xl text-forest-deep">لا توجد منتجات لهذه المناسبة حاليًا</p>
                  <p className="mt-3 text-sm text-muted">تواصل معنا عبر WhatsApp وسنصمم لك ما يناسب مناسبتك.</p>
                  <Link to="/custom-orders" className="btn-primary mt-6">
                    اطلب تصميمًا خاصًا
                  </Link>
                </div>
              )}
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setParams({}, { replace: true })}
                  className="text-sm font-bold text-gold-deep underline-offset-4 hover:underline"
                >
                  عرض كل المناسبات
                </button>
              </div>
            </>
          ) : (
            <div className="rounded-3xl border border-dashed border-gold/50 bg-white/60 p-10 text-center">
              <p className="font-display text-2xl text-forest-deep">اختر مناسبتك</p>
              <p className="mt-3 text-sm text-muted">اضغط على إحدى المناسبات أعلاه لعرض المنتجات المناسبة لها.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
