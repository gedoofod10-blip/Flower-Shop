import { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { store } from "../data/store";

interface Props {
  url: string;
  title: string;
}

/** أزرار مشاركة المنتج على WhatsApp وFacebook وX ونسخ الرابط */
export default function ShareButtons({ url, title }: Props) {
  const [copied, setCopied] = useState(false);
  const text = `${title} – ${store.name}`;

  const links = [
    {
      label: "WhatsApp",
      href: `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`,
    },
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    },
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
    },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* المتصفح لا يدعم النسخ */
    }
  };

  const nativeShare = async () => {
    try {
      await navigator.share({ title, text, url });
    } catch {
      /* تم الإلغاء */
    }
  };

  const canNativeShare = typeof navigator !== "undefined" && "share" in navigator;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="me-1 text-sm font-semibold text-muted">شارك:</span>
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-forest/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-forest transition hover:border-forest hover:bg-forest hover:text-ivory"
        >
          {l.label}
        </a>
      ))}
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center gap-1.5 rounded-full border border-forest/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-forest transition hover:border-forest hover:bg-forest hover:text-ivory"
      >
        {copied ? <Check size={14} /> : <Link2 size={14} />}
        {copied ? "تم نسخ الرابط" : "نسخ الرابط"}
      </button>
      {canNativeShare && (
        <button
          type="button"
          onClick={nativeShare}
          className="inline-flex items-center gap-1.5 rounded-full border border-forest/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-forest transition hover:border-forest hover:bg-forest hover:text-ivory"
        >
          <Share2 size={14} />
          مشاركة
        </button>
      )}
    </div>
  );
}
