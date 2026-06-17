'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Gauge, Calendar, Fuel, Settings, Car, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react'
import { getVehicleById } from '@/lib/supabase'
import { Vehicle } from '@/types/vehicle'

export default function VehicleDetailPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [vehicle, setVehicle] = useState<Vehicle | null>(null)
  const [loading, setLoading] = useState(true)
  const [photoIndex, setPhotoIndex] = useState(0)

  const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/﻿/g, '').trim()

  useEffect(() => {
    getVehicleById(id).then(v => {
      if (!v) router.replace('/estoque')
      else setVehicle(v)
      setLoading(false)
    })
  }, [id, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-yellow-400 border-t-transparent animate-spin" />
      </div>
    )
  }

  if (!vehicle) return null

  const nome = `${vehicle.brand} ${vehicle.model}`
  const photos = vehicle.photos?.length ? vehicle.photos : []
  const msg = encodeURIComponent(
    `Ola! Vi o ${nome} ${vehicle.year ?? ''} por R$${vehicle.price?.toLocaleString('pt-BR') ?? ''} no site e tenho interesse!`
  )

  const prev = () => setPhotoIndex(i => (i - 1 + photos.length) % photos.length)
  const next = () => setPhotoIndex(i => (i + 1) % photos.length)

  const specs = [
    vehicle.year        ? { icon: <Calendar size={16} />, label: 'Ano',           value: String(vehicle.year) }                         : null,
    vehicle.km != null  ? { icon: <Gauge size={16} />,    label: 'Quilometragem', value: `${vehicle.km.toLocaleString('pt-BR')} km` }    : null,
    vehicle.fuel        ? { icon: <Fuel size={16} />,     label: 'Combustivel',   value: vehicle.fuel }                                  : null,
    vehicle.transmission? { icon: <Settings size={16} />, label: 'Cambio',        value: vehicle.transmission }                          : null,
    vehicle.color       ? { icon: <Car size={16} />,      label: 'Cor',           value: vehicle.color }                                 : null,
    vehicle.doors       ? { icon: <Car size={16} />,      label: 'Portas',        value: `${vehicle.doors} portas` }                     : null,
  ].filter(Boolean) as { icon: React.ReactNode; label: string; value: string }[]

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-dark-900 border-b border-dark-700 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <Link href="/estoque"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-yellow-400 transition-colors">
            <ArrowLeft size={16} /> Voltar ao estoque
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-2 gap-10">

          {/* Galeria */}
          <div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-dark-800 group">
              {photos.length > 0 ? (
                <>
                  <Image src={photos[photoIndex]} alt={nome} fill className="object-cover" unoptimized />
                  {photos.length > 1 && (
                    <>
                      <button onClick={prev}
                        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80
                                   text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ChevronLeft size={20} />
                      </button>
                      <button onClick={next}
                        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80
                                   text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ChevronRight size={20} />
                      </button>
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                        {photos.map((_, i) => (
                          <button key={i} onClick={() => setPhotoIndex(i)}
                            className={`rounded-full transition-all duration-200 ${
                              i === photoIndex ? 'bg-yellow-400 w-5 h-2' : 'bg-white/40 w-2 h-2'
                            }`} />
                        ))}
                      </div>
                    </>
                  )}
                </>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-dark-500">
                  <Car size={64} strokeWidth={1} />
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {photos.length > 1 && (
              <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                {photos.map((p, i) => (
                  <button key={i} onClick={() => setPhotoIndex(i)}
                    className={`relative flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-colors ${
                      i === photoIndex ? 'border-yellow-400' : 'border-dark-600 hover:border-dark-400'
                    }`}>
                    <Image src={p} alt="" fill className="object-cover" unoptimized />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-yellow-400 text-xs font-bold uppercase tracking-widest mb-1">{vehicle.brand}</p>
              <h1 className="text-3xl font-black text-white">{nome}</h1>
              {vehicle.body_type && <p className="text-gray-500 text-sm mt-1">{vehicle.body_type}</p>}
            </div>

            {vehicle.price && (
              <div className="bg-dark-700 rounded-2xl p-5 border border-dark-600">
                <p className="text-gray-500 text-xs mb-1">Preco</p>
                <p className="text-yellow-400 font-black text-4xl">
                  R$ {vehicle.price.toLocaleString('pt-BR')}
                </p>
                {vehicle.price_fipe && (
                  <p className="text-gray-600 text-xs mt-1">
                    FIPE: R$ {vehicle.price_fipe.toLocaleString('pt-BR')}
                  </p>
                )}
              </div>
            )}

            {specs.length > 0 && (
              <div className="grid grid-cols-2 gap-3">
                {specs.map(s => (
                  <div key={s.label} className="bg-dark-700 rounded-xl p-4 border border-dark-600 flex items-center gap-3">
                    <span className="text-yellow-400">{s.icon}</span>
                    <div>
                      <p className="text-gray-500 text-xs">{s.label}</p>
                      <p className="text-white text-sm font-semibold">{s.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {vehicle.description && (
              <div>
                <h3 className="text-white font-bold mb-2 text-sm uppercase tracking-wider">Descricao</h3>
                <p className="text-gray-400 text-sm leading-relaxed whitespace-pre-line">{vehicle.description}</p>
              </div>
            )}

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 mt-auto">
              <Link href={`https://wa.me/${whatsapp}?text=${msg}`} target="_blank" rel="noopener"
                className="flex-1 flex items-center justify-center gap-2 bg-whatsapp hover:bg-green-600
                           text-white font-bold py-4 rounded-2xl transition-colors text-base">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.855L0 24l6.335-1.507A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.007-1.371l-.36-.214-3.727.887.927-3.618-.235-.372A9.818 9.818 0 1112 21.818z"/>
                </svg>
                Tenho interesse!
              </Link>
              <Link href={`https://wa.me/${whatsapp}?text=${encodeURIComponent('Ola! Gostaria de simular um financiamento de veiculo.')}`}
                target="_blank" rel="noopener"
                className="flex-1 flex items-center justify-center border-2 border-dark-600
                           hover:border-yellow-400/50 text-white font-bold py-4 rounded-2xl
                           transition-colors text-base">
                Simular financiamento
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
