import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { submitLead } from "@/lib/leads.functions";
import { useT } from "@/lib/i18n";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";

const field = "w-full border-b border-border bg-transparent py-3 text-base outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground";

export function LeadForm({ defaultService = "" }: { defaultService?: string }) {
  const { t } = useT();
  const send = useServerFn(submitLead);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const data = Object.fromEntries(f.entries()) as Record<string, string>;
    setBusy(true);
    try {
      await send({ data: { ...data, consent: data["consent"] === "on" } });
      setDone(true);
      (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "generate_lead");
    } catch {
      toast.error("Please check the fields and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (done) return <p className="border border-border p-8 font-serif text-3xl">{t("form_sent")}</p>;

  return (
    <form onSubmit={onSubmit} className="grid gap-6 md:grid-cols-2">
      <input name="name" required minLength={2} placeholder={t("form_name")} className={field} />
      <input name="email" type="email" required placeholder={t("form_email")} className={field} />
      <input name="company" placeholder={t("form_company")} className={field} />
      <select name="service" defaultValue={defaultService} className={field}>
        <option value="">{t("form_service")}</option>
        <option>Mobile app development</option>
        <option>Web apps & SaaS platforms</option>
        <option>AI & machine learning</option>
        <option>Cloud, DevOps & platform engineering</option>
        <option>Dedicated senior team</option>
      </select>
      <select name="budget" defaultValue="" className={field}>
        <option value="">{t("form_budget")}</option>
        <option>€10k – €25k</option><option>€25k – €60k</option><option>€60k – €150k</option><option>€150k+</option>
      </select>
      <select name="timeline" defaultValue="" className={field}>
        <option value="">{t("form_timeline")}</option>
        <option>ASAP</option><option>1–3 months</option><option>3–6 months</option><option>Exploring</option>
      </select>
      <textarea name="message" required minLength={10} rows={4} placeholder={t("form_message")} className={`${field} md:col-span-2`} />
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label className="flex items-start gap-3 text-sm text-muted-foreground md:col-span-2">
        <input type="checkbox" name="consent" required className="mt-1 accent-foreground" />
        <span>{t("form_consent")} <Link to="/privacy" className="underline">Privacy Policy</Link></span>
      </label>
      <Button type="submit" disabled={busy} className="h-auto rounded-none px-8 py-4 md:w-fit">
        {busy ? "…" : t("form_send")} →
      </Button>
    </form>
  );
}
