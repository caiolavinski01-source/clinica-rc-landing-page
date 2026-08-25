import FadeUp from "./FadeUp";

const ITEMS = [
  {
    title: "Atendimento personalizado",
    text: "Cada paciente é avaliado individualmente, do primeiro contato ao acompanhamento.",
  },
  {
    title: "Planejamento individual",
    text: "O tratamento é pensado de acordo com as características e objetivos de cada pessoa.",
  },
  {
    title: "Naturalidade",
    text: "A proposta é valorizar os traços, sem criar resultados artificiais.",
  },
  {
    title: "Tecnologia e técnica",
    text: "Uso de recursos e protocolos adequados à avaliação de cada paciente.",
  },
];

export default function Differentials() {
  return (
    <section className="bg-espresso py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeUp className="mx-auto max-w-xl text-center">
          <h2 className="font-display text-3xl leading-tight text-ivory md:text-[2.75rem]">
            Por que escolher a{" "}
            <span className="italic text-bronze">Clínica RC</span>.
          </h2>
        </FadeUp>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2">
          {ITEMS.map((item, i) => (
            <FadeUp key={item.title} delay={i * 0.08}>
              <div className="border-t border-ivory/15 pt-6">
                <h3 className="font-display text-xl text-ivory">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-ivory/60">
                  {item.text}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
