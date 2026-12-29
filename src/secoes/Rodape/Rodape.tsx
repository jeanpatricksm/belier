import { Logo } from '../../componentes/Logo'
import { canaisCaixa, empresa, horario, linkWhatsApp, unidades } from '../../dados/empresa'
import { paginasDe } from '../../dados/paginas'
import { privacidade } from '../../dados/privacidade'
import estilos from './Rodape.module.css'

type Link = { href: string; texto: string }

const paraPagina = ({ slug, link }: { slug: string; link: string }): Link => ({ href: `/${slug}/`, texto: link })

const servicos: Link[] = [
  { href: '/', texto: 'Financiamento' },
  ...paginasDe([
    'emprestimo-consignado',
    'documentacao-e-registro',
    'imovel-de-leilao-caixa',
    'emprestimo-com-garantia-de-imovel',
    'outros-servicos',
  ]).map(paraPagina),
]

const saibaMais = paginasDe([
  'quem-e-a-belier',
  'financiamento-imovel-balneario-picarras',
  'minha-casa-minha-vida',
  'financiamento-construcao-balneario-picarras',
  'fgts-na-compra-do-imovel',
]).map(paraPagina)

function Lista({ titulo, links }: { titulo: string; links: Link[] }) {
  return (
    <>
      <h2>{titulo}</h2>
      <ul>
        {links.map(({ href, texto }) => (
          <li key={href}>
            <a href={href}>{texto}</a>
          </li>
        ))}
      </ul>
    </>
  )
}

/** Rodapé com a marca, os serviços, as páginas e o contato. Fora da página inicial, `raiz` é "/". */
export function Rodape({ raiz = '' }: { raiz?: string }) {
  return (
    <footer data-secao="Rodapé" className={estilos.rodape}>
      <div className={estilos.grade}>
        <div className={estilos.marca}>
          <a className={estilos.logo} href={raiz || '#inicio'} aria-label={`${empresa.nome}, início`}>
            <Logo />
          </a>
          <p>{empresa.descricao}</p>
        </div>

        <nav className={estilos.coluna} aria-label="Rodapé">
          <Lista titulo="Serviços" links={servicos} />
          <Lista titulo="Saiba mais" links={saibaMais} />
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
        <p>
          <a href={`/${privacidade.slug}/`}>{privacidade.link}</a> <span aria-hidden="true">|</span> Correspondente CAIXA
        </p>
      </div>
    </footer>
  )
}
