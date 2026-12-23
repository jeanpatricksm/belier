import type { ComponentType } from 'react'
import { Cartorio } from '../desenhos/Cartorio'
import { Casa } from '../desenhos/Casa'
import { Chave } from '../desenhos/Chave'
import { Holerite } from '../desenhos/Holerite'
import { Leilao } from '../desenhos/Leilao'
import { Obra } from '../desenhos/Obra'
import { Plano } from '../desenhos/Plano'
import type { Duvida } from './duvidas'
import { regiao, tituloDe, unidades } from './empresa'
import { caixa, ministerio } from './fontes'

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
  Desenho: ComponentType
  botao: string
  /** Mensagem que já vai escrita no WhatsApp. */
  mensagem: string
  fatos: { nome: string; texto: string }[]
  fonte?: string
  /** Título da lista numerada. Sem ele, é "Como funciona, passo a passo". */
  lista?: { titulo: string; destaque: string }
  passos: { nome: string; texto: string }[]
  separe: string[]
  duvidas?: Duvida[]
  /** Página que só explica uma regra, sem oferecer um serviço. */
  explicacao?: boolean
}

const [picarras] = unidades
const vizinhas = new Intl.ListFormat('pt-BR').format(regiao)

export const guias: Guia[] = [
  {
    slug: 'financiamento-imovel-balneario-picarras',
    link: 'Financiar um imóvel',
    titulo: tituloDe('Financiamento de imóvel'),
    resumo:
      'Compre casa ou apartamento pela CAIXA em Balneário Piçarras e em todo o Brasil. Simulação gratuita, documentos, FGTS e cada passo até a chave.',
    chamada: 'Financiamento de imóvel',
    destaque: 'em Balneário Piçarras.',
    abertura: `A Bélier é correspondente CAIXA na ${picarras.endereco}. Fazemos a simulação com você, conferimos os documentos e enviamos o processo. A decisão é sempre da CAIXA.`,
    Desenho: Casa,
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
        pagina: { slug: 'minha-casa-minha-vida', texto: 'Ver as faixas e quem pode participar' },
        fonte: caixa.minhaCasa,
      },
      {
        pergunta: 'Quais impostos e taxas existem além da entrada?',
        resposta:
          'Os principais são a avaliação do imóvel, o ITBI, que é o imposto da prefeitura, e o registro no cartório. Os valores mudam conforme o imóvel.',
      },
      {
        pergunta: 'Quais cidades vocês atendem?',
        resposta: `O Brasil todo, pelo WhatsApp. Nossa unidade fica em ${picarras.cidade}, perto de ${vizinhas}.`,
      },
    ],
  },
  {
    slug: 'minha-casa-minha-vida',
    link: 'Minha Casa, Minha Vida',
    titulo: tituloDe('Minha Casa, Minha Vida'),
    resumo:
      'Renda familiar de até R$ 13 mil? Veja as faixas do Minha Casa, Minha Vida, o valor do imóvel e quem pode participar. Bélier, para o Brasil todo.',
    chamada: 'Minha Casa, Minha Vida:',
    destaque: 'descubra a sua faixa.',
    abertura:
      'O programa é para famílias com renda bruta de até R$ 13 mil por mês, para comprar imóvel novo ou usado ou para construir. Fazemos a simulação com você. A decisão é sempre da CAIXA.',
    Desenho: Chave,
    botao: 'Descobrir a minha faixa',
    mensagem: 'Quero saber em qual faixa do Minha Casa, Minha Vida eu entro.',
    // Em 17/12/2026 o Conselho do FGTS aprovou juros menores e imóveis mais caros nas Faixas 1 e 2, a partir de 2027: por isso, sem esses números aqui.
    fatos: [
      { nome: 'Até R$ 5 mil', texto: 'de renda: Faixas 1 e\u00a02. O valor máximo do imóvel muda conforme a cidade.' },
      { nome: 'Até R$ 9,6 mil', texto: 'de renda: Faixa\u00a03. Imóvel de até R$\u00a0400\u00a0mil.' },
      { nome: 'Até R$ 13 mil', texto: 'de renda: Classe Média. Imóvel de até R$\u00a0600\u00a0mil.' },
      { nome: 'Até 35 anos', texto: 'para pagar, em todas as faixas.' },
    ],
    fonte: ministerio.minhaCasa,
    passos: [
      { nome: 'Simulação', texto: 'Você conta a renda da família e a cidade. Mostramos a faixa, a parcela e a entrada.' },
      { nome: 'Escolha do imóvel', texto: 'Novo, usado ou para construir, dentro do valor da sua faixa.' },
      { nome: 'Documentos', texto: 'Você recebe a lista do seu caso, e conferimos tudo antes de enviar.' },
      { nome: 'Análise', texto: 'A CAIXA analisa o crédito e avalia o imóvel.' },
      { nome: 'Contrato e registro', texto: 'Com tudo aprovado, você assina, e o contrato vai para o cartório.' },
    ],
    separe: ['RG e CPF', 'Comprovante de renda', 'Comprovante de endereço', 'Extrato do FGTS, se tiver'],
    duvidas: [
      {
        pergunta: 'Quem pode participar?',
        resposta:
          'Famílias com renda dentro das faixas, sem outro imóvel e sem outro financiamento habitacional ativo. O crédito também precisa ser aprovado.',
        fonte: ministerio.minhaCasa,
      },
      {
        pergunta: 'Preciso me inscrever ou esperar sorteio?',
        resposta:
          'Para financiar, não. Você pode pedir a simulação a qualquer momento. A inscrição na prefeitura é para outra parte do programa, a das casas subsidiadas da Faixa\u00a01.',
        fonte: ministerio.minhaCasa,
      },
      {
        pergunta: 'Preciso dar entrada?',
        resposta:
          'Depende da renda, do imóvel e da cidade. Famílias com renda de até R$ 5 mil podem receber um desconto do programa, que diminui a entrada ou o valor financiado.',
        fonte: ministerio.minhaCasa,
      },
      {
        pergunta: 'Preciso ter FGTS?',
        resposta: 'Não. Se você tem saldo, ele pode ajudar na entrada, dentro das regras.',
        pagina: { slug: 'fgts-na-compra-do-imovel', texto: 'Ver as regras do FGTS' },
        fonte: ministerio.minhaCasa,
      },
    ],
  },
  {
    slug: 'financiamento-construcao-balneario-picarras',
    link: 'Construir no terreno',
    titulo: tituloDe('Financiamento para construir casa'),
    resumo:
      'Construa no seu terreno com financiamento da CAIXA em Balneário Piçarras e em todo o Brasil: até 80% da obra, até 35 anos. Veja os passos e os documentos.',
    chamada: 'Financiamento para construir',
    destaque: 'em Balneário Piçarras.',
    abertura:
      'Já tem o terreno, ou quer comprar o terreno e construir? A Bélier faz a simulação com você e organiza os documentos da obra para enviar à CAIXA.',
    Desenho: Obra,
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
    slug: 'documentacao-e-registro',
    link: 'Documentação e registro',
    titulo: tituloDe('Documentação e registro'),
    resumo:
      'Certidões, registro de imóvel, averbação e outros documentos, no Brasil todo. A Bélier, de Balneário Piçarras e Curitiba, cuida da papelada por você.',
    chamada: 'Documentação e registro,',
    destaque: 'do começo ao fim.',
    abertura: 'Precisa de uma certidão, de um registro ou de outro documento? Cuidamos da parte de cartório e prefeitura por você.',
    Desenho: Cartorio,
    botao: 'Falar sobre documentos',
    mensagem: 'Preciso de ajuda com documentação.',
    fatos: [
      { nome: 'Certidões', texto: 'Buscamos a sua em qualquer cidade do Brasil.' },
      { nome: 'Registro', texto: 'É o que passa o imóvel para o seu nome. Sem ele, a compra não está completa.' },
      { nome: 'Averbação', texto: 'Anota na matrícula do imóvel o que mudou, como a construção de uma casa.' },
      { nome: 'E outros', texto: 'São muitos. Conte de qual você precisa, e vemos o caminho.' },
    ],
    passos: [
      { nome: 'Você conta o caso', texto: 'De qual documento você precisa e de que cidade ele é.' },
      { nome: 'Vemos o que falta', texto: 'Conferimos o que você já tem e montamos a lista do que é preciso.' },
      { nome: 'Buscamos os papéis', texto: 'Pedimos as certidões e o que depende do cartório e da prefeitura.' },
      { nome: 'Acompanhamos até o fim', texto: 'Se precisar de registro, encaminhamos. Avisamos você a cada passo.' },
    ],
    separe: ['RG e CPF', 'O documento que você já tem', 'Endereço e matrícula, se for de imóvel', 'Contrato, se já assinou'],
    duvidas: [
      {
        pergunta: 'Vocês cuidam de documentos de outras cidades?',
        resposta: 'Sim, do Brasil todo. Você envia tudo pelo WhatsApp e não precisa morar perto.',
      },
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
  {
    slug: 'emprestimo-consignado',
    link: 'Consignado',
    titulo: tituloDe('Empréstimo consignado'),
    resumo:
      'Empréstimo consignado da CAIXA para funcionário público e CLT, com a parcela descontada direto do salário. Bélier, em Piçarras, Curitiba e todo o Brasil.',
    chamada: 'Empréstimo consignado',
    destaque: 'para funcionário público e CLT.',
    abertura: 'A parcela é descontada direto do salário. Conte onde você trabalha, e vemos as condições para o seu caso.',
    Desenho: Holerite,
    botao: 'Fazer uma simulação',
    mensagem: 'Quero fazer uma simulação de empréstimo consignado.',
    // Convênio aparece só no CLT, a pedido da Bélier: para funcionário público, cada caso é visto na conversa.
    fatos: [
      { nome: 'Funcionário público', texto: 'já efetivo no cargo.' },
      { nome: 'CLT', texto: 'com carteira assinada, em empresa conveniada.' },
      { nome: 'Parcela fixa', texto: 'todo mês, descontada direto do salário.' },
    ],
    passos: [
      { nome: 'Você conta onde trabalha', texto: 'Vemos se o consignado serve para o seu caso.' },
      { nome: 'Simulação', texto: 'Mostramos o valor, o prazo e a parcela.' },
      { nome: 'Documentos', texto: 'Você envia pelo WhatsApp, e conferimos tudo.' },
      { nome: 'Análise', texto: 'A decisão é da CAIXA, e avisamos você.' },
    ],
    separe: ['RG e CPF', 'Comprovante de endereço', 'Contracheque'],
  },
  {
    slug: 'imovel-de-leilao-caixa',
    link: 'Imóvel de leilão',
    titulo: tituloDe('Imóvel de leilão da CAIXA'),
    resumo:
      'Quer financiar um imóvel de leilão da CAIXA? O crédito precisa estar aprovado antes da proposta. A Bélier ajuda você, em Piçarras, Curitiba e todo o Brasil.',
    chamada: 'Imóvel de leilão:',
    destaque: 'aprove o crédito antes do lance.',
    abertura:
      'Muitos imóveis da CAIXA podem ser financiados. Para fazer a proposta, o crédito precisa estar aprovado, e disso cuidamos com você.',
    Desenho: Leilao,
    botao: 'Aprovar meu crédito',
    mensagem: 'Quero comprar um imóvel de leilão e preciso aprovar meu crédito.',
    fatos: [
      { nome: 'Crédito primeiro', texto: 'A CAIXA pede a aprovação antes da proposta.' },
      { nome: 'Cada imóvel, uma regra', texto: 'O anúncio diz se ele aceita financiamento e FGTS.' },
      { nome: 'O lance é seu', texto: 'Você faz a proposta nos canais indicados pela CAIXA.' },
    ],
    fonte: caixa.leilao,
    passos: [
      { nome: 'Você escolhe o imóvel', texto: 'Vemos no anúncio se ele aceita financiamento.' },
      { nome: 'Simulação', texto: 'Mostramos parcela, prazo e entrada.' },
      { nome: 'Análise de crédito', texto: 'Conferimos os documentos e enviamos para a CAIXA.' },
      { nome: 'Seu lance', texto: 'Com o crédito aprovado, você faz a proposta.' },
      { nome: 'Contrato', texto: 'Se você ganhar, o financiamento segue para a assinatura.' },
    ],
    separe: ['RG e CPF', 'Comprovante de renda', 'Comprovante de endereço', 'Link do imóvel, se já escolheu'],
  },
  {
    slug: 'emprestimo-com-garantia-de-imovel',
    link: 'Empréstimo com garantia',
    titulo: tituloDe('Empréstimo com garantia de imóvel'),
    resumo:
      'Empréstimo da CAIXA com o seu imóvel como garantia: a partir de R$ 50 mil, até 60% da avaliação, em até 20 anos. Bélier, em Piçarras, Curitiba e todo o Brasil.',
    chamada: 'Empréstimo com garantia',
    destaque: 'do seu imóvel.',
    abertura: 'Você usa o dinheiro como quiser: na empresa, na reforma ou para quitar dívidas com juros maiores. O imóvel entra como garantia.',
    Desenho: Plano,
    botao: 'Fazer uma simulação',
    mensagem: 'Quero fazer uma simulação de empréstimo com garantia do meu imóvel.',
    fatos: [
      { nome: 'A partir de R$ 50 mil', texto: 'é o valor mínimo do empréstimo.' },
      { nome: 'Até 60%', texto: 'do valor de avaliação do imóvel.' },
      { nome: 'Até 20 anos', texto: 'para pagar.' },
    ],
    fonte: caixa.garantia,
    passos: [
      { nome: 'Simulação', texto: 'Você conta de quanto precisa. Mostramos parcela e prazo.' },
      { nome: 'Documentos', texto: 'Você recebe a lista, seus e do imóvel, e conferimos tudo.' },
      { nome: 'Análise do crédito', texto: 'A CAIXA analisa a sua renda.' },
      { nome: 'Avaliação do imóvel', texto: 'A CAIXA vê quanto o imóvel vale.' },
      { nome: 'Contrato e registro', texto: 'Você assina, e o contrato vai para o cartório.' },
    ],
    separe: ['RG e CPF', 'Comprovante de renda', 'Comprovante de endereço', 'Matrícula do imóvel'],
    duvidas: [
      {
        pergunta: 'Posso perder o imóvel?',
        resposta: 'Sim, se as parcelas não forem pagas. Por isso, vemos com você uma parcela que caiba na sua renda.',
      },
    ],
  },
  {
    slug: 'fgts-na-compra-do-imovel',
    link: 'FGTS na compra do imóvel',
    titulo: tituloDe('FGTS na compra do imóvel'),
    resumo:
      'Quem pode usar o FGTS para comprar imóvel, diminuir a dívida ou pagar parte das parcelas: 3 anos de trabalho, outro imóvel, cidade e saque-aniversário.',
    chamada: 'Use o seu FGTS',
    destaque: 'para ter a sua casa.',
    abertura:
      'Ele pode entrar na compra ou ajudar depois, com o financiamento já em andamento. Veja as regras principais, e conferimos o seu caso com você.',
    Desenho: Plano,
    botao: 'Ver se posso usar',
    mensagem: 'Quero saber se posso usar o meu FGTS para comprar um imóvel.',
    fatos: [
      { nome: 'Na compra', texto: 'Na entrada, à vista ou no consórcio, quando o caso permite.' },
      { nome: 'Na dívida', texto: 'Diminui ou quita o financiamento. Dá para usar de novo a cada 2 anos.' },
      { nome: 'Nas parcelas', texto: 'Paga até 80% de cada uma, durante 12 meses.' },
    ],
    fonte: caixa.fgts,
    lista: { titulo: 'As regras', destaque: 'para comprar' },
    passos: [
      { nome: '3 anos de trabalho com FGTS', texto: 'Vale somar todos os empregos, e os anos não precisam ser seguidos.' },
      {
        nome: 'Sem outro financiamento',
        texto: 'Você não pode ter um financiamento ativo pelo SFH, o Sistema Financeiro de Habitação, em nenhum lugar do país.',
      },
      {
        nome: 'Sem outro imóvel na região',
        texto: 'Você não pode ter imóvel residencial na cidade onde mora ou trabalha, nem nas vizinhas ou na mesma região metropolitana.',
      },
      {
        nome: 'Um imóvel para você morar',
        texto:
          'Na cidade onde mora ou trabalha, em uma vizinha ou na mesma região metropolitana. Se você mora ali há até 1 ano, não pode ter imóvel residencial em nenhum lugar do país.',
      },
      { nome: 'Imóvel já comprado com FGTS', texto: 'É preciso esperar 3 anos para usar o FGTS de novo na compra dele.' },
      {
        nome: 'Atenção ao saque-aniversário',
        texto: 'Se você antecipou parcelas, parte do saldo pode estar bloqueada. Você confere no aplicativo FGTS.',
      },
    ],
    separe: ['RG e CPF', 'Carteira de trabalho', 'Extrato do FGTS', 'Comprovante de endereço', 'Declaração do Imposto de Renda'],
    explicacao: true,
  },
]
