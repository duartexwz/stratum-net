import "./ComoTrabalhamosCard.css"

export default function ComoTrabalhamosCard() {
    return (
        <div className="container-card">
            <div className="card">
                <div className="info-card">
                    <h3>Diagóstico</h3>
                    <p>Levantamos o ambiente, os equipamentos e as necessidades de cada área.</p>
                </div>
                <div className="bottom-card">
                    <span className="data">
                        Dia 1
                    </span>
                </div>
            </div>
            <div className="card">
                <div className="info-card">
                    <h3>Proposta</h3>
                    <p>Escopo, prazos e valores
                        detalhados, com opções de
                        equipamentos</p>
                </div>
                <div className="bottom-card">
                    <span className="data">
                        Até 48h
                    </span>
                </div>
            </div>
            <div className="card">
                <div className="info-card">
                    <h3>Execução</h3>
                    <p>Instalação e configuração por
                        técnicos, com mínimo impacto
                        na rotina.</p>
                </div>
                <div className="bottom-card">
                    <span className="data">
                        Conforme projeto
                    </span>
                </div>
            </div>
            <div className="card">
                <div className="info-card">
                    <h3>Testes e entrega</h3>
                    <p>Testes de velocidade, cobertura
                        e segurança, com
                        documentação.</p>
                </div>
                <div className="bottom-card">
                    <span className="data">
                        Final da obra
                    </span>
                </div>
            </div>
            <div className="card">
                <div className="info-card">
                    <h3>Suporte contínuo</h3>
                    <p>Monitoramento, manutenção e
                        atendimento prioritário.
                    </p>
                </div>
                <div className="bottom-card">
                    <span className="data">
                        Contínuo
                    </span>
                </div>
            </div>

        </div>
    )
}