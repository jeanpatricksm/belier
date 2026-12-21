import { StrictMode } from 'react'
import { App } from './App'
import { guias } from './dados/guias'
import { quem } from './dados/quem'
import { PaginaGuia } from './PaginaGuia'
import { PaginaQuem } from './PaginaQuem'

function Pagina({ slug }: { slug?: string }) {
  if (slug === quem.slug) return <PaginaQuem />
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
