import { cenaConversa } from './cenaConversa'
import { cenaAnalise, cenaChave, cenaPasta, cenaRegistro, cenaRespostas } from './cenas'
import { calcularForma, desenharForma } from './forma'
import { type Medidas, medir } from './medidas'
import { type Pecas, reunirPecas } from './pecas'
import { pintarFundo, pintarProgresso, pintarTitulos } from './painel'
import { DURACAO, QUADRO_PARADO } from './roteiro'
import { Instante } from './tempo'

/**
 * Toca a animação do hero. Cada quadro é calculado só a partir do tempo, em desenhar(t),
 * por isso dá para pausar, pular para qualquer parte ou gravar em vídeo.
 */
export class Filme {
  tocando: boolean

  private readonly raiz: HTMLElement
  private readonly pecas: Pecas
  private medidas: Medidas
  private t: number
  private visivel = true
  private ultimoQuadro = performance.now()
  private quadro = 0
  private destruido = false
  private readonly aoRedimensionar: ResizeObserver
  private readonly aoAparecer: IntersectionObserver

  constructor(raiz: HTMLElement, semMovimento: boolean) {
    this.raiz = raiz
    this.tocando = !semMovimento
    this.pecas = reunirPecas(raiz)
    this.medidas = medir(raiz, this.pecas)
    this.t = semMovimento ? QUADRO_PARADO : 0
    this.desenhar(this.t)
    this.pecas.escala.style.visibility = 'visible'

    this.aoRedimensionar = new ResizeObserver(this.remedir)
    this.aoRedimensionar.observe(raiz)
    // com as fontes carregadas o tamanho dos textos muda
    document.fonts.ready.then(this.remedir)

    // fora da tela a animação descansa
    this.aoAparecer = new IntersectionObserver((entradas) => (this.visivel = entradas.at(-1)?.isIntersecting ?? true), { threshold: 0.15 })
    this.aoAparecer.observe(raiz)

    this.quadro = requestAnimationFrame(this.avancar)
  }

  destruir() {
    this.destruido = true
    cancelAnimationFrame(this.quadro)
    this.aoRedimensionar.disconnect()
    this.aoAparecer.disconnect()
  }

  /** Mostra a animação no instante t, em segundos. */
  desenhar(t: number) {
    this.t = t
    const { pecas, medidas } = this
    const instante = new Instante(t)
    const forma = calcularForma(instante, medidas, pecas.caminho)

    pintarFundo(instante, pecas, forma, medidas)
    pintarTitulos(instante, pecas)
    pintarProgresso(instante, pecas)
    desenharForma(instante, pecas, forma)
    cenaRespostas(instante, pecas, forma)
    cenaPasta(instante, pecas, forma, medidas)
    cenaAnalise(instante, pecas, forma)
    cenaRegistro(instante, pecas, forma)
    cenaChave(instante, pecas)
    cenaConversa(instante, pecas, medidas.conversa)
  }

  private remedir = () => {
    if (this.destruido) return
    this.medidas = medir(this.raiz, this.pecas)
    this.desenhar(this.t)
  }

  private avancar = (agora: number) => {
    // o primeiro quadro pode trazer uma hora anterior à criação do filme; por isso o mínimo é 0
    const passou = Math.min(0.05, Math.max(0, (agora - this.ultimoQuadro) / 1000))
    this.ultimoQuadro = agora
    if (this.tocando && this.visivel) this.desenhar((this.t + passou) % DURACAO)
    this.quadro = requestAnimationFrame(this.avancar)
  }
}
