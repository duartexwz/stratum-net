import ETAPAS from "../../../data/etapas.js";
import "./ComoTrabalhamosCard.css";

const ICONES = [
  <svg key="1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>,
  <svg key="2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg>,
  <svg key="3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a4 4 0 0 0 5 5L11 20a2.1 2.1 0 0 1-3-3l8.3-8.3a4 4 0 0 1-1.6-2.4Z" /></svg>,
  <svg key="4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.2 4.2L19 7" /><circle cx="12" cy="12" r="10" /></svg>,
  <svg key="5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6" /><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" /></svg>,
];

export default function ComoTrabalhamosCard() {
  return (
    <>
      {ETAPAS.map((etapa, index) => (
        <article className="card processo-card" key={etapa.titulo} aria-label={`Etapa ${index + 1} de ${ETAPAS.length}: ${etapa.titulo}`}>
          <div className="card-head">
            <span className="etapa-ico" aria-hidden="true">
              {ICONES[index % ICONES.length]}
            </span>
            <p className="etapa-indice">
              Etapa {String(index + 1).padStart(2, "0")} <span className="etapa-total">/ {String(ETAPAS.length).padStart(2, "0")}</span>
            </p>
          </div>

          <h3>{etapa.titulo}</h3>
          <p className="etapa-desc">{etapa.descricao}</p>

          <div className="etapa-visual" aria-hidden="true">
            <span className="vis-linha" style={{ width: "72%" }} />
            <span className="vis-linha" style={{ width: "55%" }} />
            <span className="vis-linha" style={{ width: "63%" }} />
            <span className="vis-chip" />
          </div>

          <div className="bottom-card">
            <span className="data">{etapa.prazo}</span>
          </div>
        </article>
      ))}
    </>
  );
}
