import { live } from '../data/config'
export function GET() {
  return new Response(
    'User-agent: *\n' +
      (live ? 'Allow: /\nSitemap: ' + new URL('/sitemap.xml', import.meta.env.SITE).href : 'Disallow: /') +
      '\n',
  )
}
