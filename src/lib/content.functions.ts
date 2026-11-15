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
  if ([s, p, t, st].some(r => r["error"])) throw new Error("Website content could not be loaded.");
  const resolveMedia = async (value: string | null) => {
    if (!value?.startsWith("media/")) return value;
    const { data } = await sb.storage.from("media").createSignedUrl(value.slice(6), 3600);
    if (!data) return null;
    const browserUrl = process.env["VITE_SUPABASE_URL"];
    const serverUrl = process.env["SUPABASE_URL"];
    return browserUrl && serverUrl ? data.signedUrl.replace(serverUrl, browserUrl) : data.signedUrl;
  };
  const projects = await Promise.all((p.data ?? []).map(async r => ({ ...r, image_url: await resolveMedia(r["image_url"]), video_url: await resolveMedia(r["video_url"]) })));
  const testimonials = await Promise.all((t.data ?? []).map(async r => ({ ...r, video_url: await resolveMedia(r["video_url"]) })));
  const settings: Record<string, string> = {};
  (st.data ?? []).forEach((r) => (settings[r["key"]] = r["value"]));
  settings["hero_video_url"] = await resolveMedia(settings["hero_video_url"] ?? "") ?? "";
  return { services: s.data ?? [], projects, testimonials, settings };
});
