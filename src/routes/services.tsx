import { useCopy } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";
import { siteContentQuery } from "@/lib/content";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ServiceList } from "@/components/site/ContentLists";
import { LeadForm } from "@/components/site/LeadForm";
import { AgencyFAQ, DeliveryProcess, EditorialSection, Engagements } from "@/components/site/AgencySections";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: seo("Engineering services — Adriforge Italy", "Explore mobile development, SaaS, AI automation and cloud consulting with a senior Italian B2B engineering team.") }),
  component: Page,
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
});

function Page() {
  const c = useCopy();
  const { data } = useSuspenseQuery(siteContentQuery);
  return (
    <>
      <PageHero eyebrow={c("Adriforge / Engineering capabilities")} title={c("Engineering services")} sub={c("From the application your customers use to the infrastructure behind it. Senior engineering for ambitious businesses, with clear B2B agreements and direct collaboration.")} />
      <section className="container-x pb-20"><ServiceList services={data.services} /></section>
      <EditorialSection number="01" label="Ways to work together" title={c("The right team. The right engagement.")}><Engagements /></EditorialSection>
      <EditorialSection number="02" label="Delivery approach" title={c("A process that makes progress visible.")}><DeliveryProcess /></EditorialSection>
      <section className="bg-secondary"><EditorialSection number="03" label="Engineering standards" title={c("More than a working prototype.")}><div className="grid gap-10 md:grid-cols-3">{[["Maintainability", "Readable code, documented decisions and a handover your team can build on."], ["Security & data", "Access controls, data flows and third-party dependencies considered as part of the architecture."], ["Production readiness", "Release workflows, monitoring and support expectations discussed before the launch date."]].map(([title, text]) => <div className="reveal" key={title}><h3 className="text-3xl">{c(title)}</h3><p className="mt-5 text-sm leading-7 text-muted-foreground">{c(text)}</p></div>)}</div></EditorialSection></section>
      <EditorialSection number="04" label="Common questions" title={c("Before we get started.")}><AgencyFAQ /></EditorialSection>
      <section className="container-x border-t border-border py-20"><h2 className="mb-8 text-4xl md:text-5xl">{c("Tell us what you need")}</h2><LeadForm /></section>
    </>
  );
}
