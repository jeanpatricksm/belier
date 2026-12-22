import type { Pecas } from './pecas'

export const LARGURA = 440
export const ALTURA = 560

/**
 * Mede a tela para ligar o iPhone ao filme: de onde a mensagem sai, para onde a chave volta
 * e onde fica o painel. Tudo na escala do desenho (440 x 560).
 */
export function medir(raiz: HTMLElement, pecas: Pecas) {
  const { tela, escala: area, painel, mensagens, mensagem, campo, areaConversa } = pecas
  const escala = Math.min(tela.clientWidth / LARGURA, tela.clientHeight / ALTURA)
  const sobraX = (tela.clientWidth - LARGURA * escala) / 2
  const sobraY = (tela.clientHeight - ALTURA * escala) / 2
  area.style.transform = `translate(${sobraX}px,${sobraY}px) scale(${escala})`

  // mede a conversa sem rolagem e sem o efeito de entrada
  mensagens.style.transform = 'none'
  mensagem[0].style.transform = 'none'

  const origem = area.getBoundingClientRect()
  const pedido = mensagem[0].getBoundingClientRect()
  const visivel = areaConversa.getBoundingClientRect()
  const digitacao = campo.getBoundingClientRect()
  const caixa = painel.getBoundingClientRect()

  return {
    escala,
    /** balão da primeira mensagem, dentro do iPhone */
    pedido: {
      x: (pedido.left + pedido.width / 2 - origem.left) / escala,
      y: (pedido.top + pedido.height / 2 - origem.top) / escala,
      largura: pedido.width / escala,
      altura: pedido.height / escala,
      raio: 18 / escala,
    },
    /** de onde os documentos saem, no meio da conversa */
    documentos: {
      x: (pedido.left + pedido.width / 2 - origem.left) / escala,
      y: (visivel.top + Math.min(visivel.height / 2, 190) - origem.top) / escala,
    },
    /** campo de digitar do iPhone, onde o ciclo recomeça */
    campo: {
      x: (digitacao.left - origem.left) / escala + 40,
      y: (digitacao.top + digitacao.height / 2 - origem.top) / escala,
    },
    painel: {
      x: origem.left - caixa.left,
      y: origem.top - caixa.top,
      diagonal: Math.hypot(painel.clientWidth, painel.clientHeight),
    },
    conversa: {
      alturas: mensagem.map((m) => m.offsetHeight),
      topos: mensagem.map((m) => m.offsetTop),
      /** no celular o iPhone aparece cortado: só conta a parte visível */
      alturaVisivel: Math.min(areaConversa.clientHeight, Math.max(120, raiz.getBoundingClientRect().bottom - visivel.top - 6)),
    },
  }
}

export type Medidas = ReturnType<typeof medir>
