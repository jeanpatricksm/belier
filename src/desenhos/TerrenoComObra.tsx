import { cores } from '../estilos/cores'
import { Casinha } from './Casinha'
import { Desenho } from './Desenho'

export function TerrenoComObra() {
  return (
    <Desenho>
      <path fill={cores.marcaClara} d="M20 172h320v10H20z" />
      <path d="M44 172v-34M84 172v-34M124 172v-34M40 146h90M40 160h90" stroke={cores.ouro} strokeWidth="7" strokeLinecap="round" />
      <path d="M150 112h34M172 98l14 14-14 14" fill="none" stroke={cores.marca} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <Casinha x={206} y={62} escala={1} />
    </Desenho>
  )
}
