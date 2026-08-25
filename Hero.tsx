import { motion } from "framer-motion";
import { buildWhatsAppLink, WHATSAPP_MESSAGES, trackEvent } from "../constants";

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-ivory pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blush/60 blur-3xl md:h-96 md:w-96" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-2 md:gap-10 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-2 md:order-1"
        >
          <p className="mb-5 text-[12px] font-semibold uppercase tracking-widest2 text-gold">
            Clínica RC · Estética Avançada
          </p>

          <h1 className="font-display text-[2.6rem] leading-[1.08] text-espresso md:text-6xl">
            Realce a sua beleza com{" "}
            <span className="italic text-bronze">naturalidade</span>, precisão
            e estratégia.
          </h1>

          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-espresso/70 md:text-base">
            Tratamentos personalizados para valorizar seus traços, cuidar da
            sua pele e proporcionar resultados que respeitam a sua
            individualidade.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={buildWhatsAppLink(WHATSAPP_MESSAGES.hero)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("click_agendamento", { placement: "hero" })}
              className="rounded-full bg-espresso px-8 py-4 text-center text-[13px] font-semibold uppercase tracking-widest2 text-ivory transition-transform duration-300 hover:scale-[1.02] hover:bg-charcoal"
            >
              Quero Agendar Minha Avaliação
            </a>
            <a
              href="#procedimentos"
              className="text-center text-[13px] font-semibold uppercase tracking-widest2 text-espresso underline decoration-gold decoration-2 underline-offset-8 transition-colors hover:text-bronze"
            >
              Conhecer Procedimentos
            </a>
          </div>

          <p className="mt-10 text-[12px] uppercase tracking-widest2 text-espresso/50">
            Atendimento personalizado · Avaliação individual · Resultados naturais
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
          className="order-1 md:order-2"
        >
          <div className="arch-frame mx-auto aspect-[4/5] w-full max-w-md bg-blush">
            <img
              src="/images/dra-raiza-hero.webp"
              alt="Dra. Raiza, especialista em estética facial da Clínica RC"
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
