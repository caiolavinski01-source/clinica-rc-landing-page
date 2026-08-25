import FadeUp from "./FadeUp";

export default function ClinicExperience() {
  return (
    <section id="clinica" className="bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12">
          <FadeUp className="md:col-span-7 md:pr-10">
            <div className="divider-arch mb-6" />
            <h2 className="font-display text-3xl leading-tight text-espresso md:text-[2.75rem]">
              Um espaço pensado{" "}
              <span className="italic text-bronze">para você</span>.
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-espresso/70 md:text-base">
              A Clínica RC foi construída para oferecer uma experiência
              tranquila e acolhedora, do momento em que você chega até o
              acompanhamento após cada procedimento — com tecnologia adequada
              e atenção a cada detalhe.
            </p>
          </FadeUp>

          <FadeUp delay={0.15} className="md:col-span-5">
            <div className="arch-frame-top aspect-[3/4] w-full bg-blush">
              <img
                src="/images/dra-raiza-clinica.webp"
                alt="Dra. Raiza dentro da Clínica RC, com equipamento de tratamento facial"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
