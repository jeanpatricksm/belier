import { Botao } from '../../componentes/Botao'
import { ListaChecada } from '../../componentes/ListaChecada'
import { Titulo } from '../../componentes/Titulo'
import { linkWhatsApp } from '../../dados/empresa'
import type { Guia as DadosGuia } from '../../dados/guias'
import { Abertura } from '../Abertura/Abertura'
import estilos from './Guia.module.css'

/** O conteúdo de uma página de assunto: resposta direta, números, passos e documentos. */
export function Guia(guia: DadosGuia) {
  const { mensagem, passos, separe } = guia
  return (
    <>
      <Abertura {...guia} />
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
