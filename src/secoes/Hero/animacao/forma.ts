import { cores } from '../../../estilos/cores'
import type { Medidas } from './medidas'
import { type Pecas, misturarCores, mostrar, opacidade, posicionar, retangulo, transformar } from './pecas'
import { type Instante, freando, saltando } from './tempo'

export type Forma = { x: number; y: number; largura: number; altura: number; raio: number; balanco: number; percurso: number }

/** Onde está e que tamanho tem a forma principal: mensagem, pasta, ponto, contrato e argola da chave. */
export function calcularForma(i: Instante, { pedido, campo }: Medidas, caminho: SVGPathElement): Forma {
  const { t } = i
  const percurso = i.valor(0, [12.1, 13.2, 0.5], [13.6, 14.6, 1])

  let x: number
  let y: number
  if (t <= 11.85) {
    // sai do iPhone, vira pasta e desce para a primeira estação
    x = i.valor(pedido.x, [1.3, 2.1, 236], [5.45, 6.05, 220], [11.25, 11.85, 80])
    y = i.valor(pedido.y, [1.3, 2.1, 238, freando], [5.45, 6.05, 350], [11.25, 11.85, 350])
  } else if (t <= 15.7) {
    // anda pelo caminho da análise
    ;({ x, y } = caminho.getPointAtLength(caminho.getTotalLength() * percurso))
  } else {
    // vira contrato no centro, depois chave, e volta para o campo de digitar
    x = i.valor(360, [15.7, 16.35, 220], [20.4, 21.05, 130], [23.9, 24.5, campo.x])
    y = i.valor(350, [15.7, 16.35, 322, saltando], [20.4, 21.05, 330], [23.9, 24.5, campo.y])
  }

  // flutua devagar enquanto está parada
  const solta = i.valor(0, [1.9, 2.3, 1], [5.1, 5.4, 0], [16.4, 16.8, 1], [20.1, 20.4, 0], [21.2, 21.6, 1], [23.5, 23.8, 0])

  return {
    x,
    y,
    percurso,
    balanco: Math.sin(t * 1.9) * 3 * solta,
    largura: i.valor(pedido.largura, [1.3, 2.1, 300, saltando], [5.45, 6.05, 236], [11.25, 11.8, 28], [15.75, 16.45, 186, saltando], [20.4, 21.05, 116], [23.9, 24.5, 12]),
    altura: i.valor(pedido.altura, [1.3, 2.1, 72, saltando], [5.45, 6.05, 168, saltando], [11.25, 11.8, 28], [15.75, 16.45, 256, saltando], [20.4, 21.05, 116], [23.9, 24.5, 12]),
    raio: i.valor(pedido.raio, [1.3, 2.1, 28], [5.45, 6.05, 18], [11.25, 11.65, 14.7], [20.4, 20.9, 60]),
  }
}

function corDaForma(i: Instante) {
  if (i.t <= 15.7) return misturarCores(cores.marca, cores.ouro, i.trecho(11.3, 11.8))
  if (i.t <= 20.4) return misturarCores(cores.ouro, cores.branco, i.trecho(15.75, 16.15))
  return misturarCores(cores.branco, cores.ouro, i.trecho(20.4, 20.85))
}

export function desenharForma(i: Instante, pecas: Pecas, forma: Forma) {
  const { t } = i
  mostrar(pecas.objeto, i.entre(1.16, 24.52))
  transformar(pecas.objeto, posicionar(forma.x, forma.y + forma.balanco, i.valor(0, [15.8, 16.4, -4], [20.35, 20.7, 0])))

  retangulo(pecas.forma, forma.largura, forma.altura, forma.raio)
  pecas.forma.setAttribute('fill', corDaForma(i))

  opacidade(pecas.textoPedido, 1 - i.trecho(5.4, 5.6))
  transformar(pecas.textoPedido, `scale(${(forma.largura / 316).toFixed(4)})`)

  opacidade(pecas.sombra, i.valor(0, [5.8, 6.1, 0.14], [11.15, 11.35, 0], [16.2, 16.6, 0.18], [20.3, 20.5, 0], [21, 21.4, 0.14], [23.7, 23.9, 0]))
  transformar(pecas.sombra, `translate(220 ${t > 20.5 ? 428 : t > 15.7 ? 468 : 446})`)
}
