import { Quote } from "lucide-react";
import FadeUp from "./FadeUp";

// NUNCA inventar depoimentos reais. Substitua os itens abaixo pelos
// depoimentos autorizados pelos pacientes (prints de WhatsApp, avaliações
// do Google ou vídeos podem ser adicionados nesta mesma estrutura).
const TESTIMONIALS = [
  {
    quote: "[INSERIR DEPOIMENTO REAL AQUI]",
    name: "[Nome da paciente]",
    procedure: "[Procedimento, quando autorizado]",
  },
  {
    quote: "[INSERIR DEPOIMENTO REAL AQUI]",
    name: "[Nome da paciente]",
    procedure: "[Procedimento, quando autorizado]",
  },
  {
    quote: "[INSERIR DEPOIMENTO REAL AQUI]",
    name: "[Nome da paciente]",
    procedure: "[Procedimento, quando autorizado]",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeUp className="mx-auto max-w-xl text-center">
          <div className="divider-arch mx-auto mb-6" />
          <h2 className="font-display text-3xl leading-tight text-espresso md:text-[2.75rem]">
            A experiência de quem já passou pela{" "}
            <span className="italic text-bronze">Clínica RC</span>.
          </h2>
        </FadeUp>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <FadeUp key={i} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-espresso/10 bg-white/40 p-8">
                <Quote size={22} className="mb-4 text-gold" strokeWidth={1.5} />
                <p className="flex-1 text-[14px] italic leading-relaxed text-espresso/70">
                  {t.quote}
                </p>
                <div className="mt-6 border-t border-espresso/10 pt-4">
                  <p className="text-[13px] font-semibold text-espresso">
                    {t.name}
                  </p>
                  <p className="text-[12px] text-espresso/50">{t.procedure}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
