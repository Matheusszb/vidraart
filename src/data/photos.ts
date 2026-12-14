import widths from './widths.json'
const catalog = [
  ['Portas', 'Porta de vidro com três painéis e perfis escuros voltada para a área coberta', 1200, 1600, 1],
  ['Janelas', 'Janela de vidro com perfis escuros e reflexo do jardim', 1200, 1600, 2],
  ['Box', 'Box de vidro transparente com perfil preto e duas duchas', 1200, 1600, 0],
  ['Box', 'Box com perfil branco ao lado do vaso sanitário', 1200, 1600, 0],
  ['Box', 'Box com perfil preto em banheiro com janela ao fundo', 1200, 1600, 0],
  ['Comercial', 'Sala comercial com painéis de vidro e faixa fosca no mezanino', 1600, 1200, 4],
  ['Comercial', 'Vista da escada com guarda-corpo de vidro e sala ao fundo', 1200, 1600, 4],
  ['Esquadrias', 'Esquadrias escuras em portas e janela junto à piscina', 720, 897, 7],
  ['Comercial', 'Detalhe do vidro em torno da abertura do mezanino comercial', 1200, 1600, 4],
  ['Espelhos', 'Espelho retangular amplo acima da bancada branca do banheiro', 960, 1280, 3],
  ['Espelhos', 'Espelho de lavabo refletindo a iluminação linear do teto', 960, 1280, 3],
  ['Esquadrias', 'Detalhe da esquadria de uma porta de acabamento grafite', 526, 938, 7],
  ['Espelhos', 'Parede espelhada do piso ao teto refletindo o lustre e a sala', 797, 1280, 3],
] as const
export const photos = Object.entries(widths).map(([key, sizes], i) => {
  const [group, alt, w, h, service] = catalog[i]
  const url = (size: number, ext = 'webp') => '/media/' + key + '-vidraart-' + size + '.' + ext
  return {
    id: i + 1,
    group,
    alt,
    w,
    h,
    service,
    src: url(w),
    set: (ext: string) => sizes.map((s) => url(s, ext) + ' ' + s + 'w').join(', '),
  }
})
export const photo = (id: number) => photos[id - 1]
