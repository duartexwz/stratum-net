import SectionsPage from "../../layout/Sections.jsx";
import SectionHeader from "../../ui/SectionHeader/SectionHeader.jsx"
import frequentsQuestions from "../../../data/Faq.json";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import "./Faq.css"

export default function Faq() {
    const perguntas = frequentsQuestions

    const [cardAberto, setCardAberto] = useState(null);
    const alternarCard = (index) => {
        setCardAberto(cardAberto === index ? null : index)
    };

    return (
        <>
            <SectionsPage id="faq">
                <SectionHeader
                    titulo="Perguntas frequentes "
                    subtitulo="DÚVIDAS"
                    descricao="Reunimos as respostas mais comuns sobre prazos, equipamentos e atendimento."
                />
                <div className="container-faq">
                    {perguntas.map((faq, index) => {
                        const estaAberto = cardAberto === index;
                        return(
                        <div
                            className={`card-faq ${estaAberto ? "active" : ""} `}
                            key={faq.key || index}
                            onClick={() => alternarCard(index)}
                        >
                            <div className="pergunta">
                                <h3>{faq.pergunta}</h3>
                                <span className="ver-resposta"> <FontAwesomeIcon icon={faPlus} /></span>
                            </div>
                            <div className="resposta">
                                <p>{faq.resposta}</p>
                            </div>
                        </div>
                        )
                    })}
                </div>
            </SectionsPage>
        </>
    )
}