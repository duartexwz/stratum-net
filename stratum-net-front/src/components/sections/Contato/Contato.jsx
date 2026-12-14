import SectionsPage from "../../layout/Sections";
import SectionHeader from "../../ui/SectionHeader/SectionHeader";
import FormContato from "../../ui/FormContato/FormContato.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope, faClock } from "@fortawesome/free-solid-svg-icons";
import dadosSite from "../../../data/stratumNet.json";
import "./Contato.css";

function iconeTipo(tipo) {
  if (tipo === "WhatsApp") return faPhone;
  if (tipo === "E-mail") return faEnvelope;
  return faClock;
}

export default function Contato() {
  const dados = dadosSite.contatos;

  return (
    <SectionsPage id="contato" className="section-contato">
      <div className="container-contato">
        <div className="contato-coluna-esquerda">
          <SectionHeader
            numero="05"
            subtitulo="Contato"
            titulo="Vamos conversar sobre a sua rede?"
            descricao="Conte o que você precisa e retornamos em até 2 horas úteis com os próximos passos."
          />
          <div className="contatos-stratum">
            {dados.map((item, index) => {
              const isLink = item.numeroLimpo || item.tipo === "E-mail";
              const href = item.numeroLimpo
                ? `https://wa.me/${item.numeroLimpo}`
                : item.tipo === "E-mail"
                  ? `mailto:${item.valor}`
                  : undefined;
              const conteudo = (
                <>
                  <span className="contato-icon" aria-hidden="true"><FontAwesomeIcon icon={iconeTipo(item.tipo)} /></span>
                  <span className="contato-stratum-dados">
                    <strong>{item.tipo}</strong>
                    <span>{item.valor}</span>
                  </span>
                </>
              );

              return isLink ? (
                <a className="card contato-card" key={index} href={href} target={item.numeroLimpo ? "_blank" : undefined} rel={item.numeroLimpo ? "noopener noreferrer" : undefined} data-cursor={item.tipo}>
                  {conteudo}
                </a>
              ) : (
                <div className="card contato-card" key={index}>{conteudo}</div>
              );
            })}
          </div>
        </div>
        <FormContato />
      </div>
    </SectionsPage>
  );
}
