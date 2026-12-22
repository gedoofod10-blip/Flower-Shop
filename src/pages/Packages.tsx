import { useCallback, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Check, MessageCircle, ShoppingBag } from "lucide-react";
import { packages, type Package } from "../data/packages";
import { useSeo } from "../hooks/useSeo";
import { useCart } from "../context/CartContext";
import { priceText } from "../lib/format";
import { absoluteUrl } from "../lib/seo";
import { productOrderMessage, whatsappLink } from "../lib/whatsapp";
import PackageCard from "../components/PackageCard";
import Modal from "../components/Modal";
import SectionTitle from "../components/SectionTitle";

const steps = [
  { n: "١", title: "اختر الباقة", text: "حدد الحجم أو النوع الذي يناسب مناسبتك وميزانيتك." },
  { n: "٢", title: "راجع التفاصيل", text: "اطلع على المحتويات والسعر، أو أضف الباقة إلى السلة." },
  { n: "٣", title: "أرسل طلبك", text: "أكمل طلبك مباشرة عبر WhatsApp ونؤكد معك التفاصيل." },
];

export default function Packages() {
  useSeo({
    title: "باقات الورد | باقات مناسبات وبوكسات فاخرة – Flower Shop الدقي",
    description:
      "باقات ورد متنوعة: صغيرة، متوسطة، كبيرة، بريميوم، بوكس فاخر، باقة مناسبات، وباقة تصميم خاص. اطلب عبر WhatsApp.",
    path: "/packages",
  });

  const [params, setParams] = useSearchParams();
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const selected: Package | null = packages.find((p) => p.slug === params.get("package")) ?? null;

  const openPackage = (pkg: Package) => {
    setAdded(false);
    setParams({ package: pkg.slug });
  };
  const close = useCallback(() => setParams({}, { replace: true }), [setParams]);

  const addToCart = (pkg: Package) => {
    addItem({
      id: pkg.slug,
      type: "package",
      name: pkg.nameAr,
      image: pkg.image,
      unitPrice: pkg.price,
      path: "/packages",
    });
    setAdded(true);
  };

  return (
    <>
      <section className="relative overflow-hidden border-b border-gold/20 bg-forest-deep text-ivory">
        <div className="container-x grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div className="space-y-5">
            <p className="eyebrow !text-gold-light">Packages</p>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">باقات تختارها بثقة</h1>
            <div className="gold-divider text-gold">✦</div>
            <p className="max-w-lg text-base leading-8 text-ivory/80">
              من الباقة الصغيرة للهدايا اليومية، إلى الباقات الفاخرة والتصاميم الخاصة لأهم مناسباتك.
            </p>
          </div>
          <img
            src="https://images.pexels.com/photos/31046029/pexels-photo-31046029.jpeg?auto=compress&cs=tinysrgb&w=1000&h=800&fit=crop"
            alt="باقة ورد بيضاء فاخرة"
            loading="lazy"
            decoding="async"
            className="aspect-[5/4] w-full rounded-[2rem] object-cover shadow-2xl ring-1 ring-gold/30"
          />
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <SectionTitle eyebrow="اختياراتنا" title="الباقات" subtitle="كل باقة يمكن تخصيصها حسب ألوانك المفضلة وتفاصيل مناسبتك." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} onDetails={openPackage} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-blush/60">
        <div className="container-x">
          <SectionTitle eyebrow="كيف تطلب" title="ثلاث خطوات بسيطة" />
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="card-luxe p-8 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest font-display text-2xl text-gold">
                  {s.n}
                </span>
                <h3 className="mt-5 text-xl font-bold text-forest-deep">{s.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Modal open={!!selected} onClose={close} title={selected?.nameAr ?? ""} size="lg">
        {selected && (
          <div className="grid gap-6 md:grid-cols-2">
            <img
              src={selected.image}
              alt={selected.nameAr}
              width={900}
              height={1125}
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />
            <div className="flex flex-col gap-4">
              <p className="eyebrow">{selected.nameEn}</p>
              <p className="italic text-rose-deep">{selected.taglineAr}</p>
              <p className="text-sm leading-7 text-ink/80">{selected.descriptionAr}</p>

              {selected.contents.length > 0 ? (
                <div>
                  <p className="mb-2 text-sm font-bold text-forest-deep">محتويات الباقة</p>
                  <ul className="space-y-2 text-sm text-muted">
                    {selected.contents.map((c) => (
                      <li key={c} className="flex items-start gap-2">
                        <Check size={16} className="mt-0.5 shrink-0 text-gold-deep" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="rounded-2xl bg-cream p-4 text-sm text-muted">
                  محتويات هذه الباقة تُحدَّد معك حسب ذوقك وميزانيتك عبر WhatsApp.
                </p>
              )}

              <div className="flex items-center justify-between border-t border-gold/20 pt-4">
                <span className="text-sm text-muted">السعر</span>
                <span className={selected.price === null ? "font-bold text-forest" : "text-2xl font-extrabold text-forest-deep"}>
                  {priceText(selected.price)}
                </span>
              </div>

              <div className="mt-auto grid gap-3">
                <button type="button" onClick={() => addToCart(selected)} className="btn-primary">
                  {added ? <Check size={18} /> : <ShoppingBag size={18} />}
                  {added ? "تمت الإضافة إلى السلة" : "أضف إلى السلة"}
                </button>
                <a
                  href={whatsappLink(
                    productOrderMessage({
                      name: `${selected.nameAr} (${selected.nameEn})`,
                      price: selected.price,
                      qty: 1,
                      url: absoluteUrl("/packages"),
                    }),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <MessageCircle size={18} />
                  اطلب عبر WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
