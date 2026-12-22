import { cores } from '../estilos/cores'
import { Casinha } from './Casinha'
import { Desenho } from './Desenho'

export function Reforma() {
  return (
    <Desenho>
      <path fill={cores.marcaClara} d="M20 176h320v10H20z" />
      <Casinha x={76} y={44} escala={1.2} />
      <path fill={cores.branco} d="M208 118h72v58h-72z" />
      <path d="M208 118h72v58h-72z" fill="none" stroke={cores.ouro} strokeWidth="6" strokeDasharray="12 9" />
      <path d="M244 130v34M227 147h34" stroke={cores.ouro} strokeWidth="7" strokeLinecap="round" />
      <path d="M292 176V96M316 176V96M292 112h24M292 132h24M292 152h24" stroke={cores.marca} strokeWidth="6" strokeLinecap="round" />
    </Desenho>
  )
}
