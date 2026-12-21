import { Botao } from '../../componentes/Botao'
import { Fonte } from '../../componentes/Fonte'
import { ListaChecada } from '../../componentes/ListaChecada'
import { Titulo } from '../../componentes/Titulo'
import { linkWhatsApp } from '../../dados/empresa'
import type { Guia as DadosGuia } from '../../dados/guias'
import estilos from './Guia.module.css'

/** O conteúdo de uma página de assunto: resposta direta, números, passos e documentos. */
export function Guia({ chamada, destaque, abertura, botao, mensagem, fatos, fonte, passos, separe }: DadosGuia) {
  return (
    <>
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

      <section id="passos" className={estilos.caminho}>
        <div>
          <Titulo destaque="passo a passo">Como funciona,</Titulo>
          <ol className={estilos.passos}>
            {passos.map(({ nome, texto }) => (
              <li key={nome}>
                <h3>{nome}</h3>
                <p>{texto}</p>
              </li>
            ))}
          </ol>
        </div>
        <aside className={estilos.separe}>
          <h2>Para começar, separe</h2>
          <ListaChecada itens={separe} />
          <Botao href={linkWhatsApp(mensagem)}>Perguntar no WhatsApp</Botao>
        </aside>
      </section>
    </>
  )
}
