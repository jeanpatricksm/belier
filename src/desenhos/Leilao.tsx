import { cores } from '../estilos/cores'
import { Casinha } from './Casinha'
import { Desenho } from './Desenho'

export function Leilao() {
  return (
    <Desenho>
      <ellipse cx="180" cy="184" rx="132" ry="7" fill={cores.marcaClara} opacity=".5" />
      <Casinha x={48} y={70} escala={1} />
      <rect x="196" y="160" width="112" height="18" rx="7" fill={cores.marcaMedia} />
      <g transform="rotate(-34 250 96)">
        <rect x="204" y="70" width="84" height="46" rx="8" fill={cores.marca} />
        <rect x="196" y="64" width="14" height="58" rx="6" fill={cores.ouro} />
        <rect x="282" y="64" width="14" height="58" rx="6" fill={cores.ouro} />
        <rect x="240" y="116" width="13" height="66" rx="6" fill={cores.bronze} />
      </g>
    </Desenho>
  )
}
