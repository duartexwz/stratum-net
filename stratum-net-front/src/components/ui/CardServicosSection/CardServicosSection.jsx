import "./CardServicosSection.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
<<<<<<< HEAD
import { faArrowRight } from "@fortawesome/free-solid-svg-icons/faArrowRight";
import { Link } from "react-router-dom";
=======
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
>>>>>>> c346403a6c6aa071bc1225e08bb1430293b58056

export default function CardServicosSection({ icone, title, descricao, categoria }) {
  const scrollToContato = (e) => {
    e.preventDefault();
    const el = document.querySelector("#contato");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <article className="card card-servicos">
      <span className="spot" aria-hidden="true" />
      <div className="card-top">
        <span className="card-icon" aria-hidden="true">
          <FontAwesomeIcon icon={icone} />
        </span>
        {categoria && <span className="card-tag">{categoria}</span>}
      </div>
      <div className="info-servicos">
        <h4>{title}</h4>
        <p>{descricao}</p>
      </div>
      <div className="cta-ver-mais">
        <a href="#contato" className="ver-mais" data-cursor="Saiba mais" onClick={scrollToContato}>
          Saiba mais
          <span className="seta" aria-hidden="true">
            <FontAwesomeIcon icon={faArrowRight} />
          </span>
        </a>
      </div>
    </article>
  );
}
