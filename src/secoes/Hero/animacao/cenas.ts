import type { Forma } from './forma'
import type { Medidas } from './medidas'
import { type Pecas, mostrar, opacidade, posicionar, retangulo, transformar } from './pecas'
import { BRILHOS, DOCUMENTOS, ESTACOES, PARTICULAS } from './roteiro'
import { type Instante, freando, saltando, suave } from './tempo'

const { PI, abs, cos, exp, max, min, sin } = Math

/** Balão "Vamos juntos." que responde ao pedido. */
export function cenaResposta(i: Instante, { resposta }: Pecas, { balanco }: Forma) {
  const tamanho = i.valor(0, [2.3, 2.75, 1, saltando], [3.25, 3.6, 0])
  mostrar(resposta, tamanho > 0.01)
  transformar(resposta, posicionar(i.valor(160, [3.25, 3.6, 220]), i.valor(384, [3.25, 3.6, 350]) + balanco * 0.6, 0, tamanho))
}

/** A forma vira pasta e os documentos entram um a um. */
export function cenaPasta(i: Instante, pecas: Pecas, forma: Forma, { pedido }: Medidas) {
  const aberta = i.valor(0, [3.55, 4, 1, saltando], [8.55, 8.75, 0])
  const fechando = suave(i.trecho(7.95, 8.4))
  const alturaDaFrente = 0.94 + 0.36 * fechando

  mostrar(pecas.abaPasta, aberta > 0.01)
  pecas.abaPasta.setAttribute('y', (-104 + 40 * (1 - min(1, aberta)) + 24 * fechando).toFixed(1))

  mostrar(pecas.frentePasta, aberta > 0.01)
  const escala = max(0.01, aberta * i.valor(1, [8.5, 8.75, 0.2]))
  transformar(
    pecas.frentePasta,
    `translate(${forma.x.toFixed(2)} ${(forma.y + 84).toFixed(2)}) scale(${escala.toFixed(3)}) scale(1 ${alturaDaFrente.toFixed(3)}) translate(0 -84)`,
  )
  const selo = i.valor(0, [7.35, 7.8, 1, saltando])
  transformar(pecas.selo, `translate(0 28) scale(${selo.toFixed(3)} ${(selo / alturaDaFrente).toFixed(3)})`)

  pecas.folhas.forEach((folha, n) => {
    const { sai, desvio, inclinacao } = DOCUMENTOS[n]
    const u = i.trecho(sai, sai + 0.8)
    const v = suave(u)
    const origem = { x: pedido.x, y: pedido.y + 130, giro: -34 }
    const x = origem.x + (220 + desvio - origem.x) * v
    // sobe em curva até a altura 120 e cai dentro da pasta, com um pequeno quique
    const curva = (1 - v) ** 2 * origem.y + 2 * (1 - v) * v * 120 + v * v * (296 + n * 5)
    const quique = 10 * sin(PI * i.trecho(sai + 0.7, sai + 1.05))
    opacidade(folha, min(1, u * 7) * (1 - i.trecho(8.12, 8.34)))
    transformar(folha, posicionar(x, curva + quique + 48 * fechando, origem.giro * (1 - v) + inclinacao * v, 0.3 + 0.7 * v))
  })

  // etiqueta com o nome do documento e a contagem
  const etiqueta = i.valor(0, [4.5, 4.9, 1, saltando], [7.95, 8.2, 0])
  pecas.contagem.style.opacity = String(min(1, etiqueta * 1.5))
  pecas.contagem.style.transform = `translateY(${((1 - etiqueta) * 24).toFixed(1)}px) scale(${(0.9 + 0.1 * etiqueta).toFixed(3)})`
  pecas.documentoAtual.forEach((nome, n) => {
    const troca = (indice: number) => {
      const inicio = DOCUMENTOS[indice].sai + 0.55
      return freando(i.trecho(inicio, inicio + 0.35))
    }
    const falta = n === 0 ? 0 : 1 - troca(n)
    const passou = n === DOCUMENTOS.length - 1 ? 0 : troca(n + 1)
    nome.style.transform = `translateY(${((falta - passou) * 42).toFixed(1)}px)`
  })
  const dentro = DOCUMENTOS.filter(({ sai }) => i.t > sai + 0.65).length
  const contador = `${max(1, dentro)}/${DOCUMENTOS.length}`
  if (pecas.contador.textContent !== contador) pecas.contador.textContent = contador
}

/** O ponto dourado passa por crédito, imóvel e contrato. */
export function cenaAnalise(i: Instante, pecas: Pecas, { x, y, percurso }: Forma) {
  opacidade(pecas.analise, i.valor(0, [8.95, 9.3, 1], [11.45, 11.75, 0]))
  pecas.caminho.setAttribute('stroke-dasharray', `${(pecas.caminho.getTotalLength() * percurso).toFixed(1)} 999`)
  pecas.caminho.style.opacity = percurso > 0.003 ? '1' : '0'

  ESTACOES.forEach((estacao, n) => {
    const aparece = saltando(i.trecho(8.95 + n * 0.12, 9.4 + n * 0.12))
    transformar(pecas.estacoes[n], `translate(${estacao.x} ${estacao.y}) scale(${aparece.toFixed(3)})`)
    mostrar(pecas.estacoesFeitas[n], i.t > estacao.pronta)
    transformar(pecas.estacoesFeitas[n], `scale(${saltando(i.trecho(estacao.pronta, estacao.pronta + 0.4)).toFixed(3)})`)
  })

  const pulso = (i.t * 1.4) % 1
  opacidade(pecas.halo, i.entre(9.3, 11.5) ? 0.45 * (1 - pulso) : 0)
  transformar(pecas.halo, posicionar(x, y, 0, 0.8 + pulso * 1.5))
}

/** O ponto vira a moeda com o cifrão dourado, girando, com confete em volta. */
export function cenaMoeda(i: Instante, pecas: Pecas, { largura, altura }: Forma) {
  const giro = i.valor(0, [11.75, 13.25, PI * 6, freando])
  const frente = max(0.05, abs(cos(giro)))
  const espessura = sin(giro) * 15 * i.trecho(11.6, 12)

  transformar(pecas.virada, `scale(${frente.toFixed(4)} 1)`)
  opacidade(pecas.moeda, i.trecho(11.7, 11.95) * (1 - i.trecho(14.15, 14.4)))
  transformar(pecas.moeda, `scale(${(altura / 172).toFixed(4)})`)
  transformar(pecas.reflexo, `rotate(24) translate(${i.valor(-190, [13.2, 14, 190]).toFixed(1)} 0)`)

  opacidade(pecas.bordaMoeda, i.entre(11.6, 14.3) ? 1 : 0)
  retangulo(pecas.bordaMoeda, largura * frente + abs(espessura), altura, 99)
  pecas.bordaMoeda.setAttribute('ry', (altura / 2).toFixed(1))
  transformar(pecas.bordaMoeda, `translate(${(espessura / 2).toFixed(2)} 0)`)

  pecas.ondas.forEach((onda, n) => {
    const u = i.trecho(12 + n * 0.22, 13.5 + n * 0.22)
    onda.setAttribute('r', (70 + 170 * freando(u)).toFixed(1))
    opacidade(onda, u > 0 ? (1 - u) * 0.6 : 0)
  })

  pecas.particulas.forEach((particula, n) => {
    const idade = i.t - 12.05 - (n % 3) * 0.05
    const angulo = (n / PARTICULAS) * 2 * PI + sin(n * 12.9) * 0.2
    const alcance = 150 + 75 * abs(sin(n * 7.7))
    const v = 1 - exp(-3.2 * max(0, idade))
    opacidade(particula, idade > 0 && idade < 1.8 ? min(1, (1.8 - idade) * 1.6) : 0)
    transformar(
      particula,
      posicionar(220 + cos(angulo) * alcance * v, 326 + sin(angulo) * alcance * v + 24 * idade * idade, n * 50 + idade * 160 * (n % 2 ? 1 : -1), 0.4 + 0.6 * v),
    )
  })

  BRILHOS.forEach(({ x, y, inicio }, n) => {
    const u = i.trecho(inicio, inicio + 0.9)
    const brilho = sin(PI * u)
    opacidade(pecas.brilhos[n], brilho)
    transformar(pecas.brilhos[n], posicionar(x, y, u * 60, brilho * (n % 2 ? 0.8 : 1.15)))
  })
}

/** A moeda vira a argola e a haste da chave cresce. */
export function cenaChave(i: Instante, { haste, furoChave, giro }: Pecas) {
  const tamanho = i.valor(0, [14.5, 15.05, 1, saltando], [17.15, 17.45, 0])
  mostrar(haste, tamanho > 0.01)
  transformar(haste, `scale(${max(0.01, tamanho).toFixed(3)} 1)`)
  furoChave.setAttribute('r', i.valor(0, [14.6, 15, 27, saltando], [17.15, 17.4, 0]).toFixed(1))
  // entra inclinada e dá uma voltinha, como quem abre a porta
  const angulo = i.valor(0, [14.4, 15.1, -18, saltando], [15.9, 16.25, 10], [16.25, 16.7, -12, saltando], [17.1, 17.4, 0])
  transformar(giro, `rotate(${angulo.toFixed(2)} 220 330)`)
}
