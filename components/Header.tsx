'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [open, setOpen] = useState(false)
  const nomeLoja = process.env.NEXT_PUBLIC_NOME_LOJA ?? '7Business Veículos'
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? ''

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-dark-900/95 backdrop-blur-sm border-b border-dark-700">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-black text-xl text-white tracking-tight">
          {nomeLoja}
        </Link>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/estoque" className="text-gray-300 hover:text-yellow-400 transition-colors uppercase tracking-wide">
            Estoque
          </Link>
          <Link href={`https://wa.me/${whatsapp}?text=Olá! Gostaria de mais informações.`}
            target="_blank" rel="noopener"
            className="text-gray-300 hover:text-yellow-400 transition-colors uppercase tracking-wide">
            Contato
          </Link>
          <Link href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener"
            className="flex items-center gap-2 bg-whatsapp hover:bg-green-600 text-white
                       px-5 py-2 rounded-full text-sm font-semibold transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.855L0 24l6.335-1.507A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.007-1.371l-.36-.214-3.727.887.927-3.618-.235-.372A9.818 9.818 0 1112 21.818z"/>
            </svg>
            WhatsApp
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button className="md:hidden text-white p-1" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-dark-900 border-t border-dark-700 px-4 py-4 flex flex-col gap-3">
          <Link href="/estoque" className="text-white hover:text-yellow-400 py-2 font-medium"
            onClick={() => setOpen(false)}>Estoque</Link>
          <Link href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener"
            className="text-white hover:text-yellow-400 py-2 font-medium"
            onClick={() => setOpen(false)}>Contato</Link>
        </div>
      )}
    </header>
  )
}
