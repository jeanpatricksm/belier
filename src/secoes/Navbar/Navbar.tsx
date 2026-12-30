import { useEffect, useState } from 'react'
import { classes } from '../../componentes/classes'
import { Logo } from '../../componentes/Logo'
import { empresa } from '../../dados/empresa'
import { itensMenu } from '../../dados/servicos'
import estilos from './Navbar.module.css'

type Props = {
  /** Fora da página inicial, é "/". */
  raiz?: string
  /** Endereço da página aberta. Sem ele, é a inicial. */
  slug?: string
  /** Serviço que fica marcado. */
  servico?: string
}

/** Logo, serviços e contato. Solta no topo; ao rolar, os itens se juntam em uma cápsula compacta. */
export function Navbar({ raiz = '', slug, servico }: Props) {
  const [compacta, setCompacta] = useState(false)

  useEffect(() => {
    const aoRolar = () => setCompacta(window.scrollY > 40)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  return (
    <>
      <header data-secao="Menu" className={classes(estilos.barra, compacta && estilos.compacta)}>
        <div className={estilos.capsula}>
          <a className={estilos.marca} href={raiz || '#inicio'} aria-label={`${empresa.nome}, início`}>
            <Logo />
          </a>
          <nav className={estilos.servicos} aria-label="Serviços">
            {itensMenu.map(({ nome, complemento, resumo, slug: destino }) => (
              <a
                key={nome}
                href={destino ? `/${destino}/` : '/'}
                data-botao={nome}
                aria-current={nome === servico ? (destino === slug ? 'page' : 'true') : undefined}
              >
                <b>
                  {nome}
                  {complemento && <i> {complemento}</i>}
                </b>
                <span>{resumo}</span>
              </a>
            ))}
          </nav>
          <div className={estilos.empresa}>
            <a className={estilos.link} href={`${raiz}#quem`}>
              Quem é a Bélier
            </a>
            <a className={estilos.link} href={`${raiz}#duvidas`}>
              Dúvidas
            </a>
            <a className={estilos.falar} href="#unidades">
              Falar com a gente
            </a>
          </div>
        </div>
      </header>
      <div id="inicio" className={estilos.espaco} />
    </>
  )
}
