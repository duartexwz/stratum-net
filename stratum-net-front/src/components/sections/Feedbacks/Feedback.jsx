import { useState } from "react";
import SectionsPage from "../../layout/Sections";
import SectionHeader from "../../ui/SectionHeader/SectionHeader.jsx";
import CardContatoFooter from "../../ui/CardContatoFooter/CardContatoFooter.jsx";
import { useFeedbacks } from "../../../hooks/useSupabaseServices.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSpinner,
  faExclamationCircle,
  faStar,
  faQuoteLeft,
  faArrowRotateRight,
} from "@fortawesome/free-solid-svg-icons";
import "./Feedback.css";

function obterIniciais(nome = "") {
  const partes = nome.trim().split(/\s+/).filter(Boolean);
  if (partes.length === 0) return "SN";
  if (partes.length === 1) return partes[0].substring(0, 2).toUpperCase();
  return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
}

function estrelas(avaliacao) {
  return [...Array(5)].map((_, i) => (
    <FontAwesomeIcon key={i} icon={faStar} className={i < avaliacao ? "" : "estrela-vazia"} />
  ));
}

export default function Feedback() {
  const { feedback = [], carregando, erro, recarregar } = useFeedbacks();
  const [mostrarTodos, setMostrarTodos] = useState(false);
  const [selecionado, setSelecionado] = useState(0);

  const avaliacoes = feedback.filter((item) => item.avaliacao != null || item.estrelas != null);
  const mediaNotas = avaliacoes.length > 0
    ? (avaliacoes.reduce((acc, item) => acc + (item.avaliacao != null ? item.avaliacao : item.estrelas), 0) / avaliacoes.length)
        .toFixed(1)
        .replace(".", ",")
    : "0,0";

  const exibidos = mostrarTodos ? feedback : feedback.slice(0, 3);
  const destaque = feedback[Math.min(selecionado, Math.max(feedback.length - 1, 0))];

  if (carregando) {
    return (
      <SectionsPage id="feedbacks" className="section-feedback">
        <div className="container-feedbacks">
          <SectionHeader
            numero="03"
            subtitulo="Feedbacks"
            titulo="O que nossos clientes dizem"
            descricao="Resultados reais em empresas, escritórios e residências."
          />
          <div className="carregando-feedback card" role="status" aria-live="polite">
            <div className="icon-carregando"><FontAwesomeIcon icon={faSpinner} spin /></div>
            <div className="info-carregando">
              <h3>Carregando feedbacks...</h3>
              <p>Aguarde um instante.</p>
            </div>
          </div>
        </div>
      </SectionsPage>
    );
  }

  if (erro) {
    return (
      <SectionsPage id="feedbacks" className="section-feedback">
        <div className="container-feedbacks">
          <SectionHeader
            numero="03"
            subtitulo="Feedbacks"
            titulo="O que nossos clientes dizem"
            descricao="Resultados reais em empresas, escritórios e residências."
          />
          <div className="erro-carregamento card" role="alert">
            <div className="icon-erro"><FontAwesomeIcon icon={faExclamationCircle} /></div>
            <div className="info-erro">
              <h3>Não foi possível carregar as avaliações</h3>
              <p>Tente novamente em alguns instantes.</p>
            </div>
            <button type="button" className="btn btn-ghost btn-recarregar" onClick={recarregar}>
              <FontAwesomeIcon icon={faArrowRotateRight} /> Tentar novamente
            </button>
          </div>
        </div>
      </SectionsPage>
    );
  }

  return (
    <SectionsPage id="feedbacks" className="section-feedback">
      <div className="container-feedbacks">
        <SectionHeader
          numero="03"
          subtitulo="Feedbacks"
          titulo="O que nossos clientes dizem"
          descricao="Resultados reais em empresas, escritórios e residências."
        />

        <div className="feedback-grid">
          <div className="feedback-side">
            <div className="card-resumo-avaliacao card anim-rise">
              <div className="nota-destaque">
                <span className="nota-numero">{mediaNotas}</span>
                <span className="nota-total">/ 5</span>
              </div>
              <div className="estrelas-resumo">{estrelas(5)}</div>
              <div className="texto-resumo">
                <h4>Avaliação média</h4>
                <p>
                  {avaliacoes.length > 0
                    ? `Baseada em ${avaliacoes.length} avaliação(ões) de clientes.`
                    : "Avaliações de clientes satisfeitos."}
                </p>
              </div>
              {feedback.length > 3 && (
                <button
                  type="button"
                  className="btn-todas-avaliacoes"
                  onClick={() => setMostrarTodos((v) => !v)}
                  aria-expanded={mostrarTodos}
                >
                  {mostrarTodos ? "Ver menos avaliações" : "Ver todas as avaliações"}
                </button>
              )}
            </div>

            {feedback.length > 0 && (
              <div className="fb-tabs anim-rise" role="tablist" aria-label="Depoimentos de clientes">
                {feedback.map((fb, index) => (
                  <button
                    type="button"
                    key={fb.id}
                    role="tab"
                    aria-selected={selecionado === index}
                    className={`fb-tab ${selecionado === index ? "is-ativo" : ""}`}
                    data-cursor="Ler depoimento"
                    onClick={() => setSelecionado(index)}
                  >
                    <span className="fb-tab-inicial" aria-hidden="true">{obterIniciais(fb.cliente)}</span>
                    <span className="fb-tab-info">
                      <strong>{fb.cliente || "Cliente"}</strong>
                      <small>{[fb.cargo, fb.empresa].filter(Boolean).join(" · ") || "Cliente Stratum Net"}</small>
                    </span>
                    <span className="fb-tab-nota" aria-hidden="true">{Number(fb.avaliacao || fb.estrelas || 5)},0</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {destaque ? (
            <article className="card feedback-quote anim-rise" role="tabpanel">
              <span className="spot" aria-hidden="true" />
              <div className="icone-aspas" aria-hidden="true"><FontAwesomeIcon icon={faQuoteLeft} /></div>
              <blockquote key={destaque.id}>
                <p>{destaque.comentario}</p>
              </blockquote>
              <div className="quote-rodape">
                <div className="dados-cliente">
                  <div className="inicial" aria-hidden="true">{obterIniciais(destaque.cliente)}</div>
                  <div className="dados-principais">
                    <h5>{destaque.cliente}</h5>
                    <p>{[destaque.cargo, destaque.empresa].filter(Boolean).join(" · ")}</p>
                  </div>
                </div>
                <span className="fb-estrelas" aria-label={`${Number(destaque.avaliacao || destaque.estrelas || 5)} de 5 estrelas`}>
                  {estrelas(Number(destaque.avaliacao || destaque.estrelas || 5))}
                </span>
              </div>
            </article>
          ) : (
            <div className="card feedback-quote feedback-vazio">
              <p>Ainda não há avaliações publicadas. Seja o primeiro a compartilhar sua experiência!</p>
            </div>
          )}
        </div>

        <ul className="feedback-lista-mobile">
          {exibidos.map((fb) => {
            const nota = Number(fb.avaliacao || fb.estrelas || 5);
            return (
              <li className="card card-feedback" key={fb.id}>
                <div className="avaliacoes">
                  <span className="fb-estrelas" aria-label={`${nota} de 5 estrelas`}>{estrelas(nota)}</span>
                </div>
                <div className="comentario">
                  <p>{fb.comentario}</p>
                </div>
                <div className="dados-cliente">
                  <div className="inicial" aria-hidden="true">{obterIniciais(fb.cliente)}</div>
                  <div className="dados-principais">
                    <h5>{fb.cliente}</h5>
                    <p>{[fb.cargo, fb.empresa].filter(Boolean).join(" · ")}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <CardContatoFooter
          titulo="Agende sua visita"
          descricao="Clique no botão ao lado para nos contatar e marcar uma visita técnica para avaliar o seu ambiente."
        />
      </div>
    </SectionsPage>
  );
}
