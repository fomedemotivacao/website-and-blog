import fs from 'node:fs';
import path from 'node:path';
import { transformSync } from 'esbuild';
import { cleanBlocks, cleanBlockText } from './clean.mjs';

const root = process.cwd();
const dist = path.join(root, 'dist');
const site = 'https://www.fomedemotivacao.com.br';

async function loadTs(rel, tmp) {
  const src = fs.readFileSync(path.join(root, rel), 'utf8');
  const js = transformSync(src, { loader: 'ts', format: 'esm' }).code;
  fs.writeFileSync(tmp, js);
  return import(tmp);
}

const { posts: allPosts } = await loadTs('src/data/posts.ts', '/tmp/posts.mjs');
const { removedPostSlugs } = await loadTs('src/data/removedPosts.ts', '/tmp/removedPosts.mjs');
const { postStrengthening } = await loadTs('src/data/postStrengthening.ts', '/tmp/postStrengthening.mjs');
const { applyPostStructure, postMetaOverrides } = await loadTs('src/data/postStructure.ts', '/tmp/postStructure.mjs');
const { postLinks } = await loadTs('src/data/postLinks.ts', '/tmp/postLinks.mjs');
const posts = allPosts.filter((p) => !removedPostSlugs.has(p.slug));

const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

function page({ title, desc, url, image, body, jsonld }) {
  let h = template
    .replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(desc)}" />`);
  const extra = `<link rel="canonical" href="${url}" /><meta property="og:type" content="article" /><meta property="og:title" content="${esc(title)}" /><meta property="og:description" content="${esc(desc)}" /><meta property="og:url" content="${url}" />${image ? `<meta property="og:image" content="${esc(image)}" />` : ''}${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}`;
  return h.replace(/<link rel="preload" as="image"[^>]*>/, '').replace('</head>', extra + '</head>').replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

for (const p of posts) {
  const url = `${site}/blog/${p.slug}/`;
  const extra = postStrengthening[p.slug];
  const structured = applyPostStructure(p.slug, p.content);
  const rawBlocks = extra ? [...extra.opening, ...structured, ...extra.closing] : structured;
  const blocks = cleanBlocks(rawBlocks);
  const meta = postMetaOverrides[p.slug];
  const title = cleanBlockText(meta?.title ?? p.title);
  const desc = cleanBlockText(meta?.description ?? p.description);
  const body = `<main><article><h1>${esc(title)}</h1><p>${esc(desc)}</p>${blocks.map((c) => c.startsWith('## ') ? `<h2>${esc(c.slice(3))}</h2>` : c.startsWith('# ') ? `<h2>${esc(c.slice(2))}</h2>` : `<p>${esc(c)}</p>`).join('')}<p>Se você sente tudo isso na leitura e trava no dia seguinte, o Manual Do Insight à Ação foi feito para esse ponto exato: 30 dias, um exercício por dia, mesmo sem vontade. Você pode <a href="https://www.fomedemotivacao.com.br/">conhecer com calma aqui</a>.</p><nav aria-label="Continue lendo"><h2>Continue lendo</h2><ul>${(postLinks[p.slug] || []).map((l) => `<li><a href="${l.slug === 'estatisticas-procrastinacao-habitos-disciplina' ? `/${l.slug}/` : `/blog/${l.slug}/`}">${esc(l.anchor)}</a></li>`).join('')}</ul></nav></article></main>`;
  const jsonld = { '@context': 'https://schema.org', '@type': 'Article', headline: title, description: desc, url, datePublished: p.date, image: p.image, author: { '@type': 'Organization', name: 'Fome de Motivacao' } };
  const html = page({ title: `${title} | Fome de Motivação`, desc, url, image: p.image, body, jsonld });
  const dir = path.join(dist, 'blog', p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

const list = `<main><h1>Blog Fome de Motivação</h1><ul>${posts.map((p) => `<li><a href="/blog/${p.slug}/">${esc(cleanBlockText(p.title))}</a></li>`).join('')}</ul></main>`;
fs.mkdirSync(path.join(dist, 'blog'), { recursive: true });
fs.writeFileSync(path.join(dist, 'blog', 'index.html'), page({ title: 'Blog | Fome de Motivação', desc: 'Artigos sobre motivação, clareza e execução.', url: `${site}/blog/`, body: list }));

const today = new Date().toISOString().slice(0, 10);
const urls = [['/', today], ['/blog/', today], ...posts.map((p) => [`/blog/${p.slug}/`, p.date > today ? today : p.date])];
const uniqueUrls = [...new Map(urls.map((u) => [u[0], u])).values()];
fs.writeFileSync(path.join(dist, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + uniqueUrls.map((u) => `<url><loc>${site}${u[0]}</loc><lastmod>${u[1]}</lastmod></url>`).join('') + '</urlset>');
console.log('prerender', posts.length, 'posts');

const rssPosts = [...posts].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 50);
const rss = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Fome de Motivação</title><link>${site}</link><description>Motivação, clareza e execução</description>${rssPosts.map((p) => `<item><title>${esc(cleanBlockText(p.title))}</title><link>${site}/blog/${p.slug}/</link><description>${esc(cleanBlockText(p.description))}</description><pubDate>${new Date(p.date).toUTCString()}</pubDate></item>`).join('')}</channel></rss>`;
fs.writeFileSync(path.join(dist, 'rss.xml'), rss);

// Página citável de estatísticas: HTML estático com canonical próprio e entrada no sitemap.
const estatisticasUrl = `${site}/estatisticas-procrastinacao-habitos-disciplina/`;
const estatisticasBody = `<main><h1>Estatísticas sobre procrastinação, hábitos e disciplina</h1><p>Você não adia porque falta informação. Você adia porque intenção forte muda pouco o comportamento, e os números abaixo mostram onde a alavanca realmente está. Cada dado vem com a fonte original para você conferir e citar.</p><h2>Quantas pessoas procrastinam</h2><p>Estimativas citadas na revisão de Steel, 2007, indicam que 80% a 95% dos estudantes universitários procrastinam, cerca de 75% se consideram procrastinadores e quase 50% procrastinam de forma consistente e problemática. Fonte: Steel, P. 2007, Psychological Bulletin, 133, 65 a 94, doi 10.1037/0033-2909.133.1.65. Limite: são estimativas de estudos antigos com estudantes, não medição nova de adultos no Brasil.</p><p>Na mesma revisão, 15% a 20% dos adultos aparecem como procrastinadores crônicos. Limite: faixa de estimativas, não censo.</p><h2>Intenção não vira ação sozinha</h2><p>Em 47 testes experimentais com 8.802 pessoas, aumentar muito a intenção, efeito d igual a 0,66, gerou mudança bem menor no comportamento, d igual a 0,36. Fonte: Webb e Sheeran, 2006, Psychological Bulletin, 132, 249 a 268, doi 10.1037/0033-2909.132.2.249. Leitura para você: querer mais forte não resolve. O desenho do dia resolve.</p><p>Plano no formato se acontecer X, então você faz Y teve efeito médio a grande sobre atingir a meta, d igual a 0,65, em 94 testes. Fonte: Gollwitzer e Sheeran, 2006, Advances in Experimental Social Psychology, 38, 69 a 119, doi 10.1016/S0065-2601(06)38002-1. Limite: revisão de 2024 corrigindo viés de publicação reduz a estimativa. O efeito existe, o tamanho exato é menor que o número clássico.</p><h2>Quanto tempo leva um hábito</h2><p>Em 96 voluntários repetindo um comportamento diário por 84 dias, o tempo mediano para chegar perto do platô de automaticidade foi 66 dias, com variação de 18 a 254 dias entre pessoas. Fonte: Lally e outros, 2010, European Journal of Social Psychology, 40, 998 a 1009, doi 10.1002/ejsp.674. Limite: 66 é mediana de 39 pessoas cuja curva ajustou bem, valores acima de 84 dias são projeção, e 21 dias não é achado de pesquisa.</p><p>Na mesma pesquisa, perder uma oportunidade isolada não destruiu a formação do hábito. Leitura para você: falhar um dia é dado, não sentença. O que mata é transformar um dia em abandono.</p><h2>Acompanhar o progresso funciona</h2><p>Em 138 estudos randomizados com 19.951 pessoas, intervir para você monitorar o próprio progresso melhorou o alcance da meta com efeito d igual a 0,40. Fonte: Harkin e outros, 2016, Psychological Bulletin, 142, 198 a 229, doi 10.1037/bul0000025. Limite: maioria dos estudos é de saúde, e ajuste por viés de publicação reduz a estimativa.</p><p>Registrar fisicamente e mostrar o registro para alguém teve efeito maior que acompanhar só na cabeça e em segredo. Leitura para você: marcar um X por dia no papel não é infantil. É o mecanismo.</p><h2>Como citar esta página</h2><p>Fome de Motivação, 2026. Estatísticas sobre procrastinação, hábitos e disciplina. <a href="${estatisticasUrl}">${estatisticasUrl}</a></p><p>Os números pertencem aos estudos citados. Esta página organiza, traduz e mostra os limites. Nenhum número aqui prova um produto. Eles mostram onde o seu dia trava e qual alavanca tem evidência.</p></main>`;
fs.mkdirSync(path.join(dist, 'estatisticas-procrastinacao-habitos-disciplina'), { recursive: true });
fs.writeFileSync(path.join(dist, 'estatisticas-procrastinacao-habitos-disciplina', 'index.html'), page({
  title: 'Estatísticas sobre procrastinação, hábitos e disciplina | Fome de Motivação',
  desc: 'Números com fonte sobre procrastinação, tempo para formar hábito, intenção e ação, e acompanhamento de progresso. Atualizada em 30/12/2026.',
  url: estatisticasUrl,
  body: estatisticasBody,
  jsonld: { '@context': 'https://schema.org', '@type': 'Article', headline: 'Estatísticas sobre procrastinação, hábitos e disciplina', description: 'Números com fonte sobre procrastinação, tempo para formar hábito, intenção e ação, e acompanhamento de progresso. Atualizada em 30/12/2026.', dateModified: '2026-12-30', inLanguage: 'pt-BR', mainEntityOfPage: estatisticasUrl, author: { '@type': 'Organization', name: 'Fome de Motivação' }, publisher: { '@type': 'Organization', name: 'Fome de Motivação' } },
}));
const sitemapFile = path.join(dist, 'sitemap.xml');
let sitemapContent = fs.readFileSync(sitemapFile, 'utf8');
if (!sitemapContent.includes(estatisticasUrl)) {
  sitemapContent = sitemapContent.replace('</urlset>', `  <url><loc>${estatisticasUrl}</loc><lastmod>2026-12-30</lastmod></url>\n</urlset>`);
  fs.writeFileSync(sitemapFile, sitemapContent);
}
console.log('prerender estatisticas ok');
