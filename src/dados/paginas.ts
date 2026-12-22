import { guias } from './guias'
import { outros } from './outros'
import { quem } from './quem'

type Pagina = { slug: string; link: string; titulo: string; resumo: string }

/** Páginas com endereço próprio, além da inicial. Entram no rodapé, no sitemap.xml e no build. */
export const paginas: Pagina[] = [quem, ...guias, outros]

/** Encontra as páginas pelo endereço, na ordem pedida. */
export const paginasDe = (slugs: string[]) =>
  slugs.map((slug) => {
    const pagina = paginas.find((pagina) => pagina.slug === slug)
    if (!pagina) throw new Error(`Não existe a página ${slug} em dados/paginas.ts`)
    return pagina
  })
