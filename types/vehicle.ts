export interface Vehicle {
  id: string
  brand: string
  model: string
  year: number | null
  km: number | null
  price: number | null
  price_fipe: number | null
  color: string | null
  fuel: string | null
  transmission: string | null
  body_type: string | null
  doors: number | null
  description: string | null
  photos: string[]
  status: string | null
  publish_to_site: boolean
  featured: boolean
  created_at: string
}
