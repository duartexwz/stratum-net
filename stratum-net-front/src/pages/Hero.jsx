import SectionsPage from "../components/layout/Sections";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle } from "@fortawesome/free-solid-svg-icons";
import CardEstatisticas from "../components/ui/CardEstatisticas/CardEstatisticas.jsx"
import CardEstatico from "../components/ui/CardEstatico/CardEstatico.jsx";
import { Link } from "react-router-dom";
import "./Hero.css"

export default function HeroPage() {
    return (
        <>
            <SectionsPage id="home">
                <div className="container-home">
                    <div className="informacoes">
                        <div className="info">
                            <div className="informacoes-principais">
                                <span id="subtitle-span">
                                    <FontAwesomeIcon icon={faCircle} className="circle" />INFRAESTRUTURA DE REDES E IoT
                                </span>
                                <h1>Sua rede estável, segura e sempre <span id="conectada">conectada.</span></h1>
                                <p>Suporte, instalação, configuração e manutenção de redes e dispositivos
                                    inteligentes para empresas e residências.
                                </p>
                            </div>
                            <div className="botoes-cta">
                                <button className="btn-cta-orcamento">
                                    Solicitar orçamento
                                </button>
                                <button className="btn-cta-servicos">
                                    <Link to="/home#servicos">Ver serviços</Link>
                                </button>
                            </div>
                        </div>
                    </div>
                    <CardEstatico />
                    <CardEstatisticas />
                </div>
            </SectionsPage>
        </>
    )
}