import { useCopy } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";
import team from "@/assets/hero-team.jpg";
import { AgencyCTA, DeliveryProcess, EditorialSection, Engagements } from "@/components/site/AgencySections";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: seo("The studio — Adriforge senior engineering team", "Meet the approach behind Adriforge: four senior engineers led by Sassi Hamdi, delivering B2B software and consulting from Italy.") }),
  component: Page,
});

function Page() {
  const c = useCopy();
  return (
    <>
      <PageHero eyebrow={c("Adriforge / Independent engineering studio")} title={c("The studio")} sub={c("Four senior engineers. Direct collaboration. A shared commitment to software that works beyond its first release.")} />
      <section className="container-x pb-24"><img src={team} alt={c("Illustrative engineering team workspace")} className="aspect-[16/8] w-full object-cover" /><p className="mt-3 text-xs text-muted-foreground">{c("AI-generated studio image · team photos coming soon")}</p><div className="mt-14 grid gap-10 md:grid-cols-2"><h2 className="text-4xl">{c("Four seniors.")}<br />{c("One team.")}</h2><div className="space-y-6 text-lg leading-relaxed text-muted-foreground"><p>{c("Led by Sassi Hamdi, Adriforge brings together four senior engineers for software development, applied AI and cloud consulting.")}</p><p>{c("We work as an extension of your product team: direct communication, clear responsibilities and B2B agreements for fixed-scope projects or ongoing collaboration.")}</p></div></div></section>
      <section className="bg-ink py-16 text-ink-foreground"><div className="container-x grid gap-10 sm:grid-cols-3">{[["04", "Senior engineers"], ["Italy", "Our base, Europe our market"], ["B2B", "Projects & consulting"]].map(([value, label]) => <div key={value} className="reveal"><p className="font-serif text-6xl">{c(value)}</p><p className="mt-4 text-sm text-ink-foreground/70">{c(label)}</p></div>)}</div></section>
      <EditorialSection number="01" label="Our principles" title={c("Small by design. Accountable by default.")}><div className="grid gap-10 md:grid-cols-3">{[["Talk to the builders", "Work directly with the people designing and implementing your system. Questions reach engineers, not a chain of account managers."], ["Challenge the brief", "We want to understand the business need behind a feature. A simpler solution or a smaller first release may be the better investment."], ["Leave a strong foundation", "Delivery includes the decisions, documentation and knowledge your team needs to keep moving after the engagement."]].map(([title, text]) => <div key={title} className="reveal border-t border-border pt-6"><h3 className="text-3xl">{c(title)}</h3><p className="mt-5 text-sm leading-7 text-muted-foreground">{c(text)}</p></div>)}</div></EditorialSection>
      <EditorialSection number="02" label="Collaboration" title={c("Built around your business.")}><Engagements /></EditorialSection>
      <EditorialSection number="03" label="From conversation to release" title={c("How the work moves forward.")}><DeliveryProcess /></EditorialSection>
      <EditorialSection number="04" label="Italy & Europe" title={c("Close collaboration, wherever you work.")}><div className="grid gap-8 md:grid-cols-2"><p className="text-lg leading-8 text-muted-foreground">{c("Based in Italy, we collaborate with businesses across Europe. Engagements can combine remote engineering, regular project discussions and agreed on-site sessions.")}</p><div className="space-y-4 text-sm"><p className="border-b border-border pb-4">{c("Ancona · Italian base")}</p><p className="border-b border-border pb-4">{c("Milano · Roma · Bologna · Engagement locations")}</p><p>{c("English · Italiano · Français")}</p></div></div></EditorialSection>
      <AgencyCTA title={c("Meet the team behind your next project.")} />
    </>
  );
}
