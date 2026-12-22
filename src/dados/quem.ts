import type { Duvida } from './duvidas'
import { empresa, horario, numero, unidades } from './empresa'

const [picarras, curitiba] = unidades

/** "Quem é a Bélier": o resumo da página inicial e a página própria, belier.com.br/{slug}/. */
export const quem = {
  slug: 'quem-e-a-belier',
  link: 'Quem é a Bélier',
  titulo: 'Quem é a Bélier: serviços, telefone e endereço',
  resumo:
    'A Bélier é correspondente CAIXA em Balneário Piçarras (SC) e Curitiba (PR). Veja o que fazemos, quem atende você, endereço, horário e WhatsApp.',
  apresentacao: 'A Bélier é correspondente CAIXA, com 9 anos de experiência em financiamento de imóvel.',
  equipe: 'Temos uma equipe em cada região, em Balneário Piçarras e em Curitiba, preparada e disposta a ajudar você. Pelo WhatsApp, atendemos o Brasil todo.',
  semAcento: 'Dá para escrever o nome com ou sem acento: Bélier ou Belier.',
  fatos: [
    { nome: '9 anos', texto: 'de experiência em financiamento de imóvel.' },
    { nome: 'Duas equipes', texto: 'uma em Balneário Piçarras e outra em Curitiba.' },
    { nome: 'Simulação gratuita', texto: 'e sem compromisso, na unidade ou pelo WhatsApp.' },
  ],
  duvidas: [
    {
      pergunta: 'Qual é o telefone da Bélier?',
      resposta: `Em Balneário Piçarras, ${numero(picarras)}. Em Curitiba, ${numero(curitiba)}. Os dois atendem pelo WhatsApp.`,
    },
    {
      pergunta: 'Qual é o endereço da Bélier?',
      resposta: `${picarras.endereco}, ${picarras.cidade} (${picarras.uf}), CEP ${picarras.cep}. Em Curitiba, o atendimento é pelo WhatsApp.`,
    },
    { pergunta: 'Qual é o horário de atendimento?', resposta: `${horario.texto}.` },
    {
      pergunta: 'A Bélier é a CAIXA?',
      resposta:
        'Não. A Bélier é uma empresa contratada pela CAIXA como correspondente, para atender você e encaminhar o processo. A decisão é sempre da CAIXA.',
    },
    { pergunta: 'Qual é o e-mail da Bélier?', resposta: `${empresa.email}, para ${picarras.cidade} e ${curitiba.cidade}.` },
    { pergunta: 'Qual é o Instagram da Bélier?', resposta: `@${empresa.instagram}.` },
  ] satisfies Duvida[],
}
