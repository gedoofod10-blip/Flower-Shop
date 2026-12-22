import { useState, type FormEvent } from "react";
import { MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { store } from "../data/store";
import { useSeo } from "../hooks/useSeo";
import { contactMessage, generalMessage, whatsappLink } from "../lib/whatsapp";
import LocationMap from "../components/LocationMap";

export default function Contact() {
  useSeo({
    title: "تواصل معنا | Flower Shop – الدقي، الجيزة",
    description:
      "تواصل مع Flower Shop في الدقي بالجيزة عبر الهاتف أو WhatsApp، واعرف عنوان المحل على خريطة Google وطريقة الوصول إليه.",
    path: "/contact",
  });

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (message.trim().length < 3) {
      setError("يرجى كتابة رسالتك أولًا");
      return;
    }
    setError("");
    window.open(whatsappLink(contactMessage(name.trim(), message.trim())), "_blank", "noopener,noreferrer");
  };

  const cards = [
    {
      icon: Phone,
      title: "اتصل بنا",
      content: (
        <a href={`tel:${store.phoneTel}`} dir="ltr" className="text-lg font-bold text-forest-deep transition hover:text-gold-deep">
          {store.phoneDisplay}
        </a>
      ),
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      content: (
        <a
          href={whatsappLink(generalMessage())}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-bold text-forest transition hover:text-gold-deep"
        >
          راسلنا مباشرة ←
        </a>
      ),
    },
    {
      icon: MapPin,
      title: "العنوان",
      content: (
        <a href={store.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm leading-7 text-ink/80 transition hover:text-gold-deep">
          {store.address.full}
        </a>
      ),
    },
  ];

  const socials = [
    { label: "Facebook", href: store.social.facebook },
    { label: "Instagram", href: store.social.instagram },
    { label: "TikTok", href: store.social.tiktok },
  ].filter((s) => s.href);

  return (
    <>
      <section className="border-b border-gold/20 bg-cream/70">
        <div className="container-x py-14 text-center md:py-20">
          <p className="eyebrow">Contact Us</p>
          <h1 className="mt-3 text-4xl font-bold text-forest-deep sm:text-5xl">تواصل معنا</h1>
          <div className="gold-divider mt-5 text-gold">✦</div>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted">
            يسعدنا استقبال استفساراتكم وطلباتكم. تواصلوا معنا بالطريقة التي تناسبكم.
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <div key={c.title} className="card-luxe flex flex-col gap-4 p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-gold">
                <c.icon size={22} />
              </span>
              <p className="text-sm font-bold text-gold-deep">{c.title}</p>
              {c.content}
            </div>
          ))}
        </div>

        <div className="container-x mt-10 grid gap-10 lg:grid-cols-2">
          <form onSubmit={handleSubmit} noValidate className="card-luxe space-y-6 p-7 sm:p-10">
            <div>
              <h2 className="text-3xl font-bold text-forest-deep">أرسل لنا رسالة</h2>
              <p className="mt-2 text-sm leading-7 text-muted">
                ستُفتح محادثة WhatsApp برسالتك جاهزة للإرسال إلى المحل.
              </p>
            </div>
            <label className="block space-y-2">
              <span className="text-sm font-bold text-forest-deep">الاسم</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                className="input-luxe"
                placeholder="اسمك"
              />
            </label>
            <label className="block space-y-2">
              <span className="text-sm font-bold text-forest-deep">رسالتك *</span>
              <textarea
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setError("");
                }}
                rows={5}
                maxLength={800}
                className="input-luxe resize-none"
                placeholder="اكتب استفسارك هنا…"
              />
              {error && <span className="block text-xs font-semibold text-rose-deep">{error}</span>}
            </label>
            <button type="submit" className="btn-whatsapp w-full !py-4">
              <Send size={18} />
              إرسال عبر WhatsApp
            </button>
          </form>

          <div className="flex flex-col justify-between gap-8 rounded-3xl bg-forest p-7 text-ivory sm:p-10">
            <div className="space-y-4">
              <p className="eyebrow !text-gold-light">ساعات الاستقبال</p>
              <h2 className="text-3xl font-bold">نحن بانتظارك في الدقي</h2>
              <p className="text-sm leading-8 text-ivory/80">
                {store.workingHoursAr || "للاستفسار عن مواعيد الزيارة، تواصل معنا عبر الهاتف أو WhatsApp."}
              </p>
            </div>

            {socials.length > 0 ? (
              <div className="space-y-4">
                <p className="text-sm font-bold text-gold-light">تابعنا على</p>
                <div className="flex flex-wrap gap-3">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-gold/40 px-5 py-2 text-sm font-semibold transition hover:bg-gold hover:text-forest-deep"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-sm text-ivory/60">تابعنا على وسائل التواصل قريبًا.</p>
            )}
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-x">
          <LocationMap />
        </div>
      </section>

    </>
  );
}
