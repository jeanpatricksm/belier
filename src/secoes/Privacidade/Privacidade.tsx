import { useEffect, useState } from 'react'
import { empresa } from '../../dados/empresa'
import { privacidade } from '../../dados/privacidade'
import { recusou, responder } from '../../medicao'
import estilos from './Privacidade.module.css'

/** O que o site conta sobre as visitas, com o botão para não participar. */
export function Privacidade() {
  const { chamada, destaque, abertura, partes, escolha, atualizadaEm } = privacidade
  const [fora, setFora] = useState(false)

  // a escolha está guardada no navegador, então só dá para saber depois que a página abre
  useEffect(() => setFora(recusou()), [])

  const trocar = () => {
    responder(fora)
    setFora(!fora)
  }

  return (
    <section className={estilos.secao}>
      <h1>
        {chamada} <em>{destaque}</em>
      </h1>
      <p className={estilos.abertura}>{abertura}</p>
      <div className={estilos.partes}>
        {partes.map(({ nome, textos, link }) => (
          <div key={nome}>
            <h2>{nome}</h2>
            {textos.map((texto) => (
              <p key={texto}>{texto}</p>
            ))}
            {link && (
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.texto}
              </a>
            )}
          </div>
        ))}
        <div>
          <h2>{escolha.nome}</h2>
          <p role="status">{fora ? escolha.recusada : escolha.contando}</p>
          <button type="button" onClick={trocar}>
            {fora ? escolha.voltar : escolha.recusar}
          </button>
          <p>
            Dúvidas ou pedidos sobre os seus dados: <a href={`mailto:${empresa.email}`}>{empresa.email}</a>.
          </p>
        </div>
      </div>
      <small>Atualizada em {atualizadaEm}.</small>
    </section>
  )
}
