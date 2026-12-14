import { defineConfig } from 'astro/config'
import { loadEnv } from 'vite'
const env = loadEnv(process.env.NODE_ENV || 'production', process.cwd(), '')
const site = env.SITE_URL?.trim() || 'https://vidraart.com.br'
if (!/^https:\/\/[a-z0-9.-]+\/?$/i.test(site) || !new URL(site).hostname.includes('.'))
  throw Error('Use SITE_URL com origem HTTPS, sem caminho.')
export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
})
