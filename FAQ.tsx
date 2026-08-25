import { useState } from "react";
import { ChevronDown } from "lucide-react";
import FadeUp from "./FadeUp";
import { buildWhatsAppLink, WHATSAPP_MESSAGES, trackEvent } from "../constants";

const QUESTIONS = [
  {
    q: "Como funciona a avaliação?",
    a: "A avaliação é individual e presencial. A Dra. Raiza analisa suas características faciais, ouve seus objetivos e, a partir disso, monta um plano de tratamento personalizado.",
  },
  {
    q: "Como saber qual procedimento é indicado para mim?",
    a: "A indicação depende de uma avaliação profissional. Não há um procedimento padrão — cada plano é definido conforme a análise individual de cada paciente.",
  },
  {
    q: "Os tratamentos são personalizados?",
    a: "Sim. Todos os planos de tratamento na Clínica RC são construídos a partir da avaliação individual de cada paciente, respeitando suas características e objetivos.",
  },
  {
    q: "Como funciona o agendamento?",
    a: "O agendamento é feito diretamente pelo WhatsApp da Clínica RC. Basta clicar em qualquer botão de agendamento do site para iniciar a conversa.",
  },
  {
    q: "Quanto tempo dura cada procedimento?",
    a: "O tempo varia de acordo com o procedimento e o planejamento definido na avaliação. Esse detalhe é explicado individualmente pela Dra. Raiza durante a consulta.",
  },
  {
    q: "Os resultados são imediatos?",
    a: "Alguns procedimentos apresentam resultado perceptível logo após a sessão, enquanto outros evoluem gradualmente. Isso também depende da avaliação individual de cada caso.",
  },
  {
    q: "Como faço para falar com a Clínica RC?",
    a: "O canal principal de contato é o WhatsApp. Você pode clicar em qualquer um dos botões de agendamento espalhados pelo site para falar diretamente com a equipe.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-blush/40 py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <FadeUp className="text-center">
          <div className="divider-arch mx-auto mb-6" />
          <h2 className="font-display text-3xl leading-tight text-espresso md:text-[2.75rem]">
            Perguntas frequentes
          </h2>
        </FadeUp>

        <div className="mt-14 flex flex-col divide-y divide-espresso/10 border-y border-espresso/10">
          {QUESTIONS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.q}>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-lg text-espresso md:text-xl">
                    {item.q}
                  </span>
                  <ChevronDown
                    size={20}
                    strokeWidth={1.5}
                    className={`shrink-0 text-gold transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid overflow-hidden transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                  style={{ display: "grid" }}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="max-w-2xl text-[14px] leading-relaxed text-espresso/70">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <FadeUp className="mt-12 text-center">
          <p className="text-[14px] text-espresso/60">
            Não encontrou sua dúvida?
          </p>
          <a
            href={buildWhatsAppLink(WHATSAPP_MESSAGES.faq)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("click_whatsapp", { placement: "faq" })}
            className="mt-3 inline-block text-[13px] font-semibold uppercase tracking-widest2 text-espresso underline decoration-gold decoration-2 underline-offset-8"
          >
            Falar no WhatsApp
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
