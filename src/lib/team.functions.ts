import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { isEmail, type Role } from "./content-rules";
import { getRole, requireRole, supabaseAdmin } from "./staff.server";

/**
 * Gives a person from the previous system their role back, once: only after they have
 * proved they own the email (by opening the link sent to it) and only for that exact email.
 */
async function claimLegacyRole(userId: string): Promise<Role | null> {
  const { data: found } = await supabaseAdmin.auth.admin.getUserById(userId);
  const user = found?.user;
  const email = user?.email?.toLowerCase();
  if (!user || !email || !user.email_confirmed_at) return null;
  const { data: legacy } = await supabaseAdmin
    .from("legacy_users")
    .select("id, role, auth_user_id")
    .eq("email", email)
    .is("claimed_at", null)
    .maybeSingle();
  if (!legacy || (legacy.auth_user_id && legacy.auth_user_id !== userId)) return null;
  const { data: marked } = await supabaseAdmin
    .from("legacy_users")
    .update({ claimed_at: new Date().toISOString(), auth_user_id: userId })
    .eq("id", legacy.id)
    .is("claimed_at", null)
    .select("id");
  if (!marked?.length) return null;
  const { error } = await supabaseAdmin.from("user_roles").upsert({ user_id: userId, role: legacy.role }, { onConflict: "user_id,role", ignoreDuplicates: true });
  if (error) {
    console.error("role claim failed", error.message);
    return null;
  }
  return legacy.role;
}

export const getMe = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const role = (await getRole(context)) ?? (await claimLegacyRole(context.userId));
    const email = typeof context.claims["email"] === "string" ? context.claims["email"] : "";
    return { id: context.userId, email, role };
  });

/**
 * Called when someone asks for a link to set their password. If the email belongs to a person
 * from the previous system who has no account here yet, an unverified account is prepared so the
 * link can be sent. Always answers the same, so it never reveals who has access.
 */
export const prepareAccess = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ email: z.string().max(320) }).parse(d))
  .handler(async ({ data }) => {
    const email = data.email.trim().toLowerCase();
    if (isEmail(email)) {
      const { data: legacy } = await supabaseAdmin
        .from("legacy_users")
        .select("id")
        .eq("email", email)
        .is("claimed_at", null)
        .is("auth_user_id", null)
        .maybeSingle();
      if (legacy) {
        const { data: created } = await supabaseAdmin.auth.admin.createUser({ email, email_confirm: false });
        if (created?.user) await supabaseAdmin.from("legacy_users").update({ auth_user_id: created.user.id }).eq("id", legacy.id);
      }
    }
    return { ok: true };
  });

export type TeamMember = { id: string; email: string; role: Role; pending: boolean };

export const listTeam = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<TeamMember[]> => {
    await requireRole(context, "superadmin");
    const [{ data: roles }, { data: users }, { data: waiting }] = await Promise.all([
      supabaseAdmin.from("user_roles").select("user_id, role").limit(1000),
      supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 1000 }),
      supabaseAdmin.from("legacy_users").select("id, email, role").is("claimed_at", null).limit(1000),
    ]);
    const emails = new Map((users?.users ?? []).map((u) => [u.id, u.email ?? ""]));
    const best = new Map<string, Role>();
    for (const r of roles ?? []) if (r.role === "superadmin" || !best.has(r.user_id)) best.set(r.user_id, r.role);
    const members: TeamMember[] = [...best].map(([id, role]) => ({ id, email: emails.get(id) ?? "(unknown)", role, pending: false }));
    for (const w of waiting ?? []) members.push({ id: `legacy:${w.id}`, email: w.email, role: w.role, pending: true });
    return members.sort((a, b) => a.email.localeCompare(b.email));
  });

export const addTeamMember = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ email: z.string().max(320), password: z.string().max(200), role: z.enum(["superadmin", "editor"]).default("editor") }).parse(d))
  .handler(async ({ data, context }) => {
    await requireRole(context, "superadmin");
    const email = data.email.trim().toLowerCase();
    if (!isEmail(email)) return { ok: false, message: "Enter a valid email" };
    if (data.password.length < 12) return { ok: false, message: "Use 12 or more characters" };
    const { data: created, error } = await supabaseAdmin.auth.admin.createUser({ email, password: data.password, email_confirm: true });
    if (error || !created.user) {
      const taken = error?.code === "email_exists" || /already/i.test(error?.message ?? "");
      if (!taken) console.error("add team member failed", error?.message);
      return { ok: false, message: taken ? "This email is already added" : "Request failed" };
    }
    const { error: roleError } = await supabaseAdmin.from("user_roles").insert({ user_id: created.user.id, role: data.role });
    if (roleError) {
      await supabaseAdmin.auth.admin.deleteUser(created.user.id);
      return { ok: false, message: "Request failed" };
    }
    return { ok: true, message: `Added ${email}` };
  });

export const removeTeamMember = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.string().max(100) }).parse(d))
  .handler(async ({ data, context }) => {
    await requireRole(context, "superadmin");
    if (data.id === context.userId) return { ok: false, message: "You cannot remove yourself" };
    if (data.id.startsWith("legacy:")) {
      const id = z.string().uuid().parse(data.id.slice(7));
      const { data: row } = await supabaseAdmin.from("legacy_users").delete().eq("id", id).is("claimed_at", null).select("auth_user_id").maybeSingle();
      if (row?.auth_user_id) await supabaseAdmin.auth.admin.deleteUser(row.auth_user_id);
      return { ok: true, message: "Removed" };
    }
    const id = z.string().uuid().parse(data.id);
    const { error } = await supabaseAdmin.auth.admin.deleteUser(id);
    if (error) {
      console.error("remove team member failed", error.message);
      return { ok: false, message: "Request failed" };
    }
    return { ok: true, message: "Removed" };
  });
