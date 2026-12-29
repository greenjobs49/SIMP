import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Json } from "@/integrations/supabase/types";
import { isEmail } from "./content-rules";
import { requireRole, supabaseAdmin } from "./staff.server";
import { publicClient } from "./supabase-public.server";

// ---- Enquiries ----

export const createEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z
      .object({
        name: z.string().trim().min(1).max(100),
        email: z.string().trim().max(200),
        phone: z.string().trim().max(20).optional(),
        message: z.string().trim().min(1).max(3000),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    if (!isEmail(data.email)) return { ok: false, message: "Enter a valid email" };
    const { error } = await supabaseAdmin
      .from("enquiries")
      .insert({ name: data.name, email: data.email, message: data.message, ...(data.phone && { phone: data.phone }) });
    if (error) {
      console.error("enquiry failed", error.message);
      return { ok: false, message: "Request failed" };
    }
    return { ok: true, message: "Thank you. We will contact you." };
  });

export const listEnquiries = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await requireRole(context, "superadmin");
    const { data, error } = await supabaseAdmin
      .from("enquiries")
      .select("id, name, email, phone, message, handled, created_at")
      .order("created_at", { ascending: false })
      .order("id")
      .limit(500);
    if (error) throw new Error("Request failed");
    return data ?? [];
  });

export const setEnquiryHandled = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.string().uuid(), handled: z.boolean() }).parse(d))
  .handler(async ({ data, context }) => {
    await requireRole(context, "superadmin");
    const { error } = await supabaseAdmin.from("enquiries").update({ handled: data.handled }).eq("id", data.id);
    if (error) throw new Error("Request failed");
    return { id: data.id, handled: data.handled };
  });

// ---- Editable page text and images, for example the key "home-hero" ----

export const getSetting = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ key: z.string().min(1).max(200) }).parse(d))
  .handler(async ({ data }) => {
    const { data: row } = await supabaseAdmin.from("settings").select("value").eq("key", data.key).maybeSingle();
    return { value: JSON.stringify(row?.value ?? null) };
  });

export const saveSetting = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ key: z.string().min(1).max(200), value: z.string().max(200_000) }).parse(d))
  .handler(async ({ data, context }) => {
    await requireRole(context, "superadmin");
    let value: Json;
    try {
      value = JSON.parse(data.value) as Json;
    } catch {
      throw new Error("Check the details and try again");
    }
    const { error } = await supabaseAdmin.from("settings").upsert({ key: data.key, value }, { onConflict: "key" });
    if (error) throw new Error("Request failed");
    return { message: "Saved" };
  });

// ---- Redirects ----

export const listRedirects = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await requireRole(context, "superadmin");
    const { data, error } = await supabaseAdmin.from("redirects").select("id, from_path, to_path, code").order("from_path").limit(1000);
    if (error) throw new Error("Request failed");
    return data ?? [];
  });

export const createRedirect = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    z
      .object({
        from: z.string().trim().min(1).max(1000).startsWith("/"),
        to: z.string().trim().min(1).max(2000).regex(/^(\/(?!\/)|https?:\/\/)/i),
        code: z.union([z.literal(301), z.literal(302)]).default(301),
      })
      .parse(d),
  )
  .handler(async ({ data, context }) => {
    await requireRole(context, "superadmin");
    const { error } = await supabaseAdmin.from("redirects").insert({ from_path: data.from, to_path: data.to, code: data.code });
    if (error) return { ok: false, message: error.code === "23505" ? "Already exists" : "Request failed" };
    return { ok: true, message: "Saved" };
  });

export const deleteRedirect = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    await requireRole(context, "superadmin");
    const { error } = await supabaseAdmin.from("redirects").delete().eq("id", data.id);
    if (error) throw new Error("Request failed");
    return { message: "Deleted" };
  });

// ---- Ads ----

const adInput = z.object({
  title: z.string().max(300).optional(),
  image: z.string().max(2000).optional(),
  link: z
    .string()
    .max(2000)
    .refine((v) => !v || /^https?:\/\//i.test(v), "Link must start with http")
    .optional(),
  placement: z.string().max(100).optional(),
  active: z.boolean().optional(),
});
const adRow = (a: z.infer<typeof adInput>) => ({
  ...(a.title !== undefined && { title: a.title }),
  ...(a.image !== undefined && { image: a.image }),
  ...(a.link !== undefined && { link: a.link }),
  ...(a.placement !== undefined && { placement: a.placement }),
  ...(a.active !== undefined && { active: a.active }),
});
const AD = "id, title, image, link, placement, active" as const;

export const listAds = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ placement: z.string().max(100).default("home") }).parse(d ?? {}))
  .handler(async ({ data }) => {
    const { data: rows, error } = await publicClient().from("ads").select(AD).eq("active", true).eq("placement", data.placement).limit(100);
    if (error) throw new Error("Request failed");
    return rows ?? [];
  });

export const adminListAds = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await requireRole(context, "superadmin");
    const { data, error } = await supabaseAdmin.from("ads").select(AD).order("id").limit(1000);
    if (error) throw new Error("Request failed");
    return data ?? [];
  });

export const createAd = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => adInput.parse(d))
  .handler(async ({ data, context }) => {
    await requireRole(context, "superadmin");
    const { data: row, error } = await supabaseAdmin.from("ads").insert(adRow(data)).select(AD).single();
    if (error) throw new Error("Request failed");
    return row;
  });

export const updateAd = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.string().uuid(), changes: adInput }).parse(d))
  .handler(async ({ data, context }) => {
    await requireRole(context, "superadmin");
    const { data: row, error } = await supabaseAdmin.from("ads").update(adRow(data.changes)).eq("id", data.id).select(AD).maybeSingle();
    if (error) throw new Error("Request failed");
    return row;
  });

export const deleteAd = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    await requireRole(context, "superadmin");
    const { error } = await supabaseAdmin.from("ads").delete().eq("id", data.id);
    if (error) throw new Error("Request failed");
    return { message: "Deleted" };
  });
