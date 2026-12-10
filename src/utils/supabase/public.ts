import { createClient } from '@supabase/supabase-js'

/**
 * Cliente público de Supabase sin lectura de cookies.
 * Permite que las páginas públicas de Next.js usen ISR/caché estática
 * sin forzar renderizado dinámico en cada visita.
 */
export function createPublicClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    return null
  }

  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  })
}
