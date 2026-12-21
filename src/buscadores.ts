import { empresa, horario, regiao, unidades, type Unidade } from './dados/empresa'
import { guias, type Guia } from './dados/guias'
import { servicos } from './dados/servicos'

const { site } = empresa
const idEmpresa = `${site}#empresa`

const telefone = ({ whatsapp }: Unidade) => `+${whatsapp}`
const cidade = ({ cidade, estado }: Unidade) => ({
  '@type': 'City',
  name: cidade,
  containedInPlace: { '@type': 'State', name: estado },
})

/** A cidade da unidade e as vizinhas que ela atende. */
const cidadesDe = (unidade: Unidade) => [cidade(unidade), ...regiao.map((nome) => cidade({ ...unidade, cidade: nome }))]

const documental = {
  titulo: 'Assistência documental para imóveis',
  texto: 'Certidões, matrícula, escritura e registro do imóvel em cartório e prefeitura.',
}

/** Ficha de uma página de assunto: diz qual serviço ela explica e que quem faz é a Bélier. */
function fichaDoGuia({ slug, titulo, resumo, chamada, destaque }: Guia) {
  const url = `${site}${slug}/`
  return [
    {
      '@type': 'WebPage',
      '@id': url,
      url,
      name: titulo,
      description: resumo,
      inLanguage: 'pt-BR',
      isPartOf: { '@id': `${site}#site` },
      mainEntity: { '@id': `${url}#servico` },
    },
    {
      '@type': 'Service',
      '@id': `${url}#servico`,
      name: `${chamada} ${destaque.replace('.', '')}`,
      description: resumo,
      provider: { '@id': idEmpresa },
      areaServed: cidadesDe(unidades[0]),
    },
  ]
}

/** Ficha da empresa em JSON-LD (schema.org), que o Google, o Bing e as IAs leem. Só repete o que já está na página. */
export function fichaDaEmpresa(guia?: Guia) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${site}#site`,
        url: site,
        name: empresa.nome,
        alternateName: empresa.outrosNomes,
        inLanguage: 'pt-BR',
        publisher: { '@id': idEmpresa },
      },
      {
        '@type': 'Organization',
        '@id': idEmpresa,
        name: empresa.nome,
        alternateName: empresa.outrosNomes,
        url: site,
        logo: `${site}img/icone-celular.png`,
        image: `${site}img/capa.jpg`,
        description: empresa.descricao,
        sameAs: [`https://www.instagram.com/${empresa.instagram}/`],
        areaServed: unidades.map(cidade),
        contactPoint: unidades.map((unidade) => ({
          '@type': 'ContactPoint',
          contactType: 'customer service',
          telephone: telefone(unidade),
          areaServed: cidade(unidade),
          availableLanguage: 'pt-BR',
        })),
        makesOffer: [...servicos, documental].map(({ titulo, texto }) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: titulo, description: texto },
        })),
      },
      // Só entra como lugar físico a unidade que tem endereço para receber o cliente.
      ...unidades
        .filter(({ endereco }) => endereco)
        .map((unidade) => ({
          '@type': 'LocalBusiness',
          '@id': `${site}#${unidade.uf.toLowerCase()}`,
          name: empresa.nome,
          url: site,
          image: `${site}img/capa.jpg`,
          telephone: telefone(unidade),
          parentOrganization: { '@id': idEmpresa },
          areaServed: cidadesDe(unidade),
          hasMap: unidade.mapa,
          geo: { '@type': 'GeoCoordinates', ...unidade.posicao },
          openingHoursSpecification: horario.turnos.map((turno) => ({
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            ...turno,
          })),
          address: {
            '@type': 'PostalAddress',
            streetAddress: unidade.endereco,
            addressLocality: unidade.cidade,
            addressRegion: unidade.uf,
            postalCode: unidade.cep,
            addressCountry: 'BR',
          },
        })),
      ...(guia ? fichaDoGuia(guia) : []),
    ],
  }
}

/** Libera todos os robôs, inclusive os das IAs (ChatGPT, Claude, Perplexity, Gemini). */
export const robots = `User-agent: *
Allow: /

Sitemap: ${site}sitemap.xml
`

export const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['', ...guias.map(({ slug }) => `${slug}/`)].map((pagina) => `  <url><loc>${site}${pagina}</loc></url>`).join('\n')}
</urlset>
`
