import { Fonte } from '../../componentes/Fonte'
import { Titulo } from '../../componentes/Titulo'
import { duvidas, type Duvida } from '../../dados/duvidas'
import { cores } from '../../estilos/cores'
import estilos from './Duvidas.module.css'

export function Duvidas({ lista = duvidas }: { lista?: Duvida[] }) {
  return (
    <section id="duvidas" data-secao="Dúvidas" className={estilos.secao}>
      <div className={estilos.titulo}>
        <Titulo destaque="de começar">Antes</Titulo>
      </div>
      <div className={estilos.lista}>
        {lista.map(({ pergunta, resposta, fonte, pagina }, i) => (
          <details key={pergunta} open={i === 0}>
            <summary>
              <span>{pergunta}</span>
              <svg viewBox="0 0 36 36" width="36" height="36" aria-hidden="true">
                <circle cx="18" cy="18" r="18" fill={cores.marcaFundo} />
                <path d="M18 11.5v13M11.5 18h13" stroke={cores.marca} strokeWidth="2" />
              </svg>
            </summary>
            <p>
              {resposta}
              {pagina && (
                <>
                  {' '}
                  <a href={`/${pagina.slug}/`}>{pagina.texto}</a>
                </>
              )}
            </p>
            {fonte && (
              <div className={estilos.fonte}>
                <Fonte href={fonte} />
              </div>
            )}
          </details>
        ))}
      </div>
    </section>
  )
}
