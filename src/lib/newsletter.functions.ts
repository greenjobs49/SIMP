import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { isEmail } from "./content-rules";
import { requireRole, supabaseAdmin } from "./staff.server";

export const subscribe = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ email: z.string().max(320) }).parse(d))
  .handler(async ({ data }) => {
    const email = data.email.trim().toLowerCase();
    if (!isEmail(email) || email.length > 200) return { ok: false, message: "Enter a valid email" };
    const { error } = await supabaseAdmin.from("subscribers").upsert({ email }, { onConflict: "email", ignoreDuplicates: true });
    if (error) {
      console.error("subscribe failed", error.message);
      return { ok: false, message: "Could not subscribe. Try again." };
    }
    return { ok: true, message: "You are subscribed" };
  });

export const listSubscribers = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ page: z.number().default(1) }).parse(d ?? {}))
  .handler(async ({ data, context }) => {
    await requireRole(context, "superadmin");
    const from = (Math.max(data.page, 1) - 1) * 200;
    const { data: rows, count, error } = await supabaseAdmin
      .from("subscribers")
      .select("id, email, consent_at", { count: "exact" })
      .order("consent_at", { ascending: false })
      .order("id")
      .range(from, from + 199);
    if (error) throw new Error("Request failed");
    return { items: rows ?? [], total: count ?? 0 };
  });

/** One page of the subscribers file; the caller keeps asking until `done`. */
export const exportSubscribers = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ offset: z.number().int().min(0).default(0) }).parse(d ?? {}))
  .handler(async ({ data, context }) => {
    await requireRole(context, "superadmin");
    const { data: rows, error } = await supabaseAdmin
      .from("subscribers")
      .select("email, consent_at")
      .order("id")
      .range(data.offset, data.offset + 999);
    if (error) throw new Error("Request failed");
    const lines = (rows ?? []).map((s) => {
      // A leading = + - @ would run as a formula when the file opens in a spreadsheet
      const email = /^[=+\-@]/.test(s.email) ? `'${s.email}` : s.email;
      return `"${email.replaceAll('"', '""')}",${new Date(s.consent_at).toISOString()}`;
    });
    const header = data.offset === 0 ? ["email,subscribed_at"] : [];
    return { csv: [...header, ...lines].join("\n"), next: data.offset + lines.length, done: lines.length < 1000 };
  });

// Removal requests are handled by the Super Admin
export const removeSubscriber = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    await requireRole(context, "superadmin");
    const { error } = await supabaseAdmin.from("subscribers").delete().eq("id", data.id);
    if (error) throw new Error("Request failed");
    return { message: "Removed" };
  });
