import { cartoes } from '../../dados/servicos'
import estilos from './Faixa.module.css'

/** Cartões dos serviços, abaixo do menu. `slug` é o da página aberta; sem ele, é a inicial. */
export function Faixa({ slug, ativo }: { slug?: string; ativo?: string }) {
  return (
    <nav id="inicio" data-secao="Cartões do topo" className={estilos.faixa} aria-label="Serviços">
      {cartoes.map(({ nome, resumo, slug: destino }) => (
        <a key={nome} href={destino ? `/${destino}/` : '/'} aria-current={nome === ativo ? (destino === slug ? 'page' : 'true') : undefined}>
          <b>{nome}</b>
          <span>{resumo}</span>
        </a>
      ))}
    </nav>
  )
}
