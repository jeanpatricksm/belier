import { Botao } from '../../componentes/Botao'
import { linkWhatsApp } from '../../dados/empresa'
import { Cena } from './Cena'
import estilos from './Hero.module.css'

export function Hero() {
  return (
    <section data-secao="Abertura" className={estilos.secao}>
      <div className={estilos.texto}>
        <h1>
          Você escolhe a&nbsp;casa. <em>A papelada é com a gente.</em>
        </h1>
        <p>A Bélier é correspondente CAIXA em Balneário Piçarras e Curitiba, e atende o Brasil todo. Da simulação ao registro, você resolve tudo pelo WhatsApp.</p>
        <div className={estilos.botoes}>
          <Botao href={linkWhatsApp('Quero fazer uma simulação.')}>Fazer uma simulação</Botao>
          <Botao href="#opcoes" claro>
            Ver as opções
          </Botao>
        </div>
        <small>Simulação gratuita e sem compromisso.</small>
      </div>
      <Cena />
    </section>
  )
}
