import type { ReactNode } from 'react'
import { classes } from '../../componentes/classes'
import { Check } from '../../componentes/Check'
import { documentos } from '../../dados/conversa'
import { Porta } from '../../desenhos/Porta'
import { cores } from '../../estilos/cores'
import estilos from './cartoes.module.css'

export function Cartao({ titulo, lateral, children }: { titulo: string; lateral?: string; children: ReactNode }) {
  return (
    <div className={estilos.cartao}>
      <div className={estilos.topo}>
        <b>{titulo}</b>
        {lateral && <span>{lateral}</span>}
      </div>
      {children}
    </div>
  )
}

export function CartaoPasta() {
  const pasta = [...documentos, 'Matrícula do imóvel']
  const prontos = pasta.length - 1
  return (
    <Cartao titulo="Sua pasta" lateral={`${prontos} de ${pasta.length}`}>
      <div className={estilos.progresso}>
        <div style={{ width: `${(prontos / pasta.length) * 100}%` }} />
      </div>
      {pasta.map((documento, i) => (
        <div key={documento} className={estilos.documento}>
          {i < prontos ? <Check tamanho={18} fundo={cores.ouro} traco="#fff" /> : <span className={estilos.pendente} />}
          <span>{documento}</span>
        </div>
      ))}
      <p className={estilos.aviso}>A matrícula precisa ser atualizada. Já pedimos no cartório.</p>
    </Cartao>
  )
}

export function CartaoAnalise() {
  const etapas = [
    { titulo: 'Simulação', texto: 'Feita com você', estado: estilos.feita },
    { titulo: 'Análise do crédito', texto: 'Concluída', estado: estilos.feita },
    { titulo: 'Avaliação do imóvel', texto: 'Visita marcada', estado: estilos.atual },
    { titulo: 'Conformidade', texto: 'Conferência dos documentos', estado: estilos.proxima },
    { titulo: 'Assinatura do contrato', texto: 'Último passo', estado: estilos.proxima },
  ]
  return (
    <Cartao titulo="Na CAIXA">
      {etapas.map(({ titulo, texto, estado }) => (
        <div key={titulo} className={estilos.etapa}>
          <span className={classes(estilos.ponto, estado)} />
          <span>
            <b>{titulo}</b>
            <small>{texto}</small>
          </span>
        </div>
      ))}
    </Cartao>
  )
}

export function CartaoChave() {
  return (
    <div className={estilos.porta}>
      <Porta />
    </div>
  )
}
