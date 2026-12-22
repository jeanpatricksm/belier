/** Distância entre a carta e o centro, dando a volta no leque: de -4 a 4 quando são oito cartas. */
export function distanciaDoCentro(indice: number, centro: number, total: number) {
  const metade = total / 2
  return ((((indice - centro + metade) % total) + total) % total) - metade
}

/** Onde cada carta fica no leque: posição no arco, inclinação, tamanho e o quanto está em destaque (--c, de 0 a 1). */
export function estiloDaCarta(distancia: number, largura: number) {
  const afastamento = Math.abs(distancia)
  const saida = 0.5 - 0.5 * Math.cos(Math.PI * Math.min(afastamento, 1))
  const raio = largura * 5.6
  const x = largura * (0.86 * distancia + 0.11 * saida * Math.sign(distancia))
  const y = (x * x) / (2 * raio)

  return {
    transform: `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${(x / raio).toFixed(4)}rad) scale(${(1 - 0.24 * saida).toFixed(4)})`,
    zIndex: String(10 - Math.round(afastamento * 2)),
    opacity: String(Math.max(0, Math.min(1, (2.95 - afastamento) / 0.45))),
    '--c': (1 - saida).toFixed(3),
  }
}
