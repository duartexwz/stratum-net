import SectionsPage from "../../layout/Sections";
import SectionHeader from "../../ui/SectionHeader/SectionHeader.jsx";
import CardContatoFooter from "../../ui/CardContatoFooter/CardContatoFooter.jsx";
import { useFeedbacks } from "../../../hooks/useSupabaseServices.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faSpinner,
    faExclamationCircle,
    faStar,
    faQuoteLeft
} from '@fortawesome/free-solid-svg-icons';
import "./Feedback.css"

// Função auxiliar para extrair as 2 iniciais (ex: "Marina Alves" -> "MA")
function obterIniciais(nome = "") {
    const partes = nome.trim().split(" ");
    if (partes.length === 1) return partes[0].substring(0, 2).toUpperCase();
    return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
}

export default function Feedback() {
    const {
        feedback = [],
        carregando,
        erro,
    } = useFeedbacks();

    if (carregando) {
        return (
            <SectionsPage id="feedbacks">
                <SectionHeader
                    titulo="O que nossos clientes dizem"
                    subtitulo="FEEDBACKS"
                    descricao="Resultados reais em empresas, escritórios e residências."
                />
                <div className="carregando-feedback">
                    <div className="icon-carregando">
                        <FontAwesomeIcon icon={faSpinner} spin />
                    </div>
                    <div className="info-carregando">
                        <h3>Carregando feedbacks...</h3>
                        <p>Aguarde um instante!</p>
                    </div>
                </div>
            </SectionsPage>
        );
    }

    if (erro) {
        return (
            <SectionsPage id="feedbacks">
                <SectionHeader
                    titulo="O que nossos clientes dizem"
                    subtitulo="FEEDBACKS"
                    descricao="Resultados reais em empresas, escritórios e residências."
                />
                <div className="erro-carregamento">
                    <div className="icon-erro">
                        <FontAwesomeIcon icon={faExclamationCircle} />
                    </div>
                    <div className="info-erro">
                        <h3>Não foi possível carregar as avaliações</h3>
                        <p>Tente atualizar a página novamente em alguns instantes.</p>
                    </div>
                </div>
            </SectionsPage>
        );
    }

    // Calcula a média dinamicamente (ou usa 4.9 como fallback)
    const mediaNotas = feedback.length > 0
        ? (feedback.reduce((acc, item) => acc + (item.estrelas || 5), 0) / feedback.length).toFixed(1).replace('.', ',')
        : "4,9";

    return (
        <SectionsPage id="feedbacks">
            <SectionHeader
                titulo="O que nossos clientes dizem"
                subtitulo="FEEDBACKS"
                descricao="Resultados reais em empresas, escritórios e residências."
            />

            <div className="container-feedbacks">
                <div className="card-resumo-avaliacao">
                    <div className="nota-destaque">
                        <span className="nota-numero">{mediaNotas}</span>
                        <span className="nota-total">/ 5</span>
                    </div>

                    <div className="estrelas-resumo">
                        {[...Array(5)].map((_, i) => (
                            <FontAwesomeIcon key={i} icon={faStar} />
                        ))}
                    </div>

                    <div className="texto-resumo">
                        <h4>Avaliação média</h4>
                        <p>Baseada em {feedback.length || 120} avaliações de clientes (dado ilustrativo).</p>
                    </div>

                    <button type="button" className="btn-todas-avaliacoes">
                        Ver todas as avaliações
                    </button>
                </div>

                {feedback.slice(0, 3).map((fb) => (
                    <div className="card-feedback" key={fb.id}>
                        <div className="icone-aspas">
                            <FontAwesomeIcon icon={faQuoteLeft} />
                        </div>

                        <div className="avaliacoes">
                            <span className="fb-estrelas">
                                {[...Array(fb.avaliacao || 5)].map((_, index) => (
                                    <FontAwesomeIcon key={index} icon={faStar} />
                                ))}
                            </span>
                        </div>

                        <div className="comentario">
                            <p>{fb.comentario}</p>
                        </div>

                        <div className="dados-cliente">
                            <div className="inciais">
                                <div className="inicial">
                                    {obterIniciais(fb.cliente)}
                                </div>
                            </div>
                            <div className="dados-principais">
                                <h5>{fb.cliente}</h5>
                                <p>{fb.cargo}, {fb.empresa}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <CardContatoFooter
                titulo="Agende sua visita"
                descricao="Clique no botão ao lado e nos contate para marcar uma visita em sua residência para fazer-mos uma avaliação."
            />
        </SectionsPage>
    );
}