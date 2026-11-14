import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: seo("The studio", "Four senior engineers in Ancona, Milano, Roma and Bologna.") }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Adriforge" title="The studio" sub="Four senior engineers in Ancona, Milano, Roma and Bologna." />
      <section className="container-x pb-24 text-muted-foreground"><p className="max-w-2xl">We work as an extension of your product team: senior-only, transparent and accountable.</p></section>
    </>
  );
}
