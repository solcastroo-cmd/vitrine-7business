import Link from 'next/link'

export default function Footer() {
  const nome = process.env.NEXT_PUBLIC_NOME_LOJA ?? '7Business Veículos'
  const endereco = process.env.NEXT_PUBLIC_ENDERECO ?? ''
  const horario = process.env.NEXT_PUBLIC_HORARIO ?? ''
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? ''
  const year = new Date().getFullYear()

  return (
    <footer className="bg-dark-900 border-t border-dark-700 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white font-black text-xl mb-3">{nome}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Seu parceiro na busca pelo veículo ideal. Estoque atualizado e os melhores preços do mercado.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-yellow-400 transition-colors">Início</Link></li>
              <li><Link href="/estoque" className="hover:text-yellow-400 transition-colors">Estoque</Link></li>
              <li>
                <Link href={`https://wa.me/${whatsapp}?text=Olá! Quero vender meu carro.`}
                  target="_blank" rel="noopener" className="hover:text-yellow-400 transition-colors">
                  Venda seu carro
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Atendimento</h4>
            <div className="space-y-2 text-sm text-gray-400">
              {endereco && <p>📍 {endereco}</p>}
              {horario && <p>🕐 {horario}</p>}
              {whatsapp && (
                <Link href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener"
                  className="flex items-center gap-2 text-whatsapp hover:text-green-400 transition-colors mt-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.855L0 24l6.335-1.507A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.007-1.371l-.36-.214-3.727.887.927-3.618-.235-.372A9.818 9.818 0 1112 21.818z"/>
                  </svg>
                  Fale pelo WhatsApp
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-dark-700 pt-6 text-center text-gray-600 text-xs">
          © {year} {nome} — Powered by{' '}
          <span className="text-yellow-400/60">CRM 7Business</span>
        </div>
      </div>
    </footer>
  )
}
