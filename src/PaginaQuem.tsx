import { EscolhaUnidade } from './componentes/EscolhaUnidade'
import { quem } from './dados/quem'
import { Duvidas } from './secoes/Duvidas/Duvidas'
import { Navbar } from './secoes/Navbar/Navbar'
import { Rodape } from './secoes/Rodape/Rodape'
import { Sobre } from './secoes/Sobre/Sobre'
import { Unidades } from './secoes/Unidades/Unidades'

/** Página "Quem é a Bélier", para quem procura a empresa pelo nome. */
export function PaginaQuem() {
  return (
    <>
      <Navbar raiz="/" />
      <main>
        <Sobre />
        <Duvidas lista={quem.duvidas} />
        <Unidades />
      </main>
      <Rodape raiz="/" />
      <EscolhaUnidade />
    </>
  )
}
