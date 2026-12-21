import type { ComponentType } from 'react'
import { Cartao } from '../desenhos/Cartao'
import { Casa } from '../desenhos/Casa'
import { Holerite } from '../desenhos/Holerite'
import { Plano } from '../desenhos/Plano'
import { Seguro } from '../desenhos/Seguro'
import { guias } from './guias'

export type Servico = {
  aba: string
  titulo: string
  texto: string
  separe: string[]
  mensagem: string
  /** Páginas de dados/guias.ts que explicam esse serviço. */
  paginas?: string[]
  Desenho: ComponentType
}

export const servicos: Servico[] = [
  {
    aba: 'Financiamento',
    titulo: 'Financiamento habitacional',
    texto: 'Para comprar pronto, novo ou usado, e para construir no seu terreno.',
    separe: ['RG e CPF', 'Comprovante de renda', 'Comprovante de endereço', 'Documentos do imóvel'],
    mensagem: 'Quero saber sobre financiamento habitacional.',
    paginas: guias.map(({ slug }) => slug),
    Desenho: Casa,
  },
  {
    aba: 'Consórcio',
    titulo: 'Consórcio de imóveis e de veículos',
    texto: 'Sem juros, com taxa de administração. Para quem pode se planejar.',
    separe: ['RG e CPF', 'Comprovante de renda', 'Valor da carta que você procura'],
    mensagem: 'Quero saber sobre consórcio.',
    Desenho: Plano,
  },
  {
    aba: 'Seguros',
    titulo: 'Seguro residencial e seguro de vida',
    texto: 'Proteção para a casa e para as pessoas que moram nela.',
    separe: ['RG e CPF', 'Endereço do imóvel', 'Quem você quer proteger'],
    mensagem: 'Quero saber sobre seguros.',
    Desenho: Seguro,
  },
  {
    aba: 'Consignado',
    titulo: 'Crédito consignado',
    texto: 'A parcela é descontada direto do salário ou do benefício.',
    separe: ['RG e CPF', 'Comprovante de endereço', 'Contracheque ou extrato do benefício'],
    mensagem: 'Quero saber sobre crédito consignado.',
    Desenho: Holerite,
  },
  {
    aba: 'Conta e cartão',
    titulo: 'Conta e cartão de crédito',
    texto: 'Abertura de conta e pedido de cartão com alguém do seu lado.',
    separe: ['RG e CPF', 'Comprovante de endereço', 'Comprovante de renda'],
    mensagem: 'Quero abrir uma conta ou pedir um cartão.',
    Desenho: Cartao,
  },
]

/** Serviço que não tem aba própria na página inicial. */
export const documental: Pick<Servico, 'titulo' | 'texto' | 'paginas'> = {
  titulo: 'Assistência documental para imóveis',
  texto: 'Certidões, matrícula, escritura e registro do imóvel em cartório e prefeitura.',
  paginas: ['documentacao-imovel-balneario-picarras'],
}
