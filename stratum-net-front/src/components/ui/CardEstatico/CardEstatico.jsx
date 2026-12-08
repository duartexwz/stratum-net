import './CardEstatico.css';

export default function CardEstatico() {
  return (
    <div className="container-card-estatico">
      <div className="mapa-conexoes">
        
        {/* Círculo grande de fundo */}
        <div className="card-estatico">
          {/* Círculo médio de fundo */}
          <div className="card-estatico-filho" />
        </div>

        {/* Núcleo Central com o "S" (Centro em x=310, y=260) */}
        <div className="card-estatico-s-dark">
          <div className="card-estatico-s">S</div>
        </div>

        {/* SVG das linhas tracejadas saindo do centro (310, 260) */}
        <svg className="linhas-conexao" viewBox="0 0 580 520">
          {/* 1. Topo (Escudo) */}
          <line x1="310" y1="260" x2="338" y2="68" />
          {/* 2. Direita Superior (Nós/Rede) */}
          <line x1="310" y1="260" x2="485" y2="85" />
          {/* 3. Direita Inferior (Sol) */}
          <line x1="310" y1="260" x2="505" y2="330" />
          {/* 4. Baixo (Roteador) - Linha encurtada até y=415 */}
          <line x1="310" y1="260" x2="268" y2="415" />
          {/* 5. Esquerda Inferior (Headset/Suporte) */}
          <line x1="310" y1="260" x2="95" y2="345" />
          {/* 6. Esquerda Superior (Wi-Fi) */}
          <line x1="310" y1="260" x2="105" y2="105" />
        </svg>

        {/* 1. Escudo (Topo) */}
        <div className="node-icon" style={{ top: '68px', left: '338px' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        </div>

        {/* 2. Nós / Rede (Direita Superior) */}
        <div className="node-icon" style={{ top: '85px', left: '485px' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="2.2" fill="currentColor" />
            <circle cx="6.5" cy="7.5" r="2.2" fill="currentColor" />
            <circle cx="17.5" cy="7.5" r="2.2" fill="currentColor" />
            <circle cx="12" cy="18.5" r="2.2" fill="currentColor" />
            <path d="M8 9l2.5 2M16 9l-2.5 2M12 14.2v2.3" />
          </svg>
        </div>

        {/* 3. Sol (Direita Inferior) */}
        <div className="node-icon" style={{ top: '330px', left: '505px' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        </div>

        {/* 4. Roteador (Baixo) - Subido para top: 415px */}
        <div className="node-icon" style={{ top: '415px', left: '268px' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="14" width="20" height="6" rx="2" />
            <path d="M6 17h.01M10 17h.01M18 14v-4M15 7a4 4 0 0 1 6 0" />
          </svg>
        </div>

        {/* 5. Headset / Suporte (Esquerda Inferior) */}
        <div className="node-icon" style={{ top: '345px', left: '95px' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
          </svg>
        </div>

        {/* 6. Wi-Fi (Esquerda Superior) */}
        <div className="node-icon" style={{ top: '105px', left: '105px' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12.55a11 11 0 0 1 14.08 0" />
            <path d="M1.42 9a16 16 0 0 1 21.16 0" />
            <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
            <line x1="12" y1="20" x2="12.01" y2="20" />
          </svg>
        </div>

      </div>
    </div>
  );
}