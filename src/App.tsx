import { Estrutura } from './Estrutura'
import { Carrossel } from './secoes/Carrossel/Carrossel'
import { Depoimento } from './secoes/Depoimento/Depoimento'
import { Duvidas } from './secoes/Duvidas/Duvidas'
import { Hero } from './secoes/Hero/Hero'
import { Quem } from './secoes/Quem/Quem'

/** Página inicial, que é também a do financiamento. */
export function App() {
  return (
    <Estrutura servico="Financiamento">
      <Hero />
      <Carrossel />
      <Quem />
      <Depoimento />
      <Duvidas />
    </Estrutura>
  )
}
