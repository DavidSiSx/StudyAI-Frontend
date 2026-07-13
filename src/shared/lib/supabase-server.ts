import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.SUPABASE_URL
const supabaseKey = process.env.SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    'Faltan las variables de entorno SUPABASE_URL o SUPABASE_ANON_KEY en .env.local'
  )
}

/**
 * Cliente de Supabase para uso exclusivo en Server Actions / Server Components.
 * Las credenciales NUNCA se exponen al navegador (sin prefijo NEXT_PUBLIC_).
 */
export const supabaseServer = createClient(supabaseUrl, supabaseKey)
