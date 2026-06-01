import { createClient } from '@supabase/supabase-js'
import { Vehicle } from '@/types/vehicle'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export async function getPublishedVehicles(): Promise<Vehicle[]> {
  const { data, error } = await supabase
    .from('vehicles')
    .select('*')
    .eq('publish_to_site', true)
    .neq('status', 'sold')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching vehicles:', error)
    return []
  }
  return (data ?? []) as Vehicle[]
}

export async function getVehicleById(id: string): Promise<Vehicle | null> {
  const { data, error } = await supabase
    .from('vehicles')
    .select('*')
    .eq('id', id)
    .eq('publish_to_site', true)
    .neq('status', 'sold')
    .single()

  if (error) return null
  return data as Vehicle
}
