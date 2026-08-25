// ============================================================
// CONFIGURAÇÃO CENTRAL — CLÍNICA RC | DRA. RAIZA
// Preencha os valores reais antes de publicar em produção.
// ============================================================

// Insira o número de WhatsApp da clínica no formato internacional,
// sem espaços ou símbolos. Ex: "5511999999999"
export const WHATSAPP_NUMBER = "INSERIR_NUMERO";

// Instagram oficial informado pelo cliente
export const INSTAGRAM_URL = "https://www.instagram.com/clinicadraraiza/";

// IDs de tracking — preencher quando as contas estiverem criadas
export const META_PIXEL_ID = "";
export const GOOGLE_TAG_ID = "";
export const GA_MEASUREMENT_ID = "";

// Dados institucionais — preencher somente quando fornecidos pelo cliente
export const CLINIC_ADDRESS = "[INSERIR ENDEREÇO]";
export const CLINIC_PHONE = "[INSERIR TELEFONE]";
export const CLINIC_CRM = "[INSERIR CRM]";

/**
 * Monta um link de WhatsApp com mensagem pré-preenchida.
 * Mantém toda a lógica de link em um único lugar, como pede o briefing.
 */
export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

export const WHATSAPP_MESSAGES = {
  hero: "Olá! Gostaria de agendar uma avaliação na Clínica RC com a Dra. Raiza.",
  procedimentos: "Olá! Vi os procedimentos da Clínica RC e gostaria de mais informações.",
  resultados: "Olá! Vi os resultados da Clínica RC e gostaria de agendar uma avaliação.",
  ctaIntermediario: "Olá! Quero agendar minha avaliação na Clínica RC.",
  faq: "Olá! Fiquei com uma dúvida e gostaria de falar com a Clínica RC.",
  ctaFinal: "Olá! Quero agendar minha avaliação com a Dra. Raiza na Clínica RC.",
  navbar: "Olá! Gostaria de agendar uma avaliação na Clínica RC.",
  floating: "Olá! Vim pelo site e gostaria de falar com a Clínica RC.",
} as const;

/**
 * Dispara eventos de conversão para GA / GTM / Meta Pixel, quando configurados.
 * Não faz nada em ambiente de desenvolvimento ou se os IDs não estiverem preenchidos.
 */
export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  };
  try {
    w.gtag?.("event", eventName, params);
    w.fbq?.("trackCustom", eventName, params);
  } catch {
    // tracking nunca deve quebrar a experiência do usuário
  }
}
