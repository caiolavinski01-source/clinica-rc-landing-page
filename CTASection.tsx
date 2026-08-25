import FadeUp from "./FadeUp";
import { buildWhatsAppLink, trackEvent } from "../constants";

type Props = {
  headline: string;
  text: string;
  buttonLabel: string;
  whatsappMessage: string;
  variant?: "intermediate" | "final";
  eventPlacement: string;
};

export default function CTASection({
  headline,
  text,
  buttonLabel,
  whatsappMessage,
  variant = "intermediate",
  eventPlacement,
}: Props) {
  const isFinal = variant === "final";

  return (
    <section
      className={`relative overflow-hidden py-24 md:py-32 ${
        isFinal ? "bg-espresso" : "bg-bronze/25"
      }`}
    >
      {isFinal && (
        <div className="absolute inset-0">
          <img
            src="/images/dra-raiza-hero.webp"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-15"
          />
        </div>
      )}

      <div className="relative mx-auto max-w-2xl px-6 text-center md:px-10">
        <FadeUp>
          <h2
            className={`font-display text-3xl leading-tight md:text-[2.75rem] ${
              isFinal ? "text-ivory" : "text-espresso"
            }`}
          >
            {headline}
          </h2>
          <p
            className={`mt-5 text-[15px] leading-relaxed md:text-base ${
              isFinal ? "text-ivory/70" : "text-espresso/70"
            }`}
          >
            {text}
          </p>

          <a
            href={buildWhatsAppLink(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("click_agendamento", { placement: eventPlacement })
            }
            className={`mt-9 inline-block rounded-full px-9 py-4 text-[13px] font-semibold uppercase tracking-widest2 transition-transform duration-300 hover:scale-[1.02] ${
              isFinal
                ? "bg-ivory text-espresso"
                : "bg-espresso text-ivory hover:bg-charcoal"
            }`}
          >
            {buttonLabel}
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
