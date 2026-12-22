// Coloca cada página já pronta, com a ficha da empresa, dentro do dist, para abrir rápido e o Google e as IAs lerem sem
// JavaScript: a inicial em dist/index.html e as de dados/paginas.ts em dist/{slug}/index.html. Gera também o robots.txt e o
// sitemap.xml, e deixa um desvio em cada endereço antigo.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { empresa, enderecosAntigos, fichaDaEmpresa, paginas, renderizar, robots, sitemap } from '../.ssr/servidor.js'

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

const conteudo = (slug) => [
  ['<!--pagina-->', renderizar(slug)],
  ['<!--ficha-->', `<script type="application/ld+json">${JSON.stringify(fichaDaEmpresa(slug)).replaceAll('<', '\\u003c')}</script>`],
]

const cabecalho = ({ slug, titulo, resumo }) => [
  [`<title>${empresa.titulo}</title>`, `<title>${titulo}</title>`],
  [`name="description" content="${empresa.resumo}"`, `name="description" content="${resumo}"`],
  [`rel="canonical" href="${empresa.site}"`, `rel="canonical" href="${empresa.site}${slug}/"`],
  [`property="og:url" content="${empresa.site}"`, `property="og:url" content="${empresa.site}${slug}/"`],
  [`property="og:title" content="${empresa.nome}"`, `property="og:title" content="${titulo}"`],
  [`property="og:description" content="${empresa.descricao}"`, `property="og:description" content="${resumo}"`],
]

for (const pagina of paginas) {
  const pasta = new URL(`${pagina.slug}/`, dist)
  await mkdir(pasta, { recursive: true })
  await writeFile(new URL('index.html', pasta), montar([...cabecalho(pagina), ...conteudo(pagina.slug)]))
}
for (const [antigo, novo] of Object.entries(enderecosAntigos)) {
  const pasta = new URL(`${antigo}/`, dist)
  await mkdir(pasta, { recursive: true })
  const desvio = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <title>${empresa.nome}</title>
    <link rel="canonical" href="${empresa.site}${novo}/" />
    <meta http-equiv="refresh" content="0; url=/${novo}/" />
  </head>
  <body><a href="/${novo}/">Esta página mudou de endereço</a></body>
</html>
`
  await writeFile(new URL('index.html', pasta), desvio)
}
await writeFile(new URL('index.html', dist), montar(conteudo()))
await writeFile(new URL('robots.txt', dist), robots)
await writeFile(new URL('sitemap.xml', dist), sitemap)
console.log(`${paginas.length + 1} páginas prontas em dist/, com robots.txt e sitemap.xml`)
