# Auditoria de entrega — 14/12/2026

## Resultado local

- Astro 7.5.1 e Node 24.20.0. `npm run check` verificou 37 arquivos sem erros, avisos ou sugestões. Build estático de 17 páginas de conteúdo e uma 404 personalizada. A pasta dist contém 106 arquivos, 4.338.926 bytes ao todo. Esse total inclui todos os tamanhos das fotos e todas as páginas.
- Atualização de cobertura e perfil em 14/12/2026. O link compartilhado redirecionou à pesquisa da VIDRAART no Google com resposta HTTP 200. O teste conferiu os links da home e do rodapé, sameAs, os dez municípios no formulário e em areaServed e a mensagem para Santo Antônio de Goiás. Repetidos check, build e testes em 136 combinações. Blocos novos revisados visualmente em 390 e 1440 px. O Lighthouse abaixo é da entrega inicial.
- A compilação final usa https://vidraart.com.br. Confirmados os 17 endereços HTTPS únicos no XML e os respectivos canônicos, Open Graph, JSON-LD e diretivas de indexação. As 17 rotas responderam 200 em servidor local, com um H1 por rota, títulos e descrições sem duplicação, links internos e 404 para rota inexistente. Builds simulando prévias do Vercel e Cloudflare Pages bloquearam rastreamento e geraram sitemap vazio. A simulação da branch main do Cloudflare Pages liberou as 17 URLs.
- Na verificação de 14/12/2026 o DNS público retornou NXDOMAIN para vidraart.com.br. O sitemap publicado não pôde ser acessado. Nenhum envio ao Search Console foi realizado.
- Playwright Chromium inspecionou 136 combinações de página e largura em 320, 375, 390, 430, 768, 1024, 1440 e 1920 px sem estouro horizontal. Axe não reportou violações nas regras WCAG 2.0/2.1 A e AA executadas nas 17 páginas em desktop e na home móvel. Verificação automatizada não equivale a certificação de acessibilidade.
- Capturas de desktop e celular revisadas visualmente com view_image, com Playwright conforme solicitado. Comparação da navegação, hierarquia do título, texto principal, botões, enquadramento da fotografia, faixa de diferenciais e grade de serviços com o estudo visual local. A composição segue o estudo, com marca original em PNG convertida para WebP, fotos reais, conteúdo aprovado no briefing e barra móvel de contato. Não há escritório ou endereço ilustrativo. Ajustados contraste sobre a fotografia, quebras de linha, tamanho da marca, foco do menu e rótulos da galeria. H1 e texto complementar mantidos, com ponto dourado no título.
- Menu, submenu, Escape, troca de destaque, filtros, ampliação e setas da galeria, formulário vazio e válido, acentuação, caracteres especiais, outra cidade, serviço e município pré-selecionados e destinos de telefone e WhatsApp verificados. Emulações Pixel 7 no Chromium e iPhone 13 no WebKit passaram por menu, galeria e pedido. Sem teste em aparelhos físicos.
- Verificadas as URLs externas de MTS ARTS, WhatsApp e sua política com respostas finais HTTP 200. A abertura da mensagem no teste foi interceptada. Não foi enviada mensagem nem confirmada a titularidade da conta por contato real.
- Os cinco eventos previstos foram detectados. Nome, bairro, cidade livre e texto de teste não apareceram na camada de dados. Com configuração temporária de teste e requisições externas interceptadas, houve zero solicitações de tag antes da escolha e na recusa, uma após a aceitação e nenhuma nova após revogar. UTM e identificadores de clique foram reconhecidos. O teste não confirma recebimento no Google.
- npm audit sem vulnerabilidades conhecidas após atualizar a dependência transitiva css-what. Corrigidos também um tipo de estado do submenu no TypeScript e um import sem uso. Os cabeçalhos de segurança e cache estão configurados para as plataformas de destino. Validar as respostas efetivas após o deploy.

## Lighthouse 13.8 — página inicial

Medição de laboratório no build indexável local da entrega inicial, sem tags externas. Builds de homologação com bloqueio de indexação terão outra avaliação de SEO.

| Perfil | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| Celular | 100 | 100 | 100 | 100 | 1,44 s | 0 | 41 ms |
| Desktop | 100 | 100 | 100 | 100 | 0,49 s | 0 | 0 ms |

Há oportunidade de economizar bytes em imagens e CSS crítico. Pontuações variam com CDN, dispositivo, rede e tags. Não há INP ou outros dados de campo disponíveis. Repetir em produção com e sem consentimento e acompanhar dados reais no Search Console.

## Antes da publicação

1. Associar vidraart.com.br à hospedagem, validar DNS, HTTPS, redirecionamentos, 404 e cabeçalhos. Conferir se o sitemap público contém 17 endereços antes do envio ao Search Console.
2. Conferir autorização de uso das 13 fotos, inclusive pessoas e reflexos. Confirmar o contato de privacidade, identidade do responsável, processos de atendimento, retenção e eventual compartilhamento. Revisar o texto da política com o responsável.
3. Obter o link direto para escrever avaliações e os IDs de GA4, GTM, Ads e rótulo de conversão conforme a estratégia escolhida. Verificar propriedades de busca, enviar sitemap e testar Schema.org e Rich Results no domínio real. Recusar ou aceitar cookies não foi testado com um contêiner real.
4. Validar guarda-corpos, divisórias e escopo de reparos antes de anunciar. Cruzamentos de serviços e cidades continuam fora do site. Métricas do Planejador, dados de leilão, resultados locais e custos comerciais continuam pendentes.
5. Nenhuma publicação, mudança de perfil, criação de campanha, cobrança ou ativação externa foi realizada.
