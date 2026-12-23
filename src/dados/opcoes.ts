import type { ComponentType } from 'react'
import { Casa } from '../desenhos/Casa'
import { Chave } from '../desenhos/Chave'
import { Leilao } from '../desenhos/Leilao'
import { Obra } from '../desenhos/Obra'
import { Plano } from '../desenhos/Plano'
import { Reforma } from '../desenhos/Reforma'
import { Terreno } from '../desenhos/Terreno'
import { TerrenoComObra } from '../desenhos/TerrenoComObra'

export type Opcao = {
  nome: string
  frase: string
  resposta: string
  /** Mensagem que já vai escrita no WhatsApp no botão "Falar sobre isso". */
  mensagem: string
  /** Página que explica essa opção (dados/guias.ts). */
  pagina?: { slug: string; texto: string }
  Desenho: ComponentType
  /** Cor da seção inteira quando este cartão está no centro. */
  fundo: string
  /** Cor do texto em itálico sobre esse fundo. */
  destaque: string
}

const construir = { slug: 'financiamento-construcao-balneario-picarras', texto: 'Como funciona para construir' }

/** Cartões do carrossel "O que você quer fazer?". */
export const opcoes: Opcao[] = [
  {
    nome: 'Imóvel pronto',
    frase: 'Quero comprar um imóvel pronto.',
    resposta: 'Casa ou apartamento, novo ou usado. Começamos pela simulação.',
    mensagem: 'Quero comprar um imóvel pronto.',
    pagina: { slug: 'financiamento-imovel-balneario-picarras', texto: 'Como funciona o financiamento' },
    Desenho: Casa,
    fundo: 'var(--gelo)',
    destaque: '#8F5A08',
  },
  {
    nome: 'Minha Casa, Minha Vida',
    frase: 'Quero comprar meu primeiro imóvel.',
    resposta: 'Para renda familiar de até R$ 13 mil e imóvel de até R$ 600 mil, conforme a faixa. Mande uma mensagem e veja em qual você entra.',
    mensagem: 'Quero comprar meu primeiro imóvel pelo Minha Casa, Minha Vida.',
    pagina: { slug: 'minha-casa-minha-vida', texto: 'Ver as faixas e as regras' },
    Desenho: Chave,
    fundo: '#F8E9CB',
    destaque: '#8F5A08',
  },
  {
    nome: 'Já tenho o terreno',
    frase: 'Já tenho o terreno. E agora?',
    resposta: 'A CAIXA financia até 80% da construção da casa própria, com prazo de até 35 anos. O dinheiro é liberado conforme a obra avança.',
    mensagem: 'Já tenho o terreno e quero construir.',
    pagina: construir,
    Desenho: Obra,
    fundo: '#F2D9A6',
    destaque: '#774800',
  },
  {
    nome: 'Terreno e obra',
    frase: 'Quero comprar o terreno e construir.',
    resposta: 'Dá para financiar os dois juntos: o terreno e a construção da sua casa.',
    mensagem: 'Quero comprar o terreno e construir.',
    pagina: construir,
    Desenho: TerrenoComObra,
    fundo: 'var(--marca-suave)',
    destaque: '#7D4E06',
  },
  {
    nome: 'Só o terreno',
    frase: 'Quero comprar só o terreno.',
    resposta: 'O lote também pode ser financiado, para você construir depois.',
    mensagem: 'Quero comprar só o terreno.',
    Desenho: Terreno,
    fundo: '#F8E9CB',
    destaque: '#8F5A08',
  },
  {
    nome: 'Reforma',
    frase: 'Quero reformar e ampliar minha casa.',
    // Texto aprovado pela Livia: a CAIXA diz que o correspondente auxilia, quem contrata é o cliente. Não prometer mais que isso.
    resposta: 'Explicamos o Reforma Casa Brasil e as outras opções, e ajudamos você a começar.',
    mensagem: 'Quero reformar e ampliar minha casa.',
    Desenho: Reforma,
    fundo: 'var(--gelo)',
    destaque: '#8F5A08',
  },
  {
    nome: 'Leilão',
    frase: 'Quero comprar um imóvel de leilão.',
    resposta: 'Aprove o seu crédito antes do lance. Dessa parte, cuidamos com você.',
    mensagem: 'Quero comprar um imóvel de leilão.',
    pagina: { slug: 'imovel-de-leilao-caixa', texto: 'Como funciona no leilão' },
    Desenho: Leilao,
    fundo: '#E6B867',
    destaque: '#5C3700',
  },
  {
    nome: 'Garantia do imóvel',
    frase: 'Quero um empréstimo com a garantia do meu imóvel.',
    resposta: 'O dinheiro é para usar como quiser, e o seu imóvel entra como garantia.',
    mensagem: 'Quero um empréstimo com a garantia do meu imóvel.',
    pagina: { slug: 'emprestimo-com-garantia-de-imovel', texto: 'Como funciona a garantia' },
    Desenho: Plano,
    fundo: 'var(--marca-suave)',
    destaque: '#7D4E06',
  },
]
