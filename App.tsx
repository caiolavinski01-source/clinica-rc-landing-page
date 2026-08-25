import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DoctorSection from "./components/DoctorSection";
import PainPoints from "./components/PainPoints";
import Procedures from "./components/Procedures";
import FeaturedProcedure from "./components/FeaturedProcedure";
import BeforeAfter from "./components/BeforeAfter";
import Differentials from "./components/Differentials";
import ClinicExperience from "./components/ClinicExperience";
import AboutClinic from "./components/AboutClinic";
import Testimonials from "./components/Testimonials";
import CTASection from "./components/CTASection";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import { WHATSAPP_MESSAGES } from "./constants";

export default function App() {
  return (
    <div className="min-h-screen bg-ivory">
      <Navbar />
      <main>
        <Hero />
        <DoctorSection />
        <PainPoints />
        <Procedures />
        <FeaturedProcedure />
        <BeforeAfter />
        <Differentials />
        <ClinicExperience />
        <AboutClinic />
        <Testimonials />
        <CTASection
          headline="Está pronta para começar a cuidar de você?"
          text="Agende uma avaliação e descubra quais tratamentos fazem sentido para os seus objetivos."
          buttonLabel="Agendar Minha Avaliação"
          whatsappMessage={WHATSAPP_MESSAGES.ctaIntermediario}
          variant="intermediate"
          eventPlacement="cta_intermediario"
        />
        <FAQ />
        <CTASection
          headline="Sua melhor versão começa com um plano pensado para você."
          text="Fale agora com a Clínica RC e agende sua avaliação com a Dra. Raiza."
          buttonLabel="Quero Agendar Minha Avaliação"
          whatsappMessage={WHATSAPP_MESSAGES.ctaFinal}
          variant="final"
          eventPlacement="cta_final"
        />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
