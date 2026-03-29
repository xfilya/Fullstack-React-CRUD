import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL ?? "";
const supabaseKey =
    process.env.REACT_APP_SUPABASE_PUBLISHABLE_KEY ?? process.env.REACT_APP_SUPABASE_ANON_KEY ?? "";

if (!supabaseUrl || !supabaseKey) {
    throw new Error("Не заданы переменные окружения для Supabase.");
}

export const supabase = createClient(supabaseUrl, supabaseKey);
