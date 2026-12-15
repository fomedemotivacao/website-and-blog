import { posts } from '../src/data/posts';
export const onRequestGet = () => {
 const SITE='https://www.fomedemotivacao.com.br';
 const esc=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 const items=[...posts].sort((a,b)=>new Date(b.date).getTime()-new Date(a.date).getTime()).slice(0,50).map(p=>{const u=`${SITE}/blog/${p.slug}`;const img=p.image||'';return `<item><title><![CDATA[${p.title}]]></title><link>${u}</link><guid isPermaLink="true">${u}</guid><description><![CDATA[${p.description}]]></description><pubDate>${new Date(p.date+'T12:00:00Z').toUTCString()}</pubDate>${img?`<enclosure url="${esc(img)}" type="image/jpeg"/><media:content url="${esc(img)}" medium="image"/><content:encoded><![CDATA[<img src="${img}" alt="${p.title}"/><p>${p.description}</p>]]></content:encoded>`:''}</item>`}).join('');
 const xml=`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/" xmlns:content="http://purl.org/rss/1.0/modules/content/"><channel><title>Fome de Motivação - Blog</title><link>${SITE}/blog</link><description>Artigos sobre disciplina, motivação e desenvolvimento pessoal</description><language>pt-BR</language><atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml"/><lastBuildDate>${new Date().toUTCString()}</lastBuildDate>${items}</channel></rss>`;
 return new Response(xml,{headers:{'Content-Type':'application/rss+xml; charset=utf-8','Cache-Control':'public, max-age=3600'}});
};
