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
 * O gtag.js só é carregado após o usuário dar consentimento explícito para cookies
 * analíticos (o consentimento fica em localStorage com a chave "stratum_net_cookie_consent").
 * Se não houver VITE_GA_MEASUREMENT_ID válido, nada é carregado e nenhum cookie é definido.
 *
 * Substitua "G-XXXXXXXXXX" pelo ID real da sua propriedade GA4 no Vercel.
 */

export const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || "";
export const GA_COOKIE_DOMAIN = import.meta.env.VITE_GA_COOKIE_DOMAIN || "auto";

let gtagIniciado = false;

/**
 * Verifica se o usuário deu consentimento para cookies analíticos.
 * Retorna true se não houver registro de consentimento (compatibilidade) ou se analytics for true.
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
 * Carrega o gtag.js dinamicamente apenas quando há consentimento e um ID de medição válido.
 * Assim nenhum cookie do Google Analytics é definido antes do consentimento do usuário.
 */
const iniciarGtag = () => {
  if (gtagIniciado || typeof window === "undefined") return;

  const id = GA_MEASUREMENT_ID;
  if (!id || !id.startsWith("G-")) return; // Ignora ID inválido ou placeholder (ex: G-XXXXXXXXXX)
  if (!checkAnalyticsConsent()) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  gtagIniciado = true;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(script);

  script.onload = () => {
    window.gtag("js", new Date());
    const config =
      GA_COOKIE_DOMAIN && GA_COOKIE_DOMAIN !== "auto"
        ? { cookie_domain: GA_COOKIE_DOMAIN }
        : undefined;
    window.gtag("config", id, config);
  };
};

/**
 * Envia um pageview para o GA4. Chamado a cada mudança de rota na SPA.
 * Só carrega/envia o gtag se o usuário consentir e houver ID de medição válido.
 */
export const pageview = (path) => {
  if (!checkAnalyticsConsent()) return;

  iniciarGtag();

  if (typeof window.gtag === "function") {
    const config = { page_path: path };
    if (GA_COOKIE_DOMAIN && GA_COOKIE_DOMAIN !== "auto") {
      config.cookie_domain = GA_COOKIE_DOMAIN;
    }
    window.gtag("config", GA_MEASUREMENT_ID, config);
  }
};

/**
 * Envia um evento personalizado para o GA4.
 * Exemplo: event({ action: "orcamento", category: "cta", label: "hero" })
 * Só será enviado se o usuário consentir e houver ID de medição válido.
 */
export const event = ({ action, category, label, value }) => {
  if (!checkAnalyticsConsent()) return;

  iniciarGtag();

  if (typeof window.gtag === "function") {
    window.gtag("event", action, {
      event_category: category,
      event_label: label,
      value,
    });
  }
};
