import { useState, useEffect } from "react";
import logo from "../../../assets/LogoMarca.jpg";
import "./Navbar.css";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Serviços", href: "#servicos" },
  { label: "Como trabalhamos", href: "#comoTrabalhamos" },
  { label: "Feedbacks", href: "#feedbacks" },
  { label: "FAQ", href: "#faq" },
  { label: "Política de Privacidade", href: "#cookies-analytics" },
];

export default function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const [ativo, setAtivo] = useState("#home");

  useEffect(() => {
    const aoRolar = () => {
      setRolou(window.scrollY > 24);
      const offset = 140;
      let atual = "#home";
      for (const item of NAV_ITEMS) {
        const el = document.querySelector(item.href);
        if (el && el.getBoundingClientRect().top <= offset) atual = item.href;
      }
      setAtivo(atual);
    };
    window.addEventListener("scroll", aoRolar, { passive: true });
    aoRolar();
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuAberto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuAberto]);

  const navegar = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setAtivo(href);
    setMenuAberto(false);
  };

  return (
    <header className={`site-header ${rolou ? "is-scrolled" : ""}`}>
      <div className="container-section">
        <nav className="nav-pill" aria-label="Navegação principal">
          <a className="logo" href="#home" onClick={(e) => navegar(e, "#home")} aria-label="Ir para o início">
            <span className="container-logo">
              <img src={logo} alt="Logo Stratum Net" />
            </span>
            <span className="logo-text">
              Stratum <em>Net</em>
            </span>
          </a>

          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`nav-item ${ativo === item.href ? "active" : ""}`}
                  aria-current={ativo === item.href ? "true" : undefined}
                  data-cursor={item.label}
                  onClick={(e) => navegar(e, item.href)}
                >
                  {item.label}
                  <span className="nav-dot" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <a className="btn btn-primary nav-cta" href="#contato" data-cursor="Bora lá" onClick={(e) => navegar(e, "#contato")}>
              Fale conosco
              <span className="btn-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </span>
            </a>
            <button
              className={`menu-toggle ${menuAberto ? "is-open" : ""}`}
              type="button"
              aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuAberto}
              aria-controls="menu-principal"
              onClick={() => setMenuAberto((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </nav>
      </div>

      <div className={`mobile-menu ${menuAberto ? "is-open" : ""}`} id="menu-principal">
        <div className="container-section">
          <ul className="mobile-links">
            {NAV_ITEMS.map((item, i) => (
              <li key={item.href} style={{ transitionDelay: `${80 + i * 60}ms` }}>
                <a
                  href={item.href}
                  className={ativo === item.href ? "active" : ""}
                  onClick={(e) => navegar(e, item.href)}
                >
                  <span className="mobile-index">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </a>
              </li>
            ))}
            <li style={{ transitionDelay: "420ms" }}>
              <a className="mobile-cta" href="#contato" onClick={(e) => navegar(e, "#contato")}>
                Fale conosco
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
