import { Titulo } from '../../componentes/Titulo'
import { conferidoEm, duvidas } from '../../dados/duvidas'
import { cores } from '../../estilos/cores'
import estilos from './Duvidas.module.css'

export function Duvidas() {
  return (
    <section id="duvidas" className={estilos.secao}>
      <div className={estilos.titulo}>
        <Titulo destaque="de começar">Antes</Titulo>
      </div>
      <div className={estilos.lista}>
        {duvidas.map(({ pergunta, resposta, fonte }, i) => (
          <details key={pergunta} open={i === 0}>
            <summary>
              <span>{pergunta}</span>
              <svg viewBox="0 0 36 36" width="36" height="36" aria-hidden="true">
                <circle cx="18" cy="18" r="18" fill={cores.marcaFundo} />
                <path d="M18 11.5v13M11.5 18h13" stroke={cores.marca} strokeWidth="2" />
              </svg>
            </summary>
            <p>{resposta}</p>
            {fonte && (
              <p className={estilos.fonte}>
                <a href={fonte} target="_blank" rel="noopener noreferrer">
                  Fonte: site da CAIXA, {conferidoEm}
                </a>
              </p>
            )}
          </details>
        ))}
      </div>
    </section>
  )
}
