const site = 'https://www.caixa.gov.br'
const habitacao = `${site}/voce/habitacao`

/** Páginas da CAIXA de onde vieram as regras citadas no site. */
export const caixa = {
  compra: `${habitacao}/financiamento-de-imoveis/Paginas/default.aspx`,
  construcao: `${habitacao}/construcao/Paginas/default.aspx`,
  minhaCasa: `${habitacao}/minha-casa-minha-vida/urbana/Paginas/default.aspx`,
  leilao: `${habitacao}/imoveis-venda/Paginas/default.aspx`,
  garantia: `${site}/voce/credito-financiamento/emprestimo/emprestimo-com-garantia-de-imovel/Paginas/default.aspx`,
  /** Manual do FGTS para moradia própria, versão de 02/12/2025. */
  fgts: `${site}/Downloads/fgts-moradia/MANUAL_DA_MORADIA_PROPRIA_02_12_2025_V_035.pdf`,
}

const programa = 'https://www.gov.br/cidades/pt-br/acesso-a-informacao/acoes-e-programas/habitacao/programa-minha-casa-minha-vida'

/** Página do Ministério das Cidades com renda, valor do imóvel, desconto e quem pode participar do Minha Casa, Minha Vida. */
export const ministerio = { minhaCasa: `${programa}/mcmv-fgts` }

/** Quando essas regras foram conferidas. Ao conferir de novo, atualizar aqui. */
export const conferidoEm = 'dezembro de 2026'
