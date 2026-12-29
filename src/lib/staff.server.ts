import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { Role } from "./content-rules";

export type AuthContext = { supabase: SupabaseClient<Database>; userId: string };

/** Reads the caller's role with the caller's own access, never the admin client. */
export async function getRole(ctx: AuthContext): Promise<Role | null> {
  const { data, error } = await ctx.supabase.from("user_roles").select("role").eq("user_id", ctx.userId);
  if (error) throw new Error("Could not check access");
  const roles = (data ?? []).map((r) => r.role);
  return roles.includes("superadmin") ? "superadmin" : roles.includes("editor") ? "editor" : null;
}

export async function requireRole(ctx: AuthContext, ...allowed: Role[]): Promise<Role> {
  const role = await getRole(ctx);
  if (!role || !allowed.includes(role)) throw new Error("Not allowed");
  return role;
}

export const editorCanPublish = () => process.env["EDITOR_CAN_PUBLISH"] === "true";
export const siteUrl = () => (process.env["SITE_URL"] || "https://solarismypassion.com").replace(/\/+$/, "");

export { supabaseAdmin };
