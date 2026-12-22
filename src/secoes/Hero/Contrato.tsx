import { cores } from '../../estilos/cores'

const { marca, marcaMedia, marcaClara, ouroClaro } = cores

/** Linhas de texto simuladas: [y, largura]. */
const LINHAS = [
  [-54, 128],
  [-38, 112],
  [-22, 128],
  [-6, 84],
  [10, 118],
]

/** O que está escrito no contrato, por cima da folha branca de 164 x 226. */
export function Contrato() {
  return (
    <g data-filme="contrato" opacity="0">
      <path d="M-82-100a13 13 0 0 1 13-13H69a13 13 0 0 1 13 13v23H-82z" fill={marca} />
      <rect x="-64" y="-99" width="80" height="8" rx="4" fill={ouroClaro} />
      <g fill="none" strokeLinecap="round">
        {LINHAS.map(([y, largura]) => (
          <path key={y} data-filme="linhaDoContrato" d={`M-61 ${y}h${largura - 6}`} pathLength={1} stroke={marcaClara} strokeWidth="6" />
        ))}
        <path d="M-64 85h84" stroke={marcaClara} strokeWidth="3" />
        <path data-filme="assinatura" d="M-62 69c10-22 18-22 16-6s12 10 18-4 10 2 8 8 14 2 22-4" pathLength={1} stroke={marcaMedia} strokeWidth="4" />
      </g>
      <g data-filme="carimbo">
        <path d="m-14 14-10 52 24-12 24 12-10-52z" fill={marcaMedia} />
        <circle r="39" fill={marca} />
        <circle r="30" fill="none" stroke={ouroClaro} strokeWidth="2.5" />
        <path d="m-14 0 10 10 18-20" fill="none" stroke={ouroClaro} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  )
}
