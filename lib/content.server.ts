import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database, Json } from "@/integrations/supabase/types";
import type { ContentStatus, ContentType } from "./content-rules";

export type Category = { name: string; slug: string };
export type PostSummary = {
  id: string;
  type: ContentType;
  status: ContentStatus;
  title: string;
  slug: string;
  excerpt: string | null;
  publishedAt: string | null;
  categories: Category[];
  featuredImage: string | null;
};
export type ContentDoc = PostSummary & {
  html: string;
  seoTitle: string | null;
  seoDescription: string | null;
  updatedAt: string;
};
export type ContentList = { items: PostSummary[]; total: number; pages: number };

export const LIST = "id,type,status,title,slug,excerpt,published_at,categories,featured_image" as const;
export const FULL = `${LIST},html,seo_title,seo_description,updated_at` as const;

export function toCategories(value: Json): Category[] {
  if (!Array.isArray(value)) return [];
  const out: Category[] = [];
  for (const c of value) {
    if (c && typeof c === "object" && !Array.isArray(c)) {
      out.push({ name: String(c["name"] ?? ""), slug: String(c["slug"] ?? "") });
    }
  }
  return out;
}

type SummaryRow = {
  id: string;
  type: string;
  status: string;
  title: string;
  slug: string;
  excerpt: string | null;
  published_at: string | null;
  categories: Json;
  featured_image: string | null;
};

export const toSummary = (r: SummaryRow): PostSummary => ({
  id: r.id,
  type: r.type === "page" ? "page" : "post",
  status: r.status === "draft" ? "draft" : r.status === "pending" ? "pending" : "published",
  title: r.title,
  slug: r.slug,
  excerpt: r.excerpt,
  publishedAt: r.published_at,
  categories: toCategories(r.categories),
  featuredImage: r.featured_image,
});

export const toDoc = (
  r: SummaryRow & { html: string | null; seo_title: string | null; seo_description: string | null; updated_at: string },
  html: string,
): ContentDoc => ({
  ...toSummary(r),
  html,
  seoTitle: r.seo_title,
  seoDescription: r.seo_description,
  updatedAt: r.updated_at,
});

export type ListFilter = {
  page: number;
  limit: number;
  type?: string | undefined;
  status?: string | undefined;
  category?: string | undefined;
  q?: string | undefined;
};

export async function listContent(client: SupabaseClient<Database>, f: ListFilter): Promise<ContentList> {
  const page = Math.max(Math.trunc(f.page) || 1, 1);
  const limit = Math.min(Math.max(Math.trunc(f.limit) || 12, 1), 50);
  let query = client.from("content").select(LIST, { count: "exact" });
  if (f.type) query = query.eq("type", f.type);
  if (f.status) query = query.eq("status", f.status);
  if (f.category) query = query.contains("categories", JSON.stringify([{ slug: f.category }]));
  if (f.q) query = query.ilike("title", `%${f.q.slice(0, 80).replace(/[\\%_]/g, "\\$&")}%`);
  const { data, count, error } = await query
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false })
    .order("id")
    .range((page - 1) * limit, page * limit - 1);
  if (error) {
    console.error("content list failed", error.message);
    throw new Error("Could not load articles");
  }
  const total = count ?? 0;
  return { items: (data ?? []).map(toSummary), total, pages: Math.ceil(total / limit) };
}
