import { guias } from './guias'
import { outros } from './outros'
import { privacidade } from './privacidade'
import { quem } from './quem'

type Pagina = { slug: string; link: string; titulo: string; resumo: string }

/** Páginas com endereço próprio, além da inicial. Entram no rodapé, no sitemap.xml e no build. */
export const paginas: Pagina[] = [quem, ...guias, outros, privacidade]

/** Endereços que já estiveram no ar e para onde levam hoje. O build deixa um desvio em cada um: não apagar. */
export const enderecosAntigos: Record<string, string> = {
  'documentacao-imovel-balneario-picarras': 'documentacao-e-registro',
}

/** Encontra as páginas pelo endereço, na ordem pedida. */
export const paginasDe = (slugs: string[]) =>
  slugs.map((slug) => {
    const pagina = paginas.find((pagina) => pagina.slug === slug)
    if (!pagina) throw new Error(`Não existe a página ${slug} em dados/paginas.ts`)
    return pagina
  })
