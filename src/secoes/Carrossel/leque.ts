import { distanciaDoCentro, estiloDaCarta } from './posicao'

const INTERVALO = 4200
const RIGIDEZ = 62
const ATRITO = 13.5

type Opcoes = {
  palco: HTMLElement
  cartas: HTMLElement[]
  semMovimento: boolean
  /** Uma carta nova chegou ao centro. */
  aoTrocar: (indice: number) => void
  /** A pessoa arrastou ou clicou: parar de passar sozinho. */
  aoTocar: () => void
}

/** Quanto o dedo precisa andar de lado para virar arrasto, em px. */
const FOLGA = 5

type Arrasto = { xInicial: number; yInicial: number; centroInicial: number; xAnterior: number; tempoAnterior: number; velocidade: number; carta?: number }

/** Movimento do leque: mola, arrastar com o dedo ou mouse e passagem automática. */
export class Leque {
  /** Passa para a próxima carta sozinho. */
  automatico = false
  /** Mouse em cima ou seção fora da tela: espera para passar. */
  emEspera = false

  private centro = 0
  private alvo = 0
  private velocidade = 0
  private atual = 0
  private arrasto: Arrasto | null = null
  private arrastando = false
  private quadro = 0
  private readonly relogio: ReturnType<typeof setInterval>
  private readonly observador: ResizeObserver
  private readonly eventos = new AbortController()
  private readonly opcoes: Opcoes

  constructor(opcoes: Opcoes) {
    this.opcoes = opcoes
    const { palco } = opcoes
    const { signal } = this.eventos
    palco.addEventListener('pointerdown', this.aoPegar, { signal })
    palco.addEventListener('pointermove', this.aoArrastar, { signal })
    palco.addEventListener('pointerup', this.aoSoltar, { signal })
    palco.addEventListener('pointercancel', this.aoCancelar, { signal })
    this.observador = new ResizeObserver(() => this.desenhar())
    this.observador.observe(palco)
    this.relogio = setInterval(() => {
      if (this.automatico && !this.emEspera && !this.arrastando) this.andar(1)
    }, INTERVALO)
    this.desenhar()
  }

  destruir() {
    clearInterval(this.relogio)
    cancelAnimationFrame(this.quadro)
    this.observador.disconnect()
    this.eventos.abort()
  }

  /** Avança (1) ou volta (-1) cartas. */
  andar(quantas: number) {
    this.irPara(this.alvo + quantas)
  }

  private get largura() {
    return this.opcoes.cartas[0]?.offsetWidth ?? 0
  }

  private irPara(alvo: number) {
    this.alvo = alvo
    this.avisarTroca(alvo)
    cancelAnimationFrame(this.quadro)
    if (this.opcoes.semMovimento) {
      this.centro = alvo
      this.desenhar()
      return
    }
    let anterior = performance.now()
    const passo = (agora: number) => {
      const dt = Math.min(0.032, (agora - anterior) / 1000)
      anterior = agora
      this.velocidade += ((this.alvo - this.centro) * RIGIDEZ - this.velocidade * ATRITO) * dt
      this.centro += this.velocidade * dt
      const chegou = Math.abs(this.alvo - this.centro) < 0.0008 && Math.abs(this.velocidade) < 0.004
      if (chegou) {
        this.centro = this.alvo
        this.velocidade = 0
      }
      this.desenhar()
      if (!chegou) this.quadro = requestAnimationFrame(passo)
    }
    this.quadro = requestAnimationFrame(passo)
  }

  private avisarTroca(centro: number) {
    const total = this.opcoes.cartas.length
    const indice = ((Math.round(centro) % total) + total) % total
    if (indice === this.atual) return
    this.atual = indice
    this.opcoes.aoTrocar(indice)
  }

  private desenhar() {
    const { cartas } = this.opcoes
    const largura = this.largura
    cartas.forEach((carta, i) => {
      const { '--c': destaque, ...estilo } = estiloDaCarta(distanciaDoCentro(i, this.centro, cartas.length), largura)
      Object.assign(carta.style, estilo)
      carta.style.setProperty('--c', destaque)
    })
  }

  private aoPegar = (evento: PointerEvent) => {
    const carta = (evento.target as Element).closest<HTMLElement>('[data-carta]')?.dataset.carta
    this.arrasto = {
      xInicial: evento.clientX,
      yInicial: evento.clientY,
      centroInicial: this.centro,
      xAnterior: evento.clientX,
      tempoAnterior: performance.now(),
      velocidade: 0,
      carta: carta === undefined ? undefined : Number(carta),
    }
    this.opcoes.palco.setPointerCapture(evento.pointerId)
  }

  private aoArrastar = (evento: PointerEvent) => {
    const { arrasto } = this
    if (!arrasto) return
    const passo = this.largura * 0.9
    const agora = performance.now()
    arrasto.velocidade = (arrasto.xAnterior - evento.clientX) / passo / Math.max(8, agora - arrasto.tempoAnterior)
    arrasto.xAnterior = evento.clientX
    arrasto.tempoAnterior = agora
    if (!this.arrastando) {
      const deLado = Math.abs(evento.clientX - arrasto.xInicial)
      if (deLado <= FOLGA || deLado <= Math.abs(evento.clientY - arrasto.yInicial)) return
      this.arrastando = true
      arrasto.xInicial = evento.clientX
      arrasto.centroInicial = this.centro
      cancelAnimationFrame(this.quadro)
      this.velocidade = 0
      this.opcoes.aoTocar()
    }
    this.centro = this.alvo = arrasto.centroInicial + (arrasto.xInicial - evento.clientX) / passo
    this.desenhar()
    this.avisarTroca(this.centro)
  }

  private aoSoltar = () => {
    const { arrasto, arrastando } = this
    if (!arrasto) return
    this.arrasto = null
    this.arrastando = false
    if (arrastando) {
      const impulso = Math.max(-1.2, Math.min(1.2, arrasto.velocidade * 150))
      this.irPara(Math.round(this.centro + impulso))
    } else if (arrasto.carta !== undefined) {
      this.opcoes.aoTocar()
      this.andar(distanciaDoCentro(arrasto.carta, this.alvo, this.opcoes.cartas.length))
    }
  }

  /** O navegador assumiu o gesto para rolar a página: não é clique nem arrasto. */
  private aoCancelar = () => {
    const { arrastando } = this
    this.arrasto = null
    this.arrastando = false
    if (arrastando) this.irPara(Math.round(this.centro))
  }
}
