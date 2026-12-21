import { empresa, horario, regiao, unidades, type Unidade } from './dados/empresa'
import { servicos } from './dados/servicos'

const { site } = empresa
const idEmpresa = `${site}#empresa`

const telefone = ({ whatsapp }: Unidade) => `+${whatsapp}`
const cidade = ({ cidade, estado }: Unidade) => ({
  '@type': 'City',
  name: cidade,
  containedInPlace: { '@type': 'State', name: estado },
})

const documental = {
  titulo: 'Assistência documental para imóveis',
  texto: 'Certidões, matrícula, escritura e registro do imóvel em cartório e prefeitura.',
}

/** Ficha da empresa no formato schema.org, que o Google, o Bing e as IAs leem. Só repete o que já está na página. */
export function fichaDaEmpresa() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${site}#site`,
        url: site,
        name: empresa.nome,
        inLanguage: 'pt-BR',
        publisher: { '@id': idEmpresa },
      },
      {
        '@type': 'Organization',
        '@id': idEmpresa,
        name: empresa.nome,
        alternateName: 'Belier',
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
          areaServed: [cidade(unidade), ...regiao.map((nome) => cidade({ ...unidade, cidade: nome }))],
          openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: horario.abre,
            closes: horario.fecha,
          },
          address: {
            '@type': 'PostalAddress',
            streetAddress: unidade.endereco,
            addressLocality: unidade.cidade,
            addressRegion: unidade.uf,
            postalCode: unidade.cep,
            addressCountry: 'BR',
          },
        })),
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
  <url><loc>${site}</loc></url>
</urlset>
`
