import { Botao } from '../../componentes/Botao'
import { linkWhatsApp } from '../../dados/empresa'
import { outros } from '../../dados/outros'
import estilos from './Outros.module.css'

/** Consórcio, seguros, conta e cartão: um cartão para cada, com a mensagem pronta. */
export function Outros() {
  const { chamada, destaque, abertura, itens } = outros
  return (
    <section data-secao="Outros serviços" className={estilos.secao}>
      <h1>
        {chamada} <em>{destaque}</em>
      </h1>
      <p className={estilos.abertura}>{abertura}</p>
      <div className={estilos.itens}>
        {itens.map(({ nome, texto, botao, mensagem, Desenho, fundo }) => (
          <article key={nome} style={{ background: fundo }}>
            <div className={estilos.desenho}>
              <Desenho />
            </div>
            <h2>{nome}</h2>
            <p>{texto}</p>
            <Botao href={linkWhatsApp(mensagem)}>{botao}</Botao>
          </article>
        ))}
      </div>
    </section>
  )
}
