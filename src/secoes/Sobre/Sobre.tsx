import { Titulo } from '../../componentes/Titulo'
import { paginasDe } from '../../dados/paginas'
import { quem } from '../../dados/quem'
import { servicos } from '../../dados/servicos'
import { Abertura } from '../Abertura/Abertura'
import estilos from './Sobre.module.css'

/** O conteúdo da página "Quem é a Bélier": a equipe e os serviços. */
export function Sobre() {
  return (
    <>
      <Abertura
        chamada="Bélier,"
        destaque="correspondente CAIXA em Piçarras e Curitiba."
        abertura={`${quem.apresentacao} Você escolhe a casa, a papelada é com a gente.`}
        botao="Falar com a Bélier"
        mensagem="Quero conhecer a Bélier."
        fatos={quem.fatos}
      />

      <section className={estilos.equipe}>
        <img
          src="/img/capa.jpg"
          width="1200"
          height="630"
          loading="lazy"
          alt="Logo da Bélier, correspondente CAIXA em Balneário Piçarras e Curitiba"
        />
        <div>
          <Titulo destaque="atende você">Quem</Titulo>
          <p>{quem.equipe}</p>
          <p>{quem.semAcento}</p>
        </div>
      </section>

      <section data-secao="O que a Bélier faz" className={estilos.servicos}>
        <Titulo destaque="a Bélier faz">O que</Titulo>
        <ul>
          {servicos.map(({ titulo, texto, paginas }) => (
            <li key={titulo}>
              <h3>{titulo}</h3>
              <p>{texto}</p>
              {paginasDe(paginas).map(({ slug, link }) => (
                <a key={slug} href={`/${slug}/`}>
                  {link}
                </a>
              ))}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
