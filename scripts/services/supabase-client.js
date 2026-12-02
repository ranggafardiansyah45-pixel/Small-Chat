// Integration point: install @supabase/supabase-js and initialize using scripts/config.js.
// Example after installing the dependency:
// import { createClient } from '@supabase/supabase-js';
// import { config } from '../config.js';
// export const supabase = createClient(config.supabaseUrl, config.supabaseAnonKey);
export function requireSupabase(){throw new Error('Supabase is not configured yet. Follow README.md > Connect Supabase.');}
