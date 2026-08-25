import FadeUp from "./FadeUp";

const POINTS = [
  "Incômodo com os sinais do tempo na pele",
  "Sensação de rosto cansado, mesmo descansada",
  "Lábios sem definição ou volume",
  "Perda de firmeza e contorno facial",
  "Vontade de melhorar a harmonia dos traços",
  "Desejo de se cuidar sem perder a sua essência",
];

export default function PainPoints() {
  return (
    <section className="bg-blush/40 py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center md:px-10">
        <FadeUp>
          <h2 className="font-display text-3xl leading-tight text-espresso md:text-[2.75rem]">
            Você não precisa mudar quem você é para se sentir{" "}
            <span className="italic text-bronze">ainda mais bonita</span>.
          </h2>
        </FadeUp>

        <FadeUp delay={0.1}>
          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-espresso/70 md:text-base">
            Muitas mulheres chegam até a Clínica RC com pequenos incômodos que
            afetam a autoestima no dia a dia. Reconhecer isso é o primeiro
            passo para um cuidado mais consciente e natural.
          </p>
        </FadeUp>

        <FadeUp delay={0.2}>
          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-x-8 gap-y-5 text-left sm:grid-cols-2">
            {POINTS.map((point) => (
              <div key={point} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <span className="text-[15px] leading-snug text-espresso/75">
                  {point}
                </span>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
