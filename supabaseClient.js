const SUPABASE_URL = 'https://dqzuyqfovbpxipxfqjoi.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_i0BXgjeURKkmp3lLtfaNLw_JRvfBstc';

// The Supabase SDK from CDN provides a global 'supabase' object with a 'createClient' method.
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
window.supabaseClient = supabaseClient;
