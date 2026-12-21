import type { ComponentType } from 'react'
import { CartaoEscolha } from '../secoes/Passos/CartaoEscolha'
import { CartaoAnalise, CartaoChave, CartaoPasta } from '../secoes/Passos/cartoes'

export type Passo = {
  titulo: string
  destaque: string
  texto: string
  itens: string[]
  Ilustracao: ComponentType
}

export const passos: Passo[] = [
  {
    titulo: 'Você conta',
    destaque: 'o que quer fazer.',
    texto: 'Pelo WhatsApp ou em nossa unidade em Balneário Piçarras. Entendemos o seu caso e mostramos as opções que servem para ele.',
    itens: ['Simulação sem compromisso', 'Comprar pronto ou construir', 'Atendimento com uma pessoa, do início ao fim'],
    Ilustracao: CartaoEscolha,
  },
  {
    titulo: 'Nós montamos',
    destaque: 'a papelada.',
    texto: 'Você recebe a lista do que precisa. Conferimos cada documento e buscamos o que depende de cartório.',
    itens: ['Uma lista só, feita para o seu caso', 'Conferência antes de enviar', 'Certidões e matrícula com a gente'],
    Ilustracao: CartaoPasta,
  },
  {
    titulo: 'A CAIXA analisa,',
    destaque: 'você acompanha.',
    texto: 'O banco analisa o crédito e o imóvel. Respondemos às exigências e avisamos você a cada retorno.',
    itens: ['Aviso a cada passo', 'Exigências respondidas por nós', 'A decisão é sempre da CAIXA'],
    Ilustracao: CartaoAnalise,
  },
  {
    titulo: 'Assinou,',
    destaque: 'é só entrar.',
    texto: 'Com o contrato assinado, levamos ao registro no cartório e acompanhamos até a conclusão.',
    itens: ['Contrato explicado antes de assinar', 'Registro encaminhado por nós'],
    Ilustracao: CartaoChave,
  },
]
