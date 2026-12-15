import { useState } from "react";

const CookieConsent = () => {
  const consentKey = "stratum_net_cookie_consent";

  // Verificar se já existe consentimento guardado
  const getConsent = () => {
    if (typeof window === "undefined") return null;
    try {
      const stored = localStorage.getItem(consentKey);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  };

  // null = ainda não decidiu (exibe o modal); true/false = já decidiu
  const [consentGiven, setConsentGiven] = useState(() => {
    const stored = getConsent();
    return stored ? stored.analytics : null;
  });

  const acceptAnalytics = () => {
    const data = { analytics: true, timestamp: new Date().toISOString() };
    try {
      localStorage.setItem(consentKey, JSON.stringify(data));
    } catch (e) {
      console.error("Erro ao salvar consentimento de cookie:", e);
    }
    setConsentGiven(true);
    // Re-render after setting consent
    window.location.reload();
  };

  const rejectAnalytics = () => {
    const data = { analytics: false, timestamp: new Date().toISOString() };
    try {
      localStorage.setItem(consentKey, JSON.stringify(data));
    } catch (e) {
      console.error("Erro ao salvar consentimento de cookie:", e);
    }
    setConsentGiven(false);
    // Re-render after setting consent
    window.location.reload();
  };

  // Se já tem consentimento, não mostrar o modal
  if (consentGiven !== null) {
    return null;
  }

  return (
    <div
      className="cookie-consent-modal"
      aria-role="alert"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: "#ffffff",
        borderTop: "4px solid #047857",
        padding: "1.5rem",
        maxWidth: "calc(100% - 32px)",
        margin: "auto",
        boxShadow: "0 -2px 10px rgba(0,0,0,0.1)",
        zIndex: 1000,
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <p style={{ margin: "0 0 1rem", fontSize: "0.95rem", lineHeight: 1.5 }}>
          Utilizamos cookies para melhorar a sua experiência no site. <strong>Cookies essenciais</strong> são necessários para o funcionamento básico do site. Também utilizamos <strong>cookies analíticos</strong> (Google Analytics) para entender como o site é utilizado e melhorar nossos serviços.
        </p>

        <div style={{ display: "flex", justifyContent: "between", alignItems: "center", marginTop: "1rem" }}>
          <button
            onClick={rejectAnalytics}
            style={{
              background: "transparent",
              border: "1px solid #e5e7eb",
              color: "#6b7280",
              padding: "0.5rem 1rem",
              fontSize: "0.875rem",
              cursor: "pointer",
              borderRadius: "4px",
              marginRight: "0.5rem",
            }}
          >
            Recusar cookies analíticos
          </button>
          <button
            onClick={acceptAnalytics}
            style={{
              background: "#047857",
              border: "none",
              color: "white",
              padding: "0.5rem 1rem",
              fontSize: "0.875rem",
              cursor: "pointer",
              borderRadius: "4px",
              marginLeft: "0.5rem",
            }}
          >
            Aceitar todos
          </button>
        </div>

        <small
          style={{
            marginTop: "0.5rem",
            fontSize: "0.75rem",
            color: "#6b7280",
            textAlign: "center",
          }}
        >
          Para mais informações, consulte nossa <a
            href="/politica-privacidade"
            style={{ color: "#047857", textDecoration: "underline" }}
          >
            Política de Privacidade
          </a>.
        </small>
      </div>
    </div>
  );
};

export default CookieConsent;