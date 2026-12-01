import{createClint} from"@supabase/supabase-js";
const supabaseUrl=import.meta.env.VITE_SUPABASE_URL;
const supabaseKey=import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase=createClint(supabaseUrl,supabaseKey);
import { createClient } from "@supabase/supabase-js";
import {useNavigate} from "react-router-dom";
