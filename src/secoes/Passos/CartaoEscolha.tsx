import { type CSSProperties, useEffect, useRef, useState } from 'react'
import { classes } from '../../componentes/classes'
import { prefereMenosMovimento } from '../../componentes/movimento'
import { linkWhatsApp } from '../../dados/empresa'
import { opcoes } from '../../dados/opcoes'
import { Cartao } from './cartoes'
import estilos from './cartoes.module.css'

/** Quanto tempo o destaque fica em cada opção, em milissegundos. */
const TEMPO = 2200

/** O destaque passa sozinho pelas opções e para quando a pessoa escolhe. Cada uma leva ao WhatsApp com a mensagem pronta. */
export function CartaoEscolha() {
  const lista = useRef<HTMLDivElement>(null)
  const [atual, setAtual] = useState(0)
  const [visivel, setVisivel] = useState(false)
  const [emUso, setEmUso] = useState(false)

  useEffect(() => {
    if (!lista.current || prefereMenosMovimento()) return
    const observador = new IntersectionObserver((entradas) => setVisivel(entradas.at(-1)?.isIntersecting ?? false), { threshold: 0.5 })
    observador.observe(lista.current)
    return () => observador.disconnect()
  }, [])

  useEffect(() => {
    if (!visivel || emUso) return
    const relogio = setInterval(() => setAtual((antes) => (antes + 1) % opcoes.length), TEMPO)
    return () => clearInterval(relogio)
  }, [visivel, emUso])

  return (
    <Cartao titulo="O que você quer fazer?">
      <div
        ref={lista}
        className={estilos.opcoes}
        style={{ '--atual': atual, '--total': opcoes.length } as CSSProperties}
        onPointerEnter={() => setEmUso(true)}
        onPointerLeave={() => setEmUso(false)}
        onFocus={() => setEmUso(true)}
        onBlur={() => setEmUso(false)}
      >
        <span className={estilos.destaque} aria-hidden="true" />
        {opcoes.map(({ texto, mensagem }, i) => (
          <a
            key={texto}
            href={linkWhatsApp(mensagem)}
            className={classes(estilos.opcao, i === atual && estilos.escolhida)}
            onPointerEnter={() => setAtual(i)}
            onFocus={() => setAtual(i)}
          >
            <span>{texto}</span>
          </a>
        ))}
      </div>
      <p className={estilos.dica}>Escolha e fale com a gente no WhatsApp.</p>
    </Cartao>
  )
}
