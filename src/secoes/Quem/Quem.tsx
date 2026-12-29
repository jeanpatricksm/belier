import { Titulo } from '../../componentes/Titulo'
import { quem } from '../../dados/quem'
import estilos from './Quem.module.css'

export function Quem() {
  return (
    <section id="quem" data-secao="Quem é a Bélier" className={estilos.secao}>
      <div className={estilos.simbolo}>
        <img src="/img/cifrao.webp" width="352" height="880" loading="lazy" alt="" />
      </div>
      <div className={estilos.texto}>
        <Titulo destaque="a Bélier">Quem é</Titulo>
        <p className={estilos.apresentacao}>{quem.apresentacao}</p>
        <p>{quem.equipe}</p>
        <a href={`/${quem.slug}/`}>Conheça a Bélier</a>
      </div>
    </section>
  )
}
