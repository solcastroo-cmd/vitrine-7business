import Link from 'next/link'
import Image from 'next/image'
import { Gauge, Calendar } from 'lucide-react'
import { Vehicle } from '@/types/vehicle'

interface Props { vehicle: Vehicle }

const WA = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.855L0 24l6.335-1.507A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.007-1.371l-.36-.214-3.727.887.927-3.618-.235-.372A9.818 9.818 0 1112 21.818z"/>
  </svg>
)

export default function VehicleCard({ vehicle }: Props) {
  const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/﻿/g, '').trim()
  const foto = vehicle.photos?.[0] ?? null
  const nome = `${vehicle.brand} ${vehicle.model}`
  const msg = encodeURIComponent(
    `Olá! Vi o ${nome} ${vehicle.year ?? ''} por R$${vehicle.price?.toLocaleString('pt-BR') ?? ''} no site e tenho interesse!`
  )

  return (
    <div className="bg-dark-700 overflow-hidden border border-dark-500
                    hover:border-gold/50 hover:-translate-y-1 transition-all
                    duration-300 group flex flex-col">
      {/* Photo */}
      <div className="relative aspect-[4/3] overflow-hidden bg-dark-800">
        {foto ? (
          <Image
            src={foto}
            alt={nome}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            unoptimized
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-dark-400">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11a2 2 0 012 2v3m4 10H9a2 2 0 01-2-2V9a2 2 0 012-2h11a2 2 0 012 2v9a2 2 0 01-2 2z"/>
            </svg>
          </div>
        )}
        {vehicle.featured && (
          <span className="absolute top-3 left-3 gold-bg text-black text-xs font-black px-3 py-1 uppercase tracking-wide">
            ★ Destaque
          </span>
        )}
        {/* Gold bottom line on hover */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
      </div>

      {/* Info */}
      <div className="p-5 flex flex-col flex-1">
        <p className="text-gold text-xs font-bold uppercase tracking-widest mb-1">{vehicle.brand}</p>
        <h3 className="text-white font-bold text-base leading-tight line-clamp-2">{vehicle.model}</h3>

        <div className="flex items-center gap-3 mt-2 text-gray-500 text-xs">
          {vehicle.year && (
            <span className="flex items-center gap-1"><Calendar size={11} /> {vehicle.year}</span>
          )}
          {vehicle.km != null && (
            <span className="flex items-center gap-1"><Gauge size={11} /> {vehicle.km.toLocaleString('pt-BR')} km</span>
          )}
        </div>

        {vehicle.price && (
          <div className="mt-4 pt-4 border-t border-dark-500">
            <p className="text-gray-600 text-xs uppercase tracking-wider">Preço</p>
            <p className="gold-text font-black text-2xl leading-tight mt-0.5">
              R$ {vehicle.price.toLocaleString('pt-BR')}
            </p>
          </div>
        )}

        <div className="mt-4 flex gap-2 mt-auto">
          <Link href={`/estoque/${vehicle.id}`}
            className="flex-1 text-center border border-dark-400 hover:border-gold/50
                       text-gray-300 hover:text-gold py-2.5 text-xs font-bold
                       uppercase tracking-wide transition-colors">
            Ver Detalhes
          </Link>
          <Link href={`https://wa.me/${whatsapp}?text=${msg}`} target="_blank" rel="noopener"
            className="flex-1 text-center flex items-center justify-center gap-1.5
                       bg-whatsapp hover:bg-green-500 text-white py-2.5 text-xs
                       font-bold uppercase tracking-wide transition-colors">
            <WA /> WhatsApp
          </Link>
        </div>
      </div>
    </div>
  )
}
