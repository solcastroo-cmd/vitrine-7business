'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, Phone, Clock, Instagram } from 'lucide-react'

const WA_ICON = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.855L0 24l6.335-1.507A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.007-1.371l-.36-.214-3.727.887.927-3.618-.235-.372A9.818 9.818 0 1112 21.818z"/>
  </svg>
)

export default function Header() {
  const [open, setOpen] = useState(false)
  const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/﻿/g, '').trim()
  const horario  = process.env.NEXT_PUBLIC_HORARIO ?? ''

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top bar */}
      <div className="hidden md:block bg-dark-800 border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between">
          <div className="flex items-center gap-6 text-xs text-gray-400">
            <span className="flex items-center gap-1.5">
              <Clock size={11} className="text-gold" />
              {horario}
            </span>
            <Link href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener"
              className="flex items-center gap-1.5 hover:text-gold transition-colors">
              <Phone size={11} className="text-gold" />
              (85) 9 9403-3032
            </Link>
          </div>
          <div className="flex items-center gap-3 text-gray-400">
            <Link href="https://www.instagram.com/phdmotorsoficial/" target="_blank" rel="noopener"
              className="hover:text-gold transition-colors">
              <Instagram size={13} />
            </Link>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-dark-900/97 backdrop-blur-md border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="relative h-12 w-40">
              <Image
                src="/images/logo.png"
                alt="PHD Motors"
                fill
                className="object-contain object-left"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
              />
            </div>
            <span className="gold-text font-black text-2xl tracking-widest ml-1 hidden-when-logo">PHD <span className="text-white font-light">MOTORS</span></span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { href: '/',         label: 'Home' },
              { href: '/estoque',  label: 'Nosso Estoque' },
              { href: '/estoque',  label: 'Quero Comprar' },
              { href: '/sobre',    label: 'Sobre a PHD' },
            ].map(({ href, label }) => (
              <Link key={label} href={href}
                className="px-4 py-2 text-sm font-semibold text-gray-300 hover:text-gold transition-colors uppercase tracking-wide">
                {label}
              </Link>
            ))}
            <Link href={`https://wa.me/${whatsapp}?text=Olá! Gostaria de mais informações sobre os veículos.`}
              target="_blank" rel="noopener"
              className="ml-3 flex items-center gap-2 bg-whatsapp hover:bg-green-500 text-white
                         px-5 py-2 rounded-full text-sm font-bold transition-all hover:scale-105">
              <WA_ICON /> WhatsApp
            </Link>
          </nav>

          <button className="md:hidden text-gold p-1" onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-dark-800 border-b border-gold/20 px-4 py-4 flex flex-col gap-1">
          {[
            { href: '/', label: 'Home' },
            { href: '/estoque', label: 'Nosso Estoque' },
            { href: `https://wa.me/${whatsapp}?text=Olá! Gostaria de vender meu veículo.`, label: 'Quero Vender' },
          ].map(({ href, label }) => (
            <Link key={label} href={href}
              className="text-gray-300 hover:text-gold py-3 font-semibold border-b border-dark-500 uppercase text-sm tracking-wide"
              onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <Link href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener"
            className="mt-3 flex items-center justify-center gap-2 bg-whatsapp text-white py-3 rounded-xl font-bold">
            <WA_ICON /> Falar no WhatsApp
          </Link>
        </div>
      )}
    </header>
  )
}
