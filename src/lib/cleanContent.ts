// Remove vazamentos de prompt/instrucao de geracao e referencias numeradas sem lista,
// preservando o conteudo util e a voz em segunda pessoa (voce).
const LEAKED_BLOCK =
  /(aqui est[aá] o que voc[eê] pode aproveitar|seu foco agora|o que voc[eê] pode aproveitar|instru[cç][oõ]es? (para|de) (a )?gera[cç][aã]o|\bprompt\b|como modelo de linguagem|n[aã]o invente|sem inventar|tom de voz:|p[uú]blico[- ]alvo:|palavra[- ]chave:|meta descri[cç][aã]o:|t[ií]tulo sugerido:|estrutura do (texto|artigo):|escreva (um|o) (texto|artigo)|gere (um|o) (texto|artigo)|we need to (produce|write|create|avoid)|we must (write|produce|ensure|avoid|include)|let'?s (draft|write|produce|structure|think)|now (the )?article|end (of )?(the )?article|check for|paragraph \d+|word count|target keyword|seo title|meta description|as an ai|anti[- ]ia|anti[- ]ai|\bi used\b|not present|forbidden|in this article,? we (will|need)|the user (wants|asked|request)|system prompt|developer prompt)/i;

function textOf(block: unknown): string {
  if (typeof block === "string") return block;
  if (block && typeof block === "object" && "text" in block) return String((block as { text: unknown }).text ?? "");
  return "";
}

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
  if (/^[A-ZÀ-Ú0-9 ,\-]{8,60}:\s/.test(t) && t.length < 220) return true;
  return false;
}

// Aceita blocos string ou { text } e devolve no mesmo formato.
export function cleanBlocks<T>(blocks: T[]): T[] {
  return blocks
    .filter((b) => !isLeakedBlock(textOf(b)))
    .map((b) =>
      typeof b === "string"
        ? (cleanBlockText(b) as T)
        : ({ ...(b as object), text: cleanBlockText(textOf(b)) } as T),
    )
    .filter((b) => textOf(b).length > 0);
}
