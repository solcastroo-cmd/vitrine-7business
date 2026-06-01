import Link from 'next/link'
import HeroBanner from '@/components/HeroBanner'
import VehicleCard from '@/components/VehicleCard'
import { getPublishedVehicles } from '@/lib/supabase'

export const revalidate = 60

export default async function HomePage() {
  const vehicles = await getPublishedVehicles()
  const novidades = vehicles.slice(0, 3)
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? ''

  return (
    <>
      <HeroBanner />

      {/* Últimas novidades */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-yellow-400 text-sm font-bold uppercase tracking-widest mb-2">
              Recém chegados
            </p>
            <h2 className="text-4xl font-black text-white">
              Últimas <span className="text-yellow-400">Novidades</span>
            </h2>
          </div>
          <Link href="/estoque"
            className="text-sm text-gray-400 hover:text-yellow-400 border border-dark-600
                       hover:border-yellow-400/50 px-5 py-2.5 rounded-xl transition-all
                       whitespace-nowrap">
            Ver estoque completo →
          </Link>
        </div>

        {vehicles.length === 0 ? (
          <div className="text-center py-20 text-gray-600">
            <p className="text-lg">Estoque em atualização. Volte em breve!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {novidades.map(v => <VehicleCard key={v.id} vehicle={v} />)}
          </div>
        )}
      </section>

      {/* CTA duplo */}
      <section className="bg-dark-900 border-y border-dark-700 py-16">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-5">
          {/* Venda */}
          <div className="relative overflow-hidden bg-gradient-to-br from-dark-700 to-dark-800
                          rounded-2xl p-8 border border-dark-600 hover:border-yellow-400/30
                          transition-all group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/5 rounded-full
                            -translate-y-1/2 translate-x-1/2 group-hover:bg-yellow-400/10
                            transition-all" />
            <span className="text-4xl mb-4 block">🚗</span>
            <h3 className="text-2xl font-black text-white mb-2">Venda seu Carro</h3>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Solicite uma avaliação online gratuita e receba uma proposta justa pelo seu veículo.
            </p>
            <Link href={`https://wa.me/${whatsapp}?text=Olá! Gostaria de vender meu carro. Podem fazer uma avaliação?`}
              target="_blank" rel="noopener"
              className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black
                         font-bold px-6 py-3 rounded-xl transition-colors text-sm">
              Avaliar agora →
            </Link>
          </div>

          {/* Financiamento */}
          <div className="relative overflow-hidden bg-gradient-to-br from-dark-700 to-dark-800
                          rounded-2xl p-8 border border-dark-600 hover:border-whatsapp/30
                          transition-all group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-400/5 rounded-full
                            -translate-y-1/2 translate-x-1/2 group-hover:bg-green-400/10
                            transition-all" />
            <span className="text-4xl mb-4 block">💰</span>
            <h3 className="text-2xl font-black text-white mb-2">Financie seu Sonho</h3>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Trabalhamos com as principais financeiras do mercado para garantir as melhores taxas.
            </p>
            <Link href={`https://wa.me/${whatsapp}?text=Olá! Gostaria de simular um financiamento de veículo.`}
              target="_blank" rel="noopener"
              className="inline-block bg-whatsapp hover:bg-green-600 text-white
                         font-bold px-6 py-3 rounded-xl transition-colors text-sm">
              Simular financiamento →
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      {vehicles.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { n: `${vehicles.length}+`, label: 'Veículos em estoque' },
              { n: '100%', label: 'Digital e sem burocracia' },
              { n: '5★', label: 'Avaliação dos clientes' },
              { n: '0km', label: 'De distância via WhatsApp' },
            ].map(({ n, label }) => (
              <div key={label} className="bg-dark-700 rounded-2xl p-6 text-center border border-dark-600">
                <p className="text-yellow-400 font-black text-3xl">{n}</p>
                <p className="text-gray-500 text-sm mt-1">{label}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
