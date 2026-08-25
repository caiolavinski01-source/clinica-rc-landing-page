import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink, WHATSAPP_MESSAGES, trackEvent } from "../constants";

export default function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppLink(WHATSAPP_MESSAGES.floating)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("click_whatsapp", { placement: "floating" })}
      aria-label="Falar no WhatsApp com a Clínica RC"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-espresso text-ivory shadow-lg shadow-espresso/20 transition-transform duration-300 hover:scale-105 focus-visible:scale-105 md:h-16 md:w-16"
    >
      <MessageCircle size={26} strokeWidth={1.75} />
    </a>
  );
}
