import type { ComponentType } from 'react'
import { Cartao } from '../desenhos/Cartao'
import { Cartorio } from '../desenhos/Cartorio'
import { Chave } from '../desenhos/Chave'
import { Obra } from '../desenhos/Obra'
import { Plano } from '../desenhos/Plano'
import { Seguro } from '../desenhos/Seguro'

export type Perfil = {
  nome: string
  frase: string
  resposta: string
  /** Mensagem que vai para o WhatsApp no botão "Falar sobre isso". */
  mensagem: string
  Desenho: ComponentType
  /** Cor da seção inteira quando este cartão está no centro. */
  fundo: string
  /** Cor do texto em itálico sobre esse fundo. */
  destaque: string
  escuro?: boolean
}

/** Cartões do carrossel "Para quem é este atendimento". */
export const perfis: Perfil[] = [
  {
    nome: 'Primeira casa',
    frase: 'Não sei nem por onde começar.',
    resposta: 'A gente começa por uma conversa, explica as opções e faz a simulação com você.',
    mensagem: 'Quero comprar minha primeira casa.',
    Desenho: Chave,
    fundo: 'var(--gelo)',
    destaque: '#8F5A08',
  },
  {
    nome: 'Vai construir',
    frase: 'Já tenho o terreno. E agora?',
    resposta: 'Organizamos os documentos da obra para pedir o financiamento da construção.',
    mensagem: 'Quero construir no meu terreno.',
    Desenho: Obra,
    fundo: '#F2D9A6',
    destaque: '#774800',
  },
  {
    nome: 'Sem tempo',
    frase: 'Não posso passar o dia no cartório.',
    resposta: 'Como assistente documental, cuidamos de certidões, matrícula e registro por você.',
    mensagem: 'Preciso de ajuda com cartório e documentos.',
    Desenho: Cartorio,
    fundo: 'var(--marca-suave)',
    destaque: '#7D4E06',
  },
  {
    nome: 'Sem pressa',
    frase: 'Quero um imóvel, mas não para agora.',
    resposta: 'No consórcio você se planeja sem juros, com taxa de administração.',
    mensagem: 'Quero saber sobre consórcio.',
    Desenho: Plano,
    fundo: '#F8E9CB',
    destaque: '#8F5A08',
  },
  {
    nome: 'Já tem casa',
    frase: 'E se acontecer alguma coisa?',
    resposta: 'Seguro residencial para a casa e seguro de vida para quem mora nela.',
    mensagem: 'Quero saber sobre seguros.',
    Desenho: Seguro,
    fundo: 'var(--marca)',
    destaque: 'var(--ouro-claro)',
    escuro: true,
  },
  {
    nome: 'Dia a dia',
    frase: 'Preciso resolver a conta e o cartão.',
    resposta: 'Abertura de conta, cartão e crédito consignado, no mesmo atendimento.',
    mensagem: 'Quero saber sobre conta, cartão ou consignado.',
    Desenho: Cartao,
    fundo: '#E6B867',
    destaque: '#5C3700',
  },
]
