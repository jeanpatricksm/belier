// Coloca cada página já pronta, com a ficha da empresa, dentro do dist, para abrir rápido e o Google e as IAs lerem sem
// JavaScript: a inicial em dist/index.html e as de dados/guias.ts em dist/{slug}/index.html. Gera também o robots.txt e o
// sitemap.xml.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { empresa, fichaDaEmpresa, guias, renderizar, robots, sitemap } from '../.ssr/servidor.js'

const dist = new URL('../dist/', import.meta.url)
const modelo = await readFile(new URL('index.html', dist), 'utf8')

function montar(trocas) {
  let html = modelo
  for (const [de, para] of trocas) {
    if (!html.includes(de)) throw new Error(`Não achei no index.html: ${de}`)
    html = html.replaceAll(de, () => para)
  }
  return html
}

const conteudo = (guia) => [
  ['<!--pagina-->', renderizar(guia)],
  ['<!--ficha-->', `<script type="application/ld+json">${JSON.stringify(fichaDaEmpresa(guia)).replaceAll('<', '\\u003c')}</script>`],
]

const cabecalho = ({ slug, titulo, resumo }) => [
  [`<title>${empresa.titulo}</title>`, `<title>${titulo}</title>`],
  [`name="description" content="${empresa.resumo}"`, `name="description" content="${resumo}"`],
  [`rel="canonical" href="${empresa.site}"`, `rel="canonical" href="${empresa.site}${slug}/"`],
  [`property="og:url" content="${empresa.site}"`, `property="og:url" content="${empresa.site}${slug}/"`],
  [`property="og:title" content="${empresa.nome}"`, `property="og:title" content="${titulo}"`],
  [`property="og:description" content="${empresa.descricao}"`, `property="og:description" content="${resumo}"`],
]

for (const guia of guias) {
  const pasta = new URL(`${guia.slug}/`, dist)
  await mkdir(pasta, { recursive: true })
  await writeFile(new URL('index.html', pasta), montar([...cabecalho(guia), ...conteudo(guia)]))
}
await writeFile(new URL('index.html', dist), montar(conteudo()))
await writeFile(new URL('robots.txt', dist), robots)
await writeFile(new URL('sitemap.xml', dist), sitemap)
console.log(`${guias.length + 1} páginas prontas em dist/, com robots.txt e sitemap.xml`)
