// Teste seco da trava anti-gemeo: nao gera nem publica artigo.
import { readFileSync } from 'fs';
import { parseRemoved, parseLivePosts, themeBlocked, pickFreeTheme, isTwinTitle, relatedLinks, TEMAS_LIVRES_DOR, validateTitle } from './topic-guard.mjs';
const postsRaw = readFileSync('src/data/posts.ts', 'utf-8');
const removedRaw = readFileSync('src/data/removedPosts.ts', 'utf-8');
const { removedSlugs } = parseRemoved(removedRaw);
const live = parseLivePosts(postsRaw, removedSlugs);
console.log('artigos vivos:', live.length, '| removidos:', removedSlugs.size);
let fail = 0;
const check = (name, cond) => { console.log((cond ? 'OK  ' : 'FALHOU ') + name); if (!cond) fail++; };
check('tema gemeo disciplina barrado', themeBlocked({ tema: 'disciplina', angulo: 'por que a disciplina sustenta resultados quando a motivacao some', keyword: 'disciplina e consistencia' }, live).blocked);
check('tema gemeo paralisia barrado', themeBlocked({ tema: 'tomada de decisão', angulo: 'como decidir melhor em um mundo cheio de opções', keyword: 'como tomar decisões melhores' }, live).blocked);
check('titulo gemeo barrado', isTwinTitle('Quando a motivação some, o que sustenta você é a disciplina', live, removedSlugs).twin);
check('titulo de removido barrado', isTwinTitle('A armadilha da escolha infinita e o caminho para decidir com clareza', live, removedSlugs).twin);
const livre = pickFreeTheme(TEMAS_LIVRES_DOR, live, 0);
console.log('tema livre escolhido:', livre && livre.tema);
check('existe tema livre pela dor', !!livre);
check('titulo livre pela dor passa', !isTwinTitle('Tenho vergonha de pedir ajuda: por que você tenta resolver tudo sozinho', live, removedSlugs).twin);
const links = relatedLinks('Tenho vergonha de pedir ajuda', livre, live, 3);
console.log('links relacionados vivos:', links.map(l => l.slug).join(', '));
check('interlinkagem acha vivos relacionados', links.length >= 2 && links.every(l => live.some(p => p.slug === l.slug)));
check('titulo dor+resposta 50-65 passa', validateTitle('Tenho vergonha de pedir ajuda: como pedir sem se diminuir', 'tenho vergonha de pedir ajuda o que fazer').ok);
check('titulo longo demais barrado', !validateTitle('A arquitetura invisivel de como quem esta ao seu lado escreve a sua historia sem voce perceber todos os dias', 'vergonha de pedir ajuda').ok);
check('titulo sem a dor barrado', !validateTitle('O caminho silencioso para uma vida mais leve e cheia de sentido', 'tenho vergonha de pedir ajuda').ok);
check('clickbait barrado', !validateTitle('Vergonha de pedir ajuda: o segredo revelado que muda tudo', 'vergonha de pedir ajuda').ok);
check('colchete barrado', !validateTitle('Estudo e esqueco tudo [guia completo para lembrar mais]', 'estudo e esqueco tudo').ok);
if (fail) { console.error(fail + ' testes falharam'); process.exit(1); }
console.log('Trava anti-gemeo aprovada no teste seco. Nenhum artigo gerado.');
