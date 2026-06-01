import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getVehicleById, getPublishedVehicles } from '@/lib/supabase'
import { Calendar, Gauge, Palette, Settings, Fuel, ArrowLeft, DoorOpen } from 'lucide-react'
import type { Metadata } from 'next'

export const revalidate = 60

export async function generateStaticParams() {
  const vehicles = await getPublishedVehicles()
  return vehicles.map(v => ({ id: v.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const vehicle = await getVehicleById(id)
  if (!vehicle) return { title: 'Veículo não encontrado' }
  return {
    title: `${vehicle.brand} ${vehicle.model} ${vehicle.year} | 7Business Veículos`,
    description: `${vehicle.brand} ${vehicle.model} ${vehicle.year}, ${vehicle.km?.toLocaleString('pt-BR')} km por R$${vehicle.price?.toLocaleString('pt-BR')}`,
  }
}

export default async function VeiculoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const vehicle = await getVehicleById(id)
  if (!vehicle) notFound()

  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? ''
  const nome = `${vehicle.brand} ${vehicle.model}`
  const msg = encodeURIComponent(
    `Olá! Vi o ${nome} ${vehicle.year ?? ''} por R$${vehicle.price?.toLocaleString('pt-BR') ?? ''} no site e tenho interesse! Podem me dar mais detalhes?`
  )
  const fotos = vehicle.photos?.length ? vehicle.photos : []

  const specs = [
    { icon: Calendar, label: 'Ano', value: vehicle.year },
    { icon: Gauge, label: 'Quilometragem', value: vehicle.km ? `${vehicle.km.toLocaleString('pt-BR')} km` : null },
    { icon: Palette, label: 'Cor', value: vehicle.color },
    { icon: Settings, label: 'Câmbio', value: vehicle.transmission },
    { icon: Fuel, label: 'Combustível', value: vehicle.fuel },
    { icon: DoorOpen, label: 'Portas', value: vehicle.doors },
  ].filter(s => s.value !== null && s.value !== undefined)

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Breadcrumb */}
        <Link href="/estoque"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-yellow-400
                     mb-8 transition-colors text-sm group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Voltar ao estoque
        </Link>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Galeria */}
          <div className="space-y-3">
            {/* Foto principal */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-dark-700 border border-dark-600">
              {fotos[0] ? (
                <Image src={fotos[0]} alt={nome} fill
                  className="object-cover" unoptimized priority />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-dark-500">
                  <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5">
                    <path d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11a2 2 0 012 2v3m4 10H9a2 2 0 01-2-2V9a2 2 0 012-2h11a2 2 0 012 2v9a2 2 0 01-2 2z"/>
                  </svg>
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {fotos.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {fotos.slice(1, 5).map((f, i) => (
                  <div key={i}
                    className="relative aspect-square rounded-xl overflow-hidden bg-dark-700 border border-dark-600">
                    <Image src={f} alt={`${nome} foto ${i + 2}`} fill
                      className="object-cover" unoptimized />
                  </div>
                ))}
              </div>
            )}

            {fotos.length > 5 && (
              <p className="text-gray-600 text-xs text-center">
                +{fotos.length - 5} foto{fotos.length - 5 !== 1 ? 's' : ''} disponíve{fotos.length - 5 !== 1 ? 'is' : 'l'}
              </p>
            )}
          </div>

          {/* Detalhes */}
          <div>
            <div className="mb-6">
              <p className="text-gray-500 text-sm mb-1">{vehicle.brand}</p>
              <h1 className="text-4xl font-black text-white leading-tight">
                {vehicle.model}
              </h1>
              {vehicle.year && (
                <p className="text-gray-400 text-lg mt-1">{vehicle.year}</p>
              )}
            </div>

            {/* Preço */}
            {vehicle.price && (
              <div className="bg-dark-700 rounded-2xl p-6 border border-dark-600 mb-6">
                {vehicle.price_fipe && vehicle.price_fipe > vehicle.price && (
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-gray-500 text-sm line-through">
                      FIPE R$ {vehicle.price_fipe.toLocaleString('pt-BR')}
                    </p>
                    <span className="bg-green-900/50 text-green-400 text-xs font-bold px-2 py-0.5 rounded-full">
                      -{Math.round((1 - vehicle.price / vehicle.price_fipe) * 100)}%
                    </span>
                  </div>
                )}
                <p className="text-gray-400 text-xs mb-1">Preço</p>
                <p className="text-yellow-400 font-black text-5xl leading-none">
                  R$ {vehicle.price.toLocaleString('pt-BR')}
                </p>
              </div>
            )}

            {/* Specs */}
            {specs.length > 0 && (
              <div className="grid grid-cols-2 gap-3 mb-6">
                {specs.map(({ icon: Icon, label, value }) => (
                  <div key={label}
                    className="flex items-center gap-3 bg-dark-700 rounded-xl p-3.5 border border-dark-600">
                    <Icon size={18} className="text-yellow-400 shrink-0" />
                    <div>
                      <p className="text-gray-600 text-xs">{label}</p>
                      <p className="text-white font-semibold text-sm">{String(value)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Descrição */}
            {vehicle.description && (
              <div className="mb-6 bg-dark-700/50 rounded-xl p-4 border border-dark-600">
                <h3 className="text-white font-bold text-sm mb-2 uppercase tracking-wide">
                  Sobre o veículo
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">{vehicle.description}</p>
              </div>
            )}

            {/* CTA WhatsApp */}
            <Link
              href={`https://wa.me/${whatsapp}?text=${msg}`}
              target="_blank" rel="noopener"
              className="flex items-center justify-center gap-3 w-full bg-whatsapp
                         hover:bg-green-600 text-white font-black py-4 rounded-2xl
                         text-lg transition-all hover:-translate-y-0.5 shadow-lg
                         shadow-green-900/30">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.855L0 24l6.335-1.507A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.007-1.371l-.36-.214-3.727.887.927-3.618-.235-.372A9.818 9.818 0 1112 21.818z"/>
              </svg>
              Tenho interesse neste veículo
            </Link>

            <p className="text-center text-gray-600 text-xs mt-3">
              Clique para iniciar uma conversa no WhatsApp
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
