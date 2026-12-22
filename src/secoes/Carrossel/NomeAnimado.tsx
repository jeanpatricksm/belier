import type { CSSProperties } from 'react'
import { classes } from '../../componentes/classes'
import estilos from './Carrossel.module.css'

type Props = { nome: string; estado: 'entrou' | 'saiu' | 'fora' }

/** A partir daqui o nome diminui, para caber em uma linha no celular. */
const COMPRIDO = 20

/** Nome grande que troca letra por letra. */
export function NomeAnimado({ nome, estado }: Props) {
  const palavras = nome.split(' ')
  return (
    <h3 className={classes(estilos.nome, nome.length > COMPRIDO && estilos.comprido, estado !== 'fora' && estilos[estado])} aria-label={nome} aria-hidden={estado !== 'entrou'}>
      <span aria-hidden="true">
        {palavras.map((palavra, p) => {
          const letrasAntes = palavras.slice(0, p).join('').length
          return (
            <span key={palavra + p}>
              <span className={estilos.palavra}>
                {[...palavra].map((letra, l) => (
                  <span key={l} className={estilos.letra} style={{ '--i': letrasAntes + l } as CSSProperties}>
                    {letra}
                  </span>
                ))}
              </span>{' '}
            </span>
          )
        })}
      </span>
    </h3>
  )
}
