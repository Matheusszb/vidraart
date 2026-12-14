import { chromium } from 'playwright'
import { AxeBuilder } from '@axe-core/playwright'
import { preview } from 'astro'
import { readdir, readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
const server = await preview({ server: { host: '127.0.0.1', port: 4365 }, logLevel: 'error' })
const origin = 'http://127.0.0.1:' + server.port
const browser = await chromium.launch()
const failures = new Set()
function check(ok, msg) {
  if (!ok) failures.add(msg)
}
try {
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  await context.route('**/*', (route) =>
    route.request().url().startsWith(origin) ? route.continue() : route.abort(),
  )
  const page = await context.newPage()
  page.setDefaultTimeout(5500)
  page.on('pageerror', (e) => failures.add(e.message))
  page.on('response', (r) => {
    if (r.status() >= 400 && !r.url().includes('/inexistente/')) failures.add(r.url())
  })
  const routes = (await readdir('dist', { recursive: true }))
    .filter((p) => p.endsWith('index.html'))
    .map((p) => '/' + p.replaceAll('\\', '/').replace('index.html', ''))
  const robots = await readFile('dist/robots.txt', 'utf8'),
    sitemap = await readFile('dist/sitemap.xml', 'utf8')
  const live = robots.includes('Allow: /')
  const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
  check(listed.length === (live ? routes.length : 0), 'sitemap size')
  const unique = { title: new Set(), description: new Set(), heading: new Set() }
  const linked = new Set(),
    external = new Set()
  const widths = [320, 375, 390, 430, 768, 1024, 1440, 1920]
  const events = () => page.evaluate(() => window.dataLayer.map((e) => e.event))
  const axe = async (path) => {
    const report = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    for (const v of report.violations)
      failures.add(path + ' ' + v.id + ' ' + v.nodes[0].target + ' ' + v.nodes[0].failureSummary)
  }
  for (const path of routes) {
    const res = await page.goto(origin + path)
    if (await page.locator('#cookies:visible').count()) await page.click('[data-choice=yes]')
    assert.equal(res.status(), 200)
    const data = await page.evaluate(() => {
      const meta = (name) => document.querySelector('meta[name="' + name + '"]').content
      const canonical = document.querySelector('link[rel=canonical]').href
      const graph = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)[
        '@graph'
      ]
      const links = [...document.querySelectorAll('a[href]')].map((a) => a.href)
      return {
        links,
        canonical,
        graph,
        robots: meta('robots'),
        title: document.title,
        description: meta('description'),
        heading: document.querySelector('h1').textContent,
        count: document.querySelectorAll('h1').length,
        imgs: [...document.images].every(
          (i) => i.hasAttribute('alt') && i.width >= 0 && i.hasAttribute('width') && i.hasAttribute('height'),
        ),
      }
    })
    for (const [key, set] of Object.entries(unique)) {
      check(data[key] && !set.has(data[key]), 'duplicate ' + key + ' ' + path)
      set.add(data[key])
    }
    check(data.count === 1 && data.imgs, 'markup ' + path)
    const business = data.graph.find((entry) => entry['@type'].includes('LocalBusiness'))
    const areas = business.areaServed.map((area) => area.name)
    check(new Set(areas).size === 10, 'areaServed ' + path)
    check(data.links.includes(business.sameAs[0]), 'Google Business Profile ' + path)
    if (path === '/') {
      assert.equal(await page.locator('.google-profile a').first().getAttribute('href'), business.sameAs[0])
      const options = await page.locator('[name=cidade] option').allTextContents()
      assert.deepEqual(options.map((item) => item.trim()), ['Selecione', ...areas, 'Outra cidade'])
      assert.deepEqual(areas.slice(0, 2), ['Goiânia', 'Aparecida de Goiânia'])
      assert.deepEqual(await page.locator('.areas li').allTextContents(), areas.slice(2))
    }
    check(
      data.robots.startsWith(live ? 'index' : 'noindex') && new URL(data.canonical).pathname === path,
      'canonical ' + path,
    )
    if (live)
      check(
        listed.includes(data.canonical) && robots.includes(new URL(data.canonical).origin + '/sitemap.xml'),
        'map ' + path,
      )
    check(
      data.graph.some((g) => g.url === data.canonical && g['@type'] === 'WebPage'),
      'webpage ' + path,
    )
    if (path !== '/')
      check(
        data.graph.some((g) => g['@type'] === 'BreadcrumbList'),
        'crumb ' + path,
      )
    if (path.startsWith('/servicos/') && path !== '/servicos/') {
      assert.deepEqual(data.graph.find((g) => g['@type'] === 'Service').areaServed, business.areaServed)
      check(
        data.graph.some((g) => g['@type'] === 'Service'),
        'service ' + path,
      )
      check((await events()).filter((e) => e === 'service_view').length === 1, 'service_view ' + path)
    }
    for (const href of data.links) {
      const u = new URL(href)
      if (u.origin === origin) {
        linked.add(u.pathname)
        check(routes.includes(u.pathname), 'broken ' + href)
        if (u.hash && u.pathname === path)
          check((await page.locator(u.hash).count()) === 1, 'fragment ' + href)
      } else {
        external.add(u.origin === 'null' ? href : u.origin)
        if (u.host === 'wa.me')
          check(
            u.pathname === '/5562981023167' && u.searchParams.get('text')?.startsWith('Olá!'),
            'whatsapp ' + href,
          )
        if (u.protocol === 'tel:') check(href === 'tel:+5562981023167', 'phone ' + href)
      }
    }
    for (const width of widths) {
      await page.setViewportSize({ width, height: width < 500 ? 800 : 920 })
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
      check(overflow <= 1, path + ' ' + width + ' overflow ' + overflow)
    }
    await axe(path)
  }
  for (const path of routes) check(linked.has(path), 'orphan ' + path)
  console.log(
    routes.length,
    'rotas',
    routes.length * widths.length,
    'combinações de tela',
    Array.from(external),
    live ? 'indexável' : 'prévia',
  )
  assert.equal((await page.goto(origin + '/inexistente/')).status(), 404)
  assert.match(await page.title(), /não encontrada/)
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(origin + '/')
  await axe('mobile')
  await page.evaluate(async () => {
    const sources = [...document.querySelectorAll('source')].flatMap((s) =>
      s.srcset.split(', ').map((v) => v.split(' ')[0]),
    )
    await Promise.all(
      [...new Set(sources)].map((src) => {
        const img = new Image()
        img.src = src
        return img.decode()
      }),
    )
  })
  await page.click('.controls button:last-of-type')
  assert.equal(await page.textContent('#counter'), '02')
  await page.click('#hamburger')
  await page.click('#subtoggle')
  await page.click('#submenu a')
  await page.waitForURL('**/servicos/box-para-banheiro/')
  assert.equal(await page.inputValue('[name=servico]'), 'box-para-banheiro')
  await page.click('header .btn')
  check((await events()).includes('quote_button_click'), 'header')
  await page.evaluate(() => {
    window.open = (url) => {
      window.sample = url
    }
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-event]')) e.preventDefault()
    })
  })
  await page.click('.mobile-wa')
  await page.click('.mobile-contact a:first-child')
  await page.click('form button[type=submit]')
  assert.equal(await page.evaluate(() => window.sample), undefined)
  await page.fill('[name=nome]', 'João & Ana')
  await page.selectOption('[name=cidade]', 'outra')
  await page.fill('[name=outra]', 'Cidade Teste')
  await page.fill('[name=bairro]', 'Bairro Teste')
  await page.selectOption('[name=imovel]', 'Residencial')
  await page.fill('[name=descricao]', 'Box #1 + espelho? 50%')
  await page.click('form button[type=submit]')
  const url = new URL(await page.evaluate(() => window.sample))
  assert.equal(url.origin + url.pathname, 'https://wa.me/5562981023167')
  for (const term of ['João & Ana', 'Cidade Teste', 'Box para banheiro', 'Box #1 + espelho? 50%'])
    assert(url.searchParams.get('text').includes(term))
  const raw = await page.evaluate(() => JSON.stringify(window.dataLayer))
  assert(!/João|Cidade Teste|Bairro Teste|50%/.test(raw))
  for (const e of ['phone_click', 'whatsapp_click', 'quote_form_submit'])
    assert.equal((await events()).filter((x) => x === e).length, 1)
  await page.selectOption('[name=cidade]', 'santo-antonio-de-goias')
  await page.click('form button[type=submit]')
  const regional = new URL(await page.evaluate(() => window.sample))
  assert(regional.searchParams.get('text').includes('Cidade: Santo Antônio de Goiás'))
  assert(!regional.searchParams.get('text').includes('Cidade Teste'))
  await page.goto(origin + '/areas-de-atendimento/aparecida-de-goiania/')
  assert.equal(await page.inputValue('[name=cidade]'), 'aparecida-de-goiania')
  await page.goto(origin + '/projetos/')
  assert.equal(await page.locator('.enlarge').count(), 13)
  await page.getByRole('button', { name: 'Box', exact: true }).click()
  assert.equal(await page.locator('.enlarge:visible').count(), 3)
  await page.locator('.enlarge:visible').first().click()
  await page.keyboard.press('ArrowRight')
  assert.match(await page.textContent('dialog figcaption'), /^2 /)
  await page.keyboard.press('Escape')
  assert.equal(await page.locator('dialog[open]').count(), 0)
  await page.setViewportSize({ width: 844, height: 390 })
  await page.click('#hamburger')
  await page.keyboard.press('Escape')
  assert.equal(await page.getAttribute('#hamburger', 'aria-expanded'), 'false')
  console.log('Menu, formulário, galeria, carrossel, cidade, serviço e eventos OK')
} finally {
  await browser.close()
  await server.stop()
  if (failures.size) console.error([...failures])
}
assert.equal(failures.size, 0)
