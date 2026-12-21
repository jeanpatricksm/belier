/** Dados da empresa. */
export const empresa = {
  nome: 'Bélier',
  /** Outros jeitos de escrever o nome, para o Google e as IAs reconhecerem a empresa. */
  outrosNomes: ['Bélier Correspondente CAIXA', 'Belier'],
  /** Frase do logo. O desenho dela fica em componentes/frase.ts. */
  assinatura: 'Correspondente Bancário',
  descricao:
    'A Bélier é correspondente CAIXA e assistente documental em Curitiba e Balneário Piçarras. Você escolhe a casa, a papelada é com a gente.',
  /** Título e resumo que aparecem no resultado do Google. */
  titulo: 'Bélier Correspondente CAIXA | Balneário Piçarras e Curitiba',
  resumo:
    'Financiamento habitacional, consórcio, seguros e documentação do imóvel em Balneário Piçarras (SC) e Curitiba (PR). Fale com a Bélier no WhatsApp.',
  site: 'https://belier.com.br/',
  instagram: 'belierassessoria',
}

/** Horário das unidades, igual ao do Perfil da Empresa no Google. Os `turnos` vão para a ficha que o Google lê. */
export const horario = {
  texto: 'Segunda a sexta, das 9h às 12h e das 13h às 18h',
  turnos: [
    { opens: '09:00', closes: '12:00' },
    { opens: '13:00', closes: '18:00' },
  ],
}

/** Cidades vizinhas atendidas por Balneário Piçarras, as mesmas do Perfil da Empresa no Google. */
export const regiao = ['Penha', 'Barra Velha', 'Navegantes', 'Itajaí', 'Balneário Camboriú', 'Itapema']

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
  cep?: string
  /** Perfil da unidade no Google Maps. */
  mapa?: string
  posicao?: { latitude: number; longitude: number }
}

export const unidades: [Unidade, ...Unidade[]] = [
  {
    cidade: 'Balneário Piçarras',
    estado: 'Santa Catarina',
    uf: 'SC',
    telefone: '(47) 99220-5244',
    whatsapp: '5547992205244',
    endereco: 'Rua São Francisco, 11 - Centro',
    cep: '88380-000',
    mapa: 'https://www.google.com/maps?cid=13009558195778634059',
    posicao: { latitude: -26.76004, longitude: -48.67478 },
  },
  { cidade: 'Curitiba', estado: 'Paraná', uf: 'PR', telefone: '(41) 99719-1103', whatsapp: '5541997191103' },
]

/** Canais da CAIXA que o site de um correspondente precisa mostrar (Resolução CMN 4.935/2021, art. 14, III). */
export const canaisCaixa = [
  { nome: 'SAC', telefone: '0800 726 0101' },
  { nome: 'Ouvidoria', telefone: '0800 725 7474' },
]

/** Link do WhatsApp, com a mensagem já escrita. Sem unidade, a pessoa escolhe na hora (componentes/EscolhaUnidade.tsx). */
export function linkWhatsApp(mensagem?: string, unidade: Unidade = unidades[0]) {
  const texto = mensagem ? `?text=${encodeURIComponent(`Olá! Vim pelo site. ${mensagem}`)}` : ''
  return `https://wa.me/${unidade.whatsapp}${texto}`
}
