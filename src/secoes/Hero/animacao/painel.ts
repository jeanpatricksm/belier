import type { Forma } from './forma'
import type { Medidas } from './medidas'
import type { Pecas } from './pecas'
import { LIMITES_DAS_PARTES, fundos } from './roteiro'
import { type Instante, freando, suave } from './tempo'

/** Títulos que entram e saem letra por letra. */
export function pintarTitulos(i: Instante, { titulos }: Pecas) {
  for (const { elemento, letras, entra, sai, cor, corDestaque } of titulos) {
    const visivel = i.entre(entra - 0.05, sai + 0.45)
    elemento.style.visibility = visivel ? 'visible' : 'hidden'
    if (!visivel) continue
    elemento.style.color = cor
    ;(elemento.lastElementChild as HTMLElement).style.color = corDestaque

    letras.forEach((letra, n) => {
      const entrando = entra + n * 0.022
      const saindo = sai + n * 0.006
      const chegou = freando(i.trecho(entrando, entrando + 0.6))
      const foi = i.trecho(saindo, saindo + 0.28)
      const desfoque = (1 - chegou) * 5 + foi * 3
      letra.style.transform = `translateY(${((1 - chegou) * 110 - foi * foi * 115).toFixed(1)}%) rotate(${((1 - chegou) * 9).toFixed(1)}deg)`
      letra.style.filter = desfoque > 0.1 ? `blur(${desfoque.toFixed(1)}px)` : 'none'
    })
  }
}

/** Cor do painel: a nova se abre em círculo a partir da forma principal. */
export function pintarFundo(i: Instante, pecas: Pecas, { x, y }: Forma, { escala, painel }: Medidas) {
  const atual = fundos.findLastIndex(({ inicio }) => i.t >= inicio)
  const abertura = atual === 0 ? 1 : i.trecho(fundos[atual].inicio, fundos[atual].inicio + 0.75)
  pecas.corAtual.style.background = fundos[abertura >= 1 ? atual : atual - 1].cor
  pecas.corNova.style.background = fundos[atual].cor
  pecas.corNova.style.clipPath = `circle(${(suave(abertura) * painel.diagonal).toFixed(0)}px at ${(painel.x + x * escala).toFixed(0)}px ${(painel.y + y * escala).toFixed(0)}px)`
  pecas.aneis.style.opacity = String(i.valor(0.26, [11.35, 11.85, 0.05], [15.8, 16.3, 0.2]))
}

/** Barrinhas Conversa, Papelada, Análise, Registro e Conquista. */
export function pintarProgresso(i: Instante, { partes, parte, progresso }: Pecas) {
  partes.style.color = i.entre(11.6, 16) ? '#fff' : ''
  progresso.forEach((barra, n) => {
    const inicio = LIMITES_DAS_PARTES[n]
    const fim = LIMITES_DAS_PARTES[n + 1]
    barra.style.transform = `scaleX(${i.trecho(inicio, fim).toFixed(4)})`
    parte[n].style.opacity = i.t >= inicio && i.t < fim ? '1' : '0.62'
  })
}
