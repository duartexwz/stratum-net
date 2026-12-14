import "./SectionHeader.css";

export default function SectionHeader({ numero, subtitulo, titulo, descricao, center = false }) {
  return (
    <div className={`section-head ${center ? "center" : ""}`} data-reveal>
      <span className="eyebrow">
        {numero ? (
          <span className="num">({numero})</span>
        ) : (
          <span className="eyebrow-dot" aria-hidden="true" />
        )}
        <span className="eyebrow-line" aria-hidden="true" />
        {subtitulo}
      </span>
      {titulo && <h2>{titulo}</h2>}
      {descricao && <p>{descricao}</p>}
    </div>
  );
}
