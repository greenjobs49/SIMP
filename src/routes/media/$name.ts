import { createFileRoute } from "@tanstack/react-router";

const TYPES: Record<string, string> = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" };

// Serves images that staff uploaded. Only image files with generated names are stored here.
export const Route = createFileRoute("/media/$name")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const match = /^[0-9a-f-]{36}\.(jpg|png|webp)$/.exec(params.name);
        const type = match?.[1] ? TYPES[match[1]] : undefined;
        if (!type) return new Response("Not found", { status: 404 });
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data, error } = await supabaseAdmin.storage.from("media").download(params.name);
        if (error || !data) return new Response("Not found", { status: 404 });
        return new Response(data, { headers: { "content-type": type, "cache-control": "public, max-age=31536000, immutable" } });
      },
    },
  },
});
