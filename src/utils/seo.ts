import { company, cities, coverage, nav, privacy } from '../data/site'
import { profile } from '../data/config'
import { services, type Service } from '../data/services'
import { photo } from '../data/photos'
export const paths = [
  ...nav.map(([url]) => url),
  privacy,
  ...services.map((s) => s.url),
  ...cities.map((c) => c.url),
]
export function metadata(
  path: string,
  title: string,
  description: string,
  label: string,
  image: number,
  service?: Service,
) {
  const absolute = (v: string) => new URL(v, import.meta.env.SITE || 'http://localhost:4321').href
  const url = absolute(path)
  const parent = nav.find(([v]) => v !== '/' && v !== path && path.startsWith(v))
  const crumbs = path === '/' ? [] : [nav[0], ...(parent ? [parent] : []), [path, label]]
  const business = { '@id': absolute('/#empresa') }
  const website = { '@id': absolute('/#website') }
  const areaServed = coverage.map((c) => ({
    '@type': 'City',
    name: c.name,
    containedInPlace: { '@type': 'State', name: 'Goiás' },
  }))
  const p = photo(image)
  const mainImage = { '@type': 'ImageObject', url: absolute(p.src), caption: p.alt, width: p.w, height: p.h }
  const graph = [
    {
      ...business,
      '@type': ['Organization', 'LocalBusiness'],
      name: company.name,
      url: absolute('/'),
      description: company.intro,
      telephone: '+' + company.number,
      areaServed,
      image: mainImage,
      logo: { '@type': 'ImageObject', url: absolute('/media/vidraart.webp'), width: 480, height: 320 },
      sameAs: profile ? [profile] : undefined,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+' + company.number,
        contactType: 'Orçamentos',
        availableLanguage: 'pt-BR',
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Vidros e esquadrias',
        itemListElement: services.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.name, url: absolute(s.url) },
        })),
      },
    },
    {
      ...website,
      '@type': 'WebSite',
      name: company.name,
      url: absolute('/'),
      publisher: business,
      inLanguage: 'pt-BR',
    },
    {
      '@type': 'WebPage',
      url,
      name: title,
      description,
      inLanguage: 'pt-BR',
      isPartOf: website,
      primaryImageOfPage: mainImage,
      about: business,
    },
    ...(service
      ? [
          {
            '@type': 'Service',
            name: service.name,
            serviceType: service.name,
            description: service.description,
            provider: business,
            url,
            areaServed,
            image: mainImage,
          },
        ]
      : []),
    ...(crumbs.length
      ? [
          {
            '@type': 'BreadcrumbList',
            itemListElement: crumbs.map(([href, name], i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name,
              item: absolute(href),
            })),
          },
        ]
      : []),
  ]
  return {
    url,
    crumbs,
    og: mainImage.url,
    json: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c'),
  }
}
