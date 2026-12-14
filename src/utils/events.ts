declare global {
  interface Window {
    dataLayer: unknown[]
  }
}
const body = document.body
const tags = JSON.parse(body.dataset.tags || '{}') as Record<string, string>
window.dataLayer ||= []
function gtag(..._args: unknown[]) {
  window.dataLayer.push(arguments)
}
const denied = {
  ad_storage: 'denied',
  analytics_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
}
let active = false
const route = document.querySelector<HTMLLinkElement>('link[rel=canonical]') ? location.pathname : '/404/'
function getPreference() {
  try {
    return localStorage.getItem('vidraart-consent')
  } catch {
    return null
  }
}
function activate() {
  if (active) return
  active = true
  const url = new URL(route, location.origin)
  const query = new URLSearchParams(location.search)
  const attribution: Record<string, string> = {}
  for (const key of [
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_term',
    'utm_content',
    'gclid',
    'gbraid',
    'wbraid',
  ]) {
    const value = query.get(key)
    if (value && /^[\p{L}\d_.~+ -]{1,180}$/u.test(value)) {
      url.searchParams.set(key, value)
      attribution[key] = value
    }
  }
  gtag('consent', 'update', {
    ...denied,
    analytics_storage: 'granted',
    ad_storage: 'granted',
    ad_user_data: 'granted',
  })
  gtag('set', { page_location: url.href, page_referrer: '', allow_ad_personalization_signals: false })
  window.dataLayer.push({ event: 'measurement_allowed', attribution })
  const script = document.createElement('script')
  script.async = true
  if (tags.gtm) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + tags.gtm
  } else {
    gtag('js', new Date())
    if (tags.ga) gtag('config', tags.ga, { send_page_view: true })
    if (tags.ads) gtag('config', tags.ads)
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + (tags.ga || tags.ads)
  }
  document.head.append(script)
}
const consent = document.getElementById('cookies')
if (consent) {
  gtag('consent', 'default', denied)
  const preference = getPreference()
  if (preference === 'yes') activate()
  consent.hidden = !!preference
  document.getElementById('preferences')!.onclick = () => {
    consent.hidden = false
    consent.querySelector('button')!.focus()
  }
  consent.querySelectorAll('button').forEach(
    (button) =>
      (button.onclick = () => {
        const choice = button.dataset.choice!
        try {
          localStorage.setItem('vidraart-consent', choice)
        } catch {}
        consent.hidden = true
        if (choice === 'yes') {
          const first = !active
          activate()
          if (first && body.dataset.service) track('service_view', 'pagina')
        } else if (active) {
          gtag('consent', 'update', denied)
          location.reload()
        }
      }),
  )
}
export function track(
  event: string,
  position: string,
  service = body.dataset.service,
  city = body.dataset.city,
) {
  if (consent && !active) return
  const params = {
    service: service || 'geral',
    city: city || 'regional',
    page: route,
    position,
    interaction: event,
  }
  window.dataLayer.push({ event, ...params })
  if (!active || tags.gtm) return
  if (tags.ga) gtag('event', event, { ...params, send_to: tags.ga })
  if (tags.ads && tags.label && event === 'quote_form_submit') {
    const key = 'vidraart-quote'
    try {
      if (sessionStorage.getItem(key)) return
      sessionStorage.setItem(key, '1')
    } catch {}
    gtag('event', 'conversion', { send_to: tags.ads + '/' + tags.label })
  }
}
document.addEventListener('click', (e) => {
  const item = (e.target as Element).closest<HTMLElement>('[data-event]')
  if (item) track(item.dataset.event!, item.dataset.position!)
})
if (body.dataset.service) track('service_view', 'pagina')
