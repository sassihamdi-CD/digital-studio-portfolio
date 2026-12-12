import { useCopy } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Smartphone, PanelsTopLeft, Sparkles, Cloud } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";
import { getCaseStudy } from "@/lib/case-studies";

import { Button } from "@/components/ui/button";

const icons = [Smartphone, PanelsTopLeft, Sparkles, Cloud];
export function ServiceList({ services }: { services: Tables<"services">[] }) {
  const c = useCopy();
  return <div className="grid gap-5 md:grid-cols-2">{services.map((s, i) => { const Icon = icons[i % icons.length] ?? Smartphone; return <Link key={s.id} to="/services/$slug" params={{ slug: s.slug }} className="reveal glow-card group flex min-h-[270px] flex-col p-7 md:p-9"><div className="flex items-center justify-between"><Icon className="size-7 text-accent" /><span className="font-mono text-xs text-muted-foreground">0{i + 1}</span></div><h3 className="mt-8 text-2xl">{c(s.title)}</h3><p className="mt-4 flex-1 text-sm leading-7 text-muted-foreground">{c(s.summary)}</p><span className="mt-6 flex items-center gap-2 text-xs font-medium">{c("Explore service")}<ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1" /></span></Link>; })}</div>;
}
export function ProjectList({ projects }: { projects: Tables<"projects">[] }) {
  const c = useCopy();
  return <div className="grid gap-10 md:grid-cols-2">{projects.map(p => <article key={p.id} className="reveal group">
    <div className="aspect-[16/10] overflow-hidden rounded-lg border border-border bg-secondary">{p.video_url ? <video src={p.video_url} poster={p.image_url ?? undefined} controls playsInline preload="metadata" className="h-full w-full object-cover" /> : <img src={p.image_url || getCaseStudy(p).image} alt={c(`${p.title} — illustrative visual`)} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />}</div>
    {!p.image_url && !p.video_url && <p className="mt-2 text-xs text-muted-foreground">{c("AI-generated project illustration · not a product screenshot")}</p>}
    <p className="mt-5 text-xs text-accent">{c(p.category)} · {c(getCaseStudy(p).status === "founder-reported" ? "Built by Sassi Hamdi" : "Illustrative concept")}</p><h3 className="mt-3 text-2xl"><Link to="/work/$projectId" params={{ projectId: p.id }} className="transition-colors hover:text-accent">{c(p.title)}</Link></h3><p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">{c(p.summary)}</p>
    <Button asChild variant="link" className="mt-5 h-auto p-0"><Link to="/work/$projectId" params={{ projectId: p.id }} aria-label={c(`Explore case study: ${p.title}`)}>{c("Explore case study")}<ArrowUpRight /></Link></Button>
  </article>)}</div>;
}