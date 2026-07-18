import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://punmkzujvuhtospkywoq.supabase.co";
const supabaseAnonKey = "sb_publishable_wxeKcDvBC9RqZiYJYkVUeg_3bWmRD-l";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export { supabase as s };
