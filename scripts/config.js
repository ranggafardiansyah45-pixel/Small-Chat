// Set credentials in your deployment environment. Never put service-role keys in client code.
export const config={supabaseUrl:import.meta.env?.VITE_SUPABASE_URL||'',supabaseAnonKey:import.meta.env?.VITE_SUPABASE_ANON_KEY||'',turnUrl:import.meta.env?.VITE_TURN_URL||'',turnUsername:import.meta.env?.VITE_TURN_USERNAME||'',turnCredential:import.meta.env?.VITE_TURN_CREDENTIAL||''};
export const isBackendConfigured=Boolean(config.supabaseUrl&&config.supabaseAnonKey);
