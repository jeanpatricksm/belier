import { conferidoEm } from '../dados/fontes'
import estilos from './Fonte.module.css'

/** Link para a página da CAIXA de onde veio a regra. */
export function Fonte({ href }: { href: string }) {
  return (
    <p className={estilos.fonte}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        Fonte: site da CAIXA, {conferidoEm}
      </a>
    </p>
  )
}
