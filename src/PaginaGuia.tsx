import type { Guia as DadosGuia } from './dados/guias'
import { cartoes } from './dados/servicos'
import { Estrutura } from './Estrutura'
import { Duvidas } from './secoes/Duvidas/Duvidas'
import { Guia } from './secoes/Guia/Guia'

/** Página de um assunto só. As que não têm cartão próprio no topo fazem parte do financiamento. */
export function PaginaGuia({ guia }: { guia: DadosGuia }) {
  const { slug, duvidas } = guia
  return (
    <Estrutura slug={slug} servico={cartoes.find((cartao) => cartao.slug === slug)?.nome ?? 'Financiamento'}>
      <Guia {...guia} />
      {duvidas && <Duvidas lista={duvidas} />}
    </Estrutura>
  )
}
