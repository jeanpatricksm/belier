import { avaliacoes, depoimento } from '../../dados/depoimento'
import { unidades } from '../../dados/empresa'
import estilos from './Depoimento.module.css'

export function Depoimento() {
  return (
    <section data-secao="Avaliações" className={estilos.secao}>
      <blockquote className={estilos.principal}>
        “{depoimento.texto} <em>{depoimento.destaque}</em>”
      </blockquote>
      <p className={estilos.autor}>{depoimento.autor}</p>
      <ul className={estilos.avaliacoes}>
        {avaliacoes.map(({ texto, autor, assunto }) => (
          <li key={autor}>
            <blockquote>“{texto}”</blockquote>
            <p>
              <b>{autor}</b>, {assunto}
            </p>
          </li>
        ))}
      </ul>
      <a href={unidades[0].mapa} target="_blank" rel="noopener noreferrer">
        Ver avaliações no Google
      </a>
    </section>
  )
}
