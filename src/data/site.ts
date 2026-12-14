export const company = {
  name: 'VIDRAART',
  phone: '(62) 98102-3167',
  number: '5562981023167',
  hours: 'Segunda a sexta-feira, das 08h às 18h',
  region: 'Goiânia, Aparecida de Goiânia e região',
  intro:
    'A VIDRAART oferece soluções em vidros e esquadrias para ambientes residenciais e comerciais em Goiânia, Aparecida de Goiânia e região.',
}
export const tel = 'tel:+' + company.number
export const greeting = 'Olá! Encontrei a VIDRAART pelo site e gostaria de solicitar um orçamento'
export const wa = (service = '', city = '') =>
  'https://wa.me/' +
  company.number +
  '?text=' +
  encodeURIComponent(
    greeting + (service ? ' para ' + service.toLowerCase() : '') + (city ? ' em ' + city : '') + '.',
  )
export const cities = [
  {
    name: 'Goiânia',
    slug: 'goiania',
    image: 6,
    description:
      'Precisa de um vidraceiro em Goiânia? A VIDRAART atende no seu imóvel para projetos sob medida, instalação e manutenção de vidros em casas, apartamentos e empresas.',
    heading: 'Como organizar o atendimento em Goiânia',
    body: 'Para obras em edifícios, verifique com a administração os horários de serviço e as condições de acesso ao elevador. Se o pedido for para uma loja ou escritório, informe quando é possível trabalhar sem interromper a circulação de clientes.',
    example:
      'Se uma porta de vidro da sua empresa começou a travar, indique em que ponto ela para e se o acesso é compartilhado com outros espaços. Inclua o bairro de Goiânia para combinar a avaliação.',
    faq: [
      [
        'Onde encontrar uma vidraçaria em Goiânia que atenda no local?',
        'A VIDRAART vai até o imóvel mediante agendamento. Envie o bairro de Goiânia e a descrição do projeto pelo WhatsApp.',
      ],
      [
        'Como solicitar um orçamento de espelho em Goiânia?',
        'Envie as dimensões da parede e uma foto que mostre a bancada ou o móvel próximo. Para apartamentos, informe também as condições de acesso.',
      ],
    ],
  },
  {
    name: 'Aparecida de Goiânia',
    slug: 'aparecida-de-goiania',
    image: 8,
    description:
      'A VIDRAART atende residências e comércios em Aparecida de Goiânia. Solicite orçamento de box, portas, janelas, espelhos, esquadrias ou manutenção diretamente pelo WhatsApp.',
    heading: 'Planeje a visita em Aparecida de Goiânia',
    body: 'Ao solicitar o orçamento, indique o bairro em Aparecida de Goiânia e a etapa da reforma. Se houver mais de um ambiente, agrupe as fotos por cômodo. Assim a equipe consegue identificar quais medidas ainda precisam ser conferidas.',
    example:
      'Para combinar um box e um espelho no mesmo banheiro, mostre a área de banho e a bancada em fotos separadas. Avise se o revestimento já está pronto e se há alguma mudança prevista na posição dos móveis.',
    faq: [
      [
        'Quem instala box para banheiro em Aparecida de Goiânia?',
        'A VIDRAART faz a instalação de box sob medida em Aparecida de Goiânia. Informe o bairro, a largura aproximada da área de banho e a posição do chuveiro.',
      ],
      [
        'Posso pedir orçamento para meu comércio em Aparecida de Goiânia?',
        'Sim. Indique quais portas, janelas ou outros elementos de vidro fazem parte do pedido e os horários de acesso ao imóvel.',
      ],
    ],
  },
].map((c) => ({ ...c, url: '/areas-de-atendimento/' + c.slug + '/' }))
export type City = (typeof cities)[number]
// Apenas as duas cidades prioritárias possuem páginas próprias.
export const regionalCities = [
  { name: 'Abadia de Goiás', slug: 'abadia-de-goias' },
  { name: 'Aragoiânia', slug: 'aragoiania' },
  { name: 'Goianira', slug: 'goianira' },
  { name: 'Hidrolândia', slug: 'hidrolandia' },
  { name: 'Nerópolis', slug: 'neropolis' },
  { name: 'Santo Antônio de Goiás', slug: 'santo-antonio-de-goias' },
  { name: 'Senador Canedo', slug: 'senador-canedo' },
  { name: 'Trindade', slug: 'trindade' },
]
export const coverage = [...cities, ...regionalCities]
const cityList = new Intl.ListFormat('pt-BR').format(coverage.map((city) => city.name))
export const nav = [
  ['/', 'Início'],
  ['/sobre/', 'Sobre nós'],
  ['/servicos/', 'Serviços'],
  ['/projetos/', 'Projetos'],
  ['/areas-de-atendimento/', 'Áreas de atendimento'],
  ['/contato/', 'Contato'],
]
export const privacy = '/politica-de-privacidade/'
export const faq = [
  [
    'Como solicitar um orçamento?',
    'Use o formulário ou o WhatsApp. Informe a cidade, o bairro e o serviço desejado. Se tiver medidas aproximadas, inclua-as na conversa.',
  ],
  [
    'Quanto custa um box de vidro?',
    'O preço depende das medidas, da configuração de abertura e do local de instalação. Uma foto do banheiro e a largura do vão ajudam a preparar a proposta.',
  ],
  [
    'Quais cidades são atendidas?',
    `Atendemos no imóvel do cliente em ${cityList}. Para outras cidades, consulte a equipe pelo WhatsApp.`,
  ],
  [
    'A VIDRAART atende Goiânia?',
    'Sim. Atendemos no local do cliente em Goiânia, tanto em residências quanto em imóveis comerciais.',
  ],
  [
    'A VIDRAART atende Aparecida de Goiânia?',
    'Sim. Informe o bairro em Aparecida de Goiânia para combinar os detalhes da visita.',
  ],
  [
    'Vocês trabalham com vidros sob medida?',
    'Sim. Definimos as medidas conforme o vão, a finalidade da peça e o espaço para abertura.',
  ],
  [
    'Vocês realizam manutenção de vidros?',
    'Sim. Descreva a peça e o problema observado para que a equipe avalie o serviço necessário.',
  ],
  [
    'Posso enviar fotografias para pedir orçamento?',
    'Sim. Abra a conversa no WhatsApp e use o botão de anexar para enviar fotos do ambiente e dos detalhes da peça.',
  ],
  [
    'Vocês instalam espelhos?',
    'Sim. Instalamos espelhos sob medida. Mostre a parede, os móveis próximos e os pontos de iluminação.',
  ],
  [
    'Vocês atendem imóveis comerciais?',
    'Sim. Atendemos espaços comerciais e residenciais, com instalação e manutenção no próprio imóvel.',
  ],
  ['Qual o horário de atendimento?', company.hours + '.'],
  [
    'Como agendar um serviço?',
    'Depois de combinar medidas e condições do projeto, confirme a data e as orientações de acesso diretamente com a equipe.',
  ],
]
