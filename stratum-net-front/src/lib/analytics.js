/**
 * Google Analytics 4 (GA4) - StratumNet
 *
 * ⚠️ IMPORTANTE: Para funcionar corretamente no Vercel, configure as variáveis de ambiente:
 *
 * 1. No painel do Vercel: Settings > Environment Variables
 *
 * 2. Configure:
 *    - VITE_GA_MEASUREMENT_ID: Seu ID de medição GA4 (ex: G-ABC123DEF456)
 *    - VITE_GA_COOKIE_DOMAIN: (Opcional) Domínio do cookie, ex: .stratum-net.vercel.app
 *      Deixe em branco ou "auto" para o GA4 detectar automaticamente
 *
 * 3. Após configurar, faça um novo deploy no Vercel.
 *
 * ⚠️ CONSENTIMENTO DE COOKIES:
 * Este módulo respeita a escolha do usuário sobre cookies analíticos.
 * O consentimento é armazenado em localStorage com a chave "stratum_net_cookie_consent".
 * Se o usuário negar consentimento analítico, o pageview e eventos não serão enviados.
 *
 * Substitua "G-XXXXXXXXXX" pelo ID real da sua propriedade GA4.
 * Se não especificar VITE_GA_COOKIE_DOMAIN, usará "auto" (padrão do GA4).
 */

export const GA_MEASUREMENT_ID =
  import.meta.env.VITE_GA_MEASUREMENT_ID || "G-XXXXXXXXXX";

export const GA_COOKIE_DOMAIN =
  import.meta.env.VITE_GA_COOKIE_DOMAIN || "auto";

/**
 * Verifica se o usuário deu consentimento para cookies analíticos.
 * Retorna true se não houver registro de consentimento (para compatibilidade com páginas
 * que podem ser carregadas antes do modal ser exibido) ou se o consentimento for true.
 * Retorna false apenas se o usuário explicitamente recusou analytics.
 */
const checkAnalyticsConsent = () => {
  if (typeof window === "undefined") return true; // Do servidor, permite

  try {
    const stored = localStorage.getItem("stratum_net_cookie_consent");
    if (!stored) return true; // Nenhum consentimento salvo, permite para compatibilidade

    const data = JSON.parse(stored);
    return data.analytics !== false; // Se analytics for true ou undefined, permite
  } catch (e) {
    console.error("Erro ao verificar consentimento de cookie:", e);
    return true; // Em caso de erro, permite
  }
};

/**
 * Envia um pageview para o GA4. Chamado a cada mudança de rota na SPA.
 */
export const pageview = (path) => {
  // Só envia pageview se o usuário consentir analytics
  if (typeof window.gtag === "function" && checkAnalyticsConsent()) {
    const config = {
      page_path: path,
    };

    // Adiciona cookie_domain se for diferente de "auto" ou se estiver configurado
    if (GA_COOKIE_DOMAIN && GA_COOKIE_DOMAIN !== "auto") {
      config.cookie_domain = GA_COOKIE_DOMAIN;
    }

    window.gtag("config", GA_MEASUREMENT_ID, config);
  }
};

/**
 * Envia um evento personalizado para o GA4.
 * Exemplo: event({ action: "orcamento", category: "cta", label: "hero" })
 * Este evento só será enviado se o usuário consentir analytics.
 */
export const event = ({ action, category, label, value }) => {
  if (typeof window.gtag === "function" && checkAnalyticsConsent()) {
    window.gtag("event", action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};
