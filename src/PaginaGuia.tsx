import { EscolhaUnidade } from './componentes/EscolhaUnidade'
import type { Guia as DadosGuia } from './dados/guias'
import { Duvidas } from './secoes/Duvidas/Duvidas'
import { Guia } from './secoes/Guia/Guia'
import { Navbar } from './secoes/Navbar/Navbar'
import { Rodape } from './secoes/Rodape/Rodape'
import { Unidades } from './secoes/Unidades/Unidades'

/** Página de um assunto só. O menu e o rodapé levam de volta para as seções da página inicial. */
export function PaginaGuia({ guia }: { guia: DadosGuia }) {
  return (
    <>
      <Navbar raiz="/" />
      <main>
        <Guia {...guia} />
        <Duvidas lista={guia.duvidas} />
        <Unidades />
      </main>
      <Rodape raiz="/" />
      <EscolhaUnidade />
    </>
  )
}
