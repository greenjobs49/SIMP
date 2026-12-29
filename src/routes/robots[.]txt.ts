import { createFileRoute } from "@tanstack/react-router";
import { siteUrl } from "@/lib/staff.server";

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(`User-agent: *\nDisallow: /admin\nSitemap: ${siteUrl()}/sitemap.xml\n`, {
          headers: { "content-type": "text/plain; charset=utf-8" },
        }),
    },
  },
});
