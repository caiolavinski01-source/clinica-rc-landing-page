import FadeUp from "./FadeUp";

const INDICATORS = [
  "Avaliação sempre individual",
  "Planejamento facial personalizado",
  "Foco em resultados naturais",
];

export default function DoctorSection() {
  return (
    <section id="dra-raiza" className="bg-ivory py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-12 md:gap-8 md:px-10">
        <FadeUp className="md:col-span-5">
          <div className="arch-frame-top aspect-[3/4] w-full bg-blush">
            <img
              src="/images/dra-raiza-hero.webp"
              alt="Dra. Raiza atendendo na Clínica RC"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </FadeUp>

        <FadeUp delay={0.15} className="md:col-span-7">
          <div className="divider-arch mb-6" />
          <h2 className="font-display text-3xl leading-tight text-espresso md:text-[2.75rem]">
            Mais do que procedimentos. Um olhar{" "}
            <span className="italic text-bronze">individual</span> para cada
            rosto.
          </h2>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-espresso/70 md:text-base">
            Na Clínica RC, cada atendimento começa com uma escuta atenta. A
            Dra. Raiza acredita que a beleza verdadeira nasce do respeito às
            características próprias de cada pessoa — por isso, cada
            planejamento é construído de forma individual, unindo técnica,
            segurança e sensibilidade estética.
          </p>

          <ul className="mt-9 flex flex-col gap-4 border-t border-espresso/10 pt-8 sm:flex-row sm:gap-10">
            {INDICATORS.map((item) => (
              <li
                key={item}
                className="text-[13px] font-medium uppercase tracking-wide text-espresso/60"
              >
                {item}
              </li>
            ))}
          </ul>
        </FadeUp>
      </div>
    </section>
  );
}
