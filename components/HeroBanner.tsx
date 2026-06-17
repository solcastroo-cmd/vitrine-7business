'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const WA = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.855L0 24l6.335-1.507A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.007-1.371l-.36-.214-3.727.887.927-3.618-.235-.372A9.818 9.818 0 1112 21.818z"/>
  </svg>
)

type CTA = { label: string; href?: string; type?: string }
type Slide = { eyebrow: string; title: string; sub: string; cta1: CTA; cta2: CTA }

const slides: Slide[] = [
  {
    eyebrow: 'Seminovos Premium',
    title: 'Seja Bem-vindo à\nPHD Motors',
    sub: 'Mais de 9 veículos premium em estoque. Financiamento em 24h, atendimento pelo WhatsApp — sem burocracia, sem perder tempo.',
    cta1: { label: 'Ver Estoque Completo', href: '/estoque' },
    cta2: { label: 'Falar no WhatsApp', type: 'wa' },
  },
  {
    eyebrow: 'Realize seu sonho',
    title: 'Compre seu carro\nna PHD Motors',
    sub: 'Financiamento facilitado, aprovação rápida e atendimento pelo WhatsApp. Escolha o seu carro agora.',
    cta1: { label: 'Quero Comprar Agora', href: '/estoque' },
    cta2: { label: 'Falar no WhatsApp', type: 'wa' },
  },
]

export default function HeroBanner() {
  const [current, setCurrent] = useState(0)
  const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/﻿/g, '').trim()

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % slides.length), 6000)
    return () => clearInterval(t)
  }, [])

  const slide = slides[current]

  function ctaHref(cta: { label: string; href?: string; type?: string }) {
    if (cta.href) return cta.href
    if (cta.type === 'wa') return `https://wa.me/${whatsapp}?text=Olá! Vi o site e gostaria de informações sobre os veículos.`
    if (cta.type === 'wa-vender') return `https://wa.me/${whatsapp}?text=Olá! Gostaria de vender meu veículo. Podem fazer uma avaliação?`
    return '#'
  }

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-dark-900">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/loja.jpg"
          alt="PHD Motors"
          fill
          className="object-cover opacity-40"
          priority
          onError={() => {}}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
      </div>

      {/* Gold glow */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[600px]
                      bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 py-32 w-full">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-10 bg-gold" />
            <span className="text-gold text-xs font-bold uppercase tracking-[0.3em]">
              {slide.eyebrow}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-black text-white leading-none mb-6
                         whitespace-pre-line">
            {slide.title}
          </h1>

          <p className="text-lg text-gray-300 mb-10 max-w-lg leading-relaxed">
            {slide.sub}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href={ctaHref(slide.cta1)}
              target={slide.cta1.type ? '_blank' : undefined}
              rel={slide.cta1.type ? 'noopener' : undefined}
              className="gold-bg text-black font-black px-8 py-4 rounded-none text-sm
                         uppercase tracking-widest transition-all hover:brightness-110
                         hover:-translate-y-0.5 text-center">
              {slide.cta1.label} →
            </Link>
            <Link href={ctaHref(slide.cta2)}
              target={slide.cta2.type ? '_blank' : undefined}
              rel={slide.cta2.type ? 'noopener' : undefined}
              className="flex items-center justify-center gap-2 border border-gold/50
                         hover:border-gold text-gold hover:text-gold-light font-bold
                         px-8 py-4 rounded-none text-sm uppercase tracking-widest
                         transition-all hover:-translate-y-0.5">
              {slide.cta2.type === 'wa' && <WA />}
              {slide.cta2.label}
            </Link>
          </div>
        </div>
      </div>

      {/* Slide dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)}
            className={`transition-all duration-300 ${
              i === current ? 'bg-gold w-8 h-1' : 'bg-gray-600 w-2 h-1'
            }`} />
        ))}
      </div>
    </section>
  )
}
