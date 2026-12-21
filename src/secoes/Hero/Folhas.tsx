import type { ReactNode } from 'react'
import { cores } from '../../estilos/cores'

const { marca, marcaMedia, marcaClara, gelo, ouro, ouroClaro } = cores

function Folha({ children }: { children: ReactNode }) {
  return (
    <g data-filme="folha" opacity="0">
      <rect x="-62" y="-76" width="124" height="152" rx="11" fill={marca} opacity=".13" transform="translate(0 5)" />
      <rect x="-62" y="-76" width="124" height="152" rx="11" fill="#fff" />
      {children}
    </g>
  )
}

/** Linhas de texto simuladas: [x, y, largura, cor] */
function Linhas({ linhas }: { linhas: [number, number, number, string][] }) {
  return linhas.map(([x, y, largura, cor]) => <rect key={`${x},${y}`} x={x} y={y} width={largura} height="6" rx="3" fill={cor} />)
}

/** Os três documentos que entram na pasta, na mesma ordem de dados/conversa.ts. */
export function Folhas() {
  return (
    <>
      {/* RG e CPF */}
      <Folha>
        <rect x="-48" y="-62" width="34" height="42" rx="6" fill={gelo} />
        <circle cx="-31" cy="-47" r="7" fill={marcaMedia} />
        <path d="M-44-22c0-16 26-16 26 0z" fill={marcaMedia} />
        <Linhas linhas={[[-4, -58, 50, marca], [-4, -45, 38, marcaClara], [-4, -32, 44, marcaClara], [-48, -6, 94, marcaClara], [-48, 8, 70, marcaClara]]} />
      </Folha>
      {/* comprovante de renda */}
      <Folha>
        <rect x="-48" y="-62" width="96" height="16" rx="5" fill={marca} />
        <rect x="-48" y="-38" width="96" height="20" rx="5" fill={ouroClaro} />
        <Linhas linhas={[[-40, -31, 40, marca], [18, -31, 22, marca], [-48, -8, 60, marcaClara], [-48, 6, 80, marcaClara]]} />
      </Folha>
      {/* comprovante de endereço */}
      <Folha>
        <path d="M-30-64a17 17 0 0 1 17 17c0 12-17 28-17 28s-17-16-17-28a17 17 0 0 1 17-17z" fill={ouro} />
        <circle cx="-30" cy="-47" r="6" fill="#fff" />
        <Linhas linhas={[[0, -58, 46, marca], [0, -45, 34, marcaClara], [0, -32, 42, marcaClara], [-48, -6, 94, marcaClara], [-48, 8, 62, marcaClara]]} />
      </Folha>
    </>
  )
}
