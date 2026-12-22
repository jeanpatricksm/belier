import { renderToString } from 'react-dom/server'
import { Site } from './Site'

export { fichaDaEmpresa, robots, sitemap } from './buscadores'
export { empresa } from './dados/empresa'
export { enderecosAntigos, paginas } from './dados/paginas'

/** Usado só na hora do build, por scripts/prerenderizar.mjs. */
export function renderizar(slug?: string) {
  return renderToString(<Site slug={slug} />)
}
