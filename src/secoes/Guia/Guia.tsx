import { Botao } from '../../componentes/Botao'
import { classes } from '../../componentes/classes'
import { ListaChecada } from '../../componentes/ListaChecada'
import { Titulo } from '../../componentes/Titulo'
import { linkWhatsApp } from '../../dados/empresa'
import type { Guia as DadosGuia } from '../../dados/guias'
import { Abertura } from '../Abertura/Abertura'
import estilos from './Guia.module.css'

/** O conteúdo de uma página de assunto: resposta direta, números, passos e documentos. */
export function Guia(guia: DadosGuia) {
  const { mensagem, lista = { titulo: 'Como funciona,', destaque: 'passo a passo' }, passos, separe, duvidas } = guia
  return (
    <>
      <Abertura {...guia} />
      <section id="passos" data-secao="Passo a passo" className={classes(estilos.caminho, !duvidas && estilos.semDuvidas)}>
        <div>
          <Titulo destaque={lista.destaque}>{lista.titulo}</Titulo>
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
