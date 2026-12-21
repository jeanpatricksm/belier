export type Opcao = {
  texto: string
  /** Mensagem que já vai escrita no WhatsApp quando a pessoa clica. */
  mensagem: string
}

/** Opções do cartão "O que você quer fazer?", no primeiro passo. */
export const opcoes: Opcao[] = [
  { texto: 'Comprar um imóvel pronto', mensagem: 'Quero comprar um imóvel pronto e gostaria de fazer uma simulação.' },
  { texto: 'Construir no meu terreno', mensagem: 'Quero construir no meu terreno e gostaria de saber como funciona o financiamento.' },
  { texto: 'Fazer um consórcio', mensagem: 'Quero fazer um consórcio e gostaria de conhecer as opções.' },
  { texto: 'Contratar um seguro', mensagem: 'Quero contratar um seguro e gostaria de conhecer as opções.' },
]
