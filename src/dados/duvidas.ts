import { caixa } from './fontes'

export type Duvida = {
  pergunta: string
  resposta: string
  /** Página da CAIXA de onde veio a regra (dados/fontes.ts). */
  fonte?: string
  /** Página do site que explica melhor. */
  pagina?: { slug: string; texto: string }
}

/** Dúvidas da página inicial. As de cada página de assunto ficam em dados/guias.ts. */
export const duvidas: Duvida[] = [
  {
    pergunta: 'O que faz um correspondente CAIXA?',
    resposta:
      'É uma empresa contratada pela CAIXA para atender em nome dela. A Bélier faz a simulação com você, confere os documentos e envia o processo.',
  },
  {
    pergunta: 'Vocês são a CAIXA?',
    resposta: 'Não. Somos uma empresa contratada por ela para atender você e encaminhar o processo. A decisão é sempre da CAIXA.',
  },
  {
    pergunta: 'Preciso ter todos os documentos para conversar?',
    resposta: 'Não. Começamos pela simulação. Depois, passamos a lista do que será necessário.',
  },
  {
    pergunta: 'Quanto da minha renda pode ir para a parcela?',
    resposta:
      'Na CAIXA, a parcela do financiamento pode ser de até 30% da renda bruta da família. Na simulação você vê o valor para o seu caso.',
    fonte: caixa.compra,
  },
  {
    pergunta: 'Posso usar o FGTS para comprar o imóvel?',
    resposta:
      'Sim, na compra, para diminuir a dívida ou para pagar parte das parcelas. Em geral, você precisa somar 3 anos de trabalho com FGTS e não ter outro financiamento pelo SFH (Sistema Financeiro de Habitação) nem imóvel residencial na região onde mora ou trabalha.',
    pagina: { slug: 'fgts-na-compra-do-imovel', texto: 'Ver as regras do FGTS' },
  },
  {
    pergunta: 'A aprovação é garantida?',
    resposta:
      'Não, e desconfie de quem prometer isso. A CAIXA analisa o crédito e o imóvel. O nosso papel é enviar um processo completo e correto.',
  },
  {
    pergunta: 'Vocês cuidam do registro e das certidões?',
    resposta: 'Sim. Cuidamos da parte de cartório e prefeitura: certidões, matrícula e registro do imóvel.',
  },
]
