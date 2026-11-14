import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/cookies")({
  head: () => ({ meta: seo("Cookie Policy", "Which cookies this site uses and how to change your choice.") }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Adriforge" title="Cookie Policy" sub="Which cookies this site uses and how to change your choice." />
      <section className="container-x pb-24 text-muted-foreground"><p className="max-w-2xl">Essential storage remembers your language and cookie choice. Google advertising and analytics cookies load only after you accept. Clear your browser storage to change your choice.</p></section>
    </>
  );
}
