import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// LCP: preload da capa (detectavel no HTML inicial) + CSS inline.
const lcpPlugin = (): Plugin => ({
  name: "lcp-cover-preload-inline-css",
  apply: "build",
  transformIndexHtml: {
    order: "post",
    handler(html, ctx) {
      const bundle = ctx.bundle ?? {};
      const files = Object.keys(bundle);
      const cover = files.find((f) => /^assets\/manual-cover-(?!small-)[^/]+\.webp$/.test(f));
      const coverSmall = files.find((f) => /^assets\/manual-cover-small-[^/]+\.webp$/.test(f));
      let out = html;
      const cssFile = files.find((f) => /^assets\/index-[^/]+\.css$/.test(f));
      const cssAsset = cssFile ? (bundle[cssFile] as { source?: unknown }) : undefined;
      if (cssFile && typeof cssAsset?.source === "string") {
        out = out.replace(/<link[^>]*rel="stylesheet"[^>]*>/, () => `<style>${cssAsset.source as string}</style>`);
      }
      if (cover) {
        const srcset = coverSmall ? ` imagesrcset="/${coverSmall} 512w, /${cover} 720w" imagesizes="(max-width: 1023px) calc(100vw - 3rem), 448px"` : "";
        const tag = `<link rel="preload" as="image" type="image/webp" fetchpriority="high" href="/${cover}"${srcset}>`;
        out = /<meta charset[^>]*>/i.test(out) ? out.replace(/<meta charset[^>]*>/i, (m) => m + tag) : out.replace("</head>", tag + "</head>");
      }
      return out;
    },
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  build: {
    target: "es2020",
    cssCodeSplit: false,
    modulePreload: { polyfill: false },
  },
  plugins: [
    lcpPlugin(),
    react(),
    mode === "development" && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
}));
