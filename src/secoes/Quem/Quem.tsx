import { ALTURA_CIFRAO, cifrao } from '../../componentes/cifrao'
import { Titulo } from '../../componentes/Titulo'
import { quem } from '../../dados/quem'
import { cores } from '../../estilos/cores'
import estilos from './Quem.module.css'

export function Quem() {
  return (
    <section id="quem" className={estilos.secao}>
      <div className={estilos.simbolo}>
        <svg viewBox="-130 -250 260 500" aria-hidden="true">
          <path d={cifrao} transform={`scale(${460 / ALTURA_CIFRAO})`} fill={cores.ouro} />
        </svg>
      </div>
      <div className={estilos.texto}>
        <Titulo destaque="a Bélier">Quem é</Titulo>
        <p className={estilos.apresentacao}>{quem.apresentacao}</p>
        <p>{quem.nome}</p>
        <p>{quem.equipe}</p>
        <a href={`/${quem.slug}/`}>Conheça a Bélier</a>
      </div>
    </section>
  )
}
