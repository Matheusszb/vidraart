import { chromium, webkit, devices } from 'playwright'
import assert from 'node:assert/strict'
const origin = 'http://127.0.0.1:4322'
for (const [engine, device] of [
  [chromium, 'Pixel 7'],
  [webkit, 'iPhone 13'],
]) {
  const browser = await engine.launch()
  try {
    const p = await browser.newPage({ ...devices[device], reducedMotion: 'reduce' })
    p.setDefaultTimeout(6500)
    let tags = 0
    await p.route('**/*', (r) => {
      const url = r.request().url()
      if (url.startsWith(origin)) return r.continue()
      if (url.includes('googletagmanager.com')) tags++
      return r.abort()
    })
    await p.goto(origin + '/?utm_source=google&gclid=teste&wbraid=web&gbraid=app&nome=segredo')
    if (await p.locator('#cookies').count()) {
      assert.equal(tags, 0)
      await p.tap('[data-choice=no]')
      await p.reload()
      assert.equal(tags, 0)
      await p.tap('#preferences')
      await p.tap('[data-choice=yes]')
      await p.waitForTimeout(400)
      assert.equal(tags, 1)
      const data = await p.evaluate(
        () => window.dataLayer.find((e) => e.event === 'measurement_allowed').attribution,
      )
      assert.deepEqual(data, { utm_source: 'google', gclid: 'teste', wbraid: 'web', gbraid: 'app' })
      await p.tap('#preferences')
      await p.tap('[data-choice=no]')
      await p.waitForLoadState('load')
      assert.equal(tags, 1)
      console.log('Consentimento e atribuição OK')
    }
    await p.tap('#hamburger')
    await p.tap('#principal a[href="/projetos/"]')
    await p.waitForURL('**/projetos/')
    await p.locator('.enlarge').first().tap()
    await p.tap('.light .next')
    await p.tap('.light .close')
    await p.tap('header .btn')
    await p.waitForURL('**/contato/#orcamento')
    await p.fill('input[name=nome]', 'Teste')
    await p.selectOption('[name=cidade]', 'goiania')
    await p.fill('[name=bairro]', 'Teste')
    await p.selectOption('[name=servico]', 'janelas-de-vidro')
    await p.selectOption('[name=imovel]', 'Comercial')
    await p.fill('textarea', 'Janela')
    await p.evaluate(
      () =>
        (window.open = (url) => {
          window.sample = url
        }),
    )
    await p.tap('form button[type=submit]')
    assert.match(await p.evaluate(() => decodeURIComponent(window.sample)), /Goiânia/)
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    console.log(device, 'OK')
  } finally {
    await browser.close()
  }
}
