import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export function getSupabaseUrl(): string {
  return process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '';
}

export function getSupabaseSecretKey(): string {
  return process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || '';
}

export function isSupabaseAdminConfigured(): boolean {
  const url = getSupabaseUrl();
  const key = getSupabaseSecretKey();
  return Boolean(
    url &&
      key &&
      !url.includes('placeholder.supabase.co') &&
      !key.includes('placeholder-key')
  );
}

export function getSupabaseAdmin(): SupabaseClient {
  const url = getSupabaseUrl();
  const key = getSupabaseSecretKey();

  if (!url || !key) {
    throw new Error(
      'Missing Supabase server configuration (NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY).'
    );
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
