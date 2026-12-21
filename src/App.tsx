import { EscolhaUnidade } from './componentes/EscolhaUnidade'
import { Carrossel } from './secoes/Carrossel/Carrossel'
import { Depoimento } from './secoes/Depoimento/Depoimento'
import { Duvidas } from './secoes/Duvidas/Duvidas'
import { Hero } from './secoes/Hero/Hero'
import { Mudancas } from './secoes/Mudancas/Mudancas'
import { Navbar } from './secoes/Navbar/Navbar'
import { Passos } from './secoes/Passos/Passos'
import { Quem } from './secoes/Quem/Quem'
import { Rodape } from './secoes/Rodape/Rodape'
import { Servicos } from './secoes/Servicos/Servicos'
import { Unidades } from './secoes/Unidades/Unidades'

export function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Carrossel />
        <Passos />
        <Servicos />
        <Mudancas />
        <Quem />
        <Depoimento />
        <Duvidas />
        <Unidades />
      </main>
      <Rodape />
      <EscolhaUnidade />
    </>
  )
}
