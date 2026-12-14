import "./Marquee.css";

const MARCAS = [
  "Ubiquiti · UniFi",
  "MikroTik",
  "Intelbras",
  "TP-Link · Omada",
  "Cisco",
  "Furukawa",
  "CommScope",
];

function Faixa({ oculta }) {
  return (
    <ul className="brands-track" aria-hidden={oculta || undefined}>
      {MARCAS.map((marca) => (
        <li className="brand-item" key={`${marca}-${oculta}`}>
          <span className="brand-dot" aria-hidden="true" />
          {marca}
        </li>
      ))}
    </ul>
  );
}

export default function BrandsMarquee() {
  return (
    <div className="brands-band" aria-label="Marcas e fabricantes homologados">
      <p className="brands-label">
        Trabalhamos com fabricantes <strong>líderes e homologados</strong> no mercado
      </p>
      <div className="brands-viewport">
        <Faixa oculta={false} />
        <Faixa oculta />
      </div>
    </div>
  );
}
