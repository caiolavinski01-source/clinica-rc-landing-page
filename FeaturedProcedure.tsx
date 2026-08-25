import FadeUp from "./FadeUp";
import { buildWhatsAppLink, WHATSAPP_MESSAGES, trackEvent } from "../constants";

const BENEFITS = [
  "Avaliação individual antes de qualquer indicação",
  "Protocolo ajustado às características do seu rosto",
  "Acompanhamento próximo em todas as etapas",
];

export default function FeaturedProcedure() {
  return (
    <section className="bg-blush/40 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-12 md:gap-10 md:px-10">
        <FadeUp className="md:col-span-6">
          <div className="arch-frame aspect-[4/5] w-full max-w-md bg-white/40 md:max-w-none">
            <img
              src="/images/resultado-facial-masculino.webp"
              alt="Resultado de protocolo de harmonização facial"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </FadeUp>

        <FadeUp delay={0.15} className="md:col-span-6">
          <p className="mb-4 text-[12px] font-semibold uppercase tracking-widest2 text-gold">
            Procedimento em destaque
          </p>
          <h2 className="font-display text-3xl leading-tight text-espresso md:text-[2.5rem]">
            Um tratamento pensado{" "}
            <span className="italic text-bronze">para você</span>.
          </h2>
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-espresso/70 md:text-base">
            [INSERIR DESCRIÇÃO DO PROTOCOLO EM DESTAQUE — este espaço pode
            apresentar o tratamento mais representativo da Clínica RC no
            momento, com uma explicação curta sobre como ele é conduzido.]
          </p>

          <ul className="mt-8 flex flex-col gap-3">
            {BENEFITS.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <span className="text-[15px] text-espresso/75">{b}</span>
              </li>
            ))}
          </ul>

          <a
            href={buildWhatsAppLink(WHATSAPP_MESSAGES.procedimentos)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("view_procedimento", { placement: "featured" })
            }
            className="mt-10 inline-block rounded-full bg-espresso px-8 py-4 text-[13px] font-semibold uppercase tracking-widest2 text-ivory transition-colors hover:bg-charcoal"
          >
            Quero Saber Mais
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
