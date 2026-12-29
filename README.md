# Bélier

Página de apresentação da Bélier, correspondente CAIXA em Balneário Piçarras e Curitiba.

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
| `src/Estrutura.tsx` | O que toda página tem: menu, cartões dos serviços, contato e rodapé |
| `src/secoes/` | Cada parte da página, com o estilo ao lado |
| `src/secoes/Hero/animacao/` | Animação do iPhone e do trajeto. Tempos e títulos ficam em `roteiro.ts`, e a conversa em `src/dados/conversa.ts` |
| `src/componentes/` | Peças repetidas: botão, título, logo, ícones |
| `src/desenhos/` | Ilustrações dos serviços e do carrossel |
| `src/estilos/` | Cores e estilo geral |
| `public/` | Ícone da aba (`favicon.ico` e `favicon.png`) e, em `img/`, o cifrão em 3D e a imagem que aparece ao compartilhar o link |

## Commits

Seguem o [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/): `feat:`, `fix:`, `refactor:`, `docs:`, `style:`, `ci:`.

## Logo e cores

- O logo usa o cifrão em 3D: `public/img/cifrao.webp`, com os riscos do chifre, para tamanhos grandes, e `cifrao-liso.webp` para os pequenos. O logo do menu e do rodapé, sem a frase, fica em `src/componentes/Logo.tsx`.
- O desenho plano do cifrão, em `src/componentes/cifrao.ts`, só aparece nas moedas da animação.
- As imagens em 3D saem do projeto `belier-video` (`python ferramentas/logo3d.py`), que fica fora deste repositório.
- `public/img/assinatura.png` é o logo da assinatura de e-mail. Nenhuma página usa, mas os e-mails já enviados buscam a imagem nesse endereço: não apagar nem mudar o nome.
- O ícone da aba precisa ser ICO ou PNG: o Google não lista SVG entre os formatos aceitos na busca.
- As cores ficam em `src/estilos/global.css`.

## Google e IAs

- Título e resumo do resultado de busca ficam em `src/dados/empresa.ts`.
- As páginas de assunto (financiamento, construção, documentação, consignado, leilão, garantia e FGTS) ficam em `src/dados/guias.ts`, a "Outros serviços" em `src/dados/outros.ts` e a "Quem é a Bélier" em `src/dados/quem.ts`. Cada uma vira um endereço próprio (`src/dados/paginas.ts`).
- A ficha da empresa em JSON-LD (schema.org), o `robots.txt` e o `sitemap.xml` saem de `src/buscadores.ts` no `npm run build`.
- `public/google12db5ed4e57f161e.html` prova ao Search Console que o site é da Bélier, e o outro `.txt` em `public/` é a chave do IndexNow (Bing). Não apagar.
- Os textos com `fonte` usam regras da CAIXA. Ao conferir de novo, atualizar `conferidoEm` em `src/dados/fontes.ts`.

## Visitas e cliques

- A contagem usa o Google Analytics e fica em `src/medicao.ts`. Sem o `codigo` preenchido, o site no ar não conta nada nem mostra o aviso.
- `clique`: todo link, botão ou pergunta dentro de um `data-secao`, com `botao` e `secao`. Parte nova da página precisa de um `data-secao` para entrar na conta.
- `whatsapp`: a ida para a conversa, com `cidade`, `assunto` e o botão de origem. É o resultado principal.
- `botao`, `secao`, `cidade` e `assunto` precisam estar cadastrados no Analytics como dimensões personalizadas, com esses nomes.
- O aviso fica em `src/componentes/Aviso.tsx` e a página de privacidade em `src/dados/privacidade.ts`. Ao mudar o que é contado, atualizar a página.
- Para testar, `npm run dev` e olhar `dataLayer` no console: nada é enviado fora de belier.com.br.
