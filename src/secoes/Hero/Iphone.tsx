import type { ReactNode } from 'react'
import { classes } from '../../componentes/classes'
import { Check } from '../../componentes/Check'
import { SimboloLogo } from '../../componentes/Logo'
import { conversa, documentos, simulacao } from '../../dados/conversa'
import { empresa } from '../../dados/empresa'
import { cores } from '../../estilos/cores'
import estilos from './Iphone.module.css'

function Mensagem({ children, minha }: { children: ReactNode; minha?: boolean }) {
  return (
    <p data-filme="mensagem" className={classes(estilos.mensagem, minha && estilos.minha)}>
      {children}
    </p>
  )
}

/** Mensagem com itens que vão sendo marcados. */
function Lista({ titulo, itens }: { titulo: string; itens: string[] }) {
  return (
    <div data-filme="mensagem" className={classes(estilos.mensagem, estilos.lista)}>
      <b>{titulo}</b>
      {itens.map((item) => (
        <div key={item} className={estilos.item}>
          <span className={estilos.marcador}>
            <span data-filme="marcado">
              <Check tamanho={18} fundo={cores.ouro} traco="#fff" />
            </span>
          </span>
          <span>{item}</span>
        </div>
      ))}
    </div>
  )
}

function BarraDeStatus() {
  return (
    <div className={estilos.status}>
      <span>9:41</span>
      <svg viewBox="0 0 66 14" width="62" height="13" fill="currentColor">
        <path d="M0 9h3v4H0zM5 6.5h3V13H5zM10 3.5h3V13h-3zM15 1h3v12h-3z" />
        <path d="M31 2.6c2.7 0 5.2 1 7 2.8l1.2-1.3A11.7 11.7 0 0 0 31 .8c-3.2 0-6.1 1.2-8.2 3.3L24 5.4a10 10 0 0 1 7-2.8zm0 4c1.6 0 3.1.6 4.2 1.7l1.3-1.3A7.8 7.8 0 0 0 31 4.8 7.8 7.8 0 0 0 25.5 7l1.3 1.3A6 6 0 0 1 31 6.6zm2.7 3.2L31 12.6l-2.7-2.8a3.8 3.8 0 0 1 5.4 0z" />
        <rect x="43.5" y="1.5" width="19" height="11" rx="3.2" fill="none" stroke="currentColor" opacity=".45" />
        <rect x="45" y="3" width="16" height="8" rx="2" />
        <path d="M64 5v4c.9-.3 1.5-1.1 1.5-2S64.9 5.3 64 5z" opacity=".5" />
      </svg>
    </div>
  )
}

/** Celular com a conversa de exemplo. Quem faz as mensagens aparecerem é animacao/cenaConversa.ts. */
export function Iphone() {
  return (
    <div className={estilos.aparelho} role="img" aria-label="Conversa de exemplo no celular, do primeiro contato ao registro do imóvel">
      <span className={classes(estilos.botao, estilos.acao)} />
      <span className={classes(estilos.botao, estilos.volumeMais)} />
      <span className={classes(estilos.botao, estilos.volumeMenos)} />
      <span className={classes(estilos.botao, estilos.ligar)} />

      <div className={estilos.corpo} aria-hidden="true">
        <div className={estilos.borda}>
          <div className={estilos.tela}>
            <div className={estilos.cabecalho}>
              <BarraDeStatus />
              <span className={estilos.ilha} />
              <div className={estilos.contato}>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke={cores.marcaMedia} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 5-7 7 7 7" />
                </svg>
                <span className={estilos.foto}>
                  <SimboloLogo tamanho={36} />
                </span>
                <span className={estilos.nome}>
                  <b>{empresa.nome}</b>
                  <small>online</small>
                </span>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke={cores.marcaMedia} strokeWidth="2" strokeLinejoin="round">
                  <path d="M6.6 3.5h3l1.6 4.3-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2 4.3 1.6v3c0 1.1-.9 2-2 2A15.9 15.9 0 0 1 4.6 5.5c0-1.1.9-2 2-2z" />
                </svg>
              </div>
            </div>

            <div className={estilos.conversa} data-filme="areaConversa">
              <div className={estilos.mensagens} data-filme="mensagens">
                <Mensagem minha>{conversa.pedido}</Mensagem>
                <Mensagem>{conversa.resposta}</Mensagem>
                <Lista titulo={conversa.listaDaSimulacao} itens={simulacao} />
                <Mensagem>{conversa.papeis}</Mensagem>
                <Lista titulo={conversa.listaDosDocumentos} itens={documentos} />
                <Mensagem minha>{conversa.enviado}</Mensagem>
                <Mensagem>{conversa.analise}</Mensagem>
                <Mensagem>{conversa.conforme}</Mensagem>
                <Mensagem>{conversa.contrato}</Mensagem>
                <div data-filme="mensagem" className={classes(estilos.mensagem, estilos.assinado)}>
                  <Check tamanho={36} fundo={cores.ouro} traco="#fff" />
                  <span>
                    <b>{conversa.assinado.titulo}</b>
                    <small>{conversa.assinado.texto}</small>
                  </span>
                </div>
                <Mensagem>{conversa.cartorio}</Mensagem>
                <Mensagem>{conversa.registrado}</Mensagem>
                <Mensagem minha>{conversa.final}</Mensagem>
                <span className={estilos.digitando} data-filme="digitando">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            </div>

            <div className={estilos.escrever}>
              <svg viewBox="0 0 24 24" width="24" height="24" stroke={cores.marcaMedia} strokeWidth="2.2" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              <span className={estilos.campo} data-filme="campo">
                Mensagem
              </span>
              <span className={estilos.enviar} data-filme="enviar">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 19V5M6 11l6-6 6 6" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
