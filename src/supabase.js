import { createClient } from '@supabase/supabase-js'
import { DEFAULT_PRODUCTS, fromDatabaseProduct } from './catalog.js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

export async function loadProducts() {
  if (!supabase) return DEFAULT_PRODUCTS

  const { data, error } = await supabase
    .from('products')
    .select('id, name, category, description, price, image_url, is_active')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true })

  if (error) throw error
  return data.map(fromDatabaseProduct)
}
