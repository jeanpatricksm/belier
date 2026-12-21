import { regiao, unidades, type Unidade } from './empresa'

export type Duvida = {
  pergunta: string
  resposta: string
  /** Página da CAIXA de onde veio a regra. Conferir de tempos em tempos e atualizar a data em `conferidoEm`. */
  fonte?: string
}

/** Quando as regras com `fonte` foram conferidas no site da CAIXA. */
export const conferidoEm = 'dezembro de 2026'

const [picarras, curitiba] = unidades
/** Telefone que não quebra em duas linhas. */
const numero = ({ telefone }: Unidade) => telefone.replace(' ', '\u00a0')

const lista = new Intl.ListFormat('pt-BR')

const caixa = 'https://www.caixa.gov.br/voce/habitacao'

export const duvidas: Duvida[] = [
  {
    pergunta: 'O que faz um correspondente CAIXA?',
    resposta:
      'É uma empresa contratada pela CAIXA para atender em nome dela. A Bélier faz a simulação com você, confere os documentos e envia o processo.',
  },
  {
    pergunta: 'Vocês são a CAIXA?',
    resposta:
      'Não. Somos uma empresa contratada por ela para atender você e encaminhar o processo. A decisão é sempre da CAIXA.',
  },
  {
    pergunta: 'Onde a Bélier atende?',
    resposta:
      `Em Balneário Piçarras (SC), na ${picarras.endereco}, e pelo WhatsApp ${numero(picarras)}. De lá, atendemos também ${lista.format(regiao)}. Em Curitiba (PR), pelo WhatsApp ${numero(curitiba)}.`,
  },
  {
    pergunta: 'O atendimento tem custo?',
    resposta: 'Não, o atendimento é gratuito. Tarifas do banco e custos de cartório, quando existem, são pagos direto a eles.',
  },
  {
    pergunta: 'Preciso ter todos os documentos para conversar?',
    resposta: 'Não. Na primeira conversa entendemos o seu caso e passamos a lista do que será necessário.',
  },
  {
    pergunta: 'Quanto da minha renda pode ir para a parcela?',
    resposta:
      'Na CAIXA, a parcela do financiamento pode ser de até 30% da renda bruta da família. Na simulação você vê o valor para o seu caso.',
    fonte: `${caixa}/financiamento-de-imoveis/Paginas/default.aspx`,
  },
  {
    pergunta: 'Posso usar o FGTS para comprar o imóvel?',
    resposta:
      'Sim, como parte do pagamento, quando você e o imóvel se enquadram nas regras do FGTS. Conferimos isso com você antes de enviar o processo.',
    fonte: `${caixa}/financiamento-de-imoveis/Paginas/default.aspx`,
  },
  {
    pergunta: 'Dá para financiar a construção no meu terreno?',
    resposta:
      'Sim. A CAIXA financia até 80% da construção da casa própria, com prazo de até 35 anos. O dinheiro é liberado conforme a obra avança.',
    fonte: `${caixa}/construcao/Paginas/default.aspx`,
  },
  {
    pergunta: 'A aprovação é garantida?',
    resposta:
      'Não, e desconfie de quem prometer isso. A CAIXA analisa o crédito e o imóvel. O nosso papel é enviar um processo completo e correto.',
  },
  {
    pergunta: 'O que faz um assistente documental?',
    resposta: 'Cuida da parte de cartório e prefeitura: certidões, matrícula, escritura e registro do imóvel.',
  },
]
