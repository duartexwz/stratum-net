import { useState, useEffect, useRef, useCallback } from "react";
import SectionsPage from "../../layout/Sections";
import SectionHeader from "../../ui/SectionHeader/SectionHeader.jsx";
import ComoTrabalhamosCard from "../../ui/ComoTrabalhamosCard/ComoTrabalhamosCard.jsx";
import compromissos from "../../../data/compromissos.json";
import ETAPAS from "../../../data/etapas.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import "./ComoTrabalhamos.css";

export default function ComoTrabalhamos() {
  const [destaque, setDestaque] = useState(0);
  const [pausado, setPausado] = useState(false);
  const railRef = useRef(null);
  const [progresso, setProgresso] = useState(0);

  useEffect(() => {
    if (pausado) return undefined;
    const timer = setInterval(() => setDestaque((i) => (i + 1) % ETAPAS.length), 3200);
    return () => clearInterval(timer);
  }, [pausado]);

  const aoRolarRail = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    setProgresso(max > 0 ? rail.scrollLeft / max : 0);
  }, []);

  useEffect(() => {
    aoRolarRail();
  }, [aoRolarRail]);

  const rolarPara = (direcao) => {
    const rail = railRef.current;
    if (!rail) return;
    const cartao = rail.querySelector(".processo-card");
    const passo = cartao ? cartao.offsetWidth + 20 : 400;
    rail.scrollBy({ left: direcao * passo, behavior: "smooth" });
  };

  const etapaAtual = ETAPAS[destaque];

  return (
    <SectionsPage id="comoTrabalhamos" className="section-processo">
      <div className="como-trabalhamos-container">
        <SectionHeader
          numero="02"
          subtitulo="Como trabalhamos"
          titulo="Um processo claro, do primeiro contato à entrega"
          descricao="Transparência em cada etapa, sem surpresas de prazo ou de custo."
        />

        <div
          className="processo-hub"
          data-reveal
          onMouseEnter={() => setPausado(true)}
          onMouseLeave={() => setPausado(false)}
        >
          <div className="hub-core" aria-hidden="true">
            <span className="hub-core-ring" />
            <span className="hub-core-mark">S</span>
            <span className="hub-core-label">Stratum Net</span>
            <span className="hub-core-status">
              <span className="hub-dot" />
              {etapaAtual.titulo}
            </span>
          </div>

          {ETAPAS.map((etapa, index) => (
            <button
              type="button"
              key={etapa.titulo}
              className={`hub-chip pos-${index + 1} ${destaque === index ? "is-ativo" : ""}`}
              data-cursor={etapa.titulo}
              onClick={() => setDestaque(index)}
              onMouseEnter={() => setDestaque(index)}
            >
              <span className="chip-num">{String(index + 1).padStart(2, "0")}</span>
              {etapa.titulo}
            </button>
          ))}
        </div>

        <div className="rail-fade" data-reveal>
          <div className="processo-rail" ref={railRef} onScroll={aoRolarRail}>
            <ComoTrabalhamosCard />
          </div>

          <div className="rail-controls">
            <div className="rail-botoes">
              <button
                type="button"
                className="rail-btn"
                aria-label="Etapa anterior"
                data-cursor="Anterior"
                onClick={() => rolarPara(-1)}
              >
                <FontAwesomeIcon icon={faChevronLeft} />
              </button>
              <button
                type="button"
                className="rail-btn"
                aria-label="Próxima etapa"
                data-cursor="Próxima"
                onClick={() => rolarPara(1)}
              >
                <FontAwesomeIcon icon={faChevronRight} />
              </button>
            </div>
            <span className="rail-progresso" aria-hidden="true">
              <span style={{ transform: `scaleX(${0.2 + progresso * 0.8})` }} />
            </span>
            <span className="rail-texto">Deslize para ver as etapas</span>
          </div>
        </div>

        <div className="nosso-compromisso">
          <SectionHeader
            subtitulo="Nosso compromisso"
            titulo="Garantia e segurança total"
            descricao="Cada entrega é documentada e acompanhada de perto para você ter tranquilidade."
          />
          <div className="container-compromisso">
            {compromissos.map((item, index) => (
              <div className="card compromisso-item" key={item.id} data-reveal style={{ "--d": `${index * 90}ms` }}>
                <div className="badge-icon" aria-hidden="true">
                  <FontAwesomeIcon icon={faCheck} />
                </div>
                <div className="conteudo-compromisso">
                  <h4>{item.titulo}</h4>
                  <p>{item.descricao}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionsPage>
  );
}
