import { useEffect, useRef, useState } from 'react'
import { PausarOuTocar } from '../../componentes/Icone'
import { prefereMenosMovimento } from '../../componentes/movimento'
import { Filme } from './animacao/filme'
import { partes } from './animacao/roteiro'
import estilos from './Cena.module.css'
import { Iphone } from './Iphone'
import { Trajeto } from './Trajeto'

const DESCRICAO =
  'Animação do trajeto: você conta o que quer, nós cuidamos dos documentos, a CAIXA analisa, levamos o contrato ao registro e a chave chega na sua mão'

/** iPhone com a conversa e, ao lado, a animação do trajeto. Os dois seguem o mesmo relógio. */
export function Cena() {
  const raiz = useRef<HTMLDivElement>(null)
  const filme = useRef<Filme>(null)
  const [tocando, setTocando] = useState(true)

  useEffect(() => {
    if (!raiz.current) return
    const semMovimento = prefereMenosMovimento()
    const novo = new Filme(raiz.current, semMovimento)
    filme.current = novo
    if (semMovimento) setTocando(false)
    // Para gravar a animação em vídeo: abra a página com #gravar e chame filme.desenhar(segundos).
    if (window.location.hash === '#gravar') Object.assign(window, { filme: novo })
    return () => novo.destruir()
  }, [])

  useEffect(() => {
    if (filme.current) filme.current.tocando = tocando
  }, [tocando])

  return (
    <div ref={raiz} id="como" className={estilos.cena}>
      <div className={estilos.painel} data-filme="painel" role="img" aria-label={DESCRICAO}>
        <div className={estilos.cor} data-filme="corAtual" />
        <div className={estilos.cor} data-filme="corNova" style={{ clipPath: 'circle(0px at 50% 50%)' }} />
        <svg className={estilos.aneis} data-filme="aneis" viewBox="0 0 900 900" fill="none" stroke="#fff" strokeWidth="22">
          {[150, 240, 330, 420].map((raio) => (
            <circle key={raio} cx="450" cy="450" r={raio} />
          ))}
        </svg>
      </div>

      <Iphone />

      <div className={estilos.tela} data-filme="tela" aria-hidden="true">
        <Trajeto />
      </div>

      <div className={estilos.partes} data-filme="partes">
        {partes.map(({ nome, inicio, destaque }) => (
          <button key={nome} type="button" data-filme="parte" aria-label={`Ver a parte: ${nome}`} onClick={() => filme.current?.desenhar(tocando ? inicio : destaque)}>
            <span className={estilos.trilho}>
              <span data-filme="progresso" />
            </span>
            {nome}
          </button>
        ))}
      </div>

      <button type="button" className={estilos.pausar} aria-label={tocando ? 'Pausar animação' : 'Tocar animação'} onClick={() => setTocando(!tocando)}>
        <PausarOuTocar tocando={tocando} tamanho={20} />
      </button>
    </div>
  )
}
