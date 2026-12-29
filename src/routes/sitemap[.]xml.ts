import { createFileRoute } from "@tanstack/react-router";
import { toCategories } from "@/lib/content.server";
import { siteUrl } from "@/lib/staff.server";
import { publicClient } from "@/lib/supabase-public.server";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const client = publicClient();
        const site = siteUrl();
        const encoder = new TextEncoder();
        let offset = 0;
        // Sent a batch at a time so a large site never sits in memory at once
        const body = new ReadableStream<Uint8Array>({
          start(controller) {
            controller.enqueue(encoder.encode('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'));
          },
          async pull(controller) {
            const { data, error } = await client
              .from("content")
              .select("type, slug, categories, updated_at")
              .eq("status", "published")
              .order("id")
              .range(offset, offset + 499);
            if (error) return controller.error(new Error("sitemap read failed"));
            const rows = data ?? [];
            offset += rows.length;
            const urls = rows.map((d) => {
              const path = d.type === "post" ? `${toCategories(d.categories)[0]?.slug || "blog"}/${d.slug}` : d.slug;
              return `<url><loc>${esc(encodeURI(`${site}/${path}/`))}</loc><lastmod>${new Date(d.updated_at).toISOString()}</lastmod></url>`;
            });
            if (urls.length) controller.enqueue(encoder.encode(urls.join("")));
            if (rows.length < 500) {
              controller.enqueue(encoder.encode("</urlset>"));
              controller.close();
            }
          },
        });
        return new Response(body, { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" } });
      },
    },
  },
});
