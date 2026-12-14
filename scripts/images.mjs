import sharp from 'sharp'
import { mkdir, writeFile, readdir } from 'node:fs/promises'
const root = 'public/media/'
await mkdir(root, { recursive: true })
const files = await readdir('.')
const logo = files.find((f) => f.startsWith('Logo cromado') && f.endsWith('.png'))
await sharp(logo)
  .resize(480)
  .webp({ quality: 95 })
  .toFile(root + 'vidraart.webp')
await sharp(logo)
  .resize(96, 96, { fit: 'contain', background: '#06142E' })
  .png()
  .toFile(root + 'icone.png')
for (const width of [144, 288])
  await sharp(logo)
    .resize(width)
    .webp({ quality: 94 })
    .toFile(root + 'vidraart-' + width + '.webp')
const names = [
  'porta-vidro-area-coberta',
  'janela-vidro-perfil-escuro',
  'box-vidro-duas-duchas',
  'box-vidro-perfil-branco',
  'box-vidro-perfil-preto',
  'vidros-ambiente-comercial',
  'vidros-escada-interna',
  'esquadrias-area-piscina',
  'vidros-mezanino',
  'espelho-bancada',
  'espelho-lavabo',
  'porta-perfil-grafite',
  'espelho-parede-sala',
]
const widths = {}
for (const [i, name] of names.entries()) {
  const file = files.filter((f) => f.endsWith('.jpeg')).sort()[i]
  const { width } = await sharp(file).metadata()
  const sizes = [420, 800, 1200].filter((w) => w < width).concat(width)
  widths[name] = sizes
  for (const w of sizes) {
    const base = root + name + '-vidraart-' + w
    await sharp(file)
      .resize(w)
      .webp({ quality: 83 })
      .toFile(base + '.webp')
    await sharp(file)
      .resize(w)
      .avif({ quality: 56, effort: 4 })
      .toFile(base + '.avif')
  }
}
await writeFile('src/data/widths.json', JSON.stringify(widths, null, 2))
