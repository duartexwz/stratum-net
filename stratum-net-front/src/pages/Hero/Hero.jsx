import { Helmet } from "react-helmet-async";
import SectionsPage from "../../components/layout/Sections.jsx";
import CardEstatisticas from "../../components/ui/CardEstatisticas/CardEstatisticas.jsx";
import CardEstatico from "../../components/ui/CardEstatico/CardEstatico.jsx";
import LivePanel from "../../components/ui/LivePanel/LivePanel.jsx";
import "./Hero.css";

const PALAVRAS = ["conectada.", "protegida.", "monitorada.", "otimizada.", "escalável."];

const CHIPS = [
  { titulo: "Wi-Fi cobertura total", sub: "Planejamento por ambiente" },
  { titulo: "CFTV e automação", sub: "Acesso remoto e seguro" },
  { titulo: "Monitoramento 24/7", sub: "Alertas antes da falha" },
];

const scrollTo = (e, id) => {
  e.preventDefault();
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function HeroPage() {
  return (
    <>
      <Helmet>
        <title>Stratum Net - Infraestrutura de Redes e IoT</title>
        <meta name="description" content="Stratum Net oferece infraestrutura de redes, Wi-Fi, suporte técnico e IoT para empresas e residências. Soluções completas para conectividade, segurança e monitoramento." />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Stratum Net - Infraestrutura de Redes e IoT" />
        <meta property="og:description" content="Stratum Net oferece infraestrutura de redes, Wi-Fi, suporte técnico e IoT para empresas e residências." />
        <meta property="og:url" content="https://stratum-net.vercel.app/" />
        <meta property="og:image" content="/hero-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Stratum Net - Infraestrutura de Redes e IoT" />
        <meta name="twitter:description" content="Stratum Net oferece infraestrutura de redes, Wi-Fi, suporte técnico e IoT para empresas e residências." />
        <meta name="twitter:image" content="/hero-image.jpg" />
      </Helmet>

      <SectionsPage id="home" className="hero-section">
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-grid" />
          <span className="hero-glow" />
          <span className="hero-glow hero-glow-2" />
        </div>

        <div className="container-home">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow" data-reveal>
              <span className="eyebrow-dot" aria-hidden="true" />
              Infraestrutura de redes e IoT
            </p>

            <h1 className="hero-title" data-reveal style={{ "--d": "80ms" }}>
              <span className="sr-only">Sua rede estável, segura e sempre conectada.</span>
              <span aria-hidden="true">
                Sua rede estável, segura e conectada
              </span>
            </h1>

            <p className="hero-sub" data-reveal style={{ "--d": "160ms" }}>
              Suporte, instalação, configuração e manutenção de redes e dispositivos
              inteligentes para empresas e residências.
            </p>

            <div className="botoes-cta" data-reveal style={{ "--d": "240ms" }}>
              <a className="btn btn-primary" href="#contato" data-cursor="Orçamento" onClick={(e) => scrollTo(e, "#contato")}>
                Solicitar orçamento
                <span className="btn-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </span>
              </a>
              <a className="btn btn-ghost hero-ghost" href="#servicos" data-cursor="Serviços" onClick={(e) => scrollTo(e, "#servicos")}>
                Ver serviços
                <span className="btn-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </span>
              </a>
            </div>

            <ul className="hero-trust" data-reveal style={{ "--d": "320ms" }} aria-label="Diferenciais">
              <li>
                <span className="trust-check" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 12.5 4.2 4.2L19 7" />
                  </svg>
                </span>
                Atendimento para empresas e residências
              </li>
              <li>
                <span className="trust-check" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 12.5 4.2 4.2L19 7" />
                  </svg>
                </span>
                Resposta em até 2 horas úteis
              </li>
            </ul>

            <div className="hero-chips" aria-hidden="true">
              {CHIPS.map((chip, i) => (
                <div className="hero-chip glass" key={chip.titulo} style={{ animationDelay: `${i * 0.7}s` }}>
                  <span className="chip-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      {i === 0 && <path d="M5 12.55a11 11 0 0 1 14.08 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01" />}
                      {i === 1 && <><path d="m23 19-2-6H3l-2 6M1 19h22M6 13V5h12v8" /></>}
                      {i === 2 && <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zm0-10 2 2 4-4" />}
                    </svg>
                  </span>
                  <span className="chip-text">
                    <strong>{chip.titulo}</strong>
                    <small>{chip.sub}</small>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual" data-reveal="scale" style={{ "--d": "200ms" }}>
            <CardEstatico />
            <LivePanel />
          </div>
        </div>

        <div className="hero-scroll container-section" aria-hidden="true">
          <span className="scroll-line">
            <span className="scroll-thumb" />
          </span>
          <span className="scroll-text">Role para explorar</span>
        </div>

        <CardEstatisticas />
      </SectionsPage>
    </>
  );
}