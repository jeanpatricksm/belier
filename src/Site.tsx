import { StrictMode } from 'react'
import { App } from './App'
import type { Guia } from './dados/guias'
import { PaginaGuia } from './PaginaGuia'

/** Escolhe a página: a de um assunto (dados/guias.ts) ou a inicial. */
export function Site({ guia }: { guia?: Guia }) {
  return <StrictMode>{guia ? <PaginaGuia guia={guia} /> : <App />}</StrictMode>
}
