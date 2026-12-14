/**
 * Google Analytics 4 (GA4) - StratumNet
 *
 * Configure o ID de medição em .env:
 *   VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
 *
 * Substitua "G-XXXXXXXXXX" pelo ID real da sua propriedade GA4.
 */

export const GA_MEASUREMENT_ID =
  import.meta.env.VITE_GA_MEASUREMENT_ID || "G-XXXXXXXXXX";

/**
 * Envia um pageview para o GA4. Chamado a cada mudança de rota na SPA.
 */
export const pageview = (path) => {
  if (typeof window.gtag === "function") {
    window.gtag("config", GA_MEASUREMENT_ID, {
      page_path: path,
    });
  }
};

/**
 * Envia um evento personalizado para o GA4.
 * Exemplo: event({ action: "orcamento", category: "cta", label: "hero" })
 */
export const event = ({ action, category, label, value }) => {
  if (typeof window.gtag === "function") {
    window.gtag("event", action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};
