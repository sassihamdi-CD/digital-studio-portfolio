import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: seo("Services", "Mobile apps, web apps and SaaS, AI and machine learning, cloud and DevOps — delivered by senior engineers in Italy.") }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Adriforge" title="Services" sub="Mobile apps, web apps and SaaS, AI and machine learning, cloud and DevOps — delivered by senior engineers in Italy." />
      <section className="container-x pb-24 text-muted-foreground"><p className="max-w-2xl">Every engagement runs under a clear B2B contract with fixed scope or a dedicated senior team.</p></section>
    </>
  );
}
