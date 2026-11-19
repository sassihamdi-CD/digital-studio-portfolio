import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { requireAdminRole } from "./admin-access";
import { z } from "zod";
import { parseCaseStudy } from "./case-studies";

export const getAdminContent = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const { data: allowed, error } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
  if (error) throw new Error("Could not verify access.");
  requireAdminRole(allowed);
  const [services, projects, testimonials, settings, leads] = await Promise.all([
    context.supabase.from("services").select("*").order("sort"),
    context.supabase.from("projects").select("*").order("sort"),
    context.supabase.from("testimonials").select("*").order("sort"),
    context.supabase.from("site_settings").select("*"),
    context.supabase.from("leads").select("*").order("created_at", { ascending: false }),
  ]);
  if ([services, projects, testimonials, settings, leads].some(r => r.error)) throw new Error("Could not load website content.");
  return { services: services.data ?? [], projects: projects.data ?? [], testimonials: testimonials.data ?? [], settings: settings.data ?? [], leads: leads.data ?? [] };
});

const editSchema = z.object({ table: z.enum(["services", "projects", "testimonials", "site_settings"]), action: z.enum(["save", "delete"]), row: z.record(z.union([z.string(), z.number(), z.boolean(), z.null()])) });
export const editContent = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((input: unknown) => editSchema.parse(input)).handler(async ({ context, data }) => {
  const { data: allowed, error: roleError } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
  if (roleError) throw new Error("Could not verify access.");
  requireAdminRole(allowed);
  const key = data.table === "site_settings" ? "key" : "id";
  if (data.action === "delete") {
    const id = data.row[key];
    if (typeof id !== "string") throw new Error("Missing record.");
    const { error } = data.table === "site_settings"
      ? await context.supabase.from("site_settings").delete().eq("key", id)
      : await context.supabase.from(data.table).delete().eq("id", id);
    if (error) throw new Error("Could not delete record.");
  } else {
    if (data.table === "projects" && data.row["case_study"] &&
      (typeof data.row["case_study"] !== "string" || !parseCaseStudy(data.row["case_study"]))) {
      throw new Error("Case study details must contain valid structured project information.");
    }
    // RLS independently limits all writes to administrators.
    const { error } = await context.supabase.from(data.table).upsert(data.row as never);
    if (error) throw new Error("Could not save record. Check required fields and unique slugs.");
  }
  return { ok: true };
});