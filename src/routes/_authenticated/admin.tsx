import { useCopy, useT } from "@/lib/i18n";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Plus, Save, Trash2, Upload, LogOut, X } from "lucide-react";
import { toast } from "sonner";
import { getAdminContent, editContent } from "@/lib/admin.functions";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/admin")({ head: () => ({ meta: [...seo("Website management — Adriforge", "Manage Adriforge enquiries, services, projects and website media."), { name: "robots", content: "noindex, nofollow" }] }), component: Admin });
type Section = "leads" | "services" | "projects" | "testimonials" | "settings" | "media";
type Row = Record<string, string | number | boolean | null>;
const fields = {
  services: ["title", "slug", "summary", "details", "icon", "sort"],
  projects: ["title", "client", "category", "summary", "result", "case_study", "image_url", "video_url", "featured", "sort"],
  testimonials: ["name", "role", "company", "quote", "video_url", "sort"],
  settings: ["key", "value"],
};
function Admin() {
  const c = useCopy();
  const { lang } = useT();
  const queryClient = useQueryClient(); const navigate = useNavigate();
  const load = useServerFn(getAdminContent); const edit = useServerFn(editContent);
  const { data, error, isPending } = useQuery({ queryKey: ["admin-content"], queryFn: () => load(), retry: false });
  const [section, setSection] = useState<Section>("leads");
  const [row, setRow] = useState<Row | null>(null);
  const [busy, setBusy] = useState(false);
  const [uploaded, setUploaded] = useState<string[]>([]);
  async function signOut() { await queryClient.cancelQueries(); queryClient.clear(); await supabase.auth.signOut(); await navigate({ to: "/auth", replace: true }); }
  async function save(action: "save" | "delete") {
    if (!row || section === "leads" || section === "media") return;
    if (action === "delete" && !window.confirm(c("Delete this record? This cannot be undone."))) return;
    setBusy(true);
    try { await edit({ data: { table: section === "settings" ? "site_settings" : section, action, row } }); await queryClient.invalidateQueries({ queryKey: ["admin-content"] }); await queryClient.invalidateQueries({ queryKey: ["site-content"] }); setRow(null); toast.success(c(action === "save" ? "Saved to website" : "Deleted")); }
    catch { toast.error(c("Could not save. Check required fields and unique slugs.")); } finally { setBusy(false); }
  }
  async function upload(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/") && !file.type.startsWith("video/")) { toast.error(c("Choose an image or video.")); return; }
    setBusy(true);
    try {
      const path = `${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "-")}`;
      const { error } = await supabase.storage.from("media").upload(path, file);
      if (error) throw error;
      setUploaded(prev => [...prev, `media/${path}`]); toast.success(c("Uploaded. Select this file in a project or website setting."));
    } catch { toast.error(c("Upload failed. Check file size and access.")); } finally { setBusy(false); }
  }
  const editable = section !== "leads" && section !== "media";
  const rows = data ? section === "media" ? [] : data[section] : [];
  return <section className="container-x py-12"><div className="flex flex-wrap items-center justify-between gap-5"><div><p className="eyebrow">{c("Adriforge / Private")}</p><h1 className="mt-4 text-5xl">{c("Website management")}</h1></div><Button variant="outline" onClick={signOut}><LogOut />{c("Sign out")}</Button></div>
    {isPending ? <p className="py-12">{c("Loading…")}</p> : error ? <p role="alert" className="py-12">{c("Administrator access is required. Your account cannot manage this website.")}</p> : <>
    <div className="my-10 flex flex-wrap gap-2 border-b border-border pb-5">{(["leads", "services", "projects", "testimonials", "settings", "media"] as Section[]).map(s => <Button key={s} variant={section === s ? "default" : "ghost"} onClick={() => { setSection(s); setRow(null); }} className="capitalize">{c(s === "leads" ? `${c("Enquiries")} (${data?.leads.length ?? 0})` : s)}</Button>)}</div>
    {section === "media" ? <div className="max-w-xl"><label className="flex cursor-pointer items-center gap-3 border border-dashed border-border p-8"><Upload /><span>{c(busy ? "Uploading…" : "Upload image or video")}</span><input type="file" accept="image/*,video/*" disabled={busy} className="sr-only" onChange={e => upload(e.target.files?.[0])} /></label>{uploaded.map(path => <div key={path} className="mt-5"><label className="text-sm">{c("Media reference")}<Input value={path} readOnly onFocus={e => e.target.select()} className="mt-2" /></label></div>)}</div> : <>
    {editable && <Button onClick={() => setRow(Object.fromEntries(fields[section].map(f => [f, f === "sort" ? 0 : f === "featured" ? true : ""])))}><Plus />{c(`Add ${section === "settings" ? "setting" : section.slice(0, -1)}`)}</Button>}
    <div className="mt-7 divide-y divide-border">{rows.length === 0 && <p className="py-8 text-muted-foreground">{c(section === "leads" ? "No enquiries yet." : "No records yet.")}</p>}{rows.map((item, i) => { const r = item as Row; return <div key={String(r["id"] ?? r["key"] ?? i)} className="grid gap-4 py-6 md:grid-cols-[1fr_2fr_auto]"><div><p className="font-medium">{c(String(r["title"] ?? r["name"] ?? r["key"] ?? ""))}</p>{section === "leads" && <><a href={`mailto:${r["email"]}`} className="mt-2 block text-sm underline">{c(String(r["email"]))}</a><p className="mt-2 text-xs text-muted-foreground">{c(new Date(String(r["created_at"])).toLocaleDateString(lang))} · {c(String(r["company"] ?? ""))}</p></>}</div><div className="min-w-0 text-sm text-muted-foreground"><p className="whitespace-pre-wrap break-words">{c(String(r["message"] ?? r["summary"] ?? r["quote"] ?? r["value"] ?? ""))}</p>{section === "leads" && <p className="mt-3">{c([r["service"], r["budget"], r["timeline"]].filter(Boolean).join(" · "))}</p>}</div>{editable && <Button variant="outline" onClick={() => setRow({ ...r })}>{c("Edit")}</Button>}</div>; })}</div>
    {row && editable && <div role="dialog" aria-modal="true" aria-label={c("Edit content")} className="fixed inset-0 z-50 overflow-y-auto bg-ink/60 p-4"><div className="mx-auto my-8 max-w-2xl rounded-md bg-background p-6"><div className="mb-6 flex justify-between"><h2 className="text-3xl">{c("Edit")} {c(section)}</h2><Button variant="ghost" size="icon" aria-label={c("Close editor")} onClick={() => setRow(null)}><X /></Button></div><form onSubmit={e => { e.preventDefault(); save("save"); }} className="space-y-5">{fields[section].map(f => <label key={f} className="block text-sm capitalize">{c(f.replaceAll("_", " "))}{typeof row[f] === "boolean" ? <input type="checkbox" className="ml-4" checked={Boolean(row[f])} onChange={e => setRow({ ...row, [f]: e.target.checked })} /> : ["summary", "details", "quote", "case_study", "result"].includes(f) ? <Textarea className="mt-2" value={String(row[f] ?? "")} onChange={e => setRow({ ...row, [f]: e.target.value })} /> : <Input className="mt-2" type={f === "sort" ? "number" : "text"} required={["title", "slug", "name", "key"].includes(f)} value={String(row[f] ?? "")} onChange={e => setRow({ ...row, [f]: f === "sort" ? Number(e.target.value) : e.target.value })} />}</label>)}<div className="flex justify-between pt-5"><Button type="submit" disabled={busy}><Save />{c("Save")}</Button>{(row["id"] || row["key"]) && <Button type="button" variant="destructive" disabled={busy} onClick={() => save("delete")}><Trash2 />{c("Delete")}</Button>}</div></form></div></div>}
    </>}
    </>}
  </section>;
}