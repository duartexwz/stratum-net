import "./CardServicosSection.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons/faArrowRight";
import { Link } from "react-roter";

export default function CardServicosSection({icone, subtitle, descricao}){
    return (
        <div className="card-servicos">
            <div className="card-icon">
                <span className="badge-icon">{icone}</span>
            </div>
            <div className="info-servicos">
                <h4>{subtitle}</h4>
                <p>{descricao}</p>
            </div>
            <div className="cta-ver-mais">
                <Link to="/servicos">Saiba mais <FontAwesomeIcon icon={faArrowRight} /></Link>
            </div>
        </div>
    )
}