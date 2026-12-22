import { conversa } from '../../../dados/conversa'
import type { Medidas } from './medidas'
import type { Pecas } from './pecas'
import { MARCADOS, MENSAGENS } from './roteiro'
import { type Instante, freando, saltando } from './tempo'

const ESPACO = 8
const TOPO = 12
const ALTURA_DIGITANDO = 40
const TEMPO_DIGITANDO = 0.95

/** Conversa no iPhone: digitação, mensagens que chegam, listas marcadas e rolagem. */
export function cenaConversa(i: Instante, pecas: Pecas, medidas: Medidas['conversa']) {
  let base = TOPO

  pecas.mensagem.forEach((mensagem, n) => {
    const { entra } = MENSAGENS[n]
    const u = i.trecho(entra, entra + 0.42)
    mensagem.style.opacity = Math.min(1, u * 4).toFixed(2)
    mensagem.style.transform = `translateY(${((1 - freando(u)) * 14).toFixed(1)}px) scale(${(0.7 + 0.3 * saltando(u)).toFixed(3)})`
    base += freando(u) * (medidas.alturas[n] + ESPACO)
  })

  // três pontinhos antes da resposta
  const proxima = MENSAGENS.findIndex(({ entra, digitando }) => digitando && i.entre(entra - TEMPO_DIGITANDO, entra))
  const digitando = proxima < 0 ? 0 : Math.min(1, (i.t - MENSAGENS[proxima].entra + TEMPO_DIGITANDO) * 6)
  pecas.digitando.style.opacity = String(digitando)
  if (digitando > 0) {
    base += digitando * ALTURA_DIGITANDO
    pecas.digitando.style.transform = `translateY(${medidas.topos[proxima]}px) scale(${(0.8 + 0.2 * digitando).toFixed(2)})`
    pecas.pontinhos.forEach((ponto, n) => {
      ponto.style.transform = `translateY(${(-3.5 * Math.max(0, Math.sin(i.t * 9 - n * 0.9))).toFixed(1)}px)`
    })
  }

  // rola para a última mensagem ficar visível
  pecas.mensagens.style.transform = `translateY(${Math.min(0, medidas.alturaVisivel - 8 - base).toFixed(1)}px)`
  pecas.mensagens.style.opacity = String(1 - i.trecho(24, 24.45))

  pecas.marcados.forEach((marcado, n) => {
    const u = i.trecho(MARCADOS[n], MARCADOS[n] + 0.35)
    marcado.style.opacity = String(Math.min(1, u * 3))
    marcado.style.transform = `scale(${saltando(u).toFixed(3)})`
  })

  // a pessoa digita e envia o pedido
  const letras = i.t < 1.12 ? Math.floor(conversa.pedido.length * i.trecho(0.12, 0.98)) : 0
  const texto = letras ? conversa.pedido.slice(0, letras) : 'Mensagem'
  if (pecas.campo.textContent !== texto) {
    pecas.campo.textContent = texto
    pecas.campo.style.color = letras ? 'var(--marca)' : ''
  }
  pecas.enviar.style.transform = `scale(${(1 - 0.2 * Math.sin(Math.PI * i.trecho(1, 1.22))).toFixed(3)})`
  pecas.enviar.style.opacity = letras || i.entre(0.3, 1.3) ? '1' : '0.45'
}
