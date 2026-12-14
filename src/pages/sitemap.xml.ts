import { paths } from '../utils/seo'
import { live } from '../data/config'
export function GET() {
  const entries = live
    ? paths.map((path) => '<url><loc>' + new URL(path, import.meta.env.SITE).href + '</loc></url>').join('')
    : ''
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      entries +
      '</urlset>',
    { headers: { 'Content-Type': 'application/xml' } },
  )
}
