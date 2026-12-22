import { useState, type FormEvent, type ReactNode } from "react";
import { MessageCircle, Send } from "lucide-react";
import { occasions } from "../data/products";
import { useSeo } from "../hooks/useSeo";
import { customOrderMessage, whatsappLink } from "../lib/whatsapp";
import { cn } from "../utils/cn";

const OCCASION_OPTIONS = [...occasions.map((o) => o.nameAr), "أخرى"];
const FLOWER_TYPES = ["ورد طبيعي", "ورد صناعي", "ورد ستان", "مزيج من الأنواع", "لست متأكدًا – أحتاج اقتراحًا"];
const BUDGETS = [
  "أقل من 500 ج.م",
  "من 500 إلى 1000 ج.م",
  "من 1000 إلى 2000 ج.م",
  "أكثر من 2000 ج.م",
  "غير محدد – أحتاج عرض سعر",
];

type FormState = {
  name: string;
  occasion: string;
  flowerType: string;
  color: string;
  budget: string;
  description: string;
  phone: string;
};

const initialForm: FormState = {
  name: "",
  occasion: "",
  flowerType: "",
  color: "",
  budget: "",
  description: "",
  phone: "",
};

const steps = [
  { title: "أخبرنا عن مناسبتك", text: "نوع المناسبة والورد والألوان التي تفضلها." },
  { title: "أرسل طلبك عبر WhatsApp", text: "يُفتح تطبيق WhatsApp برسالة منظمة تحتوي على تفاصيل طلبك." },
  { title: "نتواصل معك", text: "نقترح التصميم ونؤكد السعر والموعد معك مباشرة." },
];

function Field({ label, error, children, hint }: { label: string; error?: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-bold text-forest-deep">{label}</span>
      {children}
      {hint && !error && <span className="block text-xs text-muted">{hint}</span>}
      {error && <span className="block text-xs font-semibold text-rose-deep">{error}</span>}
    </label>
  );
}

export default function CustomOrders() {
  useSeo({
    title: "Custom Flower Orders | طلب بوكيه ورد خاص وتصميم مخصص – Flower Shop",
    description:
      "صمّم بوكيه الورد الخاص بك: حدد المناسبة ونوع الورد والألوان والميزانية، وأرسل طلبك مباشرة عبر WhatsApp إلى Flower Shop في الدقي.",
    path: "/custom-orders",
  });

  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.occasion) next.occasion = "اختر نوع المناسبة";
    if (!form.flowerType) next.flowerType = "اختر نوع الورد";
    if (!form.budget) next.budget = "اختر الميزانية التقريبية";
    if (form.description.trim().length < 10) next.description = "يرجى كتابة وصف لا يقل عن 10 أحرف";
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) next.phone = "أدخل رقم تواصل صحيح";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const openWhatsApp = () => {
    const message = customOrderMessage({
      name: form.name.trim(),
      occasion: form.occasion,
      flowerType: form.flowerType,
      color: form.color.trim(),
      budget: form.budget,
      description: form.description.trim(),
      phone: form.phone.trim(),
    });
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    openWhatsApp();
    setSubmitted(true);
  };

  return (
    <>
      <section className="border-b border-gold/20 bg-cream/70">
        <div className="container-x py-14 text-center md:py-20">
          <p className="eyebrow">Custom Flower Orders</p>
          <h1 className="mt-3 text-4xl font-bold text-forest-deep sm:text-5xl">طلبات الورد الخاصة</h1>
          <div className="gold-divider mt-5 text-gold">✦</div>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted">
            صمّم بوكيهك كما تحلم. أخبرنا بتفاصيل مناسبتك، ونحوّلها إلى تنسيق يليق بها.
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <aside className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-forest-deep">كيف يعمل الطلب؟</h2>
              <p className="text-base leading-8 text-muted">
                لا نحفظ طلبك على أي خادم. عند الإرسال يُفتح WhatsApp برسالة جاهزة بتفاصيل طلبك، فيتواصل معك فريق المحل مباشرة.
              </p>
            </div>
            <ol className="space-y-5">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest font-display text-lg text-gold">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-bold text-forest-deep">{s.title}</p>
                    <p className="mt-1 text-sm leading-7 text-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <img
              src="https://images.pexels.com/photos/34710240/pexels-photo-34710240.jpeg?auto=compress&cs=tinysrgb&w=1000&h=750&fit=crop"
              alt="ورد أحمر في تنسيقات زجاجية أنيقة"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg ring-1 ring-gold/20"
            />
          </aside>

          <form onSubmit={handleSubmit} noValidate className="card-luxe space-y-6 p-6 sm:p-10">
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="الاسم (اختياري)">
                <input
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  autoComplete="name"
                  className="input-luxe"
                  placeholder="اسمك"
                />
              </Field>
              <Field label="رقم التواصل *" error={errors.phone} hint="مثال: 01xxxxxxxxx">
                <input
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  dir="ltr"
                  className={cn("input-luxe text-start", errors.phone && "border-rose-deep")}
                  placeholder="01xxxxxxxxx"
                />
              </Field>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="نوع المناسبة *" error={errors.occasion}>
                <select
                  value={form.occasion}
                  onChange={(e) => update("occasion", e.target.value)}
                  className={cn("input-luxe", errors.occasion && "border-rose-deep")}
                >
                  <option value="">اختر المناسبة</option>
                  {OCCASION_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="نوع الورد *" error={errors.flowerType}>
                <select
                  value={form.flowerType}
                  onChange={(e) => update("flowerType", e.target.value)}
                  className={cn("input-luxe", errors.flowerType && "border-rose-deep")}
                >
                  <option value="">اختر نوع الورد</option>
                  {FLOWER_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="اللون المفضل">
                <input
                  value={form.color}
                  onChange={(e) => update("color", e.target.value)}
                  className="input-luxe"
                  placeholder="مثال: وردي باهت مع أبيض"
                />
              </Field>
              <Field label="الميزانية التقريبية *" error={errors.budget}>
                <select
                  value={form.budget}
                  onChange={(e) => update("budget", e.target.value)}
                  className={cn("input-luxe", errors.budget && "border-rose-deep")}
                >
                  <option value="">اختر الميزانية</option>
                  {BUDGETS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="وصف الطلب *" error={errors.description} hint="اكتب تفاصيل التصميم، الحجم، الشريط، البطاقة، وموعد التسليم إن وُجد.">
              <textarea
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
                rows={5}
                maxLength={1000}
                className={cn("input-luxe resize-none", errors.description && "border-rose-deep")}
                placeholder="صِف الطلب بالتفصيل…"
              />
            </Field>

            {submitted && (
              <div className="rounded-2xl bg-sage-light/70 p-4 text-sm leading-7 text-forest-deep">
                تم فتح WhatsApp برسالة طلبك. أرسل الرسالة من التطبيق لإكمال الطلب مع المحل. إن لم يُفتح التطبيق،
                استخدم الزر أدناه.
              </div>
            )}

            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="submit" className="btn-whatsapp flex-1 !py-4">
                <Send size={18} />
                إرسال الطلب عبر WhatsApp
              </button>
              {submitted && (
                <button type="button" onClick={openWhatsApp} className="btn-outline">
                  <MessageCircle size={18} />
                  إعادة فتح WhatsApp
                </button>
              )}
            </div>
            <p className="text-center text-xs leading-6 text-muted">
              سيتم التواصل معك عبر WhatsApp لتأكيد التصميم والسعر النهائي.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
