import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";
import { siteContentQuery } from "@/lib/content";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ServiceList } from "@/components/site/ContentLists";
import { LeadForm } from "@/components/site/LeadForm";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: seo("Services", "Mobile apps, web apps and SaaS, AI and machine learning, cloud and DevOps — delivered by senior engineers in Italy.") }),
  component: Page,
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
});

function Page() {
  const { data } = useSuspenseQuery(siteContentQuery);
  return (
    <>
      <PageHero eyebrow="Adriforge" title="Services" sub="Mobile apps, web apps and SaaS, AI and machine learning, cloud and DevOps — delivered by senior engineers in Italy." />
      <section className="container-x pb-24"><ServiceList services={data.services} /><h2 className="mb-8 mt-20 text-4xl">Tell us what you need</h2><LeadForm /></section>
    </>
  );
}
