import "./CardContatoFooter.css";

export default function CardContatoFooter({titulo, descricao}){
    return(
        <div className="card-contato-footer">
            <div className="info-contato-footer">
                <h3>{titulo}</h3>
                <p>{descricao}</p>
            </div>
            <div className="btn-cta-orcamento-footer">
                Solicitar orçamento
            </div>
        </div>
    )
}