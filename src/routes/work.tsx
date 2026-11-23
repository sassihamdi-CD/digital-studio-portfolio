import { useCopy } from "@/lib/i18n";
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
  head: () => ({ meta: seo("Project showcase — Adriforge", "Explore Sassi Hamdi’s AI agents, personalised fitness app, immigration assistant, manufacturing platform, hotel voice agent and Founder OS.") }),
  component: Page,
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
});

function Page() {
  const c = useCopy();
  const { data } = useSuspenseQuery(siteContentQuery);
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(data.projects.map(p => p.category))];
  const projects = data.projects.filter(p => category === "All" || p.category === category);
  return (
    <>
      <PageHero eyebrow={c("Adriforge / Product & engineering showcase")} title={c("Project showcase")} sub={c("Local AI agents, personalised mobile experiences and connected business systems. Explore six projects built by Sassi Hamdi.")} />
      <section className="container-x pb-24"><p className="mb-8 text-sm text-muted-foreground">{c("Project descriptions supplied by Sassi Hamdi. Client identities and performance figures are not published; visuals are illustrative until original screenshots are supplied.")}</p><div className="mb-10 flex flex-wrap gap-2" aria-label={c("Project categories")}>{categories.map(item => <Button key={item} variant={item === category ? "default" : "outline"} aria-pressed={item === category} onClick={() => setCategory(item)}>{c(item)}</Button>)}</div><ProjectList projects={projects} /></section>
      <EditorialSection number="01" label="Case-study approach" title={c("Evidence matters more than a headline.")}><div className="grid gap-10 md:grid-cols-3">{[["The starting point", "The business problem, users and technical constraints that shape the brief."], ["The decisions", "What was built, why that approach was chosen and which trade-offs mattered."], ["The outcome", "Approved evidence, product screenshots and measured results, with client permission."]].map(([title, text]) => <div key={title} className="reveal"><h3 className="text-3xl">{c(title)}</h3><p className="mt-5 text-sm leading-7 text-muted-foreground">{c(text)}</p></div>)}</div></EditorialSection>
      <AgencyCTA title={c("What could we build for your business?")} />
    </>
  );
}
