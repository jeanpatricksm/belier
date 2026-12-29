import { useEffect, useState } from 'react'
import { privacidade } from '../dados/privacidade'
import { faltaResponder, responder } from '../medicao'
import estilos from './Aviso.module.css'

/** Aviso de que as visitas são contadas. Some depois da resposta e não volta neste navegador. */
export function Aviso() {
  const [aberto, setAberto] = useState(false)

  useEffect(() => setAberto(faltaResponder()), [])

  if (!aberto) return null

  const fechar = (contar: boolean) => {
    responder(contar)
    setAberto(false)
  }

  return (
    <aside className={estilos.aviso} aria-label="Aviso de privacidade">
      <p>
        Usamos cookies só para contar as visitas. <a href={`/${privacidade.slug}/`}>Saiba mais</a>
      </p>
      <div className={estilos.botoes}>
        <button type="button" onClick={() => fechar(false)}>
          Recusar
        </button>
        <button type="button" onClick={() => fechar(true)}>
          Tudo bem
        </button>
      </div>
    </aside>
  )
}
