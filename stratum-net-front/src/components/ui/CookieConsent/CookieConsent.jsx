import { useState } from "react";
import "./CookieConsent.css"; // Certifique-se de importar o CSS

const CookieConsent = () => {
  const consentKey = "stratum_net_cookie_consent";

  const getConsent = () => {
    if (typeof window === "undefined") return null;
    try {
      const stored = localStorage.getItem(consentKey);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  };

  const [consentGiven, setConsentGiven] = useState(() => {
    const stored = getConsent();
    return stored ? stored.analytics : null;
  });

  const handleConsent = (accepted) => {
    const data = { analytics: accepted, timestamp: new Date().toISOString() };
    try {
      localStorage.setItem(consentKey, JSON.stringify(data));
    } catch (e) {
      console.error("Erro ao salvar consentimento de cookie:", e);
    }
    setConsentGiven(accepted);
    window.location.reload();
  };

  if (consentGiven !== null) {
    return null;
  }

  return (
    <div className="cookie-consent" role="region" aria-label="Consentimento de cookies">
      <div className="cookie-consent-inner">
        <div className="cookie-consent-content">
          <div className="cookie-consent-title">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1.06 13.54L7.4 12l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41-5.64 5.66z" />
            </svg>
            <span>Sua privacidade</span>
          </div>

          <p className="cookie-consent-text">
            Utilizamos cookies essenciais para o funcionamento do site e, com sua permissão, cookies analíticos (Google Analytics) para entender como a StratumNet é acessada e melhorar nossos serviços. Você pode aceitar ou recusar os cookies de análise.
          </p>

          <div className="cookie-consent-links">
            <a href="/politica-privacidade">Política de Privacidade</a>
            <span>•</span>
            <a href="/termos-uso">Termos de Uso</a>
          </div>
        </div>

        <div className="cookie-consent-actions">
          <button
            type="button"
            onClick={() => handleConsent(false)}
            className="cookie-btn cookie-btn-secondary"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={() => handleConsent(true)}
            className="cookie-btn cookie-btn-primary"
          >
            Aceitar
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
