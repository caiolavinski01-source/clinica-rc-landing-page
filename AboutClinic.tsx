import FadeUp from "./FadeUp";

export default function AboutClinic() {
  return (
    <section className="bg-blush/40 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
        <FadeUp>
          <h2 className="font-display text-2xl text-espresso md:text-3xl">
            Conheça a Clínica RC
          </h2>
          <p className="mt-6 text-[15px] leading-relaxed text-espresso/70 md:text-base">
            A Clínica RC nasceu do propósito de oferecer um cuidado estético
            próximo e individual, guiado pela Dra. Raiza. Aqui, cada
            atendimento é conduzido com escuta, técnica e respeito à
            identidade de cada paciente — sempre com o objetivo de valorizar
            a beleza natural de cada rosto.
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
