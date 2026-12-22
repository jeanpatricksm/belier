/**
 * Roteiro da animação do hero. Todos os tempos são em segundos, de 0 a DURACAO, e depois recomeça.
 * Conversa, desenhos e títulos usam estes mesmos tempos para andar juntos.
 */
export const DURACAO = 24.7

/** Quadro que aparece parado para quem prefere menos movimento. */
export const QUADRO_PARADO = 23.5

/** Botões embaixo da animação. "destaque" é o quadro mostrado quando ela está pausada. */
export const partes = [
  { nome: 'Conversa', inicio: 0, destaque: 4.9 },
  { nome: 'Papelada', inicio: 5.4, destaque: 10.55 },
  { nome: 'Análise', inicio: 11.2, destaque: 15.25 },
  { nome: 'Registro', inicio: 15.65, destaque: 19.9 },
  { nome: 'Conquista', inicio: 20.35, destaque: QUADRO_PARADO },
]

/** Em que momento cada barrinha de progresso começa e termina. */
export const LIMITES_DAS_PARTES = [0, 5.45, 11.25, 15.7, 20.4, DURACAO]

export const titulos = [
  { texto: 'Você conta', destaque: 'o que quer.', entra: 0.5, sai: 5.2, cor: 'var(--tinta)', corDestaque: '#8F5A08' },
  { texto: 'Nós cuidamos', destaque: 'da papelada.', entra: 5.8, sai: 10.6, cor: 'var(--tinta)', corDestaque: '#7D4E06' },
  { texto: 'A CAIXA', destaque: 'analisa.', entra: 11.6, sai: 15.3, cor: '#fff', corDestaque: 'var(--ouro-claro)' },
  { texto: 'Nós levamos', destaque: 'ao registro.', entra: 16.05, sai: 20, cor: 'var(--tinta)', corDestaque: '#5C3700' },
  { texto: 'Chave', destaque: 'na mão.', entra: 20.75, sai: 23.9, cor: 'var(--tinta)', corDestaque: '#6E4300' },
]

/** Cor do painel. A nova se abre em círculo a partir da forma principal. */
export const fundos = [
  { inicio: 0, cor: 'var(--gelo)' },
  { inicio: 5.45, cor: '#F8E5BF' },
  { inicio: 11.25, cor: 'var(--marca)' },
  { inicio: 15.7, cor: '#E6B867' },
  { inicio: 20.4, cor: 'var(--marca-suave)' },
  { inicio: 23.95, cor: 'var(--gelo)' },
]

/** Quando cada mensagem aparece, na ordem em que estão no Iphone.tsx. */
export const MENSAGENS = [
  { entra: 1.15 },
  { entra: 2.4, digitando: true },
  { entra: 3.2 },
  { entra: 6.3, digitando: true },
  { entra: 6.9 },
  { entra: 10.05 },
  { entra: 12.3, digitando: true },
  { entra: 13.7, digitando: true },
  { entra: 14.75, digitando: true },
  { entra: 17.5, digitando: true },
  { entra: 18.9, digitando: true },
  { entra: 21.2, digitando: true },
  { entra: 22.9 },
]

/** Quando e onde cada resposta curta aparece no desenho. */
export const RESPOSTAS = [
  { entra: 2.3, x: 146, y: 318 },
  { entra: 3.3, x: 202, y: 392 },
]

/** Quando cada documento sai do celular e como ele fica dentro da pasta. */
export const DOCUMENTOS = [
  { sai: 7.2, desvio: -52, inclinacao: -11 },
  { sai: 8.1, desvio: 50, inclinacao: 10 },
  { sai: 9, desvio: -4, inclinacao: -3 },
]

/** Quando cada item das listas da conversa é marcado: primeiro os da simulação, depois os documentos. */
export const MARCADOS = [3.9, 4.25, 4.6, ...DOCUMENTOS.map(({ sai }) => sai + 0.1)]

export const ESTACOES = [
  { nome: 'Crédito', x: 80, y: 350, pronta: 11.95 },
  { nome: 'Imóvel', x: 220, y: 270, pronta: 13.2 },
  { nome: 'Contrato', x: 360, y: 350, pronta: 14.6 },
]

export const PARTICULAS = 24

export const BRILHOS = [
  { x: 358, y: 318, inicio: 19.2 },
  { x: 92, y: 236, inicio: 19.5 },
  { x: 318, y: 262, inicio: 21.6 },
  { x: 96, y: 250, inicio: 22 },
  { x: 336, y: 424, inicio: 21.8 },
]
