import "./CardEstatisticas.css"

export default function CardEstatisticas() {
    return (
        <div className="estatisticas">
            <div className="card-estatisticas">
                <h3>Menos de 2h</h3>
                <p>Tempo de resposta</p>
            </div>
            <div className="card-estatisticas">
                <h3>100%</h3>
                <p>Projetos sob medidas</p>
            </div>
            <div className="card-estatisticas">
                <h3>24/7</h3>
                <p>Monitoramento</p>
            </div>
            <div className="card-estatisticas right">
                <h3>12 meses</h3>
                <p>garantia na instalação</p>
            </div>
        </div>
    )
}