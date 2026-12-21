import { Titulo } from '../../componentes/Titulo'
import { guias } from '../../dados/guias'
import { quem } from '../../dados/quem'
import { documental, servicos } from '../../dados/servicos'
import { Abertura } from '../Abertura/Abertura'
import estilos from './Sobre.module.css'

/** Cada serviço com as suas páginas. A de documentação fica só na assistência documental, para o link não repetir. */
const lista = [
  ...servicos.map((servico) => ({ ...servico, paginas: servico.paginas?.filter((slug) => !documental.paginas?.includes(slug)) })),
  documental,
]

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

      <section className={estilos.servicos}>
        <Titulo destaque="a Bélier faz">O que</Titulo>
        <ul>
          {lista.map(({ titulo, texto, paginas }) => (
            <li key={titulo}>
              <h3>{titulo}</h3>
              <p>{texto}</p>
              {guias
                .filter(({ slug }) => paginas?.includes(slug))
                .map(({ slug, link }) => (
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
