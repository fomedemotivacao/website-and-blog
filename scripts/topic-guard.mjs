// Trava anti-gemeo do blog, ordem do dono em 02/01/2027.
// Regra da dor: tema e titulo nascem da frase que a pessoa digita no Google
// quando esta sofrendo o problema. Titulo claro com a dor e promessa honesta
// de resposta, sem clickbait falso e sem titulo poetico que ninguem busca.
// Titulo que vence no Google (estudo 02/01/2027): dor/busca nas primeiras
// palavras, 50 a 60 caracteres como alvo (aceita 40 a 65, barra acima de 70),
// 6 a 11 palavras, segunda metade com resposta especifica e positiva.
// Numero, pergunta e ano so quando verdadeiros e entregues no artigo.
// Sem colchetes, sem palavra de poder vazia, sem repetir a busca.
// A comparacao e contra TODOS os artigos vivos e seus clusters/pilares,
// nao so os ultimos 14. Tema em cluster com pilar ou titulo parecido com
// artigo vivo nao publica: escolhe tema livre ou aborta o dia sem gemeo.

export function slugify(text) {
  return String(text || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim()
    .replace(/\s+/g, '-').replace(/-+/g, '-').slice(0, 70);
}
const STOP = new Set(['a','o','e','de','da','do','das','dos','em','no','na','nos','nas','para','por','com','sem','que','se','ao','aos','um','uma','voce','quando','como','mais','muito','sobre','seu','sua','te','lhe']);
export function titleWords(t) {
  return new Set(slugify(t).split('-').filter(w => w.length > 2 && !STOP.has(w)));
}
export function tooSimilar(a, b) {
  const A = titleWords(a), B = titleWords(b);
  if (!A.size || !B.size) return false;
  const inter = [...A].filter(w => B.has(w)).length;
  return inter / Math.min(A.size, B.size) >= 0.6;
}

// Clusters que ja tem pilar vivo. Se o tema cai aqui, e gemeo.
export const CLUSTERS_COM_PILAR = {
  'paralisia-escolha': ['paralisia da escolha','opcoes demais','nao decidir','tomada de decisao','decidir melhor'],
  'adiar-procrastinacao': ['procrastinacao','adiamos','adiar o que importa','deixar para depois','deixamos para depois'],
  'motivacao-disciplina': ['motivacao some','disciplina sustenta','manter a motivacao','sem vontade'],
  'habitos': ['mudar habitos','criar habitos','habitos consistentes'],
  'medo-fracasso': ['medo de fracassar','medo do fracasso','fracasso paralisa'],
  'comparacao': ['comparar com os outros','comparacao nas redes','espelho das redes'],
  'vinculos': ['vinculos que','relacionamentos e crescimento','pessoas que escolhemos'],
  'limites': ['dizer nao','limites pessoais','impor limites'],
  'foco': ['melhorar o foco','foco e concentracao','distracao'],
  'autoconfianca': ['desenvolver autoconfianca','autoconfianca nao nasce'],
  'proposito': ['proposito de vida','encontrar proposito'],
  'gratidao': ['praticar gratidao','gratidao forcada'],
  'resiliencia-persistencia': ['desenvolver resiliencia','desenvolver persistencia','persistir faz sentido'],
  'zona-conforto': ['zona de conforto'],
  'perdao': ['perdoar e se libertar','o perdao'],
  'mudanca-plano': ['adaptar a mudancas','mudar de plano'],
  'ansiedade-mente': ['lidar com a ansiedade','cuidar da saude mental','clareza mental'],
  'energia-tempo': ['gerenciar o tempo','energia nao horas','descanso para produtividade'],
  'autossabotagem': ['parar de se autossabotar','autossabotagem'],
  'perfeccionismo': ['lidar com o perfeccionismo','excelencia perfeccionismo'],
  'comunicacao': ['melhorar a comunicacao','falamos tanto e ouvimos pouco'],
  'solidao-presenca': ['solidao saudavel','viver mais presente','ausencia de presenca'],
  'criatividade-identidade': ['desenvolver criatividade','construir identidade','dificil mudar quem'],
  'sonhos-metas': ['transformar sonhos em metas','sonhos e metas'],
  'autocuidado-vulnerabilidade': ['praticar autocuidado','mostrar vulnerabilidade'],
  'paciencia-responsabilidade': ['desenvolver paciencia','responsabilidade pessoal'],
  'autoconhecimento-crenca': ['desenvolver autoconhecimento','acreditar que pode melhorar','mentalidade de crescimento'],
  'coragem-lideranca': ['ser mais corajoso','lideranca pessoal','coragem real'],
};

// Temas livres pela dor buscada. Cada um so entra se passar na trava
// contra os vivos do dia; a lista e fila, nao garantia.
export const TEMAS_LIVRES_DOR = [
  { tema: 'vergonha de pedir ajuda', dor: 'tenho vergonha de pedir ajuda e tento resolver tudo sozinho', angulo: 'por que pedir ajuda parece fraqueza e como pedir sem se diminuir', sensacao: 'pedir ajuda e uma habilidade, nao uma derrota', keyword: 'tenho vergonha de pedir ajuda o que fazer' },
  { tema: 'estudar e esquecer tudo', dor: 'estudo estudo e nao lembro de nada na hora da prova', angulo: 'por que reler nao fixa e o que faz a memoria guardar', sensacao: 'lembrar e treino de recuperacao, nao talento', keyword: 'estudo e esqueco tudo como lembrar' },
  { tema: 'medo de decepcionar os pais', dor: 'tenho medo de decepcionar meus pais com minhas escolhas', angulo: 'como separar gratidao de obediencia eterna', sensacao: 'honrar os pais nao exige viver a vida deles', keyword: 'medo de decepcionar meus pais' },
  { tema: 'trabalhar muito e ganhar pouco', dor: 'trabalho o dia todo e o dinheiro nunca sobra', angulo: 'a diferenca entre estar ocupado e construir renda', sensacao: 'esforco sem direcao cansa e nao paga', keyword: 'trabalho muito e ganho pouco o que fazer' },
  { tema: 'culpa por gastar consigo', dor: 'sinto culpa quando gasto dinheiro comigo', angulo: 'de onde vem a culpa e como cuidar de si sem se sabotar', sensacao: 'cuidar de si nao e egoismo', keyword: 'sinto culpa por gastar dinheiro comigo' },
  { tema: 'comecar a dieta e abandonar', dor: 'comeco a dieta na segunda e abandono na quarta', angulo: 'por que a restricao quebra e o que sustenta a mudanca', sensacao: 'o problema nao e falta de vergonha na cara', keyword: 'comeco a dieta e desisto sempre' },
  { tema: 'medo de envelhecer sem conquistar nada', dor: 'tenho medo de envelhecer e nao ter conquistado nada', angulo: 'como transformar o medo do tempo em plano de hoje', sensacao: 'ainda da tempo de construir, um ano de cada vez', keyword: 'medo de envelhecer sem conquistar nada' },
  { tema: 'nao conseguir falar o que sente', dor: 'nao consigo falar o que sinto e guardo tudo', angulo: 'por que a palavra trava e como comecar a conversa dificil', sensacao: 'guardar tudo cobra juros no corpo', keyword: 'nao consigo falar o que sinto' },
];

export function parseRemoved(removedRaw) {
  const pairs = [...String(removedRaw).matchAll(/"([^"]+)":\s*"([^"]+)"/g)].map(m => [m[1], m[2]]);
  return { removedSlugs: new Set(pairs.map(p => p[0])), pillars: new Set(pairs.map(p => p[1])) };
}
export function parseLivePosts(postsRaw, removedSlugs) {
  const posts = [];
  const re = /slug:\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(postsRaw))) {
    const window = postsRaw.slice(m.index, m.index + 400);
    const t = window.match(/title:\s*"([^"]+)"/);
    if (t && !removedSlugs.has(m[1])) posts.push({ slug: m[1], title: t[1] });
  }
  return posts;
}
export function clusterHit(text) {
  const s = ' ' + slugify(text).replace(/-/g, ' ') + ' ';
  for (const [cluster, phrases] of Object.entries(CLUSTERS_COM_PILAR)) {
    if (phrases.some(p => s.includes(' ' + p + ' ') || s.includes(p))) return cluster;
  }
  return null;
}
export function themeBlocked(temaObj, livePosts) {
  const text = [temaObj.tema, temaObj.angulo, temaObj.keyword, temaObj.dor].filter(Boolean).join(' ');
  const cluster = clusterHit(text);
  if (cluster) return { blocked: true, reason: 'cluster com pilar: ' + cluster };
  for (const p of livePosts) {
    if (tooSimilar(temaObj.tema, p.title) || tooSimilar(temaObj.keyword || '', p.title)) {
      return { blocked: true, reason: 'parecido com vivo: ' + p.slug };
    }
  }
  return { blocked: false, reason: 'tema livre' };
}
export function pickFreeTheme(candidates, livePosts, startIdx = 0) {
  for (let i = 0; i < candidates.length; i++) {
    const c = candidates[(startIdx + i) % candidates.length];
    if (!themeBlocked(c, livePosts).blocked) return c;
  }
  return null;
}
export function isTwinTitle(title, livePosts, removedSlugs) {
  const slug = slugify(title);
  if (!slug) return { twin: true, reason: 'titulo vazio' };
  if (removedSlugs.has(slug)) return { twin: true, reason: 'slug removido na consolidacao' };
  for (const p of livePosts) {
    if (p.slug === slug) return { twin: true, reason: 'slug vivo: ' + p.slug };
    if (tooSimilar(title, p.title)) return { twin: true, reason: 'titulo parecido com vivo: ' + p.slug };
  }
  return { twin: false, reason: 'titulo livre' };
}
export function relatedLinks(newTitle, temaObj, livePosts, n = 3) {
  const words = titleWords([newTitle, temaObj?.tema, temaObj?.keyword].filter(Boolean).join(' '));
  const scored = livePosts
    .map(p => ({ ...p, score: [...titleWords(p.title + ' ' + p.slug)].filter(w => words.has(w)).length }))
    .sort((a, b) => b.score - a.score);
  const picked = scored.filter(p => p.score > 0).slice(0, n);
  // Nunca nasce orfao: sem sobreposicao, liga nos vivos mais recentes.
  for (const p of scored) { if (picked.length >= n) break; if (!picked.includes(p)) picked.push(p); }
  return picked
    .map(p => ({ slug: p.slug, anchor: 'Se essa dor conversa com voce, leia tambem: ' + p.title }));
}

// Validacao de titulo para clique honesto no Google. Nao promete CTR:
// barra o que os dados mostram que o Google reescreve/corta e o que
// quebra a regra da dor do dono.
const CLICKBAIT = ['voce nao vai acreditar','segredo revelado','chocante','milagre','nunca mais','para sempre','sem esforco','resultado garantido','o que ninguem te conta'];
export function validateTitle(title, keyword = '', dor = '') {
  const t = String(title || '').trim();
  const reasons = [];
  if (t.length < 30) reasons.push('curto demais: ' + t.length + ' caracteres');
  if (t.length > 70) reasons.push('longo demais, Google corta/reescreve: ' + t.length + ' caracteres');
  const words = t.split(/\s+/).filter(Boolean);
  if (words.length < 5 || words.length > 12) reasons.push('fora de 5 a 12 palavras: ' + words.length);
  if (/[\[\]]/.test(t)) reasons.push('colchetes: Google costuma remover/reescrever');
  const flat = ' ' + slugify(t).replace(/-/g, ' ') + ' ';
  for (const c of CLICKBAIT) if (flat.includes(c)) reasons.push('clickbait proibido: ' + c);
  const year = t.match(/\b(20\d{2})\b/);
  if (year && Number(year[1]) < new Date().getFullYear()) reasons.push('ano velho no titulo: ' + year[1]);
  const searchWords = titleWords([keyword, dor].filter(Boolean).join(' '));
  if (searchWords.size) {
    const titleSet = titleWords(t);
    const hits = [...searchWords].filter(w => titleSet.has(w)).length;
    if (hits < Math.min(2, searchWords.size)) reasons.push('sem a dor/busca no titulo');
    const head = titleWords(words.slice(0, 5).join(' '));
    if (![...searchWords].some(w => head.has(w))) reasons.push('dor fora das primeiras palavras');
  }
  const rawWords = slugify(t).split('-').filter(w => w.length > 2 && !STOP.has(w));
  const counts = {}; for (const w of rawWords) counts[w] = (counts[w] || 0) + 1;
  if (Object.values(counts).some(c => c >= 3)) reasons.push('palavra repetida demais no titulo');
  return { ok: reasons.length === 0, reasons, length: t.length, words: words.length };
}
