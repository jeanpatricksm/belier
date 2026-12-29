import { createRoot, hydrateRoot } from 'react-dom/client'
import { paginas } from './dados/paginas'
import { iniciarMedicao } from './medicao'
import { Site } from './Site'
import './estilos/global.css'
import './estilos/passagem.css'

const raiz = document.getElementById('raiz')
if (!raiz) throw new Error('Faltou o elemento #raiz no index.html')

const site = <Site slug={paginas.find(({ slug }) => window.location.pathname.split('/').includes(slug))?.slug} />

// No site publicado a página já vem pronta no HTML; no desenvolvimento ela é montada aqui.
if (raiz.firstElementChild) hydrateRoot(raiz, site)
else createRoot(raiz).render(site)

iniciarMedicao()

// Avisa os estilos se a pessoa saiu da página já rolada (passagem entre páginas, estilos/passagem.css).
window.addEventListener('pageswap', () => document.documentElement.toggleAttribute('data-rolada', window.scrollY > 40))
