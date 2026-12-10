import { supabase } from "../../../lib/supabase.js";
import { useState } from "react";
import SectionsPage from "../../layout/Sections";
import SectionHeader from "../../ui/SectionHeader/SectionHeader.jsx"
import { useFeedbacks } from "../../../hooks/useSupabaseServices.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
    faSpinner,
    faExclamationCircle
 } from '@fortawesome/free-solid-svg-icons';


export default function Feedback() {
    const [texto, setTexto] = useStete("");
    const {
        feedback,
        carregando,
        erro,
    } = useFeedbacks();

    if (carregando) 
        return 
            <div className="carregando-feedback">
                <div className="icon-carregando">
                    <FontAwesomeIcon icon={faSpinner} />
                </div>
                <div className="info-carregando">
                    <h3>Carregando feedbacks...</h3>
                    <p>aguarde um instante!</p>
                </div>
            </div>

    if(erro)
        return 
            <div className="erro-carregamento">
                <div className="icon-erro">
                    <FontAwesomeIcon icon={faExclamationCircle} />
                </div>
            </div>

    return (
        <>
            <SectionsPage id="feedbacks">
                <SectionHeader 
                    titulo="O que nossos clientes dizem"
                    subtitulo="FEEDBACKS"
                    descricao="Resultados reais em empresas, escritórios e residências."
                />
                <div className="container-feedbacks">
                    {feedback.map((fb) => (
                        <div className="card-feedback">
                            <div className="avaliacoes">
                                <span className="fb-estrelas">
                                    
                                </span>
                            </div>
                            <div className="comentario">
                                <p>{fb.comentario}</p>
                            </div>
                            <div className="dados-cliente">
                                <div className="inciais">
                                    <div className="inicial">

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
            </SectionsPage>
        </>
    )
}