// Planejamento editorial. Não importar em rotas, menus, formulários ou sitemap.
import type { City } from './site'
import type { Service } from './services'
export const reviewCoverage = [
  'Senador Canedo',
  'Trindade',
  'Goianira',
  'Hidrolândia',
  'Abadia de Goiás',
  'Aragoiânia',
  'Santo Antônio de Goiás',
  'Nerópolis',
]
export const reviewServices = ['Guarda-corpos', 'Divisórias de vidro']
export const candidateSlugs = [
  'box-para-banheiro',
  'portas-de-vidro',
  'espelhos-sob-medida',
  'manutencao-de-vidros',
]
export function proposedPath(city: City, service: Service) {
  if (!candidateSlugs.includes(service.slug)) return undefined
  return '/' + city.slug + '/' + service.slug + '/'
}
