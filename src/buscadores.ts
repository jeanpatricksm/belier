import { empresa, horario, regiao, unidades, type Unidade } from './dados/empresa'
import { guias } from './dados/guias'
import { paginas } from './dados/paginas'
import { privacidade } from './dados/privacidade'
import { quem } from './dados/quem'
import { servicos } from './dados/servicos'

const { site } = empresa
const idEmpresa = `${site}#empresa`

const telefone = ({ whatsapp }: Unidade) => `+${whatsapp}`
const cidade = ({ cidade, estado }: Unidade) => ({
  '@type': 'City',
  name: cidade,
  containedInPlace: { '@type': 'State', name: estado },
})

/** O atendimento pelo WhatsApp é para o país todo; as cidades entram também para as buscas locais. */
const brasil = { '@type': 'Country', name: 'Brasil' }
const vizinhas = regiao.map((nome) => cidade({ ...unidades[0], cidade: nome }))

/** O que a página aberta tem de próprio: "Quem é a Bélier" fala da empresa, e as outras, de um serviço que ela faz. */
function fichaDaPagina(slug?: string) {
  const pagina = paginas.find((pagina) => pagina.slug === slug)
  if (!pagina) return []
  const { titulo, resumo } = pagina
  const url = `${site}${slug}/`
  const ficha = {
    '@type': 'WebPage',
    '@id': url,
    url,
    name: titulo,
    description: resumo,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': `${site}#site` },
  }
  if (slug === quem.slug) return [{ ...ficha, '@type': 'AboutPage', mainEntity: { '@id': idEmpresa } }]
  if (slug === privacidade.slug || guias.find((guia) => guia.slug === slug)?.explicacao) return [ficha]
  return [
    { ...ficha, mainEntity: { '@id': `${url}#servico` } },
    {
      '@type': 'Service',
      '@id': `${url}#servico`,
      name: titulo.split(' | ')[0],
      description: resumo,
      provider: { '@id': idEmpresa },
      areaServed: [brasil, ...unidades.map(cidade), ...vizinhas],
    },
  ]
}

/** Ficha da empresa em JSON-LD (schema.org), que o Google, o Bing e as IAs leem. Só repete o que já está na página. */
export function fichaDaEmpresa(slug?: string) {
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
        email: empresa.email,
        sameAs: [`https://www.instagram.com/${empresa.instagram}/`],
        areaServed: [brasil, ...unidades.map(cidade)],
        contactPoint: unidades.map((unidade) => ({
          '@type': 'ContactPoint',
          contactType: 'customer service',
          telephone: telefone(unidade),
          areaServed: cidade(unidade),
          availableLanguage: 'pt-BR',
        })),
        makesOffer: servicos.map(({ titulo, texto }) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: titulo, description: texto },
        })),
      },
      // Só entra como lugar físico a unidade que tem endereço para receber o cliente.
      ...unidades
        .filter(({ endereco }) => endereco)
        .map((unidade) => ({
          '@type': 'FinancialService',
          '@id': `${site}#${unidade.uf.toLowerCase()}`,
          name: empresa.nome,
          alternateName: empresa.outrosNomes,
          url: site,
          image: `${site}img/capa.jpg`,
          telephone: telefone(unidade),
          email: empresa.email,
          parentOrganization: { '@id': idEmpresa },
          areaServed: [cidade(unidade), ...vizinhas],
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
      ...fichaDaPagina(slug),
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
${['', ...paginas.map(({ slug }) => `${slug}/`)].map((pagina) => `  <url><loc>${site}${pagina}</loc></url>`).join('\n')}
</urlset>
`
