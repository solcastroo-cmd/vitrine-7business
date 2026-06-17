'use client'
import Link from 'next/link'
import Image from 'next/image'

const INSTAGRAM_URL = 'https://www.instagram.com/phdmotorsoficial/'
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Av.+Desembargador+Gonzaga+1328+Fortaleza+CE'
const MAPS_EMBED = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.3!2d-38.5!3d-3.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAv.+Desembargador+Gonzaga+1328%2C+Fortaleza+CE!5e0!3m2!1spt-BR!2sbr!4v1'

const WA = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.855L0 24l6.335-1.507A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.007-1.371l-.36-.214-3.727.887.927-3.618-.235-.372A9.818 9.818 0 1112 21.818z"/>
  </svg>
)

export default function Footer() {
  const endereco = process.env.NEXT_PUBLIC_ENDERECO ?? ''
  const horario  = process.env.NEXT_PUBLIC_HORARIO ?? ''
  const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/﻿/g, '').trim()
  const year     = new Date().getFullYear()

  return (
    <footer className="bg-dark-800 border-t border-gold/20 mt-0">
      {/* CTA strip */}
      <div className="gold-bg py-5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-black font-black text-lg uppercase tracking-wider">
            Encontrou o carro dos seus sonhos?
          </p>
          <Link href={`https://wa.me/${whatsapp}?text=Olá! Gostaria de mais informações sobre um veículo.`}
            target="_blank" rel="noopener"
            className="flex items-center gap-2 bg-black text-white font-bold px-7 py-3 text-sm uppercase tracking-widest hover:bg-dark-600 transition-colors">
            <WA /> Falar Agora no WhatsApp
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Col 1 — Logo + desc */}
          <div>
            <div className="relative h-14 w-44 mb-4">
              <Image src="/images/logo.png" alt="PHD Motors" fill className="object-contain object-left"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Especialistas em seminovos premium. Estoque selecionado, atendimento personalizado e financiamento facilitado.
            </p>
            <div className="flex gap-3 mt-5">
              <Link href={INSTAGRAM_URL} target="_blank" rel="noopener"
                className="w-9 h-9 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </Link>
            </div>
          </div>

          {/* Col 2 — Links */}
          <div>
            <h4 className="text-gold font-bold mb-5 uppercase text-xs tracking-[0.2em]">Navegação</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li><Link href="/estoque" className="hover:text-gold transition-colors">Nosso Estoque</Link></li>
              <li>
                <Link href={`https://wa.me/${whatsapp}?text=Olá! Gostaria de comprar um veículo na PHD Motors!`}
                  target="_blank" rel="noopener" className="hover:text-gold transition-colors">
                  Quero Comprar
                </Link>
              </li>
              <li><Link href="/estoque" className="hover:text-gold transition-colors">Quero Comprar</Link></li>
              <li><Link href="/sobre" className="hover:text-gold transition-colors">Sobre a PHD</Link></li>
            </ul>
          </div>

          {/* Col 3 — Contato */}
          <div>
            <h4 className="text-gold font-bold mb-5 uppercase text-xs tracking-[0.2em]">Atendimento</h4>
            <div className="space-y-3 text-sm text-gray-400">
              {endereco && (
                <Link href={MAPS_URL} target="_blank" rel="noopener"
                  className="flex items-start gap-2 hover:text-gold transition-colors group">
                  <span className="text-gold mt-0.5 group-hover:scale-110 transition-transform">📍</span>
                  <span>{endereco}, Fortaleza - CE</span>
                </Link>
              )}
              {horario && (
                <p className="flex items-center gap-2">
                  <span className="text-gold">🕐</span> {horario}
                </p>
              )}
              {whatsapp && (
                <Link href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener"
                  className="flex items-center gap-2 text-whatsapp hover:text-green-400 transition-colors mt-4 font-semibold">
                  <WA /> (85) 9 9403-3032
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-dark-500 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-gray-600 text-xs">
          <span>© {year} PHD Motors — Todos os direitos reservados</span>
          <span>Powered by <span className="text-gold/60">CRM 7Business</span></span>
        </div>
      </div>
    </footer>
  )
}
