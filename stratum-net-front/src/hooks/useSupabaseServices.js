import { supabase } from "../services/supabaseServices.js"
import { useEffect, useState, useCallback } from "react";
import { supabaseServices } from "../services/supabaseServices.js"

export function useFeedbacks() {
    const [feedback, setFeedback] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(null);

    const carregarFeedbacks = useCallback(async () => {
        try {
            setCarregando(true)
            setErro(null)
            const dados = await supabaseServices.buscarDados()
            setFeedback(dados)
        } catch (error) {
            setErro(error.message)
        } finally {
            setCarregando(false)
        }
    }, [])

    useEffect(() => {
        carregarFeedbacks()
    }, [carregarFeedbacks])

    const adicionarFeedback = async (cliente, cargo, empresa, comentario, descricao, avaliacao) => {
        try {
            const novoFeedback = await supabaseServices.criarFeedback(cliente, cargo, empresa, comentario, descricao, avaliacao)
            setFeedback((prev) => [novoFeedback, ...prev])
        } catch (error) {
            setErro(error.message)
        }
    }
    return {
        feedback,
        carregando,
        erro,
        adicionarFeedback,
        recarregar: carregarFeedbacks
    }


}


