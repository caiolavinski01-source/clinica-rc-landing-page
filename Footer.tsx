import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink, WHATSAPP_MESSAGES, INSTAGRAM_URL, trackEvent } from "../constants";

function InstagramIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-charcoal py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 text-center md:flex-row md:justify-between md:text-left md:px-10">
        <span className="font-display text-xl text-ivory">
          Clínica <span className="italic text-bronze">RC</span>
        </span>

        <div className="flex items-center gap-6">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram da Clínica RC"
            className="text-ivory/60 transition-colors hover:text-bronze"
          >
            <InstagramIcon />
          </a>
          <a
            href={buildWhatsAppLink(WHATSAPP_MESSAGES.navbar)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("click_whatsapp", { placement: "footer" })}
            aria-label="WhatsApp da Clínica RC"
            className="text-ivory/60 transition-colors hover:text-bronze"
          >
            <MessageCircle size={20} strokeWidth={1.5} />
          </a>
        </div>

        <div className="flex gap-6 text-[12px] uppercase tracking-widest2 text-ivory/40">
          <a href="#" className="transition-colors hover:text-ivory/70">
            Política de Privacidade
          </a>
          <a href="#" className="transition-colors hover:text-ivory/70">
            Termos de Uso
          </a>
        </div>
      </div>

      <p className="mt-10 text-center text-[12px] text-ivory/30">
        © 2026 Clínica RC — Todos os direitos reservados.
      </p>
    </footer>
  );
}
