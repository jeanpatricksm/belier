import { cores } from '../estilos/cores'

/** Largura do cifrão em 3D para cada 1 de altura. */
const PROPORCAO = 706 / 1764

const letras = [
  { x: 0, traco: 'M0 0V100H14Q30 100 30 84V65Q30 49 14 49H0M13 49Q28 49 28 34V15Q28 0 14 0H0' },
  { x: 55, traco: 'M28 0H0V100H28M0 49H23' },
  { x: 108, traco: 'M0 0V100H26' },
  { x: 159, traco: 'M0 0V100' },
  { x: 184, traco: 'M28 0H0V100H28M0 49H23' },
  { x: 237, traco: 'M0 100V0H14Q30 0 30 15V36Q30 51 14 51H0M13 51Q30 51 30 67V100' },
]

/** As letras do nome, com 100 de altura e 267 de largura, sem contar o traço. O logo deixa uma folga dos lados, senão o R sai cortado. */
function Nome() {
  return (
    <g fill="none" stroke={cores.marca} strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
      {letras.map(({ x, traco }) => (
        <path key={x} d={traco} transform={`translate(${x} 0)`} />
      ))}
      {/* acento do É */}
      <path d="M64-19L75-31" />
    </g>
  )
}

/** O cifrão em 3D, com o centro em x, y. Liso, sem os riscos do chifre, que somem em tamanho pequeno. */
function Cifrao({ x = 0, y = 0, altura }: { x?: number; y?: number; altura: number }) {
  const largura = altura * PROPORCAO
  return <image href="/img/cifrao-liso.webp" x={x - largura / 2} y={y - altura / 2} width={largura} height={altura} />
}

/** Cifrão em cima do nome, sem a frase. O cifrão é menor que no logo impresso, para o nome ser lido no menu. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="-11 -228 289 333" overflow="visible" aria-hidden="true" className={className}>
      <Cifrao x={133.5} y={-126} altura={204} />
      <Nome />
    </svg>
  )
}

/** Só o cifrão, para a foto de perfil da conversa. */
export function SimboloLogo({ tamanho }: { tamanho: number }) {
  return (
    <svg viewBox="-32 -32 64 64" width={tamanho} height={tamanho} aria-hidden="true">
      <Cifrao altura={46} />
    </svg>
  )
}
