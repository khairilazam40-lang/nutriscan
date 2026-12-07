
const SUPABASE_URL = "https://mwuizaojudwehbcjolcb.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_WMClWRHSvxb_SwMJwBQ2Ag_4v6EYavM";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY,
    {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
        }
    }
);

window.supabaseClient = supabaseClient;