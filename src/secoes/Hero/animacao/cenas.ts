import type { Forma } from './forma'
import type { Medidas } from './medidas'
import { type Pecas, mostrar, opacidade, posicionar, riscar, transformar } from './pecas'
import { BRILHOS, DOCUMENTOS, ESTACOES, PARTICULAS, RESPOSTAS } from './roteiro'
import { type Instante, freando, saltando, suave } from './tempo'

const { PI, abs, cos, exp, max, min, sin } = Math

/** Balões que respondem ao pedido. No fim, somem dentro da pasta que se forma. */
export function cenaRespostas(i: Instante, { respostas }: Pecas, { balanco }: Forma) {
  RESPOSTAS.forEach(({ entra, x, y }, n) => {
    const tamanho = i.valor(0, [entra, entra + 0.45, 1, saltando], [5.35, 5.7, 0])
    mostrar(respostas[n], tamanho > 0.01)
    transformar(respostas[n], posicionar(i.valor(x, [5.35, 5.7, 220]), i.valor(y, [5.35, 5.7, 290]) + balanco * (0.6 - n * 0.3), 0, tamanho))
  })
}

/** A forma vira pasta e os documentos entram um a um. */
export function cenaPasta(i: Instante, pecas: Pecas, forma: Forma, { documentos }: Medidas) {
  const aberta = i.valor(0, [5.65, 6.1, 1, saltando], [11.2, 11.4, 0])
  const fechando = suave(i.trecho(10.6, 11.05))
  const alturaDaFrente = 0.94 + 0.36 * fechando

  mostrar(pecas.abaPasta, aberta > 0.01)
  pecas.abaPasta.setAttribute('y', (-104 + 40 * (1 - min(1, aberta)) + 24 * fechando).toFixed(1))

  mostrar(pecas.frentePasta, aberta > 0.01)
  const escala = max(0.01, aberta * i.valor(1, [11.15, 11.4, 0.2]))
  transformar(
    pecas.frentePasta,
    `translate(${forma.x.toFixed(2)} ${(forma.y + 84).toFixed(2)}) scale(${escala.toFixed(3)}) scale(1 ${alturaDaFrente.toFixed(3)}) translate(0 -84)`,
  )
  const selo = i.valor(0, [10, 10.45, 1, saltando])
  transformar(pecas.selo, `translate(0 28) scale(${selo.toFixed(3)} ${(selo / alturaDaFrente).toFixed(3)})`)

  pecas.folhas.forEach((folha, n) => {
    const { sai, desvio, inclinacao } = DOCUMENTOS[n]
    const u = i.trecho(sai, sai + 0.8)
    const v = suave(u)
    const x = documentos.x + (220 + desvio - documentos.x) * v
    // sobe em curva até a altura 120 e cai dentro da pasta, com um pequeno quique
    const curva = (1 - v) ** 2 * documentos.y + 2 * (1 - v) * v * 120 + v * v * (296 + n * 5)
    const quique = 10 * sin(PI * i.trecho(sai + 0.7, sai + 1.05))
    opacidade(folha, min(1, u * 7) * (1 - i.trecho(10.77, 10.99)))
    transformar(folha, posicionar(x, curva + quique + 48 * fechando, -34 * (1 - v) + inclinacao * v, 0.3 + 0.7 * v))
  })
}

/** O ponto dourado passa por crédito, imóvel e contrato. */
export function cenaAnalise(i: Instante, pecas: Pecas, { x, y, percurso }: Forma) {
  opacidade(pecas.analise, i.valor(0, [11.6, 11.95, 1], [15.6, 15.85, 0]))
  pecas.caminho.setAttribute('stroke-dasharray', `${(pecas.caminho.getTotalLength() * percurso).toFixed(1)} 999`)
  pecas.caminho.style.opacity = percurso > 0.003 ? '1' : '0'

  ESTACOES.forEach((estacao, n) => {
    const aparece = saltando(i.trecho(11.6 + n * 0.12, 12.05 + n * 0.12))
    transformar(pecas.estacoes[n], `translate(${estacao.x} ${estacao.y}) scale(${aparece.toFixed(3)})`)
    mostrar(pecas.estacoesFeitas[n], i.t > estacao.pronta)
    transformar(pecas.estacoesFeitas[n], `scale(${saltando(i.trecho(estacao.pronta, estacao.pronta + 0.4)).toFixed(3)})`)
  })

  const pulso = (i.t * 1.4) % 1
  opacidade(pecas.halo, i.entre(11.95, 15.65) ? 0.45 * (1 - pulso) : 0)
  transformar(pecas.halo, posicionar(x, y, 0, 0.8 + pulso * 1.5))
}

/** O ponto se abre em contrato, que recebe a assinatura e o carimbo do registro. */
export function cenaRegistro(i: Instante, pecas: Pecas, { altura }: Forma) {
  opacidade(pecas.contrato, i.trecho(16.15, 16.4) * (1 - i.trecho(20.3, 20.5)))
  transformar(pecas.contrato, `scale(${(altura / 226).toFixed(4)})`)
  pecas.linhasDoContrato.forEach((linha, n) => riscar(linha, freando(i.trecho(16.3 + n * 0.07, 16.7 + n * 0.07))))
  riscar(pecas.assinatura, suave(i.trecho(16.8, 17.5)))

  // o carimbo desce de perto da tela e bate no papel
  opacidade(pecas.carimbo, i.trecho(18.8, 18.92))
  transformar(pecas.carimbo, posicionar(66, 61, 0, i.valor(1.9, [18.8, 19.1, 1, (u) => u ** 3])))

  pecas.ondas.forEach((onda, n) => {
    const u = i.trecho(19.1 + n * 0.16, 20.1 + n * 0.16)
    onda.setAttribute('r', (46 + 84 * freando(u)).toFixed(1))
    opacidade(onda, u > 0 ? (1 - u) * 0.7 : 0)
  })
}

/** O contrato vira a argola, a haste da chave cresce e ela gira, com confete em volta. */
export function cenaChave(i: Instante, { haste, furoChave, giro, particulas, brilhos }: Pecas) {
  const tamanho = i.valor(0, [20.7, 21.25, 1, saltando], [23.85, 24.15, 0])
  mostrar(haste, tamanho > 0.01)
  transformar(haste, `scale(${max(0.01, tamanho).toFixed(3)} 1)`)
  furoChave.setAttribute('r', i.valor(0, [20.8, 21.2, 27, saltando], [23.85, 24.1, 0]).toFixed(1))
  // entra inclinada e dá uma voltinha, como quem abre a porta
  const angulo = i.valor(0, [20.6, 21.3, -18, saltando], [22.1, 22.45, 10], [22.45, 22.9, -12, saltando], [23.8, 24.1, 0])
  transformar(giro, `rotate(${angulo.toFixed(2)} 220 330)`)

  particulas.forEach((particula, n) => {
    const idade = i.t - 22.3 - (n % 3) * 0.05
    const direcao = (n / PARTICULAS) * 2 * PI + sin(n * 12.9) * 0.2
    const alcance = 150 + 75 * abs(sin(n * 7.7))
    const v = 1 - exp(-3.2 * max(0, idade))
    opacidade(particula, idade > 0 && idade < 1.8 ? min(1, (1.8 - idade) * 1.6) : 0)
    transformar(
      particula,
      posicionar(220 + cos(direcao) * alcance * v, 326 + sin(direcao) * alcance * 0.78 * v + 12 * idade * idade, n * 50 + idade * 160 * (n % 2 ? 1 : -1), 0.4 + 0.6 * v),
    )
  })

  BRILHOS.forEach(({ x, y, inicio }, n) => {
    const u = i.trecho(inicio, inicio + 0.9)
    const brilho = sin(PI * u)
    opacidade(brilhos[n], brilho)
    transformar(brilhos[n], posicionar(x, y, u * 60, brilho * (n % 2 ? 0.8 : 1.15)))
  })
}
