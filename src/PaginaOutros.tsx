import { outros } from './dados/outros'
import { Estrutura } from './Estrutura'
import { Outros } from './secoes/Outros/Outros'

export function PaginaOutros() {
  return (
    <Estrutura slug={outros.slug} servico="Outros serviços">
      <Outros />
    </Estrutura>
  )
}
