import { MessageCircle } from "lucide-react";
import { generalMessage, whatsappLink } from "../lib/whatsapp";

/** زر WhatsApp عائم يظهر في كل الصفحات */
export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(generalMessage())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل معنا عبر WhatsApp"
      className="fixed bottom-5 end-5 z-50 flex items-center gap-2 rounded-full bg-[#25d366] py-3 ps-3.5 pe-5 text-white shadow-xl shadow-green-900/30 transition duration-300 hover:scale-105 hover:bg-[#1ebe5a]"
    >
      <span className="relative flex h-7 w-7 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-white/40" />
        <MessageCircle size={24} className="relative" />
      </span>
      <span className="hidden text-sm font-bold sm:inline">تواصل معنا</span>
    </a>
  );
}
