import { useState } from "react";
import { useFeedbacks } from "../../../hooks/useSupabaseServices";
import SectionHeader from "../SectionHeader/SectionHeader.jsx";
import dadosSite from "../../../data/stratumNet.json"
import "./FormContato.css";

const ESTADO_INICIAL = {
    nome: "",
    telefone: "",
    email: "",
    servico: "",
    mensagem: ""
};

export default function FormContato() {
    const [ formData, setFormData ] = useState(ESTADO_INICIAL);
    const [ enviando, setEnviando ] = useState(false);
    const [ status, setStatus ] = useState(false);

    const { servicos, formulario, contatos } = dadosSite;

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    const whatsappDestino = contatos.find(
        (c) => c.tipo.toLowerCase() === "whatsapp"
    )?.numeroLimpo

    const webhookUrl = import.meta.env.VITE_WEBHOOK_CONTATO_URL;

    async function handleSubmit(e) {
        e.preventDefault();

        if (!webhookUrl) {
            console.error("URL do webhook não configurada no .env");
            setStatus("erro")
        }
        setEnviando(true);
        setStatus(null);

        try{
            const payload = {
                ...formData,
                destinoWhatsapp: whatsappDestino,
                origem: window.location.hostname
            };
            const response = await fetch(webhookUrl, {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(payload),
            });

            if (!response.ok) throw new Error("Falha no envio do formulário.");

            setStatus("sucesso");
            setFormData(ESTADO_INICIAL);
        } catch(error){
            console.error("Erro ao enviar o formulário: ", error);
        } finally{
            setEnviando(false)
        }
    }


    return (
        <>
            <div className="form-card">
                <div className="form-top-bar"></div>
                <form onSubmit={handleSubmit} className="form-conteudo" >
                    <SectionHeader
                        titulo={formulario.titulo}
                        descricao={formulario.subtitulo}
                    />

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="nome">Nome *:</label>
                            <input
                                type="text"
                                id="nome"
                                name="nome"
                                value={formData.nome}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="telefone">Telefone / WhatsApp *</label>
                            <input
                                type="tel"
                                id="telefone"
                                name="telefone"
                                value={formData.telefone}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">E-mail *</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="servico">Serviço de interesse *</label>
                        <select
                            id="servico"
                            name="servico"
                            value={formData.servico}
                            onChange={handleChange}
                            required
                        >
                            <option value="" disabled>Selecione</option>
                            {servicos.map((servico, index) => (
                                <option key={index} value={servico}>{servico}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="mensagem">Mensagem</label>
                        <textarea
                            id="mensagem"
                            name="mensagem"
                            rows="4"
                            value={formData.mensagem}
                            onChange={handleChange}
                        ></textarea>
                    </div>

                    <button type="submit" className="btn-enviar" disabled={enviando}>
                        { enviando ? formulario.textoEnviando : formulario.textoBotao }
                    </button>

                    {status === "sucesso" && (
                        <p className="feedback-sucesso">{formulario.msgSucesso}</p>
                    )}
                    {status === "erro" && (
                        <p className="feedback-erro">{formulario.mgsErro}</p>
                    )}

                    <p className="lgpd-aviso">
                        Seus dados são usados apenas para contato (LGPD).
                    </p>
                </form>
            </div>
        </>
    )
}