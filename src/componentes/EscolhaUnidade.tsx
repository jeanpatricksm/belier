import { useEffect, useRef, useState } from 'react'
import { unidades } from '../dados/empresa'
import estilos from './EscolhaUnidade.module.css'

/**
 * Janela "Com qual cidade você quer falar?".
 * Abre em qualquer link de WhatsApp da página que ainda não tenha uma cidade definida (data-unidade),
 * mostra a mensagem pronta desse link e leva para a cidade escolhida.
 */
export function EscolhaUnidade() {
  const janela = useRef<HTMLDialogElement>(null)
  const [mensagem, setMensagem] = useState('')

  useEffect(() => {
    const aoClicar = (evento: MouseEvent) => {
      const outraAba = evento.button !== 0 || evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey
      if (evento.defaultPrevented || outraAba || !(evento.target instanceof Element)) return
      const link = evento.target.closest<HTMLAnchorElement>('a[href^="https://wa.me/"]:not([data-unidade])')
      if (!link) return
      evento.preventDefault()
      setMensagem(new URL(link.href).searchParams.get('text') ?? '')
      janela.current?.showModal()
    }
    document.addEventListener('click', aoClicar)
    return () => document.removeEventListener('click', aoClicar)
  }, [])

  const fechar = () => janela.current?.close()

  return (
    <dialog
      ref={janela}
      data-secao="Escolha da cidade"
      className={estilos.janela}
      aria-labelledby="escolha-unidade"
      // o conteúdo cobre a janela inteira: um clique direto nela é um clique fora
      onClick={(evento) => evento.target === evento.currentTarget && fechar()}
    >
      <div className={estilos.conteudo}>
        <h2 id="escolha-unidade">
          Com qual cidade <em>você quer falar?</em>
        </h2>
        {mensagem && (
          <div className={estilos.mensagem}>
            Sua mensagem já vai pronta:
            <p>{mensagem}</p>
          </div>
        )}
        {unidades.map(({ cidade, estado, whatsapp }) => (
          <a key={cidade} href={`https://wa.me/${whatsapp}${mensagem && `?text=${encodeURIComponent(mensagem)}`}`} data-unidade={cidade} className={estilos.unidade} onClick={fechar}>
            <b>{cidade}</b>
            <small>{estado}</small>
          </a>
        ))}
        <p className={estilos.dica}>Mora em outro lugar? Escolha qualquer uma.</p>
        <button type="button" className={estilos.voltar} onClick={fechar}>
          Voltar
        </button>
      </div>
    </dialog>
  )
}
