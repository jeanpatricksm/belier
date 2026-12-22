import { Logo } from '../../componentes/Logo'
import { canaisCaixa, empresa, horario, linkWhatsApp, linksMenu, unidades } from '../../dados/empresa'
import { paginas } from '../../dados/paginas'
import estilos from './Rodape.module.css'

/** Rodapé padrão com marca compacta, navegação e contato. Fora da página inicial, `raiz` é "/". */
export function Rodape({ raiz = '' }: { raiz?: string }) {
  return (
    <footer className={estilos.rodape}>
      <div className={estilos.grade}>
        <div className={estilos.marca}>
          <a className={estilos.logo} href={raiz || '#inicio'} aria-label={`${empresa.nome}, início`}>
            <Logo />
          </a>
          <p>{empresa.descricao}</p>
        </div>

        <nav className={estilos.coluna} aria-label="Rodapé">
          <h2>Navegação</h2>
          <ul>
            {linksMenu.map(({ href, texto }) => (
              <li key={href}>
                <a href={raiz + href}>{texto}</a>
              </li>
            ))}
            {paginas.map(({ slug, link }) => (
              <li key={slug}>
                <a href={`/${slug}/`}>{link}</a>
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
              {unidade.endereco && (
                <a href={unidade.mapa} target="_blank" rel="noopener noreferrer">
                  {unidade.endereco}
                </a>
              )}
              <a href={linkWhatsApp(undefined, unidade)} data-unidade={unidade.cidade}>
                {unidade.telefone}
              </a>
            </address>
          ))}
          <p className={estilos.unidade}>
            <span>{horario.texto}</span>
            <a href={`mailto:${empresa.email}`}>{empresa.email}</a>
            <a href={`https://www.instagram.com/${empresa.instagram}/`} target="_blank" rel="noopener noreferrer">
              @{empresa.instagram}
            </a>
          </p>
        </div>

        <div className={estilos.coluna}>
          <h2>Atendimento CAIXA</h2>
          {canaisCaixa.map(({ nome, telefone }) => (
            <p key={nome} className={estilos.unidade}>
              <b>{nome}</b>
              <a href={`tel:${telefone.replaceAll(' ', '')}`}>{telefone}</a>
            </p>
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
