import EstoqueClient from '@/components/EstoqueClient'
import { getPublishedVehicles } from '@/lib/supabase'
import type { Metadata } from 'next'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Estoque Completo | 7Business Veículos',
  description: 'Confira nosso estoque completo de veículos com os melhores preços.',
}

export default async function EstoquePage() {
  const vehicles = await getPublishedVehicles()

  return (
    <div className="min-h-screen">
      {/* Header da página */}
      <div className="bg-dark-900 border-b border-dark-700 py-10">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-yellow-400 text-sm font-bold uppercase tracking-widest mb-1">
            Nossos veículos
          </p>
          <h1 className="text-4xl font-black text-white">
            Estoque <span className="text-yellow-400">Completo</span>
          </h1>
          <p className="text-gray-500 mt-2 text-sm">
            {vehicles.length} veículo{vehicles.length !== 1 ? 's' : ''} disponíve{vehicles.length !== 1 ? 'is' : 'l'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <EstoqueClient initialData={vehicles} />
      </div>
    </div>
  )
}
