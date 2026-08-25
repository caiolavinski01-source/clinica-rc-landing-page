import FadeUp from "./FadeUp";
import { buildWhatsAppLink, WHATSAPP_MESSAGES, trackEvent } from "../constants";

const RESULTS = [
  {
    src: "/images/resultado-labios.webp",
    alt: "Antes e depois de preenchimento labial",
    label: "Preenchimento Labial",
  },
  {
    src: "/images/resultado-facial-feminino.webp",
    alt: "Antes e depois de harmonização facial feminina",
    label: "Harmonização Facial",
  },
  {
    src: "/images/resultado-facial-masculino.webp",
    alt: "Antes e depois de harmonização facial masculina",
    label: "Harmonização Facial",
  },
];

export default function BeforeAfter() {
  return (
    <section id="resultados" className="bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <div className="divider-arch mx-auto mb-6" />
          <h2 className="font-display text-3xl leading-tight text-espresso md:text-[2.75rem]">
            Resultados que valorizam a{" "}
            <span className="italic text-bronze">individualidade</span>.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-espresso/70 md:text-base">
            Cada rosto possui características únicas. Por isso, cada
            planejamento também é único.
          </p>
        </FadeUp>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {RESULTS.map((r, i) => (
            <FadeUp key={r.label + i} delay={i * 0.1}>
              <div className="overflow-hidden rounded-2xl border border-espresso/10 bg-white/40">
                <div className="aspect-[4/3] w-full bg-blush">
                  <img
                    src={r.src}
                    alt={r.alt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[13px] font-semibold uppercase tracking-wide text-espresso/60">
                    {r.label}
                  </span>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.2} className="mt-10 text-center">
          <p className="mx-auto max-w-2xl text-[12px] leading-relaxed text-espresso/45">
            Resultados podem variar de acordo com características
            individuais, avaliação e planejamento de cada paciente.
          </p>
        </FadeUp>

        <FadeUp className="mt-10 text-center">
          <a
            href={buildWhatsAppLink(WHATSAPP_MESSAGES.resultados)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("view_resultados", { placement: "gallery_cta" })
            }
            className="inline-block rounded-full border border-espresso px-8 py-4 text-[13px] font-semibold uppercase tracking-widest2 text-espresso transition-colors duration-300 hover:bg-espresso hover:text-ivory"
          >
            Quero Resultados Assim
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
