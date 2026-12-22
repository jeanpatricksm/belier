import { quem } from './dados/quem'
import { Estrutura } from './Estrutura'
import { Duvidas } from './secoes/Duvidas/Duvidas'
import { Sobre } from './secoes/Sobre/Sobre'

/** Página "Quem é a Bélier", para quem procura a empresa pelo nome. */
export function PaginaQuem() {
  return (
    <Estrutura slug={quem.slug}>
      <Sobre />
      <Duvidas lista={quem.duvidas} />
    </Estrutura>
  )
}
