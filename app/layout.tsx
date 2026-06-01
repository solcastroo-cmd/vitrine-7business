import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

const inter = Inter({ subsets: ['latin'] })

const nomeLoja = process.env.NEXT_PUBLIC_NOME_LOJA ?? '7Business Veículos'

export const metadata: Metadata = {
  title: `${nomeLoja} | Estoque de Veículos`,
  description: `Encontre o veículo perfeito em ${nomeLoja}. Estoque atualizado com os melhores preços.`,
  openGraph: {
    title: `${nomeLoja} | Estoque de Veículos`,
    description: 'Estoque completo com os melhores preços.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} bg-dark-800 text-white min-h-screen`}>
        <Header />
        <main className="pt-16">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
