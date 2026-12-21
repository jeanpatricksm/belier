import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { empresa } from './src/dados/empresa.ts'

/** Preenche no index.html os textos que o Google e o WhatsApp leem, a partir de src/dados/empresa.ts. */
const cabecalho: Plugin = {
  name: 'cabecalho',
  transformIndexHtml: (html) =>
    html
      .replaceAll('%NOME%', empresa.nome)
      .replaceAll('%TITULO%', empresa.titulo)
      .replaceAll('%RESUMO%', empresa.resumo)
      .replaceAll('%DESCRICAO%', empresa.descricao)
      .replaceAll('%SITE%', empresa.site),
}

export default defineConfig({
  base: './',
  plugins: [react(), cabecalho],
})
