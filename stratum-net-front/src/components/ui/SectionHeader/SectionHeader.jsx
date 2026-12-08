import "./SectionHeader.css";

export default function SectionHeader({titulo, subtitulo, descricao}) {
    return (
        <div className="title-section">
            <span className="subtitle">
                {subtitulo}
            </span>
            <h2>
                {titulo}
            </h2>
            <p>
                {descricao}
            </p>
        </div>
    )
}