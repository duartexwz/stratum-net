import "./CardEstatico.css";

const NODES = [
  {
    titulo: "Wi-Fi",
    estilo: { top: "6%", left: "16%" },
    svg: (
      <>
        <path d="M5 12.55a11 11 0 0 1 14.08 0" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <line x1="12" y1="20" x2="12.01" y2="20" />
      </>
    ),
  },
  {
    titulo: "Segurança",
    estilo: { top: "14%", left: "60%" },
    svg: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    titulo: "Conectividade",
    estilo: { top: "36%", left: "86%" },
    svg: (
      <>
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        <circle cx="6.5" cy="7.5" r="2.2" fill="currentColor" />
        <circle cx="17.5" cy="7.5" r="2.2" fill="currentColor" />
        <circle cx="12" cy="18.5" r="2.2" fill="currentColor" />
        <path d="M8 9l2.5 2M16 9l-2.5 2M12 14.2v2.3" />
      </>
    ),
  },
  {
    titulo: "Monitoramento",
    estilo: { top: "70%", left: "82%" },
    svg: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </>
    ),
  },
  {
    titulo: "Infraestrutura",
    estilo: { top: "80%", left: "42%" },
    svg: (
      <>
        <rect x="2" y="14" width="20" height="6" rx="2" />
        <path d="M6 17h.01M10 17h.01M18 14v-4M15 7a4 4 0 0 1 6 0" />
      </>
    ),
  },
  {
    titulo: "Suporte",
    estilo: { top: "60%", left: "8%" },
    svg: (
      <>
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </>
    ),
  },
];

export default function CardEstatico() {
  return (
    <div className="network-stage" aria-hidden="true">
      <span className="stage-glow" />
      <svg className="network-lines" viewBox="0 0 580 460" aria-hidden="true">
        <g className="net-lines">
          <path d="M290 230 150 80" />
          <path d="M290 230 400 95" />
          <path d="M290 230 520 195" />
          <path d="M290 230 490 350" />
          <path d="M290 230 265 395" />
          <path d="M290 230 90 300" />
        </g>
        <g className="net-flow">
          <path d="M290 230 150 80" />
          <path d="M290 230 400 95" />
          <path d="M290 230 520 195" />
          <path d="M290 230 490 350" />
          <path d="M290 230 265 395" />
          <path d="M290 230 90 300" />
        </g>
      </svg>

      <div className="net-core">
        <span className="core-ring" />
        <span className="core-ring core-ring-2" />
        <span className="core-face">S</span>
      </div>

      {NODES.map((node) => (
        <div className="net-node" style={node.estilo} key={node.titulo}>
          <span className="node-pulse" />
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            {node.svg}
          </svg>
        </div>
      ))}

      <div className="net-tag glass">
        <span className="tag-dot" />
        Rede ativa
      </div>
    </div>
  );
}
