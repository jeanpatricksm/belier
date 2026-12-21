import { depoimento } from '../../dados/depoimento'
import { unidades } from '../../dados/empresa'
import estilos from './Depoimento.module.css'

export function Depoimento() {
  return (
    <section className={estilos.secao}>
      <blockquote>
        “{depoimento.texto} <em>{depoimento.destaque}</em>”
      </blockquote>
      <p>{depoimento.autor}</p>
      <a href={unidades[0].mapa} target="_blank" rel="noopener noreferrer">
        Ver avaliações no Google
      </a>
    </section>
  )
}
