import Link from 'next/link'
import Image from 'next/image'
import HeroBanner from '@/components/HeroBanner'
import VehicleCard from '@/components/VehicleCard'
import { getPublishedVehicles } from '@/lib/supabase'

export const revalidate = 60

export default async function HomePage() {
  const vehicles = await getPublishedVehicles()
  const destaques = vehicles.filter(v => v.featured).slice(0, 6)
  const novidades = destaques.length >= 3 ? destaques : vehicles.slice(0, 6)
  const whatsapp  = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/﻿/g, '').trim()

  return (
    <>
      <HeroBanner />

      {/* ── BUSCA RÁPIDA ─────────────────────────────────────── */}
      <section className="bg-dark-700 border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-4 py-5">
          <div className="flex flex-wrap gap-2 items-center justify-center">
            {['SUV', 'Sedan', 'Hatch', 'Pickup', 'Elétrico'].map(tipo => (
              <Link key={tipo} href={`/estoque?tipo=${tipo.toLowerCase()}`}
                className="px-5 py-2 border border-dark-400 hover:border-gold text-gray-400
                           hover:text-gold text-xs font-bold uppercase tracking-widest transition-all">
                {tipo}
              </Link>
            ))}
            <Link href="/estoque"
              className="px-6 py-2 gold-bg text-black text-xs font-black uppercase tracking-widest
                         hover:brightness-110 transition-all ml-2">
              Ver Estoque Completo →
            </Link>
          </div>
        </div>
      </section>

      {/* ── VEÍCULOS EM DESTAQUE ──────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-px w-8 bg-gold" />
              <p className="text-gold text-xs font-bold uppercase tracking-[0.25em]">Selecionados para você</p>
            </div>
            <h2 className="text-4xl font-black text-white">
              Carros em <span className="gold-text">Destaque</span>
            </h2>
          </div>
          <Link href="/estoque"
            className="text-xs text-gray-400 hover:text-gold border border-dark-400
                       hover:border-gold/50 px-5 py-2.5 uppercase tracking-widest transition-all whitespace-nowrap">
            MAIS OFERTAS »
          </Link>
        </div>

        {vehicles.length === 0 ? (
          <div className="text-center py-20 text-gray-600">
            <p className="text-lg">Estoque em atualização. Volte em breve!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-dark-500">
            {novidades.map(v => (
              <div key={v.id} className="bg-dark-800">
                <VehicleCard vehicle={v} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── STATS ─────────────────────────────────────────────── */}
      <section className="border-y border-gold/20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gold/20">
            {[
              { n: `${vehicles.length}+`, label: 'Veículos em estoque' },
              { n: '24h',                 label: 'Aprovação de financiamento' },
              { n: '100%',                label: 'Digital e sem burocracia' },
              { n: 'WhatsApp',            label: 'Atendimento direto' },
            ].map(({ n, label }) => (
              <div key={label} className="px-8 py-4 text-center">
                <p className="gold-text font-black text-3xl">{n}</p>
                <p className="text-gray-500 text-xs mt-1 uppercase tracking-wide">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUERO VENDER ─────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-dark-900 py-20">
        <div className="absolute inset-0">
          <Image src="/images/loja.jpg" alt="PHD Motors" fill className="object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-900 via-dark-900/90 to-dark-900/70" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-px w-8 bg-gold" />
              <p className="text-gold text-xs font-bold uppercase tracking-[0.25em]">Avaliação Gratuita</p>
            </div>
            <h2 className="text-4xl font-black text-white mb-3">
              Quer Vender seu veículo<br/>na <span className="gold-text">PHD Motors?</span>
            </h2>
            <p className="text-gray-400 text-sm max-w-lg leading-relaxed">
              Avaliação rápida, proposta justa e pagamento na hora. Entre em contato pelo WhatsApp e receba uma proposta sem compromisso.
            </p>
          </div>
          <div className="flex flex-col gap-3 min-w-[220px]">
            <Link href={`https://wa.me/${whatsapp}?text=Olá! Gostaria de vender meu veículo. Podem fazer uma avaliação?`}
              target="_blank" rel="noopener"
              className="gold-bg text-black font-black px-8 py-4 text-sm uppercase tracking-widest
                         text-center hover:brightness-110 transition-all">
              Solicitar Avaliação →
            </Link>
            <Link href="/estoque"
              className="border border-gold/40 text-gold hover:border-gold text-sm font-bold
                         uppercase tracking-widest px-8 py-4 text-center transition-all">
              Ver Estoque
            </Link>
          </div>
        </div>
      </section>

      {/* ── DEPOIMENTOS ──────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-px w-8 bg-gold" />
            <p className="text-gold text-xs font-bold uppercase tracking-[0.25em]">Quem já comprou aqui</p>
            <div className="h-px w-8 bg-gold" />
          </div>
          <h2 className="text-4xl font-black text-white">
            O que nossos <span className="gold-text">clientes dizem</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-dark-500">
          {[
            {
              nome: 'Carlos Eduardo',
              texto: 'Comprei meu Honda Civic em menos de 2 dias. Todo o processo pelo WhatsApp, sem precisar ir à loja. Financiamento aprovado rapidinho!',
            },
            {
              nome: 'Fernanda Oliveira',
              texto: 'Atendimento impecável. Me enviaram fotos e vídeo do carro antes de fechar. Não precisei sair de casa para escolher. Super recomendo!',
            },
            {
              nome: 'Ricardo Mendes',
              texto: 'Vendi meu carro antigo e já saí com o novo no mesmo dia. Avaliação justa e sem enrolação. Processo 100% transparente.',
            },
          ].map((d) => (
            <div key={d.nome} className="bg-dark-800 p-8 flex flex-col gap-4">
              <div className="flex gap-1 text-gold text-sm">{'★★★★★'}</div>
              <p className="text-gray-300 text-sm leading-relaxed italic flex-1">"{d.texto}"</p>
              <div className="border-t border-dark-500 pt-4">
                <p className="text-white font-bold text-sm">{d.nome}</p>
                <p className="text-gold/60 text-xs">Cliente PHD Motors</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINANCEIRAS ──────────────────────────────────────── */}
      <section className="bg-dark-800 border-y border-gold/20 py-10">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-gray-600 text-xs font-bold uppercase tracking-[0.25em] mb-7">
            Trabalhamos com as principais financeiras do mercado
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6">
            {['Santander', 'Bradesco', 'BV Financeira', 'Itaú', 'Banco do Brasil'].map(f => (
              <span key={f}
                className="text-gray-500 font-black text-xs tracking-widest border border-dark-400
                           hover:border-gold/50 hover:text-gold px-6 py-3 uppercase transition-all">
                {f}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── LOCALIZAÇÃO ──────────────────────────────────────── */}
      <section className="bg-dark-900 border-t border-gold/20">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Info */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-gold" />
                <p className="text-gold text-xs font-bold uppercase tracking-[0.25em]">Como chegar</p>
              </div>
              <h2 className="text-4xl font-black text-white mb-6">
                Nossa <span className="gold-text">Localização</span>
              </h2>
              <div className="space-y-4 text-gray-400 text-sm">
                <a href="https://www.google.com/maps/search/?api=1&query=Av.+Desembargador+Gonzaga+1328+Fortaleza+CE"
                  target="_blank" rel="noopener"
                  className="flex items-start gap-3 group hover:text-gold transition-colors">
                  <span className="text-gold text-lg mt-0.5">📍</span>
                  <div>
                    <p className="font-semibold text-white group-hover:text-gold">Av. Desembargador Gonzaga, 1328</p>
                    <p>Fortaleza — CE</p>
                  </div>
                </a>
                <div className="flex items-center gap-3">
                  <span className="text-gold text-lg">🕐</span>
                  <div>
                    <p className="text-white font-semibold">Seg-Sex: 08h às 17h</p>
                    <p>Sáb: 08h às 12h</p>
                  </div>
                </div>
                <a href={`https://wa.me/${whatsapp}?text=Olá! Gostaria de agendar uma visita.`}
                  target="_blank" rel="noopener"
                  className="flex items-center gap-3 text-whatsapp hover:text-green-400 transition-colors font-semibold">
                  <span className="text-lg">📱</span>
                  <span>(85) 9 9403-3032</span>
                </a>
                <a href="https://www.instagram.com/phdmotorsoficial/"
                  target="_blank" rel="noopener"
                  className="flex items-center gap-3 hover:text-gold transition-colors">
                  <span className="text-lg">📷</span>
                  <span>@phdmotorsoficial</span>
                </a>
              </div>

              <a href="https://www.google.com/maps/search/?api=1&query=Av.+Desembargador+Gonzaga+1328+Fortaleza+CE"
                target="_blank" rel="noopener"
                className="inline-flex items-center gap-2 mt-8 gold-bg text-black font-black
                           px-7 py-3.5 text-xs uppercase tracking-widest hover:brightness-110 transition-all">
                📍 Abrir no Google Maps →
              </a>
            </div>

            {/* Map embed */}
            <div className="relative h-[380px] border border-gold/20 overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.564!2d-38.4851!3d-3.7932!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7c74849b0b3c15d%3A0x0!2sAv.+Desembargador+Gonzaga%2C+1328%2C+Fortaleza%2C+CE!5e0!3m2!1spt-BR!2sbr!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
