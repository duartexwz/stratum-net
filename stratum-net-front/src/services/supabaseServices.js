import { supabase } from "../lib/supabase.js";

export const supabaseServices = {
  async buscarDados() {
    const { data, error } = await supabase.from("feedbacks").select("*");

    if (error) {
      throw new Error(error.message || "Erro ao buscar os feedbacks");
    }
    return data;
  },

  async criarFeedback({ cliente, cargo, empresa, comentario, avaliacao }) {
    const { data, error } = await supabase
      .from("feedbacks")
      .insert([{ cliente, cargo, empresa, comentario, avaliacao }])
      .select()
      .single();

    if (error) {
      throw new Error(error.message || "Erro ao cadastrar o feedback");
    }
    return data;
  },
};
