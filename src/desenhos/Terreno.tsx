import { cores } from '../estilos/cores'
import { Desenho } from './Desenho'

export function Terreno() {
  return (
    <Desenho>
      <path fill={cores.marcaClara} d="M20 172h320v10H20z" />
      <path fill={cores.branco} d="M70 172 108 104h148l38 68z" />
      <path fill={cores.gelo} d="M182 104h74l38 68H182z" />
      <path d="M70 172 108 104h148l38 68" fill="none" stroke={cores.ouro} strokeWidth="7" strokeLinejoin="round" strokeDasharray="16 10" />
      <path d="M182 146V44" stroke={cores.marca} strokeWidth="7" strokeLinecap="round" />
      <path d="M182 40a30 30 0 0 1 30 30c0 20-30 46-30 46s-30-26-30-46a30 30 0 0 1 30-30z" fill={cores.marcaMedia} />
      <circle cx="182" cy="70" r="11" fill={cores.branco} />
      <circle cx="312" cy="160" r="13" fill={cores.marcaMedia} />
      <circle cx="50" cy="162" r="11" fill={cores.marcaMediaClara} />
    </Desenho>
  )
}
