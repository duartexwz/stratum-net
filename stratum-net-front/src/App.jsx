import Navbar from "./components/layout/NavBar/Navbar.jsx";
import HeroPage from "./pages/Hero/Hero.jsx";
import SectionServicos from "./components/sections/Servicos/Servicos.jsx";
import ComoTrabalhamos from "./components/sections/ComoTrabalhamos/ComoTrabalhamos.jsx";
import Feedback from "./components/sections/Feedbacks/Feedback.jsx";
import Faq from "./components/sections/Faq/Faq.jsx";
import Contato from "./components/sections/Contato/Contato.jsx";
import Preloader from "./components/ui/Preloader/Preloader.jsx";
import Cursor from "./components/ui/Cursor/Cursor.jsx";
import WhatsAppFloat from "./components/ui/WhatsAppFloat/WhatsAppFloat.jsx";
import Marquee from "./components/ui/Marquee/Marquee.jsx";
import BrandsMarquee from "./components/ui/Marquee/BrandsMarquee.jsx";
import useReveal from "./hooks/useReveal.js";
import dadosSite from "./data/stratumNet.json";
import logo from "./assets/LogoMarca.jpg";
import CookieConsent from "./components/ui/CookieConsent/CookieConsent.jsx";

const NAV_FOOTER = [
  { label: "Home", href: "#home" },
  { label: "Serviços", href: "#servicos" },
  { label: "Como trabalhamos", href: "#comoTrabalhamos" },
  { label: "Feedbacks", href: "#feedbacks" },
  { label: "FAQ", href: "#faq" },
];

const CONTATO_ICONES = {
  WhatsApp: (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 4h4l1.5 4.5-2.3 1.4a11 11 0 0 0 5.9 5.9l1.4-2.3L20 15v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  ),
  "E-mail": (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  ),
  Horario: (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
};

function iconeContato(tipo) {
  if (tipo === "WhatsApp") return CONTATO_ICONES.WhatsApp;
  if (tipo === "E-mail") return CONTATO_ICONES["E-mail"];
  return CONTATO_ICONES.Horario;
}

export default function App() {
  useReveal();

  const voltarAoTopo = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <a href="#home" className="skip-link">Pular para o conteúdo</a>
      <Preloader />
      <Cursor />
      <Navbar />
      <main>
        <HeroPage />
        <Marquee />
        <SectionServicos />
        <BrandsMarquee />
        <ComoTrabalhamos />
        <Feedback />
        <Faq />
        <Contato />
      </main>
      <WhatsAppFloat />

      <footer className="site-footer">
        <div className="container-section">
          <div className="footer-grid">
            <div className="footer-brand">
              <a className="footer-logo" href="#home" onClick={voltarAoTopo} aria-label="Stratum Net">
                <img src={logo} alt="" />
                <strong>
                  Stratum <em>Net</em>
                </strong>
              </a>
              <p>
                Infraestrutura de redes, Wi-Fi, suporte técnico e IoT para empresas e
                residências. Atendimento para todo o Brasil.
              </p>
            </div>

            <nav aria-label="Serviços no rodapé">
              <p className="footer-title">Serviços</p>
              <ul className="footer-list">
                {dadosSite.servicos.map((servico) => (
                  <li key={servico}>
                    <a href="#servicos">{servico}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Navegação no rodapé">
              <p className="footer-title">Navegação</p>
              <ul className="footer-list">
                {NAV_FOOTER.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
                <li>
                  <a href="#contato">Contato</a>
                </li>
              </ul>
            </nav>

            <div>
              <p className="footer-title">Contato</p>
              <ul className="footer-list footer-contact">
                {dadosSite.contatos.map((item, index) => {
                  const href = item.numeroLimpo
                    ? `https://wa.me/${item.numeroLimpo}`
                    : item.tipo === "E-mail"
                      ? `mailto:${item.valor}`
                      : undefined;
                  const conteudo = (
                    <>
                      <span className="fc-ico" aria-hidden="true">{iconeContato(item.tipo)}</span>
                      <span>
                        <strong>{item.tipo}</strong>
                        {href ? <a href={href} target={item.numeroLimpo ? "_blank" : undefined} rel={item.numeroLimpo ? "noopener noreferrer" : undefined}>{item.valor}</a> : <span>{item.valor}</span>}
                      </span>
                    </>
                  );
                  return <li key={index}>{conteudo}</li>;
                })}
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Stratum Net. Todos os direitos reservados.</p>
            <a href="#home" onClick={voltarAoTopo}>
              Voltar ao topo
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
