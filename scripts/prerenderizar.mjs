// Coloca a página já pronta e a ficha da empresa dentro do dist/index.html, para abrir rápido e o Google e as IAs lerem
// sem JavaScript. Também gera o robots.txt e o sitemap.xml.
import { readFile, writeFile } from 'node:fs/promises'
import { fichaDaEmpresa, renderizar, robots, sitemap } from '../.ssr/servidor.js'

const dist = new URL('../dist/', import.meta.url)
const arquivo = new URL('index.html', dist)

const trocas = {
  '<!--pagina-->': renderizar(),
  '<!--ficha-->': `<script type="application/ld+json">${JSON.stringify(fichaDaEmpresa()).replaceAll('<', '\\u003c')}</script>`,
}

let html = await readFile(arquivo, 'utf8')
for (const [marca, conteudo] of Object.entries(trocas)) {
  if (!html.includes(marca)) throw new Error(`Não achei ${marca} no index.html`)
  html = html.replace(marca, () => conteudo)
}

await Promise.all([
  writeFile(arquivo, html),
  writeFile(new URL('robots.txt', dist), robots),
  writeFile(new URL('sitemap.xml', dist), sitemap),
])
console.log('Página pré-renderizada em dist/index.html, com robots.txt e sitemap.xml')
