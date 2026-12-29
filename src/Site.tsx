import { StrictMode } from 'react'
import { App } from './App'
import { guias } from './dados/guias'
import { outros } from './dados/outros'
import { privacidade } from './dados/privacidade'
import { quem } from './dados/quem'
import { PaginaGuia } from './PaginaGuia'
import { PaginaOutros } from './PaginaOutros'
import { PaginaPrivacidade } from './PaginaPrivacidade'
import { PaginaQuem } from './PaginaQuem'

function Pagina({ slug }: { slug?: string }) {
  if (slug === quem.slug) return <PaginaQuem />
  if (slug === outros.slug) return <PaginaOutros />
  if (slug === privacidade.slug) return <PaginaPrivacidade />
  const guia = guias.find((guia) => guia.slug === slug)
  return guia ? <PaginaGuia guia={guia} /> : <App />
}

/** Escolhe a página pelo endereço (dados/paginas.ts). Sem `slug`, é a inicial. */
export function Site({ slug }: { slug?: string }) {
  return (
    <StrictMode>
      <Pagina slug={slug} />
    </StrictMode>
  )
}
