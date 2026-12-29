import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { applyStaffRules, canPublish, slugify } from "./content-rules";
import { FULL, listContent, toDoc, type ContentDoc } from "./content.server";
import { cleanForDisplay, cleanStaffHtml } from "./html.server";
import { editorCanPublish, requireRole, supabaseAdmin } from "./staff.server";
import { publicClient } from "./supabase-public.server";

const listInput = z.object({
  page: z.number().default(1),
  limit: z.number().default(12),
  category: z.string().max(200).optional(),
  q: z.string().max(200).optional(),
});

/** Published posts, newest first. */
export const listPosts = createServerFn({ method: "GET" })
  .inputValidator((d) => listInput.parse(d))
  .handler(async ({ data }) => listContent(publicClient(), { ...data, type: "post", status: "published" }));

export type PageResult =
  | { kind: "redirect"; to: string; code: 301 | 302 }
  | { kind: "content"; doc: ContentDoc }
  | { kind: "missing" };

/** A stored redirect for this address, otherwise the published page or post whose address ends with it. */
export const getPageByPath = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ path: z.string().max(1000) }).parse(d))
  .handler(async ({ data }): Promise<PageResult> => {
    const clean = "/" + data.path.replace(/^\/+|\/+$/g, "");
    const { data: hit } = await supabaseAdmin
      .from("redirects")
      .select("to_path, code")
      .in("from_path", [clean, `${clean}/`])
      .limit(1)
      .maybeSingle();
    if (hit) return { kind: "redirect", to: hit.to_path, code: hit.code === 302 ? 302 : 301 };

    const slug = clean.split("/").filter(Boolean).at(-1);
    if (!slug) return { kind: "missing" };
    const { data: row, error } = await publicClient()
      .from("content")
      .select(FULL)
      .eq("slug", slug)
      .eq("status", "published")
      .order("published_at", { ascending: false, nullsFirst: false })
      .order("id")
      .limit(1)
      .maybeSingle();
    if (error) {
      console.error("content read failed", error.message);
      throw new Error("This page could not be loaded");
    }
    if (!row) return { kind: "missing" };
    return { kind: "content", doc: toDoc(row, cleanForDisplay(row.html ?? "")) };
  });

export const listCategories = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await publicClient().rpc("post_categories");
  if (error) throw new Error("Could not load categories");
  return (data ?? []).map((c) => ({ slug: c.slug, name: c.name, count: Number(c.count) }));
});

// ---- Staff ----

export const adminListContent = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    listInput.extend({ type: z.enum(["post", "page"]).optional(), status: z.enum(["draft", "pending", "published"]).optional() }).parse(d),
  )
  .handler(async ({ data, context }) => {
    const role = await requireRole(context, "superadmin", "editor");
    return listContent(supabaseAdmin, { ...data, type: role === "editor" ? "post" : data.type });
  });

export const adminGetContent = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    const role = await requireRole(context, "superadmin", "editor");
    const { data: row } = await supabaseAdmin.from("content").select(FULL).eq("id", data.id).maybeSingle();
    if (!row || (role === "editor" && row.type !== "post")) return null;
    return toDoc(row, row.html ?? "");
  });

const contentInput = z.object({
  type: z.enum(["post", "page"]).optional(),
  status: z.enum(["draft", "pending", "published"]).optional(),
  title: z.string().trim().min(1).max(500).optional(),
  slug: z.string().max(300).optional(),
  html: z.string().max(1_000_000).optional(),
  excerpt: z.string().max(5000).optional(),
  categories: z.array(z.object({ name: z.string().max(200), slug: z.string().max(200) })).max(50).optional(),
  featuredImage: z.string().max(2000).optional(),
  seo: z.object({ title: z.string().max(500).optional(), description: z.string().max(2000).optional() }).optional(),
});
type ContentInput = z.infer<typeof contentInput>;

function toRow(input: ContentInput) {
  return {
    ...(input.type !== undefined && { type: input.type }),
    ...(input.status !== undefined && { status: input.status }),
    ...(input.title !== undefined && { title: input.title }),
    ...(input.slug !== undefined && { slug: slugify(input.slug) }),
    ...(input.html !== undefined && { html: cleanStaffHtml(input.html) }),
    ...(input.excerpt !== undefined && { excerpt: input.excerpt }),
    ...(input.categories !== undefined && { categories: input.categories }),
    ...(input.featuredImage !== undefined && { featured_image: input.featuredImage }),
    ...(input.seo?.title !== undefined && { seo_title: input.seo.title }),
    ...(input.seo?.description !== undefined && { seo_description: input.seo.description }),
  };
}

export type SaveResult = { ok: true; id: string; status: string } | { ok: false; message: string };

export const createContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => contentInput.extend({ title: z.string().trim().min(1).max(500) }).parse(d))
  .handler(async ({ data, context }): Promise<SaveResult> => {
    const role = await requireRole(context, "superadmin", "editor");
    const row = toRow(applyStaffRules(data, role, editorCanPublish()));
    const slug = row.slug || slugify(data.title);
    if (!slug) return { ok: false, message: "Check the details and try again" };
    const status = row.status ?? "draft";
    const { count } = await supabaseAdmin.from("content").select("id", { count: "exact", head: true }).eq("slug", slug);
    if (count) return { ok: false, message: "This URL is already used" };
    const { data: created, error } = await supabaseAdmin
      .from("content")
      .insert({ ...row, title: data.title, slug, status, ...(status === "published" && { published_at: new Date().toISOString() }) })
      .select("id, status")
      .single();
    if (error) {
      console.error("content create failed", error.message);
      return { ok: false, message: "Request failed" };
    }
    return { ok: true, id: created.id, status: created.status };
  });

export const updateContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.string().uuid(), changes: contentInput }).parse(d))
  .handler(async ({ data, context }): Promise<SaveResult> => {
    const role = await requireRole(context, "superadmin", "editor");
    const allowed = canPublish(role, editorCanPublish());
    const { data: doc } = await supabaseAdmin.from("content").select("id, type, status, published_at").eq("id", data.id).maybeSingle();
    if (!doc) return { ok: false, message: "Not found" };
    if (role === "editor" && (doc.type !== "post" || (doc.status === "published" && !allowed)))
      return { ok: false, message: "Ask the Super Admin to edit this" };
    const row = toRow(applyStaffRules(data.changes, role, editorCanPublish()));
    if (row.slug) {
      const { count } = await supabaseAdmin
        .from("content")
        .select("id", { count: "exact", head: true })
        .eq("slug", row.slug)
        .neq("id", doc.id);
      if (count) return { ok: false, message: "This URL is already used" };
    }
    const status = row.status ?? doc.status;
    const { data: saved, error } = await supabaseAdmin
      .from("content")
      .update({ ...row, ...(status === "published" && !doc.published_at && { published_at: new Date().toISOString() }) })
      .eq("id", doc.id)
      .select("id, status")
      .single();
    if (error) {
      console.error("content update failed", error.message);
      return { ok: false, message: "Request failed" };
    }
    return { ok: true, id: saved.id, status: saved.status };
  });

export const deleteContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    await requireRole(context, "superadmin");
    const { error } = await supabaseAdmin.from("content").delete().eq("id", data.id);
    if (error) throw new Error("Request failed");
    return { message: "Deleted" };
  });

/** Published items that still lack a search title or description. */
export const listSeoMissing = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await requireRole(context, "superadmin");
    const { data, error } = await supabaseAdmin
      .from("content")
      .select("id, type, title, slug, seo_title, seo_description")
      .eq("status", "published")
      .or("seo_title.is.null,seo_title.eq.,seo_description.is.null,seo_description.eq.")
      .order("id")
      .limit(1000);
    if (error) throw new Error("Request failed");
    return data ?? [];
  });
