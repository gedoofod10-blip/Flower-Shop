import { Clock, MapPin, MessageCircle, Phone, Navigation } from "lucide-react";
import { store } from "../data/store";
import { generalMessage, whatsappLink } from "../lib/whatsapp";

/** قسم الموقع: العنوان، أزرار الاتصال والخرائط، وخريطة Google */
export default function LocationMap() {
  return (
    <div className="grid overflow-hidden rounded-3xl bg-white ring-1 ring-forest/10 shadow-sm lg:grid-cols-5">
      <div className="flex flex-col gap-6 p-6 sm:p-8 lg:col-span-2 lg:p-10">
        <div className="space-y-2">
          <p className="eyebrow">زرنا في الدقي</p>
          <h3 className="text-2xl font-bold text-forest-deep sm:text-3xl">{store.name}</h3>
        </div>

        <ul className="space-y-4 text-sm text-ink/80">
          <li className="flex gap-3">
            <MapPin size={20} className="mt-0.5 shrink-0 text-gold-deep" />
            <span className="leading-7">{store.address.full}</span>
          </li>
          <li className="flex gap-3">
            <Phone size={20} className="mt-0.5 shrink-0 text-gold-deep" />
            <a href={`tel:${store.phoneTel}`} dir="ltr" className="font-semibold transition hover:text-gold-deep">
              {store.phoneDisplay}
            </a>
          </li>
          {store.workingHoursAr && (
            <li className="flex gap-3">
              <Clock size={20} className="mt-0.5 shrink-0 text-gold-deep" />
              <span>{store.workingHoursAr}</span>
            </li>
          )}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3">
          <a href={store.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <MapPin size={18} />
            فتح في Google Maps
          </a>
          <a href={store.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <Navigation size={18} />
            الاتجاهات
          </a>
          <a href={whatsappLink(generalMessage())} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            <MessageCircle size={18} />
            واتساب
          </a>
        </div>
      </div>

      <div className="relative min-h-[320px] lg:col-span-3">
        <iframe
          title="موقع Flower Shop على خريطة Google"
          src={store.mapsEmbedUrl}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </div>
  );
}
