import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

function publicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

export const getSiteContent = createServerFn({ method: "GET" }).handler(async () => {
  const sb = publicClient();
  const [s, p, t, st] = await Promise.all([
    sb.from("services").select("*").order("sort"),
    sb.from("projects").select("*").order("sort"),
    sb.from("testimonials").select("*").order("sort"),
    sb.from("site_settings").select("*"),
  ]);
  const settings: Record<string, string> = {};
  (st.data ?? []).forEach((r) => (settings[r.key] = r.value));
  return { services: s.data ?? [], projects: p.data ?? [], testimonials: t.data ?? [], settings };
});
