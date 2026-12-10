import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnnonKey = import.meta.env.VITE_SUPABASE_ANNON_URL

if (!supabaseUrl || !supabaseAnnonKey){
    throw new Error("Faltam as variaveis de ambiente do Supabase no arquivo.env");
}

export default supabase = createClient(supabaseUrl, supabaseAnnonKey)
