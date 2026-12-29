import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { requireRole, supabaseAdmin } from "./staff.server";

const hex = (b: Uint8Array, n: number) => Array.from(b.subarray(0, n), (x) => x.toString(16).padStart(2, "0")).join("");

// Check the file's first bytes, not just its name
function detect(b: Uint8Array): [string, string] | null {
  if (hex(b, 3) === "ffd8ff") return ["jpg", "image/jpeg"];
  if (hex(b, 4) === "89504e47") return ["png", "image/png"];
  if (b.length >= 12 && String.fromCharCode(...b.subarray(8, 12)) === "WEBP") return ["webp", "image/webp"];
  return null;
}

export const uploadImage = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => {
    if (!(d instanceof FormData)) throw new Error("Upload a JPG, PNG or WebP image");
    const file = d.get("file");
    if (!(file instanceof File) || file.size === 0 || file.size > 5 * 1024 * 1024) throw new Error("Upload a JPG, PNG or WebP image up to 5 MB");
    return { file };
  })
  .handler(async ({ data, context }) => {
    await requireRole(context, "superadmin", "editor");
    const bytes = new Uint8Array(await data.file.arrayBuffer());
    const type = detect(bytes);
    if (!type) return { ok: false as const, message: "Upload a JPG, PNG or WebP image" };
    const name = `${crypto.randomUUID()}.${type[0]}`;
    const { error } = await supabaseAdmin.storage.from("media").upload(name, bytes, { contentType: type[1] });
    if (error) {
      console.error("upload failed", error.message);
      return { ok: false as const, message: "Request failed" };
    }
    return { ok: true as const, url: `/media/${name}` };
  });
