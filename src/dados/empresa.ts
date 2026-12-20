/** Dados da empresa. */
export const empresa = {
  nome: 'Bélier',
  /** Frase do logo. O desenho dela fica em componentes/frase.ts. */
  assinatura: 'Assessoria financeira',
  ramo: 'Correspondente CAIXA e despachante imobiliário',
  descricao:
    'Correspondente CAIXA e despachante imobiliário em Curitiba, Piçarras e Itumbiara. Você escolhe a casa, a papelada é com a gente.',
  site: 'https://jeanpatricksm.github.io/CREDSAN/',
}

export type Unidade = {
  cidade: string
  estado: string
  telefone: string
  /** Número completo, só dígitos, com 55 e DDD. */
  whatsapp: string
}

export const unidades: [Unidade, ...Unidade[]] = [
  { cidade: 'Curitiba', estado: 'Paraná', telefone: '(41) 99694-2025', whatsapp: '5541996942025' },
  { cidade: 'Piçarras', estado: 'Santa Catarina', telefone: '(47) 99220-5244', whatsapp: '5547992205244' },
  { cidade: 'Itumbiara', estado: 'Goiás', telefone: '(64) 98107-9581', whatsapp: '5564981079581' },
]

/** Link do WhatsApp, com a mensagem já escrita. Sem unidade, abre na primeira da lista. */
export function linkWhatsApp(mensagem?: string, unidade: Unidade = unidades[0]) {
  const texto = mensagem ? `?text=${encodeURIComponent(`Olá! Vim pelo site. ${mensagem}`)}` : ''
  return `https://wa.me/${unidade.whatsapp}${texto}`
}
