// Remove vazamentos de prompt/instrucao de geracao e referencias numeradas sem lista,
// preservando o conteudo util e a voz em segunda pessoa (voce).
const LEAKED_BLOCK =
  /(aqui est[aá] o que voc[eê] pode aproveitar|seu foco agora|o que voc[eê] pode aproveitar|instru[cç][oõ]es? (para|de) (a )?gera[cç][aã]o|prompt|como modelo de linguagem|n[aã]o invente|sem inventar|tom de voz:|p[uú]blico[- ]alvo:|palavra[- ]chave:|meta descri[cç][aã]o:|t[ií]tulo sugerido:|estrutura do (texto|artigo):|escreva (um|o) (texto|artigo)|gere (um|o) (texto|artigo))/i;

export function cleanBlockText(text: string): string {
  return text
    .replace(/\[\d{1,3}\]/g, "")
    .replace(/\(\d{1,3}\)(?=[\s.,;:!?]|$)/g, "")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .trim();
}

export function isLeakedBlock(text: string): boolean {
  const t = text.trim();
  if (!t) return true;
  if (LEAKED_BLOCK.test(t)) return true;
  // Linha meta curta em caixa alta com dois-pontos (ex.: "SEU FOCO AGORA: ...")
  if (/^[A-ZÀ-Ú0-9 ,\-]{8,60}:\s/.test(t) && t.length < 220) return true;
  return false;
}

export function cleanBlocks<T extends { text: string }>(blocks: T[]): T[] {
  return blocks
    .filter((b) => !isLeakedBlock(b.text))
    .map((b) => ({ ...b, text: cleanBlockText(b.text) }))
    .filter((b) => b.text.length > 0);
}
