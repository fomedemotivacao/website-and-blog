// Equivalente build-time de src/lib/cleanContent.ts (prerender/JSON-LD).
const LEAKED_BLOCK =
  /(aqui est[aá] o que voc[eê] pode aproveitar|seu foco agora|o que voc[eê] pode aproveitar|instru[cç][oõ]es? (para|de) (a )?gera[cç][aã]o|\bprompt\b|como modelo de linguagem|n[aã]o invente|sem inventar|tom de voz:|p[uú]blico[- ]alvo:|palavra[- ]chave:|meta descri[cç][aã]o:|t[ií]tulo sugerido:|estrutura do (texto|artigo):|escreva (um|o) (texto|artigo)|gere (um|o) (texto|artigo)|we need to (produce|write|create|avoid)|we must (write|produce|ensure|avoid|include)|let'?s (draft|write|produce|structure|think)|now (the )?article|end (of )?(the )?article|check for|paragraph \d+|word count|target keyword|seo title|meta description|as an ai|anti[- ]ia|anti[- ]ai|\bi used\b|not present|forbidden|in this article,? we (will|need)|the user (wants|asked|request)|system prompt|developer prompt)/i;

function textOf(block) {
  if (typeof block === "string") return block;
  if (block && typeof block === "object" && "text" in block) return String(block.text ?? "");
  return "";
}

export function cleanBlockText(text) {
  return String(text || "")
    .replace(/\[\d{1,3}\]/g, "")
    .replace(/\(\d{1,3}\)(?=[\s.,;:!?]|$)/g, "")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .trim();
}

export function isLeakedBlock(text) {
  const t = String(text || "").trim();
  if (!t) return true;
  if (LEAKED_BLOCK.test(t)) return true;
  if (/^[A-ZÀ-Ú0-9 ,\-]{8,60}:\s/.test(t) && t.length < 220) return true;
  return false;
}

export function cleanBlocks(blocks) {
  return blocks
    .filter((b) => !isLeakedBlock(textOf(b)))
    .map((b) =>
      typeof b === "string" ? cleanBlockText(b) : { ...b, text: cleanBlockText(textOf(b)) },
    )
    .filter((b) => textOf(b).length > 0);
}
