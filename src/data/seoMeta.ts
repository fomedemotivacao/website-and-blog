// Meta de busca derivada sem reescrever artigos: titulo curto para o resultado
// do Google e descricao real (nunca placeholder) a partir do proprio texto.
const clean = (s: string) => String(s || "").replace(/\s+/g, " ").trim();

export function shortSeoTitle(title: string): string {
  const t = clean(title);
  const suffix = " | Fome de Motivação";
  if ((t + suffix).length <= 65) return t + suffix;
  const beforeColon = t.split(":")[0].trim();
  if (beforeColon.length >= 30 && beforeColon.length <= 60) return beforeColon;
  if (t.length <= 60) return t;
  const cut = t.slice(0, 60);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 35 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:–-]+$/, "");
}

export function normalizeDescription(desc: string, fallbackBlocks: string[] = []): string {
  let d = clean(desc);
  const placeholder = d.length < 70 || /^reflexoes para voce\.?$/i.test(d) || /^reflexões para você\.?$/i.test(d);
  if (placeholder) {
    const real = fallbackBlocks
      .map(clean)
      .filter((b) => b.length > 80 && !b.startsWith("#"))
      .join(" ");
    if (real) d = real;
  }
  if (d.length <= 160) return d;
  const cut = d.slice(0, 160);
  const lastPeriod = cut.lastIndexOf(". ");
  if (lastPeriod > 100) return cut.slice(0, lastPeriod + 1);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 100 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:–-]+$/, "") + ".";
}
