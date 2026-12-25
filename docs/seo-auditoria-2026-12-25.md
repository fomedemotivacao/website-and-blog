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

## Atualizacao 2026-12-25 (deploy OK)
- Deploy Cloudflare Pages sucesso (runs 153/154). OG slug ao vivo: SVG 200.
- fix(og) [[slug]].ts: removido atributo x duplicado do rect e marca manualdoinsightaacao.com.br -> fomedemotivacao.com.br.

## Prerender/JSON-LD limpos (2026-12-25)
- scripts/clean.mjs: equivalente build-time de src/lib/cleanContent.ts.
- 88c11fb scripts/prerender.mjs reescrito: cleanBlocks nos blocos, cleanBlockText em titulo/descricao, JSON-LD Article com headline/description limpos, lista /blog/ e RSS limpos, sitemap deduplicado so canonicas vivas.
- Validado ao vivo apos deploy: artigo pilar quando-o-espelho... sem termos meta na pagina; sitemap.xml valido com URLs www /blog/<slug>/.

## Vazamento de prompt (2026-12-25)
- Padrao encontrado ao vivo no pilar quando-o-espelho-das-redes-sociais-distorce-quem-somos: blocos meta em ingles (We need to produce/avoid, We must, Lets draft, Now article, Check for, anti-IA patterns, I used, Paragraph N, End article) e referencias [n] sem lista.
- posts.ts tem 2,68 MB e nao e editavel com seguranca no GitHub web; busca de codigo nao indexa o conteudo. Correcao aplicada na renderizacao para TODOS os artigos: src/lib/cleanContent.ts (cleanBlocks) aplicado em src/pages/BlogPost.tsx. Remove blocos meta PT/EN, linhas meta em caixa alta e referencias [n]/(n) sem lista; preserva conteudo util e voz voce; nao inventa provas.
- Validado ao vivo apos deploy: pilar espelho sem blocos meta visiveis na abertura/corpo amostrado. Restante exato: limpar a fonte posts.ts/content fora do editor web (script local) para o HTML prerenderizado/JSON-LD tambem nascer limpo; ate la o sanitizador cobre a exibicao.
- /og-image.jpg: regra em public/_redirects + middleware 302 para /og/fome-de-motivacao (validar apos deploy fc03e9d).
- Descoberta: public/_redirects NAO era aplicado ao vivo (artigo removido caia em /blog/). fc03e9d: functions/_middleware.ts agora faz 301 dos 28 slugs de removedPostRedirects para o pilar, 302 /og-image.jpg e 301 sem-www->www.
- Contagens: lote1/lote2 consolidado = 28 slugs redirecionados (comparacao 8, vinculos 6, paralisia 6, energia 2, adiamento 2, dizer-nao 2, perdao 1, mudancas 1), fora do sitemap. GSC desempenho 3 meses: 97 impressoes, 0 cliques, 56 paginas com impressao (preservadas; redirects so para pilar equivalente).
- Sitemap ao vivo apos deploy: sem os 28 removidos; deduplicacao exata no prerender. Restantes sao canonicas vivas; proximos lotes so com slug exato + checagem de impressao/indexacao.
- Angulo salvavel: reescrever titulo/abertura/estrutura para intencao distinta, sem inventar provas/dados.
- Sitemap final: somente canonicas vivas, sem duplicatas exatas (garantido pelo prerender apos deploy).
- Solicitar indexacao apenas de pilares estrategicos, dentro da cota diaria.
- Validar apos deploy: /og/<slug> 200 SVG, sem-www/artigo 301 para www, sitemap sem duplicatas, redirects do lote 1.
