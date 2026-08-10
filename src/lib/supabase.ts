import { createClient, SupabaseClient } from '@supabase/supabase-js';

const DEFAULT_SUPABASE_URL = 'https://htcotinzlpijrcehcykq.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY = 'sb_publishable_Yh_nK1Tdf1ivmszvcBKeng_bqmDqFZC';

// Retrieve credentials from environment variables, local storage overrides, or defaults
export function getSupabaseCredentials(): { url: string; anonKey: string } {
  const localUrl = typeof window !== 'undefined' ? localStorage.getItem('mallflow_supabase_url') : null;
  const localKey = typeof window !== 'undefined' ? localStorage.getItem('mallflow_supabase_anon_key') : null;

  const url = localUrl || import.meta.env.VITE_SUPABASE_URL || DEFAULT_SUPABASE_URL;
  const anonKey = localKey || import.meta.env.VITE_SUPABASE_ANON_KEY || DEFAULT_SUPABASE_ANON_KEY;

  return { url, anonKey };
}

let activeClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  const { url, anonKey } = getSupabaseCredentials();

  if (
    !url || 
    !anonKey || 
    url === 'https://your-project.supabase.co' || 
    anonKey === 'your-supabase-anon-key'
  ) {
    return null;
  }

  if (!activeClient) {
    activeClient = createClient(url, anonKey);
  }
  return activeClient;
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseClient() !== null;
}

export const supabase = getSupabaseClient();

export function saveSupabaseCredentials(url: string, anonKey: string) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('mallflow_supabase_url', url.trim());
    localStorage.setItem('mallflow_supabase_anon_key', anonKey.trim());
    activeClient = createClient(url.trim(), anonKey.trim());
  }
}

export function clearSupabaseCredentials() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('mallflow_supabase_url');
    localStorage.removeItem('mallflow_supabase_anon_key');
    activeClient = null;
  }
}

// Helper function to test connection
export async function testSupabaseConnection(): Promise<{ success: boolean; message: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return {
      success: false,
      message: 'Supabase is not configured yet. Enter your Supabase URL & Anon Key below or add them in project secrets.',
    };
  }

  try {
    const { error } = await client.from('shops').select('count', { count: 'exact', head: true });
    if (error) {
      // Table might not exist yet, but client connected
      if (
        error.code === 'PGRST301' || 
        error.code === '42P01' ||
        error.message?.includes('relation') || 
        error.message?.includes('does not exist')
      ) {
        return {
          success: true,
          message: 'Connected to Supabase! Run the SQL schema script in Supabase to create initial tables.',
        };
      }
      return { success: false, message: `Supabase returned error: ${error.message}` };
    }
    return { success: true, message: 'Successfully connected to your live Supabase database!' };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Failed to connect to Supabase.' };
  }
}

