// app/src/config/supabaseClient.js
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://qhqvulpebcqpeuidkcki.supabase.co";
const supabaseKey = "sb_publishable_LW1w0E6zSmRFqwz1m-wSZQ_7y5p9fPI";

export const supabase = createClient(supabaseUrl, supabaseKey);