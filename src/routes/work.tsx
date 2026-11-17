import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";
import { siteContentQuery } from "@/lib/content";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ProjectList } from "@/components/site/ContentLists";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { AgencyCTA, EditorialSection } from "@/components/site/AgencySections";

export const Route = createFileRoute("/work")({
  head: () => ({ meta: seo("Project showcase — Adriforge", "Explore illustrative mobile, AI and cloud project concepts and the engineering approach behind them.") }),
  component: Page,
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
});

function Page() {
  const { data } = useSuspenseQuery(siteContentQuery);
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(data.projects.map(p => p.category))];
  const projects = data.projects.filter(p => category === "All" || p.category === category);
  return (
    <>
      <PageHero eyebrow="Adriforge / Product & engineering showcase" title="Project showcase" sub="Mobile experiences, intelligent workflows and reliable platforms. A closer look at the kinds of challenges we can help you solve." />
      <section className="container-x pb-24"><p className="mb-8 text-sm text-muted-foreground">Illustrative concepts, not verified client case studies. Real project stories will be added with client permission.</p><div className="mb-10 flex flex-wrap gap-2" aria-label="Project categories">{categories.map(c => <Button key={c} variant={c === category ? "default" : "outline"} aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</Button>)}</div><ProjectList projects={projects} /><div className="mt-16 space-y-5">{projects.map(p => <details key={p.id} className="border-y border-border py-6"><summary className="cursor-pointer font-serif text-2xl">Inside the concept: {p.title}</summary><div className="mt-6 grid gap-8 md:grid-cols-3"><div><p className="eyebrow">Product context</p><p className="mt-4 text-sm leading-7 text-muted-foreground">{p.summary}</p></div><div><p className="eyebrow">Engineering considerations</p><p className="mt-4 text-sm leading-7 text-muted-foreground">{p.category.toLowerCase().includes("mobile") ? "Device behaviour, secure account access, live data and a clear release process across iOS and Android." : p.category.toLowerCase().includes("cloud") ? "Migration dependencies, service monitoring, release automation and the operational responsibilities of the team." : "Data quality, access controls, model evaluation and a workflow that keeps important decisions visible to people."}</p></div><div><p className="eyebrow">How success is defined</p><p className="mt-4 text-sm leading-7 text-muted-foreground">Success criteria would be agreed during discovery and measured after delivery. This illustration does not represent verified client results.</p></div></div></details>)}</div></section>
      <EditorialSection number="01" label="Case-study approach" title="Evidence matters more than a headline."><div className="grid gap-10 md:grid-cols-3">{[["The starting point", "The business problem, users and technical constraints that shape the brief."], ["The decisions", "What was built, why that approach was chosen and which trade-offs mattered."], ["The outcome", "Approved evidence, product screenshots and measured results, with client permission."]].map(([title, text]) => <div key={title} className="reveal"><h3 className="text-3xl">{title}</h3><p className="mt-5 text-sm leading-7 text-muted-foreground">{text}</p></div>)}</div></EditorialSection>
      <AgencyCTA title="What could we build for your business?" />
    </>
  );
}
