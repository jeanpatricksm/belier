import type { Guia as DadosGuia } from './dados/guias'
import { itensMenu } from './dados/servicos'
import { Estrutura } from './Estrutura'
import { Duvidas } from './secoes/Duvidas/Duvidas'
import { Guia } from './secoes/Guia/Guia'

/** Página de um assunto só. As que não estão no menu fazem parte do financiamento. */
export function PaginaGuia({ guia }: { guia: DadosGuia }) {
  const { slug, duvidas } = guia
  return (
    <Estrutura slug={slug} servico={itensMenu.find((item) => item.slug === slug)?.nome ?? 'Financiamento'}>
      <Guia {...guia} />
      {duvidas && <Duvidas lista={duvidas} />}
    </Estrutura>
  )
}
