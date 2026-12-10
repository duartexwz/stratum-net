import SectionsPage from "../../layout/Sections";
import SectionHeader from "../../ui/SectionHeader/SectionHeader";
import ComoTrabalhamosCard from "../../ui/ComoTrabalhamosCard/ComoTrabalhamosCard.jsx";
import CardContatoFooter from "../../ui/CardContatoFooter/CardContatoFooter.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import "./ComoTrabalhamos.css";

export default function ComoTrablhamos() {
    const etapas = [1, 2, 3, 4, 5]

    const compromissos = [
        {
            titulo: "Garantia de serviço",
            descricao: "Todo serviço entregue com garantia por escrito.",
        },
        {
            titulo: "Documentação completa",
            descricao: "Mapa da rede, senhas e configurações organizados.",
        },
        {
            titulo: "Atendimento com SLA",
            descricao: "Prazos de resposta definidos em contrato.",
        },
    ]

    return (
        <>
            <SectionsPage id="comoTrabalhamos">
                <div className="como-trabalhamos-container">
                    <SectionHeader
                        subtitulo="COMO TRABALHAMOS"
                        titulo="Um processo claro, do primeiro contato ao suporte"
                        descricao="Transparência em cada etapa, sem surpresas no prazo ou no custo"
                    />
                    <div className="container-cards">
                        <div className="container-numeracao">
                            {etapas.map((numero) => (
                                <div key={numero} className="circulo-numero">
                                    {numero}
                                </div>
                            ))}
                        </div>
                        <ComoTrabalhamosCard />
                    </div>
                    <div className="nosso-compromisso">
                        <SectionHeader
                            subtitulo="NOSSO COMPROMISSO"
                            titulo="Garantia e seguraça total"
                        />
<<<<<<< HEAD
                        {compromissos.map((item) => (
                            <div key={item} className="compromisso-item">
                                <div className="badge-icon" aria-hidden="true">
                                    <FontAwesomeIcon icon={faCheck} />
=======
                        <div className="container-compromisso">
                            {compromissos.map((item) => (
                                <div key={item} className="compromisso-item">
                                    <div className="badge-icon" aria-hidden="true">
                                        <FontAwesomeIcon icon={faCheck} />
                                    </div>
                                    <div className="conteudo-compromisso">
                                        <h4>{item.titulo}</h4>
                                        <p>{item.descricao}</p>
                                    </div>
>>>>>>> c1981834acbe4454062edfd9f263b868739ed311
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </SectionsPage>
        </>
    )
}