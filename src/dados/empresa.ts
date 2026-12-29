/** Dados da empresa. */
export const empresa = {
  nome: 'Bélier',
  /** Outros jeitos de escrever o nome, para o Google e as IAs reconhecerem a empresa. */
  outrosNomes: ['Bélier Correspondente CAIXA', 'Belier'],
  descricao:
    'Correspondente CAIXA em Balneário Piçarras e Curitiba, para todo o Brasil. Da simulação ao registro, a papelada é com a gente.',
  /** Título e resumo que aparecem no resultado do Google. */
  titulo: 'Bélier Correspondente CAIXA | Balneário Piçarras, Curitiba e Brasil',
  resumo:
    'Financiamento de imóvel, consignado, documentação e registro em Balneário Piçarras, Curitiba e todo o Brasil. Simulação gratuita com a Bélier, pelo WhatsApp.',
  site: 'https://belier.com.br/',
  instagram: 'belierassessoria',
  email: 'contato@belier.com.br',
}

/** Título das páginas de serviço, na aba e no Google: o final é igual em todas. */
export const tituloDe = (servico: string) => `${servico} | ${empresa.nome}: Piçarras, Curitiba e Brasil`

/** Horário das duas cidades, que precisa ser igual ao do Perfil da Empresa no Google. Os `turnos` vão para a ficha que o Google lê. */
export const horario = {
  texto: 'Segunda a sexta, das 9h às 18h',
  turnos: [{ opens: '09:00', closes: '18:00' }],
}

/** Cidades vizinhas atendidas por Balneário Piçarras, as mesmas do Perfil da Empresa no Google. */
export const regiao = ['Penha', 'Barra Velha', 'Navegantes', 'Itajaí', 'Balneário Camboriú', 'Itapema']

export const linksMenu = [
  { href: '#como', texto: 'Como funciona' },
  { href: '#quem', texto: 'Quem é a Bélier' },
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

/** Telefone que não quebra em duas linhas. */
export const numero = ({ telefone }: Unidade) => telefone.replace(' ', '\u00a0')

/** Canais da CAIXA que o site de um correspondente precisa mostrar (Resolução CMN 4.935/2021, art. 14, III). */
export const canaisCaixa = [
  { nome: 'SAC', telefone: '0800 726 0101' },
  { nome: 'Ouvidoria', telefone: '0800 725 7474' },
]

/** Começo de toda mensagem pronta. */
export const saudacao = 'Olá! Vim pelo site.'

/** Link do WhatsApp, com a mensagem já escrita. Sem unidade, a pessoa escolhe na hora (componentes/EscolhaUnidade.tsx). */
export function linkWhatsApp(mensagem?: string, unidade: Unidade = unidades[0]) {
  const texto = mensagem ? `?text=${encodeURIComponent(`${saudacao} ${mensagem}`)}` : ''
  return `https://wa.me/${unidade.whatsapp}${texto}`
}
