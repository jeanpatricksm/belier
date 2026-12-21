import { createRoot, hydrateRoot } from 'react-dom/client'
import { guias } from './dados/guias'
import { Site } from './Site'
import './estilos/global.css'

const raiz = document.getElementById('raiz')
if (!raiz) throw new Error('Faltou o elemento #raiz no index.html')

const site = <Site guia={guias.find(({ slug }) => window.location.pathname.split('/').includes(slug))} />

// No site publicado a página já vem pronta no HTML; no desenvolvimento ela é montada aqui.
if (raiz.firstElementChild) hydrateRoot(raiz, site)
else createRoot(raiz).render(site)
