import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'

export { fichaDaEmpresa, robots, sitemap } from './buscadores'

/** Usado só na hora do build, por scripts/prerenderizar.mjs. */
export function renderizar() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
