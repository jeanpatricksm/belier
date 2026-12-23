import { caixa, conferidoEm, ministerio } from '../dados/fontes'
import estilos from './Fonte.module.css'

const nomes: Record<string, string> = {
  [caixa.fgts]: 'manual do FGTS para moradia própria, da CAIXA',
  [ministerio.minhaCasa]: 'Ministério das Cidades',
}

/** Link para a página oficial de onde veio a regra. */
export function Fonte({ href }: { href: string }) {
  return (
    <p className={estilos.fonte}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        Fonte: {nomes[href] ?? 'site da CAIXA'}, {conferidoEm}
      </a>
    </p>
  )
}
