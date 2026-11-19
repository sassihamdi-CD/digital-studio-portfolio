import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Smartphone, PanelsTopLeft, Sparkles, Cloud } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";
import mobile from "@/assets/work-mobile.jpg";
import ai from "@/assets/work-ai.jpg";
import { getCaseStudy } from "@/lib/case-studies";

import { Button } from "@/components/ui/button";

const icons = [Smartphone, PanelsTopLeft, Sparkles, Cloud];
export function ServiceList({ services }: { services: Tables<"services">[] }) {
  return <div>{services.map((s, i) => { const Icon = icons[i % icons.length] ?? Smartphone; return <Link key={s.id} to="/services/$slug" params={{ slug: s.slug }} className="group grid items-start gap-5 border-t border-border py-8 md:grid-cols-[60px_1fr_1fr_30px]"><span className="text-sm text-muted-foreground">0{i + 1}</span><h3 className="flex items-center gap-4 text-3xl"><Icon className="size-5 shrink-0 text-accent" />{s.title}</h3><p className="max-w-lg text-sm leading-relaxed text-muted-foreground">{s.summary}</p><ArrowUpRight className="hidden transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 md:block" /></Link>; })}</div>;
}
export function ProjectList({ projects }: { projects: Tables<"projects">[] }) {
  return <div className="grid gap-10 md:grid-cols-2">{projects.map((p, i) => <article key={p.id}>
    <div className="aspect-[4/3] overflow-hidden bg-secondary">{p.video_url ? <video src={p.video_url} poster={p.image_url ?? undefined} controls playsInline preload="metadata" className="h-full w-full object-cover" /> : <img src={p.image_url || (i % 2 ? ai : mobile)} alt={`${p.title} — illustrative visual`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />}</div>
    {!p.image_url && !p.video_url && <p className="mt-2 text-xs text-muted-foreground">Illustrative visual · product screenshots forthcoming</p>}
    <p className="mt-5 text-xs text-accent">{p.category} · {getCaseStudy(p).status === "founder-reported" ? "Built by Sassi Hamdi" : "Illustrative concept"}</p><h3 className="mt-3 text-3xl"><Link to="/work/$projectId" params={{ projectId: p.id }} className="transition-colors hover:text-accent">{p.title}</Link></h3><p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
    <Button asChild variant="link" className="mt-5 h-auto p-0"><Link to="/work/$projectId" params={{ projectId: p.id }} aria-label={`Explore case study: ${p.title}`}>Explore case study<ArrowUpRight /></Link></Button>
  </article>)}</div>;
}