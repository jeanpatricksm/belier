import { privacidade } from './dados/privacidade'
import { Estrutura } from './Estrutura'
import { Privacidade } from './secoes/Privacidade/Privacidade'

export function PaginaPrivacidade() {
  return (
    <Estrutura slug={privacidade.slug}>
      <Privacidade />
    </Estrutura>
  )
}
