import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/work")({
  head: () => ({ meta: seo("Selected work", "Mobile apps, AI platforms and cloud migrations delivered for companies across Europe.") }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Adriforge" title="Selected work" sub="Mobile apps, AI platforms and cloud migrations delivered for companies across Europe." />
      <section className="container-x pb-24 text-muted-foreground"><p className="max-w-2xl">Case studies with photos and app videos will appear here.</p></section>
    </>
  );
}
