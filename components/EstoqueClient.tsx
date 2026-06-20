'use client'
import { useState, useEffect, useMemo } from 'react'
import { supabase } from '@/lib/supabase'
import { Vehicle } from '@/types/vehicle'
import VehicleCard from './VehicleCard'
import { Search, X } from 'lucide-react'

const BRANDS = [
  // Tradicionais
  'Chevrolet','Fiat','Ford','Honda','Hyundai','Jeep',
  'Toyota','Volkswagen','Renault','Nissan','Mercedes-Benz',
  'BMW','Mitsubishi','Audi','Peugeot','Citroën',
  // Elétricas e Híbridas
  'BYD','Volvo','Kia','GWM','Lexus',
  'Porsche','Land Rover','Mini','Chery','Caoa Chery','JAC',
]

interface Props { initialData: Vehicle[] }

export default function EstoqueClient({ initialData }: Props) {
  const [vehicles, setVehicles] = useState<Vehicle[]>(initialData)
  const [search, setSearch] = useState('')
  const [brandFilter, setBrandFilter] = useState<string | null>(null)
  const [maxPrice, setMaxPrice] = useState('')
  const [maxKm, setMaxKm] = useState('')

  // Realtime sync — atualiza quando o CRM muda
  useEffect(() => {
    const channel = supabase
      .channel('vitrine-realtime')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'vehicles' }, async () => {
        const { data } = await supabase
          .from('vehicles')
          .select('*')
          .eq('publish_to_site', true)
          .neq('status', 'sold')
          .order('created_at', { ascending: false })
        if (data) setVehicles(data as Vehicle[])
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [])

  const filtered = useMemo(() => {
    return vehicles.filter(v => {
      const s = search.toLowerCase()
      const matchSearch = !s || `${v.brand} ${v.model}`.toLowerCase().includes(s)
      const matchBrand = !brandFilter || v.brand?.toLowerCase() === brandFilter.toLowerCase()
      const matchPrice = !maxPrice || (v.price ?? 0) <= parseInt(maxPrice.replace(/\D/g, ''))
      const matchKm = !maxKm || (v.km ?? 0) <= parseInt(maxKm.replace(/\D/g, ''))
      return matchSearch && matchBrand && matchPrice && matchKm
    })
  }, [vehicles, search, brandFilter, maxPrice, maxKm])

  const hasFilters = search || brandFilter || maxPrice || maxKm

  const clearFilters = () => {
    setSearch('')
    setBrandFilter(null)
    setMaxPrice('')
    setMaxKm('')
  }

  return (
    <div>
      {/* Filtros */}
      <div className="bg-dark-700/50 rounded-2xl p-5 mb-8 border border-dark-600">
        <div className="flex flex-col md:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input type="text" placeholder="Buscar marca ou modelo..."
              value={search} onChange={e => setSearch(e.target.value)}
              className="w-full bg-dark-800 border border-dark-600 rounded-xl
                         pl-9 pr-4 py-3 text-white placeholder-gray-600 text-sm
                         focus:border-yellow-400/50 outline-none transition-colors" />
          </div>
          <input type="text" placeholder="Preço máx. (ex: 80000)"
            value={maxPrice} onChange={e => setMaxPrice(e.target.value)}
            className="bg-dark-800 border border-dark-600 rounded-xl px-4 py-3
                       text-white placeholder-gray-600 text-sm
                       focus:border-yellow-400/50 outline-none w-full md:w-48 transition-colors" />
          <input type="text" placeholder="KM máx. (ex: 50000)"
            value={maxKm} onChange={e => setMaxKm(e.target.value)}
            className="bg-dark-800 border border-dark-600 rounded-xl px-4 py-3
                       text-white placeholder-gray-600 text-sm
                       focus:border-yellow-400/50 outline-none w-full md:w-44 transition-colors" />
        </div>

        {/* Marcas */}
        <div className="flex flex-wrap gap-2">
          {BRANDS.map(b => (
            <button key={b} onClick={() => setBrandFilter(brandFilter === b ? null : b)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                brandFilter === b
                  ? 'bg-yellow-400 text-black border-yellow-400'
                  : 'border-dark-500 text-gray-400 hover:border-yellow-400/50 hover:text-gray-200'
              }`}>
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* Resultado header */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-gray-400 text-sm">
          <span className="text-white font-bold">{filtered.length}</span>{' '}
          veículo{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}
        </p>
        {hasFilters && (
          <button onClick={clearFilters}
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-yellow-400
                       border border-dark-600 hover:border-yellow-400/50 px-3 py-1.5
                       rounded-full transition-colors">
            <X size={12} /> Limpar filtros
          </button>
        )}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-2xl text-gray-600 mb-2">Nenhum veículo encontrado</p>
          <p className="text-sm text-gray-700">Tente ajustar os filtros de busca</p>
          {hasFilters && (
            <button onClick={clearFilters}
              className="mt-4 text-yellow-400 hover:text-yellow-300 text-sm underline">
              Limpar todos os filtros
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map(v => <VehicleCard key={v.id} vehicle={v} />)}
        </div>
      )}
    </div>
  )
}
