/** Dados da empresa. */
export const empresa = {
  nome: 'Bélier',
  /** Frase do logo. O desenho dela fica em componentes/frase.ts. */
  assinatura: 'Correspondente Bancário',
  ramo: 'Correspondente CAIXA e assistente documental',
  descricao:
    'Correspondente CAIXA e assistente documental em Curitiba e Balneário Piçarras. Você escolhe a casa, a papelada é com a gente.',
  site: 'https://jeanpatricksm.github.io/belier/',
}

export const linksMenu = [
  { href: '#como', texto: 'Como funciona' },
  { href: '#servicos', texto: 'Serviços' },
  { href: '#duvidas', texto: 'Dúvidas' },
  { href: '#unidades', texto: 'Contato' },
]

export type Unidade = {
  cidade: string
  estado: string
  uf: string
  telefone: string
  /** Número completo, só dígitos, com 55 e DDD. */
  whatsapp: string
  /** Endereço que aparece no rodapé, para quem atende presencialmente. */
  endereco?: string
}

export const unidades: [Unidade, ...Unidade[]] = [
  {
    cidade: 'Balneário Piçarras',
    estado: 'Santa Catarina',
    uf: 'SC',
    telefone: '(47) 99220-5244',
    whatsapp: '5547992205244',
    endereco: 'Rua São Francisco, 11 - Centro',
  },
  { cidade: 'Curitiba', estado: 'Paraná', uf: 'PR', telefone: '(41) 9719-1103', whatsapp: '554197191103' },
]

/** Link do WhatsApp, com a mensagem já escrita. Sem unidade, a pessoa escolhe na hora (componentes/EscolhaUnidade.tsx). */
export function linkWhatsApp(mensagem?: string, unidade: Unidade = unidades[0]) {
  const texto = mensagem ? `?text=${encodeURIComponent(`Olá! Vim pelo site. ${mensagem}`)}` : ''
  return `https://wa.me/${unidade.whatsapp}${texto}`
}
