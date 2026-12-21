import { Logo } from '../../componentes/Logo'
import { empresa, linkWhatsApp, linksMenu, unidades } from '../../dados/empresa'
import estilos from './Rodape.module.css'

/** Rodapé padrão com marca compacta, navegação e contato. */
export function Rodape() {
  return (
    <footer className={estilos.rodape}>
      <div className={estilos.grade}>
        <div className={estilos.marca}>
          <a className={estilos.logo} href="#inicio" aria-label={`${empresa.nome}, início`}>
            <Logo />
          </a>
          <p>{empresa.descricao}</p>
        </div>

        <nav className={estilos.coluna} aria-label="Rodapé">
          <h2>Navegação</h2>
          <ul>
            {linksMenu.map(({ href, texto }) => (
              <li key={href}>
                <a href={href}>{texto}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={estilos.coluna}>
          <h2>Contato</h2>
          {unidades.map((unidade) => (
            <address key={unidade.cidade} className={estilos.unidade}>
              <b>
                {unidade.cidade} - {unidade.uf}
              </b>
              {unidade.endereco && <span>{unidade.endereco}</span>}
              <a href={linkWhatsApp(undefined, unidade)} data-unidade={unidade.cidade}>
                {unidade.telefone}
              </a>
            </address>
          ))}
        </div>
      </div>

      <div className={estilos.base}>
        <p>
          © 2026 {empresa.nome} — Todos os direitos reservados <span aria-hidden="true">|</span> Desenvolvido por{' '}
          <a href="https://morzen.com.br/" target="_blank" rel="noopener noreferrer">
            Morzen
          </a>
          .
        </p>
        <p>Correspondente CAIXA</p>
      </div>
    </footer>
  )
}
