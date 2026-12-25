// AB MEDICS Supabase Connection

const SUPABASE_URL = "https://sfmqsapjhnqbivmavtxi.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_1HW0G8qmX-FsV9GuQiHdDg_Mdac4N9G";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);