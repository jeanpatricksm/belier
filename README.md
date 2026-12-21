# Bélier

Página de apresentação da Bélier, correspondente CAIXA e assistente documental em Curitiba e Balneário Piçarras.

Página no ar: https://belier.com.br/

Feita com React, TypeScript e Vite.

## Como rodar

Precisa do [Node](https://nodejs.org) 24 ou mais novo.

```bash
npm install       # só na primeira vez
npm run dev       # abre a página e atualiza a cada alteração
npm run build     # confere os tipos e gera a versão final em dist/
npm run preview   # abre a versão final
```

Todo push na `main` publica a página sozinho, pelo GitHub Actions.

## Onde fica cada coisa

| Pasta | O que tem |
| --- | --- |
| `src/dados/` | Textos, telefones, serviços e dúvidas. Para mudar conteúdo, é só aqui |
| `src/secoes/` | Cada parte da página, com o estilo ao lado |
| `src/secoes/Hero/animacao/` | Animação do iPhone e do trajeto. Tempos e frases ficam em `roteiro.ts` |
| `src/componentes/` | Peças repetidas: botão, título, logo, ícones |
| `src/desenhos/` | Ilustrações dos serviços e do carrossel |
| `src/estilos/` | Cores e estilo geral |
| `public/img/` | Ícone da aba e imagem que aparece ao compartilhar o link |

## Commits

Seguem o [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/): `feat:`, `fix:`, `refactor:`, `docs:`, `style:`, `ci:`.

## Logo e cores

- O cifrão da marca fica em `src/componentes/cifrao.ts`: com riscos para tamanhos grandes e liso para os pequenos. O logo fica em `src/componentes/Logo.tsx`: em pé, com a frase embaixo (`LogoCompleto`), ou sem a frase e com o nome maior, para o menu (`Logo`).
- As cores ficam em `src/estilos/global.css`.

## Google e IAs

- Título e resumo do resultado de busca ficam em `src/dados/empresa.ts`.
- As páginas de assunto (financiamento, construção e documentação) ficam em `src/dados/guias.ts`, e a "Quem é a Bélier" em `src/dados/quem.ts`. Cada uma vira um endereço próprio (`src/dados/paginas.ts`).
- A ficha da empresa em JSON-LD (schema.org), o `robots.txt` e o `sitemap.xml` saem de `src/buscadores.ts` no `npm run build`.
- `public/google12db5ed4e57f161e.html` prova ao Search Console que o site é da Bélier, e o outro `.txt` em `public/` é a chave do IndexNow (Bing). Não apagar.
- Os textos com `fonte` usam regras da CAIXA. Ao conferir de novo, atualizar `conferidoEm` em `src/dados/fontes.ts`.
