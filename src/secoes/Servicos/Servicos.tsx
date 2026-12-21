import { useState } from 'react'
import { Botao } from '../../componentes/Botao'
import { ListaChecada } from '../../componentes/ListaChecada'
import { Titulo } from '../../componentes/Titulo'
import { linkWhatsApp } from '../../dados/empresa'
import { guias } from '../../dados/guias'
import { servicos } from '../../dados/servicos'
import estilos from './Servicos.module.css'

export function Servicos() {
  const [aberto, setAberto] = useState(0)

  return (
    <section id="servicos" className={estilos.secao}>
      <div className={estilos.topo}>
        <Titulo destaque="tudo no mesmo lugar." className={estilos.titulo}>
          Do imóvel ao dia a dia,
        </Titulo>
        <div role="group" aria-label="Serviços" className={estilos.abas}>
          {servicos.map(({ aba }, i) => (
            <button key={aba} type="button" aria-pressed={i === aberto} aria-controls={`servico-${i}`} onClick={() => setAberto(i)}>
              {aba}
            </button>
          ))}
        </div>
      </div>
      {servicos.map(({ aba, titulo, texto, separe, mensagem, paginas, Desenho }, i) => (
        <div key={aba} id={`servico-${i}`} className={estilos.painel} hidden={i !== aberto}>
          <div className={estilos.desenho}>
            <Desenho />
          </div>
          <div className={estilos.texto}>
            <h3>{titulo}</h3>
            <p>{texto}</p>
            <p className={estilos.separe}>Para começar, separe</p>
            <ListaChecada itens={separe} />
            <Botao href={linkWhatsApp(mensagem)} className={estilos.botao}>
              Perguntar no WhatsApp
            </Botao>
            {paginas && (
              <p className={estilos.paginas}>
                Veja o passo a passo:{' '}
                {guias
                  .filter(({ slug }) => paginas.includes(slug))
                  .map(({ slug, link }) => (
                    <a key={slug} href={`/${slug}/`}>
                      {link}
                    </a>
                  ))}
              </p>
            )}
          </div>
        </div>
      ))}
    </section>
  )
}
