import Link from 'next/link'
import Image from 'next/image'
import { Gauge, Calendar, Star } from 'lucide-react'
import { Vehicle } from '@/types/vehicle'

interface Props { vehicle: Vehicle }

export default function VehicleCard({ vehicle }: Props) {
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? ''
  const foto = vehicle.photos?.[0] ?? null
  const nome = `${vehicle.brand} ${vehicle.model}`
  const msg = encodeURIComponent(
    `Olá! Vi o ${nome} ${vehicle.year ?? ''} por R$${vehicle.price?.toLocaleString('pt-BR') ?? ''} no site e tenho interesse!`
  )

  return (
    <div className="bg-dark-700 rounded-2xl overflow-hidden border border-dark-600
                    hover:border-yellow-400/40 hover:-translate-y-1.5 transition-all
                    duration-300 group flex flex-col">
      {/* Photo */}
      <div className="relative aspect-[4/3] overflow-hidden bg-dark-900">
        {foto ? (
          <Image
            src={foto}
            alt={nome}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            unoptimized
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1" className="text-dark-500">
              <path d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11a2 2 0 012 2v3m4 10H9a2 2 0 01-2-2V9a2 2 0 012-2h11a2 2 0 012 2v9a2 2 0 01-2 2z"/>
            </svg>
          </div>
        )}
        {vehicle.featured && (
          <span className="absolute top-3 left-3 flex items-center gap-1
                           bg-yellow-400 text-black text-xs font-black
                           px-2.5 py-1 rounded-full">
            <Star size={10} fill="black" /> DESTAQUE
          </span>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-white font-bold text-base leading-tight line-clamp-2">
          {nome}
        </h3>

        <div className="flex items-center gap-3 mt-2 text-gray-500 text-xs">
          {vehicle.year && (
            <span className="flex items-center gap-1">
              <Calendar size={12} /> {vehicle.year}
            </span>
          )}
          {vehicle.km !== null && (
            <span className="flex items-center gap-1">
              <Gauge size={12} /> {vehicle.km.toLocaleString('pt-BR')} km
            </span>
          )}
        </div>

        {vehicle.price && (
          <div className="mt-3">
            <p className="text-gray-600 text-xs">por apenas</p>
            <p className="text-yellow-400 font-black text-2xl leading-tight">
              R$ {vehicle.price.toLocaleString('pt-BR')}
            </p>
          </div>
        )}

        <div className="mt-4 flex gap-2 mt-auto">
          <Link href={`/estoque/${vehicle.id}`}
            className="flex-1 text-center bg-dark-600 hover:bg-dark-500 text-white
                       py-2.5 rounded-xl text-sm font-semibold transition-colors">
            Ver detalhes
          </Link>
          <Link href={`https://wa.me/${whatsapp}?text=${msg}`} target="_blank" rel="noopener"
            className="flex-1 text-center bg-whatsapp hover:bg-green-600 text-white
                       py-2.5 rounded-xl text-sm font-semibold transition-colors">
            WhatsApp
          </Link>
        </div>
      </div>
    </div>
  )
}
