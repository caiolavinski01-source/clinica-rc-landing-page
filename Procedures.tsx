import FadeUp from "./FadeUp";
import { buildWhatsAppLink, WHATSAPP_MESSAGES, trackEvent } from "../constants";

const PROCEDURES = [
  {
    name: "Harmonização Facial",
    description:
      "Procedimentos personalizados para equilíbrio e harmonia dos traços.",
  },
  {
    name: "Preenchimento Labial",
    description:
      "Valorização do contorno e volume dos lábios, respeitando a proporção facial.",
  },
  {
    name: "Bioestimulação de Colágeno",
    description:
      "Tratamentos voltados para qualidade da pele e estímulo de colágeno.",
  },
  {
    name: "Toxina Botulínica",
    description:
      "Suavização de linhas de expressão dentro de um planejamento facial individual.",
  },
  {
    name: "Tratamentos Faciais",
    description:
      "Protocolos personalizados para melhorar textura, viço e aparência da pele.",
  },
  {
    name: "Ultrassom Microfocado",
    description: "Tecnologia utilizada em protocolos de tratamento facial.",
  },
];

export default function Procedures() {
  return (
    <section id="procedimentos" className="bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <div className="divider-arch mx-auto mb-6" />
          <h2 className="font-display text-3xl leading-tight text-espresso md:text-[2.75rem]">
            Tratamentos pensados para valorizar a sua{" "}
            <span className="italic text-bronze">beleza</span>.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-espresso/70 md:text-base">
            Cada procedimento faz parte de um plano maior — pensado a partir
            da avaliação individual de cada paciente.
          </p>
        </FadeUp>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROCEDURES.map((proc, i) => (
            <FadeUp key={proc.name} delay={i * 0.06}>
              <div className="group h-full rounded-2xl border border-espresso/10 bg-white/40 p-8 transition-colors duration-300 hover:border-gold/50 hover:bg-white/70">
                <span className="mb-5 block h-px w-10 bg-gold transition-all duration-300 group-hover:w-16" />
                <h3 className="font-display text-xl text-espresso">
                  {proc.name}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-espresso/65">
                  {proc.description}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp className="mt-14 text-center">
          <a
            href={buildWhatsAppLink(WHATSAPP_MESSAGES.procedimentos)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("view_procedimento", { placement: "procedures_cta" })
            }
            className="inline-block rounded-full border border-espresso px-8 py-4 text-[13px] font-semibold uppercase tracking-widest2 text-espresso transition-colors duration-300 hover:bg-espresso hover:text-ivory"
          >
            Falar Sobre Meu Caso
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
