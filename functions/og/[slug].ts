interface Env {
  UNSPLASH_API_KEY?: string;
}

function escapeXml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function fallbackSvg(slug: string): Response {
  const title = escapeXml(slug.replace(/-/g, " ").slice(0, 80) || "Fome de Motivacao");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#111827"/><text x="600" y="300" fill="#ffffff" font-family="sans-serif" font-size="54" font-weight="700" text-anchor="middle">Fome de Motivacao</text><text x="600" y="370" fill="#d1d5db" font-family="sans-serif" font-size="30" text-anchor="middle">${title}</text></svg>`;
  return new Response(svg, {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

export async function onRequest(context: {
  request: Request;
  env: Env;
  params: { slug?: string };
}): Promise<Response> {
  const slug = decodeURIComponent(context.params.slug || "");
  const apiKey = context.env.UNSPLASH_API_KEY;
  if (!apiKey) return fallbackSvg(slug);
  try {
    const query = encodeURIComponent(slug.replace(/-/g, " ") || "motivation");
    const res = await fetch(
      `https://api.unsplash.com/photos/random?query=${query}&orientation=landscape`,
      { headers: { Authorization: `Client-ID ${apiKey}` } },
    );
    if (!res.ok) return fallbackSvg(slug);
    const data = (await res.json()) as { urls?: { regular?: string } };
    const imageUrl = data.urls?.regular;
    if (!imageUrl) return fallbackSvg(slug);
    return Response.redirect(imageUrl, 302);
  } catch {
    return fallbackSvg(slug);
  }
}
