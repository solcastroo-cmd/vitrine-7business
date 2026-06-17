import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sobre a PHD Motors | Seminovos Premium em Fortaleza',
  description: 'Conheça a PHD Motors. Transformamos a compra do seu veículo em uma experiência de confiança, segurança e realização.',
}

const valores = [
  { icon: '🙏', titulo: 'Deus',         desc: 'Nossa base e fundamento em tudo que fazemos.' },
  { icon: '👨‍👩‍👧', titulo: 'Família',      desc: 'Tratamos cada cliente como parte da nossa família.' },
  { icon: '🤝', titulo: 'Compromisso',  desc: 'Cumprimos o que prometemos, sempre com excelência.' },
]

export default function SobrePage() {
  const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/﻿/g, '').trim()

  return (
    <div className="min-h-screen bg-dark-900">

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-dark-800 border-b border-gold/20 py-24">
        <div className="absolute inset-0">
          <Image src="/images/loja.jpg" alt="PHD Motors" fill className="object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-900/80 to-dark-800" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-gold" />
            <p className="text-gold text-xs font-bold uppercase tracking-[0.3em]">Nossa História</p>
            <div className="h-px w-10 bg-gold" />
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
            Sobre a <span className="gold-text">PHD Motors</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Seminovos premium em Fortaleza — confiança que acelera conquistas.
          </p>
        </div>
      </section>

      {/* ── TEXTO PRINCIPAL ──────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-4 py-20">
        <div className="space-y-8 text-gray-300 text-lg leading-relaxed">

          {/* Parágrafo destaque */}
          <div className="border-l-4 border-gold pl-8 py-2">
            <p className="text-xl text-white font-semibold leading-relaxed">
              Na PHD Motors, transformamos a compra do seu veículo em uma experiência
              de <span className="gold-text font-black">confiança, segurança e realização.</span>
            </p>
          </div>

          <p>
            Mais do que vender carros, realizamos sonhos e construímos relacionamentos duradouros,
            sempre guiados por valores que fazem parte da nossa essência:
            <strong className="text-gold"> Deus, Família e Compromisso.</strong>
          </p>

          <p>
            Cada cliente é recebido com atenção, respeito e transparência, porque acreditamos que
            uma boa negociação começa pela confiança.
          </p>

          <p>
            Trabalhamos com veículos cuidadosamente selecionados, procedência garantida e uma equipe
            especializada pronta para oferecer o melhor atendimento, ajudando você a encontrar o
            carro ideal para suas necessidades e seu momento de vida.
          </p>

          <p>
            Na PHD Motors, você encontra qualidade, credibilidade e a certeza de estar fazendo um
            excelente negócio.
          </p>

          {/* Slogan */}
          <div className="py-8 text-center">
            <p className="text-2xl md:text-3xl font-black gold-text tracking-wide">
              PHD Motors — confiança que acelera conquistas.
            </p>
          </div>
        </div>
      </section>

      {/* ── VALORES ──────────────────────────────────────────── */}
      <section className="bg-dark-800 border-y border-gold/20 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="h-px w-8 bg-gold" />
              <p className="text-gold text-xs font-bold uppercase tracking-[0.25em]">Nossa Essência</p>
              <div className="h-px w-8 bg-gold" />
            </div>
            <h2 className="text-3xl font-black text-white">
              Os valores que nos <span className="gold-text">guiam</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-dark-500">
            {valores.map(v => (
              <div key={v.titulo} className="bg-dark-800 p-10 text-center flex flex-col items-center gap-4">
                <span className="text-5xl">{v.icon}</span>
                <h3 className="text-xl font-black gold-text uppercase tracking-widest">{v.titulo}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gold/20 border border-gold/20">
          {[
            { n: '100%',     label: 'Procedência garantida' },
            { n: 'Premium',  label: 'Veículos selecionados' },
            { n: '8h-17h',   label: 'Seg-Sex | Sáb: 8h-12h' },
            { n: 'Fortaleza', label: 'Av. Desemb. Gonzaga, 1328' },
          ].map(({ n, label }) => (
            <div key={label} className="px-6 py-8 text-center">
              <p className="gold-text font-black text-2xl mb-1">{n}</p>
              <p className="text-gray-500 text-xs uppercase tracking-wide">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="bg-dark-800 border-t border-gold/20 py-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-white mb-3">
            Pronto para <span className="gold-text">realizar seu sonho?</span>
          </h2>
          <p className="text-gray-400 text-sm mb-8">
            Entre em contato agora e descubra o veículo ideal para você.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/estoque"
              className="gold-bg text-black font-black px-8 py-4 text-sm uppercase tracking-widest
                         hover:brightness-110 transition-all">
              Ver Estoque →
            </Link>
            <Link href={`https://wa.me/${whatsapp}?text=Olá! Gostaria de saber mais sobre a PHD Motors.`}
              target="_blank" rel="noopener"
              className="border border-gold/50 text-gold hover:border-gold font-bold px-8 py-4
                         text-sm uppercase tracking-widest transition-all">
              Falar no WhatsApp
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
