import SectionsPage from "../../layout/Sections.jsx";
import perguntas from "../../../data/Faq.json";
import "./Faq.css";

const scrollTo = (e, id) => {
  e.preventDefault();
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function Faq() {
  return (
    <SectionsPage id="faq" className="section-faq">
      <div className="container-faq-grid">
        <div className="faq-intro">
          <div className="section-head" data-reveal>
            <span className="eyebrow">
              <span className="num">(04)</span>
              <span className="eyebrow-line" aria-hidden="true" />
              Dúvidas
            </span>
            <h2>Perguntas frequentes</h2>
            <p>Reunimos as respostas mais comuns sobre prazos, equipamentos e atendimento.</p>
          </div>
          <div className="faq-acoes" data-reveal style={{ "--d": "120ms" }}>
            <a className="btn btn-primary" href="#contato" data-cursor="Fale conosco" onClick={(e) => scrollTo(e, "#contato")}>
              Fale com a gente
              <span className="btn-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </span>
            </a>
            <a
              className="btn btn-ghost"
              href="https://wa.me/5561984171546"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="WhatsApp"
            >
              Chamar no WhatsApp
              <span className="btn-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </span>
            </a>
          </div>
        </div>

        <div className="container-faq" data-reveal>
          {perguntas.map((faq) => (
            <details className="card-faq" name="faq" key={faq.id}>
              <summary>
                <h3>{faq.pergunta}</h3>
                <span className="ver-resposta" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <div className="faq-body">
                <p>{faq.resposta}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </SectionsPage>
  );
}
