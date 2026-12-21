/**
 * Roteiro da animação do hero. Todos os tempos são em segundos, de 0 a DURACAO, e depois recomeça.
 * Conversa, desenhos e títulos usam estes mesmos tempos para andar juntos.
 */
export const DURACAO = 18

/** Quadro que aparece parado para quem prefere menos movimento. */
export const QUADRO_PARADO = 16.2

/** Botões embaixo da animação. "destaque" é o quadro mostrado quando ela está pausada. */
export const partes = [
  { nome: 'Conversa', inicio: 0, destaque: 2.9 },
  { nome: 'Papelada', inicio: 3.3, destaque: 7.8 },
  { nome: 'Análise', inicio: 8.5, destaque: 11.3 },
  { nome: 'Conquista', inicio: 11.4, destaque: 13.8 },
]

/** Em que momento cada barrinha de progresso começa e termina. */
export const LIMITES_DAS_PARTES = [0, 3.35, 8.6, 11.45, DURACAO]

export const titulos = [
  { texto: 'Você conta', destaque: 'o que quer.', entra: 0.5, sai: 3.15, cor: 'var(--tinta)', corDestaque: '#8F5A08' },
  { texto: 'Nós cuidamos', destaque: 'da papelada.', entra: 3.7, sai: 7.95, cor: 'var(--tinta)', corDestaque: '#7D4E06' },
  { texto: 'A CAIXA', destaque: 'analisa.', entra: 8.95, sai: 11.4, cor: '#fff', corDestaque: 'var(--ouro-claro)' },
  { texto: 'Contrato', destaque: 'assinado!', entra: 12.05, sai: 14.1, cor: '#fff', corDestaque: 'var(--ouro-claro)' },
  { texto: 'Chave', destaque: 'na mão.', entra: 14.55, sai: 17.2, cor: 'var(--tinta)', corDestaque: '#6E4300' },
]

/** Cor do painel. A nova se abre em círculo a partir da forma principal. */
export const fundos = [
  { inicio: 0, cor: 'var(--gelo)' },
  { inicio: 3.35, cor: '#F8E5BF' },
  { inicio: 8.6, cor: 'var(--marca)' },
  { inicio: 14.2, cor: 'var(--marca-suave)' },
  { inicio: 17.25, cor: 'var(--gelo)' },
]

/** Quando cada mensagem aparece, na ordem em que estão no Iphone.tsx. */
export const MENSAGENS = [
  { entra: 1.15 },
  { entra: 2.4, digitando: true },
  { entra: 3.1 },
  { entra: 8.2, digitando: true },
  { entra: 9.5, digitando: true },
  { entra: 12.2, digitando: true },
  { entra: 15.2 },
]

/** Quando cada documento sai do celular e como ele fica dentro da pasta. */
export const DOCUMENTOS = [
  { sai: 4.1, desvio: -52, inclinacao: -11 },
  { sai: 5.15, desvio: 50, inclinacao: 10 },
  { sai: 6.2, desvio: -4, inclinacao: -3 },
]

export const ESTACOES = [
  { nome: 'Crédito', x: 80, y: 350, pronta: 9.3 },
  { nome: 'Imóvel', x: 220, y: 270, pronta: 10.15 },
  { nome: 'Contrato', x: 360, y: 350, pronta: 11.15 },
]

export const PARTICULAS = 24

export const BRILHOS = [
  { x: 96, y: 218, inicio: 13.1 },
  { x: 352, y: 240, inicio: 13.5 },
  { x: 330, y: 432, inicio: 13.3 },
  { x: 318, y: 262, inicio: 15.5 },
  { x: 96, y: 250, inicio: 15.9 },
]
