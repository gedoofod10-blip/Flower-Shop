import { Link } from "react-router-dom";
import { ArrowLeft, Gem, HeartHandshake, Leaf, MapPin } from "lucide-react";
import { store } from "../data/store";
import { categories } from "../data/products";
import { useSeo } from "../hooks/useSeo";
import SectionTitle from "../components/SectionTitle";

const values = [
  { icon: Leaf, title: "جودة الورد", text: "نختار الورد بعناية، ونهتم بتفاصيله من أول ساق حتى التغليف الأخير." },
  { icon: Gem, title: "ذوق راقٍ", text: "نؤمن بأن التنسيق الجميل يحتاج توازنًا في الألوان والأحجام واللمسات الصغيرة." },
  { icon: HeartHandshake, title: "قريبون من عملائنا", text: "نستمع لتفاصيل مناسبتك، ونقترح معك ما يناسبها، عبر تواصل مباشر وواضح." },
];

export default function About() {
  useSeo({
    title: "من نحن | Flower Shop – محل ورد في الدقي، الجيزة",
    description:
      "تعرّف على Flower Shop، محل الورد في الدقي بالجيزة. ورد طبيعي وصناعي وستان، بوكيهات وبوكسات، وتنسيقات زفاف ومناسبات بلمسة فنية.",
    path: "/about",
  });

  return (
    <>
      <section className="relative overflow-hidden bg-forest-deep text-ivory">
        <img
          src="https://images.pexels.com/photos/15358707/pexels-photo-15358707.jpeg?auto=compress&cs=tinysrgb&w=1800&h=1000&fit=crop"
          alt="بوكيهات ورد وردي من Flower Shop"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-forest-deep via-forest-deep/80 to-forest-deep/40" />
        <div className="container-x relative py-24 md:py-32">
          <div className="max-w-2xl space-y-6">
            <p className="eyebrow !text-gold-light">من نحن</p>
            <h1 className="text-4xl font-bold leading-tight sm:text-6xl">حكايتنا مع الورد</h1>
            <div className="gold-divider text-gold">✦</div>
            <p className="text-base leading-9 text-ivory/85 sm:text-lg">
              {store.name} محل ورد في قلب الدقي بالجيزة، نقدّم الورد الطبيعي والصناعي والستان، إلى جانب البوكيهات
              والبوكسات والتنسيقات الخاصة بالمناسبات والزفاف. نؤمن أن الوردة الواحدة قادرة على حمل مشاعر كبيرة،
              ولذلك نصمم كل تنسيق بعناية ليليق بالمناسبة وبالشخص الذي تُهدى إليه.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <SectionTitle eyebrow="قيمنا" title="ما نؤمن به" />
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="card-luxe p-8">
                <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blush text-forest">
                  <v.icon size={26} strokeWidth={1.6} />
                </span>
                <h3 className="text-2xl font-bold text-forest-deep">{v.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-cream/60">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <p className="eyebrow">ماذا نقدم؟</p>
            <h2 className="text-3xl font-bold text-forest-deep sm:text-4xl">تشكيلة تناسب كل مناسبة</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link
                    to={`/shop?category=${c.slug}`}
                    className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-forest-deep ring-1 ring-forest/10 transition hover:ring-gold"
                  >
                    {c.nameAr}
                    <ArrowLeft size={16} className="text-gold-deep" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <img
            src="https://images.pexels.com/photos/19140920/pexels-photo-19140920.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900&fit=crop"
            alt="داخل محل الورد وتنسيقات الورد المتنوعة"
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-xl ring-1 ring-gold/20"
          />
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <div className="flex flex-col items-center gap-6 rounded-[2rem] bg-forest p-10 text-center text-ivory md:p-16">
            <MapPin className="text-gold" size={32} />
            <h2 className="text-3xl font-bold sm:text-4xl">زورونا في الدقي</h2>
            <p className="max-w-xl text-base leading-8 text-ivory/80">{store.address.full}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="btn-gold">
                تواصل معنا
              </Link>
              <Link to="/shop" className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory/40 px-6 py-3 text-sm font-bold transition hover:bg-ivory hover:text-forest-deep">
                تصفح المتجر
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
