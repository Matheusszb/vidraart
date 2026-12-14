# VIDRAART

Site em pt-BR, gerado estaticamente pelo Astro 7 com TypeScript. O site não depende de servidor de aplicação, cadastro, banco de dados ou chave de API. A pasta que vai para a hospedagem é somente `dist/`.

## Desenvolvimento

Ambiente testado com Node 24.20.0 e npm 11. No PowerShell, use `npm.cmd` e `npx.cmd` caso a execução de scripts esteja restrita.

```sh
npm ci
npm run dev
npm run check
npm run build
npx playwright install chromium
npm test
npm run preview
```

O teste inicia uma prévia própria na porta 4365. Para testar dispositivos emulados, rode a prévia com `npm run preview -- --host 127.0.0.1 --port 4322`, instale WebKit com `npx playwright install webkit` e execute `node scripts/mobile.mjs` em outro terminal. O teste intercepta a abertura do WhatsApp. O Lighthouse está nas dependências de desenvolvimento.

## Arquivos e atualização

O repositório contém os arquivos otimizados usados pelo site. Os originais JPEG e PNG ficam apenas na pasta de trabalho original e só são necessários para regenerar as imagens.

- `src/data/site.ts` reúne empresa, contatos, navegação, perguntas e cidades. `services.ts` fornece as páginas e textos dos serviços. Preserve os índices de relações existentes ao adicionar itens. `planning.ts` separa as hipóteses de expansão do conteúdo publicado.
- `src/data/photos.ts` indexa os 13 originais por ordem alfabética de nome, começando em 1. `scripts/images.mjs` gera a marca e tamanhos AVIF/WebP em `public/media` e o manifesto em `src/data/widths.json`. As versões geradas estão prontas. Para regenerar, mantenha os nomes originais e use `npm run images`. Ao adicionar arquivos, atualize também a ordem e o catálogo antes de rodar. Não publique a raiz com os JPEG.
- `src/layouts/Base.astro` contém navegação, metadados e rodapé. Os blocos reutilizáveis estão em `src/components`. `src/utils/seo.ts` e `src/utils/events.ts` controlam o grafo semântico e a medição. As rotas seguem o [roteamento do Astro](https://docs.astro.build/en/guides/routing/).
- Manrope e Lucide têm licenças copiadas para public. A dependência transitiva css-what foi fixada em 8.1.0 para eliminar alertas da cadeia do SVGO. Ao atualizar o Astro, revisar o override, repetir build e auditoria.

## Configuração de publicação

Copie `.env.example` para `.env` no desenvolvimento ou use as [variáveis do ambiente de build](https://docs.astro.build/en/guides/environment-variables/) na hospedagem. As variáveis são incorporadas na compilação. Refaça o build após qualquer mudança. Não coloque credenciais nos valores públicos.

| Variável | Como usar |
|---|---|
| SITE_URL | Opcional. A origem padrão é `https://vidraart.com.br`, sem www. Informar apenas para substituir o domínio. |
| SITE_PREVIEW | Use `true` em builds de homologação para bloquear a indexação. Deixe ausente ou `false` em produção. |
| GOOGLE_BUSINESS_PROFILE_URL | Opcional. Substitui o [perfil da VIDRAART](https://share.google/oTO5d3LXqJgI06kAx) já configurado. |
| GOOGLE_REVIEW_URL | Link oficial para escrever uma avaliação. O botão de avaliação direta permanece oculto até receber esse link. |
| GTM_ID | Contêiner web. Tem precedência sobre as tags diretas. |
| GA4_ID | ID de medição para uso direto, sem GTM. |
| GOOGLE_ADS_CONVERSION_ID, GOOGLE_ADS_CONVERSION_LABEL | Identificador AW- e rótulo da ação do formulário para uso direto. |
| GOOGLE_SITE_VERIFICATION, BING_SITE_VERIFICATION | Apenas o valor de content da tag de verificação, se optar pelo método HTML. |

O build de produção gera URLs canônicas, Open Graph, JSON-LD, robots e [sitemap](https://vidraart.com.br/sitemap.xml) com o domínio oficial. Confira a saída de `npm test` e as 17 URLs antes de publicar. O servidor de desenvolvimento, as prévias do Vercel e as branches diferentes de main no Cloudflare Pages recebem noindex, robots bloqueado e sitemap vazio. Essas detecções dependem das variáveis do provedor. Para outros ambientes de teste, defina SITE_PREVIEW=true antes da compilação. O comando `npm run preview` apenas serve o conteúdo já gerado.

1. Escolha um plano que permita o uso comercial. No [Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/), use o preset Astro, Node 24, comando `npm run build` e diretório `dist`. No Vercel, use Astro com as mesmas opções e plano compatível. O [Hobby](https://vercel.com/docs/plans/hobby) é destinado a uso pessoal não comercial.
2. Associe o domínio no painel antes de mudar DNS. Siga os valores indicados pelo [Cloudflare](https://developers.cloudflare.com/pages/configuration/custom-domains/) ou pelo [Vercel](https://vercel.com/docs/domains/working-with-domains/add-a-domain). Preserve MX e TXT de outros serviços. Confirme emissão do certificado, HTTPS e renovação.
3. No provedor, direcione HTTP e www.vidraart.com.br para https://vidraart.com.br com redirecionamento permanente preservando caminho e query. Configure 301 para URLs antigas apenas se identificadas. Não há rotas legadas na pasta. Evite redirecionar erros para a home. Use [redirecionamentos do Google Search Central](https://developers.google.com/search/docs/crawling-indexing/301-redirects) como referência.
4. Verifique resposta 404 em um caminho inexistente, os cabeçalhos de `public/_headers` ou `vercel.json`, compressão, cache de imagens, ícone, telefone e links em celular. Use HTTPS antes de aplicar HSTS. Proteja previews externos com controle de acesso do provedor.
5. Confira a política de privacidade com o responsável, permissão de uso das fotografias e links do Google. Depois de publicar, siga [GOOGLE-INTEGRATIONS.md](GOOGLE-INTEGRATIONS.md). Não há publicação, campanha ou conta externa criada por este projeto.

Leia também [SEO-STRATEGY.md](SEO-STRATEGY.md) e [FINAL-AUDIT.md](FINAL-AUDIT.md).
