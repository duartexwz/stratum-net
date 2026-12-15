import { useState, useEffect } from "react";
import { mascaraTelefone, mascaraNome } from "../../../utils/mascaras.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleExclamation, faThumbsUp, faSpinner } from "@fortawesome/free-solid-svg-icons";
import SectionHeader from "../SectionHeader/SectionHeader.jsx";
import dadosSite from "../../../data/stratumNet.json";
import "./FormContato.css";

const ESTADO_INICIAL = {
  nome: "",
  telefone: "",
  email: "",
  servico: "",
  mensagem: "",
};

export default function FormContato() {
  const [formData, setFormData] = useState(ESTADO_INICIAL);
  const [enviando, setEnviando] = useState(false);
  const [status, setStatus] = useState("");
  const [erros, setErros] = useState({});

  const { servicos, formulario } = dadosSite;
  const numeroLimpo = formData.telefone.replace(/\D/g, "");

  const serviceId = import.meta.env.VITE_EMAIL_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAIL_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAIL_PUBLIC_KEY;
  const emailApiUrl = import.meta.env.VITE_WEBHOOK_CONTATO_URL;

  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 6000);
    return () => clearTimeout(timer);
  }, [status]);

  function validarFormulario() {
    const novosErros = {};

    if (!formData.nome.trim()) {
      novosErros.nome = "Informe seu nome completo.";
    } else if (formData.nome.trim().split(/\s+/).length < 2) {
      novosErros.nome = "Digite pelo menos nome e sobrenome.";
    }

    const ddd = Number(numeroLimpo.slice(0, 2));
    const primeiroDigito = numeroLimpo[2];
    const todosIguais = /^(\d)\1+$/.test(numeroLimpo);
    const dddValido = ddd >= 11 && ddd <= 99 && ddd % 10 !== 0;
    const celularValido = numeroLimpo.length === 11 && primeiroDigito === "9";
    const fixoValido = numeroLimpo.length === 10 && ["2", "3", "4", "5"].includes(primeiroDigito);

    if (!numeroLimpo) {
      novosErros.telefone = "Informe um telefone ou WhatsApp.";
    } else if (todosIguais || !dddValido || (!celularValido && !fixoValido)) {
      novosErros.telefone = "Digite um DDD + número válido (ex: (61) 99999-9999).";
    }

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      novosErros.email = "Informe seu e-mail para contato.";
    } else if (!regexEmail.test(formData.email.trim())) {
      novosErros.email = "Digite um endereço de e-mail válido.";
    }

    if (!formData.servico) {
      novosErros.servico = "Selecione o serviço desejado.";
    }

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    let valorFormatado = value;

    if (name === "telefone") valorFormatado = mascaraTelefone(value);
    if (name === "nome") valorFormatado = mascaraNome(value);

    setFormData((prev) => ({ ...prev, [name]: valorFormatado }));

    if (erros[name]) {
      setErros((prev) => ({ ...prev, [name]: "" }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validarFormulario()) return;

    const payload = {
      nome: formData.nome,
      telefone: formData.telefone,
      telefone_limpo: numeroLimpo,
      email: formData.email,
      servico: formData.servico,
      mensagem: formData.mensagem || "Não informada",
    };

    setEnviando(true);
    setStatus("");

    try {
      if (!serviceId || !templateId || !publicKey) {
        throw new Error("Configuração de e-mail ausente");
      }

      const response = await fetch(emailApiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: payload,
        }),
      });

      if (!response.ok) {
        throw new Error("Falha no envio via e-mail");
      }

      setStatus("sucesso");
      setFormData(ESTADO_INICIAL);
      setErros({});
    } catch {
      setStatus("erro");
    } finally {
      setEnviando(false);
    }

  }

  return (
    <div className="form-card">
      <div className="form-top-bar"></div>
      <form onSubmit={handleSubmit} className="form-conteudo" noValidate>
        <SectionHeader titulo={formulario.titulo} descricao={formulario.subtitulo} />

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="nome">Nome *</label>
            <input
              type="text"
              id="nome"
              name="nome"
              autoComplete="name"
              value={formData.nome}
              onChange={handleChange}
              className={erros.nome ? "input-erro" : ""}
              placeholder="Seu nome completo"
              aria-invalid={Boolean(erros.nome)}
            />
            {erros.nome && <span className="mensagem-erro"><FontAwesomeIcon icon={faCircleExclamation} />{erros.nome}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="telefone">Telefone / WhatsApp *</label>
            <input
              type="tel"
              id="telefone"
              name="telefone"
              autoComplete="tel"
              value={formData.telefone}
              onChange={handleChange}
              className={erros.telefone ? "input-erro" : ""}
              placeholder="(61) 99999-9999"
              maxLength={15}
              aria-invalid={Boolean(erros.telefone)}
            />
            {erros.telefone && <span className="mensagem-erro"><FontAwesomeIcon icon={faCircleExclamation} />{erros.telefone}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="email">E-mail *</label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            className={erros.email ? "input-erro" : ""}
            placeholder="seuemail@gmail.com"
            aria-invalid={Boolean(erros.email)}
          />
          {erros.email && <span className="mensagem-erro"><FontAwesomeIcon icon={faCircleExclamation} />{erros.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="servico">Serviço de interesse *</label>
          <select
            id="servico"
            name="servico"
            value={formData.servico}
            className={erros.servico ? "input-erro" : ""}
            onChange={handleChange}
            aria-invalid={Boolean(erros.servico)}
          >
            <option value="" disabled>Selecione uma opção</option>
            {servicos.map((servico) => (
              <option key={servico} value={servico}>{servico}</option>
            ))}
          </select>
          {erros.servico && <span className="mensagem-erro"><FontAwesomeIcon icon={faCircleExclamation} />{erros.servico}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="mensagem">Mensagem</label>
          <textarea
            id="mensagem"
            name="mensagem"
            placeholder="Conte mais sobre o que você precisa..."
            rows="4"
            value={formData.mensagem}
            onChange={handleChange}
          ></textarea>
        </div>

        <button type="submit" className="btn-enviar" disabled={enviando}>
          {enviando && <FontAwesomeIcon icon={faSpinner} spin />}
          {enviando ? formulario.textoEnviando : formulario.textoBotao}
        </button>

        {status === "sucesso" && (
          <p className="feedback-sucesso" role="status"><FontAwesomeIcon icon={faThumbsUp} />{formulario.msgSucesso}</p>
        )}
        {status === "erro" && (
          <p className="feedback-erro" role="alert"><FontAwesomeIcon icon={faCircleExclamation} />{formulario.msgErro}</p>
        )}

        <p className="lgpd-aviso">{formulario.avisoLgpd}</p>
      </form>
    </div>
  );
}
