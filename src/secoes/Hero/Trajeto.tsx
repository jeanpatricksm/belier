import { Check } from '../../componentes/Check'
import { ALTURA_CIFRAO, cifraoLiso } from '../../componentes/cifrao'
import { conversa, respostas } from '../../dados/conversa'
import { cores } from '../../estilos/cores'
import { BRILHOS, ESTACOES, PARTICULAS, titulos } from './animacao/roteiro'
import { Contrato } from './Contrato'
import { Folhas } from './Folhas'
import estilos from './Trajeto.module.css'

const CAMINHO = 'M80 350Q220 190 360 350'
const ESTRELA = 'M0-16C2-4 4-2 16 0 4 2 2 4 0 16-2 4-4 2-16 0-4-2-2-4 0-16z'

/** Uma linha do título, com cada letra separada para entrar uma por vez. */
function Linha({ texto, destaque }: { texto: string; destaque?: boolean }) {
  return (
    <span className={destaque ? estilos.destaque : estilos.linha}>
      {[...texto].map((letra, i) =>
        letra === ' ' ? (
          <span key={i} className={estilos.espaco} />
        ) : (
          <span key={i} className={estilos.letra} data-filme="letra">
            {letra}
          </span>
        ),
      )}
    </span>
  )
}

function Feito() {
  return (
    <g data-filme="estacaoFeita">
      <circle r="20.5" fill={cores.ouro} />
      <path d="m-8 0 6 6 11-12" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

/** Confete da chave: moedinhas, papéis e pontos. */
function Particula({ indice }: { indice: number }) {
  if (indice % 4 === 0)
    return (
      <>
        <circle r="11" fill={cores.ouro} />
        <circle r="8" fill="none" stroke={cores.ouroClaro} strokeWidth="1.5" />
        <path d={cifraoLiso} transform={`scale(${14 / ALTURA_CIFRAO})`} fill={cores.creme} />
      </>
    )
  if (indice % 2 === 1) return <rect x="-5" y="-3" width="10" height="6" rx="1.5" fill={[cores.ouroClaro, cores.ouro, '#fff'][indice % 3]} />
  return <circle r="3.5" fill={[cores.ouroClaro, cores.ouro][Math.floor(indice / 2) % 2]} />
}

/**
 * Desenhos da animação, em uma área fixa de 440 x 560.
 * Uma única forma ("forma") se transforma o tempo todo: mensagem, pasta, ponto, contrato e chave.
 * Quem move tudo é animacao/filme.ts, que encontra cada peça pelo atributo data-filme.
 */
export function Trajeto() {
  return (
    <div className={estilos.area} data-filme="escala">
      <svg viewBox="0 0 440 560" width="440" height="560" className={estilos.desenhos}>
        <g fill="none" stroke="#fff">
          {[0, 1, 2].map((i) => (
            <circle key={i} data-filme="onda" cx="299" cy="386" r="10" strokeWidth="3" opacity="0" />
          ))}
        </g>

        <g data-filme="analise" opacity="0">
          <path d={CAMINHO} fill="none" stroke={cores.trilha} strokeWidth="3" strokeDasharray="1 11" strokeLinecap="round" />
          <path data-filme="caminho" d={CAMINHO} fill="none" stroke={cores.ouro} strokeWidth="5" strokeLinecap="round" />
          {ESTACOES.map(({ nome }) => (
            <g key={nome} data-filme="estacao">
              <circle r="19" fill={cores.marca} stroke={cores.trilha} strokeWidth="3" />
              <Feito />
              <text y="46" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="500">
                {nome}
              </text>
            </g>
          ))}
        </g>

        <g fontSize="21" fill={cores.marca}>
          <g data-filme="resposta">
            <rect x="-89" y="-31" width="178" height="62" rx="26" fill="#fff" />
            <text y="7.5" textAnchor="middle">
              {respostas.vamos}
            </text>
          </g>
          <g data-filme="resposta">
            <rect x="-145" y="-31" width="290" height="62" rx="26" fill="#fff" />
            <g transform="translate(-122 -15)">
              <Check tamanho={30} fundo={cores.ouro} traco="#fff" />
            </g>
            <text x="-79" y="7.5">
              {respostas.simulacao}
            </text>
          </g>
        </g>

        <ellipse data-filme="sombra" rx="90" ry="10" fill={cores.marca} opacity="0" />

        <g data-filme="giro">
          <g data-filme="objeto">
            <rect data-filme="abaPasta" x="-118" y="-104" width="96" height="60" rx="14" fill={cores.marca} />
            <g data-filme="haste">
              <path d="M40-14H226a8 8 0 0 1 8 8V30a6 6 0 0 1-6 6H212a6 6 0 0 1-6-6V14H190V22a6 6 0 0 1-6 6H170a6 6 0 0 1-6-6V14H40z" fill={cores.ouro} />
              <path d="M40-14H226a8 8 0 0 1 8 7H40z" fill={cores.ouroClaro} />
            </g>
            <rect data-filme="forma" fill={cores.marca} />
            <g data-filme="textoPedido">
              <text y="8" textAnchor="middle" fontSize="22.5" fill="#fff">
                {conversa.pedido}
              </text>
            </g>
            <Contrato />
            <circle data-filme="furoChave" r="0" fill={cores.marcaSuave} />
          </g>
        </g>

        <Folhas />

        <g data-filme="frentePasta">
          <path d="M-118-28a16 16 0 0 1 16-16H-40l16 18H102a16 16 0 0 1 16 16V68a16 16 0 0 1-16 16H-102a16 16 0 0 1-16-16z" fill={cores.marcaMedia} />
          <g data-filme="selo">
            <circle r="27" fill={cores.ouro} />
            <path d="m-11 0 8 8 15-16" fill="none" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>

        <circle data-filme="halo" r="20" fill={cores.ouroClaro} opacity="0" />

        {Array.from({ length: PARTICULAS }, (_, i) => (
          <g key={i} data-filme="particula" opacity="0">
            <Particula indice={i} />
          </g>
        ))}
        {BRILHOS.map((_, i) => (
          <path key={i} data-filme="brilho" d={ESTRELA} fill={i % 2 ? '#fff' : cores.ouroClaro} opacity="0" />
        ))}
      </svg>

      {titulos.map(({ texto, destaque }) => (
        <div key={texto} className={estilos.titulo} data-filme="titulo">
          <Linha texto={texto} />
          <Linha texto={destaque} destaque />
        </div>
      ))}
    </div>
  )
}
