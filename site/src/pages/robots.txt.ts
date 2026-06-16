import { app } from "@data/app";

export function GET() {
  return new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${app.siteUrl}sitemap-index.xml\n`,
    {
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    }
  );
}
