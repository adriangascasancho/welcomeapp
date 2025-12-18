import { createClient, SupabaseClient } from '@supabase/supabase-js'

let supabaseInstance: SupabaseClient | null = null

function getSupabase(): SupabaseClient {
  if (supabaseInstance) return supabaseInstance

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Supabase credentials not configured')
  }

  supabaseInstance = createClient(supabaseUrl, supabaseAnonKey)
  return supabaseInstance
}

// Lazy proxy to avoid initialization at build time
export const supabase = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    const client = getSupabase()
    const value = client[prop as keyof SupabaseClient]
    if (typeof value === 'function') {
      return value.bind(client)
    }
    return value
  },
})

export type WelcomeAppProperty = {
  'Property Unit ID': number
  'Cliente email': string | null
  'Nombre de la Propiedad': string | null
  'GoogleMaps': string | null
  'company_logo': string | null
  'Dirección': string | null
  'Ubicación': string | null
  'location': string | null
  'Imagen portada Welcome APP': string | null
  slug?: string | null
  // Secciones por idioma
  [key: string]: string | number | null | undefined
}
