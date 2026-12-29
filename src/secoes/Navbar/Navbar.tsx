import { useEffect, useState } from 'react'
import { classes } from '../../componentes/classes'
import { Logo } from '../../componentes/Logo'
import { empresa, linksMenu } from '../../dados/empresa'
import estilos from './Navbar.module.css'

/** Solta no topo; ao rolar, os itens se juntam em uma cápsula compacta. Fora da página inicial, `raiz` é "/". */
export function Navbar({ raiz = '' }: { raiz?: string }) {
  const [compacta, setCompacta] = useState(false)

  useEffect(() => {
    const aoRolar = () => setCompacta(window.scrollY > 40)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  return (
    <header data-secao="Menu" className={classes(estilos.barra, compacta && estilos.compacta)}>
      <div className={estilos.capsula}>
        <a className={estilos.marca} href={raiz || '#inicio'} aria-label={`${empresa.nome}, início`}>
          <Logo />
        </a>
        <nav className={estilos.links} aria-label="Principal">
          {linksMenu.map(({ href, texto }) => (
            <a key={href} href={raiz + href}>
              {texto}
            </a>
          ))}
        </nav>
        <a className={estilos.falar} href="#unidades">
          Falar com a gente
        </a>
      </div>
    </header>
  )
}
