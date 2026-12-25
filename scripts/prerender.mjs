import fs from 'node:fs'; import path from 'node:path'; import {transformSync} from 'esbuild';
const root=process.cwd(), dist=path.join(root,'dist'), site='https://www.fomedemotivacao.com.br';
const src=fs.readFileSync(path.join(root,'src/data/posts.ts'),'utf8');
const js=transformSync(src,{loader:'ts',format:'esm'}).code;
fs.writeFileSync('/tmp/posts.mjs',js);
const {posts:allPosts}=await import('/tmp/posts.mjs');
const rsrc=fs.readFileSync(path.join(root,'src/data/removedPosts.ts'),'utf8');
const rjs=transformSync(rsrc,{loader:'ts',format:'esm'}).code;
fs.writeFileSync('/tmp/removedPosts.mjs',rjs);
const {removedPostSlugs}=await import('/tmp/removedPosts.mjs');
const posts=allPosts.filter(p=>!removedPostSlugs.has(p.slug));
const ssrc=fs.readFileSync(path.join(root,'src/data/postStrengthening.ts'),'utf8');
const sjs=transformSync(ssrc,{loader:'ts',format:'esm'}).code;
fs.writeFileSync('/tmp/postStrengthening.mjs',sjs);
const {postStrengthening}=await import('/tmp/postStrengthening.mjs');
const esc=s=>String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const template=fs.readFileSync(path.join(dist,'index.html'),'utf8');
function page({title,desc,url,image,body,jsonld}){
 let h=template.replace(/<title>.*?<\/title>/,`<title>${esc(title)}</title>`)
 .replace(/<meta name="description"[^>]*>/,`<meta name="description" content="${esc(desc)}" />`);
 const extra=`<link rel="canonical" href="${url}" /><meta property="og:type" content="article" /><meta property="og:title" content="${esc(title)}" /><meta property="og:description" content="${esc(desc)}" /><meta property="og:url" content="${url}" />${image?`<meta property="og:image" content="${esc(image)}" />`:''}<meta name="twitter:card" content="summary_large_image" />${jsonld?`<script type="application/ld+json">${JSON.stringify(jsonld)}</script>`:''}`;
 return h.replace(/<link rel="preload" as="image"[^>]*>/,'').replace('</head>',extra+'</head>').replace('<div id="root"></div>',`<div id="root">${body}</div>`);
}
for(const p of posts){
 const url=`${site}/blog/${p.slug}/`;
 const extra=postStrengthening[p.slug];const blocks=extra?[...extra.opening,...p.content,...extra.closing]:p.content;const signature=extra?'<p><a href="https://www.fomedemotivacao.com.br/">Comece pela página inicial</a>. A cena acaba. O dia seguinte fica.</p>':'';
const body=`<main><article><h1>${esc(p.title)}</h1><p>${esc(p.description)}</p>${blocks.map(c=>c.startsWith('## ')?`<h2>${esc(c.slice(3))}</h2>`:`<p>${esc(c)}</p>`).join('')}${signature}</article></main>`;
 const html=page({title:`${p.title} | Fome de Motivação`,desc:p.description,url,image:p.image,body,jsonld:{'@context':'https://schema.org','@type':'Article',headline:p.title,description:p.description,datePublished:p.date,dateModified:p.modifiedDate||p.date,author:{'@type':'Person',name:'Lisomar Barbosa'},publisher:{'@type':'Organization',name:'Fome de Motivação'},mainEntityOfPage:url,image:p.image}});
 const dir=path.join(dist,'blog',p.slug); fs.mkdirSync(dir,{recursive:true}); fs.writeFileSync(path.join(dir,'index.html'),html);
}
const list=`<main><h1>Blog Fome de Motivação</h1><ul>${posts.map(p=>`<li><a href="/blog/${p.slug}/">${esc(p.title)}</a></li>`).join('')}</ul></main>`;
fs.mkdirSync(path.join(dist,'blog'),{recursive:true});
fs.writeFileSync(path.join(dist,'blog','index.html'),page({title:'Blog | Fome de Motivação',desc:'Artigos sobre disciplina, motivação e desenvolvimento pessoal.',url:`${site}/blog/`,body:list}));
const today=new Date().toISOString().slice(0,10);
const urls=[['/',today],['/blog/',today],...posts.map(p=>[`/blog/${p.slug}/`,p.date>today?today:p.date])];
fs.writeFileSync(path.join(dist,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(([u,d])=>`<url><loc>${site}${u}</loc><lastmod>${d}</lastmod></url>`).join('')}</urlset>`);

const uniqueUrls=[...new Map(urls.map(u=>[u[0],u])).values()];
fs.writeFileSync(path.join(dist,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+uniqueUrls.map(u=>`<url><loc>${site}${u[0]}</loc><lastmod>${u[1]}</lastmod></url>`).join('')+'</urlset>');
console.log('prerender',posts.length,'posts');

const rssPosts=[...posts].sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,50);
const rss=`<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/" xmlns:content="http://purl.org/rss/1.0/modules/content/">\n<channel><title>Fome de Motivação - Blog</title><link>${site}/blog/</link><description>Artigos sobre disciplina, motivação e desenvolvimento pessoal</description><language>pt-BR</language><atom:link href="${site}/rss.xml" rel="self" type="application/rss+xml"/><lastBuildDate>${new Date().toUTCString()}</lastBuildDate>${rssPosts.map(p=>{const u=`${site}/blog/${p.slug}/`;const img=p.image||'';return `<item><title><![CDATA[${p.title}]]></title><link>${u}</link><guid isPermaLink="true">${u}</guid><description><![CDATA[${p.description}]]></description><pubDate>${new Date(p.date+'T12:00:00Z').toUTCString()}</pubDate>${img?`<enclosure url="${esc(img)}" type="image/jpeg"/><media:content url="${esc(img)}" medium="image"/><content:encoded><![CDATA[<img src="${img}" alt="${p.title}"/><p>${p.description}</p>]]></content:encoded>`:''}</item>`}).join('')}</channel></rss>`;
fs.writeFileSync(path.join(dist,'rss.xml'),rss);
