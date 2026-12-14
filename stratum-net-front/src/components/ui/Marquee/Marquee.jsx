import "./Marquee.css";

const PALAVRAS = [
  "Suporte técnico",
  "Instalação de redes",
  "Configuração",
  "Manutenção",
  "IoT e Automação",
  "CFTV",
  "Wi-Fi empresarial",
  "Cabeamento estruturado",
  "Monitoramento",
  "Firewall e VPN",
  "Consultoria",
];

function Faixa({ oculta }) {
  return (
    <ul className="marquee-track" aria-hidden={oculta || undefined}>
      {PALAVRAS.map((palavra) => (
        <li className="marquee-word" key={`${palavra}-${oculta}`}>
          {palavra}
          <span className="sep" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

export default function Marquee() {
  return (
    <div className="marquee-band" aria-label="Serviços da Stratum Net">
      <div className="marquee-viewport">
        <Faixa oculta={false} />
        <Faixa oculta />
      </div>
    </div>
  );
}
