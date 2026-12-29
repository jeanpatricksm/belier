import { type CSSProperties, useEffect, useRef, useState } from 'react'
import { classes } from '../../componentes/classes'
import { PausarOuTocar, Seta } from '../../componentes/Icone'
import { prefereMenosMovimento } from '../../componentes/movimento'
import { linkWhatsApp } from '../../dados/empresa'
import { opcoes } from '../../dados/opcoes'
import estilos from './Carrossel.module.css'
import { Fundo } from './Fundo'
import { Leque } from './leque'
import { NomeAnimado } from './NomeAnimado'
import { distanciaDoCentro, estiloDaCarta } from './posicao'

const LARGURA_INICIAL = 292

/** "O que você quer fazer?": leque de cartões que dá para arrastar, clicar ou deixar passar sozinho. */
export function Carrossel() {
  const secao = useRef<HTMLElement>(null)
  const palco = useRef<HTMLDivElement>(null)
  const leque = useRef<Leque>(null)
  const [{ atual, anterior }, setPosicao] = useState({ atual: 0, anterior: -1 })
  const [automatico, setAutomatico] = useState(true)
  const opcao = opcoes[atual]

  useEffect(() => {
    if (!secao.current || !palco.current) return
    const semMovimento = prefereMenosMovimento()
    const novo = new Leque({
      palco: palco.current,
      cartas: [...palco.current.querySelectorAll<HTMLElement>('[data-carta]')],
      semMovimento,
      aoTrocar: (indice) => setPosicao((antes) => ({ atual: indice, anterior: antes.atual })),
      aoTocar: () => setAutomatico(false),
    })
    leque.current = novo
    if (semMovimento) setAutomatico(false)

    let visivel = false
    let mouseEmCima = false
    const atualizar = () => {
      novo.emEspera = !visivel || mouseEmCima
    }
    const controle = new AbortController()
    const aoPassarMouse = (evento: PointerEvent) => {
      mouseEmCima = evento.type === 'pointerenter'
      atualizar()
    }
    secao.current.addEventListener('pointerenter', aoPassarMouse, { signal: controle.signal })
    secao.current.addEventListener('pointerleave', aoPassarMouse, { signal: controle.signal })
    const observador = new IntersectionObserver(
      (entradas) => {
        visivel = entradas.at(-1)?.isIntersecting ?? false
        atualizar()
      },
      { threshold: 0.4 },
    )
    observador.observe(secao.current)
    atualizar()

    return () => {
      controle.abort()
      observador.disconnect()
      novo.destruir()
    }
  }, [])

  useEffect(() => {
    if (leque.current) leque.current.automatico = automatico
  }, [automatico])

  const andar = (quantas: number) => {
    setAutomatico(false)
    leque.current?.andar(quantas)
  }

  return (
    <section
      ref={secao}
      id="opcoes"
      data-secao="O que você quer fazer"
      className={estilos.secao}
      style={{ '--destaque': opcao.destaque } as CSSProperties}
      aria-roledescription="carrossel"
      aria-label="O que você quer fazer"
    >
      <Fundo cor={opcao.fundo} />
      <div className={estilos.conteudo}>
        <h2 className={estilos.titulo}>
          O que você <em>quer fazer?</em>
        </h2>

        <div ref={palco} className={estilos.palco}>
          {opcoes.map(({ nome, frase, Desenho }, i) => (
            <article key={nome} data-carta={i} className={estilos.carta} style={estiloDaCarta(distanciaDoCentro(i, 0, opcoes.length), LARGURA_INICIAL) as CSSProperties}>
              <div className={estilos.moldura}>
                <div className={estilos.desenho}>
                  <Desenho />
                </div>
              </div>
              <p>“{frase}”</p>
            </article>
          ))}
        </div>

        <div className={estilos.nomes}>
          {opcoes.map(({ nome }, i) => (
            <NomeAnimado key={nome} nome={nome} estado={i === atual ? 'entrou' : i === anterior ? 'saiu' : 'fora'} />
          ))}
        </div>
        <div className={estilos.respostas}>
          {opcoes.map(({ nome, resposta }, i) => (
            <p key={nome} className={classes(i === atual && estilos.visivel)}>
              {resposta}
            </p>
          ))}
        </div>

        <div className={estilos.controles}>
          <button type="button" aria-label="Opção anterior" onClick={() => andar(-1)}>
            <Seta para="voltar" />
          </button>
          <a href={linkWhatsApp(opcao.mensagem)}>Falar sobre isso</a>
          <button type="button" aria-label="Próxima opção" onClick={() => andar(1)}>
            <Seta para="avancar" />
          </button>
        </div>
        <div className={estilos.rodape}>
          <button type="button" aria-label={automatico ? 'Pausar' : 'Passar sozinho'} onClick={() => setAutomatico(!automatico)}>
            <PausarOuTocar tocando={automatico} tamanho={18} />
          </button>
          <span>
            {atual + 1} de {opcoes.length}
          </span>
          {opcao.pagina && <a href={`/${opcao.pagina.slug}/`}>{opcao.pagina.texto}</a>}
        </div>
      </div>
    </section>
  )
}
