import { empresa } from '../dados/empresa'
import { cores } from '../estilos/cores'
import { ALTURA_CIFRAO, cifrao, cifraoLiso } from './cifrao'
import { frase } from './frase'

const letras = [
  { x: 0, traco: 'M0 0V100H14Q30 100 30 84V65Q30 49 14 49H0M13 49Q28 49 28 34V15Q28 0 14 0H0' },
  { x: 55, traco: 'M28 0H0V100H28M0 49H23' },
  { x: 108, traco: 'M0 0V100H26' },
  { x: 159, traco: 'M0 0V100' },
  { x: 184, traco: 'M28 0H0V100H28M0 49H23' },
  { x: 237, traco: 'M0 100V0H14Q30 0 30 15V36Q30 51 14 51H0M13 51Q30 51 30 67V100' },
]

/** As letras do nome, com 100 de altura e 267 de largura, sem contar o traço. Os logos deixam uma folga dos lados, senão o R sai cortado. */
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

/** Cifrão em cima do nome, sem a frase. O cifrão é menor que no logo principal, para o nome ser lido no menu. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="-11 -228 289 333" overflow="visible" aria-hidden="true" className={className}>
      <path d={cifraoLiso} transform={`translate(133.5 -126) scale(${204 / ALTURA_CIFRAO})`} fill={cores.ouro} />
      <Nome />
    </svg>
  )
}

/** O logo principal: cifrão em cima, nome e frase embaixo. Para larguras a partir de uns 150px. */
export function LogoCompleto({ className }: { className?: string }) {
  return (
    <svg viewBox="-11 -477 289 617" overflow="visible" role="img" aria-label={`${empresa.nome}, ${empresa.assinatura}`} className={className}>
      <path d={cifrao} transform={`translate(133.5 -269.5) scale(${414.5 / ALTURA_CIFRAO})`} fill={cores.ouro} />
      <Nome />
      <path d={frase} fill={cores.marca} />
    </svg>
  )
}

/** Só o cifrão, para a foto de perfil da conversa. */
export function SimboloLogo({ tamanho }: { tamanho: number }) {
  return (
    <svg viewBox="-32 -32 64 64" width={tamanho} height={tamanho} aria-hidden="true">
      <path d={cifraoLiso} transform={`scale(${42 / ALTURA_CIFRAO})`} fill={cores.ouroClaro} />
    </svg>
  )
}
