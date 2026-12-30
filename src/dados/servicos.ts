type ItemMenu = {
  nome: string
  /** Resto do nome, que não cabe no celular. */
  complemento?: string
  resumo: string
  slug?: string
}

/** Os quatro serviços do menu. Sem `slug`, é a página inicial. */
export const itensMenu: ItemMenu[] = [
  { nome: 'Financiamento', resumo: 'imóvel, terreno e obra' },
  { nome: 'Consignado', resumo: 'funcionário público e CLT', slug: 'emprestimo-consignado' },
  { nome: 'Documentação', resumo: 'registro e certidões', slug: 'documentacao-e-registro' },
  { nome: 'Outros', complemento: 'serviços', resumo: 'consórcio, seguros, conta', slug: 'outros-servicos' },
]

export type Servico = {
  titulo: string
  texto: string
  /** Páginas que explicam esse serviço (dados/paginas.ts). */
  paginas: string[]
}

/** Tudo o que a Bélier faz, na página "Quem é a Bélier" e na ficha que o Google lê. */
export const servicos: Servico[] = [
  {
    titulo: 'Financiamento habitacional',
    texto: 'Para comprar imóvel pronto ou terreno e para construir.',
    paginas: [
      'financiamento-imovel-balneario-picarras',
      'minha-casa-minha-vida',
      'financiamento-construcao-balneario-picarras',
      'fgts-na-compra-do-imovel',
    ],
  },
  {
    titulo: 'Crédito para imóvel de leilão',
    texto: 'A aprovação do crédito, antes do lance.',
    paginas: ['imovel-de-leilao-caixa'],
  },
  {
    titulo: 'Documentação e registro',
    texto: 'Certidões, registros e outros documentos, em cartório e prefeitura.',
    paginas: ['documentacao-e-registro'],
  },
  {
    titulo: 'Empréstimo consignado',
    texto: 'Para funcionário público e CLT, com a parcela descontada direto do salário.',
    paginas: ['emprestimo-consignado'],
  },
  {
    titulo: 'Empréstimo com garantia de imóvel',
    texto: 'O dinheiro é para usar como quiser, e o imóvel entra como garantia.',
    paginas: ['emprestimo-com-garantia-de-imovel'],
  },
  {
    titulo: 'Consórcio, seguros, conta e cartão',
    texto: 'No mesmo atendimento, com a mesma equipe.',
    paginas: ['outros-servicos'],
  },
]
