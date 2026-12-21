import { renderToString } from 'react-dom/server'
import type { Guia } from './dados/guias'
import { Site } from './Site'

export { fichaDaEmpresa, robots, sitemap } from './buscadores'
export { empresa } from './dados/empresa'
export { guias } from './dados/guias'

/** Usado só na hora do build, por scripts/prerenderizar.mjs. */
export function renderizar(guia?: Guia) {
  return renderToString(<Site guia={guia} />)
}
