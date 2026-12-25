# Auditoria SEO — 2026-12-25

## Inventario (Search Console, relatorio 2026-12-20; sitemap ao vivo 2026-12-25)
- Indexadas: 272. Nao indexadas: 402 (redirecionamento 114, alternativa canonica 113, detectada nao indexada 170, copia sem canonica 3, 5xx 1, rastreada nao indexada 1).
- Sitemap enviado/processado: 210 URLs (home, /blog/ e artigos), com duplicatas exatas de URL.
- Fonte viva dos artigos: src/data/posts.ts (+ posts-extra.ts); prerender gera sitemap/rss a partir dos mesmos slugs.

## Correcoes tecnicas commitadas na main (aguardando deploy)
- 6e2e575 fix(seo): deduplicar URLs do sitemap no prerender (scripts/prerender.mjs).
- cdc9989 fix(og): fallback SVG 200 sem Unsplash e remover dominio antigo (functions/og/[slug].ts). Sem chave/falha: SVG inline 200; nunca 500/502.
- functions/_middleware.ts ja faz 301 de qualquer caminho sem www para www preservando path/query; sem loop.

## BLOQUEIO DE DEPLOY (causa raiz de o site ao vivo nao refletir a main)
- Workflow Deploy to Cloudflare Pages falha desde 2026-12-20: "Secret CLOUDFLARE_API_TOKEN nao configurado".
- Consequencia: lote 1 de consolidacao (20/12), middleware www, sitemap deduplicado e OG novo NAO estao ao vivo (validado: /og/motivacao-sistemas-disciplina ainda retorna o erro antigo).
- Acao do dono: configurar CLOUDFLARE_API_TOKEN (e CLOUDFLARE_ACCOUNT_ID se faltar) em Settings > Secrets and variables > Actions, e reexecutar o workflow. Nenhum token deve ser colado em chat/codigo.

## Clusters por tema/intencao (quase-duplicatas no sitemap/blog)
1. Paralisia da escolha / excesso de opcoes (maior cluster, ~15 variantes): pilar sugerido = artigo mais completo/indexado do tema; fracas -> 301 para o pilar; salvaveis -> intencao distinta (ex.: decisao no trabalho, compras, carreira).
2. Disciplina x motivacao / sistemas e habitos (~20): pilar = motivacao-sistemas-disciplina (indexado); variantes de energia/cansaco/foco podem virar intencoes distintas.
3. Procrastinacao / adiamento: pilar unico; variantes por contexto (estudos, trabalho, casa).
4. Sindrome do impostor / autoconfianca.
5. Comparacao social / espelho / redes sociais: pilar = artigo 23/12 a-armadilha-do-espelho-alheio (indexacao solicitada 25/12).
6. Foco / distracao / celular: pilar = a-anatomia-da-distracao (indexado).
7. Perfeccionismo / medo de errar; ansiedade / sobrecarga; clareza / prioridades.

## Ja executado antes (lote 1, 2026-12-20, em src/data/removedPosts.ts)
- 13 slugs removidos/redirecionados para pilares equivalentes (clareza, constancia, decisao, foco, habitos, motivacao, procrastinacao), fora de sitemap/rss/listagens, com canonical do destino. Aguardando deploy para valer ao vivo.

## Regras para proximos lotes (sem apagar em massa sem este mapa)
- Preservar URL com impressao/clique/indexada, salvo 301 para pilar equivalente.
- Duplicata fraca: adicionar slug em removedPosts.ts -> 301 para pilar, fora do sitemap e de links internos.
- Angulo salvavel: reescrever titulo/abertura/estrutura para intencao distinta, sem inventar provas/dados.
- Sitemap final: somente canonicas vivas, sem duplicatas exatas (garantido pelo prerender apos deploy).
- Solicitar indexacao apenas de pilares estrategicos, dentro da cota diaria.
- Validar apos deploy: /og/<slug> 200 SVG, sem-www/artigo 301 para www, sitemap sem duplicatas, redirects do lote 1.
