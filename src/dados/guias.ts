import type { Duvida } from './duvidas'
import { regiao, unidades } from './empresa'
import { caixa } from './fontes'

/** Página própria sobre um assunto que as pessoas pesquisam no Google. */
export type Guia = {
  /** Endereço da página: belier.com.br/{slug}/ */
  slug: string
  /** Texto curto dos links que levam para ela. */
  link: string
  /** Título e resumo que aparecem no resultado do Google. */
  titulo: string
  resumo: string
  /** Título grande da página; o destaque vai em dourado. */
  chamada: string
  destaque: string
  abertura: string
  botao: string
  /** Mensagem que já vai escrita no WhatsApp. */
  mensagem: string
  fatos: { nome: string; texto: string }[]
  fonte?: string
  passos: { nome: string; texto: string }[]
  separe: string[]
  duvidas: Duvida[]
}

const [picarras] = unidades
const cidades = new Intl.ListFormat('pt-BR').format([picarras.cidade, ...regiao])

export const guias: Guia[] = [
  {
    slug: 'financiamento-imovel-balneario-picarras',
    link: 'Financiar um imóvel',
    titulo: 'Financiamento de imóvel em Balneário Piçarras | Bélier',
    resumo:
      'Compre casa ou apartamento pela CAIXA em Balneário Piçarras e região. Simulação gratuita, documentos, FGTS e cada passo até a chave.',
    chamada: 'Financiamento de imóvel',
    destaque: 'em Balneário Piçarras.',
    abertura: `A Bélier é correspondente CAIXA na ${picarras.endereco}. Fazemos a simulação com você, conferimos os documentos e enviamos o processo. A decisão é sempre da CAIXA.`,
    botao: 'Fazer uma simulação',
    mensagem: 'Quero comprar um imóvel e gostaria de fazer uma simulação.',
    fatos: [
      { nome: 'Até 35 anos', texto: 'para pagar, em casa ou apartamento, novo ou usado.' },
      { nome: 'Até 30%', texto: 'da renda bruta da família pode ir para a parcela.' },
      { nome: 'FGTS', texto: 'pode entrar como parte do pagamento, dentro das regras.' },
    ],
    fonte: caixa.compra,
    passos: [
      { nome: 'Simulação', texto: 'Você conta a sua renda e o imóvel que procura. Mostramos parcela, prazo e entrada.' },
      { nome: 'Documentos', texto: 'Você recebe a lista do seu caso, e conferimos tudo antes de enviar.' },
      { nome: 'Análise do crédito', texto: 'A CAIXA analisa a sua renda e vê se o FGTS pode ser usado.' },
      { nome: 'Avaliação do imóvel', texto: 'A CAIXA vai até o imóvel ver o valor de venda e as condições de uso.' },
      { nome: 'Assinatura', texto: 'Compradores e vendedores assinam o contrato no dia marcado pela CAIXA.' },
      { nome: 'Registro', texto: 'O contrato vai para o registro no cartório, e acompanhamos até a conclusão.' },
    ],
    separe: ['RG e CPF', 'Comprovante de renda', 'Comprovante de endereço', 'Documentos do imóvel, se já escolheu'],
    duvidas: [
      {
        pergunta: 'Posso entrar no Minha Casa, Minha Vida?',
        resposta:
          'Famílias com renda bruta de até R$ 13 mil por mês podem se encaixar, para comprar imóvel novo ou usado ou para construir. As condições mudam com a renda e a cidade. Vemos isso na simulação.',
        fonte: caixa.minhaCasa,
      },
      {
        pergunta: 'Quais impostos e taxas existem além da entrada?',
        resposta:
          'Os principais são a avaliação do imóvel, o ITBI, que é o imposto da prefeitura, e o registro no cartório. Os valores mudam conforme o imóvel.',
      },
      {
        pergunta: 'Quais cidades vocês atendem?',
        resposta: `Atendemos ${cidades}. A conversa começa pelo WhatsApp, então você não precisa morar perto.`,
      },
    ],
  },
  {
    slug: 'financiamento-construcao-balneario-picarras',
    link: 'Construir no terreno',
    titulo: 'Financiamento para construir casa em Piçarras | Bélier',
    resumo:
      'Construa no seu terreno com financiamento da CAIXA em Balneário Piçarras e região: até 80% da obra, até 35 anos. Veja os passos e os documentos.',
    chamada: 'Financiamento para construir',
    destaque: 'em Balneário Piçarras.',
    abertura:
      'Já tem o terreno, ou quer comprar o terreno e construir? A Bélier faz a simulação com você e organiza os documentos da obra para enviar à CAIXA.',
    botao: 'Falar sobre a minha obra',
    mensagem: 'Quero construir e gostaria de saber como funciona o financiamento.',
    fatos: [
      { nome: 'Até 80%', texto: 'da construção pode ser financiada.' },
      { nome: 'Até 35 anos', texto: 'para pagar.' },
      { nome: 'Por etapas', texto: 'o dinheiro é liberado conforme a obra avança.' },
    ],
    fonte: caixa.construcao,
    passos: [
      { nome: 'Simulação', texto: 'Você conta o que quer construir e a sua renda. Mostramos as condições.' },
      { nome: 'Projeto', texto: 'Um arquiteto ou engenheiro civil faz o projeto, que precisa ser aprovado pela prefeitura.' },
      { nome: 'Análise', texto: 'A CAIXA analisa o crédito, os documentos e o terreno.' },
      { nome: 'Contrato', texto: 'Com tudo aprovado, você assina o contrato.' },
      { nome: 'Obra', texto: 'A CAIXA faz vistorias e libera o dinheiro a cada etapa pronta.' },
      { nome: 'Conclusão', texto: 'O habite-se e a averbação na matrícula mostram que a obra terminou.' },
    ],
    separe: ['RG e CPF', 'Comprovante de renda', 'Comprovante de endereço', 'Matrícula do terreno', 'Projeto da casa, se já tiver'],
    duvidas: [
      {
        pergunta: 'Posso financiar o terreno junto com a construção?',
        resposta: 'Sim. O financiamento serve para construir no seu terreno ou para comprar o terreno e construir.',
        fonte: caixa.construcao,
      },
      {
        pergunta: 'Posso construir para vender?',
        resposta: 'Não. Essa linha é para pessoa física que vai construir a própria moradia.',
        fonte: caixa.construcao,
      },
      {
        pergunta: 'Posso mudar o projeto durante a obra?',
        resposta: 'Só com aprovação. Toda mudança no projeto precisa ser analisada pela CAIXA antes de ser feita.',
        fonte: caixa.construcao,
      },
    ],
  },
  {
    slug: 'documentacao-imovel-balneario-picarras',
    link: 'Documentação do imóvel',
    titulo: 'Documentação de imóvel em Balneário Piçarras | Bélier',
    resumo:
      'Matrícula, certidões, averbação e registro de imóvel em Balneário Piçarras e região. A Bélier cuida da parte de cartório e prefeitura por você.',
    chamada: 'Documentação de imóvel',
    destaque: 'em Balneário Piçarras.',
    abertura:
      'Comprou, vendeu ou construiu e precisa resolver os papéis? Como assistente documental, a Bélier cuida da parte de cartório e prefeitura por você.',
    botao: 'Falar sobre documentos',
    mensagem: 'Preciso de ajuda com a documentação de um imóvel.',
    fatos: [
      { nome: 'Matrícula', texto: 'É o histórico do imóvel no cartório: quem é o dono e se há alguma dívida ou restrição.' },
      { nome: 'Certidões', texto: 'Mostram se existe pendência do vendedor ou do imóvel antes da compra.' },
      { nome: 'Averbação', texto: 'Anota na matrícula o que mudou, como a construção de uma casa no terreno.' },
      { nome: 'Registro', texto: 'É o que passa o imóvel para o seu nome. Sem ele, a compra não está completa.' },
    ],
    passos: [
      { nome: 'Você conta o caso', texto: 'Compra, venda, construção ou contrato para registrar.' },
      { nome: 'Vemos o que falta', texto: 'Conferimos a matrícula e montamos a lista do que é preciso.' },
      { nome: 'Buscamos os papéis', texto: 'Pedimos as certidões e o que depende do cartório e da prefeitura.' },
      { nome: 'Encaminhamos o registro', texto: 'Acompanhamos até a conclusão e avisamos você a cada passo.' },
    ],
    separe: ['RG e CPF', 'Endereço do imóvel', 'Matrícula ou escritura, se tiver', 'Contrato, se já assinou'],
    duvidas: [
      {
        pergunta: 'O contrato de financiamento precisa de registro?',
        resposta: 'Sim. Depois da assinatura, o contrato vai para o cartório de registro de imóveis. É isso que passa o imóvel para o seu nome.',
      },
      {
        pergunta: 'Construí a casa, mas a matrícula só mostra o terreno. E agora?',
        resposta: 'Falta a averbação da construção. Ela pede o habite-se da prefeitura e outros documentos, e vemos com você o que falta.',
      },
    ],
  },
]
