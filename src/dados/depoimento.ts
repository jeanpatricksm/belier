export const depoimento = {
  texto: 'Serviço e atendimento impecáveis.',
  destaque: 'Me ajudaram a conquistar meu sonho!',
  autor: 'Julia Loethi, cliente',
}

export type Avaliacao = { texto: string; autor: string; assunto: string }

/** Trechos de avaliações públicas do Perfil da Empresa no Google, com as palavras de cada cliente. */
export const avaliacoes: Avaliacao[] = [
  {
    texto: 'Não moro em Piçarras e por esse motivo as coisas ficavam mais complicadas. Mas com o atendimento, atenção e confiança consegui comprar meu apartamento nesta cidade.',
    autor: 'Jerusa',
    assunto: 'comprou um apartamento',
  },
  {
    texto: 'Excelente atendimento e experiência! Consegui financiar a construção da minha casa…',
    autor: 'Bruno',
    assunto: 'financiou a construção',
  },
  {
    texto: 'Gentil, rápido, atencioso. Sem enrolação. Resolveu rapidinho meu consignado.',
    autor: 'Sirlene',
    assunto: 'fez um consignado',
  },
]
