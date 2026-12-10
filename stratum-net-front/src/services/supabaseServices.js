import { supabase } from "../lib/supabase.js";

export const supabaseServices = {
    async buscarDados(){
        const { data, error } = await supabase
            .from("feedbacks")
            .select("*")

        if (error) {
            throw new Error("Erro ao buscar os feedbacks", error.message)
        } 
        return data
    },
    async criarFeedback(){
        const { data, error } = await supabase
            .from("feedbacks")
            .insert([{cliente, cargo, empresa, comentario, avaliacao, }])
            .select()
            .single()

            if (error){
                throw new Error("Erro ao cadastrar o feedback", error.message)
            }
            return data
    }
}