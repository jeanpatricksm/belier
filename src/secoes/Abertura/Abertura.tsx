import { Botao } from '../../componentes/Botao'
import { Fonte } from '../../componentes/Fonte'
import { linkWhatsApp } from '../../dados/empresa'
import type { Guia } from '../../dados/guias'
import estilos from './Abertura.module.css'

type Props = Pick<Guia, 'chamada' | 'destaque' | 'abertura' | 'botao' | 'mensagem' | 'fatos' | 'fonte'>

/** Começo das páginas com endereço próprio: título, resposta direta, botão e fatos. */
export function Abertura({ chamada, destaque, abertura, botao, mensagem, fatos, fonte }: Props) {
  return (
    <section id="inicio" className={estilos.abertura}>
      <h1>
        {chamada} <em>{destaque}</em>
      </h1>
      <p>{abertura}</p>
      <Botao href={linkWhatsApp(mensagem)}>{botao}</Botao>
      <dl className={estilos.fatos}>
        {fatos.map(({ nome, texto }) => (
          <div key={nome}>
            <dt>{nome}</dt>
            <dd>{texto}</dd>
          </div>
        ))}
      </dl>
      {fonte && <Fonte href={fonte} />}
    </section>
  )
}
