import type { ComponentType } from 'react'
import { Cartao } from '../desenhos/Cartao'
import { Plano } from '../desenhos/Plano'
import { Seguro } from '../desenhos/Seguro'
import { tituloDe } from './empresa'

type Item = { nome: string; texto: string; botao: string; mensagem: string; Desenho: ComponentType; fundo: string }

/** Página "Outros serviços", belier.com.br/{slug}/. */
export const outros = {
  slug: 'outros-servicos',
  link: 'Outros serviços',
  titulo: tituloDe('Consórcio, seguros, conta e cartão'),
  resumo:
    'Consórcio de imóveis e de veículos, seguro residencial e de vida, conta e cartão da CAIXA. Fale com a Bélier, em Piçarras, Curitiba e todo o Brasil.',
  chamada: 'Outros serviços,',
  destaque: 'no mesmo atendimento.',
  abertura: 'Consórcio, seguros, conta e cartão, com a mesma equipe. Atendimento pelo WhatsApp, para o Brasil todo.',
  itens: [
    {
      nome: 'Consórcio',
      texto: 'De imóveis e de veículos. Sem juros, com taxa de administração. Para quem pode se planejar.',
      botao: 'Falar sobre consórcio',
      mensagem: 'Quero saber sobre consórcio.',
      Desenho: Plano,
      fundo: 'var(--gelo)',
    },
    {
      nome: 'Seguros',
      texto: 'Residencial, para a casa, e de vida, para as pessoas que moram nela.',
      botao: 'Falar sobre seguros',
      mensagem: 'Quero saber sobre seguros.',
      Desenho: Seguro,
      fundo: '#F8E9CB',
    },
    {
      nome: 'Conta e cartão',
      texto: 'Abertura de conta e pedido de cartão, com alguém do seu lado.',
      botao: 'Falar sobre conta e cartão',
      mensagem: 'Quero abrir uma conta ou pedir um cartão.',
      Desenho: Cartao,
      fundo: 'var(--marca-suave)',
    },
  ] satisfies Item[],
}
