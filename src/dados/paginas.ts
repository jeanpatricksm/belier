import { guias } from './guias'
import { quem } from './quem'

/** Páginas com endereço próprio, além da inicial. Entram no rodapé, no sitemap.xml e no build. */
export const paginas: { slug: string; link: string; titulo: string; resumo: string }[] = [quem, ...guias]
