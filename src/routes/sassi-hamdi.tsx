import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/sassi-hamdi")({
  head: () => ({ meta: seo("Sassi Hamdi", "Senior Software Engineer, AI and Platform Engineer, founder of Adriforge.") }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Adriforge" title="Sassi Hamdi" sub="Senior Software Engineer, AI and Platform Engineer, founder of Adriforge." />
      <section className="container-x pb-24 text-muted-foreground"><p className="max-w-2xl">Full profile and experience timeline coming soon.</p></section>
    </>
  );
}
