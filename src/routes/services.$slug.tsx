import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/services/$slug")({
  head: () => ({ meta: seo("Service", "Senior engineering services for European businesses.") }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Adriforge" title="Service" sub="Senior engineering services for European businesses." />
      <section className="container-x pb-24 text-muted-foreground"><p className="max-w-2xl">Detailed service page coming soon. Send us a brief from the contact page.</p></section>
    </>
  );
}
