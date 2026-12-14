function checked(value: string | undefined, pattern: RegExp) {
  if (!value) return ''
  if (!pattern.test(value))
    throw Error('Configuração inválida. Confira os links e identificadores no ambiente.')
  return value
}
const https = /^https:\/\/[^\s<>"]+$/i
export const profile = checked(
  import.meta.env.GOOGLE_BUSINESS_PROFILE_URL || 'https://share.google/oTO5d3LXqJgI06kAx',
  https,
)
export const reviews = checked(import.meta.env.GOOGLE_REVIEW_URL, https)
export const tracking = {
  gtm: checked(import.meta.env.GTM_ID, /^GTM-[A-Z0-9]+$/),
  ga: checked(import.meta.env.GA4_ID, /^G-[A-Z0-9]+$/),
  ads: checked(import.meta.env.GOOGLE_ADS_CONVERSION_ID, /^AW-\d+$/),
  label: checked(import.meta.env.GOOGLE_ADS_CONVERSION_LABEL, /^[\w-]+$/),
}
export const enabled = Boolean(tracking.gtm || tracking.ga || tracking.ads)
const preview =
  import.meta.env.SITE_PREVIEW === 'true' ||
  import.meta.env.VERCEL_ENV === 'preview' ||
  (import.meta.env.CF_PAGES === '1' && import.meta.env.CF_PAGES_BRANCH !== 'main')
export const live = !!import.meta.env.SITE && import.meta.env.PROD && !preview
