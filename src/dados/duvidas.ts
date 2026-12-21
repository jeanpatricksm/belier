export type Duvida = { pergunta: string; resposta: string }

export const duvidas: Duvida[] = [
  {
    pergunta: 'Vocês são a CAIXA?',
    resposta:
      'Não. Somos uma empresa contratada pela CAIXA como correspondente. Atendemos você e encaminhamos o processo, e a decisão é sempre do banco.',
  },
  {
    pergunta: 'Preciso ter todos os documentos para conversar?',
    resposta: 'Não. Na primeira conversa entendemos o seu caso e passamos a lista do que será necessário.',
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
