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
  const rawBlocks = extra ? [...extra.opening, ...p.content, ...extra.closing] : p.content;
  const blocks = cleanBlocks(rawBlocks);
  const title = cleanBlockText(p.title);
  const desc = cleanBlockText(p.description);
  const body = `<main><article><h1>${esc(title)}</h1><p>${esc(desc)}</p>${blocks.map((c) => c.startsWith('## ') ? `<h2>${esc(c.slice(3))}</h2>` : c.startsWith('# ') ? `<h2>${esc(c.slice(2))}</h2>` : `<p>${esc(c)}</p>`).join('')}</article></main>`;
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
