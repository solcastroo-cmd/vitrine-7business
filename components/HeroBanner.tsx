'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const slides = [
  {
    badge: 'Estoque Disponível Agora',
    title: 'Encontre seu\npróximo veículo',
    sub: 'Estoque completo com os melhores preços e condições de financiamento.',
  },
  {
    badge: 'Financiamento Facilitado',
    title: 'Realize o sonho\ndo seu carro',
    sub: 'Trabalhamos com as principais financeiras para você pagar menos.',
  },
]

export default function HeroBanner() {
  const [current, setCurrent] = useState(0)
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? ''

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % slides.length), 5000)
    return () => clearInterval(t)
  }, [])

  const slide = slides[current]

  return (
    <section className="relative min-h-[65vh] flex items-center overflow-hidden
                        bg-gradient-to-br from-dark-900 via-dark-800 to-zinc-900">
      {/* Decorative grid */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />

      {/* Glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96
                      bg-yellow-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 py-24 w-full">
        <div className="max-w-2xl">
          <span className="inline-block bg-yellow-400 text-black text-xs font-black
                           px-4 py-1.5 rounded-full mb-6 uppercase tracking-widest">
            {slide.badge}
          </span>

          <h1 className="text-5xl md:text-7xl font-black text-white leading-none mb-6
                         whitespace-pre-line transition-all duration-500">
            {slide.title}
          </h1>

          <p className="text-lg text-gray-400 mb-10 max-w-lg leading-relaxed">
            {slide.sub}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/estoque"
              className="bg-yellow-400 hover:bg-yellow-300 text-black font-black
                         px-8 py-4 rounded-2xl text-base transition-all
                         hover:-translate-y-0.5 text-center">
              Ver Estoque Completo →
            </Link>
            <Link href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener"
              className="border-2 border-white/20 hover:border-white/50 text-white
                         font-bold px-8 py-4 rounded-2xl text-base transition-all
                         hover:-translate-y-0.5 text-center backdrop-blur-sm">
              Falar no WhatsApp
            </Link>
          </div>
        </div>
      </div>

      {/* Slide dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)}
            className={`rounded-full transition-all duration-300 ${
              i === current ? 'bg-yellow-400 w-6 h-2' : 'bg-gray-600 w-2 h-2'
            }`} />
        ))}
      </div>
    </section>
  )
}
