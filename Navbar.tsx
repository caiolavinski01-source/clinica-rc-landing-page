import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { buildWhatsAppLink, WHATSAPP_MESSAGES, trackEvent } from "../constants";

const LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "A Dra. Raiza", href: "#dra-raiza" },
  { label: "Procedimentos", href: "#procedimentos" },
  { label: "Resultados", href: "#resultados" },
  { label: "Clínica", href: "#clinica" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-40 w-full transition-all duration-500 ${
        scrolled ? "bg-ivory/90 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <a href="#inicio" className="font-display text-xl tracking-wide text-espresso">
          Clínica <span className="italic text-gold">RC</span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium uppercase tracking-widest2 text-espresso/70 transition-colors hover:text-espresso"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={buildWhatsAppLink(WHATSAPP_MESSAGES.navbar)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("click_agendamento", { placement: "navbar" })}
          className="hidden rounded-full bg-espresso px-6 py-3 text-[12px] font-semibold uppercase tracking-widest2 text-ivory transition-colors hover:bg-charcoal lg:inline-block"
        >
          Agendar Avaliação
        </a>

        <button
          onClick={() => setOpen(true)}
          aria-label="Abrir menu"
          className="text-espresso lg:hidden"
        >
          <Menu size={26} strokeWidth={1.5} />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-ivory px-6 py-6 lg:hidden">
          <div className="flex items-center justify-between">
            <span className="font-display text-xl text-espresso">
              Clínica <span className="italic text-gold">RC</span>
            </span>
            <button onClick={() => setOpen(false)} aria-label="Fechar menu" className="text-espresso">
              <X size={26} strokeWidth={1.5} />
            </button>
          </div>

          <nav className="mt-14 flex flex-col gap-7">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-2xl text-espresso"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={buildWhatsAppLink(WHATSAPP_MESSAGES.navbar)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackEvent("click_agendamento", { placement: "mobile_menu" });
              setOpen(false);
            }}
            className="mt-auto rounded-full bg-espresso px-6 py-4 text-center text-[13px] font-semibold uppercase tracking-widest2 text-ivory"
          >
            Agendar Avaliação
          </a>
        </div>
      )}
    </header>
  );
}
