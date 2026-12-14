import "./CardServicosSection.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons/faArrowRight";
import { Link } from "react-router-dom";

export default function CardServicosSection({icone, title, descricao}){
    return (
        <div className="card-servicos">
            <div className="card-icon">
                <span className="badge-icon"><FontAwesomeIcon icon={icone} /></span>
            </div>
            <div className="info-servicos">
                <h4>{title}</h4>
                <p>{descricao}</p>
            </div>
            <div className="cta-ver-mais">
                <Link to="/servicos" className="ver-mais">Saiba mais <FontAwesomeIcon icon={faArrowRight} /></Link>
            </div>
        </div>
    )
}