import "./CardContatoFooter.css";

export default function CardContatoFooter({ titulo, descricao }) {
  const scrollToContato = (e) => {
    e.preventDefault();
    const el = document.querySelector("#contato");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="card-contato-footer" data-reveal>
      <span className="banner-glow" aria-hidden="true" />
      <div className="info-contato-footer">
        <h3>{titulo}</h3>
        <p>{descricao}</p>
      </div>
      <a className="btn btn-ghost banner-btn" href="#contato" data-cursor="Fale conosco" onClick={scrollToContato}>
        Solicitar orçamento
        <span className="btn-arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </span>
      </a>
    </div>
  );
}
