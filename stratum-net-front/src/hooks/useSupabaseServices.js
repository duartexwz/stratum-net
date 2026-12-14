import { useEffect, useState, useCallback } from "react";
import { supabaseServices } from "../services/supabaseServices.js";

export function useFeedbacks() {
  const [feedback, setFeedback] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const carregarFeedbacks = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try {
      const dados = await supabaseServices.buscarDados();
      setFeedback(dados || []);
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    let ativo = true;
    const carregar = async () => {
      setCarregando(true);
      try {
        const dados = await supabaseServices.buscarDados();
        if (ativo) {
          setFeedback(dados || []);
          setErro(null);
        }
      } catch (error) {
        if (ativo) setErro(error.message);
      } finally {
        if (ativo) setCarregando(false);
      }
    };
    carregar();
    return () => { ativo = false; };
  }, []);

  const adicionarFeedback = async (dadosFeedback) => {
    try {
      const novoFeedback = await supabaseServices.criarFeedback(dadosFeedback);
      setFeedback((prev) => [novoFeedback, ...prev]);
    } catch (error) {
      setErro(error.message);
    }
  };

  return {
    feedback,
    carregando,
    erro,
    adicionarFeedback,
    recarregar: carregarFeedbacks,
  };
}
