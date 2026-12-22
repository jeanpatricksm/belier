/** O que a pessoa recebe na simulação e os documentos que ela envia depois. Aparecem como listas na conversa. */
export const simulacao = ['Parcela', 'Prazo', 'Entrada']
export const documentos = ['RG e CPF', 'Comprovante de renda', 'Comprovante de endereço']

/** Conversa de exemplo no iPhone. A ordem e os tempos estão em secoes/Hero/animacao/roteiro.ts. */
export const conversa = {
  pedido: 'Oi! Quero comprar um apê.',
  resposta: 'Vamos nessa! Primeiro, fazemos a sua simulação.',
  listaDaSimulacao: 'Sua simulação',
  papeis: 'Agora, a análise de crédito. Me envia estes 3 documentos?',
  listaDosDocumentos: 'Documentos',
  enviado: 'Enviei tudo!',
  analise: 'Crédito e imóvel em análise. Eu aviso você a cada passo.',
  conforme: 'Tudo conforme!',
  contrato: 'Tudo pronto para assinar o contrato.',
  assinado: { titulo: 'Contrato assinado', texto: 'Agora é o registro no cartório' },
  cartorio: 'Levamos o contrato ao cartório e acompanhamos para você.',
  registrado: 'Registro pronto. O imóvel está no seu nome!',
  final: 'Que alívio, obrigada!',
}

/** Respostas curtas que aparecem no desenho, ao lado do celular. */
export const respostas = { vamos: 'Vamos nessa!', simulacao: 'Primeiro, a simulação.' }
