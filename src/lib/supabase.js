import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = 'https://htxrncilhbqxxmugvotr.supabase.co';
export const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh0eHJuY2lsaGJxeHhtdWd2b3RyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgwNjE0MzYsImV4cCI6MjExMzYzNzQzNn0.5tq-yuVgqws6Asz80EljGu87TGbfJyTvURPX-Nfxlg4';
export const DIRECTOR_GOOGLE_EMAIL = 'danibridgeacademy@gmail.com';

// sessionStorage para que el director deba volver a iniciar sesión al cerrar la pestaña/navegador
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: typeof window !== 'undefined' ? window.sessionStorage : undefined,
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

export function toDrivePreviewUrl(url) {
  if (!url) return '';
  const match = String(url).match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (match) return `https://drive.google.com/file/d/${match[1]}/preview`;
  return url;
}
