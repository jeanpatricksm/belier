import type { ComponentType } from 'react'
import { Botao } from '../../componentes/Botao'
import { Fonte } from '../../componentes/Fonte'
import { linkWhatsApp } from '../../dados/empresa'
import type { Guia } from '../../dados/guias'
import estilos from './Abertura.module.css'

type Props = Pick<Guia, 'chamada' | 'destaque' | 'abertura' | 'botao' | 'mensagem' | 'fatos' | 'fonte'> & { Desenho?: ComponentType }

/** Começo das páginas com endereço próprio: título, resposta direta, botão, desenho e fatos. */
export function Abertura({ chamada, destaque, abertura, Desenho, botao, mensagem, fatos, fonte }: Props) {
  return (
    <section data-secao="Abertura" className={estilos.abertura}>
      <div className={estilos.topo}>
        <div className={estilos.texto}>
          <h1>
            {chamada} <em>{destaque}</em>
          </h1>
          <p>{abertura}</p>
          <Botao href={linkWhatsApp(mensagem)}>{botao}</Botao>
          <small>Atendimento pelo WhatsApp, para o Brasil todo.</small>
        </div>
        {Desenho && (
          <div className={estilos.desenho}>
            <Desenho />
          </div>
        )}
      </div>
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
