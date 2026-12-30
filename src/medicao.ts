import { empresa, saudacao } from './dados/empresa'

/** Código do Google Analytics (Administrador > Fluxos de dados), "G-" e letras. Sem ele, o site no ar não mede nem mostra o aviso. */
const codigo: string = 'G-QKSVBCWC9P'

/** No desenvolvimento nada é enviado: o que seria contado fica em `dataLayer`, no console do navegador. */
const ligada = codigo !== '' || import.meta.env.DEV

const chave = 'medicao'
const cookies = ['_ga', `_ga_${codigo.replace('G-', '')}`]

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

/** O Google só entende o `arguments` original, não uma lista comum. */
function gtag(..._dados: unknown[]) {
  window.dataLayer ??= []
  window.dataLayer.push(arguments)
}

// Em janela anônima o navegador pode bloquear o localStorage: aí a escolha vale só até fechar a página.
let escolha: string | null = null

function lerEscolha() {
  try {
    escolha ??= localStorage.getItem(chave)
  } catch {}
  return escolha
}

function guardarEscolha(valor: 'sim' | 'nao') {
  escolha = valor
  try {
    localStorage.setItem(chave, valor)
  } catch {}
}

export const recusou = () => lerEscolha() === 'nao'

/** A pessoa ainda não respondeu ao aviso. */
export const faltaResponder = () => ligada && lerEscolha() === null

type Clique = { botao: string; secao: string }

/** O botão que abriu a janela "Com qual cidade você quer falar?". */
let origem: Clique | undefined

/**
 * Conta todo clique em link, botão ou pergunta que esteja dentro de um `data-secao`, no evento `clique`.
 * A ida para o WhatsApp conta também no evento `whatsapp`, com a cidade, o assunto e o botão de onde a pessoa saiu.
 */
function aoClicar({ target }: MouseEvent) {
  if (recusou() || !(target instanceof Element)) return
  const alvo = target.closest<HTMLElement>('a, button, summary')
  const secao = alvo?.closest<HTMLElement>('[data-secao]')?.dataset.secao
  if (!alvo || !secao) return

  // o Analytics corta os textos em 100 letras
  const botao = (alvo.dataset.botao ?? alvo.ariaLabel ?? alvo.innerText).replace(/\s+/g, ' ').trim().slice(0, 100)
  const clique: Clique = { botao, secao }
  gtag('event', 'clique', clique)

  if (!(alvo instanceof HTMLAnchorElement) || alvo.hostname !== 'wa.me') return
  const cidade = alvo.dataset.unidade
  if (!cidade) {
    origem = clique
    return
  }
  const mensagem = new URL(alvo.href).searchParams.get('text')
  gtag('event', 'whatsapp', {
    ...(alvo.closest('dialog') ? origem : clique),
    cidade,
    assunto: mensagem?.replace(saudacao, '').trim() || 'Sem assunto',
  })
}

let iniciada = false

/** Começa a contar, a menos que a pessoa tenha recusado. Só para audiência: nada de anúncio nem de perfil. */
export function iniciarMedicao() {
  if (!ligada || iniciada || recusou()) return
  iniciada = true
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' })
  gtag('js', new Date())
  gtag('config', codigo, { allow_google_signals: false, allow_ad_personalization_signals: false })
  // antes dos outros cliques da página, que podem abrir a janela das cidades ou sair do site
  document.addEventListener('click', aoClicar, { capture: true })

  if (window.location.hostname !== new URL(empresa.site).hostname) return
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${codigo}`
  document.head.append(script)
}

/** Guarda a resposta da pessoa neste navegador. Ao recusar, para na hora e apaga os cookies. */
export function responder(contar: boolean) {
  guardarEscolha(contar ? 'sim' : 'nao')
  Object.assign(window, { [`ga-disable-${codigo}`]: !contar })
  if (contar) iniciarMedicao()
  else for (const nome of cookies) document.cookie = `${nome}=; max-age=0; path=/; domain=${window.location.hostname}`
}
