# Operação de busca e mensuração

Nenhuma conta foi alterada. A configuração inicial não contém identificadores reais. Antes de ativar tags, confirmar o responsável pelo tratamento, o canal de privacidade, as finalidades, bases legais, prazos de retenção, fornecedores, transferências e procedimento de atendimento de direitos. Revisar a política após definir a hospedagem e o uso de ferramentas. Consultar o [guia da ANPD sobre cookies](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/processo-guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf).

## Perfil da Empresa no Google

1. Usar o [perfil existente da VIDRAART](https://share.google/oTO5d3LXqJgI06kAx). Conferir a categoria principal de vidraçaria disponível no painel, telefone +5562981023167 e segunda a sexta-feira, das 08h às 18h. Categorias secundárias apenas para atividades comprovadas e disponíveis. Manter o endereço oculto e conferir nas [áreas de cobertura](https://support.google.com/business/answer/9157481?hl=pt-BR) os dez municípios listados em SEO-STRATEGY.md.
2. Descrição sugerida para revisão pela empresa

   > A VIDRAART atende residências e empresas em Goiânia, Aparecida de Goiânia e região. Trabalhamos com portas e janelas de vidro, box para banheiro, espelhos sob medida, vidros em geral e esquadrias. Fazemos instalação e manutenção de vidros no local do cliente, mediante agendamento.

3. Conferir os oito serviços com o catálogo do site. Publicar fotos próprias autorizadas, sem endereço, dados de clientes ou localização presumida. Aprovar o uso das imagens que mostrem pessoas ou reflexos. Pedir avaliações honestas após o trabalho, sem incentivo ou seleção de clientes por satisfação. Responder sem expor detalhes pessoais.
4. O link público do perfil já está no site. Para habilitar o botão de avaliação direta, preencher GOOGLE_REVIEW_URL com o link de solicitar avaliações fornecido pelo painel e conferir em janela anônima. Após a publicação, usar `https://vidraart.com.br/?utm_source=google&utm_medium=organic&utm_campaign=google_business_profile` no campo de site do perfil. Usar a URL limpa como canônica.
5. Mensalmente comparar cliques no site, ligações e termos do perfil com a campanha orgânica no GA4 e pedidos qualificados registrados pela equipe. Não somar interações como se fossem clientes distintos.

## Search Console e Bing

Domínio oficial — `vidraart.com.br`. Antes do envio, verificar se [robots.txt](https://vidraart.com.br/robots.txt) libera o rastreamento e se [sitemap.xml](https://vidraart.com.br/sitemap.xml) abre publicamente por HTTPS com 17 URLs do domínio, sem a página 404.

Adicionar a propriedade de domínio, verificar por TXT fornecido no painel e manter o registro. Como alternativa, usar propriedade de prefixo HTTPS e meta de verificação no ambiente. Enviar /sitemap.xml. Inspecionar home, as duas cidades e páginas de serviço no URL Inspection. Conferir URL canônica escolhida, acesso a imagens, conteúdo renderizado e o teste ao vivo antes de solicitar indexação. Acompanhar erros, consultas e Core Web Vitals. No Bing Webmaster Tools, importar a propriedade verificada ou validar separadamente, enviar o sitemap e inspecionar as URLs importantes.

## Analytics, Tag Manager e Consent Mode

Escolher um dos caminhos. Para GTM, cadastrar apenas GTM_ID e configurar tags no contêiner. Para instalação direta, deixar GTM_ID vazio e usar GA4_ID e, quando aprovados, os dois campos de conversão do Ads. Nunca duplicar as duas instalações. Conferir o domínio do fluxo web, fuso de São Paulo e a moeda BRL. Desligar as medições automáticas de formulários e saídas no fluxo se duplicarem ações ou coletarem URLs de contato. Não usar captura de conteúdo de campo, texto do WhatsApp ou URL completa de saída. Não colocar dados pessoais nos nomes de campanha.

O site usa carregamento condicionado à aceitação, com os quatro estados de consentimento negados inicialmente. A aceitação autoriza armazenamento analítico, de anúncios e ad_user_data. A personalização de anúncios continua negada. Recusar não carrega scripts. A escolha fica em localStorage e pode ser revista no rodapé. A revogação atualiza o consentimento e recarrega a página. Validar política de retenção e eventual limpeza de cookies existentes no ambiente final. Referência de [Consent Mode](https://developers.google.com/tag-platform/security/guides/consent).

No GTM, inicializar a tag do Google depois que o contêiner autorizado carregar. Criar variáveis da camada de dados service, city, page, position e interaction. Usar acionadores de evento personalizado para os nomes abaixo. Definir as exigências de consentimento das tags. Os eventos de interação usam somente slugs, rotas e categorias predefinidas. Na confirmação de consentimento, measurement_allowed inclui attribution com utm_source, utm_medium, utm_campaign, utm_term, utm_content, gclid, gbraid ou wbraid presentes e filtrados. Sem consentimento, não persistir nem encaminhar esses parâmetros. O cliente que navega antes de aceitar pode perder atribuição.

| Evento | Disparo | Uso |
|---|---|---|
| service_view | Abertura da página de serviço | Interesse |
| quote_button_click | Acesso ao formulário | Microconversão |
| phone_click | Clique em tel | Intenção de ligação |
| whatsapp_click | Link direto do WhatsApp | Intenção de conversa |
| quote_form_submit | Formulário válido e tentativa de abrir WhatsApp | Indicador inicial de pedido |

Em modo direto, somente quote_form_submit dispara a ação Ads configurada, limitada a uma tentativa por sessão da aba quando sessionStorage está disponível. Em GTM, configurar o mesmo evento para a ação de lead com contagem Uma, e as demais ações como secundárias. Não importar a mesma ação pelo GA4 se já estiver registrada pelo Ads. O envio não comprova mensagem, qualificação ou venda. Começar com os cliques como diagnóstico. Conferir recusa, aceite, revogação, cliques e parâmetros no Tag Assistant e DebugView antes de publicar o contêiner.

Para evoluir, controlar no processo comercial um ID interno por solicitação, data, origem, conversa, qualificação e contratação. Uma integração posterior pode associar o identificador de clique autorizado ao pedido, seguindo os requisitos da conta. A implementação atual não relaciona automaticamente a conversa ao clique. Não incluir identificadores privados ou dados do consumidor na URL. Validar permissões e retenção antes de importar conversões offline, deduplicar por pedido e migrar o objetivo primário para leads qualificados quando houver dados confiáveis.

## Plano da Rede de Pesquisa

Começar com as duas cidades na mesma campanha, português, [localização por presença](https://support.google.com/google-ads/answer/1722043?hl=pt-BR) e grupos por serviço. Considerar divisão municipal somente quando orçamento e diferenças de conversão justificarem. Se separar cidades, excluir sobreposições e preservar paridade entre as duas. Usar frase e exata conforme a tabela. Testar também as versões localizadas do [mapa de palavras-chave](SEO-STRATEGY.md).

| Grupo | Exemplos de termos | Títulos para combinar | Descrição inicial | Destino |
|---|---|---|---|---|
| Vidraçaria | "vidraçaria perto de mim", [vidraceiro em goiânia], [vidraçaria em aparecida de goiânia] | Vidraçaria em Goiânia · Vidraçaria em Aparecida · VIDRAART | Atendimento no seu imóvel em Goiânia e Aparecida de Goiânia. Fale com a equipe. | / ou página da cidade correspondente |
| Box | "box de vidro sob medida", [instalação de box de vidro] | Box Para Banheiro · Box de Vidro Sob Medida | Envie uma foto do banheiro e a largura da área de banho para pedir seu orçamento. | /servicos/box-para-banheiro/ |
| Portas | "portas de vidro", [instalação de porta de vidro] | Portas de Vidro · Portas Para Casa e Comércio | Mostre a passagem e conte como usa o ambiente. Consulte a equipe pelo WhatsApp. | /servicos/portas-de-vidro/ |
| Janelas | "janela de vidro sob medida", [instalação de janelas] | Janelas de Vidro · Vidros Para Sua Janela | Planeje a abertura e a entrada de luz. Peça orçamento para suas janelas. | /servicos/janelas-de-vidro/ |
| Espelhos | "espelhos sob medida", [instalação de espelhos] | Espelhos Sob Medida · Espelhos Para Banheiro | Veja projetos e envie as medidas da bancada ou da parede para a VIDRAART. | /servicos/espelhos-sob-medida/ |
| Manutenção | "manutenção de vidros", [manutenção de porta de vidro] | Manutenção de Vidros · Solicite Uma Avaliação | Informe o bairro e o problema da porta ou janela. Combine a avaliação no local. | /servicos/manutencao-de-vidros/ |
| Esquadrias | "esquadrias sob medida", [instalação de esquadrias] | Esquadrias Sob Medida · Portas e Janelas | Envie fotos dos vãos e consulte as opções de esquadrias para seu imóvel. | /servicos/esquadrias/ |

Para [anúncios responsivos](https://support.google.com/google-ads/answer/7684791?hl=pt-BR), combinar os títulos relevantes com “Orçamento Pelo WhatsApp”, “Atendimento no Local”, “Em Aparecida de Goiânia” ou “Projetos da VIDRAART”. Segunda descrição sugerida para todos os grupos — “Confira projetos reais e fale sobre seu espaço. Atendimento de segunda a sexta.” Conferir limites e combinações no editor. Evitar associar o nome de uma só cidade a um anúncio genérico sem segmentação correspondente.

- Negativas iniciais a revisar semanalmente nos termos de pesquisa — emprego, vagas, salário, curso, apostila, tutorial, faça você mesmo, sucata, reciclagem, vidro automotivo, para-brisa, tela de celular. Usar correspondências específicas e evitar excluir pedidos de orçamento legítimos.
- Sitelinks — Projetos reais em /projetos/, Todos os serviços em /servicos/, Onde atendemos em /areas-de-atendimento/ e Pedir orçamento em /contato/.
- Recurso de chamada — (62) 98102-3167, segunda a sexta-feira das 08h às 18h no horário local. Associar apenas o perfil oficial após confirmação de que a configuração respeita o atendimento por área.
- Ativar a codificação automática na conta autorizada, testar preservação de parâmetros nos redirecionamentos e revisar gastos, termos, conversões únicas e qualidade por município. Não há investimento definido nem campanha ativa.
