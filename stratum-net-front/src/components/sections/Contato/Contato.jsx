import SectionsPage from "../../layout/Sections";
import SectionHeader from "../../ui/SectionHeader/SectionHeader";
import FormContato from "../../ui/FormContato/FormContato.jsx";
import StratumNet from "../../../data/stratumNet.json"
import "./Contato.css";

function obterIniciais(tipo = "") {
    const partes = tipo.trim().split(" ");
    if (partes.length === 1) return partes[0].substring(0, 2).toUpperCase();
    return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
}


export default function Contato() {
    const dados = StratumNet.contatos

    return (
        <>
            <SectionsPage id="contato">
                <div className="container-contato">
                    <div className="contato-coluna-esquerda">
                        <SectionHeader
                            titulo="Vamos conversar sobre a sua rede?"
                            subtitulo="CONTATO"
                            descricao="Conte o que você precisa e retornamos em até 2 horas úteis com os próximos passos."
                        />

                        <div className="contatos-stratum">
                            {dados.map((item, index) => (
                                <div className="contato-card" key={index}>
                                    <div className="inicial">
                                        <h4>{obterIniciais(item.tipo)}</h4>
                                    </div>
                                    <div className="contato-stratum-dados">
                                        <h5>{item.tipo}</h5>
                                        <p>{item.valor}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                <FormContato />
                </div>
            </SectionsPage>
        </>
    )
}