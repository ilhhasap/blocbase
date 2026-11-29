import { createFileRoute } from "@tanstack/react-router";
import { BLOCKS, SHOW_SECTIONS } from "@/data/blocks";

const PAGES = ["/", ...(SHOW_SECTIONS ? ["/sections"] : []), "/pricing", "/mimic"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = new URL(request.url).origin;
        const paths = [...PAGES, ...BLOCKS.map((block) => `/b/${block.id}`)];
        const body =
          `<?xml version="1.0" encoding="UTF-8"?>\n` +
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
          paths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join("\n") +
          `\n</urlset>\n`;
        return new Response(body, {
          headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" },
        });
      },
    },
  },
});
