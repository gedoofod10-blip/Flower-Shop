import { categories } from "../data/products";
import { useSeo } from "../hooks/useSeo";
import CategoryCard from "../components/CategoryCard";
import SectionTitle from "../components/SectionTitle";

export default function Categories() {
  useSeo({
    title: "أقسام الورد | ورد طبيعي وصناعي وستان وبوكيهات – Flower Shop",
    description:
      "استكشف أقسام Flower Shop: الورد الطبيعي، الورد الصناعي، ورد الستان، بوكيهات الورد، بوكسات الورد، ورد المناسبات، تنسيقات الزفاف والهدايا.",
    path: "/categories",
  });

  return (
    <>
      <section className="border-b border-gold/20 bg-cream/70">
        <div className="container-x py-14 text-center md:py-20">
          <p className="eyebrow">Flower Categories</p>
          <h1 className="mt-3 text-4xl font-bold text-forest-deep sm:text-5xl">أقسامنا</h1>
          <div className="gold-divider mt-5 text-gold">✦</div>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted">
            من الورد الطبيعي الطازج إلى تنسيقات الستان والزفاف، لكل قسم طابعه الخاص.
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <SectionTitle title="اختر قسمك" subtitle="اضغط على أي قسم لعرض منتجاته في المتجر." className="!mb-10" />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 xl:grid-cols-4">
            {categories.map((c) => (
              <CategoryCard key={c.id} category={c} className="aspect-[4/5]" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
