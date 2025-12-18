import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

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
