import type { ReactNode } from 'react'
import { Aviso } from './componentes/Aviso'
import { EscolhaUnidade } from './componentes/EscolhaUnidade'
import { Faixa } from './secoes/Faixa/Faixa'
import { Navbar } from './secoes/Navbar/Navbar'
import { Rodape } from './secoes/Rodape/Rodape'
import { Unidades } from './secoes/Unidades/Unidades'

type Props = {
  children: ReactNode
  /** Endereço da página. Sem ele, é a inicial. */
  slug?: string
  /** Cartão de serviço que fica marcado no topo. */
  servico?: string
}

/** O que toda página tem: menu e cartões dos serviços em cima, contato e rodapé embaixo. */
export function Estrutura({ children, slug, servico }: Props) {
  // fora da inicial, o menu leva de volta para as seções dela
  const raiz = slug ? '/' : ''
  return (
    <>
      <Navbar raiz={raiz} />
      <Faixa slug={slug} ativo={servico} />
      <main>
        {children}
        <Unidades />
      </main>
      <Rodape raiz={raiz} />
      <EscolhaUnidade />
      <Aviso />
    </>
  )
}
